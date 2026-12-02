export type Statement = {
  id: number
  text: string
  title: 'Missão' | 'Visão'
}

export const data: Statement[] = [
  {
    id: 1,
    text: 'Pretende ser uma instituição reconhecida pela qualidade dos serviços de apoio social que presta, cuja atuação garanta a satisfação das necessidades dos seus utentes, familiares e comunidade. Visa contribuir para a melhoria da vida social de toda a população da freguesia de Casal Comba, quaisquer que sejam as suas crenças políticas, religiosas ou filosóficas.',
    title: 'Visão',
  },
  {
    id: 2,
    text: 'O Centro Social da Freguesia de Casal Comba tem como missão promover e potenciar o desenvolvimento social da comunidade da freguesia de Casal Comba, independentemente dos seus costumes, crenças ou ideais, através de uma intervenção social direta (atividades, serviços e respostas sociais), que visa minimizar os problemas e/ou necessidades existentes.',
    title: 'Missão',
  },
]
