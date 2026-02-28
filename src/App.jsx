import { useRef, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Scene from './components/canvas/Scene'
import LoadingScreen from './components/ui/LoadingScreen'
import ScrollIndicator from './components/ui/ScrollIndicator'
import NavDots from './components/ui/NavDots'
import RocketCursor from './components/ui/RocketCursor'
import { TOTAL_SECTIONS } from './utils/constants'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const scrollProgress = useRef(0)
  const scrollContainerRef = useRef(null)

  useEffect(() => {
    // Create a GSAP ScrollTrigger that maps the scroll container
    // (which is tall enough to scroll) to a 0→1 progress value.
    const trigger = ScrollTrigger.create({
      trigger: scrollContainerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.5, // smooth 1.5s scrub lag
      onUpdate: (self) => {
        scrollProgress.current = self.progress // 0 → 1
      },
    })

    return () => trigger.kill()
  }, [])

  return (
    <>
      <LoadingScreen />
      <RocketCursor />

      {/* 2D UI overlays */}
      <ScrollIndicator />
      <NavDots scrollRef={scrollProgress} />

      {/* Scroll container: this is the actual scrollable DOM element.
          Height = TOTAL_SECTIONS * 100vh so each section = 1 page of scroll. */}
      <div
        ref={scrollContainerRef}
        style={{ height: `${TOTAL_SECTIONS * 100}vh`, width: '100%' }}
      />

      {/* 3D Canvas — fixed behind the scroll container */}
      <Canvas
        camera={{ position: [0, 1, 12], fov: 60, near: 0.1, far: 300 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          toneMapping: 3, // ACESFilmicToneMapping
          toneMappingExposure: 1.2,
        }}
        style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%' }}
      >
        <color attach="background" args={['#0a0a0f']} />

        <Scene scrollProgress={scrollProgress} />

        {/* Post-Processing: Bloom for neon glow */}
        <EffectComposer>
          <Bloom
            intensity={1.2}
            luminanceThreshold={0.15}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>
    </>
  )
}
