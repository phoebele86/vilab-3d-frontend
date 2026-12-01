import type { SimulationScenario } from '@/engines/simulation/types'
import { thinLensScenario } from '@/features/physics/optics/thin-lens/scenario'

export const opticsScenarios: SimulationScenario[] = [thinLensScenario]
