import React from "react";
import { motion } from "framer-motion";
import { experiences } from "../Data/Experience.js";
import { fadeUp } from "./customComponent/CustomAnimation.jsx";
import TiltCard from "./3d/TiltCard.jsx";
import { Briefcase, Sparkles, MapPin, Calendar, CheckCircle2, Cpu } from "lucide-react";

function Experience() {
  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles size={14} />
            <span>02. Industry & Research</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Engineering <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mt-3">
            Production-grade backend engineering, power grid telemetry APIs, and AI forecasting integrations.
          </p>
        </motion.div>

        {/* Experience List */}
        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <TiltCard
                maxTilt={6}
                glare={true}
                scale={1.01}
                className="bg-[#0e101c]/90 border border-emerald-500/30 hover:border-emerald-400/60 p-8 sm:p-10 rounded-3xl backdrop-blur-2xl shadow-2xl transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6 border-b border-white/10 pb-6">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-mono mb-3">
                      <Cpu size={14} />
                      <span>{exp.type}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                      {exp.role}
                    </h3>
                    <p className="text-cyan-400 font-medium text-sm sm:text-base mt-1">
                      {exp.mentor}
                    </p>
                  </div>

                  <div className="flex flex-wrap lg:flex-col lg:items-end gap-2 text-xs font-mono text-gray-400">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-300">
                      <Calendar size={13} className="text-cyan-400" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-300">
                      <MapPin size={13} className="text-cyan-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 font-light">
                  {exp.desc}
                </p>

                {/* Key Bullet Points */}
                <div className="space-y-3 mb-8">
                  {exp.points.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/40">
                        <CheckCircle2 size={13} />
                      </div>
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {exp.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] border border-white/10 text-gray-300 hover:border-emerald-400/50 hover:text-white transition"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
