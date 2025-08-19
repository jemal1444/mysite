// src/components/logo.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaCode } from "react-icons/fa";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        className="text-accent text-2xl"
      >
        <FaCode />
      </motion.div>
      <span className="text-xl md:text-2xl font-extrabold tracking-tight text-white group-hover:text-accent transition-colors">
        <span className="text-accent">Jemal</span>
        <span className="text-white">.dev</span>
      </span>
    </Link>
  );
};

export default Logo;
