import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mb-cs { display: grid; gap: 26px; align-items: center; }
@container (min-width: 860px) { .mb-cs { grid-template-columns: 1fr 1fr; } }
.mb-cs-pic { aspect-ratio: 4 / 5; border-radius: 34px; overflow: hidden; background: var(--c); box-shadow: inset 0 0 0 10px var(--c); }
.mb-cs-pic img { width: 100%; height: 100%; object-fit: cover; border-radius: 26px; }
.mb-cs-info { display: grid; gap: 14px; justify-items: start; }
.mb-cs-info h3 { font-family: var(--display); font-size: 2rem; }
.mb-cs-dots { display: flex; flex-wrap: wrap; gap: 10px; }
.mb-cs-dots button { width: 42px; height: 42px; padding: 0; border: 3px solid var(--page); border-radius: 50%; background: var(--c); box-shadow: 0 0 0 2px var(--line); cursor: pointer; }
.mb-cs-dots button.is-on { box-shadow: 0 0 0 3px var(--accent); }
.mb-cs-info strong { font-size: 1.6rem; color: var(--accent); }`;

export default class CaseSwatch extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mb-case-swatch", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), color: String(row.color || "#888"), price: numOf(row.price), image: row.image })).filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    const item = items[at];
    return html`<section id="cases" class=${`mb-root mb-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mb-wrap">
        ${heading(cfg)}
        ${item ? html`<div class="mb-cs">
          <figure class="mb-cs-pic mb-rev" style=${`--c:${item.color}`}>${img(item.image, item.name)}</figure>
          <div class="mb-cs-info mb-rev" style="--i:1" aria-live="polite">
            <h3>${item.name}</h3>
            ${localizedString(cfg.detail) ? html`<p>${localizedString(cfg.detail)}</p>` : nothing}
            <div class="mb-cs-dots" role="radiogroup">${items.map((row, i) => html`<button type="button" role="radio" aria-label=${row.name} aria-checked=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} style=${`--c:${row.color}`} @click=${() => { this.at = i; }}></button>`)}</div>
            ${item.price ? html`<strong>${priceText(item.price)}</strong>` : nothing}
            ${renderCta(cfg.button, String(cfg.url || ""))}
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
