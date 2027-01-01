// Pictures kept in the database, for approved people. Each is fetched once per visit.
import { useSyncExternalStore } from 'react'

const DATABASE = 'https://firestore.googleapis.com/v1/projects/stereotype-c5a73/databases/(default)/documents'
const urls = new Map()
const asked = new Map()
const listeners = new Set()

export const storedUrl = (key) => urls.get(key)

export function fetchStored(key) {
  if (!asked.has(key)) {
    asked.set(key, fetch(`${DATABASE}/${key}`)
      .then(async (response) => {
        if (!response.ok) throw new Error(`Database answered ${response.status}`)
        const { fields } = await response.json()
        const bytes = Uint8Array.from(atob(fields.image.bytesValue), (c) => c.charCodeAt(0))
        urls.set(key, URL.createObjectURL(new Blob([bytes])))
        listeners.forEach((notify) => notify())
      })
      .catch((error) => {
        console.warn('A picture could not be loaded.', error)
        // Asked for again the next time it is needed.
        asked.delete(key)
      }))
  }
  return asked.get(key)
}

const subscribe = (notify) => {
  listeners.add(notify)
  return () => listeners.delete(notify)
}
export const useStored = (key) => useSyncExternalStore(subscribe, () => urls.get(key))
