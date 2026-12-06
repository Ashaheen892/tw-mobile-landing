import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, flag } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { countUp } from "../../utils/count.js";
import { mount } from "../../utils/section.js";

const css = `.mb-mm { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px; }
.mb-mm-cell { display: grid; gap: 8px; padding: 20px; border-radius: 24px; background: var(--card); }
.mb-mm-cell i { position: relative; width: 46px; height: 22px; border: 3px solid var(--ink); border-radius: 6px; }
.mb-mm-cell i::before { content: ""; position: absolute; inset: 2px; width: calc(var(--f) * 100% - 4px); border-radius: 2px; background: var(--accent-2); }
.mb-mm-cell i::after { content: ""; position: absolute; top: 4px; inset-inline-end: -7px; width: 4px; height: 8px; border-radius: 2px; background: var(--ink); }
.mb-mm-cell b { font-family: var(--display); font-size: 2.4rem; line-height: 1.1; }
.mb-mm-cell span { color: var(--ink-soft); font-size: .9rem; }`;

export default class MobileMeters extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};
  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".mb-mm-cell b");
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mb-mobile-meters", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`mb-root mb-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mb-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mb-mm">${items.map((row, at) => html`<div class="mb-mm-cell mb-rev" style=${`--i:${at};--f:${1 - (at % 4) * 0.2}`}><i aria-hidden="true"></i><b .textContent=${row.value}></b><span>${row.label}</span></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
