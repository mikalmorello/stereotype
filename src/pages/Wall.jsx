import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { listProfiles } from '../lib/profiles.js'
import { imageSrcSet, imageUrl } from '../lib/images/index.js'

export default function Wall() {
  const from = useLocation().state?.from

  // Coming back from a profile, land on the face you left.
  useEffect(() => {
    if (from) document.getElementById(`tile-${from}`)?.focus()
  }, [from])

  return (
    <main>
      <header className="band masthead">
        <h1>Stereotype</h1>
        <p>Pick a face. Hear what they really listen to.</p>
      </header>
      <ul className="grid">
        {listProfiles().map((p, i) => (
          <li key={p.slug}>
            <Link id={`tile-${p.slug}`} to={`/p/${p.slug}`}>
              <img
                src={imageUrl(p.photo, { width: 600 })}
                srcSet={imageSrcSet(p.photo)}
                sizes="(max-width: 560px) 50vw, (max-width: 999px) 25vw, 17vw"
                loading={i < 8 ? 'eager' : 'lazy'}
                alt={p.alt}
              />
            </Link>
          </li>
        ))}
      </ul>
      <footer className="band">Preview. The people, songs and artists are made-up samples.</footer>
    </main>
  )
}
