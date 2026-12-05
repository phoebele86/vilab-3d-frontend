import { describe, expect, it } from 'vitest'

import { getStageIndex } from '@/engines/timeline/stages'
import {
  BLOOD_CELL_COUNT,
  BLOOD_CIRCULATION_STAGES,
  CIRCULATION_LABELS,
  CIRCULATION_PATH,
  CIRCULATION_VESSELS,
  DIMMED_FOCUS,
  getBloodAt,
  getBloodCells,
  getCirculationStage,
  getFocusedLoop,
  getHeartbeat,
  getLoopFocus,
  HEART_CHAMBERS,
  LOOP_PARTS,
  type CirculationPart,
} from '@/features/biology/processes/blood-circulation/bloodCirculationTimeline'
import { BLOOD_COLORS, getBloodColor } from '@/features/biology/processes/bloodColors'
import { getDistance, getDistanceToPath, getSectionFraction } from '@/features/biology/processes/flowPath'

const SAMPLES = Array.from({ length: 401 }, (_, index) => index / 400)
const PULMONARY_MIDDLE = 0.35
const SYSTEMIC_MIDDLE = 0.65

const getPartSamples = (part: CirculationPart, count = 20) =>
  Array.from({ length: count + 1 }, (_, index) => getBloodAt(getSectionFraction(CIRCULATION_PATH, part, index / count)))

describe('blood circulation timeline', () => {
  it('walks through the overview, the pulmonary loop, the systemic loop and both loops together', () => {
    expect([0, 0.3, 0.6, 0.9].map((progress) => getStageIndex(BLOOD_CIRCULATION_STAGES, progress))).toEqual([0, 1, 2, 3])
    expect([0.1, PULMONARY_MIDDLE, SYSTEMIC_MIDDLE, 1].map(getCirculationStage)).toEqual([
      'overview',
      'pulmonary',
      'systemic',
      'together',
    ])
  })

  it('runs the pulmonary loop from the right ventricle to the left atrium and the systemic loop from the left ventricle to the right atrium', () => {
    expect(LOOP_PARTS.pulmonary).toEqual([
      'rightVentricle',
      'pulmonaryArtery',
      'lungCapillaries',
      'pulmonaryVeins',
      'leftAtrium',
    ])
    expect(LOOP_PARTS.systemic).toEqual(['leftVentricle', 'aorta', 'bodyCapillaries', 'venaCava', 'rightAtrium'])
    expect(CIRCULATION_PATH.isClosed).toBe(true)
  })

  it('keeps every blood cell on the circuit', () => {
    SAMPLES.forEach((progress) => {
      const cells = getBloodCells(progress)
      expect(cells).toHaveLength(BLOOD_CELL_COUNT)
      cells.forEach(({ position }) => expect(getDistanceToPath(CIRCULATION_PATH, position)).toBeLessThan(1e-9))
    })
  })

  it('moves blood smoothly forward without jumps', () => {
    SAMPLES.slice(1).forEach((progress, index) => {
      const before = getBloodCells(SAMPLES[index])
      getBloodCells(progress).forEach(({ position }, cell) => {
        expect(getDistance(position, before[cell].position)).toBeLessThan(0.4)
      })
    })
  })

  it('carries oxygen-poor blood before the lung capillaries and oxygen-rich blood after them', () => {
    ;[...getPartSamples('rightVentricle'), ...getPartSamples('pulmonaryArtery')].forEach(({ oxygenation }) => {
      expect(getBloodColor(oxygenation)).toBe(BLOOD_COLORS.oxygenPoor)
    })
    ;[...getPartSamples('pulmonaryVeins'), ...getPartSamples('leftAtrium'), ...getPartSamples('leftVentricle')].forEach(
      ({ oxygenation }) => expect(getBloodColor(oxygenation)).toBe(BLOOD_COLORS.oxygenRich),
    )
    const lungs = getPartSamples('lungCapillaries').map(({ oxygenation }) => oxygenation)
    expect(lungs[0]).toBe(0)
    expect(lungs.at(-1)).toBe(1)
    lungs.slice(1).forEach((value, index) => expect(value).toBeGreaterThanOrEqual(lungs[index]))
  })

  it('carries oxygen-rich blood before the organ capillaries and oxygen-poor blood after them', () => {
    getPartSamples('aorta').forEach(({ oxygenation }) => expect(oxygenation).toBe(1))
    ;[...getPartSamples('venaCava'), ...getPartSamples('rightAtrium')].forEach(({ oxygenation }) =>
      expect(oxygenation).toBe(0),
    )
    const organs = getPartSamples('bodyCapillaries').map(({ oxygenation }) => oxygenation)
    expect(organs[0]).toBe(1)
    expect(organs.at(-1)).toBe(0)
    organs.slice(1).forEach((value, index) => expect(value).toBeLessThanOrEqual(organs[index]))
  })

  it('colours the pulmonary artery dark and the pulmonary veins bright, and the right heart dark and the left heart bright', () => {
    const vessel = (key: string) => CIRCULATION_VESSELS.find((candidate) => candidate.key === key)
    expect(vessel('pulmonaryArtery')?.color).toBe(BLOOD_COLORS.oxygenPoor)
    expect(vessel('pulmonaryVeins')?.color).toBe(BLOOD_COLORS.oxygenRich)
    expect(vessel('aorta')?.color).toBe(BLOOD_COLORS.oxygenRich)
    expect(vessel('venaCava')?.color).toBe(BLOOD_COLORS.oxygenPoor)
    expect(vessel('lungCapillaries')).toMatchObject({ color: BLOOD_COLORS.oxygenPoor, endColor: BLOOD_COLORS.oxygenRich })
    expect(vessel('bodyCapillaries')).toMatchObject({ color: BLOOD_COLORS.oxygenRich, endColor: BLOOD_COLORS.oxygenPoor })
    HEART_CHAMBERS.forEach(({ centre, color }) => {
      expect(color).toBe(centre[0] < 0 ? BLOOD_COLORS.oxygenPoor : BLOOD_COLORS.oxygenRich)
    })
  })

  it('joins each vessel to the next part of the circuit', () => {
    CIRCULATION_VESSELS.forEach(({ key, points }) => {
      const end = getSectionFraction(CIRCULATION_PATH, key, 1)
      expect(getDistance(points[points.length - 1], getBloodAt(end).position)).toBeCloseTo(0)
    })
  })

  it('dims the other loop while one loop is in focus', () => {
    ;[
      [0.1, 1, 1],
      [PULMONARY_MIDDLE, 1, DIMMED_FOCUS],
      [SYSTEMIC_MIDDLE, DIMMED_FOCUS, 1],
      [1, 1, 1],
    ].forEach(([progress, pulmonary, systemic]) => {
      const focus = getLoopFocus(progress)
      expect(focus.pulmonary).toBeCloseTo(pulmonary)
      expect(focus.systemic).toBeCloseTo(systemic)
    })
    SAMPLES.forEach((progress) => {
      Object.values(getLoopFocus(progress)).forEach((focus) => {
        expect(focus).toBeGreaterThanOrEqual(DIMMED_FOCUS)
        expect(focus).toBeLessThanOrEqual(1)
      })
    })
    expect([0.1, PULMONARY_MIDDLE, SYSTEMIC_MIDDLE, 1].map(getFocusedLoop)).toEqual([null, 'pulmonary', 'systemic', null])
  })

  it('contracts the atria, then the ventricles, then relaxes for half of each cardiac cycle', () => {
    const beats = Array.from({ length: 24000 }, (_, index) => getHeartbeat(index / 24000))
    const share = (isMatch: (beat: (typeof beats)[number]) => boolean) => beats.filter(isMatch).length / beats.length
    expect(beats.every(({ atria, ventricles }) => atria === 1 || ventricles === 1)).toBe(true)
    expect(share(({ atria }) => atria < 1)).toBeCloseTo(0.125, 2)
    expect(share(({ ventricles }) => ventricles < 1)).toBeCloseTo(0.375, 2)
    expect(share(({ atria, ventricles }) => atria === 1 && ventricles === 1)).toBeCloseTo(0.5, 2)
  })

  it('labels each stage with distinct parts', () => {
    Object.values(CIRCULATION_LABELS).forEach((labels) => {
      expect(labels.length).toBeGreaterThan(0)
      expect(new Set(labels.map(({ key }) => key)).size).toBe(labels.length)
    })
  })
})
