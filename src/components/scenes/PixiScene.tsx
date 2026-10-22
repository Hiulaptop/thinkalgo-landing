"use client";
import { useEffect, useRef } from "react";
import { Application, Container, Graphics } from "pixi.js";

const COLORS = [0xf2a900, 0xff9100, 0xffffff, 0xf9e6a8, 0x4d2a00];
const N = 28;

/** Tangled squares settle into a tidy grid as `progress.current` goes 0 → 1 (PixiJS v8 async init). */
export default function PixiScene({ progress }: { progress: { current: number } }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let app: Application | undefined;
    let destroyed = false;

    (async () => {
      const a = new Application();
      await a.init({ resizeTo: el, backgroundAlpha: 0, antialias: true, resolution: Math.min(window.devicePixelRatio || 1, 2), autoDensity: true });
      if (destroyed) { a.destroy(true, { children: true }); return; }
      app = a;
      el.appendChild(a.canvas);
      a.canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%";

      const layer = new Container();
      a.stage.addChild(layer);
      layer.alpha = 0.55;
      const items = Array.from({ length: N }, (_, i) => {
        const g = new Graphics().roundRect(-18, -18, 36, 36, 10).fill(COLORS[i % COLORS.length]).stroke({ width: 3, color: 0x4d2a00 });
        layer.addChild(g);
        return { g, sx: Math.random(), sy: Math.random(), rot: (Math.random() - 0.5) * 6, ph: Math.random() * 6 };
      });

      a.ticker.add(() => {
        const p = progress.current;
        const t = a.ticker.lastTime / 1000;
        const { width: w, height: h } = a.screen;
        const cols = 7, rows = Math.ceil(N / cols), gap = 56;
        const gx = (w - (cols - 1) * gap) / 2, gy = (h - (rows - 1) * gap) / 2;
        const e = p * p * (3 - 2 * p);
        items.forEach((it, i) => {
          const tx = gx + (i % cols) * gap, ty = gy + Math.floor(i / cols) * gap;
          const wx = it.sx * w + Math.sin(t + it.ph) * 14, wy = it.sy * h + Math.cos(t * 0.9 + it.ph) * 14;
          it.g.x = wx + (tx - wx) * e;
          it.g.y = wy + (ty - wy) * e;
          it.g.rotation = it.rot * (1 - e) + Math.sin(t + it.ph) * 0.1 * (1 - e);
          it.g.scale.set(0.8 + 0.4 * e);
        });
      });
    })();

    return () => {
      destroyed = true;
      app?.destroy(true, { children: true });
    };
  }, [progress]);

  return <div ref={host} aria-hidden="true" className="pointer-events-none absolute inset-0" />;
}
