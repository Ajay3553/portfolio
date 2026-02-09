import React from 'react'

function Navbar() {
    return (
        <nav className="fixed top-0 w-full bg-black/40 backdrop-blur border-b border-white/10 z-50">
        <div className="max-w-6xl mx-auto px-8 md:px-16 py-4 flex justify-between items-center text-sm">
            <h1 className="font-semibold tracking-wide">Ajay Singh</h1>
            <div className="space-x-6 hidden md:flex text-gray-300">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="#skills" className="hover:text-white">Skills</a>
            <a href="#contact" className="hover:text-white">Contact</a>
            </div>
        </div>
        </nav>
    );
}

export default Navbar