import type { Metadata } from 'next'

import CatlEnrolment from '@/app/infancia/CatlEnrolment'
import CrecheEnrolment from '@/app/infancia/CrecheEnrolment'
import ResponsesPage from '@/components/respostas/ResponsesPage'
import { images } from '@/data/infancia/images-data'
import { infanciaGroup } from '@/data/responses-data'

export const metadata: Metadata = {
  description:
    'Respostas sociais dedicadas à infância: creche, educação pré-escolar e centro de atividades de tempos livres (CATL).',
  openGraph: {
    description:
      'Respostas sociais dedicadas à infância: creche, educação pré-escolar e centro de atividades de tempos livres (CATL).',
    images: [
      {
        alt: 'Infância no Centro Social da Freguesia de Casal Comba',
        height: 427,
        url: '/images/infancia/creche.jpg',
        width: 640,
      },
    ],
    title: 'Infância',
    url: '/infancia',
  },
  title: 'Infância',
  twitter: {
    card: 'summary_large_image',
    description:
      'Respostas sociais dedicadas à infância: creche, educação pré-escolar e centro de atividades de tempos livres (CATL).',
    images: ['/images/infancia/creche.jpg'],
    title: 'Infância',
  },
}

export default function Infancia() {
  return (
    <ResponsesPage
      extras={{ creche: <CrecheEnrolment />, catl: <CatlEnrolment /> }}
      galleryDescription="As salas, o berçário e os recreios onde as crianças passam o dia."
      group={infanciaGroup}
      images={images}
      intro="Respostas socioeducativas que acompanham as crianças dos 4 meses aos 12 anos, num ambiente seguro e próximo das famílias."
      title="Infância"
    />
  )
}
