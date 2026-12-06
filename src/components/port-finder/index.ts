import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mb-pf-ports { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-bottom: 24px; }
.mb-pf-ports button { display: grid; justify-items: center; gap: 8px; min-width: 120px; padding: 16px; border: 2px solid var(--line); border-radius: 20px; background: var(--card); color: var(--ink); font: inherit; font-weight: 700; cursor: pointer; }
.mb-pf-ports button i { width: var(--w); height: 14px; border-radius: var(--r); border: 3px solid currentColor; }
.mb-pf-ports button.is-on { border-color: var(--accent); color: var(--accent); }
.mb-pf-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; }
.mb-pf-item { display: grid; grid-template-columns: 70px 1fr; gap: 12px; align-items: center; padding: 12px; border-radius: 18px; background: var(--card); }
.mb-pf-item figure { aspect-ratio: 1; border-radius: 14px; overflow: hidden; background: var(--soft); }
.mb-pf-item img { width: 100%; height: 100%; object-fit: cover; }
.mb-pf-item b { display: block; }
.mb-pf-item small { color: var(--muted); }
.mb-pf-item strong { color: var(--accent); }`;

export default class PortFinder extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private port = "";

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mb-port-finder", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const shapes: Record<string, string> = { c: "--w:34px;--r:8px", l: "--w:26px;--r:10px", m: "--w:30px;--r:4px 4px 10px 10px" };
    const ports = rows<Record<string, any>>(cfg, "ports").map((row) => ({ key: String(row.key || "c").trim(), name: localizedString(row.name) })).filter((row) => row.name);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), ports: String(row.ports || "").split(",").map((p) => p.trim()), note: localizedString(row.note), price: numOf(row.price), image: row.image })).filter((row) => row.name);
    const port = this.port || (ports[0] ? ports[0].key : "");
    const shown = items.filter((row) => !port || row.ports.includes(port) || row.ports.includes("all"));
    return html`<section id="ports" class=${`mb-root mb-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mb-wrap">
        ${heading(cfg)}
        ${ports.length ? html`<div class="mb-pf-ports mb-rev" role="radiogroup">${ports.map((row) => html`<button type="button" role="radio" aria-checked=${row.key === port ? "true" : "false"} class=${row.key === port ? "is-on" : ""} @click=${() => { this.port = row.key; }}><i style=${shapes[row.key] || shapes.c} aria-hidden="true"></i>${row.name}</button>`)}</div>` : nothing}
        ${shown.length ? html`<div class="mb-pf-grid" aria-live="polite">${shown.map((row, i) => html`<article class="mb-pf-item mb-rev" style=${`--i:${i % 4}`}><figure>${img(row.image, row.name)}</figure><div><b>${row.name}</b>${row.note ? html`<small>${row.note}</small>` : nothing}${row.price ? html`<div><strong>${priceText(row.price)}</strong></div>` : nothing}</div></article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
