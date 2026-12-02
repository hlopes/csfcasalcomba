export type DocumentLink = {
  href: string
  title: string
}

export type DocumentGroup = {
  description: string
  documents: DocumentLink[]
  id: string
  title: string
}

/** Group order matches the old `/documentos?section=N` links. */
export const data: DocumentGroup[] = [
  {
    description: 'Estatutos da associação e ficha de inscrição de sócio.',
    documents: [
      {
        href: 'https://drive.google.com/file/d/1D4ESMsv54UY8bOsXxNeyFFHZWPYqzy-k/view?usp=drive_link',
        title: 'Estatutos',
      },
      {
        href: 'https://drive.google.com/file/d/1Mk-kNnRTyHFq9jaW1eBdkTfr-d5CtTRR/view?usp=drive_link',
        title: 'Ficha de Inscrição de Sócio',
      },
    ],
    id: 'gerais',
    title: 'Gerais',
  },
  {
    description:
      'Relatórios de atividades e contas de cada exercício, do mais recente para o mais antigo.',
    documents: [
      {
        href: 'https://drive.google.com/file/d/1jNTuqrExgqBgPuSmXyAeMjU0zDKiz3n3/view?usp=sharing',
        title: 'Relatório de Atividades e Contas Ano 2025',
      },
      {
        href: 'https://drive.google.com/file/d/1n7BAzVLo_AaLyohUfi7oAMSs0QWf_oyf/view?usp=drive_link',
        title: 'Relatório de Atividades e Contas Ano 2024',
      },
      {
        href: 'https://drive.google.com/file/d/1nBL8yMDUDreBDbY7XTz6HSb_pvpP2GTX/view?usp=drive_link',
        title: 'Relatório de Atividades e Contas Ano 2023',
      },
      {
        href: 'https://drive.google.com/file/d/1WDzNIlOqjC2yLSInjxBjxA7ntVlsM-ed/view?usp=drive_link',
        title: 'Relatório de Atividades e Contas Ano 2022',
      },
      {
        href: 'https://drive.google.com/file/d/1LVIGKsAR4yG9w4SQNeUwE8JJkMONL0sk/view?usp=drive_link',
        title: 'Relatório de Atividades e Contas Ano 2021',
      },
      {
        href: 'https://drive.google.com/file/d/1DcLbK1TpRkTYOzVc1QL6yTr2-bvUF76h/view?usp=drive_link',
        title: 'Contas do Exercício do Ano 2021',
      },
      {
        href: 'https://drive.google.com/file/d/1MHcvichKt_yy1pt3kecyOabGI2W6nfXD/view?usp=drive_link',
        title: 'Relatório de Atividades e Contas Ano 2020',
      },
    ],
    id: 'contas',
    title: 'Apresentação de Contas',
  },
  {
    description: 'Documentação dos projetos desenvolvidos pela instituição.',
    documents: [
      {
        href: 'https://drive.google.com/file/d/1MAEhc7iAVEYMJ6l3DG0ninNRqJnRGQmg/view?usp=drive_link',
        title: 'Projecto SAD',
      },
    ],
    id: 'projetos',
    title: 'Projetos',
  },
]
