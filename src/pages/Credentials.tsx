import { useState } from 'react'
import { Link } from 'react-router'
import { Search, Award, BookOpen } from 'lucide-react'
import { credentials, credentialIssuers, credentialTypes } from '../data/credentials'
import { LearningHeader, RecordEmpty, RecordLink } from '../components/LearningShared'
import { useSectionReveal } from '../hooks/useSectionReveal'
import '../styles/learning.css'

export function CredentialsPage() {
  const [issuer, setIssuer] = useState('All')
  const [type, setType] = useState('All')
  const [query, setQuery] = useState('')
  const filtered = credentials.filter(item => (issuer === 'All' || item.issuer === issuer) && (type === 'All' || item.type === type) && `${item.title} ${item.topics.join(' ')}`.toLowerCase().includes(query.toLowerCase().trim()))
  const root = useSectionReveal(`${issuer}/${type}/${query}`)
  const reset = () => { setIssuer('All'); setType('All'); setQuery('') }
  return <section ref={root} className="learning-page credentials-page">
    <LearningHeader eyebrow="CERTIFICATIONS & LEARNING" title="Learning, with intent." accent="Credentials, with context."><p>A record of professional certification, course completions, and continuing study. Each entry keeps its issuer and credential type clear.</p><Link to="/achievements/microsoft-learn" className="text-action">Explore Microsoft Learn achievements</Link></LearningHeader>
    <div className="credential-spotlight" data-reveal><Award size={32} strokeWidth={1.2} /><div><span className="mono">PROFESSIONAL CERTIFICATION / ORACLE</span><h2>Oracle Cloud Infrastructure 2025<br />Certified Generative AI Professional</h2><p>Listed by the owner. Completion date and supporting document are awaiting addition.</p></div><Link to="/credentials/oracle-generative-ai-professional-2025" className="text-action">View credential</Link></div>
    <div className="credential-layout"><aside className="credential-issuers"><h2>Browse by issuer</h2><nav aria-label="Credential issuer filters">{['All', ...credentialIssuers].map(value => <button key={value} aria-pressed={issuer === value} onClick={() => setIssuer(value)}>{value}<span>{value === 'All' ? credentials.length : credentials.filter(item => item.issuer === value).length}</span></button>)}</nav><div className="credential-legend"><BookOpen size={23} strokeWidth={1.3} /><p>Professional certifications, course certificates, Microsoft Learn records, learning badges, and ongoing training are separate credential types.</p></div></aside>
    <div className="credential-results">
      <div className="learning-filters">
        <label className="learning-search"><Search size={17} /><span className="sr-only">Search credentials</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search courses or topics" /></label>
        <label className="learning-select"><span id="credential-type-label">Credential type</span><select aria-labelledby="credential-type-label" value={type} onChange={event => setType(event.target.value)}><option value="All">All types</option>{credentialTypes.map(value => <option key={value}>{value}</option>)}</select></label>
      </div>
      <p className="learning-result-count" role="status">{filtered.length} {filtered.length === 1 ? 'record' : 'records'} in view</p>
      <ul className="learning-records">{filtered.map(item => <RecordLink key={item.slug} to={`/credentials/${item.slug}`} title={item.title} category={item.issuer} meta={item.type === 'Ongoing training' ? 'Ongoing · completion not claimed' : 'Completion date not supplied'}><span className={`credential-type ${item.type === 'Ongoing training' ? 'is-ongoing' : ''}`}>{item.type}</span><p>{item.summary}</p></RecordLink>)}</ul>
    {filtered.length === 0 && <RecordEmpty title={issuer === 'Coursera' || issuer === 'Other Training' ? `No ${issuer} records supplied yet.` : type === 'Learning badge' ? 'Individual badge records are still to come.' : 'No credentials match these filters.'} onReset={reset}>{type === 'Learning badge' ? 'The Microsoft Learn profile totals are recorded separately. Named individual badges can be added when supplied.' : 'This collection is ready for genuine course details and supporting files when they are available.'}</RecordEmpty>}</div></div>
  </section>
}
