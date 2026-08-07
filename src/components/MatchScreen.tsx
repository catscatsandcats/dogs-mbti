import { useState } from "react";
import { getCompatibility } from "../data/compatibility";
import { typeDescriptions, type Accent } from "../data/typeDescriptions";
import { DogPortrait } from "./DogPortrait";
import { DogImage } from "./DogImage";

interface MatchScreenProps {
  kind: "best" | "worst";
  type: string;
  onBack: () => void;
  onSwitch: () => void;
  onRetake: () => void;
}

const accentClasses: Record<Accent, { bg: string; border: string }> = {
  sky: { bg: "bg-sky/20", border: "border-sky" },
  blush: { bg: "bg-blush/20", border: "border-blush" },
  lilac: { bg: "bg-lilac/20", border: "border-lilac" },
  periwinkle: { bg: "bg-periwinkle/20", border: "border-periwinkle" },
};

export function MatchScreen({ kind, type, onBack, onSwitch, onRetake }: MatchScreenProps) {
  const [openType, setOpenType] = useState<string | null>(null);
  const { best, worst } = getCompatibility(type);
  const matches = kind === "best" ? best : worst;
  const isBest = kind === "best";

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center gap-7 text-center animate-pop">
      <span className="text-sm font-semibold tracking-widest text-cobalt/70 uppercase">
        {isBest ? "♡ ‧₊˚ ⋅ ౨ৎ your ride-or-dies ‧₊ .ᐟ ♡" : "˙⋆✮⋆˚࿔ handle with care, this could get ruff ˙⋆✮⋆˚࿔"}
      </span>
      <h1 className="text-3xl sm:text-4xl font-bold text-ink leading-tight">
        {isBest ? "who do i vibe with?" : "who don't i get along with?"}
      </h1>

      <div className="w-full flex flex-col gap-5">
        {matches.map((match) => {
          const info = typeDescriptions[match.type];
          const accent = accentClasses[info.accent];
          const isOpen = openType === match.type;

          return (
            <button
              key={match.type}
              onClick={() => setOpenType(isOpen ? null : match.type)}
              className={`w-full flex flex-col gap-4 p-6 rounded-3xl border-2 text-left transition hover:scale-[1.01] ${
                isBest ? accent.border : "border-dashed border-cobalt/40"
              } ${accent.bg}`}
            >
              <div className="flex items-center gap-3">
                <DogImage src={info.image} alt={info.dogBreed} accent={info.accent} size="xs" />
                <div className="flex flex-col items-start min-w-0">
                  <span className="text-xl font-bold text-ink leading-tight">{info.dogBreed}</span>
                  <span className="text-sm font-bold text-cobalt">({match.type})</span>
                </div>
                <div className="ml-auto shrink-0">
                  <DogPortrait kaomoji={info.kaomoji} accent={info.accent} />
                </div>
              </div>
              <p className="text-ink/70">{match.blurb}</p>

              {isOpen && (
                <div className="flex flex-col items-center gap-3 pt-3 border-t-2 border-dashed border-ink/10 animate-pop">
                  <p className="text-ink font-bold">{info.nickname}</p>
                  <p className="text-ink/50 italic font-semibold">"{info.vibe}"</p>
                  <p className="text-ink/70">{info.description}</p>
                  <p className="text-ink/70">{info.dogWhy}</p>
                </div>
              )}

              <span className="text-xs font-semibold text-ink/40 self-end">
                {isOpen ? "tap to close ˄" : "tap to learn more ˅"}
              </span>
            </button>
          );
        })}
      </div>

      <button onClick={onSwitch} className="text-ink/50 text-sm font-semibold hover:text-cobalt transition">
        {isBest ? "see who i don't get along with too →" : "see who i do vibe with too →"}
      </button>

      <div className="flex flex-col items-center gap-3">
        <button
          onClick={onRetake}
          className="px-9 py-4 rounded-full bg-cobalt text-cream font-bold text-xl shadow-md rotate-0 will-change-transform hover:animate-wiggle active:scale-95 transition"
        >
          run it back ↺
        </button>
        <button onClick={onBack} className="text-ink/50 text-sm font-semibold hover:text-cobalt transition">
          ← back to my results
        </button>
      </div>
    </div>
  );
}
