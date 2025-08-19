"use client";

import { skills } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaSearch } from "react-icons/fa";

const statements = [
  // ... your full list here ...
  "things i'm proud of",
  "being a husband & father",
  "graduated with honors in computer engineering",
  "built vercel devrel during 1 → $200M+ ARR",
  "helped grow next.js community to 1.3+ million active devs",
  "smol investor in startups like bun, supabase, and linear",
  "can play guitar, piano, and drums (not at the same time)",
  "won a guitar hero (yes the video game) competition when i was 16",
  "won a state championship in track (high school glory days)",
  "things i believe",
  "shipping fast beats the best strategy",
  "speed is a superpower",
  "create a bias toward shipping",
  "small teams ship faster",
  "ai-native teams will move 10x faster than those not willing to change",
  "landings > launches (i.e. product adoption > shipping code)",
  "listen, build, ship, tell the customer, then repeat forever",
  "you have no career ceiling",
  "grit > talent",
  "there's no substitute for putting in the hours",
  "get 1% better every day",
  "be ruthlessly truth seeking",
  "the truth can be painful",
  "you can just change your mind if wrong",
  "have strong opinions, loosely held",
  "maximize your exposure hours",
  '"anecdata" > data',
  "seek the collective truth, not just one opinion",
  "communication is the job",
  "clear writing is clear thinking",
  "everyone (yes, you) needs to become a better writer",
  "leaders step up to provide clarity when absent",
  "be the person taking notes, even if it's just for yourself",
  "mismatched expectations lead to sadness",
  "slack pro tip: anticipate objections before hitting send, then address them",
  "education is the best form of developer marketing",
  "be authentic and own your failures",
  'never use the word "webinar" ever again',
  "being helpful compounds",
  "leadership means owning outcomes beyond the org chart",
  "influence > titles",
  "leaders have to do the work themselves and delegate",
  "you can write your own playbook",
  "study what worked for others, then take your own path",
  "work can also be your hobby",
  "this doesn't mean you can't have other hobbies",
  "passion + boundaries > mythical \"work-life balance\"",
  "your best work comes from following your curiosity",
  "demos > memos",
  "you could have built a prototype in v0 during the meeting",
  "only ship things you're excited about yourself",
  "hiring is what separates good leaders from great",
  "there are two hiring answers: hell yes or no",
  "growth potential > current skill",
  "hire people you can learn from",
  "hire people you would someday be happy working for",
  "favorite interview question: what work are you most proud of?",
  "always try to assume good intent",
  "lead with empathy",
  "they might just be having a bad day",
  "criticism is good feedback if you listen unemotionally",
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
