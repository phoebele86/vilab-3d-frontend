import type { SimulationScenario } from '@/engines/simulation/types'
import { particleScenarios } from '@/features/chemistry/particles'
import { astronomyScenarios } from '@/features/physics/astronomy'
import { electricityScenarios } from '@/features/physics/electricity'
import { mechanicsScenarios } from '@/features/physics/mechanics'
import { opticsScenarios } from '@/features/physics/optics'
import { wavesScenarios } from '@/features/physics/waves'

const SCENARIOS: SimulationScenario[] = [
  ...opticsScenarios,
  ...mechanicsScenarios,
  ...electricityScenarios,
  ...wavesScenarios,
  ...astronomyScenarios,
  ...particleScenarios,
]

const SCENARIO_BY_ID = new Map(SCENARIOS.map((scenario) => [scenario.id, scenario]))

export const getSimulationScenario = (id: string | null | undefined) => (id ? SCENARIO_BY_ID.get(id) : undefined)

export const listSimulationScenarios = () => SCENARIOS
