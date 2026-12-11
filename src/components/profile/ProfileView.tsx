'use client'

import Link from 'next/link'
import { useState } from 'react'
import { signOut } from 'next-auth/react'
import {
  ArrowLeftIcon,
  ArrowRightStartOnRectangleIcon,
  BanknotesIcon,
  CheckCircleIcon,
  LockClosedIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'
import { AvatarPreview } from './AvatarPreview'
import { ErrorBoundaryView } from '@/errors/ErrorBoundaryView'
import { useProfile, useTheme } from '@/hooks'
import {
  AVATAR_ACCESSORY_OPTIONS,
  AVATAR_BG_OPTIONS,
  AVATAR_HAIR_OPTIONS,
  AVATAR_SHIRT_OPTIONS,
  AVATAR_SKIN_OPTIONS,
} from '@/lib/avatar'

export function ProfileView() {
  useTheme()
  const {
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
  } = useProfile()
  const [confirmDeleteText, setConfirmDeleteText] = useState('')

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    await saveProfile()
  }

  const handleDeleteAccount = async () => {
    if (confirmDeleteText.trim().toUpperCase() !== 'EXCLUIR') return
    await deleteAccount()
  }

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#141413] transition-colors dark:bg-[#111110] dark:text-[#F4F3EE]">
      <header className="border-b border-[#E2DFD7] bg-[#F7F6F2] dark:border-[#2C2C28] dark:bg-[#111110]">
        <div className="flex w-full items-center justify-between px-4 py-3 sm:px-6 lg:px-10 xl:px-12">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#E2DFD7] bg-white px-3 text-xs font-medium transition hover:border-[#141413]/30 dark:border-[#2C2C28] dark:bg-[#191917]"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            Voltar ao MídiaLab
          </Link>

          {status === 'authenticated' && (
            <button
              type="button"
              onClick={() => void signOut({ callbackUrl: '/' })}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#E2DFD7] bg-white px-3 text-xs font-medium text-[#5A5852] hover:text-[#141413] dark:border-[#2C2C28] dark:bg-[#191917] dark:text-[#A19F98]"
            >
              <ArrowRightStartOnRectangleIcon className="h-4 w-4" />
              Sair
            </button>
          )}
        </div>
      </header>

      <main className="w-full px-4 py-8 sm:px-6 lg:px-10 xl:px-12">
        {loading || status === 'loading' ? (
          <div className="h-64 animate-pulse rounded-xl border border-[#E2DFD7] bg-white dark:border-[#2C2C28] dark:bg-[#191917]" />
        ) : status === 'unauthenticated' || !profile ? (
          <div className="mx-auto mt-10 max-w-md rounded-xl border border-[#E2DFD7] bg-white p-6 text-center dark:border-[#2C2C28] dark:bg-[#191917]">
            <LockClosedIcon className="mx-auto h-7 w-7 text-[#D9381E] dark:text-[#EE4B2B]" />
            <h1 className="mt-3 font-display text-xl font-bold">
              Faça login para configurar seu perfil
            </h1>
            <p className="mt-1.5 text-xs text-[#5A5852] dark:text-[#A19F98]">
              A personalização de avatar, apelido e acompanhamento de pontos fica
              disponível apenas para contas autenticadas.
            </p>
            <Link
              href="/login"
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#D9381E] px-6 text-xs font-semibold text-white transition hover:bg-[#BF2E17] dark:bg-[#EE4B2B]"
            >
              Entrar na minha conta
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Character Summary Card */}
            <section className="rounded-xl border border-[#E2DFD7] bg-white p-6 dark:border-[#2C2C28] dark:bg-[#191917] lg:col-span-5">
              <div className="flex flex-col items-center text-center">
                <AvatarPreview config={avatar} size="lg" />

                <h1 className="mt-4 font-display text-2xl font-bold">
                  {profile.name}
                </h1>
                {nickname.trim() && (
                  <p className="mt-0.5 font-mono text-xs font-semibold text-[#D9381E] dark:text-[#EE4B2B]">
                    @{nickname.trim()}
                  </p>
                )}
                <p className="mt-1 text-xs text-[#5A5852] dark:text-[#A19F98]">
                  {profile.email}
                </p>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-[#E2DFD7] pt-5 text-xs dark:border-[#2C2C28]">
                <div className="flex items-center justify-between">
                  <span className="text-[#5A5852] dark:text-[#A19F98]">
                    Nome real
                  </span>
                  <span className="font-semibold">{profile.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-[#5A5852] dark:text-[#A19F98]">
                    <UserGroupIcon className="h-3.5 w-3.5" />
                    Turma
                  </span>
                  <span className="font-semibold">
                    {profile.classGroup
                      ? `${profile.classGroup.name} (${profile.classGroup.code})`
                      : 'Aguardando vínculo'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-[#5A5852] dark:text-[#A19F98]">
                    <BanknotesIcon className="h-3.5 w-3.5" />
                    Saldo acumulado
                  </span>
                  <span className="font-mono font-bold">$ {profile.coins}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#5A5852] dark:text-[#A19F98]">
                    Partidas concluídas
                  </span>
                  <span className="font-mono font-semibold">
                    {profile.gamesPlayed}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#5A5852] dark:text-[#A19F98]">
                    Melhor nota
                  </span>
                  <span className="font-mono font-semibold">
                    {profile.bestScore !== null
                      ? `${profile.bestScore.toFixed(1)}%`
                      : '—'}
                  </span>
                </div>
              </div>
            </section>

            {/* Limited Avatar & Nickname Editor */}
            <form
              onSubmit={handleSave}
              className="space-y-6 rounded-xl border border-[#E2DFD7] bg-white p-6 dark:border-[#2C2C28] dark:bg-[#191917] lg:col-span-7"
            >
              <div>
                <h2 className="font-display text-xl font-bold">
                  Personagem e Apelido
                </h2>
                <p className="mt-1 text-xs text-[#5A5852] dark:text-[#A19F98]">
                  Seu nome real permanece visível no cadastro. Você pode definir
                  um apelido e personalizar o avatar básico inicial.
                </p>
              </div>

              <div>
                <label
                  htmlFor="nickname-input"
                  className="mb-1.5 block text-xs font-semibold"
                >
                  Apelido (opcional, até 24 caracteres)
                </label>
                <input
                  id="nickname-input"
                  type="text"
                  maxLength={24}
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="Ex.: PixelMaster"
                  className="w-full rounded-lg border border-[#D4D0C5] bg-white px-3.5 py-2.5 text-sm focus:border-[#D9381E] focus:outline-none dark:border-[#3A3A34] dark:bg-[#111110]"
                />
              </div>

              {/* Background (4 options) */}
              <div>
                <div className="mb-2 text-xs font-semibold">Fundo</div>
                <div className="flex flex-wrap gap-2">
                  {AVATAR_BG_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAvatar((a) => ({ ...a, bg: opt.id }))}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                        avatar.bg === opt.id
                          ? 'border-[#D9381E] bg-[#D9381E]/8 dark:border-[#EE4B2B]'
                          : 'border-[#E2DFD7] dark:border-[#2C2C28]'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-black/15"
                        style={{ backgroundColor: opt.id }}
                      />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Skin Tone (4 options) */}
              <div>
                <div className="mb-2 text-xs font-semibold">Tom de pele</div>
                <div className="flex flex-wrap gap-2">
                  {AVATAR_SKIN_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAvatar((a) => ({ ...a, skin: opt.id }))}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                        avatar.skin === opt.id
                          ? 'border-[#D9381E] bg-[#D9381E]/8 dark:border-[#EE4B2B]'
                          : 'border-[#E2DFD7] dark:border-[#2C2C28]'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-black/15"
                        style={{ backgroundColor: opt.id }}
                      />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hair (3 options) & Accessory (2 options) */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="mb-2 text-xs font-semibold">Cabelo</div>
                  <div className="flex flex-wrap gap-2">
                    {AVATAR_HAIR_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setAvatar((a) => ({ ...a, hair: opt.id }))
                        }
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                          avatar.hair === opt.id
                            ? 'border-[#D9381E] bg-[#D9381E]/8 dark:border-[#EE4B2B]'
                            : 'border-[#E2DFD7] dark:border-[#2C2C28]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-2 text-xs font-semibold">Acessório</div>
                  <div className="flex flex-wrap gap-2">
                    {AVATAR_ACCESSORY_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setAvatar((a) => ({ ...a, accessory: opt.id }))
                        }
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                          avatar.accessory === opt.id
                            ? 'border-[#D9381E] bg-[#D9381E]/8 dark:border-[#EE4B2B]'
                            : 'border-[#E2DFD7] dark:border-[#2C2C28]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Shirt (4 options) */}
              <div>
                <div className="mb-2 text-xs font-semibold">Camiseta</div>
                <div className="flex flex-wrap gap-2">
                  {AVATAR_SHIRT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setAvatar((a) => ({ ...a, shirt: opt.id }))
                      }
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                        avatar.shirt === opt.id
                          ? 'border-[#D9381E] bg-[#D9381E]/8 dark:border-[#EE4B2B]'
                          : 'border-[#E2DFD7] dark:border-[#2C2C28]'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-black/15"
                        style={{ backgroundColor: opt.id }}
                      />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <p className="rounded-lg border border-[#E2DFD7] bg-[#F7F6F2] px-3.5 py-2.5 text-[11px] text-[#5A5852] dark:border-[#2C2C28] dark:bg-[#111110] dark:text-[#A19F98]">
                Opções iniciais limitadas. Novos estilos, molduras e acessórios
                poderão ser adquiridos futuramente na Loja com seus pontos ($).
              </p>

              {error && (
                <ErrorBoundaryView
                  compact
                  error={error}
                  onDismiss={clearError}
                />
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                {savedMsg ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] dark:text-[#4ADE80]">
                    <CheckCircleIcon className="h-4 w-4" />
                    {savedMsg}
                  </span>
                ) : (
                  <span />
                )}

                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-11 rounded-lg bg-[#D9381E] px-6 text-xs font-semibold text-white transition hover:bg-[#BF2E17] disabled:opacity-60 dark:bg-[#EE4B2B]"
                >
                  {saving ? 'Salvando...' : 'Salvar personagem'}
                </button>
              </div>
            </form>

            {/* Danger Zone: Self-delete account */}
            <section className="rounded-xl border border-[#B91C1C]/35 bg-white p-6 dark:bg-[#191917] lg:col-span-12">
              <h2 className="font-display text-base font-bold text-[#B91C1C] dark:text-[#F87171]">
                Excluir minha conta
              </h2>
              <p className="mt-1 text-xs text-[#5A5852] dark:text-[#A19F98]">
                Esta ação remove permanentemente sua conta, seu saldo ($) e suas
                camisas adquiridas. Apenas você pode excluir a própria conta
                {profile.role === 'ADMIN'
                  ? ' (como administrador, é necessário haver outro administrador ativo cadastrado).'
                  : '.'}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  value={confirmDeleteText}
                  onChange={(e) => setConfirmDeleteText(e.target.value)}
                  placeholder="Digite EXCLUIR para confirmar"
                  className="w-60 rounded-lg border border-[#D4D0C5] bg-white px-3 py-2 font-mono text-xs uppercase focus:border-[#B91C1C] focus:outline-none dark:border-[#3A3A34] dark:bg-[#111110]"
                />
                <button
                  type="button"
                  disabled={
                    deleting ||
                    confirmDeleteText.trim().toUpperCase() !== 'EXCLUIR'
                  }
                  onClick={handleDeleteAccount}
                  className="min-h-10 rounded-lg bg-[#B91C1C] px-4 text-xs font-semibold text-white transition hover:bg-[#991B1B] disabled:opacity-45"
                >
                  {deleting ? 'Excluindo...' : 'Excluir conta permanentemente'}
                </button>
              </div>

              {deleteError && (
                <div className="mt-3">
                  <ErrorBoundaryView
                    compact
                    error={deleteError}
                    onDismiss={clearDeleteError}
                  />
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  )
}
