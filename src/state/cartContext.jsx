import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { apiFetch } from '../api/http.js'
import { emitInvalidate } from './appBus.js'
import { useAuth } from './authContext.jsx'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { user, loading: authLoading } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  async function load() {
    if (!user) {
      setItems([])
      setLoading(false)
      return
    }

    setLoading(true)
    try {
      const data = await apiFetch('/api/cart')
      const cart = data.cart
      setItems((cart?.items || []).map((i) => ({ productId: String(i.productId), qty: Number(i.qty || 1) })))
    } finally {
      setLoading(false)
    }
  }

  async function persist(nextItems) {
    if (!user) return
    await apiFetch('/api/cart', {
      method: 'PUT',
      body: JSON.stringify({
        items: nextItems.map((i) => ({ productId: i.productId, qty: i.qty })),
      }),
    })
  }

  async function add(productId, qty = 1) {
    const next = [...items]
    const idx = next.findIndex((i) => i.productId === productId)
    if (idx >= 0) next[idx] = { ...next[idx], qty: next[idx].qty + qty }
    else next.unshift({ productId, qty })

    setItems(next)
    await persist(next)
    emitInvalidate('cart')
  }

  async function updateQty(productId, qty) {
    const next = items.map((i) => (i.productId === productId ? { ...i, qty } : i))
    setItems(next)
    await persist(next)
    emitInvalidate('cart')
  }

  async function remove(productId) {
    const next = items.filter((i) => i.productId !== productId)
    setItems(next)
    await persist(next)
    emitInvalidate('cart')
  }

  async function clear() {
    setItems([])
    if (user) await apiFetch('/api/cart', { method: 'DELETE' })
    emitInvalidate('cart')
  }

  useEffect(() => {
    if (authLoading) return
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, authLoading])

  const count = useMemo(() => items.reduce((sum, i) => sum + Number(i.qty || 0), 0), [items])

  const value = useMemo(
    () => ({ items, loading, count, load, add, updateQty, remove, clear }),
    [items, loading, count]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
