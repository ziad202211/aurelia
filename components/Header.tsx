"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useLocale } from "@/lib/i18n";
import MenuOverlay from "./MenuOverlay";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useLocale();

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
        className={`fixed top-0 inset-x-0 z-40 flex items-center justify-between px-4 md:px-10 text-[#F2EFE9] transition-all duration-500 ease-in-out ${
          isMenuOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        } ${
          isScrolled
            ? "bg-[#0d0a08]/95 backdrop-blur-md border-b border-white/10 shadow-2xl py-3 md:py-4"
            : "bg-gradient-to-b from-black/70 via-black/30 to-transparent py-4 md:py-6"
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
                    ? "text-[#B8D5E0]"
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
            className="border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#F2EFE9] transition-colors hover:border-[#B8D5E0] hover:bg-[#1A4EA2] cursor-pointer"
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
            priority
            style={{ width: "auto" }}
            className="h-9 md:h-11 object-contain"
          />
        </Link>

        {/* End Controls */}
        <div className="flex items-center gap-3 md:gap-5 text-[11px] uppercase tracking-[0.18em] font-medium">
          <Link
            href="/contact"
            className={`hidden sm:block transition-colors ${
              pathname === "/contact"
                ? "text-[#B8D5E0]"
                : "text-[#F2EFE9]/90 hover:text-[#B8D5E0]"
            }`}
          >
            {t.nav.contact}
          </Link>

          <button
            type="button"
            onClick={toggleLocale}
            className="hidden lg:inline-flex items-center justify-center border border-white/20 bg-white/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#F2EFE9] transition-colors hover:border-[#B8D5E0] hover:bg-[#1A4EA2] cursor-pointer"
            aria-label="Switch language"
          >
            {locale === "en" ? "العربية" : "EN"}
          </button>

          {/* Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className="flex items-center gap-2.5 md:gap-3 bg-[#F2EFE9] text-[#1C1C1C] px-3.5 py-2 md:px-4.5 md:py-2 hover:bg-[#B8D5E0] transition-colors shadow-lg cursor-pointer"
          >
            <div className="flex flex-col gap-[3px] w-3 pointer-events-none">
              <span className="h-[2px] w-full bg-[#1C1C1C]" />
              <span className="h-[2px] w-2 bg-[#1A4EA2]" />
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
