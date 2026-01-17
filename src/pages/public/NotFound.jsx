import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container" style={{ padding: '50px 0 70px' }}>
      <div className="card pad">
        <div className="h1">404</div>
        <div style={{ height: 6 }} />
        <div className="p">This page doesn’t exist.</div>
        <div style={{ height: 14 }} />
        <Link className="btn" to="/">
          Go to shop
        </Link>
      </div>
    </div>
  )
}
