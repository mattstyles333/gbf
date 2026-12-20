"use client";

import { useEffect, useState } from "react";

export function HeroVideo({ poster }: { poster: string }) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const media = matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setEnabled(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return enabled ? (
    <video
      aria-hidden="true"
      className="absolute inset-0 size-full object-cover"
      autoPlay muted loop playsInline preload="none"
      poster={poster}
      src="/videos/bottle-creek-hero-casting-1280.mp4"
      onError={() => setEnabled(false)}
    />
  ) : null;
}
