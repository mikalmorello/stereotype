// The only place profiles are read. They come from the database, with the built-in
// JSON as the fallback.
import { useSyncExternalStore } from 'react'
import builtIn from '../data/profiles.json'
import { BETA } from './site.js'

// Public by design: visitors may only read published people (see firestore.rules).
const DOCUMENTS = 'projects/stereotype-c5a73/databases/(default)/documents'
const DATABASE = `https://firestore.googleapis.com/v1/${DOCUMENTS}`
// How many people are asked for at a time, and shown per "Load more".
export const PAGE = 24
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

const profileFrom = (document) => ({ slug: document.name.split('/').pop(), ...unwrapFields(document.fields) })
const wanted = (p) => p.published && (BETA || p.role !== 'test')

// Fisher-Yates, so a batch never arrives in the database's alphabetical order.
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}

// The wall's list, in the order it grows; everyone read so far, on the wall or not;
// and links that turned out to lead to nobody.
let order = []
const known = new Map()
const missing = new Set()

// Each visit starts somewhere else in the database and goes round once.
const letter = () => String.fromCharCode(97 + Math.floor(Math.random() * 26))
const start = letter() + letter()
let after = null
let wrapped = false
let done = false

let version = 0
const listeners = new Set()
function changed() {
  version += 1
  listeners.forEach((notify) => notify())
}
const subscribe = (notify) => {
  listeners.add(notify)
  return () => listeners.delete(notify)
}
// Redraws the caller whenever more people arrive.
export const useProfiles = () => useSyncExternalStore(subscribe, () => version)

const cursor = (slug, before) => ({ values: [{ referenceValue: `${DOCUMENTS}/profiles/${slug}` }], before })

async function query(limit) {
  const structuredQuery = {
    // Asked for up front so the rules can refuse anyone asking for too many.
    limit,
    from: [{ collectionId: 'profiles' }],
    where: {
      fieldFilter: { field: { fieldPath: 'published' }, op: 'EQUAL', value: { booleanValue: true } },
    },
    orderBy: [{ field: { fieldPath: '__name__' } }],
  }
  if (after) structuredQuery.startAt = cursor(after, false)
  else if (!wrapped) structuredQuery.startAt = cursor(start, true)
  if (wrapped) structuredQuery.endAt = cursor(start, true)
  const response = await fetch(`${DATABASE}:runQuery`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ structuredQuery }),
    signal: AbortSignal.timeout(PATIENCE_MS),
  })
  if (!response.ok) throw new Error(`Database answered ${response.status}`)
  return (await response.json()).filter((row) => row.document).map((row) => profileFrom(row.document))
}

async function nextBatch() {
  const batch = []
  while (batch.length < PAGE && !done) {
    const asked = PAGE - batch.length
    const found = await query(asked)
    batch.push(...found)
    if (found.length) after = found.at(-1).slug
    if (found.length === asked) break
    if (wrapped) done = true
    else {
      wrapped = true
      after = null
    }
  }
  return batch
}

function add(batch) {
  const listed = new Set(order.map((p) => p.slug))
  const fresh = batch.filter((p) => wanted(p) && !listed.has(p.slug))
  fresh.forEach((p) => known.set(p.slug, p))
  order = [...order, ...shuffle(fresh)]
}

let loading = null

// The next batch for the wall. One request at a time, however many ask.
export function loadMore() {
  if (done) return Promise.resolve()
  loading ??= nextBatch()
    .then((batch) => {
      if (!order.length && !batch.length) throw new Error('Database returned nobody')
      add(batch)
    })
    .catch((error) => {
      console.warn('Using the built-in profiles.', error)
      add(builtIn)
      done = true
    })
    .finally(() => {
      loading = null
      changed()
    })
  return loading
}

async function fetchOne(slug) {
  let found
  try {
    const response = await fetch(`${DATABASE}/profiles/${encodeURIComponent(slug)}`, {
      signal: AbortSignal.timeout(PATIENCE_MS),
    })
    // Refused and not found both mean there is nobody to show.
    if (response.ok) found = profileFrom(await response.json())
    else if (response.status !== 403 && response.status !== 404) throw new Error(`Database answered ${response.status}`)
  } catch (error) {
    console.warn('Using the built-in profile.', error)
    found = builtIn.find((p) => p.slug === slug)
  }
  if (found && wanted(found)) known.set(slug, found)
  else missing.add(slug)
}

const asking = new Map()

// Reads particular people the wall has not reached: a direct link, someone saved or liked.
export async function ensureProfiles(slugs) {
  const unread = slugs.filter((slug) => !known.has(slug) && !missing.has(slug))
  if (!unread.length) return
  await Promise.all(unread.map((slug) => {
    if (!asking.has(slug)) asking.set(slug, fetchOne(slug).finally(() => asking.delete(slug)))
    return asking.get(slug)
  }))
  changed()
}

// Liked people who are not published are never asked for: the database refuses, and the
// browser logs that as an error.
const shown = new Set(builtIn.map((p) => p.slug))
// A profile shows a few of the people someone likes, never the whole list.
const LIKES_SHOWN = 6
export const likesToRead = (profile) => (profile?.likes ?? []).filter((slug) => shown.has(slug)).slice(0, LIKES_SHOWN)

// Call once, before the first render, with anyone the first page needs.
export async function loadProfiles(needed = []) {
  await loadMore()
  await ensureProfiles(needed)
}

export const listProfiles = () => order
export const hasMore = () => !done
export const getProfile = (slug) => known.get(slug)
export const isMissing = (slug) => missing.has(slug)

// Whom this person likes. Curated by hand until accounts exist.
export const getLikes = (slug) => likesToRead(getProfile(slug)).map(getProfile).filter(Boolean)

// Steps along the wall's list, fetching the next batch before the end is reached.
export function getNeighbor(slug, step) {
  const i = order.findIndex((p) => p.slug === slug)
  if (i >= order.length - 3) loadMore()
  return order[(i + step + order.length) % order.length]
}
