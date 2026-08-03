'use client'

import { RoundedBox } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'

const outcomes = [
  { title: 'Learn Fundamentals', phrase: 'Start with strong foundations', icon: 'book' },
  { title: 'Build Real Projects', phrase: 'Turn knowledge into products', icon: 'code' },
  { title: 'Work With Modern Tools', phrase: 'Learn today’s workflows', icon: 'tools' },
  { title: 'Get Mentor Guidance', phrase: 'Progress with expert support', icon: 'mentor' },
  { title: 'Prepare for Careers', phrase: 'Build job-ready confidence', icon: 'career' },
  { title: 'Grow With Confidence', phrase: 'Keep learning and improving', icon: 'growth' },
] as const

const transforms: Array<{ position: [number, number, number]; rotation: [number, number, number] }> = [
  { position: [0, 0, 1.31], rotation: [0, 0, 0] }, { position: [1.31, 0, 0], rotation: [0, Math.PI / 2, 0] },
  { position: [0, 0, -1.31], rotation: [0, Math.PI, 0] }, { position: [-1.31, 0, 0], rotation: [0, -Math.PI / 2, 0] },
  { position: [0, 1.31, 0], rotation: [-Math.PI / 2, 0, 0] }, { position: [0, -1.31, 0], rotation: [Math.PI / 2, 0, 0] },
]

const orientations = [
  new THREE.Euler(0, 0, 0), new THREE.Euler(0, -Math.PI / 2, 0), new THREE.Euler(0, Math.PI, 0),
  new THREE.Euler(0, Math.PI / 2, 0), new THREE.Euler(Math.PI / 2, 0, 0), new THREE.Euler(-Math.PI / 2, 0, 0),
].map((rotation) => new THREE.Quaternion().setFromEuler(rotation))

function drawIcon(context: CanvasRenderingContext2D, icon: string) {
  context.strokeStyle = '#df7a0f'; context.lineWidth = 8; context.lineCap = 'round'; context.lineJoin = 'round'
  if (icon === 'book') { context.strokeRect(92, 102, 112, 84); context.beginPath(); context.moveTo(148, 104); context.lineTo(148, 186); context.stroke() }
  if (icon === 'code') { context.beginPath(); context.moveTo(120, 104); context.lineTo(82, 144); context.lineTo(120, 184); context.moveTo(176, 104); context.lineTo(214, 144); context.lineTo(176, 184); context.stroke() }
  if (icon === 'tools') { context.beginPath(); context.arc(148, 144, 44, 0, Math.PI * 2); context.moveTo(148, 88); context.lineTo(148, 108); context.moveTo(148, 180); context.lineTo(148, 200); context.moveTo(92, 144); context.lineTo(112, 144); context.moveTo(184, 144); context.lineTo(204, 144); context.stroke() }
  if (icon === 'mentor') { context.beginPath(); context.arc(148, 116, 28, 0, Math.PI * 2); context.moveTo(96, 194); context.quadraticCurveTo(148, 150, 200, 194); context.stroke() }
  if (icon === 'career') { context.strokeRect(88, 120, 120, 76); context.beginPath(); context.moveTo(122, 120); context.lineTo(122, 100); context.lineTo(174, 100); context.lineTo(174, 120); context.stroke() }
  if (icon === 'growth') { context.beginPath(); context.moveTo(88, 190); context.lineTo(124, 154); context.lineTo(150, 174); context.lineTo(210, 106); context.moveTo(174, 106); context.lineTo(210, 106); context.lineTo(210, 142); context.stroke() }
}

function useOutcomeTextures() {
  const textures = useRef<THREE.CanvasTexture[]>([])
  if (textures.current.length === 0 && typeof document !== 'undefined') {
    textures.current = outcomes.map((outcome) => {
      const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 512
      const context = canvas.getContext('2d')!; context.fillStyle = '#0b1120'; context.fillRect(0, 0, 512, 512)
      const gradient = context.createRadialGradient(80, 70, 0, 80, 70, 260); gradient.addColorStop(0, 'rgba(223,122,15,.14)'); gradient.addColorStop(1, 'rgba(223,122,15,0)'); context.fillStyle = gradient; context.fillRect(0, 0, 512, 512)
      context.strokeStyle = 'rgba(255,255,255,.14)'; context.lineWidth = 2; context.strokeRect(1, 1, 510, 510)
      drawIcon(context, outcome.icon)
      context.fillStyle = '#ffffff'; context.font = '600 32px Arial'; context.fillText(outcome.title, 54, 294)
      context.fillStyle = 'rgba(255,255,255,.58)'; context.font = '20px Arial'; context.fillText(outcome.phrase, 54, 338)
      context.fillStyle = '#df7a0f'; context.fillRect(54, 380, 52, 5)
      const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; texture.needsUpdate = true; return texture
    })
  }
  useEffect(() => () => textures.current.forEach((texture) => texture.dispose()), [])
  return textures.current
}

function OutcomeCube({ faceIndex, reducedMotion, compact, hovered, pointer, onFaceChange }: { faceIndex: number; reducedMotion: boolean; compact: boolean; hovered: boolean; pointer: React.MutableRefObject<{ x: number; y: number }>; onFaceChange: (face: number) => void }) {
  const cube = useRef<THREE.Group>(null); const visual = useRef<THREE.Group>(null); const target = useRef(orientations[faceIndex].clone())
  const dragging = useRef(false); const last = useRef({ x: 0, y: 0 }); const velocity = useRef({ x: 0, y: 0 }); const textures = useOutcomeTextures()
  useEffect(() => { target.current.copy(orientations[faceIndex]) }, [faceIndex])
  useFrame((state, delta) => {
    if (!cube.current || !visual.current) return
    cube.current.quaternion.slerp(target.current, 1 - Math.exp(-delta * 5.25))
    const amplitude = reducedMotion ? 0 : hovered ? .006 : .018
    const cursorStrength = compact ? .022 : .038
    visual.current.rotation.x = THREE.MathUtils.damp(visual.current.rotation.x, pointer.current.y * -cursorStrength + Math.sin(state.clock.elapsedTime * .32) * amplitude, 3, delta)
    visual.current.rotation.y = THREE.MathUtils.damp(visual.current.rotation.y, pointer.current.x * cursorStrength + Math.sin(state.clock.elapsedTime * .24) * amplitude * 1.35, 3, delta)
    visual.current.position.y = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * .42) * .025
  })
  const snap = () => {
    dragging.current = false
    const momentum = new THREE.Quaternion().setFromEuler(new THREE.Euler(velocity.current.y * .055, velocity.current.x * .055, 0))
    const projected = target.current.clone().premultiply(momentum); let closest = 0; let smallest = Infinity
    orientations.forEach((orientation, index) => { const distance = projected.angleTo(orientation); if (distance < smallest) { smallest = distance; closest = index } })
    target.current.copy(orientations[closest]); onFaceChange(closest); velocity.current = { x: 0, y: 0 }
  }
  return <group ref={cube} scale={compact ? .9 : 1} onPointerDown={(event) => { event.stopPropagation(); if (reducedMotion) return; dragging.current = true; last.current = { x: event.clientX, y: event.clientY }; (event.target as Element).setPointerCapture?.(event.pointerId) }} onPointerMove={(event) => { if (!dragging.current || reducedMotion) return; const dx = THREE.MathUtils.clamp(event.clientX - last.current.x, -24, 24); const dy = THREE.MathUtils.clamp(event.clientY - last.current.y, -24, 24); velocity.current = { x: dx, y: dy }; last.current = { x: event.clientX, y: event.clientY }; target.current.premultiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(dy * .006, dx * .006, 0))) }} onPointerUp={snap} onPointerCancel={snap}>
    <group ref={visual}><RoundedBox args={[2.6, 2.6, 2.6]} radius={.07} smoothness={4}><meshStandardMaterial color="#0b1120" roughness={.7} metalness={.12} /></RoundedBox>
    {transforms.map((transform, index) => <mesh key={outcomes[index].title} position={transform.position} rotation={transform.rotation}><planeGeometry args={[2.43, 2.43]} /><meshStandardMaterial map={textures[index]} roughness={.72} /></mesh>)}</group>
  </group>
}

export default function AboutCube() {
  const rootRef = useRef<HTMLDivElement>(null); const pointer = useRef({ x: 0, y: 0 }); const [faceIndex, setFaceIndex] = useState(0); const [hovered, setHovered] = useState(false); const [visible, setVisible] = useState(false); const [reducedMotion, setReducedMotion] = useState(false); const [compact, setCompact] = useState(false); const [webgl, setWebgl] = useState(true)
  useEffect(() => { const motion = window.matchMedia('(prefers-reduced-motion: reduce)'); const tablet = window.matchMedia('(max-width: 1023px)'); const update = () => { setReducedMotion(motion.matches); setCompact(tablet.matches) }; update(); motion.addEventListener('change', update); tablet.addEventListener('change', update); try { const canvas = document.createElement('canvas'); setWebgl(Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))) } catch { setWebgl(false) } return () => { motion.removeEventListener('change', update); tablet.removeEventListener('change', update) } }, [])
  useEffect(() => { if (!rootRef.current) return; const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px' }); observer.observe(rootRef.current); return () => observer.disconnect() }, [])
  useEffect(() => { if (!rootRef.current || reducedMotion) return; gsap.registerPlugin(ScrollTrigger); const context = gsap.context(() => { gsap.from('.about-cube-stage', { opacity: 0, scale: .88, rotate: 6, duration: 1.05, ease: 'power3.out', scrollTrigger: { trigger: rootRef.current, start: 'top 82%', once: true } }) }, rootRef); return () => context.revert() }, [reducedMotion])
  const current = outcomes[faceIndex]; const changeFace = (direction: number) => setFaceIndex((currentFace) => (currentFace + direction + outcomes.length) % outcomes.length)
  return <div ref={rootRef} className="about-cube-stage relative aspect-4/5 w-full max-w-64 sm:max-w-72 lg:max-w-94" onMouseEnter={() => setHovered(true)} onMouseLeave={() => { setHovered(false); pointer.current = { x: 0, y: 0 } }} onMouseMove={(event) => { if (reducedMotion) return; const bounds = event.currentTarget.getBoundingClientRect(); pointer.current = { x: ((event.clientX - bounds.left) / bounds.width) * 2 - 1, y: ((event.clientY - bounds.top) / bounds.height) * 2 - 1 } }} aria-label="Interactive cube showing Codit learning outcomes">
    <div className="absolute inset-x-0 top-0 h-[76%] cursor-grab overflow-hidden active:cursor-grabbing" role="img" aria-label={`Learning outcome: ${current.title}. Drag the cube or use the controls below.`}>{webgl ? <Canvas dpr={[1, 1.5]} camera={{ position: [0, .15, compact ? 6.9 : 6.5], fov: 40 }} frameloop={visible ? 'always' : 'never'} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}><ambientLight intensity={1.45} /><directionalLight position={[-3, 4, 4]} intensity={compact ? 1.5 : 2} color="#e5e7eb" /><pointLight position={[3, 1, 4]} intensity={compact ? 8 : 12} distance={8} color="#df7a0f" /><OutcomeCube faceIndex={faceIndex} reducedMotion={reducedMotion} compact={compact} hovered={hovered} pointer={pointer} onFaceChange={setFaceIndex} /></Canvas> : <div className="absolute inset-[10%] rounded-[18px] border border-white/14 bg-[#0b1120] p-5 shadow-[0_20px_45px_rgba(0,0,0,.4)]"><div className="flex size-11 items-center justify-center rounded-lg border border-[#df7a0f]/35 text-xl text-[#df7a0f]">&lt;/&gt;</div><p className="mt-5 font-heading text-base font-semibold text-white">{current.title}</p><p className="mt-2 text-xs text-white/55">{current.phrase}</p></div>}</div>
    <div className="absolute inset-x-0 bottom-[12%] text-center"><p className="font-heading text-xs font-medium text-white/65">{current.title}</p></div>
    <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-3"><button type="button" onClick={() => changeFace(-1)} className="flex size-9 items-center justify-center rounded-full border border-white/15 bg-[#0b1120]/90 text-white transition-colors hover:border-[#df7a0f]/60 hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]" aria-label="Show previous learning outcome"><ChevronLeft className="size-4" /></button><span className="min-w-12 text-center text-[10px] text-white/45">{faceIndex + 1} / {outcomes.length}</span><button type="button" onClick={() => changeFace(1)} className="flex size-9 items-center justify-center rounded-full border border-white/15 bg-[#0b1120]/90 text-white transition-colors hover:border-[#df7a0f]/60 hover:text-[#df7a0f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#df7a0f]" aria-label="Show next learning outcome"><ChevronRight className="size-4" /></button></div>
  </div>
}
