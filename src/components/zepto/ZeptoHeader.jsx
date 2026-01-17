import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useMemo, useState, useEffect } from 'react'
import { useAuth } from '../../state/authContext.jsx'
import { useCart } from '../../state/cartContext.jsx'
import LocationPicker from './LocationPicker.jsx'

const STORAGE_KEY = 'shopping.location.v1'

function readStoredLocation() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    if (typeof parsed.label !== 'string') return null
    return parsed
  } catch (e) {
    void e
    return null
  }
}

function writeStoredLocation(value) {
  try {
    if (!value) localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  } catch (e) {
    void e
  }
}

export default function ZeptoHeader() {
  const navigate = useNavigate()
  const locn = useLocation()
  const [params, setParams] = useSearchParams()
  const { user, logout } = useAuth()
  const { count } = useCart()

  const [loc, setLoc] = useState(() => readStoredLocation())
  const [openLoc, setOpenLoc] = useState(false)

  function setLocPersist(next) {
    setLoc(next)
    writeStoredLocation(next)
  }

  const q = params.get('q') || ''
  const [searchFocused, setSearchFocused] = useState(false)

  const cyclingCategories = ['Mobiles', 'Fashion', 'Cafe', 'Fresh', 'Electronics', 'Beauty']
  const [cycleIndex, setCycleIndex] = useState(0)

  useEffect(() => {
    // only run when input is empty and not focused
    if (q || searchFocused) return undefined
    const id = setInterval(() => {
      setCycleIndex((i) => (i + 1) % cyclingCategories.length)
    }, 2000)
    return () => clearInterval(id)
  }, [q, searchFocused])
  const displayLocation = useMemo(() => {
    if (!loc) return { title: 'Select Location', subtitle: '' }
    return { title: loc.label, subtitle: loc.detail || '' }
  }, [loc])

  return (
    <header className="z-header">
      <div className="container z-header__inner">
        <div className="z-left">
          <button
            className="z-quickcart"
            type="button"
            aria-label="Quick cart"
            onClick={() => navigate('/')}
          >
            <img src="/quickcart.jpg" alt="Quick cart" className="z-quickcart__img" />
            {count ? <span className="z-quickcart__badge">{count}</span> : null}
          </button>

          <button className="z-location" onClick={() => setOpenLoc(true)}>
            <div className="z-location__top">
              <span className="z-location__pin">⌁</span>
              <span className="z-location__title">{displayLocation.title}</span>
              <span className="z-location__chev">▾</span>
            </div>
            {displayLocation.subtitle ? (
              <div className="z-location__sub">{displayLocation.subtitle}</div>
            ) : null}
          </button>
        </div>

        <div className="z-search">
          <span className="z-search__icon">⌕</span>
          <input
            className="z-search__input"
            placeholder={''}
            value={q}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            onChange={(e) => {
              const next = e.target.value
              const nextParams = new URLSearchParams(params)
              if (next.trim()) nextParams.set('q', next)
              else nextParams.delete('q')
              setParams(nextParams, { replace: true })
              if (locn.pathname !== '/') navigate('/', { replace: true })
            }}
          />

          {!q && !searchFocused ? (
            <div className="z-search__overlay" aria-hidden="true">
              <span className="z-search__overlayPrefix">Search for products </span>
              <span key={cycleIndex} className="z-search__overlayText">
                "{cyclingCategories[cycleIndex]}"
              </span>
            </div>
          ) : null}
        </div>

        <div className="z-actions">
          {user?.role === 'admin' ? (
            <Link className="z-action" to="/admin" aria-label="Admin">
              <span className="z-action__icon">⚙</span>
              <span className="z-action__label">Admin</span>
            </Link>
          ) : null}

          {!user ? (
            <Link className="z-action" to="/login" aria-label="Login">
              <span className="z-action__icon">👤</span>
              <span className="z-action__label">Login</span>
            </Link>
          ) : (
            <button
              className="z-action"
              onClick={async () => {
                await logout()
                navigate('/')
              }}
              aria-label="Logout"
              title={user.email}
            >
              <span className="z-action__icon">👤</span>
              <span className="z-action__label">Logout</span>
            </button>
          )}

          <Link className="z-action" to="/cart" aria-label="Cart">
            <span className="z-action__icon">🛒</span>
            <span className="z-action__label">Cart</span>
            {count ? <span className="z-badge">{count}</span> : null}
          </Link>
        </div>
      </div>

      <LocationPicker
        open={openLoc}
        onClose={() => setOpenLoc(false)}
        value={loc}
        onChange={(v) => setLocPersist(v)}
      />
    </header>
  )
}
