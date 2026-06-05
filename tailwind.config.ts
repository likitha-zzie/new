import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        heading: ["var(--font-playfair)", "serif"],
        cursive: ["var(--font-great-vibes)", "cursive"],
      },
      colors: {
        gold: "var(--gold)",
        "gold-light": "var(--gold-light)",
        lavender: "var(--lavender)",
        "lavender-light": "var(--lavender-light)",
        teal: "var(--teal)",
        "teal-light": "var(--teal-light)",
      },
    },
  },
  plugins: [],
};

export default config;
