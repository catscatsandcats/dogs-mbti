/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        cozy: ['"Gaegu"', "system-ui", "sans-serif"],
      },
      colors: {
        cream: "#FAF7FF",
        cloud: "#EAF2FC",
        sky: "#BFE3F7",
        blush: "#FAD3E4",
        lilac: "#D9C7F5",
        periwinkle: "#9FB3E8",
        cobalt: "#0076BA",
        ink: "#372F55",
      },
      keyframes: {
        // Starts and ends at rest, with a decaying swing, so there is no jump
        // on hover and no snap back when the animation clears.
        wiggle: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "15%": { transform: "rotate(-2deg)" },
          "35%": { transform: "rotate(1.6deg)" },
          "55%": { transform: "rotate(-1deg)" },
          "75%": { transform: "rotate(0.5deg)" },
          "90%": { transform: "rotate(-0.2deg)" },
        },
        pop: {
          "0%": { transform: "scale(0.92)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        drift: {
          "0%": { transform: "translateY(-10vh) translateX(0) rotate(0deg)", opacity: "0.9" },
          "100%": { transform: "translateY(110vh) translateX(20px) rotate(90deg)", opacity: "0.5" },
        },
      },
      animation: {
        wiggle: "wiggle 0.8s ease-out",
        pop: "pop 0.35s ease-out",
        float: "float 3.5s ease-in-out infinite",
        drift: "drift linear forwards",
      },
    },
  },
  plugins: [],
}
