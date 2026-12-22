var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "mb-dark" : scheme === "light" ? "mb-light" : "mb-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Badeen+Display&family=Cairo+Play:wght@400;500;600;700&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("mb-kit-font", on), document.getElementById("mb-fonts")) return;
  const link = document.createElement("link");
  link.id = "mb-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("mb-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--mb-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".mb-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".mb-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#141a2e; --ink-soft:#3a4260; --muted:#7a819c; --line:#dfe3ef; --page:#f2f4f9; --card:#ffffff; --soft:#e8ecf6; --soft-2:#d5dbec; --accent:#3d5afe; --accent-2:#00c2a8;", DARK = "--ink:#eef1ff; --ink-soft:#c8cde6; --muted:#8a90ad; --line:rgba(238,241,255,.12); --page:#0b0e1a; --card:#141a2e; --soft:#1b2240; --soft-2:#252e52; --accent:#6b82ff; --accent-2:#2ee0c4;", baseCss = `
html[data-lp-editing="0"] .mb-empty, html[data-lp-editing="0"] .mb-hint { display: none !important; }
.mb-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.mb-host) { background: #f2f4f9; }
.component-card:has(> .mb-host:not(:empty)) { min-height: 0; }
.mb-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--mb-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
.mb-root.mb-light { ${LIGHT} }
.mb-root.mb-dark { ${DARK} }
.mb-root *, .mb-root *::before, .mb-root *::after { box-sizing: border-box; }
.mb-root img { max-width: 100%; display: block; }
.mb-root :where(a) { color: inherit; text-decoration: none; }
.mb-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.mb-root :where(ul, ol) { padding: 0; list-style: none; }
.mb-root :where(button, a, input, select, textarea) { font: inherit; }
.mb-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.mb-sec { padding-block: clamp(56px, 8vw, 112px); }
.mb-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.mb-head.is-start { margin-inline: 0; text-align: start; }
.mb-lead { color: var(--muted); margin-top: 10px; }
.mb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.mb-root a.mb-btn, .mb-root button.mb-btn { color: var(--color-primary-reverse, #fff); }
.mb-root a.mb-btn.ghost, .mb-root button.mb-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.mb-root a.mb-btn.ghost:hover, .mb-root button.mb-btn.ghost:hover { border-color: var(--ink); }
.mb-root a.mb-btn.light, .mb-root button.mb-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.mb-btn:focus-visible, .mb-root a:focus-visible, .mb-root button:focus-visible, .mb-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.mb-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.mb-rev.in { opacity: 1; transform: none; }
.mb-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.mb-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.mb-hint { font-size: .72rem; color: var(--muted); }
.mb-kicker { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 8px; padding: 5px 12px; border-radius: 999px; background: color-mix(in srgb, var(--accent) 12%, transparent); color: var(--accent); font-size: .84rem; font-weight: 700; }
.mb-kicker::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--accent-2); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent-2) 25%, transparent); }
.mb-h2 { font-family: var(--display); font-weight: 400; font-size: clamp(2rem, 5vw, 3.1rem); line-height: 1.3; }
.mb-btn { border-radius: 16px; padding-inline: 26px; font-weight: 700; }
.mb-btn:hover { transform: translateY(-2px); }
@media (prefers-reduced-motion: reduce) {
  .mb-rev { opacity: 1; transform: none; transition: none; }
  .mb-root *, .mb-root *::before, .mb-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function emptyCopy() {
  return html`<p class="mb-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function digits(value) {
  return (typeof value == "string" ? value : localizedString(value)).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/\D/g, "");
}
__name(digits, "digits");
function telHref(value) {
  const raw = (typeof value == "string" ? value : localizedString(value)).trim(), num = digits(raw);
  return num ? raw.startsWith("+") ? `tel:+${num}` : num.startsWith("00") ? `tel:+${num.slice(2)}` : `tel:${num}` : "";
}
__name(telHref, "telHref");
function contactActions(cfg) {
  const phone = digits(cfg.phone), wa = digits(cfg.whatsapp), email = String(cfg.email || "").trim(), message = localizedString(cfg.whatsapp_message), out = [];
  return phone && out.push({ kind: "tel", kicker: localizedString(cfg.phone_label) || t({ ar: "اتصال", en: "Call" }), value: localizedString(cfg.phone_text) || phone, href: telHref(cfg.phone) }), wa && out.push({ kind: "wa", kicker: localizedString(cfg.whatsapp_label) || t({ ar: "واتساب", en: "WhatsApp" }), value: localizedString(cfg.whatsapp_text) || t({ ar: "واتساب", en: "WhatsApp" }), href: `https://wa.me/${wa}${message ? `?text=${encodeURIComponent(message)}` : ""}` }), email.includes("@") && out.push({ kind: "mail", kicker: localizedString(cfg.email_label) || t({ ar: "البريد", en: "Email" }), value: email, href: `mailto:${email}` }), out;
}
__name(contactActions, "contactActions");
function mount(host, id, css2) {
  host.classList.add("mb-host"), injectFonts(), injectStyles("mb-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `.mb-hp { display: grid; gap: 26px; align-items: center; }
@container (min-width: 820px) { .mb-hp { grid-template-columns: 1fr 320px; } }
.mb-hp-hours { margin-top: 10px; color: var(--accent); font-weight: 700; }
.mb-hp-screen { display: grid; gap: 10px; padding: 46px 16px 22px; border-radius: 40px; background: #10131c; box-shadow: 0 0 0 2px #2b3040; }
.mb-hp-screen a { display: grid; gap: 2px; padding: 14px 16px; border-radius: 18px; background: rgba(255,255,255,.08); color: #fff; }
.mb-hp-screen a:hover { background: var(--accent); }
.mb-hp-screen small { color: var(--accent-2); font-weight: 700; font-size: .74rem; }
.mb-hp-screen b { overflow-wrap: anywhere; }`, _MobileHelp = class _MobileHelp extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "mb-mobile-help", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), actions = contactActions(cfg);
    return html`<section id="contact" class=${`mb-root mb-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="mb-wrap mb-hp">
        <div class="mb-rev">
          ${localizedString(cfg.kicker) ? html`<p class="mb-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="mb-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p class="mb-lead">${localizedString(cfg.text)}</p>` : nothing}
          ${localizedString(cfg.hours) ? html`<p class="mb-hp-hours">${localizedString(cfg.hours)}</p>` : nothing}
        </div>
        ${actions.length ? html`<div class="mb-hp-screen mb-rev" style="--i:1">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_MobileHelp, "MobileHelp");
let MobileHelp = _MobileHelp;
__decorateClass([
  property({ type: Object })
], MobileHelp.prototype, "config");
typeof MobileHelp < "u" && MobileHelp.registerSallaComponent("salla-mobile-help");
export {
  MobileHelp as default
};
