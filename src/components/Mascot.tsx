type Mood = "curious" | "focused" | "celebrate";

interface MascotProps {
  mood?: Mood;
  className?: string;
}

const moodFace: Record<Mood, string> = {
  curious: "U ´• ᴥ •` U",
  focused: "U ´• ▽ •` U",
  celebrate: "ദ്ദി( • ᴗ - )♡",
};

export function Mascot({ mood = "curious", className = "" }: MascotProps) {
  return (
    <div className={`relative inline-flex animate-float ${className}`}>
      <div className="min-w-28 min-h-28 px-5 py-5 rounded-full bg-cloud border-2 border-dashed border-cobalt/40 shadow-sm flex items-center justify-center">
        <span className="text-xl text-cobalt whitespace-nowrap">{moodFace[mood]}</span>
      </div>
      {mood === "celebrate" && (
        <>
          <span className="absolute -top-2 -left-4 text-lg text-blush animate-wiggle">✿</span>
          <span className="absolute -bottom-1 -right-4 text-lg text-periwinkle animate-wiggle">✿</span>
        </>
      )}
    </div>
  );
}
