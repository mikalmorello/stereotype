import { useState } from 'react'
import { imageSrcSet, imageUrl } from '../lib/images/index.js'
import { pictureOf, useDrawn } from '../lib/look.js'

// A person's picture. Falls back to their drawn face when the photo cannot load.
export default function Face({ profile, width, sizes, alt, note, ...rest }) {
  const drawn = useDrawn()
  const [broken, setBroken] = useState(null)
  const picture = pictureOf(profile, drawn || broken === profile.photo)

  return (
    <img
      {...rest}
      key={picture.photo}
      src={imageUrl(picture.photo, { width })}
      srcSet={sizes && imageSrcSet(picture.photo)}
      sizes={sizes}
      alt={alt ?? [picture.alt, note].filter(Boolean).join(' ')}
      onError={() => { if (profile.drawn && picture === profile) setBroken(profile.photo) }}
    />
  )
}
