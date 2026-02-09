import React from 'react';
import {motion} from 'framer-motion';
import {fadeUp} from './customComponent/CustomAnimation.jsx'




function About() {
  return (
    <section id="about" className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-8 md:px-16">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="bg-[#111] border border-white/10 rounded-2xl p-10 md:p-14 shadow-lg hover:border-white/30 transition duration-300"
        >
          <h3 className="text-3xl font-bold mb-6">About Me</h3>
          <p className="text-gray-400 leading-relaxed text-lg">
            I'm a Computer Science Engineering student passionate about building scalable applications and solving complex problems using clean and efficient code. My experience spans full-stack web development, backend systems, real-time communication apps, and mobile development with Flutter.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default About