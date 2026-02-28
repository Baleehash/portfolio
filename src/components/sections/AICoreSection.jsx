import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import GlowingNode from '../canvas/GlowingNode'
import FloatingParticles from '../canvas/FloatingParticles'
import OrbitRing from '../canvas/OrbitRing'
import ConnectionLine from '../canvas/ConnectionLine'
import { SECTIONS } from '../../utils/constants'

const section = SECTIONS[2]

/**
 * Neural particle cloud — particles arranged in a brain-like
 * spherical cluster with inner connection lines, representing
 * data-science / AI / computer-vision work.
 */
function NeuralCloud({ count = 40, radius = 2.5, color = '#eab308' }) {
  const pointsRef = useRef()
  const linesRef = useRef()

  const { positions, nodePositions } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const nodes = []
    for (let i = 0; i < count; i++) {
      // Fibonacci sphere distribution for even spacing
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const r = radius * (0.6 + Math.random() * 0.4)
      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)
      pos[i * 3] = x
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = z
      nodes.push([x, y, z])
    }
    return { positions: pos, nodePositions: nodes }
  }, [count, radius])

  // Build connection lines between nearby nodes
  const connections = useMemo(() => {
    const conns = []
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        const a = new THREE.Vector3(...nodePositions[i])
        const b = new THREE.Vector3(...nodePositions[j])
        if (a.distanceTo(b) < radius * 0.9) {
          conns.push({ start: nodePositions[i], end: nodePositions[j] })
        }
        if (conns.length > 60) break // cap for perf
      }
      if (conns.length > 60) break
    }
    return conns
  }, [nodePositions, radius])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.08
      pointsRef.current.rotation.x = Math.sin(t * 0.05) * 0.15
    }
  })

  return (
    <group>
      {/* Neural node particles */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color={color}
          size={0.12}
          transparent
          opacity={0.9}
          toneMapped={false}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Neural connection lines */}
      {connections.map((conn, i) => (
        <ConnectionLine
          key={i}
          start={conn.start}
          end={conn.end}
          color={i % 3 === 0 ? '#eab308' : i % 3 === 1 ? '#fbbf24' : '#f59e0b'}
          thickness={0.006}
          pulseSpeed={0.8 + (i % 5) * 0.3}
        />
      ))}
    </group>
  )
}

/** Floating data points spiraling inward — represents CV data flow */
function DataSpiral({ color = '#eab308' }) {
  const pointsRef = useRef()

  const positions = useMemo(() => {
    const count = 120
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const t = i / count
      const angle = t * Math.PI * 6
      const r = 4 * (1 - t) + 0.5
      pos[i * 3] = Math.cos(angle) * r
      pos[i * 3 + 1] = (t - 0.5) * 3
      pos[i * 3 + 2] = Math.sin(angle) * r
    }
    return pos
  }, [])

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.15
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={120}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.05}
        transparent
        opacity={0.6}
        toneMapped={false}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

export default function AICoreSection() {
  return (
    <group position={section.position}>
      {/* Central AI core node */}
      <GlowingNode color="#eab308" size={1.2} distort={0.35} speed={1.8} pulseSpeed={1} />

      {/* Neural cloud surrounding the core */}
      <NeuralCloud count={45} radius={3} color="#eab308" />

      {/* Orbit rings representing data pipelines */}
      <OrbitRing radius={4} color="#eab308" speed={0.35} tilt={[0.4, 0.2, 0]} opacity={0.3} />
      <OrbitRing radius={5} color="#fbbf24" speed={-0.2} tilt={[-0.6, 0.4, 0.1]} opacity={0.2} />

      {/* Data spiral — CV data flowing into the core */}
      <DataSpiral color="#fbbf24" />

      {/* Satellite nodes: Python, Java, Neochloris */}
      <GlowingNode position={[3.5, 1.5, 0.5]} color="#22c55e" size={0.3} distort={0.15} speed={0.7} />
      <GlowingNode position={[-3, -1, -1]} color="#3b82f6" size={0.25} distort={0.15} speed={0.7} />
      <GlowingNode position={[0, -3, 1]} color="#f97316" size={0.28} distort={0.15} speed={0.7} />

      {/* Lines from satellites to core */}
      <ConnectionLine start={[3.5, 1.5, 0.5]} end={[0, 0, 0]} color="#22c55e" thickness={0.012} pulseSpeed={1.2} />
      <ConnectionLine start={[-3, -1, -1]} end={[0, 0, 0]} color="#3b82f6" thickness={0.012} pulseSpeed={1} />
      <ConnectionLine start={[0, -3, 1]} end={[0, 0, 0]} color="#f97316" thickness={0.012} pulseSpeed={0.8} />

      {/* Ambient particles */}
      <FloatingParticles count={400} radius={12} color="#eab308" size={0.02} center={[0, 0, 0]} speed={0.2} />
      <FloatingParticles count={200} radius={8} color="#fbbf24" size={0.025} center={[0, 0, 0]} speed={0.25} />
    </group>
  )
}
