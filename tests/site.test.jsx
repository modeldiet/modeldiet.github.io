import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import App from '../src/App'
import { documentation, github, install, projects, release } from '../src/data/projects'
import { roadmap } from '../src/data/roadmap'

describe('organization pages', () => {
  it.each([
    ['/', 'Profile any workload.'],
    ['/projects/', 'Projects'],
    ['/community/', 'Community'],
    ['/roadmap/', 'Roadmap'],
  ])('renders the heading and marks the current link for %s', (pathname, heading) => {
    const html = renderToStaticMarkup(<App pathname={pathname} />)
    expect(html).toContain('<h1>' + heading)
    expect(html).toContain('href="' + pathname + '" aria-current="page"')
    expect(html).toContain('href="' + documentation + '"')
    expect(html).toContain('href="' + github + '"')
  })

  it('renders the install command, release, quickstart choices and illustrative label', () => {
    const html = renderToStaticMarkup(<App pathname="/" />)
    for (const content of [install, release, 'Python function', 'Decorator', 'ML estimator', 'Illustrative values']) {
      expect(html).toContain(content)
    }
  })

  it('distinguishes live Core capabilities from future project work', () => {
    const html = renderToStaticMarkup(<App pathname="/projects/" />)
    for (const project of projects) expect(html).toContain(project.repository)
    for (const heading of ['Available in Core', 'Planned capabilities', 'Proposed capabilities']) {
      expect(html).toContain(heading)
    }
  })

  it('renders each roadmap group and item', () => {
    const html = renderToStaticMarkup(<App pathname="/roadmap/" />)
    for (const group of roadmap) {
      expect(html).toContain(group.title)
      for (const item of group.items) expect(html).toContain(item)
    }
  })
})
