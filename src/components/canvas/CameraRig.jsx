import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { SECTIONS } from '../../utils/constants'

/**
 * GSAP-free camera rig driven by a shared scrollProgress ref.
 * The GSAP ScrollTrigger lives in the React DOM layer (App.jsx)
 * and writes a 0→1 value into scrollProgress. This component
 * simply reads that value every frame and moves the camera.
 *
 * The scroll range is divided into segments:
 *   - 40% of each segment: "hold" — camera stays at the node
 *   - 60% of each segment: "fly"  — camera moves to the next node
 * This creates the "stop in front of each node" effect.
 */
export default function CameraRig({ scrollProgress }) {
  const { camera } = useThree()
  const posRef = useRef(new THREE.Vector3(...SECTIONS[0].cameraPos))
  const lookRef = useRef(new THREE.Vector3(...SECTIONS[0].cameraLookAt))

  useFrame((_, delta) => {
    const p = scrollProgress.current // 0 → 1
    const n = SECTIONS.length
    const segmentSize = 1 / (n - 1) // e.g. 0.2 for 6 sections

    // Determine current segment index and local progress within it
    const rawIndex = p * (n - 1)
    const i = Math.min(Math.floor(rawIndex), n - 2)
    const local = rawIndex - i // 0 → 1 within this segment

    // Hold zone: first 30% of segment = camera stays parked
    // Fly zone: remaining 70% = camera transitions to next node
    const holdRatio = 0.3
    let flyT = 0
    if (local > holdRatio) {
      flyT = (local - holdRatio) / (1 - holdRatio)
    }

    // Smooth ease (quintic ease-in-out for cinematic feel)
    const t = flyT < 0.5
      ? 16 * flyT ** 5
      : 1 - Math.pow(-2 * flyT + 2, 5) / 2

    const from = SECTIONS[i]
    const to = SECTIONS[Math.min(i + 1, n - 1)]

    const targetPos = new THREE.Vector3().lerpVectors(
      new THREE.Vector3(...from.cameraPos),
      new THREE.Vector3(...to.cameraPos),
      t
    )
    const targetLookAt = new THREE.Vector3().lerpVectors(
      new THREE.Vector3(...from.cameraLookAt),
      new THREE.Vector3(...to.cameraLookAt),
      t
    )

    // Smooth damping so it never feels jerky
    const lerpSpeed = 1 - Math.exp(-6 * delta)
    posRef.current.lerp(targetPos, lerpSpeed)
    lookRef.current.lerp(targetLookAt, lerpSpeed)

    camera.position.copy(posRef.current)
    camera.lookAt(lookRef.current)
  })

  return null
}
