import { NextResponse } from 'next/server'
import { hasDatabaseConfigured } from '@/lib/prisma'
import { healthRepository } from '@/repositories'

export async function GET() {
  if (!hasDatabaseConfigured()) {
    return NextResponse.json({
      connected: false,
      mode: 'local-fallback',
    })
  }

  try {
    const counts = await healthRepository.checkDatabaseCounts()
    return NextResponse.json({
      connected: true,
      mode: 'postgresql',
      counts,
    })
  } catch (err) {
    console.error('[api/health/db]', err)
    return NextResponse.json({
      connected: false,
      mode: 'local-fallback',
    })
  }
}
