import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router'
import { Plus, Cpu, PenTool, Megaphone, Shapes } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { experiences } from '../data/experience'
import { useReducedMotion } from '../hooks/useReducedMotion'
import '../styles/experience.css'

gsap.registerPlugin(ScrollTrigger)
const icons = [Megaphone, Cpu, PenTool, Shapes]

export function ExperiencePage() {
  const root = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()

  useLayoutEffect(() => {
    if (reduce) return
    const context = gsap.context(() => {
      gsap.fromTo('.experience-timeline-progress', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.experience-timeline', start: 'top 65%', end: 'bottom 65%', scrub: .4 } })
      gsap.utils.toArray<HTMLElement>('.experience-entry').forEach(entry => {
        gsap.fromTo(entry, { y: 20 }, { y: 0, duration: .7, ease: 'power2.out', scrollTrigger: { trigger: entry, start: 'top 90%', once: true } })
      })
    }, root)
    return () => context.revert()
  }, [reduce])

  return <section ref={root} className="experience-page" aria-labelledby="experience-title">
    <div className="section-label mono"><span className="tiny-square" /> A RECORD OF DOING<span>EXPERIENCE</span></div>
    <header className="experience-intro">
      <h1 id="experience-title">Learning in motion.<br /><span>Experience in practice.</span></h1>
      <div><p>From campus outreach to robotics and product design — the people, places, and responsibilities that shape how I build.</p><span className="mono">CAMPUS INVOLVEMENT / ROBOTICS / PRODUCT DESIGN</span></div>
    </header>
    <div className="experience-timeline-heading"><h2>Experiences in context</h2><p>Dates are shown where supplied. Some periods remain semester-based or unconfirmed.</p></div>
    <div className="experience-timeline">
      <div className="experience-timeline-track" aria-hidden="true"><div className="experience-timeline-progress" /></div>
      <ol className="experience-list">
        {experiences.map((experience, index) => {
          const Icon = icons[index]
          return <li className="experience-entry" key={experience.slug} id={experience.slug}>
            <div className="experience-period"><span className="timeline-node" aria-hidden="true" /><p>{experience.period}</p><span className="mono">{experience.category}</span></div>
            <article className="experience-entry-content" aria-labelledby={`${experience.slug}-title`}>
              <div className="experience-entry-top"><span className="mono">{experience.organization}</span><Icon size={25} strokeWidth={1.3} aria-hidden="true" /></div>
              <h2 id={`${experience.slug}-title`}><Link to={`/experience/${experience.slug}`}>{experience.role}</Link></h2>
              <p>{experience.summary}</p>
              {experience.periodNote && <p className="experience-date-note">{experience.periodNote}</p>}
              <div className="experience-entry-bottom"><ul className="experience-capability-preview" aria-label="Relevant capabilities">{experience.capabilities.slice(0, 3).map(capability => <li key={capability}>{capability}</li>)}</ul><Link to={`/experience/${experience.slug}`} className="experience-open" aria-label={`Explore experience: ${experience.role}`}>Explore experience<Plus size={17} /></Link></div>
            </article>
          </li>
        })}
      </ol>
    </div>
    <div className="experience-closing"><span className="mono">THE THREAD THAT CONNECTS IT ALL</span><p>Curiosity, collaboration,<br /><span>and the willingness to build.</span></p><Link to="/#about" className="text-action">More about my approach</Link></div>
  </section>
}
