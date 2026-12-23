// Fails the build when profile data is broken.
import { existsSync, readFileSync } from 'node:fs'
import { patterns } from '../src/lib/patterns.js'
import { colorways, wallpapers } from '../src/lib/wallpapers.js'

const profiles = JSON.parse(readFileSync('src/data/profiles.json', 'utf8'))
const errors = []
const slugs = new Set()
const text = (v) => typeof v === 'string' && v.trim() !== ''

profiles.forEach((p, i) => {
  const fail = (msg) => errors.push(`${p.slug ?? `entry ${i}`}: ${msg}`)
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug ?? '')) fail('slug must be lowercase words and hyphens')
  if (slugs.has(p.slug)) fail('slug is used twice')
  slugs.add(p.slug)
  for (const key of ['name', 'photo', 'alt']) if (!text(p[key])) fail(`${key} is required`)
  if (p.photo?.startsWith('samples/') && !existsSync(`public/${p.photo}`)) fail(`missing file public/${p.photo}`)
  if (p.blurb !== undefined && (!text(p.blurb) || p.blurb.length > 100)) fail('blurb must be 1 to 100 characters')
  if (!Array.isArray(p.colors) || !p.colors.length || !p.colors.every((c) => /^#[0-9a-f]{6}$/i.test(c))) fail('colors must be hex values')
  if (typeof p.published !== 'boolean') fail('published must be true or false')
  if (p.pattern !== undefined && !Object.hasOwn(patterns, p.pattern)) fail(`pattern must be one of: ${Object.keys(patterns).join(', ')}`)
  for (const [key, choices] of [['wallpaper', wallpapers], ['colorway', colorways]]) {
    if (p[key] !== undefined && !Object.hasOwn(choices, p[key])) fail(`${key} must be one of: ${Object.keys(choices).join(', ')}`)
  }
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
