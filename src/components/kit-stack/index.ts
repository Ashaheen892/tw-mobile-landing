import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mb-ks { display: grid; gap: 22px; }
@container (min-width: 880px) { .mb-ks { grid-template-columns: 1fr 300px; align-items: start; } }
.mb-ks-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 12px; }
.mb-ks-item { position: relative; display: grid; gap: 8px; padding: 12px; border: 2px solid transparent; border-radius: 20px; background: var(--card); cursor: pointer; }
.mb-ks-item.is-on { border-color: var(--accent); }
.mb-ks-item figure { aspect-ratio: 4 / 3; border-radius: 14px; overflow: hidden; background: var(--soft); }
.mb-ks-item img { width: 100%; height: 100%; object-fit: cover; }
.mb-ks-item input { position: absolute; top: 20px; inset-inline-end: 20px; width: 22px; height: 22px; accent-color: var(--accent); }
.mb-ks-sum { position: sticky; top: 100px; display: grid; gap: 12px; padding: 22px; border-radius: 26px; background: var(--ink); color: var(--page); }
.mb-ks-steps { display: flex; gap: 4px; }
.mb-ks-steps span { flex: 1; height: 8px; border-radius: 8px; background: rgba(255,255,255,.18); }
.mb-ks-steps span.is-on { background: var(--accent-2); }
.mb-ks-sum s { opacity: .6; }
.mb-ks-sum strong { font-size: 1.8rem; color: var(--accent-2); }`;

export default class KitStack extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private on: Record<number, boolean> = {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mb-kit-stack", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), price: numOf(row.price), image: row.image })).filter((row) => row.name);
    const steps = [0, numOf(cfg.off2, 10), numOf(cfg.off3, 15), numOf(cfg.off4, 20)];
    const picked = items.filter((_, i) => this.on[i]);
    const off = steps[Math.min(picked.length, 4) - 1] || 0;
    const sum = picked.reduce((total, row) => total + row.price, 0);
    return html`<section id="kit" class=${`mb-root mb-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mb-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mb-ks">
          <div class="mb-ks-list">${items.map((row, i) => html`<label class=${`mb-ks-item mb-rev ${this.on[i] ? "is-on" : ""}`} style=${`--i:${i % 4}`}><figure>${img(row.image, row.name)}</figure><input type="checkbox" .checked=${!!this.on[i]} @change=${(e: Event) => { this.on = { ...this.on, [i]: (e.target as HTMLInputElement).checked }; }} /><b>${row.name}</b><span>${priceText(row.price)}</span></label>`)}</div>
          <aside class="mb-ks-sum mb-rev" style="--i:1" aria-live="polite">
            <b>${t({ ar: `${localDigits(picked.length)} قطع في الطقم`, en: `${picked.length} items in the kit` })}</b>
            <div class="mb-ks-steps">${[1, 2, 3, 4].map((n) => html`<span class=${picked.length >= n ? "is-on" : ""}></span>`)}</div>
            <small>${off ? t({ ar: `خصم ${localDigits(off)}٪`, en: `${off}% off` }) : t({ ar: "أضف قطعتين لتحصل على خصم", en: "Add two items to unlock a discount" })}</small>
            ${off ? html`<s>${priceText(sum)}</s>` : nothing}
            <strong>${priceText(Math.round(sum * (1 - off / 100)))}</strong>
            ${renderCta(cfg.button, String(cfg.url || ""), "light")}
          </aside>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
