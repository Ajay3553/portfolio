import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "./customComponent/CustomAnimation.jsx";
import TiltCard from "./3d/TiltCard.jsx";
import { Github, Linkedin, Mail, Phone, ExternalLink, Code2, Award, Sparkles, MapPin } from "lucide-react";

function Contact() {
  const codingProfiles = [
    {
      name: "LeetCode",
      role: "Top 6% Worldwide (1859)",
      url: "https://leetcode.com/u/Ajay3553/",
      borderColor: "hover:border-yellow-400/60 hover:shadow-yellow-500/20",
      accent: "text-yellow-400",
      icon: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/leetcode.svg",
    },
    {
      name: "Codeforces",
      role: "Specialist (1539)",
      url: "https://codeforces.com/profile/AJAY3553",
      borderColor: "hover:border-blue-400/60 hover:shadow-blue-500/20",
      accent: "text-blue-400",
      icon: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/codeforces.svg",
    },
    {
      name: "GitHub",
      role: "Open Source & Codebases",
      url: "https://github.com/Ajay3553",
      borderColor: "hover:border-white/60 hover:shadow-white/20",
      accent: "text-white",
      lucide: <Github size={22} className="text-white" />,
    },
    {
      name: "LinkedIn",
      role: "Professional Network",
      url: "https://www.linkedin.com/in/ajay-singh-a7725b287/",
      borderColor: "hover:border-cyan-400/60 hover:shadow-cyan-500/20",
      accent: "text-cyan-400",
      lucide: <Linkedin size={22} className="text-cyan-400" />,
    },
  ];

  return (
    <section id="contact" className="py-20 relative z-10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Coding & Competitive Profiles Grid */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              Profiles & Coding Handles
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Verify Handles & Codebases
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {codingProfiles.map((p, idx) => (
              <a
                key={idx}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <TiltCard
                  maxTilt={12}
                  glare={true}
                  scale={1.03}
                  className={`bg-[#0d0f1a]/85 border border-white/10 ${p.borderColor} p-6 rounded-2xl backdrop-blur-xl transition-all duration-300 shadow-lg`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                      {p.icon ? (
                        <img
                          src={p.icon}
                          alt={p.name}
                          className="w-6 h-6 invert opacity-90 group-hover:scale-110 transition-transform"
                        />
                      ) : (
                        p.lucide
                      )}
                    </div>
                    <ExternalLink
                      size={16}
                      className="text-gray-500 group-hover:text-white transition-colors"
                    />
                  </div>

                  <h4 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {p.name}
                  </h4>
                  <p className="text-xs text-gray-400 mt-1">{p.role}</p>
                </TiltCard>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Direct Contact Banner */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="bg-gradient-to-r from-cyan-950/40 via-purple-950/40 to-indigo-950/40 border border-white/15 rounded-3xl p-8 sm:p-12 text-center backdrop-blur-xl shadow-2xl"
        >
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Let's build something scalable & secure together.
          </h3>
          <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto mb-8 font-light">
            Based in Gurugram, India. Available for software engineering roles, full-stack architectures, and high-performance system projects.
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
            <a
              href="mailto:ajay355312@gmail.com"
              className="flex items-center gap-2.5 bg-white text-black px-6 py-3 rounded-full font-semibold hover:scale-105 hover:bg-cyan-300 transition shadow-[0_0_25px_rgba(255,255,255,0.3)]"
            >
              <Mail size={18} />
              <span>ajay355312@gmail.com</span>
            </a>

            <a
              href="tel:+918287531104"
              className="flex items-center gap-2.5 bg-white/10 border border-white/20 text-white px-6 py-3 rounded-full hover:bg-white/20 hover:border-cyan-400 transition hover:scale-105 backdrop-blur-md"
            >
              <Phone size={18} className="text-cyan-400" />
              <span>+91-8287531104</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
