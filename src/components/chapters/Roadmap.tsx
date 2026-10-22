"use client";
import { useRef, useState } from "react";
import type { Roadmap as R } from "@/content/types";
import { gsap, useChapterAnimation, useReveal } from "@/lib/gsap";
import { Section } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { Mascot } from "../ui/Mascot";
import { ZaloHint } from "../ui/Zalo";

export function Roadmap({ c }: { c: R }) {
  const root = useRef<HTMLElement | null>(null);
  const [tab, setTab] = useState(c.tracks[0]?.id ?? "");
  useReveal(root);

  // the walking mascot follows scroll progress along the path
  useChapterAnimation(root, () => {
    if (!root.current?.querySelector("[data-path]")) return;
    gsap.fromTo("[data-walker]", { left: "0%" }, {
      left: "92%", ease: "none",
      scrollTrigger: { trigger: "[data-path]", start: "top 85%", end: "bottom 35%", scrub: 0.6 },
    });
  }, [tab]);

  const track = c.tracks.find((t) => t.id === tab) ?? c.tracks[0];

  return (
    <Section id="roadmap" tone="orange" sectionRef={root} labelledBy="roadmap-title" className="section-pad">
      <div className="container-x relative z-10">
        <div className="mb-8 text-center">
          <h2 id="roadmap-title" data-reveal className="mx-auto max-w-3xl text-[clamp(2rem,5vw,3.5rem)] font-extrabold">{c.title}</h2>
          <p data-reveal className="mt-3 text-xl font-semibold">{c.intro}</p>
        </div>

        {!track ? (
          <p className="card mx-auto max-w-2xl p-6 text-center text-lg font-semibold">{c.emptyNote}</p>
        ) : (
          <>
            <div role="tablist" aria-label="Chọn môn" className="mb-8 flex justify-center gap-3">
              {c.tracks.map((t) => (
                <button
                  key={t.id} role="tab" type="button" aria-selected={tab === t.id} aria-controls={`panel-${t.id}`} id={`tab-${t.id}`}
                  onClick={() => setTab(t.id)}
                  className={`btn ${tab === t.id ? "" : "btn-ghost"}`}
                >
                  <Icon name={t.icon} size={22} />{t.label}
                </button>
              ))}
            </div>

            <div role="tabpanel" id={`panel-${track.id}`} aria-labelledby={`tab-${track.id}`} className="grid gap-8">
              <div data-path className="relative px-2 pt-14 pb-4">
                <div data-walker className="absolute top-0 -translate-x-1/2"><Mascot mood="happy" size={64} /></div>
                <ol className="relative grid gap-4 md:grid-flow-col md:auto-cols-fr">
                  <span aria-hidden="true" className="absolute top-8 right-6 left-6 hidden h-2 rounded-full bg-cocoa md:block" />
                  {track.levels.map((l, i) => (
                    <li key={l.name} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
                      <span className="z-10 grid h-16 w-16 shrink-0 place-items-center rounded-full border-[3px] border-cocoa bg-sun-500 font-display text-2xl font-extrabold shadow-[0_4px_0_#4d2a00]">{i + 1}</span>
                      <div className="card px-4 py-3 text-left">
                        <h3 className="text-xl font-extrabold">{l.name}</h3>
                        <p className="text-base">{l.summary}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <article className="card mx-auto w-full max-w-3xl p-6 md:p-8">
                <p className="font-display text-lg font-bold">{c.sampleLabel}</p>
                <h3 className="text-2xl font-extrabold md:text-3xl">{track.sample.title}</h3>
                <dl className="mt-4 space-y-3">
                  <div><dt className="font-extrabold">🎯 Mục tiêu</dt><dd>{track.sample.goal}</dd></div>
                  <div><dt className="font-extrabold">📚 Nội dung</dt><dd>{track.sample.content}</dd></div>
                  <div><dt className="font-extrabold">✏️ Bài tập</dt><dd>{track.sample.exercise}</dd></div>
                </dl>
              </article>
            </div>
          </>
        )}
        <ZaloHint text={c.zaloHint} />
      </div>
    </Section>
  );
}
