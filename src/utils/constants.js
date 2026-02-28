import * as THREE from 'three'

export const COLORS = {
  cyan: new THREE.Color('#00f5ff'),
  purple: new THREE.Color('#a855f7'),
  blue: new THREE.Color('#3b82f6'),
  pink: new THREE.Color('#ec4899'),
  green: new THREE.Color('#22c55e'),
  orange: new THREE.Color('#f97316'),
  yellow: new THREE.Color('#eab308'),
  white: new THREE.Color('#ffffff'),
}

// 8 sections spaced 30 units apart along negative Z.
// Camera flies from z=12 → z=-200 across the full scroll range.
// CameraRig reads these and creates hold+fly zones automatically.
export const SECTIONS = [
  {
    id: 'hero',
    label: 'Core Identity',
    position: [0, 0, 0],
    cameraPos: [0, 1, 12],
    cameraLookAt: [0, 0, 0],
    color: COLORS.cyan,
  },
  {
    id: 'shield',
    label: 'The Shield',
    position: [0, 0, -30],
    cameraPos: [5, 2, -20],
    cameraLookAt: [0, 0, -30],
    color: COLORS.green,
  },
  {
    id: 'aicore',
    label: 'AI Core',
    position: [0, 0, -60],
    cameraPos: [-4, 2, -48],
    cameraLookAt: [0, 0, -60],
    color: COLORS.yellow,
  },
  {
    id: 'hub',
    label: 'Command Center',
    position: [0, 0, -90],
    cameraPos: [-3, 1, -78],
    cameraLookAt: [0, 0, -90],
    color: COLORS.blue,
  },
  {
    id: 'matrix',
    label: 'Data Matrix',
    position: [0, 0, -120],
    cameraPos: [4, 3, -108],
    cameraLookAt: [0, 0, -120],
    color: COLORS.purple,
  },
  {
    id: 'relational',
    label: 'Relational Node',
    position: [0, 0, -150],
    cameraPos: [-3, 2, -140],
    cameraLookAt: [0, 0, -150],
    color: COLORS.cyan,
  },
  {
    id: 'web3',
    label: 'DeFify Multi-Chain',
    position: [0, 0, -180],
    cameraPos: [0, 2, -168],
    cameraLookAt: [0, 0, -180],
    color: COLORS.pink,
  },
  {
    id: 'contact',
    label: 'Contact Hub',
    position: [0, 0, -210],
    cameraPos: [0, 1, -200],
    cameraLookAt: [0, 0, -210],
    color: COLORS.orange,
  },
]

export const TOTAL_SECTIONS = SECTIONS.length
