"use client";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-24 px-6 text-center flex flex-col items-center justify-center bg-transparent">
      {/* Video background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-[-2]"
        style={{ opacity: 1, filter: "none" }}
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Content */}
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold mb-4 text-white"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Hi, I&#39;m Jemal Eyasu 👋
      </motion.h1>
      <motion.p
        className="max-w-2xl text-white text-lg md:text-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Full Stack Developer building scalable, secure, and beautiful apps using React, Next.js, and cloud technologies.
      </motion.p>
    </section>
  );
}
