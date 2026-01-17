import { apiFetch } from '../api/http.js'
import { emitInvalidate } from './appBus.js'

export async function fetchAdminProducts() {
  const data = await apiFetch('/api/admin/products')
  return data.products || []
}

export async function createProduct(payload) {
  const data = await apiFetch('/api/admin/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  emitInvalidate('products')
  return data.product
}

export async function updateProduct(productId, payload) {
  const data = await apiFetch(`/api/admin/products/${productId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
  emitInvalidate('products')
  return data.product
}

export async function deleteProduct(productId) {
  await apiFetch(`/api/admin/products/${productId}`, { method: 'DELETE' })
  emitInvalidate('products')
}

export async function adminImportFakeStoreProducts({
  limit = 20,
  rate = 90,
  wipe = false,
  expand = true,
  variantsPerItem = 4,
} = {}) {
  const res = await apiFetch('/api/admin/products/import/fakestore', {
    method: 'POST',
    body: JSON.stringify({ limit, rate, wipe, expand, variantsPerItem }),
  })
  emitInvalidate('products')
  return res
}

export async function patchStock(productId, delta) {
  const data = await apiFetch(`/api/admin/products/${productId}/stock`, {
    method: 'PATCH',
    body: JSON.stringify({ delta }),
  })
  emitInvalidate('products')
  return data.product
}
