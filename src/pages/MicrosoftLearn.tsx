import { useEffect } from 'react'
import { Link } from 'react-router'
import { Award, Trophy, BookOpen } from 'lucide-react'
import { credentials, microsoftLearnProfile } from '../data/credentials'
import { AchievementNavigation, LearningHeader, RecordLink } from '../components/LearningShared'
import { useSectionReveal } from '../hooks/useSectionReveal'
import '../styles/learning.css'

export function MicrosoftLearnPage() {
  useEffect(() => { document.title = 'Microsoft Learn Achievements — Ganesh Donawad' }, [])
  const root = useSectionReveal()
  const records = credentials.filter(item => item.issuer === 'Microsoft Learn')
  return <section ref={root} className="learning-page microsoft-learn-page">
    <LearningHeader eyebrow="MICROSOFT LEARN ACHIEVEMENTS" title="Learning, one step" accent="beyond the last."><p>Data analytics, Power BI, semantic models, and report design — a dedicated view of the supplied Microsoft Learn record.</p><p className="learning-small-note">These are learning completions and profile achievements, not paid professional certifications.</p></LearningHeader>
    <AchievementNavigation />
    <section className="learn-profile" aria-labelledby="learn-profile-title" data-reveal><div className="learn-profile-intro"><span className="mono">OWNER-REPORTED PROFILE SNAPSHOT</span><h2 id="learn-profile-title">A record of steady learning.</h2><p>{microsoftLearnProfile.attribution}</p></div><dl className="learn-profile-metrics"><div><Award size={23} strokeWidth={1.3} /><dt>Badges</dt><dd>{microsoftLearnProfile.badges}</dd></div><div><Trophy size={23} strokeWidth={1.3} /><dt>Trophies</dt><dd>{microsoftLearnProfile.trophies}</dd></div><div><BookOpen size={23} strokeWidth={1.3} /><dt>Level</dt><dd>{microsoftLearnProfile.level}</dd></div></dl></section>
    <div className="learning-section-intro"><div><span className="mono">COURSE & LEARNING-PATH RECORDS</span><h2>From preparation to insight.</h2></div><p>The seven supplied titles are listed below. Individual badge names, award dates, and a profile verification link have not been supplied.</p></div>
    <ul className="learning-records">{records.map(item => <RecordLink key={item.slug} to={`/credentials/${item.slug}`} title={item.title} category="Microsoft Learn" meta="Completion date not supplied"><span className="credential-type">Microsoft Learn completion</span><p>{item.summary}</p></RecordLink>)}</ul>
    <div className="learn-record-note"><h2>Badges and credentials have different contexts.</h2><p>The aggregate 26 badges and 7 trophies do not identify individual badge records. Named badges can be added when their details are provided; the seven listed learning titles are not automatically relabeled as seven professional certifications.</p><Link to="/credentials" className="text-action">Browse all credentials</Link></div>
  </section>
}
