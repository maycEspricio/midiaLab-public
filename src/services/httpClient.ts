import { ApiClientError } from '@/errors/ApiClientError'
import type { ApiErrorCode } from '@/types'

export class HttpClient {
  private async request<T>(url: string, init?: RequestInit): Promise<T> {
    let response: Response
    try {
      response = await fetch(url, {
        ...init,
        headers: {
          ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
          ...(init?.headers ?? {}),
        },
      })
    } catch {
      throw new ApiClientError(
        'Não foi possível se conectar ao servidor. Verifique sua conexão.',
        503,
        'SERVICE_UNAVAILABLE'
      )
    }

    const data = (await response.json().catch(() => ({}))) as Record<
      string,
      unknown
    >

    if (!response.ok) {
      const message =
        typeof data.error === 'string' && data.error.trim().length > 0
          ? data.error
          : response.status >= 500
            ? 'Erro interno do servidor. Tente novamente em instantes.'
            : 'Não foi possível concluir a requisição.'

      const code: ApiErrorCode =
        typeof data.code === 'string'
          ? (data.code as ApiErrorCode)
          : response.status >= 500
            ? 'INTERNAL_SERVER_ERROR'
            : 'BAD_REQUEST'

      const details =
        data.details && typeof data.details === 'object'
          ? (data.details as Record<string, string[]>)
          : undefined

      throw new ApiClientError(message, response.status, code, {
        details,
        extra: data,
      })
    }

    return data as T
  }

  public get<T>(url: string, init?: RequestInit): Promise<T> {
    return this.request<T>(url, { ...init, method: 'GET' })
  }

  public post<T>(url: string, body?: unknown, init?: RequestInit): Promise<T> {
    return this.request<T>(url, {
      ...init,
      method: 'POST',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  }

  public put<T>(url: string, body?: unknown, init?: RequestInit): Promise<T> {
    return this.request<T>(url, {
      ...init,
      method: 'PUT',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  }

  public patch<T>(url: string, body?: unknown, init?: RequestInit): Promise<T> {
    return this.request<T>(url, {
      ...init,
      method: 'PATCH',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  }

  public delete<T>(url: string, init?: RequestInit): Promise<T> {
    return this.request<T>(url, { ...init, method: 'DELETE' })
  }
}

export const httpClient = new HttpClient()
