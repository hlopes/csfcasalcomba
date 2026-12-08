import { Resend } from 'resend'

import MailTemplate from '@/components/mail-template/MailTemplate'
import type { Deliver } from '@/lib/contact/submission'

/** Delivers contact messages through Resend. Fails, without calling Resend, when no API key is set. */
export function createResendDelivery(apiKey: string | undefined): Deliver {
  return async (contactMessage) => {
    if (!apiKey) {
      return { ok: false, reason: 'RESEND_API_KEY is not set' }
    }

    try {
      const { error } = await new Resend(apiKey).emails.send({
        from: contactMessage.senderAddress,
        react: MailTemplate({
          content: contactMessage.message,
          visitorAddress: contactMessage.visitorAddress,
        }),
        replyTo: contactMessage.visitorAddress,
        subject: contactMessage.subject,
        to: [contactMessage.recipientAddress],
      })

      return error ? { ok: false, reason: error.message } : { ok: true }
    } catch (error) {
      return {
        ok: false,
        reason: error instanceof Error ? error.message : String(error),
      }
    }
  }
}
