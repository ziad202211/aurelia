"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { SITE_CONTACT } from "@/lib/site-data";
import { ArrowDownIcon, ArrowRightIcon } from "./Icons";

export default function HomeStatsBridgeSection() {
  const { t } = useLocale();

  return (
    <section className="w-full bg-[#E3DED6] text-[#1C1C1C] py-20 md:py-28 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <h2 className="font-owners font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.15] rtl:leading-[1.45] tracking-tight text-[#1C1C1C]">
              {t.about.quote}
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-5 lg:items-end lg:text-end">
            <p className="text-sm md:text-base text-[#1C1C1C]/75 leading-relaxed max-w-sm">
              {t.brand.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 bg-[#1C1C1C] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2EFE9] hover:bg-[#1A4EA2] transition-colors"
              >
                <span>{t.footer.aboutUs}</span>
                <ArrowRightIcon className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
              <a
                href={SITE_CONTACT.companyProfilePdf}
                download={SITE_CONTACT.companyProfileDownloadName}
                className="inline-flex items-center gap-2.5 border border-[#1C1C1C]/25 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1C1C1C] hover:border-[#1A4EA2] hover:bg-[#1A4EA2] hover:text-white transition-colors"
              >
                <span>{t.nav.companyProfile}</span>
                <ArrowDownIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
