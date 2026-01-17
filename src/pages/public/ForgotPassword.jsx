import { useState } from 'react'
import { Link } from 'react-router-dom'
import { apiFetch } from '../../api/http.js'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [resetUrl, setResetUrl] = useState('')

  return (
    <div className="container" style={{ padding: '30px 0 60px' }}>
      <div className="card pad" style={{ maxWidth: 520 }}>
        <div className="h1">Forgot password</div>
        <div style={{ height: 8 }} />
        <div className="p">Enter your email to generate a reset link.</div>

        <div style={{ height: 16 }} />

        <div className="grid" style={{ gap: 10 }}>
          <label>
            <div className="p" style={{ fontSize: 13 }}>Email</div>
            <div style={{ height: 6 }} />
            <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>

          {error ? <div className="badge danger">{error}</div> : null}
          {done ? <div className="badge">If the account exists, a reset link is available.</div> : null}

          {resetUrl ? (
            <div className="card" style={{ padding: 12 }}>
              <div className="p" style={{ fontSize: 13, marginBottom: 6 }}>
                Dev reset link:
              </div>
              <Link to={resetUrl} style={{ textDecoration: 'underline', wordBreak: 'break-all' }}>
                {resetUrl}
              </Link>
            </div>
          ) : null}

          <button
            className="btn primary"
            disabled={loading}
            onClick={async () => {
              setError('')
              setDone(false)
              setResetUrl('')
              setLoading(true)
              try {
                const data = await apiFetch('/api/auth/forgot-password', {
                  method: 'POST',
                  body: JSON.stringify({ email: email.trim() }),
                })
                setDone(true)
                if (data?.resetUrl) setResetUrl(data.resetUrl)
              } catch (e) {
                setError(e?.message || 'Request failed')
              } finally {
                setLoading(false)
              }
            }}
          >
            Send reset link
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
