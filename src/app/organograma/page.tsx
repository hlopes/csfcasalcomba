import type { Metadata } from 'next'

import Diagram from '@/app/organograma/diagram'
import PageHero from '@/components/page/PageHero'

export const metadata: Metadata = {
  description:
    'Estrutura organizacional e hierárquica do Centro Social da Freguesia de Casal Comba.',
  openGraph: {
    description:
      'Estrutura organizacional e hierárquica do Centro Social da Freguesia de Casal Comba.',
    images: [
      {
        alt: 'Organograma do Centro Social da Freguesia de Casal Comba',
        height: 427,
        url: '/images/organograma/hero.jpg',
        width: 640,
      },
    ],
    title: 'Organograma',
    url: '/organograma',
  },
  title: 'Organograma',
  twitter: {
    card: 'summary_large_image',
    description:
      'Estrutura organizacional e hierárquica do Centro Social da Freguesia de Casal Comba.',
    images: ['/images/organograma/hero.jpg'],
    title: 'Organograma',
  },
}

export default function Organograma() {
  return (
    <main className="mt-[var(--header-height)]" id="main-content">
      <PageHero
        crumbs={[{ href: '/instituicao', label: 'A Instituição' }]}
        current="Organograma"
        intro="Estrutura organizacional e hierárquica do Centro Social da Freguesia de Casal Comba."
        title="Organograma"
      />
      <div className="site-container">
        <Diagram />
      </div>
    </main>
  )
}
