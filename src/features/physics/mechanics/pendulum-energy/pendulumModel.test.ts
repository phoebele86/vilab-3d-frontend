import { describe, expect, it } from 'vitest'

import {
  GRAVITY,
  getLostEnergy,
  getMaxSpeed,
  getMechanicalEnergy,
  getPendulumState,
  getSmallAnglePeriod,
  toRadians,
  type PendulumSetup,
} from '@/features/physics/mechanics/pendulum-energy/pendulumModel'

const SETUP: PendulumSetup = { length: 1, mass: 0.5, startAngleDegrees: 40, damping: 0 }
const DAMPED: PendulumSetup = { ...SETUP, damping: 0.3 }
const DURATION = 10

const energyAt = (setup: PendulumSetup, time: number) => {
  const { kineticEnergy, potentialEnergy } = getPendulumState(setup, time, DURATION)
  return kineticEnergy + potentialEnergy
}

describe('pendulum model', () => {
  it('starts at rest at the release height', () => {
    const state = getPendulumState(SETUP, 0, DURATION)
    expect(state.kineticEnergy).toBe(0)
    expect(state.potentialEnergy).toBeCloseTo(getMechanicalEnergy(SETUP), 6)
  })

  it('conserves mechanical energy over the whole run without drag', () => {
    const energy = getMechanicalEnergy(SETUP)
    for (let time = 0; time <= DURATION; time += 0.37) {
      expect(energyAt(SETUP, time)).toBeCloseTo(energy, 3)
      expect(getLostEnergy(SETUP, getPendulumState(SETUP, time, DURATION))).toBeCloseTo(0, 3)
    }
  })

  it('reaches the energy-conservation top speed without drag', () => {
    const analytic = Math.sqrt(2 * GRAVITY * SETUP.length * (1 - Math.cos(toRadians(SETUP.startAngleDegrees))))
    expect(getMaxSpeed(SETUP, DURATION)).toBeCloseTo(analytic, 2)
  })

  it('swings with roughly the small-angle period for small releases', () => {
    const small = { ...SETUP, startAngleDegrees: 5 }
    const period = getSmallAnglePeriod(small)
    expect(getPendulumState(small, period, DURATION).angle).toBeCloseTo((5 * Math.PI) / 180, 2)
  })

  it('never gains mechanical energy with drag, and loses most of it over the run', () => {
    const times = Array.from({ length: 101 }, (_, i) => (DURATION * i) / 100)
    const energies = times.map((time) => energyAt(DAMPED, time))
    energies.slice(1).forEach((energy, i) => expect(energy).toBeLessThanOrEqual(energies[i] + 1e-9))
    expect(energies.at(-1)).toBeLessThan(0.2 * getMechanicalEnergy(DAMPED))
  })

  it('accounts for every joule: kinetic + potential + lost equals the initial energy', () => {
    const state = getPendulumState(DAMPED, 4.2, DURATION)
    const total = state.kineticEnergy + state.potentialEnergy + getLostEnergy(DAMPED, state)
    expect(total).toBeCloseTo(getMechanicalEnergy(DAMPED), 9)
  })

  it('has a lower top speed with drag', () => {
    expect(getMaxSpeed(DAMPED, DURATION)).toBeLessThan(getMaxSpeed(SETUP, DURATION))
  })
})
