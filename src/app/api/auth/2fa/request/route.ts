import crypto from 'node:crypto'
import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { ForbiddenError, UnauthorizedError } from '@/errors'
import { sendVerificationCodeEmail } from '@/lib/mailer'
import { validateBody, withApiHandler } from '@/middlewares'
import { authRepository, userRepository } from '@/repositories'
import { request2FASchema } from '@/schemas'

export const POST = withApiHandler(async (req: Request) => {
  const input = await validateBody(req, request2FASchema)

  const user = await userRepository.findByEmail(input.email)
  if (!user || !user.passwordHash) {
    throw new UnauthorizedError('E-mail ou senha inválidos.')
  }

  if (!user.active) {
    throw new ForbiddenError('Esta conta foi desativada pelo administrador.')
  }

  const passwordOk = await bcrypt.compare(input.password, user.passwordHash)
  if (!passwordOk) {
    throw new UnauthorizedError('E-mail ou senha inválidos.')
  }

  await authRepository.invalidateUnusedTwoFactorTokens(user.id)

  const code = String(crypto.randomInt(100000, 1000000))
  const codeHash = await bcrypt.hash(code, 8)
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000)

  await authRepository.createTwoFactorToken({
    userId: user.id,
    codeHash,
    expiresAt,
  })

  await sendVerificationCodeEmail(input.email, code)

  return NextResponse.json({
    requires2FA: true,
    message: `Código de 6 dígitos enviado para ${input.email}.`,
  })
}, '[api/auth/2fa/request POST]')
