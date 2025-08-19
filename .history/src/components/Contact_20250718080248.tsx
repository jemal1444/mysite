"use client";

import { Github, Mail, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const iconVariants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.2,
    transition: { type: "spring", stiffness: 300 },
  },
};

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-[#111] text-white">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <p className="mb-10 text-gray-400">
          Feel free to reach out to me through any of the platforms below.
        </p>

        <div className="flex justify-center gap-8">
          {/* GitHub */}
          <motion.a
            href="https://github.com/jemaleyasu"
            target="_blank"
            rel="noopener noreferrer"
            variants={iconVariants}
            initial="initial"
            whileHover="hover"
            className="hover:text-purple-500 transition duration-300"
            aria-label="GitHub"
          >
            <Github size={36} />
          </motion.a>

          {/* Gmail */}
          <motion.a
            href="mailto:jemaleyasu@gmail.com"
            variants={iconVariants}
            initial="initial"
            whileHover="hover"
            className="hover:text-purple-500 transition duration-300"
            aria-label="Gmail"
          >
            <Mail size={36} />
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            href="https://www.linkedin.com/in/jemaleyasu"
            target="_blank"
            rel="noopener noreferrer"
            variants={iconVariants}
            initial="initial"
            whileHover="hover"
            className="hover:text-purple-500 transition duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin size={36} />
          </motion.a>
        </div>
      </div>
    </section>
  );
};
