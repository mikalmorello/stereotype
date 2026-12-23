// Cuts every stock photo out of its background with scripts/cutout.js, the same free,
// on-device macOS tool used for the first two portraits. Run on a Mac: npm run cutouts
// Results land in playground/people/, which is not committed. Finished ones are skipped.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { unsplashUrl } from '../src/lib/images/unsplash.js'

if (process.platform !== 'darwin') throw new Error('This needs a Mac: it uses macOS Vision.')

const folder = resolve('playground/people')
mkdirSync(folder, { recursive: true })
const people = JSON.parse(readFileSync('src/data/profiles.json', 'utf8')).filter((p) => p.photo.startsWith('unsplash/'))
const failed = []

for (const { slug, photo } of people) {
  const source = `${folder}/${slug}.jpg`
  const cutout = `${folder}/${slug}.png`
  if (existsSync(cutout)) continue
  try {
    const response = await fetch(`${unsplashUrl(photo, { width: 1600 }).replace('&auto=format', '')}&fm=jpg`)
    if (!response.ok) throw new Error(`photo answered ${response.status}`)
    writeFileSync(source, Buffer.from(await response.arrayBuffer()))
    // Written under another name first, so an interrupted run never leaves half a cutout.
    execFileSync('osascript', ['-l', 'JavaScript', 'scripts/cutout.js', source, `${cutout}.part`])
    renameSync(`${cutout}.part`, cutout)
    console.log(`done    ${slug}`)
  } catch (error) {
    failed.push(slug)
    console.error(`FAILED  ${slug}: ${error.message}`)
  }
}
console.log(`${people.length - failed.length} of ${people.length} cut out, in playground/people`)
if (failed.length) process.exitCode = 1
