import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import EmptyState from '../../components/ui/EmptyState.jsx'
import { useCart } from '../../state/cartContext.jsx'
import { useProducts } from '../../state/productsContext.jsx'
import { clampInt, money } from '../../state/storage.js'

export default function Cart() {
  const navigate = useNavigate()
  const [tick, setTick] = useState(0)
  const { items, updateQty, remove } = useCart()
  const { publicProducts } = useProducts()

  const view = useMemo(() => {
    const lines = items
      .map((i) => {
        const p = publicProducts.find((x) => String(x._id || x.id) === String(i.productId))
        if (!p) return null
        return {
          productId: String(p._id || p.id),
          name: p.name,
          sku: p.sku,
          imageUrl: p.imageUrl,
          price: p.price,
          stock: p.stock,
          active: p.active,
          qty: i.qty,
          subtotal: Number(p.price || 0) * Number(i.qty || 0),
        }
      })
      .filter(Boolean)

    const total = lines.reduce((sum, l) => sum + l.subtotal, 0)
    return { lines, total }
  }, [items, publicProducts])

  if (view.lines.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        subtitle="Browse products and add items to your cart."
        action={
          <Link className="btn primary" to="/">
            Start shopping
          </Link>
        }
      />
    )
  }

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="card pad row spread" style={{ flexWrap: 'wrap' }}>
        <div>
          <div className="h1">Cart</div>
          <div className="p">Review quantities before checkout.</div>
        </div>
        <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
          <div className="badge">Total: <strong style={{ color: 'white' }}>{money(view.total)}</strong></div>
          <button className="btn primary" onClick={() => navigate('/checkout')}>
            Checkout
          </button>
        </div>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {view.lines.map((l) => {
              const maxQty = Math.max(1, Math.floor(Number(l.stock || 0)))
              return (
                <tr key={l.productId}>
                  <td>
                    <div className="row" style={{ gap: 12 }}>
                      <div
                        className="card"
                        style={{
                          width: 56,
                          height: 42,
                          borderRadius: 12,
                          overflow: 'hidden',
                          border: '1px solid rgba(255,255,255,0.10)',
                        }}
                      >
                        <div
                          style={{
                            width: '100%',
                            height: '100%',
                            backgroundImage: `url(${l.imageUrl || ''})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                          }}
                        />
                      </div>
                      <div>
                        <div style={{ fontWeight: 800 }}>{l.name}</div>
                        <div className="p" style={{ fontSize: 12 }}>
                          {l.sku}
                        </div>
                        {Number(l.stock || 0) <= 0 ? (
                          <div className="p" style={{ marginTop: 4 }}>
                            <span className="badge danger">Out of stock</span>
                          </div>
                        ) : Number(l.stock || 0) <= 10 ? (
                          <div className="p" style={{ marginTop: 4 }}>
                            <span className="badge warn">Low stock ({l.stock})</span>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </td>
                  <td style={{ fontWeight: 800 }}>{money(l.price)}</td>
                  <td>
                    <input
                      className="input"
                      style={{ width: 96 }}
                      type="number"
                      min={1}
                      max={maxQty}
                      value={l.qty}
                      onChange={async (e) => {
                        await updateQty(l.productId, clampInt(e.target.value, 1, maxQty))
                        setTick((t) => t + 1)
                      }}
                    />
                  </td>
                  <td style={{ fontWeight: 900 }}>{money(l.subtotal)}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      className="btn small danger"
                      onClick={async () => {
                        await remove(l.productId)
                        setTick((t) => t + 1)
                      }}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="row spread" style={{ flexWrap: 'wrap' }}>
        <Link className="btn" to="/">
          Continue shopping
        </Link>
        <button className="btn primary" onClick={() => navigate('/checkout')}>
          Proceed to checkout
        </button>
      </div>
    </div>
  )
}
