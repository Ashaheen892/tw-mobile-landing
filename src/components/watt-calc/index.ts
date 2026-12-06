import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mb-wc { display: grid; gap: 22px; padding: clamp(22px, 4vw, 40px); border-radius: 30px; background: linear-gradient(140deg, #141a2e, #1d2547); color: #eef1ff; }
@container (min-width: 860px) { .mb-wc { grid-template-columns: 1fr 280px; align-items: center; } }
.mb-wc label { display: grid; gap: 10px; font-weight: 700; }
.mb-wc input[type=range] { width: 100%; accent-color: var(--accent-2); }
.mb-wc-w { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.mb-wc-w button { padding: 10px 16px; border: 1px solid rgba(255,255,255,.25); border-radius: 12px; background: none; color: inherit; font: inherit; font-weight: 700; cursor: pointer; }
.mb-wc-w button.is-on { background: var(--accent-2); border-color: var(--accent-2); color: #08121a; }
.mb-wc-out { display: grid; justify-items: center; gap: 6px; padding: 24px; border-radius: 24px; background: rgba(255,255,255,.07); text-align: center; }
.mb-wc-out b { font-family: var(--display); font-size: 3.2rem; line-height: 1; color: var(--accent-2); }
.mb-wc-out small { opacity: .7; }`;

export default class WattCalc extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private mah = 0;
  @state() private watt = 1;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mb-watt-calc", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const watts = rows<Record<string, any>>(cfg, "chargers").map((row) => ({ name: localizedString(row.name), watt: numOf(row.watt, 20) })).filter((row) => row.name);
    const mah = this.mah || numOf(cfg.start_mah, 4500);
    const w = watts[Math.min(this.watt, Math.max(0, watts.length - 1))];
    const minutes = w ? Math.round(((mah / 1000) * 3.85 * 0.8 / (w.watt * 0.85)) * 60 + 10) : 0;
    return html`<section id="charge" class=${`mb-root mb-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mb-wrap">
        ${heading(cfg)}
        ${w ? html`<div class="mb-wc mb-rev">
          <div>
            <label>${t({ ar: `سعة البطارية: ${localDigits(mah)} مللي أمبير`, en: `Battery: ${mah} mAh` })}<input type="range" min="2000" max="7000" step="100" .value=${String(mah)} @input=${(e: Event) => { this.mah = Number((e.target as HTMLInputElement).value); }} /></label>
            <div class="mb-wc-w" role="radiogroup">${watts.map((row, i) => html`<button type="button" role="radio" aria-checked=${w === row ? "true" : "false"} class=${w === row ? "is-on" : ""} @click=${() => { this.watt = i; }}>${row.name}</button>`)}</div>
          </div>
          <div class="mb-wc-out" aria-live="polite"><small>${t({ ar: "من ٠ إلى ٨٠٪ تقريباً", en: "About 0 to 80%" })}</small><b>${localDigits(minutes)}</b><small>${t({ ar: "دقيقة", en: "minutes" })}</small>${renderCta(cfg.button, String(cfg.url || ""), "light")}</div>
        </div>
        ${localizedString(cfg.note) ? html`<p class="mb-hint" style="text-align:center;margin-top:12px">${localizedString(cfg.note)}</p>` : nothing}` : emptyCopy()}
      </div>
    </section>`;
  }
}
