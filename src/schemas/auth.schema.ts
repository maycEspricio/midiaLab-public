import { z } from 'zod'

export const registerSchema = z.object({
  name: z
    .string('Preencha seu nome completo e um e-mail válido.')
    .trim()
    .min(1, 'Preencha seu nome completo e um e-mail válido.')
    .max(120, 'Nome muito longo.'),
  email: z
    .string('Preencha seu nome completo e um e-mail válido.')
    .trim()
    .email('Preencha seu nome completo e um e-mail válido.')
    .transform((val) => val.toLowerCase()),
  password: z.string().default(''),
})

export const request2FASchema = z.object({
  email: z
    .string('Informe seu e-mail e sua senha.')
    .trim()
    .min(1, 'Informe seu e-mail e sua senha.')
    .transform((val) => val.toLowerCase()),
  password: z
    .string('Informe seu e-mail e sua senha.')
    .min(1, 'Informe seu e-mail e sua senha.'),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type Request2FAInput = z.infer<typeof request2FASchema>
