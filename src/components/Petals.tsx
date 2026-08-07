import { useMemo } from "react";
import type { Accent } from "../data/typeDescriptions";

const PIECES = ["✿", "❀", "⋆", "˚", "♡"];

/**
 * Each type showers in its own accent. Full class strings so Tailwind's
 * scanner keeps them; a couple of tints per family adds depth without
 * straying off-hue.
 */
const accentPalettes: Record<Accent, string[]> = {
  sky: ["text-sky", "text-sky/70", "text-cobalt/60"],
  blush: ["text-blush", "text-blush/70", "text-lilac/50"],
  lilac: ["text-lilac", "text-lilac/70", "text-periwinkle/60"],
  periwinkle: ["text-periwinkle", "text-periwinkle/70", "text-lilac/60"],
};

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

interface PetalsProps {
  accent: Accent;
  count?: number;
}

export function Petals({ accent, count = 22 }: PetalsProps) {
  const pieces = useMemo(() => {
    const colors = accentPalettes[accent];
    return Array.from({ length: count }, (_, id) => ({
      id,
      left: randomBetween(0, 100),
      // delay + duration stays within the 5s the result screen keeps these
      // mounted, so no piece is cut off mid-fall.
      delay: randomBetween(0, 0.4),
      duration: randomBetween(2.8, 4.6),
      glyph: PIECES[Math.floor(Math.random() * PIECES.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      size: randomBetween(14, 24),
    }));
  }, [accent, count]);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-50">
      {pieces.map((p) => (
        <span
          key={p.id}
          className={`absolute top-0 animate-drift ${p.color}`}
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            fontSize: `${p.size}px`,
          }}
        >
          {p.glyph}
        </span>
      ))}
    </div>
  );
}
