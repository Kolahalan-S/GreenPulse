import { Link } from 'react-router-dom';
import { WASTE_CATEGORIES } from '../../data/wasteItems';
import { ArrowRight, Info } from 'lucide-react';

export default function WasteSegregationPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <header>
        <span className="font-mono text-xs uppercase tracking-wider text-[#2D6A4F]">
          Topic 03 • Circular Economy &amp; Indian SWM Rules 2016
        </span>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#143628]">
          Waste Segregation &amp; Recycling
        </h1>
        <p className="mt-3 text-lg text-[#143628]/80">
          Source segregation is the foundation of effective recycling and composting. Learn how
          India’s Solid Waste Management Rules (2016) classify household waste.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {WASTE_CATEGORIES.map((cat) => (
          <div key={cat.id} className="rounded-2xl border border-[#D8E2DC] bg-[#FAF8F4] p-6">
            <span className={`inline-block rounded-lg px-3 py-1 text-xs font-semibold ${cat.badgeClass}`}>
              {cat.binColor}
            </span>
            <h2 className="mt-3 font-editorial text-xl font-semibold text-[#143628]">{cat.label}</h2>
            <p className="mt-2 text-sm text-[#143628]/80">{cat.description}</p>
          </div>
        ))}
      </section>

      <section className="rounded-3xl border border-[#D8E2DC] bg-[#F1EDE4] p-6 sm:p-8">
        <div className="flex items-center gap-2 font-semibold text-[#143628]">
          <Info className="h-5 w-5 text-[#2D6A4F]" />
          Local Municipal Variations in India
        </div>
        <p className="mt-2 text-sm text-[#143628]/80 leading-relaxed">
          While the core <strong>Green (Wet)</strong> and <strong>Blue (Dry)</strong> two-bin
          system is standard nationwide, cities like Indore, Bengaluru, and Pune may use additional
          streams (e.g., separate sanitary/reject bags or dedicated e-waste collection drives).
          Always check your local Urban Local Body (ULB) schedule.
        </p>
      </section>

      <div className="flex flex-wrap gap-4">
        <Link
          to="/tools/waste-game"
          className="inline-flex items-center gap-2 rounded-xl bg-[#143628] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2D6A4F]"
        >
          Play Waste Segregation Game <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
