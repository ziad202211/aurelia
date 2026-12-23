"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useLocale } from "@/lib/i18n";
import { SERVICE_IMAGES } from "@/lib/site-data";

export default function ServicesCarouselSection() {
  const { locale, t } = useLocale();
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScrollNext = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const amount = Math.max(container.clientWidth * 0.65, 340);
    const directionMultiplier = locale === "ar" ? -1 : 1;

    if (locale === "en") {
      if (
        container.scrollLeft + container.clientWidth >=
        container.scrollWidth - 24
      ) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: amount, behavior: "smooth" });
      }
    } else {
      container.scrollBy({
        left: amount * directionMultiplier,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="flex flex-col lg:flex-row w-full bg-[#E3DED6] text-[#1C1C1C] overflow-hidden relative">
      {/* Left Sticky Text Panel */}
      <div className="w-full lg:w-[40%] p-6 pt-16 md:p-14 lg:p-20 flex flex-col justify-center lg:sticky lg:top-0 lg:h-screen z-20 bg-[#E3DED6]">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-[2px] bg-[#1A4EA2]" />
          <h4 className="text-[11px] md:text-xs uppercase tracking-[0.25em] text-[#1A4EA2] font-bold">
            {t.home.servicesCarousel.eyebrow}
          </h4>
        </div>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-[1.05] mb-6 text-[#1C1C1C]">
          {t.home.servicesCarousel.heading}
        </h2>

        <p className="text-sm md:text-base text-[#1C1C1C]/75 leading-relaxed mb-8 md:mb-10 max-w-md">
          {t.home.servicesCarousel.description}
        </p>

        <div className="flex items-center gap-4">
          <Link
            href="/services"
            className="inline-flex items-center gap-3 bg-[#1A4EA2] text-white px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#1C1C1C] transition-colors shadow-lg"
          >
            <span>{t.home.servicesCarousel.cta}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {/* Right Horizontal Carousel Panel */}
      <div className="w-full lg:w-[60%] py-10 md:py-16 lg:py-24 flex items-center relative">
        {/* Scroll Advance Button */}
        <button
          type="button"
          onClick={handleScrollNext}
          aria-label="Scroll services"
          className="absolute start-4 lg:-start-8 top-1/2 -translate-y-1/2 z-30 hidden lg:flex items-center justify-center w-16 h-16 bg-[#1C1C1C] text-[#F2EFE9] shadow-2xl hover:bg-[#1A4EA2] hover:scale-105 transition-all cursor-pointer border border-white/10"
        >
          <span className="text-xl font-light">
            {locale === "ar" ? "←" : "→"}
          </span>
        </button>

        {/* Carousel Track */}
        <div
          ref={scrollRef}
          className="flex gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory px-6 lg:ps-12 lg:pe-12 pb-6 w-full scroll-smooth no-scrollbar"
        >
          {t.services.items.map((service, idx) => (
            <Link
              key={service.number}
              href="/services"
              className="group flex flex-col min-w-[82vw] sm:min-w-[56vw] md:min-w-[42vw] lg:min-w-[28vw] snap-center"
            >
              <div className="relative w-full aspect-[4/3] mb-5 overflow-hidden bg-[#1C1C1C] shadow-lg">
                <Image
                  src={SERVICE_IMAGES[idx]}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 85vw, (max-width: 1200px) 45vw, 30vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute top-4 start-4 bg-[#0d0a08]/80 backdrop-blur-md px-3.5 py-1 text-xs font-bold tracking-widest text-[#B8D5E0]">
                  {service.number}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-bold mb-2 text-[#1C1C1C] group-hover:text-[#1A4EA2] transition-colors">
                {service.title}
              </h3>
              <p className="text-sm md:text-base text-[#1C1C1C]/75 leading-relaxed">
                {service.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
