import React from "react";
import { motion } from "framer-motion";
import services from "../Data/Services.js";
import { fadeUp } from "./customComponent/CustomAnimation.jsx";
import TiltCard from "./3d/TiltCard.jsx";
import { Sparkles, Layout, Server, Smartphone, Zap, Check } from "lucide-react";

function Services() {
  const getServiceIcon = (iconName) => {
    switch (iconName) {
      case "layout":
        return <Layout className="text-cyan-400" size={26} />;
      case "server":
        return <Server className="text-purple-400" size={26} />;
      case "smartphone":
        return <Smartphone className="text-emerald-400" size={26} />;
      case "zap":
        return <Zap className="text-amber-400" size={26} />;
      default:
        return <Sparkles className="text-cyan-400" size={26} />;
    }
  };

  return (
    <section id="services" className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles size={14} />
            <span>04. What I Build</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Services & <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Capabilities</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mt-3">
            End-to-end software engineering solutions from full-stack web and mobile apps to high-throughput backend systems.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <TiltCard
                maxTilt={10}
                glare={true}
                scale={1.02}
                className="h-full bg-[#0e101c]/85 border border-white/10 hover:border-purple-500/40 rounded-3xl p-8 backdrop-blur-xl shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-lg">
                      {getServiceIcon(s.icon)}
                    </div>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-300">
                      {s.tag}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">
                    {s.title}
                  </h3>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6 font-light">
                    {s.desc}
                  </p>
                </div>

                {s.features && (
                  <div className="pt-4 border-t border-white/10 space-y-2">
                    {s.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-gray-400">
                        <div className="w-4 h-4 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                          <Check size={11} />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                )}
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
