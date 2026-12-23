// Forgives typed and pasted links: capitals, doubled or trailing slashes, spaces and
// stray punctuation. Slugs and routes are all lowercase letters, numbers and hyphens.
export function tidyPath(pathname, base) {
  const root = base.replace(/\/$/, '')
  const rest = pathname.toLowerCase().startsWith(root.toLowerCase()) ? pathname.slice(root.length) : pathname
  const parts = rest
    .replace(/%[0-9a-f]{2}/gi, '')
    .toLowerCase()
    .replace(/index\.html$/, '')
    .split('/')
    .map((part) => part.replace(/[^a-z0-9-]/g, ''))
    .filter(Boolean)
  return `${root}/${parts.join('/')}`
}
