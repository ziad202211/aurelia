"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [applyAnimation, setApplyAnimation] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      const timer = setTimeout(() => setApplyAnimation(true), 10);
      return () => clearTimeout(timer);
    } else {
      setApplyAnimation(false);
      const timer = setTimeout(() => setShouldRender(false), 800);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!shouldRender) return null;

  const menuData = [
    { name: "PROJECTS", img1: "/assets/executive-room.jpg", img2: "/assets/deluxe-room.jpg" },
    { name: "VILLAS", img1: "/assets/wwe.jpg", img2: "/assets/executive-room.jpg" },
    { name: "GALLERY", img1: "/assets/deluxe-room.jpg", img2: "/assets/minh-pham-OtXADkUh3-I-unsplash.jpg" },
    { name: "PARTNERS", img1: "/assets/video-poster.jpg", img2: "/assets/wwe.jpg" },
    { name: "CONTACT", img1: "/assets/wwe.jpg", img2: "/assets/deluxe-room.jpg" },
  ];

  const currentHoverData = menuData.find(item => item.name === hoveredLink) || menuData[0];

  return (
    <div
      className={`menu-overlay fixed inset-0 z-50 bg-[#0c1524] text-white flex flex-col ${
        applyAnimation ? "open" : ""
      }`}
    >
      {/* Menu Header */}
      <header className="w-full flex items-center justify-between px-4 md:px-10 py-4 md:py-8">
        {/* Left - Languages */}
        <div className="hidden sm:flex gap-4 text-xs uppercase tracking-widest font-sans text-[#a2b9ce]">
          <button className="hover:text-white transition-colors">/ en</button>
          <button className="hover:text-white transition-colors">/ ar</button>
        </div>

        {/* Center - Logo */}
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-lg md:text-xl sm:text-2xl tracking-[0.3em] font-semibold uppercase">
            Aurelia
          </span>
          <span className="text-[0.5rem] md:text-[0.6rem] tracking-[0.4em] uppercase mt-1 opacity-70">
            Estates
          </span>
        </div>

        {/* Right - Close Button */}
        <div className="flex items-center gap-4 md:gap-8 text-xs sm:text-sm uppercase tracking-widest font-sans opacity-90">
          <button
            onClick={onClose}
            className="flex items-center gap-2 md:gap-4 bg-white/5 border border-white/10 text-white px-4 py-2 md:px-6 md:py-3 rounded-full hover:bg-white/10 transition-colors shadow-lg"
          >
            <span className="text-sm font-light w-4 flex justify-center">✕</span>
            <span className="text-xs font-semibold">close</span>
          </button>
        </div>
      </header>

      {/* Menu Content */}
      <div className="flex-1 flex w-full max-w-[1400px] mx-auto px-4 md:px-10 pt-10 pb-12">
        
        {/* Left Image Panel */}
        <div className="hidden lg:flex w-[35%] relative items-center justify-center">
          <div className={`relative w-full aspect-[4/5] max-h-[65vh] transition-opacity duration-500 ${hoveredLink ? 'opacity-100' : 'opacity-0'}`}>
            {/* Background Image (Rotated) */}
            <div className="absolute top-[-5%] left-[15%] w-[80%] h-full z-0 transform rotate-[6deg] opacity-70 shadow-2xl transition-transform duration-700 ease-out">
              <Image 
                src={currentHoverData.img2} 
                alt="" 
                fill 
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-cover" 
              />
            </div>
            {/* Foreground Image */}
            <div className="absolute top-[5%] left-0 w-[90%] h-full z-10 transform -rotate-[2deg] shadow-2xl transition-transform duration-700 ease-out">
              <Image 
                src={currentHoverData.img1} 
                alt="" 
                fill 
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-cover" 
              />
            </div>
          </div>
        </div>

        {/* Center Links */}
        <nav className="flex-1 flex flex-col justify-center items-center lg:items-start lg:pl-24 gap-6 sm:gap-6 w-full">
          {menuData.map((item, index) => (
            <div 
              key={item.name} 
              className="overflow-hidden py-1 w-full flex justify-center lg:justify-start"
              onMouseEnter={() => setHoveredLink(item.name)}
              onMouseLeave={() => setHoveredLink(null)}
            >
              <Link
                href={`/${item.name.toLowerCase()}`}
                onClick={onClose}
                className="menu-link-item block text-4xl sm:text-5xl lg:text-[4rem] font-serif font-light text-white transition-colors duration-300 text-center lg:text-left"
                style={{ 
                  transitionDelay: isOpen ? `${0.3 + index * 0.05}s` : "0s" 
                }}
              >
                <span className="relative flex items-center">
                  {/* Hanging Slash */}
                  <span className={`absolute right-full mr-4 text-[#a2b9ce] transition-opacity duration-300 ${hoveredLink === item.name ? 'opacity-100' : 'opacity-0'}`}>
                    /
                  </span>
                  <span className={`transition-colors duration-300 ${hoveredLink === item.name ? "text-[#a2b9ce]" : "text-white"}`}>
                    {item.name}
                  </span>
                </span>
              </Link>
            </div>
          ))}
        </nav>

        {/* Right Info Panel */}
        <div className="hidden md:flex flex-col justify-center gap-12 w-64 text-sm font-light text-[#a0aec0]">
          <div className="flex flex-col gap-3">
            <a href="mailto:contact@aurelia.ch" className="text-[#a2b9ce] hover:text-white transition-colors">
              contact@aurelia.ch
            </a>
            <a href="tel:+41227328000" className="text-[#a2b9ce] hover:text-white transition-colors">
              +41 22 732 80 00
            </a>
            <p className="mt-2 text-[#888]">
              5 rue Rousseau, <br />
              1201 Genève
            </p>
          </div>

          <div className="flex flex-col gap-4 text-white">
            <a href="#" className="hover:text-[#a2b9ce] transition-colors">Facebook</a>
            <a href="#" className="hover:text-[#a2b9ce] transition-colors">Linkedin</a>
            <a href="#" className="hover:text-[#a2b9ce] transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </div>
  );
}
