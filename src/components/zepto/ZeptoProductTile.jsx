import { Link } from 'react-router-dom'
import { money } from '../../state/storage.js'

function imgStyle(url) {
  if (url) {
    return {
      backgroundImage: `url(${url})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }
  }
  return {
    background:
      'linear-gradient(135deg, rgba(124,92,255,0.35), rgba(0,212,255,0.22)), radial-gradient(120px 60px at 30% 30%, rgba(255,255,255,0.9), transparent 60%)',
  }
}

export default function ZeptoProductTile({ product }) {
  const id = String(product._id || product.id)
  const desc = String(product.description || '').trim()
  const stock = Math.floor(Number(product.stock || 0))

  const tileClass = stock <= 0 ? 'z-tile is-out' : 'z-tile'
  const hoverClass = stock <= 0 ? 'z-tile__hover is-static' : 'z-tile__hover'

  return (
    <div className={tileClass}>
      <Link className="z-tile__img" to={`/product/${id}`} style={imgStyle(product.imageUrl)} />

      {desc ? (
        <div className={hoverClass} aria-hidden="true">
          <div className="z-tile__hoverCard">
            <div className="z-tile__hoverTitle">Description</div>
            <div className="z-tile__hoverText">{desc}</div>
          </div>
        </div>
      ) : null}

      <div className="z-tile__body">
        <div className="z-tile__name" title={product.name}>
          {product.name}
        </div>
        <div className="z-tile__meta">{product.category || '—'}</div>

        <div className="z-tile__bottom">
          <div className="z-tile__price">{money(product.price)}</div>
          {stock <= 0 ? (
            <span className="z-stock z-stock--out">Out of stock</span>
          ) : stock <= 10 ? (
            <span className="z-stock z-stock--low">Low stock</span>
          ) : null}
        </div>
      </div>
    </div>
  )
}
