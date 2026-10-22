"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import type { Enroll as E } from "@/content/types";
import { registerTrial } from "@/app/actions";
import { validateRegistration, type RegistrationState } from "@/lib/registration";
import { gsap, useReveal } from "@/lib/gsap";
import { content } from "@/content";
import { useMotionMode } from "@/lib/motion";
import { Section } from "../ui/Section";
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

  return (
    <Section id="enroll" tone="brand" sectionRef={root} labelledBy="enroll-title" className="section-pad">
      {mode !== "none" && <ParticlesScene id="enroll-sparkles" count={mode === "full" ? 24 : 10} />}
      <div className="container-x relative z-10">
        <h2 id="enroll-title" data-reveal className="mx-auto mb-10 max-w-3xl text-center text-[clamp(2rem,5vw,3.5rem)] font-extrabold">{c.title}</h2>

        <ol className="mx-auto mb-10 grid max-w-5xl gap-4 sm:mb-24 md:grid-cols-3">
          {c.steps.map((s, i) => (
            <li key={s.title} data-reveal className="card relative p-5 text-left">
              <span className="absolute -top-4 -left-3 grid h-10 w-10 place-items-center rounded-full border-[3px] border-cocoa bg-aqua font-display text-xl font-extrabold">{i + 1}</span>
              <Icon name={s.icon} size={34} className="mb-2" />
              <h3 className="text-2xl font-extrabold">{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="card relative mx-auto max-w-xl bg-cream p-6 md:p-8">
          <div data-confetti aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible" />
          <div className="absolute -top-16 right-4 hidden sm:block"><Mascot mood={state.status === "success" ? "cheer" : "happy"} size={96} /></div>
          <h3 className="mb-4 text-2xl font-extrabold">{f.title}</h3>

          {state.status === "success" ? (
            <p role="status" className="flex items-start gap-3 text-xl font-bold"><Icon name="check" size={32} className="text-aqua" />{f.success}</p>
          ) : (
            <form
              action={action} noValidate
              onSubmit={(e) => {
                const fd = new FormData(e.currentTarget);
                const v = validateRegistration({ name: String(fd.get("name") ?? ""), phone: String(fd.get("phone") ?? "") });
                setClientErrors(v.errors);
                if (!v.ok) e.preventDefault();
              }}
              className="grid gap-4"
            >
              <label className="grid gap-1 font-bold">
                {f.nameLabel}
                <input
                  name="name" type="text" autoComplete="name" required maxLength={60} placeholder={f.namePlaceholder}
                  defaultValue={state.values?.name} aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "err-name" : undefined}
                  className="min-h-12 rounded-2xl border-[3px] border-cocoa bg-white px-4 text-lg font-semibold placeholder:font-normal placeholder:opacity-60"
                />
                {errors.name && <span id="err-name" role="alert" className="anim-shake text-base font-bold text-pop-red">{f.errorName}</span>}
              </label>
              <label className="grid gap-1 font-bold">
                {f.phoneLabel}
                <input
                  name="phone" type="tel" inputMode="numeric" autoComplete="tel" required placeholder={f.phonePlaceholder}
                  defaultValue={state.values?.phone} aria-invalid={errors.phone ? true : undefined} aria-describedby={errors.phone ? "err-phone" : undefined}
                  className="min-h-12 rounded-2xl border-[3px] border-cocoa bg-white px-4 text-lg font-semibold placeholder:font-normal placeholder:opacity-60"
                />
                {errors.phone && <span id="err-phone" role="alert" className="anim-shake text-base font-bold text-pop-red">{f.errorPhone}</span>}
              </label>
              {/* honeypot */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
              </div>

              <Button type="submit" icon="rocket" disabled={pending} className="w-full">{pending ? f.submitting : f.submit}</Button>

              {state.status === "error" && !state.fieldErrors && (
                <p role="alert" className="rounded-2xl border-[3px] border-pop-red bg-white px-4 py-3 font-bold">{f.errorSend}</p>
              )}
              <p className="text-center text-base font-semibold opacity-80">{f.privacy}</p>
            </form>
          )}

          <div className="mt-5 flex flex-col items-center gap-3 border-t-[3px] border-dashed border-cocoa/40 pt-5 text-center">
            <span className="font-bold">{f.or}</span>
            <ZaloButton label={c.zaloHint} className="w-full sm:w-auto" />
            {content.contact.zaloQr && content.media[content.contact.zaloQr] && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="hidden md:block" src={content.media[content.contact.zaloQr].src} alt={content.media[content.contact.zaloQr].alt} width={140} height={140} />
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
