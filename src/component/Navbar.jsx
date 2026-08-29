import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import logoImg from "../assets/logo.png";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalScroll > 0 ? (window.scrollY / totalScroll) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#services", label: "Services" },
    { href: "#contact-form", label: "Contact" },
  ];

  return (
    <>
      {/* Top Scroll Progress Line */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-cyan-400 via-purple-500 to-emerald-400 z-[100] transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#080912]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-3"
            : "bg-transparent py-4 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-2 md:grid-cols-3 items-center text-sm">
          {/* LEFT: Brand Logo & Name */}
          <a
            href="#"
            className="flex items-center gap-3 group cursor-pointer justify-self-start"
          >
            <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-[#0c0e1a] border border-white/15 p-1 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.25)] group-hover:border-cyan-400/60 group-hover:scale-105 transition-all duration-300">
              <img
                src={logoImg}
                alt="Ajay Singh Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-wide text-white group-hover:text-cyan-300 transition-colors">
                Ajay Singh
              </span>
              <span className="text-[10px] font-mono text-cyan-400/80 -mt-0.5 tracking-wider">
                IIIT Gwalior CSE
              </span>
            </div>
          </a>

          {/* CENTER: Navigation Links (Dead Center) */}
          <div className="hidden md:flex justify-self-center">
            <div className="flex items-center gap-1 bg-white/[0.05] border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md shadow-[0_0_25px_rgba(0,0,0,0.3)]">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative px-3.5 py-1 text-xs sm:text-sm font-medium text-gray-300 hover:text-white rounded-full hover:bg-white/10 transition-all duration-200"
                >
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT: Status Indicator / Symmetrical Balance & Mobile Toggle */}
          <div className="flex items-center justify-end gap-3 justify-self-end">
            <div className="hidden md:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available</span>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-cyan-400 transition"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu (Centered Items) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0a0c16]/95 border-b border-white/10 backdrop-blur-2xl px-6 py-6"
            >
              <div className="flex flex-col space-y-2 text-center">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-gray-300 hover:text-cyan-300 text-base font-medium py-2.5 px-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}

export default Navbar;
