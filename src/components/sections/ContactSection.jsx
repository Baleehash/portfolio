import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import GlowingNode from '../canvas/GlowingNode'
import FloatingParticles from '../canvas/FloatingParticles'
import OrbitRing from '../canvas/OrbitRing'
import { SECTIONS } from '../../utils/constants'

const section = SECTIONS[7]

function SignalWave({ radius, color, delay = 0 }) {
  const ringRef = useRef()

  useFrame(({ clock }) => {
    if (!ringRef.current) return
    const t = (clock.getElapsedTime() + delay) % 4
    const scale = 1 + t * 1.2
    const opacity = Math.max(0, 1 - t / 4)
    ringRef.current.scale.set(scale, scale, scale)
    ringRef.current.material.opacity = opacity * 0.5
  })

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[radius, 0.02, 16, 80]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.5}
        toneMapped={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

export default function ContactSection() {
  return (
    <group position={section.position}>
      {/* Pulsing core node */}
      <GlowingNode color="#f97316" size={1} distort={0.25} speed={1} pulseSpeed={1.2} />

      {/* Signal wave emissions */}
      {[0, 1, 2, 3, 4].map((i) => (
        <SignalWave key={i} radius={1.5} color="#f97316" delay={i * 0.8} />
      ))}

      {/* Vertical signal waves */}
      <group rotation={[Math.PI / 2, 0, 0]}>
        {[0, 1, 2].map((i) => (
          <SignalWave key={`v-${i}`} radius={1.2} color="#00f5ff" delay={i * 1} />
        ))}
      </group>

      {/* Orbit decoration */}
      <OrbitRing radius={3} color="#f97316" speed={0.4} tilt={[0.2, 0.5, 0]} opacity={0.3} />
      <OrbitRing radius={4} color="#00f5ff" speed={-0.2} tilt={[-0.4, 0.2, 0.1]} opacity={0.2} />

      {/* Small accent nodes */}
      {[
        [2.5, 1, 0],
        [-2, -1.5, 1],
        [0, 2.5, -1],
      ].map((pos, i) => (
        <GlowingNode
          key={i}
          position={pos}
          color={i === 0 ? '#f97316' : i === 1 ? '#00f5ff' : '#a855f7'}
          size={0.15}
          distort={0.1}
          speed={0.5}
        />
      ))}

      <FloatingParticles count={300} radius={10} color="#f97316" size={0.02} center={[0, 0, 0]} speed={0.2} />
    </group>
  )
}
