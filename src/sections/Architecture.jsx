import ArchitectureDiagram from '../components/ArchitectureDiagram'

export default function Architecture() {
  return (
    <section className="section architecture">
      <div className="container architecture-grid">
        <div>
          <p className="eyebrow">Architecture</p>
          <h2>From workload<br />to measurements.</h2>
          <p>ModelDiet Core runs the workload and records structured measurements. Inspect a summary directly, export a Markdown report, or save JSON for programmatic analysis.</p>
          <p>Visualization is being developed as a separate consumer of JSON results. Hardware profiling is a planned extension.</p>
        </div>
        <ArchitectureDiagram />
      </div>
    </section>
  )
}
