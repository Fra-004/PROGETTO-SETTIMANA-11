import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Button } from 'react-bootstrap'
import { loadNewReleases } from '../store/homeSlice'
import SongCard from '../components/SongCard'
import AlbumCard from '../components/AlbumCard'
import { Loading } from '../components/Status'

// tab "New Releases": solo nuove uscite (album e brani), nient'altro
export default function NewReleases() {
  const dispatch = useDispatch()
  const { status, songs, albums, error } = useSelector((s) => s.home.newReleases)

  useEffect(() => {
    dispatch(loadNewReleases())
  }, [dispatch])

  if (status === 'idle' || status === 'loading') return <Loading />

  if (status === 'failed')
    return (
      <div className="text-center py-4">
        <p className="mb-2">Impossibile caricare le nuove uscite: {error}</p>
        <Button variant="outline-success" size="sm" onClick={() => dispatch(loadNewReleases())}>
          Riprova
        </Button>
      </div>
    )

  if (albums.length === 0 && songs.length === 0)
    return <p className="muted">Nessuna nuova uscita negli ultimi 90 giorni.</p>

  const newSongs = songs.slice(0, 16)

  return (
    <>
      {albums.length > 0 && (
        <section className="home-section">
          <h2>Nuovi album</h2>
          <div className="card-grid">
            {albums.slice(0, 24).map((album) => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </div>
        </section>
      )}

      {newSongs.length > 0 && (
        <section className="home-section">
          <h2>Nuovi brani</h2>
          <div className="card-grid">
            {newSongs.map((song, i) => (
              <SongCard key={song.id} song={song} queue={newSongs} index={i} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}