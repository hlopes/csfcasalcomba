import type { ReactNode } from 'react'

import type { SocialResponseGroup } from '@/data/responses-data'
import type { GalleryImage } from '@/components/respostas/PhotoGallery'

import CtaBand from '@/components/page/CtaBand'
import LegacyAnchor from '@/components/page/LegacyAnchor'
import PageHero from '@/components/page/PageHero'
import PhotoGallery from '@/components/respostas/PhotoGallery'
import ResponseIndex from '@/components/respostas/ResponseIndex'
import ResponseSection from '@/components/respostas/ResponseSection'

type ResponsesPageProps = {
  /** Extra content rendered at the end of a response, keyed by its id. */
  extras?: Record<string, ReactNode>
  galleryDescription: string
  group: SocialResponseGroup
  images: GalleryImage[]
  intro: string
  title: ReactNode
}

export default function ResponsesPage({
  extras = {},
  galleryDescription,
  group,
  images,
  intro,
  title,
}: ResponsesPageProps) {
  return (
    <main className="mt-[var(--header-height)]" id="main-content">
      <LegacyAnchor
        ids={group.responses.map((response) => response.id)}
        param="tab"
      />
      <PageHero
        crumbs={[{ href: '/#respostas', label: 'Respostas Sociais' }]}
        current={group.title}
        intro={intro}
        title={title}
      >
        <ResponseIndex responses={group.responses} />
      </PageHero>

      {group.responses.map((response, index) => (
        <ResponseSection
          key={response.id}
          priority={index === 0}
          response={response}
          reversed={index % 2 === 1}
        >
          {extras[response.id]}
        </ResponseSection>
      ))}

      <PhotoGallery description={galleryDescription} images={images} />

      <CtaBand
        action={{ href: '/contato', label: 'Contacto' }}
        id="duvidas-title"
        title="Tem dúvidas sobre a inscrição?"
      >
        O Gabinete Técnico ajuda a encontrar a resposta adequada. Ligue para o{' '}
        <a className="whitespace-nowrap tabular-nums" href="tel:+351231201400">
          231 201 400
        </a>{' '}
        ou envie-nos uma mensagem.
      </CtaBand>
    </main>
  )
}
