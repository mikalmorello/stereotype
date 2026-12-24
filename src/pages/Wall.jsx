import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useOutletContext, useViewTransitionState } from 'react-router-dom'
import { getProfile, listProfiles } from '../lib/profiles.js'
import { useFavorites } from '../lib/favorites.js'
import { DRAWN_FACES, pictureOf } from '../lib/look.js'
import { backdropStyle } from '../lib/backdrops.js'
import Brand from '../components/Brand.jsx'
import Menu from '../components/Menu.jsx'
import Face from '../components/Face.jsx'
import Pattern from '../components/Pattern.jsx'
import Drawing from '../components/Drawing.jsx'
import { stillness } from '../lib/motion.js'
import { useTitle } from '../lib/title.js'

// Where each list was scrolled to, so going back lands where you were.
const scrolled = {}
// The saved count last shown, to notice when it has changed.
let counted

// The heart: the way to the saved view, filled once anyone is saved, popping when that changes.
// On the saved view it shows as pressed in, and leads back to everyone.
function SavedLink({ n, on = false }) {
  const ref = useRef(null)
  useEffect(() => {
    if (counted !== undefined && counted !== n && !stillness()) {
      ref.current.animate({ scale: [1, 1.45, 1] }, { duration: 600, delay: 200, easing: 'ease-out' })
    }
    counted = n
  }, [n])
  return (
    <Link className={['pill round', n && 'kept', on && 'on'].filter(Boolean).join(' ')} to={on ? '/' : '/favorites'} viewTransition aria-label={on ? 'Show everyone' : `Saved people (${n})`}>
      <svg ref={ref} viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
        <path d="M12 21C5 16 2 12.5 2 8.6 2 5.5 4.400 3 7.4 3c1.900 0 3.600 1 4.600 2.600C13 4 14.700 3 16.600 3 19.600 3 22 5.500 22 8.600 22 12.500 19 16 12 21Z" />
      </svg>
    </Link>
  )
}

// How long a saved person's wave takes to fill their picture. Matches the stylesheet.
const FILL = 180

function Tile({ profile: p, eager, saved, list, playing }) {
  // A saved person's color fills up first, so their full page follows from what was there.
  const [filling, setFilling] = useState(false)
  const navigate = useNavigate()
  const waiting = useRef()
  useEffect(() => () => clearTimeout(waiting.current), [])
  // Only the face being opened or closed is carried across the page change.
  const moving = useViewTransitionState(`/p/${p.slug}`)

  return (
    <li>
      <Link
        id={`tile-${p.slug}`}
        to={`/p/${p.slug}`}
        state={{ list }}
        className={[saved && 'saved', filling && 'filling', playing && 'now'].filter(Boolean).join(' ') || undefined}
        viewTransition
        onClick={(e) => {
          scrolled[list] = window.scrollY
          // A new tab or window opens as usual.
          if (!saved || stillness() || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
          e.preventDefault()
          setFilling(true)
          clearTimeout(waiting.current)
          waiting.current = setTimeout(() => navigate(`/p/${p.slug}`, { state: { list }, viewTransition: true }), FILL)
        }}
        style={{ ...backdropStyle(p.backdrop), viewTransitionName: moving ? 'face' : undefined }}
      >
        <Face
          profile={p}
          width={600}
          sizes="(max-width: 560px) 50vw, (max-width: 999px) 25vw, 17vw"
          loading={eager ? 'eager' : 'lazy'}
          note={[saved && '(saved)', playing && '(playing)'].filter(Boolean).join(' ')}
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
  const player = now.playing ? getProfile(now.slug) : null
  useTitle(savedOnly ? 'Saved people' : '')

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
    <main tabIndex={-1} className={player ? 'wall playing' : 'wall'}>
      <header className="band masthead" style={{ '--glow-a': player && pictureOf(player, DRAWN_FACES).colors[0] }}>
        <Pattern name={player?.pattern} />
        <Brand heading />
        <p>{savedOnly ? 'The people you’ve saved on this device.' : 'A new way to discover music'}</p>
        <SavedLink n={saved.length} on={savedOnly} />
        <Menu />
      </header>
      {shown.length === 0 && (
        <div className="band empty">
          <Drawing name="keepers" />
          <p>Nothing saved yet. Open a face and press Save.</p>
        </div>
      )}
      {shown.length > 0 && (
        <ul className="grid" role="list">
          {shown.map((p, i) => (
            <Tile
              key={p.slug}
              playing={player?.slug === p.slug}
              profile={p}
              eager={i < 8}
              saved={favorites.includes(p.slug)}
              list={savedOnly ? '/favorites' : '/'}
            />
          ))}
        </ul>
      )}
    </main>
  )
}
