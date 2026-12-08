export type WasteCategory = 'wet' | 'dry' | 'hazardous' | 'ewaste';

export interface WasteItem {
  id: string;
  name: string;
  emoji: string;
  category: WasteCategory;
  explanation: string;
  indianContext: string;
}

export const WASTE_CATEGORIES: {
  id: WasteCategory;
  label: string;
  binColor: string;
  badgeClass: string;
  description: string;
}[] = [
  {
    id: 'wet',
    label: 'Wet / Biodegradable',
    binColor: 'Green Bin',
    badgeClass: 'bg-[#2D6A4F] text-white',
    description: 'Kitchen scraps, food leftovers, garden trimmings — ideal for composting.',
  },
  {
    id: 'dry',
    label: 'Dry / Recyclable',
    binColor: 'Blue Bin',
    badgeClass: 'bg-[#1D6F8A] text-white',
    description: 'Clean paper, cardboard, plastics, glass, and metal containers.',
  },
  {
    id: 'hazardous',
    label: 'Domestic Hazardous',
    binColor: 'Red / Black Bin',
    badgeClass: 'bg-[#C86D51] text-white',
    description: 'Expired medicines, sanitary waste, paint, batteries, and chemical cleaners.',
  },
  {
    id: 'ewaste',
    label: 'E-Waste',
    binColor: 'Authorized E-Waste Drop',
    badgeClass: 'bg-[#143628] text-white',
    description: 'Old chargers, phones, CFLs, circuit boards — must go to certified recyclers.',
  },
];

export const WASTE_ITEMS: WasteItem[] = [
  {
    id: 'banana-peel',
    name: 'Banana Peels & Vegetable Scraps',
    emoji: '🍌',
    category: 'wet',
    explanation: 'Organic kitchen waste decomposes naturally and can be turned into nutrient-rich compost.',
    indianContext: 'Under SWM Rules 2016, wet waste goes into the Green Bin for composting or biomethanation.',
  },
  {
    id: 'milk-pouch',
    name: 'Rinsed Plastic Milk Pouch',
    emoji: '🥛',
    category: 'dry',
    explanation: 'Clean LDPE plastic pouches are recyclable dry waste once rinsed and dried.',
    indianContext: 'Rinse & dry before placing in the Blue Bin so it does not contaminate paper or cardboard.',
  },
  {
    id: 'old-charger',
    name: 'Broken Phone Charger & Cables',
    emoji: '🔌',
    category: 'ewaste',
    explanation: 'Cables and adapters contain copper and flame retardants that require specialized e-waste recovery.',
    indianContext: 'Never mix with regular dry waste; hand over to an authorized CPCB e-waste collection center.',
  },
  {
    id: 'expired-syrup',
    name: 'Expired Cough Syrup Bottle',
    emoji: '💊',
    category: 'hazardous',
    explanation: 'Pharmaceuticals can leach into groundwater or harm sanitation workers if mixed with general trash.',
    indianContext: 'Classified as Domestic Hazardous Waste (Red/Black stream) under SWM Rules 2016.',
  },
  {
    id: 'tea-leaves',
    name: 'Used Tea Leaves & Coffee Grounds',
    emoji: '🫖',
    category: 'wet',
    explanation: 'Spent tea leaves are nitrogen-rich organic matter ideal for home composting.',
    indianContext: 'Remove any synthetic tea-bag staples or plastic mesh before composting.',
  },
  {
    id: 'cardboard-box',
    name: 'Flattened Delivery Cardboard Box',
    emoji: '📦',
    category: 'dry',
    explanation: 'Dry, unsoiled cardboard is high-value recyclable fibre.',
    indianContext: 'Flatten boxes to save space in the Blue Bin or sell to local kabadiwala/recyclers.',
  },
  {
    id: 'aa-battery',
    name: 'Used AA Alkaline / Lithium Batteries',
    emoji: '🔋',
    category: 'hazardous',
    explanation: 'Batteries contain heavy metals and corrosive electrolytes that can leak or catch fire in landfills.',
    indianContext: 'Store separately in a dry container and drop at hazardous/e-waste collection points.',
  },
  {
    id: 'pizza-box-greasy',
    name: 'Soiled Food-Stained Paper Napkins',
    emoji: '🧻',
    category: 'wet',
    explanation: 'Food-soiled paper cannot be recycled into new paper, but uncoated paper can be composted.',
    indianContext: 'Keep greasy paper out of the Blue Bin; compost it with wet waste.',
  },
  {
    id: 'glass-jar',
    name: 'Clean Glass Pickle Jar',
    emoji: '🫙',
    category: 'dry',
    explanation: 'Glass is 100% endlessly recyclable without loss of quality.',
    indianContext: 'Rinse the jar and place it in the Blue Bin or reuse it for kitchen storage.',
  },
  {
    id: 'cfl-bulb',
    name: 'Fused CFL / Tube Light',
    emoji: '💡',
    category: 'ewaste',
    explanation: 'CFLs contain small amounts of mercury vapor and electronic ballasts.',
    indianContext: 'Wrap carefully to prevent breakage and hand over to an authorized e-waste recycler.',
  },
];
