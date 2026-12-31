
import { useEffect, useState } from 'react'
import StandingSnoopyRig from './StandingSnoopyRig'

// The supplied standing artwork faces left, while Suravi stands on the right.
// Mirror the real layered artwork around the hip so Snoopy faces toward her;
// each click then moves the upper body and head into a bow toward Suravi.
// The fourth NO holds that deep bow before showing the lying-flat pose.
const bowPoses = [
  { torso: 0, head: 0 },
  { torso: -5, head: -2 },
  { torso: -13, head: -4 },
  { torso: -22, head: -6 },
  { torso: -30, head: -8 },
]

export const beggingMessages = [
  'Snoopy is waiting beside you ♥',
  'Snoopy leans in with a hopeful little bow ♥',
  'Snoopy bows gently in front of you ♥',
  'Snoopy bows deeper, still just playing ♥',
  'Snoopy bows deeply, then lies flat beside your legs. Please, just a little ♥',
]

export default function BeggingScene({ stage = 0 }) {
  const [lying, setLying] = useState(false)
  const safeStage = Math.min(Math.max(stage, 0), 4)

  useEffect(() => {
    if (safeStage !== 4) {
      setLying(false)
      return undefined
    }
    // Keep the deep-begging pose visible before Snoopy lies flat.
    const timer = window.setTimeout(() => setLying(true), 1000)
    return () => window.clearTimeout(timer)
  }, [safeStage])

  const pose = bowPoses[safeStage]
  const phase = safeStage === 4 ? (lying ? 'lying' : 'deep') : `stage-${safeStage}`

  return (
    <div className={`begging-scene begging-stage-${safeStage}`} data-stage={safeStage} data-phase={phase}>
      <div className={`begging-snoopy-wrap ${lying ? 'is-lying' : ''}`}>
        {lying ? (
          <img
            className="begging-snoopy-lying"
            src={`${import.meta.env.BASE_URL}images/snoopy_lying.png`}
            alt="Snoopy lying flat beside Suravi's legs"
            draggable="false"
          />
        ) : (
          <StandingSnoopyRig
            torsoAngle={pose.torso}
            headAngle={pose.head}
            size={190}
            className="begging-snoopy-rig"
            mirrored
          />
        )}
      </div>
      <img
        className="suravi-cutout"
        src={`${import.meta.env.BASE_URL}images/suravi-cutout.png`}
        alt="Suravi standing beside Snoopy"
        draggable="false"
      />
      <span className="begging-scene-heart" aria-hidden="true">♥</span>
    </div>
  )
}
