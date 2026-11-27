import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { CalendarDays, Building2, Plus } from 'lucide-react'
import { experiences, findExperience } from '../data/experience'
import type { Experience } from '../types/experience'
import { ExperienceAttachment } from './ExperienceAttachment'
import { NotFound } from '../pages/Placeholder'
import { getExperienceAssetUrl } from '../utils/experienceAssets'

export function ExperienceDetail({ experience }: { experience: Experience }) {
  useEffect(() => { document.title = `${experience.role} — Ganesh Donawad` }, [experience.role])
  const next = experiences[(experiences.findIndex(item => item.slug === experience.slug) + 1) % experiences.length]

  return <article className="experience-detail" aria-labelledby="experience-detail-title">
    <Link to={`/experience#${experience.slug}`} className="text-action experience-back">All experiences</Link>
    <header className="experience-detail-header"><p className="mono">EXPERIENCE / {experience.category.toUpperCase()}</p><h1 id="experience-detail-title">{experience.role}</h1><p className="experience-detail-summary">{experience.summary}</p></header>
    <dl className="experience-facts"><div><dt><Building2 size={16} /> ORGANIZATION</dt><dd>{experience.organization}</dd></div><div><dt><CalendarDays size={16} /> DURATION / PERIOD</dt><dd>{experience.period}{experience.periodNote && <span>{experience.periodNote}</span>}</dd></div></dl>
    <div className="experience-detail-columns">
      <section aria-labelledby="responsibilities-title"><h2 id="responsibilities-title">The responsibilities</h2><ul className="experience-responsibilities">{experience.responsibilities.map(responsibility => <li key={responsibility}>{responsibility}</li>)}</ul></section>
      <section className="experience-capabilities" aria-labelledby="capabilities-title"><h2 id="capabilities-title">Capabilities in context</h2><p>Tools and responsibilities reflected in this experience.</p><ul>{experience.capabilities.map(capability => <li key={capability}>{capability}</li>)}</ul></section>
    </div>
    <section className="experience-related" aria-labelledby="related-title"><div className="experience-section-heading"><span className="mono">THE WORK IN CONTEXT</span><h2 id="related-title">Related events & projects</h2></div><div>{experience.related.map(item => <article key={item.name}><h3>{item.name}</h3><p>{item.description}</p>{item.note && <p className="experience-evidence-note">{item.note}</p>}</article>)}</div></section>
    <section className="experience-evidence" aria-labelledby="evidence-title"><div className="experience-section-heading"><span className="mono">SUPPORTING MATERIAL</span><h2 id="evidence-title">A closer look</h2><p>Only supplied files are available to open. Missing material is described below.</p></div><div className="experience-evidence-group"><h3>Photographs</h3><div className="experience-attachments">{experience.photographs.map(attachment => <ExperienceAttachment key={attachment.src} attachment={attachment} assetUrl={getExperienceAssetUrl(attachment.src)} />)}</div></div><div className="experience-evidence-group"><h3>Documents</h3><div className="experience-attachments">{experience.documents.map(attachment => <ExperienceAttachment key={attachment.src} attachment={attachment} assetUrl={getExperienceAssetUrl(attachment.src)} />)}</div></div></section>
    <nav className="experience-detail-navigation" aria-label="Experience navigation"><Link to={`/experience#${experience.slug}`} className="text-action">Back to timeline</Link><Link to={`/experience/${next.slug}`} className="experience-next"><span><span className="mono">NEXT EXPERIENCE</span>{next.role}</span><Plus size={22} /></Link></nav>
  </article>
}

export function ExperienceDetailPage() {
  const { slug } = useParams()
  const experience = findExperience(slug)
  return experience ? <ExperienceDetail key={experience.slug} experience={experience} /> : <NotFound />
}
