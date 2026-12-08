import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { ENVIRONMENTAL_DATASETS } from '../../data/datasets';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';

const MYTHS = [
  {
    myth: '“Climate has always changed naturally, so current warming is just a natural cycle.”',
    fact: 'While Earth’s climate has shifted over millennia, the current rate of warming (~1.45°C above 1850–1900) is unprecedented in 2,000+ years and is driven by human greenhouse gas emissions (IPCC AR6).',
  },
  {
    myth: '“Cold winter days disprove global warming.”',
    fact: 'Weather is short-term local conditions; climate is long-term global averages. A warming planet still experiences cold snaps, while extreme heatwaves become far more frequent.',
  },
];

export default function ClimateChangePage() {
  const [ghgLevel, setGhgLevel] = useState<'low' | 'current' | 'high'>('current');
  const tempDataset = ENVIRONMENTAL_DATASETS[0];

  const ghgInfo = {
    low: {
      label: 'Natural Baseline (~280 ppm CO₂)',
      desc: 'Pre-industrial greenhouse gases kept Earth’s average temperature at a habitable ~14°C instead of -18°C.',
    },
    current: {
      label: 'Current (~421 ppm CO₂)',
      desc: 'Burning fossil fuels has raised CO₂ by ~50% since 1750, trapping extra outgoing infrared heat.',
    },
    high: {
      label: 'Unmitigated High Emissions',
      desc: 'Continued high emissions risk >2.7°C–3.2°C warming this century, intensifying heatwaves and sea-level rise.',
    },
  }[ghgLevel];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <header>
        <span className="font-mono text-xs uppercase tracking-wider text-[#C86D51]">
          Topic 01 • Atmosphere &amp; Energy
        </span>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#143628]">
          Climate Change &amp; Global Warming
        </h1>
        <p className="mt-3 text-lg text-[#143628]/80">
          How greenhouse gases alter Earth’s energy balance, what the instrumental temperature record
          shows, and how mitigation &amp; adaptation work.
        </p>
      </header>

      {/* Interactive Greenhouse Effect */}
      <section className="rounded-3xl border border-[#D8E2DC] bg-[#F1EDE4] p-6 sm:p-8">
        <h2 className="font-editorial text-2xl font-semibold text-[#143628]">
          Interactive Greenhouse Effect Explorer
        </h2>
        <p className="mt-2 text-sm text-[#143628]/80">
          Sunlight warms Earth’s surface, which radiates infrared heat back toward space. Greenhouse
          gases (CO₂, CH₄, N₂O) absorb and re-emit part of that heat.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {(['low', 'current', 'high'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setGhgLevel(lvl)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold capitalize ${
                ghgLevel === lvl
                  ? 'bg-[#143628] text-white'
                  : 'bg-[#FAF8F4] text-[#143628] border border-[#D8E2DC]'
              }`}
            >
              {lvl === 'low' ? 'Pre-Industrial' : lvl === 'current' ? 'Current (421 ppm)' : 'High Emissions'}
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-2xl bg-[#FAF8F4] p-5 border border-[#D8E2DC]">
          <div className="font-mono text-sm font-semibold text-[#143628]">{ghgInfo.label}</div>
          <p className="mt-1 text-sm text-[#143628]/80">{ghgInfo.desc}</p>
        </div>
      </section>

      {/* Temperature Chart */}
      <section className="rounded-3xl border border-[#D8E2DC] bg-[#FAF8F4] p-6 sm:p-8">
        <h2 className="font-editorial text-2xl font-semibold text-[#143628]">
          {tempDataset.title}
        </h2>
        <p className="mt-1 text-xs text-[#52796F]">
          Source: {tempDataset.source} • Unit: {tempDataset.unit}
        </p>
        <div className="mt-6 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={tempDataset.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#D8E2DC" />
              <XAxis dataKey="label" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#C86D51"
                fill="#C86D51"
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Myth vs Fact */}
      <section>
        <h2 className="font-editorial text-2xl font-semibold text-[#143628] mb-4">
          Myth vs. Fact
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {MYTHS.map((m) => (
            <div key={m.myth} className="rounded-2xl border border-[#D8E2DC] bg-[#FAF8F4] p-6 space-y-3">
              <div className="flex items-start gap-2 text-sm font-medium text-[#C86D51]">
                <XCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <span>{m.myth}</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-[#143628]/85">
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-[#2D6A4F]" />
                <span>{m.fact}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-4 pt-4">
        <Link
          to="/tools/carbon-calculator"
          className="inline-flex items-center gap-2 rounded-xl bg-[#143628] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2D6A4F]"
        >
          Calculate Your Carbon Footprint <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/tools/quiz"
          className="inline-flex items-center gap-2 rounded-xl border border-[#143628] px-5 py-3 text-sm font-semibold text-[#143628] hover:bg-[#F1EDE4]"
        >
          Take Climate Quiz
        </Link>
      </div>
    </div>
  );
}
