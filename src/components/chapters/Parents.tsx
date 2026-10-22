import type { Parents as P } from "@/content/types";
import { Section } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { ZaloGroupButton, ZaloHint } from "../ui/Zalo";

/** Calm chapter: server-rendered, no scroll animation (design: Ch.8). FAQ uses native <details> for no-JS access. */
export function Parents({ c }: { c: P }) {
  return (
    <Section id="parents" tone="cream" labelledBy="parents-title" className="section-pad">
      <div className="container-x relative z-10">
        <div className="mb-10 text-center">
          <h2 id="parents-title" className="mx-auto max-w-3xl text-[clamp(2rem,5vw,3.5rem)] font-extrabold">{c.title}</h2>
          <p className="mt-3 text-xl font-semibold">{c.intro}</p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.cards.map((card) => (
            <li key={card.title} className="card p-5">
              <span className="mb-3 grid h-14 w-14 place-items-center rounded-2xl border-[3px] border-cocoa bg-sun-500"><Icon name={card.icon} size={30} /></span>
              <h3 className="text-xl font-extrabold">{card.title}</h3>
              <p className="mt-1 text-base">{card.text}</p>
            </li>
          ))}
        </ul>

        <div className="card mx-auto mt-10 flex max-w-3xl flex-col items-center gap-4 bg-aqua p-6 text-center md:flex-row md:text-left">
          <Icon name="users" size={48} />
          <div className="flex-1">
            <h3 className="text-2xl font-extrabold">{c.group.title}</h3>
            <p>{c.group.text}</p>
          </div>
          <ZaloGroupButton label={c.group.button} className="!bg-cream" />
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <h3 className="mb-4 text-2xl font-extrabold">{c.faqTitle}</h3>
          {c.faq.length === 0 ? (
            <p className="card p-5 font-semibold">Câu hỏi thường gặp sẽ sớm được cập nhật. Phụ huynh có thể hỏi trực tiếp qua Zalo.</p>
          ) : (
            <div className="space-y-3">
              {c.faq.map((f) => (
                <details key={f.q} className="card group p-4 open:bg-white">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 text-lg font-extrabold">
                    {f.q}
                    <Icon name="chevron" className="transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-2">{f.a}</p>
                </details>
              ))}
            </div>
          )}
        </div>
        <ZaloHint text={c.zaloHint} />
      </div>
    </Section>
  );
}
