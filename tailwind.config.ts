import type { Config } from "tailwindcss";

/**
 * Design tokens mirror the CSS custom properties defined in styles/theme.css.
 * The palette below is FROZEN per the approved design direction — do not
 * introduce new colors here without an explicit design change request.
 */
const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "var(--bg)",
          secondary: "var(--bg-secondary)",
        },
        surface: {
          DEFAULT: "var(--surface)",
          elevated: "var(--surface-elevated)",
        },
        text: {
          DEFAULT: "var(--text)",
          secondary: "var(--text-secondary)",
          muted: "var(--text-muted)",
        },
        moss: "var(--moss)",
        clay: "var(--clay)",
        sage: "var(--sage)",
        forest: "var(--forest)",
        olive: "var(--olive)",
        sand: "var(--sand)",
        copper: "var(--copper)",
        bronze: "var(--bronze)",
        border: "var(--border)",
      },
      fontFamily: {
        display: ["var(--font-display)", "General Sans", "sans-serif"],
        sans: ["var(--font-sans)", "-apple-system", "sans-serif"],
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 0.8, 0.24, 1)",
      },
      keyframes: {
        "scroll-pulse": {
          "0%, 100%": { opacity: "0.3", transform: "scaleY(0.6)" },
          "50%": { opacity: "1", transform: "scaleY(1)" },
        },
        firefly: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "0.9" },
        },
      },
      animation: {
        "scroll-pulse": "scroll-pulse 2.2s ease-in-out infinite",
        firefly: "firefly 3s ease-in-out infinite",
      },
      maxWidth: {
        content: "1200px",
        prose: "640px",
      },
    },
  },
  plugins: [],
};

export default config;
