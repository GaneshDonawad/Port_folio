import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { credentials, findCredential } from '../data/credentials'
import type { Credential } from '../types/learning'
import { EvidenceViewer } from '../components/EvidenceViewer'
import { useSectionReveal } from '../hooks/useSectionReveal'
import { NotFound } from './Placeholder'
import '../styles/learning.css'

export function CredentialDetail({ credential }: { credential: Credential }) {
  const { hash } = useLocation()
  const root = useSectionReveal(credential.slug)
  const index = credentials.findIndex(item => item.slug === credential.slug)
  const next = credentials[(index + 1) % credentials.length]
  useEffect(() => { document.title = `${credential.title} — Ganesh Donawad` }, [credential.title, hash])
  const ongoing = credential.type === 'Ongoing training'
  return <article ref={root} className="learning-page learning-detail">
    <Link to="/credentials" className="text-action learning-back">All credentials</Link>
    <header className="learning-detail-header" data-reveal><span className="mono">{credential.issuer.toUpperCase()} / LEARNING RECORD</span><h1>{credential.title}</h1><span className={`credential-type ${ongoing ? 'is-ongoing' : ''}`}>{credential.type}</span><p>{credential.summary}</p></header>
    <dl className="learning-facts" data-reveal><div><dt>ISSUER</dt><dd>{credential.issuer}</dd></div><div><dt>COMPLETION DATE</dt><dd>{ongoing ? 'Ongoing — not completed' : credential.completionDate || 'Not supplied'}</dd></div><div><dt>RECORD STATUS</dt><dd>{ongoing ? 'Ongoing training' : 'Listed by owner'}</dd></div></dl>
    <div className="learning-detail-grid"><section data-reveal><h2>Skills & topics covered</h2><p className="learning-topic-note">Topic labels reflect the supplied title and learning record; detailed syllabuses have not been provided.</p><ul className="learning-topic-tags">{credential.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>{credential.issuer === 'Microsoft Learn' && <p className="learning-context-note">This is a Microsoft Learn learning completion. It is not presented as a paid professional certification or as a separately verified individual badge.</p>}{ongoing && <p className="learning-context-note">The program is ongoing. No final completion certificate or completion date is asserted.</p>}</section><section data-reveal><h2>Credential verification</h2>{credential.verificationUrl ? <a href={credential.verificationUrl} target="_blank" rel="noreferrer">Verify with issuer (opens in new tab)</a> : <p>A verification link and credential identifier have not been supplied. The listed record is based on information provided by the owner.</p>}</section></div>
    <section className="learning-detail-evidence" data-reveal><span className="mono">SUPPORTING MATERIAL</span><h2>{ongoing ? 'Training record & preview' : 'Certificate preview & documents'}</h2><EvidenceViewer key={credential.slug} context="credential" files={credential.evidence} imageDescription={ongoing ? 'No training-record image has been supplied. A final certificate is not claimed for this ongoing program.' : `A genuine certificate or completion image for ${credential.title} has not been supplied.`} /></section>
    <nav className="learning-detail-navigation" aria-label="Credential navigation"><Link to="/credentials" className="text-action">Return to credentials</Link><Link to={`/credentials/${next.slug}`}><span className="mono">NEXT RECORD</span>{next.title}</Link></nav>
  </article>
}

export function CredentialDetailPage() {
  const { slug } = useParams()
  const credential = findCredential(slug)
  return credential ? <CredentialDetail key={credential.slug} credential={credential} /> : <NotFound />
}
