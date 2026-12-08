import { useState } from 'react';
import { WASTE_CATEGORIES, WASTE_ITEMS, type WasteCategory } from '../../data/wasteItems';
import { CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react';

export default function WasteGamePage() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<WasteCategory | null>(null);
  const [finished, setFinished] = useState(false);

  const currentItem = WASTE_ITEMS[index];

  const handleClassify = (category: WasteCategory) => {
    if (selected !== null) return;
    setSelected(category);
    if (category === currentItem.category) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < WASTE_ITEMS.length) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-[#D8E2DC] bg-[#FAF8F4] p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2D6A4F] text-white">
            <Trophy className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-editorial text-3xl font-semibold text-[#143628]">
            Segregation Complete!
          </h1>
          <p className="mt-2 font-mono text-xl text-[#2D6A4F]">
            Score: {score} / {WASTE_ITEMS.length}
          </p>
          <p className="mt-3 text-sm text-[#143628]/80 max-w-md mx-auto">
            {score >= 8
              ? 'Excellent! You have a strong grasp of Indian household waste segregation under SWM Rules 2016.'
              : 'Good effort! Review wet, dry, domestic hazardous, and e-waste streams and try again.'}
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#143628] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2D6A4F]"
          >
            <RotateCcw className="h-4 w-4" /> Play Again
          </button>
        </div>
      </div>
    );
  }

  const isCorrect = selected === currentItem.category;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#2D6A4F]">
            Interactive Game • Indian SWM Rules 2016
          </span>
          <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#143628]">
            Waste Segregation Challenge
          </h1>
        </div>
        <div className="font-mono text-sm text-[#143628] bg-[#F1EDE4] px-4 py-2 rounded-xl border border-[#D8E2DC]">
          Item {index + 1} / {WASTE_ITEMS.length} • Score: {score}
        </div>
      </div>

      {/* Item Card */}
      <div
        draggable={selected === null}
        onDragStart={(e) => e.dataTransfer.setData('text/plain', currentItem.id)}
        className="mt-8 rounded-3xl border border-[#D8E2DC] bg-[#F1EDE4] p-8 text-center cursor-grab active:cursor-grabbing"
      >
        <div className="text-5xl" aria-hidden="true">{currentItem.emoji}</div>
        <h2 className="mt-4 font-editorial text-2xl font-semibold text-[#143628]">
          {currentItem.name}
        </h2>
        <p className="mt-2 text-xs text-[#52796F]">
          Drag this card onto a bin below, or click the correct bin button.
        </p>
      </div>

      {/* Bins */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {WASTE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            disabled={selected !== null}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleClassify(cat.id);
            }}
            onClick={() => handleClassify(cat.id)}
            className={`rounded-2xl border p-5 text-left transition-all ${
              selected === cat.id
                ? isCorrect
                  ? 'border-[#2D6A4F] bg-[#2D6A4F]/10 ring-2 ring-[#2D6A4F]'
                  : 'border-[#C86D51] bg-[#C86D51]/10 ring-2 ring-[#C86D51]'
                : 'border-[#D8E2DC] bg-[#FAF8F4] hover:border-[#2D6A4F] hover:-translate-y-0.5'
            }`}
          >
            <span className={`inline-block rounded-lg px-2.5 py-1 text-xs font-semibold ${cat.badgeClass}`}>
              {cat.binColor}
            </span>
            <h3 className="mt-3 font-editorial text-lg font-semibold text-[#143628]">
              {cat.label}
            </h3>
            <p className="mt-1.5 text-xs text-[#143628]/75">{cat.description}</p>
          </button>
        ))}
      </div>

      {/* Feedback */}
      {selected !== null && (
        <div className="mt-6 rounded-2xl border border-[#D8E2DC] bg-[#FAF8F4] p-6">
          <div className="flex items-center gap-2 font-semibold">
            {isCorrect ? (
              <>
                <CheckCircle2 className="h-5 w-5 text-[#2D6A4F]" />
                <span className="text-[#2D6A4F]">Correct!</span>
              </>
            ) : (
              <>
                <XCircle className="h-5 w-5 text-[#C86D51]" />
                <span className="text-[#C86D51]">
                  Not quite — this belongs in{' '}
                  {WASTE_CATEGORIES.find((c) => c.id === currentItem.category)?.label}.
                </span>
              </>
            )}
          </div>
          <p className="mt-2 text-sm text-[#143628]/85">{currentItem.explanation}</p>
          <p className="mt-1.5 text-xs text-[#52796F]">{currentItem.indianContext}</p>
          <button
            type="button"
            onClick={handleNext}
            className="mt-4 rounded-xl bg-[#143628] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2D6A4F]"
          >
            {index + 1 < WASTE_ITEMS.length ? 'Next Item →' : 'View Final Score'}
          </button>
        </div>
      )}
    </div>
  );
}
