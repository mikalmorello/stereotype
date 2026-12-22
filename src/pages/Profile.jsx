import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { getLikes, getNeighbor, getProfile } from '../lib/profiles.js'
import { imageUrl } from '../lib/images/index.js'
import { toggleFavorite, useFavorites } from '../lib/favorites.js'
import Player from '../components/Player.jsx'
import Pattern from '../components/Pattern.jsx'
import NotFound from './NotFound.jsx'

export default function Profile() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const profile = getProfile(slug)
  const saved = useFavorites().includes(slug)
  // Where "back" goes: the wall, or the saved list if that is where they came from.
  const list = useLocation().state?.list ?? '/'

  // What is playing drives the background. Tied to a slug so it resets between people.
  const [playback, setPlayback] = useState({ slug: null, playing: false, track: 0 })
  const onPlayback = useCallback((playing, track) => setPlayback({ slug, playing, track }), [slug])
  const playing = playback.slug === slug && playback.playing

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

  if (!profile) return <NotFound />

  const photo = imageUrl(profile.photo, { width: 900 })
  const likes = getLikes(slug)
  const [first, second = first] = profile.colors
  // Swapping the two colors on each new song makes the change visible.
  const swap = playback.slug === slug && playback.track % 2 === 1

  return (
    <main
      className={playing ? 'profile playing' : 'profile'}
      style={{ '--glow-a': swap ? second : first, '--glow-b': swap ? first : second }}
    >
      <div className={saved ? 'portrait saved' : 'portrait'}>
        <Pattern name={profile.pattern} />
        <img key={slug} src={photo} alt={profile.alt} />
      </div>
      <div className="info band">
        <div className="ambient" aria-hidden="true"><span /><span /></div>
        <Pattern name={profile.pattern} />
        <nav>
          <Link to={list} state={{ from: slug }} viewTransition>{list === '/' ? 'Back to the wall' : 'Back to saved'}</Link>
          <Link to={`/p/${getNeighbor(slug, -1).slug}`} state={{ list }} viewTransition aria-label="Previous person">←</Link>
          <Link to={`/p/${getNeighbor(slug, 1).slug}`} state={{ list }} viewTransition aria-label="Next person">→</Link>
        </nav>
        {/* Names are for admin use only and never shown. */}
        <h1 key={`h-${slug}`} className={profile.blurb ? 'blurb' : 'sr-only'}>{profile.blurb ?? 'Profile'}</h1>
        <button key={`s-${slug}`} className="pill save" aria-pressed={saved} onClick={() => toggleFavorite(slug)}>
          {saved ? 'Saved' : 'Save'}
        </button>
        <div key={`p-${slug}`}>
          <Player profile={profile} cover={photo} onPlayback={onPlayback} />
        </div>
        {likes.length > 0 && (
          <section key={`l-${slug}`} className="likes">
            <h2>They like</h2>
            <ul>
              {likes.map((p) => (
                <li key={p.slug}>
                  <Link to={`/p/${p.slug}`} state={{ list }} viewTransition>
                    <img src={imageUrl(p.photo, { width: 200 })} alt={p.alt} loading="lazy" />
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
