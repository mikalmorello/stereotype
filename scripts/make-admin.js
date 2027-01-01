// Makes one person an admin, or stops them being one: node scripts/make-admin.js <email> [--remove]
// They must have signed in on the site once. Needs: gcloud auth application-default login
import { applicationDefault, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { getFirestore } from 'firebase-admin/firestore'

const [email, flag] = process.argv.slice(2)
if (!email?.includes('@')) throw new Error('Give the email address of a Google account that has signed in')
initializeApp({ credential: applicationDefault(), projectId: 'stereotype-c5a73' })

const { uid } = await getAuth().getUserByEmail(email)
const entry = getFirestore().doc(`admins/${uid}`)
if (flag === '--remove') await entry.delete()
else await entry.set({})
console.log(flag === '--remove' ? 'No longer an admin' : 'Now an admin')
