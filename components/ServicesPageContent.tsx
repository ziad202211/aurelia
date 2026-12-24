"use client";

import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CheckIcon } from "@/components/Icons";
import { useLocale } from "@/lib/i18n";
import { SERVICE_IMAGES } from "@/lib/site-data";

export default function ServicesPageContent() {
  const { t } = useLocale();

  return (
    <main className="flex min-h-screen flex-col bg-[#0d0a08] text-[#F2EFE9]">
      <Header />

      {/* 1. Hero Section */}
      <section className="relative h-[58svh] min-h-[380px] sm:h-[70svh] sm:min-h-[480px] w-full flex items-end overflow-hidden">
        <Image
          src="/images/services.avif"
          alt={t.services.heroTitle}
          fill
          preload
          fetchPriority="high"
          quality={95}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a08] via-[#0d0a08]/60 to-[#0d0a08]/40" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-6 md:px-10 pb-12 md:pb-24 pt-28">
          <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-[#F2EFE9] mb-4 md:mb-5">
            {t.services.heroTitle}
          </h1>
          <p className="text-sm sm:text-base md:text-xl text-[#E3DED6]/90 max-w-3xl leading-relaxed">
            {t.services.heroSubtitle}
          </p>
        </div>
      </section>

      {/* 2. Core Services Grid (8 Services) */}
      <section className="w-full bg-[#F2EFE9] text-[#1C1C1C] py-16 md:py-28 px-5 sm:px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
            <div>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#1C1C1C]">
                {t.services.coreHeading}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {t.services.items.map((service, idx) => (
              <article
                key={service.number}
                className="group flex flex-col overflow-hidden bg-white border border-[#1C1C1C]/10 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C1C1C]">
                  <Image
                    src={SERVICE_IMAGES[idx]}
                    alt={service.title}
                    fill
                    loading="lazy"
                    decoding="async"
                    quality={90}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 start-3 bg-[#0d0a08]/85 px-3 py-1 text-xs font-bold tracking-widest text-[#B8D5E0]">
                    {service.number}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-xl text-[#1C1C1C] mb-3 group-hover:text-[#1A4EA2] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#747F89] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Plant Equipment Section */}
      <section className="w-full bg-[#1C1C1C] text-[#F2EFE9] py-16 md:py-28 px-5 sm:px-6 md:px-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10 md:mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#F2EFE9] mb-4">
              {t.services.plant.heading}
            </h2>
            <p className="text-base md:text-lg text-[#E3DED6]/80 leading-relaxed">
              {t.services.plant.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.services.plant.items.map((item, idx) => (
              <div
                key={idx}
                className="border border-white/10 bg-[#0d0a08]/80 p-7 flex flex-col justify-between hover:border-[#1A4EA2] transition-colors"
              >
                <span className="font-display font-bold text-5xl text-[#1A4EA2] mb-5 block">
                  {item.stat === "✓" ? (
                    <CheckIcon className="w-11 h-11" />
                  ) : (
                    item.stat
                  )}
                </span>
                <div>
                  <h3 className="font-display font-bold text-xl text-[#F2EFE9] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#B8D5E0]/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Quality Policy Section */}
      <section className="w-full bg-[#E3DED6] text-[#1C1C1C] py-16 md:py-28 px-5 sm:px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#1C1C1C] mb-4 md:mb-5">
              {t.services.qualityPolicy.heading}
            </h2>
            <p className="text-base md:text-lg text-[#1C1C1C]/75 leading-relaxed mb-8">
              {t.services.qualityPolicy.description}
            </p>
            <div className="relative aspect-[16/10] w-full overflow-hidden shadow-lg">
              <Image
                src="/services/service_8.png"
                alt={t.services.qualityPolicy.heading}
                fill
                loading="lazy"
                decoding="async"
                quality={95}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            {t.services.qualityPolicy.items.map((policy, idx) => (
              <div
                key={idx}
                className="bg-[#F2EFE9] border border-[#1C1C1C]/10 p-5 md:p-8 flex items-start gap-4 md:gap-5 shadow-sm"
              >
                <span className="flex h-9 w-9 md:h-10 md:w-10 shrink-0 items-center justify-center bg-[#1A4EA2] text-xs md:text-sm font-bold text-white">
                  0{idx + 1}
                </span>
                <p className="text-sm sm:text-base md:text-lg text-[#1C1C1C] leading-relaxed pt-0.5 md:pt-1">
                  {policy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Laboratory Equipment Section */}
      <section className="w-full bg-[#0d0a08] text-[#F2EFE9] py-16 md:py-28 px-5 sm:px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.15] rtl:leading-[1.5] text-[#F2EFE9] mb-4">
              {t.services.laboratory.heading}
            </h2>
            <p className="text-base md:text-lg text-[#E3DED6]/75 leading-relaxed">
              {t.services.laboratory.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {t.services.laboratory.items.map((item, idx) => (
              <div
                key={idx}
                className="border border-white/10 bg-[#1C1C1C]/70 p-5 flex items-center gap-4 hover:border-[#B8D5E0]/50 transition-colors"
              >
                <span className="text-xs font-bold tracking-widest text-[#9E9C86] shrink-0 w-7">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="h-4 w-px bg-white/15 shrink-0" />
                <span className="text-sm md:text-base text-[#F2EFE9]/95">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
