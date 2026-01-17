export function money(n) {
  const value = Number(n || 0)
  return value.toLocaleString(undefined, { style: 'currency', currency: 'INR' })
}

export function clampInt(value, min, max) {
  const n = Math.floor(Number(value || 0))
  if (Number.isNaN(n)) return min
  return Math.min(max, Math.max(min, n))
}

export function clampNum(value, min, max) {
  const n = Number(value || 0)
  if (Number.isNaN(n)) return min
  return Math.min(max, Math.max(min, n))
}
