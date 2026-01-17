import { useMemo, useState } from 'react'
import { clampInt, clampNum } from '../../state/storage.js'

export default function ProductForm({ initial, onSubmit, submitLabel }) {
  const [name, setName] = useState(initial?.name || '')
  const [sku, setSku] = useState(initial?.sku || '')
  const [category, setCategory] = useState(initial?.category || 'General')
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl || '')
  const [description, setDescription] = useState(initial?.description || '')
  const [price, setPrice] = useState(Number(initial?.price || 0))
  const [stock, setStock] = useState(Number(initial?.stock || 0))
  const [active, setActive] = useState(Boolean(initial?.active ?? true))
  const [error, setError] = useState('')

  const previewOk = useMemo(() => {
    return Boolean(name.trim()) && Boolean(category.trim()) && price >= 0
  }, [name, category, price])

  return (
    <div className="card pad">
      <div className="grid" style={{ gap: 10 }}>
        <label>
          <div className="p" style={{ fontSize: 13 }}>
            Product name
          </div>
          <div style={{ height: 6 }} />
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
        </label>

        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <label>
            <div className="p" style={{ fontSize: 13 }}>
              SKU
            </div>
            <div style={{ height: 6 }} />
            <input className="input" value={sku} onChange={(e) => setSku(e.target.value)} />
          </label>

          <label>
            <div className="p" style={{ fontSize: 13 }}>
              Category
            </div>
            <div style={{ height: 6 }} />
            <input className="input" value={category} onChange={(e) => setCategory(e.target.value)} />
          </label>
        </div>

        <label>
          <div className="p" style={{ fontSize: 13 }}>
            Image URL
          </div>
          <div style={{ height: 6 }} />
          <input className="input" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
        </label>

        <label>
          <div className="p" style={{ fontSize: 13 }}>
            Description
          </div>
          <div style={{ height: 6 }} />
          <textarea
            className="input"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          <label>
            <div className="p" style={{ fontSize: 13 }}>
              Price (INR)
            </div>
            <div style={{ height: 6 }} />
            <input
              className="input"
              type="number"
              min={0}
              step={1}
              value={price}
              onChange={(e) => setPrice(clampNum(e.target.value, 0, 100000000))}
            />
          </label>

          <label>
            <div className="p" style={{ fontSize: 13 }}>
              Stock
            </div>
            <div style={{ height: 6 }} />
            <input
              className="input"
              type="number"
              min={0}
              step={1}
              value={stock}
              onChange={(e) => setStock(clampInt(e.target.value, 0, 1000000))}
            />
          </label>

          <label>
            <div className="p" style={{ fontSize: 13 }}>
              Status
            </div>
            <div style={{ height: 6 }} />
            <select className="input" value={active ? 'active' : 'inactive'} onChange={(e) => setActive(e.target.value === 'active')}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </label>
        </div>

        {imageUrl ? (
          <div className="card" style={{ overflow: 'hidden', borderRadius: 14 }}>
            <div
              style={{
                height: 220,
                backgroundImage: `url(${imageUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
          </div>
        ) : null}

        {error ? <div className="badge danger">{error}</div> : null}

        <button
          className="btn primary"
          onClick={() => {
            setError('')
            if (!previewOk) {
              setError('Please fill required fields (name, category, price)')
              return
            }

            onSubmit({
              ...initial,
              name: name.trim(),
              sku: sku.trim(),
              category: category.trim(),
              imageUrl: imageUrl.trim(),
              description: description.trim(),
              price: Number(price || 0),
              stock: Math.max(0, Math.floor(Number(stock || 0))),
              active,
            })
          }}
        >
          {submitLabel}
        </button>
      </div>

      <style>{`
        @media (max-width: 900px){
          .grid[style*="1fr 1fr 1fr"]{ grid-template-columns: 1fr !important; }
          .grid[style*="1fr 1fr"]{ grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
