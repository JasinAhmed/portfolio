import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { useHasJs } from '../hooks'
import './Navbar.css'

const links = [
  { href: '/', label: 'Home' },
  { href: '/#projects', label: 'Work', section: 'projects' },
  { href: '/#stack', label: 'Stack', section: 'stack' },
  { href: '/#about', label: 'About', section: 'about' },
  { href: '/contact', label: 'Contact' },
]

function getTheme() {
  if (typeof document === 'undefined') return 'light'

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return document.documentElement.dataset.theme ?? (prefersDark ? 'dark' : 'light')
}

// Het menu is een popover: openen, sluiten en Escape werken zonder JavaScript.
// Met JavaScript sluit ik het menu ook als je op een link klikt.
function closeMenu(event) {
  const menu = event.currentTarget.closest('[popover]')

  if (menu && 'hidePopover' in menu && menu.matches(':popover-open')) {
    menu.hidePopover()
  }
}

export default function Navbar({ page }) {
  const hasJs = useHasJs()
  const [theme, setTheme] = useState(getTheme)
  const [activeSection, setActiveSection] = useState(null)

  // Ik markeer de link van de sectie die je nu leest.
  useEffect(() => {
    if (page !== '/') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )

    document.querySelectorAll('main > section[id]').forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [page])

  // Het thema werkt met light-dark(). Zonder ondersteuning toon ik de knop niet.
  const canToggleTheme = hasJs && CSS.supports('color', 'light-dark(#000, #fff)')

  function toggleTheme(event) {
    const root = document.documentElement
    const nextTheme = theme === 'dark' ? 'light' : 'dark'

    function applyTheme() {
      root.dataset.theme = nextTheme
      setTheme(nextTheme)
    }

    try {
      localStorage.setItem('theme', nextTheme)
    } catch {
      // Opslaan mag mislukken, het thema verandert dan alleen voor nu.
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!document.startViewTransition || reduceMotion) {
      applyTheme()
      return
    }

    // Het nieuwe thema groeit als een cirkel vanuit de knop.
    const button = event.currentTarget.getBoundingClientRect()
    root.style.setProperty('--theme-x', `${button.left + button.width / 2}px`)
    root.style.setProperty('--theme-y', `${button.top + button.height / 2}px`)
    root.dataset.transition = 'theme'

    const transition = document.startViewTransition(() => flushSync(applyTheme))
    transition.finished.finally(() => delete root.dataset.transition)
  }

  // Op de homepage is Home actief tot je bij een sectie met een eigen link bent.
  const isInSection = links.some((link) => link.section === activeSection)

  function getCurrent(link) {
    if (link.section) return link.section === activeSection ? 'true' : undefined
    if (link.href === page && !(page === '/' && isInSection)) return 'page'
  }

  return (
    <header className="site-header">
      <nav>
        <button type="button" popoverTarget="site-menu" data-magnetic>Menu</button>

        <ul id="site-menu" popover="auto">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} aria-current={getCurrent(link)} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {canToggleTheme && (
        <button type="button" onClick={toggleTheme} data-magnetic>
          {theme === 'dark' ? 'Light' : 'Dark'} mode
        </button>
      )}
    </header>
  )
}
