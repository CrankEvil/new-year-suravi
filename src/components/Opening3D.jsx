import React, { Suspense, useRef, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import { motion } from 'framer-motion'
import { heroPhoto } from '../config/content'
import Snoopy from './Snoopy'

function HeartShape() {
  const shape = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0.25)
    s.bezierCurveTo(0, 0.45, -0.35, 0.45, -0.35, 0.2)
    s.bezierCurveTo(-0.35, -0.05, 0, -0.25, 0, -0.45)
    s.bezierCurveTo(0, -0.25, 0.35, -0.05, 0.35, 0.2)
    s.bezierCurveTo(0.35, 0.45, 0, 0.45, 0, 0.25)
    return s
  }, [])
  return (
    <mesh geometry={new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 })}>
      <meshStandardMaterial color="#ff8fab" roughness={0.35} metalness={0.05} />
    </mesh>
  )
}

function FloatingHearts() {
  const group = useRef()
  const hearts = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        pos: [(Math.random() - 0.5) * 9, (Math.random() - 0.5) * 5, -1 - Math.random() * 3],
        scale: 0.35 + Math.random() * 0.5,
        speed: 0.4 + Math.random() * 0.8,
        offset: Math.random() * Math.PI * 2,
      })),
    []
  )
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    group.current.children.forEach((child, i) => {
      const h = hearts[i]
      child.position.y = h.pos[1] + Math.sin(t * h.speed + h.offset) * 0.35
      child.rotation.y = Math.sin(t * 0.5 + h.offset) * 0.6
    })
  })
  return (
    <group ref={group}>
      {hearts.map((h, i) => (
        <Float key={i} speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
          <group position={h.pos} scale={h.scale}>
            <HeartShape />
          </group>
        </Float>
      ))}
    </group>
  )
}

function PhotoPlane() {
  const ref = useRef()
  useFrame(({ pointer, clock }) => {
    const t = clock.elapsedTime
    ref.current.rotation.y = pointer.x * 0.18 + Math.sin(t * 0.4) * 0.04
    ref.current.rotation.x = -pointer.y * 0.12
    ref.current.position.y = Math.sin(t * 0.7) * 0.08
  })
  return (
    <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.5}>
      <group ref={ref}>
        {/* soft arch frame behind the photo */}
        <mesh position={[0, 0, -0.06]}>
          <planeGeometry args={[2.5, 3.3]} />
          <meshStandardMaterial color="#fff5f7" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[2.3, 3.1]} />
          <Suspense fallback={null}>
            <PhotoTexture />
          </Suspense>
        </mesh>
        {/* flowers at the base */}
        {[-0.9, -0.45, 0, 0.45, 0.9].map((x, i) => (
          <mesh key={i} position={[x, -1.62, 0.05]}>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshStandardMaterial color={i % 2 ? '#ffb3c6' : '#ff8fab'} roughness={0.5} />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

function PhotoTexture() {
  const [failed, setFailed] = useState(false)
  const tex = useMemo(() => {
    const t = new THREE.TextureLoader().load(heroPhoto, undefined, undefined, () => setFailed(true))
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])
  if (failed) return <meshStandardMaterial color="#ffd6e0" roughness={0.6} />
  return <meshStandardMaterial map={tex} roughness={0.6} />
}

/** If WebGL/canvas ever fails, keep the page alive instead of a white screen. */
class CanvasBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (this.state.failed) {
      return <div className="canvas-fallback"><img src={heroPhoto} alt="Arun and Suravi" /></div>
    }
    return this.props.children
  }
}

export default function Opening3D({ onEnter }) {
  return (
    <section className="opening" id="opening">
      <div className="opening-canvas">
        <CanvasBoundary>
        <Canvas
          camera={{ position: [0, 0.4, 6], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true }}
          onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        >
          <ambientLight intensity={0.9} />
          <directionalLight position={[4, 6, 5]} intensity={1.4} castShadow />
          <pointLight position={[-4, 2, 3]} intensity={0.6} color="#ffb3c6" />
          <Suspense fallback={null}>
            <PhotoPlane />
            <FloatingHearts />
            <Sparkles count={70} scale={[10, 6, 4]} size={3} speed={0.4} color="#ff8fab" opacity={0.7} />
            <ContactShadows position={[0, -2.1, 0]} opacity={0.35} scale={10} blur={2.4} far={3} color="#c98a9a" />
          </Suspense>
        </Canvas>
        </CanvasBoundary>
      </div>

      <div className="opening-copy">
        <motion.p
          className="kicker"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          PROJECT SURAVI · BY ARUN
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          Some memories deserve
          <br />
          <em>their own little world...</em>
        </motion.h1>
        <motion.p
          className="opening-sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.7 }}
        >
          A little world made with love, for Suravi.
        </motion.p>
        <motion.button
          className="enter-btn"
          onClick={onEnter}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          ENTER
        </motion.button>
      </div>

      <div className="opening-companions" aria-hidden="true">
        <Snoopy pose="sleeping" size={170} />
      </div>
    </section>
  )
}
