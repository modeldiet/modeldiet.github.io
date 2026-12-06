import { coreLicense, documentation, github, projects, pypi } from '../data/projects'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <a className="brand" href="/"><img src="/logo.svg" width="32" height="32" alt="" />ModelDiet</a>
            <p>Open-source tools for measuring and understanding computational performance.</p>
          </div>
          <div className="footer-group">
            <h2>Projects</h2>
            {projects.map((project) => <a key={project.id} href={project.repository}>{project.name}</a>)}
          </div>
          <div className="footer-group">
            <h2>Resources</h2>
            <a href={documentation}>Core documentation</a>
            <a href={pypi}>PyPI package</a>
            <a href={coreLicense}>Core MIT license</a>
          </div>
          <div className="footer-group">
            <h2>Organization</h2>
            <a href="/community/">Community</a>
            <a href="/roadmap/">Roadmap</a>
            <a href={github}>GitHub organization</a>
          </div>
        </div>
        <div className="footer-bottom"><small>© 2026 ModelDiet contributors</small></div>
      </div>
    </footer>
  )
}
