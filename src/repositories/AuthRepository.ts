import { prisma } from '@/lib/prisma'

export class AuthRepository {
  public async invalidateUnusedTwoFactorTokens(userId: string): Promise<void> {
    await prisma.twoFactorToken.updateMany({
      where: { userId, usedAt: null },
      data: { usedAt: new Date() },
    })
  }

  public async createTwoFactorToken(data: {
    userId: string
    codeHash: string
    expiresAt: Date
  }): Promise<void> {
    await prisma.twoFactorToken.create({ data })
  }
}

export const authRepository = new AuthRepository()
