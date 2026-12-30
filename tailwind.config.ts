import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        eclipse: {
          black: "rgb(var(--rgb-eclipse-black) / <alpha-value>)",
          surface: "rgb(var(--rgb-eclipse-surface) / <alpha-value>)",
          elevated: "rgb(var(--rgb-eclipse-elevated) / <alpha-value>)",
        },
        burgundy: {
          DEFAULT: "rgb(var(--rgb-burgundy) / <alpha-value>)",
          muted: "rgb(var(--rgb-burgundy-muted) / <alpha-value>)",
          glow: "rgb(var(--rgb-burgundy-glow) / <alpha-value>)",
        },
        crimson: {
          DEFAULT: "rgb(var(--rgb-crimson) / <alpha-value>)",
          hover: "rgb(var(--rgb-crimson-hover) / <alpha-value>)",
          muted: "rgb(var(--rgb-crimson-muted) / <alpha-value>)",
        },
        ember: {
          DEFAULT: "rgb(var(--rgb-ember) / <alpha-value>)",
          hover: "rgb(var(--rgb-ember-hover) / <alpha-value>)",
          dim: "rgb(var(--rgb-ember-dim) / <alpha-value>)",
        },
        porcelain: {
          DEFAULT: "rgb(var(--rgb-porcelain) / <alpha-value>)",
          dim: "rgb(var(--rgb-porcelain-dim) / <alpha-value>)",
          ghost: "rgb(var(--rgb-porcelain-ghost) / <alpha-value>)",
        },
        steel: {
          DEFAULT: "rgb(var(--rgb-steel) / <alpha-value>)",
          dark: "rgb(var(--rgb-steel-dark) / <alpha-value>)",
          light: "rgb(var(--rgb-steel-light) / <alpha-value>)",
        },
        gunmetal: {
          DEFAULT: "rgb(var(--rgb-gunmetal) / <alpha-value>)",
          border: "rgb(var(--rgb-gunmetal-border) / <alpha-value>)",
          surface: "rgb(var(--rgb-gunmetal-surface) / <alpha-value>)",
        },
        relic: {
          gold: "rgb(var(--rgb-relic-gold) / <alpha-value>)",
          optic: "rgb(var(--rgb-relic-optic) / <alpha-value>)",
        },
      },
      fontFamily: {
        // Strict 6-font system — semantic aliases map strictly to the 6 specified typefaces
        hywenhei: ["var(--font-hywenhei)"],
        mojangles: ["var(--font-mojangles)"],
        silksong: ["var(--font-silksong)"],
        cyberpunk: ["var(--font-cyberpunk)"],
        matisse: ["var(--font-matisse)"],
        cloister: ["var(--font-cloister)"],
        // Legacy Tailwind aliases mapped strictly into the 6-font system (zero external fonts)
        sans: ["var(--font-hywenhei)"],
        heading: ["var(--font-silksong)"],
        display: ["var(--font-matisse)"],
        mono: ["var(--font-mojangles)"],
        syne: ["var(--font-matisse)"],
        chakra: ["var(--font-cyberpunk)"],
      },
      letterSpacing: {
        tighter: "-0.04em",
        tight: "-0.02em",
        widest: "0.15em",
        telemetry: "0.2em",
      },
      lineHeight: {
        headline: "0.86",
        section: "0.92",
      },
    },
  },
  plugins: [],
};

export default config;
