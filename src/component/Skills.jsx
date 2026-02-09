import React from 'react';
import {motion} from 'framer-motion';
import skills from '../Data/Skills.js';
import { fadeUp } from './customComponent/CustomAnimation.jsx';

function Skills() {
  return (
    <section id="skills" className="py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-8 md:px-16">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-white"
        >
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Languages */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-[#111] border border-white/10 rounded-2xl p-8 hover:border-white/30 hover:-translate-y-2 transition duration-300 shadow-lg"
          >
            <h4 className="text-xl font-semibold mb-6">Languages & Tools</h4>
            <div className="space-y-2 text-gray-400">
              {skills.slice(0, 8).map((s, i) => (
                <p key={i} className="hover:text-white transition">{s}</p>
              ))}
            </div>
          </motion.div>

          {/* Frameworks */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-[#111] border border-white/10 rounded-2xl p-8 hover:border-white/30 hover:-translate-y-2 transition duration-300 shadow-lg"
          >
            <h4 className="text-xl font-semibold mb-6">Frameworks & Libraries</h4>
            <div className="space-y-2 text-gray-400">
              {skills.slice(8, 16).map((s, i) => (
                <p key={i} className="hover:text-white transition">{s}</p>
              ))}
            </div>
          </motion.div>

          {/* Core Concepts */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-[#111] border border-white/10 rounded-2xl p-8 hover:border-white/30 hover:-translate-y-2 transition duration-300 shadow-lg"
          >
            <h4 className="text-xl font-semibold mb-6">Core Concepts</h4>
            <div className="space-y-2 text-gray-400">
              {skills.slice(16).map((s, i) => (
                <p key={i} className="hover:text-white transition">{s}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Skills