"use client";
import { useEffect, useRef } from "react";
import Matter from "matter-js";

const COLORS = ["#f2a900", "#ff9100", "#00b7cd", "#df301c", "#f9e6a8"];
const LABELS = ["2", "4", "8", "16", "32", "∑", "</>", "?", "λ", "π"];

export interface MatterHandle { burst: (n?: number) => void }

/** Falling number bubbles (Matter.js). `bind` receives a handle so the puzzle can trigger a burst. */
export default function MatterScene({ bind }: { bind?: (h: MatterHandle | null) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement!;
    const ctx = canvas.getContext("2d")!;
    const engine = Matter.Engine.create({ gravity: { x: 0, y: 0.8, scale: 0.001 } });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0;
    let floor: Matter.Body | undefined;
    const meta = new Map<number, { label: string; color: string; r: number }>();

    // Bubbles live only in the side lanes (design.md §5.5: decor never sits under text)
    const BANDS: [number, number][] = [[0, 0.1], [0.9, 1]];
    let walls: Matter.Body[] = [];
    const layout = () => {
      w = parent.clientWidth; h = parent.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      Matter.Composite.remove(engine.world, [floor, ...walls].filter(Boolean) as Matter.Body[]);
      floor = Matter.Bodies.rectangle(w / 2, h + 30, w * 2, 60, { isStatic: true });
      walls = BANDS.flatMap(([a, b]) => [
        Matter.Bodies.rectangle(a * w - 30 + (a === 0 ? -1 : 0), h / 2, 60, h * 3, { isStatic: true }),
        Matter.Bodies.rectangle(b * w + 30 + (b === 1 ? 1 : 0), h / 2, 60, h * 3, { isStatic: true }),
      ]);
      Matter.Composite.add(engine.world, [floor, ...walls]);
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(parent);

    const spawn = () => {
      if (!w) return;
      const r = Math.min(14 + Math.random() * 8, w * 0.045);
      const [a, z] = BANDS[Math.floor(Math.random() * BANDS.length)];
      const b = Matter.Bodies.circle(a * w + r + Math.random() * Math.max(1, (z - a) * w - 2 * r), -r, r, { restitution: 0.5, friction: 0.05 });
      meta.set(b.id, { label: LABELS[Math.floor(Math.random() * LABELS.length)], color: COLORS[Math.floor(Math.random() * COLORS.length)], r });
      Matter.Composite.add(engine.world, b);
      const bodies = Matter.Composite.allBodies(engine.world).filter((x) => !x.isStatic);
      if (bodies.length > 20) {
        Matter.Composite.remove(engine.world, bodies[0]);
        meta.delete(bodies[0].id);
      }
    };
    bind?.({ burst: (n = 10) => { for (let i = 0; i < n; i++) setTimeout(spawn, i * 70); } });
    const timer = window.setInterval(spawn, 1100);
    for (let i = 0; i < 5; i++) setTimeout(spawn, i * 200);

    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);
    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 3; ctx.strokeStyle = "#4d2a00";
      for (const b of Matter.Composite.allBodies(engine.world)) {
        const m = meta.get(b.id);
        if (!m) continue;
        ctx.save();
        ctx.translate(b.position.x, b.position.y); ctx.rotate(b.angle);
        ctx.beginPath(); ctx.arc(0, 0, m.r, 0, Math.PI * 2); ctx.fillStyle = m.color; ctx.fill(); ctx.stroke();
        ctx.fillStyle = m.color === "#f9e6a8" || m.color === "#f2a900" || m.color === "#ff9100" ? "#4d2a00" : "#fff";
        ctx.font = `800 ${m.r * 0.8}px sans-serif`; ctx.fillText(m.label, 0, 1);
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      bind?.(null);
      cancelAnimationFrame(raf);
      clearInterval(timer);
      ro.disconnect();
      Matter.Runner.stop(runner);
      Matter.Composite.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }, [bind]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-90" />;
}
