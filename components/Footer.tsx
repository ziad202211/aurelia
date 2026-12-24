"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { SITE_CONTACT } from "@/lib/site-data";
import LocationMap from "./LocationMap";

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer className="w-full bg-[#1C1C1C] text-[#F2EFE9] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <Link href="/" className="w-fit">
              <Image
                src="/logos/5.png"
                alt="Al-Saqr Construction"
                width={2251}
                height={461}
                loading="lazy"
                decoding="async"
                quality={95}
                sizes="240px"
                style={{ width: "auto" }}
                className="h-10 md:h-12 object-contain opacity-95"
              />
            </Link>
            <p className="text-sm text-[#E3DED6]/80 leading-relaxed max-w-sm">
              {t.brand.tagline}
            </p>
          </div>

          {/* Column 1 — Company */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-[#B8D5E0]">
              {t.footer.companyTitle}
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-[#E3DED6]/80">
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  {t.footer.aboutUs}
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-white transition-colors"
                >
                  {t.footer.projects}
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  {t.footer.services}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2 — Contact */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-[#B8D5E0]">
              {t.footer.contactTitle}
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-[#E3DED6]/80">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors font-medium text-[#F2EFE9]"
                >
                  {t.footer.getInTouch}
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONTACT.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONTACT.email}
                </a>
              </li>
              <li dir="ltr" className="w-fit">
                <a
                  href={SITE_CONTACT.phones[0].href}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONTACT.phones[0].display}
                </a>
              </li>
              <li className="text-xs text-[#747F89] leading-relaxed pt-1">
                {t.contactInfo.address}
              </li>
            </ul>
          </div>

          {/* Column 3 — Embedded Google Map */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-[#B8D5E0]">
              {t.footer.locationTitle}
            </h3>
            <LocationMap zoom={16} heightClass="h-44" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-[#0d0a08]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#747F89]">
          <p className="text-center md:text-start tracking-wider">
            {t.footer.copyright}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#" className="hover:text-[#F2EFE9] transition-colors">
              {t.footer.privacy}
            </a>
            <a href="#" className="hover:text-[#F2EFE9] transition-colors">
              {t.footer.terms}
            </a>

            <div className="flex items-center gap-4 text-[#B8D5E0]">
              <a
                href={SITE_CONTACT.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3.81l.53-4H14V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a
                href={SITE_CONTACT.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-white transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-none stroke-current"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
