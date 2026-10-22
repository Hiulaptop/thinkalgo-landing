"use client";
import { useRef, useState } from "react";
import type { Journeys as J } from "@/content/types";
import { useReveal } from "@/lib/gsap";
import { Beat, Chapter } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { Button, LinkButton } from "../ui/Button";
import { Carousel } from "../ui/Carousel";
import { Dialog } from "../ui/Dialog";
import { ZaloHint } from "../ui/Zalo";

export function Journeys({ c }: { c: J }) {
  const root = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  useReveal(root);
  const current = c.items.find((i) => i.id === open);

  return (
    <Chapter id="journeys" sectionRef={root} labelledBy="journeys-title">
      <Beat tone="cream">
        <h2 id="journeys-title" data-reveal className="h-beat max-w-3xl">{c.title}</h2>
        <div className="w-full max-w-4xl">
          <Carousel label={c.title} perView={2}>
            {c.items.map((it, i) => (
              <article key={it.id} data-reveal className="card c-tight flex h-full flex-col items-start gap-2 p-4 text-left transition-transform duration-300 hover:-translate-y-1 md:gap-3 md:p-6">
                <span className={`c-hide grid h-14 w-14 place-items-center rounded-2xl border-[3px] border-cocoa md:h-16 md:w-16 ${i % 2 ? "bg-aqua" : "bg-sun-500"}`}><Icon name={it.icon} size={32} /></span>
                <h3 className="text-2xl font-extrabold md:text-3xl">{it.title}</h3>
                <p className="t-lead">{it.summary}</p>
                <p className="c-hide text-base opacity-80">{it.ages}</p>
                <Button variant="ghost" icon="chevron" className="mt-1 !py-2" aria-haspopup="dialog" onClick={() => setOpen(it.id)}>{c.openLabel}</Button>
              </article>
            ))}
          </Carousel>
        </div>
        <ZaloHint text={c.zaloHint} />
      </Beat>

      <Dialog open={!!current} onClose={() => setOpen(null)} title={current?.title ?? ""}>
        {current && (
          <>
            <ul className="space-y-2">
              {current.learn.map((l) => <li key={l} className="flex items-start gap-2"><Icon name="check" size={22} className="mt-1 text-aqua" />{l}</li>)}
            </ul>
            <p className="mt-3 font-bold">🎯 {current.goal}</p>
            <LinkButton href="#roadmap" icon="rocket" className="mt-4" onClick={() => setOpen(null)}>{c.roadmapLabel}</LinkButton>
          </>
        )}
      </Dialog>
    </Chapter>
  );
}
