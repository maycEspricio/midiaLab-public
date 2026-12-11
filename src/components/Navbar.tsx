'use client'

import Link from 'next/link'
import {
  ArrowRightStartOnRectangleIcon,
  BanknotesIcon,
  MoonIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  SunIcon,
  TrophyIcon,
  UserIcon,
} from '@heroicons/react/24/outline'
import { AvatarPreview } from './profile/AvatarPreview'
import type { AvatarConfig, ThemeMode, UserProfile } from '../types'

interface NavbarProps {
  profile: UserProfile
  avatarConfig?: AvatarConfig | null
  nickname?: string | null
  inGame: boolean
  theme: ThemeMode
  isAuthenticated: boolean
  isAdmin: boolean
  onSignOut: () => void
  onToggleTheme: () => void
  onGoHome: () => void
  onOpenShop: () => void
}

export function Navbar({
  profile,
  avatarConfig,
  nickname,
  inGame,
  theme,
  isAuthenticated,
  isAdmin,
  onSignOut,
  onToggleTheme,
  onGoHome,
  onOpenShop,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E2DFD7] bg-[#F7F6F2]/95 backdrop-blur-sm transition-colors dark:border-[#2C2C28] dark:bg-[#111110]/95">
      <div className="flex w-full items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3 lg:px-10 xl:px-12">
        <button
          type="button"
          onClick={onGoHome}
          aria-label="MídiaLab — Ir para o início"
          className="group flex min-h-10 shrink-0 items-center gap-2.5 text-left focus:outline-none sm:min-h-11 sm:gap-3"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#141413] text-[#F7F6F2] dark:bg-[#F4F3EE] dark:text-[#111110]"
          >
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
          <span className="hidden flex-col leading-none min-[430px]:flex">
            <span className="font-display text-base font-bold tracking-tight text-[#141413] dark:text-[#F4F3EE]">
              MídiaLab
            </span>
            <span className="mt-1 hidden text-[11px] font-medium text-[#5A5852] dark:text-[#A19F98] md:block">
              Multimídia & Desenvolvimento
            </span>
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {!inGame && isAuthenticated && (
            <>
              <Link
                href="/ranking"
                title="Ranking"
                aria-label="Abrir ranking"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#E2DFD7] bg-white text-xs font-medium text-[#141413] transition hover:border-[#141413]/30 active:scale-[0.98] dark:border-[#2C2C28] dark:bg-[#191917] dark:text-[#F4F3EE] dark:hover:border-[#5A5852] sm:h-10 sm:w-auto sm:px-3"
              >
                <TrophyIcon className="h-4 w-4 shrink-0 text-[#B45309] dark:text-[#E8A317]" />
                <span className="hidden sm:inline">Ranking</span>
              </Link>
              <Link
                href="/loja"
                title="Loja"
                aria-label="Abrir loja"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#E2DFD7] bg-white text-xs font-medium text-[#141413] transition hover:border-[#141413]/30 active:scale-[0.98] dark:border-[#2C2C28] dark:bg-[#191917] dark:text-[#F4F3EE] dark:hover:border-[#5A5852] sm:h-10 sm:w-auto sm:px-3"
              >
                <ShoppingBagIcon className="h-4 w-4 shrink-0 text-[#5A5852] dark:text-[#A19F98]" />
                <span className="hidden sm:inline">Loja</span>
              </Link>
            </>
          )}

          {isAuthenticated && (
            <div
              className="inline-flex h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-[#E2DFD7] bg-white px-2 text-xs font-semibold text-[#141413] dark:border-[#2C2C28] dark:bg-[#191917] dark:text-[#F4F3EE] sm:h-10 sm:gap-1.5 sm:px-3"
              title="Saldo acumulado"
            >
              <BanknotesIcon className="h-4 w-4 shrink-0 text-[#B45309] dark:text-[#E8A317]" />
              <span className="whitespace-nowrap font-mono">$ {profile.coins}</span>
            </div>
          )}

          {/* Admin shortcut ONLY visible when logged in as ADMIN */}
          {isAdmin && (
            <Link
              href="/admin"
              title="Painel Admin"
              aria-label="Painel Admin"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#141413] bg-[#141413] text-xs font-semibold text-[#F7F6F2] transition hover:bg-[#2B2B28] dark:border-[#F4F3EE] dark:bg-[#F4F3EE] dark:text-[#111110] dark:hover:bg-[#E2DFD7] sm:h-10 sm:w-auto sm:px-3"
            >
              <ShieldCheckIcon className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Painel Admin</span>
            </Link>
          )}

          {/* Profile button (if logged in) OR Login button (if logged out) */}
          {isAuthenticated ? (
            <div className="flex shrink-0 items-center gap-1.5">
              <Link
                href="/perfil"
                className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-[#E2DFD7] bg-white px-1.5 text-xs font-medium text-[#141413] transition hover:border-[#141413]/35 dark:border-[#2C2C28] dark:bg-[#191917] dark:text-[#F4F3EE] sm:h-10 sm:px-2.5"
                title="Configurar perfil e avatar"
              >
                <AvatarPreview config={avatarConfig} size="sm" />
                <span className="hidden max-w-[140px] truncate sm:inline">
                  {nickname ? `${profile.displayName} (${nickname})` : profile.displayName}
                </span>
              </Link>
              <button
                type="button"
                onClick={onSignOut}
                title="Sair da conta"
                aria-label="Sair da conta"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2DFD7] bg-white text-[#5A5852] transition hover:text-[#141413] dark:border-[#2C2C28] dark:bg-[#191917] dark:text-[#A19F98] dark:hover:text-[#F4F3EE] sm:h-10 sm:w-10"
              >
                <ArrowRightStartOnRectangleIcon className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[#D9381E] px-3.5 text-xs font-semibold text-white transition hover:bg-[#BF2E17] dark:bg-[#EE4B2B] sm:h-10 sm:px-4"
            >
              <UserIcon className="h-4 w-4" />
              <span>Entrar</span>
            </Link>
          )}

          {/* Light / Dark Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'
            }
            title={theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2DFD7] bg-white text-[#141413] transition hover:border-[#141413]/30 active:scale-[0.97] dark:border-[#2C2C28] dark:bg-[#191917] dark:text-[#F4F3EE] dark:hover:border-[#5A5852] sm:h-10 sm:w-10"
          >
            {theme === 'dark' ? (
              <SunIcon className="h-4 w-4 text-[#E8A317]" />
            ) : (
              <MoonIcon className="h-4 w-4 text-[#141413]" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
