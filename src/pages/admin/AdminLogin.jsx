import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../state/authContext.jsx'

export default function AdminLogin() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/admin'

  const { login, logout } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  return (
    <div className="container" style={{ padding: '30px 0 60px' }}>
      <div className="card pad" style={{ maxWidth: 560, margin: '0 auto' }}>
        <div className="h1">Admin sign in</div>
        <div style={{ height: 8 }} />
        <div className="p">Use an admin account to access the admin panel.</div>

        <div style={{ height: 16 }} />

        <div className="grid" style={{ gap: 10 }}>
          <label>
            <div className="p" style={{ fontSize: 13 }}>Email</div>
            <div style={{ height: 6 }} />
            <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>

          <label>
            <div className="p" style={{ fontSize: 13 }}>Password</div>
            <div style={{ height: 6 }} />
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {error ? <div className="badge danger">{error}</div> : null}

          <button
            className="btn primary"
            onClick={async () => {
              setError('')
              try {
                const u = await login(email.trim(), password)
                if (u?.role !== 'admin') {
                  await logout()
                  setError('This account is not an admin')
                  return
                }
                navigate(from, { replace: true })
              } catch (e) {
                setError(e?.message || 'Login failed')
              }
            }}
          >
            Sign in (Admin)
          </button>

          <div className="p" style={{ fontSize: 13 }}>
            <Link to="/" style={{ textDecoration: 'underline' }}>
              Back to shop
            </Link>
            {' '}•{' '}
            <Link to="/login" style={{ textDecoration: 'underline' }}>
              Customer login
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
