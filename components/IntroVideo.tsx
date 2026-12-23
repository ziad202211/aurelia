"use client";

import {
  useEffect,
  useRef,
  useState,
  useCallback,
  useSyncExternalStore,
} from "react";
import { useLocale } from "@/lib/i18n";
import { ArrowRightIcon } from "./Icons";

function subscribeViewport(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getVideoSrcSnapshot(): string {
  return window.innerWidth > 1024 ? "/intro.mp4" : "/intro-mobile.mp4";
}

function getServerVideoSrcSnapshot(): string {
  return "";
}

function IntroVideoPlayer() {
  const { t } = useLocale();
  const videoSrc = useSyncExternalStore(
    subscribeViewport,
    getVideoSrcSnapshot,
    getServerVideoSrcSnapshot
  );
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stallTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const maxTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const endedRef = useRef(false);

  const clearAllTimers = useCallback(() => {
    if (stallTimerRef.current) {
      clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
    if (maxTimerRef.current) {
      clearTimeout(maxTimerRef.current);
      maxTimerRef.current = null;
    }
    if (fadeTimerRef.current) {
      clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const finishIntro = useCallback(() => {
    if (endedRef.current) return;
    endedRef.current = true;
    clearAllTimers();
    setIsFading(true);
    fadeTimerRef.current = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = "";
    }, 1000);
  }, [clearAllTimers]);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    // Safety timeout: maximum 20 seconds
    maxTimerRef.current = setTimeout(() => {
      finishIntro();
    }, 20000);

    return () => {
      clearAllTimers();
      document.body.style.overflow = "";
    };
  }, [finishIntro, clearAllTimers]);

  useEffect(() => {
    if (!videoSrc || !isVisible || !videoRef.current) return;
    const video = videoRef.current;
    video.currentTime = 0;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        finishIntro();
      });
    }
  }, [videoSrc, isVisible, finishIntro]);

  const handleStallStart = () => {
    if (stallTimerRef.current) clearTimeout(stallTimerRef.current);
    stallTimerRef.current = setTimeout(() => {
      finishIntro();
    }, 5000);
  };

  const handlePlaying = () => {
    if (stallTimerRef.current) {
      clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
  };

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-black transition-opacity duration-1000 ease-in-out ${
        isFading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      aria-label="Al-Saqr Contracting Intro"
    >
      {videoSrc && (
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={finishIntro}
          onError={finishIntro}
          onStalled={handleStallStart}
          onWaiting={handleStallStart}
          onPlaying={handlePlaying}
          onTimeUpdate={handlePlaying}
          className="h-full w-full object-cover"
        />
      )}

      {/* Subtle bottom vignette for skip button contrast */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 to-transparent" />

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={finishIntro}
        className="absolute bottom-6 end-6 md:bottom-8 md:end-8 z-10 inline-flex items-center gap-1.5 bg-transparent border-0 p-1 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F2EFE9]/75 transition-opacity hover:text-white hover:opacity-100 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] cursor-pointer"
      >
        <span>{t.intro.skip}</span>
        <ArrowRightIcon className="w-3 h-3 rtl:rotate-180" />
      </button>
    </div>
  );
}

export default function IntroVideo() {
  const { introKey } = useLocale();
  return <IntroVideoPlayer key={introKey} />;
}
