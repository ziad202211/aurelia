"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { PROJECTS } from "@/lib/site-data";
import { ArrowRightIcon } from "./Icons";

const FEATURED_IDS = [1, 9, 11] as const;

export default function FeaturedProjectsSection() {
  const { locale, t } = useLocale();

  const featuredItems = FEATURED_IDS.map((id) =>
    PROJECTS.find((p) => p.id === id)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const getImagePosition = (id: number) => {
    if (id === 1) return "right center";
    if (id === 9) return "center 28%";
    return "center center";
  };

  return (
    <section
      id="featured-projects"
      className="relative w-full bg-[#F2EFE9] text-[#1C1C1C] py-16 md:py-28 px-5 sm:px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 md:mb-16">
          <div className="lg:col-span-7">
            <h2 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-[1.08] rtl:leading-[1.2] tracking-tight uppercase">
              <span className="block text-[#1C1C1C]">{t.home.featured.part1}</span>
              <span className="block text-[#1A4EA2]">{t.home.featured.part2}</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <p className="text-sm sm:text-base md:text-lg text-[#747F89] leading-relaxed">
              {t.home.featured.description}
            </p>
            <div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-3 bg-[#1C1C1C] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F2EFE9] hover:bg-[#1A4EA2] transition-colors"
              >
                <span>{t.home.featured.viewAll}</span>
                <ArrowRightIcon className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>

        {/* 3-Column Swiss Editorial Grid: Number + Title + Description above Sharp Image */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-10">
          {featuredItems.map((project, idx) => {
            const title = locale === "ar" ? project.titleAr : project.titleEn;
            const description =
              locale === "ar" ? project.descriptionAr : project.descriptionEn;
            const number = String(idx + 1).padStart(2, "0");

            return (
              <Link
                key={project.id}
                href="/projects"
                className="group flex flex-col justify-between"
              >
                {/* Text Block Above Photo */}
                <div className="flex flex-col mb-6">
                  <span className="text-xs font-bold tracking-[0.2em] text-[#1A4EA2] mb-4">
                    {number}
                  </span>
                  <h3 className="font-owners font-bold text-2xl lg:text-[26px] text-[#1C1C1C] leading-snug mb-3 group-hover:text-[#1A4EA2] transition-colors">
                    {title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#747F89] leading-relaxed line-clamp-3">
                    {description}
                  </p>
                </div>

                {/* Clean Sharp Architectural Image */}
                <div className="relative aspect-[5/4] w-full overflow-hidden bg-[#1C1C1C] mt-auto">
                  <Image
                    src={project.image}
                    alt={title}
                    fill
                    loading="lazy"
                    decoding="async"
                    quality={95}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectPosition: getImagePosition(project.id) }}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
