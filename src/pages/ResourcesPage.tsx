import { RESOURCES } from '../data/resources';
import { ExternalLink } from 'lucide-react';

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-wider text-[#2D6A4F]">
          Credible References
        </span>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#143628]">
          Verified Environmental Resources
        </h1>
        <p className="mt-3 text-lg text-[#143628]/80">
          Explore official Indian and international institutions, open datasets, and scientific
          assessments used across GreenPulse.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        {RESOURCES.map((r) => (
          <a
            key={r.name}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-[#D8E2DC] bg-[#FAF8F4] p-6 transition-all hover:border-[#2D6A4F] hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#52796F]">
                {r.category}
              </span>
              <ExternalLink className="h-4 w-4 text-[#52796F] group-hover:text-[#2D6A4F]" />
            </div>
            <h2 className="mt-2 font-editorial text-xl font-semibold text-[#143628] group-hover:text-[#2D6A4F]">
              {r.name}
            </h2>
            <p className="mt-2 text-sm text-[#143628]/75">{r.description}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
