// The only place accounts are signed in, read or written. Loaded only on /account.
import { initializeApp } from 'firebase/app'
import {
  GoogleAuthProvider, deleteUser, getAuth, onAuthStateChanged, reauthenticateWithPopup, signInWithPopup, signOut,
} from 'firebase/auth'
import { deleteDoc, doc, getDoc, getFirestore, setDoc } from 'firebase/firestore/lite'

// Public by design: what each person may do is decided by firestore.rules.
const app = initializeApp({
  apiKey: 'AIzaSyDpXUMV05kQ-bav7xdzjiTXwgUJyVymnWQ',
  authDomain: 'stereotype-c5a73.firebaseapp.com',
  projectId: 'stereotype-c5a73',
  appId: '1:143426178011:web:ce9131fd0c71810137b5fe',
})
const auth = getAuth(app)
const record = (user) => doc(getFirestore(app), 'accounts', user.uid)

export const watchUser = (listener) => onAuthStateChanged(auth, listener)
export const signIn = () => signInWithPopup(auth, new GoogleAuthProvider())
export const leave = () => signOut(auth)
export const readAccount = async (user) => (await getDoc(record(user))).data() ?? null
export const saveAccount = (user, { playlist, bio }) => setDoc(record(user), { playlist, bio })

export async function deleteAccount(user) {
  // Google asks for a fresh sign-in before an account can go, so ask before removing anything.
  await reauthenticateWithPopup(user, new GoogleAuthProvider())
  await deleteDoc(record(user))
  await deleteUser(user)
}
