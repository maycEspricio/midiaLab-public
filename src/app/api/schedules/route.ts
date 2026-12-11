import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { hasDatabaseConfigured } from '@/lib/prisma'
import { GameScheduleModel } from '@/models'
import { scheduleRepository, userRepository } from '@/repositories'

export const dynamic = 'force-dynamic'

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json(
      {
        authenticated: false,
        classGroupId: null,
        classGroupName: null,
        schedules: {},
      },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  }

  if (!hasDatabaseConfigured()) {
    return NextResponse.json(
      {
        authenticated: true,
        classGroupId: session.user.classGroupId ?? null,
        classGroupName: session.user.classGroupName ?? null,
        schedules: {},
      },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  }

  try {
    const dbUser = await userRepository.findActiveClassStatus(session.user.id)

    if (!dbUser || !dbUser.active) {
      return NextResponse.json(
        {
          authenticated: false,
          deactivated: true,
          classGroupId: null,
          classGroupName: null,
          schedules: {},
        },
        { status: 401, headers: { 'Cache-Control': 'no-store' } }
      )
    }

    const classGroupId = dbUser.classGroupId ?? null
    const classGroupName = dbUser.classGroup?.name ?? null

    if (!classGroupId) {
      return NextResponse.json(
        {
          authenticated: true,
          classGroupId: null,
          classGroupName: null,
          schedules: {},
        },
        { headers: { 'Cache-Control': 'no-store' } }
      )
    }

    const scheduleModels =
      await scheduleRepository.findByClassGroupId(classGroupId)

    return NextResponse.json(
      {
        authenticated: true,
        classGroupId,
        classGroupName,
        schedules: GameScheduleModel.toScheduleMap(scheduleModels),
      },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch {
    return NextResponse.json(
      {
        authenticated: true,
        dbUnavailable: true,
        classGroupId: session.user.classGroupId ?? null,
        classGroupName: session.user.classGroupName ?? null,
      },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    )
  }
}
