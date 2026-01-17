// Legacy file (previously localStorage-based).
// Cart now comes from the backend (/api/cart).
// Use CartProvider: import { useCart } from './cartContext.jsx'

export function getCart() {
  throw new Error('Use CartProvider: useCart()')
}
