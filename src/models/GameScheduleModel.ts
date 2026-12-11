import { ALL_GAME_IDS, DEFAULT_ROUNDS_PER_GAME } from '@/utils/storage'
import type { GameId, ScheduleWindow } from '@/types'

export interface GameScheduleProps {
  id: string
  gameId: string
  classGroupId: string | null
  enabled: boolean
  forceLocked: boolean
  startAt: Date | null
  endAt: Date | null
  roundsPerSession: number
}

export class GameScheduleModel {
  public readonly id: string
  public readonly gameId: string
  public readonly classGroupId: string | null
  public readonly enabled: boolean
  public readonly forceLocked: boolean
  public readonly startAt: Date | null
  public readonly endAt: Date | null
  public readonly roundsPerSession: number

  constructor(props: GameScheduleProps) {
    this.id = props.id
    this.gameId = props.gameId
    this.classGroupId = props.classGroupId
    this.enabled = props.enabled
    this.forceLocked = props.forceLocked
    this.startAt = props.startAt
    this.endAt = props.endAt
    this.roundsPerSession = Math.max(1, props.roundsPerSession)
  }

  public isKnownGame(): boolean {
    return ALL_GAME_IDS.includes(this.gameId as GameId)
  }

  public toWindowDTO(): ScheduleWindow {
    const gid = this.gameId as GameId
    return {
      enabled: this.enabled,
      forceLocked: this.forceLocked,
      startAt: this.startAt ? this.startAt.toISOString() : '',
      endAt: this.endAt ? this.endAt.toISOString() : '',
      roundsPerSession: this.roundsPerSession || DEFAULT_ROUNDS_PER_GAME[gid] || 4,
    }
  }

  public static toScheduleMap(
    models: GameScheduleModel[]
  ): Partial<Record<GameId, ScheduleWindow>> {
    const map: Partial<Record<GameId, ScheduleWindow>> = {}
    for (const model of models) {
      if (model.isKnownGame()) {
        map[model.gameId as GameId] = model.toWindowDTO()
      }
    }
    return map
  }
}
