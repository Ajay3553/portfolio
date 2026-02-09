import React from 'react'
import services from '../Data/Services.js';
import {motion} from 'framer-motion';
import { fadeUp } from './customComponent/CustomAnimation.jsx';


function Services() {
  return (
    <section id="services" className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-8 md:px-16">
        <h3 className="text-3xl font-bold mb-12">What I Do</h3>
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="bg-[#111] border border-white/10 rounded-2xl p-8 hover:border-white/30 hover:-translate-y-1 transition duration-300">
              <h4 className="text-xl font-semibold mb-3">{s.title}</h4>
              <p className="text-gray-400 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services