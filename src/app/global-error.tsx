'use client'

import { ErrorBoundaryView } from '@/errors/ErrorBoundaryView'

export default function GlobalErrorPage({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-[#F7F6F2] text-[#141413] antialiased dark:bg-[#111110] dark:text-[#F4F3EE]">
        <ErrorBoundaryView
          error={{
            status: 500,
            category: 'server',
            code: 'INTERNAL_SERVER_ERROR',
            title: 'Erro crítico na aplicação',
            message:
              'Não foi possível renderizar esta página no momento. Tente recarregar ou voltar para a tela inicial.',
          }}
          onRetry={reset}
        />
      </body>
    </html>
  )
}
