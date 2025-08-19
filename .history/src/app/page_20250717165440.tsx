"use client";

import React, { useState, useMemo } from "react";
import { projects, skills } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";
import { FaCode, FaServer, FaLaptopCode } from "react-icons/fa";

const categories = ["All", "Frontend", "Backend", "Full Stack"];

const categoryIcons: Record<string, React.ReactElement | null> = {
  Frontend: <FaLaptopCode className="inline text-blue-500 mr-2" />,
  Backend: <FaServer className="inline text-green-500 mr-2" />,
  "Full Stack": <FaCode className="inline text-purple-600 mr-2" />,
  All: null,
};

export default function PortfolioPage() {
  // Nav active section state (optional enhancement)
  // Projects filter
  const [filter, setFilter] = useState("All");

  // Modal for selected project
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  // Skills search state
  const [skillSearch, setSkillSearch] = useState("");

  // Filtered projects by category
  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  // Filtered skills by search
  const filteredSkills = useMemo(() => {
    if (!skillSearch.trim()) return skills;
    return skills.filter((skill) =>
      skill.toLowerCase().includes(skillSearch.toLowerCase())
    );
  }, [skillSearch]);

  return (
    <main className="min-h-screen bg-[#111] text-white font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-black bg-opacity-90 backdrop-blur-md z-50 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-center gap-12 py-4 uppercase tracking-wide text-sm font-semibold">
          {["Projects", "Skills", "About", "Contact"].map((section) => (
            <a
              key={section}
              href={`#${section.toLowerCase()}`}
              className="hover:text-purple-400 transition"
            >
              {section}
            </a>
          ))}
        </div>
      </nav>

      {/* Spacer for fixed nav */}
      <div className="h-16"></div>

      {/* Projects Section */}
      <section
        id="projects"
        className="relative py-16 px-6 max-w-6xl mx-auto"
      >
        <h2 className="text-3xl font-bold mb-8 text-center text-purple-400 drop-shadow-lg">
          Projects
        </h2>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
                filter === cat
                  ? "bg-purple-600 text-white shadow-md shadow-purple-500/60"
                  : "bg-gray-900 border-gray-700 text-gray-300 hover:bg-gray-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {filteredProjects.map((proj) => (
            <motion.div
              key={proj.title}
              className={`bg-gray-900 border-l-8 p-6 rounded-xl shadow-lg cursor-pointer
                ${
                  proj.category === "Frontend"
                    ? "border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.7)]"
                    : proj.category === "Backend"
                    ? "border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.7)]"
                    : "border-purple-600 shadow-[0_0_15px_rgba(168,85,247,0.7)]"
                }
              `}
              onClick={() => setSelectedProject(proj)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <h3
                className={`text-xl font-semibold mb-2 flex items-center ${
                  proj.category === "Frontend"
                    ? "text-blue-400"
                    : proj.category === "Backend"
                    ? "text-green-400"
                    : "text-purple-400"
                }`}
              >
                {categoryIcons[proj.category]}
                {proj.title}
              </h3>
              <p className="text-gray-300 mb-3">{proj.description}</p>
              <p className="text-sm text-gray-500 italic">
                {proj.tech.join(", ")}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Modal for project details */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="bg-gray-900 rounded-lg max-w-xl w-full p-6 relative"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-white text-3xl font-bold focus:outline-none"
                  aria-label="Close modal"
                >
                  &times;
                </button>
                <h2 className="text-2xl font-bold mb-4 text-purple-400">
                  {selectedProject.title}
                </h2>
                <p className="mb-4 text-gray-300">{selectedProject.description}</p>
                <div className="mb-4">
                  <strong>Technologies:</strong>{" "}
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="inline-block bg-purple-700 text-purple-200 rounded-full px-3 py-1 text-sm mr-2 mb-2"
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

      {/* Skills Section */}
      <section
        id="skills"
        className="py-16 px-6 max-w-4xl mx-auto"
      >
        <h2 className="text-3xl font-bold mb-8 text-center text-purple-400 drop-shadow-lg">
          Skills
        </h2>

        <input
          type="text"
          placeholder="Search skills..."
          className="w-full max-w-md mx-auto mb-8 rounded-md bg-gray-900 text-white px-4 py-2 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={skillSearch}
          onChange={(e) => setSkillSearch(e.target.value)}
        />

        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.05 } },
          }}
        >
          {filteredSkills.map((skill, i) => (
            <motion.div
              key={skill}
              className="bg-purple-700 text-purple-100 px-4 py-2 rounded-full shadow-md text-sm cursor-default select-none"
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

      {/* About Section */}
      <section
        id="about"
        className="py-16 px-6 max-w-3xl mx-auto text-center"
      >
        <h2 className="text-3xl font-bold mb-6 text-purple-400 drop-shadow-lg">
          About Me
        </h2>
        <p className="text-gray-300 text-lg leading-relaxed">
          I’m a passionate full-stack developer with expertise in modern web technologies. I love building beautiful, fast, and accessible web apps. My experience includes working with startups and enterprise-grade systems.
        </p>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-16 px-6 max-w-3xl mx-auto"
      >
        <h2 className="text-3xl font-bold mb-6 text-purple-400 drop-shadow-lg text-center">
          Contact
        </h2>
        <form
          className="flex flex-col gap-4 max-w-md mx-auto"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Message sent! (demo only)");
          }}
        >
          <input
            type="text"
            placeholder="Your name"
            required
            className="px-4 py-2 rounded-md bg-gray-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="email"
            placeholder="Your email"
            required
            className="px-4 py-2 rounded-md bg-gray-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <textarea
            placeholder="Your message"
            required
            rows={5}
            className="px-4 py-2 rounded-md bg-gray-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
          />
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-md shadow-md transition"
          >
            Send Message
          </button>
        </form>
      </section>

      <footer className="py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Jemal Eyasu. All rights reserved.
      </footer>
    </main>
  );
}
