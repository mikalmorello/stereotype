// The admin's view of accounts. The database rules decide who may use any of this.
import {
  Bytes, collection, deleteDoc, doc, documentId, getDoc, getDocs, limit, orderBy, query, runTransaction, serverTimestamp, setDoc, startAfter,
} from 'firebase/firestore/lite'
import builtIn from '../data/profiles.json'
import { database, takeDown } from './account.js'
import { backdrops } from './backdrops.js'
import { newHandle } from './handles.js'
import { patterns } from './patterns.js'
import { checkPlaylist } from './playlist.js'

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
  return { uid, image, seen, state: same ? last.state : 'waiting', ...look(seen.photo) }
}

// A color and pattern picked by the photo, so what is approved is what shows.
function look(photo) {
  const pick = (from, at) => Object.keys(from)[parseInt(photo.slice(at, at + 6) || '0', 16) % Object.keys(from).length]
  return { backdrop: pick(backdrops, 0), pattern: pick(patterns, 6) }
}

// The next people, in no particular order, and where to carry on from.
export async function readPeople(after) {
  const { docs } = await getDocs(query(
    collection(database, 'accounts'), orderBy(documentId()), ...(after ? [startAfter(after)] : []), limit(PAGE),
  ))
  return { people: await Promise.all(docs.map(open)), next: docs.length === PAGE ? docs.at(-1) : null }
}

const decision = (seen, state) => ({ ...seen, state, at: serverTimestamp() })

// Takes them off the wall first, so a failure halfway never leaves a hidden person showing.
export async function hide({ uid, seen }) {
  await takeDown(uid, false)
  await setDoc(reviewOf(uid), decision(seen, 'hidden'))
}

// Puts someone on the wall: the decision, their public page and their picture, all or nothing.
// The page carries nothing that leads back to the account.
export async function approve({ uid, seen, backdrop, pattern }, cutout) {
  const { address, error } = await checkPlaylist(seen.playlist)
  // `plain` marks words meant for the admin to read.
  if (!address) throw Object.assign(new Error(error ?? 'SoundCloud gave no address for this playlist.'), { plain: true })
  await runTransaction(database, async (change) => {
    const shown = doc(database, 'shown', uid)
    // Someone approved before keeps their link.
    let slug = (await change.get(shown)).data()?.slug
    while (!slug) {
      const free = newHandle(builtIn.map((p) => p.slug))
      if (!(await change.get(doc(database, 'profiles', free))).exists()) slug = free
    }
    change.set(shown, { slug })
    change.set(doc(database, 'pictures', slug), { image: Bytes.fromUint8Array(cutout) })
    change.set(doc(database, 'profiles', slug), {
      role: 'user', published: true, playlist: address, blurb: seen.bio, alt: seen.bio,
      cutout: `pictures/${slug}`, backdrop, pattern,
    })
    change.set(reviewOf(uid), decision(seen, 'approved'))
  })
}

// Removes what they saved. Their Google sign-in stays until they or the Firebase console remove it.
export async function removePerson({ uid }) {
  await takeDown(uid)
  await deleteDoc(photoOf(uid))
  await deleteDoc(reviewOf(uid))
  await deleteDoc(doc(database, 'accounts', uid))
}
