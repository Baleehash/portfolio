import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import GlowingNode from '../canvas/GlowingNode'
import ConnectionLine, { DataStream } from '../canvas/ConnectionLine'
import FloatingParticles from '../canvas/FloatingParticles'
import OrbitRing from '../canvas/OrbitRing'
import { SECTIONS } from '../../utils/constants'

const section = SECTIONS[6]

// Different blockchain clusters
const CHAINS = [
  {
    name: 'Ethereum',
    center: [-3, 1, 0],
    color: '#a855f7',
    nodes: [
      [-3.8, 1.8, 0.5],
      [-2.2, 0.5, -0.5],
      [-3.5, 0.2, 0.8],
    ],
  },
  {
    name: 'Solana',
    center: [3, 1.5, -1],
    color: '#00f5ff',
    nodes: [
      [3.8, 2.2, -0.5],
      [2.5, 0.8, -1.5],
      [3.5, 1, 0],
    ],
  },
  {
    name: 'Polygon',
    center: [0, -2, 1],
    color: '#ec4899',
    nodes: [
      [0.8, -1.2, 1.5],
      [-0.8, -2.8, 0.5],
      [0.5, -2.5, 1.8],
    ],
  },
  {
    name: 'BSC',
    center: [-1, 3, -1],
    color: '#f97316',
    nodes: [
      [-0.5, 3.8, -0.5],
      [-1.8, 2.5, -1.5],
    ],
  },
]

export default function Web3Section() {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.03
    }
  })

  return (
    <group position={section.position}>
      <group ref={groupRef}>
        {/* Central hybrid pool node */}
        <GlowingNode color="#ec4899" size={1} distort={0.35} speed={1.5} />

        {/* Orbit rings around center */}
        <OrbitRing radius={2} color="#ec4899" speed={0.4} tilt={[0.3, 0, 0]} opacity={0.25} />
        <OrbitRing radius={2.5} color="#a855f7" speed={-0.3} tilt={[-0.5, 0.3, 0]} opacity={0.2} />

        {/* Blockchain clusters */}
        {CHAINS.map((chain, ci) => (
          <group key={ci}>
            {/* Cluster main node */}
            <GlowingNode
              position={chain.center}
              color={chain.color}
              size={0.5}
              distort={0.2}
              speed={1}
            />

            {/* Cluster sub-nodes */}
            {chain.nodes.map((nodePos, ni) => (
              <GlowingNode
                key={ni}
                position={nodePos}
                color={chain.color}
                size={0.15}
                distort={0.1}
                speed={0.6}
              />
            ))}

            {/* Lines within cluster */}
            {chain.nodes.map((nodePos, ni) => (
              <ConnectionLine
                key={`cl-${ni}`}
                start={chain.center}
                end={nodePos}
                color={chain.color}
                thickness={0.01}
                pulseSpeed={1.5}
              />
            ))}

            {/* Data stream from cluster to center */}
            <DataStream
              start={chain.center}
              end={[0, 0, 0]}
              color={chain.color}
              speed={1.2 + ci * 0.3}
              particleCount={15}
            />

            {/* Connection line from cluster to center */}
            <ConnectionLine
              start={chain.center}
              end={[0, 0, 0]}
              color={chain.color}
              thickness={0.02}
              pulseSpeed={0.8}
            />
          </group>
        ))}
      </group>

      {/* Cross-chain streams (between clusters) */}
      <DataStream start={CHAINS[0].center} end={CHAINS[1].center} color="#ffffff" speed={2} particleCount={10} />
      <DataStream start={CHAINS[1].center} end={CHAINS[2].center} color="#ffffff" speed={1.8} particleCount={10} />
      <DataStream start={CHAINS[2].center} end={CHAINS[3].center} color="#ffffff" speed={1.5} particleCount={10} />

      <FloatingParticles count={500} radius={14} color="#ec4899" size={0.025} center={[0, 0, 0]} speed={0.25} />
      <FloatingParticles count={200} radius={8} color="#a855f7" size={0.02} center={[0, 0, 0]} speed={0.3} />
    </group>
  )
}
