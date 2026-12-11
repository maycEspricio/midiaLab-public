'use client'

import { useEffect, useState } from 'react'
import { signOut } from 'next-auth/react'
import { ApiClientError } from '@/errors/ApiClientError'
import { scheduleService } from '@/services'
import type { GameId, ScheduleWindow } from '@/types'

export interface LiveClassInfo {
  id: string | null
  name: string | null
  loaded: boolean
}

export function useUserSchedules(
  isAuthenticated: boolean,
  userId?: string,
  onDeactivated?: () => void
) {
  const [serverSchedules, setServerSchedules] = useState<
    Partial<Record<GameId, ScheduleWindow>>
  >({})
  const [liveClassInfo, setLiveClassInfo] = useState<LiveClassInfo>({
    id: null,
    name: null,
    loaded: false,
  })

  useEffect(() => {
    if (!isAuthenticated) {
      setServerSchedules({})
      setLiveClassInfo({ id: null, name: null, loaded: false })
      return
    }

    let cancelled = false

    const fetchLiveSchedules = () => {
      if (document.visibilityState === 'hidden') return
      scheduleService
        .getUserSchedules()
        .then((data) => {
          if (cancelled) return
          if (data.dbUnavailable) return

          if (data.deactivated || data.authenticated === false) {
            onDeactivated?.()
            void signOut({ callbackUrl: '/login?deactivated=1' })
            return
          }

          setLiveClassInfo({
            id: data.classGroupId ?? null,
            name: data.classGroupName ?? null,
            loaded: true,
          })
          if (data.schedules) {
            setServerSchedules(data.schedules)
          }
        })
        .catch((err) => {
          if (cancelled) return
          if (err instanceof ApiClientError && err.status === 401) {
            onDeactivated?.()
            void signOut({ callbackUrl: '/login?deactivated=1' })
          }
        })
    }

    fetchLiveSchedules()
    const pollId = window.setInterval(fetchLiveSchedules, 15000)
    window.addEventListener('focus', fetchLiveSchedules)
    return () => {
      cancelled = true
      window.clearInterval(pollId)
      window.removeEventListener('focus', fetchLiveSchedules)
    }
  }, [isAuthenticated, userId, onDeactivated])

  return { serverSchedules, liveClassInfo }
}
