"use client";
import { useEffect, useState } from "react";

export type MotionMode = "full" | "lite" | "none";

/** none: prefers-reduced-motion. lite: weak device / small screen (heavy scenes replaced by CSS). full: everything. */
export function detectMotionMode(): MotionMode {
  if (typeof window === "undefined") return "none";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "none";
  const nav = navigator as Navigator & { deviceMemory?: number };
  const weak = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 2;
  const small = window.matchMedia("(max-width: 767px)").matches;
  return weak || small ? "lite" : "full";
}

/** Start as "none" so the server markup and first client render match; upgrade after mount. */
export function useMotionMode(): MotionMode {
  const [mode, setMode] = useState<MotionMode>("none");
  useEffect(() => {
    const update = () => setMode(detectMotionMode());
    update();
    const mqs = [window.matchMedia("(prefers-reduced-motion: reduce)"), window.matchMedia("(max-width: 767px)")];
    mqs.forEach((m) => m.addEventListener("change", update));
    return () => mqs.forEach((m) => m.removeEventListener("change", update));
  }, []);
  return mode;
}

/** True while the element is near the viewport. Heavy scenes mount only then (one heavy scene at a time). */
export function useNearViewport<T extends Element>(rootMargin = "10% 0px") {
  const [el, setEl] = useState<T | null>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [el, rootMargin]);
  return [setEl, near] as const;
}

/** Viewport < 768px. False on the server/first render, then updates. */
export function useIsMobile(): boolean {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const u = () => setM(mq.matches);
    u();
    mq.addEventListener("change", u);
    return () => mq.removeEventListener("change", u);
  }, []);
  return m;
}
