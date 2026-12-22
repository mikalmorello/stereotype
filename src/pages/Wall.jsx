import { useLayoutEffect } from 'react'
import { Link, useLocation, useViewTransitionState } from 'react-router-dom'
import { listProfiles } from '../lib/profiles.js'
import { useFavorites } from '../lib/favorites.js'
import { imageSrcSet, imageUrl } from '../lib/images/index.js'

// Where each list was scrolled to, so going back lands where you were.
const scrolled = {}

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
        onClick={() => { scrolled[list] = window.scrollY }}
        style={moving ? { viewTransitionName: 'face' } : undefined}
      >
        <img
          src={imageUrl(p.photo, { width: 600 })}
          srcSet={imageSrcSet(p.photo)}
          sizes="(max-width: 560px) 50vw, (max-width: 999px) 25vw, 17vw"
          loading={eager ? 'eager' : 'lazy'}
          alt={saved ? `${p.alt} (saved)` : p.alt}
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

  // Runs before the transition takes its picture, so the face has somewhere to land.
  useLayoutEffect(() => {
    window.scrollTo(0, (from && scrolled[savedOnly ? '/favorites' : '/']) || 0)
    const tile = from && document.getElementById(`tile-${from}`)
    if (!tile) return
    const { top, bottom } = tile.getBoundingClientRect()
    if (top < 0 || bottom > window.innerHeight) tile.scrollIntoView({ block: 'center' })
    tile.focus({ preventScroll: true })
  }, [from, savedOnly])

  return (
    <main>
      <header className="band masthead">
        <h1>Stereotype</h1>
        <p>{savedOnly ? 'The faces you saved on this device.' : 'Discover music through people.'}</p>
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
    </main>
  )
}
