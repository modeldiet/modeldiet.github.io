import { Github, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { documentation, github } from '../data/projects'
import ThemeToggle from './ThemeToggle'

const links = [
  ['Home', '/'],
  ['Projects', '/projects/'],
  ['Documentation', documentation],
  ['Community', '/community/'],
  ['Roadmap', '/roadmap/'],
]

export default function Navbar({ path }) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)
  const navigation = useRef(null)

  useEffect(() => {
    if (open) navigation.current.querySelector('a').focus()
  }, [open])

  function closeWithEscape(event) {
    if (open && event.key === 'Escape') {
      setOpen(false)
      menuButton.current.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={closeWithEscape}>
      <div className="container nav-inner">
        <a className="brand" href="/"><img src="/logo.svg" width="34" height="34" alt="" />ModelDiet</a>
        <nav ref={navigation} id="site-navigation" aria-label="Primary" className={open ? 'nav-links is-open' : 'nav-links'}>
          {links.map(([label, href]) => (
            <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="icon-button" href={github} aria-label="ModelDiet on GitHub" title="ModelDiet on GitHub">
            <Github size={21} />
          </a>
          <ThemeToggle />
          <button className="icon-button menu-button" ref={menuButton} type="button"
            aria-expanded={open} aria-controls="site-navigation"
            aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  )
}
