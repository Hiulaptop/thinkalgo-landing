"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import type { MediaMap, Teachers as T } from "@/content/types";
import { useReveal } from "@/lib/gsap";
import { Section } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";
import { ZaloHint } from "../ui/Zalo";

export function Teachers({ c, media }: { c: T; media: MediaMap }) {
  const root = useRef<HTMLElement | null>(null);
  const [flipped, setFlipped] = useState<string | null>(null);
  useReveal(root);

  return (
    <Section id="teachers" tone="cream" sectionRef={root} labelledBy="teachers-title" className="section-pad">
      <div className="container-x relative z-10 text-center">
        <h2 id="teachers-title" data-reveal className="mx-auto max-w-3xl text-[clamp(2rem,5vw,3.5rem)] font-extrabold">{c.title}</h2>
        <p data-reveal className="mx-auto mt-3 mb-10 max-w-2xl text-xl font-semibold">{c.intro}</p>

        {c.items.length === 0 ? (
          <p data-reveal className="card mx-auto max-w-2xl p-6 text-lg font-semibold">{c.emptyNote}</p>
        ) : (
          <div className="grid gap-8">
            {c.groups.map((g) => {
              const items = c.items.filter((t) => t.group === g.id);
              if (items.length === 0) return null;
              return (
                <div key={g.id}>
                  <h3 data-reveal className="mb-4 inline-flex items-center gap-2 rounded-full border-[3px] border-cocoa bg-sun-500 px-5 py-2 text-2xl font-extrabold">
                    <Icon name={g.icon} size={26} />{g.label}
                  </h3>
                  <ul className="flex snap-x gap-5 overflow-x-auto px-1 pb-4 md:flex-wrap md:justify-center md:overflow-visible">
                    {items.map((t) => {
                      const key = `${g.id}-${t.name}`;
                      const photo = t.photo ? media[t.photo] : null;
                      const open = flipped === key;
                      return (
                        <li key={key} data-reveal className="card min-w-[17rem] max-w-xs flex-1 snap-center p-5 text-left transition-transform hover:-rotate-1 hover:-translate-y-1">
                          <div className="mb-3 grid h-28 w-28 place-items-center overflow-hidden rounded-full border-[3px] border-cocoa bg-sun-100">
                            {photo ? <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} className="h-full w-full object-cover" /> : <Icon name="users" size={44} />}
                          </div>
                          <h4 className="text-2xl font-extrabold">{t.name}</h4>
                          <p className="font-bold">{t.role}</p>
                          {open && (
                            <ul id={`ach-${key}`} className="mt-3 space-y-1">
                              {t.achievements.map((a) => <li key={a} className="flex items-start gap-2"><Icon name="trophy" size={20} className="mt-1" />{a}</li>)}
                            </ul>
                          )}
                          <Button variant="ghost" icon="star" className="mt-4 !py-2" aria-expanded={open} aria-controls={`ach-${key}`} onClick={() => setFlipped(open ? null : key)}>
                            {c.flipLabel}
                          </Button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
        <ZaloHint text={c.zaloHint} />
      </div>
    </Section>
  );
}
