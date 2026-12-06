import { Activity, BarChart3, BookOpen, Cpu, FlaskConical, TestTubeDiagonal } from 'lucide-react'
import { coreRepository, documentation, guidelines, projects } from '../data/projects'

const workstreams = [
  [Activity, 'Core profiling', 'Improve workload adapters, profiling behavior and structured results.', coreRepository + '/issues'],
  [BarChart3, 'Visualization', 'Discuss result ingestion, chart design and meaningful comparison views.', projects[1].repository + '/issues'],
  [Cpu, 'Hardware profiling', 'Help define device measurements and how to validate them.', projects[2].repository + '/issues'],
  [BookOpen, 'Documentation', 'Try a quickstart, clarify an explanation or write a small reproducible example.', documentation],
  [TestTubeDiagonal, 'Testing', 'Reproduce a bug and add a focused regression test for the affected behavior.', coreRepository + '/issues'],
  [FlaskConical, 'Research and validation', 'Compare measurements using controlled workloads and report what affects reproducibility.', coreRepository + '/issues'],
]

export default function Community() {
  return (
    <>
      <div className="page-heading"><div className="container">
        <h1>Community</h1>
        <p>Contribute to ModelDiet through code, documentation, testing or research. You can start by trying an example and sharing what you learned.</p>
        <a className="button primary" href={guidelines}>Read the contribution guidelines</a>
      </div></div>
      <section className="section">
        <div className="container">
          <h2>How to contribute</h2>
          <div className="contribution-grid">
            <article><h3>Report a bug</h3><p>Check the relevant issue tracker first. Include your Python and ModelDiet versions, a minimal workload, and the expected and observed results.</p><a className="text-link" href={coreRepository + '/issues'}>Browse Core issues</a></article>
            <article><h3>Propose a feature</h3><p>Open an issue in the relevant project. Describe your use case, the measurement or workflow you need, and how you would validate it.</p><a className="text-link" href="/projects/">Find the project repository</a></article>
            <article><h3>Submit a pull request</h3><p>Fork the repository, work on a branch, and follow its contribution guidelines. Run the checks and link the related issue or describe the change in your pull request.</p><a className="text-link" href={coreRepository + '/pulls'}>View Core pull requests</a></article>
          </div>
          <aside className="contribution-note"><h3>New to open source?</h3><p>Run a documented example, report a confusing instruction, or reproduce an issue with a small public workload. Share the steps so others can repeat them.</p></aside>
        </div>
      </section>
      <section className="section architecture">
        <div className="container">
          <h2>Contribution areas</h2>
          <div className="contribution-grid">
            {workstreams.map(([Icon, title, description, link]) => (
              <article key={title}><span className="feature-icon"><Icon size={20} /></span><h3>{title}</h3><p>{description}</p><a className="text-link" href={link}>{link === documentation ? 'Read the docs' : 'Browse issues'}<span className="sr-only"> for {title}</span></a></article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
