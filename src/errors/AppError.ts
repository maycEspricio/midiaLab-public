import type { ApiErrorCode, ApiErrorPayload } from '@/types'

export class AppError extends Error {
  public readonly statusCode: number
  public readonly code: ApiErrorCode
  public readonly details?: Record<string, string[]>
  public readonly expose: boolean
  public readonly extra?: Record<string, unknown>

  constructor(
    message: string,
    statusCode = 500,
    code: ApiErrorCode = 'INTERNAL_SERVER_ERROR',
    options?: {
      details?: Record<string, string[]>
      expose?: boolean
      extra?: Record<string, unknown>
    }
  ) {
    super(message)
    this.name = this.constructor.name
    this.statusCode = statusCode
    this.code = code
    this.details = options?.details
    this.expose = options?.expose ?? statusCode < 500
    this.extra = options?.extra
    Object.setPrototypeOf(this, new.target.prototype)
  }

  public toPayload(): ApiErrorPayload & Record<string, unknown> {
    return {
      error: this.expose
        ? this.message
        : 'Erro interno do servidor. Tente novamente em instantes.',
      code: this.code,
      status: this.statusCode,
      ...(this.details ? { details: this.details } : {}),
      ...(this.extra ?? {}),
    }
  }
}

export class BadRequestError extends AppError {
  constructor(message = 'Requisição inválida.', details?: Record<string, string[]>) {
    super(message, 400, 'BAD_REQUEST', { details, expose: true })
  }
}

export class ValidationError extends AppError {
  constructor(
    message = 'Dados inválidos. Verifique os campos informados.',
    details?: Record<string, string[]>
  ) {
    super(message, 400, 'VALIDATION_ERROR', { details, expose: true })
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Não autenticado.') {
    super(message, 401, 'UNAUTHORIZED', { expose: true })
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Acesso restrito a administradores.') {
    super(message, 403, 'FORBIDDEN', { expose: true })
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Recurso não encontrado.') {
    super(message, 404, 'NOT_FOUND', { expose: true })
  }
}

export class ConflictError extends AppError {
  constructor(
    message = 'Conflito ao processar a operação.',
    options?: { code?: ApiErrorCode; extra?: Record<string, unknown> }
  ) {
    super(message, 409, options?.code ?? 'CONFLICT', {
      expose: true,
      extra: options?.extra,
    })
  }
}

export class ServiceUnavailableError extends AppError {
  constructor(
    message = 'Serviço temporariamente indisponível.',
    extra?: Record<string, unknown>
  ) {
    super(message, 503, 'SERVICE_UNAVAILABLE', { expose: true, extra })
  }
}

export class InternalServerError extends AppError {
  constructor(message = 'Erro interno do servidor.') {
    super(message, 500, 'INTERNAL_SERVER_ERROR', { expose: false })
  }
}
