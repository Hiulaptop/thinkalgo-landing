"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Single scroll source: Lenis driven by GSAP's ticker, synced to ScrollTrigger (Lenis README, "GSAP ScrollTrigger"). */
export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    // Lenis already honours CSS scroll-margin-top (section[id] uses --nav-h), so no extra offset here:
    // adding one double-counted the nav and left the previous beat showing (measured: 64px short).
    const lenis = new Lenis({ anchors: true });
    const onTick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);
  return null;
}
