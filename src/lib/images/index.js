// Turns a profile's photo key into a URL, so data never stores hosted URLs.
// Keys under "samples/" are files in /public; "people/" cutouts are served by Cloudinary,
// with the copy in /public kept as the source. Keys under "unsplash/" are
// stock photos for test users; "pictures/" are approved people's, kept in the database and
// without an address until fetched (see stored.js); anything else is a Cloudinary key.
import { createCloudinary } from './cloudinary.js'
import { storedUrl } from './stored.js'
import { unsplashUrl } from './unsplash.js'

// The cloud name is public: it is part of every photo address.
const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'xttbohhz'
const cloud = createCloudinary({ cloudName })
const isLocal = (key) => key.startsWith('samples/')
export const isStored = (key) => Boolean(key?.startsWith('pictures/'))
const isStock = (key) => key.startsWith('unsplash/')
// A cutout is uploaded under its file name: people/lantern-owl.webp is lantern-owl.
const publicId = (key) => key.replace(/^people\/(.+)\.webp$/, '$1')

export function imageUrl(key, options) {
  if (isLocal(key)) return `${import.meta.env.BASE_URL}${key}`
  if (isStock(key)) return unsplashUrl(key, options)
  if (isStored(key)) return storedUrl(key)
  return cloud.url(publicId(key), options)
}

export function imageSrcSet(key, widths = [300, 600, 900]) {
  if (isLocal(key) || isStored(key)) return undefined
  return widths.map((w) => `${imageUrl(key, { width: w })} ${w}w`).join(', ')
}
