import type { Accent } from "../data/typeDescriptions";

interface DogPortraitProps {
  kaomoji: string;
  accent: Accent;
  /** "xs" fits under a thumbnail in a half-width panel. */
  size?: "xs" | "sm" | "lg";
}

const accentBg: Record<Accent, string> = {
  sky: "bg-sky",
  lilac: "bg-lilac",
  periwinkle: "bg-periwinkle",
  blush: "bg-blush",
};

export function DogPortrait({ kaomoji, accent, size = "sm" }: DogPortraitProps) {
  const dims = {
    xs: "min-w-10 min-h-10 px-2 py-1.5 text-xs border-2",
    sm: "min-w-14 min-h-14 px-3 py-3 text-sm border-4",
    lg: "min-w-32 min-h-32 px-6 py-6 text-2xl border-4",
  }[size];

  return (
    <div
      className={`inline-flex items-center justify-center rounded-full border-cream shadow-md ${accentBg[accent]} ${dims}`}
    >
      <span className="text-ink whitespace-nowrap">{kaomoji}</span>
    </div>
  );
}
