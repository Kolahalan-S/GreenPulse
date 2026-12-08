export interface DatasetSeries {
  id: string;
  title: string;
  subtitle: string;
  unit: string;
  scope: string;
  source: string;
  dateRange: string;
  notes: string;
  data: { label: string; value: number; secondary?: number }[];
  chartType: 'line' | 'area' | 'bar';
  color: string;
}

export const ENVIRONMENTAL_DATASETS: DatasetSeries[] = [
  {
    id: 'global-temp',
    title: 'Global Mean Temperature Anomaly',
    subtitle: 'Annual global surface temperature anomaly relative to 1951–1980 baseline',
    unit: '°C anomaly',
    scope: 'Global',
    source: 'NASA GISS Surface Temperature Analysis (GISTEMP v4)',
    dateRange: '1880–2023 (decadal/key milestones)',
    notes: 'Positive values indicate warmer than the 1951–1980 average. 2023 was the warmest year on instrumental record.',
    chartType: 'area',
    color: '#C86D51',
    data: [
      { label: '1880', value: -0.17 },
      { label: '1900', value: -0.08 },
      { label: '1920', value: -0.27 },
      { label: '1940', value: 0.12 },
      { label: '1960', value: -0.03 },
      { label: '1980', value: 0.26 },
      { label: '1990', value: 0.45 },
      { label: '2000', value: 0.39 },
      { label: '2010', value: 0.72 },
      { label: '2015', value: 0.90 },
      { label: '2020', value: 1.01 },
      { label: '2023', value: 1.17 },
    ],
  },
  {
    id: 'global-co2',
    title: 'Global Fossil CO₂ Emissions',
    subtitle: 'Annual carbon dioxide emissions from fossil fuels and industry (excluding land-use change)',
    unit: 'Billion tonnes (Gt CO₂)',
    scope: 'Global',
    source: 'Global Carbon Budget / Our World in Data (2023)',
    dateRange: '1950–2023',
    notes: 'Emissions dipped briefly in 2020 due to COVID-19 lockdowns before rebounding to record highs in 2022–2023.',
    chartType: 'bar',
    color: '#143628',
    data: [
      { label: '1950', value: 6.0 },
      { label: '1960', value: 9.4 },
      { label: '1970', value: 14.9 },
      { label: '1980', value: 19.5 },
      { label: '1990', value: 22.7 },
      { label: '2000', value: 25.5 },
      { label: '2010', value: 33.4 },
      { label: '2015', value: 35.5 },
      { label: '2020', value: 35.0 },
      { label: '2023', value: 37.4 },
    ],
  },
  {
    id: 'plastic-production',
    title: 'Global Annual Plastic Production',
    subtitle: 'Primary plastic production worldwide',
    unit: 'Million tonnes (Mt)',
    scope: 'Global',
    source: 'Geyer et al. (2017) & OECD Global Plastics Outlook (2022)',
    dateRange: '1950–2019',
    notes: 'Half of all plastics ever manufactured have been made in the last ~20 years.',
    chartType: 'area',
    color: '#1D6F8A',
    data: [
      { label: '1950', value: 2 },
      { label: '1960', value: 8 },
      { label: '1970', value: 35 },
      { label: '1980', value: 70 },
      { label: '1990', value: 120 },
      { label: '2000', value: 213 },
      { label: '2010', value: 313 },
      { label: '2015', value: 381 },
      { label: '2019', value: 460 },
    ],
  },
  {
    id: 'india-renewables',
    title: 'India Installed Renewable Capacity (incl. Large Hydro)',
    subtitle: 'Growth of non-fossil fuel power generation capacity in India',
    unit: 'Gigawatts (GW)',
    scope: 'India',
    source: 'Ministry of New and Renewable Energy (MNRE) / CEA India',
    dateRange: '2014–2024',
    notes: 'Includes solar, wind, bio-power, small hydro, and large hydro. Solar capacity expanded over 25x in this decade.',
    chartType: 'bar',
    color: '#2D6A4F',
    data: [
      { label: '2014', value: 76 },
      { label: '2016', value: 89 },
      { label: '2018', value: 114 },
      { label: '2020', value: 136 },
      { label: '2022', value: 167 },
      { label: '2024', value: 195 },
    ],
  },
];
