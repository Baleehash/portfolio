import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import GlowingNode from '../canvas/GlowingNode'
import FloatingParticles from '../canvas/FloatingParticles'
import { SECTIONS } from '../../utils/constants'

const section = SECTIONS[1]

function ShieldGeometry({ color = '#22c55e' }) {
  const meshRef = useRef()
  const edgesRef = useRef()

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(2, 1), [])
  const edgesGeometry = useMemo(
    () => new THREE.EdgesGeometry(geometry),
    [geometry]
  )

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.2
      meshRef.current.rotation.x = t * 0.1
    }
    if (edgesRef.current) {
      edgesRef.current.rotation.y = t * 0.2
      edgesRef.current.rotation.x = t * 0.1
    }
  })

  return (
    <>
      <mesh ref={meshRef} geometry={geometry}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          transparent
          opacity={0.15}
          roughness={0.4}
          metalness={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
      <lineSegments ref={edgesRef} geometry={edgesGeometry}>
        <lineBasicMaterial color={color} transparent opacity={0.7} toneMapped={false} />
      </lineSegments>
    </>
  )
}

export default function ShieldSection() {
  return (
    <group position={section.position}>
      {/* Shield polygon */}
      <ShieldGeometry color="#22c55e" />

      {/* Central stable node inside */}
      <GlowingNode color="#22c55e" size={0.5} distort={0.1} speed={0.5} />

      {/* Corner accent nodes */}
      {[
        [3, 1.5, 0],
        [-3, -1, 1],
        [1, -2.5, -1],
        [-2, 2, -1],
      ].map((pos, i) => (
        <GlowingNode
          key={i}
          position={pos}
          color={i % 2 === 0 ? '#22c55e' : '#4ade80'}
          size={0.12}
          distort={0.1}
          speed={0.5}
        />
      ))}

      <FloatingParticles
        count={300}
        radius={10}
        color="#22c55e"
        size={0.02}
        center={[0, 0, 0]}
        speed={0.15}
      />
    </group>
  )
}
