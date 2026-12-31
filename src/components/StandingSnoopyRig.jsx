
import { motion, useReducedMotion } from 'framer-motion'

// The layers are cropped from the supplied standing-Snoopy artwork. The
// lower body stays planted; the upper body (including the real arms and
// shoulders) pivots at the hip, and the head makes a small neck movement.
// No drawn paws or replacement character artwork are used. The optional
// horizontal mirror only changes which way the real artwork faces; it does
// not create a new pose or alter the supplied pixels.
const hipOrigin = '64% 82.266%'
const neckOrigin = '64% 55.172%'

export default function StandingSnoopyRig({
  torsoAngle = 0,
  headAngle = 0,
  size = 180,
  className = '',
  mirrored = false,
}) {
  const reducedMotion = useReducedMotion()
  const transition = reducedMotion
    ? { duration: 0 }
    : { type: 'spring', stiffness: 170, damping: 20, mass: 0.7 }

  return (
    <span
      className={`standing-snoopy-rig ${className}`}
      style={{
        width: size,
        height: size * 1.015,
        transform: mirrored ? 'scaleX(-1)' : undefined,
        transformOrigin: mirrored ? hipOrigin : undefined,
      }}
      role="img"
      aria-label="Snoopy"
      data-rig="standing"
      data-facing={mirrored ? 'suravi' : 'default'}
    >
      <img
        className="standing-rig-layer standing-rig-legs"
        src={`${import.meta.env.BASE_URL}images/snoopy_standing_rig/legs.png`}
        alt=""
        draggable="false"
      />
      <motion.div
        className="standing-rig-layer standing-rig-torso"
        animate={{ rotate: torsoAngle }}
        transition={transition}
        style={{ transformOrigin: hipOrigin }}
        data-part="upper-body-and-shoulders"
      >
        <img
          className="standing-rig-layer"
          src={`${import.meta.env.BASE_URL}images/snoopy_standing_rig/torso.png`}
          alt=""
          draggable="false"
        />
        <motion.div
          className="standing-rig-layer standing-rig-head"
          animate={{ rotate: headAngle }}
          transition={transition}
          style={{ transformOrigin: neckOrigin }}
          data-part="head-and-neck"
        >
          <img
            className="standing-rig-layer"
            src={`${import.meta.env.BASE_URL}images/snoopy_standing_rig/head.png`}
            alt=""
            draggable="false"
          />
        </motion.div>
      </motion.div>
    </span>
  )
}
