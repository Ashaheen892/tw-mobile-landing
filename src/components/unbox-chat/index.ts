import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mb-uc { display: grid; gap: 14px; max-width: 720px; margin-inline: auto; padding: 22px; border-radius: 34px; background: var(--card); box-shadow: 0 30px 60px -40px rgba(20,30,80,.5); }
.mb-uc-msg { display: grid; gap: 4px; max-width: 82%; padding: 12px 16px; border-radius: 20px 20px 20px 6px; background: var(--soft); }
.mb-uc-msg:nth-child(even) { justify-self: end; border-radius: 20px 20px 6px 20px; background: var(--accent); color: #fff; }
.mb-uc-msg b { font-size: .8rem; opacity: .75; }
.mb-uc-msg small { font-size: .72rem; opacity: .65; justify-self: end; }`;

export default class UnboxChat extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mb-unbox-chat", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ text: localizedString(row.text), name: localizedString(row.name), product: localizedString(row.product) })).filter((row) => row.text);
    return html`<section id="reviews" class=${`mb-root mb-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mb-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mb-uc">${items.map((row, i) => html`<p class="mb-uc-msg mb-rev" style=${`--i:${i % 4}`}><b>${row.name}</b>${row.text}${row.product ? html`<small>${row.product} ✓✓</small>` : nothing}</p>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
