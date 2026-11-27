import { Link } from 'react-router'
import { Mail } from 'lucide-react'
import { Github, Linkedin } from './SocialIcons'
import { profile } from '../data/portfolio'
import { Brand } from './Brand'

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-top"><div><span className="mono">ALWAYS CURIOUS. ALWAYS BUILDING.</span><Link to="/contact" className="footer-invitation">Let’s connect<span aria-hidden="true">✳</span></Link></div><a href={`mailto:${profile.email}`} className="footer-email"><Mail size={17} />{profile.email}</a></div>
    <div className="footer-bottom"><Brand /><span className="mono">© {new Date().getFullYear()} GANESH LAXMAN DONAWAD</span><div><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub (opens in new tab)"><Github size={17} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in new tab)"><Linkedin size={17} /></a><span className="mono">BUILT WITH INTENTION.</span></div></div>
  </footer>
}
