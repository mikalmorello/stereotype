import { useEffect } from 'react'
import { Link, useLocation, useViewTransitionState } from 'react-router-dom'
import { listProfiles } from '../lib/profiles.js'
import { useFavorites } from '../lib/favorites.js'
import { imageSrcSet, imageUrl } from '../lib/images/index.js'

function Tile({ profile: p, eager, saved, list }) {
  // Only the face being opened or closed is carried across the page change.
  const moving = useViewTransitionState(`/p/${p.slug}`)

  return (
    <li>
      <Link
        id={`tile-${p.slug}`}
        to={`/p/${p.slug}`}
        state={{ list }}
        className={saved ? 'saved' : undefined}
        viewTransition
      >
        <img
          src={imageUrl(p.photo, { width: 600 })}
          srcSet={imageSrcSet(p.photo)}
          sizes="(max-width: 560px) 50vw, (max-width: 999px) 25vw, 17vw"
          loading={eager ? 'eager' : 'lazy'}
          alt={saved ? `${p.alt} (saved)` : p.alt}
          style={moving ? { viewTransitionName: 'face' } : undefined}
        />
      </Link>
    </li>
  )
}

export default function Wall({ savedOnly = false }) {
  const from = useLocation().state?.from
  const favorites = useFavorites()
  const all = listProfiles()
  const saved = all.filter((p) => favorites.includes(p.slug))
  const shown = savedOnly ? saved : all

  // Coming back from a profile, land on the face you left.
  useEffect(() => {
    if (from) document.getElementById(`tile-${from}`)?.focus()
  }, [from])

  return (
    <main>
      <header className="band masthead">
        <h1>Stereotype</h1>
        <p>{savedOnly ? 'The faces you saved on this device.' : 'Pick a face. Hear what they really listen to.'}</p>
        {savedOnly
          ? <Link className="pill" to="/">Everyone</Link>
          : <Link className="pill" to="/favorites">Saved ({saved.length})</Link>}
      </header>
      {shown.length === 0 && <p className="band empty">Nothing saved yet. Open a face and press Save.</p>}
      <ul className="grid">
        {shown.map((p, i) => (
          <Tile
            key={p.slug}
            profile={p}
            eager={i < 8}
            saved={favorites.includes(p.slug)}
            list={savedOnly ? '/favorites' : '/'}
          />
        ))}
      </ul>
      <footer className="band">Preview. The people, songs and artists are made-up samples.</footer>
    </main>
  )
}
