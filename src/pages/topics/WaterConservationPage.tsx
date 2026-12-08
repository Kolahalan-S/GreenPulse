import { useState } from 'react';
import { Droplets } from 'lucide-react';

export default function WaterConservationPage() {
  const [showerMinutes, setShowerMinutes] = useState(8);
  const [laundryLoads, setLaundryLoads] = useState(3);
  const [tapRunning, setTapRunning] = useState(true);

  // Educational estimates in litres/day
  const showerLitres = showerMinutes * 9; // ~9 L/min standard showerhead
  const laundryLitres = Math.round((laundryLoads * 60) / 7);
  const brushingLitres = tapRunning ? 12 : 2;
  const totalDaily = showerLitres + laundryLitres + brushingLitres + 45; // +45L cooking/drinking/cleaning

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <header>
        <span className="font-mono text-xs uppercase tracking-wider text-[#1D6F8A]">
          Topic 04 • Freshwater Systems
        </span>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#143628]">
          Water Conservation &amp; Management
        </h1>
        <p className="mt-3 text-lg text-[#143628]/80">
          Less than 1% of Earth’s water is accessible freshwater. Protecting groundwater aquifers
          and harvesting rainwater are essential for water security.
        </p>
      </header>

      {/* Interactive Water Usage Calculator */}
      <section className="rounded-3xl border border-[#D8E2DC] bg-[#F1EDE4] p-6 sm:p-8">
        <div className="flex items-center gap-2 text-[#1D6F8A] font-mono text-xs uppercase tracking-wider">
          <Droplets className="h-4 w-4" /> Interactive Water Usage Estimator
        </div>
        <h2 className="mt-2 font-editorial text-2xl font-semibold text-[#143628]">
          Estimate Your Daily Household Water Use
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-sm font-medium">
                <label htmlFor="shower">Daily Shower Duration</label>
                <span className="font-mono text-[#1D6F8A]">{showerMinutes} min</span>
              </div>
              <input
                id="shower"
                type="range"
                min={2}
                max={20}
                value={showerMinutes}
                onChange={(e) => setShowerMinutes(Number(e.target.value))}
                className="mt-2 w-full accent-[#1D6F8A]"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-medium">
                <label htmlFor="laundry">Washing Machine Loads / Week</label>
                <span className="font-mono text-[#1D6F8A]">{laundryLoads} loads</span>
              </div>
              <input
                id="laundry"
                type="range"
                min={1}
                max={10}
                value={laundryLoads}
                onChange={(e) => setLaundryLoads(Number(e.target.value))}
                className="mt-2 w-full accent-[#1D6F8A]"
              />
            </div>

            <label className="flex items-center gap-3 text-sm font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={tapRunning}
                onChange={(e) => setTapRunning(e.target.checked)}
                className="h-4 w-4 accent-[#1D6F8A]"
              />
              Leave tap running while brushing teeth
            </label>
          </div>

          <div className="rounded-2xl bg-[#143628] p-6 text-white flex flex-col justify-center">
            <span className="font-mono text-xs uppercase tracking-wider text-[#52B788]">
              Estimated Daily Usage
            </span>
            <div className="mt-2 font-mono text-4xl font-semibold">{totalDaily} Litres / day</div>
            <p className="mt-3 text-xs text-[#D8E2DC]/85">
              India’s urban benchmark (CPHEEO) is ~135 litres per person per day. Turning off the
              tap while brushing and shortening showers by 3 minutes saves ~37 litres/day.
            </p>
          </div>
        </div>
      </section>

      {/* Rainwater Harvesting */}
      <section className="rounded-3xl border border-[#D8E2DC] bg-[#FAF8F4] p-6 sm:p-8">
        <h2 className="font-editorial text-2xl font-semibold text-[#143628]">
          How Rooftop Rainwater Harvesting Works
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-4">
          {[
            ['1. Catchment', 'Clean rooftop collects monsoon rainfall.'],
            ['2. First-Flush', 'Diverter flushes initial roof dust & debris.'],
            ['3. Filtration', 'Sand, gravel & charcoal filter removes particulates.'],
            ['4. Storage / Recharge', 'Stored in sumps or directed to groundwater recharge pits.'],
          ].map(([step, desc]) => (
            <div key={step} className="rounded-2xl bg-[#F1EDE4] p-4 border border-[#D8E2DC]">
              <div className="font-mono text-xs font-semibold text-[#1D6F8A]">{step}</div>
              <p className="mt-1.5 text-sm text-[#143628]/80">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
