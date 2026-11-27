import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Search, Trophy } from 'lucide-react'
import { milestones } from '../data/milestones'
import type { Milestone } from '../types/learning'
import { AchievementNavigation, LearningHeader, RecordEmpty, RecordLink } from '../components/LearningShared'
import { useSectionReveal } from '../hooks/useSectionReveal'
import '../styles/learning.css'

const introductions = {
  All: { eyebrow: 'ACHIEVEMENTS & INVOLVEMENT', title: 'Beyond the build.', accent: 'People. Practice. Milestones.', copy: 'Competition, collaboration, and campus life — a record of the experiences around the engineering.' },
  Robotics: { eyebrow: 'ROBOTICS', title: 'Where code meets', accent: 'the physical world.', copy: 'From Robo-Soccer and Robo-Sumo participation to club exploration and robotics projects. Awards and participation remain distinct.' },
  'Leadership & awards': { eyebrow: 'LEADERSHIP & AWARDS', title: 'Shared effort.', accent: 'Meaningful milestones.', copy: 'Design coordination, organizing contributions, membership, and a reported first prize. Each has its own context and evidence status.' },
  Hackathons: { eyebrow: 'HACKATHONS', title: 'An opportunity to think.', accent: 'A reason to build.', copy: 'Hackathon participation is part of the learning journey. Participation is recorded without implying a prize or result that has not been supplied.' },
}

export function MilestonesPage({ area = 'All' }: { area?: 'All' | Milestone['areas'][number] }) {
  useEffect(() => { document.title = `${area === 'All' ? 'Achievements' : area} — Ganesh Donawad` }, [area])
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All')
  const entries = milestones.filter(item => area === 'All' || item.areas.includes(area))
  const filtered = entries.filter(item => (type === 'All' || item.category === type) && `${item.title} ${item.context} ${item.summary}`.toLowerCase().includes(query.toLowerCase().trim()))
  const root = useSectionReveal(`${area}/${query}/${type}`)
  const intro = introductions[area]
  return <section ref={root} className="learning-page milestones-page">
    <LearningHeader eyebrow={intro.eyebrow} title={intro.title} accent={intro.accent}><p>{intro.copy}</p><p className="learning-small-note">Records are supplied by the owner. Unspecified dates, outcomes, and evidence are kept explicit in each detail view.</p></LearningHeader>
    <AchievementNavigation />
    {(area === 'All' || area === 'Robotics' || area === 'Leadership & awards') && <div className="milestone-spotlight" data-reveal><div className="milestone-spotlight-icon"><Trophy size={42} strokeWidth={1.1} /></div><div><span className="mono">REPORTED AWARD / ROBO-SOCCER</span><h2>First prize.<br /><span>A robotics milestone.</span></h2><p>Atria Institute of Technology. Competition date and supporting award record have not been supplied.</p></div><Link to="/achievements/robo-soccer-first-prize" className="text-action">Read the award record</Link></div>}
    <div className="learning-filters milestone-filters">
      <label className="learning-search"><Search size={17} /><span className="sr-only">Search achievement records</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search events, places, or projects" /></label>
      <label className="learning-select"><span id="milestone-type-label">Record type</span><select aria-labelledby="milestone-type-label" value={type} onChange={event => setType(event.target.value)}><option value="All">All types</option>{[...new Set(entries.map(item => item.category))].map(value => <option key={value}>{value}</option>)}</select></label>
    </div>
    <h2 className="sr-only">{area === 'All' ? 'Achievement and involvement records' : `${area} records`}</h2>
    <p className="learning-result-count" role="status">{filtered.length} {filtered.length === 1 ? 'record' : 'records'} in view</p>
    <ul className="learning-records milestone-records">{filtered.map(item => <RecordLink key={item.slug} to={`/achievements/${item.slug}`} title={item.title} category={item.category} meta={item.dateLabel || 'Date not supplied'}><p>{item.summary}</p><span className="milestone-record-context">{item.context} · {item.outcome}</span></RecordLink>)}</ul>
    {filtered.length === 0 && <RecordEmpty title="No records match these filters." onReset={() => { setQuery(''); setType('All') }}>Try another event, place, or record type. No additional participation or award is implied by an empty category.</RecordEmpty>}
  </section>
}
