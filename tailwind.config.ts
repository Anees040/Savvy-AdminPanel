import type { Config } from "tailwindcss";

// Note: Tailwind v4 uses CSS-first configuration in globals.css.
// This file is kept for compatibility with IDE plugins and some PostCSS tools.
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        savy: {
          blue: {
            DEFAULT: "#1e3a8a",
            light: "#3b82f6",
            dark: "#172554",
          },
          yellow: {
            DEFAULT: "#fbbf24",
            light: "#fcd34d",
            dark: "#d97706",
          },
          green: {
            DEFAULT: "#10b981",
            light: "#34d399",
            dark: "#059669",
          },
          slate: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a",
          }
        }
      }
    },
  },
  plugins: [],
};
export default config;
