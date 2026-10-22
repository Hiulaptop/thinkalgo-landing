"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

/** CSS scroll-snap carousel with dots + arrow buttons (>= 48px). `perView` only applies from md up. */
export function Carousel({ label, perView = 1, children }: { label: string; perView?: 1 | 2 | 3; children: React.ReactNode[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const items = Array.isArray(children) ? children : [children];

  const onScroll = useCallback(() => {
    const el = ref.current; if (!el || !el.firstElementChild) return;
    const w = (el.firstElementChild as HTMLElement).offsetWidth + 16;
    setIndex(Math.round(el.scrollLeft / w));
  }, []);
  useEffect(() => { onScroll(); }, [onScroll]);

  const go = (dir: -1 | 1) => {
    const el = ref.current; if (!el || !el.firstElementChild) return;
    const w = (el.firstElementChild as HTMLElement).offsetWidth + 16;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-3" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="flex w-full min-w-0 items-center gap-2">
        <button type="button" onClick={() => go(-1)} aria-label="Trước" className="btn btn-ghost hidden !h-12 !w-12 shrink-0 !p-0 md:inline-flex"><Icon name="chevron" className="rotate-90" /></button>
        <ul ref={ref} onScroll={onScroll} className="carousel" data-per-view={perView} data-lenis-prevent-wheel>
          {items.map((c, i) => <li key={i} aria-label={`${i + 1} / ${items.length}`}>{c}</li>)}
        </ul>
        <button type="button" onClick={() => go(1)} aria-label="Sau" className="btn btn-ghost hidden !h-12 !w-12 shrink-0 !p-0 md:inline-flex"><Icon name="chevron" className="-rotate-90" /></button>
      </div>
      {items.length > 1 && (
        <div className="flex items-center gap-1" aria-hidden="true">
          {items.map((_, i) => <span key={i} className={`h-3 rounded-full border-2 border-cocoa transition-all ${i === index ? "w-8 bg-cocoa" : "w-3 bg-cream"}`} />)}
        </div>
      )}
    </div>
  );
}
