import type { SimulationScenario } from '@/engines/simulation/types'
import { PendulumEnergyScene } from '@/features/physics/mechanics/pendulum-energy/PendulumEnergyScene'
import {
  DURATION_SECONDS,
  getMaxSpeed,
  getMechanicalEnergy,
  getPendulumState,
  getSmallAnglePeriod,
  toPendulumSetup,
} from '@/features/physics/mechanics/pendulum-energy/pendulumModel'

export const pendulumEnergyScenario: SimulationScenario = {
  id: 'pendulum-energy',
  camera: { position: [0.6, 1.4, 4.4], target: [0.6, 1.3, 0] },
  parameters: [
    { type: 'number', key: 'length', min: 0.5, max: 2, step: 0.1, unit: 'm', defaultValue: 1.2 },
    { type: 'number', key: 'mass', min: 0.1, max: 1, step: 0.1, unit: 'kg', defaultValue: 0.5 },
    { type: 'number', key: 'startAngle', min: 5, max: 60, step: 1, unit: '°', defaultValue: 40 },
  ],
  timeModel: {
    durationSeconds: DURATION_SECONDS,
    series: [
      { key: 'kineticEnergy', unit: 'J' },
      { key: 'potentialEnergy', unit: 'J' },
      { key: 'mechanicalEnergy', unit: 'J' },
    ],
    sample: (values, time) => {
      const state = getPendulumState(toPendulumSetup(values), time, DURATION_SECONDS)
      return {
        kineticEnergy: state.kineticEnergy,
        potentialEnergy: state.potentialEnergy,
        mechanicalEnergy: state.kineticEnergy + state.potentialEnergy,
      }
    },
  },
  getReadouts: (values) => {
    const setup = toPendulumSetup(values)
    return [
      { key: 'mechanicalEnergy', value: getMechanicalEnergy(setup), unit: 'J', digits: 3 },
      { key: 'maxSpeed', value: getMaxSpeed(setup), unit: 'm/s', digits: 2 },
      { key: 'period', value: getSmallAnglePeriod(setup), unit: 's', digits: 2 },
    ]
  },
  Scene: PendulumEnergyScene,
}
