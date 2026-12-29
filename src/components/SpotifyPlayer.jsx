import { useEffect, useRef, useState } from 'react'
import { backdropStyle } from '../lib/backdrops.js'

// Spotify's iFrame API reports play, pause and track changes (never the beat).
let apiPromise
function loadApi() {
  apiPromise ??= new Promise((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve
    const script = document.createElement('script')
    script.src = 'https://open.spotify.com/embed/iframe-api/v1'
    script.onerror = reject
    document.body.append(script)
  })
  return apiPromise
}

export default function SpotifyPlayer({ id, backdrop, onPlayback }) {
  const host = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let controller
    let gone = false
    let track = 0
    let uri

    // Setting up Spotify stalls the page, so it waits until the picture has finished travelling.
    const settled = new Promise((done) => setTimeout(done, 450))
    Promise.all([loadApi(), settled]).then(([api]) => {
      if (gone) return
      // Spotify replaces this element, so React must not own it.
      const slot = document.createElement('div')
      host.current.replaceChildren(slot)
      api.createController(slot, { uri: `spotify:playlist:${id}`, width: '100%', height: 480 }, (c) => {
        if (gone) return c.destroy()
        controller = c
        const frame = host.current?.querySelector('iframe')
        if (frame && !frame.title) frame.title = 'Spotify playlist'
        c.addListener('playback_update', ({ data }) => {
          if (data.playingURI && data.playingURI !== uri) {
            if (uri) track += 1
            uri = data.playingURI
          }
          onPlayback(!data.isPaused, track)
        })
      })
    }, () => setFailed(true))

    return () => {
      gone = true
      controller?.destroy()
    }
  }, [id, onPlayback])

  // Without the API the plain player still works; only the background stays calm.
  if (failed) {
    return (
      <div className="embed">
        <iframe title="Spotify playlist" height="480" src={`https://open.spotify.com/embed/playlist/${id}`} allow="autoplay; encrypted-media" />
      </div>
    )
  }
  // The person's color holds the space until Spotify fills it.
  return <div className="embed waiting" style={backdropStyle(backdrop)} ref={host} />
}
