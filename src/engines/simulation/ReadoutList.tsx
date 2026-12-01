import type { Readout } from '@/engines/simulation/types'
import { useScenarioText } from '@/engines/useScenarioText'
import { useNumberFormat } from '@/hooks/useNumberFormat'

type ReadoutListProps = {
  scenarioId: string
  readouts: Readout[]
}

export const ReadoutList = ({ scenarioId, readouts }: ReadoutListProps) => {
  const { text } = useScenarioText(scenarioId)
  const formatNumber = useNumberFormat()

  return (
    <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
      {readouts.map(({ key, value, unit, digits }) => (
        <div key={key} className="contents">
          <dt className="text-ink-soft">{text(`readouts.${key}`)}</dt>
          <dd className="m-0 font-semibold">{value === null ? '—' : `${formatNumber(value, digits)} ${unit ?? ''}`}</dd>
        </div>
      ))}
    </dl>
  )
}
