import type { TimelineScenario } from '@/engines/timeline/types'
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
]
