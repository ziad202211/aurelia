"use client";

import Image from "next/image";
import { useRef } from "react";

// Reusable component for a room card
function RoomCard({ title, imageSrc, description }: { title: string; imageSrc: string; description: string }) {
  return (
    <div className="flex flex-col min-w-[85vw] sm:min-w-[60vw] md:min-w-[45vw] lg:min-w-[32vw] snap-center px-4 md:px-0">
      <div className="relative w-full aspect-[4/5] mb-4 md:mb-6 overflow-hidden rounded-sm md:rounded-none">
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover hover:scale-105 transition-transform duration-700 cursor-pointer"
        />
      </div>
      <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light mb-2 md:mb-4 text-[#1a1a1a]">{title}</h3>
      <p className="text-sm md:text-base font-sans text-gray-700 leading-relaxed pr-0 md:pr-4 lg:pr-8">
        {description}
      </p>
    </div>
  );
}

export default function RoomsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = () => {
    if (scrollRef.current) {
      const scrollAmount = window.innerWidth * 0.35; // scroll by roughly one card width
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      
      // If we are at the end of the scrollable area
      if (scrollLeft + clientWidth >= scrollWidth - 20) {
        // Loop back to the beginning
        scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        // Scroll forward
        scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  const rooms = [
    {
      title: "Executive Rooms",
      imageSrc: "/assets/executive-room.jpg",
      description: "Experience ultimate comfort, featuring breathtaking views of the city and surroundings. Tastefully appointed to match the grandeur of your expectations."
    },
    {
      title: "Deluxe Rooms",
      imageSrc: "/assets/minh-pham-OtXADkUh3-I-unsplash.jpg",
      description: "Classical, comfortable, and fully equipped. Enjoy modern fittings and furnishings accented with contemporary elegance."
    },
    {
      title: "Deluxe Rooms",
      imageSrc: "/assets/deluxe-room.jpg",
      description: "Classical, comfortable, and fully equipped. Enjoy modern fittings and furnishings accented with contemporary elegance."
    },
  ];

  return (
    <section className="flex flex-col lg:flex-row w-full bg-[#efefef] text-black overflow-hidden relative">
      {/* Left Text Panel */}
      <div className="w-full lg:w-[40%] p-6 pt-12 md:p-16 lg:p-24 flex flex-col justify-center lg:sticky lg:top-0 lg:h-screen z-20 bg-[#efefef]">
        <h4 className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 mb-6 md:mb-8 font-sans font-semibold">
          Executive Rooms, Deluxe Rooms, Luxury Rooms, No View Room.
        </h4>
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-light leading-tight mb-6 md:mb-8 text-[#1a1a1a]">
          Your first visit won't be your last.
        </h2>
        <p className="text-sm md:text-base text-gray-700 font-sans leading-relaxed mb-8 md:mb-12 max-w-md">
          Each of Aurelia Estates' luxurious rooms are tastefully appointed to match the grandeur of their views and feature world-class fittings and conveniences. Modern fittings and furnishings are accented with a touch of elegance, creating the epitome of contemporary luxury.
        </p>
        <div>
          <button className="bg-[#111] text-white px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-widest hover:bg-gray-800 transition-colors shadow-lg">
            Discover our rooms
          </button>
        </div>
      </div>

      {/* Right Carousel Panel */}
      <div className="w-full lg:w-[60%] py-10 md:p-16 lg:py-24 lg:pl-0 flex items-center relative">
        
        {/* Left scroll button indicator */}
        <button 
          onClick={scroll}
          className="absolute left-[-2rem] top-1/2 -translate-y-1/2 z-30 hidden lg:flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-2xl hover:scale-105 transition-transform cursor-pointer border border-gray-100"
        >
          <span className="text-xl font-light">←</span>
        </button>

        {/* Carousel Container */}
        <div 
          ref={scrollRef}
          className="flex gap-10 overflow-x-auto snap-x snap-mandatory pb-8 w-full scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {rooms.map((room, idx) => (
            <RoomCard key={idx} {...room} />
          ))}
          {/* Add a spacer so the last card doesn't stick to the absolute right edge */}
          <div className="min-w-[5vw] snap-center"></div>
        </div>
      </div>
    </section>
  );
}
