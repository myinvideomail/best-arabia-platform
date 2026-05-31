import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        best: {
          navy: "#071727",
          green: "#006C35",
          emerald: "#0E8F55",
          red: "#D71920",
          gold: "#C99A2E",
          mist: "#F4F7F5",
          ink: "#132235"
        }
      },
      boxShadow: {
        premium: "0 24px 70px rgba(7, 23, 39, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
