import { useEffect, useState } from 'react'
import { backdropStyle } from '../lib/backdrops.js'
import { imageSrcSet, imageUrl, isStored } from '../lib/images/index.js'
import { fetchStored, useStored } from '../lib/images/stored.js'
import { DRAWN_FACES, pictureOf } from '../lib/look.js'

// The last loaded address of each photo, at whatever size.
const loaded = new Map()

// Fetches a photo ahead of time, so moving to that person never shows a gap.
export function preloadFace(profile, width) {
  const { photo } = pictureOf(profile, DRAWN_FACES)
  if (isStored(photo)) fetchStored(photo)
  else new Image().src = imageUrl(photo, { width })
}

// A person's picture. Shows a size that is already loaded until the wanted one is
// ready, so a face never blinks out between pages. Falls back to their drawn face when the photo cannot load.
export default function Face(props) {
  const { photo } = pictureOf(props.profile, DRAWN_FACES)
  return isStored(photo) ? <StoredFace {...props} photo={photo} /> : <Picture {...props} />
}

// Only the color behind them shows until their picture has come from the database.
function StoredFace({ photo, ...props }) {
  const url = useStored(photo)
  useEffect(() => { fetchStored(photo) }, [photo])
  if (url) return <Picture {...props} />
  const { profile, alt, note, className } = props
  return (
    <img
      className={[className, 'cutout'].filter(Boolean).join(' ')}
      style={backdropStyle(profile.backdrop)}
      src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
      alt={alt ?? [profile.alt, note].filter(Boolean).join(' ')}
    />
  )
}

function Picture({ profile, width, sizes, alt, note, hold = 0, ...rest }) {
  const [broken, setBroken] = useState(null)
  const [ready, setReady] = useState(null)
  const picture = pictureOf(profile, DRAWN_FACES || broken === profile.slug)
  const wanted = imageUrl(picture.photo, { width })
  const src = sizes || ready === wanted ? wanted : loaded.get(picture.photo) ?? wanted

  useEffect(() => {
    if (src === wanted) return
    let current = true
    // `hold` leaves the small picture in place while it is travelling.
    const start = setTimeout(() => {
      const image = new Image()
      image.src = wanted
      image.decode().then(() => { if (current) setReady(wanted) }, () => {})
    }, hold)
    return () => { current = false; clearTimeout(start) }
  }, [src, wanted, hold])

  // A photo that has to be fetched fades in. One already here shows at once, so page
  // changes are not left with an empty frame.
  const arrive = (img) => { if (img && !img.complete && !loaded.has(picture.photo)) img.classList.add('arriving') }
  const arrived = (img) => img.classList.remove('arriving')

  return (
    <img
      {...rest}
      // The stylesheet frames a cutout differently from a full photograph.
      className={[rest.className, picture.photo === profile.cutout && 'cutout'].filter(Boolean).join(' ') || undefined}
      ref={arrive}
      style={picture === profile.drawn ? undefined : backdropStyle(profile.backdrop)}
      key={picture.photo}
      src={src}
      srcSet={sizes && imageSrcSet(picture.photo)}
      sizes={sizes}
      alt={alt ?? [picture.alt, note].filter(Boolean).join(' ')}
      onLoad={(e) => { arrived(e.currentTarget); loaded.set(picture.photo, e.currentTarget.currentSrc) }}
      onError={(e) => { arrived(e.currentTarget); if (profile.drawn && picture !== profile.drawn) setBroken(profile.slug) }}
    />
  )
}
