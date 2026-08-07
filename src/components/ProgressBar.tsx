interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const percent = Math.round((current / total) * 100);
  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="flex justify-between text-sm text-ink/60 font-bold mb-2">
        <span>
          question {current} of {total}
        </span>
        <span>{percent}%</span>
      </div>
      <div className="relative h-3 w-full bg-cloud rounded-full overflow-visible">
        <div
          className="h-full bg-cobalt rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
        <span
          className="absolute top-1/2 text-[10px] leading-none -translate-x-full -translate-y-1/2 text-white whitespace-nowrap transition-all duration-500 ease-out"
          style={{ left: `calc(${percent}% - 3px)` }}
        >
          𑄝
        </span>
      </div>
    </div>
  );
}
