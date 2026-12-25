import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useOutletContext, useViewTransitionState } from 'react-router-dom'
import { getProfile, listProfiles } from '../lib/profiles.js'
import { useFavorites } from '../lib/favorites.js'
import { DRAWN_FACES, pictureOf } from '../lib/look.js'
import { backdropStyle } from '../lib/backdrops.js'
import Brand from '../components/Brand.jsx'
import Menu from '../components/Menu.jsx'
import SavedLink from '../components/SavedLink.jsx'
import Face from '../components/Face.jsx'
import Pattern from '../components/Pattern.jsx'
import Drawing from '../components/Drawing.jsx'
import { stillness } from '../lib/motion.js'
import { useTitle } from '../lib/title.js'
import { wasSignedIn } from '../lib/signedIn.js'

// Where each list was scrolled to, so going back lands where you were.
const scrolled = {}

// When to open a saved person's page: their wave is nearly at the top by then.
const FILL = 350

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
        className={[saved && 'saved', filling && 'filling', playing && 'now', moving && 'moving'].filter(Boolean).join(' ') || undefined}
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
          <p>Nothing saved yet. Open a face and tap the heart.</p>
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
      {/* An invitation after the last face, for anyone not signed in here. */}
      {!savedOnly && !wasSignedIn() && (
        <section className="band join" aria-labelledby="join-title">
          <h2 id="join-title">Add your playlist</h2>
          <p>Create an account to save it. It won’t show here yet.</p>
          <Link className="pill solid" to="/account" viewTransition>Create account</Link>
        </section>
      )}
    </main>
  )
}
