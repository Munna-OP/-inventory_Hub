// Legacy file (previously localStorage-based).
// Products now come from the backend (/api/products, /api/admin/products).
// Use ProductsProvider: import { useProducts } from './productsContext.jsx'

export function getProducts() {
  throw new Error('Use ProductsProvider: useProducts()')
}
