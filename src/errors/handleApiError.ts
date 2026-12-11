import { NextResponse } from 'next/server'
import { ZodError } from 'zod'
import {
  AppError,
  ConflictError,
  InternalServerError,
  NotFoundError,
  ValidationError,
} from './AppError'

interface PrismaKnownErrorLike {
  code: string
  meta?: Record<string, unknown>
}

function isPrismaKnownError(err: unknown): err is PrismaKnownErrorLike {
  return (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    typeof (err as { code: unknown }).code === 'string' &&
    (err as { code: string }).code.startsWith('P')
  )
}

export function normalizeServerError(err: unknown): AppError {
  if (err instanceof AppError) {
    return err
  }

  if (err instanceof ZodError) {
    const fieldErrors: Record<string, string[]> = {}
    for (const issue of err.issues) {
      const key = issue.path.length > 0 ? issue.path.join('.') : '_root'
      fieldErrors[key] = [...(fieldErrors[key] ?? []), issue.message]
    }
    const firstMessage =
      err.issues[0]?.message ?? 'Dados inválidos. Verifique os campos informados.'
    return new ValidationError(firstMessage, fieldErrors)
  }

  if (isPrismaKnownError(err)) {
    if (err.code === 'P2002') {
      return new ConflictError('Já existe um registro com os mesmos dados únicos.')
    }
    if (err.code === 'P2025') {
      return new NotFoundError('Registro não encontrado.')
    }
  }

  return new InternalServerError()
}

export function handleApiError(
  err: unknown,
  contextLabel = '[api]'
): NextResponse {
  const normalized = normalizeServerError(err)

  if (normalized.statusCode >= 500) {
    console.error(contextLabel, err)
  }

  return NextResponse.json(normalized.toPayload(), {
    status: normalized.statusCode,
  })
}
