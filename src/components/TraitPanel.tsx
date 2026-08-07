import type { ReactNode } from "react";

interface TraitPanelProps {
  title: string;
  children: ReactNode;
}

/** Titled card: solid header strip over a light body, like a trading-card stat block. */
export function TraitPanel({ title, children }: TraitPanelProps) {
  return (
    <div className="w-full rounded-3xl overflow-hidden border-2 border-cobalt/15 bg-cream/50">
      <h3 className="px-3 sm:px-5 py-2.5 bg-cobalt text-cream font-bold tracking-wide text-center text-sm sm:text-base">
        {title}
      </h3>
      <div className="px-3 sm:px-5 py-3 sm:py-4 text-left">{children}</div>
    </div>
  );
}
