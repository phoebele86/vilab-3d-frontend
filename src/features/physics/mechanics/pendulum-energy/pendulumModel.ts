import { readNumber } from '@/engines/simulation/parameters'
import type { ParameterValues } from '@/engines/simulation/types'

export const GRAVITY = 9.8
export const DURATION_SECONDS = 10
const STEP_SECONDS = 0.002

export type PendulumSetup = {
  length: number
  mass: number
  startAngleDegrees: number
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
})

type Trajectory = { angles: Float64Array; angularSpeeds: Float64Array }

const trajectories = new Map<string, Trajectory>()

// RK4 on θ'' = -(g/L)·sin θ; the swing is not small-angle, so there is no closed form to use instead.
const integrate = (length: number, startAngle: number, durationSeconds: number): Trajectory => {
  const steps = Math.ceil(durationSeconds / STEP_SECONDS) + 1
  const angles = new Float64Array(steps)
  const angularSpeeds = new Float64Array(steps)
  const acceleration = (angle: number) => -(GRAVITY / length) * Math.sin(angle)
  let angle = startAngle
  let omega = 0

  for (let index = 0; index < steps; index++) {
    angles[index] = angle
    angularSpeeds[index] = omega
    const k1 = [omega, acceleration(angle)]
    const k2 = [omega + (STEP_SECONDS / 2) * k1[1], acceleration(angle + (STEP_SECONDS / 2) * k1[0])]
    const k3 = [omega + (STEP_SECONDS / 2) * k2[1], acceleration(angle + (STEP_SECONDS / 2) * k2[0])]
    const k4 = [omega + STEP_SECONDS * k3[1], acceleration(angle + STEP_SECONDS * k3[0])]
    angle += (STEP_SECONDS / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0])
    omega += (STEP_SECONDS / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])
  }
  return { angles, angularSpeeds }
}

const getTrajectory = (length: number, startAngle: number, durationSeconds: number) => {
  const key = `${length}|${startAngle}|${durationSeconds}`
  const cached = trajectories.get(key)
  if (cached) return cached
  const trajectory = integrate(length, startAngle, durationSeconds)
  trajectories.set(key, trajectory)
  return trajectory
}

export const toRadians = (degrees: number) => (degrees * Math.PI) / 180

export const getPendulumState = (
  { length, mass, startAngleDegrees }: PendulumSetup,
  time: number,
  durationSeconds: number,
): PendulumState => {
  const { angles, angularSpeeds } = getTrajectory(length, toRadians(startAngleDegrees), durationSeconds)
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

export const getMaxSpeed = ({ length, startAngleDegrees }: PendulumSetup) =>
  Math.sqrt(2 * GRAVITY * length * (1 - Math.cos(toRadians(startAngleDegrees))))

export const getSmallAnglePeriod = ({ length }: PendulumSetup) => 2 * Math.PI * Math.sqrt(length / GRAVITY)
