import type { GameId, ScheduleWindow } from './game'

export type ThemeMode = 'light' | 'dark'
export type UserRoleType = 'USER' | 'ADMIN'

export interface AvatarConfig {
  bg: string
  skin: string
  hair: 'short' | 'medium' | 'curly' | 'spiky' | 'bun' | 'none'
  hairColor?: string
  faceShape?: 'oval' | 'round' | 'square'
  eyes?: 'classic' | 'sparkle' | 'focused' | 'happy'
  eyebrows?: 'classic' | 'arched' | 'bold' | 'relaxed'
  mouth?: 'smile' | 'confident' | 'neutral' | 'surprised'
  facialHair?: 'none' | 'stubble' | 'goatee' | 'mustache'
  freckles?: boolean
  shirt: string
  accessory: 'none' | 'glasses'
  jerseyId?: string | null
  shopAccessoryId?: string | null
  petId?: string | null
  frameId?: string | null
  titleId?: string | null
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
