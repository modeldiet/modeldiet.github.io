import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

const systemTheme = '(prefers-color-scheme: dark)'

function currentTheme() {
  if (typeof window === 'undefined') return 'light'
  return document.documentElement.dataset.theme ??
    (window.matchMedia(systemTheme).matches ? 'dark' : 'light')
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(currentTheme)

  useEffect(() => {
    const media = window.matchMedia(systemTheme)
    const update = () => setTheme(currentTheme())
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('modeldiet-theme', next)
    } catch {
      // The current page can switch themes even when storage is unavailable.
    }
    setTheme(next)
  }

  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
  return (
    <button className="icon-button" type="button" onClick={toggleTheme} aria-label={label} title={label}>
      {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  )
}
