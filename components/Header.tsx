"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useLocale } from "@/lib/i18n";
import MenuOverlay from "./MenuOverlay";

interface HeaderProps {
  theme?: "dark" | "light";
}

export default function Header({ theme = "dark" }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useLocale();
  const isLightTop = theme === "light" && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/services", label: t.nav.services },
    { href: "/projects", label: t.nav.projects },
    { href: "/about", label: t.nav.about },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 flex items-center justify-between px-4 md:px-10 transition-[background-color,color,padding,opacity,box-shadow] duration-500 ease-in-out ${
          isMenuOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        } ${
          isScrolled
            ? "bg-[#0d0a08]/95 text-[#F2EFE9] backdrop-blur-md shadow-2xl py-3 md:py-4"
            : isLightTop
              ? "bg-[#F2EFE9]/90 text-[#1C1C1C] backdrop-blur-md py-4 md:py-6"
              : "bg-gradient-to-b from-black/70 via-black/30 to-transparent text-[#F2EFE9] py-4 md:py-6"
        }`}
      >
        {/* Start Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-[11px] uppercase tracking-[0.18em] font-medium">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 transition-colors ${
                  active
                    ? isLightTop
                      ? "text-[#1A4EA2] font-semibold"
                      : "text-[#B8D5E0]"
                    : isLightTop
                      ? "text-[#1C1C1C]/85 hover:text-[#1A4EA2]"
                      : "text-[#F2EFE9]/90 hover:text-[#B8D5E0]"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#1A4EA2]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile spacer to keep logo centered */}
        <div className="flex lg:hidden items-center">
          <button
            type="button"
            onClick={toggleLocale}
            className={`border px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest transition-colors cursor-pointer ${
              isLightTop
                ? "border-[#1C1C1C]/25 bg-transparent text-[#1C1C1C] hover:border-[#1A4EA2] hover:bg-[#1A4EA2] hover:text-white"
                : "border-white/20 bg-white/5 text-[#F2EFE9] hover:border-[#B8D5E0] hover:bg-[#1A4EA2]"
            }`}
            aria-label="Toggle language"
          >
            {locale === "en" ? "العربية" : "EN"}
          </button>
        </div>

        {/* Center Logo */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center hover:opacity-85 transition-opacity"
          aria-label="Al-Saqr Construction Home"
        >
          <Image
            src="/1 - Copy.png"
            alt="Al-Saqr Contracting Logo"
            width={2251}
            height={1485}
            preload
            quality={95}
            sizes="120px"
            style={{ width: "auto" }}
            className={`h-7 sm:h-9 md:h-11 object-contain transition-all ${
              isLightTop ? "brightness-0" : ""
            }`}
          />
        </Link>

        {/* End Controls */}
        <div className="flex items-center gap-3 md:gap-5 text-[11px] uppercase tracking-[0.18em] font-medium">
          <Link
            href="/contact"
            className={`hidden sm:block transition-colors ${
              pathname === "/contact"
                ? isLightTop
                  ? "text-[#1A4EA2]"
                  : "text-[#B8D5E0]"
                : isLightTop
                  ? "text-[#1C1C1C]/85 hover:text-[#1A4EA2]"
                  : "text-[#F2EFE9]/90 hover:text-[#B8D5E0]"
            }`}
          >
            {t.nav.contact}
          </Link>

          <button
            type="button"
            onClick={toggleLocale}
            className={`hidden lg:inline-flex items-center justify-center border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest transition-colors cursor-pointer ${
              isLightTop
                ? "border-[#1C1C1C]/25 bg-transparent text-[#1C1C1C] hover:border-[#1A4EA2] hover:bg-[#1A4EA2] hover:text-white"
                : "border-white/20 bg-white/5 text-[#F2EFE9] hover:border-[#B8D5E0] hover:bg-[#1A4EA2]"
            }`}
            aria-label="Switch language"
          >
            {locale === "en" ? "العربية" : "EN"}
          </button>

          {/* Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className={`flex items-center gap-2 sm:gap-2.5 md:gap-3 px-3 py-1.5 sm:px-3.5 sm:py-2 md:px-4.5 md:py-2 transition-colors shadow-lg cursor-pointer ${
              isLightTop
                ? "bg-[#1C1C1C] text-[#F2EFE9] hover:bg-[#1A4EA2]"
                : "bg-[#F2EFE9] text-[#1C1C1C] hover:bg-[#B8D5E0]"
            }`}
          >
            <div className="flex flex-col gap-[3px] w-3 pointer-events-none">
              <span
                className={`h-[2px] w-full ${
                  isLightTop ? "bg-[#F2EFE9]" : "bg-[#1C1C1C]"
                }`}
              />
              <span
                className={`h-[2px] w-2 ${
                  isLightTop ? "bg-[#B8D5E0]" : "bg-[#1A4EA2]"
                }`}
              />
            </div>
            <span className="text-[10px] font-bold tracking-widest">
              {t.nav.menu}
            </span>
          </button>
        </div>
      </header>

      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
