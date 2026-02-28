import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import GlowingNode from '../canvas/GlowingNode'
import FloatingParticles from '../canvas/FloatingParticles'
import { SECTIONS } from '../../utils/constants'

const section = SECTIONS[4]

function DataCube({ position, color, delay = 0 }) {
  const meshRef = useRef()
  const edgesRef = useRef()
  const geo = useMemo(() => new THREE.BoxGeometry(0.4, 0.4, 0.4), [])
  const edgesGeo = useMemo(() => new THREE.EdgesGeometry(geo), [geo])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + delay
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(t * 0.8) * 0.15
      meshRef.current.rotation.y = t * 0.3
      meshRef.current.rotation.x = t * 0.2
    }
    if (edgesRef.current) {
      edgesRef.current.position.y = position[1] + Math.sin(t * 0.8) * 0.15
      edgesRef.current.rotation.y = t * 0.3
      edgesRef.current.rotation.x = t * 0.2
    }
  })

  return (
    <>
      <mesh ref={meshRef} position={position} geometry={geo}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          transparent
          opacity={0.3}
          metalness={0.9}
          roughness={0.3}
        />
      </mesh>
      <lineSegments ref={edgesRef} position={position} geometry={edgesGeo}>
        <lineBasicMaterial color={color} transparent opacity={0.6} toneMapped={false} />
      </lineSegments>
    </>
  )
}

export default function MatrixSection() {
  const GRID_SIZE = 5
  const SPACING = 1.2

  const cubes = useMemo(() => {
    const result = []
    for (let x = 0; x < GRID_SIZE; x++) {
      for (let y = 0; y < GRID_SIZE; y++) {
        for (let z = 0; z < 3; z++) {
          const px = (x - GRID_SIZE / 2) * SPACING
          const py = (y - GRID_SIZE / 2) * SPACING
          const pz = (z - 1) * SPACING
          const colors = ['#a855f7', '#7c3aed', '#6d28d9', '#8b5cf6']
          result.push({
            position: [px, py, pz],
            color: colors[Math.floor(Math.random() * colors.length)],
            delay: (x + y + z) * 0.2,
          })
        }
      }
    }
    return result
  }, [])

  return (
    <group position={section.position}>
      {/* Central anchor node */}
      <GlowingNode color="#a855f7" size={0.8} distort={0.2} speed={1} />

      {/* Data cube grid */}
      {cubes.map((cube, i) => (
        <DataCube key={i} {...cube} />
      ))}

      <FloatingParticles
        count={350}
        radius={12}
        color="#a855f7"
        size={0.02}
        center={[0, 0, 0]}
        speed={0.15}
      />
    </group>
  )
}
