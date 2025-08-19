/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#9333ea", // violet
        dark: "#0a0a0a",
        light: "#f5f5f5",
      },
    },
  },
  darkMode: 'class',
  plugins: [],
};
