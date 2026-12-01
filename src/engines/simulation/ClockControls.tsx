import { Button, Segmented } from 'antd'
import { useTranslation } from 'react-i18next'

import { useSimulationClock } from '@/engines/simulation/clockStore'
import { useNumberFormat } from '@/hooks/useNumberFormat'

const SPEEDS = [0.5, 1, 2]

export const ClockControls = ({ durationSeconds }: { durationSeconds: number }) => {
  const { t } = useTranslation()
  const formatNumber = useNumberFormat()
  const { time, isRunning, speed, play, pause, reset, setSpeed } = useSimulationClock()
  const isFinished = time >= durationSeconds

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button type="primary" className="min-w-24" onClick={isRunning ? pause : isFinished ? reset : play}>
        {isRunning ? t('engines.simulation.pause') : isFinished ? t('engines.simulation.reset') : t('engines.simulation.play')}
      </Button>
      <Button onClick={reset}>{t('engines.simulation.reset')}</Button>
      <Segmented
        size="small"
        value={speed}
        onChange={setSpeed}
        options={SPEEDS.map((value) => ({ label: `${formatNumber(value)}×`, value }))}
      />
      <span className="text-sm text-ink-soft">
        {t('engines.simulation.time')} {formatNumber(time, 1)} s
      </span>
    </div>
  )
}
