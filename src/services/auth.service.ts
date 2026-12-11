import { httpClient } from './httpClient'

export class AuthService {
  public register(payload: {
    name: string
    email: string
    password: string
  }): Promise<{ user: { id: string; name: string; email: string } }> {
    return httpClient.post('/api/auth/register', payload)
  }

  public request2FA(payload: {
    email: string
    password: string
  }): Promise<{ requires2FA: boolean; message: string }> {
    return httpClient.post('/api/auth/2fa/request', payload)
  }
}

export const authService = new AuthService()
