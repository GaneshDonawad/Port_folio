import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { Plus, Search } from 'lucide-react'
import { featuredProjects, projects } from '../data/projects'
import { useProjectShowcase } from '../hooks/useProjectShowcase'
import { ProjectVisual } from '../components/ProjectVisual'
import { ProjectLink } from '../components/ProjectLink'
import '../styles/projects.css'

export function ProjectsPage() {
  const { root, active, select } = useProjectShowcase()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const categories = ['All', 'AI & data', 'Hardware']
  const filtered = useMemo(() => projects.filter(project => {
    const hardware = /IoT|hardware|robotics/i.test(project.category)
    return (category === 'All' || (category === 'Hardware' ? hardware : !hardware)) && `${project.title} ${project.category} ${project.stack.join(' ')}`.toLowerCase().includes(query.toLowerCase().trim())
  }), [query, category])

  return <>
    <header className="projects-intro">
      <div className="section-label mono"><span className="tiny-square" /> FROM IDEAS TO SYSTEMS<span>PROJECTS</span></div>
      <div><h1>Ideas, assembled.<br /><span>Systems, explored.</span></h1><p>Intelligent software. Meaningful data. Tangible engineering.<br />A closer look at what I’m building — and how I think.</p></div>
      <Link to="/projects#project-collection" className="text-action">Browse the full collection</Link>
    </header>
    <section ref={root} className="project-showcase" aria-labelledby="featured-projects-title">
      <div className="project-showcase-toolbar"><div><span className="mono">A SELECTION OF MY WORK</span><h2 id="featured-projects-title">Featured explorations</h2></div><span className="showcase-scroll-hint mono">SCROLL TO EXPLORE HORIZONTALLY</span><Link to="/projects#project-collection" className="text-action">Skip to collection</Link></div>
      <div className="project-viewport"><div className="project-track">
        {featuredProjects.map((project, index) => <article key={project.slug} id={`featured-${project.slug}`} className={`featured-project ${index % 2 ? 'description-below' : 'description-above'}`} onFocusCapture={event => { if (event.target instanceof HTMLElement && event.target.matches(':focus-visible')) select(index) }}>
          <div className="featured-project-copy"><span className="mono">{project.category}</span><h3><ProjectLink to={`/projects/${project.slug}`}>{project.title}</ProjectLink></h3><p>{project.summary}</p></div>
          <ProjectVisual slug={project.slug} />
          <div className="featured-project-foot"><ul className="project-tags" aria-label="Technologies">{project.stack.slice(0, 3).map(tag => <li key={tag}>{tag}</li>)}</ul><ProjectLink to={`/projects/${project.slug}`} className="project-case-link" aria-label={`Read case study: ${project.title}`}>Read case study<Plus size={17} /></ProjectLink></div>
        </article>)}
      </div></div>
      <nav className="showcase-controls" aria-label="Featured project navigation"><button onClick={() => select(Math.max(0, active - 1))} disabled={active === 0}>Previous</button><div>{featuredProjects.map((project, index) => <button key={project.slug} aria-pressed={active === index} onClick={() => select(index)}>{project.shortTitle}</button>)}</div><button onClick={() => select(Math.min(featuredProjects.length - 1, active + 1))} disabled={active === featuredProjects.length - 1}>Next</button></nav>
    </section>
    <section className="project-collection" id="project-collection" aria-labelledby="project-collection-title">
      <div className="section-label mono"><span className="tiny-square" /> THE WIDER EXPLORATION<span>PROJECT COLLECTION</span></div>
      <header><h2 id="project-collection-title">Every idea has a direction.</h2><p>Explore all projects, from AI workflows to robots. Each entry preserves what is known and makes room for the details still to come.</p></header>
      <div className="collection-tools"><fieldset><legend className="sr-only">Filter projects by area</legend>{categories.map(value => <button key={value} onClick={() => setCategory(value)} aria-pressed={category === value}>{value}</button>)}</fieldset><label className="project-search"><Search size={17} aria-hidden="true" /><span className="sr-only">Search projects</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search projects or technologies" /></label></div>
      <p className="collection-result-count" role="status">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'} in view</p>
      <ul className="project-collection-list">{filtered.map(project => <li key={project.slug}><ProjectLink to={`/projects/${project.slug}`}><div><span className="mono">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p></div><span className="collection-open">Explore<Plus size={19} /></span></ProjectLink></li>)}</ul>
      {filtered.length === 0 && <div className="project-empty-search"><p>No projects match this search.</p><button className="text-action" onClick={() => { setQuery(''); setCategory('All') }}>Show all projects</button></div>}
    </section>
  </>
}
