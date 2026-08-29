import React from "react";
import { motion } from "framer-motion";
import { skillCategories } from "../Data/Skills.js";
import { fadeUp } from "./customComponent/CustomAnimation.jsx";
import TiltCard from "./3d/TiltCard.jsx";
import { Sparkles, Terminal, Code2, Database, Cpu, Wrench } from "lucide-react";

function Skills() {
  const getCategoryIcon = (catName) => {
    switch (catName) {
      case "Languages":
        return <Terminal className="text-cyan-400" size={20} />;
      case "Frontend & Mobile":
        return <Code2 className="text-purple-400" size={20} />;
      case "Backend & Systems":
        return <Database className="text-emerald-400" size={20} />;
      case "Core Computer Science":
        return <Cpu className="text-amber-400" size={20} />;
      default:
        return <Wrench className="text-blue-400" size={20} />;
    }
  };

  return (
    <section id="skills" className="py-24 relative z-10">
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
            <span>03. Technical Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Skills & <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">Proficiencies</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mt-3">
            A comprehensive overview of programming languages, modern frameworks, backend systems, and core computer science fundamentals.
          </p>
        </motion.div>

        {/* 4 Categorized 3D Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <TiltCard
                maxTilt={8}
                glare={true}
                scale={1.02}
                className="h-full bg-[#0d0f1a]/85 border border-white/10 hover:border-cyan-500/40 rounded-3xl p-7 backdrop-blur-xl shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                        {getCategoryIcon(cat.category)}
                      </div>
                      <h3 className="text-xl font-bold text-white tracking-wide">
                        {cat.category}
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-gray-400">
                      {cat.items.length} Techs
                    </span>
                  </div>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {cat.items.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="group flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/30 hover:bg-white/[0.07] transition-all duration-200"
                      >
                        <span className="text-xs sm:text-sm font-medium text-gray-200 group-hover:text-white transition-colors truncate">
                          {skill.name}
                        </span>
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded-md shrink-0 ml-1.5 ${
                            skill.level === "Expert"
                              ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                              : skill.level === "Advanced"
                              ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                              : "bg-white/10 text-gray-300"
                          }`}
                        >
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-500 font-mono">
                  <span>Continuous Learning</span>
                  <span className="text-cyan-400">● Active</span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
