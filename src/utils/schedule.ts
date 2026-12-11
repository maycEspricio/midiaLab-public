import { ScheduleWindow } from '../types'

export type AccessStatus = 'open' | 'scheduled' | 'expired' | 'locked'

export interface AccessEvaluation {
  status: AccessStatus
  canPlay: boolean
  label: string
  detail: string
  remainingMs?: number
  startsInMs?: number
}

export function toLocalDateTimeInput(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  const y = date.getFullYear()
  const m = pad(date.getMonth() + 1)
  const d = pad(date.getDate())
  const h = pad(date.getHours())
  const min = pad(date.getMinutes())
  return `${y}-${m}-${d}T${h}:${min}`
}

export function formatDateTimeBR(isoLocal: string): string {
  if (!isoLocal) return 'Não definido'
  const date = new Date(isoLocal)
  if (Number.isNaN(date.getTime())) return 'Data inválida'
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatDuration(ms: number): string {
  if (ms <= 0) return '00:00'
  const totalSeconds = Math.floor(ms / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const pad = (n: number) => String(n).padStart(2, '0')

  if (days > 0) {
    return `${days}d ${pad(hours)}h ${pad(minutes)}m`
  }
  if (hours > 0) {
    return `${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`
  }
  return `${pad(minutes)}m ${pad(seconds)}s`
}

export function evaluateGameAccess(
  schedule: ScheduleWindow | undefined,
  now: Date
): AccessEvaluation {
  if (!schedule || schedule.forceLocked || !schedule.enabled) {
    return {
      status: 'locked',
      canPlay: false,
      label: 'Bloqueado',
      detail: 'Aguardando liberação pelo administrador.',
    }
  }

  const start = new Date(schedule.startAt)
  const end = new Date(schedule.endAt)

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) {
    return {
      status: 'locked',
      canPlay: false,
      label: 'Sem janela válida',
      detail: 'O administrador ainda não definiu um horário válido.',
    }
  }

  const nowMs = now.getTime()
  const startMs = start.getTime()
  const endMs = end.getTime()

  if (nowMs < startMs) {
    const startsInMs = startMs - nowMs
    return {
      status: 'scheduled',
      canPlay: false,
      label: 'Agendado',
      detail: `Libera em ${formatDateTimeBR(schedule.startAt)}`,
      startsInMs,
    }
  }

  if (nowMs > endMs) {
    return {
      status: 'expired',
      canPlay: false,
      label: 'Encerrado',
      detail: `Janela encerrada em ${formatDateTimeBR(schedule.endAt)}`,
    }
  }

  return {
    status: 'open',
    canPlay: true,
    label: 'Liberado agora',
    detail: `Disponível até ${formatDateTimeBR(schedule.endAt)}`,
    remainingMs: endMs - nowMs,
  }
}
