// The one place that decides whether anything moves. Follows the device's reduced
// motion setting until the visitor picks for themselves with the switch in the footer.
// The stylesheet reads the answer from <html data-motion="on|off">.
import { useSyncExternalStore } from 'react'

const KEY = 'stereotype:motion'
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
const listeners = new Set()

function read() {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

let choice = read()

// For motion started from code; the stylesheet turns its own off.
export const stillness = () => (choice === 'on' || choice === 'off' ? choice === 'off' : reduced.matches)

function apply() {
  document.documentElement.dataset.motion = stillness() ? 'off' : 'on'
  listeners.forEach((notify) => notify())
}

export function toggleMotion() {
  choice = stillness() ? 'on' : 'off'
  try {
    localStorage.setItem(KEY, choice)
  } catch {
    // Storage blocked: keep the choice for this visit only.
  }
  apply()
}

function subscribe(notify) {
  listeners.add(notify)
  return () => listeners.delete(notify)
}

export const useStillness = () => useSyncExternalStore(subscribe, stillness)

reduced.addEventListener('change', apply)
apply()
