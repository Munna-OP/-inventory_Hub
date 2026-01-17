import { useEffect, useMemo, useRef, useState } from 'react'
import { CircleMarker, MapContainer, TileLayer, useMapEvents } from 'react-leaflet'

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n))
}

function normalizeResult(r) {
  const name = r?.display_name || ''
  const parts = String(name).split(',').map((s) => s.trim()).filter(Boolean)
  const title = parts[0] || 'Selected location'
  const detail = parts.slice(1, 4).join(' • ')
  return { title, detail }
}

async function nominatimSearch(query) {
  const url = new URL('https://nominatim.openstreetmap.org/search')
  url.searchParams.set('format', 'jsonv2')
  url.searchParams.set('q', query)
  url.searchParams.set('limit', '6')

  const res = await fetch(url.toString(), {
    headers: {
      'Accept': 'application/json',
    },
  })
  if (!res.ok) throw new Error('Search failed')
  return res.json()
}

async function nominatimReverse(lat, lng) {
  const url = new URL('https://nominatim.openstreetmap.org/reverse')
  url.searchParams.set('format', 'jsonv2')
  url.searchParams.set('lat', String(lat))
  url.searchParams.set('lon', String(lng))
  url.searchParams.set('zoom', '18')

  const res = await fetch(url.toString(), {
    headers: {
      'Accept': 'application/json',
    },
  })
  if (!res.ok) throw new Error('Reverse geocode failed')
  return res.json()
}

function ClickToPick({ onPick }) {
  useMapEvents({
    click(e) {
      onPick?.({ lat: e.latlng.lat, lng: e.latlng.lng })
    },
  })
  return null
}

export default function MapLocationPicker({ value, onChange }) {
  const initial = useMemo(() => {
    const lat = clamp(Number(value?.lat ?? 22.5726), -85, 85)
    const lng = clamp(Number(value?.lng ?? 88.3639), -180, 180)
    return { lat, lng }
  }, [value])

  const [pos, setPos] = useState(initial)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const searchTimer = useRef(null)

  useEffect(() => {
    setPos(initial)
  }, [initial.lat, initial.lng])

  useEffect(() => {
    setError('')
    const q = query.trim()
    if (!q) {
      setResults([])
      return
    }

    if (searchTimer.current) clearTimeout(searchTimer.current)
    searchTimer.current = setTimeout(async () => {
      setLoading(true)
      try {
        const data = await nominatimSearch(q)
        setResults(Array.isArray(data) ? data : [])
      } catch (e) {
        setResults([])
        setError(e?.message || 'Search error')
      } finally {
        setLoading(false)
      }
    }, 350)

    return () => {
      if (searchTimer.current) clearTimeout(searchTimer.current)
    }
  }, [query])

  async function confirmPicked(nextPos) {
    const lat = clamp(Number(nextPos.lat), -85, 85)
    const lng = clamp(Number(nextPos.lng), -180, 180)
    setPos({ lat, lng })

    try {
      const rev = await nominatimReverse(lat, lng)
      const norm = normalizeResult(rev)
      onChange?.({ label: norm.title, detail: norm.detail, lat, lng })
    } catch {
      onChange?.({ label: 'Custom location', detail: `${lat.toFixed(5)}, ${lng.toFixed(5)}`, lat, lng })
    }
  }

  return (
    <div className="z-map">
      <div className="z-map__search">
        <input
          className="z-input"
          placeholder="Search area (OpenStreetMap)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {loading ? <div className="z-map__hint">Searching…</div> : null}
        {error ? <div className="z-map__hint z-map__hint--err">{error}</div> : null}
      </div>

      {results.length ? (
        <div className="z-map__results">
          {results.map((r) => {
            const lat = Number(r.lat)
            const lng = Number(r.lon)
            const norm = normalizeResult(r)
            return (
              <button
                key={`${r.place_id}`}
                className="z-map__result"
                onClick={() => {
                  setPos({ lat, lng })
                  onChange?.({ label: norm.title, detail: norm.detail, lat, lng })
                  setResults([])
                }}
              >
                <div className="z-map__resultTitle">{norm.title}</div>
                <div className="z-map__resultSub">{norm.detail}</div>
              </button>
            )
          })}
        </div>
      ) : null}

      <div className="z-map__canvas">
        <MapContainer
          center={[pos.lat, pos.lng]}
          zoom={14}
          scrollWheelZoom
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <ClickToPick onPick={confirmPicked} />

          <CircleMarker center={[pos.lat, pos.lng]} radius={10} pathOptions={{ color: '#6d28d9' }} />
          <CircleMarker center={[pos.lat, pos.lng]} radius={4} pathOptions={{ color: '#6d28d9' }} />
        </MapContainer>

        <div className="z-map__tip">Tip: click on the map to pick a location</div>
      </div>

      <div className="z-map__picked">
        <div className="z-map__pickedTitle">Selected</div>
        <div className="z-map__pickedSub">
          {value?.label ? (
            <>
              <span style={{ fontWeight: 900 }}>{value.label}</span>
              {value?.detail ? <span style={{ color: 'rgba(17,24,39,0.55)' }}> — {value.detail}</span> : null}
            </>
          ) : (
            <span style={{ color: 'rgba(17,24,39,0.55)' }}>Click the map to select</span>
          )}
        </div>
      </div>
    </div>
  )
}
