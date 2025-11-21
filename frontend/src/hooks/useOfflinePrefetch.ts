import { useEffect } from 'react'
import { offlineBundle } from '../api/offline'

export const useOfflinePrefetch = () => {
  useEffect(() => {
    const key = 'offline.prefetched'
    if (localStorage.getItem(key)) return
    ;(async () => {
      try {
        const { assets } = await offlineBundle()
        const cache = await caches.open('chaointertidal-offline')
        await cache.addAll(assets)
        localStorage.setItem(key, '1')
        // 可在此加入更多静态资源
      } catch (e) {
        // ignore
      }
    })()
  }, [])
}
