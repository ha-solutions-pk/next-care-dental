import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Midnight navy — the clinic's primary colour (clinical precision,
        // titanium, trust; deliberately NOT Ghani's teal or The Dental
        // Home's plum). Ember-orange accent, ice-blue base.
        navy: {
          50: "#eff5fb",
          100: "#dce9f5",
          200: "#b7d2ea",
          300: "#8ab2d6",
          400: "#5e90c0",
          500: "#3a72a5",
          600: "#2a5a87",
          700: "#1f4568",
          800: "#15324e",
          900: "#0c2340",
        },
        // Ember — the accent (buttons, highlights). Hot orange against
        // navy; echoes the orange dental chair in the hero photo.
        ember: {
          DEFAULT: "#f05a28",
          dark: "#c74318",
          light: "#fdede6",
        },
        ice: "#f4f8fb",
        mist: "#e8f1f7",
        mint: "#d5f0e4",
        gold: "#e8a317",
        ink: "#0e1e2e",
        muted: "#51606e",
      },
      fontFamily: {
        display: ['"Sora"', '"Inter"', "sans-serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
