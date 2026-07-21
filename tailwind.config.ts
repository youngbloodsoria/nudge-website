import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "ui-sans-serif", "system-ui"],
        body: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
        handwritten: ["var(--font-caveat)", "cursive"],
      },
      colors: {
        nudge: {
          black: "var(--nudge-black)",
          charcoal: "var(--nudge-charcoal)",
          panel: "var(--nudge-panel)",
          purple: "var(--nudge-purple)",
          deep: "var(--nudge-purple-deep)",
          light: "var(--nudge-purple-light)",
          soft: "var(--nudge-purple-soft)",
          cream: "var(--nudge-cream)",
          ink: "var(--nudge-ink)",
          muted: "var(--nudge-muted)",
        },
      },
      boxShadow: {
        glow: "0 0 42px rgba(141, 45, 226, 0.34)",
      },
    },
  },
  plugins: [],
};

export default config;
