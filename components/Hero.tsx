"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { ArrowLeftIcon, ArrowRightIcon } from "./Icons";

export default function Hero() {
  const { locale, t } = useLocale();
  const isRtl = locale === "ar";

  return (
    <section className="relative min-h-[100svh] w-full flex items-end md:items-center overflow-hidden bg-[#0d0a08] text-[#F2EFE9]">
      {/* Studio Centerpiece Background Image (Mirrored in RTL so dark space stays behind text) */}
      <div className="absolute inset-x-0 top-0 h-[62svh] md:top-0 md:h-auto md:inset-0 z-0 overflow-hidden">
        <Image
          src="/hero-centerpiece.jpg"
          alt="Al-Saqr Construction Studio Hard Hat"
          fill
          preload
          fetchPriority="high"
          quality={95}
          sizes="100vw"
          className={`object-cover object-[70%_40%] md:object-center transition-transform duration-700 ${
            isRtl ? "-scale-x-100" : ""
          }`}
        />

        {/* Faint Architectural Blueprint Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(184,213,224,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(184,213,224,0.45) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        {/* Directional Dark Gradient for Crisp Text Legibility */}
        <div
          className={`pointer-events-none absolute inset-0 ${
            isRtl
              ? "bg-gradient-to-l from-[#0d0a08]/95 via-[#0d0a08]/55 to-transparent"
              : "bg-gradient-to-r from-[#0d0a08]/95 via-[#0d0a08]/55 to-transparent"
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0a08]/75 via-transparent to-[#0d0a08]/45" />
        {/* Mobile: fade image bottom into page background */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-[#0d0a08] to-transparent md:hidden" />
        {/* Mobile: soft fade at top under the header */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0d0a08]/80 to-transparent md:hidden" />
      </div>

      {/* Main Content (Start Side) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-10 pt-36 pb-12 sm:pt-44 sm:pb-14 md:pt-32 md:pb-28">
        <div className="max-w-xl">
          {/* Stacked Bold Display Headline */}
          <h1 className="font-owners font-bold uppercase tracking-tight leading-[1.05] md:leading-[0.98] text-[#F2EFE9]">
            <span className="block text-4xl sm:text-6xl md:text-7xl xl:text-[5.25rem]">
              {t.home.hero.line1}
            </span>
            {isRtl ? (
              <span className="block text-4xl sm:text-6xl md:text-7xl xl:text-[5.25rem] mt-4 sm:mt-5 whitespace-nowrap">
                <span>{t.home.hero.line2}</span>{" "}
                <span className="text-[#B8D5E0]">{t.home.hero.line3}</span>
              </span>
            ) : (
              <>
                <span className="block text-4xl sm:text-6xl md:text-7xl xl:text-[5.25rem] mt-1">
                  {t.home.hero.line2}
                </span>
                <span className="block text-4xl sm:text-6xl md:text-7xl xl:text-[5.25rem] mt-1 text-[#B8D5E0]">
                  {t.home.hero.line3}
                </span>
              </>
            )}
          </h1>

          {/* Concise Subheadline */}
          <p className="mt-6 md:mt-7 text-sm sm:text-base text-[#E3DED6]/80 leading-relaxed max-w-md">
            {t.home.hero.subtitle}
          </p>

          {/* Sharp Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2.5 bg-[#1A4EA2] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white shadow-xl shadow-[#1A4EA2]/30 hover:bg-[#F2EFE9] hover:text-[#0d0a08] transition-colors"
            >
              <span>{t.home.hero.exploreProjects}</span>
              {isRtl ? (
                <ArrowLeftIcon className="w-3.5 h-3.5" />
              ) : (
                <ArrowRightIcon className="w-3.5 h-3.5" />
              )}
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2.5 border border-[#F2EFE9]/25 bg-black/35 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2EFE9] backdrop-blur-md hover:border-[#B8D5E0] hover:bg-white/10 transition-colors"
            >
              <span>{t.home.hero.ourServices}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
