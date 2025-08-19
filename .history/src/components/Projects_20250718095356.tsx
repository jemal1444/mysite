"use client";

import React, { useState } from "react";
import { projects } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";
import { FaCode, FaServer, FaLaptopCode } from "react-icons/fa";

const categories = ["All", "Frontend", "Backend", "Full Stack"];

const categoryColors: Record<string, string> = {
  All: "text-gray-700 dark:text-gray-300",
  Frontend: "text-blue-500",
  Backend: "text-green-500",
  "Full Stack": "text-purple-600",
};

const categoryGlows: Record<string, string> = {
  All: "shadow-[0_0_12px_rgba(128,128,128,0.5)]",
  Frontend: "shadow-[0_0_15px_rgba(59,130,246,0.7)]",  // Blue glow
  Backend: "shadow-[0_0_15px_rgba(34,197,94,0.7)]",   // Green glow
  "Full Stack": "shadow-[0_0_15px_rgba(168,85,247,0.7)]", // Purple glow
};

const categoryIcons: Record<string, React.ReactElement | null> = {
  Frontend: <FaLaptopCode className="inline mr-2" />,
  Backend: <FaServer className="inline mr-2" />,
  "Full Stack": <FaCode className="inline mr-2" />,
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
      className="relative py-16 px-6 overflow-hidden text-gray-900 dark:text-white bg-white dark:bg-gray-900"
    >
      {/* Glowing white blurred background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-30"
        style={{
          background:
            "radial-gradient(circle at top left, rgba(255, 255, 255, 0.6), transparent 70%), radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.6), transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <h2 className="text-3xl font-bold mb-10 text-center drop-shadow-md text-gray-900 dark:text-white">
        Projects
      </h2>

      {/* Filter buttons with colorful glow */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-full border-2 font-semibold transition
              ${
                filter === cat
                  ? `bg-white dark:bg-gray-800 border-transparent text-white ${categoryGlows[cat]}`
                  : `bg-transparent border-gray-300 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700`
              }
            `}
            style={{
              color: filter === cat ? (categoryColors[cat] || "white") : undefined,
              boxShadow: filter === cat ? categoryGlows[cat].replace("shadow-", "") : "none",
            }}
          >
            <span
              className={`${categoryColors[cat]} mr-2 inline-block align-middle text-lg`}
              aria-hidden="true"
            >
              {categoryIcons[cat]}
            </span>
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid with glowing cards */}
      <motion.div
        className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.15 } },
        }}
      >
        {filteredProjects.map((proj) => {
          const glowColor =
            proj.category === "Frontend"
              ? "shadow-[0_0_25px_rgba(59,130,246,0.7)]"
              : proj.category === "Backend"
              ? "shadow-[0_0_25px_rgba(34,197,94,0.7)]"
              : "shadow-[0_0_25px_rgba(168,85,247,0.8)]";

          return (
            <motion.div
              key={proj.title}
              className={`bg-white dark:bg-[#1c1c2b] border-l-8 p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 cursor-pointer border-transparent ${glowColor}`}
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0 },
              }}
              onClick={() => setSelectedProject(proj)}
            >
              <h3
                className={`text-xl font-semibold mb-3 flex items-center ${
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
              <p className="text-gray-700 dark:text-gray-300 mb-2">{proj.description}</p>
              <p className="text-sm italic text-gray-400">{proj.tech.join(", ")}</p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-6"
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
              <p className="mb-4 text-gray-700 dark:text-gray-300">{selectedProject.description}</p>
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
                className="inline-block bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 transition"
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
