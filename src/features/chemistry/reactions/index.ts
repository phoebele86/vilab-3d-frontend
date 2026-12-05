import type { TimelineScenario } from '@/engines/timeline/types'
import { ChemicalBondsDetails } from '@/features/chemistry/reactions/chemical-bonds/ChemicalBondsDetails'
import { ChemicalBondsScene } from '@/features/chemistry/reactions/chemical-bonds/ChemicalBondsScene'
import { CHEMICAL_BONDS_STAGES } from '@/features/chemistry/reactions/chemical-bonds/chemicalBondsTimeline'
import { ReactionDetails } from '@/features/chemistry/reactions/reaction/ReactionDetails'
import { ReactionPanel } from '@/features/chemistry/reactions/reaction/ReactionPanel'
import { ReactionScene } from '@/features/chemistry/reactions/reaction/ReactionScene'
import { REACTION_STAGES } from '@/features/chemistry/reactions/reaction/reactionTimeline'

export const reactionScenarios: TimelineScenario[] = [
  {
    id: 'reaction',
    stages: REACTION_STAGES,
    durationSeconds: 8,
    Scene: ReactionScene,
    Panel: ReactionPanel,
    Details: ReactionDetails,
  },
  {
    id: 'chemical-bonds',
    stages: CHEMICAL_BONDS_STAGES,
    durationSeconds: 24,
    Scene: ChemicalBondsScene,
    Details: ChemicalBondsDetails,
  },
]
