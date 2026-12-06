import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Community from './pages/Community'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Roadmap from './pages/Roadmap'

const pages = {
  '/': Home,
  '/projects/': Projects,
  '/community/': Community,
  '/roadmap/': Roadmap,
}

export default function App({ pathname }) {
  const path = pathname.endsWith('/') ? pathname : pathname + '/'
  const Page = pages[path] ?? Home

  useEffect(() => {
    // Fragment targets are mounted by React after the static HTML arrives.
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView()
  }, [])
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar path={path} />
      <main id="main-content" tabIndex={-1}><Page /></main>
      <Footer />
    </>
  )
}
