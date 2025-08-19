"use client";

import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import Logo from "./logo";
import { HiMenu, HiX } from "react-icons/hi";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-black text-white shadow-md fixed w-full z-50">
      <div className="flex items-center justify-between px-6 py-4">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 text-sm uppercase font-semibold">
          <Link href="#projects" className="hover:text-accent transition-colors">Projects</Link>
          <Link href="#skills" className="hover:text-accent transition-colors">Skills</Link>
          <Link href="#about" className="hover:text-accent transition-colors">About</Link>
          <Link href="#contact" className="hover:text-accent transition-colors">Contact</Link>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button onClick={toggleMenu} className="focus:outline-none">
            {isOpen ? <HiX className="text-2xl" /> : <HiMenu className="text-2xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden px-6 pb-4 flex flex-col space-y-4 bg-black text-sm font-semibold uppercase">
          <Link href="#projects" onClick={() => setIsOpen(false)} className="hover:text-accent">Projects</Link>
          <Link href="#skills" onClick={() => setIsOpen(false)} className="hover:text-accent">Skills</Link>
          <Link href="#about" onClick={() => setIsOpen(false)} className="hover:text-accent">About</Link>
          <Link href="#contact" onClick={() => setIsOpen(false)} className="hover:text-accent">Contact</Link>
        </nav>
      )}
    </header>
  );
}
