import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';

const PATHS = [
  {
    title: 'Understanding Climate Change',
    level: 'Beginner • 3 Lessons',
    lessons: ['The Greenhouse Effect', 'Reading Temperature & CO₂ Trends', 'Mitigation vs. Adaptation'],
    to: '/explore/climate-change',
  },
  {
    title: 'Understanding Plastic Pollution',
    level: 'Beginner • 3 Lessons',
    lessons: ['From Fossil Fuels to Packaging', 'Microplastics in Marine Food Webs', 'Reusable Alternatives'],
    to: '/explore/plastic-pollution',
  },
  {
    title: 'Learning Waste Segregation (India)',
    level: 'Practical • 3 Lessons',
    lessons: ['Wet vs. Dry Waste', 'Domestic Hazardous & E-Waste', 'Home Composting Basics'],
    to: '/explore/waste-segregation',
  },
  {
    title: 'Introduction to Biodiversity',
    level: 'Beginner • 3 Lessons',
    lessons: ['Ecosystem Interdependence', 'Endangered Indian Species', 'Restoration Success Stories'],
    to: '/explore/biodiversity',
  },
  {
    title: 'Sustainable Living for Beginners',
    level: 'Action • 3 Lessons',
    lessons: ['Energy & Water Efficiency', 'Mindful Consumption', 'Building 30-Day Eco-Habits'],
    to: '/explore/sustainable-living',
  },
];

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-wider text-[#2D6A4F]">
          Structured Curriculum
        </span>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#143628]">
          Learning Paths
        </h1>
        <p className="mt-3 text-lg text-[#143628]/80">
          Step-by-step educational journeys designed for students and curious learners.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {PATHS.map((p) => (
          <div key={p.title} className="rounded-2xl border border-[#D8E2DC] bg-[#FAF8F4] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-[#52796F]">
                <BookOpen className="h-4 w-4 text-[#2D6A4F]" />
                {p.level}
              </div>
              <h2 className="mt-3 font-editorial text-2xl font-semibold text-[#143628]">{p.title}</h2>
              <ul className="mt-4 space-y-2 text-sm text-[#143628]/80">
                {p.lessons.map((l, i) => (
                  <li key={l} className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#2D6A4F]">0{i + 1}.</span>
                    {l}
                  </li>
                ))}
              </ul>
            </div>
            <Link
              to={p.to}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2D6A4F] hover:text-[#143628]"
            >
              Start Learning Path <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
