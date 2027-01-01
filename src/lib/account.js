// Where people sign in and keep their own account. Loaded only on /account and /review.
import { initializeApp } from 'firebase/app'
import {
  GoogleAuthProvider, deleteUser, getAuth, onAuthStateChanged, reauthenticateWithPopup, signInWithPopup, signOut,
} from 'firebase/auth'
import { Bytes, deleteDoc, doc, getDoc, getFirestore, setDoc, writeBatch } from 'firebase/firestore/lite'

// Public by design: what each person may do is decided by firestore.rules.
const app = initializeApp({
  apiKey: 'AIzaSyDpXUMV05kQ-bav7xdzjiTXwgUJyVymnWQ',
  authDomain: 'stereotype-c5a73.firebaseapp.com',
  projectId: 'stereotype-c5a73',
  appId: '1:143426178011:web:ce9131fd0c71810137b5fe',
})
const auth = getAuth(app)
export const database = getFirestore(app)
const record = (user) => doc(database, 'accounts', user.uid)

// A playlist and the picture that goes with it, kept together so that more can be added and
// swapped later. For now there is one, "default". Only its owner can reach it.
const playlist = (user) => doc(database, 'accounts', user.uid, 'playlists', 'default')

export const watchUser = (listener) => onAuthStateChanged(auth, listener)
export const signIn = () => signInWithPopup(auth, new GoogleAuthProvider())
export const leave = () => signOut(auth)
export const readAccount = async (user) => (await getDoc(record(user))).data() ?? null
export const saveAccount = (user, { playlist, bio }) => setDoc(record(user), { playlist, bio })

export const readPhoto = async (user) => (await getDoc(playlist(user))).data()?.image.toUint8Array() ?? null
export const savePlaylist = (user, link, image) => setDoc(playlist(user), { link, image: Bytes.fromUint8Array(image) })

// Takes someone's page and picture off the site. Their page name is kept for a return, unless they are leaving.
export async function takeDown(uid, leaving = true) {
  const shown = doc(database, 'shown', uid)
  const slug = (await getDoc(shown)).data()?.slug
  if (!slug) return
  const batch = writeBatch(database)
  batch.delete(doc(database, 'profiles', slug))
  batch.delete(doc(database, 'pictures', slug))
  if (leaving) batch.delete(shown)
  await batch.commit()
}

export async function deleteAccount(user) {
  // Google asks for a fresh sign-in before an account can go, so ask before removing anything.
  await reauthenticateWithPopup(user, new GoogleAuthProvider())
  // Refused only while the rule for it is not published, when there can be nothing to remove.
  const unlessRefused = (error) => { if (error.code !== 'permission-denied') throw error }
  await takeDown(user.uid).catch(unlessRefused)
  await deleteDoc(playlist(user)).catch(unlessRefused)
  await deleteDoc(doc(database, 'reviews', user.uid)).catch(unlessRefused)
  await deleteDoc(record(user))
  await deleteUser(user)
}
