import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mb-fq { max-width: 820px; margin-inline: auto; display: grid; gap: 10px; }
.mb-fq details { border-radius: 22px; background: var(--card); overflow: hidden; }
.mb-fq summary { list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 14px; padding: 18px 22px; cursor: pointer; font-weight: 700; }
.mb-fq summary::-webkit-details-marker { display: none; }
.mb-fq summary::after { content: ""; flex: none; width: 40px; height: 22px; border-radius: 22px; background: var(--soft-2) radial-gradient(circle at 11px 50%, #fff 7px, transparent 8px); transition: background .3s; }
.mb-fq details[open] summary::after { background: var(--accent) radial-gradient(circle at 29px 50%, #fff 7px, transparent 8px); }
.mb-fq p { margin: 0 22px 18px; padding: 12px 16px; border-radius: 16px 16px 16px 4px; background: var(--soft); color: var(--ink-soft); }`;

export default class MobileFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mb-mobile-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`mb-root mb-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mb-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mb-fq">${items.map((row, at) => html`<details class="mb-rev" style=${`--i:${at % 4}`} ?open=${at === 0}>
          <summary>${row.q}</summary>
          <p>${row.a}</p>
        </details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
