import Image from "next/image";

export default function Hero() {
  const animatedText = "THE CONCEPT OF LUXURY";
  const words = animatedText.split(" ");

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/wwe.jpg"
          alt="Aurelia Estates Luxury Villa"
          fill
          priority
          className="object-cover" 
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[#0c1524]/40" />
      </div>

      {/* Animated Text */}
      <div className="relative z-10 text-center text-white px-4 w-full max-w-7xl mx-auto flex flex-wrap justify-center gap-x-[3vw] lg:gap-x-12">
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="hero-title-word">
            {word.split("").map((char, charIndex) => {
              // Stagger delay based on character index
              // We add a 5s base delay to wait for the splash screen to finish
              const delay = 1.2 + wordIndex * 0.19 + charIndex * 0.09;
              return (
                <span
                  key={charIndex}
                  className="hero-title-char text-[12vw] lg:text-[8rem] xl:text-[10rem] font-light font-serif tracking-tight"
                  style={{ 
                    animationDelay: `${delay}s`,
                    fontFamily: '"Times New Roman", Times, serif'
                  }}
                >
                  {char}
                </span>
              );
            })}
          </span>
        ))}
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-10 z-20">
        <button className="w-14 h-14 rounded-full border border-white/30 flex items-center justify-center text-white font-light text-xl hover:bg-white/10 transition-colors">
          &#8595;
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-14 right-10 z-20 flex gap-4">
        {[0, 1, 2, 3, 4].map((dot) => (
          <button
            key={dot}
            className={`w-2 h-2 rounded-full ${
              dot === 0 ? "bg-white shadow-[0_0_10px_white]" : "bg-white/40"
            } hover:bg-white transition-colors`}
            aria-label={`Go to slide ${dot + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
