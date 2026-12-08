import { describe, expect, it } from 'vitest'
import { z } from 'zod'

import {
  contactSchema,
  MESSAGE_MAX_LENGTH,
  SUBJECT_MAX_LENGTH,
} from '@/lib/contact/schema'

function fieldErrors(result: ReturnType<typeof contactSchema.safeParse>) {
  return result.success ? {} : z.flattenError(result.error).fieldErrors
}

const valid = {
  email: 'ana@example.com',
  message: 'Gostaria de saber mais sobre a creche.',
  subject: 'Informações',
}

describe('contactSchema', () => {
  it('accepts a valid contact payload and trims text', () => {
    const result = contactSchema.safeParse({
      ...valid,
      subject: '  Informações  ',
    })

    expect(result.success).toBe(true)
    expect(result.data?.subject).toBe('Informações')
  })

  it('rejects an invalid email address', () => {
    const result = contactSchema.safeParse({ ...valid, email: 'ana' })

    expect(fieldErrors(result).email).toEqual(['Email inválido'])
  })

  it('reports every missing field', () => {
    const result = contactSchema.safeParse({})

    expect(fieldErrors(result)).toEqual({
      email: ['Email inválido'],
      message: ['Mensagem inválida'],
      subject: ['Assunto inválido'],
    })
  })

  it('rejects blank subject and message', () => {
    const result = contactSchema.safeParse({
      ...valid,
      message: ' \n ',
      subject: '',
    })

    expect(fieldErrors(result)).toEqual({
      message: ['Mensagem obrigatória'],
      subject: ['Assunto obrigatório'],
    })
  })

  it('rejects text over the length limits', () => {
    const result = contactSchema.safeParse({
      ...valid,
      message: 'a'.repeat(MESSAGE_MAX_LENGTH + 1),
      subject: 'a'.repeat(SUBJECT_MAX_LENGTH + 1),
    })

    expect(fieldErrors(result)).toEqual({
      message: ['Mensagem demasiado longa'],
      subject: ['Assunto demasiado longo'],
    })
  })
})
