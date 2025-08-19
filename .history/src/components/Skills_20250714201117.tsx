"use client";
import { skills } from "@/lib/data";
import { motion } from "framer-motion";

export const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 bg-[#111] text-white">
      <h2 className="text-3xl font-bold mb-10 text-center">Skills</h2>
      <motion.div
        className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.05,
            },
          },
        }}
      >
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            className="bg-gray-800 text-white px-4 py-2 rounded-full shadow-sm text-sm"
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            {skill}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
