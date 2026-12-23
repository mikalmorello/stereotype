import { useCallback, useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { imageUrl } from '../lib/images/index.js'
import { wallpaperStyle } from '../lib/wallpapers.js'
import Player from './Player.jsx'

// Holds one player. On its profile it sits over the page's slot; elsewhere it shrinks
// to the corner. The player itself is never moved in the page, only restyled.
export default function Dock({ profile, mode, pathname, onPlayback, onClose }) {
  const { slug } = profile
  const ref = useRef(null)
  const wasPlaying = useRef(false)

  const report = useCallback((playing, track) => {
    onPlayback(slug, playing, track, playing && !wasPlaying.current)
    wasPlaying.current = playing
  }, [slug, onPlayback])

  useLayoutEffect(() => {
    const el = ref.current
    const slot = mode === 'inline' && document.querySelector(`[data-slot="${slug}"]`)
    if (!slot) {
      el.style.top = el.style.left = el.style.width = ''
      return
    }
    const place = () => {
      el.style.width = `${slot.offsetWidth}px`
      slot.style.height = `${el.offsetHeight}px`
      // Offsets rather than the on-screen box, which entrance animations move.
      let top = 0
      let left = 0
      for (let node = slot; node; node = node.offsetParent) {
        top += node.offsetTop
        left += node.offsetLeft
      }
      el.style.top = `${top}px`
      el.style.left = `${left}px`
    }
    place()
    const watch = new ResizeObserver(place)
    watch.observe(el)
    watch.observe(slot)
    watch.observe(document.body)
    return () => watch.disconnect()
  }, [slug, mode, pathname])

  const photo = imageUrl(profile.photo, { width: 900 })

  return (
    <aside ref={ref} className={`dock ${mode}`} aria-label="Player">
      <div className="dock-bar">
        <Link to={`/p/${slug}`} viewTransition>
          <img src={photo} alt="" style={wallpaperStyle(profile)} />
          <span>{profile.blurb ?? 'Now playing'}</span>
        </Link>
        <button onClick={onClose} aria-label="Close player">×</button>
      </div>
      <Player profile={profile} cover={photo} onPlayback={report} />
    </aside>
  )
}
