"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import MenuOverlay from "./MenuOverlay";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger background change just before the Hero section fully disappears
      if (window.scrollY > window.innerHeight - 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Call once to set initial state
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-40 flex items-center justify-between px-4 md:px-10 text-white transition-all duration-500 ease-in-out ${
          isMenuOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        } ${
          isScrolled ? "bg-[#0c1524]/95 backdrop-blur-md shadow-2xl py-3 md:py-5" : "bg-transparent py-4 md:py-8"
        }`}
      >
        {/* Left Navigation */}
        <nav className="hidden md:flex gap-8 text-xs sm:text-sm uppercase tracking-widest font-sans opacity-90">
          <Link href="/projects" className="hover:opacity-70 transition-opacity">project</Link>
          <Link href="#villas" className="hover:opacity-70 transition-opacity">villas</Link>
          <Link href="#gallery" className="hover:opacity-70 transition-opacity">gallery</Link>
        </nav>

        {/* Center Logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center justify-center hover:opacity-80 transition-opacity">
          <span className="text-lg md:text-xl sm:text-2xl tracking-[0.3em] font-semibold uppercase">Aurelia</span>
          <span className="text-[0.5rem] md:text-[0.6rem] tracking-[0.4em] uppercase mt-1 opacity-70">Estates</span>
        </Link>

        {/* Right Controls */}
        <div className="flex items-center gap-4 md:gap-8 text-xs sm:text-sm uppercase tracking-widest font-sans opacity-90">
          <Link href="#contact" className="hidden sm:block hover:opacity-70 transition-opacity">contact</Link>
          
          {/* White Menu Pill */}
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="flex items-center gap-2 md:gap-4 bg-white text-black px-4 py-2 md:px-6 md:py-3 rounded-full hover:bg-gray-100 transition-colors shadow-lg"
          >
            {/* Custom Hamburger Icon */}
            <div className="flex flex-col gap-[3px] w-3 pointer-events-none">
              <span className="h-[2px] w-full bg-black"></span>
              <span className="h-[2px] w-2 bg-black"></span>
            </div>
            <span className="text-xs font-semibold">menu</span>
          </button>
        </div>
      </header>

      {/* Full Screen Menu Overlay */}
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
