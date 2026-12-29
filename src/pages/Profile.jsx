import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useOutletContext, useParams } from 'react-router-dom'
import { ensureProfiles, getLikes, getNeighbor, getProfile, isMissing, likesToRead, useProfiles } from '../lib/profiles.js'
import { DRAWN_FACES, pictureOf } from '../lib/look.js'
import { toggleFavorite, useFavorites } from '../lib/favorites.js'
import { backdropStyle } from '../lib/backdrops.js'
import Face, { preloadFace } from '../components/Face.jsx'
import Pattern from '../components/Pattern.jsx'
import Hearts from '../components/Hearts.jsx'
import NotFound from './NotFound.jsx'
import Loading from '../components/Loading.jsx'
import SkipToPlayer from '../components/SkipToPlayer.jsx'
import { stillness } from '../lib/motion.js'
import { LIGHT } from '../lib/preview.js'
import { useTitle } from '../lib/title.js'

// Tapping the tag explains it, for screens with no mouse to hover.
function TestTag() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className="test-tag" aria-expanded={open} onClick={() => setOpen(!open)} onBlur={() => setOpen(false)}
        // Escape closes the note first, before it means "back to the wall".
        onKeyDown={(e) => { if (open && e.key === 'Escape') { e.stopPropagation(); setOpen(false) } }}>
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 3h6M10 3v6L4.500 18.500A1.700 1.700 0 0 0 6 21h12a1.700 1.700 0 0 0 1.500-2.500L14 9V3M7.500 15h9" />
        </svg>
        Test profile
      </button>
      {/* Always present, because screen readers only announce changes inside a region they know. */}
      <div role="status">{open && <p className="test-note">Not a real member. The bio and music are made up.</p>}</div>
    </>
  )
}

export default function Profile() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const version = useProfiles()
  const profile = getProfile(slug)
  // This person, then whomever they like, if the wall has not reached them.
  useEffect(() => { ensureProfiles([slug, ...likesToRead(profile)]) }, [slug, profile])
  const saved = useFavorites().includes(slug)
  useTitle(profile && (profile.blurb ?? 'Profile'))
  // Where "back" goes: the wall, or their saved people if that is where they came from.
  const list = useLocation().state?.list ?? '/'

  // Moved here from another person, which fades across rather than growing out of the wall.
  const last = useRef(slug)
  const stepped = useRef(false)
  if (last.current !== slug) {
    last.current = slug
    stepped.current = true
  }

  // What is playing drives the background, only on that person's page.
  const now = useOutletContext()
  const playing = now.slug === slug && now.playing

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  useEffect(() => {
    if (!profile) return
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'Escape') navigate(list, { state: { from: slug }, viewTransition: true })
      if (e.key === 'ArrowLeft') navigate(`/p/${getNeighbor(slug, -1).slug}`, { state: { list }, viewTransition: true })
      if (e.key === 'ArrowRight') navigate(`/p/${getNeighbor(slug, 1).slug}`, { state: { list }, viewTransition: true })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [slug, profile, navigate, list])

  useEffect(() => {
    if (!profile || DRAWN_FACES) return
    for (const step of [-1, 1]) preloadFace(getNeighbor(slug, step), 1200)
  }, [slug, profile, version])

  // Which person was just saved, and a count so each save starts the hearts afresh.
  const [burst, setBurst] = useState(null)
  useEffect(() => {
    if (!burst) return
    const done = setTimeout(() => setBurst(null), 4000)
    return () => clearTimeout(done)
  }, [burst])

  // A sideways swipe on the portrait goes to the neighbor; up and down still scrolls.
  const touch = useRef(null)
  const swipeStart = (e) => { touch.current = e.touches.length === 1 ? e.touches[0] : null }
  const swipeEnd = (e) => {
    const from = touch.current
    if (!from) return
    const x = e.changedTouches[0].clientX - from.clientX
    const y = e.changedTouches[0].clientY - from.clientY
    if (Math.abs(x) < 60 || Math.abs(x) < Math.abs(y) * 1.5) return
    navigate(`/p/${getNeighbor(slug, x < 0 ? 1 : -1).slug}`, { state: { list }, viewTransition: true })
  }

  if (!profile) return isMissing(slug) ? <NotFound /> : <Loading />

  const likes = getLikes(slug)
  const [first, second = first] = pictureOf(profile, DRAWN_FACES).colors
  // Swapping the two colors on each new song makes the change visible.
  const swap = now.slug === slug && now.track % 2 === 1

  return (
    <main
      tabIndex={-1}
      className={['profile', playing && 'playing', stepped.current && 'stepped'].filter(Boolean).join(' ')}
      style={{ '--glow-a': swap ? second : first, '--glow-b': swap ? first : second }}
    >
      {/* A new panel for each person, so their saved color and pattern are simply there:
          the flood and the fades play only when something changes on the same person. */}
      <div
        key={slug}
        className={saved ? 'portrait saved' : 'portrait'}
        style={backdropStyle(profile.backdrop)}
        onTouchStart={swipeStart}
        onTouchEnd={swipeEnd}
      >
        <Pattern name={profile.pattern} />
        {burst?.slug === slug && saved && <Hearts key={burst.n} />}
        <Face key={slug} profile={profile} width={1200} hold={LIGHT ? 450 : 0} />
        {profile.role === 'test' && <TestTag key={`t-${slug}`} />}
        {/* Keeping someone happens on their picture, and floods it with color. */}
        <button key={`k-${slug}`} className="keep" aria-pressed={saved} onClick={(e) => {
          // The heart pops when someone is saved, not each time their page opens.
          if (!saved && !stillness()) e.currentTarget.querySelector('svg').animate({ scale: [1, 1.5, 1] }, { duration: 400, easing: 'ease-out' })
          if (!saved && !stillness()) setBurst((last) => ({ slug, n: (last?.n ?? 0) + 1 }))
          toggleFavorite(slug)
        }}>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 21C5 16 2 12.5 2 8.6 2 5.5 4.400 3 7.4 3c1.900 0 3.600 1 4.600 2.600C13 4 14.700 3 16.600 3 19.600 3 22 5.500 22 8.600 22 12.500 19 16 12 21Z" />
          </svg>
          <span>{saved ? 'Saved' : 'Save'}</span>
        </button>
      </div>
      <div className="info band">
        <div className="ambient" aria-hidden="true"><span /><span /></div>
        <Pattern key={`i-${slug}`} name={profile.pattern} />
        <nav>
          <Link className="back" to={list} state={{ from: slug }} viewTransition>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <rect x="1" y="1" width="7" height="7" rx="2" />
              <rect x="10" y="1" width="7" height="7" rx="2" />
              <rect x="1" y="10" width="7" height="7" rx="2" />
              <rect x="10" y="10" width="7" height="7" rx="2" />
            </svg>
            {list === '/' ? 'Back to the wall' : 'Back to saved'}
          </Link>
          <Link to={`/p/${getNeighbor(slug, -1).slug}`} state={{ list }} viewTransition aria-label="Previous person">←</Link>
          <Link to={`/p/${getNeighbor(slug, 1).slug}`} state={{ list }} viewTransition aria-label="Next person">→</Link>
          <SkipToPlayer slug={slug}>Go to the playlist</SkipToPlayer>
        </nav>
        {/* Names are for admin use only and never shown. */}
        <h1 key={`h-${slug}`} className={profile.blurb ? 'blurb' : 'sr-only'}>{profile.blurb ?? 'Profile'}</h1>
        {/* The player is drawn over this space by the layout, so it can outlive the page. */}
        <div key={`p-${slug}`} className="player-slot" data-slot={slug} />
        {likes.length > 0 && (
          <section key={`l-${slug}`} className="likes">
            <h2>They like</h2>
            <ul role="list">
              {likes.map((p) => (
                <li key={p.slug}>
                  <Link to={`/p/${p.slug}`} state={{ list }} viewTransition style={backdropStyle(p.backdrop)}>
                    <Face profile={p} width={300} loading="lazy" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  )
}
