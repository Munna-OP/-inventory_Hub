import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import EmptyState from '../../components/ui/EmptyState.jsx'
import { useAuth } from '../../state/authContext.jsx'
import { useCart } from '../../state/cartContext.jsx'
import { useProducts } from '../../state/productsContext.jsx'
import { placeOrder } from '../../state/ordersApi.js'
import { money } from '../../state/storage.js'

export default function Checkout() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { items, clear } = useCart()
  const { publicProducts } = useProducts()

  const [fullName, setFullName] = useState(user?.name || '')
  const [phone, setPhone] = useState('')
  const [line1, setLine1] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [pincode, setPincode] = useState('')
  const [error, setError] = useState('')

  const summary = useMemo(() => {
    const lines = items
      .map((i) => {
        const p = publicProducts.find((x) => String(x._id || x.id) === String(i.productId))
        if (!p) return null
        return {
          productId: String(p._id || p.id),
          name: p.name,
          qty: i.qty,
          price: p.price,
          subtotal: Number(p.price || 0) * Number(i.qty || 0),
        }
      })
      .filter(Boolean)
    const total = lines.reduce((sum, l) => sum + l.subtotal, 0)
    return { lines, total }
  }, [items, publicProducts])

  if (summary.lines.length === 0) {
    return (
      <EmptyState
        title="Nothing to checkout"
        subtitle="Your cart is empty."
        action={
          <Link className="btn primary" to="/">
            Go shopping
          </Link>
        }
      />
    )
  }

  return (
    <div className="grid" style={{ gridTemplateColumns: '1.2fr .8fr', gap: 16, alignItems: 'start' }}>
      <div className="card pad">
        <div className="h1">Checkout</div>
        <div style={{ height: 8 }} />
        <div className="p">Enter delivery address and place your order.</div>

        <div style={{ height: 16 }} />

        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <label>
            <div className="p" style={{ fontSize: 13 }}>
              Full name
            </div>
            <div style={{ height: 6 }} />
            <input className="input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </label>

          <label>
            <div className="p" style={{ fontSize: 13 }}>
              Phone
            </div>
            <div style={{ height: 6 }} />
            <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </label>

          <label style={{ gridColumn: '1 / -1' }}>
            <div className="p" style={{ fontSize: 13 }}>
              Address line
            </div>
            <div style={{ height: 6 }} />
            <input className="input" value={line1} onChange={(e) => setLine1(e.target.value)} />
          </label>

          <label>
            <div className="p" style={{ fontSize: 13 }}>
              City
            </div>
            <div style={{ height: 6 }} />
            <input className="input" value={city} onChange={(e) => setCity(e.target.value)} />
          </label>

          <label>
            <div className="p" style={{ fontSize: 13 }}>
              State
            </div>
            <div style={{ height: 6 }} />
            <input className="input" value={state} onChange={(e) => setState(e.target.value)} />
          </label>

          <label>
            <div className="p" style={{ fontSize: 13 }}>
              Pincode
            </div>
            <div style={{ height: 6 }} />
            <input className="input" value={pincode} onChange={(e) => setPincode(e.target.value)} />
          </label>

          <div />
        </div>

        {error ? (
          <>
            <div style={{ height: 12 }} />
            <div className="badge danger">{error}</div>
          </>
        ) : null}

        <div style={{ height: 14 }} />

        <div className="row spread" style={{ flexWrap: 'wrap' }}>
          <Link className="btn" to="/cart">
            Back to cart
          </Link>
          <button
            className="btn primary"
            onClick={async () => {
              setError('')
              const address = {
                fullName: fullName.trim(),
                phone: phone.trim(),
                line1: line1.trim(),
                city: city.trim(),
                state: state.trim(),
                pincode: pincode.trim(),
              }

              if (!address.fullName || !address.phone || !address.line1 || !address.city || !address.state || !address.pincode) {
                setError('Please fill all fields')
                return
              }

              try {
                await placeOrder(address)
                await clear()
                navigate('/orders', { replace: true })
              } catch (e) {
                setError(e?.message || 'Order failed')
              }
            }}
          >
            Place order
          </button>
        </div>
      </div>

      <div className="card pad">
        <div className="h2">Order summary</div>
        <div style={{ height: 12 }} />
        <div className="grid" style={{ gap: 10 }}>
          {summary.lines.map((l) => (
            <div key={l.productId} className="row spread" style={{ alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontWeight: 800 }}>{l.name}</div>
                <div className="p" style={{ fontSize: 12 }}>
                  Qty: {l.qty}
                </div>
              </div>
              <div style={{ fontWeight: 900 }}>{money(l.subtotal)}</div>
            </div>
          ))}
          <div style={{ height: 1, background: 'rgba(255,255,255,0.10)' }} />
          <div className="row spread">
            <div className="p">Total</div>
            <div style={{ fontSize: 18, fontWeight: 900 }}>{money(summary.total)}</div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px){
          .grid{ grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
