import { describe, expect, it } from 'vitest'

import {
  getMaxSpeed,
  getMechanicalEnergy,
  getPendulumState,
  getSmallAnglePeriod,
  type PendulumSetup,
} from '@/features/physics/mechanics/pendulum-energy/pendulumModel'

const SETUP: PendulumSetup = { length: 1, mass: 0.5, startAngleDegrees: 40 }
const DURATION = 10

describe('pendulum model', () => {
  it('starts at rest at the release height', () => {
    const state = getPendulumState(SETUP, 0, DURATION)
    expect(state.kineticEnergy).toBe(0)
    expect(state.potentialEnergy).toBeCloseTo(getMechanicalEnergy(SETUP), 6)
  })

  it('conserves mechanical energy over the whole run', () => {
    const energy = getMechanicalEnergy(SETUP)
    for (let time = 0; time <= DURATION; time += 0.37) {
      const { kineticEnergy, potentialEnergy } = getPendulumState(SETUP, time, DURATION)
      expect(kineticEnergy + potentialEnergy).toBeCloseTo(energy, 3)
    }
  })

  it('reaches the analytic top speed at the lowest point', () => {
    const quarterPeriod = getSmallAnglePeriod(SETUP) / 4
    const speeds = Array.from({ length: 200 }, (_, i) => getPendulumState(SETUP, (quarterPeriod * 1.2 * i) / 200, DURATION).speed)
    expect(Math.max(...speeds)).toBeCloseTo(getMaxSpeed(SETUP), 2)
  })

  it('swings with roughly the small-angle period for small releases', () => {
    const small = { ...SETUP, startAngleDegrees: 5 }
    const period = getSmallAnglePeriod(small)
    expect(getPendulumState(small, period, DURATION).angle).toBeCloseTo((5 * Math.PI) / 180, 2)
  })
})
