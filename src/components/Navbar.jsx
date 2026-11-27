import { Link } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { personalInfo } from '../data/personalInfo'
import ThemeToggle from './ThemeToggle'

const navigationLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Education', id: 'education' },
  { label: 'Experience', id: 'experience' },
  { label: 'Certificates', id: 'certificates' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact', id: 'contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuToggleRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuToggleRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="navbar">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <nav className="container nav-content" aria-label="Primary navigation">
        <Link className="brand" to="/" aria-label="Kunthuru Babuji home">
          <span className="brand-monogram">KB</span>
          <span className="brand-name">{personalInfo.name}</span>
        </Link>
        <button
          ref={menuToggleRef}
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div className={`nav-tools${menuOpen ? ' nav-tools-open' : ''}`} id="primary-links">
          <div className="nav-links">
            {navigationLinks.map(({ label, id }) => (
              <a href={`/#${id}`} key={id} onClick={closeMenu}>{label}</a>
            ))}
          </div>
          <div className="nav-actions">
            <ThemeToggle />
            <a className="button button-small" href={`mailto:${personalInfo.email}`} onClick={closeMenu}>
              Contact me <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
