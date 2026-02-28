import { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Html } from '@react-three/drei'

/**
 * Wraps drei's <Html> to fade in only when the camera is
 * close to this overlay's anchor position and nearly stationary.
 *
 * - fadeInDistance:  camera must be within this distance to begin fading in
 * - velocityThreshold: camera must be moving slower than this to show
 */
export default function FadingHtml({
  position = [0, 0, 0],
  fadeInDistance = 18,
  children,
  ...htmlProps
}) {
  const [opacity, setOpacity] = useState(0)
  const { camera } = useThree()
  const prevCamPos = useRef(camera.position.clone())

  useFrame((_, delta) => {
    // Distance from camera to this overlay's anchor
    const dist = camera.position.distanceTo(
      { x: position[0], y: position[1], z: position[2] + 10 }
    )

    // Camera velocity (units/sec)
    const velocity = camera.position.distanceTo(prevCamPos.current) / Math.max(delta, 0.001)
    prevCamPos.current.copy(camera.position)

    // Target opacity: 1 if close + slow, 0 otherwise
    let target = 0
    if (dist < fadeInDistance && velocity < 8) {
      // Smooth falloff based on distance
      target = Math.max(0, 1 - (dist / fadeInDistance) * 0.5)
    }

    // Smooth lerp the opacity
    const speed = target > opacity ? 4 : 6 // fade in slower, fade out faster
    const newOpacity = opacity + (target - opacity) * Math.min(speed * delta, 1)
    setOpacity(Math.max(0, Math.min(1, newOpacity)))
  })

  // Don't render Html at all when fully invisible (perf)
  if (opacity < 0.01) return null

  return (
    <Html
      position={position}
      center
      distanceFactor={12}
      style={{
        pointerEvents: opacity > 0.8 ? 'auto' : 'none',
        transition: 'none',
      }}
      transform={false}
      {...htmlProps}
    >
      <div
        style={{ opacity, transition: 'none' }}
      >
        {children}
      </div>
    </Html>
  )
}
