import type { Vector3Tuple } from 'three'

import { getShellRadius } from '@/engines/structure/bohrLayout'
import { clamp01, easeInOut, getStageIndex, getStagePhase } from '@/engines/timeline/stages'

export const CHEMICAL_BONDS_STAGES = [
  { key: 'atoms', act: 'ionic', end: 0.1 },
  { key: 'transfer', act: 'ionic', end: 0.24 },
  { key: 'ionicBond', act: 'ionic', end: 0.38 },
  { key: 'lattice', act: 'lattice', end: 0.56 },
  { key: 'waterAtoms', act: 'covalent', end: 0.66 },
  { key: 'sharing', act: 'covalent', end: 0.86 },
  { key: 'water', act: 'covalent', end: 1 },
] as const

type StageKey = (typeof CHEMICAL_BONDS_STAGES)[number]['key']
export type BondAct = (typeof CHEMICAL_BONDS_STAGES)[number]['act']
export type LabelMode = 'atoms' | 'ions' | 'lattice' | 'water' | null

const getPhase = (key: StageKey, progress: number) => getStagePhase(CHEMICAL_BONDS_STAGES, key, progress)
const getWindow = (phase: number, start: number, end: number) => clamp01((phase - start) / (end - start))
const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount
const lerpPoint = (from: Vector3Tuple, to: Vector3Tuple, amount: number) =>
  from.map((value, axis) => lerp(value, to[axis], amount)) as Vector3Tuple
const offsetPoint = (point: Vector3Tuple, direction: Vector3Tuple, length: number) =>
  point.map((value, axis) => value + direction[axis] * length) as Vector3Tuple
const ORIGIN: Vector3Tuple = [0, 0, 0]

export const getCurrentAct = (progress: number): BondAct =>
  CHEMICAL_BONDS_STAGES[getStageIndex(CHEMICAL_BONDS_STAGES, progress)].act

export const getActScales = (progress: number) => {
  const lattice = getPhase('lattice', progress)
  const waterAtoms = getPhase('waterAtoms', progress)
  return {
    ionic: 1 - easeInOut(getWindow(lattice, 0, 0.2)),
    lattice: easeInOut(getWindow(lattice, 0.2, 0.45)) * (1 - easeInOut(getWindow(waterAtoms, 0, 0.3))),
    covalent: easeInOut(getWindow(waterAtoms, 0.3, 0.6)),
  }
}

export const getLabelMode = (progress: number): LabelMode => {
  const scales = getActScales(progress)
  if (scales.ionic === 1) return getPhase('transfer', progress) < 1 ? 'atoms' : 'ions'
  if (scales.lattice === 1) return 'lattice'
  if (scales.covalent === 1) return 'water'
  return null
}

export const ATOM_OUTER_RADIUS = getShellRadius(2)
const SODIUM_ION_RADIUS = getShellRadius(1)
const IONIC_START_X = ATOM_OUTER_RADIUS + 1.1
const IONIC_BONDED_X = (SODIUM_ION_RADIUS + ATOM_OUTER_RADIUS + 0.35) / 2
const TRANSFER_ARC_HEIGHT = 0.6

export const getIonicBondState = (progress: number) => {
  const transfer = easeInOut(getPhase('transfer', progress))
  const chlorineX = lerp(IONIC_START_X, IONIC_BONDED_X, easeInOut(getPhase('ionicBond', progress)))

  return {
    sodiumX: -chlorineX,
    chlorineX,
    electron: [
      lerp(ATOM_OUTER_RADIUS - IONIC_START_X, chlorineX - ATOM_OUTER_RADIUS, transfer),
      TRANSFER_ARC_HEIGHT * Math.sin(Math.PI * transfer),
      0,
    ] as Vector3Tuple,
    sodiumOuterShellOpacity: 1 - getWindow(transfer, 0.4, 1),
  }
}

export const HYDROGEN_SHELL_RADIUS = getShellRadius(0)
export const OXYGEN_OUTER_RADIUS = getShellRadius(1)
const HALF_BOND_ANGLE = (104.5 / 2) * (Math.PI / 180)
export const WATER_BOND_DIRECTIONS: Vector3Tuple[] = [-1, 1].map((side) => [
  side * Math.sin(HALF_BOND_ANGLE),
  -Math.cos(HALF_BOND_ANGLE),
  0,
])
const LONE_PAIR_SPREAD = 0.2
export const OXYGEN_LONE_PAIR_ELECTRONS: Vector3Tuple[] = WATER_BOND_DIRECTIONS.flatMap(([x, y]) =>
  [-1, 1].map((side): Vector3Tuple => {
    const angle = Math.atan2(-y, x) + side * LONE_PAIR_SPREAD
    return [OXYGEN_OUTER_RADIUS * Math.cos(angle), OXYGEN_OUTER_RADIUS * Math.sin(angle), 0]
  }),
)
const HYDROGEN_START_DISTANCE = OXYGEN_OUTER_RADIUS + HYDROGEN_SHELL_RADIUS + 1.3
const HYDROGEN_BONDED_DISTANCE = OXYGEN_OUTER_RADIUS + HYDROGEN_SHELL_RADIUS - 0.75
const SHARED_PAIR_DISTANCE = (HYDROGEN_BONDED_DISTANCE - HYDROGEN_SHELL_RADIUS + OXYGEN_OUTER_RADIUS) / 2
const SHARED_PAIR_HALF_GAP = 0.14

export const WATER_OFFSET_Y =
  -(OXYGEN_OUTER_RADIUS + HYDROGEN_START_DISTANCE * WATER_BOND_DIRECTIONS[0][1] - HYDROGEN_SHELL_RADIUS) / 2

export const getWaterState = (progress: number) => {
  const sharing = getPhase('sharing', progress)
  const distance = lerp(HYDROGEN_START_DISTANCE, HYDROGEN_BONDED_DISTANCE, easeInOut(getWindow(sharing, 0, 0.6)))
  const pairing = easeInOut(getWindow(sharing, 0.45, 1))

  return {
    bonds: WATER_BOND_DIRECTIONS.map((direction) => {
      const across: Vector3Tuple = [-direction[1], direction[0], 0].map(
        (value) => value * Math.sign(direction[0]),
      ) as Vector3Tuple
      const hydrogen = offsetPoint(ORIGIN, direction, distance)
      const pairCentre = offsetPoint(ORIGIN, direction, SHARED_PAIR_DISTANCE)
      return {
        hydrogen,
        pairCentre,
        oxygenElectron: lerpPoint(
          offsetPoint(ORIGIN, direction, OXYGEN_OUTER_RADIUS),
          offsetPoint(pairCentre, across, SHARED_PAIR_HALF_GAP),
          pairing,
        ),
        hydrogenElectron: lerpPoint(
          offsetPoint(hydrogen, direction, -HYDROGEN_SHELL_RADIUS),
          offsetPoint(pairCentre, across, -SHARED_PAIR_HALF_GAP),
          pairing,
        ),
      }
    }),
    sharedPairGlow: easeInOut(getPhase('water', progress)),
  }
}

const LATTICE_TURN = 0.8

export const getLatticeTurn = (progress: number) => (getPhase('lattice', progress) - 0.5) * LATTICE_TURN
