import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { useTheme } from '../theme/Theme'

export const SECTIONS = [
  { key: 'musica', label: 'Musica' },
  { key: 'podcast', label: 'Podcast' },
  { key: 'trending', label: 'Trending' },
  { key: 'new', label: 'New Releases' },
]

export default function Header() {
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const { theme, toggleTheme } = useTheme()
  const current = params.get('sezione') ?? 'musica'

  return (
    <header className="top-header">
      <nav className="section-tabs">
        {SECTIONS.map(({ key, label }) => (
          <Link
            key={key}
            to={`/?sezione=${key}`}
            className={`section-tab ${pathname === '/' && current === key ? 'active' : ''}`}
          >
            {label}
          </Link>
        ))}
      </nav>
      <button
        type="button"
        className="icon-btn"
        onClick={toggleTheme}
        aria-label="Cambia tema"
        title={theme === 'dark' ? 'Tema chiaro' : 'Tema scuro'}
      >
        <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-fill'}`} />
      </button>
    </header>
  )
}
