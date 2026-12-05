import type { Vector3Tuple } from 'three'
import { describe, expect, it } from 'vitest'

import {
  createFlowPath,
  getDistance,
  getDistanceToPath,
  getFlowPoint,
  getFlowSection,
  getParticleFractions,
  getSectionFraction,
  getSectionLines,
  smoothSections,
  wrap01,
} from '@/features/biology/processes/flowPath'

const expectPoint = (actual: Vector3Tuple, expected: Vector3Tuple) =>
  actual.forEach((value, axis) => expect(value).toBeCloseTo(expected[axis]))

const LINE = createFlowPath([{ key: 'line', points: [[0, 0, 0], [1, 0, 0], [3, 0, 0]] }])

const SQUARE = createFlowPath(
  [
    { key: 'bottom', points: [[0, 0, 0], [1, 0, 0]] },
    { key: 'top', points: [[1, 1, 0], [0, 1, 0]] },
  ],
  true,
)

const SLOW_MIDDLE = createFlowPath([
  { key: 'fast', points: [[0, 0, 0]] },
  { key: 'slow', points: [[1, 0, 0], [2, 0, 0]], speed: 0.5 },
])

describe('flow path', () => {
  it('runs an open path from its first to its last point by arc length and clamps outside it', () => {
    expectPoint(getFlowPoint(LINE, 0), [0, 0, 0])
    expectPoint(getFlowPoint(LINE, 0.5), [1.5, 0, 0])
    expectPoint(getFlowPoint(LINE, 1), [3, 0, 0])
    expectPoint(getFlowPoint(LINE, -0.4), [0, 0, 0])
    expectPoint(getFlowPoint(LINE, 1.4), [3, 0, 0])
  })

  it('wraps a closed path back to its first point', () => {
    expectPoint(getFlowPoint(SQUARE, 0.25), [1, 0, 0])
    expectPoint(getFlowPoint(SQUARE, 0.75), [0, 1, 0])
    expectPoint(getFlowPoint(SQUARE, 0.875), [0, 0.5, 0])
    expectPoint(getFlowPoint(SQUARE, 1), [0, 0, 0])
    expectPoint(getFlowPoint(SQUARE, 1.25), getFlowPoint(SQUARE, 0.25))
    expectPoint(getFlowPoint(SQUARE, -0.25), getFlowPoint(SQUARE, 0.75))
  })

  it('gives each section a share of the time that grows with length and shrinks with speed', () => {
    expect(SLOW_MIDDLE.sections.map(({ key, start, end }) => [key, start, end])).toEqual([
      ['fast', 0, 1 / 3],
      ['slow', 1 / 3, 1],
    ])
    expectPoint(getFlowPoint(SLOW_MIDDLE, 2 / 3), [1.5, 0, 0])
    expect(SQUARE.sections.map(({ start, end }) => [start, end])).toEqual([
      [0, 0.5],
      [0.5, 1],
    ])
  })

  it('finds the section and the phase inside it', () => {
    expect(getFlowSection(SLOW_MIDDLE, 0.1).key).toBe('fast')
    expect(getFlowSection(SLOW_MIDDLE, 2 / 3).key).toBe('slow')
    expect(getFlowSection(SLOW_MIDDLE, 2 / 3).phase).toBeCloseTo(0.5)
    expect(getFlowSection(SQUARE, 1.1).key).toBe('bottom')
    expect(getSectionFraction(SLOW_MIDDLE, 'slow', 0.5)).toBeCloseTo(2 / 3)
  })

  it('spaces particles evenly and moves them all together', () => {
    expect(getParticleFractions(4)).toEqual([0, 0.25, 0.5, 0.75])
    expect(getParticleFractions(4, 0.3).map((value) => Number(value.toFixed(6)))).toEqual([0.3, 0.55, 0.8, 0.05])
    getParticleFractions(7, 12.34).forEach((fraction) => {
      expect(fraction).toBeGreaterThanOrEqual(0)
      expect(fraction).toBeLessThan(1)
    })
    expect(wrap01(-0.25)).toBe(0.75)
  })

  it('keeps every particle on the path', () => {
    Array.from({ length: 50 }, (_, step) => step / 50).forEach((shift) => {
      getParticleFractions(9, shift).forEach((fraction) => {
        expect(getDistanceToPath(SQUARE, getFlowPoint(SQUARE, fraction))).toBeCloseTo(0)
        expect(getDistanceToPath(LINE, getFlowPoint(LINE, fraction))).toBeCloseTo(0)
      })
    })
    expect(getDistanceToPath(LINE, [1, 2, 0])).toBeCloseTo(2)
  })

  it('smooths sections through every control point and keeps where each section starts', () => {
    const controls: Vector3Tuple[][] = [
      [[0, 0, 0], [1, 1, 0], [2, 0, 0]],
      [[3, -1, 0], [4, 0, 0]],
    ]
    const smooth = smoothSections(
      controls.map((points, index) => ({ key: `part-${index}`, points })),
      false,
      6,
    )
    expect(smooth.map(({ points }) => points.length)).toEqual([18, 7])
    expectPoint(smooth[1].points[0], [3, -1, 0])
    controls.flat().forEach((control) => {
      expect(Math.min(...smooth.flatMap(({ points }) => points).map((point) => getDistance(point, control)))).toBeCloseTo(0)
    })
  })

  it('joins each section line to the start of the next one', () => {
    const sections = [
      { key: 'a', points: [[0, 0, 0], [1, 0, 0]] as Vector3Tuple[] },
      { key: 'b', points: [[2, 0, 0], [3, 0, 0]] as Vector3Tuple[] },
    ]
    expect(getSectionLines(sections, false).map(({ points }) => points.length)).toEqual([3, 2])
    expect(getSectionLines(sections, true)[1].points.at(-1)).toEqual([0, 0, 0])
  })
})
