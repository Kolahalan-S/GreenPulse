import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const DECOMPOSITION = [
  { item: 'Paper Towel / Fruit Peel', time: '2 – 6 weeks', note: 'Biodegradable in compost' },
  { item: 'Cotton Cloth', time: '1 – 5 months', note: 'Natural cellulose fibre' },
  { item: 'Plastic Grocery Bag (LDPE)', time: '10 – 20+ years', note: 'Fragments into microplastics' },
  { item: 'PET Water Bottle', time: '~450 years', note: 'Photodegrades, never truly disappears' },
  { item: 'Fishing Line / Monofilament', time: '~600 years', note: 'Major marine entanglement hazard' },
];

export default function PlasticPollutionPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <header>
        <span className="font-mono text-xs uppercase tracking-wider text-[#1D6F8A]">
          Topic 02 • Oceans &amp; Polymers
        </span>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#143628]">
          Plastic Pollution &amp; Ocean Conservation
        </h1>
        <p className="mt-3 text-lg text-[#143628]/80">
          Why synthetic plastics persist for centuries, how microplastics enter marine food webs,
          and practical alternatives to single-use items.
        </p>
      </header>

      <section className="rounded-3xl border border-[#D8E2DC] bg-[#F1EDE4] p-6 sm:p-8">
        <h2 className="font-editorial text-2xl font-semibold text-[#143628]">
          Plastic Lifecycle &amp; Marine Impact
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
          {[
            ['1. Extraction', '99% of plastics are made from fossil fuels (oil & gas).'],
            ['2. Single-Use', 'Packaging accounts for ~40% of global plastic demand.'],
            ['3. Leakage', '~22% of plastic waste is mismanaged, entering rivers & oceans.'],
            ['4. Microplastics', 'UV light & waves break plastic into <5 mm particles ingested by marine life.'],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-2xl bg-[#FAF8F4] p-4 border border-[#D8E2DC]">
              <div className="font-mono text-xs font-semibold text-[#1D6F8A]">{title}</div>
              <p className="mt-1.5 text-sm text-[#143628]/80">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-[#D8E2DC] bg-[#FAF8F4] p-6 sm:p-8">
        <h2 className="font-editorial text-2xl font-semibold text-[#143628] mb-4">
          Estimated Decomposition Timeline
        </h2>
        <p className="text-xs text-[#52796F] mb-5">
          Note: Estimates vary by sunlight, temperature, and oxygen availability (UNEP / NOAA Marine Debris).
        </p>
        <div className="space-y-3">
          {DECOMPOSITION.map((d) => (
            <div
              key={d.item}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-[#D8E2DC] bg-white p-4"
            >
              <div>
                <div className="font-semibold text-sm text-[#143628]">{d.item}</div>
                <div className="text-xs text-[#52796F]">{d.note}</div>
              </div>
              <span className="font-mono text-xs font-semibold text-[#1D6F8A] bg-[#F1EDE4] px-3 py-1.5 rounded-lg self-start sm:self-auto">
                {d.time}
              </span>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-4">
        <Link
          to="/tools/waste-game"
          className="inline-flex items-center gap-2 rounded-xl bg-[#143628] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2D6A4F]"
        >
          Practice Waste Sorting <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
