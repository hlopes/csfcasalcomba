import { z } from 'zod'

export const SUBJECT_MAX_LENGTH = 200
export const MESSAGE_MAX_LENGTH = 5000

export const contactSchema = z.object({
  email: z.email({
    error: 'Email inválido',
  }),
  message: z
    .string({
      error: 'Mensagem inválida',
    })
    .trim()
    .min(1, { error: 'Mensagem obrigatória' })
    .max(MESSAGE_MAX_LENGTH, { error: 'Mensagem demasiado longa' }),
  subject: z
    .string({
      error: 'Assunto inválido',
    })
    .trim()
    .min(1, { error: 'Assunto obrigatório' })
    .max(SUBJECT_MAX_LENGTH, { error: 'Assunto demasiado longo' }),
})

export type ContactFieldErrors = {
  email?: string[]
  message?: string[]
  subject?: string[]
}
