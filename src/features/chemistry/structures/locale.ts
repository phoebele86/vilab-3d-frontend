import type { ElementSymbol } from '@/engines/structure/atomicStructure'

const ELEMENT_NAMES = {
  H: 'Hydrogen',
  He: 'Helium',
  Li: 'Lithium',
  Be: 'Beryllium',
  B: 'Boron',
  C: 'Carbon',
  N: 'Nitrogen',
  O: 'Oxygen',
  F: 'Fluorine',
  Ne: 'Neon',
  Na: 'Sodium',
  Mg: 'Magnesium',
  Al: 'Aluminium',
  Si: 'Silicon',
  P: 'Phosphorus',
  S: 'Sulfur',
  Cl: 'Chlorine',
  Ar: 'Argon',
  K: 'Potassium',
  Ca: 'Calcium',
} satisfies Record<ElementSymbol, string>

const vi = {
  molecule: {
    choose: 'Chọn chất',
  },
  'bohr-atom': {
    choose: 'Chọn nguyên tố',
    atomicNumber: 'Số hiệu nguyên tử: {{value}}',
    counts: {
      protons: 'Số proton (p)',
      neutrons: 'Số neutron (n)',
      electrons: 'Số electron (e)',
      shellCount: 'Số lớp electron',
      outerElectrons: 'Số electron lớp ngoài cùng',
    },
    shellDistribution: 'Số electron trên từng lớp, từ trong ra ngoài: {{list}}.',
    neutral: 'Số proton bằng số electron nên nguyên tử trung hoà về điện.',
    elementNote: 'Mọi nguyên tử có {{count}} proton trong hạt nhân đều thuộc nguyên tố {{name}}.',
    neutronNote: 'Số neutron là của loại nguyên tử {{name}} phổ biến nhất trong tự nhiên.',
    notToScale:
      'Hình vẽ không theo tỉ lệ: hạt nhân thật nhỏ hơn nguyên tử khoảng 10 000 đến 100 000 lần. Kéo khung 3D để xoay mô hình.',
    elements: ELEMENT_NAMES,
  },
}

const en: typeof vi = {
  molecule: {
    choose: 'Choose a substance',
  },
  'bohr-atom': {
    choose: 'Choose an element',
    atomicNumber: 'Atomic number: {{value}}',
    counts: {
      protons: 'Protons (p)',
      neutrons: 'Neutrons (n)',
      electrons: 'Electrons (e)',
      shellCount: 'Electron shells',
      outerElectrons: 'Electrons in the outer shell',
    },
    shellDistribution: 'Electrons on each shell, from the inside out: {{list}}.',
    neutral: 'There are as many protons as electrons, so the atom is electrically neutral.',
    elementNote: 'Every atom with {{count}} protons in its nucleus belongs to the element {{name}}.',
    neutronNote: 'The neutron count is that of the most common {{name}} atom in nature.',
    notToScale:
      'Not to scale: a real nucleus is about 10,000 to 100,000 times smaller than the atom. Drag the 3D view to turn the model.',
    elements: ELEMENT_NAMES,
  },
}

export const structuresText = { vi, en }
