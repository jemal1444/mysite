"use client";

import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import Logo from "./logo"; // ✅ import your custom logo

export function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-black text-white shadow-md fixed w-full z-50">
      <Logo /> {/* ✅ replaces <h1>Jemal Eyasu</h1> */}

      <nav className="hidden md:flex space-x-6 text-sm uppercase font-semibold">
        <Link href="#projects" className="hover:text-accent transition-colors">
          Projects
        </Link>
        <Link href="#skills" className="hover:text-accent transition-colors">
          Skills
        </Link>
        <Link href="#about" className="hover:text-accent transition-colors">
          About
        </Link>
        <Link href="#contact" className="hover:text-accent transition-colors">
          Contact
        </Link>
      </nav>

      <ThemeToggle />
    </header>
  );
}
