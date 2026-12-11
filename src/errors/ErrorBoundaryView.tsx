'use client'

import Link from 'next/link'
import {
  ArrowPathIcon,
  ExclamationTriangleIcon,
  HomeIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import type { RenderableErrorState } from '@/types'

interface ErrorBoundaryViewProps {
  error: RenderableErrorState
  compact?: boolean
  onRetry?: () => void
  onDismiss?: () => void
}

export function ErrorBoundaryView({
  error,
  compact = false,
  onRetry,
  onDismiss,
}: ErrorBoundaryViewProps) {
  const isServer = error.category === 'server'
  const fieldEntries = error.fieldErrors
    ? Object.entries(error.fieldErrors).filter(([, msgs]) => msgs.length > 0)
    : []

  if (compact) {
    return (
      <div
        role="alert"
        className={`rounded-xl border p-4 text-xs ${
          isServer
            ? 'border-[#B91C1C]/35 bg-[#B91C1C]/8 text-[#991B1B] dark:border-[#F87171]/35 dark:bg-[#B91C1C]/15 dark:text-[#FCA5A5]'
            : 'border-[#D97706]/35 bg-[#D97706]/10 text-[#92400E] dark:border-[#FBBF24]/35 dark:bg-[#D97706]/15 dark:text-[#FDE68A]'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <ExclamationTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-black/10 px-1.5 py-0.5 font-mono text-[10px] font-bold dark:bg-white/10">
                  HTTP {error.status}
                </span>
                <span className="font-semibold">{error.title}</span>
              </div>
              <p className="mt-1 leading-relaxed">{error.message}</p>
              {fieldEntries.length > 0 && (
                <ul className="mt-2 list-disc space-y-0.5 pl-4 text-[11px]">
                  {fieldEntries.map(([field, msgs]) => (
                    <li key={field}>
                      {field !== '_root' && (
                        <span className="font-mono font-semibold">{field}: </span>
                      )}
                      {msgs.join(', ')}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center gap-1 rounded-lg border border-current/25 px-2.5 py-1 text-[11px] font-semibold transition hover:bg-black/5 dark:hover:bg-white/5"
              >
                <ArrowPathIcon className="h-3.5 w-3.5" />
                Tentar novamente
              </button>
            )}
            {onDismiss && (
              <button
                type="button"
                onClick={onDismiss}
                aria-label="Fechar alerta de erro"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
              >
                <XMarkIcon className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-[65vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-[#E2DFD7] bg-white p-7 text-center shadow-sm dark:border-[#2C2C28] dark:bg-[#191917]">
        <div
          className={`mx-auto inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs font-bold ${
            isServer
              ? 'bg-[#B91C1C]/12 text-[#B91C1C] dark:text-[#F87171]'
              : 'bg-[#D97706]/14 text-[#B45309] dark:text-[#FBBF24]'
          }`}
        >
          <ExclamationTriangleIcon className="h-4 w-4" />
          Erro {error.status}
        </div>

        <h1 className="mt-4 font-display text-2xl font-bold text-[#141413] dark:text-[#F4F3EE]">
          {error.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#5A5852] dark:text-[#A19F98]">
          {error.message}
        </p>

        {fieldEntries.length > 0 && (
          <div className="mt-4 rounded-xl border border-[#E2DFD7] bg-[#F7F6F2] p-3 text-left text-xs dark:border-[#2C2C28] dark:bg-[#111110]">
            <ul className="list-disc space-y-1 pl-4 text-[#5A5852] dark:text-[#A19F98]">
              {fieldEntries.map(([field, msgs]) => (
                <li key={field}>
                  {field !== '_root' && (
                    <span className="font-mono font-semibold text-[#141413] dark:text-[#F4F3EE]">
                      {field}:{' '}
                    </span>
                  )}
                  {msgs.join(', ')}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#D9381E] px-5 text-xs font-semibold text-white transition hover:bg-[#BF2E17] dark:bg-[#EE4B2B]"
            >
              <ArrowPathIcon className="h-4 w-4" />
              Tentar novamente
            </button>
          )}
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#E2DFD7] bg-[#F7F6F2] px-5 text-xs font-semibold text-[#141413] transition hover:border-[#141413]/30 dark:border-[#2C2C28] dark:bg-[#111110] dark:text-[#F4F3EE]"
          >
            <HomeIcon className="h-4 w-4" />
            Voltar ao MídiaLab
          </Link>
        </div>
      </div>
    </div>
  )
}
