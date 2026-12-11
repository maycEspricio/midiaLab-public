import { NextResponse } from 'next/server'
import type { Session } from 'next-auth'
import type { ZodType } from 'zod'
import { auth } from '@/auth'
import { hasDatabaseConfigured } from '@/lib/prisma'
import {
  BadRequestError,
  ForbiddenError,
  ServiceUnavailableError,
  UnauthorizedError,
  handleApiError,
} from '@/errors'

export interface AuthenticatedSession extends Session {
  user: NonNullable<Session['user']> & { id: string }
}

/**
 * Middleware de autenticação: exige usuário autenticado na sessão NextAuth.
 */
export async function requireAuth(
  message = 'Não autenticado.'
): Promise<AuthenticatedSession> {
  const session = await auth()
  if (!session?.user?.id) {
    throw new UnauthorizedError(message)
  }
  return session as AuthenticatedSession
}

/**
 * Middleware de autorização (RBAC): exige papel ADMIN.
 */
export async function requireAdmin(): Promise<AuthenticatedSession> {
  const session = await auth()
  if (session?.user?.role !== 'ADMIN' || !session.user.id) {
    throw new ForbiddenError('Acesso restrito a administradores.')
  }
  return session as AuthenticatedSession
}

/**
 * Middleware de infraestrutura: garante PostgreSQL configurado antes de mutações.
 */
export function requireDatabase(): void {
  if (!hasDatabaseConfigured()) {
    throw new ServiceUnavailableError('Banco PostgreSQL não configurado.', {
      connected: false,
    })
  }
}

/**
 * Middleware de validação Zod para corpo JSON de requisições HTTP.
 */
export async function validateBody<T>(
  req: Request,
  schema: ZodType<T>
): Promise<T> {
  let raw: unknown
  try {
    raw = await req.json()
  } catch {
    throw new BadRequestError('Corpo JSON inválido ou malformado.')
  }
  return schema.parse(raw)
}

/**
 * Middleware wrapper para Route Handlers do Next.js:
 * centraliza captura de erros e formatação sanitizada de respostas 400/500.
 */
export function withApiHandler<TArgs extends unknown[]>(
  handler: (...args: TArgs) => Promise<NextResponse>,
  contextLabel = '[api]'
): (...args: TArgs) => Promise<NextResponse> {
  return async (...args: TArgs) => {
    try {
      return await handler(...args)
    } catch (err) {
      return handleApiError(err, contextLabel)
    }
  }
}
