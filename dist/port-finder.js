var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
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
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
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
function localDigits(value) {
  const text = String(value);
  return getLocale() === "en" ? text : text.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
__name(localDigits, "localDigits");
function emptyCopy() {
  return html`<p class="mb-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="mb-head ${extra}">
    ${kicker ? html`<p class="mb-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="mb-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="mb-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
function img(src, alt, extra = "") {
  const url = String(src || "").trim();
  return url ? html`<img class=${extra} src=${url} alt=${alt} loading="lazy" decoding="async" />` : html`<span class="mb-ph ${extra}" aria-hidden="true"></span>`;
}
__name(img, "img");
function priceText(amount) {
  const sar = `${localDigits(Math.round(amount).toLocaleString("en-US"))} ${t({ ar: "ر.س", en: "SAR" })}`, api = window.Salla;
  if (api != null && api.money)
    try {
      const formatted = String(api.money(amount)).trim();
      if (/(?:ر\.?\s?س|\bSAR\b|\bSR\b)/.test(formatted) && !/(?:ج\.?\s?م|EGP|USD|\$|AED|د\.?\s?إ)/.test(formatted)) return formatted;
    } catch {
    }
  return sar;
}
__name(priceText, "priceText");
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
const css = `.mb-pf-ports { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-bottom: 24px; }
.mb-pf-ports button { display: grid; justify-items: center; gap: 8px; min-width: 120px; padding: 16px; border: 2px solid var(--line); border-radius: 20px; background: var(--card); color: var(--ink); font: inherit; font-weight: 700; cursor: pointer; }
.mb-pf-ports button i { width: var(--w); height: 14px; border-radius: var(--r); border: 3px solid currentColor; }
.mb-pf-ports button.is-on { border-color: var(--accent); color: var(--accent); }
.mb-pf-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; }
.mb-pf-item { display: grid; grid-template-columns: 70px 1fr; gap: 12px; align-items: center; padding: 12px; border-radius: 18px; background: var(--card); }
.mb-pf-item figure { aspect-ratio: 1; border-radius: 14px; overflow: hidden; background: var(--soft); }
.mb-pf-item img { width: 100%; height: 100%; object-fit: cover; }
.mb-pf-item b { display: block; }
.mb-pf-item small { color: var(--muted); }
.mb-pf-item strong { color: var(--accent); }`, _PortFinder = class _PortFinder extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.port = "";
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "mb-port-finder", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), shapes = { c: "--w:34px;--r:8px", l: "--w:26px;--r:10px", m: "--w:30px;--r:4px 4px 10px 10px" }, ports = rows(cfg, "ports").map((row) => ({ key: String(row.key || "c").trim(), name: localizedString(row.name) })).filter((row) => row.name), items = rows(cfg, "items").map((row) => ({ name: localizedString(row.name), ports: String(row.ports || "").split(",").map((p) => p.trim()), note: localizedString(row.note), price: numOf(row.price), image: row.image })).filter((row) => row.name), port = this.port || (ports[0] ? ports[0].key : ""), shown = items.filter((row) => !port || row.ports.includes(port) || row.ports.includes("all"));
    return html`<section id="ports" class=${`mb-root mb-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mb-wrap">
        ${heading(cfg)}
        ${ports.length ? html`<div class="mb-pf-ports mb-rev" role="radiogroup">${ports.map((row) => html`<button type="button" role="radio" aria-checked=${row.key === port ? "true" : "false"} class=${row.key === port ? "is-on" : ""} @click=${() => {
      this.port = row.key;
    }}><i style=${shapes[row.key] || shapes.c} aria-hidden="true"></i>${row.name}</button>`)}</div>` : nothing}
        ${shown.length ? html`<div class="mb-pf-grid" aria-live="polite">${shown.map((row, i) => html`<article class="mb-pf-item mb-rev" style=${`--i:${i % 4}`}><figure>${img(row.image, row.name)}</figure><div><b>${row.name}</b>${row.note ? html`<small>${row.note}</small>` : nothing}${row.price ? html`<div><strong>${priceText(row.price)}</strong></div>` : nothing}</div></article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_PortFinder, "PortFinder");
let PortFinder = _PortFinder;
__decorateClass([
  property({ type: Object })
], PortFinder.prototype, "config");
__decorateClass([
  state()
], PortFinder.prototype, "port");
typeof PortFinder < "u" && PortFinder.registerSallaComponent("salla-port-finder");
export {
  PortFinder as default
};
