import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { BadRequestError, ConflictError } from '@/errors'
import { validatePasswordPolicy } from '@/lib/password'
import { validateBody, withApiHandler } from '@/middlewares'
import { userRepository } from '@/repositories'
import { registerSchema } from '@/schemas'

export const POST = withApiHandler(async (req: Request) => {
  const input = await validateBody(req, registerSchema)

  const policy = validatePasswordPolicy(input.password)
  if (!policy.valid) {
    throw new BadRequestError(policy.error)
  }

  const existing = await userRepository.findByEmail(input.email)
  if (existing) {
    throw new ConflictError('Já existe uma conta cadastrada com este e-mail.')
  }

  const passwordHash = await bcrypt.hash(input.password, 10)
  const user = await userRepository.createRegisteredUser({
    name: input.name,
    email: input.email,
    passwordHash,
  })

  return NextResponse.json({ user }, { status: 201 })
}, '[api/auth/register POST]')
