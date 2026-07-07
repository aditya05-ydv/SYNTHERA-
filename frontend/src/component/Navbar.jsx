import { useState } from "react";
import synthera_logo from "../assets/@SYNTHERA.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-obsidian/70 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">

        <a href="#home" className="flex items-center gap-3">
          <img
            src={synthera_logo}
            alt="Synthera Robotics"
            className="h-10 w-20 rounded-full object-cover border border-white/10"
          />
          <span className="font-display text-lg tracking-tight text-bone">
            SYNTHERA <span className="text-signal">.</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-10 font-body text-sm text-steel">
          <a href="#home" className="hover:text-bone transition-colors">Home</a>
          <a href="#about" className="hover:text-bone transition-colors">About</a>
          <a href="#contact" className="hover:text-bone transition-colors">Contact</a>
        </div>

        <a href="#contact" className="hidden md:inline-block border border-white/20 text-bone text-sm px-5 py-2 rounded-full hover:border-signal hover:text-signal transition-colors">
          Get in touch
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 w-7 h-7 justify-center items-center"
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-6 bg-bone transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
          <span className={`block h-0.5 w-6 bg-bone transition-opacity ${menuOpen ? "opacity-0" : ""}`}></span>
          <span className={`block h-0.5 w-6 bg-bone transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
        </button>

      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-6 px-6 py-8 bg-obsidian border-t border-white/10 font-body text-sm text-steel">
          <a href="#home" onClick={() => setMenuOpen(false)} className="hover:text-bone transition-colors">Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-bone transition-colors">About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-bone transition-colors">Contact</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="inline-block border border-white/20 text-bone px-5 py-2 rounded-full text-center hover:border-signal hover:text-signal transition-colors">
            Get in touch
          </a>
        </div>
      )}

    </nav>
  )
}

export default Navbar