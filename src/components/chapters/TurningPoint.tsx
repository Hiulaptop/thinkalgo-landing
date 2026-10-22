"use client";
import { useRef } from "react";
import dynamic from "next/dynamic";
import type { TurningPoint as TP } from "@/content/types";
import { gsap, navHeight, useChapterAnimation } from "@/lib/gsap";
import { useIsMobile, useMotionMode, useNearViewport } from "@/lib/motion";
import { Beat, Chapter } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { ZaloHint } from "../ui/Zalo";

const PixiScene = dynamic(() => import("../scenes/PixiScene"), { ssr: false });

export function TurningPoint({ c }: { c: TP }) {
  const root = useRef<HTMLElement | null>(null);
  const progress = useRef({ current: 0 });
  const [setNearRef, near] = useNearViewport<HTMLElement>();
  const mode = useMotionMode();
  const mobile = useIsMobile();
  const stack = mode !== "none" && mobile; // mobile stepper: one card at a time
  const setRefs = (el: HTMLElement | null) => { root.current = el; setNearRef(el); };

  useChapterAnimation(root, ({ mobile }) => {
    const cards = gsap.utils.toArray<HTMLElement>("[data-step]");
    const tl = gsap.timeline({
      scrollTrigger: { trigger: root.current, start: () => `top top+=${navHeight()}`, end: mobile ? "+=150%" : "+=130%", scrub: 0.6, pin: true, anticipatePin: 1 },
    });
    tl.to(progress.current, { current: 1, duration: cards.length + 1, ease: "none" }, 0);
    if (mobile) {
      gsap.set(cards, { autoAlpha: 0 });
      cards.forEach((el, i) => {
        tl.fromTo(el, { autoAlpha: 0, y: 30, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.6)" }, i);
        if (i < cards.length - 1) tl.to(el, { autoAlpha: 0, y: -20, duration: 0.3 }, i + 0.85); // last card stays
        tl.to(`[data-dot="${i}"]`, { backgroundColor: "#4d2a00", width: 32, duration: 0.2 }, i);
        if (i < cards.length - 1) tl.to(`[data-dot="${i}"]`, { backgroundColor: "#fff1d1", width: 12, duration: 0.2 }, i + 0.9);
      });
    } else {
      tl.from("[data-step]", { opacity: 0, y: 40, scale: 0.85, stagger: 0.6, duration: 0.7 }, 0.2);
    }
    tl.from("[data-punch]", { opacity: 0, scale: 0.5, rotate: -6, duration: 0.6, ease: "back.out(2)" }, cards.length - 0.3)
      .to({}, { duration: 0.6 });
  }, [stack]);

  return (
    <Chapter id="turning-point" sectionRef={setRefs} labelledBy="tp-title">
      <Beat tone="turning" scenes={mode === "full" && near ? <PixiScene progress={progress.current} /> : null}>
        <h2 id="tp-title" className="h-beat max-w-3xl">{c.title}</h2>
        <ol className={`w-full max-w-4xl ${stack ? "stack-grid" : "carousel md:grid md:grid-cols-3 md:overflow-visible"}`} data-lenis-prevent-wheel>
          {c.steps.map((s, i) => (
            <li key={s.title} data-step className="card relative flex flex-col justify-center p-4 text-left md:p-5">
              <span className="absolute -top-3 -left-2 grid h-9 w-9 place-items-center rounded-full border-[3px] border-cocoa bg-sun-500 font-display text-lg font-extrabold">{i + 1}</span>
              <Icon name={s.icon} size={30} className="mb-1" />
              <h3 className="text-xl font-extrabold md:text-2xl">{s.title}</h3>
              <p className="text-base">{s.text}</p>
            </li>
          ))}
        </ol>
        {stack && (
          <div aria-hidden="true" className="flex gap-2">
            {c.steps.map((_, i) => <span key={i} data-dot={i} className="h-3 w-3 rounded-full border-2 border-cocoa bg-cream" />)}
          </div>
        )}
        <p data-punch className="rounded-full border-[3px] border-cocoa bg-cream px-5 py-2 font-display text-xl font-extrabold md:text-2xl">{c.punchline}</p>
        <ZaloHint text={c.zaloHint} />
      </Beat>
    </Chapter>
  );
}
