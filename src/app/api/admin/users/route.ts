import { NextResponse } from 'next/server'
import { BadRequestError } from '@/errors'
import { hasDatabaseConfigured } from '@/lib/prisma'
import {
  requireAdmin,
  requireDatabase,
  validateBody,
  withApiHandler,
} from '@/middlewares'
import { UserModel } from '@/models'
import { userRepository } from '@/repositories'
import { createAdminUserSchema, updateAdminUserSchema } from '@/schemas'

export const GET = withApiHandler(async () => {
  await requireAdmin()
  if (!hasDatabaseConfigured()) {
    return NextResponse.json({ connected: false, users: [] })
  }

  const models = await userRepository.findAllWithClass()
  return NextResponse.json({
    connected: true,
    users: models.map((m) => m.toManagedDTO()),
  })
}, '[api/admin/users GET]')

export const POST = withApiHandler(async (req: Request) => {
  await requireAdmin()
  requireDatabase()

  const input = await validateBody(req, createAdminUserSchema)
  const created = await userRepository.createManagedUser({
    name: input.name,
    email: input.email ?? null,
    classGroupId: input.classGroupId ?? null,
  })

  return NextResponse.json(
    { connected: true, user: created.toManagedDTO() },
    { status: 201 }
  )
}, '[api/admin/users POST]')

export const PATCH = withApiHandler(async (req: Request) => {
  await requireAdmin()
  requireDatabase()

  const input = await validateBody(req, updateAdminUserSchema)

  if (input.active === false) {
    const rawTarget = await userRepository.findById(input.userId)
    if (rawTarget) {
      const targetModel = new UserModel({
        id: rawTarget.id,
        name: rawTarget.name,
        email: rawTarget.email,
        role: rawTarget.role,
        active: rawTarget.active,
        coins: rawTarget.coins,
        classGroupId: rawTarget.classGroupId,
      })
      const otherAdmins = await userRepository.countOtherActiveAdmins(
        input.userId
      )
      if (!targetModel.canBeDeactivatedOrDeleted(otherAdmins)) {
        throw new BadRequestError(
          'Não é possível desativar o único administrador ativo da plataforma.'
        )
      }
    }
  }

  const updated = await userRepository.updateAdminFields(input.userId, {
    classGroupId: input.classGroupId,
    active: input.active,
  })

  return NextResponse.json({
    connected: true,
    user: updated.toManagedDTO(),
  })
}, '[api/admin/users PATCH]')
