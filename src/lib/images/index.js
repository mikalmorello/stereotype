// Turns a profile's photo key into a URL, so data never stores hosted URLs.
// Keys under "samples/" or "people/" are files in /public; keys under "unsplash/" are
// stock photos for test users; anything else is a Cloudinary key.
import { createCloudinary } from './cloudinary.js'
import { unsplashUrl } from './unsplash.js'

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const cloud = cloudName ? createCloudinary({ cloudName }) : null
const isLocal = (key) => key.startsWith('samples/') || key.startsWith('people/')
const isStock = (key) => key.startsWith('unsplash/')

export function imageUrl(key, options) {
  if (isLocal(key)) return `${import.meta.env.BASE_URL}${key}`
  if (isStock(key)) return unsplashUrl(key, options)
  return cloud?.url(key, options)
}

export function imageSrcSet(key, widths = [300, 600, 900]) {
  if (isLocal(key) || (!isStock(key) && !cloud)) return undefined
  return widths.map((w) => `${imageUrl(key, { width: w })} ${w}w`).join(', ')
}
