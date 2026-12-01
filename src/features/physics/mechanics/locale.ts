const vi = {
  'pendulum-energy': {
    parameters: {
      length: 'Chiều dài dây',
      mass: 'Khối lượng vật',
      startAngle: 'Góc thả ban đầu',
    },
    chart: {
      kineticEnergy: 'Động năng',
      potentialEnergy: 'Thế năng',
      mechanicalEnergy: 'Cơ năng',
    },
    readouts: {
      mechanicalEnergy: 'Cơ năng',
      maxSpeed: 'Tốc độ lớn nhất',
      period: 'Chu kì (góc nhỏ)',
    },
    labels: {
      kinetic: 'Động năng',
      potential: 'Thế năng',
    },
  },
}

const en: typeof vi = {
  'pendulum-energy': {
    parameters: {
      length: 'String length',
      mass: 'Mass',
      startAngle: 'Release angle',
    },
    chart: {
      kineticEnergy: 'Kinetic energy',
      potentialEnergy: 'Potential energy',
      mechanicalEnergy: 'Mechanical energy',
    },
    readouts: {
      mechanicalEnergy: 'Mechanical energy',
      maxSpeed: 'Top speed',
      period: 'Period (small angle)',
    },
    labels: {
      kinetic: 'Kinetic',
      potential: 'Potential',
    },
  },
}

export const mechanicsText = { vi, en }
