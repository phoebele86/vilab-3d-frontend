import type { Vector3Tuple } from 'three'

export type BasisSite = {
  species: string
  fraction: Vector3Tuple
}

export type CubicLattice = {
  edge: number
  basis: readonly BasisSite[]
}

export type LatticeAtom = {
  species: string
  position: Vector3Tuple
}

export type LatticeLink = [number, number]

const FACE_CENTRED: Vector3Tuple[] = [
  [0, 0, 0],
  [0.5, 0.5, 0],
  [0.5, 0, 0.5],
  [0, 0.5, 0.5],
]

const EDGE_AND_BODY_CENTRED: Vector3Tuple[] = [
  [0.5, 0, 0],
  [0, 0.5, 0],
  [0, 0, 0.5],
  [0.5, 0.5, 0.5],
]

export const createRockSaltLattice = (cation: string, anion: string, ionSpacing: number): CubicLattice => ({
  edge: 2 * ionSpacing,
  basis: [
    ...FACE_CENTRED.map((fraction) => ({ species: anion, fraction })),
    ...EDGE_AND_BODY_CENTRED.map((fraction) => ({ species: cation, fraction })),
  ],
})

const EPSILON = 1e-9

export const buildLattice = ({ edge, basis }: CubicLattice, cells: number): LatticeAtom[] => {
  const steps = Array.from({ length: cells + 1 }, (_, index) => index)
  const half = (cells * edge) / 2

  return steps.flatMap((i) =>
    steps.flatMap((j) =>
      steps.flatMap((k) =>
        basis
          .map(({ species, fraction }) => ({
            species,
            cell: [i + fraction[0], j + fraction[1], k + fraction[2]],
          }))
          .filter(({ cell }) => cell.every((value) => value <= cells + EPSILON))
          .map(({ species, cell }) => ({
            species,
            position: cell.map((value) => value * edge - half) as Vector3Tuple,
          })),
      ),
    ),
  )
}

const getDistance = (a: Vector3Tuple, b: Vector3Tuple) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])

export const getLatticeLinks = (atoms: readonly LatticeAtom[], distance: number): LatticeLink[] =>
  atoms.flatMap((atom, index) =>
    atoms
      .slice(index + 1)
      .flatMap((other, offset): LatticeLink[] =>
        Math.abs(getDistance(atom.position, other.position) - distance) < distance * 1e-6
          ? [[index, index + 1 + offset]]
          : [],
      ),
  )
