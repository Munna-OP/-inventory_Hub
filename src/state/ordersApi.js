import { apiFetch } from '../api/http.js'
import { emitInvalidate } from './appBus.js'

export async function fetchMyOrders() {
  const data = await apiFetch('/api/orders')
  return data.orders || []
}

export async function placeOrder(address) {
  const data = await apiFetch('/api/orders', {
    method: 'POST',
    body: JSON.stringify({ address }),
  })
  emitInvalidate('orders')
  emitInvalidate('products')
  emitInvalidate('cart')
  return data.order
}
