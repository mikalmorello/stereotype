import { useState } from 'react'
import Face from './Face.jsx'
import { backdropStyle } from '../lib/backdrops.js'
import SoundCloudPlayer from './SoundCloudPlayer.jsx'
import SpotifyPlayer from './SpotifyPlayer.jsx'

export default function Player({ profile, onPlayback }) {
  const id = profile.playlist?.match(/playlist\/([A-Za-z0-9]+)/)?.[1]
  if (id) return <SpotifyPlayer id={id} backdrop={profile.backdrop} onPlayback={onPlayback} />
  if (profile.playlist?.startsWith('https://api.soundcloud.com/')) {
    return <SoundCloudPlayer address={profile.playlist} backdrop={profile.backdrop} onPlayback={onPlayback} />
  }
  return <SamplePlayer profile={profile} onPlayback={onPlayback} />
}

// Silent stand-in for sample profiles, which have no real playlist.
function SamplePlayer({ profile, onPlayback }) {
  const { sample } = profile
  const [track, setTrack] = useState(0)
  const [playing, setPlaying] = useState(false)

  const play = (nextPlaying, nextTrack) => {
    setPlaying(nextPlaying)
    setTrack(nextTrack)
    onPlayback(nextPlaying, nextTrack)
  }

  return (
    <div className="player" style={backdropStyle(profile.backdrop)}>
      <div className="player-top">
        <Face className="cover" profile={profile} width={300} alt="" />
        <div>
          <b>{sample.title}</b>
          <span>{sample.tracks.length} songs</span>
        </div>
        <button className="play" onClick={() => play(!playing, track)} aria-label={playing ? 'Pause' : 'Play'}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d={playing ? 'M4 2h4v16H4zM12 2h4v16h-4z' : 'M5 2l13 8-13 8z'} />
          </svg>
        </button>
      </div>
      {/* Safari drops the list from unstyled lists unless the role is spelled out. */}
      <ol role="list">
        {sample.tracks.map((t, i) => (
          <li key={t.song}>
            <button
              className={playing && i === track ? 'on' : undefined}
              aria-current={playing && i === track ? 'true' : undefined}
              onClick={() => play(true, i)}
            >
              <i>{i + 1}</i>
              <span>{t.song}<small>{t.artist}</small></span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
