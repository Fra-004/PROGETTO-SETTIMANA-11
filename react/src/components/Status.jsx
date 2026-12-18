import { Alert, Spinner } from 'react-bootstrap'

export function Loading() {
  return (
    <div className="text-center py-5">
      <Spinner animation="border" variant="success" role="status">
        <span className="visually-hidden">Caricamento…</span>
      </Spinner>
    </div>
  )
}

export function ErrorBox({ message }) {
  return <Alert variant="danger">Qualcosa è andato storto: {message}</Alert>
}
