import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../state/authContext.jsx'

export default function RequireRole({ role, children }) {
  const location = useLocation()
  const { user, loading } = useAuth()
  if (loading) return null
  if (!user) {
    const loginPath = location.pathname.startsWith('/admin') ? '/admin/login' : '/login'
    return <Navigate to={loginPath} replace state={{ from: location.pathname }} />
  }
  if (user.role !== role) {
    const loginPath = location.pathname.startsWith('/admin') ? '/admin/login' : '/login'
    return <Navigate to={loginPath} replace state={{ from: location.pathname, reason: 'role' }} />
  }
  return children
}
