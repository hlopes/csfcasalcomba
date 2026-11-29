import type { Metadata } from 'next'

import EmailForm from '@/app/contato/email-form'
import HeroSecondary from '@/components/hero/HeroSecondary'
import SectionHeader from '@/components/section-header/SectionHeader'
import SectionWrapper from '@/components/section-wrapper/SectionWrapper'

export const metadata: Metadata = {
  description:
    'Entre em contacto com o Centro Social da Freguesia de Casal Comba. Encontre as nossas informações de contacto, morada e envie-nos uma mensagem.',
  openGraph: {
    description:
      'Entre em contacto com o Centro Social da Freguesia de Casal Comba. Encontre as nossas informações de contacto, morada e envie-nos uma mensagem.',
    images: [
      {
        alt: 'Contacto - Centro Social da Freguesia de Casal Comba',
        height: 1280,
        url: '/images/contato/hero.jpg',
        width: 1920,
      },
    ],
    title: 'Contacto',
    url: '/contato',
  },
  title: 'Contacto',
  twitter: {
    card: 'summary_large_image',
    description:
      'Entre em contacto com o Centro Social da Freguesia de Casal Comba. Encontre as nossas informações de contacto, morada e envie-nos uma mensagem.',
    images: ['/images/contato/hero.jpg'],
    title: 'Contacto',
  },
}

export default function Contato() {
  return (
    <main id="main-content">
      <HeroSecondary imageUrl="/images/contato/hero.jpg" title="Contacto" />
      <SectionWrapper>
        <SectionHeader
          description="Gostaria de obter alguma informação adicional? Teve algum problema técnico usando o site? Informe-nos."
          title={''}
        />
      </SectionWrapper>

      <EmailForm />
    </main>
  )
}
