import { Link } from 'react-router-dom'
import { money } from '../../state/storage.js'

export default function ProductCard({ product, footer }) {
  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <Link to={`/product/${product.id}`} style={{ display: 'block' }}>
        <div
          style={{
            height: 170,
            backgroundImage: `url(${product.imageUrl || ''})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderBottom: '1px solid rgba(255,255,255,0.10)',
          }}
        />
      </Link>
      <div style={{ padding: 14 }}>
        <div className="row spread" style={{ alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontWeight: 800, letterSpacing: 0.2 }}>{product.name}</div>
            <div className="p" style={{ fontSize: 13 }}>
              {product.category} • {product.sku}
            </div>
          </div>
          <div style={{ fontWeight: 900 }}>{money(product.price)}</div>
        </div>

        <div style={{ height: 10 }} />

        <div className="row spread" style={{ alignItems: 'center' }}>
          {product.stock > 10 ? (
            <span className="badge ok">In stock ({product.stock})</span>
          ) : product.stock > 0 ? (
            <span className="badge warn">Low stock ({product.stock})</span>
          ) : (
            <span className="badge danger">Out of stock</span>
          )}

          <Link className="btn small" to={`/product/${product.id}`}>
            View
          </Link>
        </div>

        {footer ? (
          <>
            <div style={{ height: 12 }} />
            {footer}
          </>
        ) : null}
      </div>
    </div>
  )
}
