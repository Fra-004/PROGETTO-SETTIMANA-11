import { useDispatch } from 'react-redux'
import { playQueue } from '../store/playerSlice'
import ArtistLink from './ArtistLink'


export default function SongCard({ song, queue, index }) {
  const dispatch = useDispatch()

  return (
    <article
      className="song-card"
      onClick={() => dispatch(playQueue({ queue, index }))}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && dispatch(playQueue({ queue, index }))}
    >
      <div className="cover-wrap">
        <img src={song.album.cover} alt={song.album.title} loading="lazy" />
        <span className="play-fab">
          <i className="bi bi-play-fill" />
        </span>
      </div>
      <h3 className="card-title-s">{song.title}</h3>
      <ArtistLink name={song.artist.name} className="card-sub" />
    </article>
  )
}
