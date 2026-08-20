"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

let isFirstMount = true;

export default function Hero() {
  const animatedText = "THE CONCEPT OF LUXURY";
  const words = animatedText.split(" ");

  const [baseDelay] = useState(() => isFirstMount ? 1.2 : 0);

  useEffect(() => {
    isFirstMount = false;
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/wwe.jpg"
          alt="Aurelia Estates Luxury Villa"
          fill
          priority
          sizes="100vw"
          className="object-cover" 
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[#0c1524]/40" />
      </div>

      {/* Animated Text */}
      <div className="relative z-10 text-center text-white px-2 sm:px-4 w-full max-w-7xl mx-auto flex flex-wrap justify-center gap-x-[2vw] md:gap-x-[3vw] lg:gap-x-12">
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="hero-title-word">
            {word.split("").map((char, charIndex) => {
              // Stagger delay based on character index
              // Add a base delay only on the first load to wait for the splash screen
              const delay = baseDelay + wordIndex * 0.19 + charIndex * 0.09;
              return (
                <span
                  key={charIndex}
                  className="hero-title-char text-[14vw] sm:text-[12vw] lg:text-[8rem] xl:text-[10rem] font-light font-serif tracking-tight"
                  style={{ 
                    animationDelay: `${delay}s`,
                    fontFamily: '"Times New Roman", Times, serif'
                  }}
                >
                  {char}
                </span>
              );
            })}
          </span>
        ))}
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-4 md:bottom-10 md:left-10 z-20">
        <button className="w-10 h-10 md:w-14 md:h-14 rounded-full border border-white/30 flex items-center justify-center text-white font-light text-lg md:text-xl hover:bg-white/10 transition-colors">
          &#8595;
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-10 right-4 md:bottom-14 md:right-10 z-20 flex gap-2 md:gap-4">
        {[0, 1, 2, 3, 4].map((dot) => (
          <button
            key={dot}
            className={`w-2 h-2 rounded-full ${
              dot === 0 ? "bg-white shadow-[0_0_10px_white]" : "bg-white/40"
            } hover:bg-white transition-colors`}
            aria-label={`Go to slide ${dot + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
