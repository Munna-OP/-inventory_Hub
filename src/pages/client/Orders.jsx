import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../../components/ui/EmptyState.jsx'
import { useAuth } from '../../state/authContext.jsx'
import { fetchMyOrders } from '../../state/ordersApi.js'
import { money } from '../../state/storage.js'
import useStorageSignal from '../../hooks/useStorageSignal.js'

export default function Orders() {
  const { user } = useAuth()
  const tick = useStorageSignal((t) => t === 'orders')
  const [ordersRaw, setOrdersRaw] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)
    fetchMyOrders()
      .then((o) => {
        if (active) setOrdersRaw(o)
      })
      .catch(() => {
        if (active) setOrdersRaw([])
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [tick, user?.id, user?._id])

  const orders = useMemo(() => {
    return ordersRaw
  }, [ordersRaw])

  if (!loading && orders.length === 0) {
    return (
      <EmptyState
        title="No orders yet"
        subtitle="Place your first order to see it here."
        action={
          <Link className="btn primary" to="/">
            Browse products
          </Link>
        }
      />
    )
  }

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="card pad row spread" style={{ flexWrap: 'wrap' }}>
        <div>
          <div className="h1">Orders</div>
          <div className="p">Your recent purchases.</div>
        </div>
        <Link className="btn" to="/">
          Continue shopping
        </Link>
      </div>

      <div className="grid" style={{ gap: 12 }}>
        {loading ? (
          <div className="card pad">
            <div className="h2">Loading orders…</div>
            <div className="p">Fetching your order history.</div>
          </div>
        ) : null}
        {orders.map((o) => (
          <div key={o._id || o.id} className="card pad">
            <div className="row spread" style={{ flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontWeight: 900 }}>
                  Order #{String(o._id || o.id).slice(-6).toUpperCase()}
                </div>
                <div className="p" style={{ fontSize: 13 }}>
                  Placed {new Date(o.placedAt).toLocaleString()} • {o.lines.length} item(s)
                </div>
              </div>
              <div className="row" style={{ gap: 10 }}>
                <span className="badge ok">{o.status}</span>
                <div style={{ fontWeight: 900 }}>{money(o.total)}</div>
              </div>
            </div>

            <div style={{ height: 12 }} />

            <div className="grid" style={{ gap: 8 }}>
              {o.lines.map((l) => (
                <div key={l.productId} className="row spread">
                  <div className="p">
                    {l.name} <span className="kbd">x{l.qty}</span>
                  </div>
                  <div style={{ fontWeight: 800 }}>{money(Number(l.price || 0) * Number(l.qty || 0))}</div>
                </div>
              ))}
            </div>

            <div style={{ height: 12 }} />
            <div className="p" style={{ fontSize: 13 }}>
              Ship to: {o.address.fullName}, {o.address.line1}, {o.address.city} {o.address.pincode}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
