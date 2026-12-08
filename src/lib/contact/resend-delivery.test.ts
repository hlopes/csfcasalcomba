import { describe, expect, it } from 'vitest'

import { createResendDelivery } from '@/lib/contact/resend-delivery'

describe('createResendDelivery', () => {
  it('fails without calling Resend when no API key is set', async () => {
    const deliver = createResendDelivery(undefined)

    expect(
      await deliver({
        message: 'Olá',
        recipientAddress: 'geral@example.com',
        senderAddress: 'Site <site@example.com>',
        subject: 'Assunto',
        visitorAddress: 'ana@example.com',
      })
    ).toEqual({ ok: false, reason: 'RESEND_API_KEY is not set' })
  })
})
