import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
import Architecture from '../sections/Architecture'
import Hero from '../sections/Hero'
import Quickstart from '../sections/Quickstart'
import VisualizationPreview from '../sections/VisualizationPreview'

const principles = ['Simplicity', 'Measurement correctness', 'Reproducibility', 'Modularity', 'Transparency', 'Maintainability', 'Community-driven development']

export default function Home() {
  return (
    <>
      <Hero />
      <Quickstart />
      <Architecture />
      <section className="section project-section">
        <div className="container">
          <div className="section-heading">
            <div><p className="eyebrow">Projects</p><h2>The ModelDiet ecosystem.</h2></div>
            <a className="text-link" href="/projects/">Explore all projects</a>
          </div>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </div>
      </section>
      <VisualizationPreview />
      <section className="section about" id="about">
        <div className="container">
          <p className="eyebrow">About ModelDiet</p>
          <h2>Performance measurement for open-source workloads.</h2>
          <div className="about-grid">
            <div><h3>Vision</h3><p>Make computational performance easier to measure, understand and improve.</p></div>
            <div><h3>Mission</h3><p>Build lightweight, transparent and extensible open-source tools for profiling computational workloads.</p></div>
          </div>
          <p className="section-intro">ModelDiet complements existing profiling and machine learning tools by providing workload-level latency and memory measurements you can export and inspect.</p>
          <h3>Engineering principles</h3>
          <ul className="principles">{principles.map((principle) => <li key={principle}>{principle}</li>)}</ul>
        </div>
      </section>
    </>
  )
}
