import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../state/authContext.jsx'

export default function RequireAuth({ children }) {
  const location = useLocation()
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="card pad" style={{ maxWidth: 560, margin: '30px auto' }}>
        <div className="h2">Loading…</div>
        <div className="p">Checking your session.</div>
      </div>
    )
  }

  if (!user) {
    const loginPath = location.pathname.startsWith('/admin') ? '/admin/login' : '/login'
    return <Navigate to={loginPath} replace state={{ from: location.pathname }} />
  }

  return children
}
