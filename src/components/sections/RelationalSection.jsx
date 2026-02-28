import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import GlowingNode from '../canvas/GlowingNode'
import ConnectionLine from '../canvas/ConnectionLine'
import FloatingParticles from '../canvas/FloatingParticles'
import OrbitRing from '../canvas/OrbitRing'
import { SECTIONS } from '../../utils/constants'

const section = SECTIONS[5]

/**
 * Relational database visualization — tables as flat rectangular
 * wireframe planes, connected by lines representing foreign-key
 * relationships. Slowly rotates as a constellation.
 */

const TABLES = [
  { pos: [0, 0, 0], color: '#00f5ff', size: [1.2, 0.8], label: 'users' },
  { pos: [3, 1.5, 0.5], color: '#3b82f6', size: [1, 0.7], label: 'orders' },
  { pos: [-3, 1, -0.5], color: '#a855f7', size: [1, 0.7], label: 'products' },
  { pos: [2, -2, -1], color: '#22c55e', size: [0.9, 0.6], label: 'payments' },
  { pos: [-2.5, -1.5, 1], color: '#ec4899', size: [0.9, 0.6], label: 'sessions' },
  { pos: [0, 3, -0.5], color: '#f97316', size: [0.8, 0.5], label: 'roles' },
  { pos: [-1, -3, 0], color: '#eab308', size: [0.8, 0.5], label: 'logs' },
]

// FK relationships: [fromIndex, toIndex]
const RELATIONS = [
  [0, 1], // users → orders
  [0, 4], // users → sessions
  [0, 5], // users → roles
  [1, 2], // orders → products
  [1, 3], // orders → payments
  [0, 6], // users → logs
  [2, 6], // products → logs
]

function TableNode({ position, color, size, delay = 0 }) {
  const groupRef = useRef()
  const geo = useMemo(() => new THREE.PlaneGeometry(size[0], size[1]), [size[0], size[1]])
  const edgesGeo = useMemo(() => new THREE.EdgesGeometry(geo), [geo])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + delay
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 0.6) * 0.1
    }
  })

  return (
    <group ref={groupRef} position={position}>
      {/* Table surface */}
      <mesh geometry={geo}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.25}
          transparent
          opacity={0.12}
          side={THREE.DoubleSide}
          metalness={0.9}
          roughness={0.3}
        />
      </mesh>
      {/* Table wireframe */}
      <lineSegments geometry={edgesGeo}>
        <lineBasicMaterial color={color} transparent opacity={0.7} toneMapped={false} />
      </lineSegments>
      {/* Row lines inside the table */}
      {Array.from({ length: 3 }).map((_, i) => {
        const y = -size[1] / 2 + ((i + 1) / 4) * size[1]
        return (
          <line key={i}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={new Float32Array([-size[0] / 2, y, 0.001, size[0] / 2, y, 0.001])}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial color={color} transparent opacity={0.25} />
          </line>
        )
      })}
      {/* Small glow node at center */}
      <GlowingNode color={color} size={0.08} distort={0.05} speed={0.3} />
    </group>
  )
}

export default function RelationalSection() {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.04
    }
  })

  return (
    <group position={section.position}>
      <group ref={groupRef}>
        {/* Table nodes */}
        {TABLES.map((table, i) => (
          <TableNode
            key={i}
            position={table.pos}
            color={table.color}
            size={table.size}
            delay={i * 0.5}
          />
        ))}

        {/* FK relationship lines */}
        {RELATIONS.map(([from, to], i) => (
          <ConnectionLine
            key={`rel-${i}`}
            start={TABLES[from].pos}
            end={TABLES[to].pos}
            color={TABLES[from].color}
            thickness={0.01}
            pulseSpeed={0.8 + i * 0.15}
          />
        ))}
      </group>

      {/* Central anchor node representing the DB engine */}
      <GlowingNode color="#00f5ff" size={0.6} distort={0.15} speed={0.8} />

      {/* Orbit rings */}
      <OrbitRing radius={4.5} color="#00f5ff" speed={0.2} tilt={[0.3, 0.1, 0]} opacity={0.2} />
      <OrbitRing radius={5.5} color="#3b82f6" speed={-0.15} tilt={[-0.5, 0.3, 0.1]} opacity={0.15} />

      <FloatingParticles count={350} radius={12} color="#00f5ff" size={0.02} center={[0, 0, 0]} speed={0.15} />
      <FloatingParticles count={150} radius={6} color="#3b82f6" size={0.025} center={[0, 0, 0]} speed={0.2} />
    </group>
  )
}
