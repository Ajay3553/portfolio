import React from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { ArrowRight, Github, Linkedin, Sparkles, Terminal, Trophy, MapPin, Download } from "lucide-react";
import TiltCard from "./3d/TiltCard.jsx";
import Hero3DCore from "./3d/Hero3DCore.jsx";
import photoImg from "../assets/images/photo.jpeg";

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 sm:px-8 pt-24 pb-16 md:pt-32 md:pb-24">
      {/* Dynamic Background Glows */}
      <div className="absolute w-[550px] h-[550px] bg-cyan-500/15 blur-[140px] rounded-full top-[-100px] left-[-150px] pointer-events-none" />
      <div className="absolute w-[500px] h-[500px] bg-purple-600/15 blur-[140px] rounded-full bottom-[-100px] right-[-150px] pointer-events-none" />
      <div className="absolute w-[350px] h-[350px] bg-emerald-500/10 blur-[130px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="relative z-10 max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* LEFT COLUMN: Hero Content */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Status & Location Pill */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-medium mb-6 backdrop-blur-md shadow-lg shadow-cyan-950/30"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
            </span>
            <span>IIIT Gwalior • CSE '27</span>
            <span className="text-white/20">|</span>
            <span className="flex items-center gap-1 text-gray-300">
              <MapPin size={13} className="text-cyan-400" /> Gurugram, India
            </span>
          </motion.div>

          {/* Name Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="text-gray-400 text-lg sm:text-xl font-medium tracking-wide">
              Hello! I am
            </span>
            <h1 className="font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight mt-1 mb-4">
              <span className="bg-gradient-to-r from-white via-cyan-200 to-indigo-300 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(6,182,212,0.3)]">
                Ajay Singh
              </span>
            </h1>
          </motion.div>

          {/* Dynamic Typewriter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="h-[80px] sm:h-[64px] flex items-center mb-5"
          >
            <div className="text-cyan-400 font-mono text-lg sm:text-xl md:text-2xl font-semibold tracking-wide flex items-center gap-2">
              <Terminal size={22} className="text-cyan-400 shrink-0" />
              <Typewriter
                options={{
                  strings: [
                    "Full-Stack Software Engineer",
                    "Competitive Programmer (1200+ Solved)",
                    "MERN & Real-Time Protocol Architect",
                    "Meta Hacker Cup '25 (Rank 2368)",
                  ],
                  autoStart: true,
                  loop: true,
                  delay: 40,
                  deleteSpeed: 20,
                  pauseFor: 2200,
                }}
              />
            </div>
          </motion.div>

          {/* Professional Narrative from Resume */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="text-gray-300 text-base sm:text-lg max-w-2xl leading-relaxed mb-8 font-light"
          >
            Bridging the gap between competitive programming and practical engineering—approaching every system with a test-first mindset, clean maintainable architecture, and secure full-stack performance.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start w-full sm:w-auto mb-10"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-black bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 hover:opacity-95 transition-all shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:shadow-[0_0_40px_rgba(6,182,212,0.7)] hover:scale-105"
            >
              <span>Explore Projects</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#contact-form"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-medium text-white bg-white/5 border border-white/20 hover:bg-white/15 hover:border-cyan-400/60 backdrop-blur-md transition-all hover:scale-105 shadow-lg"
            >
              <Sparkles size={17} className="text-cyan-400" />
              <span>Let's Talk</span>
            </a>

            <a
              href="https://github.com/Ajay3553"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-medium text-gray-300 bg-white/5 border border-white/10 hover:text-white hover:border-white/30 backdrop-blur-md transition-all hover:scale-105"
            >
              <Github size={18} />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </motion.div>

          {/* Quick Metrics from Resume */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 w-full max-w-2xl pt-6 border-t border-white/10"
          >
            <div className="bg-white/[0.03] p-3.5 rounded-2xl border border-white/5 backdrop-blur-sm">
              <p className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                1200+
              </p>
              <p className="text-[11px] text-gray-400 mt-1 uppercase tracking-wider font-medium">
                DSA Solved
              </p>
            </div>

            <div className="bg-white/[0.03] p-3.5 rounded-2xl border border-white/5 backdrop-blur-sm">
              <p className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">
                Top 6%
              </p>
              <p className="text-[11px] text-gray-400 mt-1 uppercase tracking-wider font-medium">
                LeetCode (1859)
              </p>
            </div>

            <div className="bg-white/[0.03] p-3.5 rounded-2xl border border-white/5 backdrop-blur-sm">
              <p className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                2368
              </p>
              <p className="text-[11px] text-gray-400 mt-1 uppercase tracking-wider font-medium">
                Meta Hacker Cup
              </p>
            </div>

            <div className="bg-white/[0.03] p-3.5 rounded-2xl border border-white/5 backdrop-blur-sm">
              <p className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Specialist
              </p>
              <p className="text-[11px] text-gray-400 mt-1 uppercase tracking-wider font-medium">
                Codeforces (1539)
              </p>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Single Photo Hologram Card with Three.js Cosmic Core */}
        <div className="lg:col-span-5 flex items-center justify-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative w-full max-w-[380px] aspect-square flex items-center justify-center"
          >
            {/* 3D Geometric Canvas Scene behind portrait */}
            <div className="absolute inset-0 z-0 opacity-85 pointer-events-auto">
              <Hero3DCore />
            </div>

            {/* Central Clean 3D Photo Hologram Card (Without floating text elements around it) */}
            <div className="relative z-10 w-[260px] sm:w-[290px] md:w-[320px]">
              <TiltCard
                maxTilt={16}
                glare={true}
                scale={1.04}
                className="p-1.5 rounded-3xl bg-gradient-to-tr from-cyan-500/40 via-purple-500/30 to-emerald-400/40 backdrop-blur-xl shadow-[0_0_60px_rgba(6,182,212,0.25)] border border-white/20"
              >
                <div className="relative rounded-[22px] overflow-hidden bg-[#0c0d14] border border-white/10 group">
                  <img
                    src={photoImg}
                    alt="Ajay Singh"
                    className="w-full h-[330px] sm:h-[370px] object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Gradient Light Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none" />

                  {/* Subtle Grid Pattern Overlay */}
                  <div
                    className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:16px_16px]"
                  />

                  {/* Bottom Minimal Identification Badge */}
                  <div className="absolute bottom-4 left-4 right-4 z-20">
                    <div className="flex items-center justify-between bg-black/70 backdrop-blur-md border border-white/15 rounded-xl px-4 py-2.5">
                      <div>
                        <p className="text-white font-bold text-sm tracking-wide">Ajay Singh</p>
                        <p className="text-cyan-400 text-xs font-mono">IIIT Gwalior CSE</p>
                      </div>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[11px] font-mono">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Online</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 10 }}
        transition={{
          delay: 1.2,
          duration: 1.2,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-400 hover:text-cyan-400 transition-colors text-xs flex flex-col items-center gap-1 group"
      >
        <span className="tracking-widest uppercase text-[11px] font-mono group-hover:text-cyan-300">
          Explore
        </span>
        <div className="w-5 h-9 rounded-full border border-white/20 group-hover:border-cyan-400 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 bg-cyan-400 rounded-full animate-bounce" />
        </div>
      </motion.a>
    </section>
  );
}

export default Hero;
