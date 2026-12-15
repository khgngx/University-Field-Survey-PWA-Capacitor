import { useEffect, useState } from 'react'
import { getNetworkStatus, onNetworkChange } from '../services/network.service'

export function useNetworkStatus() {
  const [connected, setConnected] = useState(true)

  useEffect(() => {
    let cancelled = false
    let unsubscribe = () => {}

    getNetworkStatus()
      .then((status) => {
        if (!cancelled) setConnected(status.connected)
      })
      .catch((err) => {
        console.warn('Could not read network status:', err?.message ?? err)
        if (!cancelled && typeof navigator !== 'undefined') setConnected(navigator.onLine ?? true)
      })
    onNetworkChange((status) => {
      if (!cancelled) setConnected(status.connected)
    })
      .then((off) => {
        if (cancelled) off()
        else unsubscribe = off
      })
      .catch((err) => console.warn('Could not subscribe to network status:', err?.message ?? err))

    return () => {
      cancelled = true
      unsubscribe()
    }
  }, [])

  return connected
}
