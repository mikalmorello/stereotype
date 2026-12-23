import { useCallback, useState } from 'react'
import { Outlet, useLocation, useMatch } from 'react-router-dom'
import { getProfile } from '../lib/profiles.js'
import Dock from './Dock.jsx'

const silent = { slug: null, playing: false, track: 0 }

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
  const stop = useCallback(() => setNow(silent), [])

  // One player for the person being viewed and one for whoever is playing. Sorted so
  // React never reorders them: moving a Spotify iframe in the page reloads it.
  const slugs = [...new Set([viewed, now.slug])].filter((s) => s && getProfile(s)).sort()
  const mini = now.slug && now.slug !== viewed

  return (
    <div className={mini ? 'with-mini' : undefined}>
      <Outlet context={now} />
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
