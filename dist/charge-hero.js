var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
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
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "mb-btn ghost" : tone === "light" ? "mb-btn light" : "mb-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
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
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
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
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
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
const css = `.mb-hr-in { display: grid; gap: 40px; align-items: center; }
@container (min-width: 940px) { .mb-hr-in { grid-template-columns: 1.1fr .9fr; min-height: 600px; } }
.mb-hr-copy { display: grid; gap: 16px; justify-items: start; }
.mb-hr-title { font-family: var(--display); font-size: clamp(2.5rem, 6vw, 4.4rem); line-height: 1.2; }
.mb-hr-title em { font-style: normal; background: linear-gradient(90deg, var(--accent), var(--accent-2)); -webkit-background-clip: text; background-clip: text; color: transparent; }
.mb-hr-text { color: var(--ink-soft); max-width: 46ch; }
.mb-hr-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.mb-hr-chips span { display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; border-radius: 12px; background: var(--card); box-shadow: 0 6px 18px -12px rgba(20,30,80,.5); font-size: .86rem; }
.mb-hr-chips span::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--accent-2); }
.mb-hr-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.mb-hr-buy strong { font-size: 1.7rem; }
.mb-hr-phone { position: relative; justify-self: center; width: min(78vw, 300px); aspect-ratio: 9 / 18.5; padding: 12px; border-radius: 44px; background: #10131c; box-shadow: 0 0 0 2px #2b3040, 0 40px 70px -30px rgba(20,30,80,.6); }
.mb-hr-phone figure { width: 100%; height: 100%; border-radius: 34px; overflow: hidden; background: var(--soft); }
.mb-hr-phone img, .mb-hr-phone .mb-ph { width: 100%; height: 100%; object-fit: cover; }
.mb-hr-phone::before { content: ""; position: absolute; top: 22px; left: 50%; width: 80px; height: 22px; margin-left: -40px; border-radius: 20px; background: #10131c; z-index: 1; }
.mb-hr-bat { position: absolute; bottom: 34px; inset-inline: 30px; display: flex; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 14px; background: rgba(16,19,28,.75); color: #fff; font-size: .8rem; backdrop-filter: blur(6px); }
.mb-hr-bat i { flex: 1; height: 8px; border-radius: 8px; background: rgba(255,255,255,.2); overflow: hidden; }
.mb-hr-bat i::before { content: ""; display: block; height: 100%; width: 100%; background: var(--accent-2); animation: mb-fill 4s ease-in-out infinite; transform-origin: 0 50%; }
html[dir="rtl"] .mb-hr-bat i::before { transform-origin: 100% 50%; }
@keyframes mb-fill { from { transform: scaleX(.15); } to { transform: scaleX(1); } }
@media (prefers-reduced-motion: reduce) { .mb-hr-bat i::before { animation: none; } }`, _ChargeHero = class _ChargeHero extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "mb-charge-hero", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), title = localizedString(cfg.title), price = numOf(cfg.price), chips = rows(cfg, "chips").map((row) => localizedString(row.label)).filter(Boolean);
    return html`<section class=${`mb-root mb-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mb-wrap mb-hr-in">
        <div class="mb-hr-copy mb-rev">
          ${localizedString(cfg.kicker) ? html`<p class="mb-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          <h1 class="mb-hr-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
          ${localizedString(cfg.text) ? html`<p class="mb-hr-text">${localizedString(cfg.text)}</p>` : nothing}
          ${chips.length ? html`<div class="mb-hr-chips">${chips.map((chip) => html`<span>${chip}</span>`)}</div>` : nothing}
          <div class="mb-hr-buy">${price ? html`<strong>${priceText(price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
        </div>
        <div class="mb-hr-phone mb-rev" style="--i:1">
          <figure>${img(cfg.image, title)}</figure>
          ${localizedString(cfg.badge) ? html`<span class="mb-hr-bat"><i aria-hidden="true"></i>${localizedString(cfg.badge)}</span>` : nothing}
        </div>
      </div>
    </section>`;
  }
};
__name(_ChargeHero, "ChargeHero");
let ChargeHero = _ChargeHero;
__decorateClass([
  property({ type: Object })
], ChargeHero.prototype, "config");
typeof ChargeHero < "u" && ChargeHero.registerSallaComponent("salla-charge-hero");
export {
  ChargeHero as default
};
