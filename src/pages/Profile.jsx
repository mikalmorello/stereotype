import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getNeighbor, getProfile } from '../lib/profiles.js'
import { imageUrl } from '../lib/images/index.js'
import Player from '../components/Player.jsx'
import NotFound from './NotFound.jsx'

export default function Profile() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const profile = getProfile(slug)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (!profile) return
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'Escape') navigate('/', { state: { from: slug } })
      if (e.key === 'ArrowLeft') navigate(`/p/${getNeighbor(slug, -1).slug}`)
      if (e.key === 'ArrowRight') navigate(`/p/${getNeighbor(slug, 1).slug}`)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [slug, profile, navigate])

  if (!profile) return <NotFound />

  const photo = imageUrl(profile.photo, { width: 900 })

  return (
    <main className="profile">
      <div className="portrait">
        <img src={photo} alt={profile.alt} />
      </div>
      <div className="info band">
        <nav>
          <Link to="/" state={{ from: slug }}>Back to the wall</Link>
          <Link to={`/p/${getNeighbor(slug, -1).slug}`} aria-label="Previous person">←</Link>
          <Link to={`/p/${getNeighbor(slug, 1).slug}`} aria-label="Next person">→</Link>
        </nav>
        {/* Names are for admin use only and never shown. */}
        <h1 className={profile.blurb ? 'blurb' : 'sr-only'}>{profile.blurb ?? 'Profile'}</h1>
        <Player key={slug} profile={profile} cover={photo} />
      </div>
    </main>
  )
}
