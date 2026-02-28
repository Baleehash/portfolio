import { useRef, useMemo } from 'react'
import { useFrame, extend } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import GlowMaterial from '../../shaders/glowMaterial'

extend({ GlowMaterial })

export default function GlowingNode({
  position = [0, 0, 0],
  color = '#00f5ff',
  size = 1,
  distort = 0.3,
  speed = 2,
  pulseSpeed = 1,
  children,
}) {
  const meshRef = useRef()
  const glowRef = useRef()
  const outerGlowRef = useRef()

  const colorObj = useMemo(() => new THREE.Color(color), [color])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.15 * speed
      meshRef.current.rotation.x = Math.sin(t * 0.1) * 0.1
    }
    if (glowRef.current?.material?.uniforms) {
      glowRef.current.material.uniforms.uTime.value = t * pulseSpeed
    }
    if (outerGlowRef.current?.material?.uniforms) {
      outerGlowRef.current.material.uniforms.uTime.value = t * pulseSpeed
    }
  })

  return (
    <group position={position}>
      {/* Core sphere */}
      <Sphere ref={meshRef} args={[size, 64, 64]}>
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.8}
          distort={distort}
          speed={speed}
          toneMapped={false}
        />
      </Sphere>

      {/* Inner glow shell */}
      <Sphere ref={glowRef} args={[size * 1.15, 32, 32]}>
        <glowMaterial
          transparent
          side={THREE.BackSide}
          depthWrite={false}
          uColor={colorObj}
          uIntensity={1.2}
        />
      </Sphere>

      {/* Outer glow shell */}
      <Sphere ref={outerGlowRef} args={[size * 1.4, 32, 32]}>
        <glowMaterial
          transparent
          side={THREE.BackSide}
          depthWrite={false}
          uColor={colorObj}
          uIntensity={0.4}
        />
      </Sphere>

      {children}
    </group>
  )
}
