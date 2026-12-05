import { describe, expect, it } from 'vitest'

import {
  ATOMS,
  getAtom,
  getAtomCounts,
  getElectronShells,
  getPeriodicPosition,
  isElementSymbol,
} from '@/engines/structure/atomicStructure'

describe('atomic structure', () => {
  it('lists the first 20 elements in order of atomic number', () => {
    expect(ATOMS).toHaveLength(20)
    expect(ATOMS.map(({ protons }) => protons)).toEqual(Array.from({ length: 20 }, (_, index) => index + 1))
    expect(new Set(ATOMS.map(({ symbol }) => symbol)).size).toBe(20)
    expect([getAtom('H').protons, getAtom('Na').protons, getAtom('Ca').protons]).toEqual([1, 11, 20])
  })

  it('uses the neutron count of the most common isotope', () => {
    const massNumbers = Object.fromEntries(ATOMS.map(({ symbol, protons, neutrons }) => [symbol, protons + neutrons]))
    expect(massNumbers).toMatchObject({ H: 1, He: 4, C: 12, O: 16, Na: 23, Cl: 35, Ar: 40, K: 39, Ca: 40 })
  })

  it('fills shells 2-8-8-2', () => {
    expect(getElectronShells(0)).toEqual([])
    expect(getElectronShells(1)).toEqual([1])
    expect(getElectronShells(2)).toEqual([2])
    expect(getElectronShells(3)).toEqual([2, 1])
    expect(getElectronShells(10)).toEqual([2, 8])
    expect(getElectronShells(11)).toEqual([2, 8, 1])
    expect(getElectronShells(18)).toEqual([2, 8, 8])
    expect(getElectronShells(19)).toEqual([2, 8, 8, 1])
    expect(getElectronShells(20)).toEqual([2, 8, 8, 2])
  })

  it('places every electron of every atom on a shell', () => {
    ATOMS.forEach(({ protons }) => {
      expect(getElectronShells(protons).reduce((sum, count) => sum + count, 0)).toBe(protons)
    })
  })

  it('rejects electron counts the simple shell model does not cover', () => {
    expect(() => getElectronShells(21)).toThrow(RangeError)
    expect(() => getElectronShells(-1)).toThrow(RangeError)
    expect(() => getElectronShells(1.5)).toThrow(RangeError)
  })

  it('counts the particles of a neutral atom', () => {
    expect(getAtomCounts(getAtom('O'))).toEqual({
      protons: 8,
      neutrons: 8,
      electrons: 8,
      shells: [2, 6],
      shellCount: 2,
      outerElectrons: 6,
    })
    expect(getAtomCounts(getAtom('Cl'))).toMatchObject({ protons: 17, neutrons: 18, electrons: 17, shellCount: 3, outerElectrons: 7 })
    expect(getAtomCounts(getAtom('Ar'))).toMatchObject({ neutrons: 22, outerElectrons: 8 })
  })

  it('maps shells and outer electrons to the period and main group', () => {
    expect(getPeriodicPosition(1)).toEqual({ period: 1, group: 1 })
    expect(getPeriodicPosition(2)).toEqual({ period: 1, group: 8 })
    expect(getPeriodicPosition(6)).toEqual({ period: 2, group: 4 })
    expect(getPeriodicPosition(11)).toEqual({ period: 3, group: 1 })
    expect(getPeriodicPosition(18)).toEqual({ period: 3, group: 8 })
    expect(getPeriodicPosition(20)).toEqual({ period: 4, group: 2 })
  })

  it('recognises element symbols', () => {
    expect(['O', 'Ca', 'Fe', 'o', 8, null].map(isElementSymbol)).toEqual([true, true, false, false, false, false])
  })
})
