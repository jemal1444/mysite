"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const phrases = [
  "Full Stack Developer",
  "React & Next.js Expert",
  "Cloud & Kubernetes Enthusiast",
  "Building scalable, secure apps",
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Typing effect logic
  useEffect(() => {
    const currentPhrase = phrases[index];
    let timeout: NodeJS.Timeout;

    if (!deleting) {
      // typing
      timeout = setTimeout(() => {
        setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
        if (displayedText.length + 1 === currentPhrase.length) {
          setDeleting(true);
          setTimeout(() => setDeleting(true), 1000);
        }
      }, 120);
    } else {
      // deleting
      timeout = setTimeout(() => {
        setDisplayedText(currentPhrase.slice(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setDeleting(false);
          setIndex((i) => (i + 1) % phrases.length);
        }
      }, 80);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, deleting, index]);

  return (
    <section className="relative overflow-hidden py-28 px-6 flex flex-col items-center justify-center min-h-[80vh] text-center bg-transparent">
      {/* Video background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-[-2]"
        style={{ opacity: 0.85, filter: "brightness(0.7) contrast(1.2)" }}
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Animated intro */}
      <motion.h1
        className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent mb-6"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {displayedText}
        <span className="blinking-cursor">|</span>
      </motion.h1>

      {/* Subheading */}
      <motion.p
        className="max-w-xl text-white/80 text-lg sm:text-xl mb-10 px-4 sm:px-0"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        Passionate about crafting performant, accessible, and scalable digital experiences with modern web technologies.
      </motion.p>

      {/* Call to Action */}
      <motion.a
        href="#contact"
        className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        Let's Connect
      </motion.a>

      <style jsx>{`
        .blinking-cursor {
          font-weight: 900;
          font-size: 2.5rem;
          color: #e0e0e0;
          animation: blink 1.2s steps(2, start) infinite;
          user-select: none;
        }

        @keyframes blink {
          0%, 50% {
            opacity: 1;
          }
          50.01%, 100% {
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
