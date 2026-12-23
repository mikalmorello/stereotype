// Prints an unused profile link name. Run it again for a different one.
import { readFileSync } from 'node:fs'
import { newHandle } from '../src/lib/handles.js'

console.log(newHandle(JSON.parse(readFileSync('src/data/profiles.json', 'utf8')).map((p) => p.slug)))
