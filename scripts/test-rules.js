// Checks firestore.rules against a local emulator. Run with: npm run test:rules
const host = process.env.FIRESTORE_EMULATOR_HOST
if (!host) throw new Error('No emulator running. Use npm run test:rules')

const base = `http://${host}/v1/projects/demo-stereotype/databases/(default)/documents`
const admin = { Authorization: 'Bearer owner' } // the emulator lets this skip the rules

const call = (path, method = 'GET', body, headers = {}) =>
  fetch(base + path, { method, headers, body: body && JSON.stringify(body) })

const doc = (fields) => ({ fields })
const published = (value) => doc({ published: { booleanValue: value } })

for (const [path, data] of [
  ['/profiles/shown', published(true)],
  ['/profiles/hidden', published(false)],
  ['/names/shown', doc({ name: { stringValue: 'Test' } })],
]) {
  const res = await call(path, 'PATCH', data, admin)
  if (!res.ok) throw new Error(`Setup failed for ${path}: ${res.status}`)
}

const query = (where, limit = 200) => ({ structuredQuery: { from: [{ collectionId: 'profiles' }], where, limit } })
const onlyPublished = {
  fieldFilter: { field: { fieldPath: 'published' }, op: 'EQUAL', value: { booleanValue: true } },
}

const cases = [
  ['read a published profile', 200, '/profiles/shown'],
  ['list published profiles', 200, ':runQuery', 'POST', query(onlyPublished)],
  ['list published profiles past the limit', 403, ':runQuery', 'POST', query(onlyPublished, 201)],
  ['list published profiles with no limit', 403, ':runQuery', 'POST', query(onlyPublished, null)],
  ['read an unpublished profile', 403, '/profiles/hidden'],
  ['list every profile', 403, ':runQuery', 'POST', query()],
  ['read a name', 403, '/names/shown'],
  ['list names', 403, '/names'],
  ['add a profile', 403, '/profiles/new', 'PATCH', published(true)],
  ['change a profile', 403, '/profiles/shown', 'PATCH', published(false)],
  ['delete a profile', 403, '/profiles/shown', 'DELETE'],
  ['add a name', 403, '/names/new', 'PATCH', doc({})],
]

let failed = 0
for (const [label, expected, path, method, body] of cases) {
  const { status } = await call(path, method, body)
  if (status !== expected) failed++
  console.log(`${status === expected ? 'ok  ' : 'FAIL'} ${label}: ${status}`)
}
if (failed) process.exit(1)
console.log(`${cases.length} rule checks passed`)
