// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        dark: "#0a0a0a",
        light: "#f5f5f5",
        primary: "#9333ea",
      },
    },
  },
  darkMode: "class",
  plugins: [],
};
export default config;