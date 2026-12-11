import { NextResponse } from 'next/server'
import {
  requireAdmin,
  requireDatabase,
  validateBody,
  withApiHandler,
} from '@/middlewares'
import { classGroupRepository } from '@/repositories'
import { updateClassGroupSchema } from '@/schemas'

export const PATCH = withApiHandler(
  async (req: Request, context: { params: Promise<{ id: string }> }) => {
    await requireAdmin()
    requireDatabase()

    const { id } = await context.params
    const input = await validateBody(req, updateClassGroupSchema)
    const updated = await classGroupRepository.update(id, input)

    return NextResponse.json({ connected: true, classGroup: updated.toDTO() })
  },
  '[api/admin/classes/[id] PATCH]'
)

export const DELETE = withApiHandler(
  async (_req: Request, context: { params: Promise<{ id: string }> }) => {
    await requireAdmin()
    requireDatabase()

    const { id } = await context.params
    await classGroupRepository.delete(id)

    return NextResponse.json({ deleted: true })
  },
  '[api/admin/classes/[id] DELETE]'
)
