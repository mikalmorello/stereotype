// Copies profiles.json into Firestore. Add --dry-run to only print what would be written.
// Needs one Google sign-in first: gcloud auth application-default login
import { readFileSync } from 'node:fs'

const PROJECT = 'stereotype-c5a73'
const profiles = JSON.parse(readFileSync('src/data/profiles.json', 'utf8'))

// Names live apart from the public profile, because rules cannot hide a single field.
const docs = profiles.flatMap(({ slug, name, ...profile }) => [
  [`profiles/${slug}`, profile],
  [`names/${slug}`, { name }],
])

if (process.argv.includes('--dry-run')) {
  docs.forEach(([path, data]) => console.log(path, JSON.stringify(data)))
} else {
  const { applicationDefault, initializeApp } = await import('firebase-admin/app')
  const { getFirestore } = await import('firebase-admin/firestore')
  initializeApp({ credential: applicationDefault(), projectId: PROJECT })
  const db = getFirestore()
  const batch = db.batch()
  docs.forEach(([path, data]) => batch.set(db.doc(path), data))
  await batch.commit()
}
console.log(`${docs.length} documents ${process.argv.includes('--dry-run') ? 'ready' : 'written'}`)
