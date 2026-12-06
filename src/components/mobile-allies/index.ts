import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mb-al { display: grid; gap: 20px; justify-items: center; text-align: center; }
.mb-al-pills { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; max-width: 860px; }
.mb-al-pill { display: inline-flex; align-items: center; gap: 10px; padding: 8px 8px 8px 18px; border-radius: 999px; background: var(--card); color: var(--ink); box-shadow: 0 8px 20px -14px rgba(20,30,80,.5); }
html[dir="rtl"] .mb-al-pill { padding: 8px 18px 8px 8px; }
.mb-al-pill img { max-height: 28px; width: auto; }
.mb-al-pill small { padding: 4px 10px; border-radius: 999px; background: var(--accent); color: #fff; font-size: .74rem; }`;

export default class MobileAllies extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mb-mobile-allies", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<b>${row.name}</b>`}${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`mb-root mb-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mb-wrap mb-al">
        <div class="mb-rev">
          ${localizedString(cfg.kicker) ? html`<p class="mb-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="mb-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p class="mb-lead">${localizedString(cfg.text)}</p>` : nothing}
        </div>
        ${items.length ? html`<div class="mb-al-pills mb-rev" style="--i:1">${items.map((row) => row.url
          ? html`<a class="mb-al-pill" href=${row.url}>${inner(row)}</a>`
          : html`<div class="mb-al-pill">${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
