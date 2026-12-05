import { describe, expect, it } from 'vitest'

import { getStageIndex } from '@/engines/timeline/stages'
import {
  AIR_COMPOSITION,
  ALVEOLUS_RADIUS,
  CAPILLARY_PATHS,
  CAPILLARY_TUBE_RADIUS,
  CELLS_PER_CAPILLARY,
  countMoleculesInAlveolus,
  GAS_EXCHANGE_LABELS,
  GAS_EXCHANGE_STAGES,
  GAS_MOLECULES,
  getAirColumn,
  getAlveolusScale,
  getGasExchangeStage,
  getMoleculeState,
  getRedCellAt,
  getRedCells,
  MOLECULE_COUNTS,
  PERCENT_PER_MOLECULE,
} from '@/features/biology/processes/alveolar-gas-exchange/gasExchangeTimeline'
import { getDistance, getDistanceToPath, getFlowPoint, getSectionFraction } from '@/features/biology/processes/flowPath'

const SAMPLES = Array.from({ length: 401 }, (_, index) => index / 400)
const CENTRE: [number, number, number] = [0, 0, 0]
const INHALED = 0.25
const OXYGEN_DIFFUSED = 0.5
const CARBON_DIOXIDE_DIFFUSED = 0.75

const getDistanceToCapillaries = (point: [number, number, number]) =>
  Math.min(...CAPILLARY_PATHS.map((path) => getDistanceToPath(path, point)))

describe('alveolar gas exchange timeline', () => {
  it('breathes in, lets oxygen then carbon dioxide diffuse, then breathes out', () => {
    expect([0.1, 0.3, 0.6, 0.9].map((progress) => getStageIndex(GAS_EXCHANGE_STAGES, progress))).toEqual([0, 1, 2, 3])
    expect([0.1, 0.3, 0.6, 0.9].map(getGasExchangeStage)).toEqual([
      'inhale',
      'oxygenDiffusion',
      'carbonDioxideDiffusion',
      'exhale',
    ])
    expect([0.1, 0.3, 0.6, 0.9].map(getAirColumn)).toEqual(['inhaled', null, null, 'exhaled'])
  })

  it('draws about one molecule per percent of air: 21 O₂ in, 5 O₂ into the blood, 4 CO₂ out of the blood', () => {
    expect(MOLECULE_COUNTS).toEqual({ inhaled: 21, absorbed: 5, released: 4 })
    expect(GAS_MOLECULES.filter(({ gas }) => gas === 'oxygen')).toHaveLength(MOLECULE_COUNTS.inhaled)
    expect(GAS_MOLECULES.filter(({ gas }) => gas === 'carbonDioxide')).toHaveLength(MOLECULE_COUNTS.released)
  })

  it('fills the alveolus with inhaled air and empties it with exhaled air', () => {
    const toPercent = ({ oxygen, carbonDioxide }: { oxygen: number; carbonDioxide: number }) => ({
      oxygen: oxygen * PERCENT_PER_MOLECULE,
      carbonDioxide: carbonDioxide * PERCENT_PER_MOLECULE,
    })
    expect(countMoleculesInAlveolus(0)).toEqual({ oxygen: 0, carbonDioxide: 0 })
    expect(toPercent(countMoleculesInAlveolus(INHALED))).toEqual({
      oxygen: AIR_COMPOSITION.inhaled.oxygen,
      carbonDioxide: 0,
    })
    expect(countMoleculesInAlveolus(OXYGEN_DIFFUSED)).toEqual({ oxygen: 16, carbonDioxide: 0 })
    expect(toPercent(countMoleculesInAlveolus(CARBON_DIOXIDE_DIFFUSED))).toEqual(AIR_COMPOSITION.exhaled)
    expect(countMoleculesInAlveolus(1)).toEqual({ oxygen: 0, carbonDioxide: 0 })
  })

  it('moves oxygen from the alveolus out to a capillary and carbon dioxide from a capillary into the alveolus', () => {
    const exchangeMoves = GAS_MOLECULES.flatMap(({ gas, moves }) =>
      moves
        .filter(({ stage }) => stage === 'oxygenDiffusion' || stage === 'carbonDioxideDiffusion')
        .map(({ path }) => ({ gas, start: getFlowPoint(path, 0), end: getFlowPoint(path, 1) })),
    )
    expect(exchangeMoves.filter(({ gas }) => gas === 'oxygen')).toHaveLength(MOLECULE_COUNTS.absorbed)
    expect(exchangeMoves.filter(({ gas }) => gas === 'carbonDioxide')).toHaveLength(MOLECULE_COUNTS.released)
    exchangeMoves.forEach(({ gas, start, end }) => {
      const [inside, outside] = gas === 'oxygen' ? [start, end] : [end, start]
      expect(getDistance(inside, CENTRE)).toBeLessThan(ALVEOLUS_RADIUS)
      expect(getDistance(outside, CENTRE)).toBeGreaterThan(ALVEOLUS_RADIUS)
      expect(getDistanceToCapillaries(outside)).toBeLessThan(CAPILLARY_TUBE_RADIUS)
    })
  })

  it('keeps every molecule on one of its paths and hides it before it arrives and after it leaves', () => {
    SAMPLES.forEach((progress) => {
      GAS_MOLECULES.forEach((molecule) => {
        const { position, scale } = getMoleculeState(molecule, progress)
        expect(scale).toBeGreaterThanOrEqual(0)
        expect(scale).toBeLessThanOrEqual(1)
        expect(Math.min(...molecule.moves.map(({ path }) => getDistanceToPath(path, position)))).toBeLessThan(1e-9)
      })
    })
    GAS_MOLECULES.forEach((molecule) => {
      expect(getMoleculeState(molecule, 0).scale).toBe(0)
      expect(getMoleculeState(molecule, 1).scale).toBe(0)
    })
  })

  it('keeps red blood cells inside their capillaries', () => {
    SAMPLES.forEach((progress) => {
      const cells = getRedCells(progress)
      expect(cells).toHaveLength(CAPILLARY_PATHS.length * CELLS_PER_CAPILLARY)
      cells.forEach(({ position, scale }, index) => {
        expect(getDistanceToPath(CAPILLARY_PATHS[Math.floor(index / CELLS_PER_CAPILLARY)], position)).toBeLessThan(1e-9)
        expect(scale).toBeGreaterThanOrEqual(0)
        expect(scale).toBeLessThanOrEqual(1)
      })
    })
  })

  it('turns red blood cells bright only after they pass the alveolus, once oxygen diffuses', () => {
    const atPart = (part: 'inlet' | 'wrap' | 'outlet', phase: number, progress: number) =>
      CAPILLARY_PATHS.map((path) => getRedCellAt(path, getSectionFraction(path, part, phase), progress).oxygenation)

    SAMPLES.filter((progress) => progress <= INHALED).forEach((progress) => {
      getRedCells(progress).forEach(({ oxygenation }) => expect(oxygenation).toBe(0))
    })
    ;[OXYGEN_DIFFUSED, CARBON_DIOXIDE_DIFFUSED, 1].forEach((progress) => {
      expect(atPart('inlet', 0.5, progress)).toEqual(CAPILLARY_PATHS.map(() => 0))
      expect(atPart('wrap', 0, progress)).toEqual(CAPILLARY_PATHS.map(() => 0))
      expect(atPart('wrap', 1, progress)).toEqual(CAPILLARY_PATHS.map(() => 1))
      expect(atPart('outlet', 0.5, progress)).toEqual(CAPILLARY_PATHS.map(() => 1))
      const across = Array.from({ length: 21 }, (_, step) => atPart('wrap', step / 20, progress)[0])
      across.slice(1).forEach((value, step) => expect(value).toBeGreaterThanOrEqual(across[step]))
    })
  })

  it('swells the alveolus while breathing in and lets it shrink back while breathing out', () => {
    expect(getAlveolusScale(0)).toBe(1)
    expect(getAlveolusScale(INHALED)).toBeGreaterThan(1)
    expect(getAlveolusScale(CARBON_DIOXIDE_DIFFUSED)).toBe(getAlveolusScale(INHALED))
    expect(getAlveolusScale(1)).toBeCloseTo(1)
  })

  it('labels each stage with distinct parts', () => {
    Object.values(GAS_EXCHANGE_LABELS).forEach((labels) => {
      expect(labels.length).toBeGreaterThan(0)
      expect(new Set(labels.map(({ key }) => key)).size).toBe(labels.length)
    })
  })
})
