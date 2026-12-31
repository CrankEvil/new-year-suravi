import { useEffect, useRef, useState } from 'react'
import { MUSIC_TITLE, MUSIC_URL } from '../config/content'

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.65)
  const [muted, setMuted] = useState(false)
  const [available, setAvailable] = useState(true)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined
    audio.volume = muted ? 0 : volume
    const onError = () => setAvailable(false)
    audio.addEventListener('error', onError)
    return () => audio.removeEventListener('error', onError)
  }, [volume, muted])

  useEffect(() => {
    const pauseForVideo = () => audioRef.current?.pause()
    window.addEventListener('suravi:video-play', pauseForVideo)
    return () => window.removeEventListener('suravi:video-play', pauseForVideo)
  }, [])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio || !available) return
    try {
      if (audio.paused) await audio.play()
      else audio.pause()
    } catch {
      setAvailable(false)
    }
  }

  return (
    <div className="music-player" role="region" aria-label="Music player">
      <audio
        ref={audioRef}
        src={MUSIC_URL}
        preload="metadata"
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setAvailable(false)}
      />
      <button type="button" className="music-toggle" onClick={toggle} disabled={!available} aria-label={playing ? 'Pause music' : 'Play music'}>
        {playing ? '❚❚' : '▶'}
      </button>
      <div className="music-meta">
        <span className="music-title">{MUSIC_TITLE}</span>
        <span className={`music-bars ${playing ? 'is-playing' : ''}`} aria-hidden="true"><i /><i /><i /><i /></span>
        {!available && <span className="music-note">Music unavailable</span>}
      </div>
      <input
        className="music-volume"
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={muted ? 0 : volume}
        onChange={(event) => { setVolume(Number(event.target.value)); setMuted(false) }}
        aria-label="Volume"
      />
      <button type="button" className="music-mute" onClick={() => setMuted((value) => !value)} aria-label={muted ? 'Unmute music' : 'Mute music'}>
        {muted ? 'Mute' : 'Sound'}
      </button>
    </div>
  )
}
