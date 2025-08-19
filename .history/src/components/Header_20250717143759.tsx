"use client";

import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import Logo from "./logo";
import { HiMenu, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 },
  };

  return (
    <header className="bg-black text-white shadow-md fixed w-full z-50">
      <div className="flex items-center justify-between px-6 py-4">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 text-sm uppercase font-semibold">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-accent transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={toggleMenu}
            className="focus:outline-none"
            title="Open menu"
            aria-label="Open menu"
          >
            <HiMenu className="text-2xl" />
          </button>
        </div>
      </div>

      {/* Slide-in Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Blurred Backdrop */}
            <motion.div
              className="fixed inset-0 backdrop-blur-lg bg-black/30 z-40"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Slide-in Panel from left */}
            <motion.div
              className="fixed top-0 left-0 w-64 h-full bg-gray-900 z-50 shadow-lg px-6 py-4 flex flex-col"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold">Menu</h2>
                <button
                  onClick={toggleMenu}
                  title="Close menu"
                  aria-label="Close menu"
                >
                  <HiX className="text-2xl" />
                </button>
              </div>

              <nav className="flex flex-col gap-4 text-sm uppercase font-semibold mt-4">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    variants={navVariants}
                    initial="hidden"
                    animate="show"
                    exit="hidden"
                    transition={{ delay: index * 0.1, type: "spring", stiffness: 300 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="hover:text-accent hover:underline underline-offset-4 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
