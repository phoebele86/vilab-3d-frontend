import { Button } from 'antd'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { MEASURE_SECONDS, type FrameReport, type SceneInfo } from '@/components/common/PerfMeter'
import { toModelDownloads } from '@/lib/perfStats'

type PerfOverlayProps = {
  scene: SceneInfo | null
  frames: FrameReport | null
  onRestart: () => void
}

type NavigatorWithMemory = Navigator & { deviceMemory?: number }

const buildReport = (scene: SceneInfo | null, frames: FrameReport | null) => ({
  page: window.location.pathname,
  measuredAt: new Date().toISOString(),
  ...scene,
  ...frames,
  userAgent: navigator.userAgent,
  cpuCores: navigator.hardwareConcurrency,
  deviceMemoryGb: (navigator as NavigatorWithMemory).deviceMemory ?? null,
  models: toModelDownloads(performance.getEntriesByType('resource') as PerformanceResourceTiming[]),
})

export const PerfOverlay = ({ scene, frames, onRestart }: PerfOverlayProps) => {
  const { t } = useTranslation()
  const [isCopied, setIsCopied] = useState(false)
  const report = JSON.stringify(buildReport(scene, frames), null, 2)
  const canCopy = typeof navigator.clipboard?.writeText === 'function'

  const handleCopy = async () => {
    await navigator.clipboard.writeText(report)
    setIsCopied(true)
  }

  return (
    <div className="pointer-events-auto absolute top-3 left-3 z-30 max-h-[calc(100%-1.5rem)] w-72 overflow-y-auto rounded-lg bg-board-deep/90 p-3 text-sm text-chalk shadow-lg">
      <p className="m-0 font-bold">{t('perf.title')}</p>
      <p className="mt-1 mb-0">
        {scene ? t('perf.sceneReady', { seconds: (scene.sceneReadyMs / 1000).toFixed(2) }) : t('perf.loading')}
      </p>
      {frames && !frames.isDone && (
        <p className="mt-1 mb-0 text-chalk-dim">
          {t('perf.measuring', { seconds: Math.floor(frames.elapsedSeconds), total: MEASURE_SECONDS })}
        </p>
      )}
      {frames && (
        <ul className="mt-1 mb-0 list-none pl-0">
          <li>{t('perf.averageFps', { value: frames.averageFps })}</li>
          <li>{t('perf.onePercentLow', { value: frames.onePercentLowFps })}</li>
          <li>{t('perf.drawCalls', { calls: frames.drawCalls, triangles: frames.triangles.toLocaleString() })}</li>
        </ul>
      )}
      <div className="mt-2 flex gap-2">
        <Button size="small" onClick={onRestart} disabled={!frames?.isDone}>
          {t('perf.restart')}
        </Button>
        {canCopy && (
          <Button size="small" onClick={() => void handleCopy()} disabled={!frames?.isDone}>
            {isCopied ? t('perf.copied') : t('perf.copy')}
          </Button>
        )}
      </div>
      {frames?.isDone && <pre className="mt-2 mb-0 overflow-x-auto text-[11px] leading-snug text-chalk-dim">{report}</pre>}
    </div>
  )
}
