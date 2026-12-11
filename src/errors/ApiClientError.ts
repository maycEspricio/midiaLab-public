import type { ApiErrorCode } from '@/types'

export class ApiClientError extends Error {
  public readonly status: number
  public readonly code: ApiErrorCode
  public readonly details?: Record<string, string[]>
  public readonly extra?: Record<string, unknown>

  constructor(
    message: string,
    status: number,
    code: ApiErrorCode = status >= 500 ? 'INTERNAL_SERVER_ERROR' : 'BAD_REQUEST',
    options?: {
      details?: Record<string, string[]>
      extra?: Record<string, unknown>
    }
  ) {
    super(message)
    this.name = 'ApiClientError'
    this.status = status
    this.code = code
    this.details = options?.details
    this.extra = options?.extra
    Object.setPrototypeOf(this, new.target.prototype)
  }

  public isClientError(): boolean {
    return this.status >= 400 && this.status < 500
  }

  public isServerError(): boolean {
    return this.status >= 500
  }
}
