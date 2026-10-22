"use client";
import { useEffect, useMemo, useState } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine, ISourceOptions } from "@tsparticles/engine";

// Must be a stable reference for the app lifetime (ParticlesProvider throws otherwise; verified in the browser).
const init = async (engine: Engine) => { await loadSlim(engine); };

/** Sparkles in palette colours. Slow, soft twinkle (no flashing above 3/s). */
export default function ParticlesScene({ id, count = 36 }: { id: string; count?: number }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const options = useMemo<ISourceOptions>(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: "transparent" } },
      fpsLimit: 40,
      detectRetina: true,
      particles: {
        number: { value: count },
        color: { value: ["#ff9100", "#f2a900", "#ffffff", "#00b7cd"] },
        shape: { type: ["circle", "star"] },
        opacity: { value: { min: 0.3, max: 0.9 }, animation: { enable: true, speed: 0.6, sync: false } },
        size: { value: { min: 3, max: 9 } },
        move: { enable: true, speed: 0.7, direction: "top", outModes: { default: "out" } },
      },
    }),
    [count],
  );
  if (!ready) return null;
  return (
    <ParticlesProvider init={init}>
      <Particles id={id} options={options} className="pointer-events-none absolute inset-0" />
    </ParticlesProvider>
  );
}
