import type { Accent } from "../data/typeDescriptions";

interface DogImageProps {
  src: string;
  alt: string;
  accent: Accent;
  /**
   * "thumb" shrinks on phones so two can sit side by side in a half-width panel.
   * "xs" fits inline in a card header next to the kaomoji.
   */
  size?: "xs" | "sm" | "lg" | "thumb";
}

const accentBorder: Record<Accent, string> = {
  sky: "border-sky",
  lilac: "border-lilac",
  periwinkle: "border-periwinkle",
  blush: "border-blush",
};

/** Low-opacity wash that pulls mismatched stock-photo backgrounds toward the type's accent. */
const accentWash: Record<Accent, string> = {
  sky: "bg-sky/20",
  lilac: "bg-lilac/20",
  periwinkle: "bg-periwinkle/20",
  blush: "bg-blush/20",
};

const sizes: Record<NonNullable<DogImageProps["size"]>, string> = {
  xs: "w-14 h-14 sm:w-20 sm:h-20",
  sm: "w-28 h-28",
  lg: "w-48 h-48",
  thumb: "w-16 h-16 sm:w-28 sm:h-28",
};

export function DogImage({ src, alt, accent, size = "sm" }: DogImageProps) {
  return (
    <span
      className={`relative inline-block shrink-0 ${sizes[size]} rounded-3xl overflow-hidden border-4 ${accentBorder[accent]} shadow-md animate-pop`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full h-full object-cover object-top saturate-[.8] contrast-[.95]"
      />
      <span className={`absolute inset-0 ${accentWash[accent]}`} aria-hidden />
    </span>
  );
}
