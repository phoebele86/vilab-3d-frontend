import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { LabShell } from '@/components/layout/LabShell'
import { useTimelinePlayback } from '@/engines/timeline/playbackStore'
import { PlaybackControls } from '@/engines/timeline/PlaybackControls'
import { StageList } from '@/engines/timeline/StageList'
import type { TimelineScenario } from '@/engines/timeline/types'
import { useAnimationFrame } from '@/hooks/useAnimationFrame'
import { useLocalizedText } from '@/hooks/useLocalizedText'
import type { LabProps } from '@/types/lab'

export const TimelineLab = ({
  scenario,
  model,
  lessonLabel,
  toolbar,
  assistant,
}: LabProps & { scenario: TimelineScenario }) => {
  const { t } = useTranslation()
  const localize = useLocalizedText()
  const isPlaying = useTimelinePlayback((state) => state.isPlaying)
  const { Scene, Panel, Details, stages, durationSeconds } = scenario

  useEffect(() => {
    useTimelinePlayback.getState().restart()
  }, [scenario.id])

  useAnimationFrame((delta) => useTimelinePlayback.getState().advance(delta, durationSeconds), isPlaying)

  const panel = (
    <div className="space-y-7">
      {Panel && <Panel config={model.config} />}
      <section className="space-y-4">
        <h2 className="m-0 text-lg font-bold text-purple-ink">{t('engines.timeline.stages')}</h2>
        <PlaybackControls />
        <StageList scenarioId={scenario.id} stages={stages} />
      </section>
      {Details && <Details config={model.config} />}
    </div>
  )

  return (
    <LabShell
      title={localize(model.name)}
      lessonLabel={lessonLabel}
      toolbar={toolbar}
      assistant={assistant}
      scene={<Scene config={model.config} />}
      panel={panel}
    />
  )
}
