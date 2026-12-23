// Real photos or the drawn faces: the visitor's choice, kept on this device.
import { useSyncExternalStore } from 'react'

const KEY = 'stereotype:drawn'
const listeners = new Set()

function read() {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

let drawn = read()

export function toggleDrawn() {
  drawn = !drawn
  try {
    localStorage.setItem(KEY, drawn ? '1' : '0')
  } catch {
    // Storage blocked or full: keep the choice for this visit only.
  }
  listeners.forEach((notify) => notify())
}

function subscribe(notify) {
  listeners.add(notify)
  return () => listeners.delete(notify)
}

export const useDrawn = () => useSyncExternalStore(subscribe, () => drawn)

// The photo, alt text and colors to show. People without a drawn face keep their photo.
export const pictureOf = (profile, isDrawn) => (isDrawn && profile.drawn) || profile
