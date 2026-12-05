import { describe, expect, it } from 'vitest'

import { readBohrAtomConfig } from '@/features/chemistry/structures/bohr-atom/bohrAtomConfig'

describe('readBohrAtomConfig', () => {
  it('offers all 20 elements and starts on hydrogen without config', () => {
    const config = readBohrAtomConfig({})
    expect(config.elements).toHaveLength(20)
    expect(config.initialSymbol).toBe('H')
    expect(config.showAtomicNumber).toBe(false)
  })

  it('preselects the configured element', () => {
    expect(readBohrAtomConfig({ element: 'O', showAtomicNumber: true })).toMatchObject({
      initialSymbol: 'O',
      showAtomicNumber: true,
    })
  })

  it('restricts the picker and drops unknown or duplicated symbols', () => {
    const config = readBohrAtomConfig({ elements: ['Na', 'Cl', 'Fe', 7, 'Na'], element: 'Cl' })
    expect(config.elements).toEqual(['Na', 'Cl'])
    expect(config.initialSymbol).toBe('Cl')
  })

  it('falls back when values have the wrong shape', () => {
    expect(readBohrAtomConfig({ elements: 'Na', element: 'Xx', showAtomicNumber: 'yes' })).toMatchObject({
      initialSymbol: 'H',
      showAtomicNumber: false,
    })
    expect(readBohrAtomConfig({ elements: ['C', 'N'], element: 'O' }).initialSymbol).toBe('C')
  })
})
