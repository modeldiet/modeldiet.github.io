import { BarChart3, MemoryStick } from 'lucide-react'
import { projects } from '../data/projects'

const charts = [
  {
    title: 'Execution latency',
    Icon: BarChart3,
    unit: 'ms',
    max: 12,
    values: [['Mean', 4.56], ['P50', 4.18], ['P95', 8], ['P99', 10.85]],
  },
  {
    title: 'Memory measurements',
    Icon: MemoryStick,
    unit: 'MiB',
    max: 60,
    values: [['Sampled peak RSS', 48.6], ['Peak Python-traced allocations', 7.4]],
  },
]

export default function VisualizationPreview() {
  return (
    <section className="section visualization">
      <div className="container">
        <p className="eyebrow">Visualization preview</p>
        <h2>See what a profile can show.</h2>
        <p className="section-intro">Export a Core profile with <code>result.to_json("results.json")</code>. ModelDiet Visualization is being developed to read those exports and chart latency and memory.</p>
        <div className="chart-grid">
          {charts.map(({ title, Icon, unit, max, values }) => (
            <figure className="metrics-chart" key={title}>
              <figcaption><Icon size={19} /><strong>{title}</strong><span>Illustrative values</span></figcaption>
              <ul>
                {values.map(([label, value]) => (
                  <li key={label}>
                    <span className="metric-label">{label}</span><span className="metric-value">{value} {unit}</span>
                    <span aria-hidden="true" className="bar-track"><span style={{ width: (100 * value / max) + '%' }} /></span>
                  </li>
                ))}
              </ul>
            </figure>
          ))}
        </div>
        <p className="measurement-note">RSS measures resident memory for the whole process. Python-traced memory covers allocations visible to the Python tracer. Each chart uses a shared scale within its own unit.</p>
        <a className="text-link" href={projects[1].repository}>View the Visualization repository</a>
      </div>
    </section>
  )
}
