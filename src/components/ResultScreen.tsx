import { useEffect, useState } from "react";
import type { QuizResult } from "../lib/scoring";
import { typeDescriptions, type Accent } from "../data/typeDescriptions";
import { typeTraits } from "../data/typeTraits";
import { getCompatibility } from "../data/compatibility";
import { AxisBar } from "./AxisBar";
import { DogPortrait } from "./DogPortrait";
import { DogImage } from "./DogImage";
import { Petals } from "./Petals";
import { LetterGuide } from "./LetterGuide";
import { TraitPanel } from "./TraitPanel";
import { TraitPills } from "./TraitPills";
import { StatBlock } from "./StatBlock";
import { MatchPreview } from "./MatchPreview";

interface ResultScreenProps {
  result: QuizResult;
  onRetake: () => void;
  onSeeBest: () => void;
  onSeeWorst: () => void;
  onSeeGallery: () => void;
}

const accentClasses: Record<Accent, { bg: string; border: string }> = {
  sky: { bg: "bg-sky/25", border: "border-sky" },
  blush: { bg: "bg-blush/25", border: "border-blush" },
  lilac: { bg: "bg-lilac/25", border: "border-lilac" },
  periwinkle: { bg: "bg-periwinkle/25", border: "border-periwinkle" },
};

function article(word: string): string {
  return /^[aeiou]/i.test(word) ? "an" : "a";
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-ink/80">
          <span className="text-cobalt/60" aria-hidden>
            ✿
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ResultScreen({ result, onRetake, onSeeBest, onSeeWorst, onSeeGallery }: ResultScreenProps) {
  const info = typeDescriptions[result.type];
  const traits = typeTraits[result.type];
  const compatibility = getCompatibility(result.type);
  const accent = accentClasses[info.accent];
  const [showPetals, setShowPetals] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowPetals(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-5 animate-pop">
      {showPetals && <Petals accent={info.accent} />}

      <span className="text-sm font-semibold tracking-widest text-cobalt/70 uppercase">
        ☆ paws for a drumroll ☆
      </span>

      {/* the poster */}
      <article
        className={`w-full flex flex-col gap-4 sm:gap-5 p-3 sm:p-7 rounded-[2rem] border-2 ${accent.border} ${accent.bg}`}
      >
        {/* masthead: portrait beside the identity */}
        <header className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-7">
          <div className="relative shrink-0">
            <DogImage src={info.image} alt={info.dogBreed} accent={info.accent} size="lg" />
            <div className="absolute -bottom-3 -right-3">
              <DogPortrait kaomoji={info.kaomoji} accent={info.accent} />
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-2 text-center sm:text-left">
            <p className="text-sm font-semibold tracking-widest text-ink/50 uppercase">you are...</p>
            <h1 className="text-3xl sm:text-4xl font-bold text-ink leading-tight">
              {article(info.dogBreed)} {info.dogBreed}
            </h1>
            <p className="text-xl font-bold text-cobalt">
              {result.type} - {info.nickname}
            </p>
            <p className="text-ink/50 font-semibold italic">"{info.vibe}"</p>
            <div className="mt-2">
              <TraitPills traits={traits.traits} accent={info.accent} />
            </div>
          </div>
        </header>

        <p className="text-ink/80 text-lg text-center sm:text-left">{info.description}</p>

        <div className="grid sm:grid-cols-2 gap-4">
          <TraitPanel title="strengths">
            <Bullets items={traits.strengths} />
          </TraitPanel>
          <TraitPanel title="weaknesses">
            <Bullets items={traits.weaknesses} />
          </TraitPanel>
        </div>

        {/* compact enough to sit side by side even on a phone */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <TraitPanel title="dog stats">
            <StatBlock stats={traits.stats} />
          </TraitPanel>
          <TraitPanel title="why this breed?">
            <p className="text-ink/80 text-sm sm:text-base">{info.dogWhy}</p>
          </TraitPanel>
        </div>

        <TraitPanel title="your letters">
          <div className="flex flex-col gap-5">
            {result.axes.map((axis) => (
              <AxisBar key={axis.axis} result={axis} />
            ))}
          </div>
        </TraitPanel>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <TraitPanel title="vibe with (^ᴗ^)">
            <MatchPreview matches={compatibility.best} onSeeMore={onSeeBest} />
          </TraitPanel>
          <TraitPanel title="clash with (T⌢T)">
            <MatchPreview matches={compatibility.worst} onSeeMore={onSeeWorst} />
          </TraitPanel>
        </div>

        <footer className="pt-1 text-center text-sm font-bold text-ink/40">
          what kind of dog are you? ✿ a highly unscientific mbti test
        </footer>
      </article>

      <LetterGuide />

      <div className="flex flex-col sm:flex-row gap-3 w-full">
        <button
          onClick={onSeeBest}
          className="flex-1 px-6 py-4 rounded-full bg-cobalt text-cream font-bold text-lg shadow-md rotate-0 will-change-transform hover:animate-wiggle active:scale-95 transition"
        >
          who do i vibe with? (^ᴗ^)
        </button>
        <button
          onClick={onSeeWorst}
          className="flex-1 px-6 py-4 rounded-full bg-cloud text-cobalt font-bold text-lg border-2 border-cobalt/30 shadow-sm rotate-0 will-change-transform hover:animate-wiggle active:scale-95 transition"
        >
          who don't i get along with? (T⌢T)
        </button>
      </div>

      <button
        onClick={onSeeGallery}
        className="text-cobalt/70 text-sm font-bold hover:text-cobalt transition underline decoration-dotted underline-offset-4"
      >
        curious about all 16 dogs? the paw-ssibilities await ✿
      </button>

      <button onClick={onRetake} className="text-ink/50 text-sm font-semibold hover:text-cobalt transition">
        ↺ run it back
      </button>
    </div>
  );
}
