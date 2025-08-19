"use client";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-black text-white shadow-md fixed w-full z-50">
      <h1 className="text-2xl font-bold">Jemal Eyasu</h1>
      <nav className="hidden md:flex space-x-6 text-sm uppercase font-semibold">
        <Link href="#projects">Projects</Link>
        <Link href="#skills">Skills</Link>
        <Link href="#about">About</Link>
        <Link href="#contact">Contact</Link>
      </nav>
      <ThemeToggle />
    </header>
  );
}
