import type { Metadata } from 'next'

import HomeHero from '@/components/home/HomeHero'
import HomeMembership from '@/components/home/HomeMembership'
import HomeMission from '@/components/home/HomeMission'
import HomePartners from '@/components/home/HomePartners'
import HomeResponses from '@/components/home/HomeResponses'
import { responseGroups, values } from '@/data/home/responses-data'
import { data as visionMission } from '@/data/instituicao/vision-mission-data'
import { data as brands } from '@/data/projectos-parcerias/brands-data'

const missionDescription = visionMission.find(
  (item) => item.title === 'Missão'
)?.description
const mission =
  typeof missionDescription === 'string'
    ? missionDescription.replace(/\s+/g, ' ').trim()
    : ''

export const metadata: Metadata = {
  description:
    'Centro Social da Freguesia de Casal Comba — Instituição Particular de Solidariedade Social (IPSS) ao serviço da comunidade, com respostas para infância e terceira idade.',
  openGraph: {
    description:
      'Centro Social da Freguesia de Casal Comba — Instituição Particular de Solidariedade Social (IPSS) ao serviço da comunidade, com respostas para infância e terceira idade.',
    images: [
      {
        alt: 'Centro Social da Freguesia de Casal Comba',
        height: 1026,
        url: '/images/home/facade.jpg',
        width: 1942,
      },
    ],
    title: 'Centro Social da Freguesia de Casal Comba',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    description:
      'Centro Social da Freguesia de Casal Comba — Instituição Particular de Solidariedade Social (IPSS) ao serviço da comunidade, com respostas para infância e terceira idade.',
    images: ['/images/home/facade.jpg'],
    title: 'Centro Social da Freguesia de Casal Comba',
  },
}

export default function Home() {
  return (
    <main className="mt-[var(--header-height)]" id="main-content">
      <HomeHero />
      <HomeResponses groups={responseGroups} />
      <HomeMission mission={mission} values={values} />
      <HomePartners brands={brands} />
      <HomeMembership />
    </main>
  )
}
