export type QuickLink = {
  description: string
  href: string
  title: string
}

export const data: QuickLink[] = [
  {
    description: 'Estrutura hierárquica da organização.',
    href: '/organograma',
    title: 'Organograma',
  },
  {
    description: 'Relatórios de Atividades e Contas.',
    href: '/documentos#contas',
    title: 'Apresentação de Contas',
  },
  {
    description: 'Estatutos da Associação.',
    href: '/documentos#gerais',
    title: 'Estatutos',
  },
]
