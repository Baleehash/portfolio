import { useEffect, useRef, useState } from 'react'

/**
 * Custom rocket cursor that follows the mouse with a slight delay,
 * rotates in the direction of movement, and leaves a subtle trail.
 */
export default function RocketCursor() {
  const cursorRef = useRef(null)
  const trailRef = useRef([])
  const pos = useRef({ x: -100, y: -100 })
  const target = useRef({ x: -100, y: -100 })
  const angle = useRef(-90)
  const velocity = useRef({ x: 0, y: 0 })
  const rafRef = useRef(null)

  useEffect(() => {
    // Hide native cursor
    document.body.style.cursor = 'none'

    const handleMouseMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY }
    }

    const animate = () => {
      const dx = target.current.x - pos.current.x
      const dy = target.current.y - pos.current.y

      // Smooth follow
      pos.current.x += dx * 0.15
      pos.current.y += dy * 0.15

      // Velocity for rotation
      velocity.current = { x: dx, y: dy }
      const speed = Math.sqrt(dx * dx + dy * dy)

      // Rotate toward movement direction when moving
      if (speed > 1) {
        const targetAngle = Math.atan2(dy, dx) * (180 / Math.PI) - 90
        // Shortest path angle interpolation
        let diff = targetAngle - angle.current
        if (diff > 180) diff -= 360
        if (diff < -180) diff += 360
        angle.current += diff * 0.12
      }

      if (cursorRef.current) {
        cursorRef.current.style.transform =
          `translate(${pos.current.x - 12}px, ${pos.current.y - 12}px) rotate(${angle.current}deg)`
      }

      // Update trail particles
      trailRef.current.forEach((trail, i) => {
        if (trail) {
          const delay = (i + 1) * 3
          const trailX = pos.current.x - velocity.current.x * delay * 0.08
          const trailY = pos.current.y - velocity.current.y * delay * 0.08
          const opacity = Math.max(0, (1 - (i + 1) / trailRef.current.length) * 0.5)
          const scale = 1 - (i + 1) / trailRef.current.length * 0.6
          trail.style.transform = `translate(${trailX - 4}px, ${trailY - 4}px) scale(${scale})`
          trail.style.opacity = speed > 2 ? opacity : 0
        }
      })

      rafRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(rafRef.current)
      document.body.style.cursor = ''
    }
  }, [])

  return (
    <>
      {/* Trail particles */}
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={`trail-${i}`}
          ref={(el) => (trailRef.current[i] = el)}
          className="fixed top-0 left-0 pointer-events-none z-[9999]"
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: i % 2 === 0
              ? 'radial-gradient(circle, rgba(0,245,255,0.8), transparent)'
              : 'radial-gradient(circle, rgba(168,85,247,0.6), transparent)',
            opacity: 0,
            transition: 'none',
          }}
        />
      ))}

      {/* Rocket cursor */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[10000]"
        style={{ width: 24, height: 24 }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Exhaust glow */}
          <ellipse
            cx="12"
            cy="22"
            rx="3"
            ry="2"
            fill="rgba(0,245,255,0.3)"
          />
          {/* Rocket body */}
          <path
            d="M12 2 L8 14 L12 12 L16 14 Z"
            fill="#00f5ff"
            stroke="#0ea5e9"
            strokeWidth="0.5"
          />
          {/* Rocket fins */}
          <path d="M8 14 L6 18 L10 15 Z" fill="#a855f7" opacity="0.8" />
          <path d="M16 14 L18 18 L14 15 Z" fill="#a855f7" opacity="0.8" />
          {/* Flame */}
          <path
            d="M10 15 L12 20 L14 15 Z"
            fill="#f97316"
            opacity="0.9"
          />
          <path
            d="M11 15 L12 18 L13 15 Z"
            fill="#fbbf24"
            opacity="0.9"
          />
          {/* Window */}
          <circle cx="12" cy="7" r="1.5" fill="#0a0a0f" stroke="#00f5ff" strokeWidth="0.5" />
        </svg>
      </div>
    </>
  )
}
