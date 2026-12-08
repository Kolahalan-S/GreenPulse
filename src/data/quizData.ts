export interface QuizQuestion {
  id: string;
  topic: 'Climate Change' | 'Plastic & Oceans' | 'Waste Segregation' | 'Water' | 'Biodiversity';
  difficulty: 'Beginner' | 'Intermediate';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Climate Change',
    difficulty: 'Beginner',
    question: 'Which greenhouse gas is the primary driver of recent human-caused global warming?',
    options: ['Nitrogen (N₂)', 'Carbon dioxide (CO₂)', 'Argon (Ar)', 'Oxygen (O₂)'],
    correctIndex: 1,
    explanation: 'Carbon dioxide (CO₂) from burning fossil fuels and land-use change accounts for the largest share of human-caused radiative forcing.',
    source: 'IPCC AR6 Synthesis Report (2023)',
  },
  {
    id: 'q2',
    topic: 'Climate Change',
    difficulty: 'Intermediate',
    question: 'According to the WMO, what was the approximate global mean temperature above the 1850–1900 baseline in 2023?',
    options: ['+0.45°C', '+0.85°C', '+1.45°C', '+2.50°C'],
    correctIndex: 2,
    explanation: '2023 was the warmest year on record at ~1.45°C (±0.12°C) above the 1850–1900 pre-industrial baseline.',
    source: 'WMO State of the Global Climate (2024)',
  },
  {
    id: 'q3',
    topic: 'Plastic & Oceans',
    difficulty: 'Beginner',
    question: 'Roughly what percentage of all plastic waste ever generated globally has been recycled?',
    options: ['Around 9%', 'Around 35%', 'Around 55%', 'Around 75%'],
    correctIndex: 0,
    explanation: 'Only about 9% of plastic waste is recycled globally; the vast majority ends up in landfills, incinerators, or mismanaged in the environment.',
    source: 'OECD Global Plastics Outlook (2022)',
  },
  {
    id: 'q4',
    topic: 'Waste Segregation',
    difficulty: 'Beginner',
    question: 'Under India’s Solid Waste Management Rules (2016), which bin is designated for biodegradable kitchen waste?',
    options: ['Blue Bin', 'Green Bin', 'Red Bin', 'Yellow Bin'],
    correctIndex: 1,
    explanation: 'Green bins are for wet/biodegradable waste (kitchen scraps, garden waste), while Blue bins are for dry/recyclable waste.',
    source: 'MoEFCC Solid Waste Management Rules (2016)',
  },
  {
    id: 'q5',
    topic: 'Waste Segregation',
    difficulty: 'Intermediate',
    question: 'Where should a broken phone charger or fused CFL bulb be disposed?',
    options: [
      'Wet waste (Green Bin)',
      'Dry waste (Blue Bin)',
      'Authorized E-Waste collection centre',
      'Regular municipal landfill bag',
    ],
    correctIndex: 2,
    explanation: 'Electronic waste and CFLs contain heavy metals and hazardous components that must be processed by authorized CPCB e-waste recyclers.',
    source: 'CPCB E-Waste Management Rules',
  },
  {
    id: 'q6',
    topic: 'Water',
    difficulty: 'Beginner',
    question: 'Approximately what percentage of Earth’s total water is accessible freshwater in rivers, lakes, and shallow aquifers?',
    options: ['About 25%', 'About 10%', 'About 3%', 'Less than 1%'],
    correctIndex: 3,
    explanation: 'While ~2.5–3% of Earth’s water is fresh, most is locked in glaciers and ice caps. Less than 1% is accessible for human and ecosystem use.',
    source: 'USGS / UNEP',
  },
  {
    id: 'q7',
    topic: 'Biodiversity',
    difficulty: 'Beginner',
    question: 'What is the leading direct driver of terrestrial biodiversity loss worldwide?',
    options: [
      'Habitat loss and land-use change',
      'Solar eclipses',
      'Ocean tides',
      'Volcanic ash',
    ],
    correctIndex: 0,
    explanation: 'Clearing forests, wetlands, and grasslands for agriculture and urban expansion is the primary driver of species decline.',
    source: 'IPBES Global Assessment (2019)',
  },
  {
    id: 'q8',
    topic: 'Biodiversity',
    difficulty: 'Intermediate',
    question: 'Which Indian conservation initiative successfully helped double wild tiger numbers between 2006 and 2022?',
    options: ['Project Cheetah', 'Project Tiger', 'Project Dolphin', 'Green India Mission'],
    correctIndex: 1,
    explanation: 'Launched in 1973, Project Tiger expanded protected habitats and anti-poaching efforts, bringing India’s tiger population to over 3,600.',
    source: 'NTCA / MoEFCC India (2023)',
  },
];
