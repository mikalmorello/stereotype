// Turns a profile's photo key into a URL, so data never stores hosted URLs.
// Keys under "samples/" are files in /public; anything else is a Cloudinary key.
import { createCloudinary } from './cloudinary.js'

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const cloud = cloudName ? createCloudinary({ cloudName }) : null
const isLocal = (key) => key.startsWith('samples/')

export function imageUrl(key, options) {
  if (isLocal(key)) return `${import.meta.env.BASE_URL}${key}`
  return cloud?.url(key, options)
}

export function imageSrcSet(key, widths = [300, 600, 900]) {
  if (isLocal(key) || !cloud) return undefined
  return widths.map((w) => `${cloud.url(key, { width: w })} ${w}w`).join(', ')
}
