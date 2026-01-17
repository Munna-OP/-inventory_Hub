import { useMemo, useState } from 'react'
import MapLocationPicker from './MapLocationPicker.jsx'

const DEFAULT_LOCATIONS = [
  { label: 'Kolkata', detail: 'Salt Lake • Sector V' },
  { label: 'Bengaluru', detail: 'HSR Layout • Sector 2' },
  { label: 'Mumbai', detail: 'Andheri West' },
  { label: 'Delhi', detail: 'Saket' },
  { label: 'Hyderabad', detail: 'Gachibowli' },
]

export default function LocationPicker({ open, onClose, value, onChange }) {
  const [q, setQ] = useState('')
  const [mode, setMode] = useState('list')

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase()
    if (!query) return DEFAULT_LOCATIONS
    return DEFAULT_LOCATIONS.filter((l) => {
      const text = `${l.label} ${l.detail || ''}`.toLowerCase()
      return text.includes(query)
    })
  }, [q])

  if (!open) return null

  return (
    <div className="z-modal" role="dialog" aria-modal="true" aria-label="Select location">
      <div className="z-modal__backdrop" onClick={onClose} />
      <div className="z-modal__panel">
        <div className="z-modal__head">
          <div className="z-modal__title">Select Location</div>
          <div className="z-modal__headRight">
            <button
              className={`z-pill ${mode === 'list' ? 'is-active' : ''}`}
              onClick={() => setMode('list')}
              type="button"
            >
              List
            </button>
            <button
              className={`z-pill ${mode === 'map' ? 'is-active' : ''}`}
              onClick={() => setMode('map')}
              type="button"
            >
              Map
            </button>
            <button className="z-iconbtn" onClick={onClose} aria-label="Close" type="button">
              ✕
            </button>
          </div>
        </div>

        <div className="z-modal__body">
          {mode === 'list' ? (
            <>
              <div className="z-modal__search">
                <input
                  className="z-input"
                  placeholder="Search city / area"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  autoFocus
                />
              </div>

              <div className="z-list">
                <button className="z-list__item z-list__item--cta" onClick={() => setMode('map')} type="button">
                  <div className="z-list__main">
                    <div className="z-list__label">Choose on map</div>
                    <div className="z-list__detail">Pick a custom delivery location</div>
                  </div>
                  <div className="z-list__right">🗺</div>
                </button>

                <div className="z-list__divider" />

                {filtered.map((l) => {
                  const active = value?.label === l.label && value?.detail === l.detail
                  return (
                    <button
                      key={`${l.label}-${l.detail}`}
                      className={`z-list__item ${active ? 'is-active' : ''}`}
                      onClick={() => {
                        onChange?.(l)
                        onClose?.()
                      }}
                      type="button"
                    >
                      <div className="z-list__main">
                        <div className="z-list__label">{l.label}</div>
                        <div className="z-list__detail">{l.detail}</div>
                      </div>
                      <div className="z-list__right">{active ? '✓' : ''}</div>
                    </button>
                  )
                })}

                <div className="z-list__divider" />

                <button
                  className="z-list__item"
                  onClick={() => {
                    onChange?.(null)
                    onClose?.()
                  }}
                  type="button"
                >
                  <div className="z-list__main">
                    <div className="z-list__label">Use default</div>
                    <div className="z-list__detail">Clear saved location</div>
                  </div>
                </button>
              </div>
            </>
          ) : (
            <div className="z-modal__map">
              <MapLocationPicker
                value={value}
                onChange={(picked) => {
                  onChange?.(picked)
                }}
              />

              <div className="z-modal__mapActions">
                <button className="z-btn" onClick={() => onClose?.()} type="button">
                  Use this location
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
