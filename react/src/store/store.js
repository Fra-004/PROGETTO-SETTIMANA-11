import { configureStore } from '@reduxjs/toolkit'
import songsReducer from './songsSlice'
import homeReducer from './homeSlice'
import likedReducer from './likedSlice'
import playerReducer from './playerSlice'
import recentReducer from './recentSlice'
import { apiSlice } from './apiSlice'
import { loadState, saveState } from './storage'


function getPreloadedState() {
  const saved = loadState()
  if (!saved) return undefined
  return {
    liked: {
      items: saved.liked?.items ?? [],
      albums: saved.liked?.albums ?? [],
    },
    recent: { items: saved.recent?.items ?? [] },
  }
}

export const store = configureStore({
  reducer: {
    songs: songsReducer,
    home: homeReducer,
    liked: likedReducer,
    player: playerReducer,
    recent: recentReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  preloadedState: getPreloadedState(),
  middleware: (getDefault) => getDefault().concat(apiSlice.middleware),
})


store.subscribe(() => {
  const { liked, recent } = store.getState()
  saveState({ liked, recent })
})