import { useEffect, useRef, useState } from 'react'
import PageShell from '../components/PageShell'
import { VIDEOS } from '../config/content'

function VideoCard({ video, index, register, onPlay }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [ratio, setRatio] = useState('9 / 16')

  useEffect(() => {
    // Read the poster dimensions without downloading the video itself.
    const probe = new Image()
    probe.onload = () => {
      if (probe.naturalWidth && probe.naturalHeight) {
        setRatio(`${probe.naturalWidth} / ${probe.naturalHeight}`)
      }
    }
    probe.src = video.poster
    return () => { probe.onload = null }
  }, [video.poster])

  const play = async () => {
    if (!ref.current) return
    try {
      await ref.current.play()
    } catch {
      setFailed(true)
    }
  }

  return (
    <figure className="video-card">
      <div className="video-frame" style={{ aspectRatio: ratio }}>
        <video
          ref={(element) => { ref.current = element; register(index, element) }}
          src={video.src}
          poster={video.poster}
          controls
          playsInline
          preload="none"
          onLoadedMetadata={(event) => {
            const { videoWidth, videoHeight } = event.currentTarget
            if (videoWidth && videoHeight) setRatio(`${videoWidth} / ${videoHeight}`)
          }}
          onPlay={() => { setPlaying(true); onPlay(index) }}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onError={() => setFailed(true)}
        />
        {!playing && !failed && (
          <button type="button" className="video-play-overlay" onClick={play} aria-label={`Play ${video.title}`}>▶</button>
        )}
        {failed && <div className="video-error">This video could not be loaded.</div>}
      </div>
      <figcaption>{video.title} <span>♥</span></figcaption>
    </figure>
  )
}

export default function VideosPage() {
  const players = useRef({})
  const register = (index, element) => { players.current[index] = element }
  const playOne = (index) => {
    Object.entries(players.current).forEach(([key, element]) => {
      if (element && Number(key) !== index) element.pause()
    })
    window.dispatchEvent(new CustomEvent('suravi:video-play'))
  }

  return (
    <PageShell
      kicker="little moments, with sound"
      title="Video memories"
      subtitle="Choose one video to play. The others will wait politely."
      nextPath="/new-year-countdown"
      nextLabel="New Year countdown ♥"
      pose="dancing"
      className="videos-page"
    >
      <div className="video-grid">
        {VIDEOS.map((video, index) => (
          <VideoCard key={video.id} video={video} index={index} register={register} onPlay={playOne} />
        ))}
      </div>
    </PageShell>
  )
}
