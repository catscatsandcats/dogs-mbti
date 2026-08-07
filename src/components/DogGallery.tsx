import { useState } from "react";
import { typeDescriptions, type Accent } from "../data/typeDescriptions";
import { DogPortrait } from "./DogPortrait";
import { DogImage } from "./DogImage";

interface DogGalleryProps {
  yourType?: string;
  onBack: () => void;
  onRetake: () => void;
}

interface Group {
  name: string;
  tagline: string;
  accent: Accent;
  types: string[];
}

const groups: Group[] = [
  { name: "the strategists", tagline: "sky-blue big-brain energy", accent: "sky", types: ["INTJ", "INTP", "ENTJ", "ENTP"] },
  { name: "the dreamers", tagline: "purple, soft, pawticularly deep", accent: "lilac", types: ["INFJ", "INFP", "ENFJ", "ENFP"] },
  {
    name: "the homebodies",
    tagline: "periwinkle, grounded, reliable as a sunbeam nap",
    accent: "periwinkle",
    types: ["ISTJ", "ISFJ", "ESTJ", "ESFJ"],
  },
  { name: "the wildcards", tagline: "pink, chaotic, tail-waggingly spontaneous", accent: "blush", types: ["ISTP", "ISFP", "ESTP", "ESFP"] },
];

const accentClasses: Record<Accent, { bg: string; border: string }> = {
  sky: { bg: "bg-sky/20", border: "border-sky" },
  blush: { bg: "bg-blush/20", border: "border-blush" },
  lilac: { bg: "bg-lilac/20", border: "border-lilac" },
  periwinkle: { bg: "bg-periwinkle/20", border: "border-periwinkle" },
};

export function DogGallery({ yourType, onBack, onRetake }: DogGalleryProps) {
  const [openType, setOpenType] = useState<string | null>(null);

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center gap-7 text-center animate-pop">
      <span className="text-sm font-semibold tracking-widest text-cobalt/70 uppercase">
        ⋆｡°✩ the paw-ssibilities ✩°｡⋆
      </span>
      <h1 className="text-3xl sm:text-4xl font-bold text-ink leading-tight">meet all 16 dogs</h1>
      <p className="text-ink/70">16 breeds, 16 vibes. tap any dog to learn more.</p>

      <div className="w-full flex flex-col gap-8">
        {groups.map((group) => {
          const accent = accentClasses[group.accent];
          return (
            <div key={group.name} className="w-full flex flex-col gap-3">
              <div className="text-left">
                <h2 className="text-xl font-bold text-ink capitalize">{group.name}</h2>
                <p className="text-ink/50 text-sm">{group.tagline}</p>
              </div>

              <div className="flex flex-col gap-3">
                {group.types.map((type) => {
                  const info = typeDescriptions[type];
                  const isOpen = openType === type;
                  const isYou = yourType === type;
                  return (
                    <button
                      key={type}
                      onClick={() => setOpenType(isOpen ? null : type)}
                      className={`w-full flex flex-col gap-3 p-5 rounded-3xl border-2 text-left transition hover:scale-[1.01] ${accent.border} ${accent.bg}`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <DogPortrait kaomoji={info.kaomoji} accent={info.accent} />
                          <div className="flex flex-col items-start">
                            <span className="flex items-center gap-2 text-lg font-bold text-ink">
                              {info.dogBreed}
                              {isYou && (
                                <span className="text-xs font-bold text-cream bg-cobalt px-2 py-0.5 rounded-full">
                                  that's you!
                                </span>
                              )}
                            </span>
                            <span className="text-sm font-bold text-cobalt">({type})</span>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-ink/40">{isOpen ? "˄" : "˅"}</span>
                      </div>

                      {isOpen && (
                        <div className="flex flex-col items-center gap-3 pt-2 border-t-2 border-dashed border-ink/10 animate-pop">
                          <DogImage src={info.image} alt={info.dogBreed} accent={info.accent} />
                          <p className="text-ink font-bold">{info.nickname}</p>
                          <p className="text-ink/50 italic font-semibold">"{info.vibe}"</p>
                          <p className="text-ink/70">{info.description}</p>
                          <p className="text-ink/70">{info.dogWhy}</p>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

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
