'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  EnvelopeIcon,
  LockClosedIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline'
import { ErrorBoundaryView } from '@/errors/ErrorBoundaryView'
import { useAuthFlow, useTheme } from '@/hooks'
import { checkPasswordRules } from '@/lib/password'

export function LoginView() {
  useTheme()
  const {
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
  } = useAuthFlow()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')

  const handleGoogleLogin = async () => {
    await loginWithGoogle()
  }

  const handleRequest2FA = async (e: React.FormEvent) => {
    e.preventDefault()
    await request2FA(email, password)
  }

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault()
    await verifyCode(email, password, code)
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    await registerAccount(name, email, password)
  }

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#141413] transition-colors dark:bg-[#111110] dark:text-[#F4F3EE]">
      <header className="border-b border-[#E2DFD7] bg-[#F7F6F2] dark:border-[#2C2C28] dark:bg-[#111110]">
        <div className="flex w-full items-center justify-between px-4 py-3 sm:px-6 lg:px-10 xl:px-12">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#E2DFD7] bg-white px-3 text-xs font-medium text-[#141413] transition hover:border-[#141413]/30 dark:border-[#2C2C28] dark:bg-[#191917] dark:text-[#F4F3EE]"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            Voltar ao MídiaLab
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-md flex-col justify-center px-4 py-12 sm:px-6">
        <div className="rounded-xl border border-[#E2DFD7] bg-white p-6 dark:border-[#2C2C28] dark:bg-[#191917] sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#141413] text-[#F7F6F2] dark:bg-[#F4F3EE] dark:text-[#111110]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                <path
                  d="M4 17V7l5 5 5-5v10"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="19" cy="16" r="2.2" fill="#D9381E" />
              </svg>
            </span>
            <span className="font-display text-base font-bold">MídiaLab</span>
          </div>

          <h1 className="mt-5 font-display text-2xl font-bold">
            {mode === 'register'
              ? 'Criar conta'
              : step === 'code'
                ? 'Verificação em duas etapas'
                : 'Entrar na plataforma'}
          </h1>
          <p className="mt-1 text-xs text-[#5A5852] dark:text-[#A19F98]">
            {mode === 'register'
              ? 'Cadastre-se para salvar pontos ($) e acessar os jogos da sua turma.'
              : step === 'code'
                ? 'Digite o código de 6 dígitos enviado para o seu e-mail.'
                : 'Entre com Google ou use e-mail e senha com código por e-mail.'}
          </p>

          {/* Google OAuth Button */}
          {step === 'credentials' && (
            <>
              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleLogin}
                className="mt-6 flex min-h-11 w-full items-center justify-center gap-2.5 rounded-lg border border-[#D4D0C5] bg-white px-4 text-xs font-semibold text-[#141413] transition hover:bg-[#F7F6F2] active:scale-[0.99] dark:border-[#3A3A34] dark:bg-[#111110] dark:text-[#F4F3EE] dark:hover:bg-[#22221F]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                  />
                </svg>
                Continuar com Google
              </button>

              <div className="my-5 flex items-center gap-3 text-[11px] text-[#5A5852] dark:text-[#A19F98]">
                <span className="h-px flex-1 bg-[#E2DFD7] dark:bg-[#2C2C28]" />
                <span>ou com e-mail e senha</span>
                <span className="h-px flex-1 bg-[#E2DFD7] dark:bg-[#2C2C28]" />
              </div>
            </>
          )}

          {info && (
            <div className="mb-4 flex items-start gap-2 rounded-lg border border-[#15803D]/35 bg-[#15803D]/10 p-3 text-xs text-[#15803D] dark:text-[#4ADE80]">
              <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{info}</span>
            </div>
          )}

          {error && (
            <div className="mb-4">
              <ErrorBoundaryView
                compact
                error={error}
                onDismiss={clearError}
              />
            </div>
          )}

          {mode === 'register' ? (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium">Nome</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full rounded-lg border border-[#D4D0C5] bg-white px-3.5 py-2.5 text-sm focus:border-[#D9381E] focus:outline-none dark:border-[#3A3A34] dark:bg-[#111110]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">E-mail</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@exemplo.com"
                  className="w-full rounded-lg border border-[#D4D0C5] bg-white px-3.5 py-2.5 text-sm focus:border-[#D9381E] focus:outline-none dark:border-[#3A3A34] dark:bg-[#111110]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">
                  Senha forte
                </label>
                <input
                  type="password"
                  required
                  minLength={10}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mín. 10 caracteres"
                  className="w-full rounded-lg border border-[#D4D0C5] bg-white px-3.5 py-2.5 text-sm focus:border-[#D9381E] focus:outline-none dark:border-[#3A3A34] dark:bg-[#111110]"
                />
                <ul className="mt-2.5 space-y-1 text-[11px]">
                  {checkPasswordRules(password).map((rule) => (
                    <li
                      key={rule.id}
                      className={`flex items-center gap-1.5 ${
                        rule.passed
                          ? 'font-medium text-[#15803D] dark:text-[#4ADE80]'
                          : 'text-[#5A5852] dark:text-[#A19F98]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          rule.passed
                            ? 'bg-[#15803D] dark:bg-[#4ADE80]'
                            : 'bg-[#D4D0C5] dark:bg-[#3A3A34]'
                        }`}
                      />
                      {rule.label}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="submit"
                disabled={
                  loading ||
                  !checkPasswordRules(password).every((r) => r.passed)
                }
                className="min-h-11 w-full rounded-lg bg-[#D9381E] text-sm font-semibold text-white transition hover:bg-[#BF2E17] disabled:opacity-50 dark:bg-[#EE4B2B]"
              >
                {loading ? 'Criando conta...' : 'Criar conta'}
              </button>
            </form>
          ) : step === 'credentials' ? (
            <form onSubmit={handleRequest2FA} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium">E-mail</label>
                <div className="relative">
                  <EnvelopeIcon className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#8A877F]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="voce@exemplo.com"
                    className="w-full rounded-lg border border-[#D4D0C5] bg-white py-2.5 pl-9 pr-3.5 text-sm focus:border-[#D9381E] focus:outline-none dark:border-[#3A3A34] dark:bg-[#111110]"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Senha</label>
                <div className="relative">
                  <LockClosedIcon className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#8A877F]" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-lg border border-[#D4D0C5] bg-white py-2.5 pl-9 pr-3.5 text-sm focus:border-[#D9381E] focus:outline-none dark:border-[#3A3A34] dark:bg-[#111110]"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="min-h-11 w-full rounded-lg bg-[#D9381E] text-sm font-semibold text-white transition hover:bg-[#BF2E17] disabled:opacity-60 dark:bg-[#EE4B2B]"
              >
                {loading
                  ? 'Enviando código...'
                  : 'Enviar código de verificação'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyCode} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium">
                  <ShieldCheckIcon className="h-4 w-4 text-[#D9381E] dark:text-[#EE4B2B]" />
                  Código de 6 dígitos
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  autoFocus
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="000000"
                  className="w-full rounded-lg border border-[#D4D0C5] bg-white px-4 py-3 text-center font-mono text-2xl font-bold tracking-[0.4em] focus:border-[#D9381E] focus:outline-none dark:border-[#3A3A34] dark:bg-[#111110]"
                />
              </div>

              <button
                type="submit"
                disabled={loading || code.length < 6}
                className="min-h-11 w-full rounded-lg bg-[#D9381E] text-sm font-semibold text-white transition hover:bg-[#BF2E17] disabled:opacity-50 dark:bg-[#EE4B2B]"
              >
                {loading ? 'Verificando...' : 'Confirmar e entrar'}
              </button>

              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setStep('credentials')
                    setCode('')
                    clearError()
                    setInfo('')
                  }}
                  className="text-[#5A5852] underline hover:text-[#141413] dark:text-[#A19F98] dark:hover:text-[#F4F3EE]"
                >
                  Voltar
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleRequest2FA}
                  className="font-medium text-[#D9381E] hover:underline dark:text-[#EE4B2B]"
                >
                  Reenviar código
                </button>
              </div>
            </form>
          )}

          {step === 'credentials' && (
            <div className="mt-6 border-t border-[#E2DFD7] pt-4 text-center text-xs text-[#5A5852] dark:border-[#2C2C28] dark:text-[#A19F98]">
              {mode === 'login' ? (
                <>
                  Ainda não tem conta?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('register')
                      clearError()
                      setInfo('')
                    }}
                    className="font-semibold text-[#141413] underline dark:text-[#F4F3EE]"
                  >
                    Criar conta
                  </button>
                </>
              ) : (
                <>
                  Já tem uma conta?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login')
                      clearError()
                      setInfo('')
                    }}
                    className="font-semibold text-[#141413] underline dark:text-[#F4F3EE]"
                  >
                    Entrar
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
