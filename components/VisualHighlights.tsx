import Image from "next/image";
import Link from "next/link";

interface VisualHighlightsProps {
  images: string[];
}

export default function VisualHighlights({ images }: VisualHighlightsProps) {
  return (
    <section className="relative z-50 w-full bg-[#d6dbde] py-12 md:py-24 px-4 md:px-12 lg:px-20 text-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-5xl font-serif text-[#1a1a1a]" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
            Visual highlights
          </h2>
          <Link href="#" className="flex items-center gap-4 bg-[#0c1524] hover:bg-[#070c15] text-white pl-6 pr-2 py-2 transition-colors uppercase tracking-widest text-xs font-bold shadow-sm">
            Gallery 
            <span className="bg-[white] rounded-sm p-1.5 inline-flex text-[#0c1524]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          {/* Left Large Image */}
          <div className="relative h-[250px] sm:h-[350px] md:h-[500px] lg:h-[700px] w-full group overflow-hidden bg-gray-200">
            <Image 
              src={images[0]} 
              alt="Highlight 1" 
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw" 
            />
          </div>

          {/* Right 4 Images Grid */}
          <div className="grid grid-cols-2 grid-rows-2 gap-2 sm:gap-4 md:gap-6 h-[250px] sm:h-[400px] md:h-[600px] lg:h-[700px]">
            {images.slice(1, 5).map((src, idx) => (
              <div key={idx} className="relative w-full h-full group overflow-hidden bg-gray-200">
                <Image 
                  src={src} 
                  alt={`Highlight ${idx + 2}`} 
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
