import { Link } from 'react-router-dom'
import { money } from '../../state/storage.js'
import { useEffect, useMemo } from 'react'
import useStorageSignal from '../../hooks/useStorageSignal.js'
import { useProducts } from '../../state/productsContext.jsx'

export default function AdminDashboard() {
  const tick = useStorageSignal((t) => t === 'products')
  const { adminProducts, loadAdmin, loadingAdmin } = useProducts()

  useEffect(() => {
    loadAdmin().catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])

  const products = useMemo(() => adminProducts, [adminProducts])

  const activeCount = products.filter((p) => p.active).length
  const lowStock = products.filter((p) => p.active && p.stock > 0 && p.stock <= 10).length
  const outOfStock = products.filter((p) => p.active && p.stock <= 0).length
  const inventoryValue = products.reduce((sum, p) => sum + Number(p.price || 0) * Number(p.stock || 0), 0)

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="card pad row spread" style={{ flexWrap: 'wrap' }}>
        <div>
          <div className="h1">Dashboard</div>
          <div className="p">Manage catalog, stock, and pricing.</div>
        </div>
        <Link className="btn primary" to="/admin/products/new">
          Add product
        </Link>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12 }}>
        <div className="card pad">
          <div className="p">Active products</div>
          <div style={{ fontSize: 28, fontWeight: 900 }}>{activeCount}</div>
        </div>
        <div className="card pad">
          <div className="p">Low stock (≤10)</div>
          <div style={{ fontSize: 28, fontWeight: 900 }}>{lowStock}</div>
        </div>
        <div className="card pad">
          <div className="p">Out of stock</div>
          <div style={{ fontSize: 28, fontWeight: 900 }}>{outOfStock}</div>
        </div>
        <div className="card pad">
          <div className="p">Inventory value</div>
          <div style={{ fontSize: 20, fontWeight: 900 }}>{money(inventoryValue)}</div>
        </div>
      </div>

      <div className="card pad">
        <div className="row spread" style={{ flexWrap: 'wrap' }}>
          <div>
            <div className="h2">Quick actions</div>
            <div className="p">Edit products, pricing, and stock.</div>
          </div>
          <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
            <Link className="btn" to="/admin/products">
              Manage products
            </Link>
            <Link className="btn" to="/">
              Preview storefront
            </Link>
          </div>
        </div>
      </div>

      {/* keep tick referenced so eslint doesn't complain if build changes */}
      <div style={{ display: 'none' }}>{tick}</div>

      {loadingAdmin ? <div style={{ display: 'none' }}>loading</div> : null}

      <style>{`
        @media (max-width: 980px){
          .grid[style*="repeat(4"]{ grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 620px){
          .grid[style*="repeat(4"]{ grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
