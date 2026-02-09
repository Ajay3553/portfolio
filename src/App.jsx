import { useState, useEffect } from 'react'
import './App.css'
import {Navbar, Hero, About, Services, Projects, Skills, Contact, Footer, CustomCursor, ContactForm} from '../src/Index.jsx'

function App() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="relative bg-[#0a0a0a] text-white font-sans overflow-x-hidden scroll-smooth cursor-none">
      <CustomCursor position={cursorPos} />

      <div className="pointer-events-none fixed left-4 top-0 h-full w-px bg-white/10 z-50" />
      <div className="pointer-events-none fixed right-4 top-0 h-full w-px bg-white/10 z-50" />

      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Skills />
      <ContactForm />
      <Contact />
      <Footer />
    </div>
  );
}
export default App
