import { describe, expect, it } from 'vitest'

import { getStageIndex, getStagePhase } from '@/engines/timeline/stages'

const STAGES = [
  { key: 'start', end: 0.25 },
  { key: 'middle', end: 0.75 },
  { key: 'end', end: 1 },
]

describe('timeline stages', () => {
  it('finds the stage that contains the progress', () => {
    expect([0, 0.25, 0.3, 0.9, 1].map((progress) => getStageIndex(STAGES, progress))).toEqual([0, 0, 1, 2, 2])
  })

  it('maps progress to a phase inside one stage', () => {
    expect(getStagePhase(STAGES, 'middle', 0.2)).toBe(0)
    expect(getStagePhase(STAGES, 'middle', 0.5)).toBeCloseTo(0.5)
    expect(getStagePhase(STAGES, 'middle', 0.9)).toBe(1)
    expect(getStagePhase(STAGES, 'unknown', 0.5)).toBe(0)
  })
})
