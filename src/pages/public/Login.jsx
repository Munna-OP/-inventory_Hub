import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../state/authContext.jsx'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/'

  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  return (
    <div className="container" style={{ padding: '30px 0 60px' }}>
      <div className="grid" style={{ gridTemplateColumns: '1fr', gap: 18, alignItems: 'start' }}>
        <div className="card pad">
          <div className="h1">Sign in</div>
          <div style={{ height: 8 }} />
          <div className="p">Login uses MongoDB-backed accounts (cookie session).</div>

          <div style={{ height: 16 }} />

          <div className="grid" style={{ gap: 10 }}>
            <label>
              <div className="p" style={{ fontSize: 13 }}>
                Email
              </div>
              <div style={{ height: 6 }} />
              <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>

            <label>
              <div className="p" style={{ fontSize: 13 }}>
                Password
              </div>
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
                  await login(email.trim(), password)
                  navigate(from, { replace: true })
                } catch (e) {
                  setError(e?.message || 'Login failed')
                }
              }}
            >
              Login
            </button>

            <div className="p" style={{ fontSize: 13 }}>
              <Link to="/forgot-password" style={{ textDecoration: 'underline' }}>
                Forgot password?
              </Link>
            </div>

            <div className="p" style={{ fontSize: 13 }}>
                New here?{' '}
                <Link to="/signup" style={{ textDecoration: 'underline' }}>
                  Create an account
                </Link>
                {' '}• Back to{' '}
                <Link to="/" style={{ textDecoration: 'underline' }}>
                  shop
                </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px){
          .container > .grid{ grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
