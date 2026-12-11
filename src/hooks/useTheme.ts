'use client'

import { useCallback, useEffect, useState } from 'react'
import type { ThemeMode } from '@/types'
import { loadThemeMode, saveThemeMode } from '@/utils/storage'

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>('light')

  useEffect(() => {
    const initial = loadThemeMode()
    setTheme(initial)
    document.documentElement.classList.toggle('dark', initial === 'dark')
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark'
      document.documentElement.classList.toggle('dark', next === 'dark')
      saveThemeMode(next)
      return next
    })
  }, [])

  return { theme, toggleTheme }
}
