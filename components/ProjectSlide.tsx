"use client";

import Image from "next/image";

export interface ProjectSlideProps {
  title: string;
  categoryLabel?: string;
  scope: string;
  imageSrc: string;
  zIndex: number;
}

export default function ProjectSlide({
  title,
  scope,
  imageSrc,
  zIndex,
}: ProjectSlideProps) {
  return (
    <section
      className="sticky top-0 h-screen w-full flex flex-col justify-end overflow-hidden text-[#F2EFE9]"
      style={{ zIndex }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 -z-10 bg-[#0d0a08]">
        <Image
          src={imageSrc}
          alt={title}
          fill
          loading="lazy"
          decoding="async"
          quality={95}
          sizes="100vw"
          className="object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a08] via-[#0d0a08]/40 to-[#0d0a08]/20" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 pb-12 md:px-10 md:pb-20 flex flex-col justify-end h-full">
        <div className="max-w-4xl">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold mb-3 tracking-tight leading-[1.05]">
            {title}
          </h2>
          <p className="text-sm md:text-base text-[#E3DED6]/85 max-w-2xl leading-relaxed">
            {scope}
          </p>
        </div>
      </div>
    </section>
  );
}
