import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ZeptoCategories, { ZeptoCategoryTiles } from '../../components/zepto/ZeptoCategories.jsx'
import ZeptoPromos from '../../components/zepto/ZeptoPromos.jsx'
import ZeptoProductTile from '../../components/zepto/ZeptoProductTile.jsx'
import { useProducts } from '../../state/productsContext.jsx'

export default function Home() {
  const [params, setParams] = useSearchParams()
  const { publicProducts, loadingPublic } = useProducts()

  const q = params.get('q') || ''
  const cat = params.get('cat') || 'All'

  function setParam(key, value, options = {}) {
    const next = new URLSearchParams(params)
    if (!value || value === 'All') next.delete(key)
    else next.set(key, value)
    if (options.clearQ) next.delete('q')
    setParams(next, { replace: true })
  }

  const products = useMemo(() => {
    const all = (publicProducts || []).map((p) => ({ ...p, id: p._id || p.id }))
    const query = q.trim().toLowerCase()
    const catKey = (cat || 'All').trim()

    const categoryAliases = {
      Mobiles: ['electronics', 'mobile', 'phone'],
      Electronics: ['electronics'],
      Fashion: ['clothing', "men's clothing", "women's clothing"],
      Beauty: ['jewelery', 'beauty', 'skincare', 'makeup'],
      Cafe: ['cafe', 'coffee', 'tea', 'snack', 'food', 'packaged'],
      Fresh: ['fresh', 'fruit', 'vegetable'],
      Home: ['home', 'kitchen', 'appliance'],
      Toys: ['toy', 'game'],
    }

    function matchesCategory(product, categoryKey) {
      if (!categoryKey || categoryKey === 'All') return true
      const target = `${product.category || ''}`.toLowerCase()
      const aliases = categoryAliases[categoryKey] || [String(categoryKey).toLowerCase()]

      // First try explicit aliases
      if (aliases.some((a) => target.includes(String(a).toLowerCase()))) return true

      // Fallback: break the categoryKey into tokens and try matching any token
      // This makes tiles with labels like "Zepto Cafe" or "Tea, Coffee & More"
      // match products with category 'cafe' or 'tea'.
      const tokens = String(categoryKey)
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter(Boolean)

      return tokens.some((t) => target.includes(t))
    }

    const filtered = all
      .filter((p) => matchesCategory(p, catKey))
      .filter((p) => {
        if (!query) return true
        const name = `${p.name || ''}`.toLowerCase()
        const sku = `${p.sku || ''}`.toLowerCase()
        const category = `${p.category || ''}`.toLowerCase()
        return name.includes(query) || sku.includes(query) || category.includes(query)
      })

    const isFiltered = Boolean(query) || (catKey && catKey !== 'All')

    if (isFiltered) {
      return {
        filtered,
        sections: [{ title: 'Results', items: filtered, seeAllKey: null }],
      }
    }

    const sectionCats = ['Mobiles', 'Cafe', 'Toys', 'Fashion', 'Beauty', 'Home', 'Electronics', 'Fresh']

    const sections = sectionCats
      .map((title) => {
        const items = all.filter((p) => matchesCategory(p, title)).slice(0, 12)
        return { title, items, seeAllKey: title }
      })
      .filter((s) => s.items.length > 0)

    sections.push({
      title: 'New on SHOPPING',
      items: [...all].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()).slice(0, 12),
      seeAllKey: null,
    })

    return { filtered, sections }
  }, [publicProducts, q, cat])

  return (
    <div>
      <div className="z-sticky">
        <div className="container">
          <ZeptoCategories value={cat} onChange={(v) => setParam('cat', v)} />
        </div>
      </div>

      <div className="container">
        <ZeptoCategoryTiles onPick={(v) => setParam('cat', v)} />
        <ZeptoPromos />

        {loadingPublic ? (
          <div className="z-loading">
            <div className="z-loading__title">Loading…</div>
            <div className="z-loading__sub">Fetching catalog from server</div>
          </div>
        ) : null}

        {!loadingPublic && products.sections?.length ? (
          <div className="z-sections">
            {products.sections.map((s) => (
              <section key={s.title} className="z-section">
                <div className="z-section__head">
                  <div className="z-section__title">{s.title}</div>
                  {s.seeAllKey ? (
                    <button
                      className="z-section__link"
                      onClick={() => setParam('cat', s.seeAllKey, { clearQ: true })}
                    >
                      See All
                    </button>
                  ) : null}
                </div>

                {s.title === 'Results' ? (
                  <div className="z-grid" role="list">
                    {s.items.map((p) => (
                      <div key={p.id} role="listitem">
                        <ZeptoProductTile product={p} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="z-scroll" role="list">
                    {s.items.map((p) => (
                      <div key={p.id} role="listitem">
                        <ZeptoProductTile product={p} />
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        ) : null}

        {!loadingPublic && (!products.filtered?.length || !products.sections?.[0]?.items?.length) ? (
          <div className="z-empty">
            <div className="z-empty__title">No products found</div>
            <div className="z-empty__sub">Try a different search or category.</div>
            <button
              className="z-btn"
              onClick={() => {
                const next = new URLSearchParams(params)
                next.delete('q')
                next.delete('cat')
                setParams(next, { replace: true })
              }}
            >
              Clear filters
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
