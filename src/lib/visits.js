// Decides when to mention donating: after someone has opened several people, never
// again once dismissed. Kept in this browser only and never sent anywhere.
const KEY = 'stereotype:donate'
const ENOUGH = 10

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? {}
  } catch {
    return {}
  }
}

let state = { opened: 0, dismissed: false, ...read() }

function save(change) {
  state = { ...state, ...change }
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Storage blocked: count this visit only.
  }
}

export const countOpened = () => { if (state.opened < ENOUGH) save({ opened: state.opened + 1 }) }
export const dismissDonate = () => save({ dismissed: true })
export const timeToAsk = () => state.opened >= ENOUGH && !state.dismissed
