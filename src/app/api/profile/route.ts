import { NextResponse } from 'next/server'
import { BadRequestError, NotFoundError } from '@/errors'
import { sanitizeAvatarConfig } from '@/lib/avatar'
import { requireAuth, validateBody, withApiHandler } from '@/middlewares'
import { UserModel } from '@/models'
import { userRepository } from '@/repositories'
import { updateProfileSchema } from '@/schemas'

export const GET = withApiHandler(async () => {
  const session = await requireAuth()
  const rawUser = await userRepository.findProfileById(session.user.id)

  if (!rawUser) {
    throw new NotFoundError('Usuário não encontrado.')
  }

  return NextResponse.json({
    profile: UserModel.buildProfileDTO(rawUser),
  })
}, '[api/profile GET]')

export const PATCH = withApiHandler(async (req: Request) => {
  const session = await requireAuth()
  const input = await validateBody(req, updateProfileSchema)

  const avatarConfig =
    input.avatarConfig !== undefined
      ? sanitizeAvatarConfig(input.avatarConfig)
      : undefined

  const updated = await userRepository.updateProfile(session.user.id, {
    ...(input.nickname !== undefined
      ? { nickname: input.nickname.length > 0 ? input.nickname : null }
      : {}),
    ...(avatarConfig !== undefined ? { avatarConfig } : {}),
  })

  return NextResponse.json({
    profile: {
      ...updated,
      avatarConfig: sanitizeAvatarConfig(updated.avatarConfig),
    },
  })
}, '[api/profile PATCH]')

export const DELETE = withApiHandler(async () => {
  const session = await requireAuth()
  const rawUser = await userRepository.findById(session.user.id)

  if (!rawUser) {
    throw new NotFoundError('Usuário não encontrado.')
  }

  const userModel = new UserModel({
    id: rawUser.id,
    name: rawUser.name,
    email: rawUser.email,
    role: rawUser.role,
    active: rawUser.active,
    coins: rawUser.coins,
    classGroupId: rawUser.classGroupId,
  })

  if (userModel.isAdmin()) {
    const otherActiveAdmins = await userRepository.countOtherActiveAdmins(
      userModel.id
    )
    if (!userModel.canBeDeactivatedOrDeleted(otherActiveAdmins)) {
      throw new BadRequestError(
        'Você é o único administrador ativo. Cadastre outro administrador antes de excluir sua conta.'
      )
    }
  }

  await userRepository.deleteById(userModel.id)
  return NextResponse.json({ deleted: true })
}, '[api/profile DELETE]')
