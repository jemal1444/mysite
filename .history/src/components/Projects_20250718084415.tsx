"use client";

import React, { useState } from "react";
import { projects } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";
import { FaCode, FaServer, FaLaptopCode } from "react-icons/fa";

const categories = ["All", "Frontend", "Backend", "Full Stack"];

const categoryIcons: Record<string, React.ReactElement | null> = {
  Frontend: <FaLaptopCode className="inline text-blue-500 mr-2" />,
  Backend: <FaServer className="inline text-green-500 mr-2" />,
  "Full Stack": <FaCode className="inline text-purple-600 mr-2" />,
  All: null,
};

export const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="relative py-16 px-6 overflow-hidden text-gray-900 dark:text-white"
      style={{ background: "linear-gradient(135deg, #1e3a8a, #2563eb, #3b82f6)" }} // Blue gradient background
    >
      {/* Glowing animated background - subtle blue blur */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-30"
        style={{
          background:
            "radial-gradient(circle at top left, rgba(59, 130, 246, 0.5), transparent 70%), radial-gradient(circle at bottom right, rgba(37, 99, 235, 0.5), transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <h2 className="text-3xl font-bold mb-10 text-center drop-shadow-md text-white">
        Projects
      </h2>

      {/* Filter buttons */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
              filter === cat
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/40"
                : "bg-white dark:bg-gray-800 border-gray-300 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div
        className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.12 } },
        }}
      >
        {filteredProjects.map((proj) => (
          <motion.div
            key={proj.title}
            className={`bg-white dark:bg-[#1c1c2b] border-l-8 p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 cursor-pointer
              ${
                proj.category === "Frontend"
                  ? "border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                  : proj.category === "Backend"
                  ? "border-green-400 shadow-[0_0_20px_rgba(34,197,94,0.5)]"
                  : "border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.6)]"
              }
            `}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            onClick={() => setSelectedProject(proj)}
          >
            <h3
              className={`text-xl font-semibold mb-2 flex items-center ${
                proj.category === "Frontend"
                  ? "text-blue-600 dark:text-blue-400"
                  : proj.category === "Backend"
                  ? "text-green-600 dark:text-green-400"
                  : "text-purple-600 dark:text-purple-400"
              }`}
            >
              {categoryIcons[proj.category]}
              {proj.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">{proj.description}</p>
            <p className="mt-2 text-sm text-gray-400 italic">
              {proj.tech.join(", ")}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Modal for project details */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="bg-white dark:bg-gray-900 rounded-lg max-w-2xl w-full p-6 relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white text-2xl font-bold focus:outline-none"
                aria-label="Close modal"
              >
                &times;
              </button>
              <h2 className="text-2xl font-bold mb-4">{selectedProject.title}</h2>
              <p className="mb-4 text-gray-700 dark:text-gray-300">
                {selectedProject.description}
              </p>
              <div className="mb-4">
                <strong>Technologies:</strong>{" "}
                {selectedProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="inline-block bg-purple-200 dark:bg-purple-700 text-purple-800 dark:text-purple-200 rounded-full px-3 py-1 text-sm mr-2 mb-2"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
              >
                View Project
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
