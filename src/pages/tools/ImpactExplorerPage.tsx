import { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { ENVIRONMENTAL_DATASETS } from '../../data/datasets';

export default function ImpactExplorerPage() {
  const [selectedId, setSelectedId] = useState(ENVIRONMENTAL_DATASETS[0].id);
  const dataset = ENVIRONMENTAL_DATASETS.find((d) => d.id === selectedId) ?? ENVIRONMENTAL_DATASETS[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-wider text-[#2D6A4F]">
          Verified Public Datasets
        </span>
        <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#143628]">
          Environmental Impact Explorer
        </h1>
        <p className="mt-3 text-[#143628]/80">
          Explore measured planetary trends from NASA, Our World in Data, OECD, and India’s
          Ministry of New &amp; Renewable Energy. Every chart displays its exact unit, scope, and
          source.
        </p>
      </div>

      {/* Dataset Selector */}
      <div className="mt-8 flex flex-wrap gap-2">
        {ENVIRONMENTAL_DATASETS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setSelectedId(d.id)}
            className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
              d.id === selectedId
                ? 'bg-[#143628] text-white'
                : 'bg-[#F1EDE4] text-[#143628] hover:bg-[#E5DFD2]'
            }`}
          >
            {d.title}
          </button>
        ))}
      </div>

      {/* Chart Card */}
      <div className="mt-6 rounded-3xl border border-[#D8E2DC] bg-[#FAF8F4] p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#143628]">
              {dataset.title}
            </h2>
            <p className="mt-1 text-sm text-[#143628]/75">{dataset.subtitle}</p>
          </div>
          <span className="shrink-0 rounded-lg bg-[#F1EDE4] px-3 py-1.5 font-mono text-xs text-[#143628] border border-[#D8E2DC]">
            Unit: {dataset.unit}
          </span>
        </div>

        <div className="mt-8 h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {dataset.chartType === 'bar' ? (
              <BarChart data={dataset.data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#D8E2DC" />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" fill={dataset.color} radius={[6, 6, 0, 0]} />
              </BarChart>
            ) : (
              <AreaChart data={dataset.data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#D8E2DC" />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={dataset.color}
                  fill={dataset.color}
                  fillOpacity={0.2}
                  strokeWidth={2.5}
                />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#D8E2DC] pt-5 text-xs text-[#143628]/80 sm:grid-cols-3">
          <div>
            <strong className="text-[#143628]">Source:</strong> {dataset.source}
          </div>
          <div>
            <strong className="text-[#143628]">Scope:</strong> {dataset.scope}
          </div>
          <div>
            <strong className="text-[#143628]">Period:</strong> {dataset.dateRange}
          </div>
        </div>
        <p className="mt-2 text-xs text-[#52796F]">{dataset.notes}</p>
      </div>
    </div>
  );
}
