import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  Gamepad2,
  Trophy,
  BarChart3,
  HelpCircle,
  CheckCircle2,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import EarthPulseVisual from '../components/EarthPulseVisual';
import { TOPICS } from '../data/topics';

const KEY_STATS = [
  {
    value: '+1.45°C',
    label: '2023 global mean temp above pre-industrial baseline',
    source: 'WMO (2024)',
  },
  {
    value: '~9%',
    label: 'Global plastic waste ever recycled',
    source: 'OECD (2022)',
  },
  {
    value: '62M t',
    label: 'Annual urban solid waste in India',
    source: 'CPCB India',
  },
  {
    value: '1M+',
    label: 'Species threatened with extinction',
    source: 'IPBES (2019)',
  },
];

const TOOLS = [
  {
    title: 'Carbon Footprint Calculator',
    desc: 'Estimate your household & travel emissions with transparent India/Global factors.',
    to: '/tools/carbon-calculator',
    icon: Calculator,
  },
  {
    title: 'Waste Segregation Game',
    desc: 'Sort Indian household waste into Wet, Dry, Hazardous & E-Waste bins.',
    to: '/tools/waste-game',
    icon: Gamepad2,
  },
  {
    title: 'Sustainability Challenge Tracker',
    desc: 'Track daily, weekly, and 30-day eco-habits locally in your browser.',
    to: '/tools/challenge-tracker',
    icon: Trophy,
  },
  {
    title: 'Environmental Impact Explorer',
    desc: 'Explore verified charts on temperature, CO₂, plastics, and renewables.',
    to: '/tools/impact-explorer',
    icon: BarChart3,
  },
  {
    title: 'Environmental Knowledge Quiz',
    desc: 'Test your understanding across 5 topics with instant explanations.',
    to: '/tools/quiz',
    icon: HelpCircle,
  },
];

export default function HomePage() {
  const [dailyDone, setDailyDone] = useState<boolean>(() => {
    return localStorage.getItem('gp_home_daily_challenge') === 'done';
  });

  const toggleDaily = () => {
    const next = !dailyDone;
    setDailyDone(next);
    localStorage.setItem('gp_home_daily_challenge', next ? 'done' : 'pending');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8E2DC] bg-[#F1EDE4] px-3.5 py-1.5 text-xs font-medium text-[#2D6A4F]">
              <Sparkles className="h-3.5 w-3.5" />
              Science-Backed Environmental Education
            </div>
            <h1 className="mt-6 font-editorial text-4xl font-semibold tracking-tight text-[#143628] sm:text-5xl lg:text-6xl leading-[1.1]">
              Understand the planet.{' '}
              <span className="text-[#2D6A4F]">Take meaningful action.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#143628]/80">
              GreenPulse transforms environmental awareness from passive reading into interactive
              learning. Explore verified climate science, master Indian waste segregation, calculate
              your footprint, and build lasting sustainable habits.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-xl bg-[#143628] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2D6A4F]"
              >
                Explore Our Planet
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/tools"
                className="inline-flex items-center gap-2 rounded-xl border border-[#143628]/25 bg-[#FAF8F4] px-6 py-3.5 text-sm font-semibold text-[#143628] transition-colors hover:bg-[#F1EDE4]"
              >
                Try Interactive Tools
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EarthPulseVisual />
          </div>
        </div>
      </section>

      {/* Verified Environmental Statistics */}
      <section className="border-y border-[#D8E2DC] bg-[#F1EDE4]/70">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {KEY_STATS.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-[#FAF8F4] p-5 border border-[#D8E2DC]">
                <div className="font-mono text-2xl font-semibold text-[#143628]">{stat.value}</div>
                <p className="mt-1.5 text-sm text-[#143628]/80">{stat.label}</p>
                <p className="mt-2 font-mono text-[11px] text-[#52796F]">Source: {stat.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Environmental Issues */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#2D6A4F]">
              Core Curriculum
            </span>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#143628]">
              Six Pillars of Environmental Literacy
            </h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2D6A4F] hover:text-[#143628]"
          >
            View all topics <ArrowRight className="h-4 w-4" />
          </Link>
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
                <h3 className="mt-3 font-editorial text-xl font-semibold text-[#143628] group-hover:text-[#2D6A4F]">
                  {topic.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#143628]/75">{topic.summary}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#D8E2DC] flex items-center justify-between">
                <span className="font-mono text-xs font-medium text-[#143628]">
                  {topic.keyStat.value}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2D6A4F]">
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Interactive Tools Showcase */}
      <section className="bg-[#143628] text-[#FAF8F4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-wider text-[#52B788]">
              Hands-On Learning
            </span>
            <h2 className="mt-2 font-editorial text-3xl font-semibold">
              Interactive Tools &amp; Calculators
            </h2>
            <p className="mt-3 text-[#D8E2DC]/85">
              Move beyond theory. Measure your impact, practice waste sorting, and explore real
              environmental datasets.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.to}
                  to={tool.to}
                  className="group rounded-2xl border border-[#2D6A4F]/60 bg-[#1B4332]/70 p-6 transition-colors hover:bg-[#2D6A4F]/50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2D6A4F] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-editorial text-lg font-semibold text-white">
                    {tool.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#D8E2DC]/80">{tool.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#52B788]">
                    Launch tool <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Daily Challenge & Learning CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#D8E2DC] bg-[#F1EDE4] p-8">
            <span className="font-mono text-xs uppercase tracking-wider text-[#2D6A4F]">
              Today’s Micro-Action
            </span>
            <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#143628]">
              Daily Sustainability Challenge
            </h3>
            <p className="mt-3 text-[#143628]/80">
              <strong>Carry a reusable water bottle</strong> and avoid buying single-use plastic
              bottles today. Small daily habits compound into measurable waste reduction.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={toggleDaily}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
                  dailyDone
                    ? 'bg-[#2D6A4F] text-white'
                    : 'bg-[#143628] text-white hover:bg-[#2D6A4F]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {dailyDone ? 'Completed Today!' : 'Mark as Done'}
              </button>
              <Link
                to="/tools/challenge-tracker"
                className="text-sm font-semibold text-[#2D6A4F] hover:underline"
              >
                Open Full Challenge Tracker →
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-[#D8E2DC] bg-[#FAF8F4] p-8 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#1D6F8A]">
                Structured Curriculum
              </span>
              <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#143628]">
                New to Sustainability? Start a Learning Path
              </h3>
              <p className="mt-3 text-[#143628]/80">
                Follow our bite-sized, visual learning paths covering climate science, plastic
                pollution, waste segregation, and everyday eco-living.
              </p>
            </div>
            <div className="mt-6">
              <Link
                to="/learn"
                className="inline-flex items-center gap-2 rounded-xl border border-[#143628] px-5 py-2.5 text-sm font-semibold text-[#143628] hover:bg-[#143628] hover:text-white transition-colors"
              >
                <BookOpen className="h-4 w-4" />
                Browse Learning Paths
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
