import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const GUIDES = [
  {
    title: 'Reduce Household Waste',
    steps: [
      'Keep two clearly labelled bins: Green (Wet) and Blue (Dry).',
      'Compost kitchen peels in a terracotta pot or aerobic bin.',
      'Store e-waste and batteries separately for authorized collection.',
    ],
  },
  {
    title: 'Save Water Every Day',
    steps: [
      'Install low-flow aerators on kitchen and bathroom taps.',
      'Turn off the tap while brushing or scrubbing dishes.',
      'Use a bucket instead of a hose for washing vehicles or balconies.',
    ],
  },
  {
    title: 'Cut Single-Use Plastic',
    steps: [
      'Keep a foldable cloth bag in your backpack or scooter.',
      'Carry a reusable steel water bottle and coffee tumbler.',
      'Choose loose produce or glass/paper-packaged staples.',
    ],
  },
  {
    title: 'Save Electricity',
    steps: [
      'Set air conditioners to 24°C–26°C (each 1°C higher saves ~6% energy).',
      'Replace old bulbs with BEE 5-star LEDs.',
      'Unplug chargers and switch off appliances at the wall socket.',
    ],
  },
  {
    title: 'Plant & Protect Native Trees',
    steps: [
      'Choose native species (Neem, Peepal, Jamun, Arjun) suited to local rainfall.',
      'Water saplings consistently during their first two dry seasons.',
      'Support local urban forestry and lake-restoration drives.',
    ],
  },
  {
    title: 'Participate in Community Action',
    steps: [
      'Join campus eco-clubs or Youth Red Cross environmental drives.',
      'Organize neighborhood e-waste or clean-up mornings.',
      'Share verified, science-backed resources rather than alarmism.',
    ],
  },
];

export default function TakeActionPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-wider text-[#2D6A4F]">
          Practical Guides
        </span>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#143628]">
          Take Action Today
        </h1>
        <p className="mt-3 text-lg text-[#143628]/80">
          Concrete, high-impact steps you can start at home, on campus, and in your community.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((g) => (
          <div key={g.title} className="rounded-2xl border border-[#D8E2DC] bg-[#FAF8F4] p-6">
            <h2 className="font-editorial text-xl font-semibold text-[#143628]">{g.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#143628]/80">
              {g.steps.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2D6A4F]" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-3xl bg-[#143628] p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-editorial text-2xl font-semibold">Ready to track your habits?</h3>
          <p className="mt-1 text-sm text-[#D8E2DC]/80">
            Log your daily, weekly, and 30-day actions in our browser-based Challenge Tracker.
          </p>
        </div>
        <Link
          to="/tools/challenge-tracker"
          className="inline-flex items-center gap-2 rounded-xl bg-[#2D6A4F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#40916C]"
        >
          Open Challenge Tracker <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
