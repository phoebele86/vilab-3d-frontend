import { readNumber } from '@/engines/simulation/parameters'
import type { ParameterValues } from '@/engines/simulation/types'

export const GRAVITY = 9.8
export const DURATION_SECONDS = 10
const STEP_SECONDS = 0.002

export type PendulumSetup = {
  length: number
  mass: number
  startAngleDegrees: number
  // Linear drag coefficient b in θ'' = -(g/L)·sin θ - b·θ', in 1/s; 0 means no energy is lost.
  damping: number
}

export type PendulumState = {
  angle: number
  speed: number
  height: number
  kineticEnergy: number
  potentialEnergy: number
}

export const toPendulumSetup = (values: ParameterValues): PendulumSetup => ({
  length: readNumber(values, 'length'),
  mass: readNumber(values, 'mass'),
  startAngleDegrees: readNumber(values, 'startAngle'),
  damping: readNumber(values, 'damping'),
})

type Trajectory = { angles: Float64Array; angularSpeeds: Float64Array }

const trajectories = new Map<string, Trajectory>()

// RK4 on θ'' = -(g/L)·sin θ - b·θ'; the swing is not small-angle, so there is no closed form to use instead.
const integrate = (length: number, startAngle: number, damping: number, durationSeconds: number): Trajectory => {
  const steps = Math.ceil(durationSeconds / STEP_SECONDS) + 1
  const angles = new Float64Array(steps)
  const angularSpeeds = new Float64Array(steps)
  const acceleration = (angle: number, speed: number) => -(GRAVITY / length) * Math.sin(angle) - damping * speed
  let angle = startAngle
  let omega = 0

  for (let index = 0; index < steps; index++) {
    angles[index] = angle
    angularSpeeds[index] = omega
    const half = STEP_SECONDS / 2
    const k1 = [omega, acceleration(angle, omega)]
    const k2 = [omega + half * k1[1], acceleration(angle + half * k1[0], omega + half * k1[1])]
    const k3 = [omega + half * k2[1], acceleration(angle + half * k2[0], omega + half * k2[1])]
    const k4 = [omega + STEP_SECONDS * k3[1], acceleration(angle + STEP_SECONDS * k3[0], omega + STEP_SECONDS * k3[1])]
    angle += (STEP_SECONDS / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0])
    omega += (STEP_SECONDS / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])
  }
  return { angles, angularSpeeds }
}

const getTrajectory = ({ length, startAngleDegrees, damping }: PendulumSetup, durationSeconds: number) => {
  const key = `${length}|${startAngleDegrees}|${damping}|${durationSeconds}`
  const cached = trajectories.get(key)
  if (cached) return cached
  const trajectory = integrate(length, toRadians(startAngleDegrees), damping, durationSeconds)
  trajectories.set(key, trajectory)
  return trajectory
}

export const toRadians = (degrees: number) => (degrees * Math.PI) / 180

export const getPendulumState = (setup: PendulumSetup, time: number, durationSeconds: number): PendulumState => {
  const { length, mass } = setup
  const { angles, angularSpeeds } = getTrajectory(setup, durationSeconds)
  const index = Math.min(angles.length - 1, Math.max(0, Math.round(time / STEP_SECONDS)))
  const angle = angles[index]
  const speed = Math.abs(angularSpeeds[index] * length)
  const height = length * (1 - Math.cos(angle))
  return {
    angle,
    speed,
    height,
    kineticEnergy: 0.5 * mass * speed ** 2,
    potentialEnergy: mass * GRAVITY * height,
  }
}

export const getMechanicalEnergy = ({ length, mass, startAngleDegrees }: PendulumSetup) =>
  mass * GRAVITY * length * (1 - Math.cos(toRadians(startAngleDegrees)))

// Read from the trajectory because drag lowers the top speed below the energy-conservation value.
export const getMaxSpeed = (setup: PendulumSetup, durationSeconds: number) =>
  getTrajectory(setup, durationSeconds).angularSpeeds.reduce((max, omega) => Math.max(max, Math.abs(omega)), 0) *
  setup.length

export const getLostEnergy = (setup: PendulumSetup, state: PendulumState) =>
  Math.max(0, getMechanicalEnergy(setup) - state.kineticEnergy - state.potentialEnergy)

export const getSmallAnglePeriod = ({ length }: PendulumSetup) => 2 * Math.PI * Math.sqrt(length / GRAVITY)
