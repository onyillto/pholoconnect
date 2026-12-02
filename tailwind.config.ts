import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pholo: {
          green: "#16A34A",
          "green-dark": "#15803D",
          "green-light": "#22C55E",
          black: "#0A0A0A",
          gray: "#1F2937",
          /** Readable secondary text on white (avoid /50 greys in sunlight) */
          muted: "#52525B",
          "muted-strong": "#3F3F46",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;