'use client'

import { useEffect } from 'react'
import { ErrorBoundaryView } from '@/errors/ErrorBoundaryView'
import { resolveRenderableError } from '@/middlewares/errorRender.middleware'

export default function AppErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[AppErrorBoundary]', error)
  }, [error])

  const renderable = resolveRenderableError(error, 500)

  return <ErrorBoundaryView error={renderable} onRetry={reset} />
}
