import type { Brand } from '@/data/projectos-parcerias/brands-data'

import PartnerGrid from '@/components/page/PartnerGrid'
import SectionHeading from '@/components/page/SectionHeading'
import TextLink from '@/components/page/TextLink'

type HomePartnersProps = {
  brands: Brand[]
}

export default function HomePartners({ brands }: HomePartnersProps) {
  return (
    <section aria-labelledby="parcerias-title" className="pt-28 lg:pt-40">
      <div className="site-container">
        <SectionHeading
          action={
            <TextLink href="/projectos-parcerias">
              Ver projetos e parcerias
            </TextLink>
          }
          id="parcerias-title"
          title="Projetos e Parcerias"
        />
        <PartnerGrid brands={brands} className="mt-12" />
      </div>
    </section>
  )
}
