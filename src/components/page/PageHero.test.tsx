import { render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import LegacyAnchor from '@/components/page/LegacyAnchor'
import PageHero from '@/components/page/PageHero'

describe('PageHero', () => {
  it('renders the breadcrumb trail and the page title', () => {
    render(
      <PageHero
        crumbs={[{ href: '/instituicao', label: 'A Instituição' }]}
        current="Organograma"
        intro="Estrutura organizacional."
        title="Organograma"
      />
    )

    const trail = screen.getByRole('navigation', { name: 'Localização' })

    expect(within(trail).getByRole('link', { name: 'Início' })).toHaveAttribute(
      'href',
      '/'
    )
    expect(
      within(trail).getByRole('link', { name: 'A Instituição' })
    ).toHaveAttribute('href', '/instituicao')
    expect(within(trail).getByText('Organograma')).toHaveAttribute(
      'aria-current',
      'page'
    )
    expect(
      screen.getByRole('heading', { level: 1, name: 'Organograma' })
    ).toBeInTheDocument()
  })
})

describe('LegacyAnchor', () => {
  it('scrolls to the anchor matching an old numbered query param', () => {
    window.history.replaceState(null, '', '/infancia?tab=3')
    const target = document.createElement('section')
    target.id = 'catl'
    target.scrollIntoView = vi.fn()
    document.body.append(target)

    render(<LegacyAnchor ids={['creche', 'aaaf', 'catl']} param="tab" />)

    expect(target.scrollIntoView).toHaveBeenCalled()
    target.remove()
    window.history.replaceState(null, '', '/')
  })
})
