import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function RouteEffects() {
  const { pathname, hash, key } = useLocation()
  const reduce = useReducedMotion()
  const previous = useRef<string | null>(null)
  useEffect(() => {
    document.title = pathname === '/' ? 'Ganesh Donawad — Intelligence, engineered.' : `${pathname.split('/')[1].replace(/^./, c => c.toUpperCase())} — Ganesh Donawad`
  }, [pathname])
  useEffect(() => {
    const navigationId = `${key}:${pathname}${hash}`
    if (previous.current === navigationId) return
    const navigated = previous.current !== null
    let observer: MutationObserver | undefined
    let timeout: number | undefined
    const revealAnchor = () => {
      let id = hash.slice(1)
      try { id = decodeURIComponent(id) } catch { /* An invalid encoded fragment is treated literally. */ }
      const target = document.getElementById(id)
      if (!target) return false
      target.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' })
      if (navigated) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }) }
      observer?.disconnect()
      if (timeout) clearTimeout(timeout)
      return true
    }
    const frame = requestAnimationFrame(() => {
      previous.current = navigationId
      if (hash) {
        if (!revealAnchor()) {
          observer = new MutationObserver(revealAnchor)
          observer.observe(document.getElementById('main-content')!, { childList: true, subtree: true })
          timeout = window.setTimeout(() => observer?.disconnect(), 5000)
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' })
        if (navigated) document.getElementById('main-content')?.focus({ preventScroll: true })
      }
    })
    return () => { cancelAnimationFrame(frame); observer?.disconnect(); if (timeout) clearTimeout(timeout) }
  }, [pathname, hash, key, reduce])
  return null
}
