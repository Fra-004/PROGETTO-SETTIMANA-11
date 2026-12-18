import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import SearchResults from './pages/SearchResults'
import Favorites from './pages/Favorites'
import Artist from './pages/Artist'
import NotFound from './pages/NotFound'
import Album from './pages/Album'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<SearchResults />} />
        <Route path="preferiti" element={<Favorites />} />
        <Route path="artista/:name" element={<Artist />} />
        <Route path="album/:id" element={<Album />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}