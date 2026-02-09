import React from 'react'
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="py-16 md:py-20 text-center">
      <div className="max-w-3xl mx-auto px-8 md:px-16">
        <p className="text-gray-400 mb-6">Have a project or opportunity? Let's talk.</p>

        <div className="space-y-3 text-gray-300 mb-8">
          <p><strong>Email:</strong> ajaysingh.102007@gmail.com</p>
          <p><strong>Phone:</strong> 8287531104</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
          <a href="https://github.com/Ajay3553" target="_blank" className="flex items-center gap-2 bg-[#111] px-4 py-2 rounded-full border border-white/10 hover:border-white/40 hover:bg-white/5 transition">
            <Github size={18}/> GitHub
          </a>

          <a href="https://www.linkedin.com/in/ajay-singh-a7725b287/" target="_blank" className="flex items-center gap-2 bg-[#111] px-4 py-2 rounded-full border border-white/10 hover:border-white/40 hover:bg-white/5 transition">
            <Linkedin size={18}/> LinkedIn
          </a>

          <a href="https://leetcode.com/u/Ajay3553/" target="_blank" className="flex items-center gap-2 bg-[#111] px-4 py-2 rounded-full border border-yellow-500/30 hover:border-yellow-400 hover:bg-yellow-500/10 transition">
            <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/leetcode.svg" alt="LeetCode" className="w-4 h-4 invert"/>
            LeetCode
          </a>

          <a href="https://codeforces.com/profile/AJAY3553" target="_blank" className="flex items-center gap-2 bg-[#111] px-4 py-2 rounded-full border border-blue-500/30 hover:border-blue-400 hover:bg-blue-500/10 transition">
            <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/codeforces.svg" alt="Codeforces" className="w-4 h-4 invert"/>
            Codeforces
          </a>

          <a href="mailto:ajaysingh.102007@gmail.com" className="flex items-center gap-2 bg-[#111] px-4 py-2 rounded-full border border-white/10 hover:border-white/40 hover:bg-white/5 transition">
            <Mail size={18}/> Email
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact