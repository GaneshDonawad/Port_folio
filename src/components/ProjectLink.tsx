import type { MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { Link, useNavigate, type LinkProps } from 'react-router'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function ProjectLink({ to, onClick, ...props }: Omit<LinkProps, 'to'> & { to: string }) {
  const navigate = useNavigate()
  const reduce = useReducedMotion()
  function follow(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || props.target || reduce || !document.startViewTransition) return
    event.preventDefault()
    document.startViewTransition(() => { flushSync(() => { void navigate(to) }) })
  }
  return <Link to={to} onClick={follow} {...props} />
}
