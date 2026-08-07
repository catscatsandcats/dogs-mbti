import type { Accent } from "../data/typeDescriptions";

interface TraitPillsProps {
  traits: string[];
  accent: Accent;
}

const pillClasses: Record<Accent, string> = {
  sky: "bg-sky",
  blush: "bg-blush",
  lilac: "bg-lilac",
  periwinkle: "bg-periwinkle",
};

/** The punchy one-liner phrases, stacked as filled pills. */
export function TraitPills({ traits, accent }: TraitPillsProps) {
  return (
    <div className="w-full flex flex-col gap-2.5">
      {traits.map((trait) => (
        <div
          key={trait}
          className={`px-5 py-2.5 rounded-2xl font-bold text-ink/80 ${pillClasses[accent]}`}
        >
          {trait}
        </div>
      ))}
    </div>
  );
}
