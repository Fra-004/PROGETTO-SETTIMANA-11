import { Link } from 'react-router-dom'

export default function ArtistLink({ name, className = '' }) {
  return (
    <Link
      to={`/artista/${encodeURIComponent(name)}`}
      className={`artist-link ${className}`}
      onClick={(e) => e.stopPropagation()}
    >
      {name}
    </Link>
  )
}
