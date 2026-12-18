import { createSlice } from '@reduxjs/toolkit'

const likedSlice = createSlice({
  name: 'liked',
  initialState: { items: [], albums: [] },
  reducers: {
    // salvo il brano intero, così la pagina Preferiti non deve rifare fetch
    toggleLike(state, action) {
      const song = action.payload
      const index = state.items.findIndex((s) => s.id === song.id)
      if (index >= 0) state.items.splice(index, 1)
      else state.items.push(song)
    },
    toggleLikeAlbum(state, action) {
      const album = action.payload
      const index = state.albums.findIndex((a) => a.id === album.id)
      if (index >= 0) state.albums.splice(index, 1)
      else state.albums.push(album)
    },
    clearLiked(state) {
      state.items = []
      state.albums = []
    },
  },
})

export const { toggleLike, toggleLikeAlbum, clearLiked } = likedSlice.actions

export const selectLiked = (state) => state.liked.items
export const selectLikedAlbums = (state) => state.liked.albums
// numero totale di preferiti (brani + album): usato dal badge
export const selectLikedCount = (state) => state.liked.items.length + state.liked.albums.length
export const selectIsLiked = (id) => (state) => state.liked.items.some((s) => s.id === id)
export const selectIsAlbumLiked = (id) => (state) => state.liked.albums.some((a) => a.id === id)
export const selectLikedDuration = (state) =>
  state.liked.items.reduce((total, s) => total + s.duration, 0)

export default likedSlice.reducer