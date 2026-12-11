import { prisma } from '@/lib/prisma'
import { ClassGroupModel } from '@/models'
import type { CreateClassGroupInput, UpdateClassGroupInput } from '@/schemas'

export class ClassGroupRepository {
  public async findAllWithCount(): Promise<ClassGroupModel[]> {
    const rows = await prisma.classGroup.findMany({
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { users: true } } },
    })

    return rows.map(
      (c) =>
        new ClassGroupModel({
          id: c.id,
          name: c.name,
          code: c.code,
          description: c.description,
          userCount: c._count.users,
        })
    )
  }

  public async create(input: CreateClassGroupInput): Promise<ClassGroupModel> {
    const created = await prisma.classGroup.create({
      data: {
        name: input.name,
        code: input.code,
        description: input.description ?? null,
      },
    })

    return new ClassGroupModel(created)
  }

  public async update(
    id: string,
    input: UpdateClassGroupInput
  ): Promise<ClassGroupModel> {
    const updated = await prisma.classGroup.update({
      where: { id },
      data: {
        name: input.name,
        code: input.code,
        description: input.description ?? null,
      },
    })

    return new ClassGroupModel(updated)
  }

  public async delete(id: string): Promise<void> {
    await prisma.classGroup.delete({ where: { id } })
  }
}

export const classGroupRepository = new ClassGroupRepository()
