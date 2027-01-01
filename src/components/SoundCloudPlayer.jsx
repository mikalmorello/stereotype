import { useEffect, useRef } from 'react'
import { backdropStyle } from '../lib/backdrops.js'

// SoundCloud's widget reports play, pause and which song is on.
let apiPromise
function loadApi() {
  apiPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://w.soundcloud.com/player/api.js'
    script.onload = () => resolve(window.SC.Widget)
    script.onerror = reject
    document.body.append(script)
  })
  return apiPromise
}

const options = { color: '#2a0d1a', auto_play: false, hide_related: true, show_comments: false, show_reposts: false, show_teaser: false, visual: false }

export default function SoundCloudPlayer({ address, backdrop, onPlayback }) {
  const frame = useRef(null)

  useEffect(() => {
    let widget
    let gone = false
    loadApi().then((Widget) => {
      if (gone) return
      widget = Widget(frame.current)
      const { PLAY, PAUSE, FINISH } = Widget.Events
      const quiet = () => widget.getCurrentSoundIndex((track) => { if (!gone) onPlayback(false, track) })
      widget.bind(PLAY, () => widget.getCurrentSoundIndex((track) => { if (!gone) onPlayback(true, track) }))
      widget.bind(PAUSE, quiet)
      widget.bind(FINISH, quiet)
    }, () => {}) // The player still works without this; only the background stays calm.
    return () => { gone = true }
  }, [address, onPlayback])

  return (
    <div className="embed waiting" style={backdropStyle(backdrop)}>
      <iframe
        ref={frame}
        title="SoundCloud playlist"
        height="480"
        allow="autoplay; encrypted-media"
        src={`https://w.soundcloud.com/player/?${new URLSearchParams({ url: address, ...options })}`}
      />
    </div>
  )
}
