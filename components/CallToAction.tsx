"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function CallToAction() {
  const containerRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const totalScrollableDistance = rect.height - windowHeight;
      const scrolledDistance = -rect.top;
      
      let p = scrolledDistance / totalScrollableDistance;
      p = Math.max(0, Math.min(1, p));
      
      setProgress(p);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); 
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const text = "EXPLORE THE RIGHT APPROACH FOR YOUR NEXT MOVE";
  const words = text.split(" ");

  // Image animation
  // It reveals from left to right. Progress 0 -> 100% clipped from right, Progress 0.5 -> 0% clipped
  const imageRevealRightInset = Math.max(0, 100 - progress * 200);
  const imageClipPath = `inset(0 ${imageRevealRightInset}% 0 0)`;
  // It starts slightly scaled up, zooms out to 1
  const imageScale = 1.1 - (0.1 * progress);

  // Button animation
  // Appears in the last 20% of the scroll
  const btnOpacity = Math.max(0, (progress - 0.8) * 5); 
  const btnTransform = `translateY(${(1 - btnOpacity) * 30}px)`;

  return (
    <section ref={containerRef} className="relative h-[300vh] w-full bg-[#1c2024] text-white">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        {/* Background Image Strip */}
        <div 
          className="absolute z-0 w-full md:w-[35%] lg:w-[25%] h-full md:h-[70vh] flex items-center justify-center overflow-hidden"
          style={{ clipPath: imageClipPath }}
        >
           <Image
             src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000&auto=format&fit=crop"
             alt="Modern Luxury Home"
             fill
             sizes="(max-width: 768px) 100vw, 50vw"
             className="object-cover"
             style={{ transform: `scale(${imageScale})` }}
           />
           <div className="absolute inset-0 bg-black/40 md:bg-black/30" />
        </div>

        {/* Animated Text Container */}
        <div className="relative z-10 max-w-5xl px-4 text-center">
          <h2 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif leading-snug tracking-tight" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
            {words.map((word, i) => {
              // Sequentially light up words between progress 0.2 and 0.8
              const wordStart = 0.2 + (i / words.length) * 0.6;
              const wordEnd = wordStart + 0.1;
              let wordOpacity = 0.15; // Dark state
              
              if (progress > wordStart) {
                wordOpacity = 0.15 + 0.85 * Math.min(1, (progress - wordStart) / (wordEnd - wordStart));
              }

              return (
                <span 
                  key={i} 
                  className="inline-block mr-2 md:mr-3 lg:mr-4 mb-2 transition-opacity duration-100 ease-out" 
                  style={{ opacity: wordOpacity }}
                >
                  {word}
                </span>
              );
            })}
          </h2>
        </div>

        {/* Contact Button */}
        <div 
          className="absolute bottom-12  md:bottom-14 z-20 transition-all duration-100 ease-out"
          style={{ 
            opacity: btnOpacity, 
            transform: btnTransform, 
            pointerEvents: btnOpacity > 0.5 ? 'auto' : 'none' 
          }}
        >
          <Link 
            href="#" 
            className="inline-block px-10 py-4 bg-white text-black hover:bg-gray-200 transition-colors uppercase tracking-[0.2em] text-xs font-bold shadow-lg"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
