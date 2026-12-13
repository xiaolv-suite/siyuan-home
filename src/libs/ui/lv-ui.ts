/** 小驴 lv-ui 精简运行时核心 (CSS 单一来源 = LV_UI_CSS；lv-ui.css 为其逐字节副本) */
export const LV_UI_BRAND_PREFIX = "🐴 小驴生态 · ";

export const LV_UI_CSS = `[data-lv-ui]{--lvx-canvas:#f4f5fb;--lvx-surface:#fff;--lvx-surface-sunken:#e8eaf6;--lvx-text:#26262e;--lvx-text-muted:#26262ea3;--lvx-border:#34375621;--lvx-border-strong:#3437563d;--lvx-brand:#8084ea;--lvx-brand-strong:#585cc9;--lvx-brand-tint:#8084ea1f;--lvx-on-brand:#fff;--lvx-energy:#f59e0b;--lvx-warn:#d97706;--lvx-danger:#e5484d;--lvx-danger-tint:#e5484d1f;--lvx-focus-ring:0 0 0 2px var(--lvx-surface),0 0 0 4px var(--lvx-brand);--lvk-canvas:var(--lvx-canvas);--lvk-surface:var(--lvx-surface);--lvk-surface-sunken:var(--lvx-surface-sunken);--lvk-text:var(--lvx-text);--lvk-text-muted:var(--lvx-text-muted);--lvk-border:var(--lvx-border);--lvk-brand:var(--lvx-brand);--b3-theme-primary:var(--lvx-brand);--b3-theme-on-primary:var(--lvx-on-brand);--b3-surface:var(--lvx-surface);--b3-theme-on-surface:var(--lvx-text);--b3-theme-on-surface-light:var(--lvx-text-muted);--b3-border-color:var(--lvx-border);color:var(--lvx-text);font-size:14px;line-height:1.5}
[data-lv-ui][data-lv-theme="dark"]{--lvx-canvas:#17181f;--lvx-surface:#1f2029;--lvx-surface-sunken:#12131a;--lvx-text:#ececf3;--lvx-text-muted:#ececf3a8;--lvx-border:#ececf326;--lvx-border-strong:#ececf347;--lvx-brand:#a8aaf4;--lvx-brand-strong:#c4c6f8;--lvx-brand-tint:#a8aaf429;--lvx-on-brand:#17181f;--lvx-energy:#fbb254;--lvx-danger:#ff7a76;--lvx-danger-tint:#ff7a7624;--lvx-warn:#f0b45c}
[data-lv-ui] button{font:inherit;color:inherit}
[data-lv-ui] .lvx-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:30px;padding:0 12px;border-radius:8px;border:1px solid var(--lvx-border);cursor:pointer;font:inherit;font-size:13px;font-weight:500;background:var(--lvx-surface);color:var(--lvx-text)}
[data-lv-ui] .lvx-btn:focus-visible,[data-lv-ui] .lvx-iconbtn:focus-visible{outline:0;box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-btn:disabled{opacity:.45;cursor:not-allowed}
[data-lv-ui] .lvx-btn--row{justify-content:flex-start;width:100%}
[data-lv-ui] .lvx-btn--primary{background:var(--lvx-brand-tint);border-color:#8084ea47;color:var(--lvx-brand-strong);font-weight:600}
[data-lv-ui] .lvx-btn--sm{min-height:24px;padding:0 8px;font-size:12px;border-radius:6px}
[data-lv-ui] .lvx-iconbtn{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;padding:0;border-radius:8px;border:1px solid transparent;background:transparent;color:inherit;cursor:pointer}
[data-lv-ui] .lvx-skeleton{border-radius:12px;background:linear-gradient(90deg,var(--lvx-surface-sunken) 25%,var(--lvx-brand-tint) 37%,var(--lvx-surface-sunken) 63%);background-size:200% 100%;animation:lvx-shimmer 1.4s linear infinite}
[data-lv-ui] .lvx-skeleton--text{height:14px}
[data-lv-ui] .lvx-skeleton--title{height:20px;width:55%}
[data-lv-ui] .lvx-skeleton--circle{border-radius:50%}
[data-lv-ui] .lvx-skeleton--rect{border-radius:16px}
[data-lv-ui] .lvx-skeleton-group{display:flex;flex-direction:column;gap:10px;width:100%}
@keyframes lvx-shimmer{from{background-position:100% 0}to{background-position:-100% 0}}
[data-lv-ui] .lvx-error{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:22px 18px;text-align:center;border:1px solid #e5484d3d;border-radius:12px;background:#e5484d0f}
[data-lv-ui] .lvx-error__icon{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:10px;background:var(--lvx-danger-tint);font-size:20px;color:var(--lvx-danger)}
[data-lv-ui] .lvx-error__title{font-size:14px;font-weight:650;color:var(--lvx-danger)}
[data-lv-ui] .lvx-error__desc{font-size:12px;color:var(--lvx-text-muted);max-width:320px}
[data-lv-ui] .lvx-error__actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:6px}
[data-lv-ui] .lvx-error--warn{border-color:#d977063d;background:#d977060f}
[data-lv-ui] .lvx-error--warn .lvx-error__title,[data-lv-ui] .lvx-error--warn .lvx-error__icon{color:var(--lvx-warn)}
[data-lv-ui] .lvx-pill-btn{display:inline-flex;align-items:center;gap:6px;min-height:30px;padding:0 8px;border:1px solid var(--lvx-border);border-radius:10px;background:var(--lvx-surface);color:var(--lvx-text);font:inherit;font-size:12px;font-weight:600;cursor:pointer}
@media (pointer:coarse){[data-lv-ui] .lvx-btn{min-height:44px}[data-lv-ui] .lvx-btn--sm{min-height:44px}[data-lv-ui] .lvx-iconbtn{width:44px;height:44px}[data-lv-ui] .lvx-pill-btn{min-height:44px}}
@media (prefers-reduced-motion:reduce){[data-lv-ui] .lvx-skeleton{animation:none;opacity:.55}}
@media print{#lvLaunchpadDesktopEntry,#lvLaunchpadMobileEntry,#lv-desktop-launchpad-popover,#lv-launchpad-sheet-mask,#lv-launchpad-mobile-ball,#lv-notice-host,#lv-quick-workspace-mask,#lv-block-assistant-portal,#lv-shared-block-capsule,#lv-block-ai-result-card,#lv-block-type-picker-root,#lv-block-action-store-mask,#lv-ai-tier4-confirm-mask,.lv-bam,.lv-bam-mobile-mask,.lv-card-badge-pill,.lv-shared-ba-capsule,.lv-toast,.lv-floating-note,.lv-qw-mask{display:none!important;visibility:hidden!important}}`;

export function ensureLvUiStyles(): void {
  try {
    if (typeof document === "undefined" || document.getElementById("lv-ui-styles")) return;
    const s = document.createElement("style"); s.id = "lv-ui-styles"; s.textContent = LV_UI_CSS;
    (document.head || document.documentElement).appendChild(s);
  } catch { /* */ }
}
if (typeof document !== "undefined") ensureLvUiStyles();

type C = Node | string | null | undefined | false;
function lvxH<K extends keyof HTMLElementTagNameMap>(tag: K, props?: Record<string, any> | null, ...ch: Array<C | C[]>): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (props) for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = String(v);
    else if (k === "text") el.textContent = String(v);
    else if (k === "html") el.innerHTML = String(v);
    else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
    else if (k[0] === "o" && k[1] === "n" && typeof v === "function") el.addEventListener(k.slice(2).toLowerCase(), v);
    else el.setAttribute(k.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`), v === true ? "" : String(v));
  }
  for (const c of ch.flat()) if (c != null && c !== false) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
  return el;
}

const LEGACY_SPEC = "home:primary=brand,bg=canvas,card-bg=surface,text=text,muted=text-muted,border=border;contacts:primary=brand,orange=energy,surface=surface,text=text;common:primary=brand,surface=surface,bg=canvas;glean:primary=brand,teal=brand,surface=surface;riff:primary=brand;card:surface=surface;exam:primary=brand,surface=surface;checkin:primary=brand;switch:primary=brand";
export function applyLegacyTokenBridge(el: HTMLElement): void {
  if (!el?.style?.setProperty) return;
  for (const grp of LEGACY_SPEC.split(";")) {
    const [ns, rest] = grp.split(":");
    for (const pair of rest!.split(",")) { const [k, v] = pair.split("="); el.style.setProperty(`--${ns}-${k}`, `var(--lvx-${v})`); }
  }
}
export function setupLvUiRoot<T extends HTMLElement>(el: T): T {
  try { ensureLvUiStyles(); el.setAttribute("data-lv-ui", "1"); applyLegacyTokenBridge(el); } catch { /* */ }
  return el;
}
function mountSurface(el: HTMLElement, kind: string, css: string) {
  setupLvUiRoot(el); el.setAttribute("data-lv-surface", kind); el.style.cssText = `${el.style.cssText ? `${el.style.cssText};` : ""}${css}`;
  return { unmount: () => { el.removeAttribute("data-lv-surface"); } };
}
const B = "width:100%;box-sizing:border-box;";
export const mountLvDockSurface = (o: { container: HTMLElement; padding?: string }) => mountSurface(o.container, "dock", `${B}max-width:100%;overflow:hidden auto;${o.padding ? `padding:${o.padding}` : ""}`);
export const mountLvTabSurface = (o: { container: HTMLElement; padding?: string }) => mountSurface(o.container, "tab", `${B}height:100%;overflow-y:auto;background:var(--lvx-canvas);color:var(--lvx-text);${o.padding ? `padding:${o.padding}` : ""}`);
export const mountLvPopoverSurface = (o: { container: HTMLElement; maxWidth?: string }) => mountSurface(o.container, "popover", `background:color-mix(in srgb,var(--lvx-surface) 86%,transparent);backdrop-filter:blur(12px);border:1px solid var(--lvx-border-strong);border-radius:16px;box-sizing:border-box;${o.maxWidth ? `max-width:${o.maxWidth}` : ""}`);
export const mountLvDrawerSurface = (o: { container: HTMLElement; side?: "left" | "right" | "bottom" }) => mountSurface(o.container, "drawer", `background:var(--lvx-surface);box-sizing:border-box;${(o.side || "bottom") === "bottom" ? "border-radius:24px 24px 0 0;border-top:1px solid var(--lvx-border-strong)" : ""}`);

export function safeNodeContains(p: unknown, child: unknown): boolean {
  if (!p || !child || typeof p !== "object" || typeof child !== "object" || typeof (p as any).contains !== "function") return false;
  try {
    const nt = typeof (child as any).nodeType === "number";
    if (typeof Node === "function" ? ((p instanceof Node && !(child instanceof Node)) || (!(child instanceof Node) && !nt)) : !nt) return false;
    return Boolean((p as any).contains(child));
  } catch { return false; }
}

export interface LvxButtonOptions { label?: string; icon?: string; kbd?: string; variant?: string; row?: boolean; block?: boolean; sm?: boolean; lg?: boolean; loading?: boolean; disabled?: boolean; ariaLabel?: string; type?: "button" | "submit"; onClick?: (e: MouseEvent) => void; }
export function lvxButton(o: LvxButtonOptions): HTMLButtonElement {
  const cls = `lvx-btn${o.variant && o.variant !== "default" ? ` lvx-btn--${o.variant}` : ""}${o.row ? " lvx-btn--row" : ""}${o.block ? " lvx-btn--block" : ""}${o.sm ? " lvx-btn--sm" : ""}${o.lg ? " lvx-btn--lg" : ""}`;
  return lvxH("button", { type: o.type || "button", class: cls, text: (!o.icon && !o.loading && !o.kbd) ? o.label : undefined, disabled: o.disabled || o.loading, ariaLabel: o.ariaLabel || o.label, onclick: o.onClick },
    o.loading ? lvxH("span", { class: "lvx-btn__spinner" }) : (o.icon ? lvxH("span", { class: "lvx-btn__icon", html: o.icon }) : null),
    (o.icon || o.loading || o.kbd) && o.label ? lvxH("span", { text: o.label }) : null, o.kbd ? lvxH("kbd", { class: "lvx-kbd", text: o.kbd }) : null);
}
export function lvxIconButton(o: { icon: string; label: string; variant?: string; sm?: boolean; lg?: boolean; active?: boolean; disabled?: boolean; onClick?: (e: MouseEvent) => void }): HTMLButtonElement {
  return lvxH("button", { type: "button", class: `lvx-iconbtn${o.variant && o.variant !== "default" ? ` lvx-iconbtn--${o.variant}` : ""}${o.sm ? " lvx-iconbtn--sm" : o.lg ? " lvx-iconbtn--lg" : ""}`, html: o.icon, ariaLabel: o.label, ariaPressed: o.active !== undefined ? String(Boolean(o.active)) : undefined, disabled: o.disabled, onclick: o.onClick });
}

export type LvxSkeletonVariant = "text" | "title" | "circle" | "rect";
export function lvxSkeleton(o: { variant?: LvxSkeletonVariant; width?: number | string; height?: number | string; lines?: number; ariaLabel?: string }): HTMLElement {
  const v = o.variant || "text", st: Record<string, string> = {};
  if (o.width !== undefined) st.width = typeof o.width === "number" ? `${o.width}px` : o.width;
  if (o.height !== undefined) st.height = typeof o.height === "number" ? `${o.height}px` : o.height;
  if (v === "text" && (o.lines ?? 0) > 1) {
    const g = lvxH("div", { class: "lvx-skeleton-group", role: "status", ariaLabel: o.ariaLabel || "加载中" });
    for (let i = 0; i < o.lines!; i++) g.appendChild(lvxH("div", { class: "lvx-skeleton lvx-skeleton--text", style: i === o.lines! - 1 ? { width: "62%" } : undefined }));
    return g;
  }
  return lvxH("div", { class: `lvx-skeleton lvx-skeleton--${v}`, role: o.ariaLabel ? "status" : undefined, style: st });
}

export type LvxErrorTone = "danger" | "warn";
export function lvxErrorState(o: { icon?: string; title?: string; desc?: string; actions?: HTMLElement[]; tone?: LvxErrorTone; ariaLabel?: string }): HTMLDivElement {
  return lvxH("div", { class: `lvx-error${o.tone === "warn" ? " lvx-error--warn" : ""}`, role: "alert", ariaLabel: o.ariaLabel },
    o.icon && lvxH("span", { class: "lvx-error__icon", text: o.icon }), o.title && lvxH("span", { class: "lvx-error__title", text: o.title }),
    o.desc && lvxH("span", { class: "lvx-error__desc", text: o.desc }), o.actions?.length ? lvxH("span", { class: "lvx-error__actions" }, ...o.actions) : null);
}

export function lvxPromptDialog(title: string, placeholder = ""): Promise<string | null> {
  if (typeof document === "undefined") return Promise.resolve(null);
  return new Promise((res) => {
    let done = false;
    const inp = lvxH("input", { type: "text", class: "b3-text-field fn__block", placeholder });
    const close = (v: string | null) => { if (!done) { done = true; document.removeEventListener("keydown", onKey, true); mask.remove(); res(v); } };
    const onKey = (e: KeyboardEvent) => { if (!e.isComposing && e.keyCode !== 229) { if (e.key === "Escape") { e.preventDefault(); close(null); } else if (e.key === "Enter") { e.preventDefault(); close(inp.value.trim() || null); } } };
    const mask = lvxH("div", { class: "b3-dialog__container lvx-prompt-dialog", role: "dialog", ariaModal: "true", onclick: (e: MouseEvent) => { if (e.target === mask) close(null); } },
      lvxH("div", { class: "b3-dialog" },
        lvxH("div", { class: "b3-dialog__header" },
          lvxH("div", { class: "b3-dialog__title", text: title }),
          lvxH("button", { class: "b3-dialog__close", type: "button", ariaLabel: "关闭", text: "✕", onclick: () => close(null) })),
        lvxH("div", { class: "b3-dialog__content" }, inp),
        lvxH("div", { class: "b3-dialog__action" },
          lvxH("button", { class: "b3-button b3-button--cancel", type: "button", text: "取消", onclick: () => close(null) }),
          lvxH("button", { class: "b3-button b3-button--text", type: "button", text: "确定", onclick: () => close(inp.value.trim() || null) }))));
    document.addEventListener("keydown", onKey, true);
    document.body.appendChild(mask);
    if (typeof window !== "undefined") window.setTimeout(() => { try { inp.focus(); } catch { /* */ } }, 30);
  });
}

export function lvxQuickPresetChips(o: { presets: Array<{ label: string; value: string | number }>; value?: string | number; customLabel?: string; onSelect?: (v: string | number) => void; onAddCustom?: (v: string) => void }): HTMLDivElement {
  let cur = o.value;
  const r = lvxH("div", { class: "lvx-presets", role: "toolbar" }), draw = () => {
    r.innerHTML = "";
    for (const p of o.presets) r.appendChild(lvxH("button", { type: "button", class: "lvx-pill-btn", ariaPressed: String(cur === p.value), onclick: () => { cur = p.value; o.onSelect?.(p.value); draw(); } }, p.label));
    if (o.onAddCustom) r.appendChild(lvxH("button", { type: "button", class: "lvx-pill-btn", text: `+ ${o.customLabel || "自定义"}`, onclick: () => { void lvxPromptDialog("+ 自定义预设值", "输入自定义预设值：").then((c) => { if (c?.trim()) o.onAddCustom?.(c.trim()); }); } }));
  };
  draw();
  return r as HTMLDivElement;
}
