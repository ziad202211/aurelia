import Image from "next/image";

export default function BrochuresSection() {
  return (
    <section className="w-full bg-white flex flex-col lg:flex-row min-h-[70vh]">

      {/* Left Side: Edge-to-Edge Image */}
      <div className="w-full lg:w-1/2 relative min-h-[300px] md:min-h-[400px] lg:min-h-full">
        <Image
          src="/assets/irvin-zheng-G-tcMmAGIno-unsplash.jpg"
          alt="Luxury Villa Interior"
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        {/* Subtle gradient overlay to make it look premium */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
      </div>

      {/* Right Side: Editorial Content */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 py-12 md:px-10 md:py-20 lg:p-24 xl:p-32 bg-white">

        {/* Accent Subtitle */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-px bg-[#a2b9ce]"></div>
          <span className="text-[#a2b9ce] text-xs md:text-sm uppercase tracking-[0.3em] font-semibold">
            Further Information
          </span>
        </div>

        {/* Main Title */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-[#1a1a1a] leading-tight mb-6 md:mb-8">
          Discover <br className="hidden sm:block" />
          Aurelia Estates
        </h2>

        {/* Description */}
        <p className="text-gray-500 font-sans text-sm md:text-base leading-relaxed mb-12 max-w-lg">
          Explore our exclusive portfolio in unparalleled detail. Request our comprehensive brochures to discover the finest Swiss ski homes and bespoke luxury residences designed for the extraordinary.
        </p>

        {/* Brochure Links */}
        <div className="flex flex-col gap-6">

          {/* Link 1 */}
          <button className="group flex items-center justify-between w-full max-w-md border-b border-gray-200 pb-4 hover:border-[#a2b9ce] transition-colors text-left">
            <div>
              <h4 className="text-[#1a1a1a] font-serif text-xl mb-1 group-hover:text-[#a2b9ce] transition-colors">
                Finest Swiss Homes
              </h4>
              <span className="text-gray-400 font-sans text-xs uppercase tracking-widest">
                PDF Document • 4.2 MB
              </span>
            </div>
            <span className="text-gray-300 transform transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#a2b9ce]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </button>

          {/* Link 2 */}
          <button className="group flex items-center justify-between w-full max-w-md border-b border-gray-200 pb-4 hover:border-[#a2b9ce] transition-colors text-left">
            <div>
              <h4 className="text-[#1a1a1a] font-serif text-xl mb-1 group-hover:text-[#a2b9ce] transition-colors">
                Aurelia Residences
              </h4>
              <span className="text-gray-400 font-sans text-xs uppercase tracking-widest">
                Discovery Offer • 3.8 MB
              </span>
            </div>
            <span className="text-gray-300 transform transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#a2b9ce]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </button>

        </div>
      </div>

    </section>
  );
}
