import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import MobileBar from './MobileBar'
import Header from './Header'
import SearchBar from './SearchBar'
import Player from './Player'

export default function Layout() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <MobileBar />
        <Header />
        <div className="content">
          <SearchBar />
          <Outlet />
        </div>
      </main>
      <Player />
    </div>
  )
}
