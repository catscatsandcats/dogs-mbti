import type { Question } from "../data/types";
import { ProgressBar } from "./ProgressBar";

interface QuizCardProps {
  question: Question;
  index: number;
  total: number;
  onAnswer: (choice: "A" | "B") => void;
  onBack: () => void;
  canGoBack: boolean;
}

const OPTION_COLORS = ["sky", "blush", "lilac", "periwinkle"] as const;
type OptionColor = (typeof OPTION_COLORS)[number];

const colorClasses: Record<OptionColor, string> = {
  sky: "bg-sky/40 border-sky hover:bg-sky/60",
  blush: "bg-blush/40 border-blush hover:bg-blush/50",
  lilac: "bg-lilac/40 border-lilac hover:bg-lilac/60",
  periwinkle: "bg-periwinkle/40 border-periwinkle hover:bg-periwinkle/60",
};

export function QuizCard({ question, index, total, onAnswer, onBack, canGoBack }: QuizCardProps) {
  const colorA = OPTION_COLORS[index % OPTION_COLORS.length];
  const colorB = OPTION_COLORS[(index + 1) % OPTION_COLORS.length];

  return (
    <div key={question.id} className="w-full max-w-xl mx-auto flex flex-col gap-7 animate-pop">
      <ProgressBar current={index + 1} total={total} />

      <p className="text-center text-cobalt/60 text-sm font-bold uppercase tracking-wide">
        ✿ pick the one that's more... you ✿
      </p>

      <div className="relative flex flex-col gap-5">
        <button
          onClick={() => onAnswer("A")}
          className={`text-left p-6 rounded-3xl border-2 hover:-rotate-1 hover:scale-[1.02] active:scale-95 transition shadow-sm ${colorClasses[colorA]}`}
        >
          <span className="text-ink text-lg font-medium whitespace-pre-line">{question.optionA.text}</span>
        </button>

        <span className="self-center -my-2 z-10 text-xs font-bold text-cobalt/50 bg-cream px-3 py-1 rounded-full border-2 border-cream shadow">
          or
        </span>

        <button
          onClick={() => onAnswer("B")}
          className={`text-left p-6 rounded-3xl border-2 hover:rotate-1 hover:scale-[1.02] active:scale-95 transition shadow-sm ${colorClasses[colorB]}`}
        >
          <span className="text-ink text-lg font-medium whitespace-pre-line">{question.optionB.text}</span>
        </button>
      </div>

      <button
        onClick={onBack}
        disabled={!canGoBack}
        className="self-center text-ink/40 text-sm font-semibold hover:text-cobalt disabled:opacity-0 disabled:pointer-events-none transition"
      >
        ← back it up
      </button>
    </div>
  );
}
