import { useState } from 'react'
import { BookOpen, Code2, FunctionSquare, Layers } from 'lucide-react'
import CodeBlock from '../components/CodeBlock'
import { documentation } from '../data/projects'
import { examples } from '../data/examples'

const icons = [Code2, FunctionSquare, Layers]

export default function Quickstart() {
  const [selected, setSelected] = useState(0)
  const example = examples[selected]

  function handleKeys(event) {
    const last = examples.length - 1
    const destinations = {
      ArrowRight: (selected + 1) % examples.length,
      ArrowLeft: (selected + last) % examples.length,
      Home: 0,
      End: last,
    }
    const next = destinations[event.key]
    if (next === undefined) return
    event.preventDefault()
    setSelected(next)
    document.getElementById('example-' + examples[next].id).focus()
  }

  return (
    <section className="section quickstart" id="quickstart">
      <div className="container quickstart-grid">
        <div>
          <p className="eyebrow">Quickstart</p>
          <h2>Profile a workload<br />in Python.</h2>
          <p>Measure a function, wrap it with a decorator, or profile inference on a fitted estimator. Inspect the result in your terminal or export it for analysis.</p>
          <a className="text-link" href={documentation}><BookOpen size={17} /> Read the core documentation</a>
        </div>
        <div className="example-workspace">
          <div className="example-tabs" role="tablist" aria-label="Profiling examples" onKeyDown={handleKeys}>
            {examples.map(({ id, label }, index) => {
              const Icon = icons[index]
              return (
                <button key={id} type="button" role="tab" id={'example-' + id} aria-controls={'panel-' + id}
                  aria-selected={index === selected} tabIndex={index === selected ? 0 : -1} onClick={() => setSelected(index)}>
                  <Icon size={15} />{label}
                </button>
              )
            })}
          </div>
          {examples.map(({ id }) => (
            <div key={id} role="tabpanel" id={'panel-' + id} aria-labelledby={'example-' + id} hidden={id !== example.id}>
              {id === example.id && <><CodeBlock code={example.code} filename="example.py" /><p className="example-detail">{example.detail}</p></>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
