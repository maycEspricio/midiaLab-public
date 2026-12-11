'use client'

import { useCallback, useState } from 'react'
import { resolveRenderableError } from '@/middlewares/errorRender.middleware'
import type { RenderableErrorState } from '@/types'

export function useErrorState() {
  const [error, setError] = useState<RenderableErrorState | null>(null)

  const captureError = useCallback((err: unknown, fallbackStatus = 500) => {
    setError(resolveRenderableError(err, fallbackStatus))
  }, [])

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return { error, captureError, clearError }
}
