import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <>
      <div className="page-heading"><div className="container">
        <h1>Projects</h1>
        <p>Profiling, visualization and hardware-aware measurement across the ModelDiet ecosystem.</p>
      </div></div>
      <section className="section" aria-labelledby="project-repositories">
        <div className="container">
          <h2 id="project-repositories" className="sr-only">Project repositories</h2>
          <div className="project-grid detailed-projects">
            {projects.map((project) => <ProjectCard key={project.id} project={project} detailed />)}
          </div>
        </div>
      </section>
    </>
  )
}
