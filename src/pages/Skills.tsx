import { useState } from 'react'
import { Link } from 'react-router'
import { Braces, BrainCircuit, Database, Globe, Cpu } from 'lucide-react'
import { skillGroups, additionalProjectTechnologies, projectsForSkill } from '../data/skills'
import { LearningHeader } from '../components/LearningShared'
import { useSectionReveal } from '../hooks/useSectionReveal'
import '../styles/learning.css'

const icons = [Braces, BrainCircuit, Database, Globe, Cpu]

export function SkillsPage() {
  const [selected, setSelected] = useState('Python')
  const root = useSectionReveal()
  const related = projectsForSkill(selected)
  return <section ref={root} className="learning-page skills-page" aria-labelledby="skills-heading">
    <LearningHeader eyebrow="TECHNICAL SKILLS" title="A toolkit for ideas." accent="Across software & systems."><p>Languages, models, data, and physical design — the tools I’m learning and applying across different kinds of engineering.</p><p className="learning-small-note">Select a technology to explore its project context. No proficiency scores or rankings are assigned.</p></LearningHeader>
    <h2 id="skills-heading" className="sr-only">Technical skills by discipline</h2>
    <div className="skills-layout"><div className="skill-groups">{skillGroups.map((group, index) => {
      const Icon = icons[index]
      return <section className="skill-group" data-reveal key={group.id} aria-labelledby={`skill-${group.id}`}><div><Icon size={25} strokeWidth={1.4} /><h2 id={`skill-${group.id}`}>{group.title}</h2><p>{group.description}</p></div><div><ul className="skill-button-list">{group.skills.map(skill => <li key={skill}><button aria-pressed={selected === skill} onClick={() => setSelected(skill)}>{skill}</button></li>)}</ul>{group.skills.includes(selected) && <Link className="skill-context-jump text-action" to="/skills#skill-context">View project context for {selected}</Link>}</div></section>
    })}<section className="skill-project-extras" data-reveal><span className="mono">ALSO IN THE PROJECT RECORD</span><h2>Additional technologies</h2><p>These appear in the supplied project stacks.</p><ul className="skill-extra-list">{additionalProjectTechnologies.map(skill => <li key={skill}><button aria-pressed={selected === skill} onClick={() => setSelected(skill)}>{skill}</button></li>)}</ul>{additionalProjectTechnologies.includes(selected) && <Link className="skill-context-jump text-action" to="/skills#skill-context">View project context for {selected}</Link>}</section></div>
    <aside className="skill-context" id="skill-context" aria-labelledby="skill-context-title"><span className="mono">CONNECT THE TOOL TO THE WORK</span><div role="status" aria-live="polite"><h2 id="skill-context-title">{selected}</h2><p>{related.length ? 'Found in the supplied stack or evaluation scope of:' : 'Listed in the supplied skill inventory. A project-specific example has not yet been linked.'}</p></div>{related.length > 0 && <ul>{related.map(project => <li key={project.slug}><Link to={`/projects/${project.slug}`}>{project.title}<span>{project.category}</span></Link></li>)}</ul>}{selected === 'CAD' && <Link className="text-action" to="/experience/beyonders-studio">CAD in the internship experience</Link>}{selected === 'Power BI' && <Link className="text-action" to="/achievements/microsoft-learn">Power BI in the learning record</Link>}<Link to="/projects#project-collection" className="text-action">Browse all projects</Link></aside></div>
  </section>
}
