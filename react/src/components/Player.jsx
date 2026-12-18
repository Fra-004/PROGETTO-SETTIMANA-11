import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  next,
  previous,
  selectCurrentSong,
  setPlaying,
  setVolume,
  togglePlay,
  toggleRepeat,
} from '../store/playerSlice'
import { formatDuration } from '../utils/duration'
import ArtistLink from './ArtistLink'
import LikeButton from './LikeButton'

export default function Player() {
  const dispatch = useDispatch()
  const song = useSelector(selectCurrentSong)
  const { index, queue, isPlaying, repeat, volume } = useSelector((s) => s.player)
  const audioRef = useRef(null)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)

  // play/pausa e cambio brano
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !song) return
    if (isPlaying) {
      audio.play().catch(() => dispatch(setPlaying(false)))
    } else {
      audio.pause()
    }
  }, [song?.id, isPlaying, dispatch])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume, song?.id])

  if (!song) return null

  const handleEnded = () => {
    const audio = audioRef.current
    if (repeat) {
      audio.currentTime = 0
      audio.play()
    } else {
      dispatch(next()) 
    }
  }

  const seek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    audioRef.current.currentTime = ratio * (audioRef.current.duration || 0)
  }

  const progress = duration ? (time / duration) * 100 : 0

  return (
    <footer className="player">
      <audio
        ref={audioRef}
        src={song.preview}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={handleEnded}
      />

      <div className="player-song">
        <img src={song.album.cover} alt="" />
        <div className="min-w-0">
          <div className="row-title">{song.title}</div>
          <ArtistLink name={song.artist.name} className="row-sub" />
        </div>
        <LikeButton song={song} />
      </div>

      <div className="player-center">
        <div className="player-controls">
          <button
            type="button"
            className="icon-btn"
            onClick={() => dispatch(previous())}
            disabled={index <= 0}
            aria-label="Precedente"
          >
            <i className="bi bi-skip-start-fill" />
          </button>
          <button
            type="button"
            className="play-btn"
            onClick={() => dispatch(togglePlay())}
            aria-label={isPlaying ? 'Pausa' : 'Riproduci'}
          >
            <i className={`bi ${isPlaying ? 'bi-pause-fill' : 'bi-play-fill'}`} />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => dispatch(next())}
            disabled={index >= queue.length - 1}
            aria-label="Successivo"
          >
            <i className="bi bi-skip-end-fill" />
          </button>
          <button
            type="button"
            className={`icon-btn ${repeat ? 'active' : ''}`}
            onClick={() => dispatch(toggleRepeat())}
            aria-label="Ripeti"
            aria-pressed={repeat}
          >
            <i className="bi bi-repeat" />
          </button>
        </div>
        <div className="player-progress">
          <span>{formatDuration(time)}</span>
          <div className="bar" onClick={seek}>
            <div className="bar-fill" style={{ width: `${progress}%` }} />
          </div>
          <span>{formatDuration(duration)}</span>
        </div>
      </div>

      <div className="player-volume d-none d-md-flex">
        <i className="bi bi-volume-up-fill" />
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => dispatch(setVolume(Number(e.target.value)))}
          aria-label="Volume"
        />
      </div>
    </footer>
  )
}
