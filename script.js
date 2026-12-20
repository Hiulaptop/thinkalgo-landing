/* ThinkAlgo landing — static build. Edit CONFIG to go live. */
const CONFIG = {
  // Links Zalo thật của trung tâm (đang là link tạm).
  zaloChatUrl: "https://zalo.me/",
  zaloGroupUrl: "https://zalo.me/",
  // Webhook nhận đăng ký học thử: POST JSON {name, phone, submittedAt, source}.
  // Ví dụ Google Apps Script Web App, Make, Zapier, n8n... Để trống = form báo lỗi và gợi ý nhắn Zalo.
  registrationWebhookUrl: "",
};

document.addEventListener("DOMContentLoaded", () => {
  // ---- Zalo links ----
  document.querySelectorAll("[data-zalo]").forEach((a) => {
    a.href = a.dataset.zalo === "group" ? CONFIG.zaloGroupUrl : CONFIG.zaloChatUrl;
  });

  // ---- Language links keep the open section (both pages share section ids) ----
  document.querySelectorAll("a[hreflang]").forEach((a) => a.addEventListener("click", () => { if (location.hash) a.hash = location.hash; }));

  // ---- Mobile menu ----
  const menuBtn = document.getElementById("menu-btn");
  const menu = document.getElementById("mobile-menu");
  const setMenu = (open) => {
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? menuBtn.dataset.labelClose : menuBtn.dataset.labelOpen);
    menuBtn.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
  };
  menuBtn.addEventListener("click", () => setMenu(menu.hidden));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) setMenu(false); });

  // ---- Active nav link ----
  const navLinks = [...document.querySelectorAll("[data-nav]")];
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((l) => {
          if (l.getAttribute("href") === `#${e.target.id}`) l.setAttribute("aria-current", "true");
          else l.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    navLinks.forEach((l) => { const el = document.querySelector(l.getAttribute("href")); if (el) io.observe(el); });
  }

  // ---- Tabs (mobile program switcher) ----
  document.querySelectorAll("[data-tabs]").forEach((list) => {
    const name = list.dataset.tabs;
    const tabs = [...list.querySelectorAll("[data-tab]")];
    tabs.forEach((tab) => tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.classList.toggle("btn-ghost", !on);
        document.querySelectorAll(`[data-panel="${name}:${t.dataset.tab}"]`).forEach((p) => p.classList.toggle("is-off", !on));
      });
    }));
  });

  // ---- Trial registration form ----
  const form = document.getElementById("trial-form");
  const success = document.getElementById("form-success");
  const btn = document.getElementById("submit-btn");
  const btnLabel = btn.querySelector("span");
  const btnIdle = btnLabel.textContent; // UI strings come from the page, so /vi/ and / share this file
  const errSend = document.getElementById("err-send");

  const showFieldError = (field, show) => {
    const input = form.elements[field];
    document.getElementById(`err-${field}`).hidden = !show;
    if (show) { input.setAttribute("aria-invalid", "true"); input.setAttribute("aria-describedby", `err-${field}`); }
    else { input.removeAttribute("aria-invalid"); input.removeAttribute("aria-describedby"); }
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errSend.hidden = true;
    const fd = new FormData(form);

    // honeypot: bots fill the hidden field; pretend success without sending
    if (String(fd.get("website") || "") !== "") return done();

    const v = validateRegistration({ name: String(fd.get("name") || ""), phone: String(fd.get("phone") || "") });
    showFieldError("name", !!v.errors.name);
    showFieldError("phone", !!v.errors.phone);
    if (!v.ok) { form.elements[v.errors.name ? "name" : "phone"].focus(); return; }

    if (!CONFIG.registrationWebhookUrl) { errSend.hidden = false; return; }

    btn.disabled = true;
    btnLabel.textContent = btn.dataset.labelSending;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 8000);
      // text/plain + no-cors avoids a CORS preflight, so most webhook services accept it.
      await fetch(CONFIG.registrationWebhookUrl, {
        method: "POST", mode: "no-cors", headers: { "content-type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...v.value, submittedAt: new Date().toISOString(), source: "landing" }),
        signal: ctrl.signal,
      });
      clearTimeout(timer);
      done();
    } catch {
      errSend.hidden = false;
    } finally {
      btn.disabled = false;
      btnLabel.textContent = btnIdle;
    }
  });

  function done() {
    form.hidden = true;
    success.hidden = false;
  }
});

/** Accepts 0xxxxxxxxx or +84xxxxxxxxx (spaces, dots, dashes allowed) → normalized 0xxxxxxxxx. */
function normalizeVnPhone(raw) {
  const s = raw.replace(/[\s.\-()]/g, "");
  const m = /^(?:\+?84|0)(3|5|7|8|9)(\d{8})$/.exec(s);
  return m ? `0${m[1]}${m[2]}` : null;
}

function validateRegistration(input) {
  const name = input.name.trim().replace(/\s+/g, " ");
  const phone = normalizeVnPhone(input.phone);
  const errors = {};
  if (name.length < 1 || name.length > 60) errors.name = true;
  if (!phone) errors.phone = true;
  return { ok: !errors.name && !errors.phone, errors, value: { name, phone: phone || "" } };
}
