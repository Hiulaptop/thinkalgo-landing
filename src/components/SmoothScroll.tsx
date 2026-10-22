"use client";
import { useEffect } from "react";
import Lenis from "lenis";

/** Smooth scroll + anchor links only. Lenis already honours CSS scroll-margin-top (no extra offset). */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ anchors: true, autoRaf: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
