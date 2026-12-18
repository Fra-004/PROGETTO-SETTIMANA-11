import { useDispatch, useSelector } from 'react-redux'
import { selectIsLiked, toggleLike } from '../store/likedSlice'

export default function LikeButton({ song }) {
  const dispatch = useDispatch()
  const liked = useSelector(selectIsLiked(song.id))

  return (
    <button
      type="button"
      className={`icon-btn like-btn ${liked ? 'liked' : ''}`}
      onClick={(e) => {
        e.stopPropagation()
        dispatch(toggleLike(song))
      }}
      aria-label={liked ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
      aria-pressed={liked}
    >
      <i className={`bi ${liked ? 'bi-heart-fill' : 'bi-heart'}`} />
    </button>
  )
}
