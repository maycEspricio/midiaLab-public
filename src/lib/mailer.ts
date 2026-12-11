import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === 'true', // true para 465, false para 587
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

function getResendApiKey(): string | null {
  if (process.env.RESEND_API_KEY?.trim()) {
    return process.env.RESEND_API_KEY.trim()
  }
  const smtpPass = process.env.SMTP_PASS?.trim() || ''
  const smtpHost = process.env.SMTP_HOST?.trim().toLowerCase() || ''
  if (smtpPass.startsWith('re_') || smtpHost.includes('resend.com')) {
    return smtpPass || null
  }
  return null
}

function buildVerificationEmailHtml(code: string): string {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 440px; margin: 0 auto; padding: 24px; background: #FFFFFF; border: 1px solid #E2DFD7; border-radius: 12px;">
      <h2 style="margin: 0 0 8px; color: #141413; font-size: 20px;">Código de verificação — MídiaLab</h2>
      <p style="margin: 0 0 16px; color: #5A5852; font-size: 14px;">Use o código abaixo para concluir seu acesso:</p>
      <p style="margin: 0 0 16px; font-size: 30px; font-weight: 700; letter-spacing: 8px; padding: 14px 18px; background: #F7F6F2; color: #141413; border-radius: 8px; display: inline-block; font-family: monospace;">
        ${code}
      </p>
      <p style="margin: 0; font-size: 12px; color: #5A5852;">Este código expira em 10 minutos. Se não foi você, ignore este e-mail.</p>
    </div>
  `
}

export async function sendVerificationCodeEmail(to: string, code: string) {
  const from =
    process.env.EMAIL_FROM?.trim() ||
    process.env.SMTP_USER?.trim() ||
    'MídiaLab <no-reply@midialab.app.br>'
  const subject = `Seu código de acesso MídiaLab: ${code}`
  const text = `Seu código de verificação é ${code}. Ele expira em 10 minutos.`
  const html = buildVerificationEmailHtml(code)

  // Prefer Resend HTTPS API (port 443) — never blocked by Render or firewalls and much faster than SMTP
  const resendKey = getResendApiKey()
  if (resendKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(12000),
    })

    if (!res.ok) {
      const errBody = (await res.json().catch(() => ({}))) as {
        message?: string
        name?: string
      }
      throw new Error(
        errBody.message || `Resend retornou HTTP ${res.status} ao enviar e-mail.`
      )
    }
    return
  }

  // Fallback to standard SMTP with explicit timeouts
  await transporter.sendMail({
    from,
    to,
    subject,
    text,
    html,
  })
}
