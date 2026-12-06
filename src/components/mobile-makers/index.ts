import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mb-mk { display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 22px 14px; max-width: 900px; margin-inline: auto; }
.mb-mk-app { display: grid; justify-items: center; gap: 8px; text-align: center; color: var(--ink); }
.mb-mk-app figure { width: 84px; height: 84px; border-radius: 26px; overflow: hidden; background: linear-gradient(140deg, var(--accent), var(--accent-2)); box-shadow: 0 14px 24px -14px rgba(20,30,80,.6); }
.mb-mk-app img { width: 100%; height: 100%; object-fit: cover; }
.mb-mk-app figure span { display: grid; place-items: center; height: 100%; color: #fff; font-family: var(--display); font-size: 2rem; }
.mb-mk-app b { font-size: .88rem; }
.mb-mk-app small { color: var(--muted); font-size: .74rem; }`;

export default class MobileMakers extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mb-mobile-makers", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`;
    return html`<section id="brands" class=${`mb-root mb-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mb-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mb-mk">${items.map((row, at) => row.url
          ? html`<a class="mb-mk-app mb-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="mb-mk-app mb-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
