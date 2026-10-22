"use client";
import { useRef, useState } from "react";
import type { Journeys as J } from "@/content/types";
import { useReveal } from "@/lib/gsap";
import { Section } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { Button, LinkButton } from "../ui/Button";
import { ZaloHint } from "../ui/Zalo";

export function Journeys({ c }: { c: J }) {
  const root = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  useReveal(root);

  return (
    <Section id="journeys" tone="cream" sectionRef={root} labelledBy="journeys-title" className="section-pad">
      <div className="container-x relative z-10 text-center">
        <h2 id="journeys-title" data-reveal className="mx-auto mb-10 max-w-3xl text-[clamp(2rem,5vw,3.5rem)] font-extrabold">{c.title}</h2>
        <div className="grid gap-8 text-left md:grid-cols-2">
          {c.items.map((it, i) => {
            const isOpen = open === it.id;
            return (
              <article
                key={it.id} data-reveal
                className={`card p-6 transition-transform duration-300 hover:-translate-y-2 md:p-8 ${i % 2 ? "md:rotate-[1.5deg] hover:md:rotate-0" : "md:-rotate-[1.5deg] hover:md:rotate-0"}`}
              >
                <span className={`mb-4 grid h-16 w-16 place-items-center rounded-2xl border-[3px] border-cocoa ${i % 2 ? "bg-aqua" : "bg-sun-500"}`}><Icon name={it.icon} size={36} /></span>
                <h3 className="text-3xl font-extrabold">{it.title}</h3>
                <p className="mt-2 text-xl font-semibold">{it.summary}</p>
                <p className="mt-1 text-base opacity-80">{it.ages}</p>
                <div id={`journey-${it.id}`} hidden={!isOpen} className="mt-4 border-t-[3px] border-dashed border-cocoa/40 pt-4">
                  <ul className="space-y-2">
                    {it.learn.map((l) => (
                      <li key={l} className="flex items-start gap-2"><Icon name="check" size={22} className="mt-1 text-aqua" />{l}</li>
                    ))}
                  </ul>
                  <p className="mt-3 font-bold">🎯 {it.goal}</p>
                  <LinkButton href="#roadmap" className="mt-4" icon="rocket">{c.roadmapLabel}</LinkButton>
                </div>
                <Button
                  variant="ghost" icon="chevron" className="mt-5" aria-expanded={isOpen} aria-controls={`journey-${it.id}`}
                  onClick={() => setOpen(isOpen ? null : it.id)}
                >
                  {isOpen ? "Thu gọn" : c.openLabel}
                </Button>
              </article>
            );
          })}
        </div>
        <ZaloHint text={c.zaloHint} />
      </div>
    </Section>
  );
}
