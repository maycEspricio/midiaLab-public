'use client'

import { useEffect, useState } from 'react'

export function useLiveClock(intervalMs = 1000) {
  const [mounted, setMounted] = useState(false)
  const [now, setNow] = useState<Date>(() => new Date(0))

  useEffect(() => {
    setNow(new Date())
    setMounted(true)
    const id = window.setInterval(() => setNow(new Date()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])

  return { mounted, now }
}
