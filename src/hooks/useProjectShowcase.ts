import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function useProjectShowcase() {
  const root = useRef<HTMLElement>(null)
  const trigger = useRef<ScrollTrigger | null>(null)
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const { hash } = useLocation()

  // Restore GSAP's pin wrapper before React removes this route's DOM.
  useLayoutEffect(() => {
    if (!root.current || reduce) return
    const element = root.current
    const match = gsap.matchMedia()
    match.add('(min-width: 1100px) and (min-height: 720px) and (hover: hover) and (pointer: fine)', () => {
      element.dataset.layout = 'horizontal'
      const viewport = element.querySelector<HTMLElement>('.project-viewport')!
      const track = element.querySelector<HTMLElement>('.project-track')!
      const cards = [...element.querySelectorAll<HTMLElement>('.featured-project')]
      const visuals = cards.map(card => card.querySelector<HTMLElement>('.project-visual')!)
      let travel = 0
      let width = 1
      let centers: number[] = []
      const measure = () => {
        width = viewport.clientWidth || 1
        travel = Math.max(0, track.scrollWidth - width)
        centers = cards.map(card => card.offsetLeft + card.offsetWidth / 2)
      }
      measure()
      const distance = () => travel
      const rotations = visuals.map(visual => gsap.quickSetter(visual, 'rotationY', 'deg'))
      const depths = visuals.map(visual => gsap.quickSetter(visual, 'z', 'px'))
      let previous = -1
      const tween = gsap.to(track, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: {
          trigger: element, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: .55, invalidateOnRefresh: true, anticipatePin: 1, onRefreshInit: measure,
          onUpdate: self => {
            let closest = 0
            let proximity = Infinity
            centers.forEach((center, index) => {
              const offset = center - self.progress * travel - width / 2
              if (Math.abs(offset) < proximity) { closest = index; proximity = Math.abs(offset) }
              rotations[index](gsap.utils.clamp(-2.5, 2.5, offset / width * 4))
              depths[index](-Math.min(18, Math.abs(offset) / 40))
            })
            if (previous !== closest) { previous = closest; setActive(closest) }
          },
        },
      })
      trigger.current = tween.scrollTrigger ?? null
      return () => {
        trigger.current = null
        delete element.dataset.layout
        gsap.set(visuals, { clearProps: 'transform' })
      }
    }, element)
    return () => match.revert()
  }, [reduce])

  const select = useCallback((index: number) => {
    const cards = root.current?.querySelectorAll<HTMLElement>('.featured-project')
    const card = cards?.[index]
    if (!card || !cards) return
    const scrollTrigger = trigger.current
    if (scrollTrigger) {
      const viewport = root.current!.querySelector<HTMLElement>('.project-viewport')!
      viewport.scrollLeft = 0
      const track = root.current!.querySelector<HTMLElement>('.project-track')!
      const distance = track.scrollWidth - viewport.clientWidth
      const progress = Math.min(1, Math.max(0, (card.offsetLeft - cards[0].offsetLeft) / distance))
      window.scrollTo({ top: scrollTrigger.start + progress * (scrollTrigger.end - scrollTrigger.start), behavior: 'instant' })
      scrollTrigger.update()
      scrollTrigger.getTween()?.progress(1)
    } else card.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' })
    setActive(index)
  }, [reduce])

  useEffect(() => {
    if (!hash.startsWith('#featured-')) return
    const frame = requestAnimationFrame(() => {
      const cards = [...(root.current?.querySelectorAll<HTMLElement>('.featured-project') ?? [])]
      const index = cards.findIndex(card => `#${card.id}` === hash)
      if (index >= 0) select(index)
    })
    return () => cancelAnimationFrame(frame)
  }, [hash, select])

  return { root, active, select }
}
