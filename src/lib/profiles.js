// The only place profiles are read, so a database can replace the JSON later.
import all from '../data/profiles.json'

// Set to false to take every test user off the site.
const SHOW_TEST_USERS = true

const published = all.filter((p) => p.published && (SHOW_TEST_USERS || p.role !== 'test'))

// Shuffled once per page load: a new order each visit, stable while browsing.
const shuffled = [...published]
for (let i = shuffled.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1))
  ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
}

export const listProfiles = () => shuffled

export const getProfile = (slug) => shuffled.find((p) => p.slug === slug)

// Whom this person likes. Curated by hand until accounts exist.
export const getLikes = (slug) => (getProfile(slug)?.likes ?? []).map(getProfile).filter(Boolean)

export function getNeighbor(slug, step) {
  const i = shuffled.findIndex((p) => p.slug === slug)
  return shuffled[(i + step + shuffled.length) % shuffled.length]
}
