import { useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const TERMINAL_LINES = [
  '$ ssh deploy@inpam-prod',
  'Connected to inpam-production',
  '',
  '── Deploying Paynext ──',
  '$ cd /srv/paynext && docker compose up -d',
  '[+] Building 12.4s (14/14) FINISHED',
  '  ✓ Container paynext-api    Started',
  '  ✓ Container paynext-nginx  Started',
  '  ✓ Container paynext-db     Started',
  '✓ Paynext deployed successfully',
  '',
  '── Deploying Centralbiller ──',
  '$ cd /srv/centralbiller && git pull',
  'Already up to date.',
  '$ docker compose up -d --build',
  '  ✓ Container cbiller-api    Started',
  '  ✓ Container cbiller-worker Started',
  '✓ Centralbiller live',
  '',
  '── Deploying Omnicore ──',
  '$ cd /srv/omnicore && git pull origin main',
  'Updating a3f1c2d..e7b9f01',
  '$ docker compose -f prod.yml up -d',
  '  ✓ Container omnicore-engine  Started',
  '  ✓ Container omnicore-gateway Started',
  '  ✓ Container omnicore-redis   Started',
  '✓ Omnicore settlement engine online',
  '',
  '$ kubectl get pods -n payment',
  'NAME              READY   STATUS',
  'paynext-7f8d      1/1     Running',
  'cbiller-3d2a      1/1     Running',
  'omnicore-9a1b     1/1     Running',
  '✓ All services healthy',
  '$ echo "Pipeline complete ✓"',
  'Pipeline complete ✓',
  '---',
]

export default function TerminalScreen({ position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const meshRef = useRef()
  const canvasRef = useRef()
  const textureRef = useRef()
  const [ctx, setCtx] = useState(null)
  const lineIndex = useRef(0)
  const displayLines = useRef([])
  const lastUpdate = useRef(0)

  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 320
    const context = canvas.getContext('2d')
    canvasRef.current = canvas
    setCtx(context)

    const texture = new THREE.CanvasTexture(canvas)
    texture.minFilter = THREE.LinearFilter
    textureRef.current = texture
  }, [])

  useFrame(({ clock }) => {
    if (!ctx || !textureRef.current) return
    const t = clock.getElapsedTime()

    if (t - lastUpdate.current > 0.3) {
      lastUpdate.current = t

      const line = TERMINAL_LINES[lineIndex.current % TERMINAL_LINES.length]
      displayLines.current.push(line)
      if (displayLines.current.length > 16) {
        displayLines.current.shift()
      }
      lineIndex.current++

      // Draw terminal
      ctx.fillStyle = 'rgba(10, 10, 20, 0.95)'
      ctx.fillRect(0, 0, 512, 320)

      // Title bar
      ctx.fillStyle = '#1a1a2e'
      ctx.fillRect(0, 0, 512, 24)
      ctx.fillStyle = '#ff5f56'
      ctx.beginPath(); ctx.arc(14, 12, 5, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#ffbd2e'
      ctx.beginPath(); ctx.arc(32, 12, 5, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#27c93f'
      ctx.beginPath(); ctx.arc(50, 12, 5, 0, Math.PI * 2); ctx.fill()

      ctx.fillStyle = '#888'
      ctx.font = '11px monospace'
      ctx.fillText('terminal — deploy@inpam-prod', 70, 16)

      // Lines
      ctx.font = '13px monospace'
      displayLines.current.forEach((l, i) => {
        if (l === '' || l.startsWith('---')) {
          return // blank line / separator
        } else if (l.startsWith('──') || l.startsWith('── ')) {
          ctx.fillStyle = '#f97316' // orange for section headers
        } else if (l.startsWith('$')) {
          ctx.fillStyle = '#22c55e'
        } else if (l.startsWith('  ✓') || l.startsWith('✓')) {
          ctx.fillStyle = '#4ade80'
        } else {
          ctx.fillStyle = '#94a3b8'
        }
        ctx.fillText(l, 10, 44 + i * 18)
      })

      // Cursor blink
      if (Math.floor(t * 2) % 2 === 0) {
        const lastY = 44 + displayLines.current.length * 18
        ctx.fillStyle = '#22c55e'
        ctx.fillText('▋', 10, lastY)
      }

      textureRef.current.needsUpdate = true
    }

    if (meshRef.current) {
      meshRef.current.position.y += Math.sin(t * 0.8) * 0.001
    }
  })

  if (!textureRef.current) return null

  return (
    <mesh ref={meshRef} position={position} rotation={rotation}>
      <planeGeometry args={[3.5, 2.2]} />
      <meshBasicMaterial
        map={textureRef.current}
        transparent
        opacity={0.92}
        toneMapped={false}
      />
    </mesh>
  )
}
