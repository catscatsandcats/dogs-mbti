import { Mascot } from "./Mascot";
import { LetterGuide } from "./LetterGuide";

interface IntroProps {
  questionCount: number;
  onStart: () => void;
}

export function Intro({ questionCount, onStart }: IntroProps) {
  return (
    <div className="flex flex-col items-center text-center gap-6 max-w-lg mx-auto animate-pop">
      <Mascot mood="curious" />

      <span className="text-sm font-semibold tracking-widest text-cobalt/70 uppercase">
        ⋆｡°✩ a tail-waggingly good mbti test ✩°｡⋆
      </span>
      <h1 className="text-4xl sm:text-5xl font-bold text-ink leading-tight">
        what kind of <span className="text-cobalt">dog</span> are you?
      </h1>
      <p className="text-ink/70 text-lg">
        answer {questionCount} quick either/or questions and we'll figure out your actual mbti
        personality type, match it to a dog breed that fits you paw-fectly, and tell you
        exactly who you're most (and least) likely to vibe with.
      </p>
      <button
        onClick={onStart}
        className="mt-2 px-9 py-4 rounded-full bg-cobalt text-cream font-bold text-xl shadow-md rotate-0 will-change-transform hover:animate-wiggle active:scale-95 transition"
      >
        let's find out ˚ʚ♡ɞ˚
      </button>
      <p className="text-ink/40 text-sm">*a highly unscientific mbti test. takes about 3 minutes.</p>

      <LetterGuide />
    </div>
  );
}
