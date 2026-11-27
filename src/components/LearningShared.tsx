import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { Plus } from 'lucide-react'
import { milestoneSections } from '../data/milestones'

export function LearningHeader({ eyebrow, title, accent, children }: { eyebrow: string; title: string; accent: string; children: ReactNode }) {
  return <header className="learning-header"><div className="section-label mono"><span className="tiny-square" /> LEARNING / BUILDING / PARTICIPATING<span>{eyebrow}</span></div><div className="learning-header-main"><h1>{title}<br /><span>{accent}</span></h1><div className="learning-header-copy">{children}</div></div></header>
}

export function AchievementNavigation() {
  const { pathname } = useLocation()
  return <nav className="learning-subnav" aria-label="Achievement sections">{milestoneSections.map(item => <Link key={item.to} to={item.to} aria-current={pathname === item.to ? 'page' : undefined}>{item.title}</Link>)}</nav>
}

export function RecordLink({ to, title, children, meta, category }: { to: string; title: string; children: ReactNode; meta: string; category: string }) {
  return <li data-reveal className="learning-record"><Link to={to}><div className="learning-record-category"><span className="mono">{category}</span></div><div className="learning-record-body"><h3>{title}</h3><div>{children}</div><span className="learning-record-meta">{meta}</span></div><span className="learning-record-open"><span className="sr-only">Open details</span><Plus size={21} aria-hidden="true" /></span></Link></li>
}

export function RecordEmpty({ title, children, onReset }: { title: string; children: ReactNode; onReset?: () => void }) {
  return <div className="learning-empty" role="status"><span className="mono">ROOM FOR WHAT COMES NEXT</span><h3>{title}</h3><p>{children}</p>{onReset && <button className="text-action" onClick={onReset}>Show all records</button>}</div>
}
