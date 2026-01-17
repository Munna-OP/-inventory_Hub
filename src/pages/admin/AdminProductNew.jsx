import { Link, useNavigate } from 'react-router-dom'
import ProductForm from '../../components/admin/ProductForm.jsx'
import { createProduct } from '../../state/adminProductsApi.js'

export default function AdminProductNew() {
  const navigate = useNavigate()

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="card pad row spread" style={{ flexWrap: 'wrap' }}>
        <div>
          <div className="h1">Add product</div>
          <div className="p">Create a new product in your catalog.</div>
        </div>
        <Link className="btn" to="/admin/products">
          Back
        </Link>
      </div>

      <ProductForm
        submitLabel="Create product"
        onSubmit={async (data) => {
          const created = await createProduct({
            sku: data.sku,
            name: data.name,
            category: data.category,
            imageUrl: data.imageUrl || '',
            description: data.description || '',
            price: Number(data.price || 0),
            stock: Math.max(0, Math.floor(Number(data.stock || 0))),
            active: Boolean(data.active ?? true),
          })
          navigate(`/admin/products/${created._id || created.id}/edit`, { replace: true })
        }}
      />
    </div>
  )
}
