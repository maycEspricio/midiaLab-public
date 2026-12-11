import { z } from 'zod'

export const updateProfileSchema = z.object({
  nickname: z
    .string()
    .trim()
    .max(24, 'Apelido deve ter no máximo 24 caracteres.')
    .optional(),
  avatarConfig: z.unknown().optional(),
})

export const recordScoreSchema = z.object({
  gameId: z
    .string('Dados inválidos.')
    .trim()
    .min(1, 'Dados inválidos.'),
  scorePercent: z.coerce.number().min(0).max(100).default(0),
  coinsEarned: z.number('Dados inválidos.'),
  avgResponseRatio: z.coerce.number().min(0).max(1).optional(),
})

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>
export type RecordScoreInput = z.infer<typeof recordScoreSchema>
