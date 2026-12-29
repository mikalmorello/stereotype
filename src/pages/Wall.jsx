import { useEffect, useLayoutEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Link, useLocation, useOutletContext, useViewTransitionState } from 'react-router-dom'
import { PAGE, ensureProfiles, getProfile, hasMore, listProfiles, loadMore, useProfiles } from '../lib/profiles.js'
import { useFavorites } from '../lib/favorites.js'
import { DRAWN_FACES, pictureOf } from '../lib/look.js'
import { backdropStyle } from '../lib/backdrops.js'
import Brand from '../components/Brand.jsx'
import Menu from '../components/Menu.jsx'
import SavedLink from '../components/SavedLink.jsx'
import Face, { preloadFace } from '../components/Face.jsx'
import Pattern from '../components/Pattern.jsx'
import Drawing from '../components/Drawing.jsx'
import { useTitle } from '../lib/title.js'
import { wasSignedIn } from '../lib/signedIn.js'
import { SHELF } from '../lib/preview.js'

// Where each list was scrolled to, so going back lands where you were.
const scrolled = {}
// How many faces each list had open, kept for the same reason.
const opened = {}

function Tile({ profile: p, eager, saved, list, playing }) {
  // Only the face being opened or closed is carried across the page change.
  const moving = useViewTransitionState(`/p/${p.slug}`)

  return (
    <li>
      <Link
        id={`tile-${p.slug}`}
        to={`/p/${p.slug}`}
        state={{ list }}
        className={[saved && 'saved', playing && 'now', moving && 'moving'].filter(Boolean).join(' ') || undefined}
        viewTransition
        // The large photo is asked for early, so it is sharp as it grows.
        onPointerDown={() => preloadFace(p, 1200)}
        onClick={() => { scrolled[list] = window.scrollY }}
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
  useProfiles()
  const all = listProfiles()
  const saved = favorites.map(getProfile).filter(Boolean)
  // Saves made in another tab may be people not read yet.
  useEffect(() => { ensureProfiles(favorites) }, [favorites])
  const shown = savedOnly ? saved : all
  const list = savedOnly ? '/favorites' : '/'
  // Coming back from someone further down (by way of previous and next) opens up to them.
  const [count, setCount] = useState(() => {
    const at = shown.findIndex((p) => p.slug === from)
    return Math.max(opened[list] ?? PAGE, Math.ceil((at + 1) / PAGE) * PAGE)
  })
  opened[list] = count
  const now = useOutletContext()
  const shelf = SHELF && savedOnly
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

  // The list can grow behind the page, as people are stepped through on profiles.
  const more = shown.length > count || (!savedOnly && hasMore())
  const [busy, setBusy] = useState(false)
  const showMore = async () => {
    setBusy(true)
    if (!savedOnly && shown.length < count + PAGE) await loadMore()
    const next = (savedOnly ? shown : listProfiles())[count]
    flushSync(() => {
      setCount(count + PAGE)
      setBusy(false)
    })
    // The button may be gone now, so carry on from the first new face.
    if (next) document.getElementById(`tile-${next.slug}`)?.focus({ preventScroll: true })
  }

  return (
    <main tabIndex={-1} className={['wall', player && 'playing', shelf && 'shelf'].filter(Boolean).join(' ')}>
      <header className="band masthead" style={{ '--glow-a': player && pictureOf(player, DRAWN_FACES).colors[0] }}>
        <Pattern name={player?.pattern} />
        <Brand heading />
        <p>{savedOnly ? 'People you’ve saved' : 'A new way to discover music'}</p>
        <SavedLink n={saved.length} on={savedOnly} />
        <Menu />
      </header>
      {shelf && shown.length > 0 && (
        <div className="band side">
          <h2><b>{shown.length}</b> saved</h2>
          <p>Open a face to hear what they play.</p>
          <Drawing name="keepers" />
        </div>
      )}
      {shown.length === 0 && (
        <div className="band empty">
          <Drawing name="keepers" />
          <p>Nothing saved yet. Open a face and tap the heart.</p>
        </div>
      )}
      {shown.length > 0 && (
        <ul className="grid" role="list">
          {shown.slice(0, count).map((p, i) => (
            <Tile
              key={p.slug}
              playing={player?.slug === p.slug}
              profile={p}
              eager={i < 8}
              saved={favorites.includes(p.slug)}
              list={list}
            />
          ))}
        </ul>
      )}
      {more && (
        <div className="band more">
          <button type="button" className="pill" onClick={showMore} disabled={busy}>{busy ? 'Loading…' : 'Load more'}</button>
        </div>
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
