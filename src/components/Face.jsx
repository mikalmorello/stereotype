import { useEffect, useState } from 'react'
import { backdropStyle } from '../lib/backdrops.js'
import { imageSrcSet, imageUrl } from '../lib/images/index.js'
import { DRAWN_FACES, pictureOf } from '../lib/look.js'

// The last loaded address of each photo, at whatever size.
const loaded = new Map()

// Fetches a photo ahead of time, so moving to that person never shows a gap.
export function preloadFace(profile, width) {
  new Image().src = imageUrl(pictureOf(profile, DRAWN_FACES).photo, { width })
}

// A person's picture. Shows a size that is already loaded until the wanted one is
// ready, so a face never blinks out between pages. Falls back to their drawn face when the photo cannot load.
export default function Face({ profile, width, sizes, alt, note, ...rest }) {
  const [broken, setBroken] = useState(null)
  const [ready, setReady] = useState(null)
  const picture = pictureOf(profile, DRAWN_FACES || broken === profile.slug)
  const wanted = imageUrl(picture.photo, { width })
  const src = sizes || ready === wanted ? wanted : loaded.get(picture.photo) ?? wanted

  useEffect(() => {
    if (src === wanted) return
    let current = true
    const image = new Image()
    image.src = wanted
    image.decode().then(() => { if (current) setReady(wanted) }, () => {})
    return () => { current = false }
  }, [src, wanted])

  return (
    <img
      {...rest}
      style={picture === profile.drawn ? undefined : backdropStyle(profile.backdrop)}
      key={picture.photo}
      src={src}
      srcSet={sizes && imageSrcSet(picture.photo)}
      sizes={sizes}
      alt={alt ?? [picture.alt, note].filter(Boolean).join(' ')}
      onLoad={(e) => loaded.set(picture.photo, e.currentTarget.currentSrc)}
      onError={() => { if (profile.drawn && picture !== profile.drawn) setBroken(profile.slug) }}
    />
  )
}
