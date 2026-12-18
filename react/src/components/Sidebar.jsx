import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Badge } from 'react-bootstrap'
import Logo from './Logo'
import { selectLikedCount } from '../store/likedSlice'

export default function Sidebar() {
  const likedCount = useSelector(selectLikedCount)

  return (
    <aside className="sidebar">
      <Logo />
      <nav className="side-nav">
        <NavLink to="/" end className="side-link">
          <i className="bi bi-house-door-fill" />
          Home
        </NavLink>
        <NavLink to="/preferiti" className="side-link">
          <i className="bi bi-heart-fill" />
          Preferiti
          {likedCount > 0 && (
            <Badge pill bg="success" className="ms-auto">
              {likedCount}
            </Badge>
          )}
        </NavLink>
      </nav>
    </aside>
  )
}
