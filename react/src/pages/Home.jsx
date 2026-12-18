import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { Button } from 'react-bootstrap'
import { loadAlbumSection, loadSection } from '../store/homeSlice'
import SongCard from '../components/SongCard'
import ArtistCard from '../components/ArtistCard'
import AlbumCard from '../components/AlbumCard'
import { Loading } from '../components/Status'
import NewReleases from './NewReleases'
import { loadTrending } from '../store/homeSlice'

// ogni tab dell'header (tranne New Releases) carica tre sezioni di brani
// e, se ci sono `albumArtists`, anche gli album di quegli artisti
const CONTENT = {
  musica: {
    sections: [
      { title: 'Rock ', q: 'rock' },
      { title: 'Hip hop', q: 'hip hop' },
      { title: 'Pop ', q: 'pop' },
    ],
    albumArtists: ['rock', 'hip hop', 'pop'],
  },
  podcast: {
    sections: [
      { title: 'Podcast popolari', q: 'podcast' },
      { title: 'Storie e interviste', q: 'interview' },
      { title: 'Da ascoltare con calma', q: 'talk' },
    ],
    albumArtists: [], // i podcast non hanno album musicali
  },
  trending: {
    sections: [
      { title: 'In tendenza ora', q: 'trending-1' },
      { title: 'Hit globali', q: 'trending-2' },
      { title: 'Più ascoltati', q: 'trending-3' },
    ],
    albumArtists: [],
  },
}

function Section({ title, state, onRetry }) {
  return (
    <section className="home-section">
      <h2>{title}</h2>
      {(!state || state.status === 'loading') && <Loading />}
      {state?.status === 'failed' && (
        <div className="text-center py-4">
          <p className="mb-2">Impossibile caricare: {state.error}</p>
          <Button variant="outline-success" size="sm" onClick={onRetry}>
            Riprova
          </Button>
        </div>
      )}
      {state?.status === 'succeeded' && (
        <div className="card-grid">
          {state.items.map((song, i) => (
            <SongCard key={song.id} song={song} queue={state.items} index={i} />
          ))}
        </div>
      )}
    </section>
  )
}

function HomeSections({ content }) {
  const { sections, albumArtists } = content
  const dispatch = useDispatch()
  const loaded = useSelector((s) => s.home.sections)
  const loadedAlbums = useSelector((s) => s.home.albumSections)
  const recent = useSelector((s) => s.recent.items)


  useEffect(() => {
    const isTrending = sections.some(({ q }) =>
      q.startsWith('trending-')
    )

    if (isTrending) {
      dispatch(loadTrending())
    } else {
      sections.forEach(({ q }) => dispatch(loadSection(q)))
    }

    albumArtists.forEach((name) =>
      dispatch(loadAlbumSection(name))
    )
  }, [sections, albumArtists, dispatch])


 
  const artists = []
  const seen = new Set()
  sections.forEach(({ q }) =>
    loaded[q]?.items.forEach((song) => {
      if (!seen.has(song.artist.id)) {
        seen.add(song.artist.id)
        artists.push(song.artist)
      }
    })
  )


  const albums = albumArtists.flatMap((name) => loadedAlbums[name]?.items.slice(0, 4) ?? [])
  const albumsLoading = albumArtists.some((name) => {
    const s = loadedAlbums[name]
    return !s || s.status === 'loading'
  })

  return (
    <>
      {recent.length > 0 && (
        <section className="home-section">
          <h2>Ascoltati di recente</h2>
          <div className="card-grid">
            {recent.map((song, i) => (
              <SongCard key={song.id} song={song} queue={recent} index={i} />
            ))}
          </div>
        </section>
      )}

      {artists.length > 0 && (
        <section className="home-section">
          <h2>Artisti popolari</h2>
          <div className="card-grid">
            {artists.slice(0, 8).map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        </section>
      )}

      {albumArtists.length > 0 && (albums.length > 0 || albumsLoading) && (
        <section className="home-section">
          <h2>Album popolari</h2>
          {albums.length > 0 ? (
            <div className="card-grid">
              {albums.map((album) => (
                <AlbumCard key={album.id} album={album} />
              ))}
            </div>
          ) : (
            <Loading />
          )}
        </section>
      )}

      {sections.map(({ title, q }) => (
        <Section
          key={q}
          title={title}
          state={loaded[q]}
          onRetry={() =>
            q.startsWith('trending-')
              ? dispatch(loadTrending())
              : dispatch(loadSection(q))
          }
        />
      ))}
    </>
  )
}

export default function Home() {
  const [params] = useSearchParams()
  const sezione = params.get('sezione')

  if (sezione === 'new') return <NewReleases />
  return <HomeSections content={CONTENT[sezione] ?? CONTENT.musica} />
}