import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { apiFetch } from '../../api/http.js'

export default function ResetPassword() {
  const location = useLocation()
  const navigate = useNavigate()

  const token = useMemo(() => {
    const params = new URLSearchParams(location.search)
    return params.get('token') || ''
  }, [location.search])

  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  return (
    <div className="container" style={{ padding: '30px 0 60px' }}>
      <div className="card pad" style={{ maxWidth: 520 }}>
        <div className="h1">Reset password</div>
        <div style={{ height: 8 }} />
        <div className="p">Choose a new password for your account.</div>

        <div style={{ height: 16 }} />

        {!token ? (
          <div className="badge danger">Missing reset token. Use the link from “Forgot password”.</div>
        ) : null}

        <div style={{ height: 10 }} />

        <div className="grid" style={{ gap: 10 }}>
          <label>
            <div className="p" style={{ fontSize: 13 }}>New password</div>
            <div style={{ height: 6 }} />
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="min 6 characters"
            />
          </label>

          <label>
            <div className="p" style={{ fontSize: 13 }}>Confirm password</div>
            <div style={{ height: 6 }} />
            <input
              className="input"
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </label>

          {error ? <div className="badge danger">{error}</div> : null}
          {done ? <div className="badge">Password updated. You can sign in now.</div> : null}

          <button
            className="btn primary"
            disabled={loading || !token}
            onClick={async () => {
              setError('')
              setDone(false)

              if (password !== confirm) {
                setError('Passwords do not match')
                return
              }

              setLoading(true)
              try {
                await apiFetch('/api/auth/reset-password', {
                  method: 'POST',
                  body: JSON.stringify({ token, password }),
                })
                setDone(true)
                setTimeout(() => navigate('/login', { replace: true }), 600)
              } catch (e) {
                setError(e?.message || 'Reset failed')
              } finally {
                setLoading(false)
              }
            }}
          >
            Update password
          </button>

          <div className="p" style={{ fontSize: 13 }}>
            Back to{' '}
            <Link to="/login" style={{ textDecoration: 'underline' }}>
              sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
