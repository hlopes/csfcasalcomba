export type BoardMember = {
  names: string[]
  note?: string
  role: string
}

export type Board = {
  id: string
  members: BoardMember[]
  title: string
}

export const data: Board[] = [
  {
    id: 'assembleia-geral',
    members: [
      { names: ['Álvaro Ferreira Pires'], role: 'Presidente' },
      { names: ['Vítor José da Cunha Capela'], role: 'Secretário' },
      { names: ['Licínia Maria da Silva Matos'], role: 'Secretária' },
      { names: ['Maria Adília Gomes Fernandes Alves'], role: 'Suplente' },
    ],
    title: 'Assembleia Geral',
  },
  {
    id: 'direcao',
    members: [
      { names: ['Manuel Lindo Cardoso'], role: 'Presidente' },
      { names: ['Carlos Alberto Simões Godinho'], role: 'Vice-presidente' },
      { names: ['Luís Branco da Cruz'], role: 'Secretário' },
      { names: ['Marcolino Ferreira Lopes'], role: 'Tesoureiro' },
      {
        names: ['Hugo Daniel Ferreira Carvalho de Oliveira Rodrigues'],
        role: 'Vogal',
      },
      {
        names: [
          'Maria José Ferreira Gonçalves',
          'Manuel Nascimento Lopes',
        ],
        role: 'Suplentes',
      },
    ],
    title: 'Direção',
  },
  {
    id: 'conselho-fiscal',
    members: [
      { names: ['António Alves Sila Pires'], role: 'Presidente' },
      {
        names: ['Isabel Maria Cupido da Silva Machado Costa'],
        role: 'Primeiro Vogal',
      },
      { names: ['Graciliano João Melo Ferreira'], role: 'Segundo Vogal' },
      { names: ['Paulo Jorge Luzeiro Nogueira Gomes'], role: 'Suplente' },
    ],
    title: 'Conselho Fiscal',
  },
]
