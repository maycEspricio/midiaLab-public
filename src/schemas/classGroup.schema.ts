import { z } from 'zod'

export const createClassGroupSchema = z.object({
  name: z
    .string('Nome da turma é obrigatório.')
    .trim()
    .min(1, 'Nome e código da turma são obrigatórios.')
    .max(120, 'Nome da turma muito longo.'),
  code: z
    .string('Código da turma é obrigatório.')
    .trim()
    .min(1, 'Nome e código da turma são obrigatórios.')
    .max(40, 'Código da turma muito longo.')
    .transform((val) => val.toUpperCase()),
  description: z
    .string()
    .trim()
    .max(300, 'Observação muito longa.')
    .nullable()
    .optional()
    .transform((val) => (val && val.length > 0 ? val : null)),
})

export const updateClassGroupSchema = createClassGroupSchema

export type CreateClassGroupInput = z.infer<typeof createClassGroupSchema>
export type UpdateClassGroupInput = z.infer<typeof updateClassGroupSchema>
