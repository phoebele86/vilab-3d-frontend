import { describe, expect, it } from 'vitest'

import { ATOMS } from '@/engines/structure/atomicStructure'
import {
  getNucleonPositions,
  getShellElectronPositions,
  getShellRadius,
  NUCLEON_RADIUS,
} from '@/engines/structure/bohrLayout'

const distance = (a: number[], b: number[]) => Math.hypot(...a.map((value, axis) => value - b[axis]))

describe('Bohr layout', () => {
  it('packs the right number of protons and neutrons for every element', () => {
    ATOMS.forEach(({ protons, neutrons }) => {
      const nucleons = getNucleonPositions(protons, neutrons)
      expect(nucleons).toHaveLength(protons + neutrons)
      expect(nucleons.filter(({ isProton }) => isProton)).toHaveLength(protons)
    })
  })

  it('keeps nucleons from overlapping and centres the nucleus', () => {
    const nucleons = getNucleonPositions(20, 20)
    const positions = nucleons.map(({ position }) => position)
    const closest = Math.min(
      ...positions.flatMap((a, index) => positions.slice(index + 1).map((b) => distance(a, b))),
    )
    expect(closest).toBeGreaterThanOrEqual(2 * NUCLEON_RADIUS - 1e-9)
    ;[0, 1, 2].forEach((axis) => {
      expect(positions.reduce((sum, position) => sum + position[axis], 0) / positions.length).toBeCloseTo(0)
    })
    expect(Math.max(...positions.map((position) => distance(position, [0, 0, 0])))).toBeLessThan(getShellRadius(0))
  })

  it('puts a lone hydrogen proton at the centre', () => {
    expect(getNucleonPositions(1, 0)).toEqual([{ position: [0, 0, 0], isProton: true }])
  })

  it('spaces shells outward', () => {
    expect(getShellRadius(1)).toBeGreaterThan(getShellRadius(0))
    expect(getShellRadius(3) - getShellRadius(2)).toBeCloseTo(getShellRadius(1) - getShellRadius(0))
  })

  it('spreads electrons evenly on their shell', () => {
    const positions = getShellElectronPositions(4, 2, 0)
    positions.forEach((position) => expect(distance(position, [0, 0, 0])).toBeCloseTo(2))
    expect(positions[0]).toEqual([2, 0, 0])
    expect(positions[1][0]).toBeCloseTo(0)
    expect(positions[1][1]).toBeCloseTo(2)
  })

  it('can leave slots empty, e.g. the place an incoming electron will fill', () => {
    const positions = getShellElectronPositions(7, 1, Math.PI + Math.PI / 4, 8)
    expect(positions).toHaveLength(7)
    expect(positions.every(([x, y]) => distance([x, y], [-1, 0]) > 0.5)).toBe(true)
  })
})
