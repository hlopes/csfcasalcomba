import { describe, expect, it } from 'vitest'

import {
  infanciaGroup,
  seniorGroup,
  splitServices,
} from '@/data/responses-data'

describe('splitServices', () => {
  it('splits on commas outside parentheses and capitalises each item', () => {
    expect(
      splitServices(
        'Alimentação, cuidados de imagem (cabeleireiro, manicure, pedicure), transporte.'
      )
    ).toEqual([
      'Alimentação',
      'Cuidados de imagem (cabeleireiro, manicure, pedicure)',
      'Transporte',
    ])
  })
})

describe('response groups', () => {
  it('links every response to its anchor on the group page', () => {
    expect(infanciaGroup.responses.map((response) => response.href)).toEqual([
      '/infancia#creche',
      '/infancia#aaaf',
      '/infancia#catl',
    ])
    expect(seniorGroup.responses.map((response) => response.href)).toEqual([
      '/area-senior#sad',
      '/area-senior#cd',
      '/area-senior#erpi',
    ])
  })

  it('splits the acronym out of the response title', () => {
    const erpi = seniorGroup.responses.find(
      (response) => response.id === 'erpi'
    )

    expect(erpi?.acronym).toBe('ERPI')
    expect(erpi?.name).toBe('Estrutura Residencial para Pessoas Idosas')
    expect(erpi?.services.length).toBeGreaterThan(5)
  })
})
