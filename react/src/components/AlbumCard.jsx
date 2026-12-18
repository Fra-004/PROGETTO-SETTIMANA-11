import { Link } from 'react-router-dom'
import AlbumLikeButton from './AlbumLikeButton'

export default function AlbumCard({ album }) {
  return (
    <Link to={`/album/${album.id}`} className="song-card album-card">
      <div className="cover-wrap">
        <img src={album.cover} alt={album.title} loading="lazy" />
        <AlbumLikeButton album={album} overlay />
      </div>
      <h3 className="card-title-s" title={album.title}>
        {album.title}
      </h3>
      <span className="card-sub">{album.year ? `${album.year} · Album` : 'Album'}</span>
    </Link>
  )
}