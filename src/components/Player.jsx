import { useState } from 'react'
import SpotifyPlayer from './SpotifyPlayer.jsx'

export default function Player({ profile, cover, onPlayback }) {
  const id = profile.playlist?.match(/playlist\/([A-Za-z0-9]+)/)?.[1]
  if (id) return <SpotifyPlayer id={id} onPlayback={onPlayback} />
  return <SamplePlayer sample={profile.sample} cover={cover} onPlayback={onPlayback} />
}

// Silent stand-in for sample profiles, which have no real playlist.
function SamplePlayer({ sample, cover, onPlayback }) {
  const [track, setTrack] = useState(0)
  const [playing, setPlaying] = useState(false)

  const play = (nextPlaying, nextTrack) => {
    setPlaying(nextPlaying)
    setTrack(nextTrack)
    onPlayback(nextPlaying, nextTrack)
  }

  return (
    <>
      <div className="player">
        <div className="player-top">
          <img className="cover" src={cover} alt="" />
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
        <ol>
          {sample.tracks.map((t, i) => (
            <li key={t.song}>
              <button
                className={playing && i === track ? 'on' : undefined}
                onClick={() => play(true, i)}
              >
                <i>{i + 1}</i>
                <span>{t.song}<small>{t.artist}</small></span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p className="note">Sample profile. This stand-in player has no sound.</p>
    </>
  )
}
