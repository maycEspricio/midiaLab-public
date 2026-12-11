import { prisma } from '@/lib/prisma'
import { GameScheduleModel } from '@/models'
import type { UpsertScheduleInput } from '@/schemas'

export class ScheduleRepository {
  public async findAll() {
    return prisma.gameSchedule.findMany()
  }

  public async findByClassGroupId(
    classGroupId: string
  ): Promise<GameScheduleModel[]> {
    const rows = await prisma.gameSchedule.findMany({
      where: { classGroupId },
    })
    return rows.map((row) => new GameScheduleModel(row))
  }

  public async upsert(input: UpsertScheduleInput) {
    const classGroupId = input.classGroupId ?? null
    const existing = await prisma.gameSchedule.findFirst({
      where: { gameId: input.gameId, classGroupId },
    })

    const data = {
      enabled: input.enabled,
      forceLocked: input.forceLocked,
      startAt: input.startAt,
      endAt: input.endAt,
      roundsPerSession: Math.max(1, input.roundsPerSession),
    }

    return existing
      ? prisma.gameSchedule.update({
          where: { id: existing.id },
          data,
        })
      : prisma.gameSchedule.create({
          data: {
            gameId: input.gameId,
            classGroupId,
            ...data,
          },
        })
  }
}

export const scheduleRepository = new ScheduleRepository()
