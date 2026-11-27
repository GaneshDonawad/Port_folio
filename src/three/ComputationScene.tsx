import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Line, OrthographicCamera } from '@react-three/drei'
import { Group, InstancedMesh, Object3D, Vector3, type WebGLRenderer } from 'three'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SystemFallback } from './SystemFallback'

function SceneCamera() {
  const { width, height } = useThree(state => state.size)
  return <OrthographicCamera makeDefault position={[4.5, 4.1, 5]} zoom={Math.min(82, width / 5.2, height / 4.8)} onUpdate={camera => camera.lookAt(0, 0, 0)} />
}

function Lattice() {
  const group = useRef<Group>(null)
  const nodes = useRef<InstancedMesh>(null)
  const { invalidate, gl } = useThree()
  const target = useRef({ x: -.18, y: -.38 })
  const network = useMemo(() => {
    const points: Vector3[] = []
    const connections: number[] = []
    const size = 5
    for (let layer = 0; layer < 4; layer++) {
      for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
          const x = (col - 2) * .62
          const z = (row - 2) * .62
          const y = (layer - 1.5) * .65 + Math.sin(col * .8 + row * .5) * .22
          points.push(new Vector3(x, y, z))
        }
      }
    }
    points.forEach((point, index) => {
      const col = index % size
      const row = Math.floor(index / size) % size
      const layer = Math.floor(index / 25)
      const neighbors = [col < 4 ? index + 1 : -1, row < 4 ? index + 5 : -1, layer < 3 ? index + 25 : -1]
      neighbors.filter(n => n >= 0).forEach(n => connections.push(...point.toArray(), ...points[n].toArray()))
    })
    return { points, positions: new Float32Array(connections) }
  }, [])

  useLayoutEffect(() => {
    if (!nodes.current) return
    const dummy = new Object3D()
    network.points.forEach((point, index) => {
      dummy.position.copy(point)
      dummy.scale.setScalar(index % 7 === 0 ? .065 : .035)
      dummy.updateMatrix()
      nodes.current!.setMatrixAt(index, dummy.matrix)
    })
    nodes.current.instanceMatrix.needsUpdate = true
    invalidate()
  }, [network, invalidate])

  useEffect(() => {
    const element = gl.domElement
    const move = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect()
      target.current = { x: -.18 + ((event.clientY - rect.top) / rect.height - .5) * .25, y: -.38 + ((event.clientX - rect.left) / rect.width - .5) * .45 }
      invalidate()
    }
    const leave = () => { target.current = { x: -.18, y: -.38 }; invalidate() }
    element.addEventListener('pointermove', move)
    element.addEventListener('pointerleave', leave)
    return () => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', leave) }
  }, [gl, invalidate])

  useFrame((_, delta) => {
    if (!group.current) return
    const ease = 1 - Math.exp(-8 * Math.min(delta, .05))
    group.current.rotation.x += (target.current.x - group.current.rotation.x) * ease
    group.current.rotation.y += (target.current.y - group.current.rotation.y) * ease
    if (Math.abs(target.current.x - group.current.rotation.x) + Math.abs(target.current.y - group.current.rotation.y) > .001) invalidate()
  })

  return <group ref={group} rotation={[-.18, -.38, -.18]}>
    <lineSegments>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[network.positions, 3]} /></bufferGeometry>
      <lineBasicMaterial color="#47583b" transparent opacity={.6} />
    </lineSegments>
    <instancedMesh ref={nodes} args={[undefined, undefined, network.points.length]} frustumCulled={false}>
      <icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#87b433" roughness={.55} metalness={.25} />
    </instancedMesh>
    {[0, 1, 2, 3].map(layer => <Line key={layer} points={[[-1.45, (layer - 1.5) * .65, -1.45], [1.45, (layer - 1.5) * .65, -1.45], [1.45, (layer - 1.5) * .65, 1.45], [-1.45, (layer - 1.5) * .65, 1.45], [-1.45, (layer - 1.5) * .65, -1.45]]} color={layer === 1 ? '#a2c946' : '#3a4e2c'} lineWidth={layer === 1 ? 2 : 1} />)}
  </group>
}

export default function ComputationScene() {
  const reduce = useReducedMotion()
  const [failed, setFailed] = useState(false)
  const [visible, setVisible] = useState(true)
  const container = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '80px' })
    if (container.current) observer.observe(container.current)
    return () => observer.disconnect()
  }, [])
  if (reduce || failed) return <SystemFallback />
  return <div ref={container} className="canvas-container" role="img" aria-label="Interactive 3D computation lattice. Move the pointer over the diagram to change its perspective.">
    {visible && <Canvas frameloop="demand" dpr={[1, 1.5]} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      fallback={<SystemFallback />}
      onCreated={({ gl }: { gl: WebGLRenderer }) => gl.domElement.addEventListener('webglcontextlost', (event) => { event.preventDefault(); setFailed(true) }, { once: true })}>
      <SceneCamera />
      <ambientLight intensity={1.8} /><directionalLight position={[3, 5, 2]} intensity={3} />
      <Lattice />
    </Canvas>}
  </div>
}
