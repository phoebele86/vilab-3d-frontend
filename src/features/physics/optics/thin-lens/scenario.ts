import { readNumber } from '@/engines/simulation/parameters'
import type { SimulationScenario } from '@/engines/simulation/types'
import {
  getLensImage,
  getObjectPosition,
  OBJECT_POSITIONS,
  toLensSetup,
} from '@/features/physics/optics/thin-lens/lensOptics'
import { ThinLensInsight } from '@/features/physics/optics/thin-lens/ThinLensInsight'
import { ThinLensScene } from '@/features/physics/optics/thin-lens/ThinLensScene'

export const thinLensScenario: SimulationScenario = {
  id: 'thin-lens',
  camera: { position: [5, 6, 95], target: [5, 0, 0] },
  parameters: [
    { type: 'choice', key: 'lensType', options: ['converging', 'diverging'], defaultValue: 'converging' },
    {
      type: 'number',
      key: 'objectDistance',
      min: 1,
      max: 45,
      step: 0.5,
      unit: 'cm',
      defaultValue: 25,
      getMarks: (values) => {
        const f = readNumber(values, 'focalLength')
        return { [f]: 'f', [2 * f]: '2f' }
      },
    },
    { type: 'number', key: 'focalLength', min: 5, max: 20, step: 1, unit: 'cm', defaultValue: 10 },
    { type: 'number', key: 'objectHeight', min: 1, max: 6, step: 0.5, unit: 'cm', defaultValue: 3 },
  ],
  presets: OBJECT_POSITIONS.map(({ key, factor }) => ({
    key,
    apply: (values) => ({ ...values, objectDistance: factor * readNumber(values, 'focalLength') }),
    isActive: (values) => getObjectPosition(toLensSetup(values)) === key,
  })),
  getReadouts: (values) => {
    const image = getLensImage(toLensSetup(values))
    return [
      { key: 'imageDistance', value: image ? Math.abs(image.distance) : null, unit: 'cm', digits: 1 },
      { key: 'imageHeight', value: image ? Math.abs(image.height) : null, unit: 'cm', digits: 1 },
      { key: 'magnification', value: image ? Math.abs(image.magnification) : null, unit: '×', digits: 2 },
    ]
  },
  Scene: ThinLensScene,
  Insight: ThinLensInsight,
}
