import { motion } from 'framer-motion'
import PageShell from '../components/PageShell'
import Celebration from '../components/Celebration'
import CrackerBurst from '../components/CrackerBurst'
import CakeCutting from '../components/CakeCutting'
import Snoopy from '../components/Snoopy'
import { NEW_YEAR_MESSAGE } from '../config/content'

export default function NewYearPage() {
  return (
    <PageShell
      kicker="a new year, a little more love"
      title={NEW_YEAR_MESSAGE.title}
      subtitle="May this year bring you beautiful moments."
      nextPath="/questions"
      nextLabel="a few questions ♥"
      pose="celebrate"
      companion={false}
      className="newyear-page"
    >
      <Celebration small />
      <div className="newyear-letter">
        {NEW_YEAR_MESSAGE.lines.map((line) => <p key={line}>{line}</p>)}
        <p className="newyear-signoff">{NEW_YEAR_MESSAGE.signoff}</p>
      </div>
      <div className="newyear-celebration">
        <CrackerBurst small />
        <motion.div
          className="newyear-dancer"
          animate={{ y: [0, -18, 0], rotate: [-7, 7, -7] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Snoopy pose="celebrate" size={170} />
        </motion.div>
        <CakeCutting />
      </div>
    </PageShell>
  )
}
