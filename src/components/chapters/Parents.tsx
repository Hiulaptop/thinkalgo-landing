"use client";
import { useState } from "react";
import type { Parents as P } from "@/content/types";
import { Beat, Chapter, Frame } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";
import { ZaloGroupButton } from "../ui/Zalo";

const PER_PAGE = 4;

function GroupCard({ c }: { c: P }) {
  return (
    <div className="tile flex flex-col items-center gap-3 bg-aqua/30 text-center md:flex-row md:text-left">
      <Icon name="users" size={44} className="shrink-0" />
      <div className="flex-1">
        <h3 className="text-xl font-extrabold md:text-2xl">{c.group.title}</h3>
        <p className="c-hide text-base">{c.group.text}</p>
      </div>
      <ZaloGroupButton label={c.group.button} />
    </div>
  );
}

/** Desktop: 2 beats (benefits + group, FAQ). Mobile: 3 beats (benefits, group, FAQ). */
export function Parents({ c }: { c: P }) {
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(c.faq.length / PER_PAGE));
  const shown = c.faq.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  return (
    <Chapter id="parents" labelledBy="parents-title">
      <Beat>
        <Frame tag="Phụ huynh">
          <h2 id="parents-title" className="h-beat">{c.title}</h2>
          <ul className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4">
            {c.cards.map((card) => (
              <li key={card.title} className="tile flex flex-col gap-1">
                <span className="grid h-10 w-10 place-items-center rounded-2xl border-[3px] border-cocoa bg-sun-500"><Icon name={card.icon} size={24} /></span>
                <h3 className="text-base font-extrabold leading-tight md:text-lg">{card.title}</h3>
                <p className="c-hide hidden text-base md:block">{card.text}</p>
              </li>
            ))}
          </ul>
          <div className="hidden md:block"><GroupCard c={c} /></div>
        </Frame>
      </Beat>

      <Beat className="md:!hidden">
        <Frame tag="Phụ huynh"><GroupCard c={c} /></Frame>
      </Beat>

      <Beat>
        <Frame tag="Phụ huynh">
          <h3 className="h-beat">{c.faqTitle}</h3>
          {c.faq.length === 0 ? (
            <p className="tile font-semibold">Câu hỏi thường gặp sẽ sớm được cập nhật. Phụ huynh có thể hỏi trực tiếp qua Zalo.</p>
          ) : (
            <>
              <div data-lenis-prevent className="space-y-2 overflow-y-auto md:space-y-3" style={{ maxHeight: "calc(var(--safe-h) - 15rem)" }}>
                {shown.map((f) => (
                  <details key={f.q} className="tile group open:bg-white">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-base font-extrabold md:text-lg">
                      {f.q}<Icon name="chevron" className="transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-2">{f.a}</p>
                  </details>
                ))}
              </div>
              {pages > 1 && (
                <div className="flex items-center justify-center gap-3">
                  <Button variant="ghost" className="!min-h-11 !w-12 !p-0" aria-label="Trang trước" disabled={page === 0} onClick={() => setPage(page - 1)}><Icon name="chevron" className="rotate-90" /></Button>
                  <span className="font-display font-bold" aria-live="polite">{page + 1} / {pages}</span>
                  <Button variant="ghost" className="!min-h-11 !w-12 !p-0" aria-label="Trang sau" disabled={page === pages - 1} onClick={() => setPage(page + 1)}><Icon name="chevron" className="-rotate-90" /></Button>
                </div>
              )}
            </>
          )}
        </Frame>
      </Beat>
    </Chapter>
  );
}
