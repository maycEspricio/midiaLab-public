import { prisma } from '@/lib/prisma'

export class HealthRepository {
  public async checkDatabaseCounts() {
    await prisma.$queryRaw`SELECT 1`
    const [classCount, userCount, exerciseCount] = await Promise.all([
      prisma.classGroup.count(),
      prisma.user.count(),
      prisma.exercise.count(),
    ])
    return { classCount, userCount, exerciseCount }
  }
}

export const healthRepository = new HealthRepository()
