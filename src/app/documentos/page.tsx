import type { Metadata } from 'next'
import { ArrowUpRight, FileText } from 'lucide-react'

import LegacyAnchor from '@/components/page/LegacyAnchor'
import PageHero from '@/components/page/PageHero'
import { data } from '@/data/documentos/docs-data'

const documentCount = data.reduce(
  (total, group) => total + group.documents.length,
  0
)

export const metadata: Metadata = {
  description:
    'Consulte os principais documentos institucionais e de prestação de contas do Centro Social da Freguesia de Casal Comba.',
  openGraph: {
    description:
      'Consulte os principais documentos institucionais e de prestação de contas do Centro Social da Freguesia de Casal Comba.',
    images: [
      {
        alt: 'Documentos do Centro Social da Freguesia de Casal Comba',
        height: 1278,
        url: '/images/documentos/hero.jpg',
        width: 1920,
      },
    ],
    title: 'Documentos',
    url: '/documentos',
  },
  title: 'Documentos',
  twitter: {
    card: 'summary_large_image',
    description:
      'Consulte os principais documentos institucionais e de prestação de contas do Centro Social da Freguesia de Casal Comba.',
    images: ['/images/documentos/hero.jpg'],
    title: 'Documentos',
  },
}

export default function Documentos() {
  return (
    <main className="mt-[var(--header-height)]" id="main-content">
      <LegacyAnchor ids={data.map((group) => group.id)} param="section" />
      <PageHero
        current="Documentos"
        intro="Nós acreditamos que a confiança começa com a transparência por isso apresentamos os principais documentos financeiros que indicam como tem sido a nossa performance e gestão de recursos."
        title="Documentos"
      >
        <nav aria-label="Categorias de documentos">
          <ul className="flex flex-wrap gap-2">
            {data.map(({ documents, id, title }) => (
              <li key={id}>
                <a
                  className="border-border text-ink hover:border-primary hover:text-primary inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors"
                  href={`#${id}`}
                >
                  {title}
                  <span className="text-primary font-normal tabular-nums">
                    {documents.length}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            {documentCount} documentos, abertos no Google Drive.
          </p>
        </nav>
      </PageHero>

      <div className="site-container flex flex-col gap-16 lg:gap-24">
        {data.map(({ description, documents, id, title }) => (
          <section
            aria-labelledby={`${id}-title`}
            className="border-border grid gap-8 border-t pt-10 lg:grid-cols-12 lg:gap-10 lg:pt-12"
            id={id}
            key={id}
          >
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
                <h2
                  className="font-display text-ink text-3xl font-light tracking-[-0.02em]"
                  id={`${id}-title`}
                >
                  {title}
                </h2>
                <p className="mt-3 max-w-sm text-pretty">{description}</p>
              </div>
            </div>
            <ul className="lg:col-span-8">
              {documents.map((document) => (
                <li
                  className="border-border border-b first:border-t lg:first:border-t-0"
                  key={document.href}
                >
                  <a
                    className="group flex min-h-11 items-center gap-4 py-5"
                    href={document.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span className="bg-primary/10 text-primary flex size-11 shrink-0 items-center justify-center rounded-full">
                      <FileText aria-hidden="true" className="size-4.5" />
                    </span>
                    <span className="font-display text-ink group-hover:text-primary flex-1 text-lg leading-snug transition-colors">
                      {document.title}
                      <span className="sr-only"> (abre numa nova janela)</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="text-primary size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  )
}
