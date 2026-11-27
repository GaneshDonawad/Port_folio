import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrthographicCamera, RoundedBox } from '@react-three/drei'
import { type Group } from 'three'
import { DeskBuddyFallback } from '../components/ProjectVisual'

function Enclosure() {
  const group = useRef<Group>(null)
  const { gl, invalidate } = useThree()
  const target = useRef({ x: -.08, y: -.28 })
  useEffect(() => {
    const canvas = gl.domElement
    const move = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect()
      target.current = { x: -.08 + ((event.clientY - bounds.top) / bounds.height - .5) * .15, y: -.28 + ((event.clientX - bounds.left) / bounds.width - .5) * .45 }
      invalidate()
    }
    const leave = () => { target.current = { x: -.08, y: -.28 }; invalidate() }
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', leave)
    return () => { canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerleave', leave) }
  }, [gl, invalidate])
  useFrame((_, delta) => {
    if (!group.current) return
    const ease = 1 - Math.exp(-9 * Math.min(delta, .05))
    group.current.rotation.x += (target.current.x - group.current.rotation.x) * ease
    group.current.rotation.y += (target.current.y - group.current.rotation.y) * ease
    if (Math.abs(target.current.x - group.current.rotation.x) + Math.abs(target.current.y - group.current.rotation.y) > .001) invalidate()
  })
  return <group ref={group} rotation={[-.08, -.28, -.05]}>
    <RoundedBox args={[2.1, 2.55, .85]} radius={.24} smoothness={4}><meshStandardMaterial color="#dce5ce" roughness={.6} /></RoundedBox>
    <RoundedBox args={[1.7, 1.55, .08]} radius={.12} smoothness={4} position={[0, .25, .45]}><meshStandardMaterial color="#203d2c" roughness={.5} /></RoundedBox>
    {[-.4, .4].map(x => <RoundedBox key={x} args={[.12, .34, .04]} radius={.055} smoothness={3} position={[x, .37, .51]}><meshBasicMaterial color="#d0f15c" /></RoundedBox>)}
    <mesh position={[0, -.02, .52]} rotation={[0, 0, Math.PI]}><torusGeometry args={[.22, .025, 6, 24, Math.PI]} /><meshBasicMaterial color="#d0f15c" /></mesh>
    <mesh position={[0, -.91, .44]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.14, .14, .035, 32]} /><meshStandardMaterial color="#8d9f76" roughness={.7} /></mesh>
  </group>
}

function Camera() {
  const { width, height } = useThree(state => state.size)
  return <OrthographicCamera makeDefault position={[2.2, 1.3, 6]} zoom={Math.min(width / 5.1, height / 3.8)} onUpdate={camera => camera.lookAt(0, 0, 0)} />
}

export default function DeskBuddyScene() {
  const root = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '80px' })
    if (root.current) observer.observe(root.current)
    return () => observer.disconnect()
  }, [])
  return <div ref={root} className="desk-buddy-scene" role="img" aria-label="Interactive illustrative Desk Buddy enclosure. Move the pointer to inspect its depth.">
    {failed || !visible ? <DeskBuddyFallback /> : <Canvas frameloop="demand" dpr={[1, 1.5]} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} fallback={<DeskBuddyFallback />} onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', event => { event.preventDefault(); setFailed(true) }, { once: true })}>
      <Camera /><ambientLight intensity={2} /><directionalLight position={[2, 5, 5]} intensity={3} /><Enclosure />
    </Canvas>}
  </div>
}
