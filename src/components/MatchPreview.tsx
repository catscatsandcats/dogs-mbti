import { typeDescriptions } from "../data/typeDescriptions";
import type { Match } from "../data/compatibility";
import { DogImage } from "./DogImage";
import { DogPortrait } from "./DogPortrait";

interface MatchPreviewProps {
  matches: [Match, Match];
  onSeeMore: () => void;
}

/** The two matched dogs as thumbnails, linking through to the full match screen. */
export function MatchPreview({ matches, onSeeMore }: MatchPreviewProps) {
  return (
    <button
      onClick={onSeeMore}
      className="w-full flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-5 hover:scale-[1.03] active:scale-95 transition"
    >
      {matches.map((match) => {
        const info = typeDescriptions[match.type];
        return (
          <span key={match.type} className="flex flex-col items-center gap-1 text-center">
            <DogImage src={info.image} alt={info.dogBreed} accent={info.accent} size="thumb" />
            {/* two lines reserved so a wrapping breed name keeps both type codes aligned */}
            <span className="flex items-center min-h-[2.4em] text-xs sm:text-sm font-bold text-ink leading-tight">
              {info.dogBreed}
            </span>
            <span className="text-xs font-bold text-cobalt">({match.type})</span>
            <DogPortrait kaomoji={info.kaomoji} accent={info.accent} size="xs" />
          </span>
        );
      })}
    </button>
  );
}
