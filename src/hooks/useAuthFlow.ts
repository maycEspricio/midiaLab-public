'use client'

import { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import { ApiClientError } from '@/errors/ApiClientError'
import { authService } from '@/services'
import { useErrorState } from './useErrorState'

export function useAuthFlow() {
  const router = useRouter()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [step, setStep] = useState<'credentials' | 'code'>('credentials')
  const [loading, setLoading] = useState(false)
  const [info, setInfo] = useState('')
  const { error, captureError, clearError } = useErrorState()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('deactivated') === '1') {
      captureError(
        new ApiClientError(
          'Sua conta foi desativada pelo administrador.',
          403,
          'FORBIDDEN'
        )
      )
    } else if (params.get('error')) {
      const authErr = params.get('error')
      if (authErr === 'AccessDenied') {
        captureError(
          new ApiClientError(
            'Acesso não autorizado. Verifique com o administrador.',
            403,
            'FORBIDDEN'
          )
        )
      } else {
        captureError(
          new ApiClientError(
            'Não foi possível concluir o acesso no momento. Tente novamente em instantes.',
            500,
            'INTERNAL_SERVER_ERROR'
          )
        )
      }
    }
  }, [captureError])

  const loginWithGoogle = useCallback(async () => {
    clearError()
    setLoading(true)
    await signIn('google', { callbackUrl: '/' })
  }, [clearError])

  const request2FA = useCallback(
    async (email: string, password: string) => {
      clearError()
      setInfo('')
      setLoading(true)
      try {
        const data = await authService.request2FA({ email, password })
        setInfo(
          data.message || `Enviamos um código de 6 dígitos para ${email}.`
        )
        setStep('code')
      } catch (err) {
        captureError(err)
      } finally {
        setLoading(false)
      }
    },
    [clearError, captureError]
  )

  const verifyCode = useCallback(
    async (email: string, password: string, code: string) => {
      clearError()
      setLoading(true)
      try {
        const result = await signIn('credentials', {
          email,
          password,
          code: code.trim(),
          redirect: false,
        })

        if (result?.error) {
          captureError(
            new ApiClientError(
              'Código inválido, expirado ou tentativas excedidas.',
              401,
              'UNAUTHORIZED'
            )
          )
          return
        }

        router.push('/')
        router.refresh()
      } catch (err) {
        captureError(err)
      } finally {
        setLoading(false)
      }
    },
    [clearError, captureError, router]
  )

  const registerAccount = useCallback(
    async (name: string, email: string, password: string) => {
      clearError()
      setInfo('')
      setLoading(true)
      try {
        await authService.register({ name, email, password })

        setMode('login')
        try {
          const twoFaData = await authService.request2FA({ email, password })
          setInfo(
            twoFaData.message ||
              `Conta criada! Enviamos o código de verificação para ${email}.`
          )
          setStep('code')
        } catch (twoFaErr) {
          setInfo('Conta criada com sucesso.')
          captureError(twoFaErr)
          setStep('credentials')
        }
      } catch (err) {
        captureError(err)
      } finally {
        setLoading(false)
      }
    },
    [clearError, captureError]
  )

  return {
    mode,
    setMode,
    step,
    setStep,
    loading,
    info,
    setInfo,
    error,
    clearError,
    loginWithGoogle,
    request2FA,
    verifyCode,
    registerAccount,
  }
}
