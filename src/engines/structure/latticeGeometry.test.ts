import { describe, expect, it } from 'vitest'

import { buildLattice, createRockSaltLattice, getLatticeLinks } from '@/engines/structure/latticeGeometry'

const SPACING = 1.5
const ROCK_SALT = createRockSaltLattice('Na', 'Cl', SPACING)

const countSpecies = (atoms: { species: string }[]) =>
  atoms.reduce<Record<string, number>>((counts, { species }) => ({ ...counts, [species]: (counts[species] ?? 0) + 1 }), {})

describe('lattice geometry', () => {
  it('builds the closed rock-salt unit cell: 14 anions on corners and faces, 13 cations on edges and centre', () => {
    const atoms = buildLattice(ROCK_SALT, 1)
    expect(atoms).toHaveLength(27)
    expect(countSpecies(atoms)).toEqual({ Cl: 14, Na: 13 })
  })

  it('grows as (2n + 1)³ sites for n cells per edge', () => {
    const atoms = buildLattice(ROCK_SALT, 2)
    expect(atoms).toHaveLength(125)
    expect(countSpecies(atoms)).toEqual({ Cl: 63, Na: 62 })
  })

  it('places ions on a grid of the ion spacing, centred on the origin', () => {
    const atoms = buildLattice(ROCK_SALT, 2)
    const coordinates = atoms.flatMap(({ position }) => position)
    expect(new Set(coordinates.map((value) => Math.round((value / SPACING) * 1000) / 1000))).toEqual(
      new Set([-2, -1, 0, 1, 2]),
    )
    ;[0, 1, 2].forEach((axis) => {
      expect(atoms.reduce((sum, { position }) => sum + position[axis], 0)).toBeCloseTo(0)
    })
    expect(new Set(atoms.map(({ position }) => position.join())).size).toBe(atoms.length)
  })

  it('alternates cations and anions along every axis', () => {
    const atoms = buildLattice(ROCK_SALT, 2)
    atoms.forEach(({ species, position }) => {
      const steps = position.reduce((sum, value) => sum + Math.round(value / SPACING), 0)
      expect(species).toBe(Math.abs(steps) % 2 === 0 ? 'Cl' : 'Na')
    })
  })

  it('links nearest neighbours only between opposite ions, six around each inner ion', () => {
    const atoms = buildLattice(ROCK_SALT, 1)
    const links = getLatticeLinks(atoms, SPACING)
    expect(links).toHaveLength(54)
    expect(links.every(([a, b]) => atoms[a].species !== atoms[b].species)).toBe(true)

    const centre = atoms.findIndex(({ position }) => position.every((value) => Math.abs(value) < 1e-9))
    expect(atoms[centre].species).toBe('Na')
    expect(links.filter((link) => link.includes(centre))).toHaveLength(6)
  })
})
