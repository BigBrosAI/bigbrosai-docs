import type { Config } from "tailwindcss";

/*
 * Design tokens shared with the BigBrosAI marketing site (bigbros-landing-page):
 * forest + brand green + lime, ink text, Plus Jakarta Sans display type.
 * Grays are tinted green so every existing `gray-*` class matches the brand.
 */
const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0B1F17", 600: "#41524A", 500: "#5E6E66", 400: "#94A39B" },
        forest: { DEFAULT: "#0B2E23", 800: "#0F3A2C", 700: "#134A38" },
        lime: { 200: "#D9F99D", 300: "#BEF264" },
        brand: {
          50: "#F0FDF4", 100: "#DCFCE7", 200: "#BBF7D0", 300: "#86EFAC", 400: "#4ADE80",
          500: "#22C55E", 600: "#16A34A", 700: "#15803D", 800: "#166534", 900: "#14532D",
        },
        gray: {
          50: "#F5F8F6", 100: "#EEF3F0", 200: "#E3EBE6", 300: "#D3DED7", 400: "#94A39B",
          500: "#5E6E66", 600: "#41524A", 700: "#2C3B34", 800: "#0B1F17", 900: "#07140F",
        },
        canvas: { DEFAULT: "var(--c-bg)", subtle: "var(--c-subtle)", inset: "var(--c-inset)" },
        line: { DEFAULT: "var(--c-line)", strong: "var(--c-line-strong)" },
        fg: { DEFAULT: "var(--c-fg)", muted: "var(--c-muted)", faint: "var(--c-faint)" },
        whatsapp: { DEFAULT: "#25d366", dark: "#128c7e" },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        lift: "0 18px 40px -20px rgba(11, 46, 35, 0.35)",
        float: "0 8px 24px -12px rgba(11, 46, 35, 0.25)",
      },
      animation: {
        "fade-in": "fadeIn 0.25s ease-out",
        "slide-in": "slideIn 0.3s ease-out",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: { from: { opacity: "0", transform: "translateY(6px)" }, to: { opacity: "1", transform: "none" } },
        slideIn: { from: { opacity: "0", transform: "translateX(-8px)" }, to: { opacity: "1", transform: "none" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
      },
    },
  },
  plugins: [],
};

export default config;
