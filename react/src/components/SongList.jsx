import { useDispatch, useSelector } from 'react-redux'
import { playQueue, selectCurrentSong } from '../store/playerSlice'
import { formatDuration } from '../utils/duration'
import ArtistLink from './ArtistLink'
import LikeButton from './LikeButton'


export default function SongList({ songs }) {
  const dispatch = useDispatch()
  const current = useSelector(selectCurrentSong)

  return (
    <ol className="song-list">
      {songs.map((song, index) => (
        <li
          key={song.id}
          className={`song-row ${current?.id === song.id ? 'playing' : ''}`}
          onClick={() => dispatch(playQueue({ queue: songs, index }))}
        >
          <span className="row-index">
            <span className="num">{index + 1}</span>
            <i className="bi bi-play-fill play-ico" />
          </span>
          <img src={song.album.cover} alt="" className="row-cover" loading="lazy" />
          <div className="row-main">
            <div className="row-title">{song.title}</div>
            <ArtistLink name={song.artist.name} className="row-sub" />
          </div>
          <span className="row-album d-none d-md-block">{song.album.title}</span>
          <LikeButton song={song} />
          <span className="row-time">{formatDuration(song.duration)}</span>
        </li>
      ))}
    </ol>
  )
}
