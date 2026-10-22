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

    // anchors land just below the sticky nav (offset is negative = element sits lower), matches --nav-h
    const navH = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
    const lenis = new Lenis({ anchors: { offset: -navH } });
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
