// Legacy file (previously localStorage-based).
// Orders now come from backend (/api/orders). Use ordersApi.js

export function getOrders() {
  throw new Error('Use fetchMyOrders() from ordersApi.js')
}
