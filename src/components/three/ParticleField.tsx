import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMousePosition } from '@/hooks/useMousePosition'

const COUNT = 1500

function Particles() {
  const pointsRef = useRef<THREE.Points>(null)
  const mouse = useMousePosition()

  const [positions, origPos] = useMemo(() => {
    const pos = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      const r = Math.random() * 8 + 2
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi) - 3
    }
    return [pos, Float32Array.from(pos)]
  }, [])

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return g
  }, [positions])

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: '#6366F1',
        size: 0.025,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
      }),
    []
  )

  useFrame(({ clock }) => {
    if (!pointsRef.current) return
    const t = clock.elapsedTime
    const arr = pointsRef.current.geometry.attributes.position.array as Float32Array

    for (let i = 0; i < COUNT; i++) {
      arr[i * 3]     = origPos[i * 3]     + Math.sin(t * 0.3 + i * 0.1) * 0.12
      arr[i * 3 + 1] = origPos[i * 3 + 1] + Math.cos(t * 0.2 + i * 0.13) * 0.12
      arr[i * 3 + 2] = origPos[i * 3 + 2] + Math.sin(t * 0.15 + i * 0.07) * 0.06

      // Subtle mouse push
      const mx = mouse.normalizedX * 4
      const my = mouse.normalizedY * 4
      const dx = arr[i * 3] - mx
      const dy = arr[i * 3 + 1] - my
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < 1.5 && dist > 0) {
        const force = ((1.5 - dist) / 1.5) * 0.25
        arr[i * 3]     += (dx / dist) * force
        arr[i * 3 + 1] += (dy / dist) * force
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true
    pointsRef.current.rotation.y = t * 0.03
    pointsRef.current.rotation.x = Math.sin(t * 0.02) * 0.08
  })

  return <points ref={pointsRef} geometry={geometry} material={material} />
}

function NetworkLines() {
  const linesRef = useRef<THREE.LineSegments>(null)

  const { geometry, material } = useMemo(() => {
    const nodeCount = 50
    const nodes: THREE.Vector3[] = []
    for (let i = 0; i < nodeCount; i++) {
      const r = Math.random() * 6 + 1
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)
      nodes.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi) - 3
        )
      )
    }

    const pts: number[] = []
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 2.8) {
          pts.push(nodes[i].x, nodes[i].y, nodes[i].z)
          pts.push(nodes[j].x, nodes[j].y, nodes[j].z)
        }
      }
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))

    const mat = new THREE.LineBasicMaterial({
      color: '#6366F1',
      opacity: 0.1,
      transparent: true,
    })

    return { geometry: geo, material: mat }
  }, [])

  useFrame(({ clock }) => {
    if (!linesRef.current) return
    const t = clock.elapsedTime
    linesRef.current.rotation.y = t * 0.03
    linesRef.current.rotation.x = Math.sin(t * 0.02) * 0.08
  })

  return <lineSegments ref={linesRef} geometry={geometry} material={material} />
}

export default function ParticleField() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{ position: 'absolute', inset: 0 }}
      gl={{ antialias: false, alpha: true }}
      dpr={[1, 1.5]}
    >
      <Particles />
      <NetworkLines />
    </Canvas>
  )
}
