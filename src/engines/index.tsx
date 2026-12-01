import type { ReactNode } from 'react'

import { ModelLab } from '@/engines/model/ModelLab'
import { getSimulationScenario } from '@/engines/simulation/registry'
import { SimulationLab } from '@/engines/simulation/SimulationLab'
import { getStructureScenario } from '@/engines/structure/registry'
import { getTimelineScenario } from '@/engines/timeline/registry'
import { TimelineLab } from '@/engines/timeline/TimelineLab'
import type { LabProps } from '@/types/lab'

// models_3d.engine picks the engine, models_3d.scenario picks what it renders; null when the scenario is not built yet.
export const renderLab = (props: LabProps): ReactNode => {
  const { engine, scenario: scenarioId } = props.model
  switch (engine) {
    case 'model':
      return <ModelLab {...props} />
    case 'structure': {
      const scenario = getStructureScenario(scenarioId)
      return scenario ? <scenario.Lab {...props} /> : null
    }
    case 'simulation': {
      const scenario = getSimulationScenario(scenarioId)
      return scenario ? <SimulationLab scenario={scenario} {...props} /> : null
    }
    case 'timeline': {
      const scenario = getTimelineScenario(scenarioId)
      return scenario ? <TimelineLab scenario={scenario} {...props} /> : null
    }
  }
}
