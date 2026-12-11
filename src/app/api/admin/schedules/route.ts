import { NextResponse } from 'next/server'
import { hasDatabaseConfigured } from '@/lib/prisma'
import {
  requireAdmin,
  requireDatabase,
  validateBody,
  withApiHandler,
} from '@/middlewares'
import { scheduleRepository } from '@/repositories'
import { upsertScheduleSchema } from '@/schemas'

export const GET = withApiHandler(async () => {
  await requireAdmin()
  if (!hasDatabaseConfigured()) {
    return NextResponse.json({ connected: false, schedules: [] })
  }

  const schedules = await scheduleRepository.findAll()
  return NextResponse.json({ connected: true, schedules })
}, '[api/admin/schedules GET]')

export const PUT = withApiHandler(async (req: Request) => {
  await requireAdmin()
  requireDatabase()

  const input = await validateBody(req, upsertScheduleSchema)
  const record = await scheduleRepository.upsert(input)

  return NextResponse.json({ connected: true, schedule: record })
}, '[api/admin/schedules PUT]')
