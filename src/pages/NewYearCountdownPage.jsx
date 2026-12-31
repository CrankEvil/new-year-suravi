import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import PageShell from '../components/PageShell'
import Celebration from '../components/Celebration'
import CrackerBurst from '../components/CrackerBurst'
import CakeCutting from '../components/CakeCutting'
import Snoopy from '../components/Snoopy'

export default function NewYearCountdownPage() {
  const [count, setCount] = useState(5)
  const [run, setRun] = useState(0)
  const finished = count === 0

  useEffect(() => {
    const startedAt = Date.now()
    let timer
    const update = () => {
      const elapsed = Date.now() - startedAt
      const next = Math.max(0, 5 - Math.floor(elapsed / 1000))
      setCount(next)
      if (next > 0) timer = window.setTimeout(update, 1000 - (elapsed % 1000))
    }
    update()
    return () => window.clearTimeout(timer)
  }, [run])

  const restart = () => {
    setCount(5)
    setRun((value) => value + 1)
  }

  return (
    <PageShell
      kicker={finished ? 'the little world is celebrating' : 'five little seconds'}
      title={finished ? 'Happy New Year Suravi.' : 'New Year countdown'}
      subtitle={finished ? 'Cake, crackers, balloons, and a little more love.' : 'Get ready for the New Year celebration.'}
      nextPath={finished ? '/new-year' : undefined}
      nextLabel="New Year letter ♥"
      pose={finished ? 'celebrate' : 'sitting'}
      companion={false}
      className="newyear-countdown-page"
    >
      {finished ? (
        <motion.div className="newyear-finale" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Celebration />
          <CrackerBurst />
          <motion.div
            className="countdown-dancer"
            animate={{ y: [0, -18, 0], rotate: [-7, 7, -7] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Snoopy pose="celebrate" size={180} />
          </motion.div>
          <CakeCutting />
          <div className="countdown-actions">
            <button type="button" className="paper-button" onClick={restart}>Play the countdown again ♥</button>
          </div>
        </motion.div>
      ) : (
        <div className="countdown-number-wrap" aria-live="polite" aria-atomic="true">
          <p className="countdown-label">New Year begins in</p>
          <motion.span
            key={count}
            className="countdown-number"
            initial={{ opacity: 0, scale: 0.65, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >{count}</motion.span>
          <div className="countdown-hearts" aria-hidden="true">♥ ♥ ♥</div>
        </div>
      )}
    </PageShell>
  )
}
