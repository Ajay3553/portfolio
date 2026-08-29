import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import logoImg from "../assets/logo.png";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#06070d] py-12 text-sm text-gray-400">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <div className="w-9 h-9 rounded-xl overflow-hidden bg-[#0e101c] border border-white/15 p-1 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <img
              src={logoImg}
              alt="Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <p className="text-white font-bold text-base tracking-wide">
              Ajay Singh
            </p>
            <p className="text-xs text-gray-500">
              IIIT Gwalior CSE • Full-Stack & Systems Engineer
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-gray-400">
          <a
            href="https://github.com/Ajay3553"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/ajay-singh-a7725b287/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:ajay355312@gmail.com"
            className="hover:text-cyan-400 transition-colors"
          >
            <Mail size={18} />
          </a>
        </div>

        <div className="flex items-center gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Ajay Singh. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400 hover:text-cyan-300 text-gray-400 transition-all hover:scale-105"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
