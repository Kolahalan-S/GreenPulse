import { useState, useEffect } from 'react';
import { CHALLENGES } from '../../data/challenges';
import { CheckCircle2, Circle, Award, RotateCcw } from 'lucide-react';

const STORAGE_KEY = 'gp_completed_challenges_v1';

export default function ChallengeTrackerPage() {
  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = useState<'all' | 'daily' | 'weekly' | '30-day'>('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  }, [completed]);

  const toggle = (id: string) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalPoints = CHALLENGES.filter((c) => completed.includes(c.id)).reduce(
    (sum, c) => sum + c.points,
    0
  );
  const progressPct = Math.round((completed.length / CHALLENGES.length) * 100);

  const visibleChallenges =
    filter === 'all' ? CHALLENGES : CHALLENGES.filter((c) => c.frequency === filter);

  const badge =
    totalPoints >= 200
      ? 'Earth Steward'
      : totalPoints >= 100
      ? 'Green Changemaker'
      : totalPoints >= 30
      ? 'Eco Starter'
      : 'Getting Started';

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#2D6A4F]">
            Personal Habit Builder • Saved Locally
          </span>
          <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#143628]">
            Sustainability Challenge Tracker
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setCompleted([])}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52796F] hover:text-[#143628]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset progress
        </button>
      </div>

      {/* Progress Summary */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#143628] p-6 text-white">
          <div className="text-xs uppercase tracking-wider text-[#52B788] font-mono">
            Impact Points
          </div>
          <div className="mt-2 font-mono text-3xl font-semibold">{totalPoints} pts</div>
        </div>
        <div className="rounded-2xl border border-[#D8E2DC] bg-[#FAF8F4] p-6">
          <div className="text-xs uppercase tracking-wider text-[#52796F] font-mono">
            Completion
          </div>
          <div className="mt-2 font-mono text-3xl font-semibold text-[#143628]">
            {completed.length} / {CHALLENGES.length}
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-[#E5DFD2]">
            <div
              className="h-2 rounded-full bg-[#2D6A4F] transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
        <div className="rounded-2xl border border-[#D8E2DC] bg-[#F1EDE4] p-6 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2D6A4F] text-white">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-[#52796F] font-mono">
              Current Badge
            </div>
            <div className="font-editorial text-xl font-semibold text-[#143628]">{badge}</div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="mt-8 flex flex-wrap gap-2">
        {(['all', 'daily', 'weekly', '30-day'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold capitalize transition-colors ${
              filter === tab
                ? 'bg-[#143628] text-white'
                : 'bg-[#F1EDE4] text-[#143628] hover:bg-[#E5DFD2]'
            }`}
          >
            {tab === 'all' ? 'All Challenges' : tab}
          </button>
        ))}
      </div>

      {/* Challenge List */}
      <div className="mt-6 space-y-3">
        {visibleChallenges.map((c) => {
          const isDone = completed.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => toggle(c.id)}
              className={`w-full flex items-start justify-between gap-4 rounded-2xl border p-5 text-left transition-colors ${
                isDone
                  ? 'border-[#2D6A4F] bg-[#2D6A4F]/5'
                  : 'border-[#D8E2DC] bg-[#FAF8F4] hover:border-[#2D6A4F]'
              }`}
            >
              <div className="flex items-start gap-3.5">
                {isDone ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2D6A4F]" />
                ) : (
                  <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#52796F]" />
                )}
                <div>
                  <h3 className={`font-semibold ${isDone ? 'line-through text-[#52796F]' : 'text-[#143628]'}`}>
                    {c.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#143628]/75">{c.description}</p>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <span className="inline-block rounded-lg bg-[#F1EDE4] px-2.5 py-1 font-mono text-xs font-medium text-[#143628]">
                  +{c.points} pts
                </span>
                <div className="mt-1 text-[11px] uppercase tracking-wider text-[#52796F]">
                  {c.frequency}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
