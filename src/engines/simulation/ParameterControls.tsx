import { Segmented, Slider, Switch } from 'antd'

import type { Parameter, ParameterValues } from '@/engines/simulation/types'
import { useScenarioText } from '@/engines/useScenarioText'
import { useNumberFormat } from '@/hooks/useNumberFormat'

type ParameterControlsProps = {
  scenarioId: string
  parameters: Parameter[]
  values: ParameterValues
  onChange: (patch: ParameterValues) => void
}

export const ParameterControls = ({ scenarioId, parameters, values, onChange }: ParameterControlsProps) => {
  const { text } = useScenarioText(scenarioId)
  const formatNumber = useNumberFormat()

  return (
    <div className="space-y-5">
      {parameters.map((parameter) => {
        const label = text(`parameters.${parameter.key}`)
        switch (parameter.type) {
          case 'number': {
            const value = Number(values[parameter.key])
            return (
              <div key={parameter.key}>
                <p className="m-0 text-sm font-semibold text-ink-soft">
                  {label} = {formatNumber(value)} {parameter.unit}
                </p>
                <Slider
                  min={parameter.min}
                  max={parameter.max}
                  step={parameter.step}
                  value={value}
                  marks={parameter.getMarks?.(values)}
                  onChange={(next) => onChange({ [parameter.key]: next })}
                  tooltip={{ formatter: (next) => `${formatNumber(next ?? 0)} ${parameter.unit ?? ''}` }}
                />
              </div>
            )
          }
          case 'choice':
            return (
              <div key={parameter.key}>
                <p className="mt-0 mb-2 text-sm font-semibold text-ink-soft">{label}</p>
                <Segmented
                  block
                  value={String(values[parameter.key])}
                  onChange={(next) => onChange({ [parameter.key]: next })}
                  options={parameter.options.map((option) => ({
                    label: text(`options.${parameter.key}.${option}`),
                    value: option,
                  }))}
                />
              </div>
            )
          case 'toggle':
            return (
              <label key={parameter.key} className="flex cursor-pointer items-center gap-3 text-ink-soft">
                <Switch
                  size="small"
                  checked={values[parameter.key] === true}
                  onChange={(next) => onChange({ [parameter.key]: next })}
                />
                {label}
              </label>
            )
        }
      })}
    </div>
  )
}
