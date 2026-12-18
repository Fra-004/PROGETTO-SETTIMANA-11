
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import {
  fetchAlbums,
  fetchNewReleases,
  fetchSongs,
  fetchTrendingSections,
} from '../api/itunes'

// Chiavi delle tre sezioni Trending
const TRENDING_KEYS = [
  'trending-1',
  'trending-2',
  'trending-3',
]



export const loadSection = createAsyncThunk(
  'home/loadSection',
  async (query, { signal }) =>
    (await fetchSongs(query, signal)).slice(0, 8),
  {
    condition: (query, { getState }) => {
      const section = getState().home.sections[query]

      return !section || section.status === 'failed'
    },
  }
)



export const loadTrending = createAsyncThunk(
  'home/loadTrending',
  async (_arg, { signal }) => fetchTrendingSections(signal),
  {
    condition: (_arg, { getState }) => {
      const sections = getState().home.sections

      // Carica i Trending solo se non sono già caricati
      // o se il caricamento precedente è fallito
      return TRENDING_KEYS.some((key) => {
        const section = sections[key]

        return !section || section.status === 'failed'
      })
    },
  }
)

//Caricamento album di un artista 

export const loadAlbumSection = createAsyncThunk(
  'home/loadAlbumSection',
  async (artistName, { signal }) =>
    (await fetchAlbums(artistName, signal, 50)).slice(0, 6),
  {
    condition: (artistName, { getState }) => {
      const section = getState().home.albumSections[artistName]

      return !section || section.status === 'failed'
    },
  }
)

//  New Releases 

export const loadNewReleases = createAsyncThunk(
  'home/loadNewReleases',
  (_arg, { signal }) => fetchNewReleases(signal),
  {
    condition: (_arg, { getState }) =>
      getState().home.newReleases.status !== 'loading' &&
      getState().home.newReleases.status !== 'succeeded',
  }
)

// Slice 

const homeSlice = createSlice({
  name: 'home',

  initialState: {
    sections: {},
    albumSections: {},
    newReleases: {
      status: 'idle',
      songs: [],
      albums: [],
      error: null,
    },
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      
      .addCase(loadSection.pending, (state, action) => {
        state.sections[action.meta.arg] = {
          status: 'loading',
          items: [],
          error: null,
        }
      })

      .addCase(loadSection.fulfilled, (state, action) => {
        state.sections[action.meta.arg] = {
          status: 'succeeded',
          items: action.payload,
          error: null,
        }
      })

      .addCase(loadSection.rejected, (state, action) => {
        state.sections[action.meta.arg] = {
          status: 'failed',
          items: [],
          error: action.error.message,
        }
      })

      
      .addCase(loadTrending.pending, (state) => {
        TRENDING_KEYS.forEach((key) => {
          state.sections[key] = {
            status: 'loading',
            items: [],
            error: null,
          }
        })
      })

      .addCase(loadTrending.fulfilled, (state, action) => {
        TRENDING_KEYS.forEach((key) => {
          state.sections[key] = {
            status: 'succeeded',
            items: action.payload[key] ?? [],
            error: null,
          }
        })
      })

      .addCase(loadTrending.rejected, (state, action) => {
        TRENDING_KEYS.forEach((key) => {
          state.sections[key] = {
            status: 'failed',
            items: [],
            error: action.error.message,
          }
        })
      })

      
      .addCase(loadAlbumSection.pending, (state, action) => {
        state.albumSections[action.meta.arg] = {
          status: 'loading',
          items: [],
          error: null,
        }
      })

      .addCase(loadAlbumSection.fulfilled, (state, action) => {
        state.albumSections[action.meta.arg] = {
          status: 'succeeded',
          items: action.payload,
          error: null,
        }
      })

      .addCase(loadAlbumSection.rejected, (state, action) => {
        state.albumSections[action.meta.arg] = {
          status: 'failed',
          items: [],
          error: action.error.message,
        }
      })

      
      .addCase(loadNewReleases.pending, (state) => {
        state.newReleases.status = 'loading'
        state.newReleases.error = null
      })

      .addCase(loadNewReleases.fulfilled, (state, action) => {
        state.newReleases = {
          status: 'succeeded',
          ...action.payload,
          error: null,
        }
      })

      .addCase(loadNewReleases.rejected, (state, action) => {
        state.newReleases.status = 'failed'
        state.newReleases.error = action.error.message
      })
  },
})

export default homeSlice.reducer
