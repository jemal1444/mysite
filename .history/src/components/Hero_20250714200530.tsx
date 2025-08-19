"use client";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20">
      <motion.h1
        className="text-5xl font-bold mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Hi, I'm Jemal Eyasu 👋
      </motion.h1>
      <motion.p
        className="text-xl max-w-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        A full stack developer specializing in modern web and mobile app development.
      </motion.p>
    </section>
  );
}
