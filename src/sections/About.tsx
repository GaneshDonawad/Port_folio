import { useLayoutEffect, useRef } from 'react'
import { BrainCircuit, Database, Cpu, GraduationCap } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { interests, profile } from '../data/portfolio'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)
const icons = { intelligence: BrainCircuit, data: Database, hardware: Cpu }

export function About() {
  const section = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  useLayoutEffect(() => {
    if (reduce) return
    const context = gsap.context(() => {
      gsap.fromTo('.about-reveal', { y: 22 }, { y: 0, duration: .8, stagger: .09, ease: 'power2.out', scrollTrigger: { trigger: section.current, start: 'top 85%', once: true } })
    }, section)
    return () => context.revert()
  }, [reduce])

  return <section ref={section} className="about-section" id="about" aria-labelledby="about-title">
    <div className="section-label mono"><span className="tiny-square" /> THE PERSON & THE PROCESS<span>ABOUT ME</span></div>
    <div className="about-intro">
      <h2 id="about-title" className="about-reveal">Curiosity is the input.<br /><span>Building is the output.</span></h2>
      <div className="about-copy about-reveal"><p>I’m Ganesh, an Artificial Intelligence and Machine Learning undergraduate interested in how ideas become useful engineering systems.</p><p>My work and learning span machine learning, data analytics, full-stack applications, computer vision, and robotics. I’m drawn to the connections between these disciplines — and what happens when software meets the real world.</p></div>
    </div>
    <div className="interest-list">
      {interests.map(({ icon, title, text, tags }) => {
        const Icon = icons[icon]
        return <article className="interest-item about-reveal" key={title}><Icon size={26} strokeWidth={1.4} /><h3>{title}</h3><p>{text}</p><span className="mono">{tags}</span></article>
      })}
    </div>
    <div className="education about-reveal">
      <div className="education-label"><GraduationCap size={24} strokeWidth={1.5} /><span className="mono">THE FOUNDATION</span></div>
      <div className="education-main"><h3>{profile.degree}</h3><p>{profile.institution}, Bengaluru</p></div>
      <div className="education-stat"><strong>{profile.cgpa}<small>/ 10</small></strong><span className="mono">CURRENT CGPA</span></div>
      <div className="education-stat"><strong>{profile.graduation}</strong><span className="mono">EXPECTED GRADUATION</span></div>
    </div>
  </section>
}
