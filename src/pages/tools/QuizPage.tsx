import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../../data/quizData';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';

export default function QuizPage() {
  const [topicFilter, setTopicFilter] = useState<string>('All');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const topics = ['All', 'Climate Change', 'Plastic & Oceans', 'Waste Segregation', 'Water', 'Biodiversity'];
  const filtered =
    topicFilter === 'All'
      ? QUIZ_QUESTIONS
      : QUIZ_QUESTIONS.filter((q) => q.topic === topicFilter);

  const current = filtered[index];

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < filtered.length) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
      const prevBest = Number(localStorage.getItem('gp_quiz_best') || 0);
      if (score > prevBest) {
        localStorage.setItem('gp_quiz_best', String(score));
      }
    }
  };

  const reset = (newTopic?: string) => {
    if (newTopic !== undefined) setTopicFilter(newTopic);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="font-mono text-xs uppercase tracking-wider text-[#2D6A4F]">
        Test Your Understanding
      </span>
      <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#143628]">
        Environmental Knowledge Quiz
      </h1>

      <div className="mt-6 flex flex-wrap gap-2">
        {topics.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => reset(t)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
              topicFilter === t
                ? 'bg-[#143628] text-white'
                : 'bg-[#F1EDE4] text-[#143628] hover:bg-[#E5DFD2]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {finished ? (
        <div className="mt-8 rounded-3xl border border-[#D8E2DC] bg-[#FAF8F4] p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2D6A4F] text-white">
            <Award className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-editorial text-2xl font-semibold text-[#143628]">
            Quiz Complete!
          </h2>
          <p className="mt-2 font-mono text-xl text-[#2D6A4F]">
            {score} / {filtered.length} Correct
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#143628] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2D6A4F]"
          >
            <RotateCcw className="h-4 w-4" /> Retake Quiz
          </button>
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-[#D8E2DC] bg-[#FAF8F4] p-6 sm:p-8">
          <div className="flex items-center justify-between text-xs font-mono text-[#52796F]">
            <span>
              {current.topic} • {current.difficulty}
            </span>
            <span>
              Question {index + 1} / {filtered.length}
            </span>
          </div>
          <h2 className="mt-4 font-editorial text-xl sm:text-2xl font-semibold text-[#143628]">
            {current.question}
          </h2>

          <div className="mt-6 space-y-3">
            {current.options.map((opt, idx) => {
              const isSelected = selected === idx;
              const isCorrect = idx === current.correctIndex;
              let style = 'border-[#D8E2DC] bg-white hover:border-[#2D6A4F]';
              if (selected !== null) {
                if (isCorrect) style = 'border-[#2D6A4F] bg-[#2D6A4F]/10';
                else if (isSelected) style = 'border-[#C86D51] bg-[#C86D51]/10';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={selected !== null}
                  onClick={() => handleSelect(idx)}
                  className={`w-full flex items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition-colors ${style}`}
                >
                  <span>{opt}</span>
                  {selected !== null && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 text-[#2D6A4F]" />
                  )}
                  {selected !== null && isSelected && !isCorrect && (
                    <XCircle className="h-5 w-5 text-[#C86D51]" />
                  )}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="mt-6 rounded-2xl bg-[#F1EDE4] p-5 border border-[#D8E2DC]">
              <p className="text-sm text-[#143628]">{current.explanation}</p>
              <p className="mt-1.5 font-mono text-[11px] text-[#52796F]">
                Source: {current.source}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="mt-4 rounded-xl bg-[#143628] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2D6A4F]"
              >
                {index + 1 < filtered.length ? 'Next Question →' : 'See Results'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
