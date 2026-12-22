import { useEffect } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { getNeighbor, getProfile } from '../lib/profiles.js'
import { imageUrl } from '../lib/images/index.js'
import { toggleFavorite, useFavorites } from '../lib/favorites.js'
import Player from '../components/Player.jsx'
import NotFound from './NotFound.jsx'

export default function Profile() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const profile = getProfile(slug)
  const saved = useFavorites().includes(slug)
  // Where "back" goes: the wall, or the saved list if that is where they came from.
  const list = useLocation().state?.list ?? '/'

  useEffect(() => {
    window.scrollTo(0, 0)
    if (!profile) return
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'Escape') navigate(list, { state: { from: slug } })
      if (e.key === 'ArrowLeft') navigate(`/p/${getNeighbor(slug, -1).slug}`, { state: { list } })
      if (e.key === 'ArrowRight') navigate(`/p/${getNeighbor(slug, 1).slug}`, { state: { list } })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [slug, profile, navigate, list])

  if (!profile) return <NotFound />

  const photo = imageUrl(profile.photo, { width: 900 })

  return (
    <main className="profile">
      <div className={saved ? 'portrait saved' : 'portrait'}>
        <img src={photo} alt={profile.alt} />
      </div>
      <div className="info band">
        <nav>
          <Link to={list} state={{ from: slug }}>{list === '/' ? 'Back to the wall' : 'Back to saved'}</Link>
          <Link to={`/p/${getNeighbor(slug, -1).slug}`} state={{ list }} aria-label="Previous person">←</Link>
          <Link to={`/p/${getNeighbor(slug, 1).slug}`} state={{ list }} aria-label="Next person">→</Link>
        </nav>
        {/* Names are for admin use only and never shown. */}
        <h1 className={profile.blurb ? 'blurb' : 'sr-only'}>{profile.blurb ?? 'Profile'}</h1>
        <button className="pill save" aria-pressed={saved} onClick={() => toggleFavorite(slug)}>
          {saved ? 'Saved' : 'Save'}
        </button>
        <Player key={slug} profile={profile} cover={photo} />
      </div>
    </main>
  )
}
