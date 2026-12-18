import { useDispatch } from 'react-redux'
import { useParams } from 'react-router-dom'
import { Button } from 'react-bootstrap'
import { useGetArtistAlbumsQuery, useGetArtistSongsQuery } from '../store/apiSlice'
import { playQueue } from '../store/playerSlice'
import SongList from '../components/SongList'
import AlbumCard from '../components/AlbumCard'
import { ErrorBox, Loading } from '../components/Status'

export default function Artist() {
  const dispatch = useDispatch()
  const { name } = useParams() // React Router lo decodifica già
  const { data: songs = [], isLoading, isError, error, refetch } = useGetArtistSongsQuery(name)
  const { data: albums = [], isLoading: albumsLoading } = useGetArtistAlbumsQuery(name)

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

  const picture = songs[0]?.artist.picture

  return (
    <section>
      <div className="page-hero">
        {picture && <img src={picture} alt={name} className="hero-artist" />}
        <div>
          <span className="muted small text-uppercase">Artista</span>
          <h1>{name}</h1>
        </div>
      </div>

      {songs.length > 0 ? (
        <>
          <Button
            variant="success"
            className="rounded-pill px-4 mb-3"
            onClick={() => dispatch(playQueue({ queue: songs, index: 0 }))}
          >
            <i className="bi bi-play-fill" /> Riproduci
          </Button>
          <h2 className="h5 mb-3">Brani popolari</h2>
          <SongList songs={songs} />
        </>
      ) : (
        <p className="muted">Nessun brano trovato per questo artista.</p>
      )}

      <h2 className="h5 mt-5 mb-3">Album</h2>
      {albumsLoading && <Loading />}
      {!albumsLoading && albums.length === 0 && <p className="muted">Nessun album trovato.</p>}
      {albums.length > 0 && (
        <div className="card-grid">
          {albums.map((album) => (
            <AlbumCard key={album.id} album={album} />
          ))}
        </div>
      )}
    </section>
  )
}