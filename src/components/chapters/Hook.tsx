"use client";
import { useCallback, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { Hook as HookContent } from "@/content/types";
import { gsap, useChapterAnimation } from "@/lib/gsap";
import { useMotionMode, useNearViewport } from "@/lib/motion";
import { Beat, Chapter } from "../ui/Section";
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
    tl.from("[data-word]", { y: 40, opacity: 0, rotate: 5, duration: 0.55, stagger: 0.06 })
      .from("[data-seq]", { scale: 0, opacity: 0, duration: 0.35, stagger: 0.07 }, "-=0.2")
      .from("[data-opt]", { y: 24, opacity: 0, duration: 0.35, stagger: 0.07 }, "-=0.2")
      .from("[data-mascot]", { y: 50, opacity: 0, scale: 0.6, duration: 0.6 }, "-=0.5");
  });

  const choose = (i: number) => {
    setPicked(i);
    if (i === c.puzzle.answerIndex) { setSolved(true); setMood("cheer"); matter.current?.burst(10); }
    else {
      setMood("confused");
      gsap.fromTo(`[data-opt="${i}"]`, { x: -6 }, { x: 0, duration: 0.5, ease: "elastic.out(1,0.3)" });
    }
  };

  const words = c.title.split(" ");
  return (
    <Chapter id="hook" sectionRef={setRefs} labelledBy="hook-title">
      <Beat
        tone="hook"
        scenes={
          <>
            {mode === "full" && near && <VantaScene />}
            {mode === "full" && near && <MatterScene bind={bind} />}
            {mode !== "none" && near && <ParticlesScene id="hook-sparkles" count={mode === "full" ? 30 : 10} />}
          </>
        }
      >
        <p className="only-tall c-hide rounded-full border-[3px] border-cocoa bg-cream px-4 py-1 font-display text-lg font-bold">{c.eyebrow}</p>
        <h1 id="hook-title" className="h-hero max-w-4xl">
          {words.map((w, i) => <span key={i} data-word className="mr-[0.25em] inline-block">{w}</span>)}
        </h1>

        <div className="card flex items-center justify-center gap-2 px-3 py-2 md:gap-3 md:px-5 md:py-3">
          {c.puzzle.sequence.map((s, i) => (
            <span key={i} data-seq className={`grid h-11 min-w-11 place-items-center rounded-xl border-[3px] border-cocoa px-2 font-display text-2xl font-extrabold md:h-14 md:min-w-14 md:text-3xl ${s === "?" ? "bg-aqua" : "bg-sun-100"}`}>
              {solved && s === "?" ? c.puzzle.options[c.puzzle.answerIndex] : s}
            </span>
          ))}
        </div>

        <div role="group" aria-label="Chọn đáp án" className="flex flex-wrap justify-center gap-3">
          {c.puzzle.options.map((o, i) => (
            <button
              key={o} type="button" data-opt={i} onClick={() => choose(i)} aria-pressed={picked === i}
              className={`btn ${picked === i ? (i === c.puzzle.answerIndex ? "btn-zalo" : "btn-ghost") : ""} min-w-16 !py-2 text-xl md:min-w-20 md:text-2xl`}
            >
              {o}
            </button>
          ))}
        </div>

        <p aria-live="polite" className="t-lead min-h-6 max-w-xl">{picked !== null ? (solved ? c.puzzle.correct : c.puzzle.wrong) : " "}</p>

        <div className="flex items-center justify-center gap-4 md:gap-6">
          <div data-mascot className="anim-floaty shrink-0"><Mascot mood={mood} size={84} className="md:h-[clamp(72px,14svh,120px)] md:w-[clamp(72px,14svh,120px)]" /></div>
          <a href="#problem" className="flex items-center gap-3 font-display font-bold">
            {c.scrollHint}
            <span className="anim-bob grid h-10 w-10 shrink-0 place-items-center rounded-full border-[3px] border-cocoa bg-cream"><Icon name="arrow-down" size={20} /></span>
          </a>
        </div>
        <ZaloHint text={c.zaloHint} />
      </Beat>
    </Chapter>
  );
}
