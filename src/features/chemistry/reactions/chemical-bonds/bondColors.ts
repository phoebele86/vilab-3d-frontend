import { PARTICLE_COLORS } from '@/engines/structure/bohrLayout'
import type { LatticeSpeciesStyle } from '@/engines/structure/CrystalLattice'
import { getElementStyle } from '@/engines/structure/elements'

export const BOND_COLORS = {
  donorElectron: '#f5c451',
  acceptorElectron: PARTICLE_COLORS.electron,
  sharedPair: '#eef1e8',
} as const

export const LATTICE_ION_STYLES = {
  Na: { color: '#b48cf2', radius: 0.17 },
  Cl: { color: getElementStyle('Cl').color, radius: 0.3 },
} satisfies Record<string, LatticeSpeciesStyle>
