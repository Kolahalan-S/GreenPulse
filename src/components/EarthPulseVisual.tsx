import { useState } from 'react';
import { Wind, Waves, Trees, Droplets } from 'lucide-react';

const LAYERS = [
  {
    id: 'atmosphere',
    label: 'Atmosphere',
    icon: Wind,
    metric: '421 ppm CO₂',
    detail: 'Global atmospheric CO₂ concentration (NOAA / NASA, 2024)',
    ringColor: '#C86D51',
  },
  {
    id: 'oceans',
    label: 'Oceans',
    icon: Waves,
    metric: '> 90% Heat',
    detail: 'Oceans absorb over 90% of excess planetary warming (IPCC AR6)',
    ringColor: '#1D6F8A',
  },
  {
    id: 'forests',
    label: 'Forests',
    icon: Trees,
    metric: '31% Land',
    detail: 'Forests cover ~31% of global land area and store ~662 Gt carbon (FAO)',
    ringColor: '#2D6A4F',
  },
  {
    id: 'freshwater',
    label: 'Freshwater',
    icon: Droplets,
    metric: '< 1% Usable',
    detail: 'Less than 1% of Earth’s water is accessible freshwater (USGS / UNEP)',
    ringColor: '#40916C',
  },
];

export default function EarthPulseVisual() {
  const [activeId, setActiveId] = useState('atmosphere');
  const active = LAYERS.find((l) => l.id === activeId) ?? LAYERS[0];

  return (
    <div className="relative rounded-3xl border border-[#D8E2DC] bg-[#F1EDE4] p-6 sm:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <span className="font-mono text-xs uppercase tracking-wider text-[#52796F]">
          Planetary Pulse • Interactive
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#143628]/10 px-2.5 py-1 text-xs font-medium text-[#143628]">
          <span className="h-2 w-2 rounded-full bg-[#2D6A4F] animate-pulse" />
          Live Indicators
        </span>
      </div>

      {/* Stylized Earth SVG */}
      <div className="relative mx-auto my-4 flex h-56 w-56 items-center justify-center">
        <svg viewBox="0 0 220 220" className="h-full w-full" aria-hidden="true">
          <circle
            cx="110"
            cy="110"
            r="96"
            fill="none"
            stroke={active.ringColor}
            strokeWidth="1.5"
            strokeDasharray="6 6"
            opacity="0.55"
          />
          <circle cx="110" cy="110" r="78" fill="#1D6F8A" />
          {/* Stylized Continents */}
          <path
            d="M72 68c12-10 30-14 42-6 8 6 18 4 26 12 8 8 4 22-4 28-10 8-8 20-18 26-12 6-22-4-32-12-12-10-22-36-14-48z"
            fill="#2D6A4F"
          />
          <path
            d="M126 122c10-4 22 2 28 12 4 8-2 20-12 24-12 4-22-6-22-18 0-8 2-16 6-18z"
            fill="#40916C"
          />
          <path
            d="M52 118c8-4 18 4 18 14 0 10-10 18-18 14-8-4-8-24 0-28z"
            fill="#52B788"
            opacity="0.85"
          />
          <circle
            cx="110"
            cy="110"
            r="78"
            fill="none"
            stroke="#FAF8F4"
            strokeWidth="2"
            opacity="0.3"
          />
        </svg>
      </div>

      <div className="mt-4 rounded-2xl bg-[#FAF8F4] p-4 border border-[#D8E2DC]">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-mono text-lg font-semibold text-[#143628]">{active.metric}</span>
          <span className="text-xs font-medium text-[#52796F]">{active.label}</span>
        </div>
        <p className="mt-1.5 text-sm text-[#143628]/80">{active.detail}</p>
      </div>

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {LAYERS.map((layer) => {
          const Icon = layer.icon;
          const isSelected = layer.id === activeId;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setActiveId(layer.id)}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                isSelected
                  ? 'bg-[#143628] text-white'
                  : 'bg-[#FAF8F4] text-[#143628]/80 hover:bg-[#E5DFD2]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {layer.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
