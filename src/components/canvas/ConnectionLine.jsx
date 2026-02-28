import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function ConnectionLine({
  start = [0, 0, 0],
  end = [0, 0, 0],
  color = '#00f5ff',
  pulseSpeed = 1,
  thickness = 0.02,
}) {
  const lineRef = useRef()

  const { curve, tubeGeometry } = useMemo(() => {
    const s = new THREE.Vector3(...start)
    const e = new THREE.Vector3(...end)
    const mid = new THREE.Vector3().lerpVectors(s, e, 0.5)
    // Add curvature
    const offset = new THREE.Vector3(
      (Math.random() - 0.5) * 2,
      (Math.random() - 0.5) * 2 + 1,
      0
    )
    mid.add(offset)

    const c = new THREE.QuadraticBezierCurve3(s, mid, e)
    const g = new THREE.TubeGeometry(c, 40, thickness, 8, false)
    return { curve: c, tubeGeometry: g }
  }, [start[0], start[1], start[2], end[0], end[1], end[2], thickness])

  useFrame(({ clock }) => {
    if (lineRef.current) {
      const t = clock.getElapsedTime()
      lineRef.current.material.opacity = 0.4 + 0.3 * Math.sin(t * pulseSpeed * 2)
    }
  })

  return (
    <mesh ref={lineRef} geometry={tubeGeometry}>
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.5}
        toneMapped={false}
      />
    </mesh>
  )
}

export function DataStream({
  start = [0, 0, 0],
  end = [0, 0, 0],
  color = '#00f5ff',
  particleCount = 20,
  speed = 1,
}) {
  const pointsRef = useRef()

  const { curve, positions } = useMemo(() => {
    const s = new THREE.Vector3(...start)
    const e = new THREE.Vector3(...end)
    const mid = new THREE.Vector3().lerpVectors(s, e, 0.5)
    mid.y += 1.5
    const c = new THREE.QuadraticBezierCurve3(s, mid, e)
    const pos = new Float32Array(particleCount * 3)
    return { curve: c, positions: pos }
  }, [start[0], start[1], start[2], end[0], end[1], end[2], particleCount])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed
    const attr = pointsRef.current?.geometry?.attributes?.position
    if (!attr) return

    for (let i = 0; i < particleCount; i++) {
      const progress = ((t * 0.1 + i / particleCount) % 1)
      const point = curve.getPoint(progress)
      attr.array[i * 3] = point.x
      attr.array[i * 3 + 1] = point.y
      attr.array[i * 3 + 2] = point.z
    }
    attr.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.08}
        transparent
        opacity={0.9}
        toneMapped={false}
        sizeAttenuation
      />
    </points>
  )
}
