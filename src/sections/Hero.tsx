import { lazy, Suspense } from 'react'
import { Link } from 'react-router'
import { MoveDown, Plus } from 'lucide-react'
import { Github, Linkedin } from '../components/SocialIcons'
import { profile } from '../data/portfolio'
import { ErrorBoundary } from '../components/ErrorBoundary'
import { Portrait } from '../components/Portrait'
import { ResumeAction } from '../components/ResumeAction'
import { SystemFallback } from '../three/SystemFallback'
import { useReducedMotion } from '../hooks/useReducedMotion'

const ComputationScene = lazy(() => import('../three/ComputationScene'))

export function Hero({ sceneReady }: { sceneReady: boolean }) {
  const reduce = useReducedMotion()
  return <section className="hero" id="home" aria-labelledby="hero-title">
    <div className="hero-topline mono"><span><span className="tiny-square" /> ENGINEERING A CURIOUS MIND</span><span className="hero-location">BENGALURU, INDIA <span className="local-mark">[ IN ]</span></span></div>
    <div className="hero-main">
      <div className="hero-identity">
        <p className="hero-eyebrow mono">AI / ML UNDERGRADUATE & CREATIVE THINKER</p>
        <h1 id="hero-title"><span>GANESH</span><span>DONAWAD<span className="name-dot">.</span></span></h1>
        <div className="hero-description">
          <span className="intro-glyph" aria-hidden="true">✳</span>
          <div><h2>Intelligence, engineered.<br /><span>Possibilities, explored.</span></h2>
          <p>I build at the intersection of intelligent software,<br className="desktop-break" /> meaningful data, and the physical world.</p></div>
        </div>
        <div className="hero-actions"><Link to="/projects" className="button button-dark">View projects <Plus size={17} /></Link><ResumeAction /></div>
        <p className="hero-disciplines mono">AI & MACHINE LEARNING <span>/</span> SOFTWARE <span>/</span> ROBOTICS</p>
      </div>
      <div className="hero-art">
        <div className="art-coordinate mono"><span>CONNECTED THINKING</span><span>SYS / 3D</span></div>
        <div className="scene-wrap">
          <span className="scene-cross scene-cross-one" aria-hidden="true">+</span><span className="scene-cross scene-cross-two" aria-hidden="true">+</span>
          <div className="scene-orbit" aria-hidden="true" />
          {reduce || !sceneReady ? <SystemFallback /> : <ErrorBoundary fallback={<SystemFallback />}><Suspense fallback={<SystemFallback />}><ComputationScene /></Suspense></ErrorBoundary>}
        </div>
        <div className="art-caption mono"><span><span className="tiny-square" /> COMPUTATION LATTICE</span><span>MOVE TO EXPLORE</span></div>
        <Portrait />
      </div>
    </div>
    <div className="hero-bottom">
      <Link to="/#about" className="explore-link"><span className="scroll-icon"><MoveDown size={17} /></span><span>Explore my work<span className="mono">SCROLL TO DISCOVER</span></span></Link>
      <span className="hero-bottom-note mono">FROM CURIOSITY TO REAL-WORLD SYSTEMS.</span>
      <div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="Ganesh on GitHub (opens in new tab)"><Github size={18} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Ganesh on LinkedIn (opens in new tab)"><Linkedin size={18} /></a></div>
    </div>
  </section>
}
