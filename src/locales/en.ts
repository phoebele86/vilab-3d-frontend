import { scenarioText } from '@/locales/scenarios'
import type { Translation } from '@/locales/vi'

export const en: Translation = {
  common: {
    languages: { vi: 'Tiếng Việt', en: 'English' },
    chooseLanguage: 'Choose language',
    lab: 'Virtual lab',
    backToHome: 'Back to home',
    backToLab: 'Back to the lab',
    loadingLesson: 'Opening the lesson…',
    lessonNotFound: 'This lesson could not be found.',
    serverUnavailable: 'Cannot reach the server. Try reloading the page.',
    noModels: 'This lesson has no 3D model yet.',
    labUnavailable: 'The model “{{name}}” is not available in the app yet.',
    lessonLabel: 'Grade {{grade}}, lesson {{lessonNo}}: {{title}}',
    webglUnavailable:
      'The 3D model cannot be shown because WebGL is turned off. Turn on hardware acceleration in your browser settings, then reload the page.',
    emptyModelPath: 'Add a model path to the URL, for example /models/biology/heart.glb',
  },
  nav: {
    main: 'Main navigation',
    home: 'ViLab 3D, back to top',
    openMenu: 'Open navigation menu',
    subjects: 'Subjects',
    roadmap: 'Roadmap',
    howItWorks: 'How it works',
  },
  footer: {
    madeBy: 'A project by Phoebe Le.',
  },
  subjects: {
    physics: {
      name: 'Physics',
      modelName: 'simple pendulum',
      tagline: 'Forces, energy, light, electricity and magnetism: what you can observe, you can measure.',
      description:
        'Every simulation has sliders for values such as string length, mass or voltage, with graphs that update as things move.',
      simulations: [
        'The simple pendulum and mechanical energy',
        'How light travels through mirrors, prisms and lenses',
        'Electric circuits and Ohm’s law',
        'The Solar System and the phases of the Moon',
      ],
    },
    chemistry: {
      name: 'Chemistry',
      modelName: 'conical flask and water molecule',
      tagline: 'From atoms to reactions: see what the naked eye cannot.',
      description:
        'Turn molecules to any angle, build substances from atoms, and try reactions that are too unsafe to run in class.',
      simulations: [
        'The Rutherford – Bohr atomic model',
        'Molecules and chemical bonds in 3D',
        'Chemical reactions and the law of conservation of mass',
        'The pH scale with acids, bases and salts',
      ],
    },
    biology: {
      name: 'Biology',
      modelName: 'DNA double helix',
      tagline: 'Cells, the human body and heredity: open them up layer by layer.',
      description:
        'Zoom from the body down to the cell, take organ systems apart, and follow DNA replication step by step.',
      simulations: [
        'Structure of animal and plant cells',
        'Photosynthesis and cellular respiration',
        'Organ systems of the human body',
        'DNA, chromosomes and Mendel’s laws of inheritance',
      ],
    },
  },
  hero: {
    status: 'Preview, project in progress',
    title: 'A 3D lab for Natural Science',
    intro:
      'ViLab 3D is building Physics, Chemistry and Biology simulations for the grade 6 to 9 Natural Science curriculum, starting with the three models on this bench.',
    viewAll: 'All',
    chooseStation: 'Choose a lab station to view',
    overview:
      'On the left is the <physics>simple pendulum</physics> for Physics, in the middle the <chemistry>conical flask</chemistry> for Chemistry, and on the right the <biology>DNA helix</biology> for Biology.',
    dragHint: 'Drag to turn the lab, click a station name to move closer.',
    ctaRoadmap: 'See the roadmap by grade',
    ctaSubjects: 'Read about each subject',
    sceneLoading: 'Setting up the lab…',
    sceneLabel: '3D model of a lab with three stations: Physics, Chemistry, Biology',
  },
  subjectsSection: {
    title: 'Three subjects, one lab',
    intro:
      'Under the 2018 national curriculum, Physics, Chemistry and Biology are taught together as Natural Science in lower secondary school. ViLab 3D keeps that split: one lab station per subject, one way of working.',
    grades: 'Grades 6 to 9',
    viewModel: 'See the {{model}} in 3D',
    inProgress: 'Simulations in progress',
  },
  roadmap: {
    title: 'Roadmap by grade',
    intro:
      'Topics planned for simulation, following the 2018 national Natural Science curriculum. The order may change as the project develops.',
    grade: 'Grade {{grade}}',
    topics: {
      grade6: {
        physics: [
          'Forces and how to represent them',
          'Friction',
          'Mass and weight',
          'Stretching a spring',
          'Energy and energy transfer',
          'Apparent motion of the Sun and the Moon',
          'The Solar System and the Milky Way',
        ],
        chemistry: [
          'States of matter and changes of state',
          'Oxygen and air',
          'Materials, fuels and raw materials',
          'Mixtures, solutions and separating substances',
        ],
        biology: [
          'Magnifying glasses and light microscopes',
          'The cell, the basic unit of life',
          'From cells to organisms',
          'Viruses and bacteria',
          'Protists and fungi',
          'Diversity of plants and animals',
        ],
      },
      grade7: {
        physics: [
          'Speed and distance–time graphs',
          'Sound waves, pitch and loudness',
          'Reflection of light and images in a plane mirror',
          'Magnets and magnetic fields',
          'The Earth’s magnetic field',
        ],
        chemistry: [
          'Atoms and atomic models',
          'Chemical elements',
          'An introduction to the periodic table',
          'Molecules, elements and compounds',
          'Ionic and covalent bonds',
          'Valence and chemical formulas',
        ],
        biology: [
          'Photosynthesis in plants',
          'Cellular respiration',
          'Exchange of gases, water and nutrients',
          'Responses in living things',
          'Growth, development and reproduction',
        ],
      },
      grade8: {
        physics: [
          'Density',
          'Liquid pressure and atmospheric pressure',
          'Archimedes’ principle',
          'Moments and levers',
          'Electric circuits and the effects of current',
          'Heat transfer and thermal expansion',
        ],
        chemistry: [
          'Chemical reactions and the conservation of mass',
          'The mole and relative gas density',
          'Concentration of solutions',
          'Reaction rate and catalysts',
          'Acids, bases and the pH scale',
          'Oxides, salts and fertilisers',
        ],
        biology: [
          'The musculoskeletal system',
          'The digestive system',
          'Blood and the circulatory system',
          'The respiratory and excretory systems',
          'The nervous system and the senses',
          'Ecosystems and natural balance',
        ],
      },
      grade9: {
        physics: [
          'Kinetic, potential and mechanical energy',
          'Work and power',
          'Refraction of light and prisms',
          'Lenses and magnifying glasses',
          'Ohm’s law and resistance',
          'Electromagnetic induction and alternating current',
        ],
        chemistry: [
          'Metals and the reactivity series',
          'Non-metals',
          'Hydrocarbons: alkanes and alkenes',
          'Ethanol and acetic acid',
          'Lipids, carbohydrates and proteins',
          'Polymers',
        ],
        biology: [
          'Genes and DNA',
          'Chromosomes',
          'Transcription and translation',
          'Mendel’s laws of inheritance',
          'Mutations',
          'Evolution and natural selection',
        ],
      },
    },
  },
  lessonFlow: {
    title: 'Every simulation has three steps',
    steps: [
      {
        title: 'Read the opening question',
        body: 'Each lesson starts with a question linked to the class topic, for example: as the pendulum swings down, what does its potential energy turn into?',
      },
      {
        title: 'Change the values',
        body: 'Move the sliders to change string length, mass, concentration or temperature, and watch the 3D model respond straight away.',
      },
      {
        title: 'Record the results',
        body: 'Fill in a results table like the one in your lab notebook, then answer the closing question to check yourself.',
      },
    ],
  },
  labIndex: {
    title: 'Virtual lab',
    intro: 'Lessons that already have 3D models. Open a lesson to explore its model and change the values yourself.',
    loading: 'Loading lessons…',
    serverError: 'Cannot reach the server. Start the backend on port 8000, then reload the page.',
    grade: 'Grade {{grade}}',
    lessonCount: '({{count}} lessons)',
    lessonNumber: 'Lesson {{number}}.',
  },
  engines: {
    model: {
      selected: 'Selected part',
      none: 'Nothing selected',
      hint: 'Click a part on the model or in the list. Drag to turn, scroll or pinch to zoom.',
      explode: 'Pull the parts apart',
      isolate: 'Fade the other parts while one is selected',
      parts: 'Parts',
      credit: 'Model: {{credit}}',
    },
    structure: {
      showSymbols: 'Show element symbols',
      element: 'Element',
      atomCount: 'Atoms',
      bondCount: 'Bonds',
      bondCountWithValence: 'Bonds (valence)',
      bondHint:
        'Each stick is one bond; double and triple bonds are drawn as two or three parallel sticks. Drag the 3D view to turn the structure.',
      loading: 'Building the structure…',
      failed: 'This structure could not be opened.',
    },
    simulation: {
      presets: 'Cases',
      parameters: 'Settings',
      readouts: 'Results',
      chart: 'Graph over time',
      play: 'Run',
      pause: 'Pause',
      reset: 'Reset',
      time: 'Time',
    },
    timeline: {
      stages: 'Stages',
      play: 'Play',
      pause: 'Pause',
      replay: 'Replay',
      progress: 'Progress',
    },
  },
  scenarios: scenarioText.en,
}
