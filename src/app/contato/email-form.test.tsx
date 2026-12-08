import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { toast } from 'sonner'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import EmailForm from '@/app/contato/email-form'
import { sendContactMessage } from '@/app/contato/actions'

vi.mock('@/app/contato/actions', () => ({
  sendContactMessage: vi.fn(),
}))

vi.mock('sonner', () => ({
  toast: { error: vi.fn(), success: vi.fn() },
}))

const sendMock = vi.mocked(sendContactMessage)

async function fillAndSubmit() {
  const user = userEvent.setup()

  render(<EmailForm />)

  await user.type(screen.getByLabelText(/Email/), 'ana@example.com')
  await user.type(screen.getByLabelText(/Assunto/), 'Informações')
  await user.type(screen.getByLabelText(/Mensagem/), 'Gostaria de saber mais.')
  await user.click(screen.getByRole('button', { name: 'Enviar' }))

  return user
}

describe('EmailForm', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('sends the form and confirms success', async () => {
    sendMock.mockResolvedValue({ kind: 'sent' })

    await fillAndSubmit()

    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith('Email enviado com sucesso.')
    })
    expect(sendMock).toHaveBeenCalledOnce()
    expect(screen.getByLabelText(/Email/)).toHaveValue('')
  })

  it('shows field errors returned by the server action', async () => {
    sendMock.mockResolvedValue({
      fieldErrors: { email: ['Email inválido'] },
      kind: 'invalid',
    })

    await fillAndSubmit()

    const summary = await screen.findByText(
      /Não foi possível enviar o formulário/
    )

    expect(summary.closest('[role="alert"]')).toHaveFocus()
    expect(screen.getByText('Email inválido')).toBeInTheDocument()
    expect(screen.getByLabelText(/Email/)).toHaveAttribute(
      'aria-invalid',
      'true'
    )
    expect(screen.getByRole('button', { name: 'Enviar' })).toBeEnabled()
  })

  it('shows a rate limit message in a toast', async () => {
    sendMock.mockResolvedValue({ kind: 'throttled' })

    await fillAndSubmit()

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith(
        'Demasiados pedidos. Aguarde um momento antes de tentar novamente.'
      )
    })
  })

  it('shows a generic error when sending fails', async () => {
    sendMock.mockRejectedValue(new Error('network'))

    await fillAndSubmit()

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith(
        'Uh oh! Ocorreu um erro inesperado.'
      )
    })
    expect(screen.getByRole('button', { name: 'Enviar' })).toBeEnabled()
  })
})
