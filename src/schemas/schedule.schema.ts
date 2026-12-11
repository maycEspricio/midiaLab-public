import { z } from 'zod'

export const upsertScheduleSchema = z.object({
  gameId: z
    .string('Identificador do jogo é obrigatório.')
    .trim()
    .min(1, 'Identificador do jogo é obrigatório.'),
  classGroupId: z
    .string()
    .trim()
    .nullable()
    .optional()
    .transform((val) => (val && val.length > 0 ? val : null)),
  enabled: z.boolean().default(false),
  forceLocked: z.boolean().default(false),
  startAt: z
    .string()
    .nullable()
    .optional()
    .transform((val) => (val ? new Date(val) : null))
    .refine(
      (date) => date === null || !Number.isNaN(date.getTime()),
      'Data de início inválida.'
    ),
  endAt: z
    .string()
    .nullable()
    .optional()
    .transform((val) => (val ? new Date(val) : null))
    .refine(
      (date) => date === null || !Number.isNaN(date.getTime()),
      'Data de término inválida.'
    ),
  roundsPerSession: z.coerce
    .number()
    .int()
    .min(1, 'Mínimo de 1 rodada por partida.')
    .default(4),
})

export type UpsertScheduleInput = z.infer<typeof upsertScheduleSchema>
