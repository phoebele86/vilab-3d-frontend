import { Button, Segmented, Slider } from 'antd'
import { useTranslation } from 'react-i18next'

import { useTimelinePlayback } from '@/engines/timeline/playbackStore'
import { useNumberFormat } from '@/hooks/useNumberFormat'

const SPEEDS = [0.5, 1, 2]

export const PlaybackControls = () => {
  const { t } = useTranslation()
  const formatNumber = useNumberFormat()
  const { progress, isPlaying, speed, play, pause, seek, setSpeed } = useTimelinePlayback()
  const playLabel = progress >= 1 ? t('engines.timeline.replay') : t('engines.timeline.play')

  return (
    <div>
      <div className="flex items-center gap-3">
        <Button type="primary" className="min-w-24" onClick={isPlaying ? pause : play}>
          {isPlaying ? t('engines.timeline.pause') : playLabel}
        </Button>
        <Segmented
          size="small"
          value={speed}
          onChange={setSpeed}
          options={SPEEDS.map((value) => ({ label: `${formatNumber(value)}×`, value }))}
        />
      </div>
      <Slider
        className="mt-4"
        min={0}
        max={100}
        value={Math.round(progress * 100)}
        onChange={(value) => seek(value / 100)}
        tooltip={{ open: false }}
        aria-label={t('engines.timeline.progress')}
      />
    </div>
  )
}
