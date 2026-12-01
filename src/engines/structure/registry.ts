import type { StructureScenario } from '@/engines/structure/types'
import { structureScenarios } from '@/features/chemistry/structures'

const SCENARIO_BY_ID = new Map(structureScenarios.map((scenario) => [scenario.id, scenario]))

export const getStructureScenario = (id: string | null | undefined): StructureScenario | undefined =>
  id ? SCENARIO_BY_ID.get(id) : undefined

export const listStructureScenarios = () => structureScenarios
