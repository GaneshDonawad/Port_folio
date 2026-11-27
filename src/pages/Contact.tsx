import { Link } from 'react-router'
import { Mail, FileText } from 'lucide-react'
import { Github, Linkedin } from '../components/SocialIcons'
import { ResumeAction } from '../components/ResumeAction'
import { profile } from '../data/portfolio'
import { useSectionReveal } from '../hooks/useSectionReveal'
import '../styles/contact.css'

export function ContactPage() {
  const root = useSectionReveal()
  return <section ref={root} className="contact-page" aria-labelledby="contact-title">
    <div className="section-label mono"><span className="tiny-square" /> A CONVERSATION CAN BE A START<span>CONTACT</span></div>
    <header className="contact-header" data-reveal>
      <h1 id="contact-title">Good things start<br /><span>with a conversation.</span></h1>
      <p>A project, a technical question, or an idea worth exploring — I’d be glad to hear about it. Reach me directly or explore more of my work below.</p>
    </header>
    <a className="contact-email" href={`mailto:${profile.email}`} data-reveal><span className="mono">EMAIL GANESH</span><span>{profile.email}<Mail size={31} strokeWidth={1.25} aria-hidden="true" /></span></a>
    <div className="contact-links" data-reveal>
      <a href={profile.github} target="_blank" rel="noreferrer"><Github size={27} /><div><h2>GitHub</h2><p>Explore my code and project repositories.</p><span>GaneshDonawad<span className="sr-only"> (opens in new tab)</span></span></div></a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={27} /><div><h2>LinkedIn</h2><p>Connect through my professional profile.</p><span>ganeshdonawad<span className="sr-only"> (opens in new tab)</span></span></div></a>
      <section className="contact-resume" aria-labelledby="contact-resume-title"><FileText size={27} strokeWidth={1.3} aria-hidden="true" /><div><h2 id="contact-resume-title">Résumé</h2><ResumeAction showAvailability /></div></section>
    </div>
    <div className="contact-endnote" data-reveal><span className="mono">CURIOUS ABOUT THE WORK?</span><Link className="text-action" to="/projects">Return to projects</Link><Link className="text-action" to="/#home">Back to home</Link></div>
  </section>
}
