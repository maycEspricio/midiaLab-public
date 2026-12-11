import type { AvatarConfig, GameId, ProfileApiData } from '@/types'
import { httpClient } from './httpClient'

export class ProfileService {
  public getProfile(): Promise<{ profile: ProfileApiData }> {
    return httpClient.get('/api/profile')
  }

  public updateProfile(payload: {
    nickname?: string
    avatarConfig?: AvatarConfig
  }): Promise<{
    profile: {
      id: string
      name: string | null
      nickname: string | null
      avatarConfig: AvatarConfig
    }
  }> {
    return httpClient.patch('/api/profile', payload)
  }

  public deleteAccount(): Promise<{ deleted: boolean }> {
    return httpClient.delete('/api/profile')
  }

  public recordScore(payload: {
    gameId: GameId
    scorePercent: number
    coinsEarned: number
    avgResponseRatio?: number
  }): Promise<{ saved: boolean; coins?: number }> {
    return httpClient.post('/api/profile/score', payload)
  }
}

export const profileService = new ProfileService()
