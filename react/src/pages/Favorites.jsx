import { useDispatch, useSelector } from 'react-redux'
import { Button } from 'react-bootstrap'
import {
  clearLiked,
  selectLiked,
  selectLikedAlbums,
  selectLikedDuration,
} from '../store/likedSlice'
import { playQueue } from '../store/playerSlice'
import { formatTotal } from '../utils/duration'
import SongList from '../components/SongList'
import AlbumCard from '../components/AlbumCard'

export default function Favorites() {
  const dispatch = useDispatch()
  const liked = useSelector(selectLiked)
  const albums = useSelector(selectLikedAlbums)
  const totalDuration = useSelector(selectLikedDuration)
  const isEmpty = liked.length === 0 && albums.length === 0

  return (
    <section>
      <div className="page-hero">
        <div className="hero-icon">
          <i className="bi bi-heart-fill" />
        </div>
        <div>
          <span className="muted small text-uppercase">Playlist</span>
          <h1>Preferiti</h1>
          <p className="muted m-0">
            {liked.length} {liked.length === 1 ? 'brano' : 'brani'}
            {liked.length > 0 && ` · ${formatTotal(totalDuration)}`}
            {` · ${albums.length} album`}
          </p>
        </div>
      </div>

      {isEmpty ? (
        <p className="muted">
          Non hai ancora preferiti: tocca il cuore su un brano o su un album per aggiungerlo.
        </p>
      ) : (
        <>
          <div className="d-flex gap-2 mb-3">
            {liked.length > 0 && (
              <Button
                variant="success"
                className="rounded-pill px-4"
                onClick={() => dispatch(playQueue({ queue: liked, index: 0 }))}
              >
                <i className="bi bi-play-fill" /> Riproduci tutti
              </Button>
            )}
            <Button
              variant="outline-secondary"
              className="rounded-pill"
              onClick={() => dispatch(clearLiked())}
            >
              Svuota
            </Button>
          </div>

          {liked.length > 0 && (
            <>
              <h2 className="h5 mb-3">Brani</h2>
              <SongList songs={liked} />
            </>
          )}

          {albums.length > 0 && (
            <>
              <h2 className="h5 mt-5 mb-3">Album</h2>
              <div className="card-grid">
                {albums.map((album) => (
                  <AlbumCard key={album.id} album={album} />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </section>
  )
}