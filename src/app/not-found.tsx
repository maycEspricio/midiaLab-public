import { ErrorBoundaryView } from '@/errors/ErrorBoundaryView'

export default function NotFoundPage() {
  return (
    <ErrorBoundaryView
      error={{
        status: 404,
        category: 'client',
        code: 'NOT_FOUND',
        title: 'Página não encontrada',
        message:
          'O endereço solicitado não existe ou foi movido dentro da plataforma MídiaLab.',
      }}
    />
  )
}
