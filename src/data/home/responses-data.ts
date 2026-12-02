import type { Tab } from '@/types/Tab'

import { data as seniorTabs } from '@/data/area-senior/tabs-data'
import { data as infanciaTabs } from '@/data/infancia/tabs-data'

export type HomeResponse = {
  acronym?: string
  audience: string
  enrolment?: string
  hours: string
  href: string
  id: string
  image: string
  name: string
}

export type HomeResponseGroup = {
  href: string
  id: string
  linkText: string
  range: string
  responses: HomeResponse[]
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

const toResponse = (
  tab: Tab,
  basePath: string,
  slug: string,
  enrolment?: string
): HomeResponse => ({
  ...splitTitle(tab.title),
  audience: field(tab, 'Destinatários'),
  enrolment,
  hours: field(tab, 'Funcionamento'),
  href: `${basePath}?tab=${tab.id}`,
  id: slug,
  image: `/images/home/respostas/${slug}.webp`,
})

const infanciaSlugs = ['creche', 'aaaf', 'catl']
const seniorSlugs = ['sad', 'cd', 'erpi']

export const responseGroups: HomeResponseGroup[] = [
  {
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
  },
  {
    href: '/area-senior',
    id: 'area-senior',
    linkText: 'Ver Área Sénior',
    range: 'A partir dos 65 anos',
    responses: seniorTabs.map((tab, index) =>
      toResponse(
        tab,
        '/area-senior',
        seniorSlugs[index],
        'Aceitamos Inscrições'
      )
    ),
    title: 'Área Sénior',
  },
]

export const values = [
  'Confiança',
  'Solidariedade',
  'Transparência/Probidade',
  'Aprendizagem e Evolução Contínua',
  'Profissionalismo',
  'Orientação para o Utente',
  'Respeito pela Individualidade, Dignidade e Autonomia',
  'Envolvimento e Participação da Comunidade',
]
