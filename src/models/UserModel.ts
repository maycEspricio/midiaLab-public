import { sanitizeAvatarConfig } from '@/lib/avatar'
import type { ManagedUserRecord, ProfileApiData } from '@/types'

export interface ManagedUserProps {
  id: string
  name: string | null
  email: string | null
  role: string
  active: boolean
  coins: number
  classGroupId: string | null
  classGroupName?: string | null
}

export interface ProfileUserProps {
  id: string
  name: string | null
  nickname: string | null
  email: string | null
  role: string
  coins: number
  classGroup: { id: string; name: string; code: string } | null
  avatarConfig: unknown
  sessions: { scorePercent: number }[]
}

export class UserModel {
  public readonly id: string
  public readonly name: string
  public readonly email: string | null
  public readonly role: string
  public readonly active: boolean
  public readonly coins: number
  public readonly classGroupId: string | null
  public readonly classGroupName: string | null

  constructor(props: ManagedUserProps) {
    this.id = props.id
    this.name = props.name ?? 'Usuário'
    this.email = props.email
    this.role = props.role
    this.active = props.active
    this.coins = props.coins
    this.classGroupId = props.classGroupId
    this.classGroupName = props.classGroupName ?? null
  }

  public isAdmin(): boolean {
    return this.role === 'ADMIN'
  }

  public canBeDeactivatedOrDeleted(otherActiveAdminsCount: number): boolean {
    if (!this.isAdmin() || !this.active) return true
    return otherActiveAdminsCount > 0
  }

  public toManagedDTO(): ManagedUserRecord {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      role: this.role,
      active: this.active,
      coins: this.coins,
      classGroupId: this.classGroupId,
      classGroupName: this.classGroupName,
    }
  }

  public static buildProfileDTO(props: ProfileUserProps): ProfileApiData {
    const bestScore =
      props.sessions.length > 0
        ? Math.max(...props.sessions.map((s) => s.scorePercent))
        : null

    return {
      id: props.id,
      name: props.name ?? 'Usuário',
      nickname: props.nickname ?? '',
      email: props.email ?? '',
      role: props.role,
      coins: props.coins,
      classGroup: props.classGroup,
      avatarConfig: sanitizeAvatarConfig(props.avatarConfig),
      gamesPlayed: props.sessions.length,
      bestScore,
    }
  }
}
