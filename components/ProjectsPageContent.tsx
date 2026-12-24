"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";
// import ProjectSlide from "@/components/ProjectSlide";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";
import { useLocale } from "@/lib/i18n";
import { PROJECTS, ProjectCategory } from "@/lib/site-data";

type FilterValue = "all" | ProjectCategory;

const HERO_IMAGES = [
  { src: "/photo-1481253127861-534498168948.avif", position: "center center" },
  { src: "/images/projects/swedy.webp", position: "center 35%" },
  { src: "/images/projects/water-land.jpg", position: "center center" },
];

function PillarIcon({ category }: { category: string }) {
  if (category === "real_estate") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
      </svg>
    );
  }
  if (category === "supply") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className="w-5 h-5"
      aria-hidden="true"
    >
      <path d="M3 21h18M6 21V9h12v12M9 9V5h6v4M10 13h4v4h-4z" />
    </svg>
  );
}

export default function ProjectsPageContent() {
  const { locale, t } = useLocale();
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");
  const [pillarOffset, setPillarOffset] = useState(0);

  // const featuredProjects = PROJECTS.filter((p) => p.featured);
  const filteredProjects =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const pillars = t.projects.pillars;
  const visiblePillars = [
    pillars[pillarOffset % pillars.length],
    pillars[(pillarOffset + 1) % pillars.length],
  ];

  const handlePrevPillar = () => {
    setPillarOffset((prev) => (prev - 1 + pillars.length) % pillars.length);
  };

  const handleNextPillar = () => {
    setPillarOffset((prev) => (prev + 1) % pillars.length);
  };

  const jumpToCategory = (cat: ProjectCategory) => {
    setActiveCategory(cat);
    const el = document.getElementById("projects-directory");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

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
      <Header theme="light" />

      {/* 1. Architectural Editorial Light Projects Hero */}
      <section className="relative w-full bg-[#F2EFE9] text-[#1C1C1C] pt-24 sm:pt-28 md:pt-36 pb-10 md:pb-12 px-5 sm:px-6 md:px-10 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Main Split Composition: Left Heading/Description/CTA/Arrows + Right Photo with Overlapping Blue Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-stretch">
            {/* Left Intro & Controls */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-6 lg:gap-8 pt-1 lg:pt-8">
              <div className="flex flex-col items-start gap-5">
                <h1 className="font-owners font-bold text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl leading-[1.06] tracking-tight text-[#1C1C1C]">
                  {t.projects.heroHeadingLine1}
                </h1>

                <p className="text-sm sm:text-base text-[#1C1C1C]/80 leading-relaxed max-w-sm">
                  {t.projects.heroSubtitle}
                </p>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-[#1A4EA2] px-7 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-[#1C1C1C] transition-colors"
                >
                  {t.projects.startProject}
                </Link>
              </div>

              {/* Stacked Prev / Next Controls */}
              <div className="flex flex-row lg:flex-col gap-2 w-fit">
                <button
                  type="button"
                  onClick={handlePrevPillar}
                  aria-label="Previous project sector"
                  className="flex h-10 w-10 items-center justify-center border border-[#1C1C1C]/20 bg-transparent text-[#1C1C1C] hover:border-[#1A4EA2] hover:text-[#1A4EA2] transition-colors cursor-pointer"
                >
                  <ArrowLeftIcon className="w-4 h-4 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={handleNextPillar}
                  aria-label="Next project sector"
                  className="flex h-10 w-10 items-center justify-center bg-[#1A4EA2] text-white hover:bg-[#1C1C1C] transition-colors cursor-pointer"
                >
                  <ArrowRightIcon className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </div>

            {/* Right Column: Stats Row + Architectural Photo + Overlapping Primary Blue Sector Cards */}
            <div className="lg:col-span-8 flex flex-col gap-5 sm:gap-6">
              {/* 4 Stats Row: below image & cards on mobile, above hero photo on desktop */}
              <div className="order-2 lg:order-1 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 lg:pt-0 lg:ms-6">
                {t.projects.stats.map((stat, idx) => (
                  <div key={idx} className="flex flex-col gap-0.5">
                    <span className="font-owners font-bold text-2xl sm:text-3xl text-[#1A4EA2] leading-none">
                      {stat.value}
                    </span>
                    <span className="text-[11px] text-[#747F89] leading-snug">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="order-1 lg:order-2 relative">
                {/* Hero Photo */}
                <div className="relative w-full lg:w-[calc(100%-1.5rem)] h-[240px] sm:h-[340px] lg:h-[420px] lg:ms-6 overflow-hidden bg-[#1C1C1C]">
                  <Image
                    src={HERO_IMAGES[pillarOffset % HERO_IMAGES.length].src}
                    alt={t.projects.heroTitle}
                    fill
                    preload
                    fetchPriority="high"
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    style={{
                      objectPosition:
                        HERO_IMAGES[pillarOffset % HERO_IMAGES.length].position,
                    }}
                    className="object-cover transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a08]/35 via-transparent to-transparent" />
                </div>

                {/* 2 Overlapping Primary Blue Pillar Cards with Warm Off-White Cutout Frame */}
                <div className="relative lg:absolute lg:bottom-0 lg:start-0 z-10 mt-4 lg:mt-0 bg-[#F2EFE9] lg:pt-3.5 lg:pe-3.5 w-full lg:w-[76%] xl:w-[68%]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {visiblePillars.map((pillar) => (
                      <button
                        key={pillar.category}
                        type="button"
                        onClick={() =>
                          jumpToCategory(pillar.category as ProjectCategory)
                        }
                        className="group text-start bg-[#1A4EA2] hover:bg-[#153e82] text-white p-5 flex flex-col justify-between min-h-[168px] md:min-h-[185px] transition-colors cursor-pointer"
                      >
                        <div className="flex h-9 w-9 items-center justify-center border border-white/30 bg-white/10 text-white mb-4">
                          <PillarIcon category={pillar.category} />
                        </div>
                        <div>
                          <h2 className="font-owners font-bold text-base md:text-lg leading-snug text-white mb-1.5">
                            {pillar.title}
                          </h2>
                          <p className="text-xs text-white/80 leading-relaxed">
                            {pillar.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Signature Sticky Flagship Slides (commented out)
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
      */}

      {/* 3. All 15 Projects Directory with Category Filter Tabs */}
      <section
        id="projects-directory"
        className="relative z-40 w-full bg-[#F2EFE9] text-[#1C1C1C] py-16 md:py-24 px-5 sm:px-6 md:px-10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8 mb-10 md:mb-12">
            <div>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#1C1C1C]">
                {t.projects.portfolioHeading}
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {filterTabs.map((tab) => {
                const isActive = activeCategory === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setActiveCategory(tab.value)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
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
                <article key={project.id} className="group flex flex-col">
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
                      loading="lazy"
                      decoding="async"
                      quality={90}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      style={
                        project.image.includes("swedy.webp")
                          ? { objectPosition: "center 28%" }
                          : undefined
                      }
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

      {/* 4. Scroll Animated CTA */}
      <CallToAction />

      <div className="relative z-50">
        <Footer />
      </div>
    </main>
  );
}
