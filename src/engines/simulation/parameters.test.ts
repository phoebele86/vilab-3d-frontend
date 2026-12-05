import { describe, expect, it } from 'vitest'

import { patchParameterValues, resolveParameterValues, toLabParameters } from '@/engines/simulation/parameters'
import type { Parameter } from '@/engines/simulation/types'

const PARAMETERS: Parameter[] = [
  { type: 'number', key: 'mass', min: 0.1, max: 2, step: 0.1, defaultValue: 0.5, unit: 'kg' },
  { type: 'choice', key: 'surface', options: ['wood', 'ice'], defaultValue: 'wood' },
  { type: 'toggle', key: 'showForces', defaultValue: false },
]

describe('resolveParameterValues', () => {
  it('uses defaults when nothing else is given', () => {
    expect(resolveParameterValues(PARAMETERS, {}, new URLSearchParams())).toEqual({
      mass: 0.5,
      surface: 'wood',
      showForces: false,
    })
  })

  it('lets the URL override the lesson config', () => {
    const values = resolveParameterValues(
      PARAMETERS,
      { mass: 1, surface: 'ice' },
      new URLSearchParams('mass=1.5&showForces=true'),
    )
    expect(values).toEqual({ mass: 1.5, surface: 'ice', showForces: true })
  })

  it('clamps numbers and ignores unknown choices', () => {
    const values = resolveParameterValues(PARAMETERS, { mass: 99, surface: 'glass' }, new URLSearchParams())
    expect(values).toEqual({ mass: 2, surface: 'wood', showForces: false })
  })
})

describe('patchParameterValues', () => {
  const VALUES = { mass: 0.5, surface: 'wood', showForces: false }

  it('applies known keys and leaves the rest untouched', () => {
    expect(patchParameterValues(PARAMETERS, VALUES, { mass: 1.2, unknown: 3 })).toEqual({ ...VALUES, mass: 1.2 })
  })

  it('clamps numbers and drops invalid choices', () => {
    expect(patchParameterValues(PARAMETERS, VALUES, { mass: 99, surface: 'lava', showForces: true })).toEqual({
      mass: 2,
      surface: 'wood',
      showForces: true,
    })
  })
})

describe('toLabParameters', () => {
  it('describes each parameter with its label, current value and limits', () => {
    const labParameters = toLabParameters(PARAMETERS, { mass: 1, surface: 'ice', showForces: true }, (key) => `label:${key}`)

    expect(labParameters).toEqual([
      { key: 'mass', label: 'label:mass', value: 1, kind: 'number', min: 0.1, max: 2, unit: 'kg' },
      { key: 'surface', label: 'label:surface', value: 'ice', kind: 'choice', options: ['wood', 'ice'] },
      { key: 'showForces', label: 'label:showForces', value: true, kind: 'toggle' },
    ])
  })
})
