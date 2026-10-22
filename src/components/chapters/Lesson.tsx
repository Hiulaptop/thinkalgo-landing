"use client";
import { useRef } from "react";
import type { Lesson as L } from "@/content/types";
import { gsap, useChapterAnimation } from "@/lib/gsap";
import { Section } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { ZaloHint } from "../ui/Zalo";

export function Lesson({ c }: { c: L }) {
  const root = useRef<HTMLElement | null>(null);

  useChapterAnimation(root, ({ mobile }) => {
    const steps = gsap.utils.toArray<HTMLElement>("[data-lstep]");
    const tl = gsap.timeline({
      scrollTrigger: { trigger: root.current, start: "top top", end: mobile ? "+=150%" : "+=130%", scrub: 0.5, pin: true, anticipatePin: 1 },
    });
    tl.from("[data-progress]", { scaleX: 0, transformOrigin: "left center", duration: steps.length, ease: "none" }, 0);
    steps.forEach((el, i) => {
      tl.from(el, { opacity: 0.25, scale: 0.9, duration: 0.4 }, i)
        .to(el, { scale: 1.06, backgroundColor: "#ffffff", duration: 0.4 }, i + 0.1)
        .to(el, { scale: 1, duration: 0.3 }, i + 0.7);
      tl.from(el.querySelector("svg"), { rotate: -25, scale: 0.4, duration: 0.5, ease: "back.out(3)" }, i + 0.1);
    });
    tl.from("[data-perk]", { y: 30, opacity: 0, stagger: 0.3, duration: 0.5 }, steps.length - 0.4);
  });

  return (
    <Section id="lesson" tone="sun" sectionRef={root} labelledBy="lesson-title" className="min-h-svh">
      <div className="container-x relative z-10 flex min-h-svh flex-col items-center justify-center gap-8 px-4 py-20 text-center">
        <h2 id="lesson-title" className="max-w-3xl text-[clamp(2rem,5vw,3.5rem)] font-extrabold">{c.title}</h2>
        <div className="h-4 w-full max-w-4xl overflow-hidden rounded-full border-[3px] border-cocoa bg-cream" aria-hidden="true">
          <div data-progress className="h-full w-full bg-aqua" />
        </div>
        <ol className="grid w-full max-w-5xl gap-4 text-left md:grid-cols-4">
          {c.steps.map((s, i) => (
            <li key={s.title} data-lstep className="card bg-cream p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border-[3px] border-cocoa bg-sun-500"><Icon name={s.icon} size={28} /></span>
                <span className="font-display text-lg font-extrabold opacity-70">Bước {i + 1}</span>
              </div>
              <h3 className="mt-3 text-2xl font-extrabold">{s.title}</h3>
              <p className="mt-1">{s.text}</p>
            </li>
          ))}
        </ol>
        <ul className="grid w-full max-w-4xl gap-3 md:grid-cols-2">
          {c.perks.map((p) => (
            <li key={p.text} data-perk className="flex items-center gap-3 rounded-3xl border-[3px] border-cocoa bg-aqua px-5 py-3 text-left font-bold">
              <Icon name={p.icon} size={30} />{p.text}
            </li>
          ))}
        </ul>
        <ZaloHint text={c.zaloHint} />
      </div>
    </Section>
  );
}
