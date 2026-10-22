"use client";
import { useCallback, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { Hook as HookContent } from "@/content/types";
import { gsap, useChapterAnimation } from "@/lib/gsap";
import { useMotionMode, useNearViewport } from "@/lib/motion";
import { Section } from "../ui/Section";
import { Mascot, type Mood } from "../ui/Mascot";
import { Icon } from "../ui/Icon";
import { ZaloHint } from "../ui/Zalo";
import type { MatterHandle } from "../scenes/MatterScene";

const VantaScene = dynamic(() => import("../scenes/VantaScene"), { ssr: false });
const ParticlesScene = dynamic(() => import("../scenes/ParticlesScene"), { ssr: false });
const MatterScene = dynamic(() => import("../scenes/MatterScene"), { ssr: false });

export function Hook({ c }: { c: HookContent }) {
  const root = useRef<HTMLElement | null>(null);
  const matter = useRef<MatterHandle | null>(null);
  const [setNearRef, near] = useNearViewport<HTMLElement>();
  const mode = useMotionMode();
  const [mood, setMood] = useState<Mood>("happy");
  const [picked, setPicked] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const bind = useCallback((h: MatterHandle | null) => { matter.current = h; }, []);

  const setRefs = (el: HTMLElement | null) => { root.current = el; setNearRef(el); };

  useChapterAnimation(root, () => {
    const tl = gsap.timeline({ defaults: { ease: "back.out(1.7)" } });
    tl.from("[data-word]", { y: 60, opacity: 0, rotate: 6, duration: 0.6, stagger: 0.07 })
      .from("[data-seq]", { scale: 0, opacity: 0, duration: 0.4, stagger: 0.08 }, "-=0.2")
      .from("[data-opt]", { y: 30, opacity: 0, duration: 0.4, stagger: 0.08 }, "-=0.2")
      .from("[data-mascot]", { y: 80, opacity: 0, scale: 0.6, duration: 0.7 }, "-=0.6");
    // scroll is the reward: mascot grows and drifts as the user leaves the hook
    gsap.to("[data-mascot]", { y: -60, scale: 1.15, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
  });

  const choose = (i: number) => {
    setPicked(i);
    if (i === c.puzzle.answerIndex) {
      setSolved(true); setMood("cheer"); matter.current?.burst(12);
    } else {
      setMood("confused");
      gsap.fromTo(`[data-opt="${i}"]`, { x: -6 }, { x: 0, duration: 0.5, ease: "elastic.out(1,0.3)" });
    }
  };

  const words = c.title.split(" ");
  return (
    <Section id="hook" tone="hook" first sectionRef={setRefs} labelledBy="hook-title" className="min-h-[calc(100svh-4rem)]">
      {mode === "full" && near && <VantaScene />}
      {mode !== "none" && near && <MatterScene bind={bind} />}
      {mode !== "none" && near && <ParticlesScene id="hook-sparkles" count={mode === "full" ? 36 : 14} />}

      <div className="container-x relative z-10 flex min-h-[inherit] flex-col items-center justify-center gap-6 px-4 py-16 text-center md:py-24">
        <p className="rounded-full border-[3px] border-cocoa bg-cream px-4 py-1 font-display text-lg font-bold">{c.eyebrow}</p>
        <h1 id="hook-title" className="max-w-4xl text-[clamp(2.4rem,7vw,5.2rem)] font-extrabold">
          {words.map((w, i) => (
            <span key={i} data-word className="mr-[0.25em] inline-block">{w}</span>
          ))}
        </h1>

        <div className="card flex flex-wrap items-center justify-center gap-3 px-5 py-4 md:gap-4">
          {c.puzzle.sequence.map((s, i) => (
            <span key={i} data-seq className={`grid h-14 min-w-14 place-items-center rounded-2xl border-[3px] border-cocoa px-3 font-display text-3xl font-extrabold ${s === "?" ? "bg-aqua" : "bg-sun-100"}`}>
              {solved && s === "?" ? c.puzzle.options[c.puzzle.answerIndex] : s}
            </span>
          ))}
        </div>

        <div role="group" aria-label="Chọn đáp án" className="flex flex-wrap justify-center gap-3">
          {c.puzzle.options.map((o, i) => (
            <button
              key={o} type="button" data-opt={i} onClick={() => choose(i)} aria-pressed={picked === i}
              className={`btn ${picked === i ? (i === c.puzzle.answerIndex ? "btn-zalo" : "btn-ghost") : ""} min-w-20 text-2xl`}
            >
              {o}
            </button>
          ))}
        </div>

        <p aria-live="polite" className="min-h-8 font-display text-xl font-bold">
          {picked !== null ? (solved ? c.puzzle.correct : c.puzzle.wrong) : " "}
        </p>

        <div data-mascot className="anim-floaty"><Mascot mood={mood} size={170} /></div>

        <a href="#problem" className="flex flex-col items-center gap-1 font-display font-bold">
          {c.scrollHint}
          <span className="anim-bob grid h-10 w-10 place-items-center rounded-full border-[3px] border-cocoa bg-cream"><Icon name="arrow-down" size={20} /></span>
        </a>
        <ZaloHint text={c.zaloHint} />
      </div>
    </Section>
  );
}
