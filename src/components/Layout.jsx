import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Outlet, useLocation, useMatch } from 'react-router-dom'
import { getProfile } from '../lib/profiles.js'
import { DRAWN_FACES, pictureOf } from '../lib/look.js'
import { toggleMotion, useStillness } from '../lib/motion.js'
import Dock from './Dock.jsx'
import SkipToPlayer from './SkipToPlayer.jsx'

const silent = { slug: null, playing: false, track: 0 }

// Keyboard focus is dropped when the thing holding it leaves the page.
const focusIsLost = () => document.activeElement === document.body || !document.activeElement?.getClientRects().length
const focusPage = () => document.querySelector('main')?.focus({ preventScroll: true })

// Stays mounted across page changes, so music carries on while people browse.
export default function Layout() {
  const [now, setNow] = useState(silent)
  const viewed = useMatch('/p/:slug')?.params.slug
  const { pathname } = useLocation()

  // `started` is true only when a player goes from quiet to playing: that one takes over.
  const onPlayback = useCallback((slug, playing, track, started) => {
    setNow((prev) => {
      if (!started && prev.slug !== slug) return prev
      if (prev.slug === slug && prev.playing === playing && prev.track === track) return prev
      return { slug, playing, track }
    })
  }, [])
  const stop = useCallback(() => {
    flushSync(() => setNow(silent))
    if (focusIsLost()) focusPage()
  }, [])

  // Moving between pages never reloads, so say what changed: put focus on the new page,
  // or, when stepping from person to person with focus kept, describe who is showing.
  const [spoken, setSpoken] = useState('')
  const shown = useRef(pathname)
  useEffect(() => {
    if (shown.current === pathname) return
    shown.current = pathname
    const person = viewed && getProfile(viewed)
    if (focusIsLost()) {
      focusPage()
      setSpoken('')
    } else {
      setSpoken(person ? [pictureOf(person, DRAWN_FACES).alt, person.blurb].filter(Boolean).join('. ') : '')
    }
  }, [pathname, viewed])

  const still = useStillness()

  // One player for the person being viewed and one for whoever is playing. Sorted so
  // React never reorders them: moving a Spotify iframe in the page reloads it.
  const slugs = [...new Set([viewed, now.slug])].filter((s) => s && getProfile(s)).sort()
  const mini = now.slug && now.slug !== viewed

  return (
    <div className={mini ? 'with-mini' : undefined}>
      {mini && <SkipToPlayer slug={now.slug}>Go to what’s playing</SkipToPlayer>}
      <p className="sr-only" role="status">{spoken}</p>
      <Outlet context={now} />
      <footer className="band">
        <button onClick={toggleMotion}>{still ? 'Turn on animations' : 'Turn off animations'}</button>
      </footer>
      {slugs.map((slug) => (
        <Dock
          key={slug}
          profile={getProfile(slug)}
          mode={slug === viewed ? 'inline' : 'mini'}
          pathname={pathname}
          onPlayback={onPlayback}
          onClose={stop}
        />
      ))}
    </div>
  )
}
