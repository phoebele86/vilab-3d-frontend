import { useTimelinePlayback } from '@/engines/timeline/playbackStore'
import { getStageIndex } from '@/engines/timeline/stages'
import type { TimelineStage } from '@/engines/timeline/types'
import { useScenarioText } from '@/engines/useScenarioText'

type StageListProps = {
  scenarioId: string
  stages: readonly TimelineStage[]
}

export const StageList = ({ scenarioId, stages }: StageListProps) => {
  const { text, hasText } = useScenarioText(scenarioId)
  const progress = useTimelinePlayback((state) => state.progress)
  const current = stages.at(getStageIndex(stages, progress))

  return (
    <div>
      <ol className="m-0 space-y-1.5 pl-5">
        {stages.map(({ key }) => (
          <li key={key} className={key === current?.key ? 'font-bold text-purple-ink' : 'text-ink-soft'}>
            {text(`stages.${key}`)}
          </li>
        ))}
      </ol>
      {current && hasText(`captions.${current.key}`) && (
        <p aria-live="polite" className="mt-4 mb-0 rounded-md bg-white/70 p-3 leading-relaxed text-ink">
          {text(`captions.${current.key}`)}
        </p>
      )}
    </div>
  )
}
