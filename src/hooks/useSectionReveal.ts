import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function useSectionReveal(refreshKey = '') {
  const root = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  useLayoutEffect(() => {
    const element = root.current
    if (!element || reduce) return
    const context = gsap.context(() => {
      const targets = element.querySelectorAll('[data-reveal]')
      if (targets.length) gsap.fromTo(targets, { y: 16 }, { y: 0, duration: .65, stagger: .035, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 92%', once: true } })
    }, element)
    return () => context.revert()
  }, [reduce, refreshKey])
  return root
}
