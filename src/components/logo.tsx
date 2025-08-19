"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaCode } from "react-icons/fa";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2 group select-none">
      {/* Rotating Icon with Glow */}
      <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        className="text-accent text-2xl drop-shadow-glow"
      >
        <FaCode />
      </motion.div>

      {/* Gradient Animated Text */}
      <span className="text-xl md:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulsefast">
        Jemal
        <span className="text-white">.dev</span>
      </span>
    </Link>
  );
};

export default Logo;
