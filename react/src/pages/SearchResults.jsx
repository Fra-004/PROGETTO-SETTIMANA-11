import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { Form } from 'react-bootstrap'
import { searchSongs } from '../store/songsSlice'
import SongList from '../components/SongList'
import ArtistCard from '../components/ArtistCard'
import { ErrorBox, Loading } from '../components/Status'

export default function SearchResults() {
  const dispatch = useDispatch()
  const [params] = useSearchParams()
  const q = params.get('q')?.trim() ?? ''
  const { items, status, error } = useSelector((s) => s.songs)
  const [sort, setSort] = useState('relevance')

  useEffect(() => {
    if (!q) return
    const request = dispatch(searchSongs(q))
    return () => request.abort() // annulla la ricerca precedente
  }, [q, dispatch])
  
//ordinamento delle canzoni in base a titolo o durata
  const sorted =
    sort === 'title'
      ? items.toSorted((a, b) => a.title.localeCompare(b.title))
      : sort === 'duration'
        ? items.toSorted((a, b) => a.duration - b.duration)
        : items

  // artisti il cui nome contiene la ricerca (senza doppioni), mostrati sopra i brani
  const artists = []
  const seen = new Set()
  items.forEach(({ artist }) => {
    if (!seen.has(artist.name) && artist.name.toLowerCase().includes(q.toLowerCase())) {
      seen.add(artist.name)
      artists.push(artist)
    }
  })

  if (!q) return <p className="muted">Scrivi qualcosa nella barra di ricerca.</p>

  return (
    <section>
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <h2 className="m-0">Risultati per “{q}”</h2>
        <Form.Select
          size="sm"
          className="sort-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Ordina risultati"
        >
          <option value="relevance">Rilevanza</option>
          <option value="title">Titolo</option>
          <option value="duration">Durata</option>
        </Form.Select>
      </div>

      {status === 'loading' && <Loading />}
      {status === 'failed' && <ErrorBox message={error} />}
      {status === 'succeeded' && artists.length > 0 && (
        <div className="mb-4">
          <h3 className="h5 mb-3">Artisti</h3>
          <div className="card-grid">
            {artists.slice(0, 4).map((artist) => (
              <ArtistCard key={artist.name} artist={artist} />
            ))}
          </div>
        </div>
      )}
      {status === 'succeeded' &&
        (sorted.length ? (
          <>
            <h3 className="h5 mb-3">Brani</h3>
            <SongList songs={sorted} />
          </>
        ) : (
          <p className="muted">Nessun risultato.</p>
        ))}
    </section>
  )
}