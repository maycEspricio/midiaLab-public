import type { UserSchedulesResponse } from '@/types'
import { httpClient } from './httpClient'

export class ScheduleService {
  public getUserSchedules(): Promise<UserSchedulesResponse> {
    return httpClient.get<UserSchedulesResponse>('/api/schedules', {
      cache: 'no-store',
    })
  }
}

export const scheduleService = new ScheduleService()
