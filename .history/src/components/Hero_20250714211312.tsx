"use client";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="h-screen flex flex-col items-center justify-center text-center px-6">
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold mb-4 text-white"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Hi, I&#39;m Jemal Eyasu 👋
      </motion.h1>
      <motion.p
        className="text-lg md:text-xl max-w-2xl text-gray-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Full Stack Developer building scalable, secure, and beautiful apps using React, Next.js, and cloud technologies.
      </motion.p>
    </section>
  );
}
