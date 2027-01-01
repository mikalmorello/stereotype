// The only place favorites are read or written, so accounts can replace browser storage later.
import { useSyncExternalStore } from 'react'
import builtIn from '../data/profiles.json'
import { isHandle } from './handles.js'

const KEY = 'stereotype:favorites'
const listeners = new Set()

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

let current = read()

// Saved links that lead to nobody, such as those from before the links were renamed, are
// left in storage but not shown or asked for.
const shown = new Set(builtIn.map((p) => p.slug))
const real = (slug) => shown.has(slug) || isHandle(slug)
let listed = current.filter(real)

export const savedSlugs = () => listed

function emit(next) {
  current = next
  listed = next.filter(real)
  listeners.forEach((notify) => notify())
}

window.addEventListener('storage', (e) => {
  if (e.key === KEY || e.key === null) emit(read())
})

export function toggleFavorite(slug) {
  const next = current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug]
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Storage blocked or full: keep the choice for this visit only.
  }
  emit(next)
}

function subscribe(notify) {
  listeners.add(notify)
  return () => listeners.delete(notify)
}

export const useFavorites = () => useSyncExternalStore(subscribe, () => listed)
