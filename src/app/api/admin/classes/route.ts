import { NextResponse } from 'next/server'
import { hasDatabaseConfigured } from '@/lib/prisma'
import {
  requireAdmin,
  requireDatabase,
  validateBody,
  withApiHandler,
} from '@/middlewares'
import { classGroupRepository } from '@/repositories'
import { createClassGroupSchema } from '@/schemas'

export const GET = withApiHandler(async () => {
  await requireAdmin()
  if (!hasDatabaseConfigured()) {
    return NextResponse.json({ connected: false, classes: [] })
  }

  const models = await classGroupRepository.findAllWithCount()
  return NextResponse.json({
    connected: true,
    classes: models.map((m) => m.toDTO()),
  })
}, '[api/admin/classes GET]')

export const POST = withApiHandler(async (req: Request) => {
  await requireAdmin()
  requireDatabase()

  const input = await validateBody(req, createClassGroupSchema)
  const created = await classGroupRepository.create(input)

  return NextResponse.json(
    { connected: true, classGroup: created.toDTO() },
    { status: 201 }
  )
}, '[api/admin/classes POST]')
