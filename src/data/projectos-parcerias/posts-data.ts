export type Post = {
  description: string
  /** How the image fills its frame; use contain for graphics and logos. */
  fit?: 'contain' | 'cover'
  icon: string
  id: number
  /** Anchor the image's crop to the top, for portrait photos whose faces sit high. */
  imagePosition?: 'top'
  title: string
  url?: string
}

export const data: Post[] = [
  {
    description:
      'O Centro Social da Freguesia de Casal Comba é uma entidade parceira da Rede Social.',
    fit: 'contain',
    icon: '/images/projectos-parcerias/projectos/rede_social_mea.jpg',
    id: 1,
    title: 'Rede Social da Mealhada',
    url: 'https://www.cm-mealhada.pt/menu/364/rede_social_da_mealhada',
  },
  {
    description:
      'O Centro Social da Freguesia de Casal Comba apresentou uma candidatura ao PRODER - Subprograma 3, Medida 3.2, Ação 3.2.2. - Serviços Básicos para a População Rural, no âmbito do apoio e acompanhamento domiciliário a idosos, com vista a promover a qualidade dos serviços prestados a este nível.',
    // The original sad.avif (377x322) is too small for the redesigned card;
    // reuse the upscaled SAD photo of the same service.
    icon: '/images/home/respostas/sad.webp',
    id: 2,
    imagePosition: 'top',
    title: 'Promoção da Qualidade do Serviço de Apoio Domiciliário (SAD)',
    url: 'https://a2dcc7ae-339c-42c8-a14d-0b993221f889.filesusr.com/ugd/aa7053_30122614c830417a83d9d8ff0f85195f.pdf',
  },
]
