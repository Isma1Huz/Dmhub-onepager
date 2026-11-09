"use client";
import { useEffect, useRef } from "react";

/** Muted, looping, inline video. Stays on its poster when the visitor prefers reduced motion. */
export function LoopVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} className="absolute inset-0 h-full w-full object-cover object-top" src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} />
  );
}
