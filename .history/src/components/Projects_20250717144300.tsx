"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// Your new projects data (you can move this to lib/data.ts if you prefer)
const projects = [
  {
    title: "Stock Management System",
    description: "A scalable system to efficiently manage inventory and stock levels.",
    tech: ["React", "Node.js", "MongoDB"],
    category: "Full Stack",
    link: "#",
  },
  {
    title: "E-commerce Platform",
    description: "A feature-rich e-commerce platform with secure payments and dynamic product listings.",
    tech: ["Next.js", "Stripe API", "PostgreSQL"],
    category: "Full Stack",
    link: "#",
  },
  {
    title: "Real Chatting System",
    description: "Realtime chat app with Socket.IO, JWT authentication, and message persistence.",
    tech: ["React", "Socket.IO", "MongoDB", "Express"],
    category: "Full Stack",
    link: "#",
  },
  // Add more projects here or import from your data file
];

const categories = ["All", "Frontend", "Backend", "Full Stack"];

// Color map by category
const categoryColors: Record<string, string> = {
  Frontend: "border-blue-400",
  Backend: "border-green-400",
  "Full Stack": "border-purple-500",
  All: "border-gray-300",
};

export const Projects = () => {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="relative py-20 px-6 overflow-hidden text-gray-900 dark:text-white"
    >
      {/* Animated Gradient Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600 opacity-30 animate-gradient-x"
        style={{
          backgroundSize: "200% 200%",
        }}
      />

      <h2 className="text-3xl font-bold mb-10 text-center">Projects</h2>

      {/* Filter Buttons */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
              filter === cat
                ? "bg-purple-600 text-white"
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
          visible: {
            transition: {
              staggerChildren: 0.12,
            },
          },
        }}
      >
        {filteredProjects.map((proj, i) => (
          <motion.a
            key={i}
            href={proj.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`
              bg-white dark:bg-[#1c1c2b] border-l-8 
              p-6 rounded-xl hover:bg-gray-100 dark:hover:bg-[#2d2d44] 
              transition duration-300 shadow-sm hover:shadow-lg
              ${categoryColors[proj.category] || "border-gray-300"}
            `}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <h3 className={`text-xl font-semibold mb-2 ${
              proj.category === "Frontend" ? "text-blue-600 dark:text-blue-400" :
              proj.category === "Backend" ? "text-green-600 dark:text-green-400" :
              proj.category === "Full Stack" ? "text-purple-600 dark:text-purple-400" : "text-gray-700 dark:text-gray-300"
            }`}>
              {proj.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">{proj.description}</p>
            <p className="mt-2 text-sm text-gray-400 italic">{proj.tech.join(", ")}</p>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
};
