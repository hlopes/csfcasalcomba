'use server'

import { headers } from 'next/headers'

import { createRateLimiter } from '@/lib/contact/rate-limiter'
import { createResendDelivery } from '@/lib/contact/resend-delivery'
import { type ContactFormResult, submitContact } from '@/lib/contact/submission'

const limiter = createRateLimiter()

async function clientIp() {
  const headersList = await headers()

  return (
    headersList.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    headersList.get('x-real-ip') ??
    'unknown'
  )
}

export async function sendContactMessage(
  formData: FormData
): Promise<ContactFormResult> {
  const outcome = await submitContact(
    {
      fields: {
        email: formData.get('email'),
        message: formData.get('message'),
        subject: formData.get('subject'),
        website: formData.get('website'),
      },
      visitorKey: await clientIp(),
    },
    {
      config: {
        recipientAddress: process.env.RESEND_TO,
        senderAddress: process.env.RESEND_FROM,
      },
      deliver: createResendDelivery(process.env.RESEND_API_KEY),
      limiter,
    }
  )

  return outcome.kind === 'discarded' ? { kind: 'sent' } : outcome
}
