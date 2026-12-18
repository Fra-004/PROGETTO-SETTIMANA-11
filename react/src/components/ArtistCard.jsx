import { Link } from 'react-router-dom'

export default function ArtistCard({ artist }) {
  return (
    <Link to={`/artista/${encodeURIComponent(artist.name)}`} className="song-card artist-card">
      <div className="cover-wrap round">
        <img src={artist.picture} alt={artist.name} loading="lazy" />
      </div>
      <h3 className="card-title-s">{artist.name}</h3>
      <span className="card-sub">Artista</span>
    </Link>
  )
}