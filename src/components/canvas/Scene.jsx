import { Suspense } from 'react'
import HeroSection from '../sections/HeroSection'
import ShieldSection from '../sections/ShieldSection'
import AICoreSection from '../sections/AICoreSection'
import HubSection from '../sections/HubSection'
import MatrixSection from '../sections/MatrixSection'
import RelationalSection from '../sections/RelationalSection'
import Web3Section from '../sections/Web3Section'
import ContactSection from '../sections/ContactSection'
import {
  HeroOverlay,
  ShieldOverlay,
  AICoreOverlay,
  HubOverlay,
  MatrixOverlay,
  RelationalOverlay,
  Web3Overlay,
  ContactOverlay,
} from '../ui/HtmlOverlays'
import CameraRig from './CameraRig'
import BackgroundStars from './BackgroundStars'

export default function Scene({ scrollProgress }) {
  return (
    <Suspense fallback={null}>
      {/* Lighting — spread across the extended Z range */}
      <ambientLight intensity={0.15} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#00f5ff" />
      <pointLight position={[-10, -10, -30]} intensity={0.3} color="#22c55e" />
      <pointLight position={[5, 5, -60]} intensity={0.3} color="#eab308" />
      <pointLight position={[-5, 5, -90]} intensity={0.3} color="#3b82f6" />
      <pointLight position={[0, -5, -120]} intensity={0.3} color="#a855f7" />
      <pointLight position={[-5, 5, -150]} intensity={0.3} color="#00f5ff" />
      <pointLight position={[0, 5, -180]} intensity={0.3} color="#ec4899" />
      <pointLight position={[0, -5, -210]} intensity={0.3} color="#f97316" />

      {/* GSAP-driven camera */}
      <CameraRig scrollProgress={scrollProgress} />

      {/* Background */}
      <BackgroundStars />
      <fog attach="fog" args={['#0a0a0f', 25, 90]} />

      {/* Section 1: Hero (Z = 0) */}
      <HeroSection />
      <HeroOverlay />

      {/* Section 2: Shield (Z = -30) */}
      <ShieldSection />
      <ShieldOverlay />

      {/* Section 3: AI Core (Z = -60) */}
      <AICoreSection />
      <AICoreOverlay />

      {/* Section 4: Command Center (Z = -90) */}
      <HubSection />
      <HubOverlay />

      {/* Section 5: Data Matrix (Z = -120) */}
      <MatrixSection />
      <MatrixOverlay />

      {/* Section 6: Relational Node (Z = -150) */}
      <RelationalSection />
      <RelationalOverlay />

      {/* Section 7: DeFify Web3 (Z = -180) */}
      <Web3Section />
      <Web3Overlay />

      {/* Section 8: Contact (Z = -210) */}
      <ContactSection />
      <ContactOverlay />
    </Suspense>
  )
}
