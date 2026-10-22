"use client";
import { useRef } from "react";
import dynamic from "next/dynamic";
import type { TurningPoint as TP } from "@/content/types";
import { gsap, useChapterAnimation } from "@/lib/gsap";
import { useMotionMode, useNearViewport } from "@/lib/motion";
import { Section } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { ZaloHint } from "../ui/Zalo";

const PixiScene = dynamic(() => import("../scenes/PixiScene"), { ssr: false });

export function TurningPoint({ c }: { c: TP }) {
  const root = useRef<HTMLElement | null>(null);
  const progress = useRef({ current: 0 });
  const [setNearRef, near] = useNearViewport<HTMLElement>();
  const mode = useMotionMode();
  const setRefs = (el: HTMLElement | null) => { root.current = el; setNearRef(el); };

  useChapterAnimation(root, ({ mobile }) => {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: root.current, start: "top top", end: mobile ? "+=130%" : "+=170%", scrub: 0.6, pin: true, anticipatePin: 1 },
    });
    tl.to(progress.current, { current: 1, duration: 3, ease: "none" }, 0)
      .from("[data-step]", { opacity: 0, y: 50, scale: 0.8, stagger: 0.7, duration: 0.8 }, 0.2)
      .from("[data-punch]", { opacity: 0, scale: 0.5, rotate: -6, duration: 0.6, ease: "back.out(2)" }, 2.4);
  });

  return (
    <Section id="turning-point" tone="turning" sectionRef={setRefs} labelledBy="tp-title" className="min-h-svh">
      {mode !== "none" && near && <PixiScene progress={progress.current} />}
      <div className="container-x relative z-10 flex min-h-svh flex-col items-center justify-center gap-8 px-4 py-20 text-center">
        <h2 id="tp-title" className="max-w-3xl text-[clamp(2rem,5.5vw,4rem)] font-extrabold">{c.title}</h2>
        <ol className="grid w-full max-w-4xl gap-4 md:grid-cols-3">
          {c.steps.map((s, i) => (
            <li key={s.title} data-step className="card relative p-5 text-left">
              <span className="absolute -top-4 -left-3 grid h-10 w-10 place-items-center rounded-full border-[3px] border-cocoa bg-sun-500 font-display text-xl font-extrabold">{i + 1}</span>
              <Icon name={s.icon} size={34} className="mb-2" />
              <h3 className="text-2xl font-extrabold">{s.title}</h3>
              <p className="mt-1">{s.text}</p>
            </li>
          ))}
        </ol>
        <p data-punch className="rounded-full border-[3px] border-cocoa bg-cream px-6 py-2 font-display text-2xl font-extrabold md:text-3xl">{c.punchline}</p>
        <ZaloHint text={c.zaloHint} />
      </div>
    </Section>
  );
}
