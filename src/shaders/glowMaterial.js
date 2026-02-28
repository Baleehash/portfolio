import * as THREE from 'three'
import { shaderMaterial } from '@react-three/drei'

const GlowMaterial = shaderMaterial(
  {
    uTime: 0,
    uColor: new THREE.Color('#00f5ff'),
    uIntensity: 1.5,
  },
  // Vertex
  `
    varying vec3 vNormal;
    varying vec3 vPosition;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      vPosition = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  // Fragment
  `
    uniform float uTime;
    uniform vec3 uColor;
    uniform float uIntensity;
    varying vec3 vNormal;
    varying vec3 vPosition;

    void main() {
      float fresnel = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 2.0);
      float pulse = 0.8 + 0.2 * sin(uTime * 2.0);
      vec3 color = uColor * uIntensity * fresnel * pulse;
      gl_FragColor = vec4(color, fresnel * 0.8);
    }
  `
)

export default GlowMaterial
