"use client";

import { Mail, Github, Linkedin } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-[#111] text-white">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <p className="mb-10 text-gray-400">
          Lets connect! Reach out via GitHub, Gmail, or LinkedIn.
        </p>

        <div className="flex justify-center gap-6">
          {/* GitHub */}
          <a
            href="https://github.com/jemal1444"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-500 transition"
          >
            <Github size={32} />
          </a>

          {/* Gmail */}
          <a
            href="mailto:jemaldevo@gmail.com"
            className="hover:text-purple-500 transition"
          >
            <Mail size={32} />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/jemaleyasu"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-500 transition"
          >
            <Linkedin size={32} />
          </a>
        </div>
      </div>
    </section>
  );
};
