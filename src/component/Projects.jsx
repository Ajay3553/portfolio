import React from 'react';
import {motion} from 'framer-motion';
import projects from '../Data/Projects.js';
import { fadeUp, slideInLeft, slideInRight } from './customComponent/CustomAnimation.jsx';
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";

function Projects() {
  return (
    <section id="projects" className="py-20 md:py-24 bg-[#111]">
      <div className="max-w-6xl mx-auto px-8 md:px-16 space-y-24">
        <motion.h3
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-3xl font-bold"
        >
          Selected Projects
        </motion.h3>

        {projects.map((p, i) => {
          const isEven = i % 2 === 0;
          return (
            <div
              key={i}
              className={`flex flex-col md:flex-row ${
                isEven ? "" : "md:flex-row-reverse"
              } items-center gap-12`}
            >
              {/* Project Image */}
              <motion.div
                variants={isEven ? slideInLeft : slideInRight}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex-1 h-72 rounded-2xl border border-white/10 bg-black flex items-center justify-center p-4"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="max-h-full max-w-full object-contain transition duration-500 hover:scale-105"
                />
              </motion.div>

              {/* Project Info */}
              <motion.div
                variants={isEven ? slideInRight : slideInLeft}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex-1"
              >
                <h4 className="text-2xl font-semibold mb-2">{p.title}</h4>
                <p className="text-gray-400 mb-4">{p.desc}</p>
                <div className="flex gap-4 text-sm">
                  <a
                    href={p.github}
                    className="flex items-center gap-2 hover:text-gray-300"
                  >
                    <Github size={16} />
                    Code
                  </a>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Projects