const vi = {
  'blood-circulation': {
    stages: {
      overview: 'Tim và hai vòng tuần hoàn',
      pulmonary: 'Vòng tuần hoàn nhỏ',
      systemic: 'Vòng tuần hoàn lớn',
      together: 'Hai vòng tuần hoàn nối tiếp nhau',
    },
    captions: {
      overview:
        'Tim có bốn ngăn: hai tâm nhĩ ở phía trên, hai tâm thất ở phía dưới. Tim co dãn nhịp nhàng, đẩy máu đi theo hai vòng tuần hoàn: vòng tuần hoàn nhỏ qua phổi và vòng tuần hoàn lớn đến các cơ quan.',
      pulmonary:
        'Máu đỏ thẫm từ tâm thất phải theo động mạch phổi lên phổi. Tại mao mạch phổi, máu nhận oxygen và thải carbon dioxide, trở thành máu đỏ tươi, rồi theo tĩnh mạch phổi về tâm nhĩ trái.',
      systemic:
        'Máu đỏ tươi từ tâm thất trái theo động mạch chủ đến các cơ quan. Tại mao mạch các cơ quan, máu cho oxygen và chất dinh dưỡng, nhận carbon dioxide và chất thải, trở thành máu đỏ thẫm, rồi theo tĩnh mạch chủ trên và tĩnh mạch chủ dưới về tâm nhĩ phải.',
      together:
        'Từ tâm nhĩ, máu xuống tâm thất cùng bên, nên hai vòng tuần hoàn nối tiếp nhau và máu lưu thông liên tục: đi hết cả hai vòng, máu qua tim hai lần. Nửa tim phải chứa máu đỏ thẫm, nửa tim trái chứa máu đỏ tươi.',
    },
    labels: {
      rightAtrium: 'Tâm nhĩ phải',
      rightVentricle: 'Tâm thất phải',
      leftAtrium: 'Tâm nhĩ trái',
      leftVentricle: 'Tâm thất trái',
      pulmonaryArtery: 'Động mạch phổi',
      lungCapillaries: 'Mao mạch phổi',
      pulmonaryVeins: 'Tĩnh mạch phổi',
      aorta: 'Động mạch chủ',
      bodyCapillaries: 'Mao mạch các cơ quan',
      venaCava: 'Tĩnh mạch chủ',
      lungs: 'Phổi',
      organs: 'Các cơ quan',
      pulmonaryLoop: 'Vòng tuần hoàn nhỏ',
      systemicLoop: 'Vòng tuần hoàn lớn',
    },
    legend: {
      title: 'Chú thích',
      oxygenRich: 'Máu đỏ tươi (giàu oxygen)',
      oxygenPoor: 'Máu đỏ thẫm (nghèo oxygen)',
    },
    exchange: {
      pulmonary: 'Tại mao mạch phổi: máu nhận O₂, thải CO₂, máu đỏ thẫm trở thành máu đỏ tươi.',
      systemic:
        'Tại mao mạch các cơ quan: máu cho O₂ và chất dinh dưỡng, nhận CO₂ và chất thải, máu đỏ tươi trở thành máu đỏ thẫm.',
    },
    vesselNote:
      'Động mạch phổi chứa máu đỏ thẫm, còn tĩnh mạch phổi chứa máu đỏ tươi. Mạch máu được gọi là động mạch hay tĩnh mạch theo hướng máu chảy (rời tim hay về tim), không theo lượng oxygen.',
    schematicNote: 'Đây là sơ đồ đã đơn giản hoá, kích thước không theo tỉ lệ thật.',
  },
  'alveolar-gas-exchange': {
    stages: {
      inhale: 'Hít vào: không khí vào phế nang',
      oxygenDiffusion: 'Oxygen khuếch tán vào máu',
      carbonDioxideDiffusion: 'Carbon dioxide khuếch tán vào phế nang',
      exhale: 'Thở ra: khí ra khỏi phế nang',
    },
    captions: {
      inhale:
        'Khi hít vào, không khí giàu oxygen theo đường dẫn khí vào đến phế nang. Thành phế nang rất mỏng và được bao quanh bởi mạng mao mạch dày đặc.',
      oxygenDiffusion:
        'Nồng độ oxygen trong phế nang cao hơn trong máu, nên oxygen khuếch tán qua thành phế nang và thành mao mạch vào máu. Hồng cầu kết hợp với oxygen, máu đỏ thẫm trở thành máu đỏ tươi.',
      carbonDioxideDiffusion:
        'Nồng độ carbon dioxide trong máu cao hơn trong phế nang, nên carbon dioxide khuếch tán từ máu vào phế nang. Thực ra oxygen và carbon dioxide khuếch tán cùng lúc; mô hình tách riêng để dễ quan sát.',
      exhale:
        'Khi thở ra, khí trong phế nang (ít oxygen hơn và nhiều carbon dioxide hơn khí hít vào) theo đường dẫn khí ra ngoài. Máu đỏ tươi theo tĩnh mạch phổi về tim.',
    },
    labels: {
      airIn: 'Không khí đi vào',
      airOut: 'Không khí đi ra',
      airway: 'Nhánh phế quản',
      alveolus: 'Phế nang',
      capillaries: 'Mao mạch',
      oxygenPoorBlood: 'Máu đỏ thẫm',
      oxygenRichBlood: 'Máu đỏ tươi',
    },
    legend: {
      title: 'Chú thích',
      oxygen: 'Phân tử oxygen (O₂)',
      carbonDioxide: 'Phân tử carbon dioxide (CO₂)',
      oxygenPoorCell: 'Hồng cầu trong máu đỏ thẫm',
      oxygenRichCell: 'Hồng cầu trong máu đỏ tươi',
    },
    composition: {
      title: 'Thành phần không khí hít vào và thở ra',
      gas: 'Khí',
      inhaled: 'Hít vào',
      exhaled: 'Thở ra',
      oxygen: 'Oxygen (O₂)',
      carbonDioxide: 'Carbon dioxide (CO₂)',
      waterVapour: 'Hơi nước',
      less: 'Ít hơn',
      more: 'Nhiều hơn',
      approximately: 'khoảng {{value}}%',
    },
    inAlveolus: 'Trong phế nang lúc này: {{oxygen}} phân tử O₂, {{carbonDioxide}} phân tử CO₂.',
    diffusionNote: 'Khí khuếch tán từ nơi có nồng độ cao đến nơi có nồng độ thấp.',
    modelNote:
      'Trong mô hình, mỗi phân tử ứng với khoảng {{percent}}% thể tích không khí: {{inhaled}} phân tử O₂ đi vào, {{absorbed}} phân tử O₂ khuếch tán vào máu và {{released}} phân tử CO₂ từ máu đi ra. Phần còn lại của không khí chủ yếu là nitrogen, không vẽ trong mô hình.',
  },
}

const en: typeof vi = {
  'blood-circulation': {
    stages: {
      overview: 'The heart and the two circulation loops',
      pulmonary: 'Pulmonary circulation',
      systemic: 'Systemic circulation',
      together: 'The two loops follow on from each other',
    },
    captions: {
      overview:
        'The heart has four chambers: two atria at the top and two ventricles at the bottom. It contracts and relaxes rhythmically, pumping blood around two loops: the pulmonary circulation through the lungs and the systemic circulation to the organs.',
      pulmonary:
        'Dark red blood leaves the right ventricle through the pulmonary artery to the lungs. In the lung capillaries it takes in oxygen and gives off carbon dioxide, becoming bright red, then returns through the pulmonary veins to the left atrium.',
      systemic:
        'Bright red blood leaves the left ventricle through the aorta to the organs. In the capillaries of the organs it gives oxygen and nutrients to the cells and takes in carbon dioxide and wastes, becoming dark red, then returns through the superior and inferior venae cavae to the right atrium.',
      together:
        'From each atrium, blood flows into the ventricle on the same side, so the two loops follow on from each other and blood keeps moving: going once around both loops, blood passes through the heart twice. The right half of the heart holds dark red blood and the left half bright red blood.',
    },
    labels: {
      rightAtrium: 'Right atrium',
      rightVentricle: 'Right ventricle',
      leftAtrium: 'Left atrium',
      leftVentricle: 'Left ventricle',
      pulmonaryArtery: 'Pulmonary artery',
      lungCapillaries: 'Lung capillaries',
      pulmonaryVeins: 'Pulmonary veins',
      aorta: 'Aorta',
      bodyCapillaries: 'Capillaries of the organs',
      venaCava: 'Venae cavae',
      lungs: 'Lungs',
      organs: 'Organs',
      pulmonaryLoop: 'Pulmonary circulation',
      systemicLoop: 'Systemic circulation',
    },
    legend: {
      title: 'Key',
      oxygenRich: 'Bright red blood (oxygen-rich)',
      oxygenPoor: 'Dark red blood (oxygen-poor)',
    },
    exchange: {
      pulmonary: 'In the lung capillaries: blood takes in O₂ and gives off CO₂, turning from dark red to bright red.',
      systemic:
        'In the capillaries of the organs: blood gives O₂ and nutrients and takes in CO₂ and wastes, turning from bright red to dark red.',
    },
    vesselNote:
      'The pulmonary artery carries dark red blood, while the pulmonary veins carry bright red blood. A blood vessel is called an artery or a vein by the direction the blood flows (away from or back to the heart), not by how much oxygen it carries.',
    schematicNote: 'This is a simplified diagram, not drawn to scale.',
  },
  'alveolar-gas-exchange': {
    stages: {
      inhale: 'Breathing in: air enters the alveolus',
      oxygenDiffusion: 'Oxygen diffuses into the blood',
      carbonDioxideDiffusion: 'Carbon dioxide diffuses into the alveolus',
      exhale: 'Breathing out: air leaves the alveolus',
    },
    captions: {
      inhale:
        'When you breathe in, oxygen-rich air travels along the airways into the alveolus. The alveolus wall is very thin and is wrapped in a dense network of capillaries.',
      oxygenDiffusion:
        'The oxygen concentration in the alveolus is higher than in the blood, so oxygen diffuses through the alveolus wall and the capillary wall into the blood. Red blood cells bind the oxygen, and dark red blood becomes bright red.',
      carbonDioxideDiffusion:
        'The carbon dioxide concentration in the blood is higher than in the alveolus, so carbon dioxide diffuses from the blood into the alveolus. In reality oxygen and carbon dioxide diffuse at the same time; the model shows them separately so they are easier to follow.',
      exhale:
        'When you breathe out, the air in the alveolus, now with less oxygen and more carbon dioxide than inhaled air, travels out along the airways. The bright red blood returns to the heart through the pulmonary veins.',
    },
    labels: {
      airIn: 'Air in',
      airOut: 'Air out',
      airway: 'Bronchiole',
      alveolus: 'Alveolus',
      capillaries: 'Capillaries',
      oxygenPoorBlood: 'Dark red blood',
      oxygenRichBlood: 'Bright red blood',
    },
    legend: {
      title: 'Key',
      oxygen: 'Oxygen molecule (O₂)',
      carbonDioxide: 'Carbon dioxide molecule (CO₂)',
      oxygenPoorCell: 'Red blood cell in dark red blood',
      oxygenRichCell: 'Red blood cell in bright red blood',
    },
    composition: {
      title: 'Inhaled and exhaled air',
      gas: 'Gas',
      inhaled: 'Breathed in',
      exhaled: 'Breathed out',
      oxygen: 'Oxygen (O₂)',
      carbonDioxide: 'Carbon dioxide (CO₂)',
      waterVapour: 'Water vapour',
      less: 'Less',
      more: 'More',
      approximately: 'about {{value}}%',
    },
    inAlveolus: 'In the alveolus now: {{oxygen}} O₂ molecules, {{carbonDioxide}} CO₂ molecules.',
    diffusionNote: 'Gases diffuse from where their concentration is high to where it is low.',
    modelNote:
      'In the model, each molecule stands for about {{percent}}% of the air volume: {{inhaled}} O₂ molecules come in, {{absorbed}} O₂ molecules diffuse into the blood and {{released}} CO₂ molecules come out of the blood. The rest of the air is mostly nitrogen, which is not drawn.',
  },
}

export const processesText = { vi, en }
