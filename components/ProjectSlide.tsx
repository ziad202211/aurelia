"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { ArrowRightIcon } from "./Icons";

export interface ProjectSlideProps {
  title: string;
  categoryLabel: string;
  scope: string;
  imageSrc: string;
  zIndex: number;
}

export default function ProjectSlide({
  title,
  categoryLabel,
  scope,
  imageSrc,
  zIndex,
}: ProjectSlideProps) {
  const { t } = useLocale();

  return (
    <section
      className="sticky top-0 h-screen w-full flex flex-col justify-end overflow-hidden text-[#F2EFE9]"
      style={{ zIndex }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 -z-10 bg-[#0d0a08]">
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="100vw"
          className="object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a08] via-[#0d0a08]/40 to-[#0d0a08]/20" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 pb-10 md:px-10 md:pb-16 flex flex-col justify-end h-full">
        <div className="max-w-4xl mb-6 lg:mb-10">
          <span className="inline-block border border-[#B8D5E0]/30 bg-[#1A4EA2]/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-white mb-4 backdrop-blur-sm">
            {categoryLabel}
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold mb-3 tracking-tight leading-[1.05]">
            {title}
          </h2>
          <p className="text-sm md:text-base text-[#E3DED6]/85 max-w-2xl leading-relaxed">
            {scope}
          </p>
        </div>

        <div className="w-full border-t border-white/20 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs tracking-widest uppercase">
          <div className="flex flex-wrap gap-8 md:gap-14">
            <div className="flex flex-col gap-1">
              <span className="text-[#9E9C86] font-semibold">
                {t.projects.slideLabels.category}
              </span>
              <span className="font-semibold text-[#F2EFE9]">
                {categoryLabel}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[#9E9C86] font-semibold">
                {t.projects.slideLabels.status}
              </span>
              <span className="font-semibold text-[#B8D5E0]">
                {t.brand.fullName}
              </span>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-3 border border-white/25 bg-[#1A4EA2] px-7 py-3.5 text-white hover:bg-[#F2EFE9] hover:text-[#1C1C1C] transition-colors font-bold w-full md:w-auto"
          >
            <span>{t.projects.slideLabels.inquire}</span>
            <ArrowRightIcon className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}
