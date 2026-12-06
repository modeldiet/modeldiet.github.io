import { Activity, BarChart3, BookOpen, Cpu, Github, Package } from 'lucide-react'

const icons = { core: Activity, visualization: BarChart3, hardware: Cpu }

export default function ProjectCard({ project, detailed = false }) {
  const Icon = icons[project.id] ?? Package
  const core = project.id === 'core'

  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="feature-icon"><Icon size={21} /></span>
        <span className={'status ' + project.id}>{project.status}</span>
      </div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      {detailed && (
        <div className="capabilities">
          <h4>{core ? 'Available in Core' : project.id === 'hardware' ? 'Proposed capabilities' : 'Planned capabilities'}</h4>
          <ul>{project.capabilities.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      )}
      <div className="project-links">
        {project.documentation && <a href={project.documentation}><BookOpen size={15} /> Documentation</a>}
        <a href={project.repository} aria-label={project.name + ' on GitHub'}><Github size={15} /> GitHub</a>
        {project.install && <a href={project.install}><Package size={15} /> Install</a>}
      </div>
    </article>
  )
}
