"use client";
import { projects } from "@/lib/data";
import { motion } from "framer-motion";

export const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6 bg-dark text-light">
      <h2 className="text-3xl font-bold mb-10 text-center">Projects</h2>
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {projects.map((proj, i) => (
          <motion.a
            key={i}
            href={proj.link}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-700 p-6 rounded-xl hover:bg-gray-900 transition"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-xl font-semibold mb-2 text-primary">{proj.title}</h3>
            <p className="text-gray-400">{proj.description}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
};
