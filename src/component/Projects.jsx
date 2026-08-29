import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import projects from "../Data/Projects.js";
import { fadeUp } from "./customComponent/CustomAnimation.jsx";
import TiltCard from "./3d/TiltCard.jsx";
import { Github, ExternalLink, Sparkles, CheckCircle2, Shield, Layers, Smartphone, Terminal } from "lucide-react";

function Projects() {
  const [filter, setFilter] = useState("all");

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "systems", label: "Systems & Security" },
    { id: "fullstack", label: "Full Stack Web" },
    { id: "mobile", label: "Mobile Apps" },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles size={14} />
            <span>02. Featured Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Crafted <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mt-3">
            Explore recent software engineering projects spanning high-performance protocols, full-stack web platforms, and mobile apps.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                  filter === cat.id
                    ? "bg-white text-black font-semibold shadow-[0_0_20px_rgba(255,255,255,0.35)] scale-105"
                    : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid with 3D Tilt Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((p) => {
              const isCProtocol = p.id === "cprotocol" || p.title.toLowerCase().includes("cprotocol");

              return (
                <motion.div
                  key={p.id || p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  transition={{ duration: 0.5 }}
                >
                  <TiltCard
                    maxTilt={10}
                    glare={true}
                    scale={1.02}
                    className={`h-full bg-[#0d0f1a]/90 border rounded-3xl p-6 flex flex-col justify-between backdrop-blur-xl shadow-xl transition-all duration-300 ${
                      isCProtocol
                        ? "border-emerald-500/40 hover:border-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.15)]"
                        : "border-white/10 hover:border-cyan-500/40 shadow-[0_0_30px_rgba(6,182,212,0.08)]"
                    }`}
                  >
                    <div>
                      {/* Project Media Window */}
                      <div className="relative w-full h-52 sm:h-60 rounded-2xl overflow-hidden bg-black/60 border border-white/10 mb-6 group">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-full object-contain p-2 transition-transform duration-700 group-hover:scale-105"
                        />

                        {/* Top Badges (Status + Category) */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md border shadow-lg bg-emerald-500/20 border-emerald-500/50 text-emerald-300">
                            <CheckCircle2 size={13} className="text-emerald-400" />
                            <span>Completed</span>
                          </div>

                          <div className="px-3 py-1 rounded-full text-xs font-mono backdrop-blur-md bg-black/70 border border-white/20 text-gray-300">
                            {p.year}
                          </div>
                        </div>
                      </div>

                      {/* Title & Subtitle */}
                      <div className="mb-3">
                        <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                          {p.title}
                        </h3>
                        {p.subtitle && (
                          <p className="text-xs font-mono text-cyan-400 mt-1">
                            {p.subtitle}
                          </p>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-gray-300 text-sm leading-relaxed mb-4 font-light">
                        {p.desc}
                      </p>

                      {/* Highlights */}
                      {p.highlights && (
                        <div className="mb-5 space-y-1.5 border-t border-b border-white/5 py-3">
                          {p.highlights.map((hl, hIdx) => (
                            <div key={hIdx} className="flex items-start gap-2 text-xs text-gray-400">
                              <span className="text-cyan-400 font-bold mt-0.5">•</span>
                              <span>{hl}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Tech Badges & Links Footer */}
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {p.tech.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.04] border border-white/10 text-gray-300 hover:border-cyan-400/40 hover:text-white transition"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                        {p.github && (
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-medium border border-white/15 hover:border-white/40 transition-all hover:scale-[1.02]"
                          >
                            <Github size={16} />
                            <span>Source Code</span>
                          </a>
                        )}

                        {p.live ? (
                          <a
                            href={p.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs sm:text-sm font-semibold transition-all hover:scale-[1.02]"
                          >
                            <ExternalLink size={16} />
                            <span>Live Demo</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
