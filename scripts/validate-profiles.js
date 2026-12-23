// Fails the build when profile data is broken.
import { existsSync, readFileSync } from 'node:fs'
import { isHandle } from '../src/lib/handles.js'
import { backdrops } from '../src/lib/backdrops.js'
import { patterns } from '../src/lib/patterns.js'

const profiles = JSON.parse(readFileSync('src/data/profiles.json', 'utf8'))
const roles = ['user', 'admin', 'test']
const errors = []
// Unsplash keys start with the upload time, in seconds or milliseconds.
const uploaded = (key) => { const t = Number(key.match(/photo-(\d+)/)?.[1]); return t < 1e11 ? t * 1000 : t }
// Realistic AI photos became common after this, so newer stock photos are not trusted.
const AI_ERA = Date.UTC(2022, 7, 1)
const slugs = new Set()
const text = (v) => typeof v === 'string' && v.trim() !== ''

profiles.forEach((p, i) => {
  const fail = (msg) => errors.push(`${p.slug ?? `entry ${i}`}: ${msg}`)
  if (!isHandle(p.slug)) fail('slug must be two words from src/lib/handles.js; run npm run handle')
  if (slugs.has(p.slug)) fail('slug is used twice')
  slugs.add(p.slug)
  for (const key of ['name', 'photo', 'alt']) if (!text(p[key])) fail(`${key} is required`)
  if (p.drawn !== undefined && !text(p.drawn.alt)) fail('drawn needs alt')
  if (p.drawn !== undefined && !p.drawn.photo?.startsWith('samples/')) fail('drawn photo must be under samples/')
  if (p.photo?.startsWith('unsplash/') && p.role !== 'test') fail('stock photos are for test users only')
  if (p.photo?.startsWith('unsplash/') && !(uploaded(p.photo) < AI_ERA)) fail('stock photo must be from before August 2022, to rule out AI images')
  for (const { photo } of [p, p.drawn ?? {}]) {
    if (photo?.startsWith('samples/') && !existsSync(`public/${photo}`)) fail(`missing file public/${photo}`)
  }
  if (p.cutout !== undefined) {
    if (!p.cutout.startsWith('people/') || !existsSync(`public/${p.cutout}`)) fail('cutout must be a file under public/people/')
    if (!Object.hasOwn(backdrops, p.backdrop)) fail(`backdrop must be one of: ${Object.keys(backdrops).join(', ')}`)
  }
  if (p.blurb !== undefined && (!text(p.blurb) || p.blurb.length > 100)) fail('blurb must be 1 to 100 characters')
  for (const { colors } of [p, p.drawn ?? p]) {
    if (!Array.isArray(colors) || !colors.length || !colors.every((c) => /^#[0-9a-f]{6}$/i.test(c))) fail('colors must be hex values')
  }
  if (!roles.includes(p.role)) fail(`role must be one of: ${roles.join(', ')}`)
  if (typeof p.published !== 'boolean') fail('published must be true or false')
  if (p.pattern !== undefined && !Object.hasOwn(patterns, p.pattern)) fail(`pattern must be one of: ${Object.keys(patterns).join(', ')}`)
  if (p.likes !== undefined) {
    const ok = Array.isArray(p.likes) && new Set(p.likes).size === p.likes.length &&
      p.likes.every((s) => s !== p.slug && profiles.some((o) => o.slug === s))
    if (!ok) fail('likes must be other profiles\' slugs, each listed once')
  }
  if (p.playlist !== undefined) {
    if (!/^https:\/\/open\.spotify\.com\/playlist\/[A-Za-z0-9]+(\?.*)?$/.test(p.playlist)) fail('playlist must be a Spotify playlist link')
  } else if (!p.sample?.tracks?.length) fail('playlist is required')
})

if (errors.length) {
  console.error(`Profile data is invalid:\n  ${errors.join('\n  ')}`)
  process.exit(1)
}
console.log(`${profiles.length} profiles OK`)
