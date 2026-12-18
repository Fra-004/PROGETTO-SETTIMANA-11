import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchSongs } from '../api/itunes'


export const searchSongs = createAsyncThunk('songs/search', (query, { signal }) =>
  fetchSongs(query, signal)
)

const songsSlice = createSlice({
  name: 'songs',
  initialState: { items: [], status: 'idle', error: null, query: '' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(searchSongs.pending, (state, action) => {
        state.status = 'loading'
        state.error = null
        state.query = action.meta.arg
      })
      .addCase(searchSongs.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(searchSongs.rejected, (state, action) => {
        if (action.meta.aborted) return 
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export default songsSlice.reducer
