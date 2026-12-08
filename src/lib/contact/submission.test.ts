import { describe, expect, it, vi } from 'vitest'

import { institution } from '@/data/institution-data'
import { createRateLimiter } from '@/lib/contact/rate-limiter'
import {
  type ContactMessage,
  type ContactSubmission,
  type ContactSubmissionDeps,
  type DeliveryResult,
  submitContact,
} from '@/lib/contact/submission'

function submission(
  fields: Partial<ContactSubmission['fields']> = {}
): ContactSubmission {
  return {
    fields: {
      email: 'ana@example.com',
      message: 'Gostaria de saber mais sobre a creche.',
      subject: 'Informações',
      website: '',
      ...fields,
    },
    visitorKey: '203.0.113.10',
  }
}

function setup({
  config = {
    recipientAddress: 'geral@example.com',
    senderAddress: 'Site <site@example.com>',
  },
  result = { ok: true },
}: {
  config?: ContactSubmissionDeps['config']
  result?: DeliveryResult
} = {}) {
  const delivered: ContactMessage[] = []
  const logger = { error: vi.fn(), info: vi.fn(), warn: vi.fn() }
  const deps: ContactSubmissionDeps = {
    config,
    deliver: async (message) => {
      delivered.push(message)

      return result
    },
    limiter: createRateLimiter({ now: () => 0 }),
    logger,
  }

  return { delivered, deps, logger }
}

describe('submitContact', () => {
  it('delivers a valid contact message, replying to the visitor', async () => {
    const { delivered, deps } = setup()

    const outcome = await submitContact(submission(), deps)

    expect(outcome).toEqual({ kind: 'sent' })
    expect(delivered).toEqual([
      {
        message: 'Gostaria de saber mais sobre a creche.',
        recipientAddress: 'geral@example.com',
        senderAddress: 'Site <site@example.com>',
        subject: 'Informações',
        visitorAddress: 'ana@example.com',
      },
    ])
  })

  it('discards submissions that fill the honeypot', async () => {
    const { delivered, deps } = setup()

    const outcome = await submitContact(
      submission({ website: 'https://spam.example' }),
      deps
    )

    expect(outcome).toEqual({ kind: 'discarded' })
    expect(delivered).toEqual([])
  })

  it('returns field errors for invalid input', async () => {
    const { delivered, deps } = setup()

    const outcome = await submitContact(
      submission({ email: 'not-an-email', subject: '   ' }),
      deps
    )

    expect(outcome).toEqual({
      fieldErrors: {
        email: ['Email inválido'],
        subject: ['Assunto obrigatório'],
      },
      kind: 'invalid',
    })
    expect(delivered).toEqual([])
  })

  it('throttles the fourth valid message from the same visitor', async () => {
    const { delivered, deps } = setup()

    for (let attempt = 0; attempt < 3; attempt++) {
      expect(await submitContact(submission(), deps)).toEqual({ kind: 'sent' })
    }

    expect(await submitContact(submission(), deps)).toEqual({
      kind: 'throttled',
    })
    expect(delivered).toHaveLength(3)
  })

  it('does not count invalid submissions towards the limit', async () => {
    const { deps } = setup()

    for (let attempt = 0; attempt < 5; attempt++) {
      await submitContact(submission({ email: 'typo' }), deps)
    }

    expect(await submitContact(submission(), deps)).toEqual({ kind: 'sent' })
  })

  it('falls back to the public address when no recipient is configured', async () => {
    const { delivered, deps, logger } = setup({ config: {} })

    await submitContact(submission(), deps)

    expect(delivered[0]?.recipientAddress).toBe(institution.email)
    expect(delivered[0]?.senderAddress).toContain(institution.website)
    expect(logger.warn).toHaveBeenCalledWith(
      expect.stringContaining('RESEND_TO')
    )
  })

  it('fails and logs the reason when delivery fails', async () => {
    const { deps, logger } = setup({
      result: { ok: false, reason: 'RESEND_API_KEY is not set' },
    })

    const outcome = await submitContact(submission(), deps)

    expect(outcome).toEqual({ kind: 'failed' })
    expect(logger.error).toHaveBeenCalledWith(
      expect.stringContaining('RESEND_API_KEY is not set')
    )
    expect(logger.error).not.toHaveBeenCalledWith(
      expect.stringContaining('creche')
    )
  })
})
