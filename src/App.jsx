import React, { useState, useEffect } from "react";
import "./App.css";
import {
  Navbar,
  Hero,
  About,
  Experience,
  Projects,
  Skills,
  Services,
  ContactForm,
  Contact,
  Footer,
  CustomCursor,
  Background3D,
} from "./Index.jsx";

function App() {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const move = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#07070c] text-white font-sans overflow-x-hidden selection:bg-cyan-500 selection:text-black">
      {/* 3D Interactive Three.js Background Galaxy */}
      <Background3D />

      {/* Futuristic Custom Cursor */}
      <CustomCursor position={cursorPos} />

      {/* Ambient Grid Accent Lines */}
      <div className="pointer-events-none fixed left-4 sm:left-8 top-0 h-full w-px bg-white/[0.04] z-40" />
      <div className="pointer-events-none fixed right-4 sm:right-8 top-0 h-full w-px bg-white/[0.04] z-40" />

      {/* Main Content Sections */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Services />
        <ContactForm />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
