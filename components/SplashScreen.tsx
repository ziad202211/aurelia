"use client";

import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Start fade out after 5 seconds
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 1000);

    // Completely remove from DOM after the fade transition (1.5s)
    const removeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 2000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className={`splash-screen ${isFading ? "fade-out" : ""}`}>
      <div className="splash-logo">
        {/* We use text to closely mimic the provided LIONARD logo style */}
        <h1>AURELIA</h1>
        <p>Luxury Real Estate</p>
      </div>
    </div>
  );
}
