import { useDispatch } from 'react-redux'
import { useParams } from 'react-router-dom'
import { Button } from 'react-bootstrap'
import { useGetAlbumQuery } from '../store/apiSlice'
import { playQueue } from '../store/playerSlice'
import { formatTotal } from '../utils/duration'
import SongList from '../components/SongList'
import ArtistLink from '../components/ArtistLink'
import AlbumLikeButton from '../components/AlbumLikeButton'
import { ErrorBox, Loading } from '../components/Status'

export default function Album() {
  const dispatch = useDispatch()
  const { id } = useParams()
  const { data, isLoading, isError, error, refetch } = useGetAlbumQuery(id)

  if (isLoading) return <Loading />
  if (isError)
    return (
      <>
        <ErrorBox message={error?.status ?? 'richiesta non riuscita'} />
        <Button variant="outline-success" size="sm" onClick={refetch}>
          Riprova
        </Button>
      </>
    )
  if (!data) return <p className="muted">Album non trovato.</p>

  const { album, songs } = data
  const totalSeconds = songs.reduce((total, s) => total + s.duration, 0)

  return (
    <section>
      <div className="page-hero">
        <img src={album.cover} alt={album.title} className="hero-album" />
        <div>
          <span className="muted small text-uppercase">Album</span>
          <h1>{album.title}</h1>
          <p className="muted m-0">
            <ArtistLink name={album.artistName} />
            {album.year && ` · ${album.year}`}
            {songs.length > 0 &&
              ` · ${songs.length} ${songs.length === 1 ? 'brano' : 'brani'}, ${formatTotal(totalSeconds)}`}
          </p>
        </div>
      </div>

      <div className="d-flex align-items-center gap-2 mb-3">
        {songs.length > 0 && (
          <Button
            variant="success"
            className="rounded-pill px-4"
            onClick={() => dispatch(playQueue({ queue: songs, index: 0 }))}
          >
            <i className="bi bi-play-fill" /> Riproduci
          </Button>
        )}
        <AlbumLikeButton album={album} />
      </div>

      {songs.length > 0 ? (
        <SongList songs={songs} />
      ) : (
        <p className="muted">Nessun brano ascoltabile in questo album.</p>
      )}
    </section>
  )
}