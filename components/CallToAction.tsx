"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { ArrowRightIcon } from "./Icons";

export default function CallToAction() {
  const { t } = useLocale();
  const containerRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const totalScrollableDistance = rect.height - windowHeight;
      if (totalScrollableDistance <= 0) return;
      const scrolledDistance = -rect.top;

      let p = scrolledDistance / totalScrollableDistance;
      p = Math.max(0, Math.min(1, p));

      setProgress(p);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const words = t.projects.ctaText.split(" ");

  const imageRevealRightInset = Math.max(0, 100 - progress * 200);
  const imageClipPath = `inset(0 ${imageRevealRightInset}% 0 0)`;
  const imageScale = 1.1 - 0.1 * progress;

  const btnOpacity = Math.max(0, (progress - 0.72) * 3.6);
  const btnTransform = `translateY(${(1 - Math.min(1, btnOpacity)) * 28}px)`;

  return (
    <section
      ref={containerRef}
      className="relative h-[180vh] md:h-[220vh] w-full bg-[#1C1C1C] text-[#F2EFE9] z-50"
    >
      <div className="sticky top-0 h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Background Image Strip */}
        <div
          className="absolute z-0 w-[86%] sm:w-[60%] md:w-[38%] lg:w-[28%] h-[52vh] md:h-[58vh] -translate-y-4 md:-translate-y-5 flex items-center justify-center overflow-hidden"
          style={{ clipPath: imageClipPath }}
        >
          <Image
            src="/images/about.avif"
            alt="Al-Saqr Contracting Architecture"
            fill
            loading="lazy"
            decoding="async"
            quality={90}
            sizes="(max-width: 768px) 86vw, 40vw"
            className="object-cover"
            style={{ transform: `scale(${imageScale})` }}
          />
          <div className="absolute inset-0 bg-[#0d0a08]/55" />
        </div>

        {/* Animated Text Container */}
        <div className="relative z-10 max-w-5xl px-5 sm:px-6 text-center -translate-y-4 md:-translate-y-5">
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight tracking-tight uppercase">
            {words.map((word, i) => {
              const wordStart = 0.15 + (i / words.length) * 0.55;
              const wordEnd = wordStart + 0.12;
              let wordOpacity = 0.18;

              if (progress > wordStart) {
                wordOpacity =
                  0.18 +
                  0.82 * Math.min(1, (progress - wordStart) / (wordEnd - wordStart));
              }

              return (
                <span
                  key={i}
                  className="inline-block mx-1.5 md:mx-2.5 mb-2 transition-opacity duration-100 ease-out"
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
          className="absolute bottom-12 md:bottom-16 z-20 transition-all duration-100 ease-out"
          style={{
            opacity: Math.min(1, btnOpacity),
            transform: btnTransform,
            pointerEvents: btnOpacity > 0.4 ? "auto" : "none",
          }}
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-10 py-4 bg-[#1A4EA2] text-white hover:bg-[#F2EFE9] hover:text-[#1C1C1C] transition-colors uppercase tracking-[0.2em] text-xs font-bold shadow-2xl"
          >
            <span>{t.projects.ctaButton}</span>
            <ArrowRightIcon className="w-3.5 h-3.5 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}
