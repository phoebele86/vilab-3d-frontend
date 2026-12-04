const vi = {
  'pendulum-energy': {
    parameters: {
      length: 'Chiều dài dây',
      mass: 'Khối lượng vật',
      startAngle: 'Góc thả ban đầu',
      damping: 'Mức lực cản',
    },
    chart: {
      kineticEnergy: 'Động năng',
      potentialEnergy: 'Thế năng',
      mechanicalEnergy: 'Cơ năng',
      lostEnergy: 'Năng lượng hao phí',
    },
    readouts: {
      mechanicalEnergy: 'Cơ năng ban đầu',
      maxSpeed: 'Tốc độ lớn nhất',
      period: 'Chu kì (góc nhỏ)',
    },
    labels: {
      kinetic: 'Động năng',
      potential: 'Thế năng',
      lost: 'Hao phí',
    },
  },
}

const en: typeof vi = {
  'pendulum-energy': {
    parameters: {
      length: 'String length',
      mass: 'Mass',
      startAngle: 'Release angle',
      damping: 'Air resistance',
    },
    chart: {
      kineticEnergy: 'Kinetic energy',
      potentialEnergy: 'Potential energy',
      mechanicalEnergy: 'Mechanical energy',
      lostEnergy: 'Energy lost',
    },
    readouts: {
      mechanicalEnergy: 'Initial mechanical energy',
      maxSpeed: 'Top speed',
      period: 'Period (small angle)',
    },
    labels: {
      kinetic: 'Kinetic',
      potential: 'Potential',
      lost: 'Lost',
    },
  },
}

export const mechanicsText = { vi, en }
