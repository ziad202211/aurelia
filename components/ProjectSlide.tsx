import Image from "next/image";
import Link from "next/link";

export interface ProjectSlideProps {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  duration: string;
  delivered: string;
  imageSrc: string;
  zIndex: number;
}

export default function ProjectSlide({
  title,
  subtitle,
  location,
  duration,
  delivered,
  imageSrc,
  zIndex,
}: ProjectSlideProps) {
  return (
    <section 
      className="sticky top-0 h-screen w-full flex flex-col justify-end overflow-hidden text-white"
      style={{ zIndex }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 -z-10 bg-[#0c1524]">
        {/* Using standard img for external URLs to avoid next/image config requirements, or local path if it starts with / */}
        {imageSrc.startsWith("/") ? (
          <Image
            src={imageSrc}
            alt={title}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-80"
          />
        ) : (
          <img
            src={imageSrc}
            alt={title}
            className="w-full h-full object-cover opacity-80"
          />
        )}
        {/* Gradient overlay for text readability at the bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      </div>

      <div className="w-full px-4 sm:px-6 pb-8 sm:pb-10 md:px-12 md:pb-12 lg:px-20 lg:pb-16 flex flex-col justify-end h-full">
        <div className="max-w-5xl mb-6 lg:mb-10">
          <h2 
            className="text-4xl sm:text-5xl md:text-5xl lg:text-7xl font-serif mb-3 lg:mb-5 tracking-tight"
            style={{ fontFamily: '"Times New Roman", Times, serif' }}
          >
            {title}
          </h2>
          <p className="text-xs md:text-sm lg:text-base tracking-[0.2em] uppercase max-w-3xl text-gray-300 font-medium leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="w-full border-t border-white/20 pt-6 md:pt-8 flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-6 text-[10px] md:text-xs lg:text-sm tracking-widest uppercase">
          <div className="flex flex-wrap gap-6 md:gap-16 lg:gap-24 w-full md:w-auto">
            <div className="flex flex-col gap-1 sm:gap-2 w-[45%] md:w-auto">
              <span className="text-gray-400 font-semibold">Location</span>
              <span className="font-medium text-white truncate">{location}</span>
            </div>
            <div className="flex flex-col gap-1 sm:gap-2 w-[45%] md:w-auto">
              <span className="text-gray-400 font-semibold">Duration</span>
              <span className="font-medium text-white truncate">{duration}</span>
            </div>
            <div className="flex flex-col gap-1 sm:gap-2 w-[45%] md:w-auto">
              <span className="text-gray-400 font-semibold">Delivered</span>
              <span className="font-medium text-white truncate">{delivered}</span>
            </div>
          </div>
          
          <Link 
            href="#" 
            className="flex items-center justify-center md:justify-start gap-3 border border-white/20 bg-black/40 backdrop-blur-md px-6 py-4 lg:px-8 lg:py-4 hover:bg-white/10 transition-colors w-full md:w-auto"
          >
            <span className="font-medium">About Project</span>
            <span className="text-lg leading-none">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
