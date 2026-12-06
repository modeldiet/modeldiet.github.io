import { Activity, Github, Terminal, Timer, MemoryStick } from 'lucide-react'
import CopyButton from '../components/CopyButton'
import { github, install, pypi, release } from '../data/projects'

function WorkloadTrace() {
  return (
    <figure className="trace">
      <div className="trace-top">
        <span><Activity size={18} /> Workload trace</span>
        <span className="trace-demo">Illustrative</span>
      </div>
      <svg className="trace-chart" viewBox="0 0 430 216" role="img" aria-labelledby="trace-title trace-desc">
        <title id="trace-title">Illustrative execution latency</title>
        <desc id="trace-desc">A sample series of invocation latencies with a few spikes, measured in milliseconds.</desc>
        <g fill="var(--muted)" fontSize="11">
          <text x="14" y="19">Latency (ms)</text>
          <text x="14" y="52">12</text><text x="20" y="88">8</text>
          <text x="20" y="125">4</text><text x="20" y="162">0</text>
          <text x="42" y="184">1</text><text x="115" y="184">5</text>
          <text x="210" y="184">10</text><text x="307" y="184">15</text><text x="400" y="184">20</text>
          <text x="201" y="208">Invocation</text>
        </g>
        <path d="M42 49H410M42 85H410M42 122H410" stroke="var(--border)" />
        <path d="M42 143L61 139 81 144 100 131 119 133 139 110 158 127 177 124 197 135 216 119 236 125 255 87 274 111 294 121 313 105 332 119 352 111 371 53 391 104 410 91V158H42Z" fill="var(--accent-soft)" />
        <path d="M42 143L61 139 81 144 100 131 119 133 139 110 158 127 177 124 197 135 216 119 236 125 255 87 274 111 294 121 313 105 332 119 352 111 371 53 391 104 410 91" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M42 158H410" stroke="var(--border)" />
        <circle cx="371" cy="53" r="4" fill="var(--panel)" stroke="var(--accent)" strokeWidth="2" />
      </svg>
      <figcaption className="trace-metrics">
        <div><Timer size={17} /><span><strong>4.56 ms</strong><small>Mean latency</small></span></div>
        <div><MemoryStick size={18} /><span><strong>48.6 MiB</strong><small>Sampled peak RSS</small></span></div>
      </figcaption>
    </figure>
  )
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <a className="release-pill" href={pypi + release.slice(1) + '/'}><span className="status-dot" /> Core release <strong>{release}</strong></a>
          <h1>Profile any workload.<br /><em>Understand its<br className="hero-break" /> resource cost.</em></h1>
          <p>An open-source ecosystem for measuring, understanding and visualizing computational performance across Python functions and machine learning models.</p>
          <div className="hero-actions">
            <a href="#quickstart" className="button primary">Get Started</a>
            <a href="/projects/" className="button secondary">Explore Projects</a>
            <a href={github} className="button github-button"><Github size={17} /> View on GitHub</a>
          </div>
          <div className="install-line"><Terminal size={17} /><code>{install}</code><CopyButton value={install} label="Copy installation command" compact /></div>
        </div>
        <WorkloadTrace />
      </div>
    </section>
  )
}
