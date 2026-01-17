import { useEffect, useState } from 'react'
import { onInvalidate } from '../state/appBus.js'

/**
 * Triggers re-render when app data is invalidated (API-based).
 * Usage: emitInvalidate('products') after a mutation.
 */
export default function useStorageSignal(matchTopic) {
  const [tick, setTick] = useState(0)

  useEffect(() => {
    return onInvalidate((topic) => {
      if (!topic) return
      if (typeof matchTopic === 'function' ? matchTopic(topic) : true) setTick((t) => t + 1)
    })
  }, [matchTopic])

  return tick
}
