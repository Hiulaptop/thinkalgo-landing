"use client";
import { useEffect, useState } from "react";
import { content } from "@/content";
import { Icon } from "./ui/Icon";
import { LinkButton } from "./ui/Button";
import { ZaloButton } from "./ui/Zalo";

const { nav, site, contact } = content;

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = nav.items.map((i) => i.target);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-cocoa bg-cream" style={{ height: "var(--nav-h)" }}>
      <div className="container-x flex h-full items-center justify-between gap-4 px-4">
        <a href="#hook" className="flex items-center gap-2 font-display text-2xl font-extrabold" aria-label={`${site.name} — về đầu trang`}>
          <span className="grid h-10 w-10 place-items-center rounded-full border-[3px] border-cocoa bg-sun-500"><Icon name="bulb" size={22} /></span>
          {site.name}
        </a>

        <div className="flex items-center gap-2">
          <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 lg:flex">
            {nav.items.map((i) => (
              <a
                key={i.target} href={`#${i.target}`} aria-current={active === i.target ? "true" : undefined}
                className={`whitespace-nowrap rounded-full px-4 py-2 font-display text-lg font-bold transition-colors hover:bg-sun-100 ${active === i.target ? "bg-sun-100 underline decoration-4 decoration-aqua underline-offset-4" : ""}`}
              >
                {i.label}
              </a>
            ))}
          </nav>
          <ZaloButton className="hidden !py-2 md:inline-flex" />
          <LinkButton href="#enroll-form" className="hidden !py-2 md:inline-flex">{contact.trialLabel}</LinkButton>
          <button
            type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Đóng menu" : "Mở menu"}
            className="btn btn-ghost !h-11 !w-11 !min-h-0 !p-0 lg:!hidden"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full border-b-[3px] border-cocoa bg-cream px-4 pb-4 lg:hidden">
          <ul className="flex flex-col gap-1 py-2">
            {nav.items.map((i) => (
              <li key={i.target}>
                <a href={`#${i.target}`} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-display text-xl font-bold hover:bg-sun-100">{i.label}</a>
              </li>
            ))}
          </ul>
          <ZaloButton className="w-full" />
        </div>
      )}
    </header>
  );
}
