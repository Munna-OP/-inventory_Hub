import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiFetch } from '../../api/http.js'
import { useAuth } from '../../state/authContext.jsx'

export default function Signup() {
  const navigate = useNavigate()
  const { refresh } = useAuth()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  return (
    <div className="container" style={{ padding: '30px 0 60px' }}>
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 18, alignItems: 'start' }}>
        <div className="card pad">
          <div className="h1">Create account</div>
          <div style={{ height: 8 }} />
          <div className="p">Sign up to place orders and track delivery.</div>

          <div style={{ height: 16 }} />

          <div className="grid" style={{ gap: 10 }}>
            <label>
              <div className="p" style={{ fontSize: 13 }}>Full name</div>
              <div style={{ height: 6 }} />
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
            </label>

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
                placeholder="min 6 characters"
              />
            </label>

            {error ? <div className="badge danger">{error}</div> : null}

            <button
              className="btn primary"
              disabled={loading}
              onClick={async () => {
                setError('')
                setLoading(true)
                try {
                  await apiFetch('/api/auth/signup', {
                    method: 'POST',
                    body: JSON.stringify({
                      name: name.trim(),
                      email: email.trim(),
                      password,
                    }),
                  })
                  await refresh()
                  navigate('/', { replace: true })
                } catch (e) {
                  setError(e?.message || 'Signup failed')
                } finally {
                  setLoading(false)
                }
              }}
            >
              Create account
            </button>

            <div className="p" style={{ fontSize: 13 }}>
              Already have an account?{' '}
              <Link to="/login" style={{ textDecoration: 'underline' }}>
                Sign in
              </Link>
            </div>
          </div>
        </div>

        <div className="card pad">
          <div className="h2">Why sign up?</div>
          <div style={{ height: 10 }} />
          <div className="grid" style={{ gap: 10 }}>
            <div className="badge">Order history</div>
            <div className="badge">Saved cart</div>
            <div className="badge">Admin panel (admins only)</div>
          </div>
          <div style={{ height: 14 }} />
          <div className="p" style={{ fontSize: 13 }}>Accounts are stored in MongoDB.</div>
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
