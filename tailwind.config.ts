import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep petrol — the clinic's primary colour (clinical, calm,
        // porcelain-clean; deliberately NOT the previous clinics' forest
        // green, plum, navy or terracotta). Aqua secondary, coral CTA.
        navy: {
          50: "#eef7f7",
          100: "#d7ecec",
          200: "#aed9d9",
          300: "#7cc0c4",
          400: "#45a3ab",
          500: "#1f8a96",
          600: "#14707e",
          700: "#0f5a68",
          800: "#0c4756",
          900: "#0a3a4a",
          950: "#062631",
        },
        // Coral — the accent (buttons, highlights), used sparingly.
        accent: {
          DEFAULT: "#e4572e",
          dark: "#c7431f",
          light: "#fdeee8",
        },
        aqua: "#0e9488",
        ice: "#fbfdfc",
        mist: "#eaf4f2",
        gold: "#c9a227",
        ink: "#102a33",
        muted: "#4a6572",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Inter"', "sans-serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
        quote: ['"Fraunces"', "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
