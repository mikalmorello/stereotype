// The only place profiles are read. They come from the database, with the built-in
// JSON as the fallback.
import builtIn from '../data/profiles.json'
import { BETA } from './site.js'

// Public by design: visitors may only read published people (see firestore.rules).
const DATABASE =
  'https://firestore.googleapis.com/v1/projects/stereotype-c5a73/databases/(default)/documents:runQuery'
// The rules refuse any query that could return an unpublished person.
const PUBLISHED_ONLY = {
  structuredQuery: {
    // Asked for up front so the rules can refuse anyone asking for more.
    limit: 200,
    from: [{ collectionId: 'profiles' }],
    where: {
      fieldFilter: { field: { fieldPath: 'published' }, op: 'EQUAL', value: { booleanValue: true } },
    },
  },
}
// Longest a visitor waits on the database before getting the built-in profiles.
const PATIENCE_MS = 2500

// Firestore wraps every value in its type, e.g. { stringValue: 'teal' }.
function unwrap(value) {
  const [type, inner] = Object.entries(value)[0]
  if (type === 'mapValue') return unwrapFields(inner.fields)
  if (type === 'arrayValue') return (inner.values ?? []).map(unwrap)
  if (type === 'integerValue') return Number(inner)
  return inner
}
const unwrapFields = (fields = {}) =>
  Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, unwrap(value)]))

async function fromDatabase() {
  const response = await fetch(DATABASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(PUBLISHED_ONLY),
    signal: AbortSignal.timeout(PATIENCE_MS),
  })
  if (!response.ok) throw new Error(`Database answered ${response.status}`)
  const rows = await response.json()
  const found = rows
    .filter((row) => row.document)
    .map(({ document }) => ({ slug: document.name.split('/').pop(), ...unwrapFields(document.fields) }))
  if (!found.length) throw new Error('Database returned nobody')
  return found
}

let shuffled = []

// Call once, before the first render: everything below reads what this loads.
export async function loadProfiles() {
  const all = await fromDatabase().catch((error) => {
    console.warn('Using the built-in profiles.', error)
    return builtIn
  })
  shuffled = all.filter((p) => p.published && (BETA || p.role !== 'test'))
  // Shuffled once per page load: a new order each visit, stable while browsing.
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
}

export const listProfiles = () => shuffled

export const getProfile = (slug) => shuffled.find((p) => p.slug === slug)

// Whom this person likes. Curated by hand until accounts exist.
export const getLikes = (slug) => (getProfile(slug)?.likes ?? []).map(getProfile).filter(Boolean)

export function getNeighbor(slug, step) {
  const i = shuffled.findIndex((p) => p.slug === slug)
  return shuffled[(i + step + shuffled.length) % shuffled.length]
}
