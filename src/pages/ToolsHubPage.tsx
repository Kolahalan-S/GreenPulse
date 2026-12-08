import { Link } from 'react-router-dom';
import { Calculator, Gamepad2, Trophy, BarChart3, HelpCircle, ArrowRight } from 'lucide-react';

const TOOLS = [
  {
    title: 'Carbon Footprint Calculator',
    desc: 'Estimate monthly & annual emissions from electricity, transport, cooking fuel, and diet with transparent assumptions.',
    to: '/tools/carbon-calculator',
    icon: Calculator,
    tag: 'Calculator',
  },
  {
    title: 'Waste Segregation Game',
    desc: 'Practice sorting Indian household waste into Wet, Dry, Domestic Hazardous, and E-Waste streams.',
    to: '/tools/waste-game',
    icon: Gamepad2,
    tag: 'Interactive Game',
  },
  {
    title: 'Sustainability Challenge Tracker',
    desc: 'Commit to daily, weekly, and 30-day eco-habits with local browser persistence and badges.',
    to: '/tools/challenge-tracker',
    icon: Trophy,
    tag: 'Habit Tracker',
  },
  {
    title: 'Environmental Impact Explorer',
    desc: 'Interactive charts of global temperature anomalies, CO₂ emissions, plastic production, and India renewables.',
    to: '/tools/impact-explorer',
    icon: BarChart3,
    tag: 'Data Explorer',
  },
  {
    title: 'Environmental Knowledge Quiz',
    desc: 'Test your knowledge across 5 environmental topics with instant scientific explanations.',
    to: '/tools/quiz',
    icon: HelpCircle,
    tag: 'Quiz',
  },
];

export default function ToolsHubPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-wider text-[#2D6A4F]">
          Interactive Tools
        </span>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#143628]">
          Measure, Practice &amp; Explore
        </h1>
        <p className="mt-3 text-lg text-[#143628]/80">
          Functional educational tools designed to turn environmental science into everyday action.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.to}
              to={tool.to}
              className="group flex flex-col justify-between rounded-2xl border border-[#D8E2DC] bg-[#FAF8F4] p-6 transition-all hover:-translate-y-0.5 hover:border-[#2D6A4F] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#143628] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#52796F]">
                    {tool.tag}
                  </span>
                </div>
                <h2 className="mt-4 font-editorial text-xl font-semibold text-[#143628] group-hover:text-[#2D6A4F]">
                  {tool.title}
                </h2>
                <p className="mt-2 text-sm text-[#143628]/75">{tool.desc}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-[#2D6A4F]">
                Open Tool <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
