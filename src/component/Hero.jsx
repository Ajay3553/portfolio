import React from 'react';
import {motion} from 'framer-motion';
import Typewriter from 'typewriter-effect';

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 sm:px-8 pt-12 sm:pt-20 md:pt-25">
      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-indigo-600/20 blur-[120px] rounded-full top-[-120px] left-[-120px]" />
      <div className="absolute w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full bottom-[-120px] right-[-120px]" />

      <div className="relative z-10 max-w-6xl w-full text-center flex flex-col items-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-extrabold leading-tight text-4xl sm:text-5xl md:text-7xl mb-6"
        >
          Ajay Singh
        </motion.h2>

        {/* TYPEWRITER */}
        <div className="h-[88px] sm:h-[96px] md:h-[110px] flex items-center justify-center px-2">
          <div className="text-gray-400 text-base sm:text-lg md:text-xl max-w-xl md:max-w-2xl mx-auto text-center">
            <Typewriter
              options={{
                strings: [
                  "Full Stack & Flutter Developer crafting scalable web apps, real-time systems, and clean user experiences."
                ],
                autoStart: true,
                loop: true,
                delay: 30,
                deleteSpeed: 18,
                pauseFor: 2000,
              }}
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-6 w-full sm:w-auto"
        >
          <a
            href="#projects"
            className="bg-white text-black px-6 py-3 rounded-full font-medium hover:scale-105 transition text-center"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="border border-white/30 px-6 py-3 rounded-full hover:bg-white hover:text-black transition text-center"
          >
            Contact Me
          </a>
        </motion.div>

        {/* STATS */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 w-full max-w-3xl text-gray-400 text-sm"
        >
          <div>
            <p className="text-xl sm:text-2xl font-semibold text-white">4+</p>
            <p>Major Projects</p>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-semibold text-white">Full Stack</p>
            <p>Web Development</p>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-semibold text-white">Flutter</p>
            <p>Mobile Apps</p>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-semibold text-white">DSA</p>
            <p>Problem Solving</p>
          </div>
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 10 }}
        transition={{
          delay: 1.0,
          duration: 1.0,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500 text-sm flex flex-col items-center"
      >
        <span className="text-lg">↓</span>
        <span className="mt-1 tracking-wide text-xs sm:text-sm">Scroll Down</span>
      </motion.div>
    </section>
  );
}

export default Hero