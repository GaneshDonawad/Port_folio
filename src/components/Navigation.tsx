import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import { navigation } from '../data/portfolio'
import { Brand } from './Brand'

export function Navigation() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const toggle = useRef<HTMLButtonElement>(null)
  const nav = useRef<HTMLElement>(null)

  useEffect(() => { setOpen(false) }, [location])
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1021px)')
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false) }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    nav.current?.querySelector<HTMLAnchorElement>('a')?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus() }
      if (event.key === 'Tab') {
        const links = [...(nav.current?.querySelectorAll<HTMLAnchorElement>('a') ?? [])]
        const first = links[0]
        const last = links[links.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); toggle.current?.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); toggle.current?.focus() }
        else if (document.activeElement === toggle.current) { event.preventDefault(); (event.shiftKey ? last : first)?.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', onKey) }
  }, [open])

  return <header className="site-header">
    <Brand />
    <button ref={toggle} className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
      {open ? <X size={23} /> : <Menu size={23} />}
    </button>
    <nav ref={nav} id="main-navigation" className={`navigation ${open ? 'is-open' : ''}`} aria-label="Main navigation">
      {navigation.map(({ label, to }) => {
        const active = to.includes('#') ? location.pathname === '/' && (location.hash || '#home') === to.slice(1) : location.pathname.startsWith(to)
        return <Link key={label} to={to} className={`${active ? 'active' : ''} ${label === 'Contact' ? 'nav-contact' : ''}`} aria-current={active ? 'page' : undefined}>{label}{label === 'Contact' && <span aria-hidden="true">✳</span>}</Link>
      })}
    </nav>
  </header>
}
