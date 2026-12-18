import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 className="display-1 fw-bold">404</h1>
      <p className="muted">Questa pagina non esiste.</p>
      <Link to="/" className="btn btn-success rounded-pill px-4">
        Torna alla home
      </Link>
    </div>
  )
}
