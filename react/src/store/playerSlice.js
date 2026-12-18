import { createSlice } from '@reduxjs/toolkit'

const playerSlice = createSlice({
  name: 'player',
  initialState: { queue: [], index: -1, isPlaying: false, repeat: false, volume: 0.7 },
  reducers: {
    // la coda è la lista da cui è partito il brano, ad esempio nella categoria pop continua a riprodurre le altre canzoni pop
    playQueue(state, action) {
      state.queue = action.payload.queue
      state.index = action.payload.index
      state.isPlaying = true
    },
    togglePlay(state) {
      if (state.index >= 0) state.isPlaying = !state.isPlaying
    },
    setPlaying(state, action) {
      state.isPlaying = action.payload
    },
    next(state) {
      if (state.index < state.queue.length - 1) state.index += 1
      else state.isPlaying = false // fine coda
    },
    previous(state) {
      if (state.index > 0) state.index -= 1
    },
    toggleRepeat(state) {
      state.repeat = !state.repeat
    },
    setVolume(state, action) {
      state.volume = action.payload
    },
  },
})

export const { playQueue, togglePlay, setPlaying, next, previous, toggleRepeat, setVolume } =
  playerSlice.actions

export const selectCurrentSong = (state) => state.player.queue[state.player.index]

export default playerSlice.reducer
