/** Editor hints ("add items in the settings") show in the Salla editor and local preview, never on the live page. */
function markEditing(): void {
  const root = document.documentElement;
  const read = () => {
    let on = true;
    try {
      const salla = (window as any).Salla;
      on = window.self !== window.top || salla?.config?.get?.("page.is_landing_page") !== true;
    } catch {
      on = true;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  };
  if (root.dataset.lpEditing) return;
  read();
  try { (window as any).Salla?.onReady?.(read); } catch { /* Salla is not on the page */ }
}

export function injectStyles(id: string, css: string): void {
  markEditing();
  let style = document.getElementById(id) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement("style");
    style.id = id;
    document.head.appendChild(style);
  }
  if (style.textContent !== css) style.textContent = css;
}

const KIT_FONT = "https://fonts.googleapis.com/css2?family=Badeen+Display&family=Cairo+Play:wght@400;500;600;700&display=swap";

/** When on, sections use the collection typeface. When off, they inherit the Salla store font. */
export function setKitFont(on: boolean): void {
  document.documentElement.classList.toggle("mb-kit-font", on);
  const current = document.getElementById("mb-fonts");
  if (!on) {
    current?.remove();
    return;
  }
  if (current) return;
  const link = document.createElement("link");
  link.id = "mb-fonts";
  link.rel = "stylesheet";
  link.href = KIT_FONT;
  document.head.appendChild(link);
}

export function injectFonts(): void {
  if (!document.documentElement.classList.contains("mb-kit-font")) return;
  setKitFont(true);
}

export function sectionStyle(cfg: Record<string, any>): string {
  return cfg.bg_color ? `--mb-section-bg:${cfg.bg_color}` : "";
}

export function watchReveal(host: HTMLElement): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    host.querySelectorAll(".mb-rev").forEach((el) => el.classList.add("in"));
    return () => {};
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  const scan = () => host.querySelectorAll(".mb-rev:not(.in)").forEach((el) => io.observe(el));
  const mo = new MutationObserver(scan);
  mo.observe(host, { childList: true, subtree: true });
  scan();
  return () => {
    io.disconnect();
    mo.disconnect();
  };
}

const LIGHT = `--ink:#141a2e; --ink-soft:#3a4260; --muted:#7a819c; --line:#dfe3ef; --page:#f2f4f9; --card:#ffffff; --soft:#e8ecf6; --soft-2:#d5dbec; --accent:#3d5afe; --accent-2:#00c2a8;`;
const DARK = `--ink:#eef1ff; --ink-soft:#c8cde6; --muted:#8a90ad; --line:rgba(238,241,255,.12); --page:#0b0e1a; --card:#141a2e; --soft:#1b2240; --soft-2:#252e52; --accent:#6b82ff; --accent-2:#2ee0c4;`;

export const baseCss = `
html[data-lp-editing="0"] .mb-empty, html[data-lp-editing="0"] .mb-hint { display: none !important; }
.mb-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.mb-host) { background: #f2f4f9; }
html.mb-mode-light { ${LIGHT} }
html.mb-mode-dark { ${DARK} }
html.mb-mode-dark body:has(.mb-host) { background: #0b0e1a; }
.component-card:has(> .mb-host:not(:empty)) { min-height: 0; }
.mb-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--mb-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.mb-kit-font .mb-root { --display:'Badeen Display', sans-serif; --sans:'Cairo Play', system-ui, sans-serif; font-family: var(--sans); }
.mb-root.mb-light { ${LIGHT} }
.mb-root.mb-dark, html.mb-mode-dark .mb-root.mb-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.mb-mode-light) body:has(.mb-host) { background: #0b0e1a; }
  html:not(.mb-mode-light) .mb-root.mb-auto { ${DARK} }
}
.mb-root *, .mb-root *::before, .mb-root *::after { box-sizing: border-box; }
.mb-root img { max-width: 100%; display: block; }
.mb-root :where(a) { color: inherit; text-decoration: none; }
.mb-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.mb-root :where(ul, ol) { padding: 0; list-style: none; }
.mb-root :where(button, a, input, select, textarea) { font: inherit; }
.mb-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.mb-sec { padding-block: clamp(56px, 8vw, 112px); }
.mb-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.mb-head.is-start { margin-inline: 0; text-align: start; }
.mb-lead { color: var(--muted); margin-top: 10px; }
.mb-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.mb-root a.mb-btn, .mb-root button.mb-btn { color: var(--color-primary-reverse, #fff); }
.mb-root a.mb-btn.ghost, .mb-root button.mb-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.mb-root a.mb-btn.ghost:hover, .mb-root button.mb-btn.ghost:hover { border-color: var(--ink); }
.mb-root a.mb-btn.light, .mb-root button.mb-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.mb-btn:focus-visible, .mb-root a:focus-visible, .mb-root button:focus-visible, .mb-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.mb-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.mb-rev.in { opacity: 1; transform: none; }
.mb-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.mb-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.mb-hint { font-size: .72rem; color: var(--muted); }
.mb-kicker { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 8px; padding: 5px 12px; border-radius: 999px; background: color-mix(in srgb, var(--accent) 12%, transparent); color: var(--accent); font-size: .84rem; font-weight: 700; }
.mb-kicker::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--accent-2); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent-2) 25%, transparent); }
.mb-h2 { font-family: var(--display); font-weight: 400; font-size: clamp(2rem, 5vw, 3.1rem); line-height: 1.3; }
.mb-btn { border-radius: 16px; padding-inline: 26px; font-weight: 700; }
.mb-btn:hover { transform: translateY(-2px); }
@media (prefers-reduced-motion: reduce) {
  .mb-rev { opacity: 1; transform: none; transition: none; }
  .mb-root *, .mb-root *::before, .mb-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
