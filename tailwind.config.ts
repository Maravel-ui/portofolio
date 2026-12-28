import type { Config } from "tailwindcss"

/*
  Pace Pills tokens. Flat colour only: charcoal ground, one spark for
  anything that moves or can be pressed, purple kept for a single full-bleed
  surface, and a pale lilac for the one light section.
*/
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.ts"],
  theme: {
    extend: {
      colors: {
        ink: "#14161D",
        ink2: "#1B1E27",
        line: "#2B2F3B",
        paper: "#EEEDF2",
        mute: "#9DA1AE",
        spark: "#FF9E3D",
        sparkhi: "#FFB466",
        purple: "#7B2CBF",
        lilac: "#EFE9F6",
        plum: "#2A1840",
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial Black", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        mega: ["clamp(2.5rem, 6.4vw, 5.4rem)", { lineHeight: "0.98", letterSpacing: "-0.035em" }],
        big: ["clamp(2rem, 4.6vw, 3.9rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        mid: ["clamp(1.35rem, 2.2vw, 1.75rem)", { lineHeight: "1.2", letterSpacing: "-0.015em" }],
      },
      maxWidth: { page: "1240px", read: "40ch" },
      transitionTimingFunction: { out: "cubic-bezier(0.16, 1, 0.3, 1)" },
    },
  },
}
export default config
