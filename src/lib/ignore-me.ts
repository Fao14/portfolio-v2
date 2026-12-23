// Lets Faith's own devices stay out of the visitor numbers.
// Signing in to /analytics marks the device; Vercel Analytics then skips its visits.

const KEY = 'fo-dont-count-me'

export function isIgnored() {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export function setIgnored(ignore: boolean) {
  try {
    if (ignore) localStorage.setItem(KEY, '1')
    else localStorage.removeItem(KEY)
  } catch {
    /* storage unavailable: this device keeps being counted */
  }
}
