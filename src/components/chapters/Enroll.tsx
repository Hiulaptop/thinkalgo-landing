"use client";
import { useActionState, useState } from "react";
import type { Enroll as E } from "@/content/types";
import { registerTrial } from "@/app/actions";
import { validateRegistration, type RegistrationState } from "@/lib/registration";
import { content } from "@/content";
import { Beat, Chapter, Frame } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";
import { ZaloButton } from "../ui/Zalo";

const initial: RegistrationState = { status: "idle" };

export function Enroll({ c }: { c: E }) {
  const [state, action, pending] = useActionState(registerTrial, initial);
  const [clientErrors, setClientErrors] = useState<{ name?: true; phone?: true }>({});
  const f = c.form;
  const errors = { ...state.fieldErrors, ...clientErrors };

  const stepsList = (
    <ol className="grid gap-2 md:gap-3">
      {c.steps.map((s, i) => (
        <li key={s.title} className="tile flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-[3px] border-cocoa bg-aqua font-display text-lg font-extrabold">{i + 1}</span>
          <Icon name={s.icon} size={28} className="shrink-0" />
          <div className="min-w-0">
            <h3 className="text-lg font-extrabold leading-tight">{s.title}</h3>
            <p className="text-sm md:text-base">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );

  const qr = content.contact.zaloQr ? content.media[content.contact.zaloQr] : undefined;

  return (
    <Chapter id="enroll" labelledBy="enroll-title">
      {/* Mobile beat 1: the 3 steps (desktop shows them next to the form) */}
      <Beat className="md:!hidden">
        <Frame tag="Vào lớp">
          <h2 id="enroll-title" className="h-beat">{c.title}</h2>
          {stepsList}
        </Frame>
      </Beat>

      <Beat id="enroll-form">
        <Frame className="md:grid md:grid-cols-2 md:items-start">
          <div className="hidden flex-col gap-4 md:flex">
            <p className="frame-tag">Vào lớp</p>
            <p className="h-beat" aria-hidden="true">{c.title}</p>
            {stepsList}
          </div>

          <div>
            <h3 className="mb-3 text-xl font-extrabold md:text-2xl">{f.title}</h3>
            {state.status === "success" ? (
              <p role="status" className="tile flex items-start gap-3 text-lg font-bold md:text-xl"><Icon name="check" size={32} className="shrink-0 text-aqua" />{f.success}</p>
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
                  {errors.name && <span id="err-name" role="alert" className="text-sm font-bold text-pop-red">{f.errorName}</span>}
                </label>
                <label className="grid gap-1 font-bold">
                  {f.phoneLabel}
                  <input
                    name="phone" type="tel" inputMode="numeric" autoComplete="tel" required placeholder={f.phonePlaceholder}
                    defaultValue={state.values?.phone} aria-invalid={errors.phone ? true : undefined} aria-describedby={errors.phone ? "err-phone" : undefined}
                    className="c-field min-h-12 rounded-2xl border-[3px] border-cocoa bg-white px-4 text-lg font-semibold placeholder:font-normal placeholder:opacity-60"
                  />
                  {errors.phone && <span id="err-phone" role="alert" className="text-sm font-bold text-pop-red">{f.errorPhone}</span>}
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

            <div className="mt-3 flex items-center justify-center gap-4 border-t-2 border-dashed border-cocoa/30 pt-3">
              <ZaloButton label={c.zaloHint} className="!py-2" />
              {qr && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="hidden md:block" src={qr.src} alt={qr.alt} width={96} height={96} />
              )}
            </div>
          </div>
        </Frame>
      </Beat>
    </Chapter>
  );
}
