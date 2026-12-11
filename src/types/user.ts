import type { GameId, ScheduleWindow } from './game'

export type ThemeMode = 'light' | 'dark'
export type UserRoleType = 'USER' | 'ADMIN'

export interface AvatarConfig {
  bg: string
  skin: string
  hair: 'short' | 'medium' | 'none'
  shirt: string
  accessory: 'none' | 'glasses'
  jerseyId?: string | null
}

export interface ClassGroupRecord {
  id: string
  name: string
  code: string
  description?: string | null
  userCount?: number
}

export interface ManagedUserRecord {
  id: string
  name: string
  email?: string | null
  role?: string
  active?: boolean
  coins: number
  classGroupId: string | null
  classGroupName?: string | null
}

export interface UserProfile {
  displayName: string
  handle: string
  coins: number
  gamesPlayed: number
  bestAccuracy: number | null
  bestScores: Partial<Record<GameId, number>>
  selectedClassId?: string | null
}

export interface AdminConfig {
  passcode: string
  schedules: Record<GameId, ScheduleWindow>
  classSchedules: Record<string, Partial<Record<GameId, ScheduleWindow>>>
  classes: ClassGroupRecord[]
  users: ManagedUserRecord[]
}
