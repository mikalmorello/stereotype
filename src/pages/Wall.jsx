import { useLayoutEffect } from 'react'
import { Link, useLocation, useOutletContext, useViewTransitionState } from 'react-router-dom'
import { getProfile, listProfiles } from '../lib/profiles.js'
import { useFavorites } from '../lib/favorites.js'
import { pictureOf, toggleDrawn, useDrawn } from '../lib/look.js'
import Face from '../components/Face.jsx'
import Pattern from '../components/Pattern.jsx'

// Where each list was scrolled to, so going back lands where you were.
const scrolled = {}

function Tile({ profile: p, eager, saved, list, playing, beat }) {
  // Only the face being opened or closed is carried across the page change.
  const moving = useViewTransitionState(`/p/${p.slug}`)

  return (
    <li style={{ '--beat': `${beat}s` }}>
      <Link
        id={`tile-${p.slug}`}
        to={`/p/${p.slug}`}
        state={{ list }}
        className={[saved && 'saved', playing && 'now'].filter(Boolean).join(' ') || undefined}
        viewTransition
        onClick={() => { scrolled[list] = window.scrollY }}
        style={moving ? { viewTransitionName: 'face' } : undefined}
      >
        <Face
          profile={p}
          width={600}
          sizes="(max-width: 560px) 50vw, (max-width: 999px) 25vw, 17vw"
          loading={eager ? 'eager' : 'lazy'}
          note={[saved && '(kept)', playing && '(playing)'].filter(Boolean).join(' ')}
        />
        {playing && <span className="eq" aria-hidden="true"><i /><i /><i /></span>}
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
  const now = useOutletContext()
  const drawn = useDrawn()
  const player = now.playing ? getProfile(now.slug) : null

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
    <main className={player ? 'wall playing' : 'wall'}>
      <header className="band masthead" style={{ '--glow-a': player && pictureOf(player, drawn).colors[0] }}>
        <Pattern name={player?.pattern} />
        <h1>Stereotype</h1>
        <p>{savedOnly ? 'The people you’re keeping on this device.' : 'A new way to discover music'}</p>
        <button className="pill" aria-pressed={drawn} onClick={toggleDrawn}>Animated</button>
        {savedOnly
          ? <Link className="pill" to="/">Everyone</Link>
          : <Link className="pill" to="/favorites">Keepers ({saved.length})</Link>}
      </header>
      {shown.length === 0 && <p className="band empty">No keepers yet. Open a face and press Keep.</p>}
      <ul className="grid">
        {shown.map((p, i) => (
          <Tile
            key={p.slug}
            playing={player?.slug === p.slug}
            beat={-((i % 6) + Math.floor(i / 6)) * 0.22}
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
