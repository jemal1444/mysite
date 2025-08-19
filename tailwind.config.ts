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
        accent: "#00FFFF", // Optional neon accent color for glow/hover
      },
      dropShadow: {
        glow: "0 0 10px rgba(255, 255, 255, 0.8)",
      },
      animation: {
        pulsefast: "pulse 1.2s linear infinite",
      },
    },
  },
  darkMode: "class",
  plugins: [],
};

export default config;
