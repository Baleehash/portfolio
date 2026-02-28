import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function FloatingParticles({
  count = 500,
  radius = 20,
  color = '#00f5ff',
  size = 0.03,
  center = [0, 0, 0],
  speed = 0.2,
}) {
  const pointsRef = useRef()

  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const vel = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = radius * (0.3 + Math.random() * 0.7)
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta) + center[0]
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) + center[1]
      pos[i * 3 + 2] = r * Math.cos(phi) + center[2]
      vel[i * 3] = (Math.random() - 0.5) * 0.01
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.01
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.01
    }
    return { positions: pos, velocities: vel }
  }, [count, radius, center[0], center[1], center[2]])

  useFrame(({ clock }) => {
    const attr = pointsRef.current?.geometry?.attributes?.position
    if (!attr) return
    const t = clock.getElapsedTime() * speed
    for (let i = 0; i < count; i++) {
      attr.array[i * 3] += Math.sin(t + i) * 0.002
      attr.array[i * 3 + 1] += Math.cos(t + i * 0.5) * 0.002
      attr.array[i * 3 + 2] += Math.sin(t * 0.5 + i) * 0.001
    }
    attr.needsUpdate = true
  })

  return (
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
        size={size}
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
