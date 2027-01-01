// The admin's view of accounts. The database rules decide who may use any of this.
import {
  collection, deleteDoc, doc, documentId, getDoc, getDocs, limit, orderBy, query, serverTimestamp, setDoc, startAfter,
} from 'firebase/firestore/lite'
import { database } from './account.js'

// The rules refuse a longer list.
const PAGE = 24

export const isAdmin = async (user) => (await getDoc(doc(database, 'admins', user.uid))).exists()

const photoOf = (uid) => doc(database, 'accounts', uid, 'playlists', 'default')
const reviewOf = (uid) => doc(database, 'reviews', uid)

// A short fingerprint of the photo, so a new one is noticed.
async function fingerprint(image) {
  if (!image) return ''
  const digest = await crypto.subtle.digest('SHA-256', image)
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

async function open(account) {
  const uid = account.id
  const { playlist, bio } = account.data()
  const [photo, review] = await Promise.all([getDoc(photoOf(uid)), getDoc(reviewOf(uid))])
  const image = photo.data()?.image.toUint8Array() ?? null
  const seen = { playlist, bio, photo: await fingerprint(image) }
  const last = review.data()
  // Anything edited since it was looked at waits again.
  const same = last && Object.keys(seen).every((key) => seen[key] === last[key])
  return { uid, image, seen, state: same ? last.state : 'waiting' }
}

// The next people, in no particular order, and where to carry on from.
export async function readPeople(after) {
  const { docs } = await getDocs(query(
    collection(database, 'accounts'), orderBy(documentId()), ...(after ? [startAfter(after)] : []), limit(PAGE),
  ))
  return { people: await Promise.all(docs.map(open)), next: docs.length === PAGE ? docs.at(-1) : null }
}

export const decide = ({ uid, seen }, state) => setDoc(reviewOf(uid), { ...seen, state, at: serverTimestamp() })

// Removes what they saved. Their Google sign-in stays until they or the Firebase console remove it.
export async function removePerson({ uid }) {
  await deleteDoc(photoOf(uid))
  await deleteDoc(reviewOf(uid))
  await deleteDoc(doc(database, 'accounts', uid))
}
