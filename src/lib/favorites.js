// The only place favorites are read or written, so accounts can replace browser storage later.
import { useSyncExternalStore } from 'react'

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

export const savedSlugs = () => current

function emit(next) {
  current = next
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

export const useFavorites = () => useSyncExternalStore(subscribe, () => current)
