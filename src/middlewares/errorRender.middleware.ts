import { ApiClientError } from '@/errors/ApiClientError'
import type { ApiErrorCode, RenderableErrorState } from '@/types'

const STATUS_TITLES: Record<number, string> = {
  400: 'Requisição inválida',
  401: 'Sessão necessária',
  403: 'Acesso negado',
  404: 'Recurso não encontrado',
  409: 'Conflito na operação',
  500: 'Erro interno do servidor',
  503: 'Serviço indisponível',
}

/**
 * Middleware de renderização de erros para o front-end:
 * traduz qualquer erro (ApiClientError 400/500, Error ou desconhecido)
 * para um contrato seguro pronto para <ErrorBoundaryView />.
 */
export function resolveRenderableError(
  err: unknown,
  fallbackStatus = 500
): RenderableErrorState {
  if (err instanceof ApiClientError) {
    const isServer = err.status >= 500
    return {
      status: err.status,
      category: isServer ? 'server' : 'client',
      code: err.code,
      title:
        STATUS_TITLES[err.status] ??
        (isServer ? 'Erro interno do servidor' : 'Erro na requisição'),
      message: err.message,
      fieldErrors: err.details,
    }
  }

  const isServer = fallbackStatus >= 500
  const code: ApiErrorCode = isServer ? 'INTERNAL_SERVER_ERROR' : 'BAD_REQUEST'
  const message =
    !isServer && err instanceof Error && err.message
      ? err.message
      : 'Ocorreu uma falha inesperada ao processar sua solicitação. Tente novamente em instantes.'

  return {
    status: fallbackStatus,
    category: isServer ? 'server' : 'client',
    code,
    title:
      STATUS_TITLES[fallbackStatus] ??
      (isServer ? 'Erro interno do servidor' : 'Requisição inválida'),
    message,
  }
}
