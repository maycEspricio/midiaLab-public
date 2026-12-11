'use client'

import { useCallback, useEffect, useState } from 'react'
import { signOut, useSession } from 'next-auth/react'
import { ApiClientError } from '@/errors/ApiClientError'
import { DEFAULT_AVATAR_CONFIG } from '@/lib/avatar'
import { profileService } from '@/services'
import type { AvatarConfig, ProfileApiData } from '@/types'
import { useErrorState } from './useErrorState'

export function useProfile() {
  const { status, update: updateSession } = useSession()
  const [profile, setProfile] = useState<ProfileApiData | null>(null)
  const [nickname, setNickname] = useState('')
  const [avatar, setAvatar] = useState<AvatarConfig>(DEFAULT_AVATAR_CONFIG)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [savedMsg, setSavedMsg] = useState('')
  const [deleting, setDeleting] = useState(false)

  const { error, captureError, clearError } = useErrorState()
  const {
    error: deleteError,
    captureError: captureDeleteError,
    clearError: clearDeleteError,
  } = useErrorState()

  useEffect(() => {
    if (status === 'loading') return
    if (status === 'unauthenticated') {
      setLoading(false)
      return
    }

    let cancelled = false
    profileService
      .getProfile()
      .then((data) => {
        if (cancelled) return
        if (data.profile) {
          setProfile(data.profile)
          setNickname(data.profile.nickname || '')
          setAvatar(data.profile.avatarConfig || DEFAULT_AVATAR_CONFIG)
        }
      })
      .catch(async (err) => {
        if (cancelled) return
        if (err instanceof ApiClientError && err.status === 401) {
          await signOut({ callbackUrl: '/login?deactivated=1' })
          return
        }
        captureError(err)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [status, captureError])

  const saveProfile = useCallback(async () => {
    setSaving(true)
    clearError()
    setSavedMsg('')
    try {
      const data = await profileService.updateProfile({
        nickname,
        avatarConfig: avatar,
      })
      setProfile((prev) =>
        prev
          ? {
              ...prev,
              nickname: data.profile?.nickname ?? '',
              avatarConfig: data.profile?.avatarConfig ?? avatar,
            }
          : prev
      )
      await updateSession()
      setSavedMsg('Personagem e apelido salvos!')
      window.setTimeout(() => setSavedMsg(''), 2500)
    } catch (err) {
      captureError(err)
    } finally {
      setSaving(false)
    }
  }, [nickname, avatar, updateSession, clearError, captureError])

  const deleteAccount = useCallback(async () => {
    setDeleting(true)
    clearDeleteError()
    try {
      await profileService.deleteAccount()
      await signOut({ callbackUrl: '/' })
    } catch (err) {
      captureDeleteError(err)
    } finally {
      setDeleting(false)
    }
  }, [clearDeleteError, captureDeleteError])

  return {
    status,
    profile,
    nickname,
    setNickname,
    avatar,
    setAvatar,
    loading,
    saving,
    savedMsg,
    deleting,
    error,
    clearError,
    deleteError,
    clearDeleteError,
    saveProfile,
    deleteAccount,
  }
}
