import type { SimulationScenario } from '@/engines/simulation/types'
import { pendulumEnergyScenario } from '@/features/physics/mechanics/pendulum-energy/scenario'

export const mechanicsScenarios: SimulationScenario[] = [pendulumEnergyScenario]
