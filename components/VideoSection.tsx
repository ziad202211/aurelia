"use client";

import { useRef, useState } from "react";

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skip = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  };

  return (
    <section className="flex w-full overflow-hidden h-[60vh] md:h-[75vh] lg:h-[85vh] bg-[#0c1524] items-center">
      {/* Left Sidebar Panel (Brand Identity Dark Blue) */}
      <div className="w-16 sm:w-20 md:w-24 lg:w-28 flex-shrink-0 flex items-end justify-center pb-8 sm:pb-12 md:pb-16 lg:pb-24 z-10">
        <button className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 hover:bg-white/10 transition-colors text-white">
          <span className="text-sm font-light">↓</span>
        </button>
      </div>

      {/* Video / Poster Area */}
      <div className="relative flex-1 min-w-0 h-[90%] bg-black rounded-l-3xl md:rounded-l-[3rem] overflow-hidden shadow-2xl">
        <video
          ref={videoRef}
          src="/assets/14777099_3840_2160_25fps.mp4"
          className="w-full h-full object-cover"
          loop
          playsInline
          muted
          autoPlay
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {/* Video Controls Overlay */}
        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}>
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Skip Previous */}
            <button onClick={() => skip(-5)} className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60 transition-colors text-white shadow-xl">
              <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 fill-current">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
              </svg>
            </button>

            {/* Play/Pause */}
            <button onClick={togglePlay} className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60 transition-colors text-white shadow-xl">
              {isPlaying ? (
                <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 fill-current">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 fill-current translate-x-0.5">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            {/* Skip Next */}
            <button onClick={() => skip(5)} className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60 transition-colors text-white shadow-xl">
              <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 fill-current">
                <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
