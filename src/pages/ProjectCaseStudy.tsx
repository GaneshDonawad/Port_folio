import { useEffect } from 'react'
import { useLocation, useParams } from 'react-router'
import { Plus, Code2, Globe } from 'lucide-react'
import { projects, findProject } from '../data/projects'
import { profile } from '../data/portfolio'
import { ProjectLink } from '../components/ProjectLink'
import { ProjectVisual } from '../components/ProjectVisual'
import { ProjectGallery } from '../components/ProjectGallery'
import { suppliedProjectMedia } from '../utils/projectAssets'
import { NotFound } from './Placeholder'
import type { Project } from '../types/project'

export function ProjectCaseStudy({ project }: { project: Project }) {
  const { hash } = useLocation()
  useEffect(() => { document.title = `${project.title} — Ganesh Donawad` }, [project.title, hash])
  const index = projects.findIndex(item => item.slug === project.slug)
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const sections = ['Overview', 'Problem', 'Objectives', 'Stack', 'Architecture', 'Implementation', 'Challenges', 'Contributions', 'Evaluation', 'Results', 'Media', 'Links']
  const media = suppliedProjectMedia(project.media)
  return <article className="project-case-study" aria-labelledby="case-study-title">
    <ProjectLink to={project.featured ? `/projects#featured-${project.slug}` : '/projects#project-collection'} className="text-action case-back">Return to projects</ProjectLink>
    <header className="case-header"><span className="mono">PROJECT STUDY / {project.category.toUpperCase()}</span><h1 id="case-study-title">{project.title}</h1><p>{project.summary}</p><span className="case-status">{project.status}</span></header>
    {project.featured && <div className="case-concept"><ProjectVisual slug={project.slug} /></div>}
    <div className="case-layout"><nav className="case-index" aria-label="Case study sections"><span className="mono">INSIDE THE PROJECT</span>{sections.map(section => <a href={`#case-${section.toLowerCase()}`} key={section}>{section}</a>)}</nav><div className="case-content">
      <section id="case-overview"><span className="mono">THE IDEA</span><h2>Project overview</h2><p>{project.summary}</p></section>
      <section id="case-problem"><h2>Problem statement</h2><p>{project.problem}</p></section>
      <section id="case-objectives"><h2>Objectives</h2><ul>{project.objectives.map(objective => <li key={objective}>{objective}</li>)}</ul></section>
      <section id="case-stack"><h2>Technology stack</h2>{project.stack.length ? <ul className="project-tags">{project.stack.map(tag => <li key={tag}>{tag}</li>)}</ul> : <p>The technology stack for {project.shortTitle} has not been supplied. Specific libraries and hardware will be listed when confirmed.</p>}</section>
      <section id="case-architecture"><h2>System architecture</h2><figure className="project-architecture"><figcaption>{project.architecture.label}</figcaption><ol>{project.architecture.nodes.map(node => <li key={node}>{node}</li>)}</ol><p>{project.architecture.note}</p></figure></section>
      <section id="case-implementation"><h2>Technical implementation</h2>{project.implementation.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>
      <section id="case-challenges"><h2>Development challenges</h2><p>{project.challenges}</p></section>
      <section id="case-contributions"><h2>Individual contributions</h2><p>{project.contributions}</p></section>
      <section id="case-evaluation"><h2>Testing & evaluation</h2>{project.evaluation.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>
      <section id="case-results"><h2>Results & current status</h2><p>{project.results}</p></section>
      <section id="case-media"><h2>Screenshots & media</h2><ProjectGallery media={media} missingDescription={project.media[0]?.caption || 'Project photographs and screenshots have not been supplied.'} /></section>
      <section id="case-links"><h2>Code & live experience</h2><div className="project-resource-links"><div><h3><Code2 size={18} /> GitHub repository</h3>{project.repository ? <a href={project.repository} target="_blank" rel="noreferrer">Open project repository (new tab)</a> : <p>The repository URL for {project.shortTitle} has not been supplied. <a href={profile.github} target="_blank" rel="noreferrer">Visit Ganesh’s GitHub profile<span className="sr-only"> (opens in new tab)</span></a>.</p>}</div><div><h3><Globe size={18} /> Live demo</h3>{project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">Open live demo (new tab)</a> : <p>No live demo URL has been supplied for this project.</p>}</div></div></section>
    </div></div>
    <nav className="case-project-navigation" aria-label="Project navigation"><ProjectLink to={`/projects/${previous.slug}`}><span className="mono">PREVIOUS PROJECT</span><span>{previous.shortTitle}</span></ProjectLink><ProjectLink to="/projects#project-collection" className="case-all-projects">All projects<Plus size={20} /></ProjectLink><ProjectLink to={`/projects/${next.slug}`}><span className="mono">NEXT PROJECT</span><span>{next.shortTitle}</span></ProjectLink></nav>
  </article>
}

export function ProjectCaseStudyPage() {
  const { slug } = useParams()
  const project = findProject(slug)
  return project ? <ProjectCaseStudy key={project.slug} project={project} /> : <NotFound />
}
