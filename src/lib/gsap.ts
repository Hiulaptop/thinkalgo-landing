"use client";
import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionMode, type MotionMode } from "./motion";

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

/**
 * Runs `build` inside a gsap.context scoped to `ref`, only when motion is allowed.
 * Cleanup (ctx.revert) restores the static layout, so reduced-motion users always get full content.
 */
export function useChapterAnimation(
  ref: RefObject<HTMLElement | null>,
  build: (ctx: { mode: MotionMode; mobile: boolean }) => void,
  deps: unknown[] = [],
) {
  const mode = useMotionMode();
  useEffect(() => {
    if (mode === "none" || !ref.current) return;
    const ctx = gsap.context(() => build({ mode, mobile: window.matchMedia("(max-width: 767px)").matches }), ref);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, ...deps]);
  return mode;
}

/** Elements with data-reveal pop in once when scrolled into view. */
export function useReveal(ref: RefObject<HTMLElement | null>) {
  useChapterAnimation(ref, () => {
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el, i) => {
      gsap.from(el, {
        y: 40, opacity: 0, scale: 0.94, rotate: (i % 2 ? 1 : -1) * 2, duration: 0.7, ease: "back.out(1.5)",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });
  });
}

/** Height of the sticky nav; pinned beats start right below it. */
export const navHeight = () => document.querySelector("header")?.getBoundingClientRect().height ?? 0;
