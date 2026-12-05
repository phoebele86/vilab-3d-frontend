import type { TimelineScenario } from '@/engines/timeline/types'
import { AlveolarGasExchangeDetails } from '@/features/biology/processes/alveolar-gas-exchange/AlveolarGasExchangeDetails'
import { AlveolarGasExchangeScene } from '@/features/biology/processes/alveolar-gas-exchange/AlveolarGasExchangeScene'
import { GAS_EXCHANGE_STAGES } from '@/features/biology/processes/alveolar-gas-exchange/gasExchangeTimeline'
import { BloodCirculationDetails } from '@/features/biology/processes/blood-circulation/BloodCirculationDetails'
import { BloodCirculationScene } from '@/features/biology/processes/blood-circulation/BloodCirculationScene'
import { BLOOD_CIRCULATION_STAGES } from '@/features/biology/processes/blood-circulation/bloodCirculationTimeline'

export const processScenarios: TimelineScenario[] = [
  {
    id: 'blood-circulation',
    stages: BLOOD_CIRCULATION_STAGES,
    durationSeconds: 40,
    Scene: BloodCirculationScene,
    Details: BloodCirculationDetails,
  },
  {
    id: 'alveolar-gas-exchange',
    stages: GAS_EXCHANGE_STAGES,
    durationSeconds: 32,
    Scene: AlveolarGasExchangeScene,
    Details: AlveolarGasExchangeDetails,
  },
]
