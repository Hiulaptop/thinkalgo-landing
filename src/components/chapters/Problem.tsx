"use client";
import { useRef } from "react";
import type { Problem as ProblemContent } from "@/content/types";
import { gsap, useChapterAnimation } from "@/lib/gsap";
import { Section } from "../ui/Section";
import { Mascot } from "../ui/Mascot";
import { ZaloHint } from "../ui/Zalo";

const scribbles = ["7x + ? = 31", "3 ? 9", "∑ ???", "if (…)", "x² − 4", "1 2 ? 8", "O(n!)", "???"];

export function Problem({ c }: { c: ProblemContent }) {
  const root = useRef<HTMLElement | null>(null);

  useChapterAnimation(root, ({ mobile }) => {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: root.current, start: "top top", end: mobile ? "+=120%" : "+=160%", scrub: 0.6, pin: true, anticipatePin: 1 },
    });
    tl.from("[data-line]", { opacity: 0, y: 40, stagger: 0.8, duration: 1 }, 0)
      .from("[data-scribble]", { opacity: 0, scale: 0.2, rotate: () => gsap.utils.random(-40, 40), stagger: 0.35, duration: 0.6 }, 0.2)
      .to("[data-scribble]", { x: () => gsap.utils.random(-30, 30), y: () => gsap.utils.random(-30, 30), rotate: () => gsap.utils.random(-25, 25), duration: 2, stagger: 0.1 }, 1)
      .to("[data-mascot-a]", { opacity: 0, duration: 0.4 }, 1.4)
      .from("[data-mascot-b]", { opacity: 0, scale: 0.7, duration: 0.4 }, 1.4);
  });

  return (
    <Section id="problem" tone="problem" sectionRef={root} labelledBy="problem-title" className="min-h-svh">
      <div className="container-x relative z-10 flex min-h-svh flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <h2 id="problem-title" className="max-w-3xl text-[clamp(2rem,5.5vw,4rem)] font-extrabold">{c.title}</h2>
        <ul className="flex max-w-2xl flex-col gap-3 text-xl font-bold md:text-2xl">
          {c.lines.map((l) => <li key={l} data-line>{l}</li>)}
        </ul>
        <div className="relative mt-2 h-44 w-44">
          <div data-mascot-a className="absolute inset-0 anim-bob"><Mascot mood="think" size={176} /></div>
          <div data-mascot-b className="absolute inset-0"><Mascot mood="confused" size={176} /></div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0">
          {scribbles.map((s, i) => (
            <span
              key={s} data-scribble
              className="absolute rounded-2xl border-[3px] border-white/70 bg-white/10 px-3 py-1 font-display text-xl font-extrabold text-white/90"
              style={{ left: i % 2 ? `${72 + ((i * 7) % 18)}%` : `${3 + ((i * 5) % 14)}%`, top: `${12 + ((i * 29) % 70)}%`, transform: `rotate(${(i % 2 ? 1 : -1) * (6 + i * 3)}deg)` }}
            >
              {s}
            </span>
          ))}
        </div>
        <ZaloHint text={c.zaloHint} />
      </div>
    </Section>
  );
}
