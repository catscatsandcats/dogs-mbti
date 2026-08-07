import type { AxisResult } from "../lib/scoring";
import { poleLabels } from "../data/poleLabels";

interface AxisBarProps {
  result: AxisResult;
}

export function AxisBar({ result }: AxisBarProps) {
  const { left, right, leftPercent, rightPercent, dominant } = result;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between text-sm font-bold">
        <span className={dominant === left ? "text-cobalt" : "text-ink/30"}>
          {poleLabels[left]} ({left}) - {leftPercent}%
        </span>
        <span className={dominant === right ? "text-cobalt" : "text-ink/30"}>
          {rightPercent}% - {poleLabels[right]} ({right})
        </span>
      </div>
      <div className="h-3 w-full rounded-full overflow-hidden bg-ink/10 flex">
        <div className="h-full bg-lilac" style={{ width: `${leftPercent}%` }} />
        <div className="h-full bg-blush" style={{ width: `${rightPercent}%` }} />
      </div>
    </div>
  );
}
