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
  ['/admins/boss', doc({})],
]) {
  const res = await call(path, 'PATCH', data, admin)
  if (!res.ok) throw new Error(`Setup failed for ${path}: ${res.status}`)
}

const query = (where, limit = 24) => ({ structuredQuery: { from: [{ collectionId: 'profiles' }], where, limit } })
const onlyPublished = {
  fieldFilter: { field: { fieldPath: 'published' }, op: 'EQUAL', value: { booleanValue: true } },
}

const cases = [
  ['read a published profile', 200, '/profiles/shown'],
  ['list published profiles', 200, ':runQuery', 'POST', query(onlyPublished)],
  ['list published profiles past the limit', 403, ':runQuery', 'POST', query(onlyPublished, 25)],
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

// The emulator accepts an unsigned token, so a sign-in can be played.
const as = (uid, provider = 'google.com') => {
  const part = (value) => Buffer.from(JSON.stringify(value)).toString('base64url')
  const now = Math.floor(Date.now() / 1000)
  const claims = { sub: uid, user_id: uid, aud: 'demo-stereotype', iat: now, exp: now + 600,
    iss: 'https://securetoken.google.com/demo-stereotype', firebase: { sign_in_provider: provider } }
  return { Authorization: `Bearer ${part({ alg: 'none', typ: 'JWT' })}.${part(claims)}.` }
}
const account = (more = {}) => doc({
  playlist: { stringValue: 'https://soundcloud.com/a/sets/b' },
  bio: { stringValue: 'Hello' },
  ...more,
})
cases.push(
  ['make my account', 200, '/accounts/me', 'PATCH', account(), as('me')],
  ['read my account', 200, '/accounts/me', 'GET', undefined, as('me')],
  ['read another account', 403, '/accounts/me', 'GET', undefined, as('you')],
  ['read an account signed out', 403, '/accounts/me'],
  ['list accounts', 403, '/accounts', 'GET', undefined, as('me')],
  ['write another account', 403, '/accounts/me', 'PATCH', account(), as('you')],
  ['sign in some other way', 403, '/accounts/them', 'PATCH', account(), as('them', 'password')],
  ['give myself a role', 403, '/accounts/me', 'PATCH', account({ role: { stringValue: 'admin' } }), as('me')],
  ['a long bio', 403, '/accounts/me', 'PATCH', account({ bio: { stringValue: 'x'.repeat(101) } }), as('me')],
  ['another kind of link', 403, '/accounts/me', 'PATCH', account({ playlist: { stringValue: 'https://example.com/x' } }), as('me')],
  ['delete another account', 403, '/accounts/me', 'DELETE', undefined, as('you')],
  ['delete my account', 200, '/accounts/me', 'DELETE', undefined, as('me')],
)

const entry = (bytes, more = {}) => doc({
  link: { stringValue: 'https://soundcloud.com/a/sets/b' },
  image: { bytesValue: Buffer.alloc(bytes, 1).toString('base64') },
  ...more,
})
const mine = '/accounts/me/playlists/default'
cases.push(
  ['add my playlist and photo', 200, mine, 'PATCH', entry(1000), as('me')],
  ['read it', 200, mine, 'GET', undefined, as('me')],
  ['read another person’s', 403, mine, 'GET', undefined, as('you')],
  ['read one signed out', 403, mine],
  ['write another person’s', 403, mine, 'PATCH', entry(10), as('you')],
  ['a second playlist, not yet', 403, '/accounts/me/playlists/two', 'PATCH', entry(10), as('me')],
  ['a photo that is too big', 403, mine, 'PATCH', entry(307201), as('me')],
  ['extra fields', 403, mine, 'PATCH', entry(10, { role: { stringValue: 'admin' } }), as('me')],
  ['words in place of a photo', 403, mine, 'PATCH', entry(10, { image: { stringValue: 'x' } }), as('me')],
  ['another kind of link', 403, mine, 'PATCH', entry(10, { link: { stringValue: 'https://example.com/x' } }), as('me')],
  ['delete another person’s', 403, mine, 'DELETE', undefined, as('you')],
  ['delete mine', 200, mine, 'DELETE', undefined, as('me')],
)

const review = (more = {}) => ({
  writes: [{
    update: {
      name: 'projects/demo-stereotype/databases/(default)/documents/reviews/them',
      fields: {
        state: { stringValue: 'approved' },
        playlist: { stringValue: 'https://soundcloud.com/a/sets/b' },
        bio: { stringValue: 'Hello' },
        photo: { stringValue: 'a'.repeat(64) },
        ...more,
      },
    },
    updateTransforms: [{ fieldPath: 'at', setToServerValue: 'REQUEST_TIME' }],
  }],
})
const accounts = (limit) => ({ structuredQuery: { from: [{ collectionId: 'accounts' }], limit } })
const theirs = '/accounts/them/playlists/default'
cases.push(
  ['someone makes an account', 200, '/accounts/them', 'PATCH', account(), as('them')],
  ['with a photo', 200, theirs, 'PATCH', entry(1000), as('them')],
  ['admin lists accounts', 200, ':runQuery', 'POST', accounts(24), as('boss')],
  ['admin lists too many', 403, ':runQuery', 'POST', accounts(25), as('boss')],
  ['anyone else lists accounts', 403, ':runQuery', 'POST', accounts(24), as('me')],
  ['admin signed in some other way', 403, ':runQuery', 'POST', accounts(24), as('boss', 'password')],
  ['admin sees a photo', 200, theirs, 'GET', undefined, as('boss')],
  ['admin changes someone’s words', 403, '/accounts/them', 'PATCH', account(), as('boss')],
  ['admin approves', 200, ':commit', 'POST', review(), as('boss')],
  ['admin makes up a state', 403, ':commit', 'POST', review({ state: { stringValue: 'x' } }), as('boss')],
  ['approve myself', 403, ':commit', 'POST', review(), as('them')],
  ['admin reads a review', 200, '/reviews/them', 'GET', undefined, as('boss')],
  ['read my review', 403, '/reviews/them', 'GET', undefined, as('them')],
  ['see that I am an admin', 200, '/admins/boss', 'GET', undefined, as('boss')],
  ['see who else is', 403, '/admins/boss', 'GET', undefined, as('me')],
  ['make myself an admin', 403, '/admins/me', 'PATCH', doc({}), as('me')],
  ['admin makes another admin', 403, '/admins/me', 'PATCH', doc({}), as('boss')],
  ['remove another person’s review', 403, '/reviews/them', 'DELETE', undefined, as('me')],
  ['remove my review', 200, '/reviews/them', 'DELETE', undefined, as('them')],
  ['admin removes a photo', 200, theirs, 'DELETE', undefined, as('boss')],
  ['admin removes an account', 200, '/accounts/them', 'DELETE', undefined, as('boss')],
)

let failed = 0
for (const [label, expected, path, method, body, headers] of cases) {
  const { status } = await call(path, method, body, headers)
  if (status !== expected) failed++
  console.log(`${status === expected ? 'ok  ' : 'FAIL'} ${label}: ${status}`)
}
if (failed) process.exit(1)
console.log(`${cases.length} rule checks passed`)
