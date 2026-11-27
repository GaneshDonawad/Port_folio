import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'

let viewed = false
function alreadyViewed() {
  try { return viewed || sessionStorage.getItem('ganesh-intro-seen') === 'true' } catch { return viewed }
}

export function Opening({ onComplete }: { onComplete: () => void }) {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(() => !alreadyViewed())
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!visible) { onComplete(); return }
    viewed = true
    try { sessionStorage.setItem('ganesh-intro-seen', 'true') } catch { /* Private storage can be unavailable. */ }
    const finish = () => { setVisible(false); onComplete() }
    if (reduce) { finish(); return }
    const context = gsap.context(() => {
      gsap.timeline({ onComplete: finish })
        .from('.intro-letter', { yPercent: 105, rotateX: -35, opacity: 0, duration: .55, stagger: .025, ease: 'power3.out' })
        .from('.intro-meta', { opacity: 0, y: 8, duration: .25 }, .3)
        .to(root.current, { yPercent: -100, duration: .55, ease: 'power3.inOut' }, 1.05)
    }, root)
    const fallback = window.setTimeout(finish, 1800)
    window.addEventListener('pointerdown', finish, { once: true })
    window.addEventListener('keydown', finish, { once: true })
    return () => {
      context.revert()
      clearTimeout(fallback)
      window.removeEventListener('pointerdown', finish)
      window.removeEventListener('keydown', finish)
    }
  }, [visible, reduce, onComplete])
  if (!visible || reduce) return null
  return <div ref={root} className="opening" aria-hidden="true">
    <span className="intro-meta mono">A MIND IN MOTION</span>
    <div className="intro-name">{'GANESH DONAWAD'.split('').map((letter, index) => <span className="intro-letter" key={index}>{letter === ' ' ? '\u00a0' : letter}</span>)}</div>
    <span className="intro-meta mono">AI / ML · SOFTWARE · ROBOTICS</span>
    <span className="intro-skip mono">CLICK OR PRESS ANY KEY TO EXPLORE</span>
  </div>
}
