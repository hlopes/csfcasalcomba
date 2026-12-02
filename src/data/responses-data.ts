export type SocialResponse = {
  acronym?: string
  audience: string
  description: string
  /** Label of the enrolment pill shown on the response's photo. */
  enrolment?: string
  hours: string
  /** Anchor on the group page, e.g. "/infancia#creche". */
  href: string
  /** Doubles as the section anchor and the photo name. */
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

type ResponseContent = Omit<SocialResponse, 'href' | 'image'>

const withLinks = (
  basePath: string,
  responses: ResponseContent[]
): SocialResponse[] =>
  responses.map((response) => ({
    ...response,
    href: `${basePath}#${response.id}`,
    image: `/images/home/respostas/${response.id}.webp`,
  }))

export const infanciaGroup: SocialResponseGroup = {
  href: '/infancia',
  id: 'infancia',
  linkText: 'Ver Infância',
  range: 'Dos 4 meses aos 12 anos',
  responses: withLinks('/infancia', [
    {
      audience: 'Crianças dos 4 meses aos 3 anos.',
      description:
        'Resposta social de natureza socioeducativa que visa apoiar as famílias e proporcionar às crianças um clima de segurança física e emocional, que contribua para o seu bem estar e para o desenvolvimento de competências.',
      hours: 'Dias úteis (das 7h30 às 19h15).',
      id: 'creche',
      name: 'Creche',
      services: [
        'Acompanhamento personalizado e vigilância diária das crianças',
        'Apoio psicológico e social',
        'Alimentação',
        'Cuidados de higiene pessoal',
        'Atividades pedagógicas',
        'Lúdicas e de motricidade',
        'Transporte',
      ],
    },
    {
      acronym: 'AAAF',
      audience: 'Crianças dos 3 aos 6 anos.',
      description:
        'Resposta às necessidades dos agregados familiares que visa assegurar o acompanhamento das crianças na educação pré-escolar antes e/ou depois do período diário de atividades educativas e durante os períodos de interrupção destas atividades.',
      hours: 'Todos os dias úteis (das 9h às 19h00).',
      id: 'aaaf',
      name: 'Atividades de Animação e Apoio à Família',
      services: [
        'Acompanhamento personalizado e vigilância diária das crianças',
        'Apoio psicológico e social',
        'Atividades lúdicas e socioeducativas',
        'Alimentação',
        'Prolongamento de horário e transporte',
      ],
    },
    {
      acronym: 'CATL',
      audience: 'Crianças dos 6 aos 12 anos.',
      description:
        'Resposta social que visa proporcionar o bem-estar e o desenvolvimento individual das crianças, na ocupação do seu tempo extracurricular, com atividades de animação, sociais e educativas.',
      enrolment: 'Inscrições e Renovações de Inscrição',
      hours: 'Todos os dias úteis (das 8h às 19h).',
      id: 'catl',
      name: 'Centro de Atividades de Tempos Livres',
      services: [
        'Acompanhamento personalizado e vigilância diária das crianças',
        'Apoio psicológico e social',
        'Atividades de animação',
        'Convívio e lúdicas',
        'Apoio e acompanhamento na realização de trabalhos escolares',
        'Atividades no exterior',
        'Transporte',
      ],
    },
  ]),
  title: 'Infância',
}

export const seniorGroup: SocialResponseGroup = {
  href: '/area-senior',
  id: 'area-senior',
  linkText: 'Ver Área Sénior',
  range: 'A partir dos 65 anos',
  responses: withLinks('/area-senior', [
    {
      acronym: 'SAD',
      audience:
        'Pessoas com idade superior a 65 anos, salvo situações excecionais.',
      description:
        'Resposta social que consiste na prestação de cuidados e serviços a pessoas idosas que se encontram no seu domicílio, em situação de dependência física e/ou psíquica, que precisam de apoio para assegurar a satisfação das suas necessidades básicas e a realização de atividades da vida diária, prevenindo situações de dependência ou o seu agravamento.',
      enrolment: 'Aceitamos Inscrições',
      hours:
        'Dias úteis (das 7h30 às 19h), fim de semana e feriados (das 8h30 às 18h).',
      id: 'sad',
      name: 'Serviço de Apoio Domiciliário',
      services: [
        'Cuidados de higiene e conforto pessoal',
        'Transporte',
        'Distribuição e acompanhamento de refeições',
        'Limpeza da habitação',
        'Tratamento de roupas de uso pessoal',
        'Acompanhamento na aquisição de bens',
        'Cuidados de imagem (cabeleireiro, manicure, pedicure)',
        'Atividades de ocupação',
        'Animação e convívio',
        'Atividades desportivas (ginástica e hidroginástica geriátrica)',
        'Acesso a equipamento de apoio (ajudas técnicas e material anti-escaras)',
        'Acompanhamento e vigilância diária',
        'Apoio psicológico e social',
      ],
    },
    {
      acronym: 'CD',
      audience:
        'Pessoas com idade superior a 65 anos, salvo situações excecionais.',
      description:
        'Resposta Social desenvolvida em equipamento, que consiste na prestação de serviços que contribuem para a manutenção das pessoas idosas no seu meio sociofamiliar, visando a promoção da autonomia e a prevenção de situações de dependência ou o seu agravamento.',
      enrolment: 'Aceitamos Inscrições',
      hours:
        'Dias úteis (das 9h às 19h), fim de semana e feriados (das 10h30 às 19h).',
      id: 'cd',
      name: 'Centro de Dia',
      services: [
        'Alimentação',
        'Cuidados de higiene pessoal',
        'Tratamento de roupa',
        'Administração de medicamentos',
        'Transporte',
        'Apoio na aquisição de bens e serviços',
        'Acompanhamento ao exterior',
        'Cuidados de imagem (cabeleireiro, manicure, pedicure)',
        'Atividades lúdicas',
        'De animação e socioculturais',
        'Atividades desportivas (ginástica e hidroginástica geriátrica)',
        'Acompanhamento personalizado e vigilância diária',
        'Apoio psicológico e social',
      ],
    },
    {
      acronym: 'ERPI',
      audience:
        'Pessoas com 65 ou mais anos que, por razões familiares, de dependência, de isolamento, de solidão ou insegurança, não podem permanecer na sua residência.',
      description:
        'Resposta social que desenvolve atividades de apoio psicológico e social a pessoas idosas através do alojamento coletivo, promovendo a qualidade de vida e o envelhecimento ativo.',
      enrolment: 'Aceitamos Inscrições',
      hours: 'Todos os dias (24 horas).',
      id: 'erpi',
      name: 'Estrutura Residencial para Pessoas Idosas',
      services: [
        'Alojamento',
        'Alimentação',
        'Cuidados de higiene e conforto pessoal',
        'Tratamento de roupas',
        'Cuidados de saúde (assistência médica e de enfermagem)',
        'Administração de medicamentos',
        'Acompanhamento a consultas/exames médicos',
        'Transporte',
        'Atividades de animação sociocultural',
        'Lúdicas e recreativas',
        'Atividades desportivas (ginástica e hidroginástica geriátrica)',
        'Cuidados de imagem (cabeleireiro, manicure, pedicure)',
        'Vigilância 24 horas',
        'Acompanhamento personalizado',
        'Apoio psicológico e social',
      ],
    },
  ]),
  title: 'Área Sénior',
}

export const responseGroups: SocialResponseGroup[] = [
  infanciaGroup,
  seniorGroup,
]
