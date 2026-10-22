"use client";
import { useRef } from "react";
import type { Problem as ProblemContent } from "@/content/types";
import { gsap, navHeight, useChapterAnimation } from "@/lib/gsap";
import { useMotionMode } from "@/lib/motion";
import { Beat, Chapter } from "../ui/Section";
import { Mascot } from "../ui/Mascot";
import { ZaloHint } from "../ui/Zalo";

const left = ["7x + ? = 31", "if (…)", "1 2 ? 8", "O(n!)"];
const right = ["∑ ???", "x² − 4", "3 ? 9", "???"];

export function Problem({ c }: { c: ProblemContent }) {
  const root = useRef<HTMLElement | null>(null);
  const mode = useMotionMode();

  useChapterAnimation(root, () => {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: root.current, start: () => `top top+=${navHeight()}`, end: "+=120%", scrub: 0.6, pin: true, anticipatePin: 1 },
    });
    tl.from("[data-line]", { opacity: 0, y: 30, stagger: 0.8, duration: 1 }, 0)
      .from("[data-scribble]", { opacity: 0, scale: 0.2, rotate: () => gsap.utils.random(-40, 40), stagger: 0.3, duration: 0.6 }, 0.2)
      .to("[data-scribble]", { rotate: () => gsap.utils.random(-25, 25), y: () => gsap.utils.random(-14, 14), duration: 2, stagger: 0.1 }, 1)
      .to("[data-mascot-a]", { opacity: 0, duration: 0.4 }, 1.6)
      .from("[data-mascot-b]", { opacity: 0, scale: 0.7, duration: 0.4 }, 1.6)
      .to({}, { duration: 0.8 }); // hold so the final beat is fully readable before unpin
  });

  const lane = (items: string[], side: "left" | "right") => (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-y-0 ${side}-4 z-0 hidden w-[72px] flex-col justify-around md:flex`}>
      {items.map((s, i) => (
        <span key={s} data-scribble className="rounded-xl border-[3px] border-white/70 bg-white/10 px-2 py-1 text-center font-display text-sm font-extrabold text-white/90" style={{ transform: `rotate(${(i % 2 ? 1 : -1) * (5 + i * 3)}deg)` }}>{s}</span>
      ))}
    </div>
  );

  return (
    <Chapter id="problem" sectionRef={root} labelledBy="problem-title">
      <Beat tone="problem" scenes={<>{lane(left, "left")}{lane(right, "right")}</>}>
        <h2 id="problem-title" className="h-beat max-w-3xl">{c.title}</h2>
        <ul className="t-lead flex max-w-2xl flex-col gap-2 md:gap-3">
          {c.lines.map((l) => <li key={l} data-line>{l}</li>)}
        </ul>
        <div className="relative h-[96px] w-[96px] shrink-0 md:h-[140px] md:w-[140px]">
          {mode !== "none" && <div data-mascot-a className="anim-bob absolute inset-0"><Mascot mood="think" size={96} className="h-full w-full" /></div>}
          <div data-mascot-b className="absolute inset-0"><Mascot mood="confused" size={96} className="h-full w-full" /></div>
        </div>
        <ZaloHint text={c.zaloHint} />
      </Beat>
    </Chapter>
  );
}
