"use client";
import { useRef } from "react";
import type { Lesson as L } from "@/content/types";
import { gsap, navHeight, useChapterAnimation } from "@/lib/gsap";
import { useIsMobile, useMotionMode } from "@/lib/motion";
import { Beat, Chapter } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { ZaloHint } from "../ui/Zalo";

export function Lesson({ c }: { c: L }) {
  const root = useRef<HTMLElement | null>(null);
  const mode = useMotionMode();
  const mobile = useIsMobile();
  const stack = mode !== "none" && mobile; // mobile stepper: 4 steps one by one, then the perks

  useChapterAnimation(root, ({ mobile }) => {
    const steps = gsap.utils.toArray<HTMLElement>("[data-lstep]");
    const tl = gsap.timeline({
      scrollTrigger: { trigger: root.current, start: () => `top top+=${navHeight()}`, end: mobile ? "+=190%" : "+=120%", scrub: 0.5, pin: true, anticipatePin: 1 },
    });
    tl.from("[data-progress]", { scaleX: 0, transformOrigin: "left center", duration: steps.length, ease: "none" }, 0);
    if (mobile) {
      gsap.set(steps, { autoAlpha: 0 });
      gsap.set("[data-perks]", { autoAlpha: 0 });
      steps.forEach((el, i) => {
        tl.fromTo(el, { autoAlpha: 0, y: 30, scale: 0.92 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.6)" }, i)
          .to(el, { autoAlpha: 0, y: -20, duration: 0.3 }, i + 0.85);
      });
      tl.fromTo("[data-perks]", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.5 }, steps.length);
      tl.to("[data-steps-wrap]", { autoAlpha: 0, duration: 0.01 }, steps.length);
    } else {
      steps.forEach((el, i) => {
        tl.from(el, { opacity: 0.25, scale: 0.92, duration: 0.4 }, i)
          .from(el.querySelector("svg"), { rotate: -25, scale: 0.4, duration: 0.5, ease: "back.out(3)" }, i + 0.1);
      });
      tl.from("[data-perk]", { y: 24, opacity: 0, stagger: 0.25, duration: 0.5 }, steps.length - 0.4);
    }
    tl.to({}, { duration: 0.6 }); // hold on the full beat before unpin
  }, [stack]);

  return (
    <Chapter id="lesson" sectionRef={root} labelledBy="lesson-title">
      <Beat tone="sun">
        <h2 id="lesson-title" className="h-beat max-w-3xl">{c.title}</h2>
        <div className="h-3 w-full max-w-4xl overflow-hidden rounded-full border-[3px] border-cocoa bg-cream md:h-4" aria-hidden="true">
          <div data-progress className="h-full w-full bg-aqua" />
        </div>
        <div className={`w-full max-w-5xl ${stack ? "stack-grid" : "flex flex-col gap-4 md:gap-5"}`}>
          <ol data-steps-wrap className={`${stack ? "stack-grid" : "carousel md:grid md:grid-cols-4 md:overflow-visible"}`} data-lenis-prevent-wheel>
            {c.steps.map((s, i) => (
              <li key={s.title} data-lstep className="card c-tight flex flex-col justify-center bg-cream p-4 text-left md:p-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border-[3px] border-cocoa bg-sun-500"><Icon name={s.icon} size={26} /></span>
                  <span className="font-display text-base font-extrabold opacity-70">Bước {i + 1}</span>
                </div>
                <h3 className="mt-2 text-xl font-extrabold md:text-2xl">{s.title}</h3>
                <p className="text-base">{s.text}</p>
              </li>
            ))}
          </ol>
          <ul data-perks className="grid w-full gap-2 md:grid-cols-2 md:gap-3">
            {c.perks.map((p) => (
              <li key={p.text} data-perk className="flex items-center gap-3 rounded-3xl border-[3px] border-cocoa bg-aqua px-4 py-2 text-left text-base font-bold md:text-lg">
                <Icon name={p.icon} size={26} />{p.text}
              </li>
            ))}
          </ul>
        </div>
        <ZaloHint text={c.zaloHint} />
      </Beat>
    </Chapter>
  );
}
