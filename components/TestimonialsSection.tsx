"use client";

import { useState, useEffect } from "react";

const testimonials = [
  {
    quote: "Aurelia Estates works tirelessly to promote luxury residences, achieving remarkable press coverage for our branded properties. They have introduced a high number of noteworthy buyers from around the world. Aurelia Estates understands our brand values and philosophy and is therefore the perfect real estate partner for us.",
    name: "Sonu Shivdasani",
    title: "Founder & CEO – Soneva Resorts"
  },
  {
    quote: "Working with Aurelia has been a masterclass in luxury real estate. Their attention to detail, uncompromising standards, and ability to curate the perfect experience for high-net-worth clients is completely unmatched in the industry.",
    name: "Elena Rodriguez",
    title: "Director of Acquisitions – Global Holdings"
  },
  {
    quote: "The team at Aurelia Estates completely redefines what a bespoke property experience should be. From the initial consultation to the final handover, every step was handled with extreme professionalism, elegance, and absolute discretion.",
    name: "James Sterling",
    title: "Private Investor"
  }
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-play carousel logic
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 6000); // Change testimonial every 6 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full bg-[#0c1524] py-16 md:py-32 overflow-hidden flex flex-col items-center justify-center min-h-[60vh]">
      
      {/* Background Subtle Quote Marks */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl flex justify-between px-10 pointer-events-none opacity-5">
        <svg viewBox="0 0 24 24" className="w-48 h-48 md:w-64 md:h-64 fill-white transform -translate-y-12">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
        <svg viewBox="0 0 24 24" className="w-48 h-48 md:w-64 md:h-64 fill-white transform translate-y-24 rotate-180">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
      </div>

      {/* Carousel Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center pt-20">
        <div className="relative min-h-[250px] md:min-h-[200px] flex flex-col justify-center items-center">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center transition-opacity duration-1000 ease-in-out ${
                index === activeIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <p className="text-xl md:text-2xl lg:text-3xl leading-relaxed md:leading-loose font-serif font-light text-white mb-12 px-4">
                {testimonial.quote}
              </p>
              
              <div className="flex flex-col items-center">
                <span className="font-sans font-bold text-white text-sm md:text-base tracking-wide mb-2">
                  {testimonial.name}
                </span>
                <span className="font-sans font-normal text-white/80 text-xs md:text-sm tracking-wider">
                  {testimonial.title}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-4 mt-40 md:mt-60">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === activeIndex ? "bg-[#a2b9ce] scale-125" : "bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
