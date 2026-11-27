import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { milestones, findMilestone } from '../data/milestones'
import type { Milestone } from '../types/learning'
import { AchievementNavigation } from '../components/LearningShared'
import { EvidenceViewer } from '../components/EvidenceViewer'
import { useSectionReveal } from '../hooks/useSectionReveal'
import { NotFound } from './Placeholder'
import '../styles/learning.css'

export function MilestoneDetail({ milestone }: { milestone: Milestone }) {
  const root = useSectionReveal(milestone.slug)
  const { hash } = useLocation()
  const next = milestones[(milestones.findIndex(item => item.slug === milestone.slug) + 1) % milestones.length]
  useEffect(() => { document.title = `${milestone.title} — Ganesh Donawad` }, [milestone.title, hash])
  return <article ref={root} className="learning-page learning-detail">
    <Link to="/achievements" className="text-action learning-back">All achievement records</Link>
    <header className="learning-detail-header" data-reveal><span className="mono">{milestone.areas.join(' / ').toUpperCase()}</span><h1>{milestone.title}</h1><span className="credential-type">{milestone.category}</span><p>{milestone.summary}</p></header>
    <AchievementNavigation />
    <dl className="learning-facts" data-reveal><div><dt>CONTEXT / LOCATION</dt><dd>{milestone.context}</dd></div><div><dt>DATE / PERIOD</dt><dd>{milestone.date ? <time dateTime={milestone.date}>{milestone.dateLabel}</time> : milestone.dateLabel || 'Not supplied'}</dd></div><div><dt>RECORDED OUTCOME</dt><dd>{milestone.outcome}</dd></div></dl>
    <section className="milestone-detail-story" data-reveal><h2>The record in context</h2>{milestone.details.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>
    <section className="learning-detail-evidence" data-reveal><span className="mono">SUPPORTING MATERIAL</span><h2>Photographs & evidence</h2><EvidenceViewer key={milestone.slug} context="achievement" files={milestone.evidence} imageDescription={`No photographs have been supplied for ${milestone.title}. Genuine event or project images can be added here.`} /></section>
    {milestone.related.length > 0 && <section className="milestone-related" data-reveal><h2>Continue the story</h2>{milestone.related.map(item => <Link className="text-action" key={item.to} to={item.to}>{item.label}</Link>)}</section>}
    <nav className="learning-detail-navigation" aria-label="Achievement record navigation"><Link to="/achievements" className="text-action">Return to achievements</Link><Link to={`/achievements/${next.slug}`}><span className="mono">NEXT RECORD</span>{next.title}</Link></nav>
  </article>
}

export function MilestoneDetailPage() {
  const { slug } = useParams()
  const milestone = findMilestone(slug)
  return milestone ? <MilestoneDetail key={milestone.slug} milestone={milestone} /> : <NotFound />
}
