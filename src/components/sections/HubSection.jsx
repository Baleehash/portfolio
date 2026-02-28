import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import GlowingNode from '../canvas/GlowingNode'
import ConnectionLine, { DataStream } from '../canvas/ConnectionLine'
import FloatingParticles from '../canvas/FloatingParticles'
import TerminalScreen from '../canvas/TerminalScreen'
import { SECTIONS } from '../../utils/constants'

const section = SECTIONS[3]

const SATELLITE_NODES = [
  { pos: [3.5, 1.5, 1], color: '#3b82f6', size: 0.35, label: 'Paynext' },
  { pos: [-3, 2, -1], color: '#00f5ff', size: 0.3, label: 'Centralbiller' },
  { pos: [2.5, -2, 1.5], color: '#f97316', size: 0.35, label: 'Omnicore' },
  { pos: [-2.5, -1.5, -1.5], color: '#ec4899', size: 0.25, label: 'ERP' },
  { pos: [0, 3, -1], color: '#a855f7', size: 0.28, label: 'API GW' },
  { pos: [-1, -3, 1], color: '#22c55e', size: 0.22, label: 'CI/CD' },
  { pos: [1.5, 2.5, -2], color: '#3b82f6', size: 0.2, label: 'KAI' },
  { pos: [-1, 1, 2.5], color: '#00f5ff', size: 0.2, label: 'PDAM' },
]

export default function HubSection() {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.05) * 0.1
    }
  })

  return (
    <group position={section.position}>
      <group ref={groupRef}>
        {/* Central Gateway Node */}
        <GlowingNode color="#3b82f6" size={1.2} distort={0.3} speed={1.2} />

        {/* Satellite nodes */}
        {SATELLITE_NODES.map((node, i) => (
          <GlowingNode
            key={i}
            position={node.pos}
            color={node.color}
            size={node.size}
            distort={0.15}
            speed={0.8}
          />
        ))}

        {/* Connection lines from center to satellites */}
        {SATELLITE_NODES.map((node, i) => (
          <ConnectionLine
            key={`line-${i}`}
            start={[0, 0, 0]}
            end={node.pos}
            color={node.color}
            pulseSpeed={1 + i * 0.2}
            thickness={0.015}
          />
        ))}

        {/* Data streams between key satellites */}
        <DataStream start={SATELLITE_NODES[0].pos} end={SATELLITE_NODES[2].pos} color="#3b82f6" speed={1.2} />
        <DataStream start={SATELLITE_NODES[1].pos} end={SATELLITE_NODES[2].pos} color="#00f5ff" speed={0.8} />
        <DataStream start={SATELLITE_NODES[2].pos} end={SATELLITE_NODES[4].pos} color="#f97316" speed={1.5} />
        <DataStream start={SATELLITE_NODES[6].pos} end={SATELLITE_NODES[0].pos} color="#3b82f6" speed={1} />
        <DataStream start={SATELLITE_NODES[7].pos} end={SATELLITE_NODES[1].pos} color="#00f5ff" speed={1} />
      </group>

      {/* Floating Terminal Screen */}
      <TerminalScreen
        position={[5, 1, 2]}
        rotation={[0, -0.4, 0]}
      />

      <FloatingParticles
        count={400}
        radius={12}
        color="#3b82f6"
        size={0.02}
        center={[0, 0, 0]}
        speed={0.2}
      />
    </group>
  )
}
