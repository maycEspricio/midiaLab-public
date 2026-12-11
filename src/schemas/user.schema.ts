import { z } from 'zod'

export const createAdminUserSchema = z.object({
  name: z
    .string('Nome do usuário é obrigatório.')
    .trim()
    .min(1, 'Nome do usuário é obrigatório.')
    .max(120, 'Nome muito longo.'),
  email: z
    .union([
      z.string().trim().email('Informe um e-mail válido.'),
      z.literal(''),
      z.null(),
    ])
    .optional()
    .transform((val) => (val && val.length > 0 ? val.toLowerCase() : null)),
  classGroupId: z
    .string()
    .trim()
    .nullable()
    .optional()
    .transform((val) => (val && val.length > 0 ? val : null)),
})

export const updateAdminUserSchema = z.object({
  userId: z
    .string('ID do usuário é obrigatório.')
    .trim()
    .min(1, 'ID do usuário é obrigatório.'),
  classGroupId: z
    .string()
    .trim()
    .nullable()
    .optional()
    .transform((val) => (val === undefined ? undefined : val || null)),
  active: z.boolean().optional(),
})

export type CreateAdminUserInput = z.infer<typeof createAdminUserSchema>
export type UpdateAdminUserInput = z.infer<typeof updateAdminUserSchema>
