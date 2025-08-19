"use client";

import { Github, Mail, Linkedin } from "lucide-react";
import { motion, Easing } from "framer-motion";

const customEase: Easing = [0.25, 0.1, 0.25, 1];

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: customEase },
  },
};

const iconVariants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.15,
    boxShadow: "0 0 20px rgba(168, 85, 247, 0.7)",
    transition: { type: "spring" as const, stiffness: 300 },
  },
};

export const Contact = () => {
  return (
    <motion.section
      id="contact"
      className="py-12 px-6 text-white bg-gradient-to-r from-blue-700 via-blue-800 to-blue-900"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <p className="mb-10 text-gray-300">
          Reach out to me via any of the platforms below.
        </p>

        <div className="flex justify-center gap-10">
          {/* GitHub */}
          <motion.a
            href="https://github.com/jemaleyasu"
            target="_blank"
            rel="noopener noreferrer"
            variants={iconVariants}
            initial="initial"
            whileHover="hover"
            className="p-4 rounded-full border-2 border-purple-500 transition duration-300 hover:shadow-[0_0_25px_#a855f7]"
            aria-label="GitHub"
          >
            <Github size={28} />
          </motion.a>

          {/* Gmail */}
          <motion.a
            href="mailto:jemaleyasu@gmail.com"
            variants={iconVariants}
            initial="initial"
            whileHover="hover"
            className="p-4 rounded-full border-2 border-purple-500 transition duration-300 hover:shadow-[0_0_25px_#a855f7]"
            aria-label="Gmail"
          >
            <Mail size={28} />
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            href="https://www.linkedin.com/in/jemaleyasu"
            target="_blank"
            rel="noopener noreferrer"
            variants={iconVariants}
            initial="initial"
            whileHover="hover"
            className="p-4 rounded-full border-2 border-purple-500 transition duration-300 hover:shadow-[0_0_25px_#a855f7]"
            aria-label="LinkedIn"
          >
            <Linkedin size={28} />
          </motion.a>
        </div>
      </div>
    </motion.section>
  );
};
