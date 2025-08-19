"use client";

import { skills } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaSearch } from "react-icons/fa";

const statements = [
  // ... your full list here ...
  ""Built scalable web apps that serve millions",
  "Engineered systems with security and performance in mind",
  "Contributed to open source and developer communities",
  "Helped grow developer ecosystems with mentorship and talks",
  "Ship quality features fast without sacrificing maintainability",
  "Mastered both frontend and backend domains",
  "Constantly learning new frameworks and tools",
  "Advocate for clean, readable, and well-tested code",
  "Believe in shipping early and iterating often",
  "Speed and agility beat perfect planning",
  "Small teams with strong focus deliver the best software",
  "Automate repetitive tasks to free brainpower for creativity",
  "AI will accelerate developer productivity tenfold",
  "User experience is as important as technical correctness",
  "Listen to users, ship solutions, and iterate based on feedback",
  "There’s no ceiling in software engineering — always room to grow",
  "Grit and perseverance outshine raw talent",
  "There’s no substitute for deep focus and deliberate practice",
  "Strive to improve 1% every day",
  "Embrace ruthlessness in finding and fixing bugs",
  "The truth in code and design can be painful but necessary",
  "Be willing to pivot when data shows you’re wrong",
  "Hold strong opinions loosely and remain open to new ideas",
  "Maximize your code review and collaboration hours",
  '"Anecdotal data" can kickstart insights, but validate with real metrics',
  "Seek collective code ownership, not heroics",
  "Clear communication is the foundation of great teams",
  "Writing good docs and comments is a form of clear thinking",
];

export const Skills = () => {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Search/filter state
  const [filterText, setFilterText] = useState("");

  // Auto-rotate handler
  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setIndex((i) => (i + 1) % statements.length);
      }, 4000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused]);

  // Manual navigation functions
  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + statements.length) % statements.length);
  }, []);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % statements.length);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next]);

  // Filtered skills based on input
  const filteredSkills = skills.filter((skill) =>
    skill.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <section id="skills" className="py-20 px-6 bg-[#111] text-white">
      <h2 className="text-3xl font-bold mb-10 text-center">Skills</h2>

      {/* Search input */}
      <div className="max-w-md mx-auto mb-8 relative">
        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        <input
          type="text"
          placeholder="Search skills..."
          className="w-full bg-gray-800 text-white rounded-full pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-600"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          aria-label="Search skills"
        />
      </div>

      {/* Skill badges */}
      <motion.div
        className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.05 } },
        }}
      >
        {filteredSkills.length > 0 ? (
          filteredSkills.map((skill, i) => (
            <motion.div
              key={i}
              className="bg-gray-800 text-white px-4 py-2 rounded-full shadow-sm text-sm cursor-default select-none"
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              {skill}
            </motion.div>
          ))
        ) : (
          <p className="text-gray-400 text-center w-full">No skills found.</p>
        )}
      </motion.div>

      {/* Animated statements carousel with arrows */}
      <div
        className="flex justify-center items-center min-h-[80px] px-4 max-w-4xl mx-auto gap-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-label="Animated statements about Jemal Eyasu with manual navigation"
      >
        {/* Prev Button */}
        <button
          onClick={prev}
          aria-label="Previous statement"
          className="text-purple-400 hover:text-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600 rounded p-1"
        >
          <FaChevronLeft size={24} />
        </button>

        {/* Animated Text */}
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="bg-gradient-to-r from-purple-700 via-purple-600 to-purple-800 text-white px-8 py-3 rounded-full text-center shadow-lg font-semibold text-base sm:text-lg select-none flex items-center gap-3 max-w-[90%]"
          >
            <FaQuoteLeft className="text-xl opacity-70" />
            <span>{statements[index]}</span>
          </motion.div>
        </AnimatePresence>

        {/* Next Button */}
        <button
          onClick={next}
          aria-label="Next statement"
          className="text-purple-400 hover:text-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600 rounded p-1"
        >
          <FaChevronRight size={24} />
        </button>
      </div>
    </section>
  );
};
