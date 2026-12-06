import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, img, numOf, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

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
@media (prefers-reduced-motion: reduce) { .mb-hr-bat i::before { animation: none; } }`;

export default class ChargeHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mb-charge-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    const chips = rows<Record<string, any>>(cfg, "chips").map((row) => localizedString(row.label)).filter(Boolean);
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
}
