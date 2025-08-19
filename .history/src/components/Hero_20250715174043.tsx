"use client";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-24 px-6 text-center flex flex-col items-center justify-center">
      {/* Video background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-[-2] opacity-40"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Optional overlay for better contrast */}
      <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-30 z-[-1]" />

      {/* Content */}
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold mb-4 
          bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 
          bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(255,100,150,0.7)]"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Hi, I&#39;m Jemal Eyasu 👋
      </motion.h1>
      <motion.p
        className="text-lg max-w-2xl text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Full Stack Developer building scalable, secure, and beautiful apps using React, Next.js, and cloud technologies.
      </motion.p>
    </section>
  );
}
