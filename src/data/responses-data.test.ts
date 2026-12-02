import { describe, expect, it } from 'vitest'

import { infanciaGroup, seniorGroup } from '@/data/responses-data'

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

  it('lists each response with its acronym and services', () => {
    const erpi = seniorGroup.responses.find(
      (response) => response.id === 'erpi'
    )

    expect(erpi?.acronym).toBe('ERPI')
    expect(erpi?.name).toBe('Estrutura Residencial para Pessoas Idosas')
    expect(erpi?.services.length).toBeGreaterThan(5)
  })
})
