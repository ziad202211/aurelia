"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { SITE_CONTACT } from "@/lib/site-data";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const { locale, setLocale, t } = useLocale();
  const [hoveredKey, setHoveredKey] = useState<string>("home");

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const menuData = [
    {
      key: "home",
      href: "/",
      name: t.nav.home,
      img1: "/main.jpg",
      img2: "/services/service_1.jpg",
    },
    {
      key: "services",
      href: "/services",
      name: t.nav.services,
      img1: "/images/services.avif",
      img2: "/services/service_4.png",
    },
    {
      key: "projects",
      href: "/projects",
      name: t.nav.projects,
      img1: "/images/project-hero.avif",
      img2: "/images/projects/swedy.webp",
    },
    {
      key: "about",
      href: "/about",
      name: t.nav.about,
      img1: "/images/about.avif",
      img2: "/services/service_7.jpg",
    },
    {
      key: "contact",
      href: "/contact",
      name: t.nav.contact,
      img1: "/images/contact.jpg",
      img2: "/services/service_1.jpg",
    },
  ];

  const currentHoverData =
    menuData.find((item) => item.key === hoveredKey) || menuData[0];

  return (
    <div
      aria-hidden={!isOpen}
      className={`menu-overlay fixed inset-0 z-50 bg-[#B8D5E0] text-[#1C1C1C] flex flex-col overflow-y-auto ${
        isOpen ? "open pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* Menu Header */}
      <header className="w-full flex items-center justify-between px-4 md:px-10 py-5 md:py-7 border-b border-[#1C1C1C]/15">
        {/* Languages */}
        <div className="flex gap-3 text-xs uppercase tracking-widest font-sans">
          <button
            type="button"
            onClick={() => {
              setLocale("en");
              onClose();
            }}
            className={`px-2 py-1 transition-colors cursor-pointer ${
              locale === "en"
                ? "text-[#1C1C1C] font-bold border-b-2 border-[#1A4EA2]"
                : "text-[#1C1C1C]/60 hover:text-[#1C1C1C]"
            }`}
          >
            / EN
          </button>
          <button
            type="button"
            onClick={() => {
              setLocale("ar");
              onClose();
            }}
            className={`px-2 py-1 transition-colors cursor-pointer ${
              locale === "ar"
                ? "text-[#1C1C1C] font-bold border-b-2 border-[#1A4EA2]"
                : "text-[#1C1C1C]/60 hover:text-[#1C1C1C]"
            }`}
          >
            / عربي
          </button>
        </div>

        {/* Center Logo */}
        <Link
          href="/"
          onClick={onClose}
          className="hidden sm:flex items-center justify-center"
        >
          <Image
            src="/logos/5.png"
            alt="Al-Saqr Construction"
            width={2251}
            height={461}
            loading="lazy"
            quality={95}
            sizes="220px"
            style={{ width: "auto" }}
            className="h-8 md:h-10 object-contain"
          />
        </Link>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-2.5 bg-[#1C1C1C]/5 border border-[#1C1C1C]/20 text-[#1C1C1C] px-4 py-2 md:px-6 md:py-2.5 hover:bg-[#1A4EA2] hover:border-[#1A4EA2] hover:text-white transition-colors cursor-pointer"
        >
          <span className="text-sm font-light">✕</span>
          <span className="text-xs font-semibold uppercase tracking-widest">
            {t.nav.close}
          </span>
        </button>
      </header>

      {/* Menu Content */}
      <div className="flex-1 flex flex-col lg:flex-row w-full max-w-[1400px] mx-auto px-5 sm:px-6 md:px-10 py-6 sm:py-10 gap-8 lg:gap-10">
        {/* Image Preview Stack — only mounted when menu is open to avoid off-screen downloads */}
        <div className="hidden lg:flex w-[34%] relative items-center justify-center">
          {isOpen && (
            <div className="relative w-full aspect-[4/5] max-h-[60vh]">
              <div className="absolute -top-4 start-8 w-[82%] h-full z-0 rotate-[5deg] opacity-75 shadow-2xl overflow-hidden border border-[#1C1C1C]/15">
                <Image
                  src={currentHoverData.img2}
                  alt=""
                  fill
                  loading="lazy"
                  decoding="async"
                  quality={90}
                  sizes="30vw"
                  className="object-cover transition-all duration-700"
                />
              </div>
              <div className="absolute top-4 start-0 w-[90%] h-full z-10 -rotate-[2deg] shadow-2xl overflow-hidden border border-[#1C1C1C]/20">
                <Image
                  src={currentHoverData.img1}
                  alt=""
                  fill
                  loading="lazy"
                  decoding="async"
                  quality={90}
                  sizes="35vw"
                  className="object-cover transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              </div>
            </div>
          )}
        </div>

        {/* Center Links */}
        <nav className="flex-1 flex flex-col justify-center items-center lg:items-start lg:ps-16 gap-4 sm:gap-5 w-full">
          {menuData.map((item, index) => (
            <div
              key={item.key}
              className="overflow-hidden py-1 w-full flex justify-center lg:justify-start"
              onMouseEnter={() => setHoveredKey(item.key)}
            >
              <Link
                href={item.href}
                onClick={onClose}
                className="menu-link-item block text-3xl sm:text-5xl lg:text-6xl font-display font-semibold uppercase tracking-tight text-[#1C1C1C] transition-colors duration-300"
                style={{
                  transitionDelay: isOpen ? `${0.2 + index * 0.05}s` : "0s",
                }}
              >
                <span className="relative inline-flex items-center gap-4">
                  <span
                    className={`text-base font-sans font-semibold transition-colors duration-300 ${
                      hoveredKey === item.key
                        ? "text-[#1A4EA2]"
                        : "text-[#1C1C1C]/45"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span
                    className={`transition-colors duration-300 ${
                      hoveredKey === item.key
                        ? "text-[#1A4EA2]"
                        : "text-[#1C1C1C]"
                    }`}
                  >
                    {item.name}
                  </span>
                </span>
              </Link>
            </div>
          ))}
        </nav>

        {/* Info Panel */}
        <div className="flex flex-col justify-center gap-8 lg:w-72 text-sm text-[#1C1C1C]/80 border-t lg:border-t-0 lg:border-s border-[#1C1C1C]/15 pt-8 lg:pt-0 lg:ps-8">
          <div className="flex flex-col gap-2.5">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#1A4EA2] font-bold">
              {t.footer.contactTitle}
            </span>
            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="text-[#1C1C1C] font-medium hover:text-[#1A4EA2] transition-colors break-all"
            >
              {SITE_CONTACT.email}
            </a>
            <div className="flex flex-col gap-1 mt-1" dir="ltr">
              {SITE_CONTACT.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="text-[#1C1C1C]/85 hover:text-[#1A4EA2] transition-colors"
                >
                  {phone.display}
                </a>
              ))}
            </div>
            <p className="mt-2 text-xs text-[#1C1C1C]/70 leading-relaxed">
              {t.contactInfo.address}
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs font-semibold uppercase tracking-widest text-[#1C1C1C]">
            <a
              href={SITE_CONTACT.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1A4EA2] transition-colors"
            >
              Facebook
            </a>
            <a
              href={SITE_CONTACT.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1A4EA2] transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
