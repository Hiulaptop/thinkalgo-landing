"use server";
import { headers } from "next/headers";
import { validateRegistration, type RegistrationState } from "@/lib/registration";

// Destination adapter (design D8). Today: JSON webhook from REGISTRATION_WEBHOOK_URL.
interface RegistrationSink { send(data: { name: string; phone: string; submittedAt: string; source: string }): Promise<void> }

const webhookSink: RegistrationSink = {
  async send(data) {
    const url = process.env.REGISTRATION_WEBHOOK_URL;
    if (!url) {
      if (process.env.NODE_ENV !== "production") { console.log("[registration:dev] (webhook chưa cấu hình)", data.name); return; }
      throw new Error("REGISTRATION_WEBHOOK_URL is not configured");
    }
    const res = await fetch(url, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data),
      signal: AbortSignal.timeout(8000), cache: "no-store",
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  },
};

// Best-effort in-memory rate limit per IP (per server instance).
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60_000, MAX_HITS = 5;
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_HITS;
}

export async function registerTrial(_prev: RegistrationState, formData: FormData): Promise<RegistrationState> {
  const raw = { name: String(formData.get("name") ?? ""), phone: String(formData.get("phone") ?? "") };
  // honeypot: bots fill the hidden field; pretend success without sending
  if (String(formData.get("website") ?? "") !== "") return { status: "success" };

  const v = validateRegistration(raw);
  if (!v.ok) return { status: "error", fieldErrors: v.errors, values: raw };

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip)) return { status: "error", values: raw };

  try {
    await webhookSink.send({ ...v.value, submittedAt: new Date().toISOString(), source: "landing" });
    return { status: "success" };
  } catch (e) {
    console.error("[registration] send failed:", e instanceof Error ? e.message : "unknown");
    return { status: "error", values: raw };
  }
}
