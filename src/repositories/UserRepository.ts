import { prisma } from '@/lib/prisma'
import { UserModel, type ProfileUserProps } from '@/models'
import type { AvatarConfig } from '@/types'

export class UserRepository {
  public async findAllWithClass(): Promise<UserModel[]> {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      include: { classGroup: { select: { id: true, name: true } } },
    })

    return users.map(
      (u) =>
        new UserModel({
          id: u.id,
          name: u.name,
          email: u.email,
          role: u.role,
          active: u.active,
          coins: u.coins,
          classGroupId: u.classGroupId,
          classGroupName: u.classGroup?.name ?? null,
        })
    )
  }

  public async findById(id: string) {
    return prisma.user.findUnique({ where: { id } })
  }

  public async findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } })
  }

  public async findProfileById(id: string): Promise<ProfileUserProps | null> {
    return prisma.user.findUnique({
      where: { id },
      include: {
        classGroup: { select: { id: true, name: true, code: true } },
        sessions: { select: { scorePercent: true } },
      },
    })
  }

  public async findActiveClassStatus(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: {
        active: true,
        classGroupId: true,
        classGroup: { select: { name: true } },
      },
    })
  }

  public async countOtherActiveAdmins(excludeUserId: string): Promise<number> {
    return prisma.user.count({
      where: {
        role: 'ADMIN',
        active: true,
        id: { not: excludeUserId },
      },
    })
  }

  public async createManagedUser(data: {
    name: string
    email: string | null
    classGroupId: string | null
  }): Promise<UserModel> {
    const created = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        classGroupId: data.classGroupId,
        active: true,
      },
      include: { classGroup: { select: { id: true, name: true } } },
    })

    return new UserModel({
      id: created.id,
      name: created.name,
      email: created.email,
      role: created.role,
      active: created.active,
      coins: created.coins,
      classGroupId: created.classGroupId,
      classGroupName: created.classGroup?.name ?? null,
    })
  }

  public async createRegisteredUser(data: {
    name: string
    email: string
    passwordHash: string
  }) {
    return prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        passwordHash: data.passwordHash,
        twoFactorEnabled: true,
        active: true,
      },
      select: { id: true, name: true, email: true },
    })
  }

  public async updateAdminFields(
    userId: string,
    data: { classGroupId?: string | null; active?: boolean }
  ): Promise<UserModel> {
    const updated = await prisma.user.update({
      where: { id: userId },
      data: {
        ...(data.classGroupId !== undefined
          ? { classGroupId: data.classGroupId }
          : {}),
        ...(typeof data.active === 'boolean' ? { active: data.active } : {}),
      },
      include: { classGroup: { select: { id: true, name: true } } },
    })

    return new UserModel({
      id: updated.id,
      name: updated.name,
      email: updated.email,
      role: updated.role,
      active: updated.active,
      coins: updated.coins,
      classGroupId: updated.classGroupId,
      classGroupName: updated.classGroup?.name ?? null,
    })
  }

  public async updateProfile(
    userId: string,
    data: { nickname?: string | null; avatarConfig?: AvatarConfig }
  ) {
    return prisma.user.update({
      where: { id: userId },
      data: {
        ...(data.nickname !== undefined ? { nickname: data.nickname } : {}),
        ...(data.avatarConfig !== undefined
          ? { avatarConfig: data.avatarConfig as object }
          : {}),
      },
      select: {
        id: true,
        name: true,
        nickname: true,
        avatarConfig: true,
      },
    })
  }

  public async deleteById(id: string): Promise<void> {
    await prisma.user.delete({ where: { id } })
  }

  public async recordGameSession(data: {
    userId: string
    gameId: string
    scorePercent: number
    coinsEarned: number
  }): Promise<{ coins: number }> {
    const [updatedUser] = await prisma.$transaction([
      prisma.user.update({
        where: { id: data.userId },
        data: { coins: { increment: data.coinsEarned } },
        select: { coins: true },
      }),
      prisma.gameSession.create({
        data: {
          userId: data.userId,
          gameId: data.gameId,
          scorePercent: data.scorePercent,
          coinsEarned: data.coinsEarned,
        },
      }),
    ])

    return updatedUser
  }
}

export const userRepository = new UserRepository()
