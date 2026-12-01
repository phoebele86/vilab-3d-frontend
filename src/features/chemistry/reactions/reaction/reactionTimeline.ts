import { easeInOut, getStagePhase } from '@/engines/timeline/stages'
import type { Vector3Tuple } from '@/types/api'

export const REACTION_STAGES = [
  { key: 'reactants', end: 0.15 },
  { key: 'break', end: 0.35 },
  { key: 'rearrange', end: 0.75 },
  { key: 'form', end: 0.95 },
  { key: 'products', end: 1 },
] as const

// Atoms drift this far outward from their molecule centre while old bonds break.
const SPREAD = 0.35

export const getBondOpacities = (progress: number) => ({
  reactants: 1 - getStagePhase(REACTION_STAGES, 'break', progress),
  products: getStagePhase(REACTION_STAGES, 'form', progress),
})

export const getAtomPosition = (
  from: Vector3Tuple,
  to: Vector3Tuple,
  moleculeCentre: Vector3Tuple,
  progress: number,
): Vector3Tuple => {
  const spread = SPREAD * easeInOut(getStagePhase(REACTION_STAGES, 'break', progress))
  const travel = easeInOut(getStagePhase(REACTION_STAGES, 'rearrange', progress))
  return [0, 1, 2].map((axis) => {
    const loosened = from[axis] + (from[axis] - moleculeCentre[axis]) * spread
    return loosened + (to[axis] - loosened) * travel
  }) as Vector3Tuple
}
