// Validates src/content/**/*.json before build (spec: landing-content). No dependencies.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "src/content");
const errors = [];
const warnings = [];

const load = (rel) => JSON.parse(readFileSync(join(dir, rel), "utf8"));
const err = (file, path, msg) => errors.push(`${file}: ${path} — ${msg}`);
const need = (file, obj, path, keys, type = "string") => {
  for (const k of keys) {
    const v = obj?.[k];
    const ok = type === "string" ? typeof v === "string" && v.trim() !== "" : type === "array" ? Array.isArray(v) && v.length > 0 : v != null;
    if (!ok) err(file, `${path}${k}`, `thiếu hoặc rỗng (${type})`);
  }
};

const ICONS = new Set(["code","sigma","trophy","bulb","star","rocket","chat","heart","video","note","check","book","puzzle","users","sparkle","arrow-down","menu","close","chevron","gift","shield"]);
const checkIcon = (file, path, icon) => { if (!ICONS.has(icon)) err(file, path, `icon "${icon}" không có trong bộ icon`); };
const checkStatus = (file, path, o) => {
  if (!["ready", "placeholder"].includes(o?.status)) err(file, `${path}status`, 'phải là "ready" hoặc "placeholder"');
  else if (o.status === "placeholder") warnings.push(`${file}: ${path || "(file)"} còn là placeholder`);
};

// media
const media = load("media.json");
for (const [id, m] of Object.entries(media)) {
  need("media.json", m, `${id}.`, ["src", "alt"]);
  if (!Number.isInteger(m.width) || !Number.isInteger(m.height)) err("media.json", `${id}.width/height`, "phải là số nguyên");
  if (m.src && !existsSync(join(root, "public", m.src))) err("media.json", `${id}.src`, `không thấy file public${m.src}`);
}
const checkMedia = (file, path, id) => { if (id != null && !media[id]) err(file, path, `media id "${id}" không có trong media.json`); };

// site
const site = load("site.json");
checkStatus("site.json", "", site);
need("site.json", site, "", ["name", "title", "description", "url", "ogImage"]);
checkMedia("site.json", "ogImage", site.ogImage);

// contact
const contact = load("contact.json");
checkStatus("contact.json", "", contact);
for (const k of ["zaloChatUrl", "zaloGroupUrl"]) {
  try {
    const u = new URL(contact[k]);
    if (u.protocol !== "https:" || !/(^|\.)zalo\.me$/.test(u.hostname)) err("contact.json", k, "phải là liên kết https tới zalo.me");
  } catch { err("contact.json", k, "không phải URL hợp lệ"); }
}
checkMedia("contact.json", "zaloQr", contact.zaloQr);
need("contact.json", contact, "", ["chatLabel", "trialLabel"]);

// nav
const nav = load("nav.json");
need("nav.json", nav, "", ["items"], "array");

// chapters
const files = readdirSync(join(dir, "chapters")).filter((f) => f.endsWith(".json")).sort();
const chapterIds = new Set();
for (const f of files) {
  const file = `chapters/${f}`;
  const c = load(file);
  checkStatus(file, "", c);
  need(file, c, "", ["id", c.id === "hero" ? "headline" : "title"]);
  chapterIds.add(c.id);
  const steps = (arr, p) => (arr ?? []).forEach((s, i) => { need(file, s, `${p}[${i}].`, ["title", "text"]); checkIcon(file, `${p}[${i}].icon`, s.icon); });
  if (c.zaloHint !== undefined) need(file, c, "", ["zaloHint"]);
  if (c.steps) steps(c.steps, "steps");
  if (c.highlights) steps(c.highlights, "highlights");
  if (c.cards) steps(c.cards, "cards");
  if (c.perks) c.perks.forEach((p, i) => { need(file, p, `perks[${i}].`, ["text"]); checkIcon(file, `perks[${i}].icon`, p.icon); });
  if (c.items && c.id === "journeys") c.items.forEach((it, i) => { need(file, it, `items[${i}].`, ["title", "summary", "goal"]); checkIcon(file, `items[${i}].icon`, it.icon); });
  if (c.puzzle) {
    need(file, c.puzzle, "puzzle.", ["sequence", "options"], "array");
    if (!(c.puzzle.answerIndex >= 0 && c.puzzle.answerIndex < (c.puzzle.options?.length ?? 0))) err(file, "puzzle.answerIndex", "ngoài phạm vi options");
  }
  if (c.tracks) c.tracks.forEach((t, i) => { checkStatus(file, `tracks[${i}].`, t); need(file, t, `tracks[${i}].`, ["label"]); need(file, t, `tracks[${i}].`, ["levels"], "array"); checkIcon(file, `tracks[${i}].icon`, t.icon); });
  if (c.id === "teachers") {
    const groups = new Set((c.groups ?? []).map((g) => g.id));
    (c.items ?? []).forEach((t, i) => {
      checkStatus(file, `items[${i}].`, t);
      need(file, t, `items[${i}].`, ["name", "role"]);
      if (!groups.has(t.group)) err(file, `items[${i}].group`, `nhóm "${t.group}" không có trong groups`);
      checkMedia(file, `items[${i}].photo`, t.photo);
      if (t.photo) { /* alt comes from media.json */ }
    });
  }
  if (c.faq) c.faq.forEach((q, i) => { checkStatus(file, `faq[${i}].`, q); need(file, q, `faq[${i}].`, ["q", "a"]); });
  if (c.form) need(file, c.form, "form.", Object.keys(c.form));
}
for (const n of nav.items ?? []) if (!chapterIds.has(n.target)) err("nav.json", `target "${n.target}"`, "không trùng id chương nào");

for (const w of warnings) console.warn(`⚠ ${w}`);
if (errors.length) {
  console.error(`\n✖ Nội dung không hợp lệ (${errors.length} lỗi):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✔ Nội dung hợp lệ (${files.length} chương, ${warnings.length} cảnh báo placeholder)`);
