"use client";

import { useLocale } from "@/lib/i18n";
import { getMapEmbedSrc, SITE_CONTACT } from "@/lib/site-data";
import { ArrowUpRightIcon } from "./Icons";

interface LocationMapProps {
  zoom?: number;
  heightClass?: string;
}

export default function LocationMap({
  zoom = 16,
  heightClass = "h-56",
}: LocationMapProps) {
  const { locale, t } = useLocale();
  const embedSrc = getMapEmbedSrc(locale, zoom);

  return (
    <div className="flex flex-col gap-3 w-full">
      <div
        className={`relative w-full ${heightClass} overflow-hidden border border-white/15 bg-[#0d0a08]`}
      >
        <iframe
          title={t.footer.mapTitle}
          src={embedSrc}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <a
        href={SITE_CONTACT.mapPlaceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B8D5E0] hover:text-white transition-colors w-fit"
      >
        <span>{t.footer.openMap}</span>
        <ArrowUpRightIcon className="w-3.5 h-3.5 shrink-0" />
      </a>
    </div>
  );
}
