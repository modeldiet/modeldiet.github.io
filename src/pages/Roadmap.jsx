import { Circle, CircleCheck, CircleDot } from 'lucide-react'
import { roadmap } from '../data/roadmap'

const statusIcons = { completed: CircleCheck, development: CircleDot, planned: Circle }

export default function Roadmap() {
  return (
    <>
      <div className="page-heading"><div className="container">
        <h1>Roadmap</h1>
        <p>Follow completed, in-development and planned work across ModelDiet.</p>
      </div></div>
      <div className="section">
        <div className="container roadmap-grid">
          {roadmap.map(({ id, title, items }) => {
            const Icon = statusIcons[id]
            return (
              <section key={id} className={'roadmap-card ' + id}>
                <h2><Icon size={23} />{title}</h2>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
            )
          })}
        </div>
      </div>
    </>
  )
}
