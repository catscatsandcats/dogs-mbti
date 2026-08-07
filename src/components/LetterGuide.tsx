import { useState } from "react";

const axisMeanings = [
  {
    pair: "E / I",
    left: "Extraversion",
    leftDesc: "energized by people & activity",
    right: "Introversion",
    rightDesc: "energized by quiet & alone time",
  },
  {
    pair: "S / N",
    left: "Sensing",
    leftDesc: "focused on facts & what's real right now",
    right: "iNtuition",
    rightDesc: "focused on patterns & what could be",
  },
  {
    pair: "T / F",
    left: "Thinking",
    leftDesc: "decides with logic first",
    right: "Feeling",
    rightDesc: "decides with values & people first",
  },
  {
    pair: "J / P",
    left: "Judging",
    leftDesc: "likes plans & closure",
    right: "Perceiving",
    rightDesc: "likes options & staying flexible",
  },
];

export function LetterGuide() {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full flex flex-col items-center gap-3">
      <button
        onClick={() => setOpen((o) => !o)}
        className="text-sm font-bold text-cobalt/70 hover:text-cobalt underline decoration-dotted underline-offset-4 transition"
      >
        {open ? "hide the letter guide ✿" : "not sure what the letters mean? let's paws & explain ✿"}
      </button>

      {open && (
        <div className="w-full flex flex-col gap-3 text-left text-sm bg-cloud rounded-2xl p-5 border-2 border-sky animate-pop">
          {axisMeanings.map((a) => (
            <p key={a.pair} className="text-ink/80">
              <span className="font-bold text-cobalt">{a.pair}</span> - {a.left}{" "}
              <span className="text-ink/50">({a.leftDesc})</span> vs {a.right}{" "}
              <span className="text-ink/50">({a.rightDesc})</span>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
