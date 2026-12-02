import type { Metadata } from 'next'

import { MapPin, Phone } from 'lucide-react'

import EmailForm from '@/app/contato/email-form'
import Contacts from '@/components/footer/Contacts'
import PageHero from '@/components/page/PageHero'
import TextLink from '@/components/page/TextLink'

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Centro+Social+da+Freguesia+de+Casal+Comba'

const labelClass =
  'text-ink flex items-center gap-2.5 text-xs font-semibold tracking-[0.12em] uppercase'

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
    <main className="mt-[var(--header-height)]" id="main-content">
      <PageHero
        current="Contacto"
        intro="Gostaria de obter alguma informação adicional? Teve algum problema técnico usando o site? Informe-nos."
        title="Fale connosco"
      />

      <div className="site-container grid gap-14 lg:grid-cols-12 lg:gap-10">
        <aside
          aria-label="Contactos diretos"
          className="flex flex-col gap-10 lg:col-span-4"
        >
          <div className="border-border border-t pt-8">
            <h2 className={labelClass}>
              <Phone aria-hidden="true" className="text-primary size-4" />
              Telefones
            </h2>
            <Contacts className="mt-5 lg:grid-cols-1" />
          </div>
          <div className="border-border border-t pt-8">
            <h2 className={labelClass}>
              <MapPin aria-hidden="true" className="text-primary size-4" />
              Morada
            </h2>
            <address className="font-display text-ink mt-5 text-lg leading-relaxed font-light not-italic">
              Rua da Portela, nº16
              <br />
              3050-151 Casal Comba
            </address>
            <TextLink className="mt-2" external href={MAPS_URL}>
              Ver no mapa
            </TextLink>
          </div>
        </aside>

        <section
          aria-labelledby="mensagem-title"
          className="bg-surface rounded-[2rem] px-6 py-10 sm:px-10 lg:col-span-8 lg:px-14 lg:py-14"
        >
          <h2
            className="font-display text-ink text-[clamp(1.875rem,3vw,2.5rem)] leading-tight font-light tracking-[-0.02em]"
            id="mensagem-title"
          >
            Envie-nos uma mensagem
          </h2>
          <p className="mt-3 text-pretty">
            Respondemos por email, normalmente em poucos dias úteis.
          </p>
          <EmailForm />
        </section>
      </div>
    </main>
  )
}
