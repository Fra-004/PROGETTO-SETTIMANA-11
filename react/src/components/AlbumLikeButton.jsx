import { useDispatch, useSelector } from 'react-redux'
import { selectIsAlbumLiked, toggleLikeAlbum } from '../store/likedSlice'

// cuore per gli album. `overlay` = pulsante tondo sulla copertina (nelle card)
export default function AlbumLikeButton({ album, overlay = false }) {
  const dispatch = useDispatch()
  const liked = useSelector(selectIsAlbumLiked(album.id))

  return (
    <button
      type="button"
      className={`${overlay ? 'album-like' : 'icon-btn like-btn'} ${liked ? 'liked' : ''}`}
      onClick={(e) => {
        e.preventDefault() // la card è un link: non deve aprire l'album
        e.stopPropagation()
        dispatch(toggleLikeAlbum(album))
      }}
      aria-label={liked ? 'Rimuovi album dai preferiti' : 'Aggiungi album ai preferiti'}
      aria-pressed={liked}
    >
      <i className={`bi ${liked ? 'bi-heart-fill' : 'bi-heart'}`} />
    </button>
  )
}