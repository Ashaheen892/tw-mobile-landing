import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.mb-hp { display: grid; gap: 26px; align-items: center; }
@container (min-width: 820px) { .mb-hp { grid-template-columns: 1fr 320px; } }
.mb-hp-hours { margin-top: 10px; color: var(--accent); font-weight: 700; }
.mb-hp-screen { display: grid; gap: 10px; padding: 46px 16px 22px; border-radius: 40px; background: #10131c; box-shadow: 0 0 0 2px #2b3040; }
.mb-hp-screen a { display: grid; gap: 2px; padding: 14px 16px; border-radius: 18px; background: rgba(255,255,255,.08); color: #fff; }
.mb-hp-screen a:hover { background: var(--accent); }
.mb-hp-screen small { color: var(--accent-2); font-weight: 700; font-size: .74rem; }
.mb-hp-screen b { overflow-wrap: anywhere; }`;

export default class MobileHelp extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mb-mobile-help", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`mb-root mb-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="mb-wrap mb-hp">
        <div class="mb-rev">
          ${localizedString(cfg.kicker) ? html`<p class="mb-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="mb-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p class="mb-lead">${localizedString(cfg.text)}</p>` : nothing}
          ${localizedString(cfg.hours) ? html`<p class="mb-hp-hours">${localizedString(cfg.hours)}</p>` : nothing}
        </div>
        ${actions.length ? html`<div class="mb-hp-screen mb-rev" style="--i:1">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
