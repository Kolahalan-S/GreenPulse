import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TOPICS } from '../data/topics';

export default function ExplorePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-wider text-[#2D6A4F]">
          Environmental Issues
        </span>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#143628]">
          Explore Our Planet’s Challenges
        </h1>
        <p className="mt-3 text-lg text-[#143628]/80">
          Deep-dive into six interconnected environmental topics backed by IPCC, UNEP, NASA, and
          Indian regulatory data.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {TOPICS.map((topic) => (
          <Link
            key={topic.id}
            to={topic.slug}
            className="group flex flex-col justify-between rounded-2xl border border-[#D8E2DC] bg-[#FAF8F4] p-6 transition-all hover:-translate-y-0.5 hover:border-[#2D6A4F] hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#52796F]">
                <span className="font-medium uppercase tracking-wider">{topic.category}</span>
                <span>{topic.readTime}</span>
              </div>
              <h2 className="mt-3 font-editorial text-2xl font-semibold text-[#143628] group-hover:text-[#2D6A4F]">
                {topic.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#143628]/75">{topic.summary}</p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#D8E2DC] flex items-center justify-between">
              <div>
                <span className="font-mono text-sm font-semibold text-[#143628]">
                  {topic.keyStat.value}
                </span>
                <p className="text-[11px] text-[#52796F]">{topic.keyStat.source}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2D6A4F]">
                Read <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
