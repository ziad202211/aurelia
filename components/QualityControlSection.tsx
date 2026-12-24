"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { ArrowRightIcon } from "./Icons";

export default function QualityControlSection() {
  const { t } = useLocale();

  return (
    <section className="relative w-full min-h-[70svh] md:min-h-[90svh] flex items-end overflow-hidden bg-[#0d0a08]">
      {/* Full-bleed Tall Image */}
      <Image
        src="/services/service_8.png"
        alt={t.home.qualityControl.title}
        fill
        loading="lazy"
        decoding="async"
        quality={95}
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a08] via-[#0d0a08]/55 to-[#0d0a08]/25" />

      {/* Overlay Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-6 md:px-10 py-14 md:py-28">
        <div className="max-w-3xl">
          <h2 className="font-display font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-[#F2EFE9] leading-[1.08] rtl:leading-[1.35] mb-5 md:mb-6">
            {t.home.qualityControl.title}
          </h2>

          <p className="text-sm sm:text-base md:text-xl text-[#E3DED6]/90 leading-relaxed mb-8 md:mb-10 max-w-2xl">
            {t.home.qualityControl.description}
          </p>

          <Link
            href="/services"
            className="inline-flex items-center gap-3 bg-[#1A4EA2] px-8 py-4 text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-white shadow-xl hover:bg-[#F2EFE9] hover:text-[#1C1C1C] transition-colors"
          >
            <span>{t.home.qualityControl.cta}</span>
            <ArrowRightIcon className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}
