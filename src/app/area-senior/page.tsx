import type { Metadata } from 'next'

import ResponsesPage from '@/components/respostas/ResponsesPage'
import { images } from '@/data/area-senior/images-data'
import { seniorGroup } from '@/data/responses-data'

export const metadata: Metadata = {
  description:
    'Apoio e serviços dedicados à terceira idade: centro de dia, serviço de apoio domiciliário e estrutura residencial para pessoas idosas (ERPI).',
  openGraph: {
    description:
      'Apoio e serviços dedicados à terceira idade: centro de dia, serviço de apoio domiciliário e estrutura residencial para pessoas idosas (ERPI).',
    images: [
      {
        alt: 'Área Sénior no Centro Social da Freguesia de Casal Comba',
        height: 427,
        url: '/images/area-senior/erpi.jpg',
        width: 640,
      },
    ],
    title: 'Área Sénior',
    url: '/area-senior',
  },
  title: 'Área Sénior',
  twitter: {
    card: 'summary_large_image',
    description:
      'Apoio e serviços dedicados à terceira idade: centro de dia, serviço de apoio domiciliário e estrutura residencial para pessoas idosas (ERPI).',
    images: ['/images/area-senior/erpi.jpg'],
    title: 'Área Sénior',
  },
}

export default function AreaSenior() {
  return (
    <ResponsesPage
      galleryDescription="Os quartos, as salas de convívio e os espaços adaptados da Área Sénior."
      group={seniorGroup}
      images={images}
      intro="Apoio em casa, durante o dia ou em residência permanente, para que cada pessoa idosa mantenha a autonomia e a qualidade de vida."
      title="Área Sénior"
    />
  )
}
