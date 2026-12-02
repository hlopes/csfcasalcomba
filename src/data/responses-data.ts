import type { Tab } from '@/types/Tab'

import { data as seniorTabs } from '@/data/area-senior/tabs-data'
import { data as infanciaTabs } from '@/data/infancia/tabs-data'
import { data as valuesData } from '@/data/instituicao/values-data'

export type SocialResponse = {
  acronym?: string
  audience: string
  description: string
  enrolment?: string
  hours: string
  href: string
  id: string
  image: string
  name: string
  services: string[]
}

export type SocialResponseGroup = {
  href: string
  id: string
  linkText: string
  range: string
  responses: SocialResponse[]
  title: string
}

const field = (tab: Tab, title: string) =>
  tab.content.find((item) => item.title === title)?.text ?? ''

// Tab titles read "(SAD) Serviço de Apoio Domiciliário": split the acronym out.
const splitTitle = (title: string) => {
  const match = /^\(([^)]+)\)\s*(.+)$/.exec(title)

  return match
    ? { acronym: match[1], name: match[2] }
    : { acronym: undefined, name: title }
}

/**
 * Services are written as one comma-separated sentence. Split on commas that
 * are not inside parentheses, so "cuidados de imagem (cabeleireiro, manicure)"
 * stays one item.
 */
export const splitServices = (text: string) =>
  text
    .replace(/\.\s*$/, '')
    .split(/,\s*(?![^()]*\))/)
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => item.charAt(0).toUpperCase() + item.slice(1))

const toResponse = (
  tab: Tab,
  basePath: string,
  slug: string,
  enrolment?: string
): SocialResponse => ({
  ...splitTitle(tab.title),
  audience: field(tab, 'Destinatários'),
  description: field(tab, 'Tipo de resposta e objetivos'),
  enrolment,
  hours: field(tab, 'Funcionamento'),
  href: `${basePath}#${slug}`,
  id: slug,
  image: `/images/home/respostas/${slug}.webp`,
  services: splitServices(field(tab, 'Serviços e atividades')),
})

const infanciaSlugs = ['creche', 'aaaf', 'catl']
const seniorSlugs = ['sad', 'cd', 'erpi']

export const infanciaGroup: SocialResponseGroup = {
  href: '/infancia',
  id: 'infancia',
  linkText: 'Ver Infância',
  range: 'Dos 4 meses aos 12 anos',
  responses: infanciaTabs.map((tab, index) =>
    toResponse(
      tab,
      '/infancia',
      infanciaSlugs[index],
      infanciaSlugs[index] === 'catl'
        ? 'Inscrições e Renovações de Inscrição'
        : undefined
    )
  ),
  title: 'Infância',
}

export const seniorGroup: SocialResponseGroup = {
  href: '/area-senior',
  id: 'area-senior',
  linkText: 'Ver Área Sénior',
  range: 'A partir dos 65 anos',
  responses: seniorTabs.map((tab, index) =>
    toResponse(tab, '/area-senior', seniorSlugs[index], 'Aceitamos Inscrições')
  ),
  title: 'Área Sénior',
}

export const responseGroups: SocialResponseGroup[] = [
  infanciaGroup,
  seniorGroup,
]

export const values = valuesData.map((value) => value.title)
