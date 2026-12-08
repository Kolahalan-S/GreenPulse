export interface ChallengeItem {
  id: string;
  title: string;
  description: string;
  frequency: 'daily' | 'weekly' | '30-day';
  points: number;
  category: string;
}

export const CHALLENGES: ChallengeItem[] = [
  {
    id: 'daily-bottle',
    title: 'Carry a Reusable Water Bottle',
    description: 'Avoid buying single-use plastic water bottles today.',
    frequency: 'daily',
    points: 10,
    category: 'Plastic',
  },
  {
    id: 'daily-lights',
    title: 'Unplug Idle Chargers & Switch Off Lights',
    description: 'Eliminate phantom power draw when leaving a room.',
    frequency: 'daily',
    points: 10,
    category: 'Energy',
  },
  {
    id: 'daily-segregate',
    title: 'Segregate Wet & Dry Waste at Home',
    description: 'Keep kitchen scraps separate from clean recyclables all day.',
    frequency: 'daily',
    points: 15,
    category: 'Waste',
  },
  {
    id: 'daily-bucket',
    title: 'Take a 5-Minute Shower or Bucket Bath',
    description: 'Save 30–60 litres of freshwater compared to a long shower.',
    frequency: 'daily',
    points: 15,
    category: 'Water',
  },
  {
    id: 'weekly-transit',
    title: 'Use Public Transit, Cycle, or Walk Twice',
    description: 'Replace at least two solo motorised trips this week.',
    frequency: 'weekly',
    points: 30,
    category: 'Transport',
  },
  {
    id: 'weekly-cloth-bag',
    title: 'Zero Plastic Bags on Grocery Runs',
    description: 'Bring cloth or jute bags for every market visit this week.',
    frequency: 'weekly',
    points: 25,
    category: 'Plastic',
  },
  {
    id: 'weekly-plant-meal',
    title: '3 Plant-Forward Meals This Week',
    description: 'Choose local, seasonal plant-based meals to lower food emissions.',
    frequency: 'weekly',
    points: 30,
    category: 'Food',
  },
  {
    id: '30d-compost',
    title: '30-Day Home Composting Habit',
    description: 'Compost kitchen wet waste consistently for 30 days.',
    frequency: '30-day',
    points: 100,
    category: 'Waste',
  },
  {
    id: '30d-no-single-use',
    title: '30-Day Single-Use Cutlery & Cup-Free',
    description: 'Say no to disposable cups, straws, and plastic cutlery for a month.',
    frequency: '30-day',
    points: 100,
    category: 'Plastic',
  },
];
