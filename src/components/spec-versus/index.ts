import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mb-sd { display: grid; grid-template-columns: 1fr 1fr; gap: 0; max-width: 860px; margin-inline: auto; border-radius: 26px; overflow: hidden; background: var(--card); }
.mb-sd-head { display: grid; justify-items: center; gap: 8px; padding: 20px 12px; text-align: center; }
.mb-sd-head:first-child { background: color-mix(in srgb, var(--accent) 12%, var(--card)); }
.mb-sd-head:nth-child(2) { background: color-mix(in srgb, var(--accent-2) 14%, var(--card)); }
.mb-sd-head figure { width: 110px; aspect-ratio: 1; border-radius: 24px; overflow: hidden; background: var(--soft); }
.mb-sd-head img { width: 100%; height: 100%; object-fit: cover; }
.mb-sd-head b { font-family: var(--display); font-size: 1.3rem; }
.mb-sd-row { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 10px; padding: 12px 16px; border-top: 1px solid var(--line); text-align: center; }
.mb-sd-row small { padding: 3px 10px; border-radius: 999px; background: var(--soft); color: var(--muted); font-size: .74rem; }`;

export default class SpecVersus extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mb-spec-versus", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const rowsList = rows<Record<string, any>>(cfg, "items").map((row) => ({ label: localizedString(row.label), a: localizedString(row.a), b: localizedString(row.b) })).filter((row) => row.label);
    return html`<section id="compare" class=${`mb-root mb-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mb-wrap">
        ${heading(cfg)}
        ${rowsList.length ? html`<div class="mb-sd mb-rev">
          <div class="mb-sd-head"><figure>${img(cfg.image_a, localizedString(cfg.name_a))}</figure><b>${localizedString(cfg.name_a)}</b>${numOf(cfg.price_a) ? priceText(numOf(cfg.price_a)) : nothing}</div>
          <div class="mb-sd-head"><figure>${img(cfg.image_b, localizedString(cfg.name_b))}</figure><b>${localizedString(cfg.name_b)}</b>${numOf(cfg.price_b) ? priceText(numOf(cfg.price_b)) : nothing}</div>
          ${rowsList.map((row) => html`<div class="mb-sd-row"><span>${row.a}</span><small>${row.label}</small><span>${row.b}</span></div>`)}
        </div>
        <div style="text-align:center;margin-top:22px">${renderCta(cfg.button, String(cfg.url || ""))}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
