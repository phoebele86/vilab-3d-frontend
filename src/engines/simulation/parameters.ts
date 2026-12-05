import type { Parameter, ParameterValue, ParameterValues } from '@/engines/simulation/types'
import type { LabParameter } from '@/types/api'

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

const coerce = (parameter: Parameter, raw: unknown): ParameterValue | undefined => {
  if (raw === undefined || raw === null || raw === '') return undefined
  switch (parameter.type) {
    case 'number': {
      const number = Number(raw)
      return Number.isFinite(number) ? clamp(number, parameter.min, parameter.max) : undefined
    }
    case 'choice':
      return parameter.options.find((option) => option === raw)
    case 'toggle':
      return raw === true || raw === 'true'
  }
}

export const resolveParameterValues = (
  parameters: Parameter[],
  config: Record<string, unknown>,
  searchParams: URLSearchParams,
): ParameterValues =>
  Object.fromEntries(
    parameters.map((parameter) => [
      parameter.key,
      coerce(parameter, searchParams.get(parameter.key)) ??
        coerce(parameter, config[parameter.key]) ??
        parameter.defaultValue,
    ]),
  )

export const readNumber = (values: ParameterValues, key: string) => Number(values[key] ?? 0)

export const patchParameterValues = (
  parameters: Parameter[],
  values: ParameterValues,
  patch: Record<string, unknown>,
): ParameterValues =>
  parameters.reduce<ParameterValues>((next, parameter) => {
    const value = coerce(parameter, patch[parameter.key])
    return value === undefined ? next : { ...next, [parameter.key]: value }
  }, values)

export const toLabParameters = (
  parameters: Parameter[],
  values: ParameterValues,
  getLabel: (key: string) => string,
): LabParameter[] =>
  parameters.map((parameter) => {
    const base = { key: parameter.key, label: getLabel(parameter.key), value: values[parameter.key] ?? parameter.defaultValue }
    switch (parameter.type) {
      case 'number':
        return { ...base, kind: 'number', min: parameter.min, max: parameter.max, unit: parameter.unit }
      case 'choice':
        return { ...base, kind: 'choice', options: [...parameter.options] }
      case 'toggle':
        return { ...base, kind: 'toggle' }
    }
  })
