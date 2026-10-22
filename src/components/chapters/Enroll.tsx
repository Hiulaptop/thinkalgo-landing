"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import type { Enroll as E } from "@/content/types";
import { registerTrial } from "@/app/actions";
import { validateRegistration, type RegistrationState } from "@/lib/registration";
import { gsap, useReveal } from "@/lib/gsap";
import { content } from "@/content";
import { useMotionMode } from "@/lib/motion";
import { Beat, Chapter } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { Mascot } from "../ui/Mascot";
import { Button } from "../ui/Button";
import { ZaloButton } from "../ui/Zalo";
import dynamic from "next/dynamic";

const ParticlesScene = dynamic(() => import("../scenes/ParticlesScene"), { ssr: false });
const initial: RegistrationState = { status: "idle" };

export function Enroll({ c }: { c: E }) {
  const root = useRef<HTMLElement | null>(null);
  const [state, action, pending] = useActionState(registerTrial, initial);
  const [clientErrors, setClientErrors] = useState<{ name?: true; phone?: true }>({});
  const mode = useMotionMode();
  const f = c.form;
  useReveal(root);

  const errors = { ...state.fieldErrors, ...clientErrors };

  useEffect(() => {
    if (state.status !== "success" || mode === "none") return;
    const host = root.current?.querySelector("[data-confetti]");
    if (!host) return;
    const colors = ["#f2a900", "#ff9100", "#00b7cd", "#df301c", "#ffffff"];
    const bits = Array.from({ length: 28 }, (_, i) => {
      const s = document.createElement("span");
      s.style.cssText = `position:absolute;left:50%;top:50%;width:12px;height:12px;border-radius:${i % 2 ? "50%" : "3px"};background:${colors[i % colors.length]};border:2px solid #4d2a00`;
      host.appendChild(s);
      return s;
    });
    const tween = gsap.to(bits, {
      x: () => gsap.utils.random(-180, 180), y: () => gsap.utils.random(-200, 60), rotate: () => gsap.utils.random(-360, 360),
      opacity: 0, duration: 1.4, ease: "power2.out", stagger: 0.015, onComplete: () => bits.forEach((b) => b.remove()),
    });
    return () => { tween.kill(); bits.forEach((b) => b.remove()); };
  }, [state.status, mode]);

  const stepsList = (
    <ol className="grid w-full max-w-5xl gap-3 md:gap-4">
      {c.steps.map((s, i) => (
        <li key={s.title} data-reveal className="card c-tight relative flex items-center gap-3 p-3 text-left md:p-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-[3px] border-cocoa bg-aqua font-display text-lg font-extrabold">{i + 1}</span>
          <Icon name={s.icon} size={30} className="shrink-0" />
          <div className="min-w-0">
            <h3 className="text-lg font-extrabold md:text-xl">{s.title}</h3>
            <p className="text-sm md:text-base">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );

  const qr = content.contact.zaloQr ? content.media[content.contact.zaloQr] : undefined;

  return (
    <Chapter id="enroll" sectionRef={root} labelledBy="enroll-title">
      {/* Mobile beat 1: the 3 steps (desktop shows them next to the form) */}
      <Beat tone="brand" className="md:!hidden" scenes={mode !== "none" ? <ParticlesScene id="enroll-sparkles-a" count={8} /> : null}>
        <h2 id="enroll-title" data-reveal className="h-beat max-w-3xl">{c.title}</h2>
        {stepsList}
      </Beat>

      <Beat id="enroll-form" tone="brand" scenes={mode !== "none" ? <ParticlesScene id="enroll-sparkles" count={mode === "full" ? 20 : 8} /> : null}>
        <div className="grid w-full max-w-5xl items-center gap-4 md:grid-cols-2 md:gap-8">
          <div className="hidden flex-col items-center gap-4 md:flex">
            <p className="h-beat" aria-hidden="true">{c.title}</p>
            {stepsList}
          </div>

          <div data-reveal className="card c-tight relative bg-cream p-4 text-left md:p-6">
            <div data-confetti aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible" />
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-xl font-extrabold md:text-2xl">{f.title}</h3>
              <Mascot mood={state.status === "success" ? "cheer" : "happy"} size={56} className="c-hide shrink-0" />
            </div>

            {state.status === "success" ? (
              <p role="status" className="flex items-start gap-3 py-4 text-lg font-bold md:text-xl"><Icon name="check" size={32} className="shrink-0 text-aqua" />{f.success}</p>
            ) : (
              <form
                action={action} noValidate
                onSubmit={(e) => {
                  const fd = new FormData(e.currentTarget);
                  const v = validateRegistration({ name: String(fd.get("name") ?? ""), phone: String(fd.get("phone") ?? "") });
                  setClientErrors(v.errors);
                  if (!v.ok) e.preventDefault();
                }}
                className="c-gap grid gap-3"
              >
                <label className="grid gap-1 font-bold">
                  {f.nameLabel}
                  <input
                    name="name" type="text" autoComplete="name" required maxLength={60} placeholder={f.namePlaceholder}
                    defaultValue={state.values?.name} aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "err-name" : undefined}
                    className="c-field min-h-12 rounded-2xl border-[3px] border-cocoa bg-white px-4 text-lg font-semibold placeholder:font-normal placeholder:opacity-60"
                  />
                  {errors.name && <span id="err-name" role="alert" className="anim-shake text-sm font-bold text-pop-red">{f.errorName}</span>}
                </label>
                <label className="grid gap-1 font-bold">
                  {f.phoneLabel}
                  <input
                    name="phone" type="tel" inputMode="numeric" autoComplete="tel" required placeholder={f.phonePlaceholder}
                    defaultValue={state.values?.phone} aria-invalid={errors.phone ? true : undefined} aria-describedby={errors.phone ? "err-phone" : undefined}
                    className="c-field min-h-12 rounded-2xl border-[3px] border-cocoa bg-white px-4 text-lg font-semibold placeholder:font-normal placeholder:opacity-60"
                  />
                  {errors.phone && <span id="err-phone" role="alert" className="anim-shake text-sm font-bold text-pop-red">{f.errorPhone}</span>}
                </label>
                {/* honeypot */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
                </div>

                <Button type="submit" icon="rocket" disabled={pending} className="w-full !py-2">{pending ? f.submitting : f.submit}</Button>

                {state.status === "error" && !state.fieldErrors && (
                  <p role="alert" className="rounded-2xl border-[3px] border-pop-red bg-white px-3 py-2 text-sm font-bold">{f.errorSend}</p>
                )}
                <p className="text-center text-sm font-semibold opacity-80">{f.privacy}</p>
              </form>
            )}

            <div className="mt-2 flex items-center justify-center gap-4 border-t-[3px] border-dashed border-cocoa/40 pt-2 md:mt-3 md:pt-3">
              <ZaloButton label={c.zaloHint} className="!py-2" />
              {qr && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="hidden md:block" src={qr.src} alt={qr.alt} width={96} height={96} />
              )}
            </div>
          </div>
        </div>
      </Beat>
    </Chapter>
  );
}
