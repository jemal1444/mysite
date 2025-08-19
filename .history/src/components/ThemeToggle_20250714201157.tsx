"use client";
import { useEffect, useState } from "react";

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="ml-4 p-2 rounded-full border border-gray-500 hover:border-white"
      aria-label="Toggle Theme"
    >
      {isDark ? "🌙" : "☀️"}
    </button>
  );
};
