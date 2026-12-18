import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import {
  buildAlbumLookup,
  buildAlbums,
  buildSearch,
  parseAlbumLookup,
  parseAlbums,
  parseSongs,
} from '../api/itunes'

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery(),
  endpoints: (builder) => ({
    getArtistSongs: builder.query({
      query: (name) => buildSearch(name),
      transformResponse: (response, _meta, name) => {
        const songs = parseSongs(response)
        const own = songs.filter((s) => s.artist.name.toLowerCase() === name.toLowerCase())
        return own.length ? own : songs
      },
    }),
    getArtistAlbums: builder.query({
      query: (name) => buildAlbums(name),
      transformResponse: (response, _meta, name) => parseAlbums(response, name),
    }),
    getAlbum: builder.query({
      query: (id) => buildAlbumLookup(id),
      transformResponse: (response) => parseAlbumLookup(response),
    }),
  }),
})

export const { useGetArtistSongsQuery, useGetArtistAlbumsQuery, useGetAlbumQuery } = apiSlice