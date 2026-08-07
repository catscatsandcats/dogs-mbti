import { statLabels, type Stats } from "../data/typeTraits";

interface StatBlockProps {
  stats: Stats;
}

const MAX = 5;

/**
 * Florette rating rows. A real paw print is only available as an emoji, which
 * ignores text colour and reads as a muddy grey blob next to the pastel palette,
 * so the app's ✿ motif stands in and picks up the accent instead.
 */
export function StatBlock({ stats }: StatBlockProps) {
  return (
    <dl className="flex flex-col gap-2">
      {statLabels.map((label) => {
        const score = stats[label];
        return (
          // Half-width on phones, so the marks drop below the label rather than overflow.
          <div
            key={label}
            className="flex flex-col items-start gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
          >
            <dt className="font-bold text-ink/70">{label}</dt>
            <dd
              className="flex gap-1 sm:gap-1.5 text-base sm:text-lg leading-none text-cobalt"
              aria-label={`${score} out of ${MAX}`}
            >
              {Array.from({ length: MAX }, (_, i) => (
                <span key={i} className={i < score ? "" : "opacity-20"} aria-hidden>
                  ✿
                </span>
              ))}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
