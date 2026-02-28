import GlowingNode from '../canvas/GlowingNode'
import FloatingParticles from '../canvas/FloatingParticles'
import OrbitRing from '../canvas/OrbitRing'
import { SECTIONS } from '../../utils/constants'

const section = SECTIONS[0]

export default function HeroSection() {
  return (
    <group position={section.position}>
      {/* Central massive node */}
      <GlowingNode
        color="#00f5ff"
        size={1.8}
        distort={0.4}
        speed={1.5}
        pulseSpeed={0.8}
      />

      {/* Orbit rings */}
      <OrbitRing radius={3.5} color="#00f5ff" speed={0.3} tilt={[0.5, 0.2, 0]} />
      <OrbitRing radius={4.5} color="#a855f7" speed={-0.2} tilt={[-0.3, 0.5, 0.1]} />
      <OrbitRing radius={5.5} color="#3b82f6" speed={0.15} tilt={[0.8, -0.3, 0.2]} />

      {/* Small orbiting nodes */}
      {[
        { pos: [3.5, 0, 0], color: '#a855f7', size: 0.2 },
        { pos: [-2, 2.5, 1], color: '#3b82f6', size: 0.15 },
        { pos: [1, -3, 2], color: '#ec4899', size: 0.18 },
        { pos: [-3, -1, -2], color: '#22c55e', size: 0.12 },
      ].map((n, i) => (
        <GlowingNode
          key={i}
          position={n.pos}
          color={n.color}
          size={n.size}
          distort={0.2}
          speed={0.8}
        />
      ))}

      {/* Ambient particles */}
      <FloatingParticles
        count={600}
        radius={15}
        color="#00f5ff"
        size={0.025}
        center={[0, 0, 0]}
      />
      <FloatingParticles
        count={200}
        radius={10}
        color="#a855f7"
        size={0.03}
        center={[0, 0, 0]}
        speed={0.3}
      />
    </group>
  )
}
