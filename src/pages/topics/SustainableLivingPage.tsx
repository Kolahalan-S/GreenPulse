import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

const SWAPS = [
  { from: 'Single-use plastic bags', to: 'Reusable cloth or jute bags', impact: 'Cuts plastic litter & microplastics' },
  { from: 'Incandescent / CFL bulbs', to: 'BEE 5-star LED bulbs', impact: 'Up to 75–80% less lighting electricity' },
  { from: 'Bottled drinking water', to: 'Stainless steel / copper bottle', impact: 'Avoids 150+ PET bottles/year per person' },
  { from: 'Short solo car trips', to: 'Walking, cycling, or metro/bus', impact: 'Cuts transport CO₂ by 60–90%' },
];

const CHECKLIST = [
  'Carry a reusable bottle and cloth bag when stepping out',
  'Switch off appliances at the plug to avoid standby power',
  'Plan meals to minimize household food waste',
  'Segregate wet and dry waste daily',
  'Choose local, seasonal produce where possible',
];

export default function SustainableLivingPage() {
  const [checked, setChecked] = useState<number[]>([]);

  const toggle = (idx: number) => {
    setChecked((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <header>
        <span className="font-mono text-xs uppercase tracking-wider text-[#2D6A4F]">
          Topic 06 • Daily Action
        </span>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#143628]">
          Sustainable Living &amp; Everyday Habits
        </h1>
        <p className="mt-3 text-lg text-[#143628]/80">
          Practical, high-impact swaps in energy, food, shopping, and mobility that anyone can
          adopt without perfectionism.
        </p>
      </header>

      <section>
        <h2 className="font-editorial text-2xl font-semibold text-[#143628] mb-5">
          Sustainable Alternatives Explorer
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SWAPS.map((s) => (
            <div key={s.from} className="rounded-2xl border border-[#D8E2DC] bg-[#FAF8F4] p-5">
              <div className="text-xs text-[#C86D51] line-through">{s.from}</div>
              <div className="mt-1 font-editorial text-lg font-semibold text-[#143628]">{s.to}</div>
              <div className="mt-2 text-xs font-medium text-[#2D6A4F]">{s.impact}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-[#D8E2DC] bg-[#F1EDE4] p-6 sm:p-8">
        <h2 className="font-editorial text-2xl font-semibold text-[#143628] mb-4">
          Personal Sustainability Checklist
        </h2>
        <div className="space-y-3">
          {CHECKLIST.map((item, idx) => {
            const done = checked.includes(idx);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggle(idx)}
                className="w-full flex items-center gap-3 rounded-xl bg-[#FAF8F4] p-4 border border-[#D8E2DC] text-left text-sm font-medium text-[#143628]"
              >
                {done ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2D6A4F]" />
                ) : (
                  <Circle className="h-5 w-5 shrink-0 text-[#52796F]" />
                )}
                <span className={done ? 'line-through text-[#52796F]' : ''}>{item}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
