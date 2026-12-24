// Remembers that someone is signed in, so the menu can name its link without loading the sign-in code.
const KEY = 'stereotype:signed-in'

export const wasSignedIn = () => {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export const rememberSignIn = (signedIn) => {
  try {
    if (signedIn) localStorage.setItem(KEY, '1')
    else localStorage.removeItem(KEY)
  } catch {
    // Storage blocked: the menu just says "Sign in".
  }
}
