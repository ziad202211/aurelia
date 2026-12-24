"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { ArrowRightIcon, ArrowUpRightIcon } from "./Icons";

export default function FeaturedProjectsSection() {
  const { t } = useLocale();

  return (
    <section
      id="featured-projects"
      className="relative w-full bg-[#F2EFE9] text-[#1C1C1C] py-16 md:py-28 px-5 sm:px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 md:mb-18">
          <div className="lg:col-span-7">
            <h2 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight uppercase">
              <span className="block text-[#1C1C1C]">{t.home.featured.part1}</span>
              <span className="block text-[#1A4EA2]">{t.home.featured.part2}</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <p className="text-base md:text-lg text-[#747F89] leading-relaxed">
              {t.home.featured.description}
            </p>
            <div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-3 bg-[#1C1C1C] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F2EFE9] hover:bg-[#1A4EA2] transition-colors shadow-lg"
              >
                <span>{t.home.featured.viewAll}</span>
                <ArrowRightIcon className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>

        {/* Two Featured Project Photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start">
          {/* Left Photo — Elsewedy University */}
          <Link
            href="/projects"
            className="group block relative overflow-hidden bg-[#1C1C1C] shadow-2xl"
          >
            <div className="relative aspect-[4/4] sm:aspect-[4/5] w-full overflow-hidden">
              <Image
                src="https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/a9a183193875081.65f2d4699804e.jpg"
                alt={t.home.featured.leftCaption}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a08]/90 via-[#0d0a08]/20 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex items-end justify-between gap-4">
              <div>
                <span className="inline-block text-[11px] uppercase tracking-[0.25em] text-[#B8D5E0] font-semibold mb-2">
                  {t.home.featured.leftSub}
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-[#F2EFE9]">
                  {t.home.featured.leftCaption}
                </h3>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/25 bg-black/30 text-white transition-all group-hover:bg-[#1A4EA2] group-hover:border-[#1A4EA2]">
                <ArrowUpRightIcon className="w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Right Photo — Madinaty Project / TMG (Editorial staggered offset on desktop) */}
          <Link
            href="/projects"
            className="group block relative overflow-hidden bg-[#1C1C1C] shadow-2xl md:mt-16"
          >
            <div className="relative aspect-[4/4] sm:aspect-[4/5] w-full overflow-hidden">
              <Image
                src="https://aboutmsr.com/wp-content/uploads/2024/08/1111111-31.jpg"
                alt={t.home.featured.rightCaption}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a08]/90 via-[#0d0a08]/20 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex items-end justify-between gap-4">
              <div>
                <span className="inline-block text-[11px] uppercase tracking-[0.25em] text-[#B8D5E0] font-semibold mb-2">
                  {t.home.featured.rightSub}
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-[#F2EFE9]">
                  {t.home.featured.rightCaption}
                </h3>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/25 bg-black/30 text-white transition-all group-hover:bg-[#1A4EA2] group-hover:border-[#1A4EA2]">
                <ArrowUpRightIcon className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
