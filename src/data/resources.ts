export interface ResourceEntry {
  name: string;
  category: 'Indian Government' | 'International Organization' | 'Open Dataset' | 'Report & Guide';
  description: string;
  url: string;
}

export const RESOURCES: ResourceEntry[] = [
  {
    name: 'Ministry of Environment, Forest and Climate Change (MoEFCC)',
    category: 'Indian Government',
    description: 'Official Indian ministry overseeing environmental policy, Solid Waste Management Rules, and climate action.',
    url: 'https://moef.gov.in/',
  },
  {
    name: 'Central Pollution Control Board (CPCB)',
    category: 'Indian Government',
    description: 'National air quality, water quality, plastic waste, and e-waste regulatory guidelines in India.',
    url: 'https://cpcb.nic.in/',
  },
  {
    name: 'Mission LiFE (Lifestyle for Environment)',
    category: 'Indian Government',
    description: 'India-led global mass movement nudging individuals and communities toward mindful, sustainable consumption.',
    url: 'https://missionlife-moefcc.nic.in/',
  },
  {
    name: 'Intergovernmental Panel on Climate Change (IPCC)',
    category: 'International Organization',
    description: 'UN body assessing the science related to climate change, impacts, and mitigation pathways.',
    url: 'https://www.ipcc.ch/',
  },
  {
    name: 'United Nations Environment Programme (UNEP)',
    category: 'International Organization',
    description: 'Global authority setting the environmental agenda on plastics, biodiversity, and sustainable development.',
    url: 'https://www.unep.org/',
  },
  {
    name: 'Our World in Data — CO₂ & Energy',
    category: 'Open Dataset',
    description: 'Open-access, peer-reviewed visualizations and datasets on global emissions, energy, and land use.',
    url: 'https://ourworldindata.org/co2-and-greenhouse-gas-emissions',
  },
  {
    name: 'NASA Global Climate Change',
    category: 'Open Dataset',
    description: 'Vital signs of the planet: global temperature, sea level, Arctic sea ice, and carbon dioxide measurements.',
    url: 'https://climate.nasa.gov/',
  },
  {
    name: 'WMO State of the Global Climate',
    category: 'Report & Guide',
    description: 'Annual authoritative report on global climate indicators, extreme weather, and socio-economic impacts.',
    url: 'https://wmo.int/publication-series/state-of-global-climate',
  },
];
