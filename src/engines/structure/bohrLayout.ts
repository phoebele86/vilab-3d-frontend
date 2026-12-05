import type { Vector3Tuple } from 'three'

export const NUCLEON_RADIUS = 0.13
export const ELECTRON_RADIUS = 0.09
const FIRST_SHELL_RADIUS = 1
const SHELL_SPACING = 0.65
export const RING_OPACITY = 0.45

export const PARTICLE_COLORS = {
  proton: '#e0605a',
  neutron: '#d9ded2',
  electron: '#8cc7f2',
} as const

export type Nucleon = {
  position: Vector3Tuple
  isProton: boolean
}

const GRID_REACH = 3
const GRID_STEPS = Array.from({ length: 2 * GRID_REACH + 1 }, (_, index) => index - GRID_REACH)
const lengthSquared = ([x, y, z]: Vector3Tuple) => x * x + y * y + z * z

const PACKING_SITES: Vector3Tuple[] = GRID_STEPS.flatMap((x) =>
  GRID_STEPS.flatMap((y) => GRID_STEPS.map((z): Vector3Tuple => [x, y, z])),
)
  .filter(([x, y, z]) => (x + y + z) % 2 === 0)
  .sort((a, b) => lengthSquared(a) - lengthSquared(b) || a[0] - b[0] || a[1] - b[1] || a[2] - b[2])

export const getShellRadius = (index: number) => FIRST_SHELL_RADIUS + index * SHELL_SPACING

export const getNucleonPositions = (protons: number, neutrons: number, radius = NUCLEON_RADIUS): Nucleon[] => {
  const count = protons + neutrons
  if (count > PACKING_SITES.length) throw new RangeError(`Cannot pack ${count} nucleons`)
  const sites = PACKING_SITES.slice(0, count)
  const centre = [0, 1, 2].map((axis) => sites.reduce((sum, site) => sum + site[axis], 0) / Math.max(count, 1))
  const spacing = radius * Math.SQRT2

  return sites.map((site, index) => ({
    position: site.map((value, axis) => (value - centre[axis]) * spacing) as Vector3Tuple,
    isProton: Math.floor(((index + 1) * protons) / count) > Math.floor((index * protons) / count),
  }))
}

export const getShellElectronPositions = (
  count: number,
  radius: number,
  startAngle = Math.PI / 2,
  slots = count,
): Vector3Tuple[] =>
  Array.from({ length: count }, (_, index) => {
    const angle = startAngle + (2 * Math.PI * index) / slots
    return [radius * Math.cos(angle), radius * Math.sin(angle), 0]
  })
