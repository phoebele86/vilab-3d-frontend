import { describe, expect, it } from 'vitest'

import { listSimulationScenarios } from '@/engines/simulation/registry'
import { listTimelineScenarios } from '@/engines/timeline/registry'
import { resolveParameterValues } from '@/engines/simulation/parameters'
import { scenarioText } from '@/locales/scenarios'

const lookup = (root: unknown, path: string): unknown =>
  path.split('.').reduce<unknown>((node, key) => (node && typeof node === 'object' ? Reflect.get(node, key) : undefined), root)

const missingKeys = (scenarioId: string, paths: string[]) =>
  ['vi', 'en'].flatMap((language) =>
    paths
      .map((path) => `${scenarioId}.${path}`)
      .filter((path) => typeof lookup(Reflect.get(scenarioText, language), path) !== 'string')
      .map((path) => `${language}: ${path}`),
  )

describe('scenario text', () => {
  it.each(listSimulationScenarios().map((scenario) => [scenario.id, scenario] as const))(
    'simulation %s has text for every parameter, preset, readout and chart series',
    (id, scenario) => {
      const values = resolveParameterValues(scenario.parameters, {}, new URLSearchParams())
      const paths = [
        ...scenario.parameters.flatMap((parameter) => [
          `parameters.${parameter.key}`,
          ...(parameter.type === 'choice' ? parameter.options.map((option) => `options.${parameter.key}.${option}`) : []),
        ]),
        ...(scenario.presets ?? []).map(({ key }) => `presets.${key}`),
        ...(scenario.getReadouts?.(values) ?? []).map(({ key }) => `readouts.${key}`),
        ...(scenario.timeModel?.series ?? []).map(({ key }) => `chart.${key}`),
      ]
      expect(missingKeys(id, paths)).toEqual([])
    },
  )

  it.each(listTimelineScenarios().map((scenario) => [scenario.id, scenario] as const))(
    'timeline %s has text for every stage',
    (id, scenario) => {
      expect(missingKeys(id, scenario.stages.map(({ key }) => `stages.${key}`))).toEqual([])
    },
  )
})
