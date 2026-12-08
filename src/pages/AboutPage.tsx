import { HeartHandshake, Globe, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <header className="max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-wider text-[#2D6A4F]">
          About GreenPulse
        </span>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#143628]">
          Understand the Planet. Create Change.
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#143628]/80">
          GreenPulse is an interactive environmental education platform built to make climate
          science, waste management, and sustainable living accessible, practical, and
          action-oriented for students and the public.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[#D8E2DC] bg-[#FAF8F4] p-6">
          <Globe className="h-6 w-6 text-[#2D6A4F]" />
          <h2 className="mt-4 font-editorial text-xl font-semibold text-[#143628]">Our Mission</h2>
          <p className="mt-2 text-sm text-[#143628]/80">
            Transform passive environmental reading into interactive, science-backed learning and
            measurable daily habits.
          </p>
        </div>

        <div className="rounded-2xl border border-[#D8E2DC] bg-[#FAF8F4] p-6">
          <HeartHandshake className="h-6 w-6 text-[#C86D51]" />
          <h2 className="mt-4 font-editorial text-xl font-semibold text-[#143628]">
            Youth Red Cross Connection
          </h2>
          <p className="mt-2 text-sm text-[#143628]/80">
            Inspired by Youth Red Cross principles of humanitarian service, community resilience,
            and environmental stewardship on college campuses.
          </p>
        </div>

        <div className="rounded-2xl border border-[#D8E2DC] bg-[#FAF8F4] p-6">
          <ShieldCheck className="h-6 w-6 text-[#1D6F8A]" />
          <h2 className="mt-4 font-editorial text-xl font-semibold text-[#143628]">
            Scientific Integrity
          </h2>
          <p className="mt-2 text-sm text-[#143628]/80">
            Every statistic cites recognized institutions (IPCC, WMO, NASA, UNEP, MoEFCC, CPCB), and
            calculators transparently state their assumptions.
          </p>
        </div>
      </section>
    </div>
  );
}
