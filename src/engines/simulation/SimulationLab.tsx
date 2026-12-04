import { OrbitControls } from '@react-three/drei'
import { Radio } from 'antd'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'

import { SceneCanvas } from '@/components/common/SceneCanvas'
import { LabShell } from '@/components/layout/LabShell'
import { ClockControls } from '@/engines/simulation/ClockControls'
import { useSimulationClock } from '@/engines/simulation/clockStore'
import { ParameterControls } from '@/engines/simulation/ParameterControls'
import { resolveParameterValues } from '@/engines/simulation/parameters'
import { ReadoutList } from '@/engines/simulation/ReadoutList'
import { TimeSeriesChart } from '@/engines/simulation/TimeSeriesChart'
import type { ParameterValues, SimulationScenario } from '@/engines/simulation/types'
import { useScenarioText } from '@/engines/useScenarioText'
import { useAnimationFrame } from '@/hooks/useAnimationFrame'
import { useLocalizedText } from '@/hooks/useLocalizedText'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import type { LabProps } from '@/types/lab'

const SectionTitle = ({ children }: { children: string }) => (
  <h2 className="mt-0 mb-3 text-lg font-bold text-purple-ink">{children}</h2>
)

export const SimulationLab = ({
  scenario,
  model,
  lessonLabel,
  toolbar,
  assistant,
}: LabProps & { scenario: SimulationScenario }) => {
  const { t } = useTranslation()
  const { text } = useScenarioText(scenario.id)
  const localize = useLocalizedText()
  const reducedMotion = usePrefersReducedMotion()
  const [searchParams] = useSearchParams()
  const [values, setValues] = useState(() => resolveParameterValues(scenario.parameters, model.config, searchParams))
  const time = useSimulationClock((state) => state.time)
  const isRunning = useSimulationClock((state) => state.isRunning)
  const { timeModel, presets = [] } = scenario

  // A time-based run restarts whenever the setup changes.
  useEffect(() => {
    useSimulationClock.getState().reset()
  }, [values])

  useAnimationFrame((delta) => {
    if (timeModel) useSimulationClock.getState().advance(delta, timeModel.durationSeconds)
  }, isRunning && timeModel !== undefined)

  const updateValues = (patch: ParameterValues) => setValues((current) => ({ ...current, ...patch }))
  const activePreset = presets.find((preset) => preset.isActive(values))?.key
  const { Scene, Insight, camera } = scenario

  const scene = (
    <SceneCanvas camera={{ position: camera.position, fov: camera.fov ?? 40 }} dpr={[1, 2]} gl={{ alpha: true }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[20, 30, 40]} intensity={1.4} />
      <Scene values={values} reducedMotion={reducedMotion} />
      <OrbitControls makeDefault enablePan={false} target={camera.target} />
    </SceneCanvas>
  )

  const panel = (
    <div className="space-y-7">
      {presets.length > 0 && (
        <section>
          <SectionTitle>{t('engines.simulation.presets')}</SectionTitle>
          <Radio.Group
            className="flex flex-wrap gap-y-2"
            optionType="button"
            value={activePreset}
            onChange={({ target }) => {
              const preset = presets.find(({ key }) => key === target.value)
              if (preset) setValues(preset.apply(values))
            }}
            options={presets.map(({ key }) => ({ label: text(`presets.${key}`), value: key }))}
          />
        </section>
      )}

      <section>
        <SectionTitle>{t('engines.simulation.parameters')}</SectionTitle>
        <ParameterControls
          scenarioId={scenario.id}
          parameters={scenario.parameters}
          values={values}
          onChange={updateValues}
        />
      </section>

      {timeModel && (
        <section className="space-y-4">
          <SectionTitle>{t('engines.simulation.chart')}</SectionTitle>
          <ClockControls durationSeconds={timeModel.durationSeconds} />
          <TimeSeriesChart scenarioId={scenario.id} timeModel={timeModel} values={values} time={time} />
        </section>
      )}

      {scenario.getReadouts && (
        <section aria-live="polite">
          <SectionTitle>{t('engines.simulation.readouts')}</SectionTitle>
          <ReadoutList scenarioId={scenario.id} readouts={scenario.getReadouts(values)} />
        </section>
      )}

      {Insight && <Insight values={values} />}
    </div>
  )

  return (
    <LabShell
      title={localize(model.name)}
      lessonLabel={lessonLabel}
      toolbar={toolbar}
      assistant={assistant}
      scene={scene}
      panel={panel}
    />
  )
}
