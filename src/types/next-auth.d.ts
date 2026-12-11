import type { DefaultSession } from 'next-auth'
import type { AvatarConfig } from '@/types'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      role: string
      coins: number
      nickname: string | null
      classGroupId: string | null
      classGroupName: string | null
      avatarConfig: AvatarConfig | null
    } & DefaultSession['user']
  }
}
