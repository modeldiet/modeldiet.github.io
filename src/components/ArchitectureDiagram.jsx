import { Activity, BarChart3, Braces, Code2, Cpu, Layers } from 'lucide-react'

export default function ArchitectureDiagram() {
  return (
    <div className="architecture-diagram">
      <div className="diagram-inputs">
        <div className="diagram-node"><Code2 size={18} /> Python functions</div>
        <div className="diagram-node"><Layers size={18} /> Fitted ML models</div>
      </div>
      <ol className="diagram-flow" aria-label="Profiling stages">
        <li className="diagram-node diagram-core"><Activity size={19} /> <span><strong>ModelDiet Core</strong><small>Latency and memory measurements</small></span></li>
        <li className="diagram-node"><Braces size={19} /> <span><strong>Profiling results</strong><small>JSON / Markdown exports</small></span></li>
        <li className="diagram-node diagram-planned"><BarChart3 size={19} /> <span><strong>ModelDiet Visualization</strong><small>JSON reporting · in development</small></span></li>
      </ol>
      <div className="diagram-node diagram-planned diagram-hardware">
        <Cpu size={19} /> <span><strong>ModelDiet Hardware</strong><small>Planned hardware-specific extension</small></span>
      </div>
    </div>
  )
}
