import { createSlice } from '@reduxjs/toolkit'
import { playQueue } from './playerSlice'

const MAX_RECENT = 6

const recentSlice = createSlice({
  name: 'recent',
  initialState: { items: [] },
  reducers: {},
  
  extraReducers: (builder) => {
    builder.addCase(playQueue, (state, action) => {
      const song = action.payload.queue[action.payload.index]
      if (!song) return
      state.items = [song, ...state.items.filter((s) => s.id !== song.id)].slice(0, MAX_RECENT)
    })
  },
})

export default recentSlice.reducer
