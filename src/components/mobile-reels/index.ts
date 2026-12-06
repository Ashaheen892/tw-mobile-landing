import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { watchReels } from "../../utils/reels.js";
import { clipUrl, isFileClip, frameSrc } from "../../utils/video.js";
import { mount } from "../../utils/section.js";

const css = `.mb-rl-media { position: relative; overflow: hidden; background: #111; }
.mb-rl-media > video, .mb-rl-media > img, .mb-rl-media > iframe, .mb-rl-media > .mb-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; }
.mb-rl-tap { position: absolute; z-index: 2; inset: 0; border: 0; background: transparent; cursor: pointer; }
.mb-rl-snd { position: absolute; z-index: 3; top: 10px; inset-inline-end: 10px; padding: 3px 10px; border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: .7rem; pointer-events: none; }

.mb-rl-mq { overflow: hidden; -webkit-mask: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); mask: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
.mb-rl-mq-in { display: flex; gap: 14px; width: max-content; animation: mb-mq 40s linear infinite; }
.mb-rl-mq:hover .mb-rl-mq-in, .mb-rl-mq:focus-within .mb-rl-mq-in { animation-play-state: paused; }
@keyframes mb-mq { to { transform: translateX(-50%); } }
html[dir="rtl"] .mb-rl-mq-in { animation-name: mb-mqr; }
@keyframes mb-mqr { to { transform: translateX(50%); } }
@media (prefers-reduced-motion: reduce) { .mb-rl-mq-in { animation: none; } .mb-rl-mq { overflow-x: auto; } }
.mb-rl-mq article { display: grid; gap: 8px; width: 210px; padding: 8px; border-radius: 26px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); }
.mb-rl-mq .mb-rl-media { aspect-ratio: 9 / 16; border-radius: 20px; }
.mb-rl-mq b, .mb-rl-mq small { padding-inline: 6px; }
.mb-rl-mq small { color: var(--muted); font-size: .78rem; }`;

export default class MobileReels extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private active = -1;
  @state() private opened: number[] = [];
  @state() private at = 0;
  private stopReels = () => {};
  protected updated() {
    this.stopReels();
    this.stopReels = watchReels(this);
  }
  private tap(index: number, video: string) {
    this.at = index;
    if (!video) return;
    if (!isFileClip(video)) {
      if (!this.opened.includes(index)) this.opened = [...this.opened, index];
      return;
    }
    this.active = this.active === index ? -1 : index;
    this.querySelectorAll<HTMLVideoElement>("video[data-reel]").forEach((el) => {
      const mine = Number(el.dataset.reel) === this.active;
      el.muted = !mine;
      if (mine) void el.play().catch(() => undefined);
    });
  }
  private media(clip: { video: string; poster: string; name: string }, index: number) {
    const file = clip.video && isFileClip(clip.video);
    const frame = clip.video && !file && this.opened.includes(index);
    return html`${file
      ? html`<video data-reel=${index} src=${clip.video} poster=${clip.poster || nothing} muted loop playsinline preload="metadata" aria-label=${clip.name}></video>`
      : frame
        ? html`<iframe src=${frameSrc(clip.video)} title=${clip.name} allow="autoplay; encrypted-media; picture-in-picture"></iframe>`
        : clip.poster ? html`<img src=${clip.poster} alt=${clip.name} loading="lazy" />` : html`<span class="mb-ph"></span>`}
      ${frame ? nothing : html`<button type="button" class="mb-rl-tap" aria-label=${file ? (this.active === index ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل بالصوت", en: "Play with sound" })) : t({ ar: "تشغيل الفيديو", en: "Play video" })} @click=${() => this.tap(index, clip.video)}></button>`}
      ${clip.video && !frame ? html`<span class="mb-rl-snd" aria-hidden="true">${file && this.active === index ? t({ ar: "بالصوت", en: "Sound on" }) : t({ ar: "▶ اضغط للصوت", en: "▶ Tap for sound" })}</span>` : nothing}`;
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mb-mobile-reels", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopReels();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const clips = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ video: clipUrl(row.video), poster: String(row.poster || "").trim(), name: localizedString(row.name), detail: localizedString(row.detail), button: localizedString(row.button), url: String(row.url || "").trim() }))
      .filter((row) => row.video || row.poster);
    const at = Math.min(this.at, Math.max(0, clips.length - 1));
    void at;
    return html`<section id="reels" class=${`mb-root mb-sec  ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mb-wrap">
        ${heading(cfg)}
        ${clips.length ? html`<div class="mb-rl-mq mb-rev"><div class="mb-rl-mq-in">${[...clips, ...clips].map((clip, n) => {
          const i = n % clips.length;
          return html`<article aria-hidden=${n >= clips.length ? "true" : "false"}>
            <div class="mb-rl-media">${n >= clips.length ? (clip.poster ? html`<img src=${clip.poster} alt="" loading="lazy" />` : html`<span class="mb-ph"></span>`) : this.media(clip, i)}</div>
            <b>${clip.name}</b>${clip.detail ? html`<small>${clip.detail}</small>` : nothing}
          </article>`;
        })}</div></div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
