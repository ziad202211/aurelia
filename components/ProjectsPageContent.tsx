"use client";

import Image from "next/image";
import { useState } from "react";
import Header from "@/components/Header";
import ProjectSlide from "@/components/ProjectSlide";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";
import { useLocale } from "@/lib/i18n";
import { PROJECTS, ProjectCategory } from "@/lib/site-data";

type FilterValue = "all" | ProjectCategory;

export default function ProjectsPageContent() {
  const { locale, t } = useLocale();
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const filteredProjects =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const filterTabs: { value: FilterValue; label: string; count: number }[] = [
    { value: "all", label: t.projects.filterAll, count: PROJECTS.length },
    {
      value: "contracting",
      label: t.projects.categories.contracting,
      count: PROJECTS.filter((p) => p.category === "contracting").length,
    },
    {
      value: "real_estate",
      label: t.projects.categories.real_estate,
      count: PROJECTS.filter((p) => p.category === "real_estate").length,
    },
    {
      value: "supply",
      label: t.projects.categories.supply,
      count: PROJECTS.filter((p) => p.category === "supply").length,
    },
  ];

  return (
    <main className="relative flex min-h-screen flex-col bg-[#0d0a08] text-[#F2EFE9]">
      <Header />

      {/* 1. Projects Hero Section */}
      <section className="relative h-[70vh] min-h-[480px] w-full flex items-end overflow-hidden">
        <Image
          src="/images/Gemini_Generated_Image.jpeg"
          alt={t.projects.heroTitle}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a08] via-[#0d0a08]/60 to-[#0d0a08]/35" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 pb-16 md:pb-24 pt-32">
          <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-[#F2EFE9] mb-5">
            {t.projects.heroTitle}
          </h1>
          <p className="text-base md:text-xl text-[#E3DED6]/90 max-w-3xl leading-relaxed">
            {t.projects.heroSubtitle}
          </p>
        </div>
      </section>

      {/* 2. Stats Bar */}
      <section className="w-full bg-[#1C1C1C] border-y border-white/10 py-12 md:py-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {t.projects.stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center lg:items-start text-center lg:text-start border-s-0 lg:border-s border-white/10 lg:ps-8 first:border-s-0 first:ps-0"
            >
              <span className="font-display font-bold text-4xl sm:text-5xl text-[#1A4EA2] mb-2">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#E3DED6]/85 font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Signature Sticky Flagship Slides */}
      <div className="relative w-full">
        {featuredProjects.map((project, index) => (
          <ProjectSlide
            key={project.id}
            title={locale === "ar" ? project.titleAr : project.titleEn}
            categoryLabel={t.projects.categories[project.category]}
            scope={
              locale === "ar"
                ? project.scopeAr || t.projects.categories[project.category]
                : project.scopeEn || t.projects.categories[project.category]
            }
            imageSrc={project.image}
            zIndex={index + 10}
          />
        ))}
      </div>

      {/* 4. All 15 Projects Directory with Category Filter Tabs */}
      <section className="relative z-40 w-full bg-[#F2EFE9] text-[#1C1C1C] py-20 md:py-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#1C1C1C]">
                {t.projects.portfolioHeading}
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2.5">
              {filterTabs.map((tab) => {
                const isActive = activeCategory === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setActiveCategory(tab.value)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#1A4EA2] text-white shadow-lg shadow-[#1A4EA2]/25"
                        : "bg-[#E3DED6] text-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#F2EFE9]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`px-2 py-0.5 text-[10px] ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-black/10 text-[#1C1C1C]/75"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
            {filteredProjects.map((project) => {
              const title = locale === "ar" ? project.titleAr : project.titleEn;
              const description =
                locale === "ar" ? project.descriptionAr : project.descriptionEn;
              const location =
                locale === "ar" ? project.locationAr : project.locationEn;
              const meta = locale === "ar" ? project.metaAr : project.metaEn;

              return (
                <article
                  key={project.id}
                  className="group flex flex-col"
                >
                  {/* Diagonal Chamfered Image Frame */}
                  <div
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#1C1C1C]"
                    style={{
                      clipPath:
                        "polygon(36px 0, 100% 0, 100% calc(100% - 36px), calc(100% - 36px) 100%, 0 100%, 0 36px)",
                    }}
                  >
                    <Image
                      src={project.image}
                      alt={title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  {/* Clean Open Editorial Text & Metadata */}
                  <div className="pt-5 flex flex-col flex-1">
                    <h3 className="font-owners font-bold text-xl md:text-[22px] text-[#1C1C1C] leading-snug group-hover:text-[#1A4EA2] transition-colors">
                      {title}
                    </h3>

                    <p className="mt-2.5 mb-5 text-sm text-[#747F89] leading-relaxed">
                      {description}
                    </p>

                    <div className="mt-auto pt-4 border-t border-[#1C1C1C]/10 flex flex-wrap items-center gap-4 text-xs font-medium text-[#1C1C1C]/80">
                      <span className="inline-flex items-center gap-2">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="w-4 h-4 text-[#1A4EA2] shrink-0"
                        >
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        <span>{location}</span>
                      </span>

                      <span className="inline-flex items-center gap-2">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="w-4 h-4 text-[#1A4EA2] shrink-0"
                        >
                          <polygon points="12 2 2 7 12 12 22 7 12 2" />
                          <polyline points="2 17 12 22 22 17" />
                          <polyline points="2 12 12 17 22 12" />
                        </svg>
                        <span>{meta}</span>
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Scroll Animated CTA */}
      <CallToAction />

      <div className="relative z-50">
        <Footer />
      </div>
    </main>
  );
}
