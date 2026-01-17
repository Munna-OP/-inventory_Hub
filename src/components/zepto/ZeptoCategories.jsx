import { useMemo } from 'react'

const TOP_CATEGORIES = [
  { key: 'All', label: 'All' },
  { key: 'Electronics', label: 'Electronics' },
  { key: 'Beauty', label: 'Beauty' },
  { key: 'Fashion', label: 'Fashion' },
  { key: 'Toys', label: 'Toys' },
]

export default function ZeptoCategories({ value, onChange }) {
  const items = useMemo(() => TOP_CATEGORIES, [])

  return (
    <div className="z-tabs" role="tablist" aria-label="Categories">
      <div className="z-tabs__scroller">
        {items.map((c) => {
          const active = c.key === value
          return (
            <button
              key={c.key}
              className={`z-tab ${active ? 'is-active' : ''}`}
              role="tab"
              aria-selected={active}
              onClick={() => onChange?.(c.key)}
            >
              {c.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

const CATEGORY_TILES = [
  { key: 'Fruits & Vegetables', label: 'Fruits &\nVegetables', emoji: '🥦' },
  { key: 'Dairy, Bread & Eggs', label: 'Dairy, Bread\n& Eggs', emoji: '🥚' },
  { key: 'Atta, Rice, Oil & Dals', label: 'Atta, Rice\nOil & Dals', emoji: '🌾' },
  { key: 'Meat, Fish & Eggs', label: 'Meat, Fish\n& Eggs', emoji: '🐟' },
  { key: 'Masala & Dry Fruits', label: 'Masala &\nDry Fruits', emoji: '🧂' },
  { key: 'Breakfast & Sauces', label: 'Breakfast &\nSauces', emoji: '🍯' },
  { key: 'Packaged Food', label: 'Packaged\nFood', emoji: '🍜' },
  { key: 'Zepto Cafe', label: 'Zepto\nCafe', emoji: '☕' },
  { key: 'Tea, Coffee & More', label: 'Tea, Coffee\n& More', emoji: '🫖' },
  { key: 'Ice Creams & More', label: 'Ice Creams\n& More', emoji: '🍦' },
  { key: 'Frozen Food', label: 'Frozen\nFood', emoji: '🧊' },
]

export function ZeptoCategoryTiles({ onPick }) {
  const items = [
    { key: 'Electronics', label: 'Electronics', emoji: '🔌' },
    { key: 'Toys', label: 'Toys', emoji: '🧸' },
    { key: 'Beauty', label: 'Beauty', emoji: '💄' },
    { key: 'Fashion', label: 'Fashion', emoji: '👗' },
  ]

  return (
    <div className="z-catstrip" aria-label="Browse categories">
      <div className="z-catstrip__scroller">
        {items.map((c) => (
          <button key={c.key} className="z-cat" onClick={() => onPick?.(c.key)}>
            <div className="z-cat__icon" aria-hidden="true">
              {c.emoji}
            </div>
            <div className="z-cat__label">{c.label}</div>
          </button>
        ))}

        {/* trailing 'Browse All' tile to fill right-side space */}
        <button
          key="browse-all"
          className="z-cat z-cat--more"
          onClick={() => onPick?.('All')}
          aria-label="Browse all categories"
        >
          <div className="z-cat__icon" aria-hidden="true">
            ✨
          </div>
          <div className="z-cat__label">Browse All</div>
        </button>
      </div>
    </div>
  )
}
