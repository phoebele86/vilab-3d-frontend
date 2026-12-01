import type { Parameter, ParameterValue, ParameterValues } from '@/engines/simulation/types'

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

// Defaults, then the lesson config, then URL query values; invalid values are ignored.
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
