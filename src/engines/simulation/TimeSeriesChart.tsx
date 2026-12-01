import { useTranslation } from 'react-i18next'

import type { ParameterValues, TimeModel } from '@/engines/simulation/types'
import { useScenarioText } from '@/engines/useScenarioText'
import { useNumberFormat } from '@/hooks/useNumberFormat'

const WIDTH = 340
const HEIGHT = 180
const PADDING = { left: 44, right: 12, top: 12, bottom: 28 }
const SAMPLE_COUNT = 120
const SERIES_COLORS = ['#3d2c8d', '#1c64a3', '#a3305f', '#8a5a00']

type TimeSeriesChartProps = {
  scenarioId: string
  timeModel: TimeModel
  values: ParameterValues
  time: number
}

// Plots the scenario's pure time model from 0 up to the current time on fixed axes.
export const TimeSeriesChart = ({ scenarioId, timeModel, values, time }: TimeSeriesChartProps) => {
  const { t } = useTranslation()
  const { text } = useScenarioText(scenarioId)
  const formatNumber = useNumberFormat()
  const { durationSeconds, series } = timeModel

  const samples = Array.from({ length: SAMPLE_COUNT + 1 }, (_, index) => {
    const sampleTime = (index / SAMPLE_COUNT) * durationSeconds
    return { time: sampleTime, values: timeModel.sample(values, sampleTime) }
  })
  const allValues = samples.flatMap((sample) => series.map(({ key }) => sample.values[key] ?? 0))
  const minimum = Math.min(0, ...allValues)
  const maximum = Math.max(...allValues, minimum + 1e-6)

  const toX = (value: number) => PADDING.left + (value / durationSeconds) * (WIDTH - PADDING.left - PADDING.right)
  const toY = (value: number) =>
    HEIGHT - PADDING.bottom - ((value - minimum) / (maximum - minimum)) * (HEIGHT - PADDING.top - PADDING.bottom)
  const visible = samples.filter((sample) => sample.time <= time)

  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full" role="img" aria-label={t('engines.simulation.chart')}>
        <line x1={PADDING.left} x2={WIDTH - PADDING.right} y1={toY(0)} y2={toY(0)} stroke="#cfd2ee" />
        <line x1={PADDING.left} x2={PADDING.left} y1={PADDING.top} y2={HEIGHT - PADDING.bottom} stroke="#cfd2ee" />
        <text x={PADDING.left - 6} y={toY(maximum) + 4} textAnchor="end" fontSize="11" fill="#565b75">
          {formatNumber(maximum, 1)}
        </text>
        <text x={PADDING.left - 6} y={toY(minimum) + 4} textAnchor="end" fontSize="11" fill="#565b75">
          {formatNumber(minimum, 1)}
        </text>
        <text x={WIDTH - PADDING.right} y={HEIGHT - 8} textAnchor="end" fontSize="11" fill="#565b75">
          {formatNumber(durationSeconds, 1)} s
        </text>
        {series.map(({ key }, index) => (
          <polyline
            key={key}
            fill="none"
            stroke={SERIES_COLORS.at(index % SERIES_COLORS.length)}
            strokeWidth="2"
            points={visible.map((sample) => `${toX(sample.time)},${toY(sample.values[key] ?? 0)}`).join(' ')}
          />
        ))}
      </svg>
      <figcaption className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft">
        {series.map(({ key, unit }, index) => (
          <span key={key} className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-1 w-5 rounded-full"
              style={{ backgroundColor: SERIES_COLORS.at(index % SERIES_COLORS.length) }}
            />
            {text(`chart.${key}`)} ({unit})
          </span>
        ))}
      </figcaption>
    </figure>
  )
}
