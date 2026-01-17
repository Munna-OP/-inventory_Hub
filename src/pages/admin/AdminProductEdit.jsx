import { Link, useNavigate, useParams } from 'react-router-dom'
import ProductForm from '../../components/admin/ProductForm.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import useStorageSignal from '../../hooks/useStorageSignal.js'
import { useEffect, useMemo } from 'react'
import { useProducts } from '../../state/productsContext.jsx'
import { deleteProduct, updateProduct } from '../../state/adminProductsApi.js'

export default function AdminProductEdit() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const tick = useStorageSignal((t) => t === 'products')
  const { adminProducts, loadAdmin } = useProducts()

  useEffect(() => {
    loadAdmin().catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])

  const product = useMemo(() => {
    const found = adminProducts.find((p) => String(p._id || p.id) === String(productId))
    return found ? { ...found, id: found._id || found.id } : null
  }, [adminProducts, productId])

  if (!product) {
    return (
      <EmptyState
        title="Product not found"
        subtitle="This product doesn't exist."
        action={
          <Link className="btn" to="/admin/products">
            Back to products
          </Link>
        }
      />
    )
  }

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="card pad row spread" style={{ flexWrap: 'wrap' }}>
        <div>
          <div className="h1">Edit product</div>
          <div className="p">{product.name} • {product.sku}</div>
        </div>
        <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
          <Link className="btn" to="/admin/products">
            Back
          </Link>
          <button
            className="btn danger"
            onClick={() => {
              const ok = confirm(`Delete product "${product.name}"?`)
              if (!ok) return
              deleteProduct(product.id)
              navigate('/admin/products', { replace: true })
            }}
          >
            Delete
          </button>
        </div>
      </div>

      <ProductForm
        key={product.id + String(tick)}
        initial={product}
        submitLabel="Save changes"
        onSubmit={async (data) => {
          await updateProduct(product.id, {
            sku: data.sku,
            name: data.name,
            category: data.category,
            imageUrl: data.imageUrl || '',
            description: data.description || '',
            price: Number(data.price || 0),
            stock: Math.max(0, Math.floor(Number(data.stock || 0))),
            active: Boolean(data.active ?? true),
          })
          navigate('/admin/products')
        }}
      />
    </div>
  )
}
