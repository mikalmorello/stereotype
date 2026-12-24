import { useCallback, useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Face from './Face.jsx'
import Player from './Player.jsx'
import { stillness } from '../lib/motion.js'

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

  // The corner card slides away before the music is put down.
  const close = () => {
    if (stillness()) return onClose()
    ref.current.animate({ translate: '0 40px', opacity: 0 }, { duration: 200, easing: 'ease-in', fill: 'forwards' })
      .finished.then(onClose)
  }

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

  return (
    <aside ref={ref} className={`dock ${mode}`} aria-label={mode === 'mini' ? 'Now playing' : 'Playlist'} data-player={slug} tabIndex={-1}>
      <div className="dock-bar">
        <Link to={`/p/${slug}`} viewTransition>
          <Face profile={profile} width={300} alt="" />
          <span>{profile.blurb ? <><span className="sr-only">Now playing: </span>{profile.blurb}</> : 'Now playing'}</span>
        </Link>
        <button onClick={close} aria-label="Close player">×</button>
      </div>
      <Player profile={profile} onPlayback={report} />
    </aside>
  )
}
