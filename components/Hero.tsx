"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";

export default function Hero() {
  const { locale, t } = useLocale();

  const line1Words = t.home.hero.line1.split(" ");
  const line2Words = t.home.hero.line2.split(" ");

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0d0a08]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/main.jpg"
          alt="Al-Saqr Contracting Construction Site"
          fill
          priority
          sizes="100vw"
          className="object-cover scale-[1.02]"
        />
        {/* Deep Charcoal Architectural Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0a08]/80 via-[#0d0a08]/55 to-[#0d0a08]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0d0a08_90%)] opacity-60" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pt-24 pb-20 flex flex-col items-center text-center">
        {/* Display Headline */}
        <h1 className="font-display font-bold tracking-tight leading-[0.95] uppercase">
          {/* Line 1 */}
          <span className="block text-[13vw] sm:text-[10vw] lg:text-[7.5rem] xl:text-[8.5rem] text-[#F2EFE9]">
            {locale === "ar"
              ? line1Words.map((word, idx) => (
                  <span key={idx} className="hero-title-word mx-2">
                    <span
                      className="hero-title-char"
                      style={{ animationDelay: `${0.15 + idx * 0.12}s` }}
                    >
                      {word}
                    </span>
                  </span>
                ))
              : line1Words.map((word, wordIdx) => (
                  <span key={wordIdx} className="hero-title-word mx-1 md:mx-2">
                    {word.split("").map((char, charIdx) => (
                      <span
                        key={charIdx}
                        className="hero-title-char"
                        style={{
                          animationDelay: `${0.15 + wordIdx * 0.14 + charIdx * 0.04}s`,
                        }}
                      >
                        {char}
                      </span>
                    ))}
                  </span>
                ))}
          </span>

          {/* Line 2 (Brand Primary Blue #1A4EA2) */}
          <span className="block mt-2 text-[11vw] sm:text-[8.5vw] lg:text-[6.2rem] xl:text-[7.2rem] text-[#1A4EA2] drop-shadow-[0_6px_30px_rgba(26,78,162,0.45)]">
            {locale === "ar"
              ? line2Words.map((word, idx) => (
                  <span key={idx} className="hero-title-word mx-2">
                    <span
                      className="hero-title-char"
                      style={{ animationDelay: `${0.4 + idx * 0.12}s` }}
                    >
                      {word}
                    </span>
                  </span>
                ))
              : line2Words.map((word, wordIdx) => (
                  <span key={wordIdx} className="hero-title-word mx-1.5 md:mx-2.5">
                    {word.split("").map((char, charIdx) => (
                      <span
                        key={charIdx}
                        className="hero-title-char"
                        style={{
                          animationDelay: `${0.42 + wordIdx * 0.12 + charIdx * 0.03}s`,
                        }}
                      >
                        {char}
                      </span>
                    ))}
                  </span>
                ))}
          </span>
        </h1>

        {/* Action Buttons */}
        <div className="mt-8 md:mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 bg-[#1A4EA2] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white shadow-lg shadow-[#1A4EA2]/30 hover:bg-[#153e82] transition-all"
          >
            <span>{t.home.hero.exploreProjects}</span>
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border border-[#F2EFE9]/30 bg-black/35 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2EFE9] backdrop-blur-md hover:border-[#B8D5E0] hover:bg-white/10 transition-all"
          >
            <span>{t.home.hero.ourServices}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
