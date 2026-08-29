import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "./customComponent/CustomAnimation.jsx";
import TiltCard from "./3d/TiltCard.jsx";
import { achievements, education } from "../Data/Experience.js";
import { GraduationCap, Award, Trophy, Sparkles, BookOpen, Target, Terminal, Code2, ExternalLink } from "lucide-react";

function About() {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles size={14} />
            <span>01. Profile & Honors</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            About <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mt-3">
            Academic foundation, engineering philosophy, and competitive programming achievements.
          </p>
        </motion.div>

        {/* Profile Summary & Education Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Engineering Philosophy Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <TiltCard
              maxTilt={8}
              glare={true}
              scale={1.01}
              className="h-full bg-[#0e101c]/85 border border-white/10 hover:border-cyan-500/40 p-8 rounded-3xl backdrop-blur-xl shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                    <Terminal size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Engineering Mindset</h3>
                    <p className="text-xs text-gray-400 font-mono">Clean Architecture & Reliability</p>
                  </div>
                </div>

                <p className="text-gray-300 text-base leading-relaxed font-light mb-4">
                  I am a software engineer who treats <span className="text-cyan-300 font-medium">system reliability</span> and <span className="text-cyan-300 font-medium">user experience</span> as first priorities. I bridge the gap between competitive programming rigor and practical production engineering.
                </p>

                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Approaching every project with a test-first mindset and modular design, I thrive on translating complex backend challenges into seamless, secure, and intuitive frontend experiences.
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2 text-xs font-mono">
                <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-300">
                  ⚡ Test-First Development
                </span>
                <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-300">
                  🔒 Cryptographic Security
                </span>
                <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-300">
                  🚀 Low-Latency Systems
                </span>
              </div>
            </TiltCard>
          </motion.div>

          {/* Education Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <TiltCard
              maxTilt={8}
              glare={true}
              scale={1.01}
              className="h-full bg-[#0e101c]/85 border border-white/10 hover:border-purple-500/40 p-8 rounded-3xl backdrop-blur-xl shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
                    <GraduationCap size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Education</h3>
                    <p className="text-xs text-gray-400 font-mono">{education.period}</p>
                  </div>
                </div>

                <h4 className="text-lg font-bold text-white mb-1">
                  {education.institution}
                </h4>
                <p className="text-cyan-400 text-xs font-medium mb-5">
                  {education.degree}
                </p>

                <p className="text-xs text-gray-400 font-mono uppercase tracking-wider mb-2.5">
                  Relevant Coursework:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {education.coursework.map((course, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.04] border border-white/5 text-gray-300"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Competitive Programming & Achievements 4-Grid */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Trophy className="text-amber-400" size={20} />
            <h3 className="text-xl font-bold text-white">Honors & Competitive Milestones</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {achievements.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                <TiltCard
                  maxTilt={10}
                  glare={true}
                  scale={1.03}
                  className="h-full bg-[#0d0f1a]/90 border border-white/10 hover:border-amber-400/40 p-6 rounded-2xl backdrop-blur-xl shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-cyan-300">
                        {item.badge}
                      </span>
                      <Award size={18} className="text-amber-400" />
                    </div>

                    <p className="text-2xl font-extrabold text-white mb-1">
                      {item.stat}
                    </p>
                    <h4 className="text-sm font-bold text-gray-200 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-400 leading-relaxed font-light">
                      {item.detail}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
