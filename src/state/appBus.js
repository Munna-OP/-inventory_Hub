const EVT = 'shopping:invalidate'

export function emitInvalidate(topic) {
  window.dispatchEvent(new CustomEvent(EVT, { detail: { topic } }))
}

export function onInvalidate(handler) {
  const fn = (e) => handler(e?.detail?.topic)
  window.addEventListener(EVT, fn)
  return () => window.removeEventListener(EVT, fn)
}
