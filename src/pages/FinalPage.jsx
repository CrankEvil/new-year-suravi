import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import PageShell from '../components/PageShell'
import Celebration from '../components/Celebration'
import Snoopy from '../components/Snoopy'
import BeggingScene, { beggingMessages } from '../components/BeggingScene'
import { FINAL } from '../config/content'

export default function FinalPage() {
  const [answer, setAnswer] = useState(null)
  const [noCount, setNoCount] = useState(0)
  const stage = Math.min(noCount, 4)
  const noScale = Math.max(0.62, 1 - noCount * 0.08)

  const handleNo = () => {
    if (noCount >= 4) return
    setNoCount((count) => Math.min(4, count + 1))
  }

  return (
    <PageShell
      kicker="one last little question"
      title={FINAL.intro}
      subtitle=""
      pose={answer === 'yes' ? 'celebrate' : 'flowers'}
      companion={false}
      className="final-page"
    >
      <AnimatePresence mode="wait">
        {!answer ? (
          <motion.div
            className="final-question"
            key="question"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            data-no-stage={stage}
          >
            <BeggingScene stage={stage} />
            <h2>{FINAL.question}</h2>
            <p className="begging-message" role="status">{beggingMessages[stage]}</p>
            {noCount > 0 && (
              <p className="no-respect-note">Snoopy is being playful. Your answer is always okay.</p>
            )}
            <div className="final-buttons">
              <motion.button
                type="button"
                className="yes-button"
                onClick={() => setAnswer('yes')}
                whileHover={{ scale: 1.08, rotate: -2 }}
                whileTap={{ scale: 0.94 }}
              >YES ♥</motion.button>
              {noCount < 4 && (
                <motion.button
                  type="button"
                  className="no-button"
                  onClick={handleNo}
                  animate={{ scale: noScale }}
                  whileHover={{ scale: Math.min(1, noScale + 0.05) }}
                  whileTap={{ scale: Math.max(0.58, noScale - 0.04) }}
                  aria-label="NO — Snoopy is begging playfully"
                >NO</motion.button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            className="final-result"
            key="yes"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Celebration />
            <motion.div
              className="final-dancer"
              animate={{ y: [0, -22, 0], rotate: [-8, 8, -8] }}
              transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Snoopy pose="celebrate" size={210} />
            </motion.div>
            <h2>I knew it.</h2>
            <p>{FINAL.yesMessage}</p>
            <Link className="paper-button" to="/closing">one last little hello ♥</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  )
}
