
import { ITUNES_URL, ITUNES_LOOKUP_URL } from '../config'

// Per ingrandire le copertine che fornisce iTunes
const bigger = (url = '') => url.replace('100x100bb', '300x300bb')

// Trasforma un risultato iTunes in un oggetto Song per rendere più ffacile il riutilizzo della API
const toSong = (t) => ({
  id: t.trackId,
  title: t.trackName,
  duration: Math.round((t.trackTimeMillis ?? 0) / 1000),
  preview: t.previewUrl,
  released: t.releaseDate ?? '',
  artist: {
    id: t.artistId,
    name: t.artistName,
    picture: bigger(t.artworkUrl100),
  },
  album: {
    title: t.collectionName ?? '',
    cover: bigger(t.artworkUrl100),
  },
})

// fetch itunes
async function getJson({ url, params }, signal) {
  const res = await fetch(
    `${url}?${new URLSearchParams(params)}`,
    { signal }
  )

  if (!res.ok) {
    throw new Error(`Errore ${res.status} dal server`)
  }

  return res.json()
}



export function buildSearch(query, limit = 25) {
  return {
    url: ITUNES_URL,
    params: {
      term: query,
      media: 'music',
      entity: 'song',
      country: 'IT',
      limit,
    },
  }
}

export function parseSongs(json) {
  return (json.results ?? [])
    .filter((t) => t.previewUrl)
    .map(toSong)
}

export async function fetchSongs(query, signal) {
  return parseSongs(
    await getJson(buildSearch(query), signal)
  )
}

// Trending: Top 100 iTunes Italia

export async function fetchTrendingSections(signal) {
  // Recupera la classifica Top 100
  const response = await fetch(
    'https://itunes.apple.com/it/rss/topsongs/limit=100/json',
    { signal }
  )

  if (!response.ok) {
    throw new Error(`Errore ${response.status} dal server`)
  }

  const json = await response.json()

  
  const ids = (json.feed?.entry ?? [])
    .map((entry) => entry.id?.attributes?.['im:id'])
    .filter(Boolean)

  if (ids.length === 0) {
    throw new Error('Nessun brano trovato nella classifica')
  }

  const lookup = await getJson({
    url: ITUNES_LOOKUP_URL,
    params: {
      id: ids.join(','),
      entity: 'song',
      country: 'IT',
    },
  }, signal)


  const songsById = new Map(
    (lookup.results ?? [])
      .filter((track) => track.wrapperType === 'track')
      .map((track) => [track.trackId, track])
  )

  const songs = ids
    .map((id) => songsById.get(Number(id)))
    .filter(Boolean)
    .map(toSong)
    .filter((song) => song.preview)

  // Divide i brani in tre gruppi da 10
  return {
    'trending-1': songs.slice(0, 10),
    'trending-2': songs.slice(10, 20),
    'trending-3': songs.slice(20, 30),
  }
}


export function buildAlbums(artistName, limit = 200) {
  return {
    url: ITUNES_URL,
    params: {
      term: artistName,
      media: 'music',
      entity: 'album',
      attribute: 'artistTerm',
      country: 'IT',
      limit,
    },
  }
}

export function parseAlbums(json, artistName) {
  const wanted = artistName.toLowerCase()
  const seen = new Set()

  return (json.results ?? [])
    .filter(
      (a) =>
        a.collectionType === 'Album' &&
        a.artistName.toLowerCase().includes(wanted) &&
        !seen.has(a.collectionName) &&
        seen.add(a.collectionName)
    )
    .map((a) => ({
      id: a.collectionId,
      title: a.collectionName,
      cover: bigger(a.artworkUrl100),
      year: a.releaseDate?.slice(0, 4) ?? '',
      released: a.releaseDate ?? '',
      artistName: a.artistName,
    }))
    .toSorted((a, b) => b.released.localeCompare(a.released))
}

export async function fetchAlbums(artistName, signal, limit = 200) {
  return parseAlbums(
    await getJson(buildAlbums(artistName, limit), signal),
    artistName
  )
}


export function buildAlbumLookup(id) {
  return {
    url: ITUNES_LOOKUP_URL,
    params: {
      id,
      entity: 'song',
      country: 'IT',
    },
  }
}

export function parseAlbumLookup(json) {
  const [info, ...tracks] = json.results ?? []

  if (!info) return null

  return {
    album: {
      id: info.collectionId,
      title: info.collectionName,
      cover: bigger(info.artworkUrl100),
      year: info.releaseDate?.slice(0, 4) ?? '',
      released: info.releaseDate ?? '',
      artistName: info.artistName,
    },
    songs: tracks
      .filter(
        (t) => t.wrapperType === 'track' && t.previewUrl
      )
      .map(toSong),
  }
}


export const NEW_RELEASE_ARTISTS = [
  'Sfera Ebbasta',
  'Lazza',
  'Geolier',
  'Marracash',
  'Anna',
  'Tedua',
  'Taylor Swift',
  'The Weeknd',
  'Drake',
  'Billie Eilish',
  'Sabrina Carpenter',
  'Bad Bunny',
]

const RECENT_DAYS = 90

const newestFirst = (a, b) =>
  b.released.localeCompare(a.released)

function uniqueById(list) {
  return [...new Map(list.map((x) => [x.id, x])).values()]
}

export async function fetchNewReleases(signal) {
  const cutoff =
    Date.now() - RECENT_DAYS * 24 * 60 * 60 * 1000

  const isRecent = (x) =>
    x.released &&
    new Date(x.released).getTime() >= cutoff

  const songCalls = NEW_RELEASE_ARTISTS.map((name) =>
    getJson(buildSearch(name, 30), signal).then((json) =>
      parseSongs(json).filter((s) =>
        s.artist.name.toLowerCase().includes(name.toLowerCase())
      )
    )
  )

  const albumCalls = NEW_RELEASE_ARTISTS.map((name) =>
    getJson(buildAlbums(name, 100), signal).then((json) =>
      parseAlbums(json, name)
    )
  )

  const [songRes, albumRes] = await Promise.all([
    Promise.allSettled(songCalls),
    Promise.allSettled(albumCalls),
  ])

  const all = [...songRes, ...albumRes]

  if (all.every((r) => r.status === 'rejected')) {
    throw new Error('Impossibile contattare iTunes')
  }

  const collect = (results) =>
    uniqueById(
      results
        .filter((r) => r.status === 'fulfilled')
        .flatMap((r) => r.value)
    )
      .filter(isRecent)
      .toSorted(newestFirst)

  return {
    songs: collect(songRes),
    albums: collect(albumRes),
  }
}
