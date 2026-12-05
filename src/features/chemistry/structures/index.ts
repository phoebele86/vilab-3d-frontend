import type { StructureScenario } from '@/engines/structure/types'
import { BohrAtomScenario } from '@/features/chemistry/structures/bohr-atom/BohrAtomScenario'
import { MoleculeScenario } from '@/features/chemistry/structures/molecule/MoleculeScenario'

export const structureScenarios: StructureScenario[] = [
  { id: 'molecule', Lab: MoleculeScenario },
  { id: 'bohr-atom', Lab: BohrAtomScenario },
]
