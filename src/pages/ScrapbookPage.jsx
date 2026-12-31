import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageShell from '../components/PageShell'
import { PHOTOS } from '../config/content'

export default function ScrapbookPage() {
  const [selected, setSelected] = useState(null)
  const [revealed, setRevealed] = useState({})

  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') setSelected(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <PageShell
      kicker="a little collection of moments"
      title="Little moments"
      subtitle="Photographs from my little world. Tap one to look a little closer."
      nextPath="/videos"
      nextLabel="videos ♥"
      pose="flowers"
      className="scrapbook-page"
    >
      <div className="scrapbook-grid">
        {PHOTOS.map((photo, index) => (
          <motion.button
            type="button"
            key={photo.id}
            className={`polaroid tilt-${index % 4}`}
            onClick={() => setSelected(photo)}
            whileHover={{ rotate: 0, scale: 1.035, zIndex: 4 }}
            whileTap={{ scale: 0.98 }}
            aria-label={`Open ${photo.caption}`}
          >
            <img src={photo.thumb} alt={photo.caption} loading="lazy" decoding="async" />
            <span className="polaroid-caption">{photo.caption}</span>
            <span className="polaroid-tape" aria-hidden="true" />
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="lightbox-card"
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button type="button" className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close photo viewer">×</button>
              <img src={selected.src} alt={selected.caption} />
              <p className="lightbox-caption">{selected.caption}</p>
              <button
                type="button"
                className="hidden-msg-btn"
                onClick={() => setRevealed((current) => ({ ...current, [selected.id]: !current[selected.id] }))}
              >
                {revealed[selected.id] ? 'hide message' : 'a little secret ♥'}
              </button>
              {revealed[selected.id] && <motion.p className="hidden-msg" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{selected.hidden}</motion.p>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  )
}
