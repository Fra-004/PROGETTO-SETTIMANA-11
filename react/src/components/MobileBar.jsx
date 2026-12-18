import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Badge } from 'react-bootstrap'
import Logo from './Logo'
import { selectLikedCount } from '../store/likedSlice'

// Sotto i 936px la sidebar sparisce e compare questa barra
export default function MobileBar() {
  const likedCount = useSelector(selectLikedCount)

  return (
    <div className="mobile-bar">
      <Logo />
      <nav className="d-flex gap-3 ms-auto">
        <NavLink to="/" end className="side-link">
          <i className="bi bi-house-door-fill" />
          Home
        </NavLink>
        <NavLink to="/preferiti" className="side-link">
          <i className="bi bi-heart-fill" />
          Preferiti
          {likedCount > 0 && (
            <Badge pill bg="success">
              {likedCount}
            </Badge>
          )}
        </NavLink>
      </nav>
    </div>
  )
}
