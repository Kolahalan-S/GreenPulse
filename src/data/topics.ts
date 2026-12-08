export interface TopicMeta {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  category: string;
  readTime: string;
  accentColor: string;
  keyStat: {
    value: string;
    label: string;
    source: string;
  };
}

export const TOPICS: TopicMeta[] = [
  {
    id: 'climate-change',
    slug: '/explore/climate-change',
    title: 'Climate Change & Global Warming',
    shortTitle: 'Climate Change',
    tagline: 'Understanding the greenhouse effect, rising temperatures, and pathways to mitigation.',
    summary:
      'Explore how human-driven greenhouse gas emissions alter Earth’s energy balance, drive extreme weather, and what science says about limiting warming to 1.5°C.',
    category: 'Atmosphere & Energy',
    readTime: '8 min read',
    accentColor: '#C86D51',
    keyStat: {
      value: '+1.45°C',
      label: '2023 global mean temperature above pre-industrial (1850–1900) baseline',
      source: 'WMO State of the Global Climate, 2024',
    },
  },
  {
    id: 'plastic-pollution',
    slug: '/explore/plastic-pollution',
    title: 'Plastic Pollution & Ocean Conservation',
    shortTitle: 'Plastic & Oceans',
    tagline: 'From single-use plastics and microplastics to marine ecosystem protection.',
    summary:
      'Trace the lifecycle of synthetic polymers, understand how microplastics enter food webs, and discover practical alternatives to single-use plastics.',
    category: 'Oceans & Polymers',
    readTime: '7 min read',
    accentColor: '#1D6F8A',
    keyStat: {
      value: '~9%',
      label: 'Share of global plastic waste ever recycled; ~22% is mismanaged',
      source: 'OECD Global Plastics Outlook, 2022',
    },
  },
  {
    id: 'waste-segregation',
    slug: '/explore/waste-segregation',
    title: 'Waste Segregation & Recycling',
    shortTitle: 'Waste & Recycling',
    tagline: 'Wet, dry, and hazardous waste classification with Indian municipal guidance.',
    summary:
      'Learn how source segregation under India’s Solid Waste Management Rules (2016) enables composting, material recovery, and safe e-waste handling.',
    category: 'Circular Economy',
    readTime: '6 min read',
    accentColor: '#2D6A4F',
    keyStat: {
      value: '62M tonnes',
      label: 'Municipal solid waste generated annually in urban India (~50–55% biodegradable)',
      source: 'CPCB / MoEFCC India',
    },
  },
  {
    id: 'water-conservation',
    slug: '/explore/water-conservation',
    title: 'Water Conservation & Management',
    shortTitle: 'Water Conservation',
    tagline: 'Freshwater scarcity, groundwater depletion, and rainwater harvesting.',
    summary:
      'Understand why less than 1% of Earth’s water is accessible freshwater, how aquifers are stressed, and how household conservation and rainwater harvesting help.',
    category: 'Freshwater Systems',
    readTime: '7 min read',
    accentColor: '#1D6F8A',
    keyStat: {
      value: '< 1%',
      label: 'Of Earth’s total water is accessible freshwater in lakes, rivers, and shallow aquifers',
      source: 'UNEP / USGS Water Science',
    },
  },
  {
    id: 'biodiversity',
    slug: '/explore/biodiversity',
    title: 'Biodiversity & Wildlife Conservation',
    shortTitle: 'Biodiversity',
    tagline: 'Ecosystems, endangered species, habitat loss, and restoration success stories.',
    summary:
      'Discover how species interdependence sustains food security and climate resilience, and explore conservation wins from Project Tiger to community forests.',
    category: 'Ecosystems & Life',
    readTime: '8 min read',
    accentColor: '#40916C',
    keyStat: {
      value: '1M+',
      label: 'Plant and animal species estimated to be threatened with extinction',
      source: 'IPBES Global Assessment, 2019',
    },
  },
  {
    id: 'sustainable-living',
    slug: '/explore/sustainable-living',
    title: 'Sustainable Living & Everyday Habits',
    shortTitle: 'Sustainable Living',
    tagline: 'Practical choices in energy, food, transport, and mindful consumption.',
    summary:
      'Bridge the gap between awareness and daily action with evidence-based swaps for household energy, low-waste shopping, and plant-forward diets.',
    category: 'Daily Action',
    readTime: '6 min read',
    accentColor: '#2D6A4F',
    keyStat: {
      value: '~25–30%',
      label: 'Of global greenhouse gas emissions come from food systems',
      source: 'Our World in Data / Poore & Nemecek',
    },
  },
];
