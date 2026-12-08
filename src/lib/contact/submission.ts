import { z } from 'zod'

import { institution } from '@/data/institution-data'
import type { RateLimiter } from '@/lib/contact/rate-limiter'
import { type ContactFieldErrors, contactSchema } from '@/lib/contact/schema'

/** A validated contact message, addressed and ready to deliver. */
export type ContactMessage = {
  message: string
  recipientAddress: string
  senderAddress: string
  subject: string
  visitorAddress: string
}

export type DeliveryResult = { ok: true } | { ok: false; reason: string }

export type Deliver = (message: ContactMessage) => Promise<DeliveryResult>

export type ContactSubmissionOutcome =
  | { kind: 'discarded' }
  | { fieldErrors: ContactFieldErrors; kind: 'invalid' }
  | { kind: 'failed' }
  | { kind: 'sent' }
  | { kind: 'throttled' }

/** What the visitor's browser sees: a discarded submission looks sent. */
export type ContactFormResult = Exclude<
  ContactSubmissionOutcome,
  { kind: 'discarded' }
>

export type ContactSubmission = {
  /** Raw form fields; `website` is the honeypot. */
  fields: {
    email: unknown
    message: unknown
    subject: unknown
    website: unknown
  }
  /** Identifies the visitor for throttling, e.g. the client IP. */
  visitorKey: string
}

type Logger = Pick<Console, 'error' | 'info' | 'warn'>

export type ContactSubmissionDeps = {
  config: {
    recipientAddress?: string
    senderAddress?: string
  }
  deliver: Deliver
  limiter: RateLimiter
  logger?: Logger
}

const DEFAULT_SENDER_ADDRESS = `${institution.website} <csfcasalcomba@resend.dev>`

export async function submitContact(
  { fields, visitorKey }: ContactSubmission,
  { config, deliver, limiter, logger = console }: ContactSubmissionDeps
): Promise<ContactSubmissionOutcome> {
  if (fields.website) {
    logger.info('[contact] submission discarded: honeypot filled')

    return { kind: 'discarded' }
  }

  const parsed = contactSchema.safeParse({
    email: fields.email,
    message: fields.message,
    subject: fields.subject,
  })

  if (!parsed.success) {
    return {
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      kind: 'invalid',
    }
  }

  if (!limiter.tryAcquire(visitorKey)) {
    logger.warn('[contact] submission throttled')

    return { kind: 'throttled' }
  }

  let recipientAddress = config.recipientAddress?.trim()

  if (!recipientAddress) {
    logger.warn(
      '[contact] RESEND_TO is not set; delivering to the public address'
    )
    recipientAddress = institution.email
  }

  const result = await deliver({
    message: parsed.data.message,
    recipientAddress,
    senderAddress: config.senderAddress?.trim() || DEFAULT_SENDER_ADDRESS,
    subject: parsed.data.subject,
    visitorAddress: parsed.data.email,
  })

  if (!result.ok) {
    logger.error(`[contact] delivery failed: ${result.reason}`)

    return { kind: 'failed' }
  }

  return { kind: 'sent' }
}
