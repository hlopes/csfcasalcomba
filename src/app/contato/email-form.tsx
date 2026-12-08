'use client'

import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { sendContactMessage } from '@/app/contato/actions'
import {
  type ContactFieldErrors,
  MESSAGE_MAX_LENGTH,
  SUBJECT_MAX_LENGTH,
} from '@/lib/contact/schema'
import type { ContactFormResult } from '@/lib/contact/submission'

const UNEXPECTED_ERROR = 'Uh oh! Ocorreu um erro inesperado.'

export default function EmailForm() {
  const [errors, setErrors] = useState<ContactFieldErrors | null>(null)
  const [isSending, setIsSending] = useState(false)
  const summaryRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  async function send(formData: FormData) {
    setErrors(null)
    setIsSending(true)

    let result: ContactFormResult

    try {
      result = await sendContactMessage(formData)
    } catch {
      result = { kind: 'failed' }
    } finally {
      setIsSending(false)
    }

    switch (result.kind) {
      case 'sent':
        formRef.current?.reset()
        toast.success('Email enviado com sucesso.')
        break
      case 'invalid':
        setErrors(result.fieldErrors)
        toast.error(UNEXPECTED_ERROR)
        break
      case 'throttled':
        toast.error(
          'Demasiados pedidos. Aguarde um momento antes de tentar novamente.'
        )
        break
      case 'failed':
        toast.error(UNEXPECTED_ERROR)
        break
    }
  }

  const emailError = errors?.email?.[0]
  const subjectError = errors?.subject?.[0]
  const messageError = errors?.message?.[0]
  const hasErrors = Boolean(emailError ?? subjectError ?? messageError)

  useEffect(() => {
    if (hasErrors) {
      summaryRef.current?.focus()
    }
  }, [errors, hasErrors])

  return (
    <div className="mt-10">
      {hasErrors && (
        <div
          aria-live="assertive"
          className="border-destructive mb-8 rounded-md border p-4"
          ref={summaryRef}
          role="alert"
          tabIndex={-1}
        >
          <p className="font-semibold">
            Não foi possível enviar o formulário. Verifique:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {emailError && (
              <li>
                <a className="underline" href="#email">
                  Email: {emailError}
                </a>
              </li>
            )}
            {subjectError && (
              <li>
                <a className="underline" href="#subject">
                  Assunto: {subjectError}
                </a>
              </li>
            )}
            {messageError && (
              <li>
                <a className="underline" href="#message">
                  Mensagem: {messageError}
                </a>
              </li>
            )}
          </ul>
        </div>
      )}
      <form action={send} className="relative space-y-8" ref={formRef}>
        {/* Honeypot: off-screen field that bots fill out, humans never see */}
        <div
          aria-hidden="true"
          className="absolute start-[-10000px] size-0 overflow-hidden"
        >
          <Input
            autoComplete="off"
            id="website"
            name="website"
            tabIndex={-1}
            type="text"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">
            Email <span aria-hidden="true">*</span>
          </Label>
          <Input
            aria-describedby={
              emailError ? 'email-error email-help' : 'email-help'
            }
            aria-invalid={Boolean(emailError)}
            autoComplete="email"
            id="email"
            name="email"
            placeholder="name@mail.com"
            required
            type="email"
          />
          <p className="text-muted-foreground text-sm" id="email-help">
            Usamos o seu email apenas para responder.
          </p>
          {emailError && (
            <p
              className="text-destructive text-sm"
              id="email-error"
              role="alert"
            >
              {emailError}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="subject">
            Assunto <span aria-hidden="true">*</span>
          </Label>
          <Input
            aria-describedby={subjectError ? 'subject-error' : undefined}
            aria-invalid={Boolean(subjectError)}
            autoComplete="off"
            id="subject"
            maxLength={SUBJECT_MAX_LENGTH}
            name="subject"
            placeholder="Em que podemos ajudar"
            required
            type="text"
          />
          {subjectError && (
            <p
              className="text-destructive text-sm"
              id="subject-error"
              role="alert"
            >
              {subjectError}
            </p>
          )}
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="message">
            Mensagem <span aria-hidden="true">*</span>
          </Label>
          <Textarea
            aria-describedby={messageError ? 'message-error' : undefined}
            aria-invalid={Boolean(messageError)}
            id="message"
            maxLength={MESSAGE_MAX_LENGTH}
            name="message"
            placeholder="Deixe o seu comentário ou questão"
            required
            rows={6}
          />
          {messageError && (
            <p
              className="text-destructive text-sm"
              id="message-error"
              role="alert"
            >
              {messageError}
            </p>
          )}
        </div>
        <div className="flex justify-end">
          <Button
            className="dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90 min-h-13 w-full rounded-md px-8 text-sm font-semibold tracking-[0.08em] uppercase sm:w-auto"
            disabled={isSending}
            size="lg"
            type="submit"
          >
            {isSending ? 'A enviar…' : 'Enviar'}
          </Button>
        </div>
      </form>
    </div>
  )
}
