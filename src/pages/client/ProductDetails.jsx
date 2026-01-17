import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useCart } from '../../state/cartContext.jsx'
import { useProducts } from '../../state/productsContext.jsx'
import { apiFetch } from '../../api/http.js'
import { clampInt, money } from '../../state/storage.js'
import EmptyState from '../../components/ui/EmptyState.jsx'

export default function ProductDetails() {
  const { productId } = useParams()
  const navigate = useNavigate()

  const { publicProducts } = useProducts()
  const { add } = useCart()

  const product = useMemo(() => {
    const found = publicProducts.find((p) => String(p._id || p.id) === String(productId))
    return found ? { ...found, id: found._id || found.id } : null
  }, [productId, publicProducts])
  const [qty, setQty] = useState(1)
  const [error, setError] = useState('')
  const [serverProduct, setServerProduct] = useState(null)

  const resolved = product || serverProduct

  useEffect(() => {
    if (product) return
    apiFetch(`/api/products/${productId}`)
      .then((d) => setServerProduct({ ...d.product, id: d.product._id }))
      .catch(() => setServerProduct(null))
  }, [productId, product])

  if (!resolved || !resolved.active) {
    return <EmptyState title="Product not found" subtitle="This product is unavailable." action={<Link className="btn" to="/">Back to shop</Link>} />
  }

  const maxQty = Math.max(1, Math.floor(Number(resolved.stock || 0)))

  return (
    <div className="container">
      <div className="z-pdp">
        <div className="z-pdp__media" style={{ backgroundImage: `url(${resolved.imageUrl || ''})` }} />

        <div className="z-pdp__body">
          <div className="z-pdp__top">
            <div>
              <div className="z-pdp__title">{resolved.name}</div>
              <div className="z-pdp__meta">{resolved.category} • {resolved.sku}</div>
            </div>
            <div className="z-pdp__price">{money(resolved.price)}</div>
          </div>

          <div className="z-pdp__badges">
            {resolved.stock > 10 ? (
              <span className="badge ok">In stock ({resolved.stock})</span>
            ) : resolved.stock > 0 ? (
              <span className="badge warn">Low stock ({resolved.stock})</span>
            ) : (
              <span className="badge danger">Out of stock</span>
            )}
            <span className="badge">Secure checkout</span>
            <span className="badge">Fast delivery</span>
          </div>

          <div className="z-pdp__desc">{resolved.description}</div>

          <div className="z-pdp__actions">
            <div className="z-pdp__qty">
              <div className="z-pdp__qtyLabel">Qty</div>
              <input
                className="input"
                type="number"
                min={1}
                max={maxQty}
                value={qty}
                onChange={(e) => setQty(clampInt(e.target.value, 1, maxQty))}
                disabled={resolved.stock <= 0}
              />
            </div>

            <button
              className="btn primary"
              disabled={resolved.stock <= 0}
              onClick={async () => {
                setError('')
                try {
                  await add(resolved.id, qty)
                  navigate('/cart')
                } catch (e) {
                  setError(e?.message || 'Could not add to cart')
                }
              }}
            >
              Add to cart
            </button>

            <Link className="btn" to="/">
              Back
            </Link>
          </div>

          {error ? <div className="badge danger">{error}</div> : null}
        </div>
      </div>
    </div>
  )
}
