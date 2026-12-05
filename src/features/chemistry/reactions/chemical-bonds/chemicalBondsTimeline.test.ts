import { describe, expect, it } from 'vitest'

import { getStageIndex } from '@/engines/timeline/stages'
import {
  ATOM_OUTER_RADIUS,
  CHEMICAL_BONDS_STAGES,
  getActScales,
  getCurrentAct,
  getIonicBondState,
  getLabelMode,
  getLatticeTurn,
  getWaterState,
  HYDROGEN_SHELL_RADIUS,
  OXYGEN_LONE_PAIR_ELECTRONS,
  OXYGEN_OUTER_RADIUS,
} from '@/features/chemistry/reactions/chemical-bonds/chemicalBondsTimeline'

const distance = (a: number[], b: number[]) => Math.hypot(...a.map((value, axis) => value - b[axis]))
const SAMPLES = Array.from({ length: 1001 }, (_, index) => index / 1000)
const ATOMS = 0.05
const TRANSFER_END = 0.24
const IONIC_BOND_END = 0.38
const LATTICE_MIDDLE = 0.47
const WATER_ATOMS_END = 0.66
const SHARING_MIDDLE = 0.76

describe('chemical bonds timeline', () => {
  it('walks through the seven stages in order and groups them into three acts', () => {
    expect([0, 0.2, 0.3, 0.5, 0.6, 0.8, 1].map((progress) => getStageIndex(CHEMICAL_BONDS_STAGES, progress))).toEqual([
      0, 1, 2, 3, 4, 5, 6,
    ])
    expect([ATOMS, LATTICE_MIDDLE, SHARING_MIDDLE, 1].map(getCurrentAct)).toEqual([
      'ionic',
      'lattice',
      'covalent',
      'covalent',
    ])
  })

  it('shows one act at a time, fully grown in the middle of its stages', () => {
    expect(getActScales(0)).toEqual({ ionic: 1, lattice: 0, covalent: 0 })
    expect(getActScales(LATTICE_MIDDLE)).toEqual({ ionic: 0, lattice: 1, covalent: 0 })
    expect(getActScales(1)).toEqual({ ionic: 0, lattice: 0, covalent: 1 })
    SAMPLES.forEach((progress) => {
      expect(Object.values(getActScales(progress)).filter((scale) => scale > 0).length).toBeLessThanOrEqual(1)
    })
  })

  it('labels atoms, then ions, then the lattice and the water molecule, and nothing mid-transition', () => {
    expect([ATOMS, IONIC_BOND_END, LATTICE_MIDDLE, 1].map(getLabelMode)).toEqual(['atoms', 'ions', 'lattice', 'water'])
    expect(getLabelMode(0.4)).toBeNull()
    expect(getLabelMode(0.6)).toBeNull()
  })

  it('moves one electron from sodium’s outer shell to the empty place on chlorine’s outer shell', () => {
    const start = getIonicBondState(0)
    expect(distance(start.electron, [start.sodiumX, 0, 0])).toBeCloseTo(ATOM_OUTER_RADIUS)
    expect(start.electron[0]).toBeGreaterThan(start.sodiumX)
    expect(start.sodiumOuterShellOpacity).toBe(1)

    expect(getIonicBondState(0.17).electron[1]).toBeGreaterThan(0)

    const transferred = getIonicBondState(TRANSFER_END)
    expect(distance(transferred.electron, [transferred.chlorineX - ATOM_OUTER_RADIUS, 0, 0])).toBeCloseTo(0)
    expect(transferred.sodiumOuterShellOpacity).toBe(0)
    expect(transferred.chlorineX).toBe(start.chlorineX)
  })

  it('pulls Na⁺ and Cl⁻ together while the electron stays on chlorine', () => {
    const start = getIonicBondState(0)
    const bonded = getIonicBondState(IONIC_BOND_END)
    expect(bonded.chlorineX - bonded.sodiumX).toBeLessThan(start.chlorineX - start.sodiumX)
    expect(bonded.sodiumX).toBeCloseTo(-bonded.chlorineX)
    expect(bonded.electron[0]).toBeCloseTo(bonded.chlorineX - ATOM_OUTER_RADIUS)
  })

  it('keeps oxygen’s other four outer electrons as two lone pairs on its shell', () => {
    expect(OXYGEN_LONE_PAIR_ELECTRONS).toHaveLength(4)
    OXYGEN_LONE_PAIR_ELECTRONS.forEach((position) => {
      expect(distance(position, [0, 0, 0])).toBeCloseTo(OXYGEN_OUTER_RADIUS)
      expect(position[1]).toBeGreaterThan(0)
    })
  })

  it('starts each hydrogen apart with its electron on its own shell', () => {
    const { bonds, sharedPairGlow } = getWaterState(WATER_ATOMS_END)
    expect(bonds).toHaveLength(2)
    expect(sharedPairGlow).toBe(0)
    bonds.forEach(({ hydrogen, hydrogenElectron, oxygenElectron }) => {
      expect(distance(hydrogen, [0, 0, 0])).toBeGreaterThan(OXYGEN_OUTER_RADIUS + HYDROGEN_SHELL_RADIUS)
      expect(distance(hydrogenElectron, hydrogen)).toBeCloseTo(HYDROGEN_SHELL_RADIUS)
      expect(distance(oxygenElectron, [0, 0, 0])).toBeCloseTo(OXYGEN_OUTER_RADIUS)
    })
  })

  it('ends with one shared electron pair inside both shells of each O–H bond', () => {
    const { bonds, sharedPairGlow } = getWaterState(1)
    expect(sharedPairGlow).toBe(1)
    bonds.forEach(({ hydrogen, hydrogenElectron, oxygenElectron, pairCentre }) => {
      expect(distance(hydrogen, [0, 0, 0])).toBeLessThan(OXYGEN_OUTER_RADIUS + HYDROGEN_SHELL_RADIUS)
      ;[hydrogenElectron, oxygenElectron].forEach((electron) => {
        expect(distance(electron, [0, 0, 0])).toBeLessThan(OXYGEN_OUTER_RADIUS)
        expect(distance(electron, hydrogen)).toBeLessThan(HYDROGEN_SHELL_RADIUS)
        expect(distance(electron, pairCentre)).toBeCloseTo(0.14)
      })
    })
    expect(bonds[0].hydrogen[0]).toBeCloseTo(-bonds[1].hydrogen[0])
    expect(bonds[0].oxygenElectron[0]).toBeCloseTo(-bonds[1].oxygenElectron[0])
    expect(bonds[0].oxygenElectron[1]).toBeCloseTo(bonds[1].oxygenElectron[1])
  })

  it('opens the H–O–H angle at 104.5°', () => {
    const [left, right] = getWaterState(1).bonds.map(({ hydrogen }) => hydrogen)
    const cosine =
      (left[0] * right[0] + left[1] * right[1]) / (distance(left, [0, 0, 0]) * distance(right, [0, 0, 0]))
    expect((Math.acos(cosine) * 180) / Math.PI).toBeCloseTo(104.5)
  })

  it('turns the lattice symmetrically through its stage', () => {
    expect(getLatticeTurn(0.38)).toBeCloseTo(-getLatticeTurn(0.56))
    expect(getLatticeTurn(LATTICE_MIDDLE)).toBeCloseTo(0)
  })
})
