import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import useStorageSignal from '../../hooks/useStorageSignal.js'
import { money } from '../../state/storage.js'
import { useProducts } from '../../state/productsContext.jsx'
import { adminImportFakeStoreProducts, deleteProduct, patchStock, updateProduct } from '../../state/adminProductsApi.js'

export default function AdminProducts() {
  const navigate = useNavigate()
  const tick = useStorageSignal((t) => t === 'products')

  const { adminProducts, loadAdmin } = useProducts()

  const [importing, setImporting] = useState(false)
  const [importLimit, setImportLimit] = useState(20)
  const [importRate, setImportRate] = useState(90)
  const [importWipe, setImportWipe] = useState(false)
   const [importExpand, setImportExpand] = useState(true)
   const [importVariants, setImportVariants] = useState(4)
  const [importResult, setImportResult] = useState(null)

  useEffect(() => {
    loadAdmin().catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])

  async function runImport() {
    if (importing) return
    if (importWipe) {
      const ok = confirm('This will delete previously imported FakeStore items (sku FS-*) before importing. Continue?')
      if (!ok) return
    }

    setImporting(true)
    setImportResult(null)
    try {
      const data = await adminImportFakeStoreProducts({
        limit: Number(importLimit) || 20,
        rate: Number(importRate) || 90,
        wipe: !!importWipe,
         expand: !!importExpand,
         variantsPerItem: Math.max(0, Number(importVariants) || 0),
      })
      setImportResult(data?.result || data)
      await loadAdmin()
    } finally {
      setImporting(false)
    }
  }

  const [q, setQ] = useState('')
  const [sort, setSort] = useState('updated_desc')

  const view = useMemo(() => {
    const query = q.trim().toLowerCase()
    let list = adminProducts

    if (query) {
      list = list.filter((p) => {
        return (
          p.name.toLowerCase().includes(query) ||
          p.sku.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
        )
      })
    }

    const sorters = {
      updated_desc: (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      name_asc: (a, b) => a.name.localeCompare(b.name),
      stock_asc: (a, b) => Number(a.stock || 0) - Number(b.stock || 0),
      price_desc: (a, b) => Number(b.price || 0) - Number(a.price || 0),
    }

    list = [...list].sort(sorters[sort] || sorters.updated_desc)

    const total = list.length
    const active = list.filter((p) => p.active).length

    return { list, total, active }
  }, [q, sort, adminProducts])

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="card pad row spread" style={{ flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <div>
          <div className="h1">Products</div>
          <div className="p">{view.active}/{view.total} active</div>
        </div>

        <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
          <input
            className="input"
            style={{ width: 320 }}
            placeholder="Search name / SKU / category"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="updated_desc">Recently updated</option>
            <option value="name_asc">Name (A-Z)</option>
            <option value="stock_asc">Stock (low → high)</option>
            <option value="price_desc">Price (high → low)</option>
          </select>
          <Link className="btn primary" to="/admin/products/new">
            Add product
          </Link>
        </div>
      </div>

      <div className="card pad" style={{ display: 'grid', gap: 10 }}>
        <div className="row" style={{ gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ fontWeight: 900 }}>Import FakeStore</div>
           <span className="p">FakeStore has 20 base items; enable variants to create more items/categories.</span>
        </div>

        <div className="row" style={{ gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <label className="p row" style={{ gap: 8, alignItems: 'center' }}>
            Limit
            <input
              className="input"
              type="number"
              min={1}
              max={200}
              value={importLimit}
              onChange={(e) => setImportLimit(e.target.value)}
              style={{ width: 110 }}
            />
          </label>
            <label className="p row" style={{ gap: 8, alignItems: 'center' }}>
              <input type="checkbox" checked={importExpand} onChange={(e) => setImportExpand(e.target.checked)} />
              Create variants
            </label>
            <label className="p row" style={{ gap: 8, alignItems: 'center' }}>
              Variants per item
              <input
                className="input"
                type="number"
                min={0}
                max={8}
                value={importVariants}
                onChange={(e) => setImportVariants(e.target.value)}
                style={{ width: 130 }}
                disabled={!importExpand}
              />
            </label>
          <label className="p row" style={{ gap: 8, alignItems: 'center' }}>
            Rate (INR/USD)
            <input
              className="input"
              type="number"
              min={1}
              max={500}
              value={importRate}
              onChange={(e) => setImportRate(e.target.value)}
              style={{ width: 140 }}
            />
          </label>
          <label className="p row" style={{ gap: 8, alignItems: 'center' }}>
            <input type="checkbox" checked={importWipe} onChange={(e) => setImportWipe(e.target.checked)} />
            Wipe existing FakeStore items
          </label>
          <label className="p row" style={{ gap: 8, alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={importExpand}
              onChange={(e) => setImportExpand(e.target.checked)}
            />
            Generate Mobiles/Toys/Cafe demo items
          </label>
          <label className="p row" style={{ gap: 8, alignItems: 'center' }}>
            Variants
            <input
              className="input"
              type="number"
              min={0}
              max={8}
              value={importVariants}
              onChange={(e) => setImportVariants(e.target.value)}
              style={{ width: 90 }}
              disabled={!importExpand}
            />
          </label>
          <button className="btn" onClick={runImport} disabled={importing}>
            {importing ? 'Importing…' : 'Import now'}
          </button>

          {importResult ? (
            <span className="p">
               Upserted: {importResult.upserted ?? 0}, Updated: {importResult.updated ?? 0}
            </span>
          ) : null}
        </div>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {view.list.map((p) => (
              <tr key={p._id || p.id}>
                <td>
                  <div>
                    <div style={{ fontWeight: 900 }}>{p.name}</div>
                    <div className="p" style={{ fontSize: 12 }}>
                      {p.sku}
                    </div>
                  </div>
                </td>
                <td>{p.category}</td>
                <td style={{ fontWeight: 800 }}>{money(p.price)}</td>
                <td>
                  <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                    <span className={p.stock <= 0 ? 'badge danger' : p.stock <= 10 ? 'badge warn' : 'badge ok'}>
                      {p.stock}
                    </span>
                    <button className="btn small" onClick={async () => patchStock(p._id || p.id, 1)}>
                      +1
                    </button>
                    <button className="btn small" onClick={async () => patchStock(p._id || p.id, 5)}>
                      +5
                    </button>
                    <button className="btn small" onClick={async () => patchStock(p._id || p.id, -1)}>
                      -1
                    </button>
                  </div>
                </td>
                <td>
                  <button
                    className={p.active ? 'btn small' : 'btn small danger'}
                    onClick={async () => updateProduct(p._id || p.id, { active: !p.active })}
                    title="Toggle active"
                  >
                    {p.active ? 'Active' : 'Inactive'}
                  </button>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <div className="row" style={{ justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                    <button className="btn small" onClick={() => navigate(`/admin/products/${p._id || p.id}/edit`)}>
                      Edit
                    </button>
                    <button
                      className="btn small danger"
                      onClick={() => {
                        const ok = confirm(`Delete product "${p.name}"?`)
                        if (!ok) return
                        deleteProduct(p._id || p.id)
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
