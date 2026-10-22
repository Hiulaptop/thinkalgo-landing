"use client";
import { useEffect, useRef } from "react";

// vanta ships no typings; effect factory takes { el, THREE, ...options } and returns { destroy() } (vanta README).
type VantaEffect = { destroy: () => void };

/** Clouds in palette colours (hook background). THREE is passed from npm per Vanta README. */
export default function VantaScene() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let effect: VantaEffect | undefined;
    let cancelled = false;
    (async () => {
      const [THREE, mod] = await Promise.all([import("three"), import("vanta/dist/vanta.clouds.min.js")]);
      if (cancelled || !ref.current) return;
      const CLOUDS = (mod as unknown as { default: (o: Record<string, unknown>) => VantaEffect }).default;
      effect = CLOUDS({
        el: ref.current,
        THREE,
        mouseControls: false,
        touchControls: false,
        backgroundColor: 0xfff1d1,
        skyColor: 0xf9e6a8,
        cloudColor: 0xfff1d1,
        cloudShadowColor: 0xcc6f00,
        sunColor: 0xff9100,
        sunGlareColor: 0xf2a900,
        sunlightColor: 0xffc247,
        speed: 0.8,
      });
    })();
    return () => {
      cancelled = true;
      effect?.destroy();
    };
  }, []);
  return <div ref={ref} aria-hidden="true" className="absolute inset-0" />;
}
