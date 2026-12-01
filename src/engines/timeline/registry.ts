import type { TimelineScenario } from '@/engines/timeline/types'
import { processScenarios } from '@/features/biology/processes'
import { reactionScenarios } from '@/features/chemistry/reactions'

const SCENARIOS: TimelineScenario[] = [...reactionScenarios, ...processScenarios]

const SCENARIO_BY_ID = new Map(SCENARIOS.map((scenario) => [scenario.id, scenario]))

export const getTimelineScenario = (id: string | null | undefined) => (id ? SCENARIO_BY_ID.get(id) : undefined)

export const listTimelineScenarios = () => SCENARIOS
