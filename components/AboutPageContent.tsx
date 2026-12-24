"use client";

import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollHighlight from "@/components/originkit/ui/scroll-text-highlight";
import { ArrowDownIcon } from "@/components/Icons";
import { useLocale } from "@/lib/i18n";
import { SITE_CONTACT } from "@/lib/site-data";

export default function AboutPageContent() {
  const { locale, t } = useLocale();

  return (
    <main className="flex min-h-screen flex-col bg-[#0d0a08] text-[#F2EFE9]">
      <Header />

      {/* 1. Hero Section */}
      <section className="relative h-[60svh] min-h-[380px] sm:h-[75svh] sm:min-h-[500px] w-full flex items-center justify-center overflow-hidden">
        <Image
          src="/images/about.avif"
          alt="About Al-Saqr Contracting"
          fill
          preload
          fetchPriority="high"
          quality={95}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0a08]/75 via-[#0d0a08]/55 to-[#0d0a08]" />

        <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center max-w-4xl">
          <Image
            src="/logos/5.png"
            alt="Al-Saqr Construction Logo"
            width={2251}
            height={461}
            preload
            quality={95}
            sizes="(max-width: 640px) 220px, (max-width: 768px) 360px, 460px"
            style={{ height: "auto" }}
            className="w-[220px] sm:w-[360px] md:w-[460px] max-w-[82vw] object-contain drop-shadow-2xl"
          />
        </div>
      </section>

      {/* 2. Company Overview Section */}
      <section className="w-full bg-[#E3DED6] text-[#1C1C1C] py-16 md:py-28 px-5 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 md:mb-12">
            <ScrollHighlight
              text={t.about.overviewHeading}
              splitBy="words"
              dimColor="rgba(28, 28, 28, 0.2)"
              highlightColor="#1C1C1C"
              scrollStart="top 85%"
              scrollEnd="bottom 45%"
              scrub={true}
              className="font-owners font-bold text-2xl sm:text-4xl lg:text-5xl leading-[1.2]"
              font={{
                textAlign: locale === "ar" ? "right" : "left",
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 pt-8 border-t border-[#1C1C1C]/15">
            <p className="text-base text-[#1C1C1C]/80 leading-relaxed">
              {t.about.paragraph1}
            </p>
            <p className="text-base text-[#1C1C1C]/80 leading-relaxed">
              {t.about.paragraph2}
            </p>
            <p className="text-base text-[#1C1C1C]/80 leading-relaxed">
              {t.about.paragraph3}
            </p>
          </div>

          <div className="mt-14 pt-8 border-t border-[#1C1C1C]/15">
            <span className="font-display text-2xl md:text-3xl font-bold uppercase tracking-wide text-[#1A4EA2]">
              {t.about.tagline}
            </span>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision Section */}
      <section className="w-full bg-[#F2EFE9] text-[#1C1C1C] py-16 md:py-28 px-5 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
          {/* Mission */}
          <div className="border border-[#1C1C1C]/10 bg-white p-6 sm:p-8 md:p-12 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="h-3 w-3 bg-[#1A4EA2]" />
                <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#9E9C86]">
                  01
                </span>
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[#1C1C1C] mb-5">
                {t.about.missionTitle}
              </h2>
              <p className="text-base md:text-lg text-[#747F89] leading-relaxed">
                {t.about.missionText}
              </p>
            </div>
            <div className="mt-8 h-1 w-16 bg-[#1A4EA2]" />
          </div>

          {/* Vision */}
          <div className="border border-[#1C1C1C]/10 bg-[#1C1C1C] text-[#F2EFE9] p-6 sm:p-8 md:p-12 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="h-3 w-3 bg-[#B8D5E0]" />
                <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#9E9C86]">
                  02
                </span>
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[#F2EFE9] mb-5">
                {t.about.visionTitle}
              </h2>
              <p className="text-base md:text-lg text-[#E3DED6]/85 leading-relaxed">
                {t.about.visionText}
              </p>
            </div>
            <div className="mt-8 h-1 w-16 bg-[#B8D5E0]" />
          </div>
        </div>
      </section>

      {/* 4. Quote & Company Profile Download Section */}
      <section className="relative w-full bg-[#1A4EA2] text-white py-16 md:py-28 px-5 sm:px-6 md:px-10 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          <Image
            src="/1 - Copy.png"
            alt="Al-Saqr Emblem"
            width={2251}
            height={1485}
            loading="lazy"
            decoding="async"
            quality={95}
            sizes="96px"
            style={{ width: "auto" }}
            className="h-10 sm:h-12 object-contain mb-6 sm:mb-8 opacity-90"
          />

          <blockquote className="font-display font-semibold text-xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug text-[#F2EFE9] mb-8 sm:mb-10">
            “{t.about.quote}”
          </blockquote>

          <a
            href={SITE_CONTACT.companyProfilePdf}
            download={SITE_CONTACT.companyProfileDownloadName}
            className="inline-flex items-center gap-3 bg-[#F2EFE9] px-6 py-3.5 sm:px-8 sm:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-[#1C1C1C] shadow-2xl hover:bg-[#0d0a08] hover:text-white transition-colors"
          >
            <span>{t.about.downloadProfile}</span>
            <ArrowDownIcon className="w-4 h-4" />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
