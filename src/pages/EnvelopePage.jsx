import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageShell from '../components/PageShell'
import Snoopy from '../components/Snoopy'

export default function EnvelopePage() {
  const [open, setOpen] = useState(false)
  return (
    <PageShell
      kicker="open when you want a little love"
      title="A little envelope"
      subtitle="Tap the envelope. Some things are better opened slowly."
      nextPath="/letter"
      nextLabel="read the letter ♥"
      pose="envelope"
      companion={false}
      className="envelope-page"
    >
      <div className="envelope-stage">
        <Snoopy pose="envelope" size={156} className="envelope-snoopy" />
        <motion.button
          type="button"
          className={`envelope ${open ? 'is-open' : ''}`}
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Open the envelope"
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="envelope-paper" />
          <span className="envelope-letter"><span>for you</span><b>♥</b></span>
          <span className="envelope-front" />
          <span className="envelope-flap" />
          <span className="envelope-seal">A ♥ S</span>
        </motion.button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.p
            className="envelope-note"
            initial={{ opacity: 0, y: 18, rotateX: 15 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            A little letter is waiting for you. Take your time, and read it when your heart is ready.
          </motion.p>
        )}
      </AnimatePresence>
    </PageShell>
  )
}
