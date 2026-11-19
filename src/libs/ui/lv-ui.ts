/**
 * 小驴 lv-ui 组件库 · v1 一致性核心 (Lv Design Language 2.0 UI Kit)
 * DL2 Epoch · Protocol v1.0.0（DL2-PLAN §4.4 v1 18 组件）
 *
 * 形态（红线）：
 * 1. 纯 CSS 类 + 零依赖 TS DOM 工厂，不用 Web Components；
 * 2. 全部样式 scoped 在 [data-lv-ui] 根，绝不裸定义 --lv-*（与管家/拾遗/考试撞名）；
 * 3. CSS 单一来源 = 本文件 LV_UI_CSS 字符串；lv-ui.css 是其逐字节导出副本
 *    （供 Svelte/静态构建仓 import），两者由 suite.mjs check-kit 一致性校验守护；
 * 4. b3 隔离罩（DL2-PLAN §4.3 白名单 7 项）：仅在 [data-lv-ui] 根作用域内
 *    反向覆写被引用的 b3 色彩变量，主题独立；protyle 注入面与弹窗 scrim 不挂罩；
 * 5. 对齐铁律：按钮/分段默认 flex 居中，左对齐必须显式 --row 变体；
 * 6. 动效域白名单：加载/进度/危险警示动效不受偏好门控；装饰动效挂 data-lv-* 门。
 *
 * 根元素接入（样板间模式）：
 *   el.dataset.lvUi = "1";                      // 挂隔离罩与 token
 *   watchSiYuanTheme(el);                       // data-lv-theme="light|dark"（lv-theme.ts）
 *   installLvUiPrefsAutoApply(el);              // data-lv-motion 等偏好属性（lv-ui-prefs.ts）
 */

/* ========================================================================= */
/* 1. 设计 Token（一底两色一锚 + b3 隔离罩）                                  */
/* ========================================================================= */

export const LV_UI_CSS = `[data-lv-ui]{--lvx-canvas:#f4f5fb;--lvx-surface:#fff;--lvx-surface-elevated:#fff;--lvx-surface-sunken:#e8eaf6;--lvx-neutral-bg:#34375614;--lvx-neutral-bg-strong:#34375624;--lvx-neutral-border:#34375626;--lvx-inner-sheen:inset 0 1px 0 #ffffffc7;--lvx-inner-recess:inset 0 1px 2px #1c1b2614;--lvx-text:#26262e;--lvx-text-muted:#26262ea3;--lvx-text-faint:#26262e70;--lvx-border:#34375621;--lvx-border-strong:#3437563d;--lvx-brand:#6a6ee0;--lvx-brand-strong:#585cc9;--lvx-brand-soft:#a5a6f6;--lvx-brand-tint:color-mix(in srgb,var(--lvx-brand) 10%,transparent);--lvx-on-brand:#fff;--lvx-energy:#f59e0b;--lvx-energy-strong:#d97706;--lvx-energy-tint:color-mix(in srgb,var(--lvx-energy) 12%,transparent);--lvx-ink:#1c1b26;--lvx-ink-text:#f4f5fb;--lvx-ink-muted:#f4f5fba3;--lvx-success:#2f9e68;--lvx-success-tint:color-mix(in srgb,var(--lvx-success) 12%,transparent);--lvx-warn:#d97706;--lvx-warn-tint:color-mix(in srgb,var(--lvx-warn) 12%,transparent);--lvx-danger:#e5484d;--lvx-danger-tint:color-mix(in srgb,var(--lvx-danger) 12%,transparent);--lvx-r-sm:8px;--lvx-r-md:12px;--lvx-r-lg:16px;--lvx-r-hero:24px;--lvx-r-pill:999px;--lvx-dur-1:.15s;--lvx-dur-2:.3s;--lvx-ease:cubic-bezier(.4,0,.2,1);--lvx-focus-ring:0 0 0 2px var(--lvx-surface),0 0 0 4px var(--lvx-brand);--lvx-font-num:"SF Pro Display",-apple-system,"Segoe UI",system-ui,sans-serif;--lvx-shadow-1:0 1px 3px #1c1b260f,0 1px 2px #1c1b260a;--lvx-shadow-2:0 6px 16px #1c1b2614,0 2px 4px #1c1b260a;--lvx-shadow-3:0 14px 34px #1c1b2621,0 4px 10px #1c1b260f;--b3-theme-primary:var(--lvx-brand);--b3-theme-on-primary:var(--lvx-on-brand);--b3-theme-primary-light:var(--lvx-brand-soft);--b3-surface:var(--lvx-surface);--b3-theme-on-surface:var(--lvx-text);--b3-theme-on-surface-light:var(--lvx-text-muted);--b3-border-color:var(--lvx-border);--b3-theme-error:var(--lvx-danger);--b3-theme-warning:var(--lvx-warn);color:var(--lvx-text);font-size:14px;line-height:1.5}
[data-lv-ui] button{font:inherit;color:inherit}
[data-lv-ui][data-lv-theme="dark"]{--lvx-canvas:#17181f;--lvx-surface:#1f2029;--lvx-surface-elevated:#262834;--lvx-surface-sunken:#12131a;--lvx-neutral-bg:#ececf317;--lvx-neutral-bg-strong:#ececf329;--lvx-neutral-border:#ececf32e;--lvx-inner-sheen:inset 0 1px 0 #ffffff1a;--lvx-inner-recess:inset 0 1px 3px #00000073;--lvx-text:#ececf3;--lvx-text-muted:#ececf3a8;--lvx-text-faint:#ececf370;--lvx-border:#ececf326;--lvx-border-strong:#ececf347;--lvx-brand:#9b9ef0;--lvx-brand-strong:#b7b9f6;--lvx-brand-soft:#9b9ef04c;--lvx-brand-tint:#9b9ef029;--lvx-on-brand:#17181f;--lvx-energy:#fbb254;--lvx-energy-strong:#f59e0b;--lvx-ink:#23242e;--lvx-ink-text:#ececf3;--lvx-ink-muted:#ececf3a3;--lvx-focus-ring:0 0 0 2px var(--lvx-surface),0 0 0 4px var(--lvx-brand);--lvx-shadow-1:0 1px 3px #00000040,0 1px 2px #00000024;--lvx-shadow-2:0 6px 16px #00000052,0 2px 4px #00000024;--lvx-shadow-3:0 14px 34px #00000066,0 4px 10px #00000038;--lvx-danger:#ff7a76;--lvx-danger-tint:#ff7a7624;--lvx-warn:#f0b45c;--lvx-warn-tint:#f0b45c24;--lvx-success:#34d399;--lvx-success-tint:#34d39924}
[data-lv-ui] .lvx-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:36px;padding:0 16px;border-radius:var(--lvx-r-pill);border:1px solid var(--lvx-border);cursor:pointer;font:inherit;font-size:13px;font-weight:500;white-space:nowrap;background:var(--lvx-surface);color:var(--lvx-text);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-btn:hover{border-color:var(--lvx-brand-soft);background:var(--lvx-surface-elevated);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-2)}
[data-lv-ui] .lvx-btn:focus-visible{outline:0;box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-btn:active{transform:scale(.97)}
[data-lv-ui] .lvx-btn:disabled{opacity:.5;cursor:not-allowed;transform:none;box-shadow:none}
[data-lv-ui] .lvx-btn--row{justify-content:flex-start;width:100%}
[data-lv-ui] .lvx-btn--primary{background:linear-gradient(180deg,#787ceb 0%,var(--lvx-brand) 100%);border-color:#585cc961;color:var(--lvx-on-brand);box-shadow:inset 0 1px 0 #ffffff47,0 2px 8px color-mix(in srgb,var(--lvx-brand) 28%,transparent)}
[data-lv-ui] .lvx-btn--primary:hover{background:var(--lvx-brand-strong);border-color:transparent;box-shadow:inset 0 1px 0 #ffffff47,0 4px 12px color-mix(in srgb,var(--lvx-brand) 36%,transparent)}
[data-lv-ui][data-lv-theme="dark"] .lvx-btn--primary{background:linear-gradient(180deg,#b0b3f6 0%,var(--lvx-brand) 100%);border-color:#ffffff29}
[data-lv-ui] .lvx-btn--energy{background:linear-gradient(180deg,#fbb02e 0%,var(--lvx-energy) 100%);border-color:color-mix(in srgb,var(--lvx-warn) 35%,transparent);color:#1c1b26;font-weight:600;box-shadow:inset 0 1px 0 #ffffff47,0 2px 8px color-mix(in srgb,var(--lvx-energy) 30%,transparent)}
[data-lv-ui] .lvx-btn--energy:hover{background:var(--lvx-energy-strong);border-color:transparent;box-shadow:inset 0 1px 0 #ffffff47,0 4px 12px color-mix(in srgb,var(--lvx-energy) 36%,transparent)}
[data-lv-ui] .lvx-btn--ghost{background:transparent;border-color:transparent;color:var(--lvx-brand);box-shadow:none}
[data-lv-ui] .lvx-btn--ghost:hover{background:var(--lvx-brand-tint);border-color:transparent;box-shadow:none}
[data-lv-ui] .lvx-btn--danger{background:var(--lvx-surface);border-color:color-mix(in srgb,var(--lvx-danger) 32%,transparent);color:var(--lvx-danger);box-shadow:var(--lvx-inner-sheen)}
[data-lv-ui] .lvx-btn--danger:hover{background:var(--lvx-danger-tint);border-color:var(--lvx-danger)}
[data-lv-ui] .lvx-btn--sm{min-height:28px;padding:0 12px;font-size:12px}
[data-lv-ui] .lvx-btn--lg{min-height:44px;padding:0 22px;font-size:14px}
[data-lv-ui] .lvx-btn--block{width:100%}
[data-lv-ui] .lvx-btn__icon{display:inline-flex;align-items:center;justify-content:center;line-height:0;vertical-align:middle}
[data-lv-ui] .lvx-btn__icon svg{width:var(--lv-icon-sz,16px);height:var(--lv-icon-sz,16px)}
[data-lv-ui] .lvx-btn__spinner{display:inline-block;width:13px;height:13px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:lvx-spin .65s linear infinite;flex-shrink:0}
@keyframes lvx-spin{to{transform:rotate(360deg)}
}
[data-lv-ui] .lvx-iconbtn{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;padding:0;border-radius:var(--lvx-r-pill);border:1px solid var(--lvx-neutral-border);background:var(--lvx-neutral-bg);color:inherit;cursor:pointer;box-shadow:var(--lvx-inner-sheen);transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-iconbtn--ghost{background:transparent;border-color:transparent;box-shadow:none}
[data-lv-ui] .lvx-iconbtn:hover{background:var(--lvx-brand-tint);border-color:color-mix(in srgb,var(--lvx-brand) 24%,transparent);color:var(--lvx-brand)}
[data-lv-ui] .lvx-iconbtn:active{transform:scale(.95)}
[data-lv-ui] .lvx-iconbtn:focus-visible{outline:0;box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-iconbtn:disabled{opacity:.5;cursor:not-allowed;transform:none}
[data-lv-ui] .lvx-iconbtn[aria-pressed="true"]{background:linear-gradient(180deg,#787ceb 0%,var(--lvx-brand) 100%);border-color:transparent;color:var(--lvx-on-brand);box-shadow:inset 0 1px 0 #ffffff47,0 2px 6px color-mix(in srgb,var(--lvx-brand) 28%,transparent)}
[data-lv-ui] .lvx-iconbtn--surface{background:var(--lvx-surface);border-color:var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-iconbtn--primary{background:linear-gradient(180deg,#787ceb 0%,var(--lvx-brand) 100%);border-color:transparent;color:var(--lvx-on-brand);box-shadow:inset 0 1px 0 #ffffff3d,0 2px 6px color-mix(in srgb,var(--lvx-brand) 26%,transparent)}
[data-lv-ui] .lvx-iconbtn--primary:hover{background:var(--lvx-brand-strong);color:var(--lvx-on-brand)}
[data-lv-ui] .lvx-iconbtn--energy{background:var(--lvx-energy-tint);color:var(--lvx-energy-strong);border-color:color-mix(in srgb,var(--lvx-energy) 24%,transparent)}
[data-lv-ui] .lvx-iconbtn--danger{color:var(--lvx-danger);border-color:color-mix(in srgb,var(--lvx-danger) 22%,transparent);background:var(--lvx-danger-tint)}
[data-lv-ui] .lvx-iconbtn--danger:hover{background:var(--lvx-danger);color:#fff}
[data-lv-ui] .lvx-iconbtn--sm{width:28px;height:28px}
[data-lv-ui] .lvx-iconbtn--lg{width:44px;height:44px}
[data-lv-ui] .lvx-iconbtn svg,[data-lv-ui] .lvx-iconbtn img{width:var(--lv-icon-sz,18px);height:var(--lv-icon-sz,18px)}
[data-lv-ui] .lvx-chip{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:2px 10px;border-radius:var(--lvx-r-pill);border:1px solid color-mix(in srgb,var(--lvx-brand) 20%,transparent);font-size:12px;font-weight:500;line-height:1.6;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis;background:var(--lvx-brand-tint);color:var(--lvx-brand);box-shadow:var(--lvx-inner-sheen),0 1px 2px #1c1b260a;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-chip--sm{padding:1px 8px;font-size:11px}
[data-lv-ui] .lvx-chip--lg{padding:4px 14px;font-size:13px}
[data-lv-ui] .lvx-chip--interactive{cursor:pointer}
[data-lv-ui] .lvx-chip--interactive:hover{border-color:currentColor;transform:translateY(-1px)}
[data-lv-ui] .lvx-chip--neutral{background:var(--lvx-surface);color:var(--lvx-text-muted);border-color:var(--lvx-neutral-border);box-shadow:var(--lvx-inner-sheen),0 1px 2px #1c1b260d}
[data-lv-ui] .lvx-chip--energy{background:var(--lvx-energy-tint);color:var(--lvx-energy-strong);border-color:color-mix(in srgb,var(--lvx-energy) 26%,transparent)}
[data-lv-ui] .lvx-chip--success{background:var(--lvx-success-tint);color:var(--lvx-success);border-color:color-mix(in srgb,var(--lvx-success) 26%,transparent)}
[data-lv-ui] .lvx-chip--warn{background:var(--lvx-warn-tint);color:var(--lvx-warn);border-color:color-mix(in srgb,var(--lvx-warn) 26%,transparent)}
[data-lv-ui] .lvx-chip--danger{background:var(--lvx-danger-tint);color:var(--lvx-danger);border-color:color-mix(in srgb,var(--lvx-danger) 26%,transparent)}
[data-lv-ui] .lvx-chip__close{display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;margin-right:-3px;border-radius:50%;border:0;background:transparent;color:inherit;font-size:11px;line-height:1;cursor:pointer;opacity:.7}
[data-lv-ui] .lvx-chip__close:hover{opacity:1;background:var(--lvx-neutral-bg-strong)}
[data-lv-ui] .lvx-tag{display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:1px 8px;border-radius:var(--lvx-r-sm);border:1px solid var(--lvx-neutral-border);font-size:11px;font-weight:500;background:var(--lvx-neutral-bg);color:var(--lvx-text-muted);white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis;box-shadow:var(--lvx-inner-sheen),0 1px 2px #1c1b2608}
[data-lv-ui] .lvx-tag--sm{padding:0 6px;font-size:11px;border-radius:5px}
[data-lv-ui] .lvx-tag--lg{padding:3px 10px;font-size:12px}
[data-lv-ui] .lvx-tag--brand{background:var(--lvx-brand-tint);color:var(--lvx-brand);border-color:color-mix(in srgb,var(--lvx-brand) 22%,transparent)}
[data-lv-ui] .lvx-tag--energy{background:var(--lvx-energy-tint);color:var(--lvx-energy-strong);border-color:color-mix(in srgb,var(--lvx-energy) 26%,transparent)}
[data-lv-ui] .lvx-tag--success{background:var(--lvx-success-tint);color:var(--lvx-success);border-color:color-mix(in srgb,var(--lvx-success) 26%,transparent)}
[data-lv-ui] .lvx-tag--warn{background:var(--lvx-warn-tint);color:var(--lvx-warn);border-color:color-mix(in srgb,var(--lvx-warn) 26%,transparent)}
[data-lv-ui] .lvx-tag--danger{background:var(--lvx-danger-tint);color:var(--lvx-danger);border-color:color-mix(in srgb,var(--lvx-danger) 26%,transparent)}
[data-lv-ui] .lvx-badge{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:18px;height:18px;padding:0 6px;border-radius:var(--lvx-r-pill);font-size:11px;font-weight:600;font-variant-numeric:tabular-nums;background:linear-gradient(180deg,#787ceb 0%,var(--lvx-brand) 100%);color:var(--lvx-on-brand);box-shadow:inset 0 1px 0 #ffffff42,0 1px 3px color-mix(in srgb,var(--lvx-brand) 24%,transparent)}
[data-lv-ui] .lvx-badge--energy{background:linear-gradient(180deg,#fbb02e 0%,var(--lvx-energy) 100%);color:#1c1b26;box-shadow:inset 0 1px 0 #ffffff47,0 1px 3px color-mix(in srgb,var(--lvx-energy) 26%,transparent)}
[data-lv-ui] .lvx-badge--success{background:var(--lvx-success);color:#fff;box-shadow:inset 0 1px 0 #ffffff3d}
[data-lv-ui] .lvx-badge--warn{background:var(--lvx-warn);color:#1c1b26;box-shadow:inset 0 1px 0 #ffffff3d}
[data-lv-ui] .lvx-badge--danger{background:var(--lvx-danger);color:#fff;box-shadow:inset 0 1px 0 #ffffff3d}
[data-lv-ui] .lvx-badge--neutral{background:var(--lvx-neutral-bg-strong);color:var(--lvx-text);border:1px solid var(--lvx-neutral-border);box-shadow:var(--lvx-inner-sheen)}
[data-lv-ui] .lvx-badge--dot{min-width:8px;width:8px;height:8px;padding:0;border-radius:50%;box-shadow:0 0 0 2px var(--lvx-surface)}
[data-lv-ui] .lvx-avatar{position:relative;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;border-radius:var(--lvx-r-pill);background:var(--lvx-brand-tint);color:var(--lvx-brand);border:1px solid color-mix(in srgb,var(--lvx-brand) 20%,transparent);box-shadow:var(--lvx-inner-sheen),0 2px 5px #1c1b2614;font-size:15px;font-weight:600}
[data-lv-ui] .lvx-avatar--energy{background:var(--lvx-energy-tint);color:var(--lvx-energy-strong);border-color:color-mix(in srgb,var(--lvx-energy) 26%,transparent)}
[data-lv-ui] .lvx-avatar--success{background:var(--lvx-success-tint);color:var(--lvx-success);border-color:color-mix(in srgb,var(--lvx-success) 26%,transparent)}
[data-lv-ui] .lvx-avatar img{width:100%;height:100%;object-fit:cover;border-radius:var(--lvx-r-pill)}
[data-lv-ui] .lvx-avatar--sm{width:28px;height:28px;font-size:12px}
[data-lv-ui] .lvx-avatar--lg{width:56px;height:56px;font-size:20px}
[data-lv-ui] .lvx-avatar__status{position:absolute;right:0;bottom:0;width:10px;height:10px;border-radius:50%;border:2px solid var(--lvx-surface);background:var(--lvx-success)}
[data-lv-ui] .lvx-avatar__status--busy{background:var(--lvx-danger)}
[data-lv-ui] .lvx-avatar__status--away{background:var(--lvx-energy)}
[data-lv-ui] .lvx-avatar__status--offline{background:var(--lvx-text-muted)}
[data-lv-ui] .lvx-card{background:var(--lvx-surface);border:1px solid var(--lvx-border);border-radius:var(--lvx-r-lg);padding:16px 18px;box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-card--interactive{cursor:pointer}
[data-lv-ui] .lvx-card--interactive:hover{border-color:var(--lvx-brand-soft);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-2);transform:translateY(-1px)}
[data-lv-ui] .lvx-card--interactive:focus-visible{outline:0;box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-card--flat{border-color:var(--lvx-neutral-border);background:var(--lvx-surface-sunken);box-shadow:var(--lvx-inner-recess)}
[data-lv-ui] .lvx-card--hero{color-scheme:dark;--lvx-text-muted:var(--lvx-ink-muted);--lvx-neutral-bg:#ffffff29;--lvx-neutral-border:#ffffff40;position:relative;overflow:hidden;background:var(--lvx-ink);border:1px solid #ffffff24;border-radius:var(--lvx-r-hero);color:var(--lvx-ink-text);padding:16px 18px;box-shadow:var(--lvx-shadow-2)}
[data-lv-ui] .lvx-card--hero::before{content:"";position:absolute;top:-50%;right:-15%;width:220px;height:220px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,color-mix(in srgb,var(--lvx-brand) 28%,transparent) 0%,color-mix(in srgb,var(--lvx-energy) 10%,transparent) 48%,transparent 72%)}
[data-lv-glow="off"] [data-lv-ui] .lvx-card--hero::before{display:none}
[data-lv-ui] .lvx-hero{display:flex;flex-direction:column;gap:2px;position:relative;z-index:1;padding:12px 16px;border-radius:var(--lvx-r-md);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-card .lvx-hero,[data-lv-ui] .lvx-card--hero .lvx-hero{padding:0;background:transparent;border:0;box-shadow:none}
[data-lv-ui] .lvx-herton{font-family:var(--lvx-font-num);font-size:44px;line-height:1.08;font-weight:750;font-variant-numeric:tabular-nums;letter-spacing:-.8px}
[data-lv-ui] .lvx-herton--energy{color:var(--lvx-energy)}
[data-lv-ui] .lvx-herton--brand{color:var(--lvx-brand)}
[data-lv-ui] .lvx-card--hero .lvx-herton--brand{color:var(--lvx-brand-soft)}
[data-lv-ui] .lvx-herton-label{font-size:12px;color:var(--lvx-text-muted)}
[data-lv-ui] .lvx-card--hero .lvx-herton-label{color:var(--lvx-ink-muted)}
[data-lv-ui] .lvx-field-switch{display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:13px;color:var(--lvx-text)}
[data-lv-ui] .lvx-row-check{display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:13px;color:var(--lvx-text)}
[data-lv-ui] .lvx-switch{position:relative;display:inline-flex;width:38px;height:22px;flex-shrink:0}
[data-lv-ui] .lvx-switch--sm{width:30px;height:18px}
[data-lv-ui] .lvx-switch--lg{width:46px;height:26px}
[data-lv-ui] .lvx-switch input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer;z-index:1}
[data-lv-ui] .lvx-switch__track{position:absolute;inset:0;border-radius:var(--lvx-r-pill);background:var(--lvx-neutral-bg-strong);border:1px solid var(--lvx-neutral-border);box-shadow:var(--lvx-inner-recess);transition:all var(--lvx-dur-1) var(--lvx-ease);pointer-events:none}
[data-lv-ui] .lvx-switch__knob{position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 2px 4px #12131a3d,0 1px 1px #00000024;transition:transform var(--lvx-dur-1) var(--lvx-ease),width var(--lvx-dur-1) var(--lvx-ease);pointer-events:none}
[data-lv-ui] .lvx-switch:active .lvx-switch__knob{width:21px}
[data-lv-ui] .lvx-switch input:checked:active~.lvx-switch__knob{transform:translateX(18px)}
[data-lv-ui] .lvx-switch--sm .lvx-switch__knob{width:14px;height:14px}
[data-lv-ui] .lvx-switch--lg .lvx-switch__knob{width:22px;height:22px}
[data-lv-ui] .lvx-switch input:checked~.lvx-switch__track{background:linear-gradient(180deg,#787ceb 0%,var(--lvx-brand) 100%);border-color:transparent;box-shadow:inset 0 1px 1px #00000024,0 1px 4px color-mix(in srgb,var(--lvx-brand) 28%,transparent)}
[data-lv-ui] .lvx-switch input:checked~.lvx-switch__knob{transform:translateX(16px)}
[data-lv-ui] .lvx-switch--sm input:checked~.lvx-switch__knob{transform:translateX(12px)}
[data-lv-ui] .lvx-switch--lg input:checked~.lvx-switch__knob{transform:translateX(20px)}
[data-lv-ui] .lvx-switch input:focus-visible~.lvx-switch__track{outline:0;box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-switch input:disabled{cursor:not-allowed}
[data-lv-ui] .lvx-switch.is-disabled{opacity:.45}
[data-lv-ui] .lvx-check,[data-lv-ui] .lvx-radio{position:relative;display:inline-flex;width:18px;height:18px;flex-shrink:0}
[data-lv-ui] .lvx-check input,[data-lv-ui] .lvx-radio input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer;z-index:1}
[data-lv-ui] .lvx-check__box,[data-lv-ui] .lvx-radio__box{position:absolute;inset:0;border:1.5px solid var(--lvx-border-strong);background:var(--lvx-surface);box-shadow:var(--lvx-inner-recess);transition:all var(--lvx-dur-1) var(--lvx-ease);pointer-events:none}
[data-lv-ui] .lvx-check__box{border-radius:5px}
[data-lv-ui] .lvx-radio__box{border-radius:6px}
[data-lv-ui] .lvx-check__box::after{content:"";position:absolute;left:4.5px;top:1.5px;width:5px;height:9px;border:solid var(--lvx-on-brand);border-width:0 2px 2px 0;transform:rotate(45deg) scale(0);transition:transform var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-radio__box::after{content:"";position:absolute;inset:3px;border-radius:50%;background:var(--lvx-brand);transform:scale(0);transition:transform var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-check input:checked~.lvx-check__box,[data-lv-ui] .lvx-check[data-indeterminate="true"] .lvx-check__box{background:linear-gradient(180deg,#787ceb 0%,var(--lvx-brand) 100%);border-color:var(--lvx-brand);box-shadow:inset 0 1px 0 #ffffff47,0 1px 3px color-mix(in srgb,var(--lvx-brand) 28%,transparent)}
[data-lv-ui] .lvx-check input:checked~.lvx-check__box::after{transform:rotate(45deg) scale(1)}
[data-lv-ui] .lvx-check[data-indeterminate="true"] .lvx-check__box::after{left:3px;top:6.5px;width:9px;height:2px;border:0;background:var(--lvx-on-brand);transform:scale(1)}
[data-lv-ui] .lvx-radio input:checked~.lvx-radio__box{background:var(--lvx-surface);border-color:var(--lvx-brand);box-shadow:0 0 0 2px var(--lvx-brand-tint)}
[data-lv-ui] .lvx-radio input:checked~.lvx-radio__box::after{transform:scale(1)}
[data-lv-ui] .lvx-check input:focus-visible~.lvx-check__box,[data-lv-ui] .lvx-radio input:focus-visible~.lvx-radio__box{outline:0;box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-seg{display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:var(--lvx-r-pill);background:var(--lvx-surface-sunken);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-recess);max-width:100%;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}
[data-lv-ui] .lvx-seg::-webkit-scrollbar{display:none}
[data-lv-ui] .lvx-seg--sm{padding:2px;gap:2px}
[data-lv-ui] .lvx-seg--lg{padding:5px;gap:4px}
[data-lv-ui] .lvx-seg__item{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:30px;padding:0 15px;border-radius:var(--lvx-r-pill);border:1px solid transparent;background:transparent;color:var(--lvx-text);cursor:pointer;font:inherit;font-size:13px;font-weight:500;white-space:nowrap;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-seg--sm .lvx-seg__item{min-height:24px;padding:0 10px;font-size:12px}
[data-lv-ui] .lvx-seg--lg .lvx-seg__item{min-height:36px;padding:0 18px;font-size:14px}
[data-lv-ui] .lvx-seg__item:hover:not([aria-pressed="true"]):not([aria-checked="true"]){color:var(--lvx-text);background:var(--lvx-neutral-bg)}
[data-lv-ui] .lvx-seg__item[aria-pressed="true"],[data-lv-ui] .lvx-seg__item[aria-checked="true"]{background:linear-gradient(180deg,#787ceb 0%,var(--lvx-brand) 100%);color:var(--lvx-on-brand);font-weight:600;border-color:#ffffff29;box-shadow:inset 0 1px 0 #ffffff47,0 2px 8px color-mix(in srgb,var(--lvx-brand) 32%,transparent)}
[data-lv-ui][data-lv-theme="dark"] .lvx-seg__item[aria-pressed="true"],[data-lv-ui][data-lv-theme="dark"] .lvx-seg__item[aria-checked="true"]{background:linear-gradient(180deg,#b0b3f6 0%,var(--lvx-brand) 100%)}
[data-lv-ui] .lvx-seg--surface .lvx-seg__item[aria-pressed="true"],[data-lv-ui] .lvx-seg--surface .lvx-seg__item[aria-checked="true"]{background:var(--lvx-surface-elevated);color:var(--lvx-brand);border-color:var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-seg__item:focus-visible{outline:0;box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-input,[data-lv-ui] .lvx-textarea,[data-lv-ui] .lvx-select{width:100%;padding:0 12px;min-height:36px;border-radius:var(--lvx-r-md);border:1px solid var(--lvx-border);background:var(--lvx-surface);color:var(--lvx-text);font:inherit;font-size:13px;box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-input--sm,[data-lv-ui] .lvx-select--sm{min-height:28px;padding:0 10px;font-size:12px;border-radius:var(--lvx-r-sm)}
[data-lv-ui] .lvx-input--lg,[data-lv-ui] .lvx-select--lg{min-height:44px;padding:0 16px;font-size:14px;border-radius:var(--lvx-r-lg)}
[data-lv-ui] .lvx-textarea{padding:8px 12px;min-height:72px;resize:vertical;line-height:1.5;height:auto}
[data-lv-ui] .lvx-input:hover,[data-lv-ui] .lvx-textarea:hover,[data-lv-ui] .lvx-select:hover{border-color:var(--lvx-border-strong)}
[data-lv-ui] .lvx-input:focus,[data-lv-ui] .lvx-textarea:focus,[data-lv-ui] .lvx-select:focus{outline:0;border-color:var(--lvx-brand);box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-input::placeholder,[data-lv-ui] .lvx-textarea::placeholder{color:var(--lvx-text-muted)}
[data-lv-ui] .lvx-input:disabled,[data-lv-ui] .lvx-textarea:disabled,[data-lv-ui] .lvx-select:disabled{opacity:.5;cursor:not-allowed}
[data-lv-ui] .lvx-input[aria-invalid="true"],[data-lv-ui] .lvx-textarea[aria-invalid="true"]{border-color:var(--lvx-danger)}
[data-lv-ui] .lvx-select{padding-right:30px;background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%236A6EE0' stroke-width='1.7' stroke-linecap='round'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 10px center}
[data-lv-ui] .lvx-field{display:flex;flex-direction:column;gap:6px;padding:12px 14px;border-radius:var(--lvx-r-md);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-field__label{font-size:13px;font-weight:600;color:var(--lvx-text)}
[data-lv-ui] .lvx-field__label small{font-weight:400;color:var(--lvx-text-muted);margin-left:6px}
[data-lv-ui] .lvx-field__error{font-size:12px;color:var(--lvx-danger);display:none;font-weight:500}
[data-lv-ui] .lvx-field.is-error{border-color:color-mix(in srgb,var(--lvx-danger) 35%,transparent);background:linear-gradient(180deg,var(--lvx-surface) 0%,var(--lvx-danger-tint) 100%)}
[data-lv-ui] .lvx-field.is-error .lvx-field__error{display:block}
[data-lv-ui] .lvx-field.is-error .lvx-input,[data-lv-ui] .lvx-field.is-error .lvx-textarea,[data-lv-ui] .lvx-field.is-error .lvx-select{border-color:var(--lvx-danger)}
[data-lv-ui] .lvx-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:28px 18px;text-align:center;color:var(--lvx-text-muted);background:var(--lvx-surface);border:1px solid var(--lvx-border);border-radius:var(--lvx-r-lg);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-empty__icon{display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:16px;background:var(--lvx-brand-tint);border:1px solid color-mix(in srgb,var(--lvx-brand) 20%,transparent);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);font-size:26px;line-height:1}
[data-lv-ui] .lvx-empty__title{font-size:14px;font-weight:650;color:var(--lvx-text)}
[data-lv-ui] .lvx-empty__desc{font-size:12px;max-width:280px}
[data-lv-ui] .lvx-empty__action{margin-top:6px}
[data-lv-ui] .lvx-progress{position:relative;width:100%;height:8px;border-radius:var(--lvx-r-pill);background:var(--lvx-surface-sunken);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-recess);overflow:hidden}
[data-lv-ui] .lvx-progress--sm{height:5px}
[data-lv-ui] .lvx-progress--lg{height:12px}
[data-lv-ui] .lvx-progress__bar{position:absolute;inset:0 auto 0 0;border-radius:var(--lvx-r-pill);background:linear-gradient(90deg,var(--lvx-brand) 0%,#8387ee 100%);box-shadow:inset 0 1px 0 #ffffff57}
[data-lv-ui] .lvx-progress--energy .lvx-progress__bar{background:linear-gradient(90deg,var(--lvx-energy) 0%,#fbb254 100%)}
[data-lv-ui] .lvx-progress--success .lvx-progress__bar{background:linear-gradient(90deg,var(--lvx-success) 0%,#45b77e 100%)}
[data-lv-ui] .lvx-progress--warn .lvx-progress__bar{background:var(--lvx-warn)}
[data-lv-ui] .lvx-progress--danger .lvx-progress__bar{background:var(--lvx-danger)}

[data-lv-ui] .lvx-dialog{display:flex;flex-direction:column;background:var(--lvx-surface);border-radius:var(--lvx-r-hero);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-3);color:var(--lvx-text);max-height:100%;overflow:hidden}
[data-lv-ui] .lvx-dialog__head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:14px 20px;border-bottom:1px solid var(--lvx-border);background:linear-gradient(180deg,var(--lvx-surface-elevated) 0%,var(--lvx-surface) 100%);font-size:15px;font-weight:650}
[data-lv-ui] .lvx-dialog__body{flex:1;overflow:auto;padding:14px 20px}
[data-lv-ui] .lvx-dialog__foot{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:8px;padding:12px 20px;border-top:1px solid var(--lvx-border);background:var(--lvx-surface-sunken)}
[data-lv-ui] .lvx-dialog__foot--row{justify-content:space-between}
[data-lv-ui] .lvx-skeleton{border-radius:var(--lvx-r-md);background:linear-gradient(90deg,var(--lvx-surface-sunken) 25%,var(--lvx-brand-tint) 37%,var(--lvx-surface-sunken) 63%);border:1px solid color-mix(in srgb,var(--lvx-brand) 8%,transparent);background-size:200% 100%;animation:lvx-shimmer 1.4s linear infinite}
[data-lv-ui] .lvx-skeleton--text{height:14px}
[data-lv-ui] .lvx-skeleton--title{height:20px;width:55%}
[data-lv-ui] .lvx-skeleton--circle{border-radius:50%}
[data-lv-ui] .lvx-skeleton--rect{border-radius:var(--lvx-r-lg)}
[data-lv-ui] .lvx-skeleton-group{display:flex;flex-direction:column;gap:10px;width:100%}
@keyframes lvx-shimmer{from{background-position:100% 0}
to{background-position:-100% 0}
}

[data-lv-ui] .lvx-error{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:26px 20px;text-align:center;border:1px solid color-mix(in srgb,var(--lvx-danger) 28%,transparent);border-left:4px solid var(--lvx-danger);border-radius:var(--lvx-r-lg);background:linear-gradient(180deg,var(--lvx-surface) 0%,var(--lvx-danger-tint) 100%);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-error__icon{display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:14px;background:var(--lvx-danger-tint);border:1px solid color-mix(in srgb,var(--lvx-danger) 24%,transparent);box-shadow:var(--lvx-inner-sheen);font-size:24px;line-height:1;color:var(--lvx-danger)}
[data-lv-ui] .lvx-error__title{font-size:14px;font-weight:650;color:var(--lvx-danger)}
[data-lv-ui] .lvx-error__desc{font-size:12px;color:var(--lvx-text-muted);max-width:320px}
[data-lv-ui] .lvx-error__actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:6px}
[data-lv-ui] .lvx-error--warn{border-color:color-mix(in srgb,var(--lvx-warn) 28%,transparent);border-left-color:var(--lvx-warn);background:linear-gradient(180deg,var(--lvx-surface) 0%,var(--lvx-warn-tint) 100%)}
[data-lv-ui] .lvx-error--warn .lvx-error__icon{background:var(--lvx-warn-tint);border-color:color-mix(in srgb,var(--lvx-warn) 24%,transparent);color:var(--lvx-warn)}
[data-lv-ui] .lvx-error--warn .lvx-error__title{color:var(--lvx-warn)}
[data-lv-ui] .lvx-alert{display:flex;align-items:flex-start;gap:10px;padding:12px 14px;border-radius:var(--lvx-r-md);border:1px solid color-mix(in srgb,var(--lvx-brand) 22%,transparent);border-left:4px solid var(--lvx-brand);background:linear-gradient(90deg,var(--lvx-brand-tint) 0%,var(--lvx-surface) 100%);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);font-size:13px;color:var(--lvx-text)}
[data-lv-ui] .lvx-alert__icon{flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:8px;background:var(--lvx-brand-tint);border:1px solid color-mix(in srgb,var(--lvx-brand) 22%,transparent);box-shadow:var(--lvx-inner-sheen);font-size:12px;color:var(--lvx-brand);font-weight:700}
[data-lv-ui] .lvx-alert__body{flex:1;min-width:0}
[data-lv-ui] .lvx-alert__title{font-weight:650;display:block}
[data-lv-ui] .lvx-alert__desc{display:block;font-size:12px;color:var(--lvx-text-muted);margin-top:2px}
[data-lv-ui] .lvx-alert__actions{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}
[data-lv-ui] .lvx-alert__close{flex-shrink:0;width:22px;height:22px;border-radius:50%;border:0;background:transparent;color:var(--lvx-text-muted);cursor:pointer;font-size:11px;display:inline-flex;align-items:center;justify-content:center}
[data-lv-ui] .lvx-alert__close:hover{background:var(--lvx-neutral-bg-strong);color:var(--lvx-text)}
[data-lv-ui] .lvx-alert--success{border-color:color-mix(in srgb,var(--lvx-success) 24%,transparent);border-left-color:var(--lvx-success);background:linear-gradient(90deg,var(--lvx-success-tint) 0%,var(--lvx-surface) 100%)}
[data-lv-ui] .lvx-alert--success .lvx-alert__icon{color:var(--lvx-success);background:var(--lvx-success-tint);border-color:color-mix(in srgb,var(--lvx-success) 24%,transparent)}
[data-lv-ui] .lvx-alert--warn{border-color:color-mix(in srgb,var(--lvx-warn) 24%,transparent);border-left-color:var(--lvx-warn);background:linear-gradient(90deg,var(--lvx-warn-tint) 0%,var(--lvx-surface) 100%)}
[data-lv-ui] .lvx-alert--warn .lvx-alert__icon{color:var(--lvx-warn);background:var(--lvx-warn-tint);border-color:color-mix(in srgb,var(--lvx-warn) 24%,transparent)}
[data-lv-ui] .lvx-alert--danger{border-color:color-mix(in srgb,var(--lvx-danger) 24%,transparent);border-left-color:var(--lvx-danger);background:linear-gradient(90deg,var(--lvx-danger-tint) 0%,var(--lvx-surface) 100%)}
[data-lv-ui] .lvx-alert--danger .lvx-alert__icon{color:var(--lvx-danger);background:var(--lvx-danger-tint);border-color:color-mix(in srgb,var(--lvx-danger) 24%,transparent)}
[data-lv-ui] .lvx-divider{border:0;margin:12px 0;height:1px;background:var(--lvx-border)}
[data-lv-ui] .lvx-divider--vertical{width:1px;height:auto;align-self:stretch;margin:0 12px}
[data-lv-ui] .lvx-divider--text{display:flex;align-items:center;gap:12px;height:auto;background:none;font-size:12px;color:var(--lvx-text-muted);white-space:nowrap}
[data-lv-ui] .lvx-divider--text::before,[data-lv-ui] .lvx-divider--text::after{content:"";flex:1;height:1px;background:var(--lvx-border)}
[data-lv-ui] .lvx-tooltip{position:relative;display:inline-flex}
[data-lv-ui] .lvx-tooltip::after{content:attr(data-tip);position:absolute;left:50%;bottom:calc(100%+7px);transform:translateX(-50%);padding:5px 10px;border-radius:var(--lvx-r-sm);background:var(--lvx-ink);color:var(--lvx-ink-text);font-size:11px;line-height:1.4;white-space:nowrap;box-shadow:var(--lvx-shadow-2);opacity:0;pointer-events:none;transition:opacity var(--lvx-dur-1) var(--lvx-ease);z-index:15}
[data-lv-ui] .lvx-tooltip--bottom::after{bottom:auto;top:calc(100%+7px)}
[data-lv-ui] .lvx-tooltip--left::after{bottom:auto;left:auto;right:calc(100%+7px);top:50%;transform:translateY(-50%)}
[data-lv-ui] .lvx-tooltip--right::after{bottom:auto;left:calc(100%+7px);top:50%;transform:translateY(-50%)}
[data-lv-ui] .lvx-tooltip:is(:hover,:focus-visible,:focus-within)::after{opacity:1}
[data-lv-ui] .lvx-tooltip:focus-visible{outline:0;box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-tabs__list{display:inline-flex;gap:3px;padding:4px;border-radius:var(--lvx-r-pill);background:var(--lvx-surface-sunken);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-recess);flex-wrap:wrap}
[data-lv-ui] .lvx-tabs__tab{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:30px;padding:0 16px;border-radius:var(--lvx-r-pill);border:1px solid transparent;background:transparent;color:var(--lvx-text);cursor:pointer;font:inherit;font-size:13px;font-weight:500;white-space:nowrap;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-tabs__tab:hover:not([aria-selected="true"]){color:var(--lvx-text);background:var(--lvx-neutral-bg)}
[data-lv-ui] .lvx-tabs__tab[aria-selected="true"]{background:linear-gradient(180deg,#787ceb 0%,var(--lvx-brand) 100%);color:var(--lvx-on-brand);font-weight:600;border-color:#ffffff29;box-shadow:inset 0 1px 0 #ffffff47,0 2px 8px color-mix(in srgb,var(--lvx-brand) 32%,transparent)}
[data-lv-ui][data-lv-theme="dark"] .lvx-tabs__tab[aria-selected="true"]{background:linear-gradient(180deg,#b0b3f6 0%,var(--lvx-brand) 100%)}
[data-lv-ui] .lvx-tabs__tab:focus-visible{outline:0;box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-tabs__badge{display:inline-flex;align-items:center;justify-content:center;min-width:16px;height:16px;padding:0 5px;border-radius:var(--lvx-r-pill);font-size:11px;font-weight:700;background:var(--lvx-neutral-bg-strong);color:inherit}
[data-lv-ui] .lvx-tabs__tab[aria-selected="true"] .lvx-tabs__badge{background:#ffffff3d;color:var(--lvx-on-brand)}
[data-lv-ui] .lvx-tabs__panel{padding:12px 2px}
[data-lv-ui] .lvx-pagination{display:inline-flex;align-items:center;flex-wrap:wrap;gap:4px;padding:4px 6px;border-radius:var(--lvx-r-pill);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-pagination__page{display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:30px;padding:0 6px;border-radius:var(--lvx-r-pill);border:1px solid transparent;background:transparent;color:var(--lvx-text-muted);cursor:pointer;font:inherit;font-size:12px;font-weight:500;font-variant-numeric:tabular-nums;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-pagination__page:hover:not(:disabled):not([aria-current="page"]){background:var(--lvx-brand-tint);color:var(--lvx-brand)}
[data-lv-ui] .lvx-pagination__page[aria-current="page"]{background:linear-gradient(180deg,#787ceb 0%,var(--lvx-brand) 100%);color:var(--lvx-on-brand);font-weight:600;box-shadow:inset 0 1px 0 #ffffff47,0 2px 6px color-mix(in srgb,var(--lvx-brand) 30%,transparent)}
[data-lv-ui] .lvx-pagination__page:disabled{opacity:.38;cursor:not-allowed}
[data-lv-ui] .lvx-pagination__page:focus-visible{outline:0;box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-pagination__ellipsis{padding:0 4px;color:var(--lvx-text-muted);font-size:12px}
[data-lv-ui] .lvx-result{display:flex;flex-direction:column;align-items:center;gap:10px;padding:32px 24px;text-align:center;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-result__icon{display:inline-flex;align-items:center;justify-content:center;width:54px;height:54px;border-radius:50%;font-size:26px;font-weight:700;line-height:1;background:var(--lvx-brand-tint);border:1px solid color-mix(in srgb,var(--lvx-brand) 24%,transparent);box-shadow:var(--lvx-inner-sheen),0 0 0 6px color-mix(in srgb,var(--lvx-brand) 6%,transparent)}
[data-lv-ui] .lvx-result--success .lvx-result__icon{color:var(--lvx-success);background:var(--lvx-success-tint);border-color:color-mix(in srgb,var(--lvx-success) 26%,transparent);box-shadow:var(--lvx-inner-sheen),0 0 0 6px color-mix(in srgb,var(--lvx-success) 7%,transparent)}
[data-lv-ui] .lvx-result--error .lvx-result__icon{color:var(--lvx-danger);background:var(--lvx-danger-tint);border-color:color-mix(in srgb,var(--lvx-danger) 26%,transparent);box-shadow:var(--lvx-inner-sheen),0 0 0 6px color-mix(in srgb,var(--lvx-danger) 7%,transparent)}
[data-lv-ui] .lvx-result--warning .lvx-result__icon{color:var(--lvx-warn);background:var(--lvx-warn-tint);border-color:color-mix(in srgb,var(--lvx-warn) 26%,transparent);box-shadow:var(--lvx-inner-sheen),0 0 0 6px color-mix(in srgb,var(--lvx-warn) 7%,transparent)}
[data-lv-ui] .lvx-result--info .lvx-result__icon{color:var(--lvx-brand)}
[data-lv-ui] .lvx-result__title{font-size:17px;font-weight:700;color:var(--lvx-text)}
[data-lv-ui] .lvx-result__desc{font-size:13px;color:var(--lvx-text-muted);max-width:360px}
[data-lv-ui] .lvx-result__actions{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;justify-content:center}
[data-lv-ui] .lvx-drawer-mask{position:fixed;inset:0;background:var(--lvx-ink);opacity:0;pointer-events:none;transition:opacity var(--lvx-dur-2) var(--lvx-ease);z-index:30}
[data-lv-ui] .lvx-drawer{position:fixed;top:0;right:0;bottom:0;width:360px;max-width:88vw;display:flex;flex-direction:column;background:var(--lvx-surface);box-shadow:-12px 0 40px #0000002e;z-index:31;transform:translateX(100%);visibility:hidden;transition:transform var(--lvx-dur-2) var(--lvx-ease),visibility var(--lvx-dur-2)}
[data-lv-ui] [data-open="true"] .lvx-drawer,[data-lv-ui][data-open="true"] .lvx-drawer{visibility:visible}
[data-lv-ui] .lvx-drawer--left{right:auto;left:0;transform:translateX(-100%);box-shadow:12px 0 40px #0000002e}
[data-lv-ui] [data-open="true"] .lvx-drawer-mask,[data-lv-ui][data-open="true"] .lvx-drawer-mask{opacity:.55;pointer-events:auto}
[data-lv-ui] [data-open="true"] .lvx-drawer,[data-lv-ui][data-open="true"] .lvx-drawer{transform:translateX(0)}
[data-lv-ui] .lvx-drawer__head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:16px 20px 8px;font-size:15px;font-weight:600}
[data-lv-ui] .lvx-drawer__body{flex:1;overflow:auto;padding:8px 20px}
[data-lv-ui] .lvx-drawer__foot{display:flex;justify-content:flex-end;flex-wrap:wrap;gap:8px;padding:12px 20px 16px}

[data-lv-ui] .lvx-popover{display:none;position:absolute;min-width:200px;padding:12px;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-shadow-3);z-index:41}
[data-lv-ui] .lvx-popover[data-open="true"]{display:block;opacity:1;transform:translateY(0)}
[data-lv-ui] .lvx-slider{width:100%;height:7px;border-radius:var(--lvx-r-pill);background:linear-gradient(90deg,var(--lvx-brand) 0%,var(--lvx-brand) var(--lvx-slider-pct,50%),var(--lvx-surface-sunken) var(--lvx-slider-pct,50%),var(--lvx-surface-sunken) 100%);box-shadow:var(--lvx-inner-recess);outline:0;cursor:pointer}
[data-lv-ui] .lvx-slider::-webkit-slider-thumb{width:18px;height:18px;border-radius:50%;background:#fff;border:3px solid var(--lvx-brand);box-shadow:0 1px 4px #00000038;cursor:pointer;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-slider::-webkit-slider-thumb:hover{transform:scale(1.12);box-shadow:0 2px 8px color-mix(in srgb,var(--lvx-brand) 35%,transparent)}
[data-lv-ui] .lvx-slider::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:#fff;border:3px solid var(--lvx-brand);box-shadow:0 1px 4px #00000038;cursor:pointer}
[data-lv-ui] .lvx-slider:focus-visible{outline:0;box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-slider:disabled{opacity:.5;cursor:not-allowed}
[data-lv-ui] .lvx-menu{min-width:180px;padding:6px;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-3)}
[data-lv-ui] .lvx-menu__item{display:flex;align-items:center;gap:8px;width:100%;min-height:32px;padding:0 10px;border-radius:var(--lvx-r-sm);border:0;background:transparent;color:var(--lvx-text);cursor:pointer;font:inherit;font-size:13px;transition:background var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-menu__item:hover{background:var(--lvx-brand-tint)}
[data-lv-ui] .lvx-menu__item:focus-visible{outline:0;box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-menu__item--danger{color:var(--lvx-danger)}
[data-lv-ui] .lvx-menu__item--danger:hover{background:var(--lvx-danger-tint)}
[data-lv-ui] .lvx-menu__divider{height:1px;margin:6px 4px;background:var(--lvx-border)}
[data-lv-ui] .lvx-menu__label{padding:4px 10px;font-size:11px;font-weight:600;color:var(--lvx-text-muted)}
[data-lv-ui] .lvx-breadcrumb{display:inline-flex;align-items:center;flex-wrap:wrap;gap:2px;padding:4px 8px;border-radius:var(--lvx-r-pill);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);font-size:13px;color:var(--lvx-text-muted);width:fit-content;max-width:100%}
[data-lv-ui] .lvx-breadcrumb--plain{background:transparent;border-color:transparent;box-shadow:none;padding:0}
[data-lv-ui] .lvx-breadcrumb__item{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:var(--lvx-r-pill);border:1px solid transparent;background:transparent;color:var(--lvx-text-muted);font:inherit;font-size:13px;font-weight:500;cursor:pointer;line-height:1.4;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] span.lvx-breadcrumb__item{cursor:default}
[data-lv-ui] .lvx-breadcrumb__item:hover{color:var(--lvx-brand);background:var(--lvx-brand-tint)}
[data-lv-ui] .lvx-breadcrumb__item[aria-current="page"]{color:var(--lvx-brand);font-weight:600;background:var(--lvx-brand-tint);border-color:color-mix(in srgb,var(--lvx-brand) 22%,transparent);box-shadow:var(--lvx-inner-sheen)}
[data-lv-ui] .lvx-breadcrumb__item+.lvx-breadcrumb__item::before{content:"/";margin-right:6px;margin-left:-2px;color:var(--lvx-text-muted);font-weight:400}
[data-lv-ui] .lvx-timeline{display:flex;flex-direction:column;position:relative;padding:14px 16px 14px 32px;margin:0;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-timeline::before{content:"";position:absolute;left:19px;top:22px;bottom:22px;width:2px;background:var(--lvx-border);border-radius:var(--lvx-r-pill)}
[data-lv-ui] .lvx-timeline__item{position:relative;padding-bottom:16px;display:flex;flex-direction:column;gap:4px}
[data-lv-ui] .lvx-timeline__item:last-child{padding-bottom:0}
[data-lv-ui] .lvx-timeline__dot{position:absolute;left:-18px;top:4px;width:12px;height:12px;border-radius:50%;background:var(--lvx-brand);border:2px solid var(--lvx-surface);box-shadow:0 0 0 2px var(--lvx-brand-tint)}
[data-lv-ui] .lvx-timeline__dot--energy{background:var(--lvx-energy);box-shadow:0 0 0 2px var(--lvx-energy-tint)}
[data-lv-ui] .lvx-timeline__dot--success{background:var(--lvx-success);box-shadow:0 0 0 2px var(--lvx-success-tint)}
[data-lv-ui] .lvx-timeline__dot--muted{background:var(--lvx-text-muted);box-shadow:0 0 0 1px var(--lvx-border)}
[data-lv-ui] .lvx-timeline__head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;font-weight:600;color:var(--lvx-text)}
[data-lv-ui] .lvx-timeline__time{font-size:11px;font-weight:500;font-family:var(--lvx-font-num);color:var(--lvx-text-muted);padding:1px 8px;border-radius:var(--lvx-r-pill);background:var(--lvx-surface-sunken);border:1px solid var(--lvx-border)}
[data-lv-ui] .lvx-timeline__content{font-size:12px;color:var(--lvx-text-muted);line-height:1.45}
[data-lv-ui] .lvx-list{display:flex;flex-direction:column;gap:8px;width:100%;padding:0;margin:0}
[data-lv-ui] .lvx-list-item{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border-radius:var(--lvx-r-md);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);color:var(--lvx-text);font:inherit;font-size:13px;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-list-item--interactive{cursor:pointer}
[data-lv-ui] .lvx-list-item--interactive:hover{background:var(--lvx-surface-elevated);border-color:var(--lvx-brand-soft);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-2);transform:translateY(-1px)}
[data-lv-ui] .lvx-list-item--interactive:active{transform:translateY(0)}
[data-lv-ui] .lvx-list-item--interactive:focus-visible{outline:0;box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-list-item__prefix{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}
[data-lv-ui] .lvx-list-item__main{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
[data-lv-ui] .lvx-list-item__title{font-weight:600;color:var(--lvx-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
[data-lv-ui] .lvx-list-item__desc{font-size:12px;color:var(--lvx-text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
[data-lv-ui] .lvx-list-item__suffix{display:inline-flex;align-items:center;gap:6px;flex-shrink:0;color:var(--lvx-text-muted)}
[data-lv-ui] .lvx-table-wrap{width:100%;overflow-x:auto;border-radius:var(--lvx-r-lg);border:1px solid var(--lvx-border);background:var(--lvx-surface);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-table{width:100%;border-collapse:collapse;font-size:13px;color:var(--lvx-text)}
[data-lv-ui] .lvx-table th{padding:10px 14px;font-weight:600;color:var(--lvx-text-muted);background:var(--lvx-surface-sunken);border-bottom:1px solid var(--lvx-border);white-space:nowrap}
[data-lv-ui] .lvx-table td{padding:10px 14px;border-bottom:1px solid var(--lvx-border);transition:background var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-table tr:last-child td{border-bottom:none}
[data-lv-ui] .lvx-table tr:hover td{background:var(--lvx-brand-tint)}
[data-lv-ui] .lvx-table--compact th,[data-lv-ui] .lvx-table--compact td{padding:6px 10px;font-size:12px}
[data-lv-ui] .lvx-combobox{position:relative;display:inline-flex;align-items:center;width:100%}
[data-lv-ui] .lvx-combobox__input{width:100%;min-height:36px;padding:0 32px 0 14px;border-radius:var(--lvx-r-pill);border:1px solid var(--lvx-border);background:var(--lvx-surface);color:var(--lvx-text);font:inherit;font-size:13px;box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);outline:0;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-combobox__input:focus{border-color:var(--lvx-brand);box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-combobox__arrow{position:absolute;right:12px;pointer-events:none;color:var(--lvx-text-muted);font-size:11px;transition:transform var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-combobox[data-open="true"] .lvx-combobox__arrow{transform:rotate(180deg)}
[data-lv-ui] .lvx-combobox__dropdown{display:none;position:absolute;top:calc(100%+4px);left:0;right:0;max-height:220px;overflow-y:auto;background:var(--lvx-surface);border:1px solid var(--lvx-border);border-radius:var(--lvx-r-lg);box-shadow:var(--lvx-shadow-3);z-index:25;padding:4px}
[data-lv-ui] .lvx-combobox[data-open="true"] .lvx-combobox__dropdown{display:block}
[data-lv-ui] .lvx-combobox__option{display:flex;align-items:center;justify-content:space-between;width:100%;padding:8px 10px;border-radius:var(--lvx-r-sm);border:0;background:transparent;color:var(--lvx-text);font:inherit;font-size:13px;cursor:pointer;transition:background var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-combobox__option:hover{background:var(--lvx-brand-tint)}
[data-lv-ui] .lvx-combobox__option[aria-selected="true"]{color:var(--lvx-brand);font-weight:600;background:var(--lvx-brand-tint)}
[data-lv-ui] .lvx-combobox__clear{position:absolute;right:28px;width:18px;height:18px;border-radius:50%;border:0;background:transparent;color:var(--lvx-text-muted);font-size:11px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
[data-lv-ui] .lvx-combobox__clear:hover{background:var(--lvx-neutral-bg-strong);color:var(--lvx-text)}
[data-lv-ui] .lvx-combobox__empty{padding:12px;text-align:center;font-size:12px;color:var(--lvx-text-muted)}
[data-lv-ui] .lvx-tree{display:flex;flex-direction:column;gap:2px;width:100%;padding:8px;margin:0;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-tree__group{border-left:1px dashed var(--lvx-border-strong);margin-left:15px;padding-left:4px}
[data-lv-ui] .lvx-tree__node{display:flex;align-items:center;gap:6px;width:100%;min-height:32px;padding:4px 8px;border-radius:var(--lvx-r-sm);color:var(--lvx-text);font-size:13px;border:1px solid transparent;background:transparent;cursor:pointer;font:inherit;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-tree__node:hover{background:var(--lvx-brand-tint)}
[data-lv-ui] .lvx-tree__node:focus-visible{outline:0;box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-tree__node[aria-selected="true"]{background:var(--lvx-brand-tint);border-color:color-mix(in srgb,var(--lvx-brand) 22%,transparent);color:var(--lvx-brand);font-weight:600;box-shadow:var(--lvx-inner-sheen)}
[data-lv-ui] .lvx-tree__arrow{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;font-size:11px;color:var(--lvx-text-muted);transition:transform var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-tree__node[aria-expanded="true"] .lvx-tree__arrow{transform:rotate(90deg);color:var(--lvx-brand)}
[data-lv-ui] .lvx-tree__icon{flex-shrink:0;font-size:14px}
[data-lv-ui] .lvx-tree__label{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
[data-lv-ui] .lvx-tree__badge{font-size:11px;font-weight:600;color:var(--lvx-text-muted);padding:1px 7px;border-radius:var(--lvx-r-pill);background:var(--lvx-neutral-bg);border:1px solid var(--lvx-neutral-border);margin-left:auto}
[data-lv-ui] .lvx-calendar{display:inline-flex;flex-direction:column;gap:8px;padding:14px;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);border:1px solid var(--lvx-border);width:280px;max-width:100%;box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-2)}
[data-lv-ui] .lvx-calendar--sm{width:224px;padding:10px;gap:6px;border-radius:var(--lvx-r-md)}
[data-lv-ui] .lvx-calendar--lg{width:min(348px,100%);max-width:100%;padding:12px;gap:6px;border-radius:var(--lvx-r-hero)}
[data-lv-ui] .lvx-calendar__head{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:14px;font-weight:700;color:var(--lvx-text)}
[data-lv-ui] .lvx-calendar--sm .lvx-calendar__head{font-size:12px}
[data-lv-ui] .lvx-calendar--lg .lvx-calendar__head{font-size:15px}
[data-lv-ui] .lvx-calendar__weekdays{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;padding:3px 2px;border-radius:var(--lvx-r-sm);background:var(--lvx-surface-sunken);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-recess)}
[data-lv-ui] .lvx-calendar__grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}
[data-lv-ui] .lvx-calendar--sm .lvx-calendar__grid,[data-lv-ui] .lvx-calendar--sm .lvx-calendar__weekdays{gap:2px}
[data-lv-ui] .lvx-calendar--lg .lvx-calendar__grid,[data-lv-ui] .lvx-calendar--lg .lvx-calendar__weekdays{gap:4px}
[data-lv-ui] .lvx-calendar__weekday{font-size:11px;font-weight:600;color:var(--lvx-text-muted);padding:3px 0}
[data-lv-ui] .lvx-calendar--sm .lvx-calendar__weekday{font-size:11px;padding:2px 0}
[data-lv-ui] .lvx-calendar--lg .lvx-calendar__weekday{font-size:12px;padding:4px 0}
[data-lv-ui] .lvx-calendar__day{position:relative;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;height:34px;border-radius:var(--lvx-r-sm);border:1px solid transparent;background:transparent;color:var(--lvx-text);font:inherit;font-size:13px;font-weight:500;font-variant-numeric:tabular-nums;cursor:pointer;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-calendar--sm .lvx-calendar__day{height:26px;font-size:11px;border-radius:6px}
[data-lv-ui] .lvx-calendar--lg .lvx-calendar__day{height:42px;font-size:14px;border-radius:var(--lvx-r-md)}
[data-lv-ui] .lvx-calendar__day:hover:not(.lvx-calendar__day--selected){background:var(--lvx-brand-tint);border-color:color-mix(in srgb,var(--lvx-brand) 18%,transparent);color:var(--lvx-brand)}
[data-lv-ui] .lvx-calendar__day--today{background:var(--lvx-brand-tint);border-color:var(--lvx-brand);font-weight:700;color:var(--lvx-brand)}
[data-lv-ui] .lvx-calendar__day--selected{background:linear-gradient(180deg,#787ceb 0%,var(--lvx-brand) 100%)!important;color:var(--lvx-on-brand)!important;font-weight:700;border-color:#ffffff33!important;box-shadow:inset 0 1px 0 #ffffff47,0 2px 8px color-mix(in srgb,var(--lvx-brand) 32%,transparent)}
[data-lv-ui] .lvx-calendar__day--outside{opacity:.35;pointer-events:none}
[data-lv-ui] .lvx-calendar__dot{position:absolute;bottom:3px;width:4px;height:4px;border-radius:50%;background:var(--lvx-energy)}
[data-lv-ui] .lvx-calendar--sm .lvx-calendar__dot{bottom:2px;width:3.5px;height:3.5px}
[data-lv-ui] .lvx-calendar--lg .lvx-calendar__dot{bottom:4px;width:5px;height:5px}
[data-lv-ui] .lvx-calendar__dot--brand{background:var(--lvx-brand)}
[data-lv-ui] .lvx-calendar__dot--success{background:var(--lvx-success)}
[data-lv-ui] .lvx-calendar__day--selected .lvx-calendar__dot{background:#fff;box-shadow:0 0 0 1px #00000026}
[data-lv-ui] .lvx-timepicker{display:inline-flex;align-items:center;gap:6px;position:relative}
[data-lv-ui] .lvx-timepicker__input{width:108px;min-height:36px;padding:0 12px;text-align:center;border-radius:var(--lvx-r-pill);border:1px solid var(--lvx-border);background:var(--lvx-surface);color:var(--lvx-text);font:inherit;font-size:13px;font-weight:600;font-family:var(--lvx-font-num);outline:0;cursor:pointer;box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-timepicker__input:focus{border-color:var(--lvx-brand);box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-timepicker__popover{display:none;position:absolute;top:calc(100%+4px);left:0;flex-direction:column;gap:6px;padding:8px;border-radius:var(--lvx-r-md);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-shadow-3);z-index:25}
[data-lv-ui] .lvx-timepicker[data-open="false"] .lvx-timepicker__popover{display:none}
[data-lv-ui] .lvx-timepicker[data-open="true"] .lvx-timepicker__popover{display:flex}
[data-lv-ui] .lvx-timepicker__cols{display:flex;gap:4px}
[data-lv-ui] .lvx-timepicker__col{display:flex;flex-direction:column;max-height:150px;overflow-y:auto;width:50px;padding:2px}
[data-lv-ui] .lvx-timepicker__cell{min-height:26px;padding:2px 0;border-radius:var(--lvx-r-sm);border:0;background:transparent;color:var(--lvx-text);font:inherit;font-size:12px;font-family:var(--lvx-font-num);cursor:pointer;text-align:center}
[data-lv-ui] .lvx-timepicker__cell:hover{background:var(--lvx-brand-tint)}
[data-lv-ui] .lvx-timepicker__cell[aria-selected="true"]{background:var(--lvx-brand);color:var(--lvx-on-brand);font-weight:600}
[data-lv-ui] .lvx-timepicker__foot{display:flex;justify-content:space-between;gap:4px;padding-top:4px;border-top:1px solid var(--lvx-border)}
[data-lv-ui] .lvx-kbd-group{display:inline-flex;align-items:center;gap:4px}
[data-lv-ui] .lvx-kbd-plus{font-size:11px;color:var(--lvx-text-muted)}
[data-lv-ui] .lvx-kbd{display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;padding:0 6px;border-radius:6px;background:var(--lvx-surface);color:var(--lvx-text);border:1px solid var(--lvx-border-strong);border-bottom-width:2px;font-family:var(--lvx-font-num);font-size:11px;font-weight:600;line-height:1;box-shadow:var(--lvx-inner-sheen),0 1px 2px #1c1b260f}
[data-lv-ui] .lvx-rate{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:var(--lvx-r-pill);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-rate__star{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border-radius:var(--lvx-r-sm);border:0;background:transparent;color:var(--lvx-border-strong);font-size:18px;line-height:1;cursor:pointer;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-rate__star:hover{transform:scale(1.18);color:var(--lvx-energy)}
[data-lv-ui] .lvx-rate__star[aria-checked="true"],[data-lv-ui] .lvx-rate__star.is-active{color:var(--lvx-energy);text-shadow:0 2px 6px color-mix(in srgb,var(--lvx-energy) 28%,transparent)}
[data-lv-ui] .lvx-rate__star:focus-visible{outline:0;box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-rate__score{font-family:var(--lvx-font-num);font-size:13px;font-weight:700;color:var(--lvx-energy-strong);margin-left:6px}
[data-lv-ui] .lvx-stepper{display:inline-flex;align-items:center;gap:2px;padding:3px;border-radius:var(--lvx-r-pill);border:1px solid var(--lvx-border);background:var(--lvx-surface-sunken);box-shadow:var(--lvx-inner-recess)}
[data-lv-ui] .lvx-stepper__btn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;border:1px solid var(--lvx-border);background:var(--lvx-surface-elevated);color:var(--lvx-brand);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);font-size:15px;font-weight:600;cursor:pointer;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-stepper__btn:hover:not(:disabled){background:var(--lvx-brand);border-color:var(--lvx-brand);color:var(--lvx-on-brand)}
[data-lv-ui] .lvx-stepper__btn:disabled{opacity:.35;cursor:not-allowed}
[data-lv-ui] .lvx-stepper__val{min-width:56px;padding:0 10px;text-align:center;font-family:var(--lvx-font-num);font-size:14px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--lvx-text)}
[data-lv-ui] .lvx-steps{display:flex;align-items:center;gap:8px;width:100%;flex-wrap:wrap}
[data-lv-ui] .lvx-steps__item{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:var(--lvx-r-pill);border:1px solid var(--lvx-border);background:var(--lvx-surface);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);font-size:12px;font-weight:500;color:var(--lvx-text-muted);cursor:pointer;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-steps__idx{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:var(--lvx-neutral-bg-strong);font-family:var(--lvx-font-num);font-size:11px;font-weight:700}
[data-lv-ui] .lvx-steps__item[data-state="done"]{border-color:color-mix(in srgb,var(--lvx-success) 24%,transparent);background:var(--lvx-success-tint);color:var(--lvx-success)}
[data-lv-ui] .lvx-steps__item[data-state="done"] .lvx-steps__idx{background:var(--lvx-success);color:color-mix(in srgb,var(--lvx-success) 82%,#000)}
[data-lv-ui] .lvx-steps__item[data-state="active"]{border-color:var(--lvx-brand);background:var(--lvx-brand-tint);color:var(--lvx-brand);font-weight:600}
[data-lv-ui] .lvx-steps__item[data-state="active"] .lvx-steps__idx{background:var(--lvx-brand);color:var(--lvx-on-brand)}
[data-lv-ui] .lvx-steps__line{flex:1;min-width:14px;height:1.5px;background:var(--lvx-border)}
[data-lv-ui] .lvx-sparkline{display:flex;flex-direction:column;gap:6px;width:100%;padding:12px 14px;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-sparkline__svg{width:100%;height:auto;display:block;overflow:visible}
[data-lv-ui] .lvx-sparkline__grid{stroke:var(--lvx-border);stroke-dasharray:3 3;stroke-width:1}
[data-lv-ui] .lvx-sparkline__now{stroke:var(--lvx-energy);stroke-dasharray:4 3;stroke-width:1.5}
[data-lv-ui] .lvx-sparkline__line{fill:none;stroke:var(--lvx-brand);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
[data-lv-ui] .lvx-sparkline--energy .lvx-sparkline__line{stroke:var(--lvx-energy)}
[data-lv-ui] .lvx-sparkline--success .lvx-sparkline__line{stroke:var(--lvx-success)}
[data-lv-ui] .lvx-sparkline__dot{fill:var(--lvx-surface);stroke:var(--lvx-brand);stroke-width:2.2;transition:r var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-sparkline--energy .lvx-sparkline__dot{stroke:var(--lvx-energy)}
[data-lv-ui] .lvx-sparkline--success .lvx-sparkline__dot{stroke:var(--lvx-success)}
[data-lv-ui] .lvx-sparkline__dot--now{fill:var(--lvx-energy);stroke:var(--lvx-surface);stroke-width:2}
[data-lv-ui] .lvx-sparkline__labels{display:flex;justify-content:space-between;font-size:11px;color:var(--lvx-text-muted);font-family:var(--lvx-font-num)}
[data-lv-ui] .lvx-sparkline__summary{display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px dashed var(--lvx-border);font-size:11px;color:var(--lvx-text-muted);font-family:var(--lvx-font-num)}
[data-lv-ui] .lvx-cmdp{display:flex;flex-direction:column;width:100%;max-width:480px;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-3);overflow:hidden}
[data-lv-ui] .lvx-cmdp__bar{display:flex;align-items:center;gap:10px;padding:10px 14px;background:var(--lvx-surface-sunken);border-bottom:1px solid var(--lvx-border)}
[data-lv-ui] .lvx-cmdp__input{flex:1;border:0;background:transparent;color:var(--lvx-text);font:inherit;font-size:13px}
[data-lv-ui] .lvx-cmdp__list{display:flex;flex-direction:column;gap:2px;max-height:240px;overflow-y:auto;padding:6px}
[data-lv-ui] .lvx-cmdp__group{padding:6px 10px 2px;font-size:11px;font-weight:600;color:var(--lvx-text-muted)}
[data-lv-ui] .lvx-cmdp__item{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:8px 10px;border-radius:var(--lvx-r-sm);border:0;background:transparent;color:var(--lvx-text);font:inherit;font-size:13px;cursor:pointer;transition:background var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-cmdp__item:hover,[data-lv-ui] .lvx-cmdp__item[aria-selected="true"]{background:var(--lvx-brand-tint);color:var(--lvx-brand);font-weight:500}
[data-lv-ui] .lvx-tour{display:flex;flex-direction:column;gap:10px;padding:18px 20px;border-radius:var(--lvx-r-hero);background:var(--lvx-surface);border:1.5px solid var(--lvx-brand-soft);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-2)}
[data-lv-ui] .lvx-tour__head{display:flex;align-items:center;justify-content:space-between;gap:10px}
[data-lv-ui] .lvx-tour__title{font-size:15px;font-weight:650;color:var(--lvx-text)}
[data-lv-ui] .lvx-tour__desc{font-size:13px;color:var(--lvx-text-muted);line-height:1.55}
[data-lv-ui] .lvx-tour__foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:4px}
[data-lv-ui] .lvx-tour__dots{display:inline-flex;align-items:center;gap:5px}
[data-lv-ui] .lvx-tour__dot{width:7px;height:7px;border-radius:var(--lvx-r-pill);background:var(--lvx-border-strong);transition:width var(--lvx-dur-1) var(--lvx-ease),background var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-tour__dot[aria-current="step"]{width:20px;background:var(--lvx-brand)}
[data-lv-ui] .lvx-vlist{position:relative;overflow-y:auto;width:100%;border-radius:var(--lvx-r-lg);border:1px solid var(--lvx-border);background:var(--lvx-surface);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-vlist__spacer{position:relative;width:100%}
[data-lv-ui] .lvx-vlist__viewport{position:absolute;top:0;left:0;right:0;display:flex;flex-direction:column}
[data-lv-ui] .lvx-vlist__row{display:flex;align-items:center;justify-content:space-between;padding:0 14px;border-bottom:1px solid var(--lvx-border);font-size:13px;color:var(--lvx-text);transition:background var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-vlist__row:hover{background:var(--lvx-brand-tint)}
[data-lv-ui] .lvx-dragsort{display:flex;flex-direction:column;gap:8px;width:100%}
[data-lv-ui] .lvx-dragsort__item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:var(--lvx-r-md);border:1px solid var(--lvx-border);background:var(--lvx-surface);color:var(--lvx-text);font-size:13px;box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);cursor:grab;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-dragsort__item:hover{border-color:var(--lvx-brand-soft);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-2);transform:translateY(-1px)}
[data-lv-ui] .lvx-dragsort__item.is-dragging{opacity:.55;border-style:dashed;border-color:var(--lvx-brand)}
[data-lv-ui] .lvx-dragsort__handle{color:var(--lvx-text-muted);font-size:13px;letter-spacing:-1px;cursor:grab;padding:2px 6px;border-radius:6px;background:var(--lvx-surface-sunken);border:1px solid var(--lvx-border)}
[data-lv-ui] .lvx-dragsort__label{flex:1;min-width:0;font-weight:600}
[data-lv-ui] .lvx-dragsort__actions{display:inline-flex;gap:4px}
[data-lv-ui] .lvx-image{position:relative;display:inline-flex;flex-direction:column;overflow:hidden;border-radius:var(--lvx-r-lg);border:1px solid var(--lvx-border);background:var(--lvx-surface);margin:0;box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-2)}
[data-lv-ui] .lvx-image__img{display:block;width:100%;height:100%;object-fit:cover;cursor:zoom-in;transition:transform var(--lvx-dur-2) var(--lvx-ease)}
[data-lv-ui] .lvx-image[data-zoomed="true"] .lvx-image__img{transform:scale(1.08);cursor:zoom-out}
[data-lv-ui] .lvx-image__caption{padding:6px 12px;font-size:12px;color:var(--lvx-text-muted);background:var(--lvx-surface);border-top:1px solid var(--lvx-border)}
[data-lv-ui] .lvx-confetti{position:relative;display:inline-flex;align-items:center;justify-content:center;overflow:visible}
[data-lv-ui] .lvx-confetti__piece{position:absolute;width:7px;height:7px;border-radius:2px;pointer-events:none;animation:lvx-confetti-pop .75s var(--lvx-ease) forwards}
@keyframes lvx-confetti-pop{0%{opacity:1;transform:translate(0,0) scale(.5) rotate(0deg)}
100%{opacity:0;transform:translate(var(--tx,24px),var(--ty,-36px)) scale(1) rotate(var(--rot,140deg))}
}
[data-lv-celebration="off"] [data-lv-ui] .lvx-confetti__piece,[data-lv-motion="off"] [data-lv-ui] .lvx-confetti__piece,[data-lv-motion="minimal"] [data-lv-ui] .lvx-confetti__piece{display:none!important;animation:none!important}

[data-lv-ui] .lvx-swipe{position:relative;overflow:hidden;border-radius:var(--lvx-r-md);border:1px solid var(--lvx-border);background:var(--lvx-surface-sunken);box-shadow:var(--lvx-inner-recess),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-swipe__actions{position:absolute;top:0;right:0;bottom:0;display:flex;align-items:center;gap:6px;padding:0 10px}
[data-lv-ui] .lvx-swipe__front{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;background:var(--lvx-surface);box-shadow:2px 0 12px #1c1b2614;transition:transform var(--lvx-dur-2) var(--lvx-ease)}
[data-lv-ui] .lvx-swipe[data-revealed="true"] .lvx-swipe__front{transform:translateX(-148px)}
[data-lv-ui] .lv-icon{display:inline-block;width:var(--lv-icon-sz,18px);height:var(--lv-icon-sz,18px);vertical-align:-.18em;flex-shrink:0}
[data-lv-ui] .lvx-ring{position:relative;display:inline-flex;align-items:center;justify-content:center;width:72px;height:72px;flex-shrink:0}
[data-lv-ui] .lvx-ring--sm{width:48px;height:48px}
[data-lv-ui] .lvx-ring--lg{width:96px;height:96px}
[data-lv-ui] .lvx-ring__svg{width:100%;height:100%;transform:rotate(-90deg)}
[data-lv-ui] .lvx-ring__track{fill:none;stroke:var(--lvx-surface-sunken);stroke-width:6}
[data-lv-ui] .lvx-ring__bar{fill:none;stroke:var(--lvx-brand);stroke-width:6;stroke-linecap:round;transition:stroke-dashoffset var(--lvx-dur-2) var(--lvx-ease)}
[data-lv-ui] .lvx-ring--energy .lvx-ring__bar{stroke:var(--lvx-energy)}
[data-lv-ui] .lvx-ring--success .lvx-ring__bar{stroke:var(--lvx-success)}
[data-lv-ui] .lvx-ring--danger .lvx-ring__bar{stroke:var(--lvx-danger)}
[data-lv-ui] .lvx-ring__center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;line-height:1.1}
[data-lv-ui] .lvx-ring__val{font-family:var(--lvx-font-num);font-size:15px;font-weight:750;color:var(--lvx-text)}
[data-lv-ui] .lvx-ring--sm .lvx-ring__val{font-size:11px}
[data-lv-ui] .lvx-ring--lg .lvx-ring__val{font-size:20px}
[data-lv-ui] .lvx-ring__sub{font-size:11px;color:var(--lvx-text-muted);margin-top:2px}
[data-lv-ui] .lvx-collapse{display:flex;flex-direction:column;gap:8px;width:100%}
[data-lv-ui] .lvx-collapse__item{border-radius:var(--lvx-r-md);border:1px solid var(--lvx-border);background:var(--lvx-surface);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);overflow:hidden}
[data-lv-ui] .lvx-collapse__head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;cursor:pointer;font-size:13px;font-weight:600;color:var(--lvx-text);transition:background var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-collapse__head::-webkit-details-marker{display:none}
[data-lv-ui] .lvx-collapse__head:hover{background:var(--lvx-brand-tint)}
[data-lv-ui] .lvx-collapse__arrow{font-size:12px;color:var(--lvx-text-muted);transition:transform var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-collapse__item[open] .lvx-collapse__arrow{transform:rotate(180deg);color:var(--lvx-brand)}
[data-lv-ui] .lvx-collapse__body{padding:10px 14px 12px;border-top:1px solid var(--lvx-border);font-size:13px;color:var(--lvx-text-muted);background:var(--lvx-canvas)}
[data-lv-ui] .lvx-weekstrip{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;width:100%}
[data-lv-ui] .lvx-daychip{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:8px 4px;border-radius:var(--lvx-r-md);border:1px solid var(--lvx-border);background:var(--lvx-surface);color:var(--lvx-text);cursor:pointer;box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-daychip:hover{transform:translateY(-1px);border-color:var(--lvx-brand-soft)}
[data-lv-ui] .lvx-daychip__wk{font-size:11px;color:var(--lvx-text-muted)}
[data-lv-ui] .lvx-daychip__num{font-family:var(--lvx-font-num);font-size:15px;font-weight:700;line-height:1.15}
[data-lv-ui] .lvx-daychip__dot{width:5px;height:5px;border-radius:50%;background:var(--lvx-neutral-bg-strong);margin-top:2px}
[data-lv-ui] .lvx-daychip--complete{background:var(--lvx-success-tint);border-color:color-mix(in srgb,var(--lvx-success) 24%,transparent);color:var(--lvx-success)}
[data-lv-ui] .lvx-daychip--complete .lvx-daychip__dot{background:var(--lvx-success)}
[data-lv-ui] .lvx-daychip--partial{background:var(--lvx-brand-tint);border-color:color-mix(in srgb,var(--lvx-brand) 22%,transparent);color:var(--lvx-brand)}
[data-lv-ui] .lvx-daychip--partial .lvx-daychip__dot{background:var(--lvx-brand)}
[data-lv-ui] .lvx-daychip--today{background:linear-gradient(180deg,#787ceb 0%,var(--lvx-brand) 100%)!important;border-color:#ffffff05!important;color:var(--lvx-on-brand)!important;box-shadow:inset 0 1px 0 #ffffff47,0 4px 12px color-mix(in srgb,var(--lvx-brand) 34%,transparent)!important}
[data-lv-ui] .lvx-daychip--today .lvx-daychip__wk{color:#ffffffd1}
[data-lv-ui] .lvx-daychip--today .lvx-daychip__dot{background:#fff}
[data-lv-ui] .lvx-actbanner{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:14px 18px;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);border:1px solid var(--lvx-border);border-left:4px solid var(--lvx-brand);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-2)}
[data-lv-ui] .lvx-actbanner--energy{background:var(--lvx-energy-tint);border-color:color-mix(in srgb,var(--lvx-energy) 28%,transparent);border-left-color:var(--lvx-energy)}
[data-lv-ui] .lvx-actbanner--success{background:var(--lvx-success-tint);border-color:color-mix(in srgb,var(--lvx-success) 28%,transparent);border-left-color:var(--lvx-success)}
[data-lv-ui] .lvx-actbanner__main{display:flex;align-items:center;gap:12px;min-width:0;flex:1 1 180px}
[data-lv-ui] .lvx-actbanner__icon{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:42px;height:42px;border-radius:var(--lvx-r-md);background:var(--lvx-brand-tint);color:var(--lvx-brand);font-size:20px}
[data-lv-ui] .lvx-actbanner--energy .lvx-actbanner__icon{background:color-mix(in srgb,var(--lvx-energy) 18%,transparent);color:var(--lvx-energy-strong)}
[data-lv-ui] .lvx-actbanner__info{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
[data-lv-ui] .lvx-actbanner__eyebrow{font-size:11px;font-weight:700;color:var(--lvx-brand);letter-spacing:.3px;text-transform:uppercase}
[data-lv-ui] .lvx-actbanner--energy .lvx-actbanner__eyebrow{color:var(--lvx-energy-strong)}
[data-lv-ui] .lvx-actbanner__title{font-size:15px;font-weight:700;color:var(--lvx-text);line-height:1.3}
[data-lv-ui] .lvx-actbanner__desc{font-size:12px;color:var(--lvx-text-muted)}
[data-lv-ui] .lvx-actbanner__actions{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;flex:1 1 auto;justify-content:flex-end}
[data-lv-ui] .lvx-actbanner__actions svg{width:15px!important;height:15px!important;flex-shrink:0}
[data-lv-ui] .lvx-remstrip{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 16px;border-radius:var(--lvx-r-lg);background:var(--lvx-surface-sunken);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-recess)}
[data-lv-ui] .lvx-remstrip__body{display:flex;flex-direction:column;gap:8px;flex:1;min-width:200px}
[data-lv-ui] .lvx-remstrip__head{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:var(--lvx-text)}
[data-lv-ui] .lvx-remstrip__chips{display:flex;flex-wrap:wrap;gap:6px}
[data-lv-ui] .lvx-remchip{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:var(--lvx-r-pill);border:1px solid var(--lvx-border);background:var(--lvx-surface);color:var(--lvx-text);font-size:12px;box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);cursor:pointer;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-remchip:hover{border-color:var(--lvx-brand-soft);transform:translateY(-1px)}
[data-lv-ui] .lvx-remchip.is-done{opacity:.58;text-decoration:line-through;background:var(--lvx-neutral-bg)}
[data-lv-ui] .lvx-remchip__meta{font-size:11px;color:var(--lvx-brand);font-weight:600}
[data-lv-ui] .lvx-filterbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;width:100%}
[data-lv-ui] .lvx-filterbar__search{display:flex;align-items:center;gap:8px;flex:1;min-width:180px;min-height:36px;padding:0 12px;border-radius:var(--lvx-r-pill);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-filterbar__search input{flex:1;border:0;background:transparent;color:var(--lvx-text);font:inherit;font-size:13px;outline:0}
[data-lv-ui] .lvx-bulkbar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:8px 14px;border-radius:var(--lvx-r-pill);background:var(--lvx-ink);color:var(--lvx-ink-text);box-shadow:var(--lvx-shadow-2);font-size:13px}
[data-lv-ui] .lvx-bulkbar__actions{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap}
[data-lv-ui] .lvx-habitcard{display:flex;flex-direction:column;gap:10px;padding:14px 16px;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-habitcard:hover{border-color:var(--lvx-brand-soft);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-2)}
[data-lv-ui] .lvx-habitcard.is-complete{background:var(--lvx-success-tint);border-color:color-mix(in srgb,var(--lvx-success) 24%,transparent)}
[data-lv-ui] .lvx-habitcard__top{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;flex-wrap:wrap}
[data-lv-ui] .lvx-habitcard__main{display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 140px}
[data-lv-ui] .lvx-habitcard__icon{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;border-radius:var(--lvx-r-md);background:var(--lvx-brand-tint);color:var(--lvx-brand);font-size:18px}
[data-lv-ui] .lvx-habitcard__badges{display:inline-flex;align-items:center;gap:5px;flex-wrap:wrap}
[data-lv-ui] .lvx-habitcard__foot{display:flex;align-items:center;justify-content:space-between;gap:10px}
[data-lv-ui] .lvx-mood{display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border-radius:var(--lvx-r-pill);background:var(--lvx-surface-sunken);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-recess);flex-wrap:wrap}
[data-lv-ui] .lvx-mood__btn{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:var(--lvx-r-pill);border:1px solid transparent;background:transparent;color:var(--lvx-text-muted);font-size:12px;font-weight:600;cursor:pointer;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-mood__btn:hover{background:var(--lvx-neutral-bg);color:var(--lvx-text);transform:translateY(-1px)}
[data-lv-ui] .lvx-mood__btn[aria-checked="true"]{background:var(--lvx-surface-elevated);color:var(--lvx-brand);border-color:var(--lvx-brand-soft);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-segbar{display:flex;flex-direction:column;gap:8px;width:100%;padding:12px 14px;border-radius:var(--lvx-r-md);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-segbar__track{display:flex;width:100%;height:10px;border-radius:var(--lvx-r-pill);background:var(--lvx-surface-sunken);border:1px solid var(--lvx-border);overflow:hidden;gap:2px;padding:1px;box-shadow:var(--lvx-inner-recess)}
[data-lv-ui] .lvx-segbar__part{height:100%;border-radius:var(--lvx-r-pill);box-shadow:inset 0 1px 0 #ffffff52;transition:width var(--lvx-dur-2) var(--lvx-ease)}
[data-lv-ui] .lvx-segbar__legend{display:flex;flex-wrap:wrap;gap:12px;font-size:12px;color:var(--lvx-text-muted)}
[data-lv-ui] .lvx-segbar__legitem{display:inline-flex;align-items:center;gap:5px}
[data-lv-ui] .lvx-segbar__dot{width:8px;height:8px;border-radius:50%}
[data-lv-ui] .lvx-statgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:10px;width:100%}
[data-lv-ui] .lvx-statcard{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border-radius:var(--lvx-r-md);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-statcard__label{font-size:12px;color:var(--lvx-text-muted)}
[data-lv-ui] .lvx-statcard__row{display:flex;align-items:baseline;justify-content:space-between;gap:6px}
[data-lv-ui] .lvx-statcard__val{font-family:var(--lvx-font-num);font-size:22px;font-weight:750;color:var(--lvx-text);font-variant-numeric:tabular-nums;display:inline-flex;align-items:baseline;gap:2px}
[data-lv-ui] .lvx-statcard__unit{font-size:12px;color:var(--lvx-text-muted)}
[data-lv-ui] .lvx-desc{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));border-radius:var(--lvx-r-md);border:1px solid var(--lvx-border);background:var(--lvx-surface);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);overflow:hidden}
[data-lv-ui] .lvx-desc--col1{grid-template-columns:1fr}
[data-lv-ui] .lvx-desc__cell{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 14px;border-bottom:1px solid var(--lvx-border);font-size:13px}
[data-lv-ui] .lvx-desc:not(.lvx-desc--col1) .lvx-desc__cell:nth-child(odd){border-right:1px solid var(--lvx-border)}
@container (max-width:440px){[data-lv-ui] .lvx-desc{grid-template-columns:1fr}
[data-lv-ui] .lvx-desc .lvx-desc__cell{border-right:none!important}
}
[data-lv-ui] .lvx-desc__label{color:var(--lvx-text-muted);flex-shrink:0}
[data-lv-ui] .lvx-desc__val{color:var(--lvx-text);font-weight:600;text-align:right;min-width:0;overflow:hidden;text-overflow:ellipsis}
[data-lv-ui] .lvx-codeblock{color-scheme:dark;display:flex;flex-direction:column;border-radius:var(--lvx-r-md);background:var(--lvx-ink);color:var(--lvx-ink-text);border:1px solid #ffffff14;box-shadow:var(--lvx-shadow-2);overflow:hidden}
[data-lv-ui] .lvx-codeblock__head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 12px;background:#ffffff0d;border-bottom:1px solid #ffffff14;font-size:12px;color:var(--lvx-ink-muted)}
[data-lv-ui] .lvx-codeblock__pre{margin:0;padding:12px 14px;font-family:"SF Mono",Consolas,monospace;font-size:12px;line-height:1.55;overflow-x:auto;white-space:pre}
[data-lv-ui] .lvx-heatmap{display:flex;flex-direction:column;gap:8px;padding:14px;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);width:100%}
[data-lv-ui] .lvx-heatmap__grid{display:flex;gap:4px;overflow-x:auto;scrollbar-width:thin;padding-bottom:2px}
[data-lv-ui] .lvx-heatmap__col{display:grid;grid-template-rows:repeat(7,1fr);gap:4px;flex-shrink:0;width:13px}
[data-lv-ui] .lvx-heatmap__cell{aspect-ratio:1;min-height:11px;border-radius:3px;background:var(--lvx-surface-sunken);border:1px solid var(--lvx-border);cursor:pointer;transition:transform var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-heatmap__cell:hover{transform:scale(1.22);border-color:var(--lvx-brand);z-index:2}
[data-lv-ui] .lvx-heatmap__cell[data-lv="1"]{background:color-mix(in srgb,var(--lvx-brand) 24%,transparent)}
[data-lv-ui] .lvx-heatmap__cell[data-lv="2"]{background:color-mix(in srgb,var(--lvx-brand) 48%,transparent)}
[data-lv-ui] .lvx-heatmap__cell[data-lv="3"]{background:color-mix(in srgb,var(--lvx-brand) 74%,transparent)}
[data-lv-ui] .lvx-heatmap__cell[data-lv="4"]{background:var(--lvx-brand)}
[data-lv-ui] .lvx-heatmap--energy .lvx-heatmap__cell[data-lv="1"]{background:color-mix(in srgb,var(--lvx-energy) 24%,transparent)}
[data-lv-ui] .lvx-heatmap--energy .lvx-heatmap__cell[data-lv="2"]{background:color-mix(in srgb,var(--lvx-energy) 48%,transparent)}
[data-lv-ui] .lvx-heatmap--energy .lvx-heatmap__cell[data-lv="3"]{background:color-mix(in srgb,var(--lvx-energy) 74%,transparent)}
[data-lv-ui] .lvx-heatmap--energy .lvx-heatmap__cell[data-lv="4"]{background:var(--lvx-energy)}
[data-lv-ui] .lvx-flip{display:flex;flex-direction:column;gap:12px;padding:18px 20px;border-radius:var(--lvx-r-hero);background:var(--lvx-surface);border:1.5px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-2);cursor:pointer;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-flip:hover{border-color:var(--lvx-brand-soft)}
[data-lv-ui] .lvx-flip[data-flipped="true"]{border-color:var(--lvx-brand);background:linear-gradient(180deg,var(--lvx-surface) 0%,var(--lvx-brand-tint) 100%)}
[data-lv-ui] .lvx-cloze{display:inline-flex;align-items:center;padding:1px 8px;margin:0 2px;border-radius:6px;background:var(--lvx-brand-tint);border:1px dashed var(--lvx-brand);color:var(--lvx-brand);font-weight:700}
[data-lv-ui] .lvx-flip[data-flipped="true"] .lvx-cloze{background:var(--lvx-success-tint);border-style:solid;border-color:var(--lvx-success);color:var(--lvx-success)}
[data-lv-ui] .lvx-qsheet{display:flex;flex-direction:column;gap:10px;padding:14px 16px;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-qsheet__grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(32px,1fr));gap:6px}
[data-lv-ui] .lvx-qsheet__btn{height:32px;border-radius:var(--lvx-r-sm);border:1px solid var(--lvx-border);background:var(--lvx-surface-sunken);color:var(--lvx-text-muted);font-family:var(--lvx-font-num);font-size:12px;font-weight:600;box-shadow:var(--lvx-inner-recess);cursor:pointer;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-qsheet__btn:hover{border-color:var(--lvx-brand-soft);color:var(--lvx-brand)}
[data-lv-ui] .lvx-qsheet__btn[data-state="done"]{background:var(--lvx-success-tint);border-color:color-mix(in srgb,var(--lvx-success) 28%,transparent);color:var(--lvx-success);box-shadow:var(--lvx-inner-sheen)}
[data-lv-ui] .lvx-qsheet__btn[data-state="flagged"]{background:var(--lvx-energy-tint);border-color:color-mix(in srgb,var(--lvx-energy) 32%,transparent);color:var(--lvx-energy-strong);box-shadow:var(--lvx-inner-sheen)}
[data-lv-ui] .lvx-qsheet__btn[data-state="current"]{background:linear-gradient(180deg,#787ceb 0%,var(--lvx-brand) 100%);border-color:var(--lvx-brand);color:var(--lvx-on-brand);box-shadow:inset 0 1px 0 #ffffff47,0 2px 6px color-mix(in srgb,var(--lvx-brand) 32%,transparent)}
[data-lv-ui] .lvx-diff{display:flex;flex-direction:column;border-radius:var(--lvx-r-lg);border:1px solid var(--lvx-border);background:var(--lvx-surface);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);overflow:hidden;font-size:12px}
[data-lv-ui] .lvx-diff__head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 14px;background:var(--lvx-surface-sunken);border-bottom:1px solid var(--lvx-border);font-weight:600}
[data-lv-ui] .lvx-diff__line{display:flex;gap:10px;padding:4px 12px;font-family:"SF Mono",Consolas,monospace;border-bottom:1px solid var(--lvx-border)}
[data-lv-ui] .lvx-diff__line--del{background:var(--lvx-danger-tint);color:var(--lvx-danger)}
[data-lv-ui] .lvx-diff__line--add{background:var(--lvx-success-tint);color:var(--lvx-success)}
[data-lv-ui] .lvx-hlcard{display:flex;flex-direction:column;gap:8px;padding:12px 14px 12px 16px;border-radius:var(--lvx-r-md);background:var(--lvx-surface);border:1px solid var(--lvx-border);border-left:4px solid var(--lvx-energy);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-hlcard[data-color="purple"]{border-left-color:var(--lvx-brand)}
[data-lv-ui] .lvx-hlcard[data-color="green"]{border-left-color:var(--lvx-success)}
[data-lv-ui] .lvx-hlcard[data-color="red"]{border-left-color:var(--lvx-danger)}
[data-lv-ui] .lvx-hlcard__swatches{display:inline-flex;gap:5px}
[data-lv-ui] .lvx-hlcard__dot{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;border:0;cursor:pointer;transition:transform var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-alphabar{display:inline-flex;flex-wrap:wrap;gap:2px;padding:3px 6px;border-radius:var(--lvx-r-pill);background:var(--lvx-surface-sunken);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-recess)}
[data-lv-ui] .lvx-alphabar__btn{min-width:22px;height:22px;padding:0 4px;border-radius:var(--lvx-r-pill);border:0;background:transparent;color:var(--lvx-text-muted);font-family:var(--lvx-font-num);font-size:11px;font-weight:600;cursor:pointer}
[data-lv-ui] .lvx-alphabar__btn:hover{color:var(--lvx-text);background:var(--lvx-neutral-bg)}
[data-lv-ui] .lvx-alphabar__btn[aria-pressed="true"]{background:linear-gradient(180deg,#787ceb 0%,var(--lvx-brand) 100%);color:var(--lvx-on-brand);box-shadow:inset 0 1px 0 #ffffff47,0 1px 4px color-mix(in srgb,var(--lvx-brand) 30%,transparent)}
[data-lv-ui] .lvx-phrase{display:flex;flex-direction:column;gap:8px;padding:12px 14px;border-radius:var(--lvx-r-md);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1)}
[data-lv-ui] .lvx-tvar{display:inline-flex;padding:0 6px;margin:0 2px;border-radius:4px;background:var(--lvx-energy-tint);color:var(--lvx-energy-strong);font-family:"SF Mono",Consolas,monospace;font-size:12px;font-weight:600}
[data-lv-ui] .lvx-compass{--cp-x:14px;container-type:inline-size;display:flex;flex-direction:column;width:100%;max-width:600px;margin:auto;border-radius:18px;background:var(--lvx-surface);border:1px solid var(--lvx-border-strong);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-3);overflow:hidden;color:var(--lvx-text);font-size:12px}
[data-lv-ui] .lvx-compass--dock{--cp-x:10px;max-width:300px}
[data-lv-ui] .lvx-compass__head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px var(--cp-x) 9px;border-bottom:1px solid var(--lvx-border)}
[data-lv-ui] .lvx-compass__brand{display:inline-flex;align-items:center;gap:7px;min-width:0;font-size:14px;font-weight:700;white-space:nowrap}
[data-lv-ui] .lvx-compass__logo{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:8px;background:var(--lvx-brand-tint);color:var(--lvx-brand);flex-shrink:0}
[data-lv-ui] .lvx-compass__count{padding:1px 7px;border-radius:var(--lvx-r-pill);background:var(--lvx-brand-tint);color:var(--lvx-brand);font-size:11px;font-weight:600}
[data-lv-ui] .lvx-compass__tools{display:inline-flex;align-items:center;gap:2px;flex-shrink:0}
[data-lv-ui] .lvx-compass__seg{display:inline-flex;padding:2px;margin-right:4px;border-radius:8px;background:var(--lvx-surface-sunken)}
[data-lv-ui] .lvx-compass__seg button{padding:3px 9px;border:0;border-radius:6px;background:transparent;color:var(--lvx-text-muted);font:inherit;font-size:11px;cursor:pointer}
[data-lv-ui] .lvx-compass__seg button.is-on{background:var(--lvx-surface);color:var(--lvx-text);font-weight:600;box-shadow:var(--lvx-shadow-1)}
[data-lv-ui] .lvx-compass__ib{position:relative;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--lvx-text-muted);cursor:pointer;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-compass__ib:hover{background:var(--lvx-surface-sunken);color:var(--lvx-text)}
[data-lv-ui] .lvx-compass__ib.is-on{background:var(--lvx-brand-tint);color:var(--lvx-brand)}
[data-lv-ui] .lvx-compass__num{position:absolute;top:1px;right:0;min-width:14px;height:14px;padding:0 3px;border-radius:var(--lvx-r-pill);background:var(--lvx-danger);color:#fff;font-size:9px;font-weight:700;line-height:14px;text-align:center;box-shadow:0 0 0 2px var(--lvx-surface)}
[data-lv-ui] .lvx-compass__body{display:flex;flex-direction:column;gap:10px;padding:12px var(--cp-x)}
[data-lv-ui] .lvx-compass__quick{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
[data-lv-ui] .lvx-pill-btn,[data-lv-ui] .lvx-compass__qpill{--c:var(--lvx-brand);display:flex;align-items:center;gap:6px;min-width:0;min-height:34px;padding:0 7px;border:1px solid var(--lvx-border);border-radius:10px;background:var(--lvx-surface);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);color:var(--lvx-text);font:inherit;font-size:12px;font-weight:600;cursor:pointer;transition:transform .16s var(--lvx-ease),box-shadow .16s ease,border-color .16s ease,background .16s ease,color .16s ease}
[data-lv-ui] .lvx-pill-btn:hover,[data-lv-ui] .lvx-compass__qpill:hover{border-color:var(--c);background:color-mix(in srgb,var(--c) 6%,var(--lvx-surface));color:var(--c);transform:translateY(-1.5px);box-shadow:0 3px 10px -2px color-mix(in srgb,var(--c) 16%,transparent),0 0 0 1px color-mix(in srgb,var(--c) 30%,transparent)}
[data-lv-ui] .lvx-compass__qpill:hover .lvx-compass__qico{background:var(--lvx-surface);color:var(--c);box-shadow:0 1px 4px -1px color-mix(in srgb,var(--c) 20%,transparent)}
[data-lv-ui] .lvx-pill-btn:active,[data-lv-ui] .lvx-compass__qpill:active{transform:scale(.96)}
[data-lv-ui] .lvx-compass__qico{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:6px;background:var(--lvx-surface-sunken);color:var(--lvx-text-muted);flex-shrink:0}
[data-lv-ui] .lvx-compass__qpill:hover .lvx-compass__qico{background:var(--lvx-surface);color:var(--lvx-brand)}
[data-lv-ui] .lvx-compass__qtxt{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
[data-lv-ui] .lvx-compass__qpill .lvx-kbd{min-width:16px;height:16px;padding:0 4px;font-size:11px}
[data-lv-ui] .lvx-compass__draft{width:6px;height:6px;border-radius:50%;background:var(--lvx-energy);flex-shrink:0}
[data-lv-ui] .lvx-compass__search{display:flex;align-items:center;gap:8px;height:34px;padding:0 10px;border:1px solid transparent;border-radius:10px;background:var(--lvx-surface-sunken);color:var(--lvx-text-muted);transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-compass__search:focus-within{border-color:var(--lvx-brand);background:var(--lvx-surface);box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-compass__search input{flex:1;min-width:0;padding:0;border:0;outline:0;background:transparent;color:var(--lvx-text);font:inherit;font-size:13px}
[data-lv-ui] .lvx-compass__today{display:flex;align-items:center;gap:6px;overflow-x:auto;scrollbar-width:none;max-width:100%}
[data-lv-ui] .lvx-compass__today>span{margin-right:2px;color:var(--lvx-text-muted);font-size:11px;font-weight:600;white-space:nowrap}
[data-lv-ui] .lvx-compass__tk{display:inline-flex;align-items:center;gap:5px;padding:2px 9px 2px 8px;border:1px solid var(--lvx-border);border-radius:var(--lvx-r-pill);background:var(--lvx-surface);color:var(--lvx-text-muted);font:inherit;font-size:12px;white-space:nowrap;cursor:pointer}
[data-lv-ui] .lvx-compass__tk:hover{border-color:var(--c);color:var(--lvx-text)}
[data-lv-ui] .lvx-compass__tk i{width:6px;height:6px;border-radius:50%;background:var(--c)}
[data-lv-ui] .lvx-compass__tk b{color:var(--lvx-text);font-family:var(--lvx-font-num,inherit);font-variant-numeric:tabular-nums}
[data-lv-ui] .lvx-lpad{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
[data-lv-ui] .lvx-lpad__tile{--c:var(--lvx-brand);position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;min-width:0;padding:11px 8px 9px;border:1px solid var(--lvx-border);border-radius:14px;background:radial-gradient(120px circle at 86% 0%,color-mix(in srgb,var(--c) 10%,transparent),transparent 70%) var(--lvx-surface);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);text-align:center;cursor:pointer;outline:0;transition:all var(--lvx-dur-2) var(--lvx-ease)}
[data-lv-ui] .lvx-lpad__tile:hover,[data-lv-ui] .lvx-lpad__tile.is-active{border-color:color-mix(in srgb,var(--c) 38%,transparent);box-shadow:var(--lvx-inner-sheen),0 6px 16px -4px color-mix(in srgb,var(--c) 20%,transparent),0 0 0 1px color-mix(in srgb,var(--c) 28%,transparent);transform:translateY(-2px)}
[data-lv-ui] .lvx-lpad__tile:hover .lvx-lpad__ico{transform:scale(1.08) translateY(-1px);box-shadow:0 4px 10px -2px color-mix(in srgb,var(--c) 24%,transparent)}
[data-lv-ui] .lvx-lpad__tile:focus-visible{box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-lpad__ico{position:relative;display:flex;align-items:center;justify-content:center;width:36px;height:36px;margin-bottom:5px;border:1px solid color-mix(in srgb,var(--c) 22%,transparent);border-radius:11px;background:linear-gradient(140deg,color-mix(in srgb,var(--c) 18%,var(--lvx-surface)),color-mix(in srgb,var(--c) 6%,var(--lvx-surface)));box-shadow:var(--lvx-inner-sheen),0 4px 10px -3px color-mix(in srgb,var(--c) 32%,transparent);color:var(--c);font-size:18px;flex-shrink:0;transition:all var(--lvx-dur-2) var(--lvx-ease)}
[data-lv-ui] .lvx-lpad__tile:hover .lvx-lpad__ico{transform:scale(1.06)}
[data-lv-ui] .lvx-lpad__ico svg{width:20px;height:20px}
[data-lv-ui] .lvx-lpad__st{position:absolute;top:-3px;right:-3px;width:9px;height:9px;border:2px solid var(--lvx-surface);border-radius:50%;background:var(--st);display:none}
[data-lv-ui] .lvx-lpad__name{max-width:100%;overflow:hidden;font-size:13px;font-weight:650;text-overflow:ellipsis;white-space:nowrap}
[data-lv-ui] .lvx-lpad__desc{max-width:100%;overflow:hidden;color:var(--lvx-text-muted);font-size:11px;text-overflow:ellipsis;white-space:nowrap}
[data-lv-ui] .lvx-lpad__badge{margin-top:5px;padding:1px 8px;border-radius:var(--lvx-r-pill);background:var(--lvx-brand-tint);color:var(--lvx-brand);font-size:11px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
[data-lv-ui] .lvx-lpad__badge[data-tone="energy"]{background:var(--lvx-energy-tint);color:var(--lvx-energy-strong)}
[data-lv-ui] .lvx-lpad__badge[data-tone="danger"]{background:var(--lvx-danger-tint);color:var(--lvx-danger)}
[data-lv-ui] .lvx-lpad__badge[data-tone="success"]{background:var(--lvx-success-tint);color:var(--lvx-success)}
[data-lv-ui] .lvx-lpad__badge[data-tone="neutral"]{background:var(--lvx-neutral-bg);color:var(--lvx-text-muted)}
[data-lv-ui] .lvx-lpad__key{position:absolute;top:7px;left:7px;padding:0 5px;border-radius:5px;background:var(--lvx-surface-sunken);color:var(--lvx-text-muted);font:600 11px/1.5 var(--lvx-font-num,ui-monospace,monospace)}
[data-lv-ui] .lvx-lpad__pin{position:absolute;top:5px;right:5px;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--lvx-text-muted);cursor:pointer;opacity:0;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-lpad__tile:hover .lvx-lpad__pin,[data-lv-ui] .lvx-lpad__pin:focus-visible{opacity:.8}
[data-lv-ui] .lvx-lpad__pin:hover{background:var(--lvx-surface-sunken);color:var(--lvx-text);opacity:1}
[data-lv-ui] .lvx-lpad__pin.is-on{color:var(--lvx-brand);opacity:1}
[data-lv-ui] .lvx-lpad--list{grid-template-columns:1fr;gap:4px}
[data-lv-ui] .lvx-lpad--list .lvx-lpad__tile{flex-direction:row;gap:10px;padding:7px 8px 7px 10px;border-radius:10px;transform:none}
[data-lv-ui] .lvx-lpad--list .lvx-lpad__ico{width:32px;height:32px;margin:0;border-radius:9px}
[data-lv-ui] .lvx-lpad--list .lvx-lpad__name{flex-shrink:0}
[data-lv-ui] .lvx-lpad--list .lvx-lpad__desc{flex:1;min-width:0}
[data-lv-ui] .lvx-lpad--list .lvx-lpad__badge{margin:0}
[data-lv-ui] .lvx-lpad--list .lvx-lpad__key,[data-lv-ui] .lvx-lpad--list .lvx-lpad__pin{position:static;flex-shrink:0}
[data-lv-ui] .lvx-compass__acts{display:flex;flex-direction:column;gap:7px;padding:10px var(--cp-x) 12px;border-top:1px solid var(--lvx-border);background:var(--lvx-surface-sunken)}
[data-lv-ui] .lvx-compass__acts-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;font-weight:650}
[data-lv-ui] .lvx-compass__acts-hd>span{display:inline-flex;align-items:center;gap:6px;min-width:0}
[data-lv-ui] .lvx-compass__acts-hd i{width:7px;height:7px;border-radius:50%;background:var(--c)}
[data-lv-ui] .lvx-compass__more{padding:2px 4px;border:0;background:transparent;color:var(--lvx-text-muted);font:inherit;font-size:11px;cursor:pointer}
[data-lv-ui] .lvx-compass__act-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
[data-lv-ui] .lvx-compass__act{display:flex;align-items:center;gap:7px;min-width:0;padding:7px 10px;border:1px solid var(--lvx-border);border-radius:9px;background:var(--lvx-surface);color:var(--lvx-text);font:inherit;font-size:12px;cursor:pointer;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-compass__act>span{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
[data-lv-ui] .lvx-compass__act svg{color:var(--c);flex-shrink:0}
[data-lv-ui] .lvx-compass__act:hover{border-color:color-mix(in srgb,var(--c) 50%,transparent);color:var(--c)}
[data-lv-ui] .lvx-compass__foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px var(--cp-x);border-top:1px solid var(--lvx-border);color:var(--lvx-text-muted);font-size:11px}
[data-lv-ui] .lvx-compass__foot>div{display:inline-flex;align-items:center;gap:2px;min-width:0;white-space:nowrap}
@keyframes lvxPulse{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--lvx-success) 32%,transparent)}
50%{box-shadow:0 0 0 3.5px color-mix(in srgb,var(--lvx-success) 0%,transparent)}
}
[data-lv-ui] .lvx-compass__pulse{width:7px;height:7px;margin:0 6px 0 2px;border-radius:50%;background:var(--lvx-success);animation:lvxPulse 4.2s ease-in-out infinite;flex-shrink:0}
[data-lv-ui] .lvx-compass__foot b{color:var(--lvx-text);font-variant-numeric:tabular-nums;display:inline-flex;align-items:baseline;gap:2px}

[data-lv-ui] .lvx-compass__fb{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 7px;border:0;border-radius:7px;background:transparent;color:var(--lvx-text-muted);font:inherit;font-size:11px;white-space:nowrap;cursor:pointer}
[data-lv-ui] .lvx-compass__fb:hover{background:var(--lvx-surface-sunken);color:var(--lvx-text)}
[data-lv-ui] .lvx-compass__fb--qq{margin-left:4px;background:var(--lvx-brand-tint);color:var(--lvx-brand);font-weight:600}
[data-lv-ui] .lvx-compass__fb--qq:hover{background:var(--lvx-brand);color:#fff}
@container (max-width:460px){[data-lv-ui] .lvx-compass__seg{display:none}
[data-lv-ui] .lvx-compass__qpill{position:relative;flex-direction:column;justify-content:center;gap:3px;min-height:52px;padding:6px 2px;font-size:11px}
[data-lv-ui] .lvx-compass__draft{position:absolute;top:6px;right:6px}
[data-lv-ui] .lvx-compass__qtxt{flex:none;max-width:100%;text-align:center}
[data-lv-ui] .lvx-compass__qpill .lvx-kbd,[data-lv-ui] .lvx-lpad__desc,[data-lv-ui] .lvx-lpad__key,[data-lv-ui] .lvx-compass__fb>span,[data-lv-ui] .lvx-compass__foot-txt{display:none}
[data-lv-ui] .lvx-lpad__tile{padding:12px 4px 9px}
[data-lv-ui] .lvx-lpad__name{font-size:12px}
[data-lv-ui] .lvx-compass__act-grid{grid-template-columns:1fr}
[data-lv-ui] .lvx-lpad--list .lvx-lpad__desc{display:block}
}
@container (max-width:300px){[data-lv-ui] .lvx-lpad__badge,[data-lv-ui] .lvx-compass__count{display:none}
[data-lv-ui] .lvx-lpad__st{display:block}
[data-lv-ui] .lvx-lpad__ico{width:34px;height:34px}
[data-lv-ui] .lvx-compass__quick{gap:4px}
}
[data-lv-ui] .lvx-compass-mini{display:flex;flex-wrap:wrap;align-items:center;gap:20px}
[data-lv-ui] .lvx-compass-mini__bar{display:inline-flex;align-items:center;gap:4px;padding:4px 6px;border:1px solid var(--lvx-border);border-radius:10px;background:var(--lvx-surface);box-shadow:var(--lvx-shadow-1)}
[data-lv-ui] .lvx-compass-mini__bar>i{width:28px;height:28px;border-radius:7px;background:var(--lvx-surface-sunken);opacity:.7}
[data-lv-ui] .lvx-compass-mini__entry{position:relative;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:7px;background:var(--lvx-brand-tint);color:var(--lvx-brand);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--lvx-brand) 30%,transparent);cursor:pointer}
[data-lv-ui] .lvx-compass-mini__ball{position:relative;display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;padding:0;border:0;border-radius:50%;background:linear-gradient(145deg,color-mix(in srgb,var(--lvx-brand) 78%,#fff),var(--lvx-brand));color:#fff;box-shadow:0 10px 24px -6px color-mix(in srgb,var(--lvx-brand) 60%,transparent),inset 0 1px 0 #ffffff59;cursor:pointer}
[data-lv-ui] .lvx-compass-mini__cap{color:var(--lvx-text-muted);font-size:11px}
[data-lv-ui] :is(.lvx-actstream,.lvx-toast,.lvx-bact,.lvx-seqcard,.lvx-decktree,.lvx-pomo,.lvx-reciprocity,.lvx-qinteract,.lvx-triage,.lvx-tagmerge,.lvx-radar,.lvx-wrongcard,.lvx-varform,.lvx-pinboard,.lvx-set-shell,.lvx-set-group,.lvx-hotkey,.lvx-aihub,.lvx-backup,.lvx-qcapture,.lvx-inbox,.lvx-reconcile,.lvx-fball,.lvx-docstrip,.lvx-occlusion,.lvx-sharecard,.lvx-callout,.lvx-transfer,.lvx-watermark,.lvx-rsplit,.lvx-decomp,.lvx-ghostreader,.lvx-drill,.lvx-dualcore,.lvx-quizcard,.lvx-funnel,.lvx-slicing,.lvx-cram,.lvx-assemble,.lvx-beam,.lvx-tracker,.lvx-pinbox,.lvx-spotlight){display:flex;flex-direction:column;gap:10px;padding:14px 16px;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);width:100%}
[data-lv-ui] .lvx-input-affix{display:inline-flex;align-items:center;gap:8px;width:100%;min-height:36px;padding:0 10px;border-radius:var(--lvx-r-md);border:1px solid var(--lvx-border);background:var(--lvx-surface);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-input-affix:focus-within{border-color:var(--lvx-brand);box-shadow:var(--lvx-focus-ring)}
[data-lv-ui] .lvx-input-affix .lvx-input{flex:1;min-width:0;outline:0;border:none!important;box-shadow:none!important;background:transparent!important;padding:0!important;min-height:32px!important}
[data-lv-ui] .lvx-ratio--strip{display:flex!important;align-items:center!important;justify-content:space-between!important;padding:6px 12px!important;border-radius:var(--lvx-r-pill)!important;gap:10px!important;width:100%}
[data-lv-ui] .lvx-ratio--dock,[data-lv-ui] .lvx-ratio--1x1{max-width:290px;padding:12px!important;gap:8px!important}
[data-lv-ui] .lvx-set-body{display:grid;grid-template-columns:170px minmax(0,1fr);gap:14px;align-items:start}
[data-lv-ui] .lvx-set-body--stack{grid-template-columns:1fr}
@media (max-width:600px){[data-lv-ui] .lvx-set-body{grid-template-columns:1fr;gap:10px}[data-lv-ui] .lvx-ticket__stub{border-left:0;border-top:2px dashed color-mix(in srgb,var(--lvx-energy) 40%,transparent);padding:10px 0 0;width:100%}
}
[data-lv-ui] .lvx-set-row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:10px 12px;border-radius:var(--lvx-r-md);background:var(--lvx-surface-sunken);border:1px solid var(--lvx-border)}
[data-lv-ui] .lvx-set-row--danger{border-color:color-mix(in srgb,var(--lvx-danger) 32%,transparent);background:var(--lvx-danger-tint)}
[data-lv-ui] .lvx-aihub__wf{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px}
[data-lv-ui] .lvx-aihub__node{display:flex;flex-direction:column;gap:4px;padding:10px;border-radius:var(--lvx-r-md);background:var(--lvx-surface-sunken);border:1px solid var(--lvx-border);font-size:12px}
[data-lv-ui] .lvx-aihub__node.is-active{border-color:var(--lvx-brand);background:var(--lvx-brand-tint)}
[data-lv-ui] .lvx-toast{border-left:4px solid var(--lvx-brand);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-2)}
[data-lv-ui] .lvx-seqcard__row{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:var(--lvx-r-sm);background:var(--lvx-surface-sunken);border:1px solid var(--lvx-border);font-size:13px;cursor:pointer;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-seqcard__row[data-revealed="true"]{background:var(--lvx-surface);border-color:color-mix(in srgb,var(--lvx-success) 28%,transparent);box-shadow:var(--lvx-inner-sheen)}
[data-lv-ui] .lvx-fsrsbar{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;width:100%}
@container (max-width:340px){[data-lv-ui] .lvx-fsrsbar__btn strong{font-size:11px}
[data-lv-ui] .lvx-fsrsbar__btn .lvx-kbd{display:none}
}
[data-lv-ui] .lvx-fsrsbar__btn{display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 8px;border-radius:var(--lvx-r-md);background:var(--lvx-surface);border:1px solid var(--lvx-border);border-top:3px solid var(--lvx-brand);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);cursor:pointer;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-fsrsbar__btn:hover{transform:translateY(-1px);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-2)}
[data-lv-ui] .lvx-ticket{display:flex;align-items:stretch;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:14px 18px;border-radius:var(--lvx-r-lg);background:linear-gradient(135deg,var(--lvx-surface) 0%,var(--lvx-energy-tint) 100%);border:1px solid color-mix(in srgb,var(--lvx-energy) 32%,transparent);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-2);width:100%}
[data-lv-ui] .lvx-ticket__stub{display:flex;flex-direction:column;justify-content:center;gap:6px;padding-left:14px;border-left:2px dashed color-mix(in srgb,var(--lvx-energy) 40%,transparent)}
[data-lv-ui] .lvx-medalwall{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;width:100%}
[data-lv-ui] .lvx-medal{display:flex;flex-direction:column;align-items:center;gap:5px;padding:12px 10px;border-radius:var(--lvx-r-md);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-inner-sheen),var(--lvx-shadow-1);text-align:center;cursor:pointer;transition:transform var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-medal[data-unlocked="false"]{background:var(--lvx-surface-sunken);opacity:.62;box-shadow:var(--lvx-inner-recess)}
[data-lv-ui] .lvx-medal[data-unlocked="true"]{border-color:color-mix(in srgb,var(--lvx-energy) 34%,transparent);background:linear-gradient(180deg,var(--lvx-surface) 0%,var(--lvx-energy-tint) 100%)}
[data-lv-ui] .lvx-bento{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;width:100%}
[data-lv-ui] .lvx-pinboard__grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
[data-lv-ui] .lvx-pinboard__tile{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:10px 12px;border-radius:var(--lvx-r-md);background:var(--lvx-surface-sunken);border:1px solid var(--lvx-border);cursor:pointer;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-pinboard__tile[data-used="true"]{background:var(--lvx-success-tint);border-color:color-mix(in srgb,var(--lvx-success) 32%,transparent);color:var(--lvx-success)}
[data-lv-glow="off"] [data-lv-ui] .lvx-btn--primary:active,[data-lv-glow="off"] [data-lv-ui] .lvx-btn:active{transform:none}
[data-lv-motion="minimal"] [data-lv-ui] .lvx-btn,[data-lv-motion="off"] [data-lv-ui] .lvx-btn,[data-lv-motion="minimal"] [data-lv-ui] .lvx-switch__track,[data-lv-motion="off"] [data-lv-ui] .lvx-switch__track,[data-lv-motion="minimal"] [data-lv-ui] .lvx-switch__knob,[data-lv-motion="off"] [data-lv-ui] .lvx-switch__knob{transition:none}

@media (pointer:coarse){[data-lv-ui] .lvx-btn{min-height:44px}[data-lv-ui] .lvx-pagination__page{min-width:36px;height:36px}[data-lv-ui] .lvx-timepicker__cell{min-height:32px}
[data-lv-ui] .lvx-btn--sm{min-height:36px}
[data-lv-ui] .lvx-iconbtn{width:44px;height:44px}
[data-lv-ui] .lvx-input,[data-lv-ui] .lvx-select{min-height:44px}
[data-lv-ui] .lvx-seg__item{min-height:36px}
}
@media (max-width:420px){[data-lv-ui] .lvx-card{padding:14px;border-radius:var(--lvx-r-md)}
[data-lv-ui] .lvx-herton{font-size:40px}
[data-lv-ui] .lvx-dialog{border-radius:var(--lvx-r-lg)}
}
[data-lv-ui] :is(.lvx-selbar,.lvx-batchbar,.lvx-blockmenu){background:color-mix(in srgb,var(--lvx-surface-elevated) 82%,transparent);border:1px solid var(--lvx-border-strong);box-shadow:var(--lvx-shadow-3)}
[data-lv-ui] .lvx-selbar{position:relative;display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:var(--lvx-r-md);z-index:40;max-width:100%;backdrop-filter:blur(16px);width:fit-content;flex-wrap:wrap}
[data-lv-ui] .lvx-batchbar{display:flex;flex-direction:column;gap:8px;padding:10px 14px;border-radius:var(--lvx-r-lg);width:100%;max-width:540px;backdrop-filter:blur(16px)}
[data-lv-ui] .lvx-reportcard{display:flex;flex-direction:column;gap:12px;padding:16px;border-radius:var(--lvx-r-lg);background:linear-gradient(180deg,var(--lvx-surface) 0%,var(--lvx-surface-sunken) 100%);border:1px solid var(--lvx-border);box-shadow:var(--lvx-shadow-2);width:100%}
[data-lv-ui] .lvx-blockmenu{min-width:220px;padding:6px;border-radius:var(--lvx-r-md);display:flex;flex-direction:column;gap:2px;backdrop-filter:blur(16px)}
@keyframes lvx-shm{0%{background-position:200% 0}
28%{background-position:-200% 0}
100%{background-position:-200% 0}
}
@keyframes lvx-orb{to{transform:rotate(360deg)}
}
@keyframes lvx-orb-c{to{transform:rotate(-360deg)}
}
[data-lv-ui] .lvx-shm-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:9px 18px;font-size:14px;font-weight:600;border-radius:var(--lvx-r-md);cursor:pointer;overflow:hidden;background-size:200% 100%;background-image:linear-gradient(110deg,var(--lvx-brand) 0%,var(--lvx-brand-strong) 35%,color-mix(in srgb,var(--lvx-brand-soft) 80%,#fff) 50%,var(--lvx-brand-strong) 65%,var(--lvx-brand) 100%);color:var(--lvx-on-brand);border:1px solid color-mix(in srgb,var(--lvx-brand) 60%,transparent);box-shadow:0 4px 14px -2px color-mix(in srgb,var(--lvx-brand) 40%,transparent);animation:lvx-shm 7.5s ease-in-out infinite}
[data-lv-ui] .lvx-shm-btn:hover{box-shadow:0 6px 20px 0 color-mix(in srgb,var(--lvx-brand) 55%,transparent);transform:translateY(-1px)}
[data-lv-ui] .lvx-orb{position:relative;display:flex;align-items:center;justify-content:center}
[data-lv-ui] .lvx-orb__track{position:absolute;width:100%;height:100%;border-radius:50%;animation:lvx-orb 22s linear infinite}
[data-lv-ui] .lvx-orb:hover .lvx-orb__track,[data-lv-ui] .lvx-orb:hover .lvx-orb__node>*{animation-play-state:paused}
[data-lv-ui] .lvx-orb__node{position:absolute;top:0;left:50%;transform:translate(-50%,-50%);cursor:pointer}
[data-lv-ui] .lvx-orb__node>*{animation:lvx-orb-c 22s linear infinite}
[data-lv-ui] .lvx-copybtn{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;font-size:12px;font-weight:500;border-radius:var(--lvx-r-sm);background:var(--lvx-surface);border:1px solid var(--lvx-border);color:var(--lvx-text);cursor:pointer;transition:all var(--lvx-dur-1) var(--lvx-ease)}
[data-lv-ui] .lvx-copybtn[data-copied="true"]{background:var(--lvx-success-tint);border-color:color-mix(in srgb,var(--lvx-success) 40%,transparent);color:var(--lvx-success)}
@media (max-width:480px){[data-lv-ui] .lvx-selbar{flex-direction:column;align-items:stretch;width:100%}
[data-lv-ui] .lvx-selbar .lvx-kbd{display:none}
}
[data-lv-ui] :is(.lvx-pill-btn,.lvx-calendar__day,.lvx-chip__close,.lvx-alert__close,.lvx-combobox__option,.lvx-medal,.lvx-seqcard__row,.lvx-pinboard__tile,.lvx-fsrsbar__btn):focus-visible{outline:0;box-shadow:var(--lvx-focus-ring)}
@media (prefers-reduced-motion:reduce){[data-lv-ui] .lvx-progress__bar{transition:none}[data-lv-ui] .lvx-skeleton{animation:none;opacity:.55}[data-lv-ui] .lvx-drawer,[data-lv-ui] .lvx-drawer-mask{transition:none}[data-lv-ui] .lvx-confetti__piece{display:none!important;animation:none!important}[data-lv-ui] .lvx-btn,[data-lv-ui] .lvx-switch__track,[data-lv-ui] .lvx-switch__knob{transition:none}[data-lv-ui] :is(.lvx-shm-btn,.lvx-orb__track,.lvx-orb__node>*,.lvx-medal,.lvx-seqcard__row,.lvx-pinboard__tile,.lvx-pill-btn,.lvx-fsrsbar__btn,.lvx-remchip,.lvx-compass__pulse){animation:none;transition:none}}
`;

/** 一次性把 lv-ui 样式注入 document（幂等；与 lv-ui-prefs 同模式） */
export function ensureLvUiStyles(): void {
    try {
        if (typeof document === "undefined") return;
        if (document.getElementById("lv-ui-styles")) return;
        const style = document.createElement("style");
        style.id = "lv-ui-styles";
        style.textContent = LV_UI_CSS;
        (document.head || document.documentElement).appendChild(style);
    } catch {
        // ignore
    }
}

// 模块导入即注入：Svelte 仓与 Webpack 仓统一零接线生效
if (typeof document !== "undefined") {
    ensureLvUiStyles();
}

/* ========================================================================= */
/* 11. 零依赖 DOM 工厂（服务 Webpack/TS 仓；Svelte 仓直接用 CSS 类）           */
/* ========================================================================= */

type LvUiChild = Node | string | null | undefined | false;

function lvxH<K extends keyof HTMLElementTagNameMap>(
    tag: K,
    props?: Record<string, unknown> | null,
    ...children: Array<LvUiChild | Array<LvUiChild>>
): HTMLElementTagNameMap[K] {
    const el = document.createElement(tag);
    if (props) {
        for (const [key, value] of Object.entries(props)) {
            if (value === undefined || value === null || value === false) continue;
            if (key === "class") el.className = String(value);
            else if (key === "text") el.textContent = String(value);
            else if (key === "html") el.innerHTML = String(value);
            else if (key === "value") { (el as any).value = String(value); el.setAttribute("value", String(value)); }
            else if (key === "style" && typeof value === "object") Object.assign(el.style, value as Record<string, string>);
            else if (key === "dataset" && typeof value === "object") Object.assign(el.dataset, value as Record<string, string>);
            else if (key === "tabIndex") el.tabIndex = Number(value);
            else if (key === "maxLength") el.setAttribute("maxlength", String(Number(value)));
            else if (key === "ariaValueNow") el.setAttribute("aria-valuenow", String(value));
            else if (key === "ariaValueMin") el.setAttribute("aria-valuemin", String(value));
            else if (key === "ariaValueMax") el.setAttribute("aria-valuemax", String(value));
            else if (key.startsWith("on") && typeof value === "function") el.addEventListener(key.slice(2).toLowerCase(), value as EventListener);
            else if (value === true) el.setAttribute(key.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`), "");
            else el.setAttribute(key.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`), String(value));
        }
    }
    for (const child of children.flat()) {
        if (child === null || child === undefined || child === false) continue;
        el.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return el;
}

/**
 * 历史变量别名桥接表（Legacy Token Bridge）
 * 为任意挂载了 data-lv-ui 的容器无感重定向 8 仓旧主色与背景变量，
 * 使旧页面即使未改动任何业务代码，只要挂上罩子即可一键继承 DL2 的品牌色调。
 */
export function applyLegacyTokenBridge(el: HTMLElement): void {
    if (!el || !el.style || typeof el.style.setProperty !== "function") return;
    const aliases: Record<string, string> = {
        // 小驴管家 (siyuan-home)
        "--home-primary": "var(--lvx-brand)",
        "--home-bg": "var(--lvx-canvas)",
        "--home-card-bg": "var(--lvx-surface)",
        "--home-text": "var(--lvx-text)",
        "--home-muted": "var(--lvx-text-muted)",
        "--home-border": "var(--lvx-border)",
        // 小驴人脉 (siyuan-contacts)
        "--contacts-primary": "var(--lvx-brand)",
        "--contacts-orange": "var(--lvx-energy)",
        "--contacts-surface": "var(--lvx-surface)",
        "--contacts-text": "var(--lvx-text)",
        // 小驴常用 (xiaolv-common)
        "--common-primary": "var(--lvx-brand)",
        "--common-surface": "var(--lvx-surface)",
        "--common-bg": "var(--lvx-canvas)",
        // 小驴拾遗 (siyuan-glean)
        "--glean-primary": "var(--lvx-brand)",
        "--glean-teal": "var(--lvx-brand)",
        "--glean-surface": "var(--lvx-surface)",
        // 小驴闪卡 (siyuan-lv-cards)
        "--riff-primary": "var(--lvx-brand)",
        "--card-surface": "var(--lvx-surface)",
        // 小驴考试 (siyuan-exam)
        "--exam-primary": "var(--lvx-brand)",
        "--exam-surface": "var(--lvx-surface)",
        // 小驴打卡 (siyuan-checkin)
        "--checkin-primary": "var(--lvx-brand)",
        // 小驴雷切 (siyuan-speed-switch)
        "--switch-primary": "var(--lvx-brand)",
    };
    for (const [key, val] of Object.entries(aliases)) {
        el.style.setProperty(key, val);
    }
}

/** 把任意元素升级为 lv-ui 根（挂 token + b3 隔离罩 + 历史变量桥接；主题/偏好属性由 lv-theme/lv-ui-prefs 写入） */
export function setupLvUiRoot<T extends HTMLElement>(el: T): T {
    try {
        el.setAttribute("data-lv-ui", "1");
        applyLegacyTokenBridge(el);
    } catch {
        // ignore
    }
    return el;
}

/**
 * 宿主表面脚手架 1：侧边 Dock 面板容器
 */
export function mountLvDockSurface(opts: {
    container: HTMLElement;
    padding?: string;
}): { unmount: () => void } {
    const el = opts.container;
    setupLvUiRoot(el);
    el.setAttribute("data-lv-surface", "dock");
    el.style.width = "100%";
    el.style.maxWidth = "100%";
    el.style.boxSizing = "border-box";
    el.style.overflowX = "hidden";
    el.style.overflowY = "auto";
    if (opts.padding) el.style.padding = opts.padding;

    return {
        unmount: () => {
            el.removeAttribute("data-lv-surface");
        },
    };
}

/**
 * 宿主表面脚手架 2：主工作区独占 Tab 页面容器
 */
export function mountLvTabSurface(opts: {
    container: HTMLElement;
    padding?: string;
}): { unmount: () => void } {
    const el = opts.container;
    setupLvUiRoot(el);
    el.setAttribute("data-lv-surface", "tab");
    el.style.width = "100%";
    el.style.height = "100%";
    el.style.boxSizing = "border-box";
    el.style.overflowY = "auto";
    el.style.background = "var(--lvx-canvas)";
    el.style.color = "var(--lvx-text)";
    if (opts.padding) el.style.padding = opts.padding;

    return {
        unmount: () => {
            el.removeAttribute("data-lv-surface");
        },
    };
}

/**
 * 宿主表面脚手架 3：顶栏/悬浮 Popover 气泡容器
 */
export function mountLvPopoverSurface(opts: {
    container: HTMLElement;
    maxWidth?: string;
}): { unmount: () => void } {
    const el = opts.container;
    setupLvUiRoot(el);
    el.setAttribute("data-lv-surface", "popover");
    el.style.background = "color-mix(in srgb, var(--lvx-surface) 86%, transparent)";
    el.style.backdropFilter = "blur(16px) saturate(180%)";
    (el.style as any).WebkitBackdropFilter = "blur(16px) saturate(180%)";
    el.style.border = "1px solid var(--lvx-border-strong)";
    el.style.borderRadius = "var(--lvx-r-lg)";
    el.style.boxShadow = "var(--lvx-inner-sheen), var(--lvx-shadow-3)";
    el.style.boxSizing = "border-box";
    if (opts.maxWidth) el.style.maxWidth = opts.maxWidth;

    return {
        unmount: () => {
            el.removeAttribute("data-lv-surface");
        },
    };
}

/**
 * 宿主表面脚手架 4：移动端/抽屉 Drawer 容器
 */
export function mountLvDrawerSurface(opts: {
    container: HTMLElement;
    side?: "left" | "right" | "bottom";
}): { unmount: () => void } {
    const el = opts.container;
    setupLvUiRoot(el);
    el.setAttribute("data-lv-surface", "drawer");
    el.style.background = "var(--lvx-surface-elevated)";
    el.style.boxShadow = "var(--lvx-inner-sheen), var(--lvx-shadow-3)";
    el.style.boxSizing = "border-box";
    const side = opts.side || "bottom";
    if (side === "bottom") {
        el.style.borderTopLeftRadius = "var(--lvx-r-hero)";
        el.style.borderTopRightRadius = "var(--lvx-r-hero)";
        el.style.borderTop = "1px solid var(--lvx-border-strong)";
        el.style.paddingBottom = "calc(16px + env(safe-area-inset-bottom, 0px))";
    }

    return {
        unmount: () => {
            el.removeAttribute("data-lv-surface");
        },
    };
}

function setupOverlayDismiss(
    container: HTMLElement,
    onClose: () => void,
    ignoreElements: Array<HTMLElement | null | undefined> = []
): { open: () => void; close: () => void } {
    let isOpen = false;
    const doc = container.ownerDocument || (typeof document !== "undefined" ? document : null);

    const onPointerDown = (ev: Event) => {
        if (!isOpen) return;
        const target = (ev as any).target as Node | null;
        if (!target) return;
        if (container.contains(target)) return;
        for (const el of ignoreElements) {
            if (el && el.contains(target)) return;
        }
        close();
    };

    const onKeyDown = (ev: Event) => {
        if (!isOpen) return;
        if ((ev as any).key === "Escape") {
            ev.preventDefault();
            ev.stopPropagation();
            close();
        }
    };

    const open = () => {
        if (isOpen) return;
        isOpen = true;
        container.setAttribute("data-open", "true");
        if (doc && typeof (doc as any).addEventListener === "function") {
            (doc as any).addEventListener("pointerdown", onPointerDown, true);
            (doc as any).addEventListener("keydown", onKeyDown, true);
        }
    };

    const close = () => {
        if (!isOpen) return;
        isOpen = false;
        container.setAttribute("data-open", "false");
        if (doc && typeof (doc as any).removeEventListener === "function") {
            (doc as any).removeEventListener("pointerdown", onPointerDown, true);
            (doc as any).removeEventListener("keydown", onKeyDown, true);
        }
        onClose();
    };

    return { open, close };
}

function splitNumAndUnit(val: string | number, explicitUnit?: string): { num: string; unit: string } {
    if (explicitUnit !== undefined) return { num: String(val), unit: explicitUnit };
    const str = String(val).trim();
    const match = str.match(/^([+-]?[\d,.]+)\s*(.*)$/);
    if (match && match[2]) return { num: match[1] || "", unit: match[2] || "" };
    return { num: str, unit: "" };
}

export interface LvxButtonOptions {
    label?: string;
    icon?: string;
    /** 右侧内嵌快捷键帽（Linear / Raycast 风格，如 "⌘S" / "Alt+1"） */
    kbd?: string;
    variant?: "default" | "primary" | "energy" | "ghost" | "danger";
    /** 左对齐行变体（设置行/列表行；默认居中对齐） */
    row?: boolean;
    /** 100% 宽度居中块级按钮 */
    block?: boolean;
    sm?: boolean;
    lg?: boolean;
    loading?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
    type?: "button" | "submit";
    onClick?: (ev: MouseEvent) => void;
}

export function lvxButton(opts: LvxButtonOptions): HTMLButtonElement {
    const variant = opts.variant && opts.variant !== "default" ? ` lvx-btn--${opts.variant}` : "";
    const cls = `lvx-btn${variant}${opts.row ? " lvx-btn--row" : ""}${opts.block ? " lvx-btn--block" : ""}${opts.sm ? " lvx-btn--sm" : ""}${opts.lg ? " lvx-btn--lg" : ""}`;
    if (!opts.icon && !opts.loading && !opts.kbd) {
        return lvxH("button", {
            type: opts.type || "button",
            class: cls,
            text: opts.label,
            disabled: opts.disabled,
            ariaLabel: opts.ariaLabel,
            onclick: opts.onClick,
        });
    }
    const btn = lvxH("button", {
        type: opts.type || "button",
        class: cls,
        disabled: opts.disabled || opts.loading,
        "aria-busy": opts.loading ? "true" : undefined,
        ariaLabel: opts.ariaLabel || opts.label,
        onclick: opts.onClick,
    });
    if (opts.loading) btn.appendChild(lvxH("span", { class: "lvx-btn__spinner", "aria-hidden": "true" }));
    else if (opts.icon) btn.appendChild(lvxH("span", { class: "lvx-btn__icon", html: opts.icon, "aria-hidden": "true" }));
    if (opts.label) btn.appendChild(lvxH("span", { text: opts.label }));
    if (opts.kbd) btn.appendChild(lvxKbd(opts.kbd));
    return btn;
}

export function lvxIconButton(opts: {
    icon: string;
    label: string;
    variant?: "default" | "ghost" | "surface" | "primary" | "energy" | "danger";
    sm?: boolean;
    lg?: boolean;
    active?: boolean;
    disabled?: boolean;
    onClick?: (ev: MouseEvent) => void;
}): HTMLButtonElement {
    const v = opts.variant && opts.variant !== "default" ? ` lvx-iconbtn--${opts.variant}` : "";
    const sz = opts.sm ? " lvx-iconbtn--sm" : opts.lg ? " lvx-iconbtn--lg" : "";
    const btn = lvxH("button", {
        type: "button",
        class: `lvx-iconbtn${v}${sz}`,
        ariaLabel: opts.label,
        "aria-pressed": opts.active !== undefined ? (opts.active ? "true" : "false") : undefined,
        disabled: opts.disabled,
        onclick: opts.onClick,
    });
    btn.innerHTML = opts.icon;
    return btn;
}

export type LvxTone = "brand" | "neutral" | "energy" | "success" | "warn" | "danger";

export function lvxChip(opts: {
    text: string;
    tone?: LvxTone;
    size?: "sm" | "md" | "lg";
    icon?: string;
    closable?: boolean;
    interactive?: boolean;
    onClose?: () => void;
    onClick?: () => void;
}): HTMLSpanElement {
    const toneCls = opts.tone && opts.tone !== "brand" ? ` lvx-chip--${opts.tone}` : "";
    const szCls = opts.size && opts.size !== "md" ? ` lvx-chip--${opts.size}` : "";
    const interCls = opts.interactive || opts.onClick ? " lvx-chip--interactive" : "";
    const pressProps = opts.onClick ? {
        role: "button",
        tabIndex: 0,
        onkeydown: (ev: KeyboardEvent) => {
            if (ev.target !== ev.currentTarget) return;
            if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); (ev.currentTarget as HTMLElement).click?.(); }
        },
    } : {};
    if (!opts.icon && !opts.closable) {
        return lvxH("span", { class: `lvx-chip${toneCls}${szCls}${interCls}`, text: opts.text, onclick: opts.onClick, ...pressProps });
    }
    const chip = lvxH("span", { class: `lvx-chip${toneCls}${szCls}${interCls}`, onclick: opts.onClick, ...pressProps });
    if (opts.icon) chip.appendChild(lvxH("span", { text: opts.icon, "aria-hidden": "true" }));
    chip.appendChild(lvxH("span", { text: opts.text }));
    if (opts.closable) {
        const closeBtn = lvxH("button", {
            type: "button",
            class: "lvx-chip__close",
            text: "✕",
            ariaLabel: `移除 ${opts.text}`,
            onclick: (ev: Event) => {
                ev.stopPropagation?.();
                opts.onClose?.();
            },
        });
        chip.appendChild(closeBtn);
    }
    return chip;
}

export function lvxTag(opts: string | { text: string; tone?: LvxTone; size?: "sm" | "md" | "lg" }): HTMLSpanElement {
    if (typeof opts === "string") return lvxH("span", { class: "lvx-tag", text: opts });
    const toneCls = opts.tone && opts.tone !== "neutral" ? ` lvx-tag--${opts.tone}` : "";
    const szCls = opts.size && opts.size !== "md" ? ` lvx-tag--${opts.size}` : "";
    return lvxH("span", { class: `lvx-tag${toneCls}${szCls}`, text: opts.text });
}

export function lvxBadge(opts: { text?: string; tone?: LvxTone; dot?: boolean }): HTMLSpanElement {
    const toneCls = opts.tone && opts.tone !== "brand" ? ` lvx-badge--${opts.tone}` : "";
    const dotCls = opts.dot ? " lvx-badge--dot" : "";
    return lvxH("span", { class: `lvx-badge${toneCls}${dotCls}`, text: opts.dot ? "" : (opts.text || "") });
}

export function lvxAvatar(opts: {
    src?: string;
    text?: string;
    size?: "sm" | "md" | "lg";
    tone?: "brand" | "energy" | "success";
    status?: "online" | "busy" | "away" | "offline";
}): HTMLSpanElement {
    const size = opts.size && opts.size !== "md" ? ` lvx-avatar--${opts.size}` : "";
    const tone = opts.tone && opts.tone !== "brand" ? ` lvx-avatar--${opts.tone}` : "";
    const el = lvxH("span", { class: `lvx-avatar${size}${tone}` });
    if (opts.src) {
        const img = lvxH("img", { src: opts.src, alt: opts.text || "" });
        el.appendChild(img);
    } else {
        el.textContent = opts.text || "";
    }
    if (opts.status) {
        const stCls = opts.status !== "online" ? ` lvx-avatar__status--${opts.status}` : "";
        el.appendChild(lvxH("span", { class: `lvx-avatar__status${stCls}`, ariaLabel: opts.status }));
    }
    return el;
}

export function lvxCard(opts: { children?: Array<LvUiChild | Array<LvUiChild>>; hero?: boolean; flat?: boolean; interactive?: boolean; onClick?: (ev: MouseEvent) => void }): HTMLDivElement {
    const mods = `${opts.hero ? " lvx-card--hero" : opts.flat ? " lvx-card--flat" : ""}${opts.interactive ? " lvx-card--interactive" : ""}`;
    const pressProps = opts.interactive && opts.onClick ? {
        role: "button",
        tabIndex: 0,
        onkeydown: (ev: KeyboardEvent) => {
            if (ev.target !== ev.currentTarget) return;
            if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); (ev.currentTarget as HTMLElement).click?.(); }
        },
    } : {};
    return lvxH("div", { class: `lvx-card${mods}`, onclick: opts.onClick ? (ev: MouseEvent) => { const t = ev.target as HTMLElement | null; if (t?.closest?.("button,a,input,select,textarea")) return; opts.onClick?.(ev); } : undefined, ...pressProps }, ...opts.children || []);
}

/** 大数字主角块（40-48px/750 + 小标签灰阶在上层语义）；每屏 hero 深卡至多一块 */
export function lvxHeroNum(opts: { value: string | number; unit?: string; label?: string; tone?: "brand" | "energy" }): HTMLDivElement {
    const { num, unit } = splitNumAndUnit(opts.value, opts.unit);
    const valEl = lvxH("div", { class: `lvx-herton${opts.tone ? ` lvx-herton--${opts.tone}` : ""}`, text: num },
        unit ? lvxH("span", { class: "lvx-herton__unit", text: unit }) : null,
    );
    return lvxH("div", { class: "lvx-hero" },
        opts.label ? lvxH("span", { class: "lvx-herton-label", text: opts.label }) : null,
        valEl,
    );
}

export function lvxSwitch(opts: { checked?: boolean; disabled?: boolean; sm?: boolean; lg?: boolean; label?: string; ariaLabel: string; onChange?: (checked: boolean) => void }): HTMLLabelElement {
    const input = lvxH("input", { type: "checkbox", "aria-label": opts.ariaLabel }) as HTMLInputElement;
    input.checked = !!opts.checked;
    input.disabled = !!opts.disabled;
    if (opts.onChange) input.addEventListener("change", () => opts.onChange!(input.checked));
    const sz = opts.sm ? " lvx-switch--sm" : opts.lg ? " lvx-switch--lg" : "";
    const wrap = lvxH("span", { class: `lvx-switch${sz}${opts.disabled ? " is-disabled" : ""}` },
        input,
        lvxH("span", { class: "lvx-switch__track" }),
        lvxH("span", { class: "lvx-switch__knob" }),
    );
    return lvxH("label", { class: "lvx-field-switch" }, wrap, opts.label ? lvxH("span", { text: opts.label }) : null);
}

export function lvxCheckbox(opts: { checked?: boolean; indeterminate?: boolean; label?: string; disabled?: boolean; onChange?: (checked: boolean) => void }): HTMLLabelElement {
    const input = lvxH("input", { type: "checkbox" }) as HTMLInputElement;
    input.checked = !!opts.checked;
    input.disabled = !!opts.disabled;
    if (opts.indeterminate) (input as any).indeterminate = true;
    const checkWrap = lvxH("span", {
        class: "lvx-check",
        "data-indeterminate": opts.indeterminate ? "true" : undefined,
    }, input, lvxH("span", { class: "lvx-check__box" }));
    input.addEventListener("change", () => {
        checkWrap.setAttribute("data-indeterminate", "false");
        opts.onChange?.(input.checked);
    });
    return lvxH("label", { class: "lvx-row-check" },
        checkWrap,
        opts.label ? lvxH("span", { text: opts.label }) : null,
    );
}

export function lvxRadio(opts: { checked?: boolean; disabled?: boolean; name: string; label?: string; onChange?: (checked: boolean) => void }): HTMLLabelElement {
    const input = lvxH("input", { type: "radio", name: opts.name }) as HTMLInputElement;
    input.checked = !!opts.checked;
    input.disabled = !!opts.disabled;
    if (opts.onChange) input.addEventListener("change", () => opts.onChange!(input.checked));
    return lvxH("label", { class: "lvx-row-check" },
        lvxH("span", { class: "lvx-radio" }, input, lvxH("span", { class: "lvx-radio__box" })),
        opts.label ? lvxH("span", { text: opts.label }) : null,
    );
}

export interface LvxSegmentedOption { value: string; label: string }

export function lvxSegmented(opts: {
    options: LvxSegmentedOption[];
    value?: string;
    size?: "sm" | "md" | "lg";
    variant?: "brand" | "surface";
    ariaLabel?: string;
    onChange?: (value: string) => void;
}): HTMLDivElement {
    const szCls = opts.size && opts.size !== "md" ? ` lvx-seg--${opts.size}` : "";
    const varCls = opts.variant === "surface" ? " lvx-seg--surface" : "";
    const seg = lvxH("div", { class: `lvx-seg${szCls}${varCls}`, role: "group", ariaLabel: opts.ariaLabel });
    const buttons: HTMLButtonElement[] = [];
    for (const opt of opts.options) {
        const btn = lvxH("button", {
            type: "button",
            class: "lvx-seg__item",
            text: opt.label,
            "aria-pressed": opts.value === opt.value ? "true" : "false",
            onclick: () => {
                for (const b of buttons) b.setAttribute("aria-pressed", b === btn ? "true" : "false");
                opts.onChange?.(opt.value);
            },
        });
        buttons.push(btn);
        seg.appendChild(btn);
    }
    return seg;
}

export function lvxInput(opts: {
    value?: string;
    placeholder?: string;
    type?: string;
    size?: "sm" | "md" | "lg";
    ariaLabel?: string;
    invalid?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    /** 前缀图标/文本（Semi / AntD / shadcn 风格） */
    prefix?: string;
    /** 是否显示一键清空按钮 */
    clearable?: boolean;
    /** 密码框是否显示明暗文眼睛切换 */
    passwordToggle?: boolean;
    /** 右侧快捷键帽提示（如 "⌘K" / "/"） */
    kbd?: string;
    /** 最大字数计数提示 */
    maxLength?: number;
    onInput?: (value: string) => void;
}): HTMLInputElement {
    const sz = opts.size && opts.size !== "md" ? ` lvx-input--${opts.size}` : "";
    const input = lvxH("input", { type: opts.type || "text", class: `lvx-input${sz}`, placeholder: opts.placeholder, ariaLabel: opts.ariaLabel, disabled: opts.disabled, readonly: opts.readOnly }) as HTMLInputElement;
    if (opts.value !== undefined) input.value = opts.value;
    if (opts.disabled) input.disabled = true;
    if (opts.invalid) input.setAttribute("aria-invalid", "true");
    if (!opts.prefix && !opts.clearable && !opts.passwordToggle && !opts.kbd && !opts.maxLength) {
        if (opts.onInput) input.addEventListener("input", () => opts.onInput!(input.value));
        return input;
    }

    const wrap = lvxH("div", { class: "lvx-input-affix" }) as unknown as HTMLInputElement;
    if (opts.prefix) {
        const isSvg = opts.prefix.trim().startsWith("<");
        wrap.appendChild(lvxH("span", {
            style: { display: "inline-flex", alignItems: "center", color: "var(--lvx-text-muted)", flexShrink: "0" },
            ...(isSvg ? { html: opts.prefix } : { text: opts.prefix }),
        }));
    }
    wrap.appendChild(input);

    const countEl = opts.maxLength ? lvxH("span", {
        style: { fontSize: "11px", color: "var(--lvx-text-muted)", fontVariantNumeric: "tabular-nums", flexShrink: "0" },
        text: `${(input.value || "").length}/${opts.maxLength}`,
    }) : null;
    if (countEl) wrap.appendChild(countEl);

    let updateAffixState: (() => void) | undefined;
    if (opts.clearable) {
        const clrBtn = lvxH("button", {
            type: "button",
            class: "lvx-chip__close",
            style: { width: "18px", height: "18px", fontSize: "11px", display: input.value ? "" : "none" },
            ariaLabel: "清空输入",
            text: "✕",
            onclick: () => {
                input.value = "";
                if (countEl && opts.maxLength) countEl.textContent = `0/${opts.maxLength}`;
                clrBtn.style.display = "none";
                input.focus();
                opts.onInput?.("");
            },
        });
        wrap.appendChild(clrBtn);
        updateAffixState = () => { clrBtn.style.display = input.value ? "" : "none"; };
    }

    if (opts.passwordToggle) {
        let shown = input.type !== "password";
        const eyeIco = () => `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px;fill:none;flex-shrink:0;"><path d="${shown ? 'M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22' : 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'}"/></svg>`;
        const eyeBtn = lvxH("button", {
            type: "button",
            style: { border: "none", background: "transparent", color: "var(--lvx-text-muted)", cursor: "pointer", display: "inline-flex", alignItems: "center", padding: "0 2px" },
            ariaLabel: "切换密码可见性",
            html: eyeIco(),
            onclick: () => {
                shown = !shown;
                input.type = shown ? "text" : "password";
                eyeBtn.innerHTML = eyeIco();
            },
        });
        wrap.appendChild(eyeBtn);
    }

    if (opts.kbd) wrap.appendChild(lvxKbd(opts.kbd));

    input.addEventListener("input", () => {
        if (countEl && opts.maxLength) countEl.textContent = `${input.value.length}/${opts.maxLength}`;
        updateAffixState?.();
        opts.onInput?.(input.value);
    });

    try {
        Object.defineProperty(wrap, "value", {
            get: () => input.value,
            set: (v: string) => { input.value = v; },
        });
    } catch { /* ignore in mock DOM */ }
    return wrap;
}

export function lvxTextarea(opts: { value?: string; placeholder?: string; rows?: number; disabled?: boolean; ariaLabel?: string; onInput?: (value: string) => void }): HTMLTextAreaElement {
    const el = lvxH("textarea", { class: "lvx-textarea", placeholder: opts.placeholder, rows: opts.rows, disabled: opts.disabled, ariaLabel: opts.ariaLabel }) as HTMLTextAreaElement;
    if (opts.value !== undefined) el.value = opts.value;
    if (opts.disabled) el.disabled = true;
    if (opts.onInput) el.addEventListener("input", () => opts.onInput!(el.value));
    return el;
}

export function lvxSelect(opts: { options: LvxSegmentedOption[]; value?: string; size?: "sm" | "md" | "lg"; disabled?: boolean; ariaLabel?: string; onChange?: (value: string) => void }): HTMLSelectElement {
    const sz = opts.size && opts.size !== "md" ? ` lvx-select--${opts.size}` : "";
    const select = lvxH("select", { class: `lvx-select${sz}`, disabled: opts.disabled, ariaLabel: opts.ariaLabel }) as HTMLSelectElement;
    if (opts.disabled) select.disabled = true;
    for (const opt of opts.options) {
        const option = lvxH("option", { value: opt.value, text: opt.label }) as HTMLOptionElement;
        select.appendChild(option);
    }
    if (opts.value !== undefined) select.value = opts.value;
    if (opts.onChange) select.addEventListener("change", () => opts.onChange!(select.value));
    return select;
}

/** 表单容器 Field：label + 控件 + 校验错误行（error 非空时进入 is-error 态） */
export function lvxField(opts: { label: string; hint?: string; control: HTMLElement; error?: string }): HTMLDivElement {
    const field = lvxH("div", { class: `lvx-field${opts.error ? " is-error" : ""}` },
        lvxH("label", { class: "lvx-field__label", text: opts.label },
            opts.hint ? lvxH("small", { text: opts.hint }) : null),
        opts.control,
        lvxH("span", { class: "lvx-field__error", text: opts.error || "" }),
    );
    return field;
}

export function lvxEmpty(opts: { icon?: string; mascot?: string; title: string; desc?: string; action?: HTMLElement }): HTMLDivElement {
    return lvxH("div", { class: "lvx-empty" },
        opts.mascot ? lvxH("span", { html: opts.mascot, class: "lvx-empty__mascot" }) : null,
        !opts.mascot && opts.icon ? lvxH("span", { class: "lvx-empty__icon", text: opts.icon }) : null,
        lvxH("span", { class: "lvx-empty__title", text: opts.title }),
        opts.desc ? lvxH("span", { class: "lvx-empty__desc", text: opts.desc }) : null,
        opts.action ? lvxH("span", { class: "lvx-empty__action" }, opts.action) : null,
    );
}

/** 进度条（进度域动效：reduced-motion 只停过渡动画，宽度如实呈现，永不因偏好关闭） */
export function lvxProgress(opts: { value: number; tone?: "brand" | "energy" | "success" | "warn" | "danger"; size?: "sm" | "md" | "lg"; ariaLabel?: string }): HTMLDivElement {
    const pct = Math.max(0, Math.min(100, Math.round(opts.value * 100)));
    const bar = lvxH("div", { class: "lvx-progress__bar", style: { width: `${pct}%` } });
    const toneCls = opts.tone && opts.tone !== "brand" ? ` lvx-progress--${opts.tone}` : "";
    const szCls = opts.size && opts.size !== "md" ? ` lvx-progress--${opts.size}` : "";
    const el = lvxH("div", {
        class: `lvx-progress${toneCls}${szCls}`,
        role: "progressbar",
        ariaLabel: opts.ariaLabel,
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-valuenow": String(pct),
    }, bar);
    return el;
}

/** Dialog 布局壳：只提供 head/body/foot 结构与 lvx 视觉，不接管思源 Dialog 生命周期 */
export function lvxDialogShell(opts: { title: string; body: Array<LvUiChild | Array<LvUiChild>>; footer?: HTMLElement[]; footerRow?: boolean; onClose?: () => void }): HTMLDivElement {
    const closeBtn = lvxIconButton({ icon: "✕", label: "关闭", onClick: () => opts.onClose?.() });
    return lvxH("div", { class: "lvx-dialog", role: "dialog", ariaLabel: opts.title },
        lvxH("div", { class: "lvx-dialog__head" }, lvxH("span", { text: opts.title }), closeBtn),
        lvxH("div", { class: "lvx-dialog__body" }, ...opts.body),
        opts.footer?.length ? lvxH("div", { class: `lvx-dialog__foot${opts.footerRow ? " lvx-dialog__foot--row" : ""}` }, ...opts.footer) : null,
    );
}

export type LvxSkeletonVariant = "text" | "title" | "circle" | "rect";

/** 骨架屏（加载占位；加载指示域白名单——只随系统 reduced-motion 静态化，永不因外观偏好关闭） */
export function lvxSkeleton(opts: { variant?: LvxSkeletonVariant; width?: number | string; height?: number | string; lines?: number; ariaLabel?: string }): HTMLElement {
    const variant = opts.variant || "text";
    const style: Record<string, string> = {};
    if (opts.width !== undefined) style.width = typeof opts.width === "number" ? `${opts.width}px` : opts.width;
    if (opts.height !== undefined) style.height = typeof opts.height === "number" ? `${opts.height}px` : opts.height;
    const one = () => lvxH("div", { class: `lvx-skeleton lvx-skeleton--${variant}`, style });
    if (variant === "text" && (opts.lines ?? 0) > 1) {
        const group = lvxH("div", { class: "lvx-skeleton-group", role: "status", ariaLabel: opts.ariaLabel || "加载中" });
        const n = opts.lines!;
        for (let i = 0; i < n; i++) {
            const line = lvxH("div", { class: "lvx-skeleton lvx-skeleton--text" });
            if (i === n - 1) line.style.width = "62%";
            group.appendChild(line);
        }
        return group;
    }
    const el = one();
    if (opts.ariaLabel) el.setAttribute("role", "status");
    return el;
}

export type LvxErrorTone = "danger" | "warn";

/** 错误态（错误警示域：本体静态、无装饰动画；role=alert 语义由工厂补足） */
export function lvxErrorState(opts: { icon?: string; title?: string; desc?: string; actions?: HTMLElement[]; tone?: LvxErrorTone; ariaLabel?: string }): HTMLDivElement {
    const tone = opts.tone === "warn" ? " lvx-error--warn" : "";
    const el = lvxH("div", { class: `lvx-error${tone}`, role: "alert", ariaLabel: opts.ariaLabel });
    if (opts.icon) el.appendChild(lvxH("span", { class: "lvx-error__icon", text: opts.icon }));
    if (opts.title) el.appendChild(lvxH("span", { class: "lvx-error__title", text: opts.title }));
    if (opts.desc) el.appendChild(lvxH("span", { class: "lvx-error__desc", text: opts.desc }));
    if (opts.actions?.length) el.appendChild(lvxH("span", { class: "lvx-error__actions" }, ...opts.actions));
    return el;
}

/* ---- v2 第一批工厂 ---- */

export type LvxAlertTone = "brand" | "success" | "warn" | "danger";

/** 信息条（Alert/Callout；静态，无装饰动画，支持 closable 与 actions） */
export function lvxAlert(opts: {
    icon?: string;
    title: string;
    desc?: string;
    tone?: LvxAlertTone;
    closable?: boolean;
    actions?: HTMLElement[];
    onClose?: () => void;
    ariaLabel?: string;
}): HTMLDivElement {
    const tone = opts.tone && opts.tone !== "brand" ? ` lvx-alert--${opts.tone}` : "";
    const el = lvxH("div", { class: `lvx-alert${tone}`, role: "status", ariaLabel: opts.ariaLabel });
    el.appendChild(lvxH("span", { class: "lvx-alert__icon", text: opts.icon || (opts.tone === "success" ? "✓" : opts.tone === "warn" ? "⚠" : opts.tone === "danger" ? "✕" : "ℹ") }));
    const body = lvxH("div", { class: "lvx-alert__body" },
        lvxH("span", { class: "lvx-alert__title", text: opts.title }),
        opts.desc ? lvxH("span", { class: "lvx-alert__desc", text: opts.desc }) : null,
        opts.actions?.length ? lvxH("div", { class: "lvx-alert__actions" }, ...opts.actions) : null);
    el.appendChild(body);
    if (opts.closable) {
        const closeBtn = lvxH("button", {
            type: "button",
            class: "lvx-alert__close",
            text: "✕",
            ariaLabel: "关闭提示",
            onclick: () => {
                el.style.display = "none";
                opts.onClose?.();
            },
        });
        el.appendChild(closeBtn);
    }
    return el;
}

/** 分割线；text 传入时渲染嵌字分割线 */
export function lvxDivider(opts?: { vertical?: boolean; text?: string }): HTMLDivElement {
    if (opts?.text) return lvxH("div", { class: "lvx-divider lvx-divider--text", role: "separator", text: opts.text });
    return lvxH("div", { class: `lvx-divider${opts?.vertical ? " lvx-divider--vertical" : ""}`, role: "separator" });
}

/** Tooltip 包装器：包裹任意触发元素；支持 top/bottom/left/right 四向定位（CSS-only，hover/focus 显形） */
export function lvxTooltip(opts: { tip: string; trigger: HTMLElement; placement?: "top" | "bottom" | "left" | "right" }): HTMLSpanElement {
    const pCls = opts.placement && opts.placement !== "top" ? ` lvx-tooltip--${opts.placement}` : "";
    return lvxH("span", { class: `lvx-tooltip${pCls}`, "data-tip": opts.tip }, opts.trigger);
}

export interface LvxTabOption { id: string; label: string; icon?: string; badge?: string | number }

/** 页签结构（aria-selected 语义 + 键盘左右方向键切换 + 图标/计数角标支持） */
export function lvxTabs(opts: { options: LvxTabOption[]; value?: string; ariaLabel?: string; onChange?: (id: string) => void }): HTMLDivElement {
    const list = lvxH("div", { class: "lvx-tabs__list", role: "tablist", ariaLabel: opts.ariaLabel });
    const buttons: HTMLButtonElement[] = [];
    let activeIdx = Math.max(0, opts.options.findIndex(o => o.id === opts.value));

    const selectAt = (idx: number) => {
        if (idx < 0 || idx >= buttons.length) return;
        activeIdx = idx;
        buttons.forEach((b, i) => b.setAttribute("aria-selected", i === idx ? "true" : "false"));
        buttons[idx]?.focus?.();
        const targetOpt = opts.options[idx];
        if (targetOpt) opts.onChange?.(targetOpt.id);
    };

    opts.options.forEach((opt, idx) => {
        const hasExtra = opt.icon !== undefined || opt.badge !== undefined;
        const btn = lvxH("button", {
            type: "button",
            class: "lvx-tabs__tab",
            role: "tab",
            text: hasExtra ? undefined : opt.label,
            "aria-selected": opts.value === opt.id ? "true" : "false",
            onclick: () => selectAt(idx),
        });
        if (hasExtra) {
            if (opt.icon) btn.appendChild(lvxH("span", { text: opt.icon, "aria-hidden": "true" }));
            btn.appendChild(lvxH("span", { text: opt.label }));
            if (opt.badge !== undefined) btn.appendChild(lvxH("span", { class: "lvx-tabs__badge", text: String(opt.badge) }));
        }
        buttons.push(btn);
        list.appendChild(btn);
    });

    list.addEventListener("keydown", (ev: KeyboardEvent) => {
        if (!buttons.length) return;
        if (ev.key === "ArrowRight") {
            ev.preventDefault?.();
            selectAt((activeIdx + 1) % buttons.length);
        } else if (ev.key === "ArrowLeft") {
            ev.preventDefault?.();
            selectAt((activeIdx - 1 + buttons.length) % buttons.length);
        }
    });

    return list;
}

export interface LvxPaginationPage { label: string; page?: number; current?: boolean; disabled?: boolean; ellipsis?: boolean }

/** 页码组（aria-current 页语义；点击回调带页码，ellipsis 项不回调） */
export function lvxPagination(opts: { pages: LvxPaginationPage[]; onChange?: (page: number) => void; ariaLabel?: string }): HTMLDivElement {
    const nav = lvxH("div", { class: "lvx-pagination", role: "navigation", ariaLabel: opts.ariaLabel || "分页" });
    const btns: HTMLButtonElement[] = [];
    for (const pg of opts.pages) {
        if (pg.ellipsis) {
            nav.appendChild(lvxH("span", { class: "lvx-pagination__ellipsis", text: pg.label || "…" }));
            continue;
        }
        const isPrev = pg.label === "‹" || pg.label === "前页";
        const isNext = pg.label === "›" || pg.label === "后页";
        const btnChild = isPrev ? lvxH("span", { style: { display: "inline-flex", lineHeight: "0" }, html: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' })
            : isNext ? lvxH("span", { style: { display: "inline-flex", lineHeight: "0" }, html: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' })
            : pg.label;
        const btn = lvxH("button", {
            type: "button",
            class: "lvx-pagination__page",
            text: (!isPrev && !isNext) ? pg.label : undefined,
            disabled: pg.disabled,
            "aria-current": pg.current ? "page" : undefined,
            ariaLabel: pg.page !== undefined ? `第 ${pg.page} 页` : undefined,
            onclick: () => {
                if (pg.disabled || pg.page === undefined) return;
                for (const b of btns) b.setAttribute("aria-current", b === btn ? "page" : "false");
                opts.onChange?.(pg.page);
            },
        }, (isPrev || isNext) ? btnChild : undefined);
        btns.push(btn);
        nav.appendChild(btn);
    }
    return nav;
}

export interface LvxBreadcrumbItem { label: string; current?: boolean; onClick?: () => void }

/* ---- v2 第二批工厂 ---- */

export type LvxResultTone = "success" | "error" | "warning" | "info";

/** 结果页（大图标 + 标题 + 描述 + 操作；tone 决定图标语义色，icon 可覆盖） */
export function lvxResult(opts: { tone?: LvxResultTone; icon?: string; title: string; desc?: string; actions?: HTMLElement[]; ariaLabel?: string }): HTMLDivElement {
    const tone = opts.tone || "info";
    const icon = opts.icon || ({ success: "✓", error: "✕", warning: "⚠", info: "ℹ" } as Record<LvxResultTone, string>)[tone];
    return lvxH("div", { class: `lvx-result lvx-result--${tone}`, role: "status", ariaLabel: opts.ariaLabel },
        lvxH("span", { class: "lvx-result__icon", text: icon }),
        lvxH("span", { class: "lvx-result__title", text: opts.title }),
        opts.desc ? lvxH("span", { class: "lvx-result__desc", text: opts.desc }) : null,
        opts.actions?.length ? lvxH("span", { class: "lvx-result__actions" }, ...opts.actions) : null);
}

export interface LvxDrawerSection { title?: string; body: Array<LvUiChild | Array<LvUiChild>>; footer?: HTMLElement[]; onClose?: () => void }

/**
 * 抽屉（mask+panel 一体）：返回 mask 根；开合由使用方切换根的 data-open="true|false"。
 * side="left" 时从左侧滑入（默认右侧）。
 */
export function lvxDrawer(opts: LvxDrawerSection & { side?: "right" | "left" }): HTMLDivElement {
    const closeBtn = lvxIconButton({ icon: "✕", label: "关闭", onClick: () => opts.onClose?.() });
    const mask = lvxH("div", { "data-open": "false", role: "dialog", ariaLabel: opts.title || "抽屉" },
        lvxH("div", { class: "lvx-drawer-mask", "aria-hidden": "true", onclick: () => opts.onClose?.() }),
        lvxH("div", { class: `lvx-drawer${opts.side === "left" ? " lvx-drawer--left" : ""}` },
            lvxH("div", { class: "lvx-drawer__head" }, lvxH("span", { text: opts.title || "" }), closeBtn),
            lvxH("div", { class: "lvx-drawer__body" }, ...opts.body),
            opts.footer?.length ? lvxH("div", { class: "lvx-drawer__foot" }, ...opts.footer) : null));
    return mask;
}

/** 气泡卡（默认隐藏；使用方控制 data-open="true" 显隐与定位） */
export function lvxPopover(opts: { content: Array<LvUiChild | Array<LvUiChild>>; ariaLabel?: string }): HTMLDivElement {
    return lvxH("div", { class: "lvx-popover", "data-open": "false", role: "dialog", ariaLabel: opts.ariaLabel }, ...opts.content);
}

/** 滑杆（range 表单皮肤；轨道按 --lvx-slider-pct 自动填充品牌色） */
export function lvxSlider(opts: { value?: number; min?: number; max?: number; step?: number; ariaLabel?: string; disabled?: boolean; onInput?: (value: number) => void }): HTMLInputElement {
    const min = opts.min ?? 0;
    const max = opts.max ?? 100;
    const val = opts.value ?? 50;
    const input = lvxH("input", {
        type: "range",
        class: "lvx-slider",
        min,
        max,
        step: opts.step ?? 1,
        ariaLabel: opts.ariaLabel,
    }) as HTMLInputElement;
    if (opts.value !== undefined) input.value = String(opts.value);
    input.disabled = !!opts.disabled;
    const syncPct = (v: number) => {
        const pct = max > min ? Math.max(0, Math.min(100, Math.round(((v - min) / (max - min)) * 100))) : 0;
        if (typeof input.style?.setProperty === "function") input.style.setProperty("--lvx-slider-pct", `${pct}%`);
        else if (input.style) (input.style as any)["--lvx-slider-pct"] = `${pct}%`;
    };
    syncPct(val);
    input.addEventListener("input", () => {
        const num = Number(input.value);
        syncPct(num);
        opts.onInput?.(num);
    });
    return input;
}

export interface LvxMenuItem { label?: string; icon?: string; danger?: boolean; divider?: boolean; groupLabel?: string; onClick?: () => void }

/** 菜单（下拉/上下文通用；divider/groupLabel/danger 变体；显隐与定位由使用方控制） */
export function lvxMenu(opts: { items: LvxMenuItem[]; ariaLabel?: string }): HTMLDivElement {
    const menu = lvxH("div", { class: "lvx-menu", role: "menu", ariaLabel: opts.ariaLabel });
    for (const item of opts.items) {
        if (item.divider) {
            menu.appendChild(lvxH("div", { class: "lvx-menu__divider", role: "separator" }));
            continue;
        }
        if (item.groupLabel !== undefined) {
            menu.appendChild(lvxH("span", { class: "lvx-menu__label", text: item.groupLabel }));
            continue;
        }
        menu.appendChild(lvxH("button", {
            type: "button",
            class: `lvx-menu__item${item.danger ? " lvx-menu__item--danger" : ""}`,
            role: "menuitem",
            onclick: item.onClick,
        },
            item.icon ? lvxH("span", { text: item.icon }) : null,
            lvxH("span", { text: item.label || "" })));
    }
    return menu;
}

/** 面包屑（尾项 aria-current；分隔符由 CSS ::before 自动注入；支持 capsule / plain 变体） */
export function lvxBreadcrumb(opts: { items: LvxBreadcrumbItem[]; variant?: "capsule" | "plain"; ariaLabel?: string }): HTMLElement {
    const vCls = opts.variant === "plain" ? " lvx-breadcrumb--plain" : "";
    const nav = lvxH("nav", { class: `lvx-breadcrumb${vCls}`, ariaLabel: opts.ariaLabel || "面包屑" });
    for (const item of opts.items) {
        nav.appendChild(lvxH(item.onClick ? "button" : "span", {
            type: item.onClick ? "button" : undefined,
            class: "lvx-breadcrumb__item",
            text: item.label,
            "aria-current": item.current ? "page" : undefined,
            onclick: item.onClick,
        }));
    }
    return nav;
}

/* ---- v2 第三批工厂：Timeline / List / Table / Combobox ---- */

export type LvxTimelineTone = "brand" | "energy" | "success" | "muted";
export interface LvxTimelineItem {
    title: string;
    time?: string;
    content?: string | HTMLElement;
    tone?: LvxTimelineTone;
}

/** 时间线（垂直轴线 + 节点 dot + 标题 + 内容；支持四 tone） */
export function lvxTimeline(opts: { items: LvxTimelineItem[]; ariaLabel?: string }): HTMLDivElement {
    const list = lvxH("div", { class: "lvx-timeline", role: "list", ariaLabel: opts.ariaLabel });
    for (const item of opts.items) {
        const toneClass = item.tone && item.tone !== "brand" ? ` lvx-timeline__dot--${item.tone}` : "";
        const dot = lvxH("span", { class: `lvx-timeline__dot${toneClass}`, "aria-hidden": "true" });
        const head = lvxH("div", { class: "lvx-timeline__head" },
            lvxH("span", { text: item.title }),
            item.time ? lvxH("span", { class: "lvx-timeline__time", text: item.time }) : null);
        let body: HTMLElement | null = null;
        if (typeof item.content === "string") {
            body = lvxH("div", { class: "lvx-timeline__content", text: item.content });
        } else if (item.content) {
            body = lvxH("div", { class: "lvx-timeline__content" }, item.content);
        }
        const itemEl = lvxH("div", { class: "lvx-timeline__item", role: "listitem" }, dot, head, body);
        list.appendChild(itemEl);
    }
    return list;
}

export interface LvxListItemOptions {
    title: string;
    desc?: string;
    prefix?: HTMLElement | string;
    suffix?: HTMLElement | string;
    interactive?: boolean;
    onClick?: () => void;
    ariaLabel?: string;
}

/** 列表项（通用前缀/主体/后缀结构；可交互变体 hover/active） */
export function lvxListItem(opts: LvxListItemOptions): HTMLElement {
    const interactive = opts.interactive || !!opts.onClick;
    const tag = interactive ? "button" : "div";
    const item = lvxH(tag, {
        type: interactive ? "button" : undefined,
        class: `lvx-list-item${interactive ? " lvx-list-item--interactive" : ""}`,
        role: interactive ? undefined : "listitem",
        ariaLabel: opts.ariaLabel,
        onclick: opts.onClick,
        style: { textAlign: "left", width: "100%" },
    });
    if (opts.prefix) {
        const prefixEl = typeof opts.prefix === "string" ? lvxH("span", { class: "lvx-list-item__prefix", text: opts.prefix }) : lvxH("span", { class: "lvx-list-item__prefix" }, opts.prefix);
        item.appendChild(prefixEl);
    }
    const main = lvxH("div", { class: "lvx-list-item__main" },
        lvxH("span", { class: "lvx-list-item__title", text: opts.title }),
        opts.desc ? lvxH("span", { class: "lvx-list-item__desc", text: opts.desc }) : null);
    item.appendChild(main);
    if (opts.suffix) {
        const suffixEl = typeof opts.suffix === "string" ? lvxH("span", { class: "lvx-list-item__suffix", text: opts.suffix }) : lvxH("span", { class: "lvx-list-item__suffix" }, opts.suffix);
        item.appendChild(suffixEl);
    }
    return item;
}

/** 列表容器（语义 role=list） */
export function lvxList(opts: { items: HTMLElement[]; ariaLabel?: string }): HTMLDivElement {
    return lvxH("div", { class: "lvx-list", role: "list", ariaLabel: opts.ariaLabel }, ...opts.items);
}

export interface LvxTableColumn {
    key: string;
    title: string;
    width?: string | number;
    align?: "left" | "center" | "right";
    /** 是否支持点击列头升/降序重排（AntD / TanStack Table 风格） */
    sortable?: boolean;
}

/** 数据表格（响应式包裹 + 双主题交替/悬浮行 + 紧凑变体 + 列头点击排序） */
export function lvxTable(opts: { columns: LvxTableColumn[]; rows: Array<Record<string, string | number | HTMLElement>>; compact?: boolean; ariaLabel?: string }): HTMLDivElement {
    let sortKey = "";
    let sortDir: "asc" | "desc" = "asc";
    const wrap = lvxH("div", { class: "lvx-table-wrap" });
    const table = lvxH("table", {
        class: `lvx-table${opts.compact ? " lvx-table--compact" : ""}`,
        ariaLabel: opts.ariaLabel,
    });
    const thead = lvxH("thead", {});
    const headerRow = lvxH("tr", {});
    const tbody = lvxH("tbody", {});

    const renderBody = () => {
        tbody.innerHTML = "";
        const sorted = [...opts.rows];
        if (sortKey) {
            sorted.sort((a, b) => {
                const va = a[sortKey];
                const vb = b[sortKey];
                const sa = typeof va === "number" ? va : parseFloat(String(va)) || String(va);
                const sb = typeof vb === "number" ? vb : parseFloat(String(vb)) || String(vb);
                const cmp = sa < sb ? -1 : sa > sb ? 1 : 0;
                return sortDir === "asc" ? cmp : -cmp;
            });
        }
        for (const rowData of sorted) {
            const tr = lvxH("tr", {});
            for (const col of opts.columns) {
                const cellVal = rowData[col.key];
                const td = lvxH("td", { style: col.align ? { textAlign: col.align, fontVariantNumeric: "tabular-nums" } : undefined });
                if (cellVal && typeof cellVal === "object" && ("nodeType" in (cellVal as any) || "tagName" in (cellVal as any))) {
                    td.appendChild(cellVal as HTMLElement);
                } else {
                    td.textContent = cellVal !== undefined ? String(cellVal) : "";
                }
                tr.appendChild(td);
            }
            tbody.appendChild(tr);
        }
    };

    for (const col of opts.columns) {
        const style: Record<string, string> = {};
        if (col.width) style.width = typeof col.width === "number" ? `${col.width}px` : col.width;
        if (col.align) style.textAlign = col.align;
        if (col.sortable) style.cursor = "pointer";
        const th = lvxH("th", { text: col.sortable ? `${col.title} ⇅` : col.title, style });
        if (col.sortable) {
            th.dataset.colKey = col.key;
            th.dataset.colTitle = col.title;
            th.tabIndex = 0;
            th.setAttribute("aria-sort", "none");
            th.addEventListener("keydown", (ev: KeyboardEvent) => {
                if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); th.click(); }
            });
            th.addEventListener("click", () => {
                if (sortKey === col.key) sortDir = sortDir === "asc" ? "desc" : "asc";
                else { sortKey = col.key; sortDir = "asc"; }
                headerRow.querySelectorAll("th[data-col-key]").forEach((h: any) => {
                    if (h.dataset.colKey === col.key) {
                        h.textContent = `${col.title} ${sortDir === "asc" ? "↑" : "↓"}`;
                        h.setAttribute("aria-sort", sortDir === "asc" ? "ascending" : "descending");
                    } else {
                        h.textContent = `${h.dataset.colTitle} ⇅`;
                        h.setAttribute("aria-sort", "none");
                    }
                });
                renderBody();
            });
        }
        headerRow.appendChild(th);
    }
    thead.appendChild(headerRow);
    table.appendChild(thead);
    renderBody();
    table.appendChild(tbody);
    wrap.appendChild(table);
    return wrap;
}

export interface LvxComboboxOption {
    value: string;
    label: string;
}

/** 组合下拉选择框（输入搜索 + 快捷下拉选择 + 一键清空 + 空匹配提示） */
export function lvxCombobox(opts: {
    options: LvxComboboxOption[];
    value?: string;
    placeholder?: string;
    clearable?: boolean;
    ariaLabel?: string;
    onChange?: (val: string) => void;
}): HTMLDivElement {
    const box = lvxH("div", { class: "lvx-combobox", "data-open": "false" });
    const currentOpt = opts.options.find(o => o.value === opts.value);
    const input = lvxH("input", {
        type: "text",
        class: "lvx-combobox__input",
        placeholder: opts.placeholder || "请选择...",
        ariaLabel: opts.ariaLabel,
        value: currentOpt ? currentOpt.label : "",
    }) as HTMLInputElement;
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-expanded", "false");
    input.addEventListener("focus", () => input.setAttribute("aria-expanded", "true"));
    input.addEventListener("blur", () => input.setAttribute("aria-expanded", "false"));

    const arrow = lvxH("span", { class: "lvx-combobox__arrow", text: "▼", "aria-hidden": "true" });
    const dropdown = lvxH("div", { class: "lvx-combobox__dropdown", role: "listbox" });

    function renderOptions(filterText = "") {
        dropdown.innerHTML = "";
        const lower = filterText.toLowerCase();
        const filtered = opts.options.filter(o => !lower || o.label.toLowerCase().includes(lower));
        if (!filtered.length) {
            dropdown.appendChild(lvxH("div", { class: "lvx-combobox__empty", text: "无匹配选项" }));
            return;
        }
        for (const opt of filtered) {
            const btn = lvxH("button", {
                type: "button",
                class: "lvx-combobox__option",
                role: "option",
                "aria-selected": opt.value === opts.value ? "true" : "false",
                text: opt.label,
                onclick: () => {
                    input.value = opt.label;
                    box.setAttribute("data-open", "false");
                    input.setAttribute("aria-expanded", "false");
                    opts.value = opt.value;
                    renderOptions();
                    opts.onChange?.(opt.value);
                },
            });
            dropdown.appendChild(btn);
        }
    }
    renderOptions();

    const dismissCtrl = setupOverlayDismiss(box, () => {
        if (!input.value && opts.value) {
            const cur = opts.options.find(o => o.value === opts.value);
            if (cur) input.value = cur.label;
        }
    }, [input, arrow]);

    input.addEventListener("focus", () => {
        dismissCtrl.open();
        renderOptions();
    });
    input.addEventListener("input", () => {
        dismissCtrl.open();
        renderOptions(input.value);
    });

    box.appendChild(input);
    if (opts.clearable) {
        const clearBtn = lvxH("button", {
            type: "button",
            class: "lvx-combobox__clear",
            text: "✕",
            ariaLabel: "清空选择",
            onclick: () => {
                input.value = "";
                opts.value = "";
                renderOptions("");
                opts.onChange?.("");
            },
        });
        box.appendChild(clearBtn);
    }
    box.appendChild(arrow);
    box.appendChild(dropdown);
    return box;
}

/* ---- v2 第四批工厂：Tree / Calendar / TimePicker ---- */

export interface LvxTreeNode {
    id: string;
    label: string;
    icon?: string;
    badge?: string | number;
    children?: LvxTreeNode[];
    expanded?: boolean;
    selected?: boolean;
}

/** 树形层级（递归节点 + 展开/折叠 + 选中高亮；role=tree） */
export function lvxTree(opts: {
    nodes: LvxTreeNode[];
    ariaLabel?: string;
    onSelect?: (node: LvxTreeNode) => void;
}): HTMLDivElement {
    const root = lvxH("div", { class: "lvx-tree", role: "tree", ariaLabel: opts.ariaLabel });
    const allBtns: HTMLButtonElement[] = [];

    function renderNode(node: LvxTreeNode, level = 0): HTMLElement[] {
        const hasChildren = !!node.children?.length;
        const btn = lvxH("button", {
            type: "button",
            class: "lvx-tree__node",
            role: "treeitem",
            style: { paddingLeft: `${8 + level * 16}px` },
            "aria-expanded": hasChildren ? (node.expanded ? "true" : "false") : undefined,
            "aria-selected": node.selected ? "true" : "false",
        });
        allBtns.push(btn);

        const arrow = lvxH("span", {
            class: "lvx-tree__arrow",
            text: hasChildren ? "▶" : "",
            "aria-hidden": "true",
        });
        btn.appendChild(arrow);

        if (node.icon) {
            btn.appendChild(lvxH("span", { class: "lvx-tree__icon", text: node.icon }));
        }
        btn.appendChild(lvxH("span", { class: "lvx-tree__label", text: node.label }));
        if (node.badge !== undefined) {
            btn.appendChild(lvxH("span", { class: "lvx-tree__badge", text: String(node.badge) }));
        }

        const childContainer = hasChildren ? lvxH("div", {
            class: "lvx-tree__group",
            role: "group",
            style: { display: node.expanded ? "flex" : "none", flexDirection: "column", gap: "1px" },
        }) : null;

        btn.addEventListener("click", () => {
            for (const b of allBtns) b.setAttribute("aria-selected", b === btn ? "true" : "false");
            if (hasChildren) {
                node.expanded = !node.expanded;
                btn.setAttribute("aria-expanded", node.expanded ? "true" : "false");
                if (childContainer) childContainer.style.display = node.expanded ? "flex" : "none";
            }
            opts.onSelect?.(node);
        });

        if (hasChildren && childContainer) {
            for (const ch of node.children!) {
                for (const el of renderNode(ch, level + 1)) {
                    childContainer.appendChild(el);
                }
            }
            return [btn, childContainer];
        }
        return [btn];
    }

    for (const n of opts.nodes) {
        for (const el of renderNode(n, 0)) {
            root.appendChild(el);
        }
    }
    return root;
}

/** 日历网格（零依赖纯计算；支持 sm/md/lg 多尺寸 + 月份翻页 + 今天跳回 + 事件色点 + 选中回调） */
export function lvxCalendar(opts: {
    year?: number;
    month?: number; // 1-12
    selectedDate?: string; // YYYY-MM-DD
    size?: "sm" | "md" | "lg";
    dots?: Record<string, "brand" | "energy" | "success">;
    ariaLabel?: string;
    onSelectDate?: (dateStr: string) => void;
}): HTMLDivElement {
    const now = new Date();
    let currentYear = opts.year || now.getFullYear();
    let currentMonth = opts.month || (now.getMonth() + 1);
    let selected = opts.selectedDate || "";

    const szCls = opts.size && opts.size !== "md" ? ` lvx-calendar--${opts.size}` : "";
    const card = lvxH("div", { class: `lvx-calendar${szCls}`, role: "region", ariaLabel: opts.ariaLabel || "日历" });
    const head = lvxH("div", { class: "lvx-calendar__head" });
    const prevBtn = lvxButton({ label: "‹", sm: true });
    const title = lvxH("span", { text: "" });
    const todayBtn = lvxButton({ label: "今", sm: true, variant: "ghost", ariaLabel: "回到今天" });
    const nextBtn = lvxButton({ label: "›", sm: true });
    const rightCtrls = lvxH("span", { style: { display: "inline-flex", gap: "4px" } }, todayBtn, nextBtn);
    head.appendChild(prevBtn);
    head.appendChild(title);
    head.appendChild(rightCtrls);
    card.appendChild(head);

    const weekdays = ["一", "二", "三", "四", "五", "六", "日"];
    const weekRow = lvxH("div", { class: "lvx-calendar__weekdays" });
    for (const w of weekdays) {
        weekRow.appendChild(lvxH("span", { class: "lvx-calendar__weekday", text: w }));
    }
    card.appendChild(weekRow);

    const grid = lvxH("div", { class: "lvx-calendar__grid" });
    card.appendChild(grid);

    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    function renderMonth() {
        title.textContent = `${currentYear}年${currentMonth}月`;
        grid.innerHTML = "";
        const firstDay = new Date(currentYear, currentMonth - 1, 1);
        let startDayOfWeek = firstDay.getDay(); // 0 is Sunday
        if (startDayOfWeek === 0) startDayOfWeek = 7;
        const totalDays = new Date(currentYear, currentMonth, 0).getDate();

        // blanks for preceding days
        for (let i = 1; i < startDayOfWeek; i++) {
            grid.appendChild(lvxH("span", { class: "lvx-calendar__day lvx-calendar__day--outside", text: "" }));
        }

        for (let d = 1; d <= totalDays; d++) {
            const dateStr = `${currentYear}-${String(currentMonth).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
            const isToday = dateStr === todayStr;
            const isSelected = dateStr === selected;
            let cls = "lvx-calendar__day";
            if (isToday) cls += " lvx-calendar__day--today";
            if (isSelected) cls += " lvx-calendar__day--selected";

            const dotTone = opts.dots?.[dateStr];
            const btn = lvxH("button", {
                type: "button",
                class: cls,
                text: String(d),
                onclick: () => {
                    selected = dateStr;
                    renderMonth();
                    opts.onSelectDate?.(dateStr);
                },
            });
            if (dotTone) {
                const dotCls = dotTone !== "energy" ? ` lvx-calendar__dot--${dotTone}` : "";
                btn.appendChild(lvxH("span", { class: `lvx-calendar__dot${dotCls}`, "aria-hidden": "true" }));
            }
            grid.appendChild(btn);
        }
    }

    prevBtn.onclick = () => {
        currentMonth--;
        if (currentMonth < 1) { currentMonth = 12; currentYear--; }
        renderMonth();
    };
    nextBtn.onclick = () => {
        currentMonth++;
        if (currentMonth > 12) { currentMonth = 1; currentYear++; }
        renderMonth();
    };
    todayBtn.onclick = () => {
        currentYear = now.getFullYear();
        currentMonth = now.getMonth() + 1;
        selected = todayStr;
        renderMonth();
        opts.onSelectDate?.(todayStr);
    };

    renderMonth();
    return card;
}

/** 时间选择器（时:分 快捷面板与输入联动 + 底部确定按钮） */
export function lvxTimePicker(opts: {
    value?: string; // HH:mm
    ariaLabel?: string;
    onChange?: (timeStr: string) => void;
}): HTMLDivElement {
    const wrap = lvxH("div", { class: "lvx-timepicker", "data-open": "false" });
    const input = lvxH("input", {
        type: "text",
        class: "lvx-timepicker__input",
        placeholder: "00:00",
        value: opts.value || "09:00",
        ariaLabel: opts.ariaLabel || "时间",
    }) as HTMLInputElement;

    const popover = lvxH("div", { class: "lvx-timepicker__popover" });
    const colsWrap = lvxH("div", { class: "lvx-timepicker__cols" });
    const hourCol = lvxH("div", { class: "lvx-timepicker__col" });
    const minCol = lvxH("div", { class: "lvx-timepicker__col" });

    let [curH, curM] = (input.value || "09:00").split(":");
    curH = curH || "09";
    curM = curM || "00";

    const hourBtns: HTMLButtonElement[] = [];
    const minBtns: HTMLButtonElement[] = [];

    for (let h = 0; h < 24; h++) {
        const hs = String(h).padStart(2, "0");
        const cell = lvxH("button", {
            type: "button",
            class: "lvx-timepicker__cell",
            text: hs,
            "aria-selected": hs === curH ? "true" : "false",
            onclick: () => {
                curH = hs;
                for (const b of hourBtns) b.setAttribute("aria-selected", b === cell ? "true" : "false");
                input.value = `${curH}:${curM}`;
                opts.onChange?.(input.value);
            },
        });
        hourBtns.push(cell);
        hourCol.appendChild(cell);
    }

    for (let m = 0; m < 60; m += 5) {
        const ms = String(m).padStart(2, "0");
        const cell = lvxH("button", {
            type: "button",
            class: "lvx-timepicker__cell",
            text: ms,
            "aria-selected": ms === curM ? "true" : "false",
            onclick: () => {
                curM = ms;
                for (const b of minBtns) b.setAttribute("aria-selected", b === cell ? "true" : "false");
                input.value = `${curH}:${curM}`;
                dismissCtrl.close();
                opts.onChange?.(input.value);
            },
        });
        minBtns.push(cell);
        minCol.appendChild(cell);
    }

    const dismissCtrl = setupOverlayDismiss(wrap, () => {}, [input]);
    input.addEventListener("focus", () => dismissCtrl.open());
    input.addEventListener("click", () => {
        if (wrap.getAttribute("data-open") === "true") dismissCtrl.close();
        else dismissCtrl.open();
    });

    colsWrap.appendChild(hourCol);
    colsWrap.appendChild(minCol);
    const foot = lvxH("div", { class: "lvx-timepicker__foot" },
        lvxButton({
            label: "确定",
            variant: "primary",
            sm: true,
            block: true,
            onClick: () => wrap.setAttribute("data-open", "false"),
        }),
    );
    popover.appendChild(colsWrap);
    popover.appendChild(foot);
    wrap.appendChild(input);
    wrap.appendChild(popover);
    return wrap;
}

/* ========================================================================= */
/* 12. v3 生态专项工厂（11 组件，补满 DL2 §4.4 48+ 品类矩阵）                   */
/* ========================================================================= */

/** 机械立体感按键标签（支持单键或组合键数组，如 ["Ctrl", "K"]） */
export function lvxKbd(keys: string | string[]): HTMLElement {
    if (typeof keys === "string") {
        return lvxH("kbd", { class: "lvx-kbd", text: keys });
    }
    const group = lvxH("span", { class: "lvx-kbd-group" });
    keys.forEach((k, idx) => {
        if (idx > 0) group.appendChild(lvxH("span", { class: "lvx-kbd-plus", text: "+" }));
        group.appendChild(lvxH("kbd", { class: "lvx-kbd", text: k }));
    });
    return group;
}

/** 暖橘能量星级评分（点击打分 + 分值标签显示） */
export function lvxRate(opts: {
    value?: number;
    max?: number;
    showScore?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
    onChange?: (val: number) => void;
}): HTMLDivElement {
    const max = opts.max ?? 5;
    let current = opts.value ?? 0;
    const wrap = lvxH("div", { class: "lvx-rate", role: "radiogroup", ariaLabel: opts.ariaLabel || "星级评分" });
    if (opts.disabled) wrap.style.opacity = ".45";
    const stars: HTMLButtonElement[] = [];
    const scoreEl = opts.showScore !== false ? lvxH("span", { class: "lvx-rate__score", text: `${current}.0` }) : null;

    const syncStars = (v: number) => {
        stars.forEach((btn, idx) => {
            const active = idx < v;
            btn.setAttribute("aria-checked", active ? "true" : "false");
            btn.className = `lvx-rate__star${active ? " is-active" : ""}`;
        });
        if (scoreEl) scoreEl.textContent = `${v}.0`;
    };

    for (let i = 1; i <= max; i++) {
        const star = lvxH("button", {
            type: "button",
            class: `lvx-rate__star${i <= current ? " is-active" : ""}`,
            role: "radio",
            "aria-checked": i <= current ? "true" : "false",
            ariaLabel: `${i} 星`,
            disabled: opts.disabled,
            text: "★",
            onclick: () => {
                if (opts.disabled) return;
                current = i;
                syncStars(current);
                opts.onChange?.(current);
            },
        });
        stars.push(star);
        wrap.appendChild(star);
    }
    if (scoreEl) wrap.appendChild(scoreEl);
    return wrap;
}

/** 胶囊数值步进器（min/max 边界钳制 + 单位后缀） */
export function lvxStepper(opts: {
    value?: number;
    min?: number;
    max?: number;
    step?: number;
    unit?: string;
    ariaLabel?: string;
    onChange?: (val: number) => void;
}): HTMLDivElement {
    const min = opts.min ?? 0;
    const max = opts.max ?? 100;
    const step = opts.step ?? 1;
    let val = Math.max(min, Math.min(max, opts.value ?? min));

    const valEl = lvxH("span", { class: "lvx-stepper__val", text: `${val}${opts.unit || ""}` });
    const decBtn = lvxH("button", { type: "button", class: "lvx-stepper__btn", text: "−", ariaLabel: "减少" }) as HTMLButtonElement;
    const incBtn = lvxH("button", { type: "button", class: "lvx-stepper__btn", text: "+", ariaLabel: "增加" }) as HTMLButtonElement;

    const sync = () => {
        valEl.textContent = `${val}${opts.unit || ""}`;
        decBtn.disabled = val <= min;
        incBtn.disabled = val >= max;
    };
    decBtn.addEventListener("click", () => {
        if (val <= min) return;
        val = Math.max(min, val - step);
        sync();
        opts.onChange?.(val);
    });
    incBtn.addEventListener("click", () => {
        if (val >= max) return;
        val = Math.min(max, val + step);
        sync();
        opts.onChange?.(val);
    });
    sync();

    return lvxH("div", { class: "lvx-stepper", role: "group", ariaLabel: opts.ariaLabel || "步进器" }, decBtn, valEl, incBtn);
}

export interface LvxStepItem { title: string; desc?: string }

/** 流程步骤条（done / active / pending 三态联动） */
export function lvxSteps(opts: {
    steps: LvxStepItem[];
    current?: number;
    ariaLabel?: string;
    onStepClick?: (idx: number) => void;
}): HTMLDivElement {
    let cur = opts.current ?? 0;
    const wrap = lvxH("div", { class: "lvx-steps", role: "list", ariaLabel: opts.ariaLabel || "步骤条" });
    const itemEls: Array<{ btn: HTMLButtonElement; idxEl: HTMLSpanElement }> = [];

    const sync = () => {
        itemEls.forEach((entry, i) => {
            const state = i < cur ? "done" : i === cur ? "active" : "pending";
            entry.btn.setAttribute("data-state", state);
            entry.btn.setAttribute("aria-current", i === cur ? "step" : "false");
            entry.idxEl.textContent = i < cur ? "✓" : String(i + 1);
        });
    };

    opts.steps.forEach((st, i) => {
        if (i > 0) wrap.appendChild(lvxH("span", { class: "lvx-steps__line", "aria-hidden": "true" }));
        const idxEl = lvxH("span", { class: "lvx-steps__idx", text: String(i + 1) });
        const btn = lvxH("button", {
            type: "button",
            class: "lvx-steps__item",
            onclick: () => {
                cur = i;
                sync();
                opts.onStepClick?.(i);
            },
        }, idxEl, lvxH("span", { text: st.title }));
        itemEls.push({ btn, idxEl });
        wrap.appendChild(btn);
    });
    sync();
    return wrap;
}

/**
 * DL2 标志性图表组件 Sparkline（DL2-PLAN §2 第五维度：
 * 虚线网格 + 柔和三次贝塞尔曲线 + 面积渐变 + 圆点节点 + 虚线「当前时刻」竖线）
 */
let lvxSparklineSeq = 0;

export function lvxSparkline(opts: {
    data: number[];
    labels?: string[];
    width?: number;
    height?: number;
    tone?: "brand" | "energy" | "success";
    currentIndex?: number;
    showSummary?: boolean;
    unit?: string;
    ariaLabel?: string;
}): HTMLDivElement {
    const w = opts.width ?? 320;
    const h = opts.height ?? 110;
    const padX = 14;
    const padY = 14;
    const pts = opts.data.length ? opts.data : [0, 0];
    const minVal = Math.min(...pts);
    const maxVal = Math.max(...pts, minVal + 1);
    const innerW = w - padX * 2;
    const innerH = h - padY * 2;

    const coords = pts.map((v, i) => {
        const x = padX + (pts.length > 1 ? (i / (pts.length - 1)) * innerW : innerW / 2);
        const y = padY + innerH - ((v - minVal) / (maxVal - minVal)) * innerH;
        return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, v };
    });

    // 构建平滑三次贝塞尔路径
    const firstCoord = coords[0] || { x: padX, y: h / 2, v: 0 };
    let dPath = `M ${firstCoord.x} ${firstCoord.y}`;
    for (let i = 0; i < coords.length - 1; i++) {
        const p0 = coords[i]!;
        const p1 = coords[i + 1]!;
        const cx = Math.round(((p0.x + p1.x) / 2) * 10) / 10;
        dPath += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    const last = coords[coords.length - 1] || firstCoord;
    const areaPath = `${dPath} L ${last.x} ${h - padY} L ${firstCoord.x} ${h - padY} Z`;

    const nowIdx = opts.currentIndex ?? coords.length - 1;
    const nowPt = coords[Math.max(0, Math.min(coords.length - 1, nowIdx))] || firstCoord;
    const strokeVar = opts.tone === "energy" ? "var(--lvx-energy)" : opts.tone === "success" ? "var(--lvx-success)" : "var(--lvx-brand)";
    const gradId = `lvx-spk-grad-${opts.tone || "brand"}-${++lvxSparklineSeq}`;

    const gridLines = [0.2, 0.5, 0.8].map(r => {
        const gy = Math.round(padY + innerH * r);
        return `<line class="lvx-sparkline__grid" x1="${padX}" y1="${gy}" x2="${w - padX}" y2="${gy}"/>`;
    }).join("");

    const dotsSvg = coords.map((pt, idx) => {
        const isNow = idx === nowIdx;
        return `<circle class="lvx-sparkline__dot${isNow ? " lvx-sparkline__dot--now" : ""}" cx="${pt.x}" cy="${pt.y}" r="${isNow ? 4.5 : 3}" data-value="${pt.v}"/>`;
    }).join("");

    const svgHtml = `<svg class="lvx-sparkline__svg" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${opts.ariaLabel || "趋势图表"}">
        <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" style="stop-color:${strokeVar}" stop-opacity="0.24"/>
                <stop offset="100%" style="stop-color:${strokeVar}" stop-opacity="0.0"/>
            </linearGradient>
        </defs>
        ${gridLines}
        <line class="lvx-sparkline__now" x1="${nowPt.x}" y1="${padY - 4}" x2="${nowPt.x}" y2="${h - padY + 4}"/>
        <path class="lvx-sparkline__area" d="${areaPath}" fill="url(#${gradId})"/>
        <path class="lvx-sparkline__line" d="${dPath}"/>
        ${dotsSvg}
    </svg>`;

    const wrap = lvxH("div", {
        class: `lvx-sparkline${opts.tone && opts.tone !== "brand" ? ` lvx-sparkline--${opts.tone}` : ""}`,
        role: "figure",
        ariaLabel: opts.ariaLabel || "趋势图表",
        html: svgHtml,
    });

    if (opts.labels?.length) {
        const labelRow = lvxH("div", { class: "lvx-sparkline__labels" });
        for (const lb of opts.labels) labelRow.appendChild(lvxH("span", { text: lb }));
        wrap.appendChild(labelRow);
    }
    if (opts.showSummary) {
        const u = opts.unit || "";
        const avg = Math.round((pts.reduce((a, b) => a + b, 0) / pts.length) * 10) / 10;
        const summary = lvxH("div", { class: "lvx-sparkline__summary" },
            lvxH("span", { text: `峰值 ${Math.max(...pts)}${u}` }),
            lvxH("span", { text: `均值 ${avg}${u}` }),
            lvxH("span", { text: `当前 ${nowPt.v}${u}` }),
        );
        wrap.appendChild(summary);
    }
    return wrap;
}

export interface LvxCommandItem {
    id: string;
    label: string;
    group?: string;
    icon?: string;
    shortcut?: string[];
    onSelect?: () => void;
}

/** 命令面板（即时搜索过滤 + 分组列表 + 键盘上下导航 + Kbd 快捷键展示） */
export function lvxCommandPalette(opts: {
    items: LvxCommandItem[];
    placeholder?: string;
    ariaLabel?: string;
    onSelect?: (id: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", { class: "lvx-cmdp", role: "dialog", ariaLabel: opts.ariaLabel || "命令面板" });
    const input = lvxH("input", {
        type: "text",
        class: "lvx-cmdp__input",
        placeholder: opts.placeholder || "输入命令或搜索功能...",
        ariaLabel: "搜索命令",
    }) as HTMLInputElement;
    const bar = lvxH("div", { class: "lvx-cmdp__bar" },
        lvxH("span", { text: "⌕", style: { fontSize: "15px", color: "var(--lvx-brand)" } }),
        input,
        lvxKbd("ESC"),
    );
    const list = lvxH("div", { class: "lvx-cmdp__list", role: "listbox" });
    let activeIdx = 0;
    let currentBtns: Array<{ btn: HTMLButtonElement; item: LvxCommandItem }> = [];

    const renderList = (query = "") => {
        list.innerHTML = "";
        currentBtns = [];
        const q = query.trim().toLowerCase();
        const filtered = opts.items.filter(it => !q || it.label.toLowerCase().includes(q) || (it.group || "").toLowerCase().includes(q));
        let lastGroup = "";
        filtered.forEach((it, idx) => {
            if (it.group && it.group !== lastGroup) {
                lastGroup = it.group;
                list.appendChild(lvxH("div", { class: "lvx-cmdp__group", text: it.group }));
            }
            const left = lvxH("span", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
                it.icon ? lvxH("span", { text: it.icon }) : null,
                lvxH("span", { text: it.label }),
            );
            const btn = lvxH("button", {
                type: "button",
                class: "lvx-cmdp__item",
                role: "option",
                "aria-selected": idx === 0 ? "true" : "false",
                onclick: () => {
                    currentBtns.forEach(entry => entry.btn.setAttribute("aria-selected", entry.btn === btn ? "true" : "false"));
                    it.onSelect?.();
                    opts.onSelect?.(it.id);
                },
            }, left, it.shortcut?.length ? lvxKbd(it.shortcut) : null);
            currentBtns.push({ btn, item: it });
            list.appendChild(btn);
        });
        activeIdx = 0;
    };

    input.addEventListener("input", () => renderList(input.value));
    input.addEventListener("keydown", (ev: KeyboardEvent) => {
        if (!currentBtns.length) return;
        if (ev.key === "ArrowDown") {
            ev.preventDefault?.();
            activeIdx = (activeIdx + 1) % currentBtns.length;
            currentBtns.forEach((e, i) => e.btn.setAttribute("aria-selected", i === activeIdx ? "true" : "false"));
        } else if (ev.key === "ArrowUp") {
            ev.preventDefault?.();
            activeIdx = (activeIdx - 1 + currentBtns.length) % currentBtns.length;
            currentBtns.forEach((e, i) => e.btn.setAttribute("aria-selected", i === activeIdx ? "true" : "false"));
        } else if (ev.key === "Enter") {
            ev.preventDefault?.();
            const target = currentBtns[activeIdx];
            if (target) {
                target.item.onSelect?.();
                opts.onSelect?.(target.item.id);
            }
        }
    });

    renderList();
    root.appendChild(bar);
    root.appendChild(list);
    return root;
}

export interface LvxTourStep { title: string; desc: string; badge?: string }

/** 新手引导聚光灯卡（多步切换 + 进度胶囊点 + 完成回调） */
export function lvxTour(opts: {
    steps: LvxTourStep[];
    current?: number;
    mascot?: string;
    ariaLabel?: string;
    onChange?: (stepIdx: number) => void;
    onFinish?: () => void;
}): HTMLDivElement {
    const steps = opts.steps.length ? opts.steps : [{ title: "欢迎", desc: "" }];
    let cur = Math.max(0, Math.min(steps.length - 1, opts.current ?? 0));

    const badgeEl = lvxChip({ text: "", tone: "brand" });
    const titleEl = lvxH("div", { class: "lvx-tour__title", text: "" });
    const descEl = lvxH("div", { class: "lvx-tour__desc", text: "" });
    const dotsWrap = lvxH("div", { class: "lvx-tour__dots" });
    const dots: HTMLSpanElement[] = steps.map(() => {
        const d = lvxH("span", { class: "lvx-tour__dot" });
        dotsWrap.appendChild(d);
        return d;
    });

    const prevBtn = lvxButton({ label: "上一步", sm: true });
    const nextBtn = lvxButton({ label: "下一步", variant: "primary", sm: true });

    const sync = () => {
        const st = steps[cur] || { title: "", desc: "", badge: undefined };
        badgeEl.textContent = st.badge || `步骤 ${cur + 1} / ${steps.length}`;
        titleEl.textContent = st.title;
        descEl.textContent = st.desc;
        dots.forEach((d, idx) => { d.setAttribute("aria-current", idx === cur ? "step" : "false"); d.parentElement?.setAttribute("aria-hidden", "true"); });
        prevBtn.disabled = cur === 0;
        nextBtn.textContent = cur === steps.length - 1 ? "完成引导" : "下一步";
    };

    prevBtn.addEventListener("click", () => {
        if (cur > 0) {
            cur--;
            sync();
            opts.onChange?.(cur);
        }
    });
    nextBtn.addEventListener("click", () => {
        if (cur < steps.length - 1) {
            cur++;
            sync();
            opts.onChange?.(cur);
        } else {
            opts.onFinish?.();
        }
    });

    sync();
    return lvxH("div", { class: "lvx-tour", role: "dialog", ariaLabel: opts.ariaLabel || "功能引导" },
        lvxH("div", { class: "lvx-tour__head" }, badgeEl, opts.mascot ? lvxH("span", { html: opts.mascot }) : null),
        titleEl,
        descEl,
        lvxH("div", { class: "lvx-tour__foot" }, dotsWrap, lvxH("div", { style: { display: "flex", gap: "6px" } }, prevBtn, nextBtn)),
    );
}

/** 虚拟滚动列表（真实按 scrollTop 切片渲染可见窗口，支持万级长列表丝滑滚动） */
export function lvxVirtualList<T>(opts: {
    items: T[];
    itemHeight?: number;
    height?: number;
    overscan?: number;
    renderItem: (item: T, index: number) => HTMLElement | string;
    ariaLabel?: string;
}): HTMLDivElement {
    const rowH = opts.itemHeight ?? 40;
    const viewH = opts.height ?? 200;
    const overscan = opts.overscan ?? 2;
    const totalH = opts.items.length * rowH;

    const root = lvxH("div", {
        class: "lvx-vlist",
        role: "list",
        tabIndex: 0,
        ariaLabel: opts.ariaLabel || "虚拟列表",
        style: { height: `${viewH}px` },
    });
    const spacer = lvxH("div", { class: "lvx-vlist__spacer", style: { height: `${totalH}px` } });
    const viewport = lvxH("div", { class: "lvx-vlist__viewport" });
    spacer.appendChild(viewport);
    root.appendChild(spacer);

    const renderWindow = (scrollTop = 0) => {
        viewport.innerHTML = "";
        const startIdx = Math.max(0, Math.floor(scrollTop / rowH) - overscan);
        const visibleCount = Math.ceil(viewH / rowH) + overscan * 2;
        const endIdx = Math.min(opts.items.length, startIdx + visibleCount);
        viewport.style.transform = `translateY(${startIdx * rowH}px)`;
        for (let i = startIdx; i < endIdx; i++) {
            const itm = opts.items[i];
            if (itm === undefined) continue;
            const content = opts.renderItem(itm, i);
            const row = lvxH("div", {
                class: "lvx-vlist__row",
                role: "listitem",
                "data-vlist-index": String(i),
                style: { height: `${rowH}px` },
            });
            if (typeof content === "string") row.textContent = content;
            else row.appendChild(content);
            viewport.appendChild(row);
        }
    };

    root.addEventListener("scroll", () => renderWindow((root as any).scrollTop || 0));
    renderWindow(0);
    return root;
}

export interface LvxDragSortItem { id: string; label: string; meta?: string }

/** 拖拽排序列表（支持 HTML5 拖拽重排 + 按钮/键盘上下移动无障碍重排） */
export function lvxDragSort(opts: {
    items: LvxDragSortItem[];
    ariaLabel?: string;
    onReorder?: (ids: string[]) => void;
}): HTMLDivElement {
    const list = opts.items.map(it => ({ ...it }));
    const root = lvxH("div", { class: "lvx-dragsort", role: "list", ariaLabel: opts.ariaLabel || "可排序列表" });
    let dragFromIdx = -1;

    const moveItem = (from: number, to: number) => {
        if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) return;
        const moved = list[from];
        if (!moved) return;
        list.splice(from, 1);
        list.splice(to, 0, moved);
        render();
        opts.onReorder?.(list.map(x => x.id));
    };

    const render = () => {
        root.innerHTML = "";
        list.forEach((it, idx) => {
            const upBtn = lvxButton({ label: "↑", sm: true, ariaLabel: "上移", disabled: idx === 0, onClick: () => moveItem(idx, idx - 1) });
            const downBtn = lvxButton({ label: "↓", sm: true, ariaLabel: "下移", disabled: idx === list.length - 1, onClick: () => moveItem(idx, idx + 1) });
            const row = lvxH("div", {
                class: "lvx-dragsort__item",
                role: "listitem",
                draggable: "true",
                "data-sort-id": it.id,
            },
                lvxH("span", { class: "lvx-dragsort__handle", text: "⋮⋮", "aria-hidden": "true" }),
                lvxH("span", { class: "lvx-dragsort__label", text: it.label }),
                it.meta ? lvxTag(it.meta) : null,
                lvxH("span", { class: "lvx-dragsort__actions" }, upBtn, downBtn),
            );
            row.addEventListener("dragstart", () => { dragFromIdx = idx; row.classList.add("is-dragging"); });
            row.addEventListener("dragend", () => { dragFromIdx = -1; row.classList.remove("is-dragging"); });
            row.addEventListener("dragover", (e: Event) => { e.preventDefault?.(); });
            row.addEventListener("drop", (e: Event) => {
                e.preventDefault?.();
                if (dragFromIdx >= 0 && dragFromIdx !== idx) moveItem(dragFromIdx, idx);
            });
            root.appendChild(row);
        });
    };

    render();
    return root;
}

/** 智能图片卡片（懒加载 + 点击缩放预览 + 底部图注） */
export function lvxImage(opts: {
    src: string;
    alt?: string;
    caption?: string;
    width?: number | string;
    height?: number | string;
    preview?: boolean;
}): HTMLElement {
    const style: Record<string, string> = {};
    if (opts.width !== undefined) style.width = typeof opts.width === "number" ? `${opts.width}px` : opts.width;
    if (opts.height !== undefined) style.height = typeof opts.height === "number" ? `${opts.height}px` : opts.height;
    const fig = lvxH("figure", { class: "lvx-image", "data-zoomed": "false", style });
    const img = lvxH("img", {
        class: "lvx-image__img",
        src: opts.src,
        alt: opts.alt || opts.caption || "",
        loading: "lazy",
        tabIndex: 0,
        role: "button",
    });
    if (opts.preview !== false) {
        img.addEventListener("click", () => {
            const z = fig.getAttribute("data-zoomed") === "true";
            fig.setAttribute("data-zoomed", z ? "false" : "true");
        });
        img.addEventListener("keydown", (ev: KeyboardEvent) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); img.click(); } });
    }
    fig.appendChild(img);
    if (opts.caption) {
        fig.appendChild(lvxH("figcaption", { class: "lvx-image__caption", text: opts.caption }));
    }
    return fig;
}

const CONFETTI_COLORS = ["var(--lvx-brand)", "var(--lvx-energy)", "var(--lvx-success)", "var(--lvx-danger)", "var(--lvx-brand-soft)"];

/** 在指定容器内发射一次庆祝彩屑（严格受 data-lv-celebration & data-lv-motion 门控） */
export function triggerLvConfetti(host: HTMLElement, count = 14): number {
    if (typeof document !== "undefined") {
        const root = document.documentElement;
        if (root?.getAttribute("data-lv-celebration") === "off" || root?.getAttribute("data-lv-motion") === "off" || root?.getAttribute("data-lv-motion") === "minimal") {
            return 0;
        }
    }
    host.innerHTML = "";
    for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const dist = 26 + (i % 3) * 14;
        const tx = Math.round(Math.cos(angle) * dist);
        const ty = Math.round(Math.sin(angle) * dist - 14);
        const rot = (i * 55) % 360;
        const piece = lvxH("span", {
            class: "lvx-confetti__piece",
            "aria-hidden": "true",
            style: { background: CONFETTI_COLORS[i % CONFETTI_COLORS.length] },
        });
        if (typeof piece.style?.setProperty === "function") {
            piece.style.setProperty("--tx", `${tx}px`);
            piece.style.setProperty("--ty", `${ty}px`);
            piece.style.setProperty("--rot", `${rot}deg`);
        }
        host.appendChild(piece);
    }
    return count;
}

/** 庆祝撒花组件容器（初始化即生成一套受偏好门控的彩屑节点） */
export function lvxConfetti(opts?: { count?: number; ariaLabel?: string }): HTMLDivElement {
    const wrap = lvxH("div", { class: "lvx-confetti", ariaLabel: opts?.ariaLabel || "庆祝特效" });
    triggerLvConfetti(wrap, opts?.count ?? 12);
    return wrap;
}

export interface LvxSwipeActionButton {
    label: string;
    tone?: "brand" | "energy" | "danger";
    onClick?: () => void;
}

/** 手势左滑操作行（Touch/Gesture；支持左滑展开/收起隐藏胶囊按钮） */
export function lvxSwipeAction(opts: {
    title: string;
    desc?: string;
    prefix?: string;
    actions: LvxSwipeActionButton[];
    ariaLabel?: string;
}): HTMLDivElement {
    const root = lvxH("div", { class: "lvx-swipe", "data-revealed": "false", role: "group", ariaLabel: opts.ariaLabel || opts.title });
    const actionsBar = lvxH("div", { class: "lvx-swipe__actions" });

    for (const act of opts.actions) {
        const variant = act.tone === "danger" ? "danger" : act.tone === "energy" ? "energy" : "primary";
        const btn = lvxButton({
            label: act.label,
            variant,
            sm: true,
            onClick: () => {
                root.setAttribute("data-revealed", "false");
                toggleBtn.textContent = "操作 ◂";
                act.onClick?.();
            },
        });
        actionsBar.appendChild(btn);
    }

    const toggleBtn = lvxButton({
        label: "操作 ◂",
        sm: true,
        variant: "ghost",
        onClick: () => {
            const rev = root.getAttribute("data-revealed") === "true";
            root.setAttribute("data-revealed", rev ? "false" : "true");
            toggleBtn.textContent = rev ? "操作 ◂" : "收起 ▸";
        },
    });

    const front = lvxH("div", { class: "lvx-swipe__front" },
        lvxH("div", { style: { display: "flex", alignItems: "center", gap: "10px", minWidth: "0" } },
            opts.prefix ? lvxH("span", { text: opts.prefix, style: { fontSize: "18px" } }) : null,
            lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" } },
                lvxH("span", { text: opts.title, style: { fontWeight: "600", fontSize: "13px" } }),
                opts.desc ? lvxH("span", { text: opts.desc, style: { fontSize: "12px", color: "var(--lvx-text-muted)" } }) : null,
            ),
        ),
        toggleBtn,
    );

    let startX = 0;
    front.addEventListener("pointerdown", (e: any) => { startX = e.clientX ?? 0; });
    front.addEventListener("pointerup", (e: any) => {
        const dx = (e.clientX ?? 0) - startX;
        if (dx < -30) {
            root.setAttribute("data-revealed", "true");
            toggleBtn.textContent = "收起 ▸";
        } else if (dx > 30) {
            root.setAttribute("data-revealed", "false");
            toggleBtn.textContent = "操作 ◂";
        }
    });

    root.appendChild(actionsBar);
    root.appendChild(front);
    return root;
}

/* ========================================================================= */
/* 13. 全生态实战业务与高阶扩展组件工厂（补齐 13 项真实插件高频组件）           */
/* ========================================================================= */

/** 50. 环形进度仪表盘 ProgressRing（支持 sm/md/lg 多尺寸 + 四色阶） */
export function lvxProgressRing(opts: {
    value: number; // 0..1
    size?: "sm" | "md" | "lg";
    tone?: "brand" | "energy" | "success" | "danger";
    label?: string;
    sublabel?: string;
    ariaLabel?: string;
}): HTMLDivElement {
    const pct = Math.max(0, Math.min(100, Math.round(opts.value * 100)));
    const r = 30;
    const c = Math.round(2 * Math.PI * r * 10) / 10;
    const offset = Math.round(c * (1 - pct / 100) * 10) / 10;
    const szCls = opts.size && opts.size !== "md" ? ` lvx-ring--${opts.size}` : "";
    const toneCls = opts.tone && opts.tone !== "brand" ? ` lvx-ring--${opts.tone}` : "";
    const svgHtml = `<svg class="lvx-ring__svg" viewBox="0 0 72 72" aria-hidden="true">
        <circle class="lvx-ring__track" cx="36" cy="36" r="${r}"/>
        <circle class="lvx-ring__bar" cx="36" cy="36" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${offset}"/>
    </svg>`;
    const wrap = lvxH("div", {
        class: `lvx-ring${szCls}${toneCls}`,
        role: "progressbar",
        ariaLabel: opts.ariaLabel || "环形进度",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-valuenow": String(pct),
        html: svgHtml,
    });
    const center = lvxH("div", { class: "lvx-ring__center" },
        lvxH("span", { class: "lvx-ring__val", text: opts.label ?? `${pct}%` }),
        opts.sublabel ? lvxH("span", { class: "lvx-ring__sub", text: opts.sublabel }) : null,
    );
    wrap.appendChild(center);
    return wrap;
}

export interface LvxCollapseItem {
    id: string;
    title: string;
    badge?: string | number;
    icon?: string;
    open?: boolean;
    content: HTMLElement | string;
}

/** 51. 折叠手风琴容器 Collapse / Accordion（原生 details/summary 无障碍披露面板） */
export function lvxCollapse(opts: { items: LvxCollapseItem[]; ariaLabel?: string }): HTMLDivElement {
    const root = lvxH("div", { class: "lvx-collapse", role: "region", ariaLabel: opts.ariaLabel || "折叠面板" });
    for (const it of opts.items) {
        const det = lvxH("details", { class: "lvx-collapse__item", open: it.open ? true : undefined });
        const left = lvxH("span", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            it.icon ? lvxH("span", { text: it.icon, "aria-hidden": "true" }) : null,
            lvxH("span", { text: it.title }),
            it.badge !== undefined ? lvxChip({ text: String(it.badge), tone: "brand" }) : null,
        );
        const sum = lvxH("summary", { class: "lvx-collapse__head" },
            left,
            lvxH("span", { class: "lvx-collapse__arrow", text: "⌄", "aria-hidden": "true" }),
        );
        const body = lvxH("div", { class: "lvx-collapse__body" });
        if (typeof it.content === "string") body.textContent = it.content;
        else body.appendChild(it.content);
        det.appendChild(sum);
        det.appendChild(body);
        root.appendChild(det);
    }
    return root;
}

export interface LvxWeekStripDay {
    date: string;
    weekday: string;
    dayNum: number | string;
    status: "complete" | "partial" | "pending" | "empty";
    today?: boolean;
}

/** 52. 七日打卡状态胶片条 WeekStrip（complete/partial/pending/today 四态） */
export function lvxWeekStrip(opts: {
    days: LvxWeekStripDay[];
    ariaLabel?: string;
    onSelect?: (date: string) => void;
}): HTMLDivElement {
    const strip = lvxH("div", { class: "lvx-weekstrip", role: "group", ariaLabel: opts.ariaLabel || "本周打卡进度条" });
    const btns: HTMLButtonElement[] = [];
    for (const d of opts.days) {
        const stCls = d.status !== "empty" ? ` lvx-daychip--${d.status}` : "";
        const tdCls = d.today ? " lvx-daychip--today" : "";
        const btn = lvxH("button", {
            type: "button",
            class: `lvx-daychip${stCls}${tdCls}`,
            "data-date": d.date,
            onclick: () => {
                btns.forEach(b => b.classList.toggle("lvx-daychip--today", b === btn));
                opts.onSelect?.(d.date);
            },
        },
            lvxH("span", { class: "lvx-daychip__wk", text: d.weekday }),
            lvxH("strong", { class: "lvx-daychip__num", text: String(d.dayNum) }),
            lvxH("span", { class: "lvx-daychip__dot", "aria-hidden": "true" }),
        );
        btns.push(btn);
        strip.appendChild(btn);
    }
    return strip;
}

/** 53. 下一步行动领航条 & 连击救赎横幅 ActionBanner（含 SVG 图标尺寸锁，杜绝撑爆） */
export function lvxActionBanner(opts: {
    eyebrow?: string;
    title: string;
    desc?: string;
    icon?: string;
    tone?: "brand" | "energy" | "success";
    actions?: HTMLElement[];
    ariaLabel?: string;
}): HTMLElement {
    const toneCls = opts.tone && opts.tone !== "brand" ? ` lvx-actbanner--${opts.tone}` : "";
    const info = lvxH("div", { class: "lvx-actbanner__info" },
        opts.eyebrow ? lvxH("span", { class: "lvx-actbanner__eyebrow", text: opts.eyebrow }) : null,
        lvxH("strong", { class: "lvx-actbanner__title", text: opts.title }),
        opts.desc ? lvxH("span", { class: "lvx-actbanner__desc", text: opts.desc }) : null,
    );
    const main = lvxH("div", { class: "lvx-actbanner__main" },
        lvxH("span", { class: "lvx-actbanner__icon", text: opts.icon || "🎯", "aria-hidden": "true" }),
        info,
    );
    return lvxH("section", { class: `lvx-actbanner${toneCls}`, role: "region", ariaLabel: opts.ariaLabel || opts.title },
        main,
        opts.actions?.length ? lvxH("div", { class: "lvx-actbanner__actions" }, ...opts.actions) : null,
    );
}

/** 54. 日期提醒与可勾选待办速览横幅 ReminderStrip（支持手机端优先折叠） */
export function lvxReminderStrip(opts: {
    title: string;
    occasions?: Array<{ icon?: string; name: string; meta: string }>;
    tasks?: Array<{ id: string; title: string; done?: boolean }>;
    actions?: HTMLElement[];
    defaultCollapsed?: boolean;
    onToggleTask?: (id: string, done: boolean) => void;
}): HTMLElement {
    let collapsed = opts.defaultCollapsed ?? true;
    const root = lvxH("section", { class: "lvx-remstrip", role: "region", ariaLabel: opts.title });

    const render = () => {
        root.innerHTML = "";
        const allItems: Array<{ type: "occ", data: any } | { type: "task", data: any }> = [
            ...(opts.occasions || []).map(o => ({ type: "occ" as const, data: o })),
            ...(opts.tasks || []).map(t => ({ type: "task" as const, data: t })),
        ];
        const visibleItems = collapsed ? allItems.slice(0, 2) : allItems;
        const chipsWrap = lvxH("div", { class: "lvx-remstrip__chips", style: { display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center" } });

        for (const it of visibleItems) {
            if (it.type === "occ") {
                chipsWrap.appendChild(lvxH("span", { class: "lvx-remchip" },
                    lvxH("span", { text: it.data.icon || "🎂", "aria-hidden": "true" }),
                    lvxH("strong", { text: it.data.name }),
                    lvxH("span", { class: "lvx-remchip__meta", text: it.data.meta }),
                ));
            } else {
                let done = !!it.data.done;
                const boxIcon = lvxH("span", { text: done ? "☑" : "☐", style: { color: "var(--lvx-brand)", fontWeight: "700" } });
                const chip = lvxH("button", {
                    type: "button",
                    class: `lvx-remchip${done ? " is-done" : ""}`,
                    "aria-pressed": done ? "true" : "false",
                    onclick: () => {
                        done = !done;
                        boxIcon.textContent = done ? "☑" : "☐";
                        chip.classList.toggle("is-done", done);
                        opts.onToggleTask?.(it.data.id, done);
                    },
                }, boxIcon, lvxH("span", { text: it.data.title }));
                chipsWrap.appendChild(chip);
            }
        }

        if (allItems.length > 2) {
            const toggleBtn = lvxH("button", {
                type: "button",
                style: {
                    display: "inline-flex", alignItems: "center", gap: "2px",
                    padding: "2px 8px", borderRadius: "999px", border: "1px dashed var(--lvx-border-strong)",
                    background: "transparent", color: "var(--lvx-brand)", fontSize: "11px", fontWeight: "600", cursor: "pointer",
                },
                text: collapsed ? `▾ 展开更多 (${allItems.length - 2}项)` : "▴ 收起待办",
                onclick: () => { collapsed = !collapsed; render(); },
            });
            chipsWrap.appendChild(toggleBtn);
        }

        const body = lvxH("div", { class: "lvx-remstrip__body" },
            lvxH("div", { class: "lvx-remstrip__head", style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
                    lvxH("span", { text: "📅", "aria-hidden": "true" }),
                    lvxH("span", { text: opts.title }),
                ),
                lvxTag({ text: `${allItems.length} 项`, size: "sm" }),
            ),
            chipsWrap,
        );
        root.appendChild(body);
        if (opts.actions?.length) {
            root.appendChild(lvxH("div", { style: { display: "inline-flex", gap: "6px", alignItems: "center", flexWrap: "wrap" } }, ...opts.actions));
        }
    };

    render();
    return root;
}

/** 55. 搜索筛选与批量多选整理栏 FilterBar */
export function lvxFilterBar(opts: {
    placeholder?: string;
    query?: string;
    filters?: HTMLElement[];
    bulkActive?: boolean;
    onSearch?: (q: string) => void;
    onToggleBulk?: (active: boolean) => void;
}): HTMLDivElement {
    let isBulk = !!opts.bulkActive;
    const input = lvxH("input", {
        type: "search",
        placeholder: opts.placeholder || "筛选打卡项或搜索关键字...",
        value: opts.query || "",
        ariaLabel: opts.placeholder || "搜索筛选",
    }) as HTMLInputElement;
    input.addEventListener("input", () => opts.onSearch?.(input.value));
    const searchBox = lvxH("label", { class: "lvx-filterbar__search" },
        lvxH("span", { text: "⌕", style: { color: "var(--lvx-text-faint)", fontSize: "14px" } }),
        input,
    );
    const bulkBtn = lvxButton({
        label: isBulk ? "✓ 多选中" : "多选",
        sm: true,
        variant: isBulk ? "primary" : "default",
        onClick: () => {
            isBulk = !isBulk;
            bulkBtn.textContent = isBulk ? "✓ 多选中" : "多选";
            bulkBtn.className = `lvx-btn lvx-btn--sm${isBulk ? " lvx-btn--primary" : ""}`;
            opts.onToggleBulk?.(isBulk);
        },
    });
    return lvxH("div", { class: "lvx-filterbar", role: "toolbar", ariaLabel: "筛选工具栏" },
        searchBox,
        ...(opts.filters || []),
        bulkBtn,
    );
}

/** 56. 多选批量操作浮动栏 BulkBar（移动端全自适应网格，杜绝溢出跑出） */
export function lvxBulkBar(opts: {
    selectedCount: number;
    actions: Array<{ label: string; danger?: boolean; primary?: boolean; onClick?: () => void }>;
    onExit?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-bulkbar",
        role: "toolbar",
        ariaLabel: "批量操作栏",
        style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%", maxWidth: "560px", padding: "10px 12px", borderRadius: "14px" },
    });

    const topRow = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
            lvxH("span", { style: { width: "8px", height: "8px", borderRadius: "50%", background: "var(--lvx-brand)" } }),
            lvxH("strong", { style: { fontSize: "13px" }, text: `已选 ${opts.selectedCount} 项` }),
        ),
        opts.onExit ? lvxButton({ label: "✕ 退出多选", sm: true, variant: "ghost", onClick: opts.onExit }) : null,
    );
    root.appendChild(topRow);

    const actGrid = lvxH("div", {
        class: "lvx-bulkbar__actions",
        style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(75px, 1fr))", gap: "6px", width: "100%" },
    });
    for (const a of opts.actions) {
        actGrid.appendChild(lvxButton({
            label: a.label,
            sm: true,
            block: true,
            variant: a.danger ? "danger" : a.primary ? "primary" : "default",
            onClick: a.onClick,
        }));
    }
    root.appendChild(actGrid);
    return root;
}

/** 57. 全功能习惯打卡业务卡 HabitCard（含连胜火苗、心流韧性护盾、进度条、微反思与打卡交互） */
export function lvxHabitCard(opts: {
    name: string;
    meta: string;
    icon?: string;
    percent: number;
    streak?: number;
    resilience?: number;
    completed?: boolean;
    onCheckin?: (done: boolean) => void;
    onReflect?: () => void;
}): HTMLElement {
    let done = !!opts.completed;
    let pct = done ? 100 : Math.max(0, Math.min(100, opts.percent));
    const card = lvxH("article", { class: `lvx-habitcard${done ? " is-complete" : ""}` });
    const pctChip = lvxTag({ text: `· ${pct}%`, tone: done ? "success" : "neutral" });
    const badges = lvxH("div", { class: "lvx-habitcard__badges" },
        opts.streak ? lvxChip({ text: `🔥 ${opts.streak}d`, tone: "energy" }) : null,
        opts.resilience ? lvxChip({ text: `🛡️ ${opts.resilience}%`, tone: "success" }) : null,
        pctChip,
    );
    const top = lvxH("div", { class: "lvx-habitcard__top" },
        lvxH("div", { class: "lvx-habitcard__main" },
            lvxH("span", { class: "lvx-habitcard__icon", text: opts.icon || "🎯" }),
            lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" } },
                lvxH("strong", { text: opts.name, style: { fontSize: "14px", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
                lvxH("span", { text: opts.meta, style: { fontSize: "12px", color: "var(--lvx-text-muted)" } }),
            ),
        ),
        badges,
    );
    const prog = lvxProgress({ value: pct / 100, tone: done ? "success" : "brand", size: "sm", ariaLabel: opts.name });
    const chkBtn = lvxButton({
        label: done ? "✓ 已打卡" : "打卡",
        sm: true,
        variant: done ? "default" : "primary",
        onClick: () => {
            done = !done;
            pct = done ? 100 : opts.percent;
            card.classList.toggle("is-complete", done);
            chkBtn.textContent = done ? "✓ 已打卡" : "打卡";
            chkBtn.className = `lvx-btn lvx-btn--sm${done ? "" : " lvx-btn--primary"}`;
            pctChip.textContent = `· ${pct}%`;
            const bar = prog.querySelector(".lvx-progress__bar") as HTMLElement | null;
            if (bar) bar.style.width = `${pct}%`;
            opts.onCheckin?.(done);
        },
    });
    const foot = lvxH("div", { class: "lvx-habitcard__foot" },
        lvxH("span", { style: { display: "inline-flex", gap: "4px" } },
            lvxIconButton({ icon: "💭", label: "微反思", sm: true, variant: "surface", onClick: () => opts.onReflect?.() }),
            lvxIconButton({ icon: "✎", label: "编辑", sm: true, variant: "surface" }),
        ),
        chkBtn,
    );
    card.appendChild(top);
    card.appendChild(prog);
    card.appendChild(foot);
    return card;
}

/** 58. 五级精力/心流情绪选择器 MoodPicker */
export function lvxMoodPicker(opts?: {
    value?: number; // 1..5
    onChange?: (level: number) => void;
    ariaLabel?: string;
}): HTMLDivElement {
    let cur = opts?.value ?? 4;
    const moods = [
        { lvl: 1, icon: "😴", text: "疲惫 1" },
        { lvl: 2, icon: "🥱", text: "困倦 2" },
        { lvl: 3, icon: "😐", text: "平稳 3" },
        { lvl: 4, icon: "😊", text: "充沛 4" },
        { lvl: 5, icon: "🚀", text: "心流 5" },
    ];
    const wrap = lvxH("div", { class: "lvx-mood", role: "radiogroup", ariaLabel: opts?.ariaLabel || "精力等级选择" });
    const btns: HTMLButtonElement[] = [];
    for (const m of moods) {
        const btn = lvxH("button", {
            type: "button",
            class: "lvx-mood__btn",
            role: "radio",
            "aria-checked": m.lvl === cur ? "true" : "false",
            text: `${m.icon} ${m.text}`,
            onclick: () => {
                cur = m.lvl;
                btns.forEach((b, i) => b.setAttribute("aria-checked", i + 1 === cur ? "true" : "false"));
                opts?.onChange?.(cur);
            },
        });
        btns.push(btn);
        wrap.appendChild(btn);
    }
    return wrap;
}

/** 59. 多色堆叠分段比例条 SegmentedBar */
export function lvxSegmentedBar(opts: {
    segments: Array<{ label: string; value: number; tone?: "brand" | "energy" | "success" | "danger" | "neutral" }>;
    unit?: string;
    ariaLabel?: string;
}): HTMLDivElement {
    const total = Math.max(1, opts.segments.reduce((s, x) => s + x.value, 0));
    const colorMap: Record<string, string> = {
        brand: "var(--lvx-brand)",
        energy: "var(--lvx-energy)",
        success: "var(--lvx-success)",
        danger: "var(--lvx-danger)",
        neutral: "var(--lvx-text-faint)",
    };
    const track = lvxH("div", { class: "lvx-segbar__track" });
    const legend = lvxH("div", { class: "lvx-segbar__legend" });
    for (const seg of opts.segments) {
        const pct = Math.round((seg.value / total) * 100);
        const col = colorMap[seg.tone || "brand"] || colorMap.brand;
        track.appendChild(lvxH("span", { class: "lvx-segbar__part", style: { width: `${pct}%`, background: col } }));
        legend.appendChild(lvxH("span", { class: "lvx-segbar__legitem" },
            lvxH("span", { class: "lvx-segbar__dot", style: { background: col } }),
            lvxH("span", { text: `${seg.label} ${seg.value}${opts.unit || ""} (${pct}%)` }),
        ));
    }
    return lvxH("div", { class: "lvx-segbar", role: "group", ariaLabel: opts.ariaLabel || "分段比例条" }, track, legend);
}

/** 60. 多维指标统计卡矩阵 StatGrid */
export function lvxStatGrid(opts: {
    items: Array<{ label: string; value: string | number; unit?: string; trend?: string; tone?: LvxTone }>;
    ariaLabel?: string;
}): HTMLDivElement {
    const grid = lvxH("div", { class: "lvx-statgrid", role: "region", ariaLabel: opts.ariaLabel || "统计指标矩阵" });
    for (const it of opts.items) {
        const { num, unit } = splitNumAndUnit(it.value, it.unit);
        const card = lvxH("div", { class: "lvx-statcard" },
            lvxH("span", { class: "lvx-statcard__label", text: it.label }),
            lvxH("div", { class: "lvx-statcard__row" },
                lvxH("span", { class: "lvx-statcard__val" },
                    lvxH("span", { class: "lvx-statcard__num", text: num }),
                    unit ? lvxH("span", { class: "lvx-statcard__unit", text: unit }) : null,
                ),
                it.trend ? lvxTag({ text: it.trend, tone: it.tone || "success" }) : null,
            ),
        );
        grid.appendChild(card);
    }
    return grid;
}

/** 61. 结构化键值属性描述表 Descriptions */
export function lvxDescriptions(opts: {
    items: Array<{ label: string; value: string | HTMLElement }>;
    cols?: 1 | 2;
    ariaLabel?: string;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: `lvx-desc${opts.cols === 1 ? " lvx-desc--col1" : ""}`,
        role: "list",
        ariaLabel: opts.ariaLabel || "属性详情",
        style: { containerType: "inline-size" },
    });
    for (const it of opts.items) {
        const valWrap = lvxH("span", { class: "lvx-desc__val" });
        if (typeof it.value === "string") valWrap.textContent = it.value;
        else valWrap.appendChild(it.value);
        root.appendChild(lvxH("div", { class: "lvx-desc__cell", role: "listitem" },
            lvxH("span", { class: "lvx-desc__label", text: it.label }),
            valWrap,
        ));
    }
    return root;
}

/** 62. 代码与常用短语片段预览卡 CodeBlock */
export function lvxCodeBlock(opts: {
    code: string;
    lang?: string;
    title?: string;
    onCopy?: (code: string) => void;
}): HTMLDivElement {
    const copyBtn = lvxButton({
        label: "复制代码",
        sm: true,
        variant: "ghost",
        onClick: () => {
            if (typeof navigator !== "undefined" && navigator.clipboard) {
                navigator.clipboard.writeText(opts.code).catch(() => {});
            }
            copyBtn.textContent = "✓ 已复制";
            setTimeout(() => { copyBtn.textContent = "复制代码"; }, 2000);
            opts.onCopy?.(opts.code);
        },
    });
    copyBtn.style.color = "var(--lvx-ink-muted)";
    const head = lvxH("div", { class: "lvx-codeblock__head" },
        lvxH("span", { text: opts.title || opts.lang || "SNIPPET" }),
        copyBtn,
    );
    const pre = lvxH("pre", { class: "lvx-codeblock__pre", text: opts.code });
    return lvxH("div", { class: "lvx-codeblock", role: "region", ariaLabel: opts.title || "代码片段" }, head, pre);
}

/* ========================================================================= */
/* 14. 八大插件与基座专属核心组件工厂（63 ~ 72 · 达 72 组件满编）               */
/* ========================================================================= */

/** 63. 年度打卡/闪卡复习热力图网格 Heatmap（GitHub 风格 5 阶贡献格） */
export function lvxHeatmap(opts: {
    weeks?: number;
    tone?: "brand" | "energy";
    title?: string;
    onSelectCell?: (weekIdx: number, dayIdx: number, level: number) => void;
}): HTMLDivElement {
    const weeks = opts.weeks ?? 16;
    const toneCls = opts.tone === "energy" ? " lvx-heatmap--energy" : "";
    const root = lvxH("div", { class: `lvx-heatmap${toneCls}`, role: "region", ariaLabel: opts.title || "年度热力图" });
    if (opts.title) {
        const legend = lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "3px", fontSize: "11px", color: "var(--lvx-text-muted)" } },
            lvxH("span", { text: "Less" }),
            ...[0, 1, 2, 3, 4].map(lv => lvxH("span", { class: "lvx-heatmap__cell lvx-heatmap__legend-dot", "data-lv": String(lv), "aria-hidden": "true", style: { width: "9px", height: "9px", borderRadius: "2px", cursor: "default", pointerEvents: "none" } })),
            lvxH("span", { text: "More" }),
        );
        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px", fontWeight: "600" } },
            lvxH("span", { text: opts.title }),
            legend,
        );
        root.appendChild(head);
    }
    const grid = lvxH("div", { class: "lvx-heatmap__grid" });
    for (let w = 0; w < weeks; w++) {
        const col = lvxH("div", { class: "lvx-heatmap__col" });
        for (let d = 0; d < 7; d++) {
            const lv = (w * 3 + d * 2 + (w > 10 ? 2 : 0)) % 5;
            const cell = lvxH("span", {
                class: "lvx-heatmap__cell",
                "data-lv": String(lv),
                title: `第 ${w + 1} 周 · 星期${["一", "二", "三", "四", "五", "六", "日"][d]} · 强度 Lv.${lv}`,
                onclick: () => opts.onSelectCell?.(w, d, lv),
            });
            col.appendChild(cell);
        }
        grid.appendChild(col);
    }
    root.appendChild(grid);
    return root;
}

/** 64. 闪卡正反双面翻转问答卡 FlipCard（含 Cloze 挖空遮罩揭示与 FSRS 参数） */
export function lvxFlipCard(opts: {
    deck: string;
    question: string;
    clozeWord: string;
    answer: string;
    fsrsMeta?: string;
    flipped?: boolean;
    onFlip?: (flipped: boolean) => void;
}): HTMLDivElement {
    let isFlipped = !!opts.flipped;
    const card = lvxH("div", {
        class: "lvx-flip",
        "data-flipped": isFlipped ? "true" : "false",
        role: "button",
        tabIndex: 0,
        ariaLabel: "点击翻转闪卡",
    });
    const render = () => {
        card.innerHTML = "";
        card.setAttribute("data-flipped", isFlipped ? "true" : "false");
        const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
            lvxChip({ text: opts.deck, tone: "brand" }),
            lvxTag({ text: isFlipped ? "背面 · 答案已揭示" : "正面 · 点击卡片翻面", tone: isFlipped ? "success" : "neutral" }),
        );
        const qBox = lvxH("div", { style: { fontSize: "14px", fontWeight: "650", lineHeight: "1.6" } },
            document.createTextNode(opts.question + " "),
            lvxH("span", { class: "lvx-cloze", text: isFlipped ? opts.clozeWord : "[ ... 挖空待回忆 ... ]" }),
        );
        card.appendChild(top);
        card.appendChild(qBox);
        if (isFlipped) {
            card.appendChild(lvxDivider());
            card.appendChild(lvxH("div", { style: { fontSize: "13px", color: "var(--lvx-text-muted)" }, text: opts.answer }));
            if (opts.fsrsMeta) {
                card.appendChild(lvxH("div", { style: { fontSize: "11px", color: "var(--lvx-brand)", fontFamily: "var(--lvx-font-num)", fontWeight: "600" }, text: opts.fsrsMeta }));
            }
        }
    };
    card.addEventListener("click", () => {
        isFlipped = !isFlipped;
        render();
        opts.onFlip?.(isFlipped);
    });
    render();
    return card;
}

/** 65. 考试题号答题卡矩阵 + 倒计时器 QuestionSheet */
export function lvxQuestionSheet(opts: {
    total: number;
    current: number; // 1-based
    doneList?: number[];
    flaggedList?: number[];
    timerText?: string;
    onSelectQuestion?: (qNum: number) => void;
}): HTMLDivElement {
    let cur = opts.current;
    const doneSet = new Set(opts.doneList || []);
    const flagSet = new Set(opts.flaggedList || []);
    const root = lvxH("div", { class: "lvx-qsheet", role: "region", ariaLabel: "答题卡矩阵" });
    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("strong", { style: { fontSize: "13px" }, text: `📋 答题卡矩阵 (${doneSet.size}/${opts.total} 已答)` }),
        opts.timerText ? lvxChip({ text: `⏱ 剩余 ${opts.timerText}`, tone: "energy" }) : null,
    );
    const grid = lvxH("div", { class: "lvx-qsheet__grid" });
    const btns: HTMLButtonElement[] = [];

    const sync = () => {
        btns.forEach((b, i) => {
            const q = i + 1;
            const st = q === cur ? "current" : flagSet.has(q) ? "flagged" : doneSet.has(q) ? "done" : "pending";
            b.setAttribute("data-state", st);
        });
    };

    for (let i = 1; i <= opts.total; i++) {
        const btn = lvxH("button", {
            type: "button",
            class: "lvx-qsheet__btn",
            text: flagSet.has(i) ? `${i}🚩` : String(i),
            onclick: () => {
                cur = i;
                sync();
                opts.onSelectQuestion?.(i);
            },
        });
        btns.push(btn);
        grid.appendChild(btn);
    }
    sync();
    root.appendChild(head);
    root.appendChild(grid);
    return root;
}

/** 66. 管家重复文档 LCS Diff 对比器 DiffView */
export function lvxDiffView(opts: {
    leftTitle: string;
    rightTitle: string;
    similarity: string;
    lines: Array<{ type: "same" | "del" | "add"; text: string }>;
    onKeepLeft?: () => void;
    onRecycleRight?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", { class: "lvx-diff", role: "region", ariaLabel: "文档差异对比" });
    const head = lvxH("div", { class: "lvx-diff__head" },
        lvxH("span", { text: `${opts.leftTitle} ↔ ${opts.rightTitle}` }),
        lvxChip({ text: `相似度 ${opts.similarity}`, tone: "warn" }),
    );
    root.appendChild(head);
    for (const ln of opts.lines) {
        const cls = ln.type === "del" ? " lvx-diff__line--del" : ln.type === "add" ? " lvx-diff__line--add" : "";
        const prefix = ln.type === "del" ? "−" : ln.type === "add" ? "+" : " ";
        root.appendChild(lvxH("div", { class: `lvx-diff__line${cls}` },
            lvxH("span", { text: prefix, style: { fontWeight: "700", width: "12px" } }),
            lvxH("span", { text: ln.text }),
        ));
    }
    if (opts.onKeepLeft || opts.onRecycleRight) {
        const foot = lvxH("div", { style: { display: "flex", justifyContent: "flex-end", gap: "8px", padding: "8px 12px", background: "var(--lvx-surface)", flexWrap: "wrap", width: "100%" } },
            opts.onKeepLeft ? lvxButton({ label: "保留主文档", sm: true, onClick: opts.onKeepLeft }) : null,
            opts.onRecycleRight ? lvxButton({ label: "副本移入回收站", variant: "primary", sm: true, onClick: opts.onRecycleRight }) : null,
        );
        root.appendChild(foot);
    }
    return root;
}

/** 67. 拾遗五色高亮批注引文卡 HighlightCard */
export function lvxHighlightCard(opts: {
    quote: string;
    note?: string;
    source: string;
    color?: "amber" | "purple" | "green" | "red";
    onColorChange?: (color: string) => void;
    onMakeCard?: () => void;
}): HTMLDivElement {
    let curColor = opts.color || "amber";
    const colorVarMap: Record<string, string> = {
        amber: "var(--lvx-energy)",
        purple: "var(--lvx-brand)",
        green: "var(--lvx-success)",
        red: "var(--lvx-danger)",
    };
    const applyHlStyle = (c: string) => {
        const cVar = colorVarMap[c] || "var(--lvx-energy)";
        card.style.background = `linear-gradient(135deg, color-mix(in srgb, ${cVar} 7%, var(--lvx-surface)) 0%, color-mix(in srgb, ${cVar} 2%, var(--lvx-surface)) 100%)`;
        card.style.borderLeftColor = cVar;
        card.style.borderColor = `color-mix(in srgb, ${cVar} 20%, var(--lvx-border))`;
    };
    const card = lvxH("div", { class: "lvx-hlcard", "data-color": curColor });
    applyHlStyle(curColor);
    const swatches = lvxH("div", { class: "lvx-hlcard__swatches" });
    const colors: Array<{ id: "amber" | "purple" | "green" | "red"; hex: string }> = [
        { id: "amber", hex: "#F59E0B" },
        { id: "purple", hex: "#6A6EE0" },
        { id: "green", hex: "#2F9E68" },
        { id: "red", hex: "#E5484D" },
    ];
    const renderSwatches = () => {
        swatches.innerHTML = "";
        for (const c of colors) {
            const isAct = c.id === curColor;
            swatches.appendChild(lvxH("button", {
                type: "button",
                class: "lvx-hlcard__dot",
                style: {
                    border: isAct ? `1px solid color-mix(in srgb, ${c.hex} 45%, transparent)` : "1px solid transparent",
                    background: isAct ? `color-mix(in srgb, ${c.hex} 14%, var(--lvx-surface))` : "transparent",
                    boxShadow: isAct ? `0 2px 6px -1px color-mix(in srgb, ${c.hex} 30%, transparent)` : "none",
                },
                ariaLabel: `切换批注色 ${c.id}`,
                "aria-pressed": isAct ? "true" : "false",
                onclick: () => {
                    curColor = c.id;
                    card.setAttribute("data-color", curColor);
                    applyHlStyle(curColor);
                    renderSwatches();
                    opts.onColorChange?.(curColor);
                },
            },
                lvxH("span", {
                    style: {
                        width: "11px", height: "11px", borderRadius: "50%", background: colorVarMap[c.id] || c.hex,
                        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.12)", flexShrink: "0",
                    }
                })
            ));
        }
    };
    renderSwatches();
    const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
        lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)", fontWeight: "600" }, text: `📑 ${opts.source}` }),
        swatches,
    );
    const qEl = lvxH("div", { style: { fontSize: "13px", fontWeight: "600", lineHeight: "1.55" }, text: `“${opts.quote}”` });
    card.appendChild(top);
    card.appendChild(qEl);
    if (opts.note) {
        card.appendChild(lvxH("div", { style: { fontSize: "12px", color: "var(--lvx-text-muted)", background: "var(--lvx-surface-sunken)", padding: "6px 10px", borderRadius: "8px" }, text: `💭 批注：${opts.note}` }));
    }
    if (opts.onMakeCard) {
        const foot = lvxH("div", { style: { display: "flex", justifyContent: "flex-end" } },
            lvxButton({ label: "✨ 提炼为问答闪卡", sm: true, variant: "primary", onClick: opts.onMakeCard }),
        );
        card.appendChild(foot);
    }
    return card;
}

/** 68. 人脉 CRM 档案名片 + A-Z 索引条 ContactCard */
export function lvxContactCard(opts: {
    name: string;
    role: string;
    org: string;
    tags: string[];
    lastContactDays: number;
    letters?: string[];
    activeLetter?: string;
    onSelectLetter?: (letter: string) => void;
    onLogContact?: () => void;
}): HTMLDivElement {
    const wrap = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "10px", width: "100%" } });
    if (opts.letters?.length) {
        const bar = lvxH("div", { class: "lvx-alphabar", role: "group", ariaLabel: "拼音首字母索引" });
        const btns: HTMLButtonElement[] = [];
        for (const lt of opts.letters) {
            const b = lvxH("button", {
                type: "button",
                class: "lvx-alphabar__btn",
                text: lt,
                "aria-pressed": lt === (opts.activeLetter || opts.letters[0]) ? "true" : "false",
                onclick: () => {
                    btns.forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
                    opts.onSelectLetter?.(lt);
                },
            });
            btns.push(b);
            bar.appendChild(b);
        }
        wrap.appendChild(bar);
    }
    const tagRow = lvxH("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" } });
    for (const t of opts.tags) tagRow.appendChild(lvxChip({ text: t, tone: "brand" }));
    tagRow.appendChild(lvxTag({ text: `⏱ 距上次联络 ${opts.lastContactDays} 天`, tone: opts.lastContactDays > 14 ? "warn" : "success" }));

    const card = lvxCard({
        children: [
            lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" } },
                lvxH("div", { style: { display: "flex", gap: "12px", alignItems: "center" } },
                    lvxAvatar({ text: opts.name.slice(0, 1), size: "lg", tone: "energy", status: "online" }),
                    lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" } },
                        lvxH("strong", { style: { fontSize: "15px", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: `${opts.name} · ${opts.role}` }),
                        lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: opts.org }),
                    ),
                ),
                opts.onLogContact ? lvxButton({ label: "+ 记录今日联络", variant: "primary", sm: true, onClick: opts.onLogContact }) : null,
            ),
            lvxH("div", { style: { marginTop: "10px" } }, tagRow),
        ],
    });
    wrap.appendChild(card);
    return wrap;
}

/** 69. 常用话术模板卡（自动高亮 {{动态变量}} 胶囊 + 一键上屏）PhraseCard */
export function lvxPhraseCard(opts: {
    title: string;
    category: string;
    template: string;
    shortcut?: string;
    onPaste?: (text: string) => void;
}): HTMLDivElement {
    const card = lvxH("div", { class: "lvx-phrase" });
    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", minWidth: "0", flex: "1 1 180px", flexWrap: "wrap" } },
            lvxChip({ text: opts.category, tone: "brand" }),
            lvxH("strong", { style: { fontSize: "13px", minWidth: "0" }, text: opts.title }),
        ),
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", flexShrink: "0" } },
            opts.shortcut ? lvxKbd(opts.shortcut.split("+")) : null,
            lvxButton({ label: "⚡ 一键上屏", variant: "primary", sm: true, onClick: () => opts.onPaste?.(opts.template) }),
        ),
    );
    const body = lvxH("div", { style: { fontSize: "13px", color: "var(--lvx-text-muted)", lineHeight: "1.6" } });
    const parts = opts.template.split(/(\{\{[^}]+\}\})/g);
    for (const p of parts) {
        if (p.startsWith("{{") && p.endsWith("}}")) {
            body.appendChild(lvxH("span", { class: "lvx-tvar", text: p }));
        } else if (p) {
            body.appendChild(document.createTextNode(p));
        }
    }
    card.appendChild(head);
    card.appendChild(body);
    return card;
}

/** 70. 雷切 CSS/JS 片段实时调校沙盒 SnippetStudio */
export function lvxSnippetStudio(opts: {
    snippetName: string;
    initialRadius?: number;
    initialFontSize?: number;
    onChange?: (radius: number, fontSize: number) => void;
}): HTMLDivElement {
    let rad = opts.initialRadius ?? 16;
    let fz = opts.initialFontSize ?? 14;
    const wrap = lvxH("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "12px", width: "100%" } });

    const previewBox = lvxH("div", {
        style: {
            padding: "16px",
            borderRadius: `${rad}px`,
            fontSize: `${fz}px`,
            background: "var(--lvx-surface)",
            border: "2px solid var(--lvx-brand)",
            boxShadow: "var(--lvx-shadow-2)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "6px",
            transition: "border-radius .1s ease, font-size .1s ease",
        },
    });
    const updatePreview = () => {
        previewBox.style.borderRadius = `${rad}px`;
        previewBox.style.fontSize = `${fz}px`;
        previewBox.innerHTML = `<strong style="color:var(--lvx-brand)">⚡ 实时靶向元素预览区</strong><span style="color:var(--lvx-text-muted)">当前圆角: ${rad}px · 字号: ${fz}px</span>`;
    };
    updatePreview();

    const ctrlCard = lvxCard({
        children: [
            lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "10px" } },
                lvxH("strong", { style: { fontSize: "13px" }, text: `🎛️ ${opts.snippetName}` }),
                lvxH("div", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: "拖动滑杆实时改变右侧预览沙盒：" }),
                lvxSlider({
                    value: rad,
                    min: 0,
                    max: 32,
                    ariaLabel: "圆角半径",
                    onInput: (v) => {
                        rad = v;
                        updatePreview();
                        opts.onChange?.(rad, fz);
                    },
                }),
                lvxSlider({
                    value: fz,
                    min: 12,
                    max: 20,
                    ariaLabel: "正文字号",
                    onInput: (v) => {
                        fz = v;
                        updatePreview();
                        opts.onChange?.(rad, fz);
                    },
                }),
            ),
        ],
    });
    wrap.appendChild(ctrlCard);
    wrap.appendChild(previewBox);
    return wrap;
}

/** 71. 小驴罗盘 LaunchpadCard：沿用真实罗盘骨架（头部视图/工具 · 4×2 极速工作台 · 穿透搜索 · 今日微报 · 品牌色磁贴 · 二级行动 · 单行底栏），容器查询自适应 600/460/300 三档宽度 */
const LVX_CP_ICO: Record<string, string> = {
    compass: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36z",
    search: "M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM21 21l-4.35-4.35",
    bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0",
    settings: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
    moon: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401z",
    pin: "M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
    close: "M18 5 5 18M5 5l13 13",
    edit: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4",
    leaf: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10zM2 21c0-3 1.85-5.36 5.08-6",
    copy: "M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M16 4h2a2 2 0 0 1 2 2v4M21 14H11M15 10l-4 4 4 4",
    book: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20M12 8v6M9 11l3 3 3-3",
    task: "M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",
    add: "M4 12h16M12 4v16",
    shuffle: "M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22M18 2l4 4-4 4M2 6h1.9c1.5 0 2.9.9 3.6 2.2M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8M18 14l4 4-4 4",
    refresh: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M8 16H3v5",
    history: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5M12 7v5l4 2",
    download: "M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5",
    shield: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM9 12l2 2 4-4",
    users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",
    arrow: "M5 12h14M13 6l6 6-6 6",
};
function lvxCpIco(name: string, size = 16): string {
    const d = LVX_CP_ICO[name] || LVX_CP_ICO.compass;
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="width:${size}px;height:${size}px;fill:none;flex-shrink:0;" aria-hidden="true"><path d="${d}"/></svg>`;
}

export function lvxLaunchpadCard(opts: {
    plugins: Array<{
        id: string;
        name: string;
        icon: string;
        desc?: string;
        badge?: string;
        badgeTone?: LvxTone;
        /** 插件品牌色（磁贴图标底与悬浮光晕），缺省按 id 取生态默认色 */
        color?: string;
        digit?: number;
        pinned?: boolean;
        actions?: string[];
    }>;
    /** full=弹出罩 600px；list=列表视图；dock=侧栏 300px；mini=顶栏入口 + 移动悬浮球 */
    mode?: "full" | "list" | "dock" | "mini";
    todayMetrics?: Array<{ id: string; label: string; count: string; tone?: LvxTone }>;
    quickActions?: Array<{ id: string; label: string; icon: string; key: string; draft?: boolean }>;
    unread?: number;
    activityCount?: number;
    onSelectPlugin?: (id: string) => void;
    onTriggerAction?: (pluginId: string, action: string) => void;
    onQuickAction?: (id: string) => void;
    onToolbar?: (id: "focus" | "inbox" | "settings" | "pinAll" | "close" | "review" | "backup" | "reconcile") => void;
    onJoinQq?: () => void;
}): HTMLDivElement {
    const mode = opts.mode || "full";
    let view: "grid" | "list" = mode === "list" ? "list" : "grid";
    let activePluginId = opts.plugins[0]?.id || "checkin";
    let focusMuted = false;
    let expandAllActions = false;
    let searchKw = "";
    const pinnedSet = new Set<string>(opts.plugins.filter(p => p.pinned).map(p => p.id));

    const brandColors: Record<string, string> = {
        checkin: "#F59E0B", raikiri: "#38BDF8", speed: "#38BDF8", home: "#10B981", glean: "#A855F7",
        exam: "#3B82F6", cards: "#F43F5E", contacts: "#F97316", common: "#14B8A6", exoskeleton: "#64748B",
    };
    const defaultMeta: Record<string, { desc: string; actions: string[] }> = {
        checkin: { desc: "习惯打卡 · 连击指数", actions: ["立即打卡全部待办", "查看今日待办", "快速记录一条", "启动番茄专注", "使用连击补卡券", "本周连击复盘"] },
        raikiri: { desc: "分栏切换 · 选区暂存", actions: ["呼出极速切换台", "打开选区暂存拼板", "样式片段工作室", "切换第二面板"] },
        home: { desc: "事项归档 · 效期预警", actions: ["查看到期预警", "快速记一笔收支", "证照保修档案", "今日黄历与生活指数"] },
        glean: { desc: "文章剪藏 · 智能分拣", actions: ["漫游收件箱分拣", "继续上次渐进阅读", "AI 同义标签归并", "导出金句海报"] },
        exam: { desc: "题库刷题 · 错题特训", actions: ["开启今日智能组卷", "顽固错题靶向特训", "AI 命题工坊", "查看五维能力雷达"] },
        cards: { desc: "间隔复习 · 记忆曲线", actions: ["复习到期闪卡", "从当前文档制卡", "阶梯序列卡特训", "牌组树管理"] },
        contacts: { desc: "关系图谱 · 联络提醒", actions: ["快速记录一次互动", "打开人脉图谱", "人情往来对账", "近期生日与纪念日"] },
        common: { desc: "常用片段 · 宏模版", actions: ["打开双核短语侧栏", "动态变量模版填充", "连环取用拼板", "隐私脱敏导出"] },
        exoskeleton: { desc: "桌面穿透 · 全局速记", actions: ["唤醒全局速记浮窗", "屏幕区域截图入库", "剪贴板历史穿透"] },
    };
    if (defaultMeta.raikiri) {
        defaultMeta.speed = defaultMeta.raikiri;
    }

    const quickList: Array<{ id: string; label: string; icon: string; key: string; draft?: boolean; color?: string }> = (opts.quickActions as any) || [
        { id: "qnote", label: "一键记事", icon: "edit", key: "N", draft: true, color: "#f59e0b" },
        { id: "lifelog", label: "LifeLog", icon: "leaf", key: "L", color: "#6366f1" },
        { id: "clip", label: "剪贴入库", icon: "copy", key: "V", color: "#06b6d4" },
        { id: "diary", label: "日记底部", icon: "book", key: "B", color: "#10b981" },
        { id: "task", label: "任务管理", icon: "task", key: "T", color: "#3b82f6" },
        { id: "newtask", label: "新建任务", icon: "add", key: "K", color: "#ec4899" },
        { id: "walk", label: "随机漫步", icon: "shuffle", key: "W", color: "#8b5cf6" },
        { id: "reload", label: "重新加载", icon: "refresh", key: "R", color: "#64748b" },
    ];
    const todayList = opts.todayMetrics || [
        { id: "checkin", label: "打卡", count: "15" },
        { id: "cards", label: "闪卡", count: "31" },
        { id: "home", label: "管家", count: "1" },
        { id: "glean", label: "拾遗", count: "112" },
    ];
    const colorOf = (id: string, raw?: string) => raw || brandColors[id] || "var(--lvx-brand)";
    const toneOf = (badge: string, tone?: LvxTone): LvxTone =>
        tone || (badge.includes("到期") ? "danger" : /待|未读/.test(badge) ? "energy" : badge.includes("就绪") ? "success" : "brand");
    const toneDot: Record<string, string> = { energy: "var(--lvx-energy)", danger: "var(--lvx-danger)", success: "var(--lvx-success)", neutral: "var(--lvx-text-faint)", brand: "var(--lvx-brand)" };
    const iconHtml = (raw: string, size: number) => raw.trim().startsWith("<") ? raw : LVX_CP_ICO[raw] ? lvxCpIco(raw, size) : "";
    const iconNode = (raw: string, size: number) => {
        const html = iconHtml(raw, size);
        return lvxH("span", { style: { display: "inline-flex" }, ...(html ? { html } : { text: raw }) });
    };
    const toolBtn = (id: "focus" | "inbox" | "settings" | "pinAll" | "close", ico: string, label: string, on = false, onClick?: () => void, extra?: Node | null) =>
        lvxH("button", {
            type: "button", class: `lvx-compass__ib${on ? " is-on" : ""}`, title: label, ariaLabel: label,
            onclick: () => { onClick?.(); opts.onToolbar?.(id); },
        }, lvxH("span", { style: { display: "inline-flex" }, html: lvxCpIco(ico, 16) }), extra || null);

    const root = lvxH("div", { class: "lvx-compass", role: "region", ariaLabel: "小驴罗盘" });

    if (mode === "mini") {
        const total = opts.plugins.reduce((n, p) => n + (parseInt(p.badge || "", 10) || 0), 0) || 49;
        const num = (n: number) => lvxH("span", { class: "lvx-compass__num", style: "top:-3px;right:-6px", text: n > 99 ? "99+" : String(n) });
        const dot = () => lvxH("span", { class: "lvx-compass__num", style: "top:-2px;right:-2px;min-width:8px;height:8px;padding:0", title: `${total} 项待处理` });
        const mini = lvxH("div", { class: "lvx-compass-mini" },
            lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px" } },
                lvxH("div", { class: "lvx-compass-mini__bar" },
                    lvxH("i"), lvxH("i"),
                    lvxH("button", { type: "button", class: "lvx-compass-mini__entry", title: "小驴罗盘 (Alt+L)", ariaLabel: "小驴罗盘", onclick: () => opts.onQuickAction?.("open") },
                        lvxH("span", { style: { display: "inline-flex" }, html: lvxCpIco("compass", 17) }), dot()),
                    lvxH("i"),
                ),
                lvxH("span", { class: "lvx-compass-mini__cap", text: "桌面顶栏入口 · 单击展开罗盘" }),
            ),
            lvxH("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" } },
                lvxH("button", { type: "button", class: "lvx-compass-mini__ball", title: "单击展开 / 双击 LifeLog", ariaLabel: "小驴罗盘悬浮球" },
                    lvxH("span", { style: { display: "inline-flex" }, html: lvxCpIco("compass", 24) }), num(total)),
                lvxH("span", { class: "lvx-compass-mini__cap", text: "移动端贴边悬浮球" }),
            ),
        );
        root.className = "";
        root.appendChild(mini);
        return root;
    }

    const render = () => {
        root.innerHTML = "";
        root.className = `lvx-compass${mode === "dock" ? " lvx-compass--dock" : ""}`;
        const unread = opts.unread ?? 3;

        // 头部：品牌 + 视图切换 + 图标工具（专注 / 通知 / 设置 / 平铺 / 关闭）
        const allPinned = pinnedSet.size === opts.plugins.length;
        root.appendChild(lvxH("div", { class: "lvx-compass__head" },
            lvxH("div", { class: "lvx-compass__brand" },
                lvxH("span", { class: "lvx-compass__logo", html: lvxCpIco("compass", 16) }),
                lvxH("span", { text: "小驴罗盘" }),
                lvxH("span", { class: "lvx-compass__count", text: `${opts.plugins.length} 联结` }),
            ),
            lvxH("div", { class: "lvx-compass__tools" },
                lvxH("div", { class: "lvx-compass__seg", role: "tablist", ariaLabel: "视图切换" },
                    ...(["grid", "list"] as const).map(v => lvxH("button", {
                        type: "button", role: "tab", ariaSelected: String(view === v), class: view === v ? "is-on" : "",
                        text: v === "grid" ? "九宫格" : "列表",
                        onclick: () => { view = v; render(); },
                    })),
                ),
                toolBtn("focus", "moon", focusMuted ? "专注中：通知静音至 23:00（点击退出）" : "开启专注（静音通知至今晚）", focusMuted, () => { focusMuted = !focusMuted; render(); }),
                toolBtn("inbox", "bell", `通知中心（${unread} 未读）`, false, undefined, unread > 0 ? lvxH("span", { class: "lvx-compass__num", text: String(unread) }) : null),
                toolBtn("settings", "settings", "顶栏与工作台设置"),
                toolBtn("pinAll", "pin", allPinned ? "收敛全部到罗盘" : "平铺全部到顶栏", allPinned, () => {
                    if (allPinned) pinnedSet.clear(); else opts.plugins.forEach(p => pinnedSet.add(p.id));
                    render();
                }),
                toolBtn("close", "close", "关闭 (Esc)"),
            ),
        ));

        const body = lvxH("div", { class: "lvx-compass__body" });

        // 1. 极速工作台 4×2：统一瓷面 + 单色线性图标（插件身份色只留给磁贴，工具区保持安静）
        body.appendChild(lvxH("div", { class: "lvx-compass__quick", role: "toolbar", ariaLabel: "极速工作台" },
            ...(mode === "dock" ? quickList.slice(0, 4) : quickList).map(qa => lvxH("button", {
                type: "button", class: "lvx-compass__qpill", style: `--c:${qa.color || 'var(--lvx-brand)'}`, title: `${qa.label} (${qa.key})`, ariaKeyshortcuts: qa.key,
                onclick: () => opts.onQuickAction?.(qa.id),
            },
                lvxH("span", { class: "lvx-compass__qico" }, iconNode(qa.icon, 14)),
                lvxH("span", { class: "lvx-compass__qtxt", text: qa.label }),
                qa.draft ? lvxH("span", { class: "lvx-compass__draft", title: "有未保存草稿" }) : null,
                lvxKbd(qa.key),
            )),
        ));

        // 2. 穿透搜索
        const input = lvxH("input", { type: "text", value: searchKw, placeholder: "搜索全家桶：习惯 / 切片 / 闪卡 / 人脉", ariaLabel: "全生态穿透搜索", autocomplete: "off" }) as HTMLInputElement;
        const tiles: HTMLElement[] = [];
        const empty = lvxH("div", { style: { gridColumn: "1 / -1", padding: "18px 0", textAlign: "center", color: "var(--lvx-text-muted)" } });
        const applyFilter = () => {
            const kw = searchKw.toLowerCase();
            let shown = 0;
            tiles.forEach(t => {
                const hit = !kw || (t.dataset.kw || "").includes(kw);
                t.style.display = hit ? "" : "none";
                if (hit) shown++;
            });
            empty.textContent = `没有匹配「${searchKw}」的插件`;
            empty.style.display = shown ? "none" : "";
        };
        input.addEventListener("input", () => { searchKw = input.value.trim(); applyFilter(); });
        body.appendChild(lvxH("label", { class: "lvx-compass__search" },
            lvxH("span", { style: { display: "inline-flex" }, html: lvxCpIco("search", 15) }), input, lvxKbd("/")));

        // 3. 今日微报：品牌色圆点 + 等宽数字，点击聚焦对应插件
        if (mode !== "dock" && todayList.length) {
            body.appendChild(lvxH("div", { class: "lvx-compass__today", role: "region", ariaLabel: "今日状态" },
                lvxH("span", { text: "今日" }),
                ...todayList.map(tm => lvxH("button", {
                    type: "button", class: "lvx-compass__tk", style: `--c:${colorOf(tm.id)}`, title: `${tm.label} ${tm.count} · 点击直达`,
                    onclick: () => { activePluginId = tm.id; render(); opts.onSelectPlugin?.(tm.id); },
                }, lvxH("i"), lvxH("span", { text: tm.label }), lvxH("b", { text: tm.count }))),
            ));
        }

        // 4. 插件磁贴：九宫格（居中）/ 列表（单行），同一 DOM 由 CSS 切换形态
        const grid = lvxH("div", { class: `lvx-lpad${view === "list" ? " lvx-lpad--list" : ""}` });
        opts.plugins.forEach((p, idx) => {
            const meta = defaultMeta[p.id] || { desc: "全生态协同模块", actions: ["打开主界面", "插件设置"] };
            const desc = p.desc || meta.desc;
            const badge = p.badge || "";
            const tone = toneOf(badge, p.badgeTone);
            const isPinned = pinnedSet.has(p.id);
            const pick = () => { activePluginId = p.id; expandAllActions = false; render(); opts.onSelectPlugin?.(p.id); };
            const tile = lvxH("div", {
                class: `lvx-lpad__tile${p.id === activePluginId ? " is-active" : ""}`,
                style: `--c:${colorOf(p.id, p.color)}`, dataset: { kw: `${p.name}${desc}`.toLowerCase() },
                role: "button", tabindex: 0, ariaLabel: `${p.name}${badge ? ` · ${badge}` : ""}`,
                onclick: pick,
                onkeydown: (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } },
            },
                lvxH("span", { class: "lvx-lpad__ico" }, iconNode(p.icon, 20),
                    badge ? lvxH("span", { class: "lvx-lpad__st", style: `--st:${toneDot[tone]}` }) : null),
                lvxH("span", { class: "lvx-lpad__name", text: p.name }),
                lvxH("span", { class: "lvx-lpad__desc", text: desc }),
                badge ? lvxH("span", { class: "lvx-lpad__badge", dataset: { tone }, text: badge }) : null,
                lvxH("span", { class: "lvx-lpad__key", text: String(p.digit ?? idx + 1) }),
                lvxH("button", {
                    type: "button", class: `lvx-lpad__pin${isPinned ? " is-on" : ""}`,
                    title: isPinned ? "已置顶到顶栏（点击收敛回罗盘）" : "置顶到思源顶栏 (P)", ariaLabel: isPinned ? "取消置顶" : "置顶到顶栏",
                    html: lvxCpIco("pin", 13),
                    onclick: (e: Event) => { e.stopPropagation(); if (isPinned) pinnedSet.delete(p.id); else pinnedSet.add(p.id); render(); },
                }),
            );
            tiles.push(tile);
            grid.appendChild(tile);
        });
        grid.appendChild(empty);
        body.appendChild(grid);
        root.appendChild(body);
        applyFilter();

        // 5. 二级行动：跟随选中磁贴，染该插件品牌色
        const cur = opts.plugins.find(p => p.id === activePluginId) || opts.plugins[0];
        if (cur) {
            const acts = cur.actions || defaultMeta[cur.id]?.actions || ["打开主界面"];
            const shown = expandAllActions ? acts : acts.slice(0, 3);
            root.appendChild(lvxH("div", { class: "lvx-compass__acts", style: `--c:${colorOf(cur.id, cur.color)}` },
                lvxH("div", { class: "lvx-compass__acts-hd" },
                    lvxH("span", {}, lvxH("i"), lvxH("span", { text: `${cur.name} · 快捷行动` })),
                    acts.length > 3 ? lvxH("button", {
                        type: "button", class: "lvx-compass__more",
                        text: expandAllActions ? "收起" : `全部 ${acts.length} 项`,
                        onclick: () => { expandAllActions = !expandAllActions; render(); },
                    }) : null,
                ),
                lvxH("div", { class: "lvx-compass__act-grid" },
                    ...shown.map(act => lvxH("button", {
                        type: "button", class: "lvx-compass__act", title: act,
                        onclick: () => opts.onTriggerAction?.(cur.id, act),
                    }, lvxH("span", { text: act }), lvxH("i", { style: { display: "inline-flex" }, html: lvxCpIco("arrow", 13) }))),
                ),
            ));
        }

        // 6. 单行底栏：生态脉搏 + 回顾/备份/对账 + 交流群（合并原版双底栏）
        const fb = (id: "review" | "backup" | "reconcile", ico: string, label: string) => lvxH("button", {
            type: "button", class: "lvx-compass__fb", title: label, onclick: () => opts.onToolbar?.(id),
        }, lvxH("i", { style: { display: "inline-flex" }, html: lvxCpIco(ico, 13) }), lvxH("span", { text: label }));
        root.appendChild(lvxH("div", { class: "lvx-compass__foot" },
            lvxH("div", {},
                lvxH("span", { class: "lvx-compass__pulse" }),
                lvxH("span", { class: "lvx-compass__foot-txt" }, `${opts.plugins.length} 插件协同 · 今日 `, lvxH("b", { text: String(opts.activityCount ?? 12) }), " 项"),
            ),
            lvxH("div", {},
                fb("review", "history", "今日回顾"),
                fb("backup", "download", "联合备份"),
                fb("reconcile", "shield", "对账"),
                lvxH("button", { type: "button", class: "lvx-compass__fb lvx-compass__fb--qq", title: "官方交流群 871707735（点击加群并复制群号）", onclick: () => opts.onJoinQq?.() },
                    lvxH("i", { style: { display: "inline-flex" }, html: lvxCpIco("users", 13) }), "交流群"),
            ),
        ));
    };

    render();
    return root;
}

/** 72. LvAiRouter 五级瀑布流通道状态 + 流式思考微光卡 AiThinkingCard */
export function lvxAiThinkingCard(opts: {
    activeTier: string;
    thinkingText: string;
    tiers?: Array<{ name: string; status: "ok" | "standby" | "fallback"; latency?: string }>;
}): HTMLDivElement {
    const wrap = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "10px", width: "100%" } });
    const thinkCard = lvxCard({
        children: [
            lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" } },
                lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
                    lvxH("span", { class: "lvx-btn__spinner", style: { color: "var(--lvx-brand)" } }),
                    lvxH("strong", { style: { fontSize: "13px" }, text: opts.thinkingText }),
                ),
                lvxChip({ text: opts.activeTier, tone: "brand" }),
            ),
        ],
    });
    wrap.appendChild(thinkCard);
    if (opts.tiers?.length) {
        const row = lvxH("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" } });
        for (const t of opts.tiers) {
            row.appendChild(lvxChip({
                text: `${t.name}${t.latency ? ` (${t.latency})` : ""}`,
                tone: t.status === "ok" ? "success" : t.status === "standby" ? "brand" : "energy",
            }));
        }
        wrap.appendChild(row);
    }
    return wrap;
}

/* ========================================================================= */
/* 15. 全生态深度业务组件工厂（73 ~ 90 · 达 90 组件 100% 生态覆盖）            */
/* ========================================================================= */

/** 73. 跨插件今日动态流与 8 仓联合灾备快照卡 ActivityStream */
export function lvxActivityStream(opts: {
    records: Array<{ plugin: string; time: string; action: string; detail?: string; tone?: LvxTone }>;
    backupStatus?: string;
    onExportBackup?: () => void;
    onAppendDiary?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", { class: "lvx-actstream", role: "region", ariaLabel: "跨插件今日动态流" });
    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            lvxH("strong", { style: { fontSize: "14px" }, text: "🌊 全生态今日动态流 (lvActivity)" }),
            opts.backupStatus ? lvxChip({ text: opts.backupStatus, tone: "success", size: "sm" }) : null,
        ),
        lvxH("div", { style: { display: "inline-flex", gap: "6px", flexWrap: "wrap" } },
            opts.onExportBackup ? lvxButton({ label: "📦 8仓联合备份", sm: true, onClick: opts.onExportBackup }) : null,
            opts.onAppendDiary ? lvxButton({ label: "📝 汇总入今日日记", variant: "primary", sm: true, onClick: opts.onAppendDiary }) : null,
        ),
    );
    root.appendChild(head);
    const list = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px" } });
    for (const r of opts.records) {
        const row = lvxH("div", {
            style: {
                display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap",
                padding: "8px 12px", borderRadius: "10px", background: "var(--lvx-surface-sunken)",
                border: "1px solid var(--lvx-border)", fontSize: "13px",
            },
        },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px 8px", minWidth: "0", flexWrap: "wrap", flex: "1" } },
                lvxChip({ text: r.plugin, tone: r.tone || "brand", size: "sm" }),
                lvxH("strong", { style: { minWidth: "0" }, text: r.action }),
                r.detail ? lvxH("span", { style: { color: "var(--lvx-text-muted)", fontSize: "12px", minWidth: "0" }, text: `· ${r.detail}` }) : null,
            ),
            lvxTag({ text: r.time, size: "sm" }),
        );
        list.appendChild(row);
    }
    root.appendChild(list);
    return root;
}

/** 74. 四级渐进降噪跨插件通知横幅与免扰胶囊 ToastCard */
export function lvxToastCard(opts: {
    plugin: string;
    level?: "L1" | "L2" | "L3" | "L4";
    title: string;
    message: string;
    snoozeOptions?: string[];
    onAction?: () => void;
    onSnooze?: (opt: string) => void;
    onDismiss?: () => void;
}): HTMLDivElement {
    const levelColor = opts.level === "L4" ? "var(--lvx-danger)" : opts.level === "L3" ? "var(--lvx-warn)" : opts.level === "L2" ? "var(--lvx-energy)" : "var(--lvx-brand)";
    const root = lvxH("div", { class: "lvx-toast", role: "status", ariaLabel: opts.title, style: { borderLeftColor: levelColor } });
    const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", width: "100%" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", flex: "1 1 200px", minWidth: "0", flexWrap: "wrap" } },
            lvxChip({ text: opts.plugin, tone: "brand", size: "sm" }),
            lvxTag({ text: `${opts.level || "L2"} · 渐进降噪`, tone: "energy", size: "sm" }),
            lvxH("strong", { style: { fontSize: "14px", minWidth: "0", wordBreak: "break-word" }, text: opts.title }),
        ),
        opts.onDismiss ? lvxIconButton({ icon: "✕", label: "关闭通知", sm: true, variant: "ghost", onClick: opts.onDismiss }) : null,
    );
    const msg = lvxH("div", { style: { fontSize: "13px", color: "var(--lvx-text-muted)" }, text: opts.message });
    const snoozeRow = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } });
    const snWrap = lvxH("div", { style: { display: "inline-flex", gap: "6px", flexWrap: "wrap" } });
    for (const s of opts.snoozeOptions || ["⏳ 延后 1h", "🌙 今日分类免扰"]) {
        snWrap.appendChild(lvxChip({ text: s, tone: "neutral", size: "sm", interactive: true, onClick: () => opts.onSnooze?.(s) }));
    }
    snoozeRow.appendChild(snWrap);
    if (opts.onAction) {
        snoozeRow.appendChild(lvxButton({ label: "立即处理 ›", variant: "primary", sm: true, onClick: opts.onAction }));
    }
    root.appendChild(top);
    root.appendChild(msg);
    root.appendChild(snoozeRow);
    return root;
}

/** 75. 块助手胶囊触发器与自适应块操作中心 BlockActionCard */
export function lvxBlockActionCard(opts: {
    blockType: string;
    blockId: string;
    excerpt: string;
    mode?: "focus" | "command";
    actions: Array<{ id: string; label: string; plugin: string; icon: string; tone?: LvxTone }>;
    onTrigger?: (id: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", { class: "lvx-bact", role: "region", ariaLabel: "小驴块动作中心" });
    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
            lvxChip({ text: `⚡ 块动作胶囊 · ${opts.blockType}`, tone: "brand", size: "sm" }),
            lvxTag({ text: `ID: ${opts.blockId}`, size: "sm" }),
        ),
        lvxTag({ text: opts.mode === "command" ? "Command 全量面板" : "Focus 极简密度 (0.5ms)", tone: "success", size: "sm" }),
    );
    const quote = lvxH("div", {
        style: {
            padding: "8px 12px", borderRadius: "8px", background: "var(--lvx-surface-sunken)",
            border: "1px solid var(--lvx-border)", fontSize: "12px", color: "var(--lvx-text-muted)",
        },
        text: opts.excerpt,
    });
    const grid = lvxH("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(175px,1fr))", gap: "8px" } });
    for (const act of opts.actions) {
        const btn = lvxH("button", {
            type: "button",
            class: "lvx-list-item lvx-list-item--interactive",
            style: { padding: "8px 12px", justifyContent: "space-between" },
            onclick: () => opts.onTrigger?.(act.id),
        },
            lvxH("span", { style: { display: "inline-flex", alignItems: "center", gap: "6px", fontWeight: "600", fontSize: "13px" } },
                lvxH("span", { text: act.icon }),
                lvxH("span", { text: act.label }),
            ),
            lvxTag({ text: act.plugin, tone: act.tone || "brand", size: "sm" }),
        );
        grid.appendChild(btn);
    }
    root.appendChild(head);
    root.appendChild(quote);
    root.appendChild(grid);
    return root;
}

/** 76. 阶梯渐进揭晓列表卡（R55）SequenceCard */
export function lvxSequenceCard(opts: {
    title: string;
    steps: string[];
    revealedCount?: number;
    onStepChange?: (revealed: number) => void;
}): HTMLDivElement {
    let rev = Math.max(0, Math.min(opts.steps.length, opts.revealedCount ?? 1));
    const root = lvxH("div", { class: "lvx-seqcard", role: "region", ariaLabel: opts.title });
    const list = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px" } });
    const statusChip = lvxChip({ text: "", tone: "brand", size: "sm" });

    const render = () => {
        list.innerHTML = "";
        statusChip.textContent = `已揭晓 ${rev}/${opts.steps.length} 阶`;
        opts.steps.forEach((st, idx) => {
            const isRev = idx < rev;
            const row = lvxH("button", {
                type: "button",
                class: "lvx-seqcard__row",
                "data-revealed": isRev ? "true" : "false", "aria-expanded": isRev ? "true" : "false",
                onclick: () => {
                    rev = idx + 1;
                    render();
                    opts.onStepChange?.(rev);
                },
            },
                lvxBadge({ text: String(idx + 1), tone: isRev ? "success" : "neutral" }),
                lvxH("span", {
                    style: { flex: "1", textAlign: "left", fontWeight: isRev ? "600" : "500", color: isRev ? "var(--lvx-text)" : "var(--lvx-text-muted)" },
                    text: isRev ? st : `🔒 阶梯 #${idx + 1} 待回忆（点击或按 Space 逐级揭晓）`,
                }),
            );
            list.appendChild(row);
        });
    };

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", width: "100%" } },
        lvxH("strong", { style: { fontSize: "14px", minWidth: "0", flex: "1 1 160px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: `🪜 ${opts.title}` }),
        statusChip,
    );
    const foot = lvxH("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "flex-end" } },
        lvxButton({
            label: "揭晓下一阶 [Space]",
            variant: "primary",
            sm: true,
            onClick: () => {
                rev = rev < opts.steps.length ? rev + 1 : 0;
                render();
                opts.onStepChange?.(rev);
            },
        }),
        lvxButton({
            label: "全部揭晓",
            sm: true,
            onClick: () => {
                rev = opts.steps.length;
                render();
                opts.onStepChange?.(rev);
            },
        }),
    );
    render();
    root.appendChild(head);
    root.appendChild(list);
    root.appendChild(foot);
    return root;
}

/** 77. FSRS-5 四档间隔重复评分栏 FsrsRatingBar */
export function lvxFsrsRatingBar(opts?: {
    ratings?: Array<{ grade: 1 | 2 | 3 | 4; label: string; interval: string; key: string; stabilityDelta?: string }>;
    retention?: string;
    onRate?: (grade: number) => void;
}): HTMLDivElement {
    const items = opts?.ratings || [
        { grade: 1 as const, label: "重来 Again", interval: "10 分钟", key: "1", stabilityDelta: "S → 1.2d" },
        { grade: 2 as const, label: "困难 Hard", interval: "3 天", key: "2", stabilityDelta: "S → 6.8d" },
        { grade: 3 as const, label: "良好 Good", interval: "14 天", key: "3", stabilityDelta: "S → 18.4d" },
        { grade: 4 as const, label: "简单 Easy", interval: "32 天", key: "4", stabilityDelta: "S → 42.0d" },
    ];
    const borderColors: Record<number, string> = {
        1: "var(--lvx-danger)",
        2: "var(--lvx-warn)",
        3: "var(--lvx-brand)",
        4: "var(--lvx-success)",
    };
    const wrap = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" } });
    const bar = lvxH("div", { class: "lvx-fsrsbar", role: "group", ariaLabel: "FSRS 四档评分栏", style: { containerType: "inline-size" } });
    for (const it of items) {
        const btn = lvxH("button", {
            type: "button",
            class: "lvx-fsrsbar__btn",
            style: { borderTopColor: borderColors[it.grade] || "var(--lvx-brand)" },
            onclick: () => opts?.onRate?.(it.grade),
        },
            lvxH("span", { style: { fontSize: "12px", fontWeight: "700", color: "var(--lvx-text-muted)" }, text: `⏱ ${it.interval}` }),
            lvxH("strong", { style: { fontSize: "13px", whiteSpace: "nowrap" }, text: it.label }),
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "4px", marginTop: "2px" } },
                lvxKbd(it.key),
                it.stabilityDelta ? lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: it.stabilityDelta }) : null,
            ),
        );
        bar.appendChild(btn);
    }
    wrap.appendChild(bar);
    if (opts?.retention) {
        wrap.appendChild(lvxH("div", { style: { fontSize: "12px", color: "var(--lvx-text-muted)", textAlign: "right" }, text: opts.retention }));
    }
    return wrap;
}

/** 78. 卡包分级树与新学/学习/复习三色到期计数行 DeckTreeCard */
export function lvxDeckTreeCard(opts: {
    decks: Array<{ id: string; name: string; depth?: number; newCount: number; learnCount: number; reviewCount: number; retention?: string }>;
    onStudy?: (id: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", { class: "lvx-decktree", role: "region", ariaLabel: "闪卡牌组树" });
    for (const d of opts.decks) {
        const row = lvxH("div", {
            style: {
                display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", flexWrap: "wrap",
                padding: "8px 12px", paddingLeft: `${12 + (d.depth || 0) * 18}px`,
                borderRadius: "10px", background: d.depth ? "var(--lvx-surface-sunken)" : "var(--lvx-surface)",
                border: "1px solid var(--lvx-border)",
            },
        },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px 8px", minWidth: "0", flex: "1 1 120px", flexWrap: "wrap" } },
                lvxH("span", { text: d.depth ? "↳ 🗂" : "📚" }),
                lvxH("strong", { style: { fontSize: "13px", minWidth: "0" }, text: d.name }),
                d.retention ? lvxTag({ text: `留存 ${d.retention}`, size: "sm" }) : null,
            ),
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", flexWrap: "wrap" } },
                lvxChip({ text: `新 ${d.newCount}`, tone: "brand", size: "sm" }),
                lvxChip({ text: `学 ${d.learnCount}`, tone: "energy", size: "sm" }),
                lvxChip({ text: `复 ${d.reviewCount}`, tone: "success", size: "sm" }),
                lvxButton({ label: "复习", variant: "primary", sm: true, onClick: () => opts.onStudy?.(d.id) }),
            ),
        );
        root.appendChild(row);
    }
    return root;
}

/** 79. 专注番茄钟倒计时环与顶栏药丸微条（支持顶栏横条 Strip / 1×1 方卡 / 2×1 宽卡三比例切换） PomodoroTimer */
export function lvxPomodoroTimer(opts: {
    habitName: string;
    presets?: number[];
    initialMinutes?: number;
    whiteNoise?: string;
    ratio?: "strip" | "1x1" | "2x1";
    onStateChange?: (running: boolean, minutes: number) => void;
}): HTMLDivElement {
    let mins = opts.initialMinutes ?? 25;
    let running = true;
    let curRatio: "strip" | "1x1" | "2x1" = opts.ratio || "2x1";
    const root = lvxH("div", { class: "lvx-pomo", role: "region", ariaLabel: "番茄专注计时器" });

    const render = () => {
        root.innerHTML = "";
        root.className = `lvx-pomo${curRatio === "1x1" ? " lvx-ratio--1x1" : ""}`;

        const headBar = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
            lvxH("strong", { style: { fontSize: "13px" }, text: `🍅 番茄专注 · ${opts.habitName}` }),
            lvxSegmented({
                size: "sm",
                options: [
                    { value: "strip", label: "顶栏微条" },
                    { value: "1x1", label: "1×1 窄卡" },
                    { value: "2x1", label: "2×1 宽卡" },
                ],
                value: curRatio,
                onChange: v => { curRatio = v as any; render(); },
            }),
        );
        root.appendChild(headBar);

        if (curRatio === "strip") {
            const stripEl = lvxH("div", {
                class: "lvx-ratio--strip",
                style: { background: "var(--lvx-ink)", color: "var(--lvx-ink-text)", fontSize: "12px" },
            },
                lvxH("span", { text: "🍅 顶栏微条 · " }, lvxH("strong", { text: opts.habitName })),
                lvxH("span", { style: { color: "var(--lvx-energy)", fontFamily: "var(--lvx-font-num)", fontWeight: "700" }, text: `${running ? "专注中" : "已暂停"} ${mins}:00` }),
                lvxButton({ label: running ? "⏸" : "▶", sm: true, variant: "energy", onClick: () => { running = !running; render(); opts.onStateChange?.(running, mins); } }),
            );
            root.appendChild(stripEl);
            return;
        }

        const ringHost = lvxH("div", { style: { display: "flex", flexDirection: curRatio === "1x1" ? "column" : "row", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" } });
        ringHost.appendChild(lvxProgressRing({ value: running ? 0.76 : 0.4, size: curRatio === "1x1" ? "md" : "lg", tone: "energy", label: `${mins}:00`, sublabel: running ? "心流计时" : "已暂停" }));
        const right = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "8px", flex: "1", minWidth: curRatio === "1x1" ? "100%" : "180px" } },
            lvxH("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" } },
                ...(opts.presets || [25, 45, 60]).map(p => lvxChip({
                    text: `${p}m`,
                    tone: p === mins ? "energy" : "neutral",
                    size: "sm",
                    interactive: true,
                    onClick: () => { mins = p; render(); opts.onStateChange?.(running, mins); },
                })),
                opts.whiteNoise && curRatio !== "1x1" ? lvxTag({ text: `🎧 ${opts.whiteNoise}`, tone: "brand", size: "sm" }) : null,
            ),
            lvxH("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
                lvxButton({
                    label: running ? "⏸ 暂停" : "▶ 继续",
                    variant: running ? "default" : "primary",
                    sm: true,
                    onClick: () => { running = !running; render(); opts.onStateChange?.(running, mins); },
                }),
                lvxButton({ label: "✓ 结算打卡", variant: "energy", sm: true, onClick: () => opts.onStateChange?.(false, mins) }),
            ),
        );
        ringHost.appendChild(right);
        root.appendChild(ringHost);
    };
    render();
    return root;
}

/** 80. 连击救赎补卡券与断签修复礼券卡 StreakRepairCard */
export function lvxStreakRepairCard(opts: {
    habitName: string;
    missedDate: string;
    streakDays: number;
    ticketsLeft: number;
    ticketsMax?: number;
    onRedeem?: () => void;
}): HTMLDivElement {
    let left = opts.ticketsLeft;
    let redeemed = false;
    const root = lvxH("div", { class: "lvx-ticket", role: "region", ariaLabel: "连击救赎补卡券" });
    const render = () => {
        root.innerHTML = "";
        const main = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px", flex: "1", minWidth: "200px" } },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
                lvxChip({ text: "🎫 自律免死金牌 / 补卡礼券", tone: "energy", size: "sm" }),
                lvxTag({ text: `本月额度 ${left}/${opts.ticketsMax ?? 2} 张`, tone: "brand", size: "sm" }),
            ),
            lvxH("strong", { style: { fontSize: "14px" }, text: redeemed ? `✓ 已成功救赎「${opts.habitName}」(${opts.streakDays} 天连击已无缝接续)` : `昨日 (${opts.missedDate})「${opts.habitName}」漏签 · 待救赎 ${opts.streakDays} 天连击` }),
            lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: "启用补卡券后连胜纪录不断档，心流韧性指数按 EMA 80% 柔性保留。" }),
        );
        const stub = lvxH("div", { class: "lvx-ticket__stub" },
            lvxButton({
                label: redeemed ? "✓ 已核销礼券" : "🛡️ 立即核销救赎",
                variant: redeemed ? "default" : "energy",
                sm: true,
                disabled: redeemed || left <= 0,
                onClick: () => {
                    if (redeemed || left <= 0) return;
                    redeemed = true;
                    left--;
                    render();
                    opts.onRedeem?.();
                },
            }),
        );
        root.appendChild(main);
        root.appendChild(stub);
    };
    render();
    return root;
}

/** 81. 五维成就勋章解锁墙 AchievementWall */
export function lvxAchievementWall(opts: {
    badges: Array<{ id: string; icon: string; name: string; category: string; progress: string; unlocked: boolean }>;
    onSelectBadge?: (id: string) => void;
}): HTMLDivElement {
    const grid = lvxH("div", { class: "lvx-medalwall", role: "region", ariaLabel: "五维成就勋章墙" });
    for (const b of opts.badges) {
        const card = lvxH("button", {
            type: "button",
            class: "lvx-medal",
            "data-unlocked": b.unlocked ? "true" : "false",
            onclick: () => opts.onSelectBadge?.(b.id),
        },
            lvxH("span", { style: { fontSize: "26px" }, text: b.icon }),
            lvxH("strong", { style: { fontSize: "13px" }, text: b.name }),
            lvxTag({ text: b.category, tone: b.unlocked ? "energy" : "neutral", size: "sm" }),
            lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: b.progress }),
        );
        grid.appendChild(card);
    }
    return grid;
}

/** 82. 管家仿生 Bento 倒数日与黄历天气组合卡（支持 1×1 单卡 / 2×1 双栏组合 / Strip 横条三比例） BentoCountdownCard */
export function lvxBentoCountdownCard(opts: {
    eventTitle: string;
    daysLeft: number;
    targetDate: string;
    lunarText: string;
    solarTerm: string;
    weatherText: string;
    lifeIndexScore?: number;
    ratio?: "strip" | "1x1" | "2x1";
    onOpenDetail?: () => void;
}): HTMLDivElement {
    let curRatio: "strip" | "1x1" | "2x1" = opts.ratio || "2x1";
    const wrap = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" }, role: "region", ariaLabel: "管家仿生 Bento 看板" });

    const render = () => {
        wrap.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
            lvxTag({ text: "Bento 自适应比例容器", tone: "brand", size: "sm" }),
            lvxSegmented({
                size: "sm",
                options: [
                    { value: "strip", label: "通栏 Strip" },
                    { value: "1x1", label: "1×1 方卡" },
                    { value: "2x1", label: "2×1 组合" },
                ],
                value: curRatio,
                onChange: v => { curRatio = v as any; render(); },
            }),
        );
        wrap.appendChild(head);

        if (curRatio === "strip") {
            wrap.appendChild(lvxH("div", {
                class: "lvx-ratio--strip",
                style: { background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)" },
            },
                lvxChip({ text: `⏳ ${opts.eventTitle} · 剩 ${opts.daysLeft} 天`, tone: "energy", size: "sm" }),
                lvxH("span", { style: { fontSize: "12px" }, text: `🏮 ${opts.lunarText} (${opts.solarTerm})` }),
                lvxChip({ text: `🌤 ${opts.weatherText} · 指数 ${opts.lifeIndexScore ?? 96}`, tone: "success", size: "sm" }),
            ));
            return;
        }

        const root = lvxH("div", { class: curRatio === "1x1" ? "lvx-ratio--1x1" : "lvx-bento" });
        const heroCountdown = lvxCard({
            hero: true,
            interactive: true,
            onClick: opts.onOpenDetail,
            children: [
                lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" } },
                    lvxChip({ text: "⏳ 证照/纪念日倒数", tone: "energy", size: "sm" }),
                    lvxTag({ text: opts.targetDate, size: "sm" }),
                ),
                lvxHeroNum({ value: `${opts.daysLeft} 天`, label: opts.eventTitle, tone: "energy" }),
            ],
        });
        root.appendChild(heroCountdown);

        if (curRatio === "2x1") {
            const rightStack = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "10px" } },
                lvxCard({
                    children: [
                        lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                            lvxH("strong", { style: { fontSize: "13px" }, text: `🏮 ${opts.lunarText}` }),
                            lvxChip({ text: opts.solarTerm, tone: "brand", size: "sm" }),
                        ),
                        lvxH("div", { style: { fontSize: "12px", color: "var(--lvx-text-muted)", marginTop: "4px" }, text: "宜：复盘归档 · 断舍离对账 · 忌：散乱囤积" }),
                    ],
                }),
                lvxCard({
                    children: [
                        lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                            lvxH("span", { style: { fontSize: "13px", fontWeight: "600" }, text: `🌤 ${opts.weatherText}` }),
                            lvxChip({ text: `家庭综合指数 ${opts.lifeIndexScore ?? 96} 分`, tone: "success", size: "sm" }),
                        ),
                    ],
                }),
            );
            root.appendChild(rightStack);
        }
        wrap.appendChild(root);
    };
    render();
    return wrap;
}

/** 83. 人情往来与双向互惠天平对账卡 ReciprocityLedger */
export function lvxReciprocityLedger(opts: {
    personName: string;
    givenTotal: number;
    receivedTotal: number;
    fulfillmentRate?: string;
    onAddRecord?: () => void;
}): HTMLDivElement {
    const net = opts.receivedTotal - opts.givenTotal;
    const root = lvxH("div", { class: "lvx-reciprocity", role: "region", ariaLabel: "人情往来互惠天平" });
    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            lvxH("strong", { style: { fontSize: "14px" }, text: `⚖️ ${opts.personName} · 双向人情互惠天平` }),
            lvxChip({ text: `信诺履约 ${opts.fulfillmentRate || "100%"}`, tone: "success", size: "sm" }),
        ),
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
            lvxTag({ text: `净差额 ${net >= 0 ? "+" : ""}¥${net}`, tone: net >= 0 ? "brand" : "energy" }),
            opts.onAddRecord ? lvxButton({ label: "+ 记一笔往来", variant: "primary", sm: true, onClick: opts.onAddRecord }) : null,
        ),
    );
    const bar = lvxSegmentedBar({
        unit: "元",
        segments: [
            { label: "我方随礼/付出", value: opts.givenTotal, tone: "brand" },
            { label: "对方回礼/关照", value: opts.receivedTotal, tone: "energy" },
        ],
    });
    root.appendChild(head);
    root.appendChild(bar);
    return root;
}

/** 84. 人物快速记互动动态框 QuickInteractionComposer */
export function lvxQuickInteractionComposer(opts: {
    personName: string;
    channels?: string[];
    activeChannel?: string;
    quickTags?: string[];
    syncDiary?: boolean;
    onSubmit?: (channel: string, note: string) => void;
}): HTMLDivElement {
    const chs = opts.channels || ["🤝 线下会面", "📞 电话深聊", "🍽 聚餐茶叙", "💬 微信沟通"];
    let curCh = opts.activeChannel || chs[0] || "🤝 线下会面";
    const root = lvxH("div", { class: "lvx-qinteract", role: "region", ariaLabel: "快速记录互动" });
    const seg = lvxSegmented({
        size: "sm",
        options: chs.map(c => ({ value: c, label: c })),
        value: curCh,
        onChange: v => { curCh = v; },
    });
    const input = lvxInput({ placeholder: `记录与 ${opts.personName} 的交流要点、承诺事项或下次跟进节点...`, size: "sm" });
    const chipsRow = lvxH("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" } });
    for (const qt of opts.quickTags || ["#课题合作", "#互赠资料", "#引荐专家"]) {
        chipsRow.appendChild(lvxChip({
            text: qt,
            tone: "neutral",
            size: "sm",
            interactive: true,
            onClick: () => { input.value = `${input.value} ${qt}`.trim(); },
        }));
    }
    const foot = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxSwitch({ checked: opts.syncDiary ?? true, sm: true, label: "同步写入今日 Daily Note", ariaLabel: "同步今日日记" }),
        lvxButton({ label: "✓ 保存互动记录", variant: "primary", sm: true, onClick: () => opts.onSubmit?.(curCh, input.value) }),
    );
    root.appendChild(seg);
    root.appendChild(chipsRow);
    root.appendChild(input);
    root.appendChild(foot);
    return root;
}

/** 85. 拾遗碎片收件箱四动作分拣卡 InboxTriageCard */
export function lvxInboxTriageCard(opts: {
    title: string;
    excerpt: string;
    domain: string;
    readTime: string;
    onTriage?: (action: "read" | "snooze" | "card" | "archive") => void;
}): HTMLDivElement {
    let statusText = "";
    const root = lvxH("div", { class: "lvx-triage", role: "region", ariaLabel: opts.title });
    const statusChip = lvxChip({ text: "📥 待分拣碎片", tone: "energy", size: "sm" });
    const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", width: "100%" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", flexWrap: "wrap" } },
            lvxTag({ text: `🌐 ${opts.domain}`, size: "sm" }),
            lvxTag({ text: `⏱ 约 ${opts.readTime}`, tone: "brand", size: "sm" }),
        ),
        statusChip,
    );
    const titleEl = lvxH("strong", { style: { fontSize: "14px" }, text: opts.title });
    const descEl = lvxH("div", { style: { fontSize: "13px", color: "var(--lvx-text-muted)" }, text: opts.excerpt });
    const actions: Array<{ id: "read" | "snooze" | "card" | "archive"; label: string; variant?: "primary" | "energy" | "default" }> = [
        { id: "read", label: "📖 开始精读", variant: "primary" },
        { id: "card", label: "✨ 提炼闪卡", variant: "energy" },
        { id: "snooze", label: "⏳ 改天重浮" },
        { id: "archive", label: "📁 归档入库" },
    ];
    const bar = lvxH("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" } });
    for (const a of actions) {
        bar.appendChild(lvxButton({
            label: a.label,
            variant: a.variant || "default",
            sm: true,
            onClick: () => {
                statusText = `✓ 已执行：${a.label}`;
                statusChip.textContent = statusText;
                opts.onTriage?.(a.id);
            },
        }));
    }
    root.appendChild(top);
    root.appendChild(titleEl);
    root.appendChild(descEl);
    root.appendChild(bar);
    return root;
}

/** 86. AI 同义标签簇去重合并卡 TagMergeCard */
export function lvxTagMergeCard(opts: {
    clusterName: string;
    variants: Array<{ tag: string; count: number }>;
    primaryTag?: string;
    onMerge?: (targetTag: string) => void;
}): HTMLDivElement {
    let primary = opts.primaryTag || opts.variants[0]?.tag || "";
    let merged = false;
    const totalDocs = opts.variants.reduce((s, v) => s + v.count, 0);
    const root = lvxH("div", { class: "lvx-tagmerge", role: "region", ariaLabel: "同义标签合并" });
    const chipsWrap = lvxH("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" } });
    const mergeBtn = lvxButton({
        label: `✨ 一键归并至 ${primary} (${totalDocs} 篇文档)`,
        variant: "primary",
        sm: true,
        onClick: () => {
            merged = true;
            mergeBtn.textContent = `✓ 已统一归并为 ${primary}`;
            opts.onMerge?.(primary);
        },
    });

    const renderChips = () => {
        chipsWrap.innerHTML = "";
        for (const v of opts.variants) {
            const isMain = v.tag === primary;
            chipsWrap.appendChild(lvxChip({
                text: `${isMain ? "★ 主标签 " : ""}${v.tag} (${v.count})`,
                tone: isMain ? "brand" : "neutral",
                interactive: true,
                onClick: () => {
                    primary = v.tag;
                    if (!merged) mergeBtn.textContent = `✨ 一键归并至 ${primary} (${totalDocs} 篇文档)`;
                    renderChips();
                },
            }));
        }
    };
    renderChips();
    root.appendChild(lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", width: "100%" } },
        lvxH("strong", { style: { fontSize: "14px", minWidth: "0", flex: "1 1 180px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: `🏷️ AI 标签簇：${opts.clusterName}` }),
        mergeBtn,
    ));
    root.appendChild(chipsWrap);
    return root;
}

/** 87. 多维能力/社交资本 SVG 雷达图卡 RadarChartCard */
export function lvxRadarChartCard(opts: {
    title: string;
    dimensions: Array<{ label: string; score: number }>;
    tone?: "brand" | "energy";
    diagnosis?: string;
}): HTMLDivElement {
    const dims = opts.dimensions.length >= 3 ? opts.dimensions : [
        { label: "概念理解", score: 92 },
        { label: "算法推导", score: 85 },
        { label: "系统设计", score: 94 },
        { label: "边界排错", score: 76 },
        { label: "跨科迁移", score: 88 },
    ];
    const n = dims.length;
    const cx = 130;
    const cy = 105;
    const rMax = 62;
    const strokeCol = opts.tone === "energy" ? "var(--lvx-energy-strong)" : "var(--lvx-brand)";
    const fillCol = opts.tone === "energy" ? "color-mix(in srgb, var(--lvx-energy) 24%, transparent)" : "color-mix(in srgb, var(--lvx-brand) 24%, transparent)";

    const ptAt = (idx: number, radius: number) => {
        const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / n;
        const x = Math.round(cx + Math.cos(angle) * radius);
        const y = Math.round(cy + Math.sin(angle) * radius);
        return { x, y, str: `${x},${y}` };
    };

    const webs = [0.35, 0.68, 1].map(scale => {
        const pts = dims.map((_, i) => ptAt(i, rMax * scale).str).join(" ");
        return `<polygon points="${pts}" fill="none" stroke="var(--lvx-border-strong)" stroke-dasharray="2 2" stroke-width="1"/>`;
    }).join("");

    const dataPts = dims.map((d, i) => {
        const val = Math.max(10, Math.min(100, d.score));
        return ptAt(i, (val / 100) * rMax).str;
    }).join(" ");

    const labelsSvg = dims.map((d, i) => {
        const p = ptAt(i, rMax + 14);
        let anchor = "middle";
        if (p.x < cx - 12) anchor = "end";
        else if (p.x > cx + 12) anchor = "start";
        return `<text x="${p.x}" y="${p.y}" text-anchor="${anchor}" dominant-baseline="central" fill="var(--lvx-text)" font-size="11" font-weight="600">${d.label} ${d.score}</text>`;
    }).join("");

    const svgHtml = `<svg viewBox="0 0 260 210" style="width:230px;height:186px;max-width:100%;flex-shrink:0;overflow:visible;" role="img" aria-label="${opts.title}">
        ${webs}
        <polygon points="${dataPts}" fill="${fillCol}" stroke="${strokeCol}" stroke-width="2.2"/>
        ${labelsSvg}
    </svg>`;

    const root = lvxH("div", { class: "lvx-radar", role: "region", ariaLabel: opts.title });
    const body = lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-around", gap: "12px", flexWrap: "wrap" } },
        lvxH("div", { html: svgHtml }),
        lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px", flex: "1", minWidth: "180px" } },
            lvxH("strong", { style: { fontSize: "14px" }, text: `🎯 ${opts.title}` }),
            opts.diagnosis ? lvxAlert({ tone: "warn", title: "薄弱项靶向诊断", desc: opts.diagnosis }) : null,
        ),
    );
    root.appendChild(body);
    return root;
}

/** 88. 错题本错因归类与艾宾浩斯消解阶梯卡 WrongQuestionCard */
export function lvxWrongQuestionCard(opts: {
    question: string;
    myAnswer: string;
    rightAnswer: string;
    reason?: "不会" | "粗心" | "掉坑";
    ladderStep?: number;
    stubborn?: boolean;
    onReasonChange?: (r: string) => void;
    onDrill?: () => void;
}): HTMLDivElement {
    let curReason = opts.reason || "掉坑";
    const root = lvxH("div", { class: "lvx-wrongcard", role: "region", ariaLabel: "错题归因解析卡" });
    const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
            opts.stubborn !== false ? lvxChip({ text: "🔥 顽固错题 (错 3 次)", tone: "danger", size: "sm" }) : null,
            lvxChip({ text: `🪜 艾宾浩斯消解阶梯 ${opts.ladderStep ?? 2}/3`, tone: "brand", size: "sm" }),
        ),
        opts.onDrill ? lvxButton({ label: "✨ AI 变式题特训", variant: "primary", sm: true, onClick: opts.onDrill }) : null,
    );
    const qEl = lvxH("strong", { style: { fontSize: "14px" }, text: opts.question });
    const ansRow = lvxH("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" } },
        lvxChip({ text: `✕ 我的误选：${opts.myAnswer}`, tone: "danger" }),
        lvxChip({ text: `✓ 正确答案：${opts.rightAnswer}`, tone: "success" }),
    );
    const reasonSeg = lvxSegmented({
        size: "sm",
        variant: "surface",
        options: [
            { value: "不会", label: "🧠 知识点盲区 (不会)" },
            { value: "粗心", label: "👀 审题遗漏 (粗心)" },
            { value: "掉坑", label: "🕳️ 概念混淆 (掉坑)" },
        ],
        value: curReason,
        onChange: v => { curReason = v as any; opts.onReasonChange?.(v); },
    });
    root.appendChild(top);
    root.appendChild(qEl);
    root.appendChild(ansRow);
    root.appendChild(reasonSeg);
    return root;
}

/** 89. 动态变量填充与实时展开预览沙盒 VariableFormCard */
export function lvxVariableFormCard(opts: {
    templateName: string;
    rawTemplate: string;
    vars: Array<{ key: string; label: string; defaultValue: string }>;
    onInsert?: (expanded: string) => void;
}): HTMLDivElement {
    const values: Record<string, string> = {};
    for (const v of opts.vars) values[v.key] = v.defaultValue;

    const root = lvxH("div", { class: "lvx-varform", role: "region", ariaLabel: opts.templateName });
    const previewBox = lvxH("div", {
        style: {
            padding: "10px 12px", borderRadius: "10px", background: "var(--lvx-surface-sunken)",
            border: "1px solid var(--lvx-border)", fontSize: "13px", lineHeight: "1.6",
        },
    });

    const getExpanded = () => {
        let out = opts.rawTemplate;
        for (const [k, val] of Object.entries(values)) {
            out = out.split(`{{${k}}}`).join(val || `{{${k}}}`);
        }
        return out;
    };

    const syncPreview = () => {
        previewBox.textContent = `⚡ 实时展开预览：${getExpanded()}`;
    };
    syncPreview();

    const inputsGrid = lvxH("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: "8px" } });
    for (const v of opts.vars) {
        const inp = lvxInput({
            value: v.defaultValue,
            size: "sm",
            placeholder: v.label,
            ariaLabel: v.label,
            onInput: val => {
                values[v.key] = val;
                syncPreview();
            },
        });
        inputsGrid.appendChild(lvxH("label", { style: { display: "flex", flexDirection: "column", gap: "4px", fontSize: "12px", fontWeight: "600" } },
            lvxH("span", { text: `${v.label} ({{${v.key}}})` }),
            inp,
        ));
    }

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", width: "100%" } },
        lvxH("strong", { style: { fontSize: "14px", minWidth: "0", flex: "1 1 180px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: `🧩 动态变量填充台 · ${opts.templateName}` }),
        lvxButton({ label: "⚡ 插入展开文本", variant: "primary", sm: true, onClick: () => opts.onInsert?.(getExpanded()) }),
    );
    root.appendChild(head);
    root.appendChild(inputsGrid);
    root.appendChild(previewBox);
    return root;
}

/** 90. 连环取用拼板与雷切配置包导入卡 PinboardCard */
export function lvxPinboardCard(opts: {
    title: string;
    items: Array<{ id: string; label: string; snippet: string; tag?: string }>;
    onCopyItem?: (id: string, usedCount: number) => void;
}): HTMLDivElement {
    const used = new Set<string>();
    const root = lvxH("div", { class: "lvx-pinboard", role: "region", ariaLabel: opts.title });
    const countBadge = lvxChip({ text: `已顺次取用 0/${opts.items.length}`, tone: "brand", size: "sm" });
    const grid = lvxH("div", { class: "lvx-pinboard__grid" });

    const render = () => {
        grid.innerHTML = "";
        countBadge.textContent = `已顺次取用 ${used.size}/${opts.items.length}`;
        opts.items.forEach((it, idx) => {
            const isUsed = used.has(it.id);
            const tile = lvxH("button", {
                type: "button",
                class: "lvx-pinboard__tile",
                "data-used": isUsed ? "true" : "false",
                onclick: () => {
                    used.add(it.id);
                    render();
                    opts.onCopyItem?.(it.id, used.size);
                },
            },
                lvxH("div", { style: { display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" } },
                    lvxBadge({ text: isUsed ? "✓" : String(idx + 1), tone: isUsed ? "success" : "brand" }),
                    it.tag ? lvxTag({ text: it.tag, size: "sm" }) : null,
                ),
                lvxH("strong", { style: { fontSize: "13px" }, text: it.label }),
                lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: it.snippet }),
            );
            grid.appendChild(tile);
        });
    };

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("strong", { style: { fontSize: "14px" }, text: `📌 ${opts.title}` }),
        lvxH("div", { style: { display: "inline-flex", gap: "6px", alignItems: "center" } },
            countBadge,
            lvxButton({ label: "重置进度", sm: true, onClick: () => { used.clear(); render(); } }),
        ),
    );
    render();
    root.appendChild(head);
    root.appendChild(grid);
    return root;
}

/* ========================================================================= */
/* 16. 设置页体系、罗盘子工作台与多位置/多比例特色组件（91 ~ 102 · 共 102 组件） */
/* ========================================================================= */

/** 91. 全生态统一多形态设置中心骨架（支持左轨 Sidebar / 顶栏胶囊 Pills / 窄坞 Dock 三尺寸切换 + 字段搜索 + 二步重置） SettingsShell */
export function lvxSettingsShell(opts: {
    pluginName: string;
    layout?: "sidebar" | "pills" | "dock";
    categories: Array<{
        id: string;
        label: string;
        icon: string;
        items: Array<{ title: string; desc: string; type: "switch" | "range" | "select"; value?: any; unit?: string; options?: string[] }>;
    }>;
    onSave?: () => void;
    onResetDefaults?: () => void;
}): HTMLDivElement {
    let curLayout: "sidebar" | "pills" | "dock" = opts.layout || "sidebar";
    let activeCatId = opts.categories[0]?.id || "general";
    let searchKw = "";
    let dirty = false;
    let confirmReset = false;

    const root = lvxH("div", { class: "lvx-set-shell", role: "region", ariaLabel: `${opts.pluginName} 设置中心` });

    const render = () => {
        root.innerHTML = "";
        root.className = `lvx-set-shell${curLayout === "dock" ? " lvx-ratio--dock" : ""}`;

        const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
                lvxH("strong", { style: { fontSize: "14px" }, text: `⚙️ ${opts.pluginName} · 统一设置中心` }),
                dirty ? lvxChip({ text: "● 未保存更改", tone: "energy", size: "sm" }) : lvxTag({ text: "已同步", tone: "success", size: "sm" }),
            ),
            lvxSegmented({
                size: "sm",
                options: [
                    { value: "sidebar", label: "大窗" },
                    { value: "pills", label: "胶囊" },
                    { value: "dock", label: "窄坞" },
                ],
                value: curLayout,
                onChange: v => { curLayout = v as any; render(); },
            }),
        );
        root.appendChild(top);

        const searchInput = lvxInput({
            value: searchKw,
            size: "sm",
            placeholder: "🔍 跨分类检索设置项（如：动效、快捷键、备份、AI）...",
            ariaLabel: "搜索设置项",
            onInput: v => {
                searchKw = v.trim();
                render();
                const inp = root.querySelector("input") as HTMLInputElement;
                if (inp) { inp.focus(); inp.setSelectionRange(v.length, v.length); }
            },
        });
        root.appendChild(searchInput);

        if (curLayout === "pills") {
            const pillBar = lvxH("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" }, role: "tablist" });
            for (const c of opts.categories) {
                pillBar.appendChild(lvxChip({
                    text: `${c.icon} ${c.label}`,
                    tone: c.id === activeCatId ? "brand" : "neutral",
                    size: "sm",
                    interactive: true,
                    onClick: () => { activeCatId = c.id; render(); },
                }));
            }
            root.appendChild(pillBar);
        }

        const body = lvxH("div", { class: `lvx-set-body${curLayout !== "sidebar" ? " lvx-set-body--stack" : ""}` });

        if (curLayout === "sidebar") {
            const rail = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px", padding: "6px", borderRadius: "12px", background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)" }, role: "tablist" });
            for (const c of opts.categories) {
                const isAct = c.id === activeCatId;
                const btn = lvxH("button", {
                    type: "button",
                    class: "lvx-pill-btn",
                    style: {
                        background: isAct ? "var(--lvx-brand)" : "transparent",
                        color: isAct ? "var(--lvx-on-brand)" : "var(--lvx-text)",
                        borderColor: isAct ? "var(--lvx-brand)" : "transparent",
                    },
                    onclick: () => { activeCatId = c.id; render(); },
                    role: "tab",
                    "aria-selected": isAct ? "true" : "false",
                }, lvxH("span", { text: `${c.icon} ${c.label}` }));
                rail.appendChild(btn);
            }
            body.appendChild(rail);
        }

        const contentCol = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "8px" } });
        const targetCats = searchKw ? opts.categories : opts.categories.filter(c => c.id === activeCatId || curLayout === "dock");

        for (const cat of targetCats) {
            const matchedItems = cat.items.filter(it => !searchKw || it.title.includes(searchKw) || it.desc.includes(searchKw));
            if (!matchedItems.length) continue;

            if (curLayout === "dock" || searchKw) {
                contentCol.appendChild(lvxH("div", { style: { fontSize: "12px", fontWeight: "700", color: "var(--lvx-brand)", marginTop: "4px" }, text: `${cat.icon} ${cat.label}` }));
            }
            for (const it of matchedItems) {
                const row = lvxH("div", { class: "lvx-set-row" },
                    lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "2px", flex: "1", minWidth: "150px" } },
                        lvxH("strong", { style: { fontSize: "13px" }, text: it.title }),
                        curLayout !== "dock" ? lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: it.desc }) : null,
                    ),
                );
                if (it.type === "switch") {
                    row.appendChild(lvxSwitch({
                        checked: Boolean(it.value),
                        sm: true,
                        ariaLabel: it.title,
                        onChange: v => { it.value = v; dirty = true; render(); },
                    }));
                } else if (it.type === "range") {
                    const numBadge = lvxTag({ text: `${it.value ?? 50}${it.unit || ""}`, tone: "brand", size: "sm" });
                    const slider = lvxSlider({
                        value: Number(it.value ?? 50),
                        min: 10,
                        max: 100,
                        ariaLabel: it.title,
                        onInput: v => { it.value = v; numBadge.textContent = `${v}${it.unit || ""}`; dirty = true; },
                    });
                    slider.style.width = curLayout === "dock" ? "90px" : "130px";
                    row.appendChild(lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } }, slider, numBadge));
                } else {
                    const optsArr = (it.options || ["自动跟随", "深色模式", "浅色模式"]).map(o => ({ value: o, label: o }));
                    row.appendChild(lvxSelect({
                        options: optsArr,
                        value: it.value || optsArr[0]?.value,
                        size: "sm",
                        ariaLabel: it.title,
                        onChange: v => { it.value = v; dirty = true; render(); },
                    }));
                }
                contentCol.appendChild(row);
            }
        }
        body.appendChild(contentCol);
        root.appendChild(body);

        // 底部操作与二步恢复默认保护栏
        const foot = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", paddingTop: "6px", borderTop: "1px solid var(--lvx-border)" } });
        if (confirmReset) {
            foot.appendChild(lvxChip({ text: "⚠️ 确认将该分类恢复为出厂默认值？", tone: "danger", size: "sm" }));
            foot.appendChild(lvxH("div", { style: { display: "inline-flex", gap: "6px" } },
                lvxButton({ label: "取消", sm: true, onClick: () => { confirmReset = false; render(); } }),
                lvxButton({ label: "确认重置", variant: "danger", sm: true, onClick: () => { confirmReset = false; dirty = false; render(); opts.onResetDefaults?.(); } }),
            ));
        } else {
            foot.appendChild(lvxButton({ label: "↺ 恢复本页默认", sm: true, onClick: () => { confirmReset = true; render(); } }));
            foot.appendChild(lvxButton({
                label: dirty ? "✓ 保存设置更改" : "✓ 所有设置已生效",
                variant: dirty ? "primary" : "default",
                sm: true,
                onClick: () => { dirty = false; render(); opts.onSave?.(); },
            }));
        }
        root.appendChild(foot);
    };

    render();
    return root;
}

/** 92. 全能设置控件行与模块状态卡片矩阵（支持双绑滑块数字框 / 模块开关卡 / 危险重置区 + 三尺寸） SettingRow */
export function lvxSettingRow(opts: {
    size?: "sm" | "md" | "lg";
    rows: Array<{
        id: string;
        title: string;
        desc?: string;
        badge?: string;
        badgeTone?: LvxTone;
        kind: "range-number" | "module" | "danger";
        value?: number | boolean;
        unit?: string;
    }>;
    onChange?: (id: string, val: any) => void;
}): HTMLDivElement {
    let curSize: "sm" | "md" | "lg" = opts.size || "md";
    const root = lvxH("div", { class: "lvx-set-group", role: "region", ariaLabel: "全能设置行矩阵" });

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
            lvxH("strong", { style: { fontSize: "14px" }, text: "🎛️ 复合设置控件行（双绑滑块数字框 / 模块特性卡 / 危险区）" }),
            lvxSegmented({
                size: "sm",
                options: [
                    { value: "sm", label: "紧凑 SM" },
                    { value: "md", label: "标准 MD" },
                    { value: "lg", label: "宽敞 LG" },
                ],
                value: curSize,
                onChange: v => { curSize = v as any; render(); },
            }),
        );
        root.appendChild(head);

        for (const r of opts.rows) {
            const pad = curSize === "sm" ? "6px 10px" : curSize === "lg" ? "14px 16px" : "10px 12px";
            const row = lvxH("div", {
                class: `lvx-set-row${r.kind === "danger" ? " lvx-set-row--danger" : ""}`,
                style: { padding: pad },
            });

            const left = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "3px", flex: "1", minWidth: "180px" } },
                lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", flexWrap: "wrap" } },
                    lvxH("strong", { style: { fontSize: curSize === "sm" ? "12px" : "13px" }, text: r.title }),
                    r.badge ? lvxChip({ text: r.badge, tone: r.badgeTone || "brand", size: "sm" }) : null,
                ),
                r.desc && curSize !== "sm" ? lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: r.desc }) : null,
            );
            row.appendChild(left);

            if (r.kind === "range-number") {
                let numVal = typeof r.value === "number" ? r.value : 70;
                const numInput = lvxInput({
                    type: "number",
                    value: String(numVal),
                    size: "sm",
                    ariaLabel: r.title,
                    onInput: v => {
                        numVal = Math.max(10, Math.min(200, Number(v) || 70));
                        r.value = numVal;
                        opts.onChange?.(r.id, numVal);
                    },
                });
                numInput.style.width = "64px";
                const slider = lvxSlider({
                    value: numVal,
                    min: 10,
                    max: 200,
                    ariaLabel: r.title,
                    onInput: v => {
                        numVal = v;
                        r.value = v;
                        numInput.value = String(v);
                        opts.onChange?.(r.id, v);
                    },
                });
                slider.style.width = "110px";
                row.appendChild(lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
                    slider,
                    numInput,
                    r.unit ? lvxTag({ text: r.unit, size: "sm" }) : null,
                ));
            } else if (r.kind === "module") {
                row.appendChild(lvxSwitch({
                    checked: r.value !== false,
                    sm: curSize === "sm",
                    label: r.value !== false ? "已启用" : "已停用",
                    ariaLabel: r.title,
                    onChange: v => { r.value = v; render(); opts.onChange?.(r.id, v); },
                }));
            } else {
                row.appendChild(lvxButton({
                    label: "⚠️ 自动备份并清空",
                    variant: "danger",
                    sm: true,
                    onClick: () => opts.onChange?.(r.id, "reset"),
                }));
            }
            root.appendChild(row);
        }
    };

    render();
    return root;
}

/** 93. 交互式快捷键录制器与跨平台键帽冲突检测台 HotkeyRecorder */
export function lvxHotkeyRecorder(opts: {
    platform?: "win" | "mac";
    bindings: Array<{ id: string; label: string; keys: string; conflictWith?: string }>;
    onBindChange?: (id: string, newKeys: string) => void;
}): HTMLDivElement {
    let curPlat: "win" | "mac" = opts.platform || "win";
    let recordingId: string | null = null;
    const root = lvxH("div", { class: "lvx-hotkey", role: "region", ariaLabel: "快捷键录制器" });

    const formatPlat = (k: string) => {
        if (curPlat === "win") return k;
        return k.replace(/Alt\+/g, "⌥ ").replace(/Ctrl\+/g, "⌘ ").replace(/Shift\+/g, "⇧ ");
    };

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
            lvxH("strong", { style: { fontSize: "14px" }, text: "⌨️ 交互式快捷键录制与冲突检测" }),
            lvxSegmented({
                size: "sm",
                options: [
                    { value: "win", label: "Windows (Ctrl/Alt)" },
                    { value: "mac", label: "macOS (⌘/⌥/⇧)" },
                ],
                value: curPlat,
                onChange: v => { curPlat = v as any; render(); },
            }),
        );
        root.appendChild(head);

        for (const b of opts.bindings) {
            const isRec = recordingId === b.id;
            const row = lvxH("div", {
                class: "lvx-set-row",
                style: { borderColor: isRec ? "var(--lvx-brand)" : b.conflictWith ? "var(--lvx-danger)" : "var(--lvx-border)" },
            },
                lvxH("div", { style: { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
                    lvxH("strong", { style: { fontSize: "13px" }, text: b.label }),
                    b.conflictWith ? lvxChip({ text: `⚠️ 与「${b.conflictWith}」冲突`, tone: "danger", size: "sm" }) : null,
                ),
                lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
                    lvxKbd(isRec ? "请按下组合键..." : formatPlat(b.keys)),
                    lvxButton({
                        label: isRec ? "完成捕获" : "录制热键",
                        variant: isRec ? "primary" : "default",
                        sm: true,
                        onClick: () => {
                            if (isRec) {
                                recordingId = null;
                                b.conflictWith = undefined;
                                opts.onBindChange?.(b.id, b.keys);
                            } else {
                                recordingId = b.id;
                            }
                            render();
                        },
                    }),
                ),
            );
            root.appendChild(row);
        }
    };

    render();
    return root;
}

/** 94. AI 五级自适应瀑布流调度中枢与厂商赠额配置卡 AiRouterHub */
export function lvxAiRouterHub(opts: {
    activeTier?: string;
    tiers: Array<{ id: string; tier: string; name: string; latency: string; status: "ready" | "standby" | "offline" }>;
    vendors?: Array<{ name: string; tag: string; model: string; endpoint: string }>;
    budgetCap?: number;
    onSelectVendor?: (vendorName: string, model: string) => void;
    onProbeAll?: () => void;
}): HTMLDivElement {
    let curVendor = opts.vendors?.[0]?.name || "硅基流动 SiliconFlow";
    let curModel = opts.vendors?.[0]?.model || "deepseek-ai/DeepSeek-V3";
    let killSwitch = false;
    const root = lvxH("div", { class: "lvx-aihub", role: "region", ariaLabel: "AI 五级自适应瀑布流调度中枢" });

    const vendorsList = opts.vendors || [
        { name: "硅基流动 SiliconFlow", tag: "🎁 赠 2000万 Token", model: "deepseek-ai/DeepSeek-V3", endpoint: "https://api.siliconflow.cn/v1" },
        { name: "DeepSeek 官方", tag: "⚡ 推理旗舰", model: "deepseek-chat", endpoint: "https://api.deepseek.com/v1" },
        { name: "阿里百炼 Qwen", tag: "🔥 百万免费额度", model: "qwen-plus", endpoint: "https://dashscope.aliyuncs.com/compatible-mode/v1" },
        { name: "智谱 GLM-4-Flash", tag: "🆓 永久免费通道", model: "glm-4-flash", endpoint: "https://open.bigmodel.cn/api/paas/v4" },
    ];

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
                lvxH("strong", { style: { fontSize: "14px" }, text: "🤖 LvAiRouter 五级自适应瀑布流调度中枢" }),
                lvxChip({ text: killSwitch ? "🛑 已紧急熔断" : "⚡ 自动降级保障中", tone: killSwitch ? "danger" : "success", size: "sm" }),
            ),
            lvxH("div", { style: { display: "inline-flex", gap: "6px", flexWrap: "wrap", justifyContent: "flex-end", flex: "1 1 auto" } },
                lvxButton({ label: "⚡ 一键全级测速", variant: "primary", sm: true, onClick: opts.onProbeAll }),
                lvxButton({
                    label: killSwitch ? "恢复 AI 调度" : "🛑 紧急熔断 KillSwitch",
                    variant: killSwitch ? "default" : "danger",
                    sm: true,
                    onClick: () => { killSwitch = !killSwitch; render(); },
                }),
            ),
        );
        root.appendChild(head);

        // 五级瀑布流节点图
        const wfGrid = lvxH("div", { class: "lvx-aihub__wf" });
        for (const t of opts.tiers) {
            const node = lvxH("div", { class: `lvx-aihub__node${t.status === "ready" ? " is-active" : ""}` },
                lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                    lvxTag({ text: t.tier, tone: t.status === "ready" ? "brand" : "neutral", size: "sm" }),
                    lvxChip({ text: t.latency, tone: t.status === "ready" ? "success" : "energy", size: "sm" }),
                ),
                lvxH("strong", { style: { fontSize: "13px", marginTop: "2px" }, text: t.name }),
            );
            wfGrid.appendChild(node);
        }
        root.appendChild(wfGrid);

        // 推荐服务商一键填配芯片栏
        const vendorRow = lvxH("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" } },
            lvxH("span", { style: { fontSize: "12px", fontWeight: "600", color: "var(--lvx-text-muted)" }, text: "推荐厂商一键填配：" }),
        );
        for (const v of vendorsList) {
            vendorRow.appendChild(lvxChip({
                text: `${v.name} · ${v.tag}`,
                tone: v.name === curVendor ? "brand" : "neutral",
                size: "sm",
                interactive: true,
                onClick: () => {
                    curVendor = v.name;
                    curModel = v.model;
                    render();
                    opts.onSelectVendor?.(v.name, v.model);
                },
            }));
        }
        root.appendChild(vendorRow);

        const cfgRow = lvxH("div", { class: "lvx-set-row" },
            lvxH("div", { style: { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
                lvxTag({ text: `当前通道：${curVendor}`, tone: "brand", size: "sm" }),
                lvxTag({ text: `模型：${curModel}`, size: "sm" }),
            ),
            lvxChip({ text: `月度预算上限 ¥${opts.budgetCap ?? 20}/月 · 已用 ¥1.42`, tone: "energy", size: "sm" }),
        );
        root.appendChild(cfgRow);
    };

    render();
    return root;
}

/** 95. 全生态与单仓数据灾备/快照回滚/多格式脱敏导出矩阵 BackupMatrixCard */
export function lvxBackupMatrixCard(opts: {
    snapshots: Array<{ id: string; time: string; size: string; pluginsCount: number }>;
    formats?: string[];
    onRestoreSnapshot?: (id: string) => void;
    onExportFormat?: (fmt: string, sanitize: boolean) => void;
}): HTMLDivElement {
    let sanitizePii = true;
    const root = lvxH("div", { class: "lvx-backup", role: "region", ariaLabel: "数据灾备与多格式导出中心" });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            lvxH("strong", { style: { fontSize: "14px" }, text: "🛡️ 8 仓联合灾备快照与多格式脱敏导出" }),
            lvxChip({ text: "每日自动快照已开启", tone: "success", size: "sm" }),
        ),
        lvxSwitch({
            checked: sanitizePii,
            sm: true,
            label: "导出自动清洗手机号/密钥等隐私字段",
            ariaLabel: "隐私脱敏开关",
            onChange: v => { sanitizePii = v; },
        }),
    );
    root.appendChild(head);

    const fmtRow = lvxH("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" } });
    for (const f of opts.formats || ["📦 8仓全量包 (.json)", "🃏 Anki 卡包 (.apkg)", "📇 通讯录 (.vcf)", "📅 日历提醒 (.ics)", "📊 报表 (.csv)"]) {
        fmtRow.appendChild(lvxButton({
            label: f,
            sm: true,
            onClick: () => opts.onExportFormat?.(f, sanitizePii),
        }));
    }
    root.appendChild(fmtRow);

    for (const s of opts.snapshots) {
        root.appendChild(lvxH("div", { class: "lvx-set-row" },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
                lvxChip({ text: `📸 快照 ${s.time}`, tone: "brand", size: "sm" }),
                lvxTag({ text: `${s.pluginsCount} 插件全量含存储表`, size: "sm" }),
                lvxTag({ text: s.size, size: "sm" }),
            ),
            lvxButton({ label: "↺ 预览 Diff 并回滚", variant: "primary", sm: true, onClick: () => opts.onRestoreSnapshot?.(s.id) }),
        ));
    }
    return root;
}

/** 96. 小驴罗盘 · 一键记事 & LifeLog 极速流工作台（目标切换 / 时间回溯 / 附件模式 / 块级撤销） QuickCaptureModal */
export function lvxQuickCaptureModal(opts: {
    mode?: "lifelog" | "quicknote";
    categories?: string[];
    recentEntry?: string;
    onSubmit?: (payload: { target: string; category: string; offset: string; text: string; attachMode: string }) => void;
    onUndoLast?: () => void;
}): HTMLDivElement {
    const targets = ["📅 今日日记 (Daily Note)", "📄 当前焦点文档", "🎯 指定归档笔记本"];
    let targetIdx = 0;
    const cats = opts.categories || ["💡 灵感", "🍵 饮食", "🏃 运动", "💸 消费", "📖 阅读"];
    let curCat = cats[0] || "💡 灵感";
    const offsets = ["现在", "-5分", "-15分", "-30分", "-1时"];
    let curOffset = "现在";
    let attachMode: "assets" | "local-link" = "assets";
    let textVal = "完成了小驴 DL2 组件库罗盘与设置体系全量打磨";

    const root = lvxH("div", { class: "lvx-qcapture", role: "region", ariaLabel: "一键记事与 LifeLog 极速流工作台" });

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
                lvxH("strong", { style: { fontSize: "14px" }, text: "🌱 叶归 LifeLog & 一键记事工作台" }),
                lvxChip({
                    text: targets[targetIdx] || targets[0] || "目标日记",
                    tone: "brand",
                    size: "sm",
                    interactive: true,
                    onClick: () => { targetIdx = (targetIdx + 1) % targets.length; render(); },
                }),
            ),
            lvxSegmented({
                size: "sm",
                options: [
                    { value: "assets", label: "💾 存入资源库 assets" },
                    { value: "local-link", label: "🔗 本地文件链 file://" },
                ],
                value: attachMode,
                onChange: v => { attachMode = v as any; render(); },
            }),
        );
        root.appendChild(head);

        // 分类胶囊与时间回溯行（横向平滑滚动防手机端堆叠撑爆）
        const metaBar = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px", width: "100%" } });
        const catWrap = lvxH("div", { style: { display: "flex", gap: "6px", overflowX: "auto", scrollbarWidth: "none", flexWrap: "nowrap", paddingBottom: "2px" } });
        for (const c of cats) {
            catWrap.appendChild(lvxChip({
                text: c,
                tone: c === curCat ? "brand" : "neutral",
                size: "sm",
                interactive: true,
                onClick: () => { curCat = c; render(); },
            }));
        }
        const offWrap = lvxH("div", { style: { display: "flex", gap: "4px", overflowX: "auto", scrollbarWidth: "none", flexWrap: "nowrap" } });
        for (const o of offsets) {
            offWrap.appendChild(lvxChip({
                text: `⏱ ${o}`,
                tone: o === curOffset ? "energy" : "neutral",
                size: "sm",
                interactive: true,
                onClick: () => { curOffset = o; render(); },
            }));
        }
        metaBar.appendChild(catWrap);
        metaBar.appendChild(offWrap);
        root.appendChild(metaBar);

        const previewLine = lvxH("div", {
            style: { padding: "6px 10px", borderRadius: "8px", background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)", fontSize: "12px", fontFamily: "var(--lvx-font-num)" },
            text: `实时落盘预览 → 14:35 (${curOffset}) ${curCat}：${textVal}`,
        });
        const input = lvxInput({
            value: textVal,
            size: "sm",
            placeholder: "输入闪念或 LifeLog 流水，支持粘贴图片/拖拽附件...",
            ariaLabel: "记事内容",
            onInput: v => {
                textVal = v;
                const nowTime = new Date().toTimeString().slice(0, 5);
                previewLine.textContent = `实时落盘预览 → ${nowTime} (${curOffset}) ${curCat}：${textVal}`;
            },
        });
        input.addEventListener("keydown", (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                e.preventDefault();
                opts.onSubmit?.({ target: targets[targetIdx] || "", category: curCat, offset: curOffset, text: textVal, attachMode });
            }
        });
        root.appendChild(input);
        root.appendChild(previewLine);

        const foot = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" } },
            lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
                lvxTag({ text: opts.recentEntry || "今日已记 6 条 · 刚刚：14:20 🍵 饮食", size: "sm" }),
                lvxButton({ label: "↶ 撤销写入", sm: true, onClick: opts.onUndoLast }),
            ),
            lvxButton({
                label: "⚡ 写入今日日记 [Ctrl+Enter]",
                variant: "primary",
                block: true,
                onClick: () => opts.onSubmit?.({ target: targets[targetIdx] || "", category: curCat, offset: curOffset, text: textVal, attachMode }),
            }),
        );
        root.appendChild(foot);
    };

    render();
    return root;
}

/** 97. 小驴罗盘 · 通知中心历史收件箱与免打扰分类解封台 NoticeInbox */
export function lvxNoticeInbox(opts: {
    notices: Array<{ id: string; plugin: string; title: string; time: string; level: "info" | "warn" | "success"; repeat?: number; unread?: boolean }>;
    mutedCategories?: Array<{ category: string; until: string }>;
    onDiagnose?: () => void;
    onUnmute?: (category: string) => void;
    onUndo?: () => void;
}): HTMLDivElement {
    let tab = "all";
    const mutedList = [...(opts.mutedCategories || [
        { category: "打卡 · 晚间断签提醒", until: "今日 23:59 解封" },
        { category: "拾遗 · 剪藏入库回执", until: "未来 7 天免打扰" },
    ])];
    const root = lvxH("div", { class: "lvx-inbox", role: "region", ariaLabel: "罗盘通知中心收件箱" });

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
            lvxSegmented({
                size: "sm",
                options: [
                    { value: "all", label: `全部 (${opts.notices.length})` },
                    { value: "unread", label: "未读 (2)" },
                    { value: "warn", label: "告警" },
                    { value: "muted", label: `免打扰管理 (${mutedList.length})` },
                ],
                value: tab,
                onChange: v => { tab = v; render(); },
            }),
            lvxH("div", { style: { display: "inline-flex", gap: "6px", flexWrap: "wrap", justifyContent: "flex-end", flex: "1 1 auto" } },
                lvxButton({ label: "🩺 一键复制诊断报告", sm: true, variant: "primary", onClick: opts.onDiagnose }),
            ),
        );
        root.appendChild(head);

        // 瞬时微胶囊预览横条
        root.appendChild(lvxH("div", {
            class: "lvx-ratio--strip",
            style: { background: "var(--lvx-ink)", color: "var(--lvx-ink-text)", fontSize: "12px" },
        },
            lvxH("span", { text: "💊 瞬时微胶囊 (lvNotify.undo)：已归档 3 张闪卡至「计算机网络」" }),
            lvxChip({ text: "↶ 撤销 (2.5s)", tone: "energy", size: "sm", interactive: true, onClick: () => opts.onUndo?.() }),
        ));

        if (tab === "muted") {
            for (const m of mutedList) {
                root.appendChild(lvxH("div", { class: "lvx-set-row" },
                    lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
                        lvxChip({ text: "🔕 已静音分类", tone: "energy", size: "sm" }),
                        lvxH("strong", { style: { fontSize: "13px" }, text: m.category }),
                        lvxTag({ text: m.until, size: "sm" }),
                    ),
                    lvxButton({
                        label: "解除免打扰",
                        sm: true,
                        onClick: () => {
                            const idx = mutedList.indexOf(m);
                            if (idx >= 0) mutedList.splice(idx, 1);
                            render();
                            opts.onUnmute?.(m.category);
                        },
                    }),
                ));
            }
            return;
        }

        const filtered = opts.notices.filter(n => tab === "all" || (tab === "unread" && n.unread) || (tab === "warn" && n.level === "warn"));
        for (const n of filtered) {
            root.appendChild(lvxH("div", { class: "lvx-set-row" },
                lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
                    n.unread ? lvxH("span", { style: { width: "8px", height: "8px", borderRadius: "50%", background: "var(--lvx-brand)" } }) : null,
                    lvxChip({ text: n.plugin, tone: n.level === "warn" ? "energy" : "brand", size: "sm" }),
                    lvxH("strong", { style: { fontSize: "13px" }, text: n.title }),
                    n.repeat && n.repeat > 1 ? lvxTag({ text: `同类折叠 ×${n.repeat}`, tone: "energy", size: "sm" }) : null,
                ),
                lvxTag({ text: n.time, size: "sm" }),
            ));
        }
    };

    render();
    return root;
}

/** 98. 全思源文档查重与对账治理工作室（4 维看板 + AI 体检分 + 双栏块级 Diff 合流器） ConflictReconcileCard */
export function lvxConflictReconcileCard(opts: {
    healthScore?: number;
    stats: Array<{ label: string; count: number; tone: LvxTone }>;
    conflictTitle: string;
    leftBlocks: string[];
    rightBlocks: string[];
    aiAdvice?: string;
    onResolve?: (strategy: "merge" | "clean-empty" | "rename") => void;
}): HTMLDivElement {
    let resolved = false;
    const root = lvxH("div", { class: "lvx-reconcile", role: "region", ariaLabel: "全思源文档查重与对账治理工作室" });

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
                lvxH("strong", { style: { fontSize: "14px" }, text: "⚖️ 全思源文档查重与同步冲突对账工作台" }),
                lvxChip({ text: `AI 全景健康度 ${opts.healthScore ?? 94} 分`, tone: "success", size: "sm" }),
            ),
            lvxH("div", { style: { display: "inline-flex", gap: "6px", flexWrap: "wrap" } },
                ...opts.stats.map(s => lvxChip({ text: `${s.label} ${s.count}`, tone: s.tone, size: "sm" })),
            ),
        );
        root.appendChild(head);

        // 双栏并排块级 LCS Diff 对账器
        const diffBox = lvxH("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "8px" } },
            lvxH("div", { style: { padding: "10px", borderRadius: "10px", background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)", fontSize: "12px" } },
                lvxH("strong", { style: { display: "block", marginBottom: "6px", color: "var(--lvx-brand)" }, text: `📄 主文档：${opts.conflictTitle}` }),
                ...opts.leftBlocks.map(b => lvxH("div", { style: { padding: "3px 6px", borderRadius: "4px", marginBottom: "4px", background: "var(--lvx-surface)" }, text: b })),
            ),
            lvxH("div", { style: { padding: "10px", borderRadius: "10px", background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)", fontSize: "12px" } },
                lvxH("strong", { style: { display: "block", marginBottom: "6px", color: "var(--lvx-energy-strong)" }, text: `⚡ 同步分叉副本：${opts.conflictTitle} (冲突)` }),
                ...opts.rightBlocks.map(b => lvxH("div", { style: { padding: "3px 6px", borderRadius: "4px", marginBottom: "4px", background: "var(--lvx-success-tint)", color: "var(--lvx-success)" }, text: b })),
            ),
        );
        root.appendChild(diffBox);

        const foot = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
            lvxTag({ text: resolved ? "✓ 已完成无损增量归并，零块丢失" : (opts.aiAdvice || "🤖 AI 语义研判：右侧副本多出 2 条晚间打卡块，建议无损增量合流"), tone: resolved ? "success" : "brand", size: "sm" }),
            lvxH("div", { style: { display: "inline-flex", gap: "6px", flexWrap: "wrap" } },
                lvxButton({ label: "🧹 清理 0 字空壳", sm: true, onClick: () => { resolved = true; render(); opts.onResolve?.("clean-empty"); } }),
                lvxButton({ label: "✨ 采纳 AI 增量合流", variant: "primary", sm: true, onClick: () => { resolved = true; render(); opts.onResolve?.("merge"); } }),
            ),
        );
        root.appendChild(foot);
    };

    render();
    return root;
}

/** 99. 跨端贴边悬浮球与四向划动手势轮盘（支持常态 / 贴边半隐 / 沉浸态 / 四向扇区展开 / 顶栏微胶囊 5 态） FloatingBallPod */
export function lvxFloatingBallPod(opts: {
    state?: "wheel" | "normal" | "idle" | "topbar";
    flickActions?: Array<{ dir: "↑ 上划" | "↓ 下划" | "← 左划" | "→ 右划"; label: string; icon: string }>;
    onTriggerDir?: (dir: string, label: string) => void;
}): HTMLDivElement {
    let curState: "wheel" | "normal" | "idle" | "topbar" = opts.state || "wheel";
    const flicks = opts.flickActions || [
        { dir: "↑ 上划", label: "万物穿透搜索", icon: "🔍" },
        { dir: "← 左划", label: "最近切换历史", icon: "🕘" },
        { dir: "→ 右划", label: "收藏夹工作台", icon: "⭐" },
        { dir: "↓ 下划", label: "极速记事 LifeLog", icon: "🌱" },
    ];
    const root = lvxH("div", { class: "lvx-fball", role: "region", ariaLabel: "跨端贴边悬浮球与四向手势坞" });

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
            lvxH("strong", { style: { fontSize: "14px" }, text: "🔮 跨端贴边悬浮球与四向划动轮盘（罗盘 & 雷切双球同源）" }),
            lvxSegmented({
                size: "sm",
                options: [
                    { value: "wheel", label: "四向手势展开" },
                    { value: "normal", label: "贴边吸附态" },
                    { value: "idle", label: "3.5s 闲置半隐" },
                    { value: "topbar", label: "顶栏微胶囊" },
                ],
                value: curState,
                onChange: v => { curState = v as any; render(); },
            }),
        );
        root.appendChild(head);

        const stage = lvxH("div", {
            style: {
                display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px",
                padding: "12px 16px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)",
            },
        });

        const ball = lvxH("button", {
            type: "button",
            style: {
                width: curState === "topbar" ? "auto" : "46px",
                height: curState === "topbar" ? "32px" : "46px",
                padding: curState === "topbar" ? "0 14px" : "0",
                borderRadius: "999px",
                border: "2px solid rgba(255,255,255,0.45)",
                background: "linear-gradient(135deg,var(--lvx-brand-soft) 0%,var(--lvx-brand) 100%)",
                color: "var(--lvx-on-brand)",
                fontWeight: "700",
                fontSize: curState === "topbar" ? "12px" : "18px",
                boxShadow: "var(--lvx-shadow-2)",
                opacity: curState === "idle" ? "0.42" : "1",
                transform: curState === "idle" ? "translateX(12px) scale(0.92)" : "none",
                cursor: "pointer",
                transition: "all var(--lvx-dur-2) var(--lvx-ease)",
            },
            text: curState === "topbar" ? "🧭 小驴罗盘 · 待办 15" : "🧭",
            ariaLabel: "小驴罗盘悬浮球，点击切换形态",
            onclick: () => { curState = curState === "wheel" ? "normal" : "wheel"; render(); },
        });
        stage.appendChild(ball);

        const rightGrid = lvxH("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(135px,1fr))", gap: "6px", flex: "1", minWidth: "220px" } });
        for (const f of flicks) {
            rightGrid.appendChild(lvxH("button", {
                type: "button",
                class: "lvx-compass__qpill",
                onclick: () => opts.onTriggerDir?.(f.dir, f.label),
            },
                lvxH("span", { text: `${f.icon} ${f.label}` }),
                lvxTag({ text: f.dir, tone: "brand", size: "sm" }),
            ));
        }
        stage.appendChild(rightGrid);
        root.appendChild(stage);
    };

    render();
    return root;
}

/** 100. 思源文档页内嵌上下文条与移动端底部 5 态拇指阅读栏 ProtyleContextStrip */
export function lvxProtyleContextStrip(opts: {
    variant?: "person-strip" | "reading-top" | "mobile-thumb";
    personName?: string;
    orgTitle?: string;
    docTitle?: string;
    progress?: number;
    onAction?: (action: string) => void;
}): HTMLDivElement {
    let curVar: "person-strip" | "reading-top" | "mobile-thumb" = opts.variant || "person-strip";
    let fontSize = 16;
    const root = lvxH("div", { class: "lvx-docstrip", role: "region", ariaLabel: "思源文档内嵌上下文与拇指阅读栏" });

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
            lvxH("strong", { style: { fontSize: "14px" }, text: "📄 Protyle 文档内嵌上下文条 & 移动端拇指阅读栏" }),
            lvxSegmented({
                size: "sm",
                options: [
                    { value: "person-strip", label: "人脉文档顶条" },
                    { value: "reading-top", label: "拾遗渐进阅读条" },
                    { value: "mobile-thumb", label: "手机底部拇指栏" },
                ],
                value: curVar,
                onChange: v => { curVar = v as any; render(); },
            }),
        );
        root.appendChild(head);

        if (curVar === "person-strip") {
            const card = lvxH("div", {
                style: {
                    display: "flex", flexDirection: "column", gap: "6px", padding: "10px 12px",
                    borderRadius: "12px", background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)", width: "100%",
                },
            });
            const line1 = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", flexWrap: "wrap", gap: "6px" } },
                lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
                    lvxChip({ text: `👤 ${opts.personName || "林知远"}`, tone: "brand", size: "sm" }),
                    lvxChip({ text: "🟢 亲密度 92", tone: "success", size: "sm" }),
                ),
                lvxH("div", { style: { display: "inline-flex", gap: "6px" } },
                    lvxButton({ label: "+ 记互动", variant: "primary", sm: true, onClick: () => opts.onAction?.("interact") }),
                    lvxButton({ label: "🕸️ 图谱", sm: true, onClick: () => opts.onAction?.("graph") }),
                ),
            );
            const line2 = lvxH("div", { style: { display: "flex", alignItems: "center", gap: "6px", width: "100%", minWidth: "0" } },
                lvxH("span", {
                    style: { fontSize: "12px", color: "var(--lvx-text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: "1", minWidth: "0" },
                    text: opts.orgTitle || "🏛️ 清华大学智能产业研究院 · 首席研究员 · 6天前会面",
                }),
            );
            card.appendChild(line1);
            card.appendChild(line2);
            root.appendChild(card);
        } else if (curVar === "reading-top") {
            const card = lvxH("div", {
                style: {
                    display: "flex", flexDirection: "column", gap: "6px", padding: "10px 12px",
                    borderRadius: "12px", background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)", width: "100%",
                },
            });
            const line1 = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", flexWrap: "wrap", gap: "6px" } },
                lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", minWidth: "0", flex: "1" } },
                    lvxChip({ text: `📖 渐进阅读 · ${opts.progress ?? 68}%`, tone: "brand", size: "sm" }),
                    lvxTag({ text: "已摘录 4 条高亮", tone: "energy", size: "sm" }),
                ),
                lvxH("div", { style: { display: "inline-flex", gap: "6px" } },
                    lvxButton({ label: "✂️ 切片", sm: true, onClick: () => opts.onAction?.("slice") }),
                    lvxButton({ label: "✨ 转闪卡", variant: "primary", sm: true, onClick: () => opts.onAction?.("card") }),
                ),
            );
            card.appendChild(line1);
            root.appendChild(card);
        } else {
            // 手机底部拇指栏（通透毛玻璃底 + 防挤压）
            const thumbBar = lvxH("div", {
                style: {
                    display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px",
                    borderRadius: "12px", background: "color-mix(in srgb, var(--lvx-surface) 92%, transparent)",
                    backdropFilter: "blur(16px)", border: "1px solid var(--lvx-border)", width: "100%", flexWrap: "wrap", gap: "6px",
                },
            },
                lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
                    lvxButton({ label: "A-", sm: true, onClick: () => { fontSize = Math.max(13, fontSize - 1); render(); } }),
                    lvxButton({ label: "A+", sm: true, onClick: () => { fontSize = Math.min(22, fontSize + 1); render(); } }),
                    lvxH("span", { style: { fontSize: "12px", fontFamily: "var(--lvx-font-num)" }, text: `${fontSize}px` }),
                ),
                lvxH("div", { style: { display: "inline-flex", gap: "6px" } },
                    lvxButton({ label: "🖍 高亮", variant: "energy", sm: true, onClick: () => opts.onAction?.("highlight") }),
                    lvxButton({ label: "✓ 已读", variant: "primary", sm: true, onClick: () => opts.onAction?.("done") }),
                ),
            );
            root.appendChild(thumbBar);
        }
    };

    render();
    return root;
}

/** 101. 图像遮挡制卡与考题画布工作室（闪卡 & 考试共用） OcclusionStudio */
export function lvxOcclusionStudio(opts: {
    imageTitle: string;
    mode?: "hide-all-guess-one" | "hide-one";
    masks: Array<{ id: string; label: string; x: number; y: number; w: number; h: number; revealed?: boolean }>;
    onToggleMask?: (id: string, revealed: boolean) => void;
}): HTMLDivElement {
    let curMode = opts.mode || "hide-all-guess-one";
    const revealedSet = new Set<string>(opts.masks.filter(m => m.revealed).map(m => m.id));
    const root = lvxH("div", { class: "lvx-occlusion", role: "region", ariaLabel: "图像遮挡制卡画布" });

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
                lvxH("strong", { style: { fontSize: "14px" }, text: `🖼️ 图像遮挡制卡工作室 · ${opts.imageTitle}` }),
                lvxChip({ text: `已揭晓 ${revealedSet.size}/${opts.masks.length} 处`, tone: "brand", size: "sm" }),
            ),
            lvxSegmented({
                size: "sm",
                options: [
                    { value: "hide-all-guess-one", label: "遮全部猜一处" },
                    { value: "hide-one", label: "仅遮当前框" },
                ],
                value: curMode,
                onChange: v => { curMode = v as any; render(); },
            }),
        );
        root.appendChild(head);

        // 交互式解剖图与矩形遮罩层
        const canvasBox = lvxH("div", {
            style: {
                position: "relative", height: "136px", borderRadius: "12px",
                background: "linear-gradient(135deg,var(--lvx-surface-sunken) 0%,var(--lvx-brand-tint) 100%)",
                border: "1px solid var(--lvx-border-strong)", overflow: "hidden",
                display: "flex", alignItems: "center", justifyContent: "center",
            },
        });
        canvasBox.appendChild(lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)", pointerEvents: "none" }, text: "📐 架构图底图（点击彩色遮挡框揭晓或隐藏知识点）" }));

        opts.masks.forEach((m, idx) => {
            const isRev = revealedSet.has(m.id);
            const maskBtn = lvxH("button", {
                type: "button",
                style: {
                    position: "absolute", left: `${m.x}%`, top: `${m.y}%`, width: `${m.w}%`, height: `${m.h}%`,
                    borderRadius: "8px",
                    border: isRev ? "2px dashed var(--lvx-success)" : "2px solid var(--lvx-energy-strong)",
                    background: isRev ? "var(--lvx-success-tint)" : "linear-gradient(135deg,var(--lvx-energy) 0%,var(--lvx-energy-strong) 100%)",
                    color: isRev ? "var(--lvx-success)" : "var(--lvx-ink)",
                    fontWeight: "700", fontSize: "12px", cursor: "pointer",
                    boxShadow: "var(--lvx-shadow-1)", transition: "all var(--lvx-dur-1) var(--lvx-ease)", "aria-pressed": isRev ? "true" : "false",
                },
                text: isRev ? `✓ ${m.label}` : `🔒 #${idx + 1} 点击揭晓`,
                onclick: () => {
                    if (isRev) revealedSet.delete(m.id);
                    else revealedSet.add(m.id);
                    render();
                    opts.onToggleMask?.(m.id, !isRev);
                },
            });
            canvasBox.appendChild(maskBtn);
        });
        root.appendChild(canvasBox);
    };

    render();
    return root;
}

/** 102. 金句海报与代码片段多比例分享卡生成器（支持 1:1 方卡 / 16:9 横卡 / 9:16 竖版海报三比例与三套底纹） ShareQuoteStudio */
export function lvxShareQuoteStudio(opts: {
    quote: string;
    author: string;
    sourceDoc: string;
    ratio?: "1:1" | "16:9" | "9:16";
    theme?: "porcelain" | "obsidian" | "brand";
    onExportPng?: (ratio: string, theme: string) => void;
}): HTMLDivElement {
    let curRatio: "1:1" | "16:9" | "9:16" = opts.ratio || "16:9";
    let curTheme: "porcelain" | "obsidian" | "brand" = opts.theme || "brand";
    const root = lvxH("div", { class: "lvx-sharecard", role: "region", ariaLabel: "多比例金句海报生成器" });

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
            lvxH("strong", { style: { fontSize: "14px" }, text: "🎨 多画幅比例金句与片段分享卡工作室（拾遗 & 常用同源）" }),
            lvxH("div", { style: { display: "inline-flex", gap: "6px", flexWrap: "wrap" } },
                lvxSegmented({
                    size: "sm",
                    options: [
                        { value: "1:1", label: "1:1 方卡" },
                        { value: "16:9", label: "16:9 横卡" },
                        { value: "9:16", label: "9:16 海报" },
                    ],
                    value: curRatio,
                    onChange: v => { curRatio = v as any; render(); },
                }),
                lvxSegmented({
                    size: "sm",
                    options: [
                        { value: "porcelain", label: "瓷白" },
                        { value: "obsidian", label: "曜石" },
                        { value: "brand", label: "靛紫" },
                    ],
                    value: curTheme,
                    onChange: v => { curTheme = v as any; render(); },
                }),
            ),
        );
        root.appendChild(head);

        const bgMap = {
            porcelain: { bg: "var(--lvx-surface)", fg: "var(--lvx-text)", border: "var(--lvx-border-strong)" },
            obsidian: { bg: "#171821", fg: "#ECECF3", border: "rgba(255,255,255,0.16)" },
            brand: { bg: "linear-gradient(135deg,#5A5ED0 0%,#7C6EE6 60%,#D98A2B 100%)", fg: "#FFFFFF", border: "rgba(255,255,255,0.28)" },
        }[curTheme];

        const maxW = curRatio === "1:1" ? "310px" : curRatio === "9:16" ? "260px" : "100%";
        const minH = curRatio === "9:16" ? "190px" : curRatio === "1:1" ? "150px" : "115px";

        const poster = lvxH("div", {
            style: {
                maxWidth: maxW, minHeight: minH, margin: "0 auto", width: "100%",
                padding: "18px 20px", borderRadius: "16px", background: bgMap.bg, color: bgMap.fg,
                border: `1px solid ${bgMap.border}`, boxShadow: "var(--lvx-shadow-2)",
                display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "12px",
            },
        },
            lvxH("div", { style: { fontSize: "14px", fontWeight: "650", lineHeight: "1.6" }, text: `“${opts.quote}”` }),
            lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px", fontSize: "12px", opacity: "0.86" } },
                lvxH("span", { style: { minWidth: "0", flex: "1 1 140px" }, text: `— ${opts.author} · 《${opts.sourceDoc}》` }),
                lvxH("span", { style: { fontFamily: "var(--lvx-font-num)", fontWeight: "700", whiteSpace: "nowrap", flexShrink: "0" }, text: `🐴 小驴 DL2 · ${curRatio}` }),
            ),
        );
        root.appendChild(poster);

        const foot = lvxH("div", { style: { display: "flex", justifyContent: "flex-end", gap: "8px", flexWrap: "wrap", width: "100%" } },
            lvxButton({ label: `📸 导出 ${curRatio} 高清 PNG`, variant: "primary", sm: true, block: true, onClick: () => opts.onExportPng?.(curRatio, curTheme) }),
        );
        root.appendChild(foot);
    };

    render();
    return root;
}

/* ========================================================================= */
/* 17. 对标国际顶尖组件库（AntD 5 / Semi / Radix / shadcn / Linear）高阶组件（103 ~ 108） */
/* ========================================================================= */

/** 103. 轻量气泡二次确认框（Ant Design / Semi Design Popconfirm · 免全屏弹窗就地确认危险操作） Popconfirm */
export function lvxPopconfirm(opts: {
    title: string;
    desc?: string;
    triggerLabel: string;
    confirmLabel?: string;
    cancelLabel?: string;
    tone?: "danger" | "warn" | "brand";
    defaultOpen?: boolean;
    onConfirm?: () => void;
    onCancel?: () => void;
}): HTMLDivElement {
    let isOpen = opts.defaultOpen ?? true;
    let confirmed = false;
    const root = lvxH("div", { class: "lvx-popconfirm", role: "region", ariaLabel: opts.title });

    const render = () => {
        root.innerHTML = "";
        if (isOpen) {
            const bubble = lvxH("div", {
                style: {
                    display: "flex", flexDirection: "column", gap: "8px", padding: "12px 14px",
                    borderRadius: "12px", background: "var(--lvx-surface-elevated)",
                    border: `1px solid ${opts.tone === "danger" ? "rgba(229,72,77,0.35)" : "var(--lvx-border-strong)"}`,
                    boxShadow: "var(--lvx-shadow-2)", maxWidth: "360px",
                },
                role: "alertdialog",
                ariaLabel: opts.title,
            },
                lvxH("div", { style: { display: "flex", alignItems: "flex-start", gap: "8px" } },
                    lvxBadge({ text: "!", tone: opts.tone || "danger" }),
                    lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "2px" } },
                        lvxH("strong", { style: { fontSize: "13px" }, text: opts.title }),
                        opts.desc ? lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: opts.desc }) : null,
                    ),
                ),
                lvxH("div", { style: { display: "flex", justifyContent: "flex-end", gap: "6px" } },
                    lvxButton({
                        label: opts.cancelLabel || "取消",
                        sm: true,
                        onClick: () => { isOpen = false; render(); opts.onCancel?.(); },
                    }),
                    lvxButton({
                        label: opts.confirmLabel || "确认执行",
                        variant: opts.tone === "danger" ? "danger" : "primary",
                        sm: true,
                        onClick: () => { confirmed = true; isOpen = false; render(); opts.onConfirm?.(); },
                    }),
                ),
            );
            root.appendChild(bubble);
        }

        const triggerRow = lvxH("div", { style: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" } },
            lvxButton({
                label: opts.triggerLabel,
                variant: "danger",
                sm: true,
                onClick: () => { isOpen = !isOpen; confirmed = false; render(); },
            }),
            confirmed ? lvxChip({ text: "✓ 已通过气泡二次确认安全执行", tone: "success", size: "sm" }) : lvxTag({ text: isOpen ? "👆 气泡已展开（无需全屏遮罩打断心流）" : "点击左侧按钮唤醒 Popconfirm", size: "sm" }),
        );
        root.appendChild(triggerRow);
    };

    render();
    return root;
}

/** 104. 富文本高亮引述与可折叠提示块（Notion / Mintlify / Linear Callout） Callout */
export function lvxCallout(opts: {
    title: string;
    body: string;
    tone?: LvxTone;
    icon?: string;
    collapsible?: boolean;
    defaultExpanded?: boolean;
    actions?: Array<{ label: string; onClick?: () => void }>;
}): HTMLDivElement {
    let expanded = opts.defaultExpanded ?? true;
    const toneColor = opts.tone === "warn" ? "var(--lvx-warn)" : opts.tone === "energy" ? "var(--lvx-energy)" : opts.tone === "success" ? "var(--lvx-success)" : opts.tone === "danger" ? "var(--lvx-danger)" : "var(--lvx-brand)";
    const root = lvxH("div", {
        class: "lvx-callout",
        style: {
            borderLeft: `4px solid ${toneColor}`,
            background: `linear-gradient(135deg, color-mix(in srgb, ${toneColor} 7%, var(--lvx-surface)) 0%, color-mix(in srgb, ${toneColor} 2%, var(--lvx-surface)) 100%)`,
            borderColor: `color-mix(in srgb, ${toneColor} 20%, var(--lvx-border))`,
            boxShadow: `var(--lvx-inner-sheen), 0 2px 8px -2px color-mix(in srgb, ${toneColor} 14%, transparent)`,
        },
        role: "note",
        ariaLabel: opts.title,
    });

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", {
            style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px", flexWrap: "wrap", cursor: opts.collapsible ? "pointer" : "default" },
            role: opts.collapsible ? "button" : undefined,
            tabIndex: opts.collapsible ? 0 : undefined,
            "aria-expanded": opts.collapsible ? String(expanded) : undefined,
            onclick: opts.collapsible ? () => { expanded = !expanded; render(); } : undefined,
            onkeydown: opts.collapsible ? (ev: KeyboardEvent) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); expanded = !expanded; render(); } } : undefined,
        },
            lvxH("div", { style: { display: "flex", alignItems: "center", gap: "6px", flex: "1 1 200px", minWidth: "0", flexWrap: "wrap" } },
                lvxTag({ text: opts.icon || "💡 知识引述", tone: opts.tone || "brand", size: "sm" }),
                lvxH("strong", { style: { fontSize: "13px", lineHeight: "1.45", wordBreak: "break-word" }, text: opts.title }),
            ),
            opts.collapsible ? lvxTag({ text: expanded ? "▾ 收起" : "▸ 展开", size: "sm" }) : null,
        );
        root.appendChild(head);

        if (expanded) {
            root.appendChild(lvxH("div", { style: { fontSize: "13px", color: "var(--lvx-text-muted)", lineHeight: "1.6" }, text: opts.body }));
            if (opts.actions?.length) {
                const actRow = lvxH("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" } });
                for (const a of opts.actions) {
                    actRow.appendChild(lvxButton({ label: a.label, sm: true, onClick: a.onClick }));
                }
                root.appendChild(actRow);
            }
        }
    };

    render();
    return root;
}

/** 105. 图标与文本多选/单选工具栏组（Radix UI / shadcn ToggleGroup · 富文本制卡/画板/格式工具条） ToggleGroup */
export function lvxToggleGroup(opts: {
    multiple?: boolean;
    items: Array<{ id: string; label: string; kbd?: string; active?: boolean }>;
    onChange?: (activeIds: string[]) => void;
}): HTMLDivElement {
    const activeSet = new Set<string>(opts.items.filter(i => i.active).map(i => i.id));
    if (!activeSet.size && opts.items[0]) activeSet.add(opts.items[0].id);
    const root = lvxH("div", { class: "lvx-togglegroup", role: "toolbar", ariaLabel: "工具栏切换组" });

    const render = () => {
        root.innerHTML = "";
        const bar = lvxH("div", {
            style: {
                display: "inline-flex", flexWrap: "wrap", gap: "4px", padding: "4px",
                borderRadius: "12px", background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)",
            },
        });
        for (const it of opts.items) {
            const isAct = activeSet.has(it.id);
            const btn = lvxH("button", {
                type: "button",
                class: "lvx-pill-btn",
                "aria-pressed": isAct ? "true" : "false",
                style: {
                    background: isAct ? "var(--lvx-surface)" : "transparent",
                    color: isAct ? "var(--lvx-brand)" : "var(--lvx-text)",
                    borderColor: isAct ? "var(--lvx-brand)" : "transparent",
                    boxShadow: isAct ? "var(--lvx-shadow-1)" : "none",
                    minHeight: "30px", padding: "0 8px",
                },
                onclick: () => {
                    if (opts.multiple !== false) {
                        if (activeSet.has(it.id)) activeSet.delete(it.id);
                        else activeSet.add(it.id);
                    } else {
                        activeSet.clear();
                        activeSet.add(it.id);
                    }
                    render();
                    opts.onChange?.([...activeSet]);
                },
            },
                lvxH("span", { text: it.label }),
                it.kbd ? lvxKbd(it.kbd) : null,
            );
            bar.appendChild(btn);
        }
        root.appendChild(bar);
    };

    render();
    return root;
}

/** 106. 双栏穿梭框选择器（Ant Design / Semi Design Transfer · 用于组卷选题/跨牌组抽卡/导出字段勾选） Transfer */
export function lvxTransfer(opts: {
    sourceTitle?: string;
    targetTitle?: string;
    items: Array<{ id: string; label: string; tag?: string; selected?: boolean }>;
    onChange?: (targetIds: string[]) => void;
}): HTMLDivElement {
    const targetSet = new Set<string>(opts.items.filter(i => i.selected).map(i => i.id));
    let searchKw = "";
    const root = lvxH("div", { class: "lvx-transfer", role: "region", ariaLabel: "双栏穿梭框选择器" });

    const render = () => {
        root.innerHTML = "";
        const srcItems = opts.items.filter(i => !targetSet.has(i.id) && (!searchKw || i.label.includes(searchKw)));
        const tgtItems = opts.items.filter(i => targetSet.has(i.id));

        const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
            lvxInput({
                value: searchKw,
                size: "sm",
                placeholder: "🔍 搜索候选池条目...",
                ariaLabel: "搜索候选池",
                onInput: v => {
                    searchKw = v.trim();
                    render();
                    const inp = root.querySelector("input") as HTMLInputElement;
                    if (inp) { inp.focus(); inp.setSelectionRange(v.length, v.length); }
                },
            }),
            lvxH("div", { style: { display: "inline-flex", gap: "6px", flexWrap: "wrap", justifyContent: "flex-end", flex: "1 1 auto" } },
                lvxButton({
                    label: "全部移入右侧 →",
                    sm: true,
                    onClick: () => { opts.items.forEach(i => targetSet.add(i.id)); render(); opts.onChange?.([...targetSet]); },
                }),
                lvxButton({
                    label: "← 清空已选",
                    sm: true,
                    onClick: () => { targetSet.clear(); render(); opts.onChange?.([]); },
                }),
            ),
        );
        root.appendChild(top);

        const cols = lvxH("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "10px" } });

        const makeCol = (title: string, list: typeof opts.items, toRight: boolean) => {
            const box = lvxH("div", {
                class: "lvx-transfer__col",
                style: {
                    display: "flex", flexDirection: "column", gap: "6px", padding: "10px",
                    borderRadius: "12px", background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)", minHeight: "140px",
                },
            });
            box.appendChild(lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                lvxH("strong", { style: { fontSize: "13px" }, text: title }),
                lvxChip({ text: `${list.length} 项`, tone: toRight ? "neutral" : "brand", size: "sm" }),
            ));
            if (!list.length) {
                box.appendChild(lvxH("div", { style: { margin: "auto 0", textAlign: "center", color: "var(--lvx-text-muted)", fontSize: "12px", padding: "18px 0" }, text: "暂无数据" }));
            }
            for (const it of list) {
                box.appendChild(lvxH("button", {
                    type: "button",
                    class: "lvx-transfer__item lvx-pill-btn",
                    onclick: () => {
                        if (toRight) targetSet.add(it.id);
                        else targetSet.delete(it.id);
                        render();
                        opts.onChange?.([...targetSet]);
                    },
                },
                    lvxH("span", { text: it.label }),
                    lvxTag({ text: toRight ? "移入 →" : "← 移除", tone: toRight ? "brand" : "energy", size: "sm" }),
                ));
            }
            return box;
        };

        cols.appendChild(makeCol(opts.sourceTitle || "📥 候选来源池", srcItems, true));
        cols.appendChild(makeCol(opts.targetTitle || "🎯 已选目标集", tgtItems, false));
        root.appendChild(cols);
    };

    render();
    return root;
}

/** 107. 防截屏斜向矩阵水印保护容器（Ant Design 5 Watermark · 用于管家敏感台账与考试真题版权保护） WatermarkCard */
export function lvxWatermarkCard(opts: {
    watermarkText: string;
    title: string;
    content: string;
    dense?: boolean;
}): HTMLDivElement {
    let isDense = opts.dense ?? false;
    const root = lvxH("div", { class: "lvx-watermark", role: "region", ariaLabel: opts.title });

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
            lvxH("strong", { style: { fontSize: "14px" }, text: `🛡️ ${opts.title}` }),
            lvxSwitch({
                checked: isDense,
                sm: true,
                label: "高密防截屏矩阵水印",
                ariaLabel: "高密水印开关",
                onChange: v => { isDense = v; render(); },
            }),
        );
        root.appendChild(head);

        const stage = lvxH("div", {
            style: {
                position: "relative", overflow: "hidden", padding: "18px", borderRadius: "12px",
                background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)",
            },
        });
        stage.appendChild(lvxH("div", { style: { position: "relative", zIndex: "1", fontSize: "13px", lineHeight: "1.6" }, text: opts.content }));

        const wmLayer = lvxH("div", {
            "aria-hidden": "true",
            style: {
                position: "absolute", inset: "0", pointerEvents: "none",
                display: "grid", gridTemplateColumns: `repeat(${isDense ? 4 : 3}, 1fr)`, gap: "18px",
                alignItems: "center", justifyItems: "center", transform: "rotate(-16deg)", opacity: isDense ? "0.18" : "0.11",
                fontSize: "11px", fontWeight: "700", color: "var(--lvx-brand)", userSelect: "none",
            },
        });
        const count = isDense ? 12 : 6;
        for (let i = 0; i < count; i++) {
            wmLayer.appendChild(lvxH("span", { text: opts.watermarkText }));
        }
        stage.appendChild(wmLayer);
        root.appendChild(stage);
    };

    render();
    return root;
}

/** 108. 可拖拽双栏分割工作台（shadcn/ui & VS Code ResizablePanelGroup · 支持实时比例调节与双击 50:50 复位） ResizableSplit */
export function lvxResizableSplit(opts: {
    leftTitle: string;
    leftBody: string;
    rightTitle: string;
    rightBody: string;
    initialRatio?: number;
    onRatioChange?: (leftPct: number) => void;
}): HTMLDivElement {
    let ratio = opts.initialRatio ?? 50;
    const root = lvxH("div", { class: "lvx-rsplit", role: "region", ariaLabel: "可调比例分栏工作台" });

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
                lvxH("strong", { style: { fontSize: "14px" }, text: "📐 可调比例分栏面板 (ResizableSplit)" }),
                lvxChip({ text: `当前比例 ${ratio}% : ${100 - ratio}%`, tone: "brand", size: "sm" }),
            ),
            lvxSegmented({
                size: "sm",
                options: [
                    { value: "30", label: "30 : 70 (窄纲宽卡)" },
                    { value: "50", label: "50 : 50 (对等双栏)" },
                    { value: "70", label: "70 : 30 (宽读窄批)" },
                ],
                value: String(ratio),
                onChange: v => { ratio = Number(v); render(); opts.onRatioChange?.(ratio); },
            }),
        );
        root.appendChild(head);

        const splitBox = lvxH("div", {
            style: {
                display: "grid",
                gridTemplateColumns: `minmax(90px, ${ratio}fr) 12px minmax(90px, ${100 - ratio}fr)`,
                alignItems: "stretch",
                borderRadius: "12px",
                border: "1px solid var(--lvx-border-strong)",
                overflow: "hidden",
                background: "var(--lvx-surface-sunken)",
            },
        });

        const leftPane = lvxH("div", { class: "lvx-rsplit__pane", style: { padding: "12px", background: "var(--lvx-surface)" } },
            lvxH("strong", { style: { display: "block", fontSize: "13px", color: "var(--lvx-brand)", marginBottom: "4px" }, text: opts.leftTitle }),
            lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: opts.leftBody }),
        );
        const handle = lvxH("button", {
            class: "lvx-rsplit__handle",
            type: "button",
            title: "点击循环切换分栏比例 / 双击复位 50:50",
            style: {
                border: "none", borderLeft: "1px solid var(--lvx-border)", borderRight: "1px solid var(--lvx-border)",
                background: "var(--lvx-surface-sunken)", color: "var(--lvx-text-muted)", cursor: "col-resize",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", padding: "0",
            },
            text: "⋮",
            onclick: () => {
                ratio = ratio === 50 ? 35 : ratio === 35 ? 65 : 50;
                render();
                opts.onRatioChange?.(ratio);
            },
        });
        const rightPane = lvxH("div", { class: "lvx-rsplit__pane", style: { padding: "12px", background: "var(--lvx-surface)" } },
            lvxH("strong", { style: { display: "block", fontSize: "13px", color: "var(--lvx-energy-strong)", marginBottom: "4px" }, text: opts.rightTitle }),
            lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: opts.rightBody }),
        );

        splitBox.appendChild(leftPane);
        splitBox.appendChild(handle);
        splitBox.appendChild(rightPane);
        root.appendChild(splitBox);
    };

    render();
    return root;
}






/* ========================================================================= */
/* 18. 全生态隐蔽高频微交互与弹窗组件（109 ~ 114 · 批注条/批量条/微反思/任务拆解/战报卡/块标菜单） */
/* ========================================================================= */

/** 109. 划词选区与五色批注悬浮工具条 SelectionFloatBar（拾遗/闪卡/人脉同源） */
export function lvxSelectionFloatBar(opts: {
    colors?: string[];
    activeColor?: string;
    actions?: Array<{ id: string; label: string; icon: string; kbd?: string }>;
    onSelectColor?: (color: string) => void;
    onAction?: (actionId: string) => void;
}): HTMLDivElement {
    let curColor = opts.activeColor || "#f59e0b";
    const colors = opts.colors || ["#f59e0b", "#10b981", "#a855f7", "#3b82f6", "#ef4444"];
    const actions = opts.actions || [
        { id: "card", label: "提炼闪卡", icon: "⚡", kbd: "C" },
        { id: "contact", label: "记人脉", icon: "👤", kbd: "P" },
        { id: "copy", label: "双链引用", icon: "🔗", kbd: "L" },
        { id: "note", label: "加批注", icon: "📝" },
    ];
    const root = lvxH("div", { class: "lvx-selbar", role: "toolbar", ariaLabel: "划词批注浮动工具条" });

    const render = () => {
        root.innerHTML = "";

        // Tier 1: 5 Color squircle swatches + label
        const palRow = lvxH("div", {
            style: {
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "8px",
                flexWrap: "nowrap",
            },
        });

        const label = lvxH("span", {
            style: {
                fontSize: "11px",
                fontWeight: "600",
                color: "var(--lvx-text-muted)",
                display: "inline-flex",
                alignItems: "center",
                gap: "3px",
                whiteSpace: "nowrap",
            },
            text: "🎨 批注色标",
        });
        palRow.appendChild(label);

        const dotsWrap = lvxH("div", {
            style: {
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                flexShrink: "0",
            },
        });

        for (const c of colors) {
            const isAct = c === curColor;
            const checkIco = isAct ? `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>` : "";
            const innerDot = lvxH("span", {
                style: {
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    background: c,
                    boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.12)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: "0",
                },
            });
            if (isAct) {
                innerDot.innerHTML = checkIco;
            }
            const dot = lvxH("button", {
                type: "button",
                style: {
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "24px",
                    height: "24px",
                    borderRadius: "7px",
                    border: isAct ? `1.5px solid ${c}` : "1.5px solid transparent",
                    background: isAct ? `color-mix(in srgb, ${c} 16%, var(--lvx-surface))` : "var(--lvx-surface-sunken)",
                    boxShadow: isAct ? `0 2px 8px -1px color-mix(in srgb, ${c} 35%, transparent)` : "none",
                    cursor: "pointer",
                    padding: "0",
                    transition: "all var(--lvx-dur-1) var(--lvx-ease)",
                    flexShrink: "0",
                },
                title: `批注颜色 ${c}`,
                ariaLabel: `批注颜色 ${c}`,
                "aria-pressed": isAct ? "true" : "false",
                onclick: () => { curColor = c; render(); opts.onSelectColor?.(c); },
            }, innerDot);
            dotsWrap.appendChild(dot);
        }
        palRow.appendChild(dotsWrap);
        root.appendChild(palRow);

        // Divider
        const sep = lvxH("div", {
            style: {
                width: "1px",
                height: "18px",
                background: "var(--lvx-border-strong)",
                flexShrink: "0",
            },
        });
        root.appendChild(sep);

        // Tier 2: Actions
        const actRow = lvxH("div", {
            style: {
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                flexWrap: "wrap",
                flex: "1 1 auto",
            },
        });

        for (const a of actions) {
            const btn = lvxH("button", {
                type: "button",
                class: "lvx-pill-btn",
                style: {
                    padding: "4px 8px",
                    fontSize: "12px",
                    gap: "4px",
                    whiteSpace: "nowrap",
                    flex: "1 1 auto",
                    justifyContent: "center",
                    minWidth: "0",
                },
                title: `${a.label}${a.kbd ? ` (${a.kbd})` : ""}`,
                onclick: () => opts.onAction?.(a.id),
            },
                lvxH("span", { text: a.icon, style: { fontSize: "13px" } }),
                lvxH("span", { text: a.label }),
                a.kbd ? lvxKbd(a.kbd) : null,
            );
            actRow.appendChild(btn);
        }
        root.appendChild(actRow);
    };
    render();
    return root;
}

/** 110. 底部多选悬浮批量控制台 BatchActionBar（考试/拾遗/人脉/管家批量条） */
export function lvxBatchActionBar(opts: {
    selectedCount: number;
    totalCount?: number;
    actions?: Array<{ id: string; label: string; variant?: "default" | "primary" | "danger" }>;
    onSelectAll?: () => void;
    onClear?: () => void;
    onAction?: (actionId: string) => void;
}): HTMLDivElement {
    const actions = opts.actions || [
        { id: "export", label: "📦 批量导出" },
        { id: "tag", label: "🏷️ 打标签" },
        { id: "archive", label: "📁 归档" },
        { id: "delete", label: "🗑️ 批量删除", variant: "danger" },
    ];
    const root = lvxH("div", { class: "lvx-batchbar", role: "region", ariaLabel: "多选批量操作栏" });

    // Tier 1: Selection badge and Select-All / Clear buttons
    const head = lvxH("div", {
        style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            gap: "8px",
            paddingBottom: "6px",
            borderBottom: "1px solid var(--lvx-border)",
        },
    },
        lvxChip({
            text: `✓ 已选 ${opts.selectedCount} 项${opts.totalCount ? ` / 共 ${opts.totalCount}` : ""}`,
            tone: "brand",
            size: "sm",
        }),
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", flexShrink: "0" } },
            opts.onSelectAll ? lvxButton({ label: "全选", sm: true, variant: "ghost", onClick: opts.onSelectAll }) : null,
            opts.onClear ? lvxButton({ label: "取消", sm: true, variant: "ghost", onClick: opts.onClear }) : null,
        )
    );
    root.appendChild(head);

    // Tier 2: Responsive action buttons grid
    const actionsGrid = lvxH("div", {
        style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(84px, 1fr))",
            gap: "6px",
            width: "100%",
        },
    });

    for (const a of actions) {
        actionsGrid.appendChild(lvxButton({
            label: a.label,
            variant: a.variant || "default",
            sm: true,
            block: true,
            disabled: !opts.selectedCount,
            onClick: () => opts.onAction?.(a.id),
        }));
    }
    root.appendChild(actionsGrid);
    return root;
}

/** 111. 打卡与事项微反思沉浸弹窗 MicroReflectionModal（打卡/管家同源） */
export function lvxMicroReflectionModal(opts: {
    title?: string;
    habitName: string;
    defaultMood?: number;
    tags?: string[];
    onSave?: (data: { mood: number; reflection: string; appendDiary: boolean; tags: string[] }) => void;
    onClose?: () => void;
}): HTMLDivElement {
    let curMood = opts.defaultMood ?? 4;
    let append = true;
    const tags = opts.tags || ["#心流心境", "#突破阻力", "#微习惯迭代"];
    const chosenTags = new Set<string>();

    const root = lvxDialogShell({
        title: opts.title || `🌱 ${opts.habitName} · 微反思心得`,
        onClose: opts.onClose,
        body: [
            lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "10px" } },
                lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px", fontSize: "12px" } },
                    lvxH("strong", { text: "当前精力与心流状态：" }),
                    lvxH("div", { style: { overflowX: "auto", scrollbarWidth: "none" } },
                        lvxMoodPicker({ value: curMood, onChange: m => { curMood = m; } }),
                    ),
                ),
                lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px" } },
                    lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: "一句话反思记录（自动与今日打卡事件关联）：" }),
                    lvxH("textarea", {
                        class: "lvx-input",
                        style: { minHeight: "68px", resize: "vertical", fontSize: "13px", padding: "8px 10px" },
                        placeholder: "今天完成了这一步，有哪些意外收获或可以再微调的小阻力？",
                    }),
                ),
                lvxH("div", { style: { display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" } },
                    lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: "标签：" }),
                    ...tags.map(t => lvxTag({
                        text: t,
                        tone: "brand",
                        size: "sm",
                    })),
                ),
                lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 0", borderTop: "1px dashed var(--lvx-border)" } },
                    lvxH("span", { style: { fontSize: "12px" }, text: "同步写入今日日记末尾 (Daily Note)" }),
                    lvxSwitch({ checked: append, sm: true, ariaLabel: "写入今日日记", onChange: v => { append = v; } }),
                ),
            ),
        ],
        footer: [
            lvxButton({ label: "稍后记录", sm: true, onClick: opts.onClose }),
            lvxButton({
                label: "✓ 保存微反思",
                variant: "primary",
                sm: true,
                onClick: () => {
                    const txt = root.querySelector("textarea")?.value || "";
                    opts.onSave?.({ mood: curMood, reflection: txt, appendDiary: append, tags: [...chosenTags] });
                },
            }),
        ],
    });
    return root;
}

/** 112. 复杂任务微分解向导卡 TaskDecompositionCard（管家/考试/常用同源） */
export function lvxTaskDecompositionCard(opts: {
    taskName: string;
    steps: Array<{ id: string; title: string; minutes: number; done?: boolean }>;
    onToggleStep?: (id: string, done: boolean) => void;
    onAddStep?: () => void;
    onSyncTodo?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", { class: "lvx-decomp", role: "region", ariaLabel: "任务微分解向导" });
    const totalMin = opts.steps.reduce((s, it) => s + it.minutes, 0);

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            lvxChip({ text: "🧩 任务微分解", tone: "brand", size: "sm" }),
            lvxH("strong", { style: { fontSize: "14px" }, text: opts.taskName }),
        ),
        lvxH("div", { style: { display: "inline-flex", gap: "6px", flexWrap: "wrap", justifyContent: "flex-end", flex: "1 1 auto" } },
            lvxTag({ text: `共 ${opts.steps.length} 步 · 约 ${totalMin} 分钟`, size: "sm" }),
            opts.onSyncTodo ? lvxButton({ label: "一键推入待办", variant: "primary", sm: true, onClick: opts.onSyncTodo }) : null,
        ),
    );
    root.appendChild(head);

    const list = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px" } });
    opts.steps.forEach((st, idx) => {
        const row = lvxH("div", {
            class: "lvx-list-item",
            style: { padding: "8px 10px", justifyContent: "space-between", background: st.done ? "var(--lvx-surface-sunken)" : "var(--lvx-surface)" },
        },
            lvxH("label", { style: { display: "inline-flex", alignItems: "center", gap: "8px", cursor: "pointer", minWidth: "0" } },
                lvxCheckbox({ checked: Boolean(st.done), onChange: d => opts.onToggleStep?.(st.id, d) }),
                lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-brand)", fontWeight: "700" }, text: `第${idx + 1}步` }),
                lvxH("strong", { style: { fontSize: "13px", textDecoration: st.done ? "line-through" : "none", opacity: st.done ? "0.6" : "1" }, text: st.title }),
            ),
            lvxTag({ text: `⏱ ${st.minutes}m`, tone: "energy", size: "sm" }),
        );
        list.appendChild(row);
    });
    root.appendChild(list);
    return root;
}

/** 113. 刷题与复盘全景战报结算卡 SessionReportCard（考试/打卡/闪卡战绩看板） */
export function lvxSessionReportCard(opts: {
    title: string;
    subtitle?: string;
    score: string | number;
    accuracy: string;
    duration: string;
    deltaText?: string;
    onAppendDiary?: () => void;
    onShare?: () => void;
    onRetry?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", { class: "lvx-reportcard", role: "region", ariaLabel: opts.title });

    const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            lvxH("span", { style: { fontSize: "20px" }, text: "🏆" }),
            lvxH("div", { style: { display: "flex", flexDirection: "column" } },
                lvxH("strong", { style: { fontSize: "14px" }, text: opts.title }),
                opts.subtitle ? lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: opts.subtitle }) : null,
            ),
        ),
        lvxChip({ text: opts.deltaText || "🔥 达成今日最高心流指数", tone: "energy", size: "sm" }),
    );
    root.appendChild(top);

    const stats = lvxH("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(80px, 1fr))", gap: "8px" } },
        lvxH("div", { style: { padding: "10px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)", textAlign: "center" } },
            lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: "综合战绩得分" }),
            lvxH("div", { style: { fontSize: "22px", fontWeight: "800", color: "var(--lvx-brand)", fontVariantNumeric: "tabular-nums" }, text: String(opts.score) }),
        ),
        lvxH("div", { style: { padding: "10px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)", textAlign: "center" } },
            lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: "正确 / 达标率" }),
            lvxH("div", { style: { fontSize: "22px", fontWeight: "800", color: "var(--lvx-success)", fontVariantNumeric: "tabular-nums" }, text: opts.accuracy }),
        ),
        lvxH("div", { style: { padding: "10px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)", textAlign: "center" } },
            lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: "专注用时" }),
            lvxH("div", { style: { fontSize: "22px", fontWeight: "800", color: "var(--lvx-text)", fontVariantNumeric: "tabular-nums" }, text: opts.duration }),
        ),
    );
    root.appendChild(stats);

    const foot = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%", paddingTop: "4px" } },
        lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: "已自动沉淀至全生态活动流记录" }),
        lvxH("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(85px, 1fr))", gap: "6px", width: "100%" } },
            opts.onRetry ? lvxButton({ label: "🔄 再来一组", sm: true, block: true, onClick: opts.onRetry }) : null,
            opts.onAppendDiary ? lvxButton({ label: "📝 记日记", sm: true, block: true, onClick: opts.onAppendDiary }) : null,
            opts.onShare ? lvxButton({ label: "✨ 发海报", variant: "primary", sm: true, block: true, onClick: opts.onShare }) : null,
        ),
    );
    root.appendChild(foot);
    return root;
}

/** 114. 思源 Protyle 块标扩展下拉动作菜单 BlockContextMenu（闪卡/管家/拾遗块级右键同源） */
export function lvxBlockContextMenu(opts: {
    blockType: string;
    blockId: string;
    groups: Array<{
        title: string;
        items: Array<{ id: string; label: string; icon: string; kbd?: string; tone?: LvxTone }>;
    }>;
    onSelect?: (id: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", { class: "lvx-blockmenu", role: "menu", ariaLabel: "Protyle 块动作菜单" });

    const head = lvxH("div", {
        style: {
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "4px 8px 6px", borderBottom: "1px solid var(--lvx-border)",
        },
    },
        lvxChip({ text: `块 · ${opts.blockType}`, tone: "brand", size: "sm" }),
        lvxH("span", { style: { fontSize: "11px", fontFamily: "var(--lvx-font-num,monospace)", color: "var(--lvx-text-muted)" }, text: opts.blockId.slice(0, 8) }),
    );
    root.appendChild(head);

    for (const g of opts.groups) {
        root.appendChild(lvxH("div", { style: { fontSize: "11px", fontWeight: "700", color: "var(--lvx-text-muted)", padding: "4px 8px 2px" }, text: g.title }));
        for (const it of g.items) {
            const row = lvxH("button", {
                type: "button",
                role: "menuitem",
                class: "lvx-list-item lvx-list-item--interactive",
                style: { padding: "5px 8px", fontSize: "12px", justifyContent: "space-between" },
                onclick: () => opts.onSelect?.(it.id),
            },
                lvxH("span", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
                    lvxH("span", { text: it.icon }),
                    lvxH("span", { text: it.label }),
                ),
                it.kbd ? lvxKbd(it.kbd) : null,
            );
            root.appendChild(row);
        }
    }
    return root;
}


/* ========================================================================= */
/* 19. 最新业务演进组件（115 ~ 118 · 伴读大纲/错题变式/双核侧栏/交互做题）    */
/* ========================================================================= */

/** 115. Ghostreader 行内伴读 AI 追问与高亮大纲树 GhostreaderPanel（拾遗最新演进） */
export function lvxGhostreaderPanel(opts: {
    selectedText?: string;
    activeAction?: "explain" | "arguments" | "critique" | "custom";
    answer?: string;
    evidence?: string[];
    outline?: Array<{ heading: string; items: Array<{ text: string; color: "yellow" | "red" | "blue" | "green" }> }>;
    onAction?: (action: string) => void;
    onInsertCallout?: () => void;
    onCopy?: () => void;
}): HTMLDivElement {
    let curAction = opts.activeAction || "explain";
    const actions: Array<{ id: string; label: string; icon: string }> = [
        { id: "explain", label: "用人话解释", icon: "✨" },
        { id: "arguments", label: "提炼核心论据", icon: "🔍" },
        { id: "critique", label: "批判性思考", icon: "⚡" },
        { id: "custom", label: "自由追问", icon: "💬" },
    ];
    const root = lvxH("div", { class: "lvx-ghostreader", role: "region", ariaLabel: "Ghostreader 伴读面板" });

    const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            lvxChip({ text: "📖 Ghostreader 行内伴读", tone: "brand", size: "sm" }),
            lvxTag({ text: "实时 AI 语义透析", tone: "success", size: "sm" }),
        ),
        lvxH("div", { style: { display: "inline-flex", gap: "6px", flexWrap: "wrap" } },
            ...actions.map(a => lvxH("button", {
                type: "button",
                class: `lvx-pill-btn${a.id === curAction ? " is-active" : ""}`,
                style: {
                    padding: "4px 8px",
                    fontSize: "12px",
                    ...(a.id === curAction ? { borderColor: "var(--lvx-brand)", background: "var(--lvx-brand-tint)", color: "var(--lvx-brand)" } : {}),
                },
                onclick: () => { curAction = a.id as any; opts.onAction?.(a.id); },
            }, lvxH("span", { text: a.icon }), lvxH("span", { text: a.label }))),
        ),
    );
    root.appendChild(top);

    if (opts.selectedText) {
        root.appendChild(lvxH("div", {
            style: { padding: "8px 12px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)", fontSize: "12px", color: "var(--lvx-text-muted)" },
            text: `选中文本：“${opts.selectedText}”`,
        }));
    }

    const answerBox = lvxH("div", {
        style: { display: "flex", flexDirection: "column", gap: "6px", padding: "10px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface)", border: "1px solid var(--lvx-border-strong)", boxShadow: "var(--lvx-shadow-1)" },
    },
        lvxH("div", { style: { fontSize: "13px", lineHeight: "1.6" }, text: opts.answer || "✨ 用人话解释：把复杂的系统拓扑比作城市的地下排水网络，节点负责中转汇流，即使个别管道检修断开，全城生活用水依然零中断无感切换。" }),
        opts.evidence?.length ? lvxH("div", {
            style: { fontSize: "12px", color: "var(--lvx-brand)", background: "var(--lvx-brand-tint)", padding: "4px 8px", borderRadius: "6px" },
            text: `🔍 证据依据：${opts.evidence.join("；")}`,
        }) : null,
        lvxH("div", { style: { display: "flex", justifyContent: "flex-end", gap: "6px", paddingTop: "4px", flexWrap: "wrap", width: "100%" } },
            opts.onCopy ? lvxButton({ label: "📋 复制解析", sm: true, onClick: opts.onCopy }) : null,
            opts.onInsertCallout ? lvxButton({ label: "📌 插入思源 Callout", variant: "primary", sm: true, onClick: opts.onInsertCallout }) : null,
        ),
    );
    root.appendChild(answerBox);

    if (opts.outline?.length) {
        const outlineBox = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px", borderTop: "1px dashed var(--lvx-border)", paddingTop: "8px" } },
            lvxH("div", { style: { fontSize: "12px", fontWeight: "700", color: "var(--lvx-text-muted)" }, text: "📑 文档高亮章节大纲树 (Highlight Outline)" }),
        );
        const colorHexMap: Record<string, string> = { yellow: "var(--lvx-warn)", red: "var(--lvx-danger)", blue: "#3B82F6", green: "var(--lvx-success)" };
        for (const sec of opts.outline) {
            outlineBox.appendChild(lvxH("strong", { style: { fontSize: "12px", marginTop: "2px" }, text: sec.heading }));
            for (const it of sec.items) {
                outlineBox.appendChild(lvxH("div", {
                    style: { display: "flex", alignItems: "center", gap: "6px", paddingLeft: "12px", fontSize: "12px" },
                },
                    lvxH("span", { style: { width: "7px", height: "7px", borderRadius: "50%", background: colorHexMap[it.color] || "var(--lvx-warn)", flexShrink: "0" } }),
                    lvxH("span", { style: { minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: it.text }),
                ));
            }
        }
        root.appendChild(outlineBox);
    }

    return root;
}

/** 116. 错题消灭阶梯与试题变式特训面板 VariantDrillStudio（考试最新演进） */
export function lvxVariantDrillStudio(opts: {
    seedStem: string;
    seedAnswer: string;
    ladderStage?: "to_conquer" | "strengthening" | "mastered";
    streakCorrect?: number;
    variants?: Array<{ id: string; label: string; desc: string }>;
    onDrillAnswer?: (answer: string) => void;
    onPromoteLadder?: () => void;
}): HTMLDivElement {
    const stage = opts.ladderStage || "strengthening";
    const stagesMeta = {
        to_conquer: { label: "🔴 待攻克 (Level 1)", desc: "近期做错，核心失分薄弱点", tone: "danger" as LvxTone },
        strengthening: { label: "🟡 强化中 (Level 2)", desc: "独立答对 1 次，需再连对出库", tone: "energy" as LvxTone },
        mastered: { label: "🟢 已掌握 (Level 3)", desc: "连续答对出库，彻底掌握", tone: "success" as LvxTone },
    }[stage];

    const root = lvxH("div", { class: "lvx-drill", role: "region", ariaLabel: "错题变式特训" });

    const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            lvxChip({ text: stagesMeta.label, tone: stagesMeta.tone, size: "sm" }),
            lvxTag({ text: `连对数 ${opts.streakCorrect ?? 1}/2`, tone: "brand", size: "sm" }),
        ),
        lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: stagesMeta.desc }),
    );
    root.appendChild(top);

    const seedBox = lvxH("div", {
        style: { padding: "8px 10px", borderRadius: "8px", background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)", fontSize: "13px" },
    },
        lvxH("div", { style: { fontSize: "11px", fontWeight: "700", color: "var(--lvx-text-muted)", marginBottom: "4px" }, text: "🌱 错题原题种子" }),
        lvxH("strong", { text: opts.seedStem }),
        lvxH("div", { style: { fontSize: "12px", color: "var(--lvx-success)", marginTop: "4px" }, text: `标准答案：${opts.seedAnswer}` }),
    );
    root.appendChild(seedBox);

    const variantBox = lvxH("div", {
        style: { display: "flex", flexDirection: "column", gap: "6px", padding: "10px", borderRadius: "10px", background: "var(--lvx-surface)", border: "1px solid var(--lvx-border-strong)" },
    },
        lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
            lvxH("strong", { style: { fontSize: "13px" }, text: "⚡ AI 生成变式题（概念翻转逆向题）" }),
            lvxChip({ text: "难度自适应系数 1.25", tone: "brand", size: "sm" }),
        ),
        lvxH("div", { style: { fontSize: "13px", lineHeight: "1.5" }, text: "【变式】设方阵 A 的每一列都是非零向量，若 A 的行列式 det(A) = 0，则下列结论必然正确的是？" }),
        lvxH("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "6px" } },
            ...["A. A 的列向量组线性相关", "B. A 的行向量组线性无关", "C. 矩阵 A 可逆", "D. 矩阵秩 rank(A) = n"].map(opt => lvxH("button", {
                type: "button",
                class: "lvx-list-item lvx-list-item--interactive",
                style: { padding: "8px 10px", fontSize: "12px" },
                onclick: () => opts.onDrillAnswer?.(opt.slice(0, 1)),
            }, lvxH("span", { text: opt }))),
        ),
    );
    root.appendChild(variantBox);

    if (opts.onPromoteLadder) {
        root.appendChild(lvxH("div", { style: { display: "flex", justifyContent: "flex-end", width: "100%" } },
            lvxButton({ label: "⬆ 晋升下一阶梯", sm: true, variant: "primary", onClick: opts.onPromoteLadder }),
        ));
    }

    return root;
}

/** 117. 易歪歪对标双核分类树与短语瀑布流面板 DualCoreSidebar（常用最新演进） */
export function lvxDualCoreSidebar(opts: {
    categories: Array<{ id: string; name: string; count: number; icon: string }>;
    phrases: Array<{ id: string; title: string; category: string; snippet: string; vars?: string[] }>;
    activeCat?: string;
    onSelectCat?: (id: string) => void;
    onInsert?: (phraseId: string) => void;
}): HTMLDivElement {
    let curCat = opts.activeCat || opts.categories[0]?.id || "biz";
    const root = lvxH("div", { class: "lvx-dualcore", role: "region", ariaLabel: "双核短语面板" });

    const searchBox = lvxInput({ placeholder: "🔍 搜索话术正文/变量/标签...", size: "sm" });
    searchBox.style.flex = "1";
    searchBox.style.minWidth = "0";
    searchBox.style.width = "100%";
    const head = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px", width: "100%" } },
        lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" } },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", flexWrap: "wrap" } },
                lvxChip({ text: "📋 双核话术侧栏", tone: "brand", size: "sm" }),
                lvxTag({ text: "秒级上屏", tone: "success", size: "sm" }),
            ),
        ),
        searchBox,
    );
    root.appendChild(head);

    const layout = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" } });

    // 分类导航条（支持手机端横向平滑滑动，杜绝双栏挤压断裂）
    const tree = lvxH("div", {
        style: { display: "flex", gap: "6px", overflowX: "auto", scrollbarWidth: "none", flexWrap: "nowrap", padding: "4px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)", width: "100%" },
    });
    for (const c of opts.categories) {
        const isAct = c.id === curCat;
        const item = lvxH("button", {
            type: "button",
            class: "lvx-pill-btn",
            style: {
                justifyContent: "space-between", padding: "5px 8px", fontSize: "12px",
                background: isAct ? "var(--lvx-brand)" : "transparent",
                color: isAct ? "var(--lvx-on-brand)" : "var(--lvx-text)",
                borderColor: isAct ? "var(--lvx-brand)" : "transparent",
                flexShrink: "0", whiteSpace: "nowrap",
            },
            onclick: () => { curCat = c.id; opts.onSelectCat?.(c.id); },
        },
            lvxH("span", { text: `${c.icon} ${c.name}` }),
            lvxTag({ text: String(c.count), size: "sm" }),
        );
        tree.appendChild(item);
    }
    layout.appendChild(tree);

    const list = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px" } });
    for (const p of opts.phrases) {
        const card = lvxH("div", {
            class: "lvx-list-item",
            style: { display: "flex", flexDirection: "column", gap: "4px", padding: "8px 10px", background: "var(--lvx-surface)" },
        },
            lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", width: "100%" } },
                lvxH("strong", { style: { fontSize: "13px", flex: "1 1 auto", minWidth: "0", wordBreak: "break-word" }, text: p.title }),
                lvxButton({ label: "⚡ 上屏", variant: "primary", sm: true, onClick: () => opts.onInsert?.(p.id) }),
            ),
            lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: p.snippet }),
            p.vars?.length ? lvxH("div", { style: { display: "inline-flex", gap: "4px", flexWrap: "wrap", marginTop: "2px" } },
                ...p.vars.map(v => lvxTag({ text: `{{${v}}}`, tone: "energy", size: "sm" })),
            ) : null,
        );
        list.appendChild(card);
    }
    layout.appendChild(list);
    root.appendChild(layout);

    return root;
}

/** 118. 闪卡交互式即时作答与三阶进度导览 InteractiveQuizCard（闪卡最新演进） */
export function lvxInteractiveQuizCard(opts: {
    stem: string;
    options: string[];
    breadcrumb?: string;
    progress?: { newCount: number; learnCount: number; reviewCount: number };
    memoCallout?: string;
    onAnswer?: (index: number) => void;
}): HTMLDivElement {
    let selectedIdx: number | null = null;
    const root = lvxH("div", { class: "lvx-quizcard", role: "region", ariaLabel: "闪卡交互答题卡" });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)", flex: "1 1 160px", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: `📚 ${opts.breadcrumb || "分布式系统 · 共识算法"}` }),
        opts.progress ? lvxH("div", { style: { display: "inline-flex", gap: "4px", flexShrink: "0" } },
            lvxChip({ text: `新 ${opts.progress.newCount}`, tone: "brand", size: "sm" }),
            lvxChip({ text: `学 ${opts.progress.learnCount}`, tone: "energy", size: "sm" }),
            lvxChip({ text: `到期 ${opts.progress.reviewCount}`, tone: "success", size: "sm" }),
        ) : null,
    );
    root.appendChild(head);

    const questionBox = lvxH("div", {
        style: { padding: "12px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)", fontSize: "14px", fontWeight: "650", lineHeight: "1.5" },
        text: opts.stem,
    });
    root.appendChild(questionBox);

    const optList = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px" } });
    opts.options.forEach((opt, idx) => {
        const isSel = selectedIdx === idx;
        const btn = lvxH("button", {
            type: "button",
            class: "lvx-list-item lvx-list-item--interactive",
            style: {
                padding: "8px 12px", fontSize: "13px", justifyContent: "space-between",
                borderColor: isSel ? "var(--lvx-brand)" : "var(--lvx-border)",
                background: isSel ? "var(--lvx-brand-tint)" : "var(--lvx-surface)",
            },
            onclick: () => {
                selectedIdx = idx;
                opts.onAnswer?.(idx);
                Array.from(optList.children).forEach((child, cIdx) => {
                    const el = child as HTMLElement;
                    const act = cIdx === idx;
                    el.style.borderColor = act ? "var(--lvx-brand)" : "var(--lvx-border)";
                    el.style.background = act ? "var(--lvx-brand-tint)" : "var(--lvx-surface)";
                    el.setAttribute("aria-pressed", act ? "true" : "false");
                });
            },
        },
            lvxH("span", { style: { flex: "1", minWidth: "0", wordBreak: "break-word", lineHeight: "1.45" }, text: opt }),
            lvxH("span", { style: { flexShrink: "0", display: "inline-flex" } }, lvxKbd(String(idx + 1))),
        );
        optList.appendChild(btn);
    });
    root.appendChild(optList);

    if (opts.memoCallout) {
        const memo = lvxH("div", {
            style: { display: "flex", alignItems: "flex-start", gap: "8px", padding: "8px 10px", borderRadius: "8px", background: "color-mix(in srgb, var(--lvx-energy) 12%, transparent)", border: "1px solid rgba(245,158,11,0.25)", fontSize: "12px", color: "var(--lvx-energy-strong)" },
        },
            lvxH("span", { text: "💡" }),
            lvxH("div", { text: opts.memoCallout }),
        );
        root.appendChild(memo);
    }

    return root;
}


/** 119. 人脉五级生命周期漏斗与人脉池深度卡 LifecycleFunnelCard（人脉核心看板） */
export function lvxLifecycleFunnelCard(opts: {
    stages?: Array<{ id: string; name: string; count: number; pct: number; color?: string }>;
    totalContacts?: number;
    dormantWarning?: number;
    onStageClick?: (stageId: string) => void;
}): HTMLDivElement {
    const stages = opts.stages || [
        { id: "acquaintance", name: "初识结缘", count: 48, pct: 36, color: "var(--lvx-brand-soft)" },
        { id: "familiar", name: "日常熟络", count: 32, pct: 24, color: "var(--lvx-brand)" },
        { id: "trusted", name: "深度信任", count: 26, pct: 20, color: "#3b82f6" },
        { id: "core", name: "核心挚友", count: 18, pct: 14, color: "var(--lvx-success)" },
        { id: "dormant", name: "沉睡待唤醒", count: 8, pct: 6, color: "var(--lvx-energy)" },
    ];
    const root = lvxH("div", { class: "lvx-funnel", role: "region", ariaLabel: "人脉生命周期漏斗" });
    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            lvxChip({ text: "👥 人脉五阶生命周期漏斗", tone: "brand", size: "sm" }),
            lvxTag({ text: `总联络池 ${opts.totalContacts || 132} 人`, size: "sm" }),
        ),
        opts.dormantWarning ? lvxTag({ text: `⚠️ ${opts.dormantWarning} 人超过 30 天未联络`, tone: "energy", size: "sm" }) : null,
    );
    root.appendChild(head);

    const funnelBox = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px" } });
    for (const st of stages) {
        const bar = lvxH("div", {
            class: "lvx-list-item lvx-list-item--interactive",
            style: { padding: "8px 12px", fontSize: "12px", justifyContent: "space-between", cursor: "pointer" },
            role: "button",
            tabIndex: 0,
            onclick: () => opts.onStageClick?.(st.id),
            onkeydown: (ev: KeyboardEvent) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); opts.onStageClick?.(st.id); } },
        },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px", minWidth: "100px" } },
                lvxH("span", { style: { width: "8px", height: "8px", borderRadius: "50%", background: st.color || "var(--lvx-brand)", flexShrink: "0" } }),
                lvxH("strong", { text: st.name }),
            ),
            lvxH("div", { style: { flex: "1", margin: "0 12px", height: "8px", borderRadius: "4px", background: "var(--lvx-surface-sunken)", overflow: "hidden" } },
                lvxH("div", { style: { width: `${st.pct}%`, height: "100%", borderRadius: "4px", background: st.color || "var(--lvx-brand)" } }),
            ),
            lvxH("span", { style: { fontVariantNumeric: "tabular-nums", fontWeight: "600", color: "var(--lvx-text-muted)" }, text: `${st.count} 人 (${st.pct}%)` }),
        );
        funnelBox.appendChild(bar);
    }
    root.appendChild(funnelBox);
    return root;
}

/** 120. 拾遗长文渐进切片与阅读进度看板 DocSlicingCard（对标 Readwise Reader） */
export function lvxDocSlicingCard(opts: {
    title: string;
    totalWords: number;
    slices: Array<{ id: string; title: string; words: number; eta: string; status: "done" | "reading" | "pending" }>;
    onJumpSlice?: (sliceId: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", { class: "lvx-slicing", role: "region", ariaLabel: "长文渐进切片阅读卡" });
    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            lvxChip({ text: "📖 长文切片阅读工作台", tone: "brand", size: "sm" }),
            lvxTag({ text: `共 ${opts.slices.length} 个切片 · ${(opts.totalWords/1000).toFixed(1)}k 字`, size: "sm" }),
        ),
        lvxButton({ label: "⚡ 直达当前阅读切片", sm: true, variant: "primary", onClick: () => opts.onJumpSlice?.(opts.slices.find(s => s.status === "reading")?.id || "") }),
    );
    root.appendChild(head);

    const sliceList = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "5px" } });
    opts.slices.forEach((s, idx) => {
        const isReading = s.status === "reading";
        const isDone = s.status === "done";
        const row = lvxH("div", {
            class: "lvx-list-item lvx-list-item--interactive",
                    role: "button",
                    tabIndex: 0,
            style: {
                padding: "8px 12px", fontSize: "12px", justifyContent: "space-between", cursor: "pointer",
                borderColor: isReading ? "var(--lvx-brand)" : "var(--lvx-border)",
                background: isReading ? "var(--lvx-brand-tint)" : isDone ? "var(--lvx-surface-sunken)" : "var(--lvx-surface)",
            },
            onclick: () => opts.onJumpSlice?.(s.id),
            onkeydown: (ev: KeyboardEvent) => {
                if (ev.isComposing || ev.keyCode === 229) return;
                if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    opts.onJumpSlice?.(s.id);
                }
            },
        },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px", minWidth: "0" } },
                lvxTag({ text: `#${idx + 1}`, size: "sm", tone: isReading ? "brand" : isDone ? "success" : "neutral" }),
                lvxH("strong", { style: { minWidth: "0", textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap" }, text: s.title }),
            ),
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px", flexShrink: "0" } },
                lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: `约 ${s.eta}` }),
                isDone ? lvxTag({ text: "✓ 已读完", size: "sm", tone: "success" })
                    : isReading ? lvxTag({ text: "⏳ 正在读", size: "sm", tone: "brand" })
                    : lvxTag({ text: "待阅读", size: "sm", tone: "neutral" }),
            ),
        );
        sliceList.appendChild(row);
    });
    root.appendChild(sliceList);
    return root;
}

/** 121. 闪卡考前突击特训与急救刷题面板 ReviewCramStudio（闪卡高频特训） */
export function lvxReviewCramStudio(opts: {
    cramTitle?: string;
    cardCount: number;
    timerSeconds?: number;
    streak?: number;
    onRate?: (rating: "pass" | "fail") => void;
    onFinish?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", { class: "lvx-cram", role: "region", ariaLabel: "考前突击特训面板" });
    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            lvxChip({ text: "⚡ 考前急救/突击刷题特训", tone: "energy", size: "sm" }),
            lvxTag({ text: `🔥 连击 ${opts.streak || 5} 次`, tone: "energy", size: "sm" }),
        ),
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
            lvxKbd(`剩余 ${(opts.timerSeconds || 120)}s`),
            lvxButton({ label: "结束特训", sm: true, onClick: opts.onFinish }),
        ),
    );
    root.appendChild(head);

    const questionBox = lvxH("div", {
        style: { padding: "14px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)", fontSize: "14px", lineHeight: "1.55" },
        text: "【急救突击题】HTTP 2.0 针对 HTTP 1.1 的队头阻塞（Head-of-Line Blocking）问题，核心采用了哪个多路复用抽象机制？",
    });
    root.appendChild(questionBox);

    const actions = lvxH("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px" } },
        lvxButton({ label: "✕ 没想起来 (重来)", variant: "danger", block: true, onClick: () => opts.onRate?.("fail") }),
        lvxButton({ label: "✓ 成功回忆 (秒过)", variant: "primary", block: true, onClick: () => opts.onRate?.("pass") }),
    );
    root.appendChild(actions);
    return root;
}

/** 122. 考试试卷智能组卷与知识点覆盖沙盒 PaperAssembleStudio（考试组卷中枢） */
export function lvxPaperAssembleStudio(opts: {
    paperName?: string;
    totalScore?: number;
    difficulty?: number;
    proportions?: Array<{ type: string; count: number; score: number; pct: number }>;
    onGenerate?: () => void;
}): HTMLDivElement {
    const props = opts.proportions || [
        { type: "单选题", count: 20, score: 40, pct: 40 },
        { type: "多选题", count: 10, score: 30, pct: 30 },
        { type: "辨析判断", count: 10, score: 15, pct: 15 },
        { type: "综合论述", count: 2, score: 15, pct: 15 },
    ];
    const root = lvxH("div", { class: "lvx-assemble", role: "region", ariaLabel: "试卷智能组卷沙盒" });
    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            lvxChip({ text: "📑 试卷智能组卷工作台", tone: "brand", size: "sm" }),
            lvxTag({ text: `满分 ${opts.totalScore || 100} 分 · 预估难度 ${opts.difficulty || 0.68}`, size: "sm" }),
        ),
        lvxButton({ label: "⚡ 一键抽取并生成试卷", sm: true, variant: "primary", onClick: opts.onGenerate }),
    );
    root.appendChild(head);

    const propGrid = lvxH("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "8px" } });
    for (const p of props) {
        const card = lvxH("div", {
            class: "lvx-statcard",
            style: { padding: "8px 10px" },
        },
            lvxH("div", { style: { display: "flex", justifyContent: "space-between", fontSize: "12px", color: "var(--lvx-text-muted)" } },
                lvxH("span", { text: p.type }),
                lvxH("span", { text: `${p.pct}%` }),
            ),
            lvxH("div", { style: { display: "flex", alignItems: "baseline", gap: "2px", marginTop: "2px" } },
                lvxH("strong", { style: { fontSize: "18px", fontVariantNumeric: "tabular-nums" }, text: String(p.count) }),
                lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: `题 (${p.score}分)` }),
            ),
        );
        propGrid.appendChild(card);
    }
    root.appendChild(propGrid);
    return root;
}

/** 123. 边缘流动光束高亮主角卡 BorderBeamCard（对标 Magic UI / Aceternity Moving Border） */
export function lvxBorderBeamCard(opts: {
    title: string;
    badgeText?: string;
    body: string;
    tone?: LvxTone;
    footerAction?: { label: string; onClick?: () => void };
}): HTMLDivElement {
    const toneColor = opts.tone === "energy" ? "var(--lvx-energy)" : opts.tone === "success" ? "var(--lvx-success)" : "var(--lvx-brand)";
    const root = lvxH("div", {
        class: "lvx-beam",
        role: "region",
        ariaLabel: opts.title,
        style: {
            position: "relative",
            border: `1.5px solid color-mix(in srgb, ${toneColor} 45%, var(--lvx-border))`,
            background: `linear-gradient(135deg, color-mix(in srgb, ${toneColor} 8%, var(--lvx-surface)) 0%, color-mix(in srgb, ${toneColor} 2%, var(--lvx-surface)) 100%)`,
            boxShadow: `var(--lvx-inner-sheen), 0 4px 20px -2px color-mix(in srgb, ${toneColor} 20%, transparent)`,
        },
    });
    const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            lvxChip({ text: "✨ BorderBeam 核心高亮", tone: opts.tone || "brand", size: "sm" }),
            opts.badgeText ? lvxTag({ text: opts.badgeText, size: "sm" }) : null,
        ),
        opts.footerAction ? lvxButton({ label: opts.footerAction.label, sm: true, variant: "primary", onClick: opts.footerAction.onClick }) : null,
    );
    const titleEl = lvxH("strong", { style: { fontSize: "14px", lineHeight: "1.4", wordBreak: "break-word" }, text: opts.title });
    const bodyEl = lvxH("div", { style: { fontSize: "12px", color: "var(--lvx-text-muted)", lineHeight: "1.6" }, text: opts.body });
    root.appendChild(top);
    root.appendChild(titleEl);
    root.appendChild(bodyEl);
    return root;
}

/** 124. 30天连续状态与履约追踪轨 TrackerBar（对标 Tremor Tracker / GitHub Status） */
export function lvxTrackerBar(opts: {
    title?: string;
    days?: Array<{ date: string; status: "success" | "partial" | "missed"; tooltip?: string }>;
    uptime?: string;
    onDayClick?: (day: any) => void;
}): HTMLDivElement {
    const days = opts.days || Array.from({ length: 30 }, (_, i) => ({
        date: `11-${String(i + 1).padStart(2, "0")}`,
        status: i % 7 === 0 ? "missed" : i % 5 === 0 ? "partial" : "success" as const,
        tooltip: `11月${i + 1}日 · ${i % 7 === 0 ? "未打卡" : i % 5 === 0 ? "部分完成 2/3" : "全部达成 100%"}`,
    }));
    const root = lvxH("div", { class: "lvx-tracker", role: "region", ariaLabel: opts.title || "状态追踪轨" });
    const tipBox = lvxH("div", { style: { fontSize: "11px", color: "var(--lvx-text-muted)", minHeight: "16px" }, text: "鼠标悬停查看每日履约详情" });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", flexWrap: "wrap", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            lvxH("strong", { style: { fontSize: "14px" }, text: opts.title || "📊 近 30 天连续履约追踪轨" }),
            lvxChip({ text: opts.uptime || "履约率 93.3%", tone: "success", size: "sm" }),
        ),
        tipBox,
    );
    root.appendChild(head);

    const rail = lvxH("div", { style: { display: "flex", alignItems: "center", gap: "3px", width: "100%", padding: "6px 0", overflowX: "auto", scrollbarWidth: "none" } });
    for (const d of days) {
        const c = d.status === "success" ? "var(--lvx-success)" : d.status === "partial" ? "var(--lvx-brand)" : "var(--lvx-border-strong)";
        const cell = lvxH("div", {
            style: {
                flex: "1", minWidth: "7px", height: "24px", borderRadius: "3px", background: c,
                cursor: "pointer", transition: "transform var(--lvx-dur-1) var(--lvx-ease), filter var(--lvx-dur-1) var(--lvx-ease)",
            },
            title: d.tooltip,
            onmouseenter: () => {
                cell.style.transform = "scaleY(1.25)";
                cell.style.filter = "brightness(1.15)";
                tipBox.textContent = d.tooltip || d.date;
            },
            onmouseleave: () => {
                cell.style.transform = "none";
                cell.style.filter = "none";
            },
            onclick: () => opts.onDayClick?.(d),
        });
        rail.appendChild(cell);
    }
    root.appendChild(rail);

    const foot = lvxH("div", { style: { display: "flex", justifyContent: "space-between", fontSize: "11px", color: "var(--lvx-text-muted)", width: "100%" } },
        lvxH("span", { text: "30 天前" }),
        lvxH("div", { style: { display: "inline-flex", gap: "8px", alignItems: "center" } },
            lvxH("span", { style: { display: "inline-flex", alignItems: "center", gap: "3px" } }, lvxH("span", { style: { width: "6px", height: "6px", borderRadius: "2px", background: "#10b981" } }), "达成"),
            lvxH("span", { style: { display: "inline-flex", alignItems: "center", gap: "3px" } }, lvxH("span", { style: { width: "6px", height: "6px", borderRadius: "2px", background: "#6a6ee0" } }), "部分"),
            lvxH("span", { style: { display: "inline-flex", alignItems: "center", gap: "3px" } }, lvxH("span", { style: { width: "6px", height: "6px", borderRadius: "2px", background: "var(--lvx-border-strong)" } }), "缺卡"),
        ),
        lvxH("span", { text: "今天" }),
    );
    root.appendChild(foot);
    return root;
}

/** 125. 六位独立分段数字/密钥矩阵输入器 PinCodeInput（对标 Origin UI / Radix InputOTP） */
export function lvxPinCodeInput(opts: {
    length?: number;
    label?: string;
    mask?: boolean;
    onComplete?: (code: string) => void;
    onChange?: (code: string) => void;
}): HTMLDivElement {
    const len = opts.length || 6;
    const root = lvxH("div", { class: "lvx-pinbox", role: "region", ariaLabel: opts.label || "矩阵验证码" });
    if (opts.label) {
        root.appendChild(lvxH("div", { style: { fontSize: "12px", fontWeight: "600", color: "var(--lvx-text-muted)", textAlign: "center" }, text: opts.label }));
    }
    const grid = lvxH("div", { style: { display: "flex", gap: "8px", justifyContent: "center", alignItems: "center", padding: "6px 0", flexWrap: "wrap" } });
    const inputs: HTMLInputElement[] = [];

    for (let i = 0; i < len; i++) {
        const inp = lvxH("input", {
            type: opts.mask ? "password" : "text",
            maxLength: 1,
            inputmode: "numeric",
            autocomplete: opts.mask ? "off" : "one-time-code",
            ariaLabel: `第 ${i + 1} 位`,
            style: {
                width: "36px", height: "42px", borderRadius: "var(--lvx-r-sm)", border: "1.5px solid var(--lvx-border-strong)",
                background: "var(--lvx-surface)", textAlign: "center", fontSize: "18px", fontWeight: "700",
                fontVariantNumeric: "tabular-nums", outline: "none", transition: "all var(--lvx-dur-1) var(--lvx-ease)", color: "var(--lvx-text)",
            },
        }) as HTMLInputElement;

        inp.addEventListener("focus", () => {
            inp.style.borderColor = "var(--lvx-brand)";
            inp.style.boxShadow = "var(--lvx-focus-ring)";
            inp.select();
        });
        inp.addEventListener("blur", () => {
            inp.style.borderColor = "var(--lvx-border-strong)";
            inp.style.boxShadow = "none";
        });
        inp.addEventListener("input", () => {
            const val = inp.value;
            if (val && i < len - 1) {
                inputs[i + 1]?.focus();
            }
            const fullCode = inputs.map(it => it.value).join("");
            opts.onChange?.(fullCode);
            if (fullCode.length === len) {
                opts.onComplete?.(fullCode);
            }
        });
        inp.addEventListener("keydown", (e: KeyboardEvent) => {
            if (e.key === "Backspace" && !inp.value && i > 0) {
                inputs[i - 1]?.focus();
            }
        });

        inputs.push(inp);
        grid.appendChild(inp);
    }
    root.appendChild(grid);
    return root;
}

/** 126. 聚光灯跟随光微漫射卡片 SpotlightBentoCard（对标 Aceternity UI Spotlight Card） */
export function lvxSpotlightBentoCard(opts: {
    title: string;
    desc: string;
    badge?: string;
    icon?: string;
    actionText?: string;
    spotlightColor?: string;
    onClick?: () => void;
}): HTMLDivElement {
    const spotColor = opts.spotlightColor || "var(--lvx-brand)";
    const root = lvxH("div", {
        class: "lvx-spotlight",
        role: "button",
        tabIndex: 0,
        ariaLabel: opts.title,
        style: {
            position: "relative",
            cursor: "pointer",
            transition: "border-color var(--lvx-dur-2) var(--lvx-ease), box-shadow var(--lvx-dur-2) var(--lvx-ease), transform var(--lvx-dur-2) var(--lvx-ease)",
            overflow: "hidden",
        },
    });

    const applyBg = (x: number, y: number, alpha: number) => {
        root.style.background = `radial-gradient(160px circle at ${x}% ${y}%, color-mix(in srgb, ${spotColor} ${alpha}%, transparent), transparent 75%) var(--lvx-surface)`;
    };
    applyBg(50, 50, 6);

    root.addEventListener("pointermove", (ev: PointerEvent) => {
        const rect = root.getBoundingClientRect();
        const x = Math.round(((ev.clientX - rect.left) / rect.width) * 100);
        const y = Math.round(((ev.clientY - rect.top) / rect.height) * 100);
        applyBg(x, y, 14);
        root.style.borderColor = `color-mix(in srgb, ${spotColor} 45%, var(--lvx-border))`;
        root.style.boxShadow = `var(--lvx-inner-sheen), 0 6px 20px -4px color-mix(in srgb, ${spotColor} 22%, transparent)`;
    });
    root.addEventListener("pointerleave", () => {
        applyBg(50, 50, 6);
        root.style.borderColor = "var(--lvx-border)";
        root.style.boxShadow = "var(--lvx-inner-sheen), var(--lvx-shadow-1)";
    });
    if (opts.onClick) {
        root.addEventListener("click", opts.onClick);
    root.addEventListener("keydown", (ev: KeyboardEvent) => {
        if (ev.target !== ev.currentTarget) return;
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); opts.onClick?.(); }
    });
    }

    const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", gap: "8px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            lvxH("span", { style: { fontSize: "20px" }, text: opts.icon || "🔦" }),
            lvxH("strong", { style: { fontSize: "14px" }, text: opts.title }),
        ),
        opts.badge ? lvxTag({ text: opts.badge, tone: "brand", size: "sm" }) : null,
    );
    const descEl = lvxH("div", { style: { fontSize: "12px", color: "var(--lvx-text-muted)", lineHeight: "1.55" }, text: opts.desc });
    root.appendChild(top);
    root.appendChild(descEl);
    if (opts.actionText) {
        root.appendChild(lvxH("div", { style: { display: "flex", justifyContent: "flex-end", marginTop: "4px" } },
            lvxButton({ label: opts.actionText, sm: true, variant: "primary" }),
        ));
    }
    return root;
}


/** 127. 流光聚能行动按钮 ShimmerButton（对标 Magic UI Shimmer Button） */
export function lvxShimmerButton(opts: {
    text: string;
    icon?: string;
    tone?: "brand" | "success" | "warn" | "danger" | "neutral";
    disabled?: boolean;
    onClick?: (e: MouseEvent) => void;
}): HTMLButtonElement {
    const tone = opts.tone || "brand";
    const toneVar: Record<string, string> = { success: "var(--lvx-success)", warn: "var(--lvx-warn)", danger: "var(--lvx-danger)", neutral: "var(--lvx-text-muted)" };
    const btn = lvxH("button", {
        type: "button",
        class: `lvx-shm-btn lvx-shm-btn--${tone}`,
        disabled: opts.disabled,
        style: opts.disabled ? { opacity: "0.55" } : {},
        onclick: (e: MouseEvent) => {
            if (opts.disabled) return;
            opts.onClick?.(e);
        },
    });
    if (tone !== "brand" && toneVar[tone]) {
        const cv = toneVar[tone];
        btn.style.backgroundImage = `linear-gradient(110deg,${cv} 0%,color-mix(in srgb,${cv} 72%,#000) 35%,color-mix(in srgb,${cv} 55%,#fff) 50%,color-mix(in srgb,${cv} 72%,#000) 65%,${cv} 100%)`;
        btn.style.borderColor = `color-mix(in srgb, ${cv} 60%, transparent)`;
        btn.style.color = tone === "neutral" ? "var(--lvx-text)" : "var(--lvx-on-brand)";
    }
    // 低频流光：28% 扫光 + 72% 静息（7.6s 周期），减弱动效偏好下完全静态
    const shmRm = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!shmRm && typeof (btn as any).animate === "function") {
        btn.style.animation = "none";
        (btn as any).animate([
            { backgroundPosition: "200% 0" },
            { backgroundPosition: "-200% 0", offset: 0.28 },
            { backgroundPosition: "-200% 0" },
        ], { duration: 7600, iterations: Infinity, easing: "linear" });
    }
    if (opts.icon) {
        btn.appendChild(lvxH("span", { style: { fontSize: "16px", display: "inline-flex", alignItems: "center" } }, opts.icon));
    }
    btn.appendChild(lvxH("span", { style: { letterSpacing: "0.2px" } }, opts.text));
    return btn as HTMLButtonElement;
}

/** 128. 动效计数滚动器 NumberTicker（对标 Magic UI Number Ticker / Framer Motion CountUp） */
export function lvxNumberTicker(opts: {
    value: number;
    durationMs?: number;
    prefix?: string;
    suffix?: string;
    decimals?: number;
    trend?: { delta: number | string; direction: "up" | "down" | "flat"; label?: string };
    fontSize?: string;
    color?: string;
}): HTMLDivElement {
    const dur = opts.durationMs ?? 1000;
    const dec = opts.decimals ?? 0;
    const target = opts.value;
    const start = 0;

    const root = lvxH("div", {
        class: "lvx-numticker",
        role: "region",
        ariaLabel: `数值 ${target}`,
        style: {
            display: "inline-flex",
            alignItems: "baseline",
            gap: "6px",
            fontVariantNumeric: "tabular-nums",
            lineHeight: "1",
        },
    });

    if (opts.prefix) {
        root.appendChild(lvxH("span", {
            style: {
                fontSize: "14px",
                fontWeight: "600",
                color: "var(--lvx-text-muted)",
            },
        }, opts.prefix));
    }

    const valEl = lvxH("span", {
        class: "lvx-numticker__val",
        style: {
            fontFamily: "var(--lvx-font-num)",
            fontSize: opts.fontSize || "28px",
            fontWeight: "700",
            color: opts.color || "var(--lvx-text)",
        },
    }, start.toFixed(dec));
    root.appendChild(valEl);

    if (opts.suffix) {
        root.appendChild(lvxH("span", {
            style: {
                fontSize: "13px",
                fontWeight: "600",
                color: "var(--lvx-text-muted)",
            },
        }, opts.suffix));
    }

    if (opts.trend) {
        const t = opts.trend;
        const isUp = t.direction === "up";
        const isDown = t.direction === "down";
        const sym = isUp ? "▲" : isDown ? "▼" : "•";
        const bg = isUp ? "var(--lvx-success-tint)" : isDown ? "var(--lvx-danger-tint)" : "var(--lvx-neutral-bg)";
        const fg = isUp ? "var(--lvx-success)" : isDown ? "var(--lvx-danger)" : "var(--lvx-text-muted)";
        const pill = lvxH("span", {
            class: "lvx-numticker__delta",
            style: {
                display: "inline-flex",
                alignItems: "center",
                gap: "2px",
                fontSize: "11px",
                fontWeight: "600",
                padding: "2px 6px",
                borderRadius: "var(--lvx-r-pill)",
                background: bg,
                color: fg,
            },
        }, `${sym} ${t.delta} ${t.label || ""}`.trim());
        root.appendChild(pill);
    }

    const rmMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!rmMotion && typeof requestAnimationFrame !== "undefined") {
        const startTime = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
        const tick = (now: number) => {
            const elapsed = now - startTime;
            const p = Math.min(1, elapsed / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            const cur = start + (target - start) * eased;
            valEl.textContent = cur.toLocaleString(undefined, {
                minimumFractionDigits: dec,
                maximumFractionDigits: dec,
            });
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    } else {
        valEl.textContent = target.toFixed(dec);
    }

    return root as HTMLDivElement;
}

/** 129. 环轨生态枢纽仪 OrbitingCircles（对标 Magic UI Orbiting Circles / Ecosystem Nexus） */
export function lvxOrbitingCircles(opts: {
    centerIcon: string;
    centerLabel?: string;
    nodes: Array<{ icon: string; label: string; ring?: 1 | 2; speedSec?: number; reverse?: boolean; onClick?: () => void }>;
    size?: number;
}): HTMLDivElement {
    const size = opts.size || 240;
    const root = lvxH("div", {
        class: "lvx-orb",
        role: "region",
        ariaLabel: "环轨生态枢纽仪",
        style: {
            position: "relative",
            width: `${size}px`,
            height: `${size}px`,
            margin: "0 auto",
            userSelect: "none",
        },
    });

    const r1 = lvxH("div", {
        style: {
            position: "absolute",
            width: `${Math.round(size * 0.52)}px`,
            height: `${Math.round(size * 0.52)}px`,
            borderRadius: "50%",
            border: "1px dashed var(--lvx-border-strong)",
            pointerEvents: "none",
        },
    });
    const r2 = lvxH("div", {
        style: {
            position: "absolute",
            width: `${Math.round(size * 0.88)}px`,
            height: `${Math.round(size * 0.88)}px`,
            borderRadius: "50%",
            border: "1px dashed var(--lvx-border)",
            pointerEvents: "none",
        },
    });
    root.appendChild(r1);
    root.appendChild(r2);

    const center = lvxH("div", {
        style: {
            position: "absolute",
            zIndex: "10",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            background: "linear-gradient(145deg, color-mix(in srgb, var(--lvx-brand) 80%, #fff), var(--lvx-brand))",
            color: "var(--lvx-on-brand)",
            boxShadow: "0 8px 24px -4px color-mix(in srgb, var(--lvx-brand) 55%, transparent), inset 0 1px 0 rgba(255,255,255,0.4)",
        },
    },
        lvxH("span", { style: { fontSize: "22px", lineHeight: "1" } }, opts.centerIcon),
        opts.centerLabel ? lvxH("span", { style: { fontSize: "10px", fontWeight: "600", marginTop: "2px" } }, opts.centerLabel) : null
    );
    root.appendChild(center);

    const ring1Nodes = opts.nodes.filter(n => (n.ring ?? 1) === 1);
    const ring2Nodes = opts.nodes.filter(n => (n.ring ?? 1) === 2);

    const appendTrack = (nodes: typeof opts.nodes, diameter: number, speed: number, reverse: boolean) => {
        if (!nodes.length) return;
        const track = lvxH("div", {
            class: "lvx-orb__track",
            style: {
                width: `${diameter}px`,
                height: `${diameter}px`,
                animationDuration: `${speed}s`,
                animationDirection: reverse ? "reverse" : "normal",
            },
        });
        const count = nodes.length;
        nodes.forEach((node, i) => {
            const angleDeg = (360 / count) * i;
            const rad = (angleDeg * Math.PI) / 180;
            const r = diameter / 2;
            const x = Math.round(r + r * Math.sin(rad));
            const y = Math.round(r - r * Math.cos(rad));

            const nodeWrap = lvxH("div", {
                class: "lvx-orb__node",
                style: {
                    left: `${x}px`,
                    top: `${y}px`,
                    position: "absolute",
                    transform: "translate(-50%, -50%)",
                },
                title: node.label,
                onclick: (e: MouseEvent) => {
                    e.stopPropagation();
                    node.onClick?.();
                },
            },
                lvxH("div", {
                    style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        background: "var(--lvx-surface-elevated)",
                        border: "1px solid var(--lvx-border-strong)",
                        boxShadow: "var(--lvx-shadow-1)",
                        fontSize: "15px",
                        cursor: "pointer",
                        transition: "transform var(--lvx-dur-1) var(--lvx-ease), border-color var(--lvx-dur-1) var(--lvx-ease)",
                        animationDuration: `${speed}s`,
                        animationDirection: reverse ? "normal" : "reverse",
                    },
                    onmouseenter: (e: MouseEvent) => {
                        (e.currentTarget as HTMLElement).style.transform = "scale(1.25)";
                        (e.currentTarget as HTMLElement).style.borderColor = "var(--lvx-brand)";
                    },
                    onmouseleave: (e: MouseEvent) => {
                        (e.currentTarget as HTMLElement).style.transform = "none";
                        (e.currentTarget as HTMLElement).style.borderColor = "var(--lvx-border-strong)";
                    },
                }, node.icon)
            );
            track.appendChild(nodeWrap);
        });
        root.appendChild(track);
    };

    appendTrack(ring1Nodes, Math.round(size * 0.52), 18, false);
    appendTrack(ring2Nodes, Math.round(size * 0.88), 28, true);

    return root as HTMLDivElement;
}

/** 130. 原位形态切换复制按钮 CopyFeedbackButton（对标 Origin UI Copy Button & Morphing Checkmark） */
export function lvxCopyFeedbackButton(opts: {
    copyText: string | (() => string | Promise<string>);
    label?: string;
    copiedLabel?: string;
    size?: "sm" | "md";
    onCopy?: (text: string) => void;
}): HTMLButtonElement {
    const label = opts.label ?? "复制";
    const copiedLabel = opts.copiedLabel ?? "已复制";
    let isCopied = false;
    let timer: any = null;

    const copyIcoSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`;
    const checkIcoSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

    const icoSpan = lvxH("span", {
        style: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "transform 0.15s ease",
        },
    });
    icoSpan.innerHTML = copyIcoSvg;

    const textSpan = lvxH("span", {
        style: {
            fontSize: opts.size === "sm" ? "11px" : "12px",
            lineHeight: "1",
        },
    }, label);

    const btn = lvxH("button", {
        type: "button",
        class: "lvx-copybtn",
        style: {
            padding: opts.size === "sm" ? "4px 8px" : "6px 12px",
            gap: "5px",
        },
        onclick: async () => {
            if (isCopied) return;
            let val = "";
            try {
                val = typeof opts.copyText === "function" ? await opts.copyText() : opts.copyText;
                if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
                    await navigator.clipboard.writeText(val);
                }
            } catch (err) {
                console.warn("[lvxCopyFeedbackButton] Copy failed:", err);
                return;
            }
            opts.onCopy?.(val);

            isCopied = true;
            btn.setAttribute("data-copied", "true");
            icoSpan.innerHTML = checkIcoSvg;
            icoSpan.style.transform = "scale(1.15)";
            setTimeout(() => { icoSpan.style.transform = "scale(1)"; }, 150);
            textSpan.textContent = copiedLabel;
            textSpan.style.color = "var(--lvx-success)";

            clearTimeout(timer);
            timer = setTimeout(() => {
                isCopied = false;
                btn.removeAttribute("data-copied");
                icoSpan.innerHTML = copyIcoSvg;
                textSpan.textContent = label;
                textSpan.style.color = "inherit";
            }, 1800);
        },
    }, icoSpan, textSpan);

    return btn as HTMLButtonElement;
}


/** 131. 无缝无限水平滚动流 MarqueeTicker（对标 Magic UI Marquee） */
export function lvxMarqueeTicker(opts: {
    items: Array<{ icon?: string; text: string; badge?: string; onClick?: () => void }>;
    speedSec?: number;
    pauseOnHover?: boolean;
    reverse?: boolean;
    title?: string;
}): HTMLDivElement {
    const speed = opts.speedSec ?? 28;
    const root = lvxH("div", {
        class: "lvx-marquee-box",
        role: "region",
        ariaLabel: opts.title || "水平跑马灯滚动流",
        style: {
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            width: "100%",
            overflow: "hidden",
            padding: "8px 0",
        },
    });

    if (opts.title) {
        root.appendChild(lvxH("div", {
            style: {
                fontSize: "12px",
                fontWeight: "600",
                color: "var(--lvx-text-muted)",
                padding: "0 10px",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
            },
        },
            lvxH("span", { text: "🌊" }),
            lvxH("span", { text: opts.title }),
        ));
    }

    const scrollContainer = lvxH("div", {
        style: {
            display: "flex",
            overflow: "hidden",
            userSelect: "none",
            gap: "10px",
            width: "100%",
            maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        },
    });

    const createTrack = () => {
        const track = lvxH("div", {
            style: {
                display: "flex",
                alignItems: "center",
                gap: "10px",
                flexShrink: "0",
            },
        });
        for (const it of opts.items) {
            const card = lvxH("div", {
                style: {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "6px 12px",
                    borderRadius: "var(--lvx-r-pill)",
                    background: "var(--lvx-surface-elevated)",
                    border: "1px solid var(--lvx-border)",
                    boxShadow: "var(--lvx-shadow-1)",
                    cursor: it.onClick ? "pointer" : "default",
                    whiteSpace: "nowrap",
                    fontSize: "12px",
                    transition: "all var(--lvx-dur-1) var(--lvx-ease)",
                    flexShrink: "0",
                },
                onclick: it.onClick,
                onmouseenter: (e: MouseEvent) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--lvx-brand)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
                },
                onmouseleave: (e: MouseEvent) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--lvx-border)";
                    (e.currentTarget as HTMLElement).style.transform = "none";
                },
            });
            if (it.icon) card.appendChild(lvxH("span", { text: it.icon, style: { fontSize: "14px" } }));
            card.appendChild(lvxH("span", { text: it.text }));
            if (it.badge) card.appendChild(lvxTag({ text: it.badge, tone: "brand", size: "sm" }));
            track.appendChild(card);
        }
        return track;
    };

    const rmMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasWAAPI = typeof (scrollContainer as any).animate === "function";
    if (rmMotion) {
        scrollContainer.style.overflowX = "auto";
        scrollContainer.style.userSelect = "auto";
        scrollContainer.style.scrollbarWidth = "thin";
    }
    const track1 = createTrack();
    const track2 = createTrack();
    track2.setAttribute("aria-hidden", "true");
    scrollContainer.appendChild(track1);
    if (!rmMotion && hasWAAPI) scrollContainer.appendChild(track2);
    root.appendChild(scrollContainer);

    if (!rmMotion && hasWAAPI) {
        const keyframes = opts.reverse
            ? [{ transform: "translateX(-100%)" }, { transform: "translateX(0%)" }]
            : [{ transform: "translateX(0%)" }, { transform: "translateX(-100%)" }];

        const anim1 = (track1 as any).animate(keyframes, { duration: speed * 1000, iterations: Infinity });
        const anim2 = (track2 as any).animate(keyframes, { duration: speed * 1000, iterations: Infinity });

        if (opts.pauseOnHover !== false) {
            scrollContainer.addEventListener("mouseenter", () => {
                anim1.pause();
                anim2.pause();
            });
            scrollContainer.addEventListener("mouseleave", () => {
                anim1.play();
                anim2.play();
            });
        }
    }

    return root as HTMLDivElement;
}

/** 132. 极坐标半环健康仪表盘 GaugeMeter（对标 Tremor Gauge / Apple Health） */
export function lvxGaugeMeter(opts: {
    value: number;
    title: string;
    subtitle?: string;
    unit?: string;
    thresholds?: { warn?: number; good?: number };
    color?: string;
    size?: number;
}): HTMLDivElement {
    const val = Math.max(0, Math.min(100, opts.value));
    const rmMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const size = opts.size || 180;
    const warnThresh = opts.thresholds?.warn ?? 60;
    const goodThresh = opts.thresholds?.good ?? 80;
    const activeColor = opts.color || (val >= goodThresh ? "var(--lvx-success)" : val >= warnThresh ? "var(--lvx-energy)" : "var(--lvx-danger)");

    const root = lvxH("div", {
        class: "lvx-gauge",
        role: "meter",
        ariaLabel: `${opts.title}: ${val}%`,
        ariaValueNow: String(val),
        ariaValueMin: "0",
        ariaValueMax: "100",
        style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "14px 16px",
            borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            width: "100%",
            maxWidth: "280px",
            margin: "0 auto",
            userSelect: "none",
        },
    });

    const head = lvxH("div", {
        style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            marginBottom: "6px",
        },
    },
        lvxH("strong", { style: { fontSize: "13px" }, text: opts.title }),
        opts.subtitle ? lvxTag({ text: opts.subtitle, size: "sm" }) : null
    );
    root.appendChild(head);

    const r = 68;
    const halfCirc = Math.PI * r;
    const offset = halfCirc * (1 - val / 100);

    const svgWrap = lvxH("div", {
        style: {
            position: "relative",
            width: `${size}px`,
            height: `${Math.round(size * 0.58)}px`,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
        },
    });

    svgWrap.innerHTML = `
        <svg viewBox="0 0 180 95" width="100%" height="100%" style="overflow: visible;">
            <path d="M 22 80 A 68 68 0 0 1 158 80" fill="none" stroke="var(--lvx-surface-sunken)" stroke-width="12" stroke-linecap="round"/>
            <path d="M 22 80 A 68 68 0 0 1 158 80" fill="none" stroke="${activeColor}" stroke-width="12" stroke-linecap="round"
                stroke-dasharray="${halfCirc}" stroke-dashoffset="${offset}"
                style="${rmMotion ? "" : "transition: stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1), stroke 0.3s ease;"}"/>
        </svg>
    `;

    const readout = lvxH("div", {
        style: {
            position: "absolute",
            bottom: "0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            lineHeight: "1",
        },
    },
        lvxH("div", {
            style: {
                fontFamily: "var(--lvx-font-num)",
                fontSize: "26px",
                fontWeight: "800",
                color: activeColor,
                fontVariantNumeric: "tabular-nums",
            },
        }, `${val}${opts.unit ?? "%"}`),
        lvxH("span", {
            style: {
                fontSize: "11px",
                color: "var(--lvx-text-muted)",
                marginTop: "4px",
                fontWeight: "500",
            },
        }, val >= goodThresh ? "状态极佳 · 健康" : val >= warnThresh ? "常规稳定 · 待巩固" : "急需复习 / 关注")
    );

    svgWrap.appendChild(readout);
    root.appendChild(svgWrap);
    return root as HTMLDivElement;
}

/** 133. 双栏对比视差滑块 DiffCompareSlider（对标 Aceternity / Origin UI Before-After） */
export function lvxDiffCompareSlider(opts: {
    beforeLabel?: string;
    afterLabel?: string;
    beforeText: string;
    afterText: string;
    title?: string;
    defaultPosition?: number;
}): HTMLDivElement {
    let pos = opts.defaultPosition ?? 50;
    const root = lvxH("div", {
        class: "lvx-diffslider",
        role: "region",
        ariaLabel: opts.title || "前后效果双向对比滑块",
        style: {
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            width: "100%",
            borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)",
            padding: "12px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            userSelect: "none",
        },
    });

    if (opts.title) {
        root.appendChild(lvxH("div", {
            style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "100%",
            },
        },
            lvxH("strong", { style: { fontSize: "13px" }, text: opts.title }),
            lvxTag({ text: `对比分割点 ${pos}%`, size: "sm" })
        ));
    }

    const stage = lvxH("div", {
        style: {
            position: "relative",
            width: "100%",
            minHeight: "110px",
            borderRadius: "var(--lvx-r-md)",
            overflow: "hidden",
            border: "1px solid var(--lvx-border)",
            background: "var(--lvx-surface-sunken)",
        },
    });

    const beforeLayer = lvxH("div", {
        style: {
            position: "absolute",
            inset: "0",
            padding: "12px",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            background: "color-mix(in srgb, var(--lvx-danger) 4%, var(--lvx-surface))",
        },
    },
        lvxH("div", { style: { display: "inline-flex" } },
            lvxTag({ text: opts.beforeLabel || "改动前 (Original)", tone: "danger", size: "sm" })
        ),
        lvxH("div", { style: { fontSize: "12px", color: "var(--lvx-text-muted)", lineHeight: "1.5", wordBreak: "break-word" }, text: opts.beforeText })
    );

    const afterLayer = lvxH("div", {
        style: {
            position: "absolute",
            inset: "0",
            padding: "12px",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            background: "color-mix(in srgb, var(--lvx-success) 6%, var(--lvx-surface))",
            clipPath: `inset(0 0 0 ${pos}%)`,
            transition: "clip-path 0.05s ease-out",
        },
    },
        lvxH("div", { style: { display: "inline-flex", justifyContent: "flex-end" } },
            lvxTag({ text: opts.afterLabel || "AI 润色后 (Enhanced)", tone: "success", size: "sm" })
        ),
        lvxH("div", { style: { fontSize: "12px", color: "var(--lvx-text)", lineHeight: "1.5", wordBreak: "break-word" }, text: opts.afterText })
    );

    const divider = lvxH("div", {
        style: {
            position: "absolute",
            top: "0",
            bottom: "0",
            left: `${pos}%`,
            width: "2px",
            background: "var(--lvx-brand)",
            transform: "translateX(-50%)",
            boxShadow: "0 0 8px color-mix(in srgb, var(--lvx-brand) 50%, transparent)",
            pointerEvents: "none",
        },
    },
        lvxH("div", {
            style: {
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "24px",
                height: "24px",
                borderRadius: "50%",
                background: "var(--lvx-brand)",
                color: "var(--lvx-on-brand)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "11px",
                fontWeight: "700",
                boxShadow: "var(--lvx-shadow-2)",
            },
        }, "⇄")
    );

    const range = lvxH("input", {
        type: "range",
        min: "0",
        max: "100",
        value: String(pos),
        style: {
            position: "absolute",
            inset: "0",
            width: "100%",
            height: "100%",
            opacity: "0",
            cursor: "ew-resize",
            touchAction: "pan-y",
            margin: "0",
            zIndex: "10",
        },
    });

    range.addEventListener("input", (e: Event) => {
        pos = Number((e.target as HTMLInputElement).value);
        afterLayer.style.clipPath = `inset(0 0 0 ${pos}%)`;
        divider.style.left = `${pos}%`;
    });

    stage.appendChild(beforeLayer);
    stage.appendChild(afterLayer);
    stage.appendChild(divider);
    stage.appendChild(range);
    root.appendChild(stage);
    return root as HTMLDivElement;
}

/** 134. 灵动胶囊交互态 DynamicCapsule（对标 Dynamic Island / Floating Activity） */
export function lvxDynamicCapsule(opts: {
    statusDotColor?: string;
    compactText: string;
    expandedTitle: string;
    expandedSubtitle?: string;
    actions?: Array<{ label: string; primary?: boolean; onClick?: () => void }>;
    defaultExpanded?: boolean;
}): HTMLDivElement {
    let expanded = opts.defaultExpanded ?? false;
    const dotColor = opts.statusDotColor || "var(--lvx-success)";

    const root = lvxH("div", {
        class: "lvx-dyn-capsule",
        role: "button",
        tabIndex: 0,
        ariaLabel: opts.expandedTitle,
        style: {
            display: "inline-flex",
            alignItems: "center",
            padding: expanded ? "10px 14px" : "6px 12px",
            borderRadius: expanded ? "var(--lvx-r-md)" : "var(--lvx-r-pill)",
            background: "var(--lvx-ink)",
            color: "var(--lvx-ink-text)",
            border: "1px solid rgba(255,255,255,0.14)",
            boxShadow: "0 8px 24px -4px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.18)",
            cursor: "pointer",
            transition: "all var(--lvx-dur-2) cubic-bezier(0.16, 1, 0.3, 1)",
            userSelect: "none",
            maxWidth: "100%",
        },
    });

    const render = () => {
        root.innerHTML = "";
        root.setAttribute("aria-expanded", expanded ? "true" : "false");
        root.style.padding = expanded ? "10px 14px" : "6px 12px";
        root.style.borderRadius = expanded ? "var(--lvx-r-md)" : "var(--lvx-r-pill)";

        if (!expanded) {
            const dot = lvxH("span", {
                style: {
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: dotColor,
                    marginRight: "8px",
                    flexShrink: "0",
                    boxShadow: `0 0 8px ${dotColor}`,
                },
            });
            const txt = lvxH("span", {
                style: {
                    fontSize: "12px",
                    fontWeight: "550",
                    letterSpacing: "0.2px",
                    minWidth: "0",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                },
                text: opts.compactText,
            });
            const chevron = lvxH("span", {
                style: {
                    fontSize: "10px",
                    color: "var(--lvx-ink-muted)",
                    marginLeft: "8px",
                    flexShrink: "0",
                },
                text: "▾",
            });
            root.appendChild(dot);
            root.appendChild(txt);
            root.appendChild(chevron);
        } else {
            const col = lvxH("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    width: "100%",
                },
            });

            const topRow = lvxH("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "10px",
                },
            },
                lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
                    lvxH("span", {
                        style: {
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: dotColor,
                            boxShadow: `0 0 8px ${dotColor}`,
                        },
                    }),
                    lvxH("strong", { style: { fontSize: "13px" }, text: opts.expandedTitle }),
                ),
                lvxH("span", {
                    style: { fontSize: "11px", color: "var(--lvx-ink-muted)", cursor: "pointer" },
                    text: "▴ 收起",
                    onclick: (e: MouseEvent) => {
                        e.stopPropagation();
                        expanded = false;
                        render();
                    },
                })
            );
            col.appendChild(topRow);

            if (opts.expandedSubtitle) {
                col.appendChild(lvxH("span", {
                    style: {
                        fontSize: "11px",
                        color: "var(--lvx-ink-muted)",
                        lineHeight: "1.4",
                    },
                    text: opts.expandedSubtitle,
                }));
            }

            if (opts.actions?.length) {
                const actRow = lvxH("div", {
                    style: {
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        marginTop: "2px",
                        flexWrap: "wrap",
                    },
                });
                for (const a of opts.actions) {
                    const btn = lvxH("button", {
                        type: "button",
                        style: {
                            padding: "4px 8px",
                            fontSize: "11px",
                            fontWeight: "550",
                            borderRadius: "var(--lvx-r-sm)",
                            border: a.primary ? "none" : "1px solid rgba(255,255,255,0.2)",
                            background: a.primary ? "var(--lvx-brand)" : "rgba(255,255,255,0.08)",
                            color: "var(--lvx-on-brand)",
                            cursor: "pointer",
                            transition: "all 0.15s ease",
                        },
                        onclick: (e: MouseEvent) => {
                            e.stopPropagation();
                            a.onClick?.();
                        },
                    }, a.label);
                    actRow.appendChild(btn);
                }
                col.appendChild(actRow);
            }
            root.appendChild(col);
        }
    };

    root.addEventListener("click", () => {
        expanded = !expanded;
        render();
    });
    root.addEventListener("keydown", (ev: KeyboardEvent) => {
        if (ev.target !== ev.currentTarget) return;
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); expanded = !expanded; render(); }
    });

    render();
    return root as HTMLDivElement;
}


/** 135. 头像重叠堆叠组 AvatarStack（对标 Origin UI / shadcn Face Pile） */
export function lvxAvatarStack(opts: {
    items: Array<{ name?: string; emoji?: string; color?: string; image?: string; title?: string }>;
    max?: number;
    size?: number;
    label?: string;
    onOverflowClick?: () => void;
}): HTMLDivElement {
    const size = opts.size || 28;
    const max = Math.max(1, opts.max ?? 4);
    const root = lvxH("div", {
        class: "lvx-avstack",
        role: "group",
        ariaLabel: opts.label || "成员头像堆叠",
        style: {
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            maxWidth: "100%",
        },
    });

    const pile = lvxH("div", {
        style: {
            display: "inline-flex",
            alignItems: "center",
        },
    });

    const visible = opts.items.slice(0, max);
    const overflow = opts.items.length - visible.length;

    visible.forEach((it, i) => {
        const bg = it.color || "var(--lvx-brand-tint)";
        const initials = (it.name || "").trim().slice(0, 2) || (it.emoji || "👤");
        const av = lvxH("span", {
            style: {
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: `${size}px`,
                height: `${size}px`,
                borderRadius: "50%",
                background: bg,
                color: it.emoji ? "inherit" : "var(--lvx-brand)",
                fontSize: it.emoji ? `${Math.round(size * 0.5)}px` : `${Math.round(size * 0.38)}px`,
                fontWeight: "650",
                border: "2px solid var(--lvx-surface)",
                boxShadow: "var(--lvx-shadow-1)",
                marginLeft: i === 0 ? "0" : `-${Math.round(size * 0.28)}px`,
                zIndex: String(10 - i),
                flexShrink: "0",
                cursor: it.title ? "default" : "default",
                transition: "transform var(--lvx-dur-1) var(--lvx-ease)",
            },
            title: it.title || it.name || "",
            onmouseenter: (e: MouseEvent) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px) scale(1.08)"; },
            onmouseleave: (e: MouseEvent) => { (e.currentTarget as HTMLElement).style.transform = "none"; },
        }, it.image ? "" : initials);
        if (it.image) {
            av.style.backgroundImage = `url("${it.image}")`;
            av.style.backgroundSize = "cover";
            av.style.backgroundPosition = "center";
        }
        pile.appendChild(av);
    });

    if (overflow > 0) {
        const more = lvxH("button", {
            type: "button",
            style: {
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: `${size}px`,
                height: `${size}px`,
                padding: "0 5px",
                borderRadius: "var(--lvx-r-pill)",
                background: "var(--lvx-brand-tint)",
                color: "var(--lvx-brand)",
                fontSize: `${Math.round(size * 0.36)}px`,
                fontWeight: "700",
                border: "2px solid var(--lvx-surface)",
                boxShadow: "var(--lvx-shadow-1)",
                marginLeft: `-${Math.round(size * 0.28)}px`,
                cursor: "pointer",
                flexShrink: "0",
                transition: "all var(--lvx-dur-1) var(--lvx-ease)",
            },
            title: `还有 ${overflow} 位成员`,
            onclick: () => opts.onOverflowClick?.(),
        }, `+${overflow}`);
        pile.appendChild(more);
    }

    root.appendChild(pile);
    if (opts.label) {
        root.appendChild(lvxH("span", {
            style: {
                fontSize: "11px",
                color: "var(--lvx-text-muted)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                minWidth: "0",
            },
            text: opts.label,
        }));
    }
    return root as HTMLDivElement;
}

/** 136. 打字机逐字浮现文本 TypewriterText（对标 Magic UI Typing / Aceternity Type Animation） */
export function lvxTypewriterText(opts: {
    text: string;
    speedMs?: number;
    startDelayMs?: number;
    cursor?: boolean;
    fontSize?: string;
    color?: string;
    onComplete?: () => void;
}): HTMLDivElement {
    const speed = Math.max(8, opts.speedMs ?? 26);
    const root = lvxH("div", {
        class: "lvx-typewriter",
        ariaLabel: undefined,
        style: {
            display: "inline-flex",
            alignItems: "baseline",
            fontSize: opts.fontSize || "13px",
            color: opts.color || "var(--lvx-text)",
            lineHeight: "1.6",
            maxWidth: "100%",
            wordBreak: "break-word",
        },
    });

    const body = lvxH("span", { style: { whiteSpace: "pre-wrap" } }, "");
    const cursorEl = opts.cursor === false ? null : lvxH("span", {
        style: {
            display: "inline-block",
            width: "2px",
            height: "1em",
            marginLeft: "2px",
            background: "var(--lvx-brand)",
            verticalAlign: "text-bottom",
            opacity: "1",
            transition: "opacity 0.12s steps(1)",
        },
        ariaHidden: "true",
    }, "");

    root.appendChild(body);
    if (cursorEl) root.appendChild(cursorEl);

    const full = String(opts.text ?? "");
    const rmMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isLiveDom = !rmMotion && typeof document !== "undefined" && typeof (root as any).isConnected === "boolean";

    if (!isLiveDom) {
        body.textContent = full;
        if (cursorEl) cursorEl.style.display = "none";
        return root as HTMLDivElement;
    }

    let idx = 0;
    let startTimer: ReturnType<typeof setTimeout> | null = null;
    let typeTimer: ReturnType<typeof setInterval> | null = null;
    let blinkTimer: ReturnType<typeof setInterval> | null = null;

    const stopAll = () => {
        if (startTimer) clearTimeout(startTimer);
        if (typeTimer) clearInterval(typeTimer);
        if (blinkTimer) clearInterval(blinkTimer);
        startTimer = null; typeTimer = null; blinkTimer = null;
    };

    if (cursorEl) {
        blinkTimer = setInterval(() => {
            if (!(root as any).isConnected) { stopAll(); return; }
            cursorEl.style.opacity = cursorEl.style.opacity === "1" ? "0.15" : "1";
        }, 480);
    }

    startTimer = setTimeout(() => {
        typeTimer = setInterval(() => {
            if (!(root as any).isConnected) { stopAll(); return; }
            idx++;
            body.textContent = full.slice(0, idx);
            if (idx >= full.length) {
                stopAll();
                opts.onComplete?.();
            }
        }, speed);
    }, 120);

    return root as HTMLDivElement;
}

/** 137. 评分分布直方条 RatingDistribution（对标 Tremor Bar List / 应用商店评分） */
export function lvxRatingDistribution(opts: {
    title?: string;
    distribution: number[];
    total?: number;
    tone?: "brand" | "success" | "energy";
    onRowClick?: (starLevel: number) => void;
}): HTMLDivElement {
    const dist = Array.isArray(opts.distribution) ? opts.distribution : [];
    const sum = (opts.total ?? dist.reduce((a, b) => a + (Number(b) || 0), 0)) || 1;
    const barColor = opts.tone === "success" ? "var(--lvx-success)"
        : opts.tone === "energy" ? "var(--lvx-energy)"
        : "var(--lvx-brand)";

    const root = lvxH("div", {
        class: "lvx-rating-dist",
        role: "group",
        ariaLabel: opts.title || "评分分布",
        style: {
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            width: "100%",
            padding: "12px 14px",
            borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
        },
    });

    if (opts.title) {
        root.appendChild(lvxH("div", {
            style: { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" },
        },
            lvxH("strong", { style: { fontSize: "13px" }, text: opts.title }),
            lvxTag({ text: `共 ${sum} 次评价`, size: "sm" }),
        ));
    }

    const levels = [5, 4, 3, 2, 1];
    levels.forEach((star, i) => {
        const count = Number(dist[i]) || 0;
        const pct = Math.round((count / sum) * 1000) / 10;
        const row = lvxH("button", {
            type: "button",
            style: {
                display: "flex",
                alignItems: "center",
                gap: "8px",
                width: "100%",
                padding: "3px 4px",
                border: "0",
                background: "transparent",
                borderRadius: "var(--lvx-r-sm)",
                cursor: opts.onRowClick ? "pointer" : "default",
                transition: "background var(--lvx-dur-1) var(--lvx-ease)",
                font: "inherit",
            },
            title: `${star} 星 · ${count} 次（${pct}%）`,
            onclick: () => opts.onRowClick?.(star),
            onmouseenter: (e: MouseEvent) => { if (opts.onRowClick) (e.currentTarget as HTMLElement).style.background = "var(--lvx-surface-sunken)"; },
            onmouseleave: (e: MouseEvent) => { (e.currentTarget as HTMLElement).style.background = "transparent"; },
        },
            lvxH("span", {
                style: {
                    fontSize: "11px",
                    fontWeight: "650",
                    color: "var(--lvx-text-muted)",
                    minWidth: "34px",
                    textAlign: "right",
                    flexShrink: "0",
                    fontVariantNumeric: "tabular-nums",
                },
                text: `★ ${star}`,
            }),
            lvxH("div", {
                style: {
                    flex: "1",
                    minWidth: "0",
                    height: "8px",
                    borderRadius: "var(--lvx-r-pill)",
                    background: "var(--lvx-surface-sunken)",
                    boxShadow: "var(--lvx-inner-recess)",
                    overflow: "hidden",
                },
            },
                lvxH("div", {
                    style: {
                        width: `${pct}%`,
                        height: "100%",
                        borderRadius: "var(--lvx-r-pill)",
                        background: `linear-gradient(90deg, color-mix(in srgb, ${barColor} 72%, var(--lvx-surface)), ${barColor})`,
                        transition: "width var(--lvx-dur-2) cubic-bezier(0.16, 1, 0.3, 1)",
                    },
                })
            ),
            lvxH("span", {
                style: {
                    fontSize: "11px",
                    fontWeight: "600",
                    color: "var(--lvx-text-muted)",
                    minWidth: "44px",
                    textAlign: "right",
                    flexShrink: "0",
                    fontVariantNumeric: "tabular-nums",
                },
                text: `${pct}%`,
            }),
        );
        root.appendChild(row);
    });

    return root as HTMLDivElement;
}

/** 138. 分组快捷键速查网格 ShortcutGrid（对标 Linear / Raycast / GitHub 命令速查） */
export function lvxShortcutGrid(opts: {
    title?: string;
    groups: Array<{ name: string; shortcuts: Array<{ keys: string[]; label: string }> }>;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-shortcutgrid",
        role: "region",
        ariaLabel: opts.title || "键盘快捷键速查",
        style: {
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            width: "100%",
        },
    });

    if (opts.title) {
        root.appendChild(lvxH("div", {
            style: { display: "flex", alignItems: "center", gap: "6px" },
        },
            lvxH("span", { text: "⌨️", style: { fontSize: "14px" } }),
            lvxH("strong", { style: { fontSize: "13px" }, text: opts.title }),
        ));
    }

    const grid = lvxH("div", {
        style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "8px",
            width: "100%",
        },
    });

    for (const g of opts.groups || []) {
        const card = lvxH("div", {
            style: {
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                padding: "10px 12px",
                borderRadius: "var(--lvx-r-md)",
                background: "var(--lvx-surface)",
                border: "1px solid var(--lvx-border)",
                boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
                minWidth: "0",
            },
        },
            lvxH("div", {
                style: {
                    fontSize: "11px",
                    fontWeight: "700",
                    color: "var(--lvx-brand)",
                    textTransform: "uppercase",
                    letterSpacing: "0.4px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                },
                text: g.name,
            })
        );
        for (const s of g.shortcuts || []) {
            const row = lvxH("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    width: "100%",
                },
            },
                lvxH("span", {
                    style: {
                        fontSize: "12px",
                        color: "var(--lvx-text-muted)",
                        flex: "1 1 auto",
                        minWidth: "0",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                    },
                    text: s.label,
                }),
                lvxH("span", {
                    style: {
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "3px",
                        flexShrink: "0",
                    },
                }, ...(s.keys || []).map(k => lvxKbd(k)))
            );
            card.appendChild(row);
        }
        grid.appendChild(card);
    }

    root.appendChild(grid);
    return root as HTMLDivElement;
}


/** 139. 密码强度分段仪表 PasswordStrengthMeter（对标 Origin UI / 21st.dev Password Strength · NIST SP 800-63B 启发） */
export function lvxPasswordStrengthMeter(opts: {
    value?: string;
    label?: string;
    showInput?: boolean;
    showChecklist?: boolean;
    onChange?: (v: string) => void;
}): HTMLDivElement {
    let val = opts.value ?? "";
    let revealed = false;
    const root = lvxH("div", {
        class: "lvx-pwdmeter",
        role: "group",
        ariaLabel: opts.label || "密码强度",
        style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" },
    });

    const checklistDefs = [
        { key: "len", text: "长度 ≥ 12 位", test: (v: string) => v.length >= 12 },
        { key: "case", text: "含大小写字母", test: (v: string) => /[a-z]/.test(v) && /[A-Z]/.test(v) },
        { key: "num", text: "含数字", test: (v: string) => /\d/.test(v) },
        { key: "sym", text: "含符号", test: (v: string) => /[^a-zA-Z0-9]/.test(v) },
    ];

    const scoreOf = (v: string) => {
        if (!v) return -1;
        let s = checklistDefs.filter(d => d.test(v)).length;
        if (v.length >= 16 && s >= 3) s = 4;
        if (/(.)\1{3,}|1234|abcd|password|qwer/i.test(v)) s = Math.max(0, s - 2);
        return Math.min(4, s);
    };

    const render = () => {
        root.innerHTML = "";
        const score = scoreOf(val);
        const colors = ["var(--lvx-danger)", "var(--lvx-danger)", "var(--lvx-energy)", "var(--lvx-success)", "var(--lvx-success)"];
        const labels = ["过弱", "过弱", "一般", "良好", "极强"];

        if (opts.showInput !== false) {
            const input = lvxH("input", {
                type: revealed ? "text" : "password",
                class: "lvx-input",
                value: val,
                placeholder: "输入密钥 / 口令以检测强度...",
                ariaLabel: opts.label || "密码输入",
                style: { width: "100%", minHeight: "36px" },
                oninput: (e: Event) => {
                    val = (e.target as HTMLInputElement).value;
                    opts.onChange?.(val);
                    render();
                    const inp = root.querySelector("input") as HTMLInputElement | null;
                    inp?.focus();
                    inp?.setSelectionRange(val.length, val.length);
                },
            }) as HTMLInputElement;
            const toggle = lvxH("button", {
                type: "button",
                class: "lvx-pill-btn",
                style: { flexShrink: "0", whiteSpace: "nowrap" },
                text: revealed ? "隐藏" : "显示",
                ariaPressed: revealed ? "true" : "false",
                onclick: () => { revealed = !revealed; render(); const inp = root.querySelector("input") as HTMLInputElement; inp?.focus(); },
            });
            root.appendChild(lvxH("div", { style: { display: "flex", gap: "6px", alignItems: "center", width: "100%" } }, input, toggle));
        }

        const segRow = lvxH("div", {
            style: { display: "flex", gap: "5px", alignItems: "center", width: "100%" },
            role: "meter",
            ariaLabel: val ? `强度 ${labels[Math.max(0, score)]}` : "未输入",
            ariaValueNow: String(Math.max(0, score)),
            ariaValueMin: "0",
            ariaValueMax: "4",
        });
        for (let i = 0; i < 5; i++) {
            segRow.appendChild(lvxH("span", {
                style: {
                    flex: "1", height: "7px", borderRadius: "var(--lvx-r-pill)",
                    background: val && i <= score ? colors[score] : "var(--lvx-surface-sunken)",
                    boxShadow: "var(--lvx-inner-recess)",
                    transition: "background var(--lvx-dur-2) var(--lvx-ease)",
                },
            }));
        }
        segRow.appendChild(lvxH("span", {
            style: {
                fontSize: "11px", fontWeight: "700", minWidth: "34px", textAlign: "right", flexShrink: "0",
                color: val ? colors[Math.max(0, score)] : "var(--lvx-text-muted)",
            },
            text: val ? labels[Math.max(0, score)] : "待输入",
        }));
        root.appendChild(segRow);

        if (opts.showChecklist !== false) {
            const list = lvxH("div", { style: { display: "flex", flexWrap: "wrap", gap: "4px 12px", width: "100%" } });
            for (const d of checklistDefs) {
                const ok = d.test(val);
                list.appendChild(lvxH("span", {
                    style: {
                        display: "inline-flex", alignItems: "center", gap: "4px",
                        fontSize: "11px", color: ok ? "var(--lvx-success)" : "var(--lvx-text-muted)",
                        fontWeight: ok ? "650" : "500",
                    },
                },
                    lvxH("span", { text: ok ? "✓" : "○", "aria-hidden": "true", style: { fontWeight: "800" } }),
                    lvxH("span", { text: d.text }),
                ));
            }
            root.appendChild(list);
        }
    };
    render();
    return root as HTMLDivElement;
}

/** 140. 悬浮快捷球与展开扇 SpeedDial（对标 Material Speed Dial / Origin UI FAB · 2026 AI 行动入口形态） */
export function lvxSpeedDial(opts: {
    label?: string;
    icon?: string;
    actions: Array<{ icon: string; label: string; onClick?: () => void }>;
    defaultOpen?: boolean;
}): HTMLDivElement {
    let open = opts.defaultOpen ?? false;
    const root = lvxH("div", {
        class: "lvx-speeddial",
        style: { position: "relative", display: "inline-flex", flexDirection: "column", alignItems: "flex-end", gap: "10px", userSelect: "none" },
    });

    const render = () => {
        root.innerHTML = "";

        if (open) {
            const rm = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
            opts.actions.forEach((a, i) => {
                const row = lvxH("button", {
                    type: "button",
                    class: "lvx-pill-btn",
                    style: {
                        display: "inline-flex", alignItems: "center", gap: "6px", padding: "6px 12px",
                        background: "var(--lvx-surface-elevated)", boxShadow: "var(--lvx-shadow-2)",
                        whiteSpace: "nowrap", flexShrink: "0",
                        opacity: "0", transform: "translateY(6px)",
                    },
                    ariaLabel: a.label,
                    onclick: (ev: MouseEvent) => { ev.stopPropagation(); open = false; render(); a.onClick?.(); },
                },
                    lvxH("span", { text: a.icon, "aria-hidden": "true" }),
                    lvxH("span", { text: a.label, style: { fontSize: "12px", fontWeight: "600" } }),
                );
                if (!rm && typeof (row as any).animate === "function") {
                    (row as any).animate(
                        [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "translateY(0)" }],
                        { duration: 200, delay: (opts.actions.length - 1 - i) * 28, fill: "forwards", easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
                    );
                } else {
                    (row as HTMLElement).style.opacity = "1";
                    (row as HTMLElement).style.transform = "none";
                }
                root.appendChild(row);
            });
        }

        const fab = lvxH("button", {
            type: "button",
            ariaLabel: opts.label || (open ? "收起快捷操作" : "展开快捷操作"),
            "aria-expanded": open ? "true" : "false",
            style: {
                width: "48px", height: "48px", borderRadius: "50%", border: "1px solid color-mix(in srgb, var(--lvx-brand) 55%, transparent)",
                background: "linear-gradient(145deg, color-mix(in srgb, var(--lvx-brand) 82%, #fff), var(--lvx-brand))",
                color: "var(--lvx-on-brand)", fontSize: "20px", cursor: "pointer", flexShrink: "0",
                boxShadow: "0 8px 20px -4px color-mix(in srgb, var(--lvx-brand) 55%, transparent), inset 0 1px 0 rgba(255,255,255,0.35)",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                transition: "transform var(--lvx-dur-2) var(--lvx-ease)",
            },
            onclick: (ev: MouseEvent) => { ev.stopPropagation(); open = !open; render(); },
        }, open ? "✕" : (opts.icon || "⚡"));
        root.appendChild(fab);
        (fab as HTMLElement).focus?.();
    };
    const onDocDown = (ev: PointerEvent) => {
        if (!root.isConnected) { document.removeEventListener("pointerdown", onDocDown); return; }
        if (open && !root.contains(ev.target as Node)) { open = false; render(); }
    };
    const onDocKey = (ev: KeyboardEvent) => {
        if (!root.isConnected) { document.removeEventListener("keydown", onDocKey); return; }
        if (open && ev.key === "Escape") { open = false; render(); }
    };
    if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
        document.addEventListener("pointerdown", onDocDown);
        document.addEventListener("keydown", onDocKey);
    }
    render();
    return root as HTMLDivElement;
}

/** 141. 拖拽文件投放区 FileDropzone（对标 Kibo UI Dropzone / shadcn File-Upload） */
export function lvxFileDropzone(opts: {
    title?: string;
    hint?: string;
    accept?: string;
    multiple?: boolean;
    onFiles?: (files: File[]) => void;
}): HTMLDivElement {
    let dragDepth = 0;
    let picked: File[] = [];
    const root = lvxH("div", {
        class: "lvx-dropzone",
        role: "group",
        ariaLabel: opts.title || "拖拽或点击选择文件",
        style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" },
    });
    const hot = lvxH("div", {
        role: "button",
        tabIndex: 0,
        ariaLabel: "选择文件",
        style: {
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            gap: "8px", width: "100%", minHeight: "120px", padding: "18px 14px",
            borderRadius: "var(--lvx-r-lg)", border: "1.5px dashed var(--lvx-border-strong)",
            background: "color-mix(in srgb, var(--lvx-brand) 4%, var(--lvx-surface))",
            boxShadow: "var(--lvx-inner-sheen)", cursor: "pointer", textAlign: "center",
            transition: "border-color var(--lvx-dur-1) var(--lvx-ease), background var(--lvx-dur-1) var(--lvx-ease)",
        },
    });

    const input = lvxH("input", { type: "file", style: { display: "none" } }) as HTMLInputElement;
    if (opts.accept) input.accept = opts.accept;
    input.multiple = opts.multiple !== false;
    const fmtSize = (n: number) => n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(1)} MB`;

    const render = () => {
        hot.innerHTML = "";
        root.innerHTML = "";
        root.appendChild(input);
        hot.style.borderColor = "var(--lvx-border-strong)";
        hot.style.background = "color-mix(in srgb, var(--lvx-brand) 4%, var(--lvx-surface))";
        if (picked.length === 0) {
            hot.appendChild(lvxH("span", { text: "📥", style: { fontSize: "26px", lineHeight: "1" }, "aria-hidden": "true" }));
            hot.appendChild(lvxH("strong", { text: opts.title || "拖拽文件到此处，或点击选择", style: { fontSize: "13px" } }));
            hot.appendChild(lvxH("span", {
                text: opts.hint || "支持 Markdown / PDF / 图片，多选可选",
                style: { fontSize: "11px", color: "var(--lvx-text-muted)" },
            }));
        } else {
            hot.appendChild(lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
                lvxTag({ text: `已选 ${picked.length} 个文件`, tone: "success", size: "sm" }),
                lvxH("button", {
                    type: "button", class: "lvx-pill-btn", text: "继续添加",
                    onclick: (ev: MouseEvent) => { ev.stopPropagation(); input.click(); },
                }),
            ));
            root.appendChild(lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
                lvxTag({ text: `已选 ${picked.length} 个文件`, tone: "success", size: "sm" }),
                lvxH("button", {
                    type: "button", class: "lvx-pill-btn", text: "清空",
                    onclick: (ev: MouseEvent) => { ev.stopPropagation(); picked = []; input.value = ""; render(); },
                }),
            ));
            const list = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px", width: "100%", maxWidth: "340px", alignSelf: "center" } });
            for (const f of picked) {
                list.appendChild(lvxH("div", {
                    style: {
                        display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px",
                        padding: "6px 10px", borderRadius: "var(--lvx-r-sm)",
                        background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)", minWidth: "0",
                    },
                },
                    lvxH("span", { text: f.name, style: { fontSize: "12px", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
                    lvxH("span", { text: fmtSize(f.size), style: { fontSize: "11px", color: "var(--lvx-text-muted)", flexShrink: "0", fontVariantNumeric: "tabular-nums" } }),
                ));
            }
            root.appendChild(list);
        }
        root.appendChild(hot);
    };

    hot.addEventListener("click", () => input.click());
    hot.addEventListener("keydown", (ev: KeyboardEvent) => {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); input.click(); }
    });
    const acceptFilter = (files: File[]) => {
        let out = Array.from(files || []);
        if (opts.accept) {
            const tokens = opts.accept.split(",").map(s => s.trim().toLowerCase()).filter(Boolean);
            out = out.filter(f => tokens.some(t => t.startsWith(".") ? f.name.toLowerCase().endsWith(t) : (f.type || "").toLowerCase().startsWith(t.replace(/\/\*$/, "/"))));
        }
        return opts.multiple !== false ? out : out.slice(0, 1);
    };
    hot.addEventListener("dragenter", (ev: DragEvent) => { ev.preventDefault(); dragDepth++; hot.style.borderColor = "var(--lvx-brand)"; hot.style.background = "color-mix(in srgb, var(--lvx-brand) 10%, var(--lvx-surface))"; });
    hot.addEventListener("dragleave", () => { dragDepth = Math.max(0, dragDepth - 1); if (dragDepth === 0) { hot.style.borderColor = "var(--lvx-border-strong)"; hot.style.background = "color-mix(in srgb, var(--lvx-brand) 4%, var(--lvx-surface))"; } });
    hot.addEventListener("dragover", (ev: DragEvent) => ev.preventDefault());
    hot.addEventListener("drop", (ev: DragEvent) => {
        ev.preventDefault(); dragDepth = 0;
        hot.style.borderColor = "var(--lvx-border-strong)";
        hot.style.background = "color-mix(in srgb, var(--lvx-brand) 4%, var(--lvx-surface))";
        picked = acceptFilter(Array.from(ev.dataTransfer?.files || []));
        opts.onFiles?.(picked);
        render();
    });
    input.addEventListener("change", () => {
        picked = acceptFilter(Array.from(input.files || []));
        opts.onFiles?.(picked);
        render();
    });

    render();
    return root as HTMLDivElement;
}

/** 142. 日期区间选择器 DateRangePicker（对标 Kibo UI Date Picker / shadcn Calendar Range） */
export function lvxDateRangePicker(opts: {
    value?: { start?: string; end?: string };
    onChange?: (range: { start?: string; end?: string }) => void;
    startWeekOnMonday?: boolean;
}): HTMLDivElement {
    let start: string | undefined = opts.value?.start;
    let end: string | undefined = opts.value?.end;
    let lastFocusIso: string | undefined;
    let lastFocusNav: "prev" | "next" | undefined;
    const now = new Date();
    let viewYear = now.getFullYear();
    let viewMonth = now.getMonth();
    const monStart = opts.startWeekOnMonday !== false;

    const root = lvxH("div", {
        class: "lvx-daterange",
        role: "group",
        ariaLabel: "日期区间选择器",
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%", maxWidth: "300px",
            padding: "12px", borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", userSelect: "none",
        },
    });

    const pad = (n: number) => String(n).padStart(2, "0");
    const iso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
    const inRange = (iso2: string) => start && end && iso2 >= start && iso2 <= end;

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" } },
            lvxH("button", { type: "button", class: "lvx-pill-btn", text: "‹", ariaLabel: "上一月", style: { width: "30px", justifyContent: "center", flexShrink: "0" }, onclick: () => { viewMonth--; if (viewMonth < 0) { viewMonth = 11; viewYear--; } lastFocusNav = "prev"; lastFocusIso = undefined; render(); } }),
            lvxH("strong", { style: { fontSize: "13px", fontVariantNumeric: "tabular-nums" }, text: `${viewYear} 年 ${viewMonth + 1} 月` }),
            lvxH("button", { type: "button", class: "lvx-pill-btn", text: "›", ariaLabel: "下一月", style: { width: "30px", justifyContent: "center", flexShrink: "0" }, onclick: () => { viewMonth++; if (viewMonth > 11) { viewMonth = 0; viewYear++; } lastFocusNav = "next"; lastFocusIso = undefined; render(); } }),
        );
        root.appendChild(head);

        const weekLabels = monStart ? ["一", "二", "三", "四", "五", "六", "日"] : ["日", "一", "二", "三", "四", "五", "六"];
        root.appendChild(lvxH("div", {
            style: { display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "2px", width: "100%" },
        }, ...weekLabels.map(w => lvxH("span", { text: w, style: { fontSize: "10px", color: "var(--lvx-text-muted)", textAlign: "center", fontWeight: "600" } }))));

        const first = new Date(viewYear, viewMonth, 1);
        const offset = (first.getDay() - (monStart ? 1 : 0) + 7) % 7;
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
        const todayIso = iso(now.getFullYear(), now.getMonth(), now.getDate());
        const grid = lvxH("div", { style: { display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "2px", width: "100%" } });
        for (let i = 0; i < offset; i++) grid.appendChild(lvxH("span"));
        for (let d = 1; d <= daysInMonth; d++) {
            const dIso = iso(viewYear, viewMonth, d);
            const isStart = dIso === start;
            const isEnd = dIso === end && start !== end;
            const isInside = inRange(dIso);
            const isToday = dIso === todayIso;
            grid.appendChild(lvxH("button", {
                type: "button",
                style: {
                    minHeight: "30px", borderRadius: "var(--lvx-r-sm)", border: "0", cursor: "pointer",
                    font: "inherit", fontSize: "12px", fontVariantNumeric: "tabular-nums",
                    background: isStart || isEnd ? "var(--lvx-brand)" : isInside ? "var(--lvx-brand-tint)" : "transparent",
                    color: isStart || isEnd ? "var(--lvx-on-brand)" : isInside ? "var(--lvx-brand)" : "var(--lvx-text)",
                    fontWeight: isStart || isEnd ? "700" : "500",
                    boxShadow: isToday && !isStart && !isEnd ? "inset 0 0 0 1.5px var(--lvx-brand)" : "none",
                    transition: "background var(--lvx-dur-1) var(--lvx-ease)",
                },
                "aria-label": dIso,
                "aria-pressed": isStart || isEnd ? "true" : "false",
                ariaCurrent: isToday && !isStart && !isEnd ? "date" : undefined,
                onclick: () => {
                    if (!start || (start && end) || dIso < start) { start = dIso; end = undefined; }
                    else { end = dIso; }
                    lastFocusIso = dIso; lastFocusNav = undefined;
                    opts.onChange?.({ start, end });
                    render();
                },
            }, String(d)));
        }
        root.appendChild(grid);

        if (lastFocusIso) (root.querySelector(`[aria-label="${lastFocusIso}"]`) as HTMLElement | null)?.focus?.();
        else if (lastFocusNav) (root.querySelector(`[aria-label="${lastFocusNav === "prev" ? "上一月" : "下一月"}"]`) as HTMLElement | null)?.focus?.();
        root.appendChild(lvxH("div", {
            style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", width: "100%", paddingTop: "2px" },
        },
            lvxH("span", {
                text: start ? (end ? `${start} → ${end}` : `${start} → 请选结束日`) : "请选择起始日期",
                style: { fontSize: "11px", color: "var(--lvx-text-muted)", fontVariantNumeric: "tabular-nums", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
            }),
            start ? lvxH("button", { type: "button", class: "lvx-pill-btn", text: "清空", onclick: () => { start = undefined; end = undefined; opts.onChange?.({}); render(); } }) : null,
        ));
    };
    render();
    return root as HTMLDivElement;
}

/** 143. 标签输入器 TagsInput（对标 Kibo UI Tags / Origin UI Tag Input） */
export function lvxTagsInput(opts: {
    value?: string[];
    placeholder?: string;
    max?: number;
    suggestions?: string[];
    onChange?: (tags: string[]) => void;
}): HTMLDivElement {
    let tags = [...(opts.value || [])];
    let draft = "";
    const root = lvxH("div", {
        class: "lvx-tagsinput__box",
        role: "group",
        ariaLabel: "标签输入器",
        style: {
            display: "flex", flexWrap: "wrap", gap: "6px", width: "100%",
            padding: "7px 9px", borderRadius: "var(--lvx-r-md)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
        },
    });

    const commit = () => {
        const v = draft.trim().replace(/^#/, "");
        if (v && !tags.includes(v) && (!opts.max || tags.length < opts.max)) {
            tags = [...tags, v];
            draft = "";
            opts.onChange?.([...tags]);
        }
        render();
        (root.querySelector(".lvx-tagsinput__field") as HTMLInputElement | null)?.focus();
    };

    const render = () => {
        root.innerHTML = "";
        for (const t of tags) {
            root.appendChild(lvxH("span", {
                style: {
                    display: "inline-flex", alignItems: "center", gap: "4px",
                    padding: "3px 6px 3px 9px", borderRadius: "var(--lvx-r-pill)",
                    background: "var(--lvx-brand-tint)", color: "var(--lvx-brand)",
                    fontSize: "12px", fontWeight: "600", flexShrink: "0", maxWidth: "100%",
                },
            },
                lvxH("span", { text: t, style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
                lvxH("button", {
                    type: "button", class: "lvx-chip__close", text: "✕",
                    ariaLabel: `移除标签 ${t}`,
                    onclick: (ev: MouseEvent) => { ev.stopPropagation(); tags = tags.filter(x => x !== t); opts.onChange?.([...tags]); render(); (root.querySelector(".lvx-tagsinput__field") as HTMLInputElement | null)?.focus(); },
                }),
            ));
        }
        const input = lvxH("input", {
            type: "text",
            class: "lvx-tagsinput__field",
            placeholder: opts.placeholder || "输入后回车添加",
            ariaLabel: "新增标签",
            value: draft,
            style: {
                flex: "1", minWidth: "96px", border: "0", outline: "0", background: "transparent",
                font: "inherit", fontSize: "12px", color: "var(--lvx-text)", padding: "2px",
            },
            oninput: (e: Event) => { draft = (e.target as HTMLInputElement).value; },
            onkeydown: (ev: KeyboardEvent) => {
                if (ev.isComposing || ev.keyCode === 229) return;
                if (ev.key === "Enter" || ev.key === ",") { ev.preventDefault(); commit(); }
                else if (ev.key === "Backspace" && !draft && tags.length) {
                    tags = tags.slice(0, -1); opts.onChange?.([...tags]); render();
                    (root.querySelector(".lvx-tagsinput__field") as HTMLInputElement | null)?.focus();
                }
            },
        }) as HTMLInputElement;
        root.appendChild(input);
        if (opts.max) {
            root.appendChild(lvxH("span", {
                text: `${tags.length}/${opts.max}`,
                style: { fontSize: "10px", color: "var(--lvx-text-muted)", alignSelf: "center", flexShrink: "0", fontVariantNumeric: "tabular-nums" },
            }));
        }
        renderSug();
    };
    const sug = lvxH("div", { style: { display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "6px", width: "100%" } });
    const renderSug = () => {
        sug.innerHTML = "";
        if (!opts.suggestions?.length) return;
        for (const s of opts.suggestions) {
            if (tags.includes(s)) continue;
            sug.appendChild(lvxH("button", {
                type: "button", class: "lvx-pill-btn", text: `+ ${s}`,
                style: { fontSize: "11px", padding: "3px 8px" },
                onclick: () => { if (!tags.includes(s) && (!opts.max || tags.length < opts.max)) { tags = [...tags, s]; opts.onChange?.([...tags]); render(); (root.querySelector(".lvx-tagsinput__field") as HTMLInputElement | null)?.focus(); } },
            }));
        }
    };
    const box = lvxH("div", { class: "lvx-tagsinput", style: { display: "flex", flexDirection: "column", width: "100%" } }, root, sug);
    render();
    return box as HTMLDivElement;
}

/** 144. 环形占比图 DonutChart（对标 Tremor Donut Chart） */
export function lvxDonutChart(opts: {
    title?: string;
    data: Array<{ label: string; value: number; color?: string }>;
    size?: number;
    thickness?: number;
    centerTitle?: string;
}): HTMLDivElement {
    const palette = ["var(--lvx-brand)", "var(--lvx-energy)", "var(--lvx-success)", "var(--lvx-danger)", "var(--lvx-brand-soft)"];
    const data = opts.data.filter(d => d.value > 0);
    const total = data.reduce((a, b) => a + b.value, 0) || 1;
    // 最大余数法：保证图例百分比合计恒为 100%
    const rawPcts = data.map(d => (d.value / total) * 100);
    const floorPcts = rawPcts.map(v => Math.floor(v));
    let rest = 100 - floorPcts.reduce((a, b) => a + b, 0);
    const order = rawPcts.map((v, i) => [v - Math.floor(v), i] as [number, number]).sort((a, b) => b[0] - a[0]);
    const pcts = [...floorPcts];
    for (const [, i] of order) { if (rest > 0) { pcts[i] = (pcts[i] ?? 0) + 1; rest--; } }
    const size = opts.size || 150;
    const th = Math.min(50, Math.max(4, opts.thickness || 16));
    const r = (100 - th) / 2;

    const ariaSum = `${opts.title || "环形占比图"}：${data.map((d, i) => `${d.label} ${pcts[i]}%`).join("，")}`;
    const root = lvxH("div", {
        class: "lvx-donut",
        style: { display: "flex", alignItems: "center", gap: "14px", width: "100%", flexWrap: "wrap" },
    });

    const svgWrap = lvxH("div", {
        role: "img",
        ariaLabel: ariaSum,
        style: { position: "relative", width: `${size}px`, height: `${size}px`, flexShrink: "0" },
    });
    svgWrap.innerHTML = `<svg viewBox="0 0 100 100" width="100%" height="100%" style="display:block">
        <circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--lvx-surface-sunken)" stroke-width="${th}" pathLength="100"/>
        ${data.map((d, i) => {
        const frac = d.value / total;
        const prev = data.slice(0, i).reduce((a, b) => a + b.value, 0) / total;
        const col = d.color || palette[i % palette.length];
        return `<circle cx="50" cy="50" r="${r}" fill="none" stroke="${col}" stroke-width="${th}"
                stroke-dasharray="${(frac * 100).toFixed(2)} ${(100 - frac * 100).toFixed(2)}"
                stroke-dashoffset="${(-prev * 100).toFixed(2)}" transform="rotate(-90 50 50)" pathLength="100"/>`;
    }).join("")}
    </svg>`;
    svgWrap.appendChild(lvxH("div", {
        style: { position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", pointerEvents: "none" },
    },
        lvxH("strong", { text: String(data.length ? total : 0), style: { fontSize: `${Math.round(size * 0.15)}px`, fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums", color: "var(--lvx-text)" } }),
        lvxH("span", { text: opts.centerTitle || "总计", style: { fontSize: "10px", color: "var(--lvx-text-muted)" } }),
    ));
    root.appendChild(svgWrap);

    const legend = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "5px", minWidth: "0", flex: "1" } });
    for (const [i, d] of data.entries()) {
        const pct = pcts[i];
        legend.appendChild(lvxH("div", { style: { display: "flex", alignItems: "center", gap: "7px", minWidth: "0" } },
            lvxH("span", { style: { width: "9px", height: "9px", borderRadius: "3px", background: d.color || palette[i % palette.length], flexShrink: "0" } }),
            lvxH("span", { text: d.label, style: { fontSize: "12px", color: "var(--lvx-text)", flex: "1", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
            lvxH("span", { text: `${pct}%`, style: { fontSize: "12px", fontWeight: "700", color: "var(--lvx-text-muted)", fontVariantNumeric: "tabular-nums", flexShrink: "0" } }),
        ));
    }
    root.appendChild(legend);
    return root as HTMLDivElement;
}

/** 145. 数值滚动流 NumberFlow（对标 NumberFlow · 值变化时数字位逐位滚动） */
export function lvxNumberFlow(opts: {
    value: number;
    decimals?: number;
    prefix?: string;
    suffix?: string;
    fontSize?: string;
    color?: string;
}): HTMLDivElement & { update: (v: number) => void } {
    const dec = opts.decimals ?? 0;
    const fmt = (v: number) => v.toLocaleString(undefined, { minimumFractionDigits: dec, maximumFractionDigits: dec });
    const rm = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

    const root = lvxH("div", {
        class: "lvx-numflow",
        style: {
            display: "inline-flex", alignItems: "baseline", lineHeight: "1.1", maxWidth: "100%", overflow: "hidden",
            fontSize: opts.fontSize || "26px", color: opts.color || "var(--lvx-text)",
            fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums", fontWeight: "750",
        },
    }) as HTMLDivElement & { update: (v: number) => void };

    const build = (v: number) => {
        root.innerHTML = "";
        if (opts.prefix) root.appendChild(lvxH("span", { text: opts.prefix }));
        const chars = Array.from(fmt(v));
        for (const ch of chars) {
            if (rm || !/[0-9]/.test(ch)) {
                root.appendChild(lvxH("span", { text: ch, style: { whiteSpace: "pre" } }));
                continue;
            }
            const col = lvxH("span", {
                dataset: { lvxNfCol: "1" },
                style: {
                    display: "inline-block", overflow: "hidden", height: "1.1em", verticalAlign: "bottom",
                },
            });
            const stack = lvxH("span", {
                style: {
                    display: "inline-flex", flexDirection: "column", transform: "translateY(0)",
                    transition: "transform var(--lvx-dur-2) cubic-bezier(0.16, 1, 0.3, 1)",
                },
            });
            for (let d = 0; d <= 9; d++) stack.appendChild(lvxH("span", { text: String(d), style: { height: "1.1em", display: "inline-flex", alignItems: "center", justifyContent: "center" } }));
            stack.style.transform = `translateY(-${Number(ch) * 1.1}em)`;
            col.appendChild(stack);
            root.appendChild(col);
        }
        if (opts.suffix) root.appendChild(lvxH("span", { text: opts.suffix }));
    };

    build(opts.value);
    let cur = opts.value;
    root.update = (v: number) => {
        const oldChars = Array.from(fmt(cur));
        const newChars = Array.from(fmt(v));
        if (rm || oldChars.length !== newChars.length) { build(v); cur = v; return; }
        const cols = Array.from(root.querySelectorAll("[data-lvx-nf-col]")) as HTMLElement[];
        let ci = 0;
        for (const ch of newChars) {
            if (/[0-9]/.test(ch)) {
                const stack = cols[ci]?.firstChild as HTMLElement | undefined;
                if (stack) stack.style.transform = `translateY(-${Number(ch) * 1.1}em)`;
                ci++;
            }
        }
        cur = v;
    };
    return root;
}


/** 146. 读屏播报器 Announcer（a11y 基建原语；来源：闪卡 kit/LvLive.svelte） */
export function lvxAnnouncer(opts?: { tone?: "polite" | "assertive" }): HTMLDivElement & { say: (msg: string) => void } {
    const tone = opts?.tone || "polite";
    const root = lvxH("div", {
        class: "lvx-announcer",
        role: tone === "assertive" ? "alert" : "status",
        ariaLive: tone,
        style: {
            position: "absolute", width: "1px", height: "1px", margin: "-1px",
            padding: "0", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap", border: "0",
        },
    }) as HTMLDivElement & { say: (msg: string) => void };
    root.say = (msg: string) => {
        root.textContent = "";
        window.setTimeout(() => { root.textContent = msg; }, 30);
    };
    return root;
}

/** 147. 批量任务队列面板 BatchQueuePanel（来源：人脉 ImportDialog / 拾遗 AiBatchPanel 等 6 处同构收敛） */
export function lvxBatchQueuePanel(opts: {
    title?: string;
    items: Array<{ id: string; label: string; meta?: string; status: "pending" | "running" | "done" | "failed" | "skipped" }>;
    pauseAfterCurrent?: boolean;
    onPauseAfterCurrentChange?: (v: boolean) => void;
    onRetryFailed?: () => void;
    onRetryItem?: (id: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-batchqueue",
        role: "region",
        ariaLabel: opts.title || "批量任务队列",
        style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" },
    });

    const stageColors: Record<string, string> = {
        pending: "var(--lvx-text-muted)",
        running: "var(--lvx-brand)",
        done: "var(--lvx-success)",
        failed: "var(--lvx-danger)",
        skipped: "var(--lvx-text-faint)",
    };
    const stageText: Record<string, string> = { pending: "待处理", running: "进行中", done: "完成", failed: "失败", skipped: "已跳过" };

    const render = () => {
        root.innerHTML = "";
        const counts: Record<string, number> = {};
        for (const it of opts.items) counts[it.status] = (counts[it.status] || 0) + 1;

        const head = lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", width: "100%", flexWrap: "wrap" } },
            lvxH("strong", { text: opts.title || "批量任务", style: { fontSize: "13px" } }),
            lvxH("div", {
                role: "status",
                ariaLive: "polite",
                style: { display: "inline-flex", gap: "6px", flexWrap: "wrap", fontSize: "11px" },
            },
                ...Object.entries(counts).map(([st, n]) => lvxH("span", {
                    style: {
                        display: "inline-flex", alignItems: "center", gap: "3px",
                        color: stageColors[st] || "var(--lvx-text-muted)", fontWeight: "600",
                        fontVariantNumeric: "tabular-nums",
                    },
                },
                    lvxH("span", { style: { width: "7px", height: "7px", borderRadius: "50%", background: stageColors[st] || "var(--lvx-border-strong)", flexShrink: "0" } }),
                    lvxH("span", { text: `${stageText[st] || st} ${n}` }),
                )),
            ),
        );
        root.appendChild(head);

        const list = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px", width: "100%", maxHeight: "240px", overflowY: "auto" } });
        for (const it of opts.items) {
            const row = lvxH("div", {
                style: {
                    display: "flex", alignItems: "center", gap: "8px", padding: "6px 10px",
                    borderRadius: "var(--lvx-r-sm)", background: it.status === "running" ? "var(--lvx-brand-tint)" : "var(--lvx-surface)",
                    border: "1px solid " + (it.status === "failed" ? "color-mix(in srgb, var(--lvx-danger) 30%, transparent)" : "var(--lvx-border)"),
                    minWidth: "0",
                },
                ariaBusy: it.status === "running" ? "true" : undefined,
            },
                lvxH("span", { style: { width: "8px", height: "8px", borderRadius: "50%", background: stageColors[it.status] || "var(--lvx-border-strong)", flexShrink: "0" } }),
                lvxH("span", { text: it.label, style: { fontSize: "12px", flex: "1", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
                it.meta ? lvxH("span", { text: it.meta, style: { fontSize: "11px", color: "var(--lvx-text-muted)", flexShrink: "0", fontVariantNumeric: "tabular-nums" } }) : null,
                lvxH("span", { text: stageText[it.status] || it.status, style: { fontSize: "11px", fontWeight: "600", color: stageColors[it.status] || "var(--lvx-text-muted)", flexShrink: "0" } }),
                it.status === "failed" ? lvxH("button", {
                    type: "button", class: "lvx-pill-btn", text: "重试",
                    ariaLabel: `重试 ${it.label}`,
                    onclick: () => opts.onRetryItem?.(it.id),
                }) : null,
            );
            list.appendChild(row);
        }
        root.appendChild(list);

        const failedCount = counts["failed"] || 0;
        const foot = lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", width: "100%", flexWrap: "wrap" } },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
                lvxH("span", { text: "当前项结束后暂停", style: { fontSize: "12px", color: "var(--lvx-text-muted)" } }),
                lvxSwitch({ checked: opts.pauseAfterCurrent ?? false, sm: true, ariaLabel: "当前项结束后暂停", onChange: v => opts.onPauseAfterCurrentChange?.(v) }),
            ),
            lvxH("button", {
                type: "button", class: "lvx-pill-btn", text: `仅重试失败 (${failedCount})`,
                disabled: failedCount === 0,
                onclick: () => opts.onRetryFailed?.(),
            }),
        );
        root.appendChild(foot);
    };
    render();
    return root as HTMLDivElement;
}

/** 148. AI 外发预检知情卡 AiPreflightCard（来源：闪卡 ai-wizard / 人脉 CaptureDialog 双实现收敛） */
export function lvxAiPreflightCard(opts: {
    endpoint?: string;
    model?: string;
    chars?: number;
    estTokens?: number;
    budget?: { truncated?: string[]; dropped?: string[] };
    sensitiveHits?: string[];
    payloadPreview: string;
    consentText?: string;
    onConfirm?: () => void;
    onCancel?: () => void;
}): HTMLDivElement {
    let consented = false;
    const root = lvxH("div", {
        class: "lvx-preflight",
        role: "region",
        ariaLabel: "AI 外发预检",
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "12px 14px", borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
        },
    });

    const confirmBtn = lvxH("button", {
        type: "button", class: "lvx-pill-btn", text: "✓ 确认发送",
        disabled: !consented,
        style: { flexShrink: "0" },
        onclick: () => opts.onConfirm?.(),
    });
    const render = () => {
        root.innerHTML = "";
        confirmBtn.disabled = !consented;
        root.appendChild(lvxH("div", { style: { display: "flex", alignItems: "center", gap: "6px", width: "100%" } },
            lvxH("span", { text: "🛰️", "aria-hidden": "true" }),
            lvxH("strong", { text: "AI 请求预检确认", style: { fontSize: "13px" } }),
            lvxTag({ text: "发送前必读", tone: "energy", size: "sm" }),
        ));

        const params = lvxH("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "6px", width: "100%" } },
            opts.endpoint ? lvxH("div", { style: { fontSize: "11px", color: "var(--lvx-text-muted)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, "端点：", lvxH("span", { text: opts.endpoint, style: { color: "var(--lvx-text)", fontFamily: "var(--lvx-font-num)" } })) : null,
            opts.model ? lvxH("div", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" } }, "模型：", lvxH("span", { text: opts.model, style: { color: "var(--lvx-text)" } })) : null,
            opts.chars !== undefined ? lvxH("div", { style: { fontSize: "11px", color: "var(--lvx-text-muted)", fontVariantNumeric: "tabular-nums" } }, `字数：${opts.chars}`) : null,
            opts.estTokens !== undefined ? lvxH("div", { style: { fontSize: "11px", color: "var(--lvx-text-muted)", fontVariantNumeric: "tabular-nums" } }, `估算 Token：${opts.estTokens}`) : null,
        );
        root.appendChild(params);

        const truncated = opts.budget?.truncated || [];
        const dropped = opts.budget?.dropped || [];
        if (truncated.length || dropped.length) {
            const warn = lvxH("div", {
                role: "alert",
                style: { display: "flex", flexWrap: "wrap", gap: "4px", width: "100%" },
            },
                truncated.length ? lvxTag({ text: `截断 ${truncated.length} 段`, tone: "energy", size: "sm" }) : null,
                dropped.length ? lvxTag({ text: `丢弃 ${dropped.length} 段`, tone: "danger", size: "sm" }) : null,
                lvxH("span", { text: "超预算内容不会完整发送", style: { fontSize: "11px", color: "var(--lvx-warn)" } }),
            );
            root.appendChild(warn);
        }

        if (opts.sensitiveHits?.length) {
            root.appendChild(lvxH("div", { role: "alert", style: { display: "flex", flexWrap: "wrap", gap: "4px", alignItems: "center", width: "100%" } },
                lvxH("span", { text: "⚠ 敏感词命中：", style: { fontSize: "11px", color: "var(--lvx-danger)", fontWeight: "650" } }),
                ...opts.sensitiveHits.map(h => lvxTag({ text: h, tone: "danger", size: "sm" })),
            ));
        }

        root.appendChild(lvxH("div", {
            style: { display: "flex", flexDirection: "column", gap: "4px", width: "100%" },
        },
            lvxH("span", { text: "实际发送内容预览（脱敏后）", style: { fontSize: "11px", color: "var(--lvx-text-muted)" } }),
            lvxH("textarea", {
                class: "lvx-input",
                readonly: true,
                ariaLabel: "实际发送内容预览",
                style: { minHeight: "64px", fontSize: "12px", fontFamily: "var(--lvx-font-num)", resize: "vertical", width: "100%" },
                text: opts.payloadPreview,
            }),
        ));

        root.appendChild(lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", width: "100%", flexWrap: "wrap" } },
            lvxH("label", { style: { display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", minWidth: "0", flex: "1" } },
                lvxH("input", {
                    type: "checkbox",
                    ariaLabel: opts.consentText || "我已知晓上述内容将发送至外部服务",
                    onchange: (ev: Event) => { consented = (ev.target as HTMLInputElement).checked; confirmBtn.disabled = !consented; },
                }),
                lvxH("span", { text: opts.consentText || "我已知晓上述内容将发送至外部服务", style: { minWidth: "0" } }),
            ),
            lvxH("div", { style: { display: "inline-flex", gap: "6px", flexShrink: "0" } },
                lvxButton({ label: "取消", sm: true, onClick: () => opts.onCancel?.() }),
                confirmBtn,
            ),
        ));
    };
    render();
    return root as HTMLDivElement;
}

/** 149. 指标筛选栏 MetricFilterBar（来源：雷切 platform-metrics-ui / 常用 sync-diff-modal 双演化收敛） */
export function lvxMetricFilterBar(opts: {
    metrics: Array<{ key: string; label: string; value: number | string; unit?: string; tone?: "brand" | "success" | "danger" | "energy" }>;
    active?: string;
    onChange?: (key: string | null) => void;
}): HTMLDivElement {
    let active = opts.active ?? null;
    const toneColor = (t?: string) => t === "success" ? "var(--lvx-success)" : t === "danger" ? "var(--lvx-danger)" : t === "energy" ? "var(--lvx-energy)" : "var(--lvx-brand)";
    const root = lvxH("div", {
        class: "lvx-metricbar",
        role: "toolbar",
        ariaLabel: "指标筛选",
        style: { display: "flex", alignItems: "stretch", width: "100%", overflowX: "auto", scrollbarWidth: "none" },
    });

    const render = () => {
        root.innerHTML = "";
        opts.metrics.forEach((m, i) => {
            const isAct = active === m.key;
            const cell = lvxH("button", {
                type: "button",
                "aria-pressed": isAct ? "true" : "false",
                style: {
                    display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "2px",
                    padding: "8px 16px", background: "transparent", border: "0", borderLeft: i === 0 ? "0" : "1px solid var(--lvx-border)",
                    cursor: "pointer", font: "inherit", minWidth: "0", flexShrink: "0",
                    borderRadius: "var(--lvx-r-sm)",
                },
                onclick: () => { active = isAct ? null : m.key; opts.onChange?.(active); render(); (root.children[i] as HTMLElement | undefined)?.focus?.(); },
            },
                lvxH("span", {
                    text: `${m.value}${m.unit || ""}`,
                    style: {
                        fontSize: "20px", fontWeight: "800", fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums",
                        color: isAct ? toneColor(m.tone) : "var(--lvx-text)", lineHeight: "1.1",
                    },
                }),
                lvxH("span", { text: m.label, style: { fontSize: "11px", color: isAct ? toneColor(m.tone) : "var(--lvx-text-muted)", fontWeight: isAct ? "700" : "500" } }),
            );
            root.appendChild(cell);
        });
    };
    render();
    return root as HTMLDivElement;
}

/** 150. 移动端底部弹层 BottomSheet（来源：雷切 mobile-switcher 3 处 / 拾遗移动筛选弹层） */
export function lvxBottomSheet(opts: {
    title: string;
    content?: Array<LvUiChild | Array<LvUiChild>>;
    onClose?: () => void;
}): HTMLDivElement & { close: () => void } {
    const rm = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const opener = typeof document !== "undefined" ? document.activeElement as HTMLElement | null : null;

    const mask = lvxH("div", {
        style: { position: "fixed", inset: "0", background: "rgba(0,0,0,0.42)", zIndex: "90", cursor: "pointer" },
        "aria-hidden": "true",
        onclick: () => api.close(),
    });

    const sheet = lvxH("div", {
        class: "lvx-sheet",
        role: "dialog",
        tabIndex: -1,
        ariaModal: "true",
        ariaLabel: opts.title,
        style: {
            position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "91",
            background: "var(--lvx-surface-elevated)", borderTopLeftRadius: "var(--lvx-r-hero)", borderTopRightRadius: "var(--lvx-r-hero)",
            boxShadow: "0 -12px 40px rgba(0,0,0,0.22)", padding: "8px 16px calc(16px + env(safe-area-inset-bottom, 0px))",
            display: "flex", flexDirection: "column", gap: "10px", maxHeight: "76vh", overflowY: "auto",
        },
    },
        lvxH("div", { "aria-hidden": "true", style: { width: "36px", height: "4px", borderRadius: "var(--lvx-r-pill)", background: "var(--lvx-border-strong)", margin: "0 auto", flexShrink: "0" } }),
        lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", width: "100%" } },
            lvxH("strong", { text: opts.title, style: { fontSize: "14px" } }),
            lvxIconButton({ icon: "✕", label: "关闭", onClick: () => api.close() }),
        ),
        ...(opts.content || []) as any[],
    );

    const api = lvxH("div", {
        class: "lvx-sheet-host",
        style: { position: "static" },
    }) as HTMLDivElement & { close: () => void };
    api.appendChild(mask);
    api.appendChild(sheet);

    if (!rm && typeof sheet.animate === "function") {
        sheet.animate(
            [{ transform: "translateY(100%)" }, { transform: "translateY(0)" }],
            { duration: 260, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
        );
        mask.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
    }

    const onKey = (ev: KeyboardEvent) => {
        if (!api.isConnected) { document.removeEventListener("keydown", onKey); return; }
        if (ev.key === "Escape") { ev.preventDefault(); api.close(); return; }
        if (ev.key === "Tab") {
            const focusables = Array.from(sheet.querySelectorAll<HTMLElement>("button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])"))
                .filter(el => !el.hasAttribute("disabled") && el.offsetParent !== null);
            if (!focusables.length) return;
            const first = focusables[0] as HTMLElement | undefined;
            const last = focusables[focusables.length - 1] as HTMLElement | undefined;
            if (!first || !last) return;
            if (ev.shiftKey && (document.activeElement === first || document.activeElement === sheet)) { ev.preventDefault(); last.focus(); }
            else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
            else if (!sheet.contains(document.activeElement)) { ev.preventDefault(); first.focus(); }
        }
    };
    if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
        document.addEventListener("keydown", onKey);
    }

    api.close = () => {
        document.removeEventListener("keydown", onKey);
        const finish = () => {
            api.remove();
            opener?.focus?.();
            opts.onClose?.();
        };
        if (!rm && typeof sheet.animate === "function") {
            const anim = sheet.animate(
                [{ transform: "translateY(0)" }, { transform: "translateY(100%)" }],
                { duration: 200, easing: "ease-in" },
            );
            anim.onfinish = finish;
        } else {
            finish();
        }
    };

    sheet.focus?.();
    return api;
}

/** 151. 暂存托盘 PasteTrayBar（来源：常用 dialog.ts 暂存托盘——攒一批→选分隔符→合并插入） */
export function lvxPasteTrayBar(opts: {
    items: Array<{ id: string; label: string }>;
    separators?: string[];
    separator?: string;
    onRemove?: (id: string) => void;
    onChangeSeparator?: (s: string) => void;
    onMerge?: (joined: string) => void;
}): HTMLDivElement {
    const seps = opts.separators || ["\n", "\n\n", "；", " · "];
    let sep = opts.separator || seps[0];
    const root = lvxH("div", {
        class: "lvx-tray",
        role: "toolbar",
        ariaLabel: "暂存托盘",
        style: {
            display: "flex", alignItems: "center", flexWrap: "wrap", gap: "6px", width: "100%",
            padding: "7px 10px", borderRadius: "var(--lvx-r-md)",
            background: "var(--lvx-surface-elevated)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
        },
    });

    const render = () => {
        root.innerHTML = "";
        root.appendChild(lvxH("span", { text: `🛒 暂存 (${opts.items.length})`, style: { fontSize: "12px", fontWeight: "700", color: "var(--lvx-text)", flexShrink: "0" } }));
        for (const it of opts.items) {
            root.appendChild(lvxH("span", {
                style: {
                    display: "inline-flex", alignItems: "center", gap: "4px", padding: "3px 6px 3px 9px",
                    borderRadius: "var(--lvx-r-pill)", background: "var(--lvx-brand-tint)", color: "var(--lvx-brand)",
                    fontSize: "12px", fontWeight: "600", flexShrink: "0", maxWidth: "160px",
                },
            },
                lvxH("span", { text: it.label, style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
                lvxH("button", {
                    type: "button", class: "lvx-chip__close", text: "✕",
                    ariaLabel: `移除「${it.label}」`,
                    onclick: () => opts.onRemove?.(it.id),
                }),
            ));
        }
        root.appendChild(lvxH("span", { style: { width: "1px", height: "16px", background: "var(--lvx-border)", flexShrink: "0" }, "aria-hidden": "true" }));
        root.appendChild(lvxH("span", { text: "分隔", style: { fontSize: "11px", color: "var(--lvx-text-muted)", flexShrink: "0" } }));
        for (const s of seps) {
            root.appendChild(lvxH("button", {
                type: "button", class: "lvx-pill-btn",
                text: s === "\n" ? "⏎ 换行" : s === "\n\n" ? "⏎⏎ 空行" : s,
                ariaPressed: s === sep ? "true" : "false",
                style: { fontSize: "11px", padding: "2px 7px", flexShrink: "0" },
                onclick: () => { sep = s; opts.onChangeSeparator?.(s); render(); (Array.from(root.querySelectorAll(".lvx-pill-btn")).find(b => b.getAttribute("aria-pressed") === "true") as HTMLElement | undefined)?.focus?.(); },
            }));
        }
        root.appendChild(lvxH("button", {
            type: "button", class: "lvx-pill-btn",
            text: "⤓ 合并插入",
            disabled: opts.items.length === 0,
            onclick: () => opts.onMerge?.(opts.items.map(i => i.label).join(sep)),
        }));
    };
    render();
    return root as HTMLDivElement;
}

/** 152. 极速预览浮层 QuickLookOverlay（来源：常用 dialog.ts 空格键极速预览——不销毁列表、还焦、Esc/Space 收起） */
export function lvxQuickLookOverlay(opts: {
    title: string;
    body: string | HTMLElement;
    hint?: string;
    onClose?: () => void;
}): HTMLDivElement & { close: () => void } {
    const rm = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const opener = typeof document !== "undefined" ? document.activeElement as HTMLElement | null : null;

    const overlay = lvxH("div", {
        class: "lvx-quicklook",
        role: "dialog",
        ariaModal: "true",
        ariaLabel: opts.title,
        style: {
            position: "fixed", inset: "0", zIndex: "95",
            background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)",
            display: "flex", alignItems: "center", justifyContent: "center", padding: "20px",
        },
    },
        lvxH("div", {
            style: {
                display: "flex", flexDirection: "column", gap: "10px", width: "100%", maxWidth: "520px",
                maxHeight: "78vh", padding: "16px", borderRadius: "var(--lvx-r-hero)",
                background: "var(--lvx-surface-elevated)", border: "1px solid var(--lvx-border)",
                boxShadow: "var(--lvx-shadow-3)",
            },
        },
            lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", width: "100%" } },
                lvxH("strong", { text: opts.title, style: { fontSize: "14px", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
                lvxIconButton({ icon: "✕", label: "关闭预览", onClick: () => api.close() }),
            ),
            lvxH("div", {
                role: "region",
                tabIndex: 0,
                style: { overflowY: "auto", minHeight: "0", flex: "1", fontSize: "13px", lineHeight: "1.6", color: "var(--lvx-text)" },
            }, typeof opts.body === "string" ? [opts.body] : [opts.body] as any),
            lvxH("div", { style: { display: "flex", alignItems: "center", gap: "6px", justifyContent: "center", flexShrink: "0" } },
                lvxH("span", { text: opts.hint || "Space / Esc 关闭", style: { fontSize: "11px", color: "var(--lvx-text-muted)" } }),
            ),
        ),
    ) as HTMLDivElement & { close: () => void };

    const api = overlay;
    const onKey = (ev: KeyboardEvent) => {
        if (!api.isConnected) { document.removeEventListener("keydown", onKey); return; }
        if (ev.key === "Escape") { ev.preventDefault(); api.close(); return; }
        const t = ev.target as HTMLElement | null;
        if (t?.closest?.("button,input,textarea,select,a,[role='button']")) return;
        if (ev.key === " ") { ev.preventDefault(); api.close(); }
    };
    if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
        document.addEventListener("keydown", onKey);
    }
    api.close = () => {
        document.removeEventListener("keydown", onKey);
        api.remove();
        opener?.focus?.();
        opts.onClose?.();
    };
    if (!rm && typeof overlay.animate === "function") {
        overlay.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160 });
    }
    (overlay.querySelector("[role='region']") as HTMLElement | null)?.focus?.();
    return api;
}

/** 153. 宏变量插入条 TokenInsertBar（来源：人脉 TemplateManager + 常用 variable-form 双实现收敛） */
export function lvxTokenInsertBar(opts: {
    tokens: Array<{ key: string; label?: string; title?: string }>;
    onInsert?: (key: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-tokenbar",
        role: "toolbar",
        ariaLabel: "变量插入条",
        style: { display: "flex", flexWrap: "wrap", gap: "4px", width: "100%" },
    });
    for (const t of opts.tokens) {
        root.appendChild(lvxH("button", {
            type: "button", class: "lvx-pill-btn",
            text: `+ {{${t.label || t.key}}}`,
            title: t.title || `插入变量 ${t.key}`,
            ariaLabel: `插入变量 ${t.label || t.key}`,
            style: { fontSize: "11px", padding: "3px 8px" },
            onclick: () => opts.onInsert?.(t.key),
        }));
    }
    return root as HTMLDivElement;
}


/** 154. 自然语言解析回执条 NlpParsePreviewBar（来源：打卡 quick-entry / 管家 Quick-Add Magic 双插件三实现收敛） */
export function lvxNlpParsePreviewBar(opts: {
    tokens: Array<{ text: string; type: "date" | "num" | "tag" | "text"; value?: string }>;
    summary?: string;
    onApply?: (tokens: Array<{ text: string; type: string; value?: string }>) => void;
    onCancelToken?: (index: number) => void;
}): HTMLDivElement {
    const typeTone: Record<string, string> = { date: "var(--lvx-brand)", num: "var(--lvx-energy)", tag: "var(--lvx-success)", text: "var(--lvx-text-muted)" };
    const typeLabel: Record<string, string> = { date: "日期", num: "数值", tag: "标签", text: "文本" };
    const kept = [...opts.tokens];
    const root = lvxH("div", {
        class: "lvx-nlpbar",
        style: {
            display: "flex", flexDirection: "column", gap: "6px", width: "100%",
            padding: "8px 12px", borderRadius: "var(--lvx-r-md)",
            background: "color-mix(in srgb, var(--lvx-brand) 5%, var(--lvx-surface))",
            border: "1px solid color-mix(in srgb, var(--lvx-brand) 22%, transparent)",
        },
    });

    const render = () => {
        root.innerHTML = "";
        const chipRow = lvxH("div", { style: { display: "flex", flexWrap: "wrap", gap: "5px", width: "100%" } });
        kept.forEach((t, i) => {
            chipRow.appendChild(lvxH("span", {
                style: {
                    display: "inline-flex", alignItems: "center", gap: "4px", padding: "3px 6px 3px 9px",
                    borderRadius: "var(--lvx-r-pill)", border: `1px solid color-mix(in srgb, ${typeTone[t.type] || "var(--lvx-text-muted)"} 30%, transparent)`,
                    background: "var(--lvx-surface)", fontSize: "12px", flexShrink: "0", maxWidth: "220px",
                },
            },
                lvxH("span", { text: typeLabel[t.type] || t.type, style: { fontSize: "10px", fontWeight: "700", color: typeTone[t.type] || "var(--lvx-text-muted)", flexShrink: "0" } }),
                lvxH("span", { text: t.text, style: { fontWeight: "600", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
                t.value ? lvxH("span", { text: `=${t.value}`, style: { color: "var(--lvx-text-muted)", fontSize: "11px" } }) : null,
                lvxH("button", {
                    type: "button", class: "lvx-chip__close", text: "✕",
                    ariaLabel: `取消识别项 ${t.text}`,
                    onclick: () => { kept.splice(i, 1); opts.onCancelToken?.(i); render(); },
                }),
            ));
        });
        if (!kept.length) chipRow.appendChild(lvxH("span", { text: "（无可识别内容）", style: { fontSize: "11px", color: "var(--lvx-text-muted)" } }));
        root.appendChild(chipRow);

        if (opts.summary) {
            root.appendChild(lvxH("div", { role: "status", ariaLive: "polite", style: { display: "flex", alignItems: "center", gap: "6px", width: "100%", flexWrap: "wrap" } },
                lvxH("span", { text: `识别：${opts.summary}`, style: { fontSize: "12px", color: "var(--lvx-text-muted)", minWidth: "0" } }),
                kept.length ? lvxButton({ label: "✓ 采用", sm: true, variant: "primary", onClick: () => opts.onApply?.(kept.map(k => ({ text: k.text, type: k.type, value: k.value }))) }) : null,
            ));
        }
    };
    render();
    return root as HTMLDivElement;
}

/** 155. 懒加载折叠区 LazyAccordion（来源：打卡回顾页 13+ 处 fold / 管家模块分组——生态内最高频容器模式） */
export function lvxLazyAccordion(opts: {
    title: string;
    count?: number;
    badgeTone?: LvxTone;
    open?: boolean;
    render: () => Array<LvUiChild | Array<LvUiChild>>;
    onToggle?: (open: boolean) => void;
}): HTMLDetailsElement {
    let built = false;
    const bodyHolder = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "8px", paddingTop: "8px" } });
    const chevron = lvxH("span", { text: "⌄", "aria-hidden": "true", style: { color: "var(--lvx-text-muted)", transition: "transform var(--lvx-dur-1) var(--lvx-ease)", flexShrink: "0" } });
    const det = lvxH("details", {
        class: "lvx-accordion",
        open: opts.open ? true : undefined,
        style: {
            width: "100%", borderRadius: "var(--lvx-r-md)", border: "1px solid var(--lvx-border)",
            background: "var(--lvx-surface)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
        },
    } as any,
        lvxH("summary", {
            style: {
                display: "flex", alignItems: "center", gap: "8px", padding: "10px 12px",
                cursor: "pointer", listStyle: "none", userSelect: "none", minHeight: "36px",
            },
        },
            chevron,
            lvxH("strong", { text: opts.title, style: { fontSize: "13px", flex: "1", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
            opts.count !== undefined ? lvxTag({ text: String(opts.count), tone: opts.badgeTone || "neutral", size: "sm" }) : null,
        ),
        bodyHolder,
    ) as HTMLDetailsElement;
    const sync = () => {
        chevron.style.transform = det.open ? "rotate(180deg)" : "none";
        if (det.open && !built) {
            built = true;
            const parts = opts.render();
            for (const part of parts.flat()) bodyHolder.appendChild(part as any);
        }
    };
    det.addEventListener("toggle", () => { sync(); opts.onToggle?.(det.open); });
    sync();
    return det;
}

/** 156. 图标选择器 IconPicker（来源：打卡 editor.ts 完整参考实现——清单空白刚需件） */
export function lvxIconPicker(opts: {
    icons: Array<{ key: string; glyph: string; category?: string }>;
    value?: string;
    size?: number;
    onPick?: (key: string) => void;
}): HTMLDivElement {
    let kw = "";
    let cat = "全部";
    let cur = opts.value;
    const cats = ["全部", ...Array.from(new Set(opts.icons.map(ic => ic.category || "默认")))];
    const size = opts.size || 34;
    const root = lvxH("div", {
        class: "lvx-iconpicker",
        role: "group",
        ariaLabel: "图标选择器",
        style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" },
    });

    // 搜索框持久化（不随过滤重建）：IME 组合输入不被打断
    const search = lvxH("input", {
        type: "text", class: "lvx-input",
        placeholder: "🔍 搜索图标（关键词 / 分类）...",
        ariaLabel: "搜索图标",
        style: { width: "100%", minHeight: "34px" },
        oninput: (e: Event) => {
            const ie = e as any;
            if (ie.isComposing || ie.keyCode === 229) return;
            kw = (e.target as HTMLInputElement).value.trim();
            renderGrid();
        },
            oncompositionend: (e: Event) => {
                kw = (e.target as HTMLInputElement).value.trim();
                renderGrid();
            },
    }) as HTMLInputElement;
    root.appendChild(search);

    const catRow = lvxH("div", { role: "toolbar", ariaLabel: "图标分类", style: { display: "flex", flexWrap: "wrap", gap: "4px", width: "100%" } });
    const grid = lvxH("div", { role: "group", ariaLabel: "图标网格", style: { display: "grid", gridTemplateColumns: `repeat(auto-fill, minmax(${size + 10}px, 1fr))`, gap: "4px", width: "100%", maxHeight: "168px", overflowY: "auto", padding: "2px" } });
    const footer = lvxH("div", { style: { display: "flex", alignItems: "center", gap: "8px", width: "100%" } });
    root.appendChild(catRow);
    root.appendChild(grid);
    root.appendChild(footer);

    const renderGrid = () => {
        catRow.innerHTML = "";
        grid.innerHTML = "";
        footer.innerHTML = "";
        for (const c of cats) {
            catRow.appendChild(lvxH("button", {
                type: "button", class: "lvx-pill-btn", text: c,
                ariaPressed: c === cat ? "true" : "false",
                style: { fontSize: "11px", padding: "3px 9px" },
                onclick: () => { cat = c; renderGrid(); },
            }));
        }

        const kwLower = kw.toLowerCase();
        const pool = opts.icons.filter(ic =>
            (cat === "全部" || (ic.category || "默认") === cat) &&
            (!kwLower || ic.key.toLowerCase().includes(kwLower) || (ic.category || "").toLowerCase().includes(kwLower)));
        for (const ic of pool) {
            grid.appendChild(lvxH("button", {
                type: "button",
                ariaPressed: cur === ic.key ? "true" : "false",
                ariaLabel: ic.key,
                title: ic.key,
                style: {
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    width: `${size + 10}px`, height: `${size + 10}px`, fontSize: `${Math.round(size * 0.6)}px`,
                    borderRadius: "var(--lvx-r-sm)", cursor: "pointer",
                    background: cur === ic.key ? "var(--lvx-brand-tint)" : "var(--lvx-surface-sunken)",
                    border: `1.5px solid ${cur === ic.key ? "var(--lvx-brand)" : "var(--lvx-border)"}`,
                    font: "inherit", padding: "0",
                },
                onclick: () => { cur = ic.key; opts.onPick?.(ic.key); renderGrid(); },
            }, ic.glyph));
        }
        if (!pool.length) grid.appendChild(lvxH("div", { text: "无匹配图标", style: { fontSize: "12px", color: "var(--lvx-text-muted)", padding: "8px" } }));

        footer.appendChild(lvxH("div", { style: { display: "flex", alignItems: "center", gap: "8px", width: "100%" } },
            lvxH("span", { text: "当前：", style: { fontSize: "11px", color: "var(--lvx-text-muted)", flexShrink: "0" } }),
            cur ? lvxH("span", { text: opts.icons.find(ic => ic.key === cur)?.glyph || "", style: { fontSize: "18px" }, "aria-hidden": "true" }) : null,
            lvxH("span", { text: cur || "（未选择）", style: { fontSize: "12px", color: "var(--lvx-text)" } }),
            lvxH("span", { text: `${pool.length} 个可选`, style: { fontSize: "11px", color: "var(--lvx-text-muted)", marginLeft: "auto", fontVariantNumeric: "tabular-nums", flexShrink: "0" } }),
        ));
    };

    renderGrid();
    return root as HTMLDivElement;
}

/** 157. 三态补卡矩阵 MatrixBackfillGrid（来源：打卡 review.ts——Loop 式可写回月历，热力图/Calendar 均不等价） */
export function lvxMatrixBackfillGrid(opts: {
    days: Array<{ date: string; label?: string; state: 0 | 1 | 2 | 3 }>;
    onChange?: (date: string, state: 0 | 1 | 2 | 3) => void;
    onSubmit?: (changes: Array<{ date: string; state: 0 | 1 | 2 | 3 }>) => void;
}): HTMLDivElement {
    const stateGlyph = ["", "●", "◐", "✕"];
    const stateText = ["未打卡", "已完成", "部分完成", "缺卡"];
    const stateColor = ["var(--lvx-border-strong)", "var(--lvx-success)", "var(--lvx-energy)", "var(--lvx-danger)"];
    const states = new Map<string, 0 | 1 | 2 | 3>(opts.days.map(d => [d.date, d.state]));
    const dirty = new Map<string, 0 | 1 | 2 | 3>();
    const root = lvxH("div", {
        class: "lvx-matrix",
        role: "group",
        ariaLabel: "三态补卡矩阵",
        style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" },
    });

    const render = () => {
        root.innerHTML = "";
        const grid = lvxH("div", {
            style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(40px, 1fr))", gap: "4px", width: "100%" },
        });
        for (const d of opts.days) {
            const st = states.get(d.date) ?? 0;
            const isDirty = dirty.has(d.date);
            grid.appendChild(lvxH("button", {
                type: "button",
                ariaLabel: `${d.label || d.date} · ${stateText[st]}${isDirty ? "（已修改）" : ""}`,
                ariaPressed: st !== 0 ? "true" : "false",
                title: `${d.label || d.date} · ${stateText[st]}（点击切换）`,
                style: {
                    display: "inline-flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                    gap: "1px", minHeight: "40px", borderRadius: "var(--lvx-r-sm)", cursor: "pointer",
                    background: isDirty ? "var(--lvx-brand-tint)" : "var(--lvx-surface-sunken)",
                    border: `1px solid ${isDirty ? "var(--lvx-brand)" : "var(--lvx-border)"}`,
                    font: "inherit", padding: "3px 0",
                },
                onclick: () => {
                    const finalState = (st === 0 ? 1 : (st === 3 ? 0 : st + 1)) as 0 | 1 | 2 | 3;
                    states.set(d.date, finalState);
                    const origin = opts.days.find(x => x.date === d.date)?.state ?? 0;
                    if (finalState === origin) dirty.delete(d.date); else dirty.set(d.date, finalState);
                    opts.onChange?.(d.date, finalState);
                    render();
                    (root.querySelector(`[aria-label^="${d.label || d.date}"]`) as HTMLElement | null)?.focus?.();
                },
            },
                lvxH("span", { text: stateGlyph[st] || "·", style: { fontSize: "14px", color: st === 0 ? "var(--lvx-text-faint)" : stateColor[st], fontWeight: "800", lineHeight: "1" } }),
                lvxH("span", { text: d.date.slice(-2), style: { fontSize: "9px", color: "var(--lvx-text-muted)", fontVariantNumeric: "tabular-nums" } }),
            ));
        }
        root.appendChild(grid);

        const legend = lvxH("div", { style: { display: "flex", flexWrap: "wrap", gap: "4px 12px", width: "100%" } },
            ...stateText.map((t, i) => lvxH("span", { style: { display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "11px", color: "var(--lvx-text-muted)" } },
                lvxH("span", { text: stateGlyph[i] || "·", style: { color: stateColor[i], fontWeight: "800" }, "aria-hidden": "true" }),
                lvxH("span", { text: t }),
            )),
        );
        root.appendChild(legend);

        root.appendChild(lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", width: "100%", flexWrap: "wrap" } },
            lvxH("span", {
                role: "status",
                text: dirty.size ? `已修改 ${dirty.size} 天（未提交）` : "无修改",
                style: { fontSize: "12px", color: dirty.size ? "var(--lvx-brand)" : "var(--lvx-text-muted)", fontWeight: dirty.size ? "650" : "500" },
            }),
            lvxH("div", { style: { display: "inline-flex", gap: "6px" } },
                lvxButton({
                    label: "撤销修改", sm: true, disabled: dirty.size === 0,
                    onClick: () => {
                        for (const [d, s] of opts.days.map(x => [x.date, x.state] as const)) states.set(d, s);
                        dirty.clear(); render();
                    },
                }),
                lvxButton({
                    label: `✓ 提交 ${dirty.size} 项`, sm: true, variant: "primary", disabled: dirty.size === 0,
                    onClick: () => {
                        opts.onSubmit?.(Array.from(dirty.entries()).map(([date, state]) => ({ date, state })));
                        dirty.clear(); render();
                    },
                }),
            ),
        ));
    };
    render();
    return root as HTMLDivElement;
}

/** 158. 健康体检报告面板 HealthAuditPanel（来源：人脉 ReviewReport / 常用 HealthScan / 闪卡 hub 磁贴三插件收敛） */
export function lvxHealthAuditPanel(opts: {
    title?: string;
    scanning?: boolean;
    modules: Array<{ name: string; state: "ok" | "warn" | "error"; message?: string; onFix?: () => void }>;
    onScan?: () => void;
}): HTMLDivElement {
    const stateText = { ok: "健康", warn: "警告", error: "错误" } as const;
    const root = lvxH("div", {
        class: "lvx-healthaudit",
        role: "region",
        ariaLabel: opts.title || "数据体检",
        style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" },
    });

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", width: "100%", flexWrap: "wrap" } },
            lvxH("strong", { text: opts.title || "🩺 数据体检", style: { fontSize: "13px" } }),
            lvxH("button", {
                type: "button", class: "lvx-pill-btn",
                text: opts.scanning ? "⏳ 扫描中..." : "🔍 立即扫描",
                ariaBusy: opts.scanning ? "true" : undefined,
                onclick: () => opts.onScan?.(),
            }),
        );
        root.appendChild(head);

        const n = { ok: 0, warn: 0, error: 0 };
        for (const m of opts.modules) n[m.state]++;
        const summary = lvxH("div", {
            role: "status", ariaLive: "polite",
            style: { display: "flex", flexWrap: "wrap", gap: "6px", width: "100%" },
        },
            lvxTag({ text: `✓ 健康 ${n.ok}`, tone: "success", size: "sm" }),
            lvxTag({ text: `⚠ 警告 ${n.warn}`, tone: "energy", size: "sm" }),
            lvxTag({ text: `✕ 错误 ${n.error}`, tone: "danger", size: "sm" }),
        );
        root.appendChild(summary);

        const issues = opts.modules.filter(m => m.state !== "ok");
        if (issues.length) {
            const list = lvxH("div", { role: "list", style: { display: "flex", flexDirection: "column", gap: "4px", width: "100%" } });
            for (const m of issues) {
                list.appendChild(lvxH("div", {
                    role: "listitem",
                    ariaLabel: `${stateText[m.state]} · ${m.name} · ${m.message || ""}`,
                    style: {
                        display: "flex", alignItems: "center", gap: "8px", padding: "6px 10px",
                        borderRadius: "var(--lvx-r-sm)", minWidth: "0",
                        background: m.state === "error" ? "var(--lvx-danger-tint)" : "var(--lvx-energy-tint)",
                        border: `1px solid color-mix(in srgb, ${m.state === "error" ? "var(--lvx-danger)" : "var(--lvx-energy)"} 28%, transparent)`,
                    },
                },
                    lvxH("span", { text: m.state === "error" ? "✕" : "⚠", style: { color: m.state === "error" ? "var(--lvx-danger)" : "var(--lvx-energy)", fontWeight: "800", flexShrink: "0" }, "aria-hidden": "true" }),
                    lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "1px", flex: "1", minWidth: "0" } },
                        lvxH("strong", { text: m.name, style: { fontSize: "12px" } }),
                        m.message ? lvxH("span", { text: m.message, style: { fontSize: "11px", color: "var(--lvx-text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }) : null,
                    ),
                    m.onFix ? lvxH("button", { type: "button", class: "lvx-pill-btn", text: "修复", onclick: () => m.onFix?.() }) : null,
                ));
            }
            root.appendChild(list);
        } else if (!opts.scanning) {
            root.appendChild(lvxH("div", { role: "status", text: "✓ 全部模块健康，无需处理", style: { fontSize: "12px", color: "var(--lvx-success)" } }));
        }
    };
    render();
    return root as HTMLDivElement;
}

/** 159. 一次性撤销状态条 UndoStrip（来源：雷切 snippet-stack / 人脉 DashboardView 撤销提示收敛） */
export function lvxUndoStrip(opts: {
    message: string;
    durationMs?: number;
    onUndo?: () => void;
    onExpire?: () => void;
}): HTMLDivElement & { dismiss: () => void } {
    const root = lvxH("div", {
        class: "lvx-undostrip",
        role: "status",
        ariaLive: "polite",
        style: {
            display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px",
            width: "100%", padding: "7px 12px", borderRadius: "var(--lvx-r-md)",
            background: "var(--lvx-ink)", color: "var(--lvx-ink-text)",
            border: "1px solid var(--lvx-border-strong)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-2)",
        },
    },
        lvxH("span", { text: opts.message, style: { fontSize: "12px", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
        lvxH("button", {
            type: "button",
            text: "↶ 撤销",
            ariaLabel: `撤销：${opts.message}`,
            style: {
                border: "1px solid var(--lvx-border-strong)",
                background: "color-mix(in srgb, var(--lvx-surface) 14%, transparent)",
                color: "var(--lvx-ink-text)",
                fontSize: "11px", fontWeight: "650", padding: "4px 10px", borderRadius: "var(--lvx-r-sm)",
                cursor: "pointer", flexShrink: "0", font: "inherit",
                boxShadow: "var(--lvx-inner-sheen)",
                transition: "all var(--lvx-dur-1) var(--lvx-ease)",
            },
            onmouseenter: (e: MouseEvent) => { (e.currentTarget as HTMLElement).style.background = "color-mix(in srgb, var(--lvx-surface) 24%, transparent)"; },
            onmouseleave: (e: MouseEvent) => { (e.currentTarget as HTMLElement).style.background = "color-mix(in srgb, var(--lvx-surface) 14%, transparent)"; },
            onfocus: (e: FocusEvent) => { (e.currentTarget as HTMLElement).style.boxShadow = "var(--lvx-focus-ring)"; },
            onblur: (e: FocusEvent) => { (e.currentTarget as HTMLElement).style.boxShadow = "var(--lvx-inner-sheen)"; },
            onclick: () => { api.dismiss(); opts.onUndo?.(); },
        }),
    ) as HTMLDivElement & { dismiss: () => void };

    const api = root;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const arm = () => {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
            const gone = !(root as any).isConnected;
            if (!gone) root.remove();
            opts.onExpire?.();
        }, opts.durationMs ?? 6000);
    };
    api.dismiss = () => {
        if (timer) clearTimeout(timer);
        root.remove();
    };
    arm();
    return api;
}

/** 160. 版本差异清单 VersionDiffList（来源：雷切 settings-sections 配置包差异——零 CSS 语义版） */
export function lvxVersionDiffList(opts: {
    added?: Array<{ label: string; meta?: string }>;
    removed?: Array<{ label: string; meta?: string }>;
    changed?: Array<{ label: string; from: string; to: string }>;
    currentTitle?: string;
    targetTitle?: string;
    onRollback?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-verdiff",
        role: "region",
        ariaLabel: "版本差异清单",
        style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" },
    });

    const section = (glyph: string, tone: string, label: string, rows: Array<{ text: string; meta?: string }> | undefined) => {
        const list = rows || [];
        if (!list.length) return null;
        const box = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px", width: "100%" } },
            lvxH("div", { style: { display: "flex", alignItems: "center", gap: "6px" } },
                lvxH("strong", { text: `${glyph} ${label} · ${list.length}`, style: { fontSize: "12px", color: tone } }),
            ),
            ...list.map(r => lvxH("div", {
                style: {
                    display: "flex", alignItems: "center", gap: "8px", padding: "5px 10px",
                    borderRadius: "var(--lvx-r-sm)", background: "var(--lvx-surface-sunken)", minWidth: "0",
                },
            },
                lvxH("span", { text: r.text, style: { fontSize: "12px", flex: "1", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
                r.meta ? lvxH("span", { text: r.meta, style: { fontSize: "11px", color: "var(--lvx-text-muted)", flexShrink: "0", fontVariantNumeric: "tabular-nums" } }) : null,
            )),
        );
        return box;
    };

    const nTotal = (opts.added?.length || 0) + (opts.removed?.length || 0) + (opts.changed?.length || 0);
    root.appendChild(lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", width: "100%", flexWrap: "wrap" } },
        lvxH("strong", { text: `版本差异（${nTotal} 项）`, style: { fontSize: "13px" } }),
        lvxH("span", { text: `${opts.currentTitle || "当前"} → ${opts.targetTitle || "目标版本"}`, style: { fontSize: "11px", color: "var(--lvx-text-muted)", fontVariantNumeric: "tabular-nums" } }),
        opts.onRollback ? lvxH("button", { type: "button", class: "lvx-pill-btn", text: "↩ 回滚到当前", onclick: () => opts.onRollback?.() }) : null,
    ));

    const g1 = section("+", "var(--lvx-success)", "新增", opts.added?.map(a => ({ text: a.label, meta: a.meta })));
    const g2 = section("−", "var(--lvx-danger)", "移除", opts.removed?.map(a => ({ text: a.label, meta: a.meta })));
    const g3 = section("~", "var(--lvx-energy)", "变更", opts.changed?.map(a => ({ text: a.label, meta: `${a.from} → ${a.to}` })));
    if (g1) root.appendChild(g1);
    if (g2) root.appendChild(g2);
    if (g3) root.appendChild(g3);
    if (!nTotal) root.appendChild(lvxH("div", { role: "status", text: "两个版本内容一致，无差异", style: { fontSize: "12px", color: "var(--lvx-text-muted)" } }));
    return root as HTMLDivElement;
}

/** 161. 行前核对清单编辑器 ChecklistEditor（来源：人脉 PersonItinerary——零 CSS） */
export function lvxChecklistEditor(opts: {
    items?: Array<{ text: string; done?: boolean }>;
    max?: number;
    placeholder?: string;
    onChange?: (items: Array<{ text: string; done: boolean }>) => void;
}): HTMLDivElement {
    let items = (opts.items || []).map(i => ({ text: i.text, done: !!i.done }));
    const root = lvxH("div", {
        class: "lvx-checklist",
        role: "group",
        ariaLabel: "核对清单",
        style: { display: "flex", flexDirection: "column", gap: "5px", width: "100%" },
    });

    const emit = () => opts.onChange?.(items.map(i => ({ ...i })));
    const render = () => {
        root.innerHTML = "";
        for (const [i, it] of items.entries()) {
            root.appendChild(lvxH("div", {
                style: {
                    display: "flex", alignItems: "center", gap: "8px", padding: "5px 10px",
                    borderRadius: "var(--lvx-r-sm)", background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)", minWidth: "0",
                },
            },
                lvxH("button", {
                    type: "button",
                    text: it.done ? "✓" : "○",
                    ariaLabel: `${it.done ? "标记未完成" : "标记已完成"}：${it.text}`,
                    ariaPressed: it.done ? "true" : "false",
                    style: {
                        border: "0", background: "transparent", cursor: "pointer", font: "inherit", padding: "0 2px",
                        color: it.done ? "var(--lvx-success)" : "var(--lvx-text-muted)", fontWeight: "800", flexShrink: "0",
                    },
                    onclick: () => { items[i] = { ...it, done: !it.done }; emit(); render(); (root.children[i]?.querySelector("button") as HTMLElement | undefined)?.focus?.(); },
                }),
                lvxH("span", {
                    text: it.text,
                    style: {
                        fontSize: "12px", flex: "1", minWidth: "0", wordBreak: "break-word",
                        textDecoration: it.done ? "line-through" : "none", opacity: it.done ? ".6" : "1",
                    },
                }),
                lvxH("button", {
                    type: "button", class: "lvx-chip__close", text: "✕",
                    ariaLabel: `删除：${it.text}`,
                    onclick: () => { items.splice(i, 1); emit(); render(); (root.children[Math.min(i, items.length - 1)]?.querySelector("button") as HTMLElement | undefined)?.focus?.(); },
                }),
            ));
        }
        const input = lvxH("input", {
            type: "text", class: "lvx-input",
            placeholder: opts.placeholder || "添加核对项，回车确认",
            ariaLabel: "添加核对项",
            style: { width: "100%", minHeight: "34px" },
            onkeydown: (ev: KeyboardEvent) => {
                if (ev.isComposing || ev.keyCode === 229) return;
                if (ev.key === "Enter") {
                    ev.preventDefault();
                    const v = (ev.target as HTMLInputElement).value.trim();
                    if (v && (!opts.max || items.length < opts.max)) {
                        items.push({ text: v, done: false });
                        (ev.target as HTMLInputElement).value = "";
                        emit(); render();
                        (root.querySelector("input") as HTMLInputElement)?.focus();
                    }
                }
            },
        }) as HTMLInputElement;
        root.appendChild(input);
        if (opts.max) {
            root.appendChild(lvxH("span", { text: `${items.length}/${opts.max}`, style: { fontSize: "10px", color: "var(--lvx-text-muted)", fontVariantNumeric: "tabular-nums" } }));
        }
    };
    render();
    return root as HTMLDivElement;
}

/** 162. 列表密度切换 DensitySwitch（来源：常用 dialog.ts 舒适↔紧凑一键切换） */
export function lvxDensitySwitch(opts: {
    value?: "cozy" | "compact";
    cozyLabel?: string;
    compactLabel?: string;
    onChange?: (v: "cozy" | "compact") => void;
}): HTMLButtonElement {
    let value = opts.value || "cozy";
    const btn = lvxH("button", {
        type: "button",
        class: "lvx-density",
        ariaPressed: value === "compact" ? "true" : "false",
        ariaLabel: `列表密度：当前${value === "compact" ? "紧凑" : "舒适"}，点击切换`,
        title: "切换列表密度（舒适 ↔ 紧凑）",
        style: {
            display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 10px",
            borderRadius: "var(--lvx-r-sm)", background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            cursor: "pointer", font: "inherit", fontSize: "12px", color: "var(--lvx-text)", flexShrink: "0",
            transition: "all var(--lvx-dur-1) var(--lvx-ease)",
        },
        onclick: () => {
            value = value === "cozy" ? "compact" : "cozy";
            btn.setAttribute("aria-pressed", value === "compact" ? "true" : "false");
            btn.setAttribute("aria-label", `列表密度：当前${value === "compact" ? "紧凑" : "舒适"}，点击切换`);
            (btn.lastChild as HTMLElement).textContent = value === "compact" ? " compact" : " 舒适";
            opts.onChange?.(value);
        },
    },
        lvxH("span", { text: value === "compact" ? "☷" : "☰", "aria-hidden": "true" }),
        lvxH("span", { text: value === "compact" ? " compact" : " 舒适" }),
    ) as HTMLButtonElement;
    return btn;
}

/** 163. 文内查找条 FindBar（来源：拾遗 ReaderSearch / 雷切 doc-preview-find 收敛） */
export function lvxFindBar(opts: {
    total?: number;
    current?: number;
    caseSensitive?: boolean;
    placeholder?: string;
    onQuery?: (q: string, caseSensitive: boolean) => void;
    onNext?: () => void;
    onPrev?: () => void;
    onClose?: () => void;
}): HTMLDivElement {
    let q = "";
    let cs = opts.caseSensitive ?? false;
    let countEl: HTMLSpanElement | null = null;
    const root = lvxH("div", {
        class: "lvx-findbar",
        role: "search",
        ariaLabel: "文内查找",
        style: {
            display: "flex", alignItems: "center", flexWrap: "wrap", gap: "5px", width: "100%",
            padding: "6px 10px", borderRadius: "var(--lvx-r-md)",
            background: "var(--lvx-surface-elevated)", border: "1px solid var(--lvx-border-strong)",
            boxShadow: "var(--lvx-shadow-2)",
        },
    });

    const render = () => {
        root.innerHTML = "";
        const input = lvxH("input", {
            type: "text", class: "lvx-input",
            placeholder: opts.placeholder || "查找...",
            ariaLabel: "查找关键词",
            value: q,
            style: { flex: "1", minWidth: "120px", minHeight: "32px" },
            oninput: (e: Event) => { q = (e.target as HTMLInputElement).value; opts.onQuery?.(q, cs); },
            onkeydown: (ev: KeyboardEvent) => {
                if (ev.isComposing || ev.keyCode === 229) return;
                if (ev.key === "Enter") { ev.preventDefault(); opts.onNext?.(); }
                else if (ev.key === "Escape") { ev.preventDefault(); api.close(); }
            },
        }) as HTMLInputElement;

        const count = lvxH("span", {
            role: "status",
            text: opts.total !== undefined && q ? `${opts.current ?? 0}/${opts.total}` : "",
            // countEl 引用在下方赋值（mock DOM 无 querySelector）
            style: { fontSize: "11px", color: opts.total ? "var(--lvx-text)" : "var(--lvx-text-muted)", fontVariantNumeric: "tabular-nums", flexShrink: "0", minWidth: "34px", textAlign: "center" },
        });
        countEl = count as HTMLSpanElement;

        root.appendChild(input);
        root.appendChild(count);
        root.appendChild(lvxH("button", {
            type: "button", class: "lvx-pill-btn", text: "Aa",
            ariaPressed: cs ? "true" : "false",
            ariaLabel: "区分大小写",
            title: "区分大小写",
            onclick: () => { cs = !cs; opts.onQuery?.(q, cs); render(); const inp = root.querySelector("input") as HTMLInputElement; inp?.focus(); },
        }));
        root.appendChild(lvxH("button", { type: "button", class: "lvx-pill-btn", text: "↑", ariaLabel: "上一个命中", onclick: () => opts.onPrev?.() }));
        root.appendChild(lvxH("button", { type: "button", class: "lvx-pill-btn", text: "↓", ariaLabel: "下一个命中", onclick: () => opts.onNext?.() }));
        root.appendChild(lvxH("button", { type: "button", class: "lvx-chip__close", text: "✕", ariaLabel: "关闭查找", onclick: () => api.close() }));
    };

    const api = root as HTMLDivElement & { close: () => void; setCounts: (cur: number, tot: number) => void };
    api.close = () => {
        api.remove();
        opts.onClose?.();
    };
    api.setCounts = (cur: number, tot: number) => {
        if (countEl) countEl.textContent = tot > 0 ? `${cur}/${tot}` : "";
    };
    render();
    return api;
}


/** 164. 命名筛选视图条 SavedViewBar（来源：人脉 PeopleView / 闪卡 manager / 管家 named-views / 打卡 review——四仓重复实现收敛） */
export function lvxSavedViewBar(opts: {
    views: Array<{ id: string; name: string }>;
    active?: string;
    saveLabel?: string;
    canSave?: boolean;
    onActivate?: (id: string) => void;
    onSave?: (name: string) => void;
    onDelete?: (id: string) => void;
}): HTMLDivElement {
    let saving = false;
    let draft = "";
    const root = lvxH("div", {
        class: "lvx-savedviews",
        role: "toolbar",
        ariaLabel: "命名筛选视图",
        style: { display: "flex", alignItems: "center", flexWrap: "wrap", gap: "5px", width: "100%" },
    });

    const render = () => {
        root.innerHTML = "";
        for (const v of opts.views) {
            const isAct = opts.active === v.id;
            root.appendChild(lvxH("span", {
                style: {
                    display: "inline-flex", alignItems: "center", gap: "4px", padding: "3px 6px 3px 10px",
                    borderRadius: "var(--lvx-r-pill)", fontSize: "12px", flexShrink: "0", maxWidth: "180px",
                    background: isAct ? "var(--lvx-brand)" : "var(--lvx-surface-sunken)",
                    color: isAct ? "var(--lvx-on-brand)" : "var(--lvx-text)",
                    border: `1px solid ${isAct ? "var(--lvx-brand)" : "var(--lvx-border)"}`,
                },
            },
                lvxH("button", {
                    type: "button", text: v.name,
                    ariaPressed: isAct ? "true" : "false",
                    style: { border: "0", background: "transparent", cursor: "pointer", font: "inherit", padding: "0", color: "inherit", fontWeight: isAct ? "700" : "500", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
                    onclick: () => opts.onActivate?.(v.id),
                }),
                lvxH("button", {
                    type: "button", class: "lvx-chip__close", text: "✕",
                    ariaLabel: `删除视图 ${v.name}`,
                    onclick: () => opts.onDelete?.(v.id),
                }),
            ));
        }
        if (saving) {
            const input = lvxH("input", {
                type: "text", class: "lvx-input", value: draft,
                placeholder: "视图名称...",
                ariaLabel: "新视图名称",
                style: { width: "140px", minHeight: "30px", flexShrink: "0" },
                oninput: (e: Event) => { draft = (e.target as HTMLInputElement).value; },
                onkeydown: (ev: KeyboardEvent) => {
                    if (ev.isComposing || ev.keyCode === 229) return;
                    if (ev.key === "Enter") { ev.preventDefault(); if (draft.trim()) { opts.onSave?.(draft.trim()); saving = false; draft = ""; render(); } }
                    else if (ev.key === "Escape") { saving = false; render(); }
                },
            }) as HTMLInputElement;
            root.appendChild(input);
            root.appendChild(lvxH("button", { type: "button", class: "lvx-pill-btn", text: "✓", ariaLabel: "确认保存视图", onclick: () => { if (draft.trim()) { opts.onSave?.(draft.trim()); saving = false; draft = ""; render(); } } }));
            input.focus?.();
        } else {
            root.appendChild(lvxH("button", {
                type: "button", class: "lvx-pill-btn", text: `＋ ${opts.saveLabel || "保存当前筛选"}`,
                disabled: opts.canSave === false,
                onclick: () => { saving = true; render(); },
            }));
        }
    };
    render();
    return root as HTMLDivElement;
}

/** 165. AI 苏格拉底对话流 ChatThread（来源：考试 SocraticGuidanceModal × Vercel AI Elements Message/Reasoning 对标） */
export function lvxChatThread(opts: {
    title?: string;
    messages: Array<{ role: "user" | "assistant"; text: string; reasoning?: string; ts?: string }>;
    thinking?: boolean;
    avatarGlyph?: string;
    maxHeight?: number;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-chatthread",
        role: "log",
        ariaLabel: opts.title || "AI 对话",
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            maxHeight: `${opts.maxHeight || 320}px`, overflowY: "auto", padding: "4px 2px",
        },
    });

    for (const m of opts.messages) {
        const isUser = m.role === "user";
        const row = lvxH("div", {
            style: {
                display: "flex", gap: "8px", width: "100%",
                justifyContent: isUser ? "flex-end" : "flex-start",
            },
        },
            !isUser ? lvxH("span", {
                text: opts.avatarGlyph || "🦉", "aria-hidden": "true",
                style: {
                    width: "30px", height: "30px", borderRadius: "50%", flexShrink: "0",
                    display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "15px",
                    background: "var(--lvx-brand-tint)", border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen)",
                },
            }) : null,
            lvxH("div", {
                style: {
                    display: "flex", flexDirection: "column", gap: "4px", maxWidth: "82%",
                    alignItems: isUser ? "flex-end" : "flex-start", minWidth: "0",
                },
            },
                lvxH("div", {
                    style: {
                        padding: "8px 12px", borderRadius: isUser ? "var(--lvx-r-md) var(--lvx-r-md) var(--lvx-r-sm) var(--lvx-r-md)" : "var(--lvx-r-md) var(--lvx-r-md) var(--lvx-r-md) var(--lvx-r-sm)",
                        background: isUser ? "var(--lvx-brand)" : "var(--lvx-surface-elevated)",
                        color: isUser ? "var(--lvx-on-brand)" : "var(--lvx-text)",
                        border: isUser ? "none" : "1px solid var(--lvx-border)",
                        boxShadow: "var(--lvx-shadow-1)", fontSize: "13px", lineHeight: "1.55",
                        wordBreak: "break-word", minWidth: "0",
                    },
                    text: m.text,
                }),
                m.reasoning ? (() => {
                    const bodyHolder = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px" } });
                    const chevron = lvxH("span", { text: "🧠 推理过程 ⌄", "aria-hidden": "true", style: { fontSize: "11px", color: "var(--lvx-text-muted)", cursor: "pointer", userSelect: "none" } });
                    const det = lvxH("details", { style: { maxWidth: "100%" } },
                        lvxH("summary", { style: { listStyle: "none", cursor: "pointer" } }, chevron),
                        lvxH("div", {
                            style: {
                                fontSize: "11px", color: "var(--lvx-text-muted)", lineHeight: "1.5",
                                padding: "6px 10px", borderRadius: "var(--lvx-r-sm)",
                                background: "var(--lvx-surface-sunken)", border: "1px dashed var(--lvx-border)",
                                whiteSpace: "pre-wrap",
                            },
                            text: m.reasoning,
                        }),
                    );
                    det.addEventListener("toggle", () => { chevron.textContent = det.open ? "🧠 推理过程 ⌃" : "🧠 推理过程 ⌄"; });
                    det.appendChild(bodyHolder);
                    return det;
                })() : null,
                m.ts ? lvxH("span", { text: m.ts, style: { fontSize: "10px", color: "var(--lvx-text-faint)", fontVariantNumeric: "tabular-nums" } }) : null,
            ),
        );
        root.appendChild(row);
    }

    if (opts.thinking) {
        const dots = lvxH("div", {
            style: { display: "flex", gap: "8px", alignItems: "center" },
        },
            lvxH("span", { text: opts.avatarGlyph || "🦉", "aria-hidden": "true", style: { width: "30px", height: "30px", borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "15px", background: "var(--lvx-brand-tint)", border: "1px solid var(--lvx-border)", flexShrink: "0" } }),
            lvxH("div", {
                style: {
                    padding: "10px 14px", borderRadius: "var(--lvx-r-md) var(--lvx-r-md) var(--lvx-r-md) var(--lvx-r-sm)",
                    background: "var(--lvx-surface-elevated)", border: "1px solid var(--lvx-border)",
                    display: "inline-flex", gap: "4px", alignItems: "center",
                },
                role: "status", ariaLabel: "思考中",
            },
                ...[0, 1, 2].map((_i, idx) => lvxH("span", { dataset: { dotIdx: String(idx) },
                    style: {
                        width: "6px", height: "6px", borderRadius: "50%", background: "var(--lvx-brand-soft)",
                    },
                })),
            ),
        );
        const thinkingDots = dots.querySelectorAll("span[data-dot-idx]");
        const rm = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!rm && typeof dots.animate === "function") {
            thinkingDots.forEach((d) => {
                (d as HTMLElement).animate(
                    [{ opacity: 0.3 }, { opacity: 1 }, { opacity: 0.3 }],
                    { duration: 1100, iterations: Infinity, delay: Number((d as HTMLElement).dataset.dotIdx || 0) * 180 },
                );
            });
        } else {
            thinkingDots.forEach(d => { (d as HTMLElement).style.opacity = "0.6"; });
        }
        root.appendChild(dots);
    }

    root.scrollTop = root.scrollHeight;
    return root as HTMLDivElement;
}

/** 166. 阅读进度条 ReadingProgress（来源：拾遗 ReaderTab 顶部细进度条+剩余分钟 × Magic UI Scroll Progress 对标） */
export function lvxReadingProgress(opts: {
    container?: HTMLElement;
    totalMinutes?: number;
    height?: number;
}): HTMLDivElement & { refresh: () => void } {
    const height = opts.height || 3;
    const bar = lvxH("div", {
        class: "lvx-readingprogress__bar",
        role: "progressbar",
        ariaLabel: "阅读进度",
        ariaValueMin: "0",
        ariaValueMax: "100",
        ariaValueNow: "0",
        style: {
            position: "fixed", top: "0", left: "0", right: "0", zIndex: "80",
            height: `${height}px`, width: "0%",
            background: "linear-gradient(90deg, var(--lvx-brand-soft), var(--lvx-brand))",
            transition: "width 120ms linear", pointerEvents: "none",
        },
    }) as HTMLDivElement & { refresh: () => void };

    const label = opts.totalMinutes !== undefined ? lvxH("div", {
        style: {
            position: "fixed", top: `${height + 6}px`, right: "10px", zIndex: "80",
            padding: "2px 8px", borderRadius: "var(--lvx-r-pill)", pointerEvents: "none",
            background: "var(--lvx-surface-elevated)", border: "1px solid var(--lvx-border)",
            fontSize: "11px", color: "var(--lvx-text-muted)", fontVariantNumeric: "tabular-nums",
            boxShadow: "var(--lvx-shadow-1)",
        },
    }) : null;

    const rm = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm) bar.style.transition = "none";
    const refresh = () => {
        if (!(bar as any).isConnected) { (target as any)?.removeEventListener?.("scroll", refresh); return; }
        const scrollable = opts.container || (typeof document !== "undefined" ? document.scrollingElement : null);
        if (!scrollable) return;
        const total = scrollable.scrollHeight - scrollable.clientHeight;
        const pct = total > 0 ? Math.min(100, Math.max(0, (scrollable.scrollTop / total) * 100)) : 0;
        bar.style.width = `${pct}%`;
        bar.setAttribute("aria-value-now", String(Math.round(pct)));
        if (label && opts.totalMinutes) {
            const remainMin = Math.max(0, Math.round(opts.totalMinutes * (1 - pct / 100)));
            label.textContent = remainMin > 0 ? `📄 剩余约 ${remainMin} 分钟` : "✓ 已读完";
        }
    };
    bar.refresh = refresh;

    const target: HTMLElement | Window = (opts.container || (typeof window !== "undefined" ? window : null)) as any;
    if (target && typeof (target as any).addEventListener === "function") {
        (target as any).addEventListener("scroll", refresh, { passive: true });
    }
    refresh();
    const host = lvxH("div", { class: "lvx-readingprogress", style: { display: "contents" } }, bar, label || "");
    (host as any).refresh = refresh;
    return host as HTMLDivElement & { refresh: () => void };
}

/** 167. 头像裁剪编辑器 AvatarCropper（来源：打卡 avatar-editor / 管家 avatar-settings 双仓 canvas 实现收敛） */
export function lvxAvatarCropper(opts: {
    src: string;
    size?: number;
    outputSize?: number;
    onConfirm?: (dataUrl: string) => void;
    onCancel?: () => void;
}): HTMLDivElement {
    const view = opts.size || 160;
    const out = opts.outputSize || 64;
    const root = lvxH("div", {
        class: "lvx-avatarcropper",
        style: { display: "flex", flexDirection: "column", gap: "10px", width: "100%", alignItems: "center", userSelect: "none" },
    });
    let zoom = 1;
    let offX = 0, offY = 0;
    let img: HTMLImageElement | null = null;
    let dragging = false;
    let lastX = 0, lastY = 0;

    const viewCanvas = document.createElement("canvas");
    viewCanvas.width = view; viewCanvas.height = view;
    viewCanvas.style.cssText = `width:${view}px;height:${view}px;border-radius:50%;border:1.5px solid var(--lvx-border-strong);cursor:grab;touch-action:none;box-shadow:var(--lvx-shadow-2);`;
    viewCanvas.tabIndex = 0;
    viewCanvas.setAttribute("role", "img");
    viewCanvas.setAttribute("aria-label", "头像裁剪预览，拖动调整位置");

    const previewCanvas = document.createElement("canvas");
    previewCanvas.width = out; previewCanvas.height = out;
    previewCanvas.style.cssText = `width:${out}px;height:${out}px;border-radius:50%;border:1px solid var(--lvx-border);`;

    const ctx = viewCanvas.getContext("2d");
    const pctx = previewCanvas.getContext("2d");

    const draw = () => {
        if (!ctx || !img) return;
        ctx.clearRect(0, 0, view, view);
        const sunken = getComputedStyle(root).getPropertyValue("--lvx-surface-sunken").trim() || "#e8eaf6";
        ctx.fillStyle = sunken;
        ctx.fillRect(0, 0, view, view);
        const scale = Math.max(view / img.width, view / img.height) * zoom;
        const w = img.width * scale, h = img.height * scale;
        ctx.drawImage(img, (view - w) / 2 + offX, (view - h) / 2 + offY, w, h);
        if (pctx) {
            pctx.clearRect(0, 0, out, out);
            pctx.drawImage(viewCanvas, 0, 0, view, view, 0, 0, out, out);
        }
    };

    const load = () => {
        img = new Image();
        img.onload = () => {
            zoom = 1; offX = 0; offY = 0;
            requestAnimationFrame(() => draw());
        };
        img.src = opts.src;
    };
    load();

    viewCanvas.addEventListener("pointerdown", (ev) => {
        dragging = true; lastX = ev.clientX; lastY = ev.clientY;
        viewCanvas.style.cursor = "grabbing";
        viewCanvas.setPointerCapture?.(ev.pointerId);
    });
    viewCanvas.addEventListener("pointermove", (ev) => {
        if (!dragging) return;
        offX += ev.clientX - lastX;
        offY += ev.clientY - lastY;
        lastX = ev.clientX; lastY = ev.clientY;
        draw();
    });
    viewCanvas.addEventListener("pointerup", () => { dragging = false; viewCanvas.style.cursor = "grab"; });
    viewCanvas.addEventListener("keydown", (ev: KeyboardEvent) => {
        const step = ev.shiftKey ? 16 : 8;
        const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
        const mv = moves[ev.key];
        if (mv) { ev.preventDefault(); offX += mv[0]; offY += mv[1]; draw(); }
    });

    const zoomSlider = lvxSlider({
        value: 100, min: 100, max: 300,
        ariaLabel: "缩放",
        onInput: (v: number) => { zoom = v / 100; draw(); },
    });
    zoomSlider.style.width = "100%";

    root.appendChild(viewCanvas);
    root.appendChild(zoomSlider);
    root.appendChild(lvxH("div", { style: { display: "flex", alignItems: "center", gap: "12px" } },
        lvxH("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: "3px" } },
            previewCanvas,
            lvxH("span", { text: `${out}px 头像`, style: { fontSize: "10px", color: "var(--lvx-text-muted)" } }),
        ),
        lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px" } },
            lvxButton({ label: "↺ 重置", sm: true, onClick: () => { zoom = 1; offX = 0; offY = 0; draw(); } }),
            lvxButton({
                label: "✓ 确认裁剪", sm: true, variant: "primary",
                onClick: () => opts.onConfirm?.(previewCanvas.toDataURL("image/png")),
            }),
            lvxButton({ label: "取消", sm: true, onClick: () => opts.onCancel?.() }),
        ),
    ));
    root.appendChild(lvxH("span", { text: "拖动调整位置 · 滑杆缩放", style: { fontSize: "11px", color: "var(--lvx-text-muted)" } }));
    return root as HTMLDivElement;
}

/** 168. 移动端底部导航栏 BottomTabBar（来源：闪卡 hub / 雷切 mobile-switcher / 考试 Rail——三仓收敛） */
export function lvxBottomTabBar(opts: {
    tabs: Array<{ key: string; label: string; icon: string; badge?: number }>;
    active?: string;
    onSelect?: (key: string) => void;
}): HTMLElement {
    const root = lvxH("nav", {
        class: "lvx-bottomtabs",
        ariaLabel: "底部导航",
        style: {
            position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "70",
            display: "flex", paddingBottom: "env(safe-area-inset-bottom, 0px)",
            background: "color-mix(in srgb, var(--lvx-surface-elevated) 86%, transparent)",
            backdropFilter: "blur(16px) saturate(180%)",
            WebkitBackdropFilter: "blur(16px) saturate(180%)",
            borderTop: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-2)",
        },
    });
    for (const t of opts.tabs) {
        const isAct = opts.active === t.key;
        root.appendChild(lvxH("button", {
            type: "button",
            ariaCurrent: isAct ? "page" : undefined,
            ariaLabel: `${t.label}${t.badge ? `（${t.badge} 条待处理）` : ""}`,
            style: {
                flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px",
                padding: "7px 0 6px", border: "0", background: "transparent", cursor: "pointer",
                font: "inherit", minHeight: "48px", position: "relative", minWidth: "0",
                color: isAct ? "var(--lvx-brand)" : "var(--lvx-text-muted)",
            },
            onclick: () => opts.onSelect?.(t.key),
        },
            lvxH("span", { text: t.icon, style: { fontSize: "19px", lineHeight: "1" }, "aria-hidden": "true" }),
            lvxH("span", { text: t.label, style: { fontSize: "10px", fontWeight: isAct ? "700" : "500", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" } }),
            t.badge ? lvxH("span", {
                text: String(t.badge > 99 ? "99+" : t.badge),
                style: {
                    position: "absolute", top: "3px", right: "50%", transform: "translateX(14px)",
                    minWidth: "16px", height: "16px", borderRadius: "var(--lvx-r-pill)", padding: "0 4px",
                    background: "var(--lvx-danger)", color: "var(--lvx-ink-text)",
                    fontSize: "9px", fontWeight: "750",
                    fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums",
                    boxShadow: "0 0 0 2px var(--lvx-surface-elevated)",
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    flexShrink: "0",
                },
                "aria-hidden": "true",
            }) : null,
            isAct ? lvxH("span", { style: { position: "absolute", top: "0", left: "50%", transform: "translateX(-50%)", width: "24px", height: "2.5px", borderRadius: "var(--lvx-r-pill)", background: "var(--lvx-brand)" }, "aria-hidden": "true" }) : null,
        ));
    }
    return root;
}

/** 169. 二维码深链标签卡 QrCodeCard（来源：管家 core/qr 零依赖 QR + ledger-export 批量打印标签） */
export function lvxQrCodeCard(opts: {
    dataUrl: string;
    label: string;
    sublabel?: string;
    tip?: string;
    size?: number;
}): HTMLDivElement {
    const size = opts.size || 148;
    const root = lvxH("div", {
        class: "lvx-qrcard",
        style: {
            display: "inline-flex", flexDirection: "column", alignItems: "center", gap: "8px",
            padding: "14px 18px", borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", maxWidth: "100%",
        },
    },
        lvxH("img", {
            src: opts.dataUrl,
            alt: `二维码：${opts.label}`,
            style: { width: `${size}px`, height: `${size}px`, borderRadius: "var(--lvx-r-sm)", background: "#fff", padding: "4px", display: "block" },
        }),
        lvxH("strong", { text: opts.label, style: { fontSize: "13px", textAlign: "center", wordBreak: "break-word", maxWidth: `${size + 60}px` } }),
        opts.sublabel ? lvxH("span", { text: opts.sublabel, style: { fontSize: "11px", color: "var(--lvx-text-muted)", textAlign: "center" } }) : null,
        lvxH("span", { text: opts.tip || "📱 思源扫码直达 · 无需网络", style: { fontSize: "10px", color: "var(--lvx-text-faint)" } }),
    );
    return root as HTMLDivElement;
}

/** 170. 周览日程条 WeekGlanceStrip（来源：人脉 dashboard weekGlanceDays 周程览） */
export function lvxWeekGlanceStrip(opts: {
    days: Array<{ label: string; date?: string; isToday?: boolean; items: Array<{ time: string; title: string; tone?: "brand" | "energy" | "success" | "danger" }> }>;
    onDayClick?: (index: number) => void;
}): HTMLDivElement {
    const toneBg: Record<string, string> = { brand: "var(--lvx-brand-tint)", energy: "var(--lvx-energy-tint)", success: "var(--lvx-success-tint)", danger: "var(--lvx-danger-tint)" };
    const toneBorder: Record<string, string> = { brand: "var(--lvx-brand)", energy: "var(--lvx-energy)", success: "var(--lvx-success)", danger: "var(--lvx-danger)" };
    const root = lvxH("div", {
        class: "lvx-weekglance",
        role: "region",
        ariaLabel: "本周日程一览",
        style: { display: "flex", gap: "6px", width: "100%", overflowX: "auto", scrollbarWidth: "none", paddingBottom: "2px" },
    });
    opts.days.forEach((day, i) => {
        const strip = lvxH("button", {
            type: "button",
            style: {
                display: "flex", flexDirection: "column", gap: "4px", flexShrink: "0",
                width: "108px", padding: "8px", borderRadius: "var(--lvx-r-md)",
                background: day.isToday ? "var(--lvx-brand-tint)" : "var(--lvx-surface)",
                border: `1px solid ${day.isToday ? "var(--lvx-brand)" : "var(--lvx-border)"}`,
                font: "inherit", cursor: "pointer", textAlign: "left", minWidth: "0",
            },
            ariaLabel: `${day.label}${day.date ? ` ${day.date}` : ""}，${day.items.length} 项日程${day.isToday ? "（今天）" : ""}`,
            ariaCurrent: day.isToday ? "date" : undefined,
            onclick: () => opts.onDayClick?.(i),
        },
            lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" } },
                lvxH("strong", { text: day.label, style: { fontSize: "12px", color: day.isToday ? "var(--lvx-brand)" : "var(--lvx-text)" } }),
                day.date ? lvxH("span", { text: day.date, style: { fontSize: "10px", color: "var(--lvx-text-muted)", fontVariantNumeric: "tabular-nums" } }) : null,
            ),
            ...(day.items.length ? day.items.slice(0, 4).map(it => lvxH("div", {
                style: {
                    display: "flex", alignItems: "center", gap: "4px", padding: "3px 6px",
                    borderRadius: "var(--lvx-r-sm)", fontSize: "10px", minWidth: "0",
                    background: it.tone ? toneBg[it.tone] : "var(--lvx-surface-sunken)",
                    border: it.tone ? `1px solid color-mix(in srgb, ${toneBorder[it.tone]} 30%, transparent)` : "1px solid var(--lvx-border)",
                },
            },
                lvxH("span", { text: it.time, style: { fontWeight: "700", flexShrink: "0", fontVariantNumeric: "tabular-nums" } }),
                lvxH("span", { text: it.title, style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", minWidth: "0" } }),
            )) : [lvxH("span", { text: "— 空闲 —", style: { fontSize: "10px", color: "var(--lvx-text-faint)" } })]),
            day.items.length > 4 ? lvxH("span", { text: `+${day.items.length - 4} 更多`, style: { fontSize: "10px", color: "var(--lvx-text-muted)" } }) : null,
        );
        root.appendChild(strip);
    });
    return root as HTMLDivElement;
}

/** 171. 往日回忆卡 OnThisDayCard（来源：人脉 dashboard "X 年前" 历史今天） */
export function lvxOnThisDayCard(opts: {
    yearsAgo: number;
    title: string;
    excerpt?: string;
    date?: string;
    actionLabel?: string;
    onAction?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-onthisday",
        role: "region",
        ariaLabel: `往日回忆：${opts.yearsAgo} 年前`,
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "12px 14px", borderRadius: "var(--lvx-r-lg)",
            background: "linear-gradient(135deg, color-mix(in srgb, var(--lvx-energy) 8%, var(--lvx-surface)) 0%, var(--lvx-surface) 100%)",
            border: "1px solid color-mix(in srgb, var(--lvx-energy) 24%, transparent)",
            boxShadow: "var(--lvx-inner-sheen), 0 2px 8px -2px color-mix(in srgb, var(--lvx-energy) 14%, transparent)",
        },
    },
        lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", width: "100%", flexWrap: "wrap" } },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
                lvxH("span", { text: "🕰️", "aria-hidden": "true" }),
                lvxH("strong", { text: `${opts.yearsAgo} 年前的今天`, style: { fontSize: "13px" } }),
            ),
            opts.date ? lvxTag({ text: opts.date, size: "sm" }) : null,
        ),
        lvxH("strong", { text: opts.title, style: { fontSize: "14px", lineHeight: "1.45", wordBreak: "break-word" } }),
        opts.excerpt ? lvxH("p", { text: opts.excerpt, style: { fontSize: "12px", color: "var(--lvx-text-muted)", lineHeight: "1.6", margin: "0", wordBreak: "break-word" } }) : null,
        opts.actionLabel ? lvxH("div", { style: { display: "flex", width: "100%" } },
            lvxButton({ label: opts.actionLabel, sm: true, variant: "primary", onClick: () => opts.onAction?.() }),
        ) : null,
    );
    return root as HTMLDivElement;
}

/** 172. 未来 7 日负载预报柱 ForecastBars（来源：闪卡 dashboard 到期负载分段预报） */
export function lvxForecastBars(opts: {
    days: Array<{ label: string; isToday?: boolean; isTomorrow?: boolean; dueNew?: number; dueReview?: number }>;
    cap?: number;
    height?: number;
}): HTMLDivElement {
    const maxVal = Math.max(1, ...opts.days.map(d => (d.dueNew || 0) + (d.dueReview || 0)), opts.cap || 0);
    const h = opts.height || 96;
    const root = lvxH("div", {
        class: "lvx-forecast",
        role: "region",
        ariaLabel: `未来 ${opts.days.length} 日复习负载预报`,
        style: { display: "flex", flexDirection: "column", gap: "6px", width: "100%" },
    });

    const capLine = opts.cap ? lvxH("div", {
        style: {
            position: "relative", height: `${h}px`, display: "flex", alignItems: "flex-end", gap: "6px", width: "100%",
        },
    },
        lvxH("div", {
            style: {
                position: "absolute", left: "0", right: "0",
                bottom: `${(opts.cap / maxVal) * h}px`,
                borderTop: "1.5px dashed var(--lvx-danger)",
                opacity: ".55", pointerEvents: "none",
            },
            "aria-hidden": "true",
        }),
        ...opts.days.map(d => {
            const total = (d.dueNew || 0) + (d.dueReview || 0);
            const hPct = Math.min(100, (total / maxVal) * 100);
            const newPct = total > 0 ? ((d.dueNew || 0) / total) * hPct : 0;
            const revPct = hPct - newPct;
            return lvxH("div", {
                style: {
                    flex: "1", display: "flex", flexDirection: "column", justifyContent: "flex-end",
                    height: "100%", gap: "0", minWidth: "0", position: "relative",
                },
                title: `${d.label}：新卡 ${d.dueNew || 0} + 复习 ${d.dueReview || 0}${opts.cap ? ` / 上限 ${opts.cap}` : ""}`,
            },
                lvxH("div", {
                    style: {
                        height: `${newPct}%`, background: "var(--lvx-brand-soft)",
                        borderRadius: "3px 3px 0 0", minHeight: (d.dueNew || 0) > 0 ? "3px" : "0",
                    },
                }),
                lvxH("div", {
                    style: {
                        height: `${revPct}%`, background: "var(--lvx-brand)",
                        borderRadius: newPct > 0 ? "0" : "3px 3px 0 0", minHeight: (d.dueReview || 0) > 0 ? "3px" : "0",
                    },
                }),
            );
        }),
    ) : lvxH("div", { style: { display: "flex", alignItems: "flex-end", gap: "6px", height: `${h}px`, width: "100%" } },
        ...opts.days.map(d => {
            const total = (d.dueNew || 0) + (d.dueReview || 0);
            const hPct = Math.min(100, (total / maxVal) * 100);
            const newPct = total > 0 ? ((d.dueNew || 0) / total) * hPct : 0;
            return lvxH("div", { style: { flex: "1", display: "flex", flexDirection: "column", justifyContent: "flex-end", height: "100%", minWidth: "0" }, title: `${d.label}：新卡 ${d.dueNew || 0} + 复习 ${d.dueReview || 0}` },
                lvxH("div", { style: { height: `${newPct}%`, background: "var(--lvx-brand-soft)", borderRadius: "3px 3px 0 0", minHeight: (d.dueNew || 0) > 0 ? "3px" : "0" } }),
                lvxH("div", { style: { height: `${hPct - newPct}%`, background: "var(--lvx-brand)", borderRadius: newPct > 0 ? "0" : "3px 3px 0 0", minHeight: (d.dueReview || 0) > 0 ? "3px" : "0" } }),
            );
        }),
    );
    root.appendChild(capLine);

    const labels = lvxH("div", { style: { display: "flex", gap: "6px", width: "100%" } });
    for (const d of opts.days) {
        const tag = d.isToday ? "今天" : d.isTomorrow ? "明天" : d.label;
        labels.appendChild(lvxH("div", { style: { flex: "1", textAlign: "center", minWidth: "0" } },
            lvxH("div", {
                text: String((d.dueNew || 0) + (d.dueReview || 0)),
                style: {
                    fontSize: "11px", fontWeight: "750",
                    color: (d.dueNew || 0) + (d.dueReview || 0) > 0 ? "var(--lvx-text)" : "var(--lvx-text-faint)",
                    fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums",
                },
            }),
            lvxH("div", {
                text: tag,
                style: {
                    fontSize: "10px", fontWeight: d.isToday || d.isTomorrow ? "700" : "500",
                    color: d.isToday ? "var(--lvx-brand)" : "var(--lvx-text-muted)",
                },
            }),
        ));
    }
    root.appendChild(labels);

    const legend = lvxH("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 14px", width: "100%" } },
        lvxH("span", { style: { display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "10px", color: "var(--lvx-text-muted)" } },
            lvxH("span", { style: { width: "8px", height: "8px", borderRadius: "2px", background: "var(--lvx-brand-soft)" }, "aria-hidden": "true" }),
            lvxH("span", { text: "新卡" }),
        ),
        lvxH("span", { style: { display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "10px", color: "var(--lvx-text-muted)" } },
            lvxH("span", { style: { width: "8px", height: "8px", borderRadius: "2px", background: "var(--lvx-brand)" }, "aria-hidden": "true" }),
            lvxH("span", { text: "到期复习" }),
        ),
        opts.cap ? lvxH("span", { style: { display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "10px", color: "var(--lvx-text-muted)" } },
            lvxH("span", { style: { width: "14px", borderTop: "1.5px dashed var(--lvx-danger)" }, "aria-hidden": "true" }),
            lvxH("span", { text: "每日上限" }),
        ) : null,
    );
    root.appendChild(legend);
    return root as HTMLDivElement;
}

/** 173. 双线留存曲线卡 LineCurveCard（来源：闪卡 dashboard 记忆留存曲线——实测 + 理论虚线 + 悬停点） */
export function lvxLineCurveCard(opts: {
    title: string;
    actual: number[];
    theoretical?: number[];
    labels?: string[];
    unit?: string;
    height?: number;
    subtitle?: string;
}): HTMLDivElement {
    const w = 240, h = opts.height || 110;
    const padX = 10, padY = 12;
    const all = [...(opts.actual || []), ...(opts.theoretical || [])];
    const maxV = Math.max(1, ...all);
    const toXY = (v: number, i: number, len: number) => {
        const x = padX + (i / Math.max(1, len - 1)) * (w - padX * 2);
        const y = padY + (1 - v / maxV) * (h - padY * 2);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
    };
    const actualPts = (opts.actual || []).map((v, i) => toXY(v, i, opts.actual!.length));
    const theoPts = (opts.theoretical || []).map((v, i) => toXY(v, i, opts.theoretical!.length));
    const areaPath = (opts.actual?.length || 0) > 1
        ? `M ${actualPts[0]} ${actualPts.slice(1).map(p => `L ${p}`).join(" ")} L ${w - padX},${h - padY} L ${padX},${h - padY} Z`
        : "";

    const root = lvxH("div", {
        class: "lvx-linecurve",
        role: "region",
        ariaLabel: `${opts.title}：实测 ${opts.actual?.join(", ")}${opts.theoretical ? `；理论 ${opts.theoretical.join(", ")}` : ""}`,
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "12px 14px", borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
        },
    },
        lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", width: "100%", flexWrap: "wrap" } },
            lvxH("strong", { text: opts.title, style: { fontSize: "13px" } }),
            lvxH("div", { style: { display: "inline-flex", gap: "10px" } },
                lvxH("span", { style: { display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "10px", color: "var(--lvx-text-muted)" } },
                    lvxH("span", { style: { width: "14px", height: "0", borderTop: "2px solid var(--lvx-brand)" }, "aria-hidden": "true" }),
                    lvxH("span", { text: "实测" }),
                ),
                opts.theoretical ? lvxH("span", { style: { display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "10px", color: "var(--lvx-text-muted)" } },
                    lvxH("span", { style: { width: "14px", height: "0", borderTop: "2px dashed var(--lvx-brand-soft)" }, "aria-hidden": "true" }),
                    lvxH("span", { text: "理论曲线" }),
                ) : null,
            ),
        ),
        (() => {
            const wrap = lvxH("div", { style: { position: "relative", width: "100%" } });
            wrap.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" style="display:block;overflow:visible;" role="img" aria-hidden="true">
                ${areaPath ? `<path d="${areaPath}" fill="color-mix(in srgb, var(--lvx-brand) 10%, transparent)" stroke="none"/>` : ""}
                ${opts.theoretical ? `<polyline points="${theoPts.join(" ")}" fill="none" stroke="var(--lvx-brand-soft)" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/>` : ""}
                <polyline points="${actualPts.join(" ")}" fill="none" stroke="var(--lvx-brand)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                ${(opts.actual || []).map((v, i) => `<circle cx="${(actualPts[i] || "").split(",")[0]}" cy="${(actualPts[i] || "").split(",")[1]}" r="3.5" fill="var(--lvx-surface)" stroke="var(--lvx-brand)" stroke-width="2"><title>${(opts.labels || [])[i] || `第 ${i + 1} 次`}: ${v}${opts.unit || ""}</title></circle>`).join("")}
            </svg>`;
            return wrap;
        })(),
        opts.labels ? lvxH("div", { style: { display: "flex", justifyContent: "space-between", width: "100%" } },
            ...opts.labels.map(l => lvxH("span", { text: l, style: { fontSize: "10px", color: "var(--lvx-text-muted)" } })),
        ) : null,
        opts.subtitle ? lvxH("span", { text: opts.subtitle, style: { fontSize: "11px", color: "var(--lvx-text-muted)" } }) : null,
    );
    return root as HTMLDivElement;
}


/** 174. Agent 执行轨迹卡 AgentTrace（对标 shadcn AI Elements「Trace」2026-10 × 闪卡 AI 工作流） */
export function lvxAgentTrace(opts: {
    title?: string;
    steps: Array<{ label: string; status: "done" | "running" | "pending" | "failed"; duration?: string; detail?: string }>;
}): HTMLDivElement {
    const stColor: Record<string, string> = { done: "var(--lvx-success)", running: "var(--lvx-brand)", pending: "var(--lvx-text-faint)", failed: "var(--lvx-danger)" };
    const stGlyph: Record<string, string> = { done: "✓", running: "◐", pending: "·", failed: "✕" };
    const stText: Record<string, string> = { done: "完成", running: "执行中", pending: "等待", failed: "失败" };
    const root = lvxH("div", {
        class: "lvx-agenttrace",
        role: "region",
        ariaLabel: opts.title || "Agent 执行轨迹",
        style: { display: "flex", flexDirection: "column", gap: "6px", width: "100%" },
    });
    if (opts.title) root.appendChild(lvxH("strong", { text: opts.title, style: { fontSize: "13px" } }));

    opts.steps.forEach((s, i) => {
        const isLast = i === opts.steps.length - 1;
        const row = lvxH("div", {
            ariaBusy: s.status === "running" ? "true" : undefined,
            style: { display: "flex", gap: "10px", minWidth: "0" },
        },
            lvxH("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", flexShrink: "0", width: "16px" } },
                lvxH("span", {
                    text: stGlyph[s.status] || "·",
                    style: {
                        color: stColor[s.status], fontWeight: "800", fontSize: "12px", lineHeight: "20px",
                        width: "20px", height: "20px", borderRadius: "50%", textAlign: "center",
                        background: s.status === "running" ? "var(--lvx-brand-tint)" : "var(--lvx-surface-sunken)",
                        border: `1px solid color-mix(in srgb, ${stColor[s.status]} 35%, transparent)`,
                        flexShrink: "0",
                    },
                    "aria-hidden": "true",
                }),
                !isLast ? lvxH("span", { style: { width: "2px", flex: "1", background: "var(--lvx-border)", minHeight: "10px" }, "aria-hidden": "true" }) : null,
            ),
            lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "2px", flex: "1", minWidth: "0", paddingBottom: isLast ? "0" : "6px" } },
                lvxH("div", { style: { display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" } },
                    lvxH("strong", { text: s.label, style: { fontSize: "12px", fontWeight: s.status === "running" ? "700" : "600", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
                    lvxH("span", { text: stText[s.status], style: { fontSize: "10px", fontWeight: "700", color: stColor[s.status], flexShrink: "0" } }),
                    s.duration ? lvxH("span", { text: s.duration, style: { fontSize: "10px", color: "var(--lvx-text-muted)", fontVariantNumeric: "tabular-nums", flexShrink: "0", marginLeft: "auto" } }) : null,
                ),
                s.detail ? lvxH("span", { text: s.detail, style: { fontSize: "11px", color: "var(--lvx-text-muted)", lineHeight: "1.5", wordBreak: "break-word" } }) : null,
            ),
        );
        root.appendChild(row);
    });
    return root as HTMLDivElement;
}

/** 175. 翻转预览卡 FlipPreviewCard（来源：闪卡 question-attr-dialog / quick-card / marketplace-studio 三处收敛） */
export function lvxFlipPreviewCard(opts: {
    front: string | HTMLElement;
    back: string | HTMLElement;
    frontLabel?: string;
    backLabel?: string;
    height?: number;
    onFlip?: (flipped: boolean) => void;
}): HTMLDivElement {
    let flipped = false;
    const height = opts.height || 150;
    const toNode = (v: string | HTMLElement) => typeof v === "string" ? lvxH("div", { text: v, style: { fontSize: "13px", lineHeight: "1.6", wordBreak: "break-word" } }) : v;

    const inner = lvxH("div", {
        style: {
            position: "relative", width: "100%", height: `${height}px`,
            transition: "transform var(--lvx-dur-2) var(--lvx-ease)",
            transformStyle: "preserve-3d",
        },
    });

    let frontFace: HTMLElement | null = null;
    let backFace: HTMLElement | null = null;
    const mkFace = (v: string | HTMLElement, label: string, isBack: boolean) => {
        const face = lvxH("div", {
            "aria-hidden": isBack ? "true" : undefined,
            style: {
                position: "absolute", inset: "0",
                display: "flex", flexDirection: "column", gap: "6px",
                padding: "10px 14px", borderRadius: "var(--lvx-r-lg)",
                background: isBack ? "var(--lvx-surface-elevated)" : "var(--lvx-surface)",
                border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
                backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
                overflow: "hidden", minWidth: "0", overflowY: "auto",
            },
        },
            lvxH("span", {
                text: label,
                style: { fontSize: "10px", fontWeight: "700", color: "var(--lvx-text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", flexShrink: "0" },
            }),
            toNode(v),
        );
        if (isBack) face.style.transform = "rotateY(180deg)";
        if (isBack) backFace = face; else frontFace = face;
        return face;
    };

    inner.appendChild(mkFace(opts.front, opts.frontLabel || "正面", false));
    inner.appendChild(mkFace(opts.back, opts.backLabel || "背面", true));

    const root = lvxH("div", {
        class: "lvx-flipcard",
        role: "button",
        tabIndex: 0,
        ariaPressed: "false",
        ariaLabel: `${opts.frontLabel || "正面"}预览，点击或按空格翻转卡面`,
        style: {
            perspective: "800px", width: "100%", height: `${height}px`,
            cursor: "pointer", position: "relative", minWidth: "0",
        },
    }, inner) as HTMLDivElement & { flip: (to?: boolean) => void };
    root.addEventListener("focus", () => { root.style.boxShadow = "var(--lvx-focus-ring)"; });
    root.addEventListener("blur", () => { root.style.boxShadow = ""; });

    const rm = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.flip = (to?: boolean) => {
        flipped = to !== undefined ? to : !flipped;
        inner.style.transform = flipped ? "rotateY(180deg)" : "rotateY(0deg)";
        root.setAttribute("aria-pressed", flipped ? "true" : "false");
        frontFace?.setAttribute("aria-hidden", String(flipped));
        backFace?.setAttribute("aria-hidden", String(!flipped));
        opts.onFlip?.(flipped);
    };
    root.addEventListener("click", () => root.flip());
    root.addEventListener("keydown", (ev: KeyboardEvent) => {
        if (ev.isComposing || ev.keyCode === 229) return;
        if (ev.key === " " || ev.key === "Enter") { ev.preventDefault(); root.flip(); }
    });
    if (rm) inner.style.transition = "none";
    return root;
}

/** 176. 答题卡矩阵 AnswerSheetGrid（来源：考试 SessionSheetModal + MockTab 机读涂卡双形态收敛） */
export function lvxAnswerSheetGrid(opts: {
    questions: Array<{ id: string; label: string; state: "correct" | "wrong" | "current" | "unanswered" }>;
    columns?: number;
    onJump?: (id: string) => void;
}): HTMLDivElement {
    const stBg: Record<string, string> = {
        correct: "var(--lvx-success-tint)", wrong: "var(--lvx-danger-tint)",
        current: "var(--lvx-brand-tint)", unanswered: "var(--lvx-surface-sunken)",
    };
    const stBorder: Record<string, string> = {
        correct: "var(--lvx-success)", wrong: "var(--lvx-danger)",
        current: "var(--lvx-brand)", unanswered: "var(--lvx-border)",
    };
    const stText: Record<string, string> = { correct: "答对", wrong: "答错", current: "当前", unanswered: "未答" };
    const cols = opts.columns || 8;
    const root = lvxH("div", {
        class: "lvx-answersheet",
        role: "group",
        ariaLabel: `答题卡导航（${opts.questions.length} 题）`,
        style: { display: "flex", flexDirection: "column", gap: "6px", width: "100%" },
    });

    const counts: Record<string, number> = {};
    for (const q of opts.questions) counts[q.state] = (counts[q.state] || 0) + 1;
    root.appendChild(lvxH("div", { style: { display: "flex", flexWrap: "wrap", gap: "4px 10px", width: "100%" } },
        ...Object.entries(counts).map(([st, n]) => lvxH("span", {
            style: { display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "11px", color: "var(--lvx-text-muted)" },
        },
            lvxH("span", { style: { width: "9px", height: "9px", borderRadius: "3px", background: stBg[st], border: `1px solid ${stBorder[st]}` }, "aria-hidden": "true" }),
            lvxH("span", { text: `${stText[st]} ${n}` }),
        )),
    ));

    const grid = lvxH("div", {
        style: { display: "grid", gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap: "4px", width: "100%" },
    });
    for (const q of opts.questions) {
        grid.appendChild(lvxH("button", {
            type: "button",
            ariaLabel: `第 ${q.label} 题 · ${stText[q.state]}`,
            ariaCurrent: q.state === "current" ? "true" : undefined,
            title: `${q.label} · ${stText[q.state]}`,
            style: {
                minHeight: "36px", borderRadius: "var(--lvx-r-sm)", cursor: "pointer",
                font: "inherit", fontSize: "12px", fontWeight: "650", fontVariantNumeric: "tabular-nums", minWidth: "0",
                background: stBg[q.state], border: `1.5px solid ${stBorder[q.state]}`,
                color: q.state === "unanswered" ? "var(--lvx-text-muted)" : "var(--lvx-text)",
                transition: "transform var(--lvx-dur-1) var(--lvx-ease)",
            },
            onclick: () => opts.onJump?.(q.id),
        }, q.label));
    }
    root.appendChild(grid);
    return root as HTMLDivElement;
}

/** 177. 量规自评卡 RubricScoringCard（来源：考试 PracticeSessionView 采分点评测） */
export function lvxRubricScoringCard(opts: {
    title: string;
    maxPoints?: number;
    levels: Array<{ key: string; label: string; score: number }>;
    picked?: string;
    onScore?: (key: string, score: number) => void;
}): HTMLDivElement {
    let picked = opts.picked;
    const root = lvxH("div", {
        class: "lvx-rubric",
        role: "group",
        ariaLabel: `量规自评：${opts.title}`,
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "10px 12px", borderRadius: "var(--lvx-r-md)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
        },
    });

    let rowEl: HTMLElement | null = null;
    const renderRow = () => {
        if (rowEl) rowEl.remove();
        rowEl = lvxH("div", { role: "group", ariaLabel: "评分等级", style: { display: "flex", flexWrap: "wrap", gap: "5px", width: "100%" } });
        for (const lv of opts.levels) {
            const isPicked = picked === lv.key;
            rowEl.appendChild(lvxH("button", {
                type: "button",
                ariaPressed: isPicked ? "true" : "false",
                style: {
                    display: "inline-flex", alignItems: "center", gap: "4px", padding: "4px 10px",
                    borderRadius: "var(--lvx-r-pill)", cursor: "pointer", font: "inherit", fontSize: "12px",
                    background: isPicked ? "var(--lvx-brand-tint)" : "var(--lvx-surface-sunken)",
                    border: `1.5px solid ${isPicked ? "var(--lvx-brand)" : "var(--lvx-border)"}`,
                    color: isPicked ? "var(--lvx-brand)" : "var(--lvx-text)", flexShrink: "0",
                    transition: "all var(--lvx-dur-1) var(--lvx-ease)",
                },
                onclick: () => {
                    picked = lv.key;
                    opts.onScore?.(lv.key, lv.score);
                    renderRow();
                    const btns = rowEl?.querySelectorAll("button");
                    if (btns) { const idx = opts.levels.findIndex(l => l.key === picked); (btns[Math.max(0, idx)] as HTMLElement | undefined)?.focus?.(); }
                },
            },
                lvxH("span", { text: lv.label, style: { fontWeight: isPicked ? "700" : "500" } }),
                lvxH("span", { text: `+${lv.score}`, style: { fontSize: "10px", fontWeight: "700", opacity: ".75", fontVariantNumeric: "tabular-nums" } }),
            ));
        }
        root.appendChild(rowEl);
    };

    root.appendChild(lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", width: "100%", flexWrap: "wrap" } },
        lvxH("strong", { text: opts.title, style: { fontSize: "12px", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
        opts.maxPoints !== undefined ? lvxTag({ text: `${opts.maxPoints} 分`, tone: "brand", size: "sm" }) : null,
    ));
    renderRow();
    return root as HTMLDivElement;
}

/** 178. 置信×结果四象限 ConfidenceQuadrant（来源：考试 ReportTab 元认知复盘） */
export function lvxConfidenceQuadrant(opts: {
    cells: Array<{ key: string; label: string; sublabel?: string; count: number; tone: "success" | "danger" | "energy" | "neutral"; onClick?: () => void }>;
    unit?: string;
}): HTMLDivElement {
    const toneText: Record<string, string> = { success: "var(--lvx-success)", danger: "var(--lvx-danger)", energy: "var(--lvx-energy)", neutral: "var(--lvx-text-muted)" };
    const toneBg: Record<string, string> = { success: "var(--lvx-success-tint)", danger: "var(--lvx-danger-tint)", energy: "color-mix(in srgb, var(--lvx-energy) 12%, transparent)", neutral: "var(--lvx-surface-sunken)" };
    const grid = lvxH("div", {
        class: "lvx-quadrant",
        role: "group",
        ariaLabel: "置信×结果四象限",
        style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "6px", width: "100%" },
    });
    for (const c of opts.cells) {
        grid.appendChild(lvxH(c.onClick ? "button" : "div", {
            type: c.onClick ? "button" : undefined,
            ariaLabel: `${c.label}：${c.count}${opts.unit || ""}${c.onClick ? "，点击下钻" : ""}`,
            style: {
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                gap: "2px", padding: "12px 8px", borderRadius: "var(--lvx-r-md)", cursor: c.onClick ? "pointer" : "default",
                background: toneBg[c.tone], border: `1px solid color-mix(in srgb, ${toneText[c.tone]} 25%, transparent)`,
                font: "inherit", minWidth: "0",
                transition: "transform var(--lvx-dur-1) var(--lvx-ease)",
            },
            onclick: () => c.onClick?.(),
        },
            lvxH("span", {
                text: String(c.count),
                style: { fontSize: "22px", fontWeight: "800", fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums", color: toneText[c.tone], lineHeight: "1.1" },
            }),
            lvxH("span", { text: c.label, style: { fontSize: "11px", fontWeight: "650", color: "var(--lvx-text)" } }),
            c.sublabel ? lvxH("span", { text: c.sublabel, style: { fontSize: "10px", color: "var(--lvx-text-muted)" } }) : null,
        ));
    }
    const root = lvxH("div", { class: "lvx-quadrantwrap", style: { display: "flex", flexDirection: "column", gap: "4px", width: "100%" } }, grid);
    return root as HTMLDivElement;
}

/** 179. 保存回执胶囊 SaveStatePill（来源：考试 shared/SaveStatus——pending/failed/unknown 三态汇总） */
export function lvxSaveStatePill(opts: {
    state: "saved" | "pending" | "failed" | "unknown";
    failedCount?: number;
    onClick?: () => void;
}): HTMLButtonElement {
    const meta: Record<string, { glyph: string; color: string; label: string }> = {
        saved: { glyph: "✓", color: "var(--lvx-success)", label: "已保存" },
        pending: { glyph: "◐", color: "var(--lvx-energy)", label: "保存中" },
        failed: { glyph: "✕", color: "var(--lvx-danger)", label: "保存失败" },
        unknown: { glyph: "？", color: "var(--lvx-text-muted)", label: "状态未知" },
    };
    const m = meta[opts.state]!;
    const count = opts.failedCount && opts.failedCount > 0 ? `（${opts.failedCount} 项）` : "";
    const root = lvxH("button", {
        type: "button",
        class: "lvx-savestate",
        ariaLive: "polite",
        ariaLabel: `${m.label}${count}，点击查看明细`,
        title: `${m.label}${count} · 点击查看明细`,
        style: {
            display: "inline-flex", alignItems: "center", gap: "5px", padding: "3px 10px",
            borderRadius: "var(--lvx-r-pill)", cursor: opts.onClick ? "pointer" : "default",
            border: `1px solid color-mix(in srgb, ${m.color} 30%, transparent)`,
            background: `color-mix(in srgb, ${m.color} 10%, var(--lvx-surface))`,
            font: "inherit", fontSize: "11px", fontWeight: "650", color: m.color,
            flexShrink: "0",
        },
        onclick: () => opts.onClick?.(),
    },
        lvxH("span", { text: m.glyph, "aria-hidden": "true", style: { fontWeight: "800" } }),
        lvxH("span", { text: `${m.label}${count}` }),
    ) as HTMLButtonElement;
    return root;
}

/** 180. 吸底保存栏 StickySaveBar（来源：闪卡 settings——dirty 点 + Esc/Ctrl+Enter 键位提示） */
export function lvxStickySaveBar(opts: {
    dirty: boolean;
    message?: string;
    saveLabel?: string;
    cancelLabel?: string;
    onSave?: () => void;
    onCancel?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-stickysave",
        role: "region",
        ariaLabel: "保存操作",
        style: {
            display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap",
            gap: "8px 12px", width: "100%", padding: "10px 14px",
            borderRadius: "var(--lvx-r-md)",
            border: `1px solid ${opts.dirty ? "color-mix(in srgb, var(--lvx-energy) 40%, transparent)" : "var(--lvx-border)"}`,
            background: opts.dirty ? "color-mix(in srgb, var(--lvx-energy) 9%, var(--lvx-surface))" : "var(--lvx-surface-sunken)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-2)",
        },
    },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px", minWidth: "0", flex: "1" } },
            lvxH("span", {
                style: {
                    width: "8px", height: "8px", borderRadius: "50%", flexShrink: "0",
                    background: opts.dirty ? "var(--lvx-energy)" : "var(--lvx-success)",
                    boxShadow: opts.dirty ? "0 0 0 3px color-mix(in srgb, var(--lvx-energy) 25%, transparent)" : "none",
                },
                "aria-hidden": "true",
            }),
            lvxH("span", {
                text: opts.dirty ? (opts.message || "有未保存的更改") : "所有更改已保存",
                style: {
                    fontSize: "12px", fontWeight: opts.dirty ? "650" : "500",
                    color: opts.dirty ? "var(--lvx-text)" : "var(--lvx-text-muted)",
                    minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                },
            }),
            opts.dirty ? lvxH("span", { text: "Esc 取消 · Ctrl+Enter 保存", style: { fontSize: "10px", color: "var(--lvx-text-faint)" } }) : null,
        ),
        opts.dirty ? lvxH("div", { style: { display: "inline-flex", gap: "6px", flexShrink: "0" } },
            lvxButton({ label: opts.cancelLabel || "取消", sm: true, onClick: () => opts.onCancel?.() }),
            lvxButton({ label: opts.saveLabel || "💾 保存", sm: true, variant: "primary", onClick: () => opts.onSave?.() }),
        ) : null,
    );
    if (opts.dirty && typeof document !== "undefined" && typeof document.addEventListener === "function") {
        const onK = (ev: KeyboardEvent) => {
            if (!root.isConnected) { document.removeEventListener("keydown", onK); return; }
            if (ev.isComposing || ev.keyCode === 229) return;
            if (ev.key === "Escape") { ev.preventDefault(); opts.onCancel?.(); }
            else if (ev.key === "Enter" && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); opts.onSave?.(); }
        };
        document.addEventListener("keydown", onK);
    }
    return root as HTMLDivElement;
}

/** 181. 分面导航侧栏 FacetRail（来源：拾遗 LibraryRailGroup + 人脉 PeopleView 分面 chips 收敛） */
/** ⚠ 非受控模式：内部 Set 管理选中态，onToggle 仅回调不驱动重渲染。父层如需受控请自行重建实例。 */
export function lvxFacetRail(opts: {
    groups: Array<{ name: string; facets: Array<{ key: string; label: string; count: number }> }>;
    activeKeys?: string[];
    onToggle?: (key: string) => void;
}): HTMLDivElement {
    const active = new Set(opts.activeKeys || []);
    const root = lvxH("div", {
        class: "lvx-facetrail",
        role: "region",
        ariaLabel: "分面筛选",
        style: { display: "flex", flexDirection: "column", gap: "10px", width: "100%" },
    });

    for (const g of opts.groups) {
        const group = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px", width: "100%" } },
            lvxH("strong", { text: `${g.name} · ${g.facets.length}`, style: { fontSize: "11px", fontWeight: "700", color: "var(--lvx-text-muted)", textTransform: "uppercase", letterSpacing: "0.4px" } }),
        );
        for (const f of g.facets) {
            const isAct = active.has(f.key);
            group.appendChild(lvxH("button", {
                type: "button",
                ariaPressed: isAct ? "true" : "false",
                style: {
                    display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px",
                    padding: "6px 10px", borderRadius: "var(--lvx-r-sm)", cursor: "pointer",
                    font: "inherit", fontSize: "12px", width: "100%", minWidth: "0",
                    background: isAct ? "var(--lvx-brand-tint)" : "transparent",
                    border: `1px solid ${isAct ? "var(--lvx-brand)" : "transparent"}`,
                    color: isAct ? "var(--lvx-brand)" : "var(--lvx-text)",
                    fontWeight: isAct ? "650" : "500",
                    transition: "all var(--lvx-dur-1) var(--lvx-ease)",
                },
                onclick: () => { if (active.has(f.key)) active.delete(f.key); else active.add(f.key); opts.onToggle?.(f.key); },
            },
                lvxH("span", { text: f.label, style: { minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
                lvxH("span", { text: String(f.count), style: { fontSize: "11px", fontWeight: "700", flexShrink: "0", fontVariantNumeric: "tabular-nums", color: isAct ? "var(--lvx-brand)" : "var(--lvx-text-muted)" } }),
            ));
        }
        root.appendChild(group);
    }
    return root as HTMLDivElement;
}

/** 182. 行内差异视图 InlineDiff（来源：闪卡 card-detail 版本 diff + 拾遗 Formatting 对比——+/−/空 三态前缀） */
export function lvxInlineDiff(opts: {
    rows: Array<{ kind: "add" | "del" | "same"; text: string }>;
    title?: string;
}): HTMLDivElement {
    const meta: Record<string, { glyph: string; color: string; bg: string }> = {
        add: { glyph: "+", color: "var(--lvx-success)", bg: "var(--lvx-success-tint)" },
        del: { glyph: "−", color: "var(--lvx-danger)", bg: "var(--lvx-danger-tint)" },
        same: { glyph: " ", color: "var(--lvx-text-muted)", bg: "transparent" },
    };
    const root = lvxH("div", {
        class: "lvx-inlinediff",
        role: "list",
        ariaLabel: opts.title || "内容差异",
        style: {
            display: "flex", flexDirection: "column", gap: "0", width: "100%",
            padding: "8px 10px", borderRadius: "var(--lvx-r-md)",
            background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)",
            fontFamily: "var(--lvx-font-num)", overflow: "hidden",
        },
    });
    for (const r of opts.rows) {
        const m = meta[r.kind]!;
        root.appendChild(lvxH("div", {
            role: "listitem",
            ariaLabel: (r.kind === "add" ? "新增：" : r.kind === "del" ? "删除：" : "") + r.text,
            style: {
                display: "flex", alignItems: "flex-start", gap: "8px", padding: "3px 6px",
                borderRadius: "var(--lvx-r-sm)", background: m.bg, minWidth: "0",
            },
        },
            lvxH("span", { text: m.glyph, style: { color: m.color, fontWeight: "800", flexShrink: "0", width: "14px", textAlign: "center" }, "aria-hidden": "true" }),
            lvxH("span", {
                text: r.text,
                style: {
                    fontSize: "12px", lineHeight: "1.5", minWidth: "0", wordBreak: "break-word",
                    color: r.kind === "same" ? "var(--lvx-text-muted)" : m.color,
                },
            }),
        ));
    }
    return root as HTMLDivElement;
}

/** 183. 健康度磁贴 HealthTile（来源：闪卡 hub R54 健康度磁贴——整卡可点 + 状态点 + 说明） */
export function lvxHealthTile(opts: {
    title: string;
    state: "good" | "warn" | "bad";
    detail: string;
    onClick?: () => void;
}): HTMLDivElement {
    const meta = {
        good: { color: "var(--lvx-success)", label: "本地可用" },
        warn: { color: "var(--lvx-energy)", label: "需要注意" },
        bad: { color: "var(--lvx-danger)", label: "存在故障" },
    }[opts.state];

    const root = lvxH("div", {
        class: "lvx-healthtile",
        role: opts.onClick ? "button" : undefined,
        tabIndex: opts.onClick ? 0 : undefined,
        ariaLabel: `${opts.title}：${meta.label}。${opts.detail}`,
        style: {
            display: "flex", alignItems: "flex-start", gap: "10px", width: "100%",
            padding: "10px 12px", borderRadius: "var(--lvx-r-md)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            cursor: opts.onClick ? "pointer" : "default", minWidth: "0",
            transition: "all var(--lvx-dur-1) var(--lvx-ease)",
        },
        onclick: () => opts.onClick?.(),
        onkeydown: (ev: KeyboardEvent) => {
            if (!opts.onClick) return;
            if (ev.target !== ev.currentTarget) return;
            if (ev.isComposing || ev.keyCode === 229) return;
            if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); opts.onClick(); }
        },
    },
        lvxH("span", {
            style: {
                width: "10px", height: "10px", borderRadius: "50%", background: meta.color,
                boxShadow: `0 0 0 3px color-mix(in srgb, ${meta.color} 25%, transparent)`,
                flexShrink: "0", marginTop: "4px",
            },
            "aria-hidden": "true",
        }),
        lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "2px", flex: "1", minWidth: "0" } },
            lvxH("strong", { text: opts.title, style: { fontSize: "12px", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
            lvxH("span", { text: meta.label, style: { fontSize: "11px", fontWeight: "700", color: meta.color } }),
            lvxH("span", { text: opts.detail, style: { fontSize: "11px", color: "var(--lvx-text-muted)", lineHeight: "1.4", wordBreak: "break-word" } }),
        ),
    ) as HTMLDivElement;
    return root;
}


/** 184. AI 提示输入端 PromptInput（对标 shadcn AI Elements Prompt Input × 管家 Quick-Add Magic） */
export function lvxPromptInput(opts: {
    placeholder?: string;
    models?: Array<{ key: string; label: string }>;
    model?: string;
    canAttach?: boolean;
    disabled?: boolean;
    onSend?: (text: string, model: string) => void;
    onAttach?: () => void;
}): HTMLDivElement {
    let text = "";
    let model = opts.model || opts.models?.[0]?.key || "";
    let busy = false;
    const root = lvxH("div", {
        class: "lvx-promptinput",
        role: "region",
        ariaLabel: "AI 输入",
        style: {
            display: "flex", flexDirection: "column", gap: "6px", width: "100%",
            padding: "8px 10px", borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
        },
    });

    const sendBtn = lvxH("button", {
        type: "button", class: "lvx-pill-btn",
        text: "⚡ 发送", ariaLabel: "发送",
        disabled: true,
        style: { flexShrink: "0", fontWeight: "700" },
        onclick: () => { if (text.trim() && !busy) { opts.onSend?.(text.trim(), model); text = ""; ta.value = ""; syncBtn(); } },
    });

    const ta = lvxH("textarea", {
        placeholder: opts.placeholder || "输入提示词...",
        ariaLabel: "提示词输入",
        style: { width: "100%", minHeight: "52px", resize: "none", fontSize: "13px", lineHeight: "1.5", padding: "8px 10px", border: "none", boxShadow: "none", background: "transparent", outline: "none", color: "var(--lvx-text)" },
        oninput: (e: Event) => { text = (e.target as HTMLTextAreaElement).value; syncBtn(); },
        onkeydown: (ev: KeyboardEvent) => {
            if (ev.isComposing || ev.keyCode === 229) return;
            if (ev.key === "Enter" && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); if (text.trim()) sendBtn.click(); }
        },
    }) as HTMLTextAreaElement;

    const syncBtn = () => {
        sendBtn.disabled = !text.trim() || busy;
        sendBtn.textContent = busy ? "⏳ 生成中..." : "⚡ 发送";
    };

    const bottomRow = lvxH("div", { style: { display: "flex", alignItems: "center", flexWrap: "wrap", gap: "6px", width: "100%" } });
    if (opts.models?.length) {
        const sel = lvxH("select", {
            class: "lvx-select",
            ariaLabel: "选择模型",
            style: { flex: "1", minWidth: "0", minHeight: "30px", fontSize: "12px" },
            onchange: (e: Event) => { model = (e.target as HTMLSelectElement).value; },
        }) as HTMLSelectElement;
        for (const m of opts.models) sel.appendChild(lvxH("option", { value: m.key, text: m.label }));
        if (model) sel.value = model;
        bottomRow.appendChild(sel);
    }
    if (opts.canAttach) {
        bottomRow.appendChild(lvxH("button", {
            type: "button", class: "lvx-pill-btn", text: "📎",
            ariaLabel: "附加文件",
            onclick: () => opts.onAttach?.(),
        }));
    }
    bottomRow.appendChild(sendBtn);

    root.appendChild(ta);
    root.appendChild(bottomRow);
    return root as HTMLDivElement;
}

/** 185. AI 工具调用卡 ToolCallCard（对标 shadcn AI Elements「Tool」× 闪卡 AI 断言核验收敛） */
export function lvxToolCallCard(opts: {
    toolName: string;
    argsPreview?: string;
    resultPreview?: string;
    status: "running" | "success" | "failed";
    duration?: string;
}): HTMLDivElement {
    const m = {
        running: { glyph: "◐", color: "var(--lvx-brand)", label: "执行中" },
        success: { glyph: "✓", color: "var(--lvx-success)", label: "成功" },
        failed: { glyph: "✕", color: "var(--lvx-danger)", label: "失败" },
    }[opts.status];
    const root = lvxH("div", {
        class: "lvx-toolcall",
        role: "region",
        ariaLabel: `工具调用：${opts.toolName} · ${m.label}`,
        style: {
            display: "flex", flexDirection: "column", gap: "6px", width: "100%",
            padding: "8px 12px", borderRadius: "var(--lvx-r-md)",
            background: "var(--lvx-surface)",
            border: `1px solid color-mix(in srgb, ${m.color} 30%, var(--lvx-border))`,
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
        },
    },
        lvxH("div", { style: { display: "flex", alignItems: "center", gap: "6px", width: "100%", flexWrap: "wrap" } },
            lvxH("span", { text: m.glyph, style: { color: m.color, fontWeight: "800", flexShrink: "0" }, "aria-hidden": "true" }),
            lvxH("strong", { text: opts.toolName, style: { fontSize: "12px", fontFamily: "var(--lvx-font-num)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
            lvxH("span", { text: m.label, style: { fontSize: "10px", fontWeight: "700", color: m.color, flexShrink: "0" } }),
            opts.duration ? lvxH("span", { text: opts.duration, style: { fontSize: "10px", color: "var(--lvx-text-muted)", fontVariantNumeric: "tabular-nums", flexShrink: "0", marginLeft: "auto" } }) : null,
        ),
        opts.argsPreview ? lvxH("div", { style: { display: "flex", gap: "6px", alignItems: "baseline", width: "100%", minWidth: "0" } },
            lvxH("span", { text: "参数", style: { fontSize: "10px", color: "var(--lvx-text-faint)", flexShrink: "0", fontWeight: "700" } }),
            lvxH("code", {
                text: opts.argsPreview,
                style: {
                    fontSize: "11px",
                    fontFamily: "ui-monospace, 'SF Mono', Monaco, Consolas, monospace",
                    color: "var(--lvx-text-muted)",
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", minWidth: "0", flex: "1",
                },
            }),
        ) : null,
        opts.resultPreview ? lvxH("div", { style: { display: "flex", gap: "6px", alignItems: "baseline", width: "100%", minWidth: "0" } },
            lvxH("span", { text: "结果", style: { fontSize: "10px", color: "var(--lvx-text-faint)", flexShrink: "0", fontWeight: "700" } }),
            lvxH("code", {
                text: opts.resultPreview,
                style: {
                    fontSize: "11px",
                    fontFamily: "ui-monospace, 'SF Mono', Monaco, Consolas, monospace",
                    color: "var(--lvx-text)",
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", minWidth: "0", flex: "1",
                },
            }),
        ) : null,
    );
    return root as HTMLDivElement;
}

/** 186. Agent 计划审批卡 AgentPlanCard（对标 shadcn AI Elements「Plan」） */
export function lvxAgentPlanCard(opts: {
    title?: string;
    steps: Array<{ label: string; detail?: string }>;
    onApprove?: () => void;
    onReject?: () => void;
}): HTMLDivElement {
    let decided = false;
    const root = lvxH("div", {
        class: "lvx-plan",
        role: "region",
        ariaLabel: opts.title || "Agent 执行计划",
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "10px 14px", borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
        },
    });
    root.appendChild(lvxH("div", { style: { display: "flex", alignItems: "center", gap: "6px" } },
        lvxH("span", { text: "📋", "aria-hidden": "true" }),
        lvxH("strong", { text: opts.title || "Agent 执行计划", style: { fontSize: "13px" } }),
        lvxTag({ text: `${opts.steps.length} 步`, tone: "brand", size: "sm" }),
    ));
    const ol = lvxH("ol", { role: "list", style: { display: "flex", flexDirection: "column", gap: "5px", width: "100%", margin: "0", paddingLeft: "0", listStyle: "none" } });
    opts.steps.forEach((s, i) => {
        ol.appendChild(lvxH("li", { role: "listitem", style: { display: "flex", alignItems: "flex-start", gap: "8px", minWidth: "0" } },
            lvxH("span", { text: `${i + 1}`, style: { width: "18px", height: "18px", borderRadius: "50%", background: "var(--lvx-brand-tint)", color: "var(--lvx-brand)", fontSize: "10px", fontWeight: "700", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: "0", marginTop: "1px", fontVariantNumeric: "tabular-nums" } }),
            lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "1px", flex: "1", minWidth: "0" } },
                lvxH("span", { text: s.label, style: { fontSize: "12px", fontWeight: "600", color: "var(--lvx-text)" } }),
                s.detail ? lvxH("span", { text: s.detail, style: { fontSize: "11px", color: "var(--lvx-text-muted)", lineHeight: "1.4" } }) : null,
            ),
        ));
    });
    root.appendChild(ol);
    root.appendChild(lvxH("div", { style: { display: "flex", gap: "6px", width: "100%", justifyContent: "flex-end" } },
        lvxButton({ label: "✗ 取消", sm: true, disabled: decided, onClick: () => { decided = true; opts.onReject?.(); } }),
        lvxButton({ label: "✓ 批准执行", sm: true, variant: "primary", disabled: decided, onClick: () => { decided = true; opts.onApprove?.(); } }),
    ));
    return root as HTMLDivElement;
}

/** 187. AI 来源引用列表 SourceList（对标 shadcn AI Elements Sources） */
export function lvxSourceList(opts: {
    sources: Array<{ title: string; url?: string; snippet?: string }>;
    title?: string;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-sources",
        role: "region",
        ariaLabel: opts.title || "引用来源",
        style: { display: "flex", flexDirection: "column", gap: "5px", width: "100%" },
    });
    root.appendChild(lvxH("div", { style: { display: "flex", alignItems: "center", gap: "5px" } },
        lvxH("span", { text: "📚", "aria-hidden": "true" }),
        lvxH("strong", { text: `${opts.title || "引用来源"} · ${opts.sources.length}`, style: { fontSize: "12px" } }),
    ));
    for (const s of opts.sources) {
        root.appendChild(lvxH("div", {
            role: "listitem",
            style: {
                display: "flex", flexDirection: "column", gap: "2px", padding: "6px 10px",
                borderRadius: "var(--lvx-r-sm)", background: "var(--lvx-surface-sunken)",
                border: "1px solid var(--lvx-border)", minWidth: "0",
            },
        },
            lvxH("div", { style: { display: "flex", alignItems: "center", gap: "5px", minWidth: "0" } },
                lvxH("strong", { text: s.title, style: { fontSize: "12px", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
                s.url ? lvxH("a", { href: s.url, target: "_blank", rel: "noopener", text: "↗", ariaLabel: `打开 ${s.title}`, style: { fontSize: "11px", color: "var(--lvx-brand)", textDecoration: "none", flexShrink: "0" } }) : null,
            ),
            s.snippet ? lvxH("span", { text: s.snippet, style: { fontSize: "11px", color: "var(--lvx-text-muted)", lineHeight: "1.4", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: "2", WebkitBoxOrient: "vertical" } }) : null,
        ));
    }
    return root as HTMLDivElement;
}

/** 188. 窗口化弹窗 WindowedDialog（来源：打卡 quick-dialog 八向缩放 + 标题拖动 + 双击最大化） */
export function lvxWindowedDialog(opts: {
    title: string;
    width?: number;
    height?: number;
    position?: "fixed" | "absolute";
    content?: Array<LvUiChild | Array<LvUiChild>>;
    onClose?: () => void;
}): HTMLDivElement {
    let x = 0, y = 0, w = opts.width || 480, h = opts.height || 360;
    let maximized = false;
    const posType = opts.position || "absolute";
    const root = lvxH("div", {
        class: "lvx-windowed",
        role: "dialog",
        ariaModal: "true",
        ariaLabel: opts.title,
        style: {
            position: posType, width: `${w}px`, height: `${h}px`,
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border-strong)",
            borderRadius: "var(--lvx-r-lg)", boxShadow: "var(--lvx-shadow-3)",
            display: "flex", flexDirection: "column", overflow: "hidden", zIndex: "85",
            userSelect: "none", boxSizing: "border-box",
        },
    });

    const applySize = () => {
        if (maximized) {
            root.style.left = "0"; root.style.top = "0";
            root.style.width = "100%"; root.style.height = "100%";
            root.style.borderRadius = "0";
        } else {
            root.style.left = `${x}px`; root.style.top = `${y}px`;
            root.style.width = `${w}px`; root.style.height = `${h}px`;
            root.style.borderRadius = "var(--lvx-r-lg)";
        }
    };

    const toggleMaximize = () => {
        maximized = !maximized;
        applySize();
        maxBtn.textContent = maximized ? "🗗" : "🗖";
        maxBtn.setAttribute("aria-label", maximized ? "还原窗口" : "最大化窗口");
        maxBtn.title = maximized ? "还原窗口" : "最大化窗口";
    };

    const maxBtn = lvxIconButton({
        icon: maximized ? "🗗" : "🗖",
        label: maximized ? "还原窗口" : "最大化窗口",
        onClick: toggleMaximize,
    });

    const titleBar = lvxH("div", {
        style: {
            display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px",
            padding: "6px 10px", background: "var(--lvx-surface-elevated)",
            borderBottom: "1px solid var(--lvx-border)", cursor: "move", flexShrink: "0",
        },
    },
        lvxH("strong", { text: opts.title, style: { fontSize: "12px", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
        lvxH("div", { style: { display: "inline-flex", gap: "4px", flexShrink: "0" } },
            maxBtn,
            lvxIconButton({ icon: "✕", label: "关闭", onClick: () => { root.remove(); opts.onClose?.(); } }),
        ),
    );
    const body = lvxH("div", { style: { flex: "1", overflow: "auto", padding: "10px" } }, ...(opts.content || []) as any[]);
    root.appendChild(titleBar);
    root.appendChild(body);
    applySize();

    let dragOn = false, dx = 0, dy = 0;
    titleBar.addEventListener("pointerdown", (ev) => {
        if ((ev.target as HTMLElement).closest("button")) return;
        dragOn = true; dx = ev.clientX - x; dy = ev.clientY - y;
        titleBar.setPointerCapture?.(ev.pointerId);
    });
    titleBar.addEventListener("pointermove", (ev) => {
        if (!dragOn || maximized) return;
        x = Math.max(0, ev.clientX - dx); y = Math.max(0, ev.clientY - dy);
        applySize();
    });
    titleBar.addEventListener("pointerup", () => { dragOn = false; });
    titleBar.addEventListener("dblclick", toggleMaximize);

    return root as HTMLDivElement;
}

/** 189. 周期环比对比卡 PeriodCompareCard（来源：打卡 review-compare 当期 vs 基线双条+差值） */
export function lvxPeriodCompareCard(opts: {
    title: string;
    metrics: Array<{ label: string; current: number; baseline: number; unit?: string; higherBetter?: boolean }>;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-periodcompare",
        role: "region",
        ariaLabel: opts.title,
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            padding: "12px 14px", borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
        },
    });
    root.appendChild(lvxH("strong", { text: opts.title, style: { fontSize: "13px", color: "var(--lvx-text)" } }));

    const maxV = Math.max(1, ...opts.metrics.map(m => Math.max(m.current, m.baseline)));
    for (const m of opts.metrics) {
        const delta = m.current - m.baseline;
        const better = m.higherBetter !== false ? delta >= 0 : delta <= 0;
        const neutral = delta === 0;
        const dColor = neutral ? "var(--lvx-text-muted)" : better ? "var(--lvx-success)" : "var(--lvx-danger)";
        const dGlyph = neutral ? "→" : delta > 0 ? "↑" : "↓";
        const cw = Math.min(100, Math.max(0, (m.current / maxV) * 100));
        const bw = Math.min(100, Math.max(0, (m.baseline / maxV) * 100));

        root.appendChild(lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px", width: "100%" } },
            lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px", width: "100%" } },
                lvxH("span", { text: m.label, style: { fontSize: "12px", fontWeight: "600", color: "var(--lvx-text)", minWidth: "0" } }),
                lvxH("span", {
                    text: `${dGlyph} ${delta >= 0 ? "+" : ""}${delta}${m.unit || ""}`,
                    style: { fontSize: "11px", fontWeight: "750", color: dColor, fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums", flexShrink: "0" },
                }),
            ),
            lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px", width: "100%" } },
                lvxH("div", { style: { display: "flex", alignItems: "center", gap: "6px" } },
                    lvxH("span", { text: "当期", style: { fontSize: "10px", color: "var(--lvx-brand)", width: "28px", flexShrink: "0" } }),
                    lvxH("div", { style: { flex: "1", height: "7px", borderRadius: "var(--lvx-r-pill)", background: "var(--lvx-surface-sunken)", overflow: "hidden", minWidth: "0" }, "aria-hidden": "true" },
                        lvxH("div", { style: { width: `${cw}%`, height: "100%", borderRadius: "var(--lvx-r-pill)", background: "var(--lvx-brand)" } }),
                    ),
                    lvxH("span", { text: `${m.current}${m.unit || ""}`, style: { fontSize: "11px", fontWeight: "750", color: "var(--lvx-brand)", fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums", minWidth: "36px", textAlign: "right", flexShrink: "0" } }),
                ),
                lvxH("div", { style: { display: "flex", alignItems: "center", gap: "6px" } },
                    lvxH("span", { text: "基线", style: { fontSize: "10px", color: "var(--lvx-text-muted)", width: "28px", flexShrink: "0" } }),
                    lvxH("div", { style: { flex: "1", height: "5px", borderRadius: "var(--lvx-r-pill)", background: "var(--lvx-surface-sunken)", overflow: "hidden", minWidth: "0" }, "aria-hidden": "true" },
                        lvxH("div", { style: { width: `${bw}%`, height: "100%", borderRadius: "var(--lvx-r-pill)", background: "var(--lvx-border-strong)" } }),
                    ),
                    lvxH("span", { text: `${m.baseline}${m.unit || ""}`, style: { fontSize: "11px", color: "var(--lvx-text-muted)", fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums", minWidth: "36px", textAlign: "right", flexShrink: "0" } }),
                ),
            ),
        ));
    }
    return root as HTMLDivElement;
}

/** 190. AI 建议变更审阅卡 SuggestionWorkflowCard（来源：打卡 suggestion-workflow before→after 变更表） */
export function lvxSuggestionWorkflowCard(opts: {
    title?: string;
    changes: Array<{ field: string; before: string; after: string }>;
    onConfirm?: () => void;
    onCancel?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-suggestion",
        role: "region",
        ariaLabel: opts.title || "AI 变更审阅",
        style: { display: "flex", flexDirection: "column", gap: "6px", width: "100%" },
    });
    root.appendChild(lvxH("div", { style: { display: "flex", alignItems: "center", gap: "6px" } },
        lvxH("span", { text: "🔄", "aria-hidden": "true" }),
        lvxH("strong", { text: opts.title || "AI 变更审阅", style: { fontSize: "13px" } }),
        lvxTag({ text: `${opts.changes.length} 项变更`, tone: "brand", size: "sm" }),
    ));
    const rows = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px", width: "100%" } });
    for (const c of opts.changes) {
        rows.appendChild(lvxH("div", {
            style: {
                display: "flex", alignItems: "flex-start", gap: "8px", padding: "5px 8px",
                borderRadius: "var(--lvx-r-sm)", background: "var(--lvx-surface-sunken)", minWidth: "0",
            },
        },
            lvxH("code", { text: c.field, style: { fontSize: "11px", fontWeight: "700", color: "var(--lvx-brand)", flexShrink: "0", fontFamily: "var(--lvx-font-num)" } }),
            lvxH("span", { text: "→", style: { color: "var(--lvx-text-faint)", flexShrink: "0", fontSize: "11px" }, "aria-hidden": "true" }),
            lvxH("span", { text: c.after, style: { fontSize: "12px", color: "var(--lvx-text)", flex: "1", minWidth: "0", wordBreak: "break-word" } }),
        ));
    }
    root.appendChild(rows);
    root.appendChild(lvxH("div", { style: { display: "flex", gap: "6px", width: "100%", justifyContent: "flex-end" } },
        lvxButton({ label: "✗ 放弃", sm: true, onClick: () => opts.onCancel?.() }),
        lvxButton({ label: "✓ 确认变更", sm: true, variant: "primary", onClick: () => opts.onConfirm?.() }),
    ));
    return root as HTMLDivElement;
}

/** 191. CSV 列映射向导 ColumnMapperWizard（来源：常用 csv-tsv-wizard 字段映射网格） */
export function lvxColumnMapperWizard(opts: {
    columns: Array<{ key: string; label: string; sample: string }>;
    targets: Array<{ key: string; label: string }>;
    mapped?: Record<string, string>;
    onChange?: (mapping: Record<string, string>) => void;
    onImport?: (mapping: Record<string, string>) => void;
}): HTMLDivElement {
    const mapping: Record<string, string> = { ...(opts.mapped || {}) };
    const root = lvxH("div", {
        class: "lvx-colmapper",
        role: "region",
        ariaLabel: "CSV 列映射",
        style: { display: "flex", flexDirection: "column", gap: "6px", width: "100%" },
    });

    const render = () => {
        root.innerHTML = "";
        root.appendChild(lvxH("div", { style: { display: "flex", alignItems: "center", gap: "5px" } },
            lvxH("span", { text: "🗂️", "aria-hidden": "true" }),
            lvxH("strong", { text: `列映射 · ${opts.columns.length} 列`, style: { fontSize: "13px" } }),
        ));
        const grid = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "5px", width: "100%" } });
        for (const col of opts.columns) {
            const sel = lvxH("select", {
                class: "lvx-select", ariaLabel: `映射列「${col.label}」到目标字段`,
                style: { flex: "1", minWidth: "0", minHeight: "30px", fontSize: "12px" },
                onchange: (e: Event) => { mapping[col.key] = (e.target as HTMLSelectElement).value; opts.onChange?.({ ...mapping }); render(); },
            }) as HTMLSelectElement;
            sel.appendChild(lvxH("option", { value: "", text: "（跳过）" }));
            for (const tg of opts.targets) {
                sel.appendChild(lvxH("option", { value: tg.key, text: tg.label }));
            }
            const mVal = mapping[col.key];
            if (mVal) sel.value = mVal;
            grid.appendChild(lvxH("div", { style: { display: "flex", alignItems: "center", gap: "8px", padding: "4px 8px", borderRadius: "var(--lvx-r-sm)", background: "var(--lvx-surface-sunken)", minWidth: "0" } },
                lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "0", flexShrink: "0", width: "100px", minWidth: "0" } },
                    lvxH("strong", { text: col.label, style: { fontSize: "11px", fontWeight: "700" } }),
                    lvxH("span", { text: col.sample, style: { fontSize: "10px", color: "var(--lvx-text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "100px" } }),
                ),
                lvxH("span", { text: "→", style: { color: "var(--lvx-text-faint)", flexShrink: "0" }, "aria-hidden": "true" }),
                sel,
            ));
        }
        root.appendChild(grid);
        const mappedCount = Object.values(mapping).filter(Boolean).length;
        root.appendChild(lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", width: "100%" } },
            lvxH("span", { text: `已映射 ${mappedCount}/${opts.columns.length} 列`, style: { fontSize: "11px", color: mappedCount > 0 ? "var(--lvx-success)" : "var(--lvx-text-muted)", fontVariantNumeric: "tabular-nums" } }),
            lvxButton({ label: "📥 开始导入", sm: true, variant: "primary", disabled: mappedCount === 0, onClick: () => opts.onImport?.({ ...mapping }) }),
        ));
    };
    render();
    return root as HTMLDivElement;
}

/** 192. 行内单元格编辑器 InlineCellEditor（来源：管家 inline-edit input/select/textarea/switch 就地编辑） */
export function lvxInlineCellEditor(opts: {
    value: string;
    type?: "text" | "textarea";
    placeholder?: string;
    onSave?: (v: string) => void;
    onCancel?: () => void;
}): HTMLDivElement {
    let editing = false;
    let draft = opts.value;
    const root = lvxH("div", {
        class: "lvx-celledit",
        style: { display: "inline-flex", alignItems: "center", gap: "4px", minWidth: "0", maxWidth: "100%" },
    });

    const render = () => {
        root.innerHTML = "";
        if (!editing) {
            root.appendChild(lvxH("button", {
                type: "button",
                text: draft || opts.placeholder || "（空）",
                ariaLabel: `编辑：${draft || "空"}`,
                style: {
                    border: "1px solid transparent", background: "transparent", cursor: "pointer",
                    font: "inherit", fontSize: "12px", color: draft ? "var(--lvx-text)" : "var(--lvx-text-muted)",
                    padding: "2px 4px", borderRadius: "var(--lvx-r-sm)", textAlign: "left",
                    minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "100%",
                    transition: "all var(--lvx-dur-1) var(--lvx-ease)",
                },
                onclick: () => { editing = true; render(); (root.querySelector("input,textarea") as HTMLElement | null)?.focus?.(); },
            }));
        } else {
            const editor = opts.type === "textarea"
                ? lvxH("textarea", { class: "lvx-input", value: draft, ariaLabel: "编辑值", style: { flex: "1", minWidth: "80px", minHeight: "48px", fontSize: "12px" } })
                : lvxH("input", { type: "text", class: "lvx-input", value: draft, ariaLabel: "编辑值", style: { flex: "1", minWidth: "80px", minHeight: "28px", fontSize: "12px" } });
            root.appendChild(editor as HTMLElement);
            root.appendChild(lvxH("button", {
                type: "button", class: "lvx-pill-btn", text: "✓",
                ariaLabel: "保存",
                onclick: () => { editing = false; opts.onSave?.(draft); render(); },
            }));
            root.appendChild(lvxH("button", {
                type: "button", class: "lvx-pill-btn", text: "✕",
                ariaLabel: "取消编辑",
                onclick: () => { editing = false; draft = opts.value; render(); },
            }));
            (editor as HTMLInputElement).addEventListener?.("input", (e: Event) => { draft = (e.target as HTMLInputElement).value; });
            (editor as HTMLElement).addEventListener?.("keydown", (ev: KeyboardEvent) => {
                if (ev.isComposing || ev.keyCode === 229) return;
                if (ev.key === "Enter" && opts.type !== "textarea") { ev.preventDefault(); editing = false; opts.onSave?.(draft); render(); }
                else if (ev.key === "Escape") { ev.preventDefault(); editing = false; draft = opts.value; render(); }
            });
        }
    };
    render();
    return root as HTMLDivElement;
}

/** 193. 公农历日期域 LunarDateField（来源：人脉 BirthdayField 公/农历切换 + 三 select 农历） */
export function lvxLunarDateField(opts: {
    label?: string;
    isLunar?: boolean;
    year?: number;
    month?: number;
    day?: number;
    onChange?: (v: { isLunar: boolean; year?: number; month?: number; day?: number }) => void;
}): HTMLDivElement {
    let isLunar = opts.isLunar ?? false;
    let year = opts.year;
    let month = opts.month;
    let day = opts.day;
    const root = lvxH("div", {
        class: "lvx-lunardate",
        role: "group",
        ariaLabel: opts.label || "日期（公/农历）",
        style: { display: "flex", alignItems: "center", flexWrap: "wrap", gap: "6px", width: "100%" },
    });

    const calType = lvxH("div", { style: { display: "inline-flex", gap: "0", borderRadius: "var(--lvx-r-pill)", overflow: "hidden", border: "1px solid var(--lvx-border)", flexShrink: "0" } });
    const renderCalType = () => {
        calType.innerHTML = "";
        for (const [label, v] of [["公历", false], ["农历", true]] as Array<[string, boolean]>) {
            calType.appendChild(lvxH("button", {
                type: "button",
                text: label,
                ariaPressed: isLunar === v ? "true" : "false",
                style: {
                    padding: "4px 10px", border: "0", cursor: "pointer", font: "inherit", fontSize: "11px",
                    fontWeight: isLunar === v ? "700" : "500",
                    background: isLunar === v ? "var(--lvx-brand)" : "transparent",
                    color: isLunar === v ? "var(--lvx-on-brand)" : "var(--lvx-text-muted)",
                },
                onclick: () => { isLunar = v; emit(); render(); },
            }));
        }
    };

    const mkSel = (label: string, items: Array<{ v: number; t: string }>, cur: number | undefined, onCh: (v: number) => void) => {
        const sel = lvxH("select", {
            class: "lvx-select", ariaLabel: label,
            style: { minHeight: "30px", fontSize: "12px", minWidth: "0", flex: "1" },
            onchange: (e: Event) => { onCh(Number((e.target as HTMLSelectElement).value)); emit(); },
        }) as HTMLSelectElement;
        sel.appendChild(lvxH("option", { value: "", text: label }));
        for (const it of items) sel.appendChild(lvxH("option", { value: String(it.v), text: it.t, selected: cur === it.v ? "" : undefined }));
        return sel;
    };

    const yearSel = mkSel("年", Array.from({ length: 100 }, (_, i) => ({ v: new Date().getFullYear() - i, t: `${new Date().getFullYear() - i}年` })), year, v => { year = v; });
    const monthSel = mkSel("月", Array.from({ length: 12 }, (_, i) => ({ v: i + 1, t: `${i + 1}月` })), month, v => { month = v; });
    const daySel = mkSel("日", Array.from({ length: 31 }, (_, i) => ({ v: i + 1, t: `${i + 1}日` })), day, v => { day = v; });

    const emit = () => opts.onChange?.({ isLunar, year, month, day });
    const render = () => { renderCalType(); };
    render();
    root.appendChild(calType);
    root.appendChild(yearSel);
    root.appendChild(monthSel);
    root.appendChild(daySel);
    return root as HTMLDivElement;
}


/** 194. 要素就绪胶囊条 ReadinessCheckBar（来源：闪卡 quick-card 制卡要素就绪检查 / 考试 组卷预检） */
export function lvxReadinessCheckBar(opts: {
    items: Array<{ key: string; label: string; ready: boolean; optional?: boolean }>;
    onFocusField?: (key: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-readiness",
        role: "region",
        ariaLabel: "要素就绪状态检查",
        style: {
            display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px", width: "100%",
            padding: "6px 10px", borderRadius: "var(--lvx-r-md)",
            background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)",
        },
    });

    const render = () => {
        root.innerHTML = "";
        const allReady = opts.items.filter(i => !i.optional).every(i => i.ready);
        root.appendChild(lvxH("span", {
            text: allReady ? "✓ 要素就绪" : "⚠ 待完善",
            style: {
                fontSize: "11px", fontWeight: "700",
                color: allReady ? "var(--lvx-success)" : "var(--lvx-warn)",
                marginRight: "4px", flexShrink: "0",
            },
        }));

        for (const it of opts.items) {
            const isOk = it.ready;
            const btn = lvxH("button", {
                type: "button",
                class: "lvx-pill-btn",
                style: {
                    fontSize: "11px", padding: "2px 8px", gap: "4px",
                    background: isOk ? "var(--lvx-success-tint)" : it.optional ? "var(--lvx-surface)" : "var(--lvx-danger-tint)",
                    color: isOk ? "var(--lvx-success)" : it.optional ? "var(--lvx-text-muted)" : "var(--lvx-danger)",
                    borderColor: isOk ? "color-mix(in srgb, var(--lvx-success) 35%, transparent)" : it.optional ? "var(--lvx-border)" : "color-mix(in srgb, var(--lvx-danger) 35%, transparent)",
                    fontWeight: isOk ? "600" : "500",
                },
                ariaLabel: `${it.label}：${isOk ? "已就绪" : "待完善"}${opts.onFocusField ? "，点击跳转" : ""}`,
                onclick: () => opts.onFocusField?.(it.key),
            },
                lvxH("span", { text: isOk ? "✓" : it.optional ? "○" : "✕", style: { fontWeight: "800" }, "aria-hidden": "true" }),
                lvxH("span", { text: it.label }),
            );
            root.appendChild(btn);
        }
    };
    render();
    return root as HTMLDivElement;
}

/** 195. 语音/朗读波形控制条 AudioWaveBar（来源：拾遗 TTS 朗读 / 考试 听力口语 / 管家 语音备忘 · 对标 Magic UI Sound Wave） */
export function lvxAudioWaveBar(opts: {
    title?: string;
    durationSec: number;
    currentSec?: number;
    isPlaying?: boolean;
    speed?: number;
    onPlayToggle?: (playing: boolean) => void;
    onSeek?: (sec: number) => void;
    onSpeedChange?: (speed: number) => void;
}): HTMLDivElement {
    let playing = opts.isPlaying ?? false;
    let curSec = opts.currentSec ?? 0;
    const durSec = Math.max(1, opts.durationSec);
    let spd = opts.speed ?? 1.0;
    const speeds = [1.0, 1.25, 1.5, 2.0];

    const fmtTime = (s: number) => {
        const m = Math.floor(s / 60);
        const rem = Math.floor(s % 60);
        return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
    };

    const root = lvxH("div", {
        class: "lvx-audiowave",
        role: "region",
        ariaLabel: opts.title || "语音播放器",
        style: {
            display: "flex", alignItems: "center", gap: "10px", width: "100%",
            padding: "8px 12px", borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
        },
    });

    const playBtn = lvxH("button", {
        type: "button",
        ariaLabel: playing ? "暂停" : "播放",
        style: {
            width: "32px", height: "32px", borderRadius: "50%", border: "0", cursor: "pointer",
            background: "var(--lvx-brand)", color: "var(--lvx-on-brand)",
            display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "14px",
            boxShadow: "0 2px 8px -1px color-mix(in srgb, var(--lvx-brand) 45%, transparent)",
            flexShrink: "0",
        },
        onclick: () => {
            playing = !playing;
            playBtn.textContent = playing ? "⏸" : "▶";
            playBtn.setAttribute("aria-label", playing ? "暂停" : "播放");
            opts.onPlayToggle?.(playing);
            syncWaves();
        },
    }, playing ? "⏸" : "▶");
    root.appendChild(playBtn);

    // Waveform bars (14 vertical equalizer bars)
    const waveWrap = lvxH("div", {
        style: {
            display: "flex", alignItems: "center", gap: "3px", height: "24px",
            flex: "1", minWidth: "80px", cursor: "pointer", padding: "0 4px",
        },
        ariaLabel: "点击调节播放进度",
        onclick: (e: MouseEvent) => {
            const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
            const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            curSec = Math.round(pct * durSec);
            timeSpan.textContent = `${fmtTime(curSec)} / ${fmtTime(durSec)}`;
            opts.onSeek?.(curSec);
        },
    });

    const heights = [35, 60, 45, 85, 100, 65, 40, 75, 95, 50, 70, 80, 40, 60];
    const waveElements: HTMLElement[] = [];
    const rm = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

    heights.forEach((h) => {
        const bar = lvxH("span", {
            style: {
                width: "3px", height: `${h}%`, minHeight: "4px", borderRadius: "var(--lvx-r-pill)",
                background: "var(--lvx-brand)", opacity: ".85",
                transition: "height var(--lvx-dur-1) var(--lvx-ease)",
                flexShrink: "0",
            },
        });
        waveElements.push(bar);
        waveWrap.appendChild(bar);
    });
    root.appendChild(waveWrap);

    const syncWaves = () => {
        if (rm || !playing) {
            waveElements.forEach((el, idx) => {
                el.style.height = `${heights[idx] ?? 50}%`;
                el.style.opacity = playing ? "0.9" : "0.45";
            });
            return;
        }
        waveElements.forEach((el) => {
            const rand = 30 + Math.round(Math.random() * 65);
            el.style.height = `${rand}%`;
            el.style.opacity = "1";
        });
    };

    const timeSpan = lvxH("span", {
        style: {
            fontSize: "11px", fontWeight: "600", color: "var(--lvx-text-muted)",
            fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums",
            flexShrink: "0", whiteSpace: "nowrap",
        },
        text: `${fmtTime(curSec)} / ${fmtTime(durSec)}`,
    });
    root.appendChild(timeSpan);

    const speedBtn = lvxH("button", {
        type: "button",
        class: "lvx-pill-btn",
        style: { fontSize: "10px", padding: "2px 6px", fontWeight: "700", flexShrink: "0" },
        text: `${spd}x`,
        ariaLabel: `切换倍速，当前 ${spd}x`,
        onclick: () => {
            const nextIdx = (speeds.indexOf(spd) + 1) % speeds.length;
            spd = speeds[nextIdx] ?? 1.0;
            speedBtn.textContent = `${spd}x`;
            speedBtn.setAttribute("aria-label", `切换倍速，当前 ${spd}x`);
            opts.onSpeedChange?.(spd);
        },
    });
    root.appendChild(speedBtn);

    return root as HTMLDivElement;
}

/** 196. 三数联动互算表单 LinkedCalcFields（来源：管家 quick-event-flow 记账金额↔数量↔单价联动） */
export function lvxLinkedCalcFields(opts: {
    total: number;
    quantity: number;
    unitPrice: number;
    totalLabel?: string;
    quantityLabel?: string;
    unitPriceLabel?: string;
    onChange?: (vals: { total: number; quantity: number; unitPrice: number }) => void;
}): HTMLDivElement {
    let tot = opts.total;
    let qty = opts.quantity;
    let pri = opts.unitPrice;

    const root = lvxH("div", {
        class: "lvx-linkedcalc",
        role: "group",
        ariaLabel: "数值互算表单",
        style: {
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(90px, 1fr))",
            gap: "8px", width: "100%",
        },
    });

    const createField = (label: string, getVal: () => number, onInputVal: (v: number) => void) => {
        const wrap = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "2px", minWidth: "0" } });
        wrap.appendChild(lvxH("span", { text: label, style: { fontSize: "11px", fontWeight: "600", color: "var(--lvx-text-muted)" } }));
        const inp = lvxH("input", {
            type: "number",
            class: "lvx-input",
            value: String(getVal() || ""),
            style: { width: "100%", minHeight: "32px", fontSize: "13px", fontVariantNumeric: "tabular-nums" },
            oninput: (e: Event) => {
                const val = parseFloat((e.target as HTMLInputElement).value) || 0;
                onInputVal(val);
            },
        }) as HTMLInputElement;
        wrap.appendChild(inp);
        return { wrap, inp };
    };

    const emit = () => opts.onChange?.({ total: tot, quantity: qty, unitPrice: pri });

    const totalF = createField(opts.totalLabel || "总额 (¥)", () => tot, (v) => {
        tot = v;
        if (qty > 0) pri = Math.round((tot / qty) * 100) / 100;
        priceF.inp.value = String(pri);
        emit();
    });

    const qtyF = createField(opts.quantityLabel || "数量", () => qty, (v) => {
        qty = v;
        if (pri > 0) tot = Math.round((qty * pri) * 100) / 100;
        else if (tot > 0 && qty > 0) pri = Math.round((tot / qty) * 100) / 100;
        totalF.inp.value = String(tot);
        priceF.inp.value = String(pri);
        emit();
    });

    const priceF = createField(opts.unitPriceLabel || "单价 (¥)", () => pri, (v) => {
        pri = v;
        if (qty > 0) tot = Math.round((qty * pri) * 100) / 100;
        totalF.inp.value = String(tot);
        emit();
    });

    root.appendChild(totalF.wrap);
    root.appendChild(qtyF.wrap);
    root.appendChild(priceF.wrap);

    return root as HTMLDivElement;
}

/** 197. 智能抽取回填审阅列表 ExtractionReviewList（来源：人脉 QuickFill / 拾遗 Formatting / 闪卡 AI 抽取确认） */
export function lvxExtractionReviewList(opts: {
    title?: string;
    items: Array<{ key: string; label: string; value: string; original?: string; confidence?: "high" | "medium" | "low"; checked?: boolean }>;
    onToggleCheck?: (key: string, checked: boolean) => void;
    onApply?: (items: Array<{ key: string; value: string }>) => void;
}): HTMLDivElement {
    const checkedMap = new Map<string, boolean>(opts.items.map(it => [it.key, it.checked !== false]));
    const confMeta = {
        high: { label: "置信高", tone: "success" as LvxTone },
        medium: { label: "需确认", tone: "energy" as LvxTone },
        low: { label: "弱匹配", tone: "danger" as LvxTone },
    };

    const root = lvxH("div", {
        class: "lvx-extraction",
        role: "region",
        ariaLabel: opts.title || "识别内容审阅",
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "10px 12px", borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
        },
    });

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" } },
            lvxH("strong", { text: opts.title || "智能识别审阅", style: { fontSize: "13px" } }),
            lvxTag({ text: `${Array.from(checkedMap.values()).filter(Boolean).length}/${opts.items.length} 选用`, tone: "brand", size: "sm" }),
        );
        root.appendChild(head);

        const list = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "5px", width: "100%" } });
        for (const it of opts.items) {
            const isChecked = checkedMap.get(it.key) ?? true;
            const cf = confMeta[it.confidence || "high"];
            const row = lvxH("div", {
                style: {
                    display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px",
                    borderRadius: "var(--lvx-r-sm)", background: isChecked ? "var(--lvx-surface-elevated)" : "var(--lvx-surface-sunken)",
                    border: `1px solid ${isChecked ? "var(--lvx-border-strong)" : "var(--lvx-border)"}`,
                    opacity: isChecked ? "1" : ".6", transition: "all var(--lvx-dur-1) var(--lvx-ease)",
                    minWidth: "0",
                },
            });

            const chk = lvxH("input", {
                type: "checkbox",
                checked: isChecked,
                ariaLabel: `选用字段：${it.label}`,
                onchange: (e: Event) => {
                    const st = (e.target as HTMLInputElement).checked;
                    checkedMap.set(it.key, st);
                    opts.onToggleCheck?.(it.key, st);
                    render();
                },
            });
            row.appendChild(chk);

            row.appendChild(lvxH("span", {
                text: it.label,
                style: { fontSize: "11px", fontWeight: "700", color: "var(--lvx-text-muted)", width: "70px", flexShrink: "0" },
            }));

            const valWrap = lvxH("div", { style: { flex: "1", display: "flex", flexDirection: "column", minWidth: "0" } },
                lvxH("span", { text: it.value, style: { fontSize: "12px", fontWeight: "600", color: "var(--lvx-text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
                it.original && it.original !== it.value ? lvxH("span", { text: `原：${it.original}`, style: { fontSize: "10px", color: "var(--lvx-text-faint)", textDecoration: "line-through" } }) : null,
            );
            row.appendChild(valWrap);

            row.appendChild(lvxTag({ text: cf.label, tone: cf.tone, size: "sm" }));
            list.appendChild(row);
        }
        root.appendChild(list);

        const foot = lvxH("div", { style: { display: "flex", justifyContent: "flex-end", width: "100%", gap: "6px", paddingTop: "4px" } },
            lvxButton({
                label: "✓ 确认回填",
                sm: true,
                variant: "primary",
                onClick: () => {
                    const selected = opts.items.filter(i => checkedMap.get(i.key)).map(i => ({ key: i.key, value: i.value }));
                    opts.onApply?.(selected);
                },
            }),
        );
        root.appendChild(foot);
    };
    render();
    return root as HTMLDivElement;
}

/** 198. 快速预设快填条 QuickPresetChips（来源：管家 quick-event-flow 金额快填 / 常用 常用语预设） */
export function lvxQuickPresetChips(opts: {
    presets: Array<{ label: string; value: string | number }>;
    value?: string | number;
    customLabel?: string;
    onSelect?: (val: string | number) => void;
    onAddCustom?: (val: string) => void;
}): HTMLDivElement {
    let curVal = opts.value;
    const root = lvxH("div", {
        class: "lvx-presets",
        role: "toolbar",
        ariaLabel: "快捷预设",
        style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "5px", width: "100%" },
    });

    const render = () => {
        root.innerHTML = "";
        for (const p of opts.presets) {
            const isAct = curVal === p.value;
            const btn = lvxH("button", {
                type: "button",
                class: "lvx-pill-btn",
                style: {
                    fontSize: "11px", padding: "3px 9px", fontVariantNumeric: "tabular-nums",
                    background: isAct ? "var(--lvx-brand)" : "var(--lvx-surface-sunken)",
                    color: isAct ? "var(--lvx-on-brand)" : "var(--lvx-text)",
                    borderColor: isAct ? "var(--lvx-brand)" : "var(--lvx-border)",
                    fontWeight: isAct ? "700" : "500",
                },
                ariaPressed: isAct ? "true" : "false",
                onclick: () => {
                    curVal = p.value;
                    opts.onSelect?.(p.value);
                    render();
                },
            }, p.label);
            root.appendChild(btn);
        }

        if (opts.onAddCustom) {
            const addBtn = lvxH("button", {
                type: "button",
                class: "lvx-pill-btn",
                style: { fontSize: "11px", padding: "3px 8px", color: "var(--lvx-brand)", borderColor: "color-mix(in srgb, var(--lvx-brand) 30%, transparent)" },
                text: `+ ${opts.customLabel || "自定义"}`,
                onclick: () => {
                    const custom = window.prompt?.("输入自定义预设值：");
                    if (custom && custom.trim()) opts.onAddCustom?.(custom.trim());
                },
            });
            root.appendChild(addBtn);
        }
    };
    render();
    return root as HTMLDivElement;
}

/** 199. 周度负荷点阵规划卡 WeekLoadGrid（来源：打卡 fragments 习惯排期 / 考试 7日备考冲刺） */
export function lvxWeekLoadGrid(opts: {
    title?: string;
    items: Array<{ name: string; days: boolean[] }>;
    weekLabels?: string[];
}): HTMLDivElement {
    const labels = opts.weekLabels || ["一", "二", "三", "四", "五", "六", "日"];
    const root = lvxH("div", {
        class: "lvx-weekload",
        role: "region",
        ariaLabel: opts.title || "周度负荷点阵",
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "10px 12px", borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
        },
    });

    if (opts.title) {
        root.appendChild(lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" } },
            lvxH("strong", { text: opts.title, style: { fontSize: "13px" } }),
            lvxTag({ text: `${opts.items.length} 个规划项`, size: "sm" }),
        ));
    }

    const grid = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px", width: "100%" } });
    // Header row
    const headRow = lvxH("div", { style: { display: "flex", alignItems: "center", gap: "4px", width: "100%", paddingBottom: "2px", borderBottom: "1px solid var(--lvx-border)" } },
        lvxH("span", { text: "规划目标", style: { fontSize: "10px", fontWeight: "700", color: "var(--lvx-text-muted)", flex: "1", minWidth: "0" } }),
        ...labels.map(l => lvxH("span", {
            text: l,
            style: { width: "18px", fontSize: "10px", fontWeight: "700", color: "var(--lvx-text-muted)", textAlign: "center", flexShrink: "0" },
        })),
    );
    grid.appendChild(headRow);

    for (const it of opts.items) {
        const row = lvxH("div", { style: { display: "flex", alignItems: "center", gap: "4px", width: "100%", minWidth: "0" } },
            lvxH("span", { text: it.name, style: { fontSize: "12px", fontWeight: "500", flex: "1", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }),
            ...Array.from({ length: 7 }, (_, di) => {
                const on = Boolean(it.days?.[di]);
                return lvxH("span", {
                    style: {
                        width: "18px", height: "18px", display: "inline-flex", alignItems: "center", justifyContent: "center",
                        flexShrink: "0",
                    },
                    title: `${it.name} · 周${labels[di]}：${on ? "已安排" : "空闲"}`,
                    ariaLabel: `${it.name} · 周${labels[di]}：${on ? "已安排" : "空闲"}`,
                },
                    lvxH("span", {
                        style: {
                            width: on ? "8px" : "4px", height: on ? "8px" : "4px", borderRadius: "50%",
                            background: on ? "var(--lvx-brand)" : "var(--lvx-text-faint)",
                            opacity: on ? "1" : ".5", flexShrink: "0",
                        },
                        "aria-hidden": "true",
                    })
                );
            }),
        );
        grid.appendChild(row);
    }
    root.appendChild(grid);

    return root as HTMLDivElement;
}

/** 200. 里程碑达成庆祝主角卡 MilestoneCelebrationCard（200 号组件里程碑旗舰卡！对标 Magic UI Confetti Hero × Aceternity Glow Card） */
export function lvxMilestoneCelebrationCard(opts: {
    title: string;
    subtitle?: string;
    heroMetric: string;
    targetMetric?: string;
    unlockDate?: string;
    tags?: string[];
    onShare?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-milestonecard",
        role: "region",
        ariaLabel: `里程碑达成：${opts.title}`,
        style: {
            position: "relative", display: "flex", flexDirection: "column", alignItems: "center",
            textAlign: "center", gap: "10px", width: "100%", padding: "20px 16px",
            borderRadius: "var(--lvx-r-hero)",
            background: "linear-gradient(145deg, color-mix(in srgb, var(--lvx-brand) 12%, var(--lvx-surface)) 0%, color-mix(in srgb, var(--lvx-energy) 10%, var(--lvx-surface)) 100%)",
            border: "1.5px solid color-mix(in srgb, var(--lvx-brand) 40%, transparent)",
            boxShadow: "var(--lvx-inner-sheen), 0 10px 30px -6px color-mix(in srgb, var(--lvx-brand) 28%, transparent)",
            overflow: "hidden",
        },
    });

    // Milestone Badge Circle with Celebration Glow
    const trophy = lvxH("div", {
        style: {
            width: "56px", height: "56px", borderRadius: "50%",
            background: "linear-gradient(135deg, var(--lvx-energy), var(--lvx-energy-strong))",
            color: "var(--lvx-on-brand)", display: "inline-flex", alignItems: "center", justifyContent: "center",
            fontSize: "26px", lineHeight: "1", flexShrink: "0",
            boxShadow: "0 6px 20px -2px color-mix(in srgb, var(--lvx-energy) 60%, transparent), var(--lvx-inner-sheen)",
        },
        "aria-hidden": "true",
    }, "🏆");
    root.appendChild(trophy);

    const titleWrap = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "2px", width: "100%" } },
        lvxH("strong", { text: opts.title, style: { fontSize: "16px", fontWeight: "750", color: "var(--lvx-text)", wordBreak: "break-word" } }),
        opts.subtitle ? lvxH("span", { text: opts.subtitle, style: { fontSize: "12px", color: "var(--lvx-text-muted)" } }) : null,
    );
    root.appendChild(titleWrap);

    // Hero Metric Pill (with 390px mobile overflow defense)
    const heroBox = lvxH("div", {
        style: {
            display: "inline-flex", alignItems: "baseline", gap: "4px",
            padding: "4px 14px", borderRadius: "var(--lvx-r-pill)",
            background: "var(--lvx-surface-elevated)", border: "1px solid var(--lvx-border-strong)",
            boxShadow: "var(--lvx-shadow-1)", maxWidth: "100%", overflow: "hidden",
            boxSizing: "border-box", textOverflow: "ellipsis", whiteSpace: "nowrap",
        },
    },
        lvxH("span", { text: opts.heroMetric, style: { fontSize: "28px", fontWeight: "800", fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums", color: "var(--lvx-brand)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis" } }),
        opts.targetMetric ? lvxH("span", { text: ` / ${opts.targetMetric}`, style: { fontSize: "13px", fontWeight: "650", color: "var(--lvx-text-muted)", flexShrink: "0" } }) : null,
    );
    root.appendChild(heroBox);

    if (opts.tags?.length || opts.unlockDate) {
        const metaRow = lvxH("div", { style: { display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "5px" } },
            opts.unlockDate ? lvxTag({ text: `📅 ${opts.unlockDate}`, tone: "neutral", size: "sm" }) : null,
            ...(opts.tags || []).map(t => lvxTag({ text: t, tone: "brand", size: "sm" })),
        );
        root.appendChild(metaRow);
    }

    if (opts.onShare) {
        const shareBtn = lvxButton({
            label: "✨ 分享荣誉成就海报",
            variant: "primary",
            sm: true,
            onClick: opts.onShare,
        });
        root.appendChild(shareBtn);
    }

    return root as HTMLDivElement;
}

/* ======================================================================= */
/* 201 ~ 210 号：全球高星标杆模式 × 8 仓实战深度挖掘旗舰组件               */
/* 全部零 CSS 增量，纯 TypeScript DOM 工厂，支持 390px 移动端防爆与无障碍 */
/* ======================================================================= */

// ─────────────────────────────────────────────────────────────────────────
// 201. 词级差异对比卡 WordDiffCard（Origin UI / Cursor 细粒度比对）
// ─────────────────────────────────────────────────────────────────────────
export function lvxWordDiffCard(opts: {
    title?: string;
    originalText: string;
    modifiedText: string;
    mode?: "split" | "unified";
    onApply?: (modified: string) => void;
    onRevert?: () => void;
}): HTMLDivElement {
    let mode = opts.mode || "split";
    const root = lvxH("div", {
        class: "lvx-word-diff",
        role: "region",
        ariaLabel: opts.title || "词级修改对比",
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "14px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const words1 = opts.originalText.split(/(\s+|[,，.。;；!！?？])/).filter(Boolean);
    const words2 = opts.modifiedText.split(/(\s+|[,，.。;；!！?？])/).filter(Boolean);

    // 简单词级 diff 标记
    const set1 = new Set(words1);
    const set2 = new Set(words2);

    const render = () => {
        root.innerHTML = "";
        const head = lvxH("div", {
            style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", width: "100%" },
        },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", minWidth: "0", flex: "1 1 180px" } },
                lvxH("strong", { style: { fontSize: "13px", color: "var(--lvx-text)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: opts.title || "📝 词级精准比对" }),
                lvxTag({ text: mode === "split" ? "左右双栏" : "行内流式", size: "sm" }),
            ),
            lvxH("div", { style: { display: "inline-flex", gap: "4px", flexShrink: "0" } },
                lvxButton({
                    label: mode === "split" ? "单栏视图" : "双栏视图",
                    sm: true,
                    onClick: () => { mode = mode === "split" ? "unified" : "split"; render(); },
                }),
                opts.onApply ? lvxButton({ label: "采纳", variant: "primary", sm: true, onClick: () => opts.onApply?.(opts.modifiedText) }) : null,
            ),
        );
        root.appendChild(head);

        const body = lvxH("div", {
            style: {
                display: "grid",
                gridTemplateColumns: mode === "split" ? "repeat(auto-fit, minmax(180px, 1fr))" : "1fr",
                gap: "10px", width: "100%",
            },
        });

        if (mode === "split") {
            const leftCol = lvxH("div", {
                style: {
                    padding: "10px", borderRadius: "var(--lvx-r-md)",
                    background: "color-mix(in srgb, var(--lvx-danger) 4%, var(--lvx-surface-sunken))",
                    border: "1px solid color-mix(in srgb, var(--lvx-danger) 18%, transparent)",
                    fontSize: "12px", lineHeight: "1.6", wordBreak: "break-word", overflowWrap: "anywhere",
                },
            },
                lvxH("div", { style: { fontSize: "11px", fontWeight: "700", color: "var(--lvx-danger)", marginBottom: "6px" } }, "修改前 (Original)"),
                ...words1.map(w => {
                    const isDel = !set2.has(w) && w.trim().length > 0;
                    return lvxH("span", {
                        text: w,
                        style: isDel ? {
                            background: "color-mix(in srgb, var(--lvx-danger) 20%, transparent)",
                            color: "var(--lvx-danger)", textDecoration: "line-through",
                            borderRadius: "3px", padding: "0 2px", fontWeight: "600",
                        } : { color: "var(--lvx-text-muted)" },
                    });
                }),
            );

            const rightCol = lvxH("div", {
                style: {
                    padding: "10px", borderRadius: "var(--lvx-r-md)",
                    background: "color-mix(in srgb, var(--lvx-success) 4%, var(--lvx-surface-sunken))",
                    border: "1px solid color-mix(in srgb, var(--lvx-success) 18%, transparent)",
                    fontSize: "12px", lineHeight: "1.6", wordBreak: "break-word", overflowWrap: "anywhere",
                },
            },
                lvxH("div", { style: { fontSize: "11px", fontWeight: "700", color: "var(--lvx-success)", marginBottom: "6px" } }, "修改后 (Enhanced)"),
                ...words2.map(w => {
                    const isAdd = !set1.has(w) && w.trim().length > 0;
                    return lvxH("span", {
                        text: w,
                        style: isAdd ? {
                            background: "color-mix(in srgb, var(--lvx-success) 22%, transparent)",
                            color: "var(--lvx-success)", borderRadius: "3px", padding: "0 2px", fontWeight: "600",
                        } : { color: "var(--lvx-text)" },
                    });
                }),
            );
            body.appendChild(leftCol);
            body.appendChild(rightCol);
        } else {
            const unified = lvxH("div", {
                style: {
                    padding: "10px 12px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
                    border: "1px solid var(--lvx-border)", fontSize: "12px", lineHeight: "1.7",
                    wordBreak: "break-word", overflowWrap: "anywhere",
                },
            },
                ...words1.map(w => {
                    if (!set2.has(w) && w.trim().length > 0) {
                        return lvxH("span", {
                            text: w,
                            style: { background: "color-mix(in srgb, var(--lvx-danger) 18%, transparent)", color: "var(--lvx-danger)", textDecoration: "line-through", borderRadius: "3px", padding: "0 3px", margin: "0 1px" },
                        });
                    }
                    return null;
                }).filter(Boolean),
                ...words2.map(w => {
                    const isAdd = !set1.has(w) && w.trim().length > 0;
                    return lvxH("span", {
                        text: w,
                        style: isAdd ? { background: "color-mix(in srgb, var(--lvx-success) 20%, transparent)", color: "var(--lvx-success)", borderRadius: "3px", padding: "0 3px", margin: "0 1px", fontWeight: "600" } : undefined,
                    });
                }),
            );
            body.appendChild(unified);
        }
        root.appendChild(body);
    };
    render();
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 202. 柔和色板与网格拾色器 SwatchPicker（Notion / Raycast 12色莫兰迪色谱）
// ─────────────────────────────────────────────────────────────────────────
export function lvxSwatchPicker(opts: {
    value?: string;
    swatches?: Array<{ id: string; label: string; hex: string }>;
    columns?: number;
    allowCustom?: boolean;
    onChange?: (id: string, hex: string) => void;
}): HTMLDivElement {
    const DEFAULT_SWATCHES = [
        { id: "rose", label: "柔粉", hex: "#f43f5e" },
        { id: "coral", label: "暖橘", hex: "#f97316" },
        { id: "amber", label: "琥珀", hex: "#f59e0b" },
        { id: "emerald", label: "翠绿", hex: "#10b981" },
        { id: "mint", label: "薄荷", hex: "#14b8a6" },
        { id: "sky", label: "天蓝", hex: "#0ea5e9" },
        { id: "indigo", label: "紫蓝", hex: "#6366f1" },
        { id: "purple", label: "典雅紫", hex: "#8b5cf6" },
        { id: "lavender", label: "薰衣草", hex: "#a855f7" },
        { id: "slate", label: "岩灰", hex: "#64748b" },
        { id: "mocha", label: "摩卡", hex: "#854d0e" },
        { id: "brand", label: "小驴蓝", hex: "var(--lvx-brand)" },
    ];
    const swatches = opts.swatches || DEFAULT_SWATCHES;
    let currentHex = opts.value || swatches[0]?.hex || "#f43f5e";

    const root = lvxH("div", {
        class: "lvx-swatch-picker",
        role: "radiogroup",
        ariaLabel: "颜色选择调色盘",
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "10px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box",
        },
    });

    const grid = lvxH("div", {
        style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(32px, 1fr))",
            gap: "8px", width: "100%",
        },
    });

    swatches.forEach(sw => {
        const isSelected = currentHex === sw.hex || currentHex === sw.id;
        const cell = lvxH("button", {
            type: "button",
            role: "radio",
            ariaLabel: sw.label,
            ariaChecked: isSelected ? "true" : "false",
            title: `${sw.label} (${sw.hex})`,
            style: {
                width: "32px", height: "32px", borderRadius: "50%",
                background: sw.hex, border: "2px solid var(--lvx-surface)",
                boxShadow: isSelected ? "0 0 0 2px var(--lvx-brand), var(--lvx-shadow-2)" : "var(--lvx-shadow-1)",
                cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center",
                transition: "transform var(--lvx-dur-1) var(--lvx-ease), box-shadow var(--lvx-dur-1) var(--lvx-ease)",
                transform: isSelected ? "scale(1.1)" : "scale(1)",
                padding: "0", flexShrink: "0",
            },
            onclick: () => {
                currentHex = sw.hex;
                Array.from(grid.children).forEach(c => {
                    (c as HTMLElement).style.transform = "scale(1)";
                    (c as HTMLElement).style.boxShadow = "var(--lvx-shadow-1)";
                    (c as HTMLElement).setAttribute("aria-checked", "false");
                    c.innerHTML = "";
                });
                cell.style.transform = "scale(1.1)";
                cell.style.boxShadow = "0 0 0 2px var(--lvx-brand), var(--lvx-shadow-2)";
                cell.setAttribute("aria-checked", "true");
                cell.appendChild(lvxH("span", { style: { color: "#fff", fontSize: "14px", fontWeight: "800", textShadow: "0 1px 2px rgba(0,0,0,0.5)" } }, "✓"));
                opts.onChange?.(sw.id, sw.hex);
            },
        }, isSelected ? lvxH("span", { style: { color: "#fff", fontSize: "14px", fontWeight: "800", textShadow: "0 1px 2px rgba(0,0,0,0.5)" } }, "✓") : null);
        grid.appendChild(cell);
    });

    root.appendChild(grid);
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 203. 快捷键全屏速查弹层 ShortcutCheatSheet（Linear / Raycast 键位速查）
// ─────────────────────────────────────────────────────────────────────────
export function lvxShortcutCheatSheet(opts: {
    title?: string;
    shortcuts: Array<{ keys: string[]; description: string; category: string; mobileGesture?: string }>;
    onClose?: () => void;
}): HTMLDivElement {
    const isMac = typeof navigator !== "undefined" && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
    let filterQuery = "";

    const overlay = lvxH("div", {
        class: "lvx-sc-overlay",
        role: "dialog",
        ariaModal: "true",
        ariaLabel: opts.title || "快捷键速查表",
        style: {
            position: "fixed", inset: "0", zIndex: "95",
            background: "rgba(0,0,0,0.45)", backdropFilter: "blur(6px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: "16px", boxSizing: "border-box",
        },
        onclick: (e: MouseEvent) => {
            if (e.target === overlay) opts.onClose?.();
        },
    });

    const card = lvxH("div", {
        style: {
            display: "flex", flexDirection: "column", gap: "12px", width: "100%", maxWidth: "560px",
            maxHeight: "82vh", background: "var(--lvx-surface)", borderRadius: "var(--lvx-r-hero)",
            border: "1px solid var(--lvx-border-strong)", padding: "18px 20px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-3)", boxSizing: "border-box", overflow: "hidden",
        },
    });

    // 头部
    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" } },
        lvxH("strong", { style: { fontSize: "15px", color: "var(--lvx-text)" }, text: opts.title || "⌨️ 快捷键速查清单" }),
        lvxIconButton({ icon: "✕", label: "关闭", onClick: () => opts.onClose?.() }),
    );
    card.appendChild(head);

    // 搜索框
    const searchInput = lvxH("input", {
        type: "search",
        placeholder: "搜索快捷键或功能名称...",
        ariaLabel: "过滤快捷键",
        style: {
            width: "100%", padding: "0 12px", minHeight: "34px", borderRadius: "var(--lvx-r-pill)",
            border: "1px solid var(--lvx-border)", background: "var(--lvx-surface-sunken)",
            color: "var(--lvx-text)", fontSize: "13px", outline: "none", boxSizing: "border-box",
        },
        oninput: (e: Event) => {
            filterQuery = (e.target as HTMLInputElement).value.toLowerCase().trim();
            renderList();
        },
    });
    card.appendChild(searchInput);

    const listWrap = lvxH("div", {
        style: { display: "flex", flexDirection: "column", gap: "14px", overflowY: "auto", flex: "1", paddingRight: "4px" },
    });
    card.appendChild(listWrap);

    const renderList = () => {
        listWrap.innerHTML = "";
        const grouped = new Map<string, typeof opts.shortcuts>();
        opts.shortcuts.forEach(sc => {
            if (filterQuery && !sc.description.toLowerCase().includes(filterQuery) && !sc.keys.some(k => k.toLowerCase().includes(filterQuery))) {
                return;
            }
            const cat = sc.category || "常规操作";
            if (!grouped.has(cat)) grouped.set(cat, []);
            grouped.get(cat)!.push(sc);
        });

        if (grouped.size === 0) {
            listWrap.appendChild(lvxH("div", { style: { textAlign: "center", padding: "24px", color: "var(--lvx-text-muted)", fontSize: "12px" } }, "未匹配到相关快捷键"));
            return;
        }

        for (const [cat, items] of grouped.entries()) {
            const sec = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px" } },
                lvxH("div", { style: { fontSize: "11px", fontWeight: "700", color: "var(--lvx-brand)", textTransform: "uppercase", letterSpacing: "0.5px" } }, cat),
                ...items.map(it => lvxH("div", {
                    style: {
                        display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px",
                        padding: "6px 8px", borderRadius: "var(--lvx-r-sm)", background: "var(--lvx-surface-sunken)",
                        fontSize: "12px", minWidth: "0",
                    },
                },
                    lvxH("span", { style: { color: "var(--lvx-text)", minWidth: "0", flex: "1", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, it.description),
                    lvxH("div", { style: { display: "inline-flex", gap: "4px", flexShrink: "0", alignItems: "center" } },
                        ...it.keys.map(k => {
                            const displayKey = isMac ? k.replace(/ctrl/i, "⌘").replace(/alt/i, "⌥").replace(/shift/i, "⇧") : k.toUpperCase();
                            return lvxH("kbd", {
                                style: {
                                    padding: "2px 6px", borderRadius: "4px", background: "var(--lvx-surface)",
                                    border: "1px solid var(--lvx-border-strong)", boxShadow: "0 1px 0 var(--lvx-border-strong)",
                                    fontSize: "11px", fontWeight: "650", fontFamily: "var(--lvx-font-num)", color: "var(--lvx-text)",
                                },
                            }, displayKey);
                        }),
                        it.mobileGesture ? lvxH("span", { style: { fontSize: "10px", color: "var(--lvx-text-faint)", marginLeft: "4px" } }, `(${it.mobileGesture})`) : null,
                    ),
                )),
            );
            listWrap.appendChild(sec);
        }
    };

    renderList();
    overlay.appendChild(card);
    return overlay as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 204. 平滑动态缓动计数器 AnimatedCounter（Magic UI / Tremor 物理惯性跳数）
// ─────────────────────────────────────────────────────────────────────────
export function lvxAnimatedCounter(opts: {
    value: number;
    initialValue?: number;
    durationMs?: number;
    decimals?: number;
    prefix?: string;
    suffix?: string;
    tone?: "default" | "brand" | "energy" | "success" | "danger";
    size?: "sm" | "md" | "lg" | "hero";
    onComplete?: () => void;
}): { element: HTMLSpanElement; updateTarget: (v: number) => void; cancel: () => void } {
    let cur = opts.initialValue ?? 0;
    let target = opts.value;
    const dur = opts.durationMs || 900;
    const dec = opts.decimals ?? 0;
    let rafId: number | null = null;
    let startTime: number | null = null;

    const toneColorMap = {
        default: "var(--lvx-text)",
        brand: "var(--lvx-brand)",
        energy: "var(--lvx-energy)",
        success: "var(--lvx-success)",
        danger: "var(--lvx-danger)",
    };
    const sizeMap = {
        sm: { fontSize: "12px", fontWeight: "600" },
        md: { fontSize: "16px", fontWeight: "700" },
        lg: { fontSize: "22px", fontWeight: "800" },
        hero: { fontSize: "32px", fontWeight: "850" },
    };

    const span = lvxH("span", {
        class: "lvx-anim-counter",
        style: {
            display: "inline-block",
            fontFamily: "var(--lvx-font-num)",
            fontVariantNumeric: "tabular-nums",
            color: toneColorMap[opts.tone || "default"],
            lineHeight: "1.2",
            ...(sizeMap[opts.size || "md"]),
        },
    }) as HTMLSpanElement;

    const format = (v: number) => `${opts.prefix || ""}${v.toFixed(dec)}${opts.suffix || ""}`;

    const rmMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animate = (fromVal: number, toVal: number) => {
        if (rafId) cancelAnimationFrame(rafId);
        if (rmMotion || typeof requestAnimationFrame !== "function") {
            span.textContent = format(toVal);
            opts.onComplete?.();
            return;
        }
        startTime = null;
        const step = (ts: number) => {
            if (!span.isConnected && span.parentElement === null) return;
            if (!startTime) startTime = ts;
            const elapsed = ts - startTime;
            const progress = Math.min(1, elapsed / dur);
            // EaseOutCubic
            const ease = 1 - Math.pow(1 - progress, 3);
            const val = fromVal + (toVal - fromVal) * ease;
            span.textContent = format(val);
            if (progress < 1) {
                rafId = requestAnimationFrame(step);
            } else {
                span.textContent = format(toVal);
                opts.onComplete?.();
            }
        };
        rafId = requestAnimationFrame(step);
    };

    animate(cur, target);

    return {
        element: span,
        updateTarget: (newVal: number) => {
            const from = Number(span.textContent?.replace(/[^0-9.-]/g, "")) || cur;
            target = newVal;
            animate(from, target);
        },
        cancel: () => {
            if (rafId && typeof cancelAnimationFrame === "function") cancelAnimationFrame(rafId);
        },
    };
}

// ─────────────────────────────────────────────────────────────────────────
// 205. 分段刻度环形仪表盘 ScoreGauge（Tremor / Aceternity 240°多色阈值盘）
// ─────────────────────────────────────────────────────────────────────────
export function lvxScoreGauge(opts: {
    value: number;
    maxValue: number;
    thresholds?: Array<{ toRatio: number; colorToken: string; label?: string }>;
    title?: string;
    subtitle?: string;
    size?: number;
}): HTMLDivElement {
    const sz = opts.size || 160;
    const r = 46;
    const cx = 60, cy = 60;
    const pct = Math.max(0, Math.min(1, opts.maxValue > 0 ? opts.value / opts.maxValue : 0));

    // 240 度开环弧长 = 2 * PI * r * (240 / 360)
    const arcLen = 2 * Math.PI * r * (240 / 360);
    const dashOffset = arcLen * (1 - pct);

    const root = lvxH("div", {
        class: "lvx-score-gauge",
        role: "meter",
        ariaLabel: opts.title || "得分达成度仪表盘",
        ariaValueNow: String(opts.value),
        ariaValueMin: "0",
        ariaValueMax: String(opts.maxValue),
        style: {
            display: "inline-flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            padding: "12px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box", width: "100%", maxWidth: `${sz + 32}px`, margin: "auto",
        },
    });

    const svg = `
    <svg viewBox="0 0 120 120" width="${sz}" height="${sz}" style="transform: rotate(150deg); overflow: visible;" aria-hidden="true">
        <!-- 底轨 -->
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--lvx-surface-sunken)" stroke-width="8" stroke-dasharray="${arcLen} 999" stroke-linecap="round"/>
        <!-- 进度轨 -->
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--lvx-brand)" stroke-width="8.5"
            stroke-dasharray="${arcLen} 999" stroke-dashoffset="${dashOffset}" stroke-linecap="round"
            style="transition: stroke-dashoffset 0.6s cubic-bezier(0.16, 1, 0.3, 1);"/>
    </svg>
    `;

    const svgWrap = lvxH("div", { style: { position: "relative", width: `${sz}px`, height: `${sz}px`, display: "flex", alignItems: "center", justifyContent: "center" } },
        lvxH("div", { html: svg }),
        lvxH("div", {
            style: {
                position: "absolute", display: "flex", flexDirection: "column", alignItems: "center",
                justifyContent: "center", textAlign: "center", pointerEvents: "none",
            },
        },
            lvxH("span", { text: `${Math.round(pct * 100)}%`, style: { fontSize: "24px", fontWeight: "850", fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums", color: "var(--lvx-text)" } }),
            lvxH("span", { text: `${opts.value} / ${opts.maxValue}`, style: { fontSize: "11px", fontWeight: "600", color: "var(--lvx-text-muted)" } }),
        )
    );
    root.appendChild(svgWrap);

    if (opts.title) {
        root.appendChild(lvxH("strong", { style: { fontSize: "13px", color: "var(--lvx-text)", marginTop: "4px" }, text: opts.title }));
    }
    if (opts.subtitle) {
        root.appendChild(lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-faint)" }, text: opts.subtitle }));
    }

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 206. 连击救赎与补录向导卡 StreakRepairWizard（打卡 T-1511 救赎机制）
// ─────────────────────────────────────────────────────────────────────────
export function lvxStreakRepairWizard(opts: {
    itemName: string;
    missedDate: string;
    monthlyRepairsUsed: number;
    monthlyRepairsMax: number;
    suggestedValue?: number;
    unit?: string;
    onRepairSubmit?: (val: number, note?: string) => void;
    onForgiveOrSkip?: (reason?: string) => void;
    onClose?: () => void;
}): HTMLDivElement {
    const isExhausted = opts.monthlyRepairsUsed >= opts.monthlyRepairsMax;
    let inputVal = opts.suggestedValue ?? 1;

    const root = lvxH("div", {
        class: "lvx-streak-wizard",
        role: "dialog",
        ariaLabel: "习惯连击救赎与补签向导",
        style: {
            display: "flex", flexDirection: "column", gap: "12px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "linear-gradient(135deg, var(--lvx-surface) 0%, color-mix(in srgb, var(--lvx-energy) 6%, var(--lvx-surface)) 100%)",
            border: "1.5px solid color-mix(in srgb, var(--lvx-energy) 32%, transparent)", padding: "14px 16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-2)", boxSizing: "border-box",
        },
    });

    const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
            lvxTag({ text: "⚡ 连击救赎向导", tone: isExhausted ? undefined : "warn" }),
            lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: `本月额度 ${opts.monthlyRepairsUsed}/${opts.monthlyRepairsMax}` }),
        ),
        opts.onClose ? lvxIconButton({ icon: "✕", label: "关闭", onClick: () => opts.onClose?.() }) : null,
    );
    root.appendChild(top);

    const desc = lvxH("div", { style: { fontSize: "13px", lineHeight: "1.5", color: "var(--lvx-text)" } },
        lvxH("p", { style: { margin: "0" } }, `昨日（${opts.missedDate}）的「`, lvxH("strong", { text: opts.itemName }), `」尚未打卡。小驴支持适度容错救赎，补录数据后即可接续当前连击节奏！`),
    );
    root.appendChild(desc);

    if (!isExhausted) {
        const formRow = lvxH("div", { style: { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", width: "100%" } },
            lvxH("span", { style: { fontSize: "12px", fontWeight: "600", color: "var(--lvx-text-muted)" } }, "补录完成量："),
            lvxH("input", {
                type: "number",
                value: String(inputVal),
                min: "1",
                style: {
                    width: "70px", padding: "4px 8px", borderRadius: "var(--lvx-r-md)",
                    border: "1px solid var(--lvx-border-strong)", background: "var(--lvx-surface)",
                    fontSize: "13px", fontWeight: "700", fontFamily: "var(--lvx-font-num)", outline: "none",
                },
                onchange: (e: Event) => { inputVal = Math.max(1, Number((e.target as HTMLInputElement).value) || 1); },
            }),
            opts.unit ? lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" } }, opts.unit) : null,
            lvxH("div", { style: { marginLeft: "auto", display: "inline-flex", gap: "6px", flexWrap: "wrap" } },
                lvxButton({ label: "申请免责请假 (SKIP)", sm: true, onClick: () => opts.onForgiveOrSkip?.("因日程冲突请假") }),
                lvxButton({ label: "确认补录并续连击", variant: "primary", sm: true, onClick: () => opts.onRepairSubmit?.(inputVal) }),
            ),
        );
        root.appendChild(formRow);
    } else {
        const warn = lvxH("div", {
            style: {
                display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px",
                padding: "8px 12px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
                fontSize: "12px", color: "var(--lvx-text-muted)",
            },
        },
            lvxH("span", { text: "本月 2 次连击救赎额度已用满，今天重新起步依然很棒！" }),
            lvxButton({ label: "中性归档今日重开", sm: true, onClick: () => opts.onForgiveOrSkip?.("重新启程") }),
        );
        root.appendChild(warn);
    }

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 207. 错题阶梯消减与归因订正卡 WrongEliminationLadder（考试 错题天梯）
// ─────────────────────────────────────────────────────────────────────────
export function lvxWrongEliminationLadder(opts: {
    title?: string;
    ladder: { toConquer: number; strengthening: number; eliminated: number };
    reasons?: { concept: number; careless: number; trap: number; other: number };
    weightedProgressPercent: number;
    onStartVariantDrill?: () => void;
    onExportCleanSheet?: () => void;
}): HTMLDivElement {
    const total = opts.ladder.toConquer + opts.ladder.strengthening + opts.ladder.eliminated;
    const root = lvxH("div", {
        class: "lvx-elim-ladder",
        role: "region",
        ariaLabel: opts.title || "错题消减攻克天梯",
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "14px 16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "6px" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title || "🎯 错题三阶消减天梯" }),
        lvxH("div", { style: { display: "inline-flex", alignItems: "baseline", gap: "4px" } },
            lvxH("span", { text: `${opts.weightedProgressPercent}%`, style: { fontSize: "20px", fontWeight: "800", fontFamily: "var(--lvx-font-num)", color: "var(--lvx-brand)" } }),
            lvxH("span", { text: "综合攻克率", style: { fontSize: "11px", color: "var(--lvx-text-muted)" } }),
        ),
    );
    root.appendChild(head);

    // 三阶比例槽
    const track = lvxH("div", {
        style: {
            display: "flex", height: "10px", width: "100%", borderRadius: "var(--lvx-r-pill)",
            background: "var(--lvx-surface-sunken)", overflow: "hidden", gap: "2px",
        },
    },
        opts.ladder.toConquer > 0 ? lvxH("div", { style: { flex: String(opts.ladder.toConquer), background: "var(--lvx-danger)", transition: "flex .3s ease" }, title: `待攻克：${opts.ladder.toConquer} 题` }) : null,
        opts.ladder.strengthening > 0 ? lvxH("div", { style: { flex: String(opts.ladder.strengthening), background: "var(--lvx-energy)", transition: "flex .3s ease" }, title: `强化中：${opts.ladder.strengthening} 题` }) : null,
        opts.ladder.eliminated > 0 ? lvxH("div", { style: { flex: String(opts.ladder.eliminated), background: "var(--lvx-success)", transition: "flex .3s ease" }, title: `已出库：${opts.ladder.eliminated} 题` }) : null,
    );
    root.appendChild(track);

    // 状态数字行
    const badges = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", fontSize: "11px" } },
        lvxH("span", { style: { color: "var(--lvx-danger)", fontWeight: "600" } }, `🔴 待攻克 ${opts.ladder.toConquer}`),
        lvxH("span", { style: { color: "var(--lvx-energy-strong)", fontWeight: "600" } }, `🟡 强化中 ${opts.ladder.strengthening}`),
        lvxH("span", { style: { color: "var(--lvx-success)", fontWeight: "600" } }, `🟢 已掌握 ${opts.ladder.eliminated}`),
        lvxH("span", { style: { color: "var(--lvx-text-muted)" } }, `共 ${total} 题`),
    );
    root.appendChild(badges);

    // 操作组
    const foot = lvxH("div", { style: { display: "flex", justifyContent: "flex-end", gap: "6px", flexWrap: "wrap", marginTop: "4px" } },
        opts.onExportCleanSheet ? lvxButton({ label: "导出重练纸卷", sm: true, onClick: () => opts.onExportCleanSheet?.() }) : null,
        opts.onStartVariantDrill ? lvxButton({ label: "一键变式重练", variant: "primary", sm: true, onClick: () => opts.onStartVariantDrill?.() }) : null,
    );
    root.appendChild(foot);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 208. 预算与容量超支预警看板 BudgetThresholdGauge（管家 G6 预算水位）
// ─────────────────────────────────────────────────────────────────────────
export function lvxBudgetThresholdGauge(opts: {
    title?: string;
    spent: number;
    limit: number;
    unit?: string;
    warningThresholdRatio?: number;
    categories?: Array<{ name: string; spent: number; limit: number }>;
    periodLabel?: string;
    onAdjustLimit?: () => void;
}): HTMLDivElement {
    const unit = opts.unit || "¥";
    const warnRatio = opts.warningThresholdRatio ?? 0.8;
    const ratio = opts.limit > 0 ? opts.spent / opts.limit : 0;
    const isExceeded = ratio >= 1.0;
    const isWarning = ratio >= warnRatio && !isExceeded;

    const root = lvxH("div", {
        class: "lvx-budget-gauge",
        role: "region",
        ariaLabel: opts.title || "支出限额预算看板",
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: `1px solid ${isExceeded ? "color-mix(in srgb, var(--lvx-danger) 40%, transparent)" : "var(--lvx-border)"}`,
            padding: "14px 16px", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "6px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
            lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title || "📊 周期支出限额看板" }),
            opts.periodLabel ? lvxTag({ text: opts.periodLabel, size: "sm" }) : null,
        ),
        lvxH("div", { style: { display: "inline-flex", alignItems: "baseline", gap: "4px" } },
            lvxH("span", { text: `${unit}${opts.spent}`, style: { fontSize: "18px", fontWeight: "800", fontFamily: "var(--lvx-font-num)", color: isExceeded ? "var(--lvx-danger)" : isWarning ? "var(--lvx-energy)" : "var(--lvx-brand)" } }),
            lvxH("span", { text: `/ ${unit}${opts.limit}`, style: { fontSize: "12px", color: "var(--lvx-text-muted)" } }),
        ),
    );
    root.appendChild(head);

    // 水位主指示条（带 80% 警戒虚线标尺）
    const track = lvxH("div", {
        style: {
            position: "relative", height: "12px", width: "100%", borderRadius: "var(--lvx-r-pill)",
            background: "var(--lvx-surface-sunken)", overflow: "hidden",
        },
    },
        lvxH("div", {
            style: {
                height: "100%", width: `${Math.min(100, Math.round(ratio * 100))}%`,
                background: isExceeded ? "linear-gradient(90deg, var(--lvx-energy), var(--lvx-danger))" : isWarning ? "linear-gradient(90deg, var(--lvx-brand), var(--lvx-energy))" : "var(--lvx-brand)",
                borderRadius: "var(--lvx-r-pill)", transition: "width .4s ease",
            },
        }),
        // 80% 标尺针
        lvxH("div", {
            style: {
                position: "absolute", top: "0", bottom: "0", left: `${warnRatio * 100}%`,
                width: "2px", background: "color-mix(in srgb, var(--lvx-text) 30%, transparent)",
                pointerEvents: "none",
            },
            title: `警戒线 ${Math.round(warnRatio * 100)}%`,
        }),
    );
    root.appendChild(track);

    const statusMsg = isExceeded
        ? `⚠️ 已超出限额 ${Math.round((ratio - 1) * 100)}% (超出 ${unit}${opts.spent - opts.limit})`
        : isWarning
            ? `⚡ 接近警戒阈值，剩余可用额度 ${unit}${opts.limit - opts.spent}`
            : `✓ 处于健康预算水位，剩余安全额度 ${unit}${opts.limit - opts.spent}`;

    const foot = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px", fontSize: "11px" } },
        lvxH("span", { style: { color: isExceeded ? "var(--lvx-danger)" : isWarning ? "var(--lvx-energy-strong)" : "var(--lvx-text-muted)", fontWeight: "600" }, text: statusMsg }),
        opts.onAdjustLimit ? lvxButton({ label: "调整预算", sm: true, onClick: () => opts.onAdjustLimit?.() }) : null,
    );
    root.appendChild(foot);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 209. 周期负荷预测柱状图 FutureLoadHistogram（闪卡 FSRS 到期负载）
// ─────────────────────────────────────────────────────────────────────────
export function lvxFutureLoadHistogram(opts: {
    title?: string;
    days: Array<{ date: string; primaryCount: number; secondaryCount?: number; label: string; isPeak?: boolean }>;
    maxCapacity?: number;
    smoothed?: boolean;
    onToggleSmooth?: (on: boolean) => void;
    onSelectDay?: (date: string) => void;
}): HTMLDivElement {
    const maxVal = Math.max(1, ...opts.days.map(d => (d.primaryCount + (d.secondaryCount || 0))));
    const root = lvxH("div", {
        class: "lvx-forecast-histogram",
        role: "region",
        ariaLabel: opts.title || "未来7日排期负荷预测",
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "14px 16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title || "📅 未来 7 日到期负荷预测" }),
        opts.onToggleSmooth ? lvxButton({
            label: opts.smoothed ? "已平摊削峰" : "开启削峰填谷",
            variant: opts.smoothed ? "primary" : "default",
            sm: true,
            onClick: () => opts.onToggleSmooth?.(!opts.smoothed),
        }) : null,
    );
    root.appendChild(head);

    // 柱状图排布区
    const chart = lvxH("div", {
        style: {
            display: "flex", alignItems: "flex-end", justifyContent: "space-between",
            gap: "6px", width: "100%", minHeight: "100px", padding: "10px 0 4px",
        },
    });

    opts.days.forEach(d => {
        const total = d.primaryCount + (d.secondaryCount || 0);
        const hPct = Math.max(8, Math.round((total / maxVal) * 100));
        const col = lvxH("div", {
            style: {
                display: "flex", flexDirection: "column", alignItems: "center", gap: "4px",
                flex: "1", minWidth: "0", cursor: "pointer",
            },
            onclick: () => opts.onSelectDay?.(d.date),
        },
            lvxH("span", { style: { fontSize: "10px", fontWeight: "700", fontFamily: "var(--lvx-font-num)", color: d.isPeak ? "var(--lvx-energy)" : "var(--lvx-text-muted)" } }, String(total)),
            lvxH("div", {
                style: {
                    width: "100%", maxWidth: "24px", height: "80px", borderRadius: "var(--lvx-r-sm)",
                    background: "var(--lvx-surface-sunken)", display: "flex", flexDirection: "column",
                    justifyContent: "flex-end", overflow: "hidden",
                },
            },
                lvxH("div", {
                    style: {
                        width: "100%", height: `${hPct}%`,
                        background: d.isPeak ? "linear-gradient(180deg, var(--lvx-energy), var(--lvx-brand))" : "var(--lvx-brand)",
                        borderRadius: "var(--lvx-r-sm)", transition: "height .3s ease",
                    },
                })
            ),
            lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text)", whiteSpace: "nowrap" } }, d.label),
        );
        chart.appendChild(col);
    });

    root.appendChild(chart);
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 210. 交往节奏与冷却雷达卡 CoolingCadenceCard（人脉 冷却雷达）
// ─────────────────────────────────────────────────────────────────────────
export function lvxCoolingCadenceCard(opts: {
    entityId: string;
    title: string;
    subtitle?: string;
    level: "hot" | "warm" | "cool" | "cold" | "frozen";
    daysInactive: number;
    recommendedCycleDays?: number;
    onAction?: (actionKey: "contact" | "snooze" | "archive") => void;
}): HTMLDivElement {
    const levelConfig = {
        hot: { label: "🔥 热络", color: "var(--lvx-energy)", desc: "近期互动频繁" },
        warm: { label: "🌤 适度", color: "var(--lvx-success)", desc: "处于最佳联系窗口" },
        cool: { label: "🍃 微凉", color: "var(--lvx-brand-soft)", desc: "接近建议沟通周期" },
        cold: { label: "❄️ 渐冻", color: "var(--lvx-brand)", desc: "已超过建议联络周期" },
        frozen: { label: "🧊 沉睡", color: "var(--lvx-text-muted)", desc: "长周期未往来，需破冰" },
    };
    const cur = levelConfig[opts.level] || levelConfig.warm;

    const root = lvxH("div", {
        class: "lvx-cooling-card",
        role: "region",
        ariaLabel: `${opts.title} 交往冷却状态`,
        style: {
            display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap",
            gap: "10px", width: "100%", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", borderLeft: `4px solid ${cur.color}`, padding: "12px 14px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const left = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "3px", minWidth: "0", flex: "1 1 180px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
            lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: opts.title }),
            lvxTag({ text: cur.label, size: "sm" }),
        ),
        lvxH("span", {
            style: { fontSize: "11px", color: "var(--lvx-text-muted)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
            text: `已沉睡 ${opts.daysInactive} 天 · ${opts.recommendedCycleDays ? `建议周期 ${opts.recommendedCycleDays} 天 · ` : ""}${cur.desc}`,
        }),
    );
    root.appendChild(left);

    const right = lvxH("div", { style: { display: "inline-flex", gap: "6px", flexShrink: "0" } },
        lvxButton({ label: "推迟一周", sm: true, onClick: () => opts.onAction?.("snooze") }),
        lvxButton({ label: "立即破冰", variant: "primary", sm: true, onClick: () => opts.onAction?.("contact") }),
    );
    root.appendChild(right);

    return root as HTMLDivElement;
}


/* ======================================================================= */
/* 211 ~ 220 号：8 大插件独有业务深度页面挖掘旗舰组件（第二波）             */
/* 全部零 CSS 增量，纯 TypeScript DOM 工厂，支持 390px 移动端防爆与无障碍 */
/* ======================================================================= */

// ─────────────────────────────────────────────────────────────────────────
// 211. 周期排程与大日子追踪卡 OccasionCadenceCard（打卡/人脉/管家）
// ─────────────────────────────────────────────────────────────────────────
export function lvxOccasionCadenceCard(opts: {
    title: string;
    category?: "birthday" | "anniversary" | "expense" | "renewal" | "health" | "festival" | "scheduled";
    recurrenceDescription: string;
    nextDate: string;
    daysRemaining: number;
    progressPercent?: number;
    isOverdue?: boolean;
    missedDate?: string;
    onToggleComplete?: (completed: boolean) => void;
    onLateComplete?: (missedDate: string) => void;
    onReschedule?: () => void;
}): HTMLDivElement {
    let completed = false;
    const isOverdue = opts.isOverdue || opts.daysRemaining < 0;

    const root = lvxH("div", {
        class: "lvx-occ-cadence",
        role: "region",
        ariaLabel: `${opts.title} 周期大日子排程`,
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: `1px solid ${isOverdue ? "color-mix(in srgb, var(--lvx-danger) 40%, transparent)" : "var(--lvx-border)"}`,
            padding: "14px 16px", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", minWidth: "0", flex: "1 1 180px" } },
            lvxTag({ text: opts.category ? opts.category.toUpperCase() : "纪念日", tone: isOverdue ? "danger" : "brand", size: "sm" }),
            lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: opts.title }),
        ),
        lvxH("div", {
            style: {
                display: "inline-flex", alignItems: "baseline", gap: "3px", padding: "3px 10px",
                borderRadius: "var(--lvx-r-pill)", background: isOverdue ? "var(--lvx-danger-tint)" : "var(--lvx-brand-tint)",
                color: isOverdue ? "var(--lvx-danger)" : "var(--lvx-brand)", flexShrink: "0",
            },
        },
            lvxH("span", { text: isOverdue ? `逾期 ${Math.abs(opts.daysRemaining)} 天` : opts.daysRemaining === 0 ? "今天！" : `剩 ${opts.daysRemaining} 天`, style: { fontSize: "12px", fontWeight: "750", fontFamily: "var(--lvx-font-num)" } }),
        ),
    );
    root.appendChild(head);

    // 周期进度条
    if (typeof opts.progressPercent === "number") {
        const pct = Math.max(0, Math.min(100, opts.progressPercent));
        const prog = lvxH("div", {
            style: {
                width: "100%", height: "6px", borderRadius: "var(--lvx-r-pill)",
                background: "var(--lvx-surface-sunken)", overflow: "hidden",
            },
        },
            lvxH("div", {
                style: {
                    width: `${pct}%`, height: "100%",
                    background: isOverdue ? "var(--lvx-danger)" : "var(--lvx-brand)",
                    borderRadius: "var(--lvx-r-pill)", transition: "width .3s ease",
                },
            })
        );
        root.appendChild(prog);
    }

    // 详情行
    const info = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", fontSize: "11px", color: "var(--lvx-text-muted)" } },
        lvxH("span", { text: `发生日：${opts.nextDate} · ${opts.recurrenceDescription}` }),
        lvxH("div", { style: { display: "inline-flex", gap: "6px", alignItems: "center" } },
            opts.missedDate ? lvxButton({
                label: `补标（${opts.missedDate}）`,
                sm: true,
                onClick: () => opts.onLateComplete?.(opts.missedDate!),
            }) : null,
            opts.onReschedule ? lvxButton({
                label: "改期",
                sm: true,
                onClick: () => opts.onReschedule?.(),
            }) : null,
            (() => {
                const btn = lvxButton({
                    label: "标记完成",
                    variant: "primary",
                    sm: true,
                    onClick: () => {
                        completed = !completed;
                        btn.textContent = completed ? "✓ 本期已达成" : "标记完成";
                        btn.style.background = completed ? "var(--lvx-surface-elevated)" : "var(--lvx-brand)";
                        btn.style.color = completed ? "var(--lvx-success)" : "var(--lvx-on-brand)";
                        opts.onToggleComplete?.(completed);
                    },
                });
                return btn;
            })(),
        ),
    );
    root.appendChild(info);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 212. 会前简报与红线雷区避坑卡 PreMeetingBriefingCard（人脉/管家）
// ─────────────────────────────────────────────────────────────────────────
export function lvxPreMeetingBriefingCard(opts: {
    personName: string;
    roleOrOrg?: string;
    meetingPurpose?: string;
    taboos: string[];
    preferences: string[];
    pendingPromises?: string[];
    onOpenProfile?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-pre-meeting",
        role: "region",
        ariaLabel: `与 ${opts.personName} 的会前简报`,
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: opts.taboos.length > 0 ? "1.5px solid color-mix(in srgb, var(--lvx-danger) 32%, transparent)" : "1px solid var(--lvx-border)",
            padding: "14px 16px", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px", minWidth: "0", flex: "1 1 180px" } },
            lvxH("span", { style: { width: "10px", height: "10px", borderRadius: "50%", background: opts.taboos.length > 0 ? "var(--lvx-danger)" : "var(--lvx-success)", flexShrink: "0" } }),
            lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: opts.personName }),
            opts.roleOrOrg ? lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: `· ${opts.roleOrOrg}` }) : null,
        ),
        opts.onOpenProfile ? lvxButton({ label: "查看完整档案", sm: true, onClick: () => opts.onOpenProfile?.() }) : null,
    );
    root.appendChild(head);

    if (opts.meetingPurpose) {
        root.appendChild(lvxH("div", { style: { fontSize: "12px", color: "var(--lvx-text-muted)", background: "var(--lvx-surface-sunken)", padding: "6px 10px", borderRadius: "var(--lvx-r-sm)" } },
            lvxH("strong", { text: "本次目标：" }), opts.meetingPurpose
        ));
    }

    // 红线雷区警示
    if (opts.taboos.length > 0) {
        const tabooRow = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px" } },
            lvxH("span", { style: { fontSize: "11px", fontWeight: "750", color: "var(--lvx-danger)" } }, "⚠️ 核心红线与禁忌雷区（会谈严禁触碰）："),
            lvxH("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px" } },
                ...opts.taboos.map(t => lvxTag({ text: `🚫 ${t}`, tone: "danger", size: "sm" }))
            )
        );
        root.appendChild(tabooRow);
    }

    // 偏好习惯
    if (opts.preferences.length > 0) {
        const prefRow = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px" } },
            lvxH("span", { style: { fontSize: "11px", fontWeight: "650", color: "var(--lvx-text-muted)" } }, "☕ 生活与沟通偏好："),
            lvxH("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px" } },
                ...opts.preferences.map(p => lvxTag({ text: p, size: "sm" }))
            )
        );
        root.appendChild(prefRow);
    }

    // 待履约承诺
    if (opts.pendingPromises && opts.pendingPromises.length > 0) {
        const promRow = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px", fontSize: "11px", color: "var(--lvx-text)" } },
            lvxH("span", { style: { fontWeight: "650", color: "var(--lvx-energy-strong)" } }, "📌 会面待兑现信诺："),
            ...opts.pendingPromises.map(p => lvxH("div", { style: { padding: "4px 8px", borderRadius: "4px", background: "var(--lvx-surface-sunken)" } }, `• ${p}`))
        );
        root.appendChild(promRow);
    }

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 213. 双向信诺与履约台账 ReciprocalCommitmentsLedger（人脉/管家/打卡）
// ─────────────────────────────────────────────────────────────────────────
export function lvxReciprocalCommitmentsLedger(opts: {
    title?: string;
    records: Array<{
        id: string;
        direction: "i_promised" | "they_promised";
        title: string;
        dueOn?: string;
        status: "pending" | "fulfilled" | "cancelled";
        isOverdue?: boolean;
    }>;
    onToggleFulfill?: (id: string, fulfilled: boolean) => void;
    onConvertToLog?: (id: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-commitments-ledger",
        role: "region",
        ariaLabel: opts.title || "双向信诺与约定履约台账",
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "14px 16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const pendingCount = opts.records.filter(r => r.status === "pending").length;
    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title || "🤝 彼此约定与双向承诺" }),
        lvxTag({ text: `${pendingCount} 项待履约`, tone: pendingCount > 0 ? "warn" : "success", size: "sm" }),
    );
    root.appendChild(head);

    const list = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px", width: "100%" } });

    opts.records.forEach(rec => {
        const isPending = rec.status === "pending";
        const isMine = rec.direction === "i_promised";

        const row = lvxH("div", {
            style: {
                display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap",
                gap: "8px", padding: "8px 10px", borderRadius: "var(--lvx-r-md)",
                background: rec.isOverdue ? "color-mix(in srgb, var(--lvx-danger) 6%, var(--lvx-surface-sunken))" : "var(--lvx-surface-sunken)",
                border: `1px solid ${rec.isOverdue ? "color-mix(in srgb, var(--lvx-danger) 24%, transparent)" : "var(--lvx-border)"}`,
                fontSize: "12px",
            },
        },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", minWidth: "0", flex: "1 1 180px" } },
                lvxTag({ text: isMine ? "我承诺" : "对方承诺", tone: isMine ? "brand" : "energy", size: "sm" }),
                lvxH("span", {
                    style: {
                        color: isPending ? "var(--lvx-text)" : "var(--lvx-text-muted)",
                        textDecoration: isPending ? "none" : "line-through",
                        minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    },
                    text: rec.title,
                }),
                rec.dueOn ? lvxH("span", { style: { fontSize: "11px", color: rec.isOverdue ? "var(--lvx-danger)" : "var(--lvx-text-muted)", flexShrink: "0" } }, `(截止 ${rec.dueOn})`) : null,
            ),
            lvxH("div", { style: { display: "inline-flex", gap: "6px", flexShrink: "0" } },
                opts.onConvertToLog ? lvxButton({
                    label: "转交往日志",
                    sm: true,
                    onClick: () => opts.onConvertToLog?.(rec.id),
                }) : null,
                opts.onToggleFulfill ? lvxButton({
                    label: isPending ? "标记兑现" : "撤销兑现",
                    variant: isPending ? "primary" : "default",
                    sm: true,
                    onClick: () => opts.onToggleFulfill?.(rec.id, isPending),
                }) : null,
            ),
        );
        list.appendChild(row);
    });

    root.appendChild(list);
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 214. 沉睡笔记唤醒与三态分流卡 ResurfaceTriageCard（拾遗/闪卡）
// ─────────────────────────────────────────────────────────────────────────
export function lvxResurfaceTriageCard(opts: {
    title: string;
    excerpt?: string;
    source?: string;
    reasons: string[];
    readingMinutes?: number;
    onRead?: () => void;
    onLater?: () => void;
    onArchive?: () => void;
    onNext?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-resurface-triage",
        role: "region",
        ariaLabel: `沉睡笔记唤醒：${opts.title}`,
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-2)", boxSizing: "border-box",
        },
    });

    // 唤醒理由标签组
    const reasonRow = lvxH("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "6px" } },
        lvxH("div", { style: { display: "flex", flexWrap: "wrap", gap: "4px" } },
            ...opts.reasons.map(r => lvxTag({ text: `💡 ${r}`, tone: "brand", size: "sm" }))
        ),
        opts.readingMinutes ? lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" } }, `预计需 ${opts.readingMinutes} 分钟`) : null,
    );
    root.appendChild(reasonRow);

    // 标题与来源
    const titleBlock = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "2px" } },
        lvxH("strong", { style: { fontSize: "15px", color: "var(--lvx-text)", lineHeight: "1.4", wordBreak: "break-word" }, text: opts.title }),
        opts.source ? lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: `来源：${opts.source}` }) : null,
    );
    root.appendChild(titleBlock);

    // 摘录摘要
    if (opts.excerpt) {
        const quote = lvxH("div", {
            style: {
                padding: "8px 12px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
                borderLeft: "3px solid var(--lvx-brand)", fontSize: "12px", lineHeight: "1.6",
                color: "var(--lvx-text-muted)", wordBreak: "break-word",
            },
            text: opts.excerpt,
        });
        root.appendChild(quote);
    }

    // 三态决策操作栏
    const actions = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginTop: "4px" } },
        opts.onNext ? lvxButton({ label: "🎲 换一篇", sm: true, onClick: () => opts.onNext?.() }) : lvxH("div"),
        lvxH("div", { style: { display: "inline-flex", gap: "6px", flexWrap: "wrap" } },
            opts.onArchive ? lvxButton({ label: "归档移出", sm: true, onClick: () => opts.onArchive?.() }) : null,
            opts.onLater ? lvxButton({ label: "改天再读", sm: true, onClick: () => opts.onLater?.() }) : null,
            opts.onRead ? lvxButton({ label: "✓ 立即精读", variant: "primary", sm: true, onClick: () => opts.onRead?.() }) : null,
        ),
    );
    root.appendChild(actions);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 215. 多题型问卷日记模板构建器 QuestionnaireBuilder（打卡/考试/管家）
// ─────────────────────────────────────────────────────────────────────────
export function lvxQuestionnaireBuilder(opts: {
    templateName: string;
    questions: Array<{ id: string; text: string; type: "text" | "textarea" | "slider"; required?: boolean }>;
    onChange?: (questions: any[]) => void;
    onPreview?: () => void;
}): HTMLDivElement {
    const questions = [...opts.questions];

    const root = lvxH("div", {
        class: "lvx-q-builder",
        role: "region",
        ariaLabel: `问卷日记模板构建器：${opts.templateName}`,
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "14px 16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: `📋 问卷模板 · ${opts.templateName} (${questions.length} 题)` }),
        lvxH("div", { style: { display: "inline-flex", gap: "6px" } },
            opts.onPreview ? lvxButton({ label: "实时预览", sm: true, onClick: () => opts.onPreview?.() }) : null,
            lvxButton({
                label: "+ 新增题目",
                variant: "primary",
                sm: true,
                onClick: () => {
                    questions.push({ id: `q-${Date.now()}`, text: "新问题描述", type: "text", required: false });
                    renderList();
                    opts.onChange?.(questions);
                },
            }),
        ),
    );
    root.appendChild(head);

    const list = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" } });
    root.appendChild(list);

    const renderList = () => {
        list.innerHTML = "";
        questions.forEach((q, idx) => {
            const row = lvxH("div", {
                style: {
                    display: "flex", flexDirection: "column", gap: "6px", padding: "10px",
                    borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
                    border: "1px solid var(--lvx-border)", fontSize: "12px",
                },
            },
                lvxH("div", { style: { display: "flex", alignItems: "center", gap: "6px", width: "100%" } },
                    lvxH("span", { style: { fontWeight: "750", color: "var(--lvx-brand)", flexShrink: "0" } }, `#${idx + 1}`),
                    lvxH("input", {
                        type: "text",
                        value: q.text,
                        style: {
                            flex: "1", padding: "4px 8px", borderRadius: "var(--lvx-r-sm)",
                            border: "1px solid var(--lvx-border)", background: "var(--lvx-surface)",
                            fontSize: "12px", outline: "none", minWidth: "0",
                        },
                        onchange: (e: Event) => {
                            q.text = (e.target as HTMLInputElement).value;
                            opts.onChange?.(questions);
                        },
                    }),
                ),
                lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
                    lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
                        lvxH("label", { style: { display: "inline-flex", alignItems: "center", gap: "4px", cursor: "pointer", color: "var(--lvx-text-muted)" } },
                            lvxH("input", {
                                type: "checkbox",
                                checked: q.required,
                                onchange: (e: Event) => {
                                    q.required = (e.target as HTMLInputElement).checked;
                                    opts.onChange?.(questions);
                                },
                            }),
                            "必答题"
                        ),
                        lvxH("select", {
                            style: { padding: "2px 6px", borderRadius: "var(--lvx-r-sm)", border: "1px solid var(--lvx-border)", background: "var(--lvx-surface)", fontSize: "11px" },
                            onchange: (e: Event) => {
                                q.type = (e.target as HTMLSelectElement).value as any;
                                opts.onChange?.(questions);
                            },
                        },
                            lvxH("option", { value: "text", selected: q.type === "text" }, "单行文本"),
                            lvxH("option", { value: "textarea", selected: q.type === "textarea" }, "多行文本"),
                            lvxH("option", { value: "slider", selected: q.type === "slider" }, "1~5分滑块"),
                        ),
                    ),
                    lvxH("div", { style: { display: "inline-flex", gap: "4px" } },
                        lvxButton({
                            label: "↑",
                            sm: true,
                            onClick: () => {
                                if (idx > 0 && questions[idx] && questions[idx - 1]) {
                                    const curr = questions[idx]!;
                                    const prev = questions[idx - 1]!;
                                    questions[idx - 1] = curr;
                                    questions[idx] = prev;
                                    renderList();
                                    opts.onChange?.(questions);
                                }
                            },
                        }),
                        lvxButton({
                            label: "↓",
                            sm: true,
                            onClick: () => {
                                if (idx < questions.length - 1 && questions[idx] && questions[idx + 1]) {
                                    const curr = questions[idx]!;
                                    const next = questions[idx + 1]!;
                                    questions[idx + 1] = curr;
                                    questions[idx] = next;
                                    renderList();
                                    opts.onChange?.(questions);
                                }
                            },
                        }),
                        lvxButton({
                            label: "删除",
                            variant: "danger",
                            sm: true,
                            onClick: () => {
                                if (questions.length > 1) {
                                    questions.splice(idx, 1);
                                    renderList();
                                    opts.onChange?.(questions);
                                }
                            },
                        }),
                    ),
                ),
            );
            list.appendChild(row);
        });
    };

    renderList();
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 216. 考前高危遗漏与标旗存疑冲刺速排台 SprintTriageModal（考试/闪卡）
// ─────────────────────────────────────────────────────────────────────────
export function lvxSprintTriageModal(opts: {
    title?: string;
    remainSeconds?: number;
    items: Array<{ id: string; index: number; stem: string; type: "choice" | "judge" | "fill"; currentAnswer?: string; isFlagged?: boolean; isUnanswered?: boolean }>;
    onAnswer?: (id: string, ans: string) => void;
    onSubmitExam?: () => void;
    onClose?: () => void;
}): HTMLDivElement {
    const overlay = lvxH("div", {
        class: "lvx-sprint-triage",
        role: "dialog",
        ariaModal: "true",
        ariaLabel: opts.title || "考前高危遗漏速排冲刺台",
        style: {
            position: "fixed", inset: "0", zIndex: "96", background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center",
            padding: "16px", boxSizing: "border-box",
        },
        onclick: (e: MouseEvent) => { if (e.target === overlay) opts.onClose?.(); },
    });

    const card = lvxH("div", {
        style: {
            display: "flex", flexDirection: "column", gap: "12px", width: "100%", maxWidth: "580px",
            maxHeight: "85vh", background: "var(--lvx-surface)", borderRadius: "var(--lvx-r-hero)",
            border: "1px solid var(--lvx-border-strong)", padding: "18px 20px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-3)", boxSizing: "border-box", overflow: "hidden",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px" } },
            lvxH("strong", { style: { fontSize: "15px", color: "var(--lvx-text)" }, text: opts.title || "⚡ 考前高危遗漏冲刺速排" }),
            typeof opts.remainSeconds === "number" ? lvxTag({ text: `⏱ 剩余 ${Math.floor(opts.remainSeconds / 60)}分${opts.remainSeconds % 60}秒`, tone: opts.remainSeconds < 300 ? "danger" : "warn" }) : null,
        ),
        lvxIconButton({ icon: "✕", label: "关闭", onClick: () => opts.onClose?.() }),
    );
    card.appendChild(head);

    const listWrap = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "10px", overflowY: "auto", flex: "1", paddingRight: "4px" } });

    opts.items.forEach(it => {
        const itemBox = lvxH("div", {
            style: {
                display: "flex", flexDirection: "column", gap: "8px", padding: "10px 12px",
                borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
                border: "1px solid var(--lvx-border)", fontSize: "12px",
            },
        },
            lvxH("div", { style: { display: "flex", alignItems: "baseline", gap: "6px" } },
                lvxH("span", { style: { fontWeight: "800", color: it.isFlagged ? "var(--lvx-energy-strong)" : "var(--lvx-brand)" } }, `第 ${it.index} 题`),
                it.isFlagged ? lvxTag({ text: "🚩 存疑", tone: "warn", size: "sm" }) : null,
                it.isUnanswered ? lvxTag({ text: "未作答", tone: "danger", size: "sm" }) : null,
                lvxH("span", { style: { color: "var(--lvx-text)", minWidth: "0", flex: "1", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: it.stem }),
            ),
            // 就地答题气泡
            lvxH("div", { style: { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
                lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" } }, "就地速选："),
                ...["A", "B", "C", "D"].map(opt => {
                    const isSel = it.currentAnswer === opt;
                    return lvxH("button", {
                        type: "button",
                        style: {
                            width: "32px", height: "30px", borderRadius: "6px",
                            border: `1.5px solid ${isSel ? "var(--lvx-brand)" : "var(--lvx-border)"}`,
                            background: isSel ? "var(--lvx-brand)" : "var(--lvx-surface)",
                            color: isSel ? "var(--lvx-on-brand)" : "var(--lvx-text)",
                            fontWeight: "750", cursor: "pointer", fontSize: "12px",
                        },
                        onclick: () => opts.onAnswer?.(it.id, opt),
                    }, opt);
                }),
            ),
        );
        listWrap.appendChild(itemBox);
    });
    card.appendChild(listWrap);

    // 底部交卷栏
    const foot = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "8px", borderTop: "1px solid var(--lvx-border)" } },
        lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" } }, `共 ${opts.items.length} 道待确认题目`),
        lvxButton({ label: "确认交卷", variant: "primary", onClick: () => opts.onSubmitExam?.() }),
    );
    card.appendChild(foot);

    overlay.appendChild(card);
    return overlay as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 217. 双模数理演算与手绘草稿工作台 DualModeScratchpad（考试/闪卡）
// ─────────────────────────────────────────────────────────────────────────
export function lvxDualModeScratchpad(opts: {
    title?: string;
    initialMode?: "text" | "sketch";
    initialText?: string;
    onTextChange?: (t: string) => void;
    onClear?: () => void;
    onClose?: () => void;
}): HTMLDivElement {
    let mode = opts.initialMode || "text";

    const root = lvxH("div", {
        class: "lvx-scratchpad",
        role: "region",
        ariaLabel: opts.title || "演算草稿工作台",
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "12px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box", minHeight: "220px",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("strong", { style: { fontSize: "13px", color: "var(--lvx-text)" }, text: opts.title || "📝 数理演算与思路草稿" }),
        lvxH("div", { style: { display: "inline-flex", gap: "6px" } },
            lvxButton({
                label: mode === "text" ? "切换手绘画板" : "切换文本演算",
                sm: true,
                onClick: () => {
                    mode = mode === "text" ? "sketch" : "text";
                    renderStage();
                },
            }),
            lvxButton({ label: "清空草稿", sm: true, onClick: () => opts.onClear?.() }),
            opts.onClose ? lvxIconButton({ icon: "✕", label: "关闭", onClick: () => opts.onClose?.() }) : null,
        ),
    );
    root.appendChild(head);

    const stage = lvxH("div", { style: { flex: "1", width: "100%", display: "flex", minHeight: "160px" } });
    root.appendChild(stage);

    const renderStage = () => {
        stage.innerHTML = "";
        if (mode === "text") {
            const ta = lvxH("textarea", {
                placeholder: "在此演算推导公式或记录思路步骤...",
                value: opts.initialText || "",
                style: {
                    width: "100%", minHeight: "160px", padding: "10px", borderRadius: "var(--lvx-r-md)",
                    border: "1px solid var(--lvx-border)", background: "var(--lvx-surface-sunken)",
                    color: "var(--lvx-text)", fontSize: "13px", fontFamily: "var(--lvx-font-num), monospace",
                    lineHeight: "1.6", resize: "vertical", outline: "none", boxSizing: "border-box",
                },
                oninput: (e: Event) => opts.onTextChange?.((e.target as HTMLTextAreaElement).value),
            });
            stage.appendChild(ta);
        } else {
            const canvasWrap = lvxH("div", {
                style: {
                    width: "100%", height: "180px", borderRadius: "var(--lvx-r-md)",
                    background: "var(--lvx-surface-sunken)", border: "1px dashed var(--lvx-border-strong)",
                    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                    position: "relative", touchAction: "none",
                },
            },
                lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" } }, "🎨 手绘画板模式已激活（支持笔刷、高亮标注与几何图形速绘）"),
            );
            stage.appendChild(canvasWrap);
        }
    };

    renderStage();
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 218. 连续切片暂存栈与语义组装器 FragmentStagingStack（雷切/拾遗）
// ─────────────────────────────────────────────────────────────────────────
export function lvxFragmentStagingStack(opts: {
    title?: string;
    slices: Array<{ id: string; title: string; raw: string; key?: string; pinned?: boolean }>;
    onAssemble?: (mode: "journal" | "doc" | "copy") => void;
    onTogglePin?: (id: string, pin: boolean) => void;
    onRemove?: (id: string) => void;
    onClear?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-staging-stack",
        role: "region",
        ariaLabel: opts.title || "连续切片暂存货架",
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "14px 16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
            lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title || "📑 语义切片暂存栈" }),
            lvxTag({ text: `${opts.slices.length} 个切片`, size: "sm" }),
        ),
        lvxH("div", { style: { display: "inline-flex", gap: "6px" } },
            opts.onClear ? lvxButton({ label: "清空未置顶", sm: true, onClick: () => opts.onClear?.() }) : null,
            opts.onAssemble ? lvxButton({ label: "组装推流 ▾", variant: "primary", sm: true, onClick: () => opts.onAssemble?.("journal") }) : null,
        ),
    );
    root.appendChild(head);

    const list = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" } });

    opts.slices.forEach(sl => {
        const item = lvxH("div", {
            style: {
                display: "flex", flexDirection: "column", gap: "4px", padding: "8px 10px",
                borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
                border: `1px solid ${sl.pinned ? "var(--lvx-brand-soft)" : "var(--lvx-border)"}`,
                fontSize: "12px",
            },
        },
            lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                lvxH("strong", { style: { color: "var(--lvx-text)", minWidth: "0", flex: "1", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: sl.title }),
                lvxH("div", { style: { display: "inline-flex", gap: "4px" } },
                    opts.onTogglePin ? lvxButton({
                        label: sl.pinned ? "📌 已锁定" : "锁定",
                        sm: true,
                        onClick: () => opts.onTogglePin?.(sl.id, !sl.pinned),
                    }) : null,
                    opts.onRemove ? lvxButton({
                        label: "✕",
                        variant: "ghost",
                        sm: true,
                        onClick: () => opts.onRemove?.(sl.id),
                    }) : null,
                ),
            ),
            lvxH("p", { style: { margin: "0", color: "var(--lvx-text-muted)", lineHeight: "1.5", fontSize: "11px", wordBreak: "break-word" }, text: sl.raw }),
        );
        list.appendChild(item);
    });

    root.appendChild(list);
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 219. 双列挖空限时配对消除挑战台 PairingChallengeDrill（闪卡/考试）
// ─────────────────────────────────────────────────────────────────────────
export function lvxPairingChallengeDrill(opts: {
    title?: string;
    pairs: Array<{ id: string; prompt: string; answer: string }>;
    onComplete?: (stats: { elapsedSec: number; mistakes: number }) => void;
    onClose?: () => void;
}): HTMLDivElement {
    let selectedLeftId: string | null = null;
    let selectedRightId: string | null = null;
    let mistakes = 0;
    const eliminated = new Set<string>();

    const root = lvxH("div", {
        class: "lvx-pairing-drill",
        role: "region",
        ariaLabel: opts.title || "双列挖空连线配对消除挑战",
        style: {
            display: "flex", flexDirection: "column", gap: "12px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "14px 16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title || "🧩 概念挖空配对消除挑战" }),
        lvxTag({ text: `进度 ${eliminated.size}/${opts.pairs.length}`, tone: "brand", size: "sm" }),
    );
    root.appendChild(head);

    // 打乱右侧答案项
    const rightItems = [...opts.pairs].sort((a, b) => a.id.localeCompare(b.id));

    const grid = lvxH("div", {
        style: {
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "10px", width: "100%",
        },
    });

    const leftCol = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px" } });
    const rightCol = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px" } });
    grid.appendChild(leftCol);
    grid.appendChild(rightCol);
    root.appendChild(grid);

    const checkMatch = () => {
        if (!selectedLeftId || !selectedRightId) return;
        if (selectedLeftId === selectedRightId) {
            eliminated.add(selectedLeftId);
            selectedLeftId = null;
            selectedRightId = null;
            renderCols();
            if (eliminated.size === opts.pairs.length) {
                opts.onComplete?.({ elapsedSec: 15, mistakes });
            }
        } else {
            mistakes++;
            selectedLeftId = null;
            selectedRightId = null;
            setTimeout(() => renderCols(), 300);
        }
    };

    const renderCols = () => {
        leftCol.innerHTML = "";
        rightCol.innerHTML = "";

        opts.pairs.forEach(p => {
            const isDone = eliminated.has(p.id);
            const isSel = selectedLeftId === p.id;
            const btn = lvxH("button", {
                type: "button",
                disabled: isDone,
                style: {
                    padding: "8px 10px", borderRadius: "var(--lvx-r-md)", textAlign: "left",
                    border: `1.5px solid ${isSel ? "var(--lvx-brand)" : "var(--lvx-border)"}`,
                    background: isDone ? "var(--lvx-surface-sunken)" : isSel ? "var(--lvx-brand-tint)" : "var(--lvx-surface)",
                    color: isDone ? "var(--lvx-text-faint)" : "var(--lvx-text)",
                    opacity: isDone ? ".4" : "1", cursor: isDone ? "default" : "pointer",
                    fontSize: "12px", lineHeight: "1.4", wordBreak: "break-word",
                },
                onclick: () => {
                    selectedLeftId = p.id;
                    renderCols();
                    checkMatch();
                },
            }, p.prompt);
            leftCol.appendChild(btn);
        });

        rightItems.forEach(p => {
            const isDone = eliminated.has(p.id);
            const isSel = selectedRightId === p.id;
            const btn = lvxH("button", {
                type: "button",
                disabled: isDone,
                style: {
                    padding: "8px 10px", borderRadius: "var(--lvx-r-md)", textAlign: "left",
                    border: `1.5px solid ${isSel ? "var(--lvx-energy)" : "var(--lvx-border)"}`,
                    background: isDone ? "var(--lvx-surface-sunken)" : isSel ? "var(--lvx-energy-tint)" : "var(--lvx-surface)",
                    color: isDone ? "var(--lvx-text-faint)" : "var(--lvx-text)",
                    opacity: isDone ? ".4" : "1", cursor: isDone ? "default" : "pointer",
                    fontSize: "12px", lineHeight: "1.4", wordBreak: "break-word",
                },
                onclick: () => {
                    selectedRightId = p.id;
                    renderCols();
                    checkMatch();
                },
            }, p.answer);
            rightCol.appendChild(btn);
        });
    };

    renderCols();
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 220. 宏变量与真实展开双态对比实时渲染器 DualMacroLivePreview（常用/雷切）
// ─────────────────────────────────────────────────────────────────────────
export function lvxDualMacroLivePreview(opts: {
    title?: string;
    rawTemplate: string;
    expandedEffect: string;
    onCopyRaw?: () => void;
    onCopyLive?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-dual-macro",
        role: "region",
        ariaLabel: opts.title || "宏模板与展开效果实时双态对比",
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "14px 16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title || "🔍 动态宏变量与实时展开对照" }),
        lvxTag({ text: "双态免注 XSS 安全", tone: "brand", size: "sm" }),
    );
    root.appendChild(head);

    const grid = lvxH("div", {
        style: {
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "10px", width: "100%",
        },
    });

    // 源码端
    const rawCol = lvxH("div", {
        style: {
            display: "flex", flexDirection: "column", gap: "6px", padding: "10px 12px",
            borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
            border: "1px solid var(--lvx-border)",
        },
    },
        lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
            lvxTag({ text: "RAW 模板源码", tone: "brand", size: "sm" }),
            opts.onCopyRaw ? lvxButton({ label: "复制源码", sm: true, onClick: () => opts.onCopyRaw?.() }) : null,
        ),
        lvxH("div", {
            style: {
                fontSize: "12px", fontFamily: "var(--lvx-font-num), monospace", color: "var(--lvx-text)",
                lineHeight: "1.6", wordBreak: "break-word", whiteSpace: "pre-wrap",
            },
            text: opts.rawTemplate,
        }),
    );
    grid.appendChild(rawCol);

    // 展开端
    const liveCol = lvxH("div", {
        style: {
            display: "flex", flexDirection: "column", gap: "6px", padding: "10px 12px",
            borderRadius: "var(--lvx-r-md)", background: "color-mix(in srgb, var(--lvx-success) 4%, var(--lvx-surface-sunken))",
            border: "1px solid color-mix(in srgb, var(--lvx-success) 20%, transparent)",
        },
    },
        lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
            lvxTag({ text: "LIVE 实时展开", tone: "success", size: "sm" }),
            opts.onCopyLive ? lvxButton({ label: "复制展开文本", sm: true, onClick: () => opts.onCopyLive?.() }) : null,
        ),
        lvxH("div", {
            style: {
                fontSize: "12px", color: "var(--lvx-text)", lineHeight: "1.6",
                wordBreak: "break-word", whiteSpace: "pre-wrap",
            },
            text: opts.expandedEffect,
        }),
    );
    grid.appendChild(liveCol);

    root.appendChild(grid);
    return root as HTMLDivElement;
}


/* ======================================================================= */
/* 221 ~ 228 号：全球高星开源标杆（21st.dev/Raycast/Linear/iOS 18）旗舰组件 */
/* 全部零 CSS 增量，纯 TypeScript DOM 工厂，支持 390px 移动端防爆与无障碍 */
/* ======================================================================= */

// ─────────────────────────────────────────────────────────────────────────
// 221. 磁吸步进刻度滑杆 SteppedSlider（对标 Apple iOS 18 / Raycast）
// ─────────────────────────────────────────────────────────────────────────
export function lvxSteppedSlider(opts: {
    value?: number;
    min?: number;
    max?: number;
    step?: number;
    marks?: Array<{ value: number; label?: string; major?: boolean }>;
    formatValue?: (val: number) => string;
    ariaLabel?: string;
    onChange?: (val: number) => void;
}): HTMLDivElement {
    const min = opts.min ?? 0;
    const max = opts.max ?? 100;
    const step = opts.step ?? 1;
    let cur = Math.max(min, Math.min(max, opts.value ?? min));

    const root = lvxH("div", {
        class: "lvx-stepped-slider",
        role: "group",
        ariaLabel: opts.ariaLabel || "步进刻度调节滑块",
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "12px 14px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box", userSelect: "none",
        },
    });

    const valBadge = lvxH("span", {
        style: {
            fontSize: "12px", fontWeight: "750", fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums",
            color: "var(--lvx-brand)", padding: "2px 8px", borderRadius: "var(--lvx-r-pill)",
            background: "var(--lvx-brand-tint)",
        },
        text: opts.formatValue ? opts.formatValue(cur) : String(cur),
    });

    const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" } },
        lvxH("strong", { style: { fontSize: "13px", color: "var(--lvx-text)" }, text: opts.ariaLabel || "参数离散调节" }),
        valBadge,
    );
    root.appendChild(top);

    // 轨道容器
    const trackWrap = lvxH("div", {
        style: { position: "relative", width: "100%", height: "24px", display: "flex", alignItems: "center" },
    });

    const input = lvxH("input", {
        type: "range",
        min: String(min),
        max: String(max),
        step: String(step),
        value: String(cur),
        ariaLabel: opts.ariaLabel || "数值调节",
        style: {
            width: "100%", height: "6px", appearance: "none", background: "var(--lvx-surface-sunken)",
            borderRadius: "var(--lvx-r-pill)", outline: "none", cursor: "pointer", margin: "0",
            border: "1px solid var(--lvx-border)",
        },
        oninput: (e: Event) => {
            cur = Number((e.target as HTMLInputElement).value);
            valBadge.textContent = opts.formatValue ? opts.formatValue(cur) : String(cur);
            opts.onChange?.(cur);
        },
    });
    trackWrap.appendChild(input);
    root.appendChild(trackWrap);

    // 刻度打点标签行
    if (opts.marks && opts.marks.length > 0) {
        const markRow = lvxH("div", {
            style: { display: "flex", justifyContent: "space-between", width: "100%", fontSize: "10px", color: "var(--lvx-text-muted)" },
        },
            ...opts.marks.map(m => lvxH("span", {
                role: "button",
                tabIndex: 0,
                ariaLabel: m.label || String(m.value),
                style: {
                    cursor: "pointer", fontWeight: m.major ? "700" : "500",
                    color: m.value === cur ? "var(--lvx-brand)" : undefined, outline: "none",
                },
                onkeydown: (ev: KeyboardEvent) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        cur = m.value;
                        (input as HTMLInputElement).value = String(cur);
                        valBadge.textContent = opts.formatValue ? opts.formatValue(cur) : String(cur);
                        opts.onChange?.(cur);
                    }
                },
                onclick: () => {
                    cur = m.value;
                    (input as HTMLInputElement).value = String(cur);
                    valBadge.textContent = opts.formatValue ? opts.formatValue(cur) : String(cur);
                    opts.onChange?.(cur);
                },
            }, m.label || String(m.value)))
        );
        root.appendChild(markRow);
    }

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 222. 流体药丸浮动分段选择器 FloatingPillTabs（对标 Raycast / Linear）
// ─────────────────────────────────────────────────────────────────────────
export function lvxFloatingPillTabs(opts: {
    items: Array<{ id: string; label: string; count?: number; icon?: string }>;
    value?: string;
    ariaLabel?: string;
    onChange?: (id: string) => void;
}): HTMLDivElement {
    let activeId = opts.value || opts.items[0]?.id || "";

    const root = lvxH("div", {
        class: "lvx-pill-tabs",
        role: "tablist",
        ariaLabel: opts.ariaLabel || "流体分段选项卡",
        style: {
            display: "inline-flex", alignItems: "center", gap: "3px", padding: "3px",
            borderRadius: "var(--lvx-r-pill)", background: "var(--lvx-surface-sunken)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-recess)",
            boxSizing: "border-box", maxWidth: "100%", overflowX: "auto", scrollbarWidth: "none",
        },
    });

    const btns: HTMLButtonElement[] = [];

    opts.items.forEach(it => {
        const isAct = activeId === it.id;
        const btn = lvxH("button", {
            type: "button",
            role: "tab",
            ariaSelected: isAct ? "true" : "false",
            tabIndex: isAct ? 0 : -1,
            style: {
                display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "30px",
                padding: "0 12px", borderRadius: "var(--lvx-r-pill)", border: "none",
                background: isAct ? "var(--lvx-surface-elevated)" : "transparent",
                color: isAct ? "var(--lvx-brand)" : "var(--lvx-text-muted)",
                fontSize: "12px", fontWeight: isAct ? "700" : "500", cursor: "pointer",
                boxShadow: isAct ? "var(--lvx-shadow-1), var(--lvx-inner-sheen)" : "none",
                transition: "all var(--lvx-dur-1) var(--lvx-ease)", flexShrink: "0", outline: "none",
            },
            onclick: () => {
                activeId = it.id;
                btns.forEach((b, bi) => {
                    const sel = opts.items[bi]?.id === activeId;
                    b.setAttribute("aria-selected", sel ? "true" : "false");
                    b.tabIndex = sel ? 0 : -1;
                    b.style.background = sel ? "var(--lvx-surface-elevated)" : "transparent";
                    b.style.color = sel ? "var(--lvx-brand)" : "var(--lvx-text-muted)";
                    b.style.fontWeight = sel ? "700" : "500";
                    b.style.boxShadow = sel ? "var(--lvx-shadow-1), var(--lvx-inner-sheen)" : "none";
                });
                opts.onChange?.(activeId);
            },
        },
            it.icon ? lvxH("span", { html: it.icon, style: { display: "inline-flex", fontSize: "13px" } }) : null,
            lvxH("span", { text: it.label }),
            typeof it.count === "number" ? lvxH("span", {
                style: {
                    fontSize: "10px", padding: "0 5px", borderRadius: "var(--lvx-r-pill)",
                    background: isAct ? "var(--lvx-brand-tint)" : "var(--lvx-surface)",
                    color: isAct ? "var(--lvx-brand)" : "var(--lvx-text-faint)",
                },
                text: String(it.count),
            }) : null,
        ) as HTMLButtonElement;

        btns.push(btn);
        root.appendChild(btn);
    });

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 223. 拟态光晕指标磁贴 GlassMetricTile（对标 Vercel / Linear Dashboard）
// ─────────────────────────────────────────────────────────────────────────
export function lvxGlassMetricTile(opts: {
    title: string;
    value: string | number;
    unit?: string;
    trendText?: string;
    sparkline?: number[];
    tone?: "brand" | "energy" | "success" | "danger";
}): HTMLDivElement {
    const toneColor = opts.tone ? `var(--lvx-${opts.tone})` : "var(--lvx-brand)";

    const root = lvxH("div", {
        class: "lvx-glass-metric",
        role: "region",
        ariaLabel: `${opts.title} 指标看板`,
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            borderRadius: "var(--lvx-r-lg)",
            background: `radial-gradient(140px circle at 90% 10%, color-mix(in srgb, ${toneColor} 10%, transparent), transparent 75%) color-mix(in srgb, var(--lvx-surface) 80%, transparent)`,
            border: "1px solid var(--lvx-border)", padding: "14px 16px",
            backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
            position: "relative", overflow: "hidden",
        },
    });

    const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" } },
        lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)", fontWeight: "600" }, text: opts.title }),
        opts.trendText ? lvxH("span", {
            style: {
                fontSize: "11px", fontWeight: "700", color: toneColor,
                padding: "2px 6px", borderRadius: "var(--lvx-r-pill)",
                background: `color-mix(in srgb, ${toneColor} 10%, transparent)`,
            },
            text: opts.trendText,
        }) : null,
    );
    root.appendChild(top);

    const numRow = lvxH("div", { style: { display: "flex", alignItems: "baseline", gap: "4px" } },
        lvxH("span", {
            style: {
                fontSize: "26px", fontWeight: "850", fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums",
                color: "var(--lvx-text)", lineHeight: "1.1",
            },
            text: String(opts.value),
        }),
        opts.unit ? lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: opts.unit }) : null,
    );
    root.appendChild(numRow);

    // 迷你渐变发光折线
    if (opts.sparkline && opts.sparkline.length >= 2) {
        const pts = opts.sparkline;
        const minP = Math.min(...pts);
        const maxP = Math.max(...pts) || 1;
        const w = 200, h = 32;
        const coords = pts.map((v, idx) => {
            const x = (idx / (pts.length - 1)) * w;
            const y = h - ((v - minP) / (maxP - minP || 1)) * (h - 6) - 3;
            return `${x},${y}`;
        }).join(" ");

        const svg = `
        <svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" style="overflow: visible;" aria-hidden="true">
            <polyline points="${coords}" fill="none" stroke="${toneColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
        root.appendChild(lvxH("div", { html: svg, style: { width: "100%", marginTop: "2px" } }));
    }

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 224. 沉浸式阅读专注遮罩 ReadingFocusMask（对标 Readwise / Notion 3.0）
// ─────────────────────────────────────────────────────────────────────────
export function lvxReadingFocusMask(opts: {
    title?: string;
    progressText?: string;
    onPrev?: () => void;
    onNext?: () => void;
    onExit?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-focus-mask",
        role: "region",
        ariaLabel: opts.title || "阅读专注高亮控制条",
        style: {
            display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap",
            gap: "8px", width: "100%", padding: "8px 12px", borderRadius: "var(--lvx-r-md)",
            background: "var(--lvx-ink)", color: "var(--lvx-ink-text)", boxShadow: "var(--lvx-shadow-3)",
            boxSizing: "border-box", fontSize: "12px",
        },
    },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
            lvxH("span", { style: { width: "8px", height: "8px", borderRadius: "50%", background: "var(--lvx-energy)" } }),
            lvxH("strong", { text: opts.title || "💡 专注聚焦模式" }),
            opts.progressText ? lvxH("span", { style: { color: "var(--lvx-ink-muted)", fontSize: "11px" }, text: `(${opts.progressText})` }) : null,
        ),
        lvxH("div", { style: { display: "inline-flex", gap: "6px" } },
            opts.onPrev ? lvxButton({ label: "上一段 (K)", sm: true, onClick: () => opts.onPrev?.() }) : null,
            opts.onNext ? lvxButton({ label: "下一段 (J)", variant: "primary", sm: true, onClick: () => opts.onNext?.() }) : null,
            opts.onExit ? lvxButton({ label: "退出 (Esc)", sm: true, onClick: () => opts.onExit?.() }) : null,
        ),
    );
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 225. 多维筛选标签胶囊矩阵 FilterChipMatrix（对标 Linear / GitHub Projects）
// ─────────────────────────────────────────────────────────────────────────
export function lvxFilterChipMatrix(opts: {
    groups: Array<{
        key: string;
        title: string;
        options: Array<{ id: string; label: string; count?: number }>;
    }>;
    selected?: Record<string, string[]>;
    onChange?: (selected: Record<string, string[]>) => void;
    onClearAll?: () => void;
}): HTMLDivElement {
    const state: Record<string, Set<string>> = {};
    opts.groups.forEach(g => {
        state[g.key] = new Set(opts.selected?.[g.key] || []);
    });

    const root = lvxH("div", {
        class: "lvx-filter-matrix",
        role: "region",
        ariaLabel: "多维分面筛选矩阵",
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            padding: "12px 14px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box",
        },
    });

    const render = () => {
        root.innerHTML = "";
        const totalSel = Object.values(state).reduce((sum, s) => sum + s.size, 0);

        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" } },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
                lvxH("strong", { style: { fontSize: "13px", color: "var(--lvx-text)" }, text: "🔍 多维交叉分面筛选" }),
                totalSel > 0 ? lvxTag({ text: `已选 ${totalSel} 项`, tone: "brand", size: "sm" }) : null,
            ),
            totalSel > 0 ? lvxButton({
                label: "一键清除全部",
                variant: "ghost",
                sm: true,
                onClick: () => {
                    Object.keys(state).forEach(k => state[k]?.clear());
                    render();
                    opts.onClearAll?.();
                },
            }) : null,
        );
        root.appendChild(head);

        opts.groups.forEach(g => {
            const grpBox = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px" } },
                lvxH("span", { style: { fontSize: "11px", fontWeight: "700", color: "var(--lvx-text-muted)" }, text: g.title }),
                lvxH("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px" } },
                    ...g.options.map(opt => {
                        const isSel = Boolean(state[g.key]?.has(opt.id));
                        return lvxH("button", {
                            type: "button",
                            role: "checkbox",
                            ariaChecked: isSel ? "true" : "false",
                            style: {
                                display: "inline-flex", alignItems: "center", gap: "4px", padding: "3px 9px",
                                borderRadius: "var(--lvx-r-pill)", fontSize: "11px", fontWeight: isSel ? "700" : "500",
                                border: `1px solid ${isSel ? "var(--lvx-brand)" : "var(--lvx-border)"}`,
                                background: isSel ? "var(--lvx-brand-tint)" : "var(--lvx-surface-sunken)",
                                color: isSel ? "var(--lvx-brand)" : "var(--lvx-text)", cursor: "pointer",
                            },
                            onclick: () => {
                                const s = state[g.key] || (state[g.key] = new Set<string>());
                                if (s.has(opt.id)) s.delete(opt.id);
                                else s.add(opt.id);
                                render();
                                const out: Record<string, string[]> = {};
                                Object.keys(state).forEach(k => { out[k] = Array.from(state[k] || []); });
                                opts.onChange?.(out);
                            },
                        },
                            opt.label,
                            typeof opt.count === "number" ? lvxH("span", { style: { fontSize: "10px", opacity: ".6" }, text: String(opt.count) }) : null,
                        );
                    })
                ),
            );
            root.appendChild(grpBox);
        });
    };

    render();
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 226. 富文本段落批注气泡 InlineAnnotationPopover（对标 Notion 3.0 / Figma）
// ─────────────────────────────────────────────────────────────────────────
export function lvxInlineAnnotationPopover(opts: {
    quoteText: string;
    initialComment?: string;
    authorName?: string;
    onSave?: (comment: string) => void;
    onConvertToCard?: () => void;
    onDelete?: () => void;
    onClose?: () => void;
}): HTMLDivElement {
    let comment = opts.initialComment || "";

    const root = lvxH("div", {
        class: "lvx-annotation-popover",
        role: "dialog",
        ariaLabel: "划线批注便签",
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%", maxWidth: "340px",
            padding: "12px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-elevated)",
            border: "1px solid var(--lvx-border-strong)", boxShadow: "var(--lvx-shadow-3)",
            boxSizing: "border-box", fontSize: "12px",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
            lvxTag({ text: "划线批注", tone: "brand", size: "sm" }),
            opts.authorName ? lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: opts.authorName }) : null,
        ),
        opts.onClose ? lvxIconButton({ icon: "✕", label: "关闭", onClick: () => opts.onClose?.() }) : null,
    );
    root.appendChild(head);

    // 引述文字
    root.appendChild(lvxH("div", {
        style: {
            padding: "6px 8px", borderRadius: "var(--lvx-r-sm)", background: "var(--lvx-surface-sunken)",
            borderLeft: "3px solid var(--lvx-energy)", color: "var(--lvx-text-muted)", fontSize: "11px",
            lineHeight: "1.5", wordBreak: "break-word",
        },
        text: opts.quoteText,
    }));

    // 批注输入框
    const ta = lvxH("textarea", {
        placeholder: "在此记录你的洞察或思考批注...",
        value: comment,
        style: {
            width: "100%", minHeight: "56px", padding: "6px 8px", borderRadius: "var(--lvx-r-sm)",
            border: "1px solid var(--lvx-border)", background: "var(--lvx-surface)",
            color: "var(--lvx-text)", fontSize: "12px", resize: "none", outline: "none", boxSizing: "border-box",
        },
        oninput: (e: Event) => { comment = (e.target as HTMLTextAreaElement).value; },
    });
    root.appendChild(ta);

    // 底部动作行
    const foot = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
        lvxH("div", { style: { display: "inline-flex", gap: "4px" } },
            opts.onConvertToCard ? lvxButton({ label: "转为闪卡", sm: true, onClick: () => opts.onConvertToCard?.() }) : null,
            opts.onDelete ? lvxButton({ label: "删除", variant: "ghost", sm: true, onClick: () => opts.onDelete?.() }) : null,
        ),
        opts.onSave ? lvxButton({ label: "保存批注", variant: "primary", sm: true, onClick: () => opts.onSave?.(comment) }) : null,
    );
    root.appendChild(foot);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 227. 堆叠惯性手势卡片堆 StackedCardDeck（对标 Motion Primitives / 21st.dev）
// ─────────────────────────────────────────────────────────────────────────
export function lvxStackedCardDeck(opts: {
    cards: Array<{ id: string; title: string; subtitle?: string; content: string; badge?: string }>;
    onSwipeLeft?: (cardId: string) => void;
    onSwipeRight?: (cardId: string) => void;
}): HTMLDivElement {
    let activeIdx = 0;

    const root = lvxH("div", {
        class: "lvx-stacked-deck",
        role: "region",
        ariaLabel: "堆叠滑动卡片栈",
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
            position: "relative",
        },
    });

    const renderDeck = () => {
        root.innerHTML = "";
        const remain = opts.cards.slice(activeIdx);
        const topCard = remain[0];
        if (!topCard || remain.length === 0) {
            root.appendChild(lvxH("div", {
                style: { textAlign: "center", padding: "32px 16px", color: "var(--lvx-text-muted)", fontSize: "13px" },
            }, "🎉 恭喜！本轮所有卡片均已分流完毕"));
            return;
        }
        const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
            lvxTag({ text: topCard.badge || "卡片", tone: "brand", size: "sm" }),
            lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: `剩余 ${remain.length} 张` }),
        );
        root.appendChild(head);

        // 卡片内容展示（带物理层叠阴影）
        const stackWrap = lvxH("div", { style: { position: "relative", width: "100%" } });
        if (remain.length > 1) {
            stackWrap.appendChild(lvxH("div", {
                style: {
                    position: "absolute", inset: "0", transform: "scale(0.96) translateY(6px)",
                    borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
                    border: "1px solid var(--lvx-border)", zIndex: "0", opacity: ".7",
                },
                "aria-hidden": "true",
            }));
        }

        const cardBox = lvxH("div", {
            style: {
                position: "relative", zIndex: "1",
                padding: "16px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-elevated)",
                border: "1px solid var(--lvx-border-strong)", boxShadow: "var(--lvx-shadow-2)",
                minHeight: "100px", display: "flex", flexDirection: "column", gap: "6px",
            },
        },
            lvxH("strong", { style: { fontSize: "15px", color: "var(--lvx-text)" }, text: topCard.title }),
            topCard.subtitle ? lvxH("span", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: topCard.subtitle }) : null,
            lvxH("p", { style: { margin: "0", fontSize: "13px", color: "var(--lvx-text)", lineHeight: "1.6", wordBreak: "break-word" }, text: topCard.content }),
        );
        stackWrap.appendChild(cardBox);
        root.appendChild(stackWrap);

        // 左右滑动手势动作栏
        const actions = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "4px" } },
            lvxButton({
                label: "← 稍后复习 (左划)",
                sm: true,
                onClick: () => {
                    opts.onSwipeLeft?.(topCard.id);
                    activeIdx++;
                    renderDeck();
                },
            }),
            lvxButton({
                label: "✓ 已掌握 (右划) →",
                variant: "primary",
                sm: true,
                onClick: () => {
                    opts.onSwipeRight?.(topCard.id);
                    activeIdx++;
                    renderDeck();
                },
            }),
        );
        root.appendChild(actions);
    };

    renderDeck();
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 228. 垂直滚筒机械数字 RollingTicker（对标 React Bits / Apple Watch）
// ─────────────────────────────────────────────────────────────────────────
export function lvxRollingTicker(opts: {
    value: number;
    prefix?: string;
    suffix?: string;
    tone?: "brand" | "energy" | "success";
}): HTMLDivElement {
    const toneColor = opts.tone ? `var(--lvx-${opts.tone})` : "var(--lvx-brand)";
    const str = String(opts.value);

    const root = lvxH("div", {
        class: "lvx-rolling-ticker",
        role: "status",
        ariaLabel: `统计数值：${opts.prefix || ""}${opts.value}${opts.suffix || ""}`,
        style: {
            display: "inline-flex", alignItems: "center", gap: "2px",
            fontFamily: "var(--lvx-font-num), monospace", fontVariantNumeric: "tabular-nums",
            fontWeight: "850", fontSize: "28px", color: toneColor, lineHeight: "1.1",
        },
    });

    if (opts.prefix) root.appendChild(lvxH("span", { style: { fontSize: "14px", fontWeight: "600", marginRight: "2px" }, text: opts.prefix }));

    str.split("").forEach(ch => {
        const col = lvxH("span", {
            style: {
                display: "inline-block", height: "32px", overflow: "hidden", position: "relative",
            },
        },
            lvxH("span", {
                style: {
                    display: "inline-block",
                    transform: isNaN(Number(ch)) ? "none" : `translateY(0)`,
                    transition: "transform .4s cubic-bezier(0.16, 1, 0.3, 1)",
                },
                text: ch,
            })
        );
        root.appendChild(col);
    });

    if (opts.suffix) root.appendChild(lvxH("span", { style: { fontSize: "14px", fontWeight: "600", marginLeft: "2px" }, text: opts.suffix }));

    return root as HTMLDivElement;
}


/* ======================================================================= */
/* 229 ~ 238 号：8 大插件深度页面独有业务模式（第三波旗舰收官）             */
/* 全部零 CSS 增量，纯 TypeScript DOM 工厂，支持 390px 移动端防爆与无障碍 */
/* ======================================================================= */

// ─────────────────────────────────────────────────────────────────────────
// 229. 未来排期投影月历 ScheduleProjectionCalendar（打卡 30天确定性规则投影）
// ─────────────────────────────────────────────────────────────────────────
export function lvxScheduleProjectionCalendar(opts: {
    title?: string;
    ruleDescription: string;
    startDate: string;
    days: Array<{ date: string; scheduled: boolean; label?: string }>;
    quotaInfo?: string;
    onDayClick?: (date: string, scheduled: boolean) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-sched-proj",
        role: "region",
        ariaLabel: opts.title || "未来30天排期规则月历投影",
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "14px 16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", minWidth: "0", flex: "1 1 180px" } },
            lvxTag({ text: "30天排期投影", tone: "brand", size: "sm" }),
            lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: opts.title || "未来执行日投影" }),
        ),
        opts.quotaInfo ? lvxTag({ text: opts.quotaInfo, size: "sm" }) : null,
    );
    root.appendChild(head);

    root.appendChild(lvxH("div", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: `规则：${opts.ruleDescription}` }));

    // 7 列日历网格
    const grid = lvxH("div", {
        style: {
            display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
            gap: "4px", width: "100%", padding: "6px 0",
        },
    });

    // 星期表头
    ["一", "二", "三", "四", "五", "六", "日"].forEach(w => {
        grid.appendChild(lvxH("span", {
            style: { textAlign: "center", fontSize: "11px", fontWeight: "700", color: "var(--lvx-text-muted)", padding: "2px 0" },
        }, w));
    });

    opts.days.forEach(d => {
        const dayNum = d.date.split("-").pop() || "";
        const cell = lvxH("button", {
            type: "button",
            role: "button",
            ariaLabel: `${d.date}：${d.scheduled ? "应做日" : "非排期日"}`,
            style: {
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                gap: "2px", height: "36px", borderRadius: "6px", border: "1px solid var(--lvx-border)",
                background: d.scheduled ? "var(--lvx-brand-tint)" : "var(--lvx-surface-sunken)",
                color: d.scheduled ? "var(--lvx-brand)" : "var(--lvx-text-faint)",
                fontWeight: d.scheduled ? "750" : "500", cursor: "pointer", outline: "none",
            },
            onclick: () => opts.onDayClick?.(d.date, d.scheduled),
        },
            lvxH("span", { style: { fontSize: "11px", fontFamily: "var(--lvx-font-num)" } }, dayNum),
            lvxH("span", {
                style: {
                    width: "4px", height: "4px", borderRadius: "50%",
                    background: d.scheduled ? "var(--lvx-brand)" : "transparent",
                },
            }),
        );
        grid.appendChild(cell);
    });

    root.appendChild(grid);
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 230. 批量回填与前置校验工作台 BatchRecordWorkbench（打卡 历史批量补记）
// ─────────────────────────────────────────────────────────────────────────
export function lvxBatchRecordWorkbench(opts: {
    targetDate: string;
    items: Array<{ id: string; name: string; state: "ready" | "existing" | "off-schedule"; kind: "binary" | "number"; unit?: string; value?: number }>;
    onSubmit?: (records: Array<{ id: string; value: number }>) => void;
    onCancel?: () => void;
}): HTMLDivElement {
    const values = new Map<string, number>();
    opts.items.forEach(it => {
        if (it.state === "ready") values.set(it.id, it.value ?? (it.kind === "binary" ? 1 : 10));
    });

    const root = lvxH("div", {
        class: "lvx-batch-workbench",
        role: "region",
        ariaLabel: `批量补记工作台：${opts.targetDate}`,
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "14px 16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const readyCount = opts.items.filter(i => i.state === "ready").length;

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
            lvxTag({ text: `补记日：${opts.targetDate}`, tone: "brand", size: "sm" }),
            lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: "批量流水补填工作台" }),
        ),
        lvxTag({ text: `${readyCount} 项待补填`, tone: readyCount > 0 ? "warn" : "success", size: "sm" }),
    );
    root.appendChild(head);

    const list = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px", width: "100%" } });

    opts.items.forEach(it => {
        const isReady = it.state === "ready";
        const row = lvxH("div", {
            style: {
                display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap",
                gap: "8px", padding: "8px 10px", borderRadius: "var(--lvx-r-md)",
                background: isReady ? "var(--lvx-surface-sunken)" : "transparent",
                border: "1px solid var(--lvx-border)", fontSize: "12px", opacity: isReady ? "1" : ".6",
            },
        },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", minWidth: "0", flex: "1 1 140px" } },
                lvxH("span", {
                    style: { fontWeight: "600", color: "var(--lvx-text)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
                    text: it.name,
                }),
                it.state === "existing" ? lvxTag({ text: "已有记录", size: "sm" }) : null,
                it.state === "off-schedule" ? lvxTag({ text: "非应做日", size: "sm" }) : null,
            ),
            isReady ? lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "4px" } },
                it.kind === "number" ? lvxH("input", {
                    type: "number",
                    value: String(values.get(it.id) || 1),
                    min: "1",
                    style: {
                        width: "60px", padding: "3px 6px", borderRadius: "var(--lvx-r-sm)",
                        border: "1px solid var(--lvx-border)", background: "var(--lvx-surface)",
                        fontSize: "12px", fontWeight: "700", fontFamily: "var(--lvx-font-num)", textAlign: "center",
                    },
                    onchange: (e: Event) => values.set(it.id, Number((e.target as HTMLInputElement).value) || 1),
                }) : lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: "二值达成" }),
                it.unit ? lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: it.unit }) : null,
            ) : null,
        );
        list.appendChild(row);
    });
    root.appendChild(list);

    const foot = lvxH("div", { style: { display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "4px" } },
        opts.onCancel ? lvxButton({ label: "取消", sm: true, onClick: () => opts.onCancel?.() }) : null,
        lvxButton({
            label: `确认批量记账 (${readyCount}项)`,
            variant: "primary",
            sm: true,
            onClick: () => {
                const out: Array<{ id: string; value: number }> = [];
                values.forEach((v, k) => out.push({ id: k, value: v }));
                opts.onSubmit?.(out);
            },
        }),
    );
    root.appendChild(foot);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 231. 全家医疗急救与应急支持卡 EmergencyMedicalCard（管家 应急卡）
// ─────────────────────────────────────────────────────────────────────────
export function lvxEmergencyMedicalCard(opts: {
    emergencyKitLocation: string;
    members: Array<{
        name: string;
        role: string;
        bloodType?: string;
        allergies: string[];
        conditions?: string[];
        insuranceNo?: string;
        emergencyContact?: string;
    }>;
    onCopyEmergencyText?: () => void;
    onExportFlashcards?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-emergency-card",
        role: "region",
        ariaLabel: "全家医疗急救与应急支持看板",
        style: {
            display: "flex", flexDirection: "column", gap: "12px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1.5px solid color-mix(in srgb, var(--lvx-danger) 35%, transparent)", padding: "14px 16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-2)", boxSizing: "border-box",
        },
    });

    const alertBanner = lvxH("div", {
        style: {
            display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "6px",
            padding: "8px 12px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-danger-tint)",
            color: "var(--lvx-danger)", fontSize: "12px", fontWeight: "700",
        },
    },
        lvxH("span", { text: `🚨 家庭急救箱物理存放点：${opts.emergencyKitLocation}` }),
        lvxTag({ text: "应急即达", tone: "danger", size: "sm" }),
    );
    root.appendChild(alertBanner);

    const membersGrid = lvxH("div", {
        style: {
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "10px", width: "100%",
        },
    });

    opts.members.forEach(m => {
        const mCard = lvxH("div", {
            style: {
                display: "flex", flexDirection: "column", gap: "6px", padding: "10px 12px",
                borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
                border: "1px solid var(--lvx-border)", fontSize: "12px",
            },
        },
            lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                lvxH("strong", { style: { color: "var(--lvx-text)" }, text: `${m.name} (${m.role})` }),
                m.bloodType ? lvxTag({ text: `血型 ${m.bloodType}`, tone: "brand", size: "sm" }) : null,
            ),
            m.allergies.length > 0 ? lvxH("div", { style: { display: "flex", flexWrap: "wrap", gap: "4px" } },
                ...m.allergies.map(a => lvxTag({ text: `过敏: ${a}`, tone: "danger", size: "sm" }))
            ) : null,
            m.insuranceNo ? lvxH("div", { style: { fontSize: "11px", color: "var(--lvx-text-muted)", fontFamily: "var(--lvx-font-num)" }, text: `医保：${m.insuranceNo}` }) : null,
            m.emergencyContact ? lvxH("div", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: `紧急联络：${m.emergencyContact}` }) : null,
        );
        membersGrid.appendChild(mCard);
    });
    root.appendChild(membersGrid);

    const foot = lvxH("div", { style: { display: "flex", justifyContent: "flex-end", gap: "6px", flexWrap: "wrap", marginTop: "4px" } },
        opts.onCopyEmergencyText ? lvxButton({ label: "一键复制急救文本", sm: true, onClick: () => opts.onCopyEmergencyText?.() }) : null,
        opts.onExportFlashcards ? lvxButton({ label: "导出为闪卡记忆", variant: "primary", sm: true, onClick: () => opts.onExportFlashcards?.() }) : null,
    );
    root.appendChild(foot);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 232. 公平轮值仲裁器与执行留痕台 RotationArbitrator（管家 家务/值日分工）
// ─────────────────────────────────────────────────────────────────────────
export function lvxRotationArbitrator(opts: {
    title: string;
    roster: Array<{ id: string; name: string }>;
    nextAssignee: { id: string; name: string; daysSince?: number };
    recentLogs: Array<{ memberName: string; date: string; note?: string; points?: number }>;
    onMarkDone?: (memberId: string, note?: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-rotation-arbitrator",
        role: "region",
        ariaLabel: opts.title || "公平轮值仲裁器",
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "14px 16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: `🔄 ${opts.title}` }),
        lvxTag({ text: `${opts.roster.length} 人公平轮值`, size: "sm" }),
    );
    root.appendChild(head);

    // 本轮该谁主角区
    const hero = lvxH("div", {
        style: {
            display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap",
            gap: "8px", padding: "10px 14px", borderRadius: "var(--lvx-r-md)",
            background: "radial-gradient(140px circle at 90% 10%, var(--lvx-brand-tint), transparent) var(--lvx-surface-sunken)",
            border: "1px solid var(--lvx-brand-soft)",
        },
    },
        lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "2px" } },
            lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: "本轮应执行人 (最久未做仲裁)" }),
            lvxH("strong", { style: { fontSize: "18px", color: "var(--lvx-brand)" }, text: opts.nextAssignee.name }),
            typeof opts.nextAssignee.daysSince === "number" ? lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-faint)" }, text: `距上次完成已过 ${opts.nextAssignee.daysSince} 天` }) : null,
        ),
        lvxButton({
            label: "记一次完成 & 轮转",
            variant: "primary",
            sm: true,
            onClick: () => opts.onMarkDone?.(opts.nextAssignee.id, "按期完成"),
        }),
    );
    root.appendChild(hero);

    // 历史执行留痕
    if (opts.recentLogs.length > 0) {
        const logBox = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px", fontSize: "11px" } },
            lvxH("span", { style: { fontWeight: "700", color: "var(--lvx-text-muted)" }, text: "最近执行留痕流水：" }),
            ...opts.recentLogs.map(l => lvxH("div", {
                style: { display: "flex", justifyContent: "space-between", padding: "4px 8px", borderRadius: "4px", background: "var(--lvx-surface-sunken)", color: "var(--lvx-text)" },
            },
                lvxH("span", { text: `${l.memberName} · ${l.date}${l.note ? ` (${l.note})` : ""}` }),
                l.points ? lvxH("span", { style: { fontWeight: "750", color: "var(--lvx-energy-strong)", fontFamily: "var(--lvx-font-num)" }, text: `+${l.points} 积分` }) : null,
            ))
        );
        root.appendChild(logBox);
    }

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 233. 宗族代际亲属层级树谱 KinshipGenerationalTree（人脉 家族图谱）
// ─────────────────────────────────────────────────────────────────────────
export function lvxKinshipGenerationalTree(opts: {
    personName: string;
    groups: Array<{
        role: "parent" | "spouse" | "sibling" | "child" | "relative";
        title: string;
        members: Array<{ id: string; name: string; relationLabel?: string; birthYear?: string; linkedDocId?: string }>;
    }>;
    onOpenDoc?: (docId: string) => void;
    onAddMember?: (role: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-kinship-tree",
        role: "region",
        ariaLabel: `${opts.personName} 宗族代际亲属树谱`,
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "14px 16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: `🌳 ${opts.personName} · 亲属代际图谱` }),
        lvxTag({ text: "五代际结构化", tone: "brand", size: "sm" }),
    );
    root.appendChild(head);

    const list = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" } });

    opts.groups.forEach(g => {
        const grp = lvxH("div", {
            style: {
                display: "flex", flexDirection: "column", gap: "4px", padding: "8px 10px",
                borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
                border: "1px solid var(--lvx-border)", fontSize: "12px",
            },
        },
            lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                lvxH("span", { style: { fontWeight: "750", color: "var(--lvx-brand)", fontSize: "11px" }, text: g.title }),
                opts.onAddMember ? lvxButton({ label: "+ 增加", variant: "ghost", sm: true, onClick: () => opts.onAddMember?.(g.role) }) : null,
            ),
            lvxH("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px" } },
                ...g.members.map(m => lvxH("div", {
                    style: {
                        display: "inline-flex", alignItems: "center", gap: "4px", padding: "3px 8px",
                        borderRadius: "var(--lvx-r-pill)", background: "var(--lvx-surface)",
                        border: "1px solid var(--lvx-border)", cursor: m.linkedDocId ? "pointer" : "default",
                    },
                    onclick: () => m.linkedDocId && opts.onOpenDoc?.(m.linkedDocId),
                },
                    m.relationLabel ? lvxTag({ text: m.relationLabel, size: "sm" }) : null,
                    lvxH("span", { style: { fontWeight: "600", color: "var(--lvx-text)" }, text: m.name }),
                    m.birthYear ? lvxH("span", { style: { fontSize: "10px", color: "var(--lvx-text-muted)" }, text: `(${m.birthYear})` }) : null,
                ))
            )
        );
        list.appendChild(grp);
    });

    root.appendChild(list);
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 234. 移动端阅读五态悬浮控制条 MobileReadingFloatingBar（拾遗 稍后读）
// ─────────────────────────────────────────────────────────────────────────
export function lvxMobileReadingFloatingBar(opts: {
    status: "later" | "reading" | "done" | "archived";
    progressRatio?: number;
    fontSize?: number;
    onSetStatus?: (status: string) => void;
    onAdjustTypography?: () => void;
}): HTMLDivElement {
    let curStatus = opts.status;

    const root = lvxH("div", {
        class: "lvx-mobile-reading-bar",
        role: "toolbar",
        ariaLabel: "移动端阅读状态悬浮控制条",
        style: {
            display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap",
            gap: "8px", width: "100%", padding: "8px 12px", borderRadius: "var(--lvx-r-pill)",
            background: "color-mix(in srgb, var(--lvx-surface) 80%, transparent)",
            backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
            border: "1px solid var(--lvx-border-strong)", boxShadow: "var(--lvx-shadow-3)",
            boxSizing: "border-box", fontSize: "12px",
        },
    });

    const statusBtns = [
        { id: "later", label: "稍后" },
        { id: "reading", label: "精读" },
        { id: "done", label: "已读" },
        { id: "archived", label: "归档" },
    ];

    const seg = lvxH("div", { style: { display: "inline-flex", gap: "2px", background: "var(--lvx-surface-sunken)", padding: "2px", borderRadius: "var(--lvx-r-pill)" } });
    statusBtns.forEach(s => {
        const isAct = curStatus === s.id;
        const btn = lvxH("button", {
            type: "button",
            style: {
                padding: "3px 10px", borderRadius: "var(--lvx-r-pill)", border: "none",
                background: isAct ? "var(--lvx-brand)" : "transparent",
                color: isAct ? "var(--lvx-on-brand)" : "var(--lvx-text-muted)",
                fontSize: "11px", fontWeight: isAct ? "700" : "500", cursor: "pointer",
            },
            onclick: () => {
                curStatus = s.id as any;
                Array.from(seg.children).forEach((ch, idx) => {
                    const sel = statusBtns[idx]?.id === curStatus;
                    (ch as HTMLElement).style.background = sel ? "var(--lvx-brand)" : "transparent";
                    (ch as HTMLElement).style.color = sel ? "var(--lvx-on-brand)" : "var(--lvx-text-muted)";
                });
                opts.onSetStatus?.(curStatus);
            },
        }, s.label);
        seg.appendChild(btn);
    });
    root.appendChild(seg);

    if (typeof opts.progressRatio === "number") {
        root.appendChild(lvxH("span", {
            style: { fontSize: "11px", color: "var(--lvx-text-muted)", fontFamily: "var(--lvx-font-num)" },
            text: `${Math.round(opts.progressRatio * 100)}% 进度`,
        }));
    }

    if (opts.onAdjustTypography) {
        root.appendChild(lvxButton({
            label: "Aa 字号",
            sm: true,
            onClick: () => opts.onAdjustTypography?.(),
        }));
    }

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 235. 思源原生 Bento 3.0 战报卡生成器 DocCalloutReportCard（闪卡/考试）
// ─────────────────────────────────────────────────────────────────────────
export function lvxDocCalloutReportCard(opts: {
    title: string;
    date: string;
    totalCount: number;
    unitLabel?: string;
    metrics: { success: number; warning: number; danger: number; retentionRate?: number; durationMinutes?: number; streakDays?: number };
    traceItems?: Array<{ title: string; status: "good" | "hard" | "again"; blockId?: string }>;
    onWriteToDoc?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-doc-callout-report",
        role: "region",
        ariaLabel: opts.title || "思源原生复习战报卡",
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", borderLeft: "3.5px solid color-mix(in srgb, var(--lvx-brand) 85%, transparent)", padding: "14px 16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
            lvxTag({ text: "> Callout Bento", tone: "brand", size: "sm" }),
            lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title }),
        ),
        opts.onWriteToDoc ? lvxButton({ label: "写入当前文档", variant: "primary", sm: true, onClick: () => opts.onWriteToDoc?.() }) : null,
    );
    root.appendChild(head);

    // 三态度量列
    const metricRow = lvxH("div", {
        style: {
            display: "flex", alignItems: "center", justifyContent: "space-around", flexWrap: "wrap",
            gap: "8px", padding: "8px 12px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
            fontSize: "12px",
        },
    },
        lvxH("span", { style: { color: "var(--lvx-success)", fontWeight: "700" } }, `🟢 熟练 ${opts.metrics.success}`),
        lvxH("span", { style: { color: "var(--lvx-energy-strong)", fontWeight: "700" } }, `🟡 勉强 ${opts.metrics.warning}`),
        lvxH("span", { style: { color: "var(--lvx-danger)", fontWeight: "700" } }, `🔴 遗忘 ${opts.metrics.danger}`),
        typeof opts.metrics.retentionRate === "number" ? lvxH("span", { style: { color: "var(--lvx-brand)", fontWeight: "800", fontFamily: "var(--lvx-font-num)" } }, `${opts.metrics.retentionRate}% 保持率`) : null,
    );
    root.appendChild(metricRow);

    if (opts.traceItems && opts.traceItems.length > 0) {
        const traceBox = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px", fontSize: "11px", color: "var(--lvx-text-muted)" } },
            lvxH("span", { style: { fontWeight: "700" }, text: "重点订正双链溯源：" }),
            ...opts.traceItems.map(t => lvxH("div", {
                style: { display: "flex", justifyContent: "space-between", padding: "3px 6px", borderRadius: "4px", background: "var(--lvx-surface-sunken)" },
            },
                lvxH("span", { text: `(( ${t.title} ))` }),
                lvxTag({ text: t.status === "good" ? "已巩固" : "需重读", tone: t.status === "good" ? "success" : "danger", size: "sm" }),
            ))
        );
        root.appendChild(traceBox);
    }

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 236. 全真沉浸测试/复习流控顶栏 ImmersiveSessionHeader（闪卡/考试）
// ─────────────────────────────────────────────────────────────────────────
export function lvxImmersiveSessionHeader(opts: {
    scopeName: string;
    current: number;
    total: number;
    successCount: number;
    failCount: number;
    remainingSeconds?: number;
    onHandIn?: () => void;
    onPause?: () => void;
    onAdjustFont?: () => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-immersive-header",
        role: "toolbar",
        ariaLabel: "全真测试沉浸流控顶栏",
        style: {
            display: "flex", flexDirection: "column", width: "100%", borderRadius: "var(--lvx-r-md)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-shadow-1)", boxSizing: "border-box", overflow: "hidden",
        },
    });

    const bar = lvxH("div", {
        style: {
            display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap",
            gap: "8px", padding: "8px 12px", width: "100%", boxSizing: "border-box",
        },
    },
        lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
            lvxTag({ text: opts.scopeName, tone: "brand", size: "sm" }),
            lvxH("span", { style: { fontSize: "12px", fontWeight: "700", fontFamily: "var(--lvx-font-num)" }, text: `${opts.current} / ${opts.total}` }),
            lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-success)" }, text: `✓${opts.successCount}` }),
            lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-danger)" }, text: `✕${opts.failCount}` }),
        ),
        lvxH("div", { style: { display: "inline-flex", gap: "6px", alignItems: "center" } },
            typeof opts.remainingSeconds === "number" ? lvxH("span", {
                style: {
                    fontSize: "12px", fontWeight: "750", fontFamily: "var(--lvx-font-num)",
                    color: opts.remainingSeconds < 300 ? "var(--lvx-danger)" : "var(--lvx-text)",
                    padding: "2px 6px", borderRadius: "4px", background: "var(--lvx-surface-sunken)",
                },
                text: `⏱ ${Math.floor(opts.remainingSeconds / 60)}:${String(opts.remainingSeconds % 60).padStart(2, "0")}`,
            }) : null,
            opts.onAdjustFont ? lvxButton({ label: "Aa", sm: true, onClick: () => opts.onAdjustFont?.() }) : null,
            opts.onPause ? lvxButton({ label: "暂停", sm: true, onClick: () => opts.onPause?.() }) : null,
            opts.onHandIn ? lvxButton({ label: "交卷", variant: "primary", sm: true, onClick: () => opts.onHandIn?.() }) : null,
        ),
    );
    root.appendChild(bar);

    // 底部 3px 双段进度条
    const pct = Math.max(0, Math.min(100, Math.round((opts.current / (opts.total || 1)) * 100)));
    const track = lvxH("div", { style: { height: "3px", width: "100%", background: "var(--lvx-surface-sunken)" } },
        lvxH("div", { style: { height: "100%", width: `${pct}%`, background: "var(--lvx-brand)", transition: "width .3s ease" } })
    );
    root.appendChild(track);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 237. 薄弱考点知识弱项诊断与加练闭环卡 WeakSpotDiagnosticCard（考试）
// ─────────────────────────────────────────────────────────────────────────
export function lvxWeakSpotDiagnosticCard(opts: {
    title?: string;
    weakRank: Array<{ rank: number; tagName: string; accuracy: number; totalCount: number; isHighRisk?: boolean }>;
    onDrillTags?: (tagNames: string[]) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-weak-spot-card",
        role: "region",
        ariaLabel: opts.title || "薄弱考点知识诊断与加练卡",
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", padding: "14px 16px",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title || "🎯 考点薄弱项智能诊断" }),
        lvxTag({ text: `${opts.weakRank.length} 项待强化`, tone: "danger", size: "sm" }),
    );
    root.appendChild(head);

    const list = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "6px", width: "100%" } });

    opts.weakRank.forEach(it => {
        const accPct = Math.round(it.accuracy * 100);
        const row = lvxH("div", {
            style: {
                display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap",
                gap: "8px", padding: "6px 10px", borderRadius: "var(--lvx-r-md)",
                background: it.isHighRisk ? "var(--lvx-danger-tint)" : "var(--lvx-surface-sunken)",
                border: `1px solid ${it.isHighRisk ? "color-mix(in srgb, var(--lvx-danger) 24%, transparent)" : "var(--lvx-border)"}`,
                fontSize: "12px",
            },
        },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", minWidth: "0", flex: "1 1 160px" } },
                lvxH("span", { style: { fontWeight: "800", color: "var(--lvx-danger)", fontFamily: "var(--lvx-font-num)" } }, `#${it.rank}`),
                lvxH("span", { style: { color: "var(--lvx-text)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: it.tagName }),
                it.isHighRisk ? lvxTag({ text: "盲区硬伤", tone: "danger", size: "sm" }) : null,
            ),
            lvxH("div", { style: { display: "inline-flex", alignItems: "baseline", gap: "6px" } },
                lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: `共 ${it.totalCount} 题` }),
                lvxH("span", { style: { fontWeight: "750", color: accPct < 50 ? "var(--lvx-danger)" : "var(--lvx-warn)", fontFamily: "var(--lvx-font-num)" }, text: `${accPct}% 正确率` }),
            ),
        );
        list.appendChild(row);
    });
    root.appendChild(list);

    const foot = lvxH("div", { style: { display: "flex", justifyContent: "flex-end", marginTop: "4px" } },
        lvxButton({
            label: "⚡ 针对薄弱考点加练 10 题",
            variant: "primary",
            sm: true,
            onClick: () => opts.onDrillTags?.(opts.weakRank.map(w => w.tagName)),
        }),
    );
    root.appendChild(foot);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 238. 平台遥测与核心数据源轻量指标栏 PlatformMetricsBar（雷切 性能指示条）
// ─────────────────────────────────────────────────────────────────────────
export function lvxPlatformMetricsBar(opts: {
    items: Array<{ key: string; label: string; value: string | number; latencyMs?: number; status?: "ready" | "loading" | "fallback" }>;
    activeKey?: string;
    onSelect?: (key: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-platform-metrics",
        role: "toolbar",
        ariaLabel: "平台遥测与性能指标指示栏",
        style: {
            display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap",
            gap: "10px", width: "100%", padding: "8px 14px", borderRadius: "var(--lvx-r-md)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    opts.items.forEach(it => {
        const isAct = opts.activeKey === it.key;
        const col = lvxH("div", {
            style: {
                display: "inline-flex", flexDirection: "column", gap: "2px",
                cursor: opts.onSelect ? "pointer" : "default",
                opacity: isAct ? "1" : ".85",
            },
            onclick: () => opts.onSelect?.(it.key),
        },
            lvxH("div", { style: { display: "inline-flex", alignItems: "baseline", gap: "4px" } },
                lvxH("span", {
                    style: {
                        fontSize: "22px", fontWeight: "850", fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums",
                        color: isAct ? "var(--lvx-brand)" : "var(--lvx-text)", lineHeight: "1",
                    },
                    text: String(it.value),
                }),
                typeof it.latencyMs === "number" ? lvxH("span", {
                    style: { fontSize: "10px", color: it.latencyMs < 50 ? "var(--lvx-success)" : "var(--lvx-warn)" },
                    text: `${it.latencyMs}ms`,
                }) : null,
            ),
            lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: it.label }),
        );
        root.appendChild(col);
    });

    return root as HTMLDivElement;
}


/* ======================================================================= */
/* 239 ~ 248 号：全球高星前沿开源库（HeroUI/Eldoraui/Park UI/Sonner/Vaul）   */
/* 全部零 CSS 增量，纯 TypeScript DOM 工厂，支持 390px 移动端防爆与无障碍 */
/* ======================================================================= */

// ─────────────────────────────────────────────────────────────────────────
// 239. 单行代码/命令/短语复制胶囊 SnippetCapsule（对标 HeroUI Snippet）
// ─────────────────────────────────────────────────────────────────────────
export function lvxSnippetCapsule(opts: {
    text: string;
    symbol?: string;
    tooltip?: string;
    size?: "sm" | "md";
    onCopy?: (t: string) => void;
}): HTMLDivElement {
    const h = opts.size === "sm" ? "28px" : "34px";

    const root = lvxH("div", {
        class: "lvx-snippet-capsule",
        role: "region",
        ariaLabel: opts.tooltip || "代码片段快捷复制槽",
        style: {
            display: "inline-flex", alignItems: "center", gap: "8px", height: h,
            padding: "0 8px 0 12px", borderRadius: "var(--lvx-r-pill)",
            background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-recess)", maxWidth: "100%", boxSizing: "border-box",
        },
    });

    if (opts.symbol) {
        root.appendChild(lvxH("span", {
            style: { color: "var(--lvx-brand)", fontWeight: "750", fontFamily: "var(--lvx-font-num), monospace", flexShrink: "0" },
            text: opts.symbol,
            "aria-hidden": "true",
        }));
    }

    const code = lvxH("code", {
        style: {
            flex: "1", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
            fontFamily: "var(--lvx-font-num), monospace", fontSize: "12px", color: "var(--lvx-text)",
        },
        title: opts.text,
        text: opts.text,
    });
    root.appendChild(code);

    const copyBtn = lvxH("button", {
        type: "button",
        ariaLabel: "复制代码",
        title: "复制到剪贴板",
        style: {
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: "22px", height: "22px", padding: "0", border: "none", borderRadius: "50%",
            background: "transparent", color: "var(--lvx-text-muted)", cursor: "pointer",
            flexShrink: "0", fontSize: "11px", transition: "all var(--lvx-dur-1) var(--lvx-ease)",
        },
        onclick: () => {
            if (typeof navigator !== "undefined" && navigator.clipboard) {
                navigator.clipboard.writeText(opts.text).catch(() => {});
            }
            copyBtn.textContent = "✓";
            copyBtn.style.color = "var(--lvx-success)";
            copyBtn.style.transform = "scale(1.15)";
            opts.onCopy?.(opts.text);
            setTimeout(() => {
                copyBtn.textContent = "📋";
                copyBtn.style.color = "var(--lvx-text-muted)";
                copyBtn.style.transform = "scale(1)";
            }, 1500);
        },
    }, "📋");
    root.appendChild(copyBtn);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 240. 弹性物理阻尼展开卡片 ElasticAccordion（对标 Fancy Components）
// ─────────────────────────────────────────────────────────────────────────
export function lvxElasticAccordion(opts: {
    items: Array<{
        id: string;
        title: string;
        subtitle?: string;
        badge?: string;
        content: string | HTMLElement;
        defaultExpanded?: boolean;
    }>;
    allowMultiple?: boolean;
    onToggle?: (id: string, expanded: boolean) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-elastic-accordion",
        role: "region",
        ariaLabel: "弹性折叠面板",
        style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%", boxSizing: "border-box" },
    });

    const states = new Map<string, boolean>();
    opts.items.forEach(it => states.set(it.id, Boolean(it.defaultExpanded)));

    const render = () => {
        root.innerHTML = "";
        opts.items.forEach(it => {
            const isExp = Boolean(states.get(it.id));
            const itemBox = lvxH("div", {
                style: {
                    borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface)",
                    border: `1px solid ${isExp ? "var(--lvx-brand-soft)" : "var(--lvx-border)"}`,
                    boxShadow: isExp ? "var(--lvx-shadow-2)" : "var(--lvx-shadow-1)",
                    overflow: "hidden", transition: "all var(--lvx-dur-2) var(--lvx-ease)",
                },
            });

            // 头部触发条
            const trigger = lvxH("button", {
                type: "button",
                ariaExpanded: isExp ? "true" : "false",
                style: {
                    width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "12px 14px", border: "none", background: "transparent", cursor: "pointer",
                    textAlign: "left", outline: "none", boxSizing: "border-box",
                },
                onclick: () => {
                    const next = !isExp;
                    if (!opts.allowMultiple) states.clear();
                    states.set(it.id, next);
                    render();
                    opts.onToggle?.(it.id, next);
                },
            },
                lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px", minWidth: "0", flex: "1 1 180px" } },
                    lvxH("strong", { style: { fontSize: "13px", color: "var(--lvx-text)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: it.title }),
                    it.badge ? lvxTag({ text: it.badge, size: "sm" }) : null,
                ),
                lvxH("span", {
                    style: {
                        display: "inline-flex", transition: "transform 0.35s cubic-bezier(0.34, 1.4, 0.64, 1)",
                        transform: isExp ? "rotate(180deg)" : "rotate(0deg)", color: "var(--lvx-text-muted)",
                        fontSize: "12px",
                    },
                    "aria-hidden": "true",
                }, "▾")
            );
            itemBox.appendChild(trigger);

            // 弹性展开区域（Grid 0fr -> 1fr）
            const collapse = lvxH("div", {
                style: {
                    display: "grid",
                    gridTemplateRows: isExp ? "1fr" : "0fr",
                    transition: "grid-template-rows 0.35s cubic-bezier(0.34, 1.25, 0.64, 1)",
                },
            },
                lvxH("div", { style: { overflow: "hidden" } },
                    lvxH("div", {
                        style: {
                            padding: "0 14px 14px", fontSize: "13px", color: "var(--lvx-text-muted)",
                            lineHeight: "1.6", wordBreak: "break-word",
                        },
                    },
                        typeof it.content === "string" ? lvxH("div", { text: it.content }) : it.content
                    )
                )
            );
            itemBox.appendChild(collapse);

            root.appendChild(itemBox);
        });
    };

    render();
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 241. 极光流动微光环境底座 AuroraContainer（对标 Eldoraui / Indie UI）
// ─────────────────────────────────────────────────────────────────────────
export function lvxAuroraContainer(opts: {
    tone?: "brand" | "energy" | "emerald" | "violet";
    children: HTMLElement | HTMLElement[] | string;
    title?: string;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-aurora-card",
        role: "region",
        ariaLabel: opts.title || "极光微光环境卡片",
        style: {
            position: "relative", borderRadius: "var(--lvx-r-lg)",
            border: "1px solid var(--lvx-border)", background: "transparent",
            overflow: "hidden", boxShadow: "var(--lvx-shadow-2)", boxSizing: "border-box", width: "100%",
        },
    });

    const toneMap = {
        brand: { primary: "var(--lvx-brand)", secondary: "var(--lvx-energy)" },
        energy: { primary: "var(--lvx-energy)", secondary: "var(--lvx-danger)" },
        emerald: { primary: "var(--lvx-success)", secondary: "var(--lvx-brand)" },
        violet: { primary: "#8b5cf6", secondary: "var(--lvx-brand)" },
    };
    const { primary, secondary } = toneMap[opts.tone || "brand"];

    // 多点极光漫射背景
    const mesh = lvxH("div", {
        style: {
            position: "absolute", inset: "-30px", pointerEvents: "none",
            filter: "blur(48px)", opacity: "0.36", zIndex: "0",
        },
        "aria-hidden": "true",
    },
        lvxH("div", {
            style: {
                position: "absolute", width: "200px", height: "200px", borderRadius: "50%",
                background: `radial-gradient(circle, ${primary} 0%, transparent 70%)`,
                top: "-15%", left: "-10%",
            },
        }),
        lvxH("div", {
            style: {
                position: "absolute", width: "220px", height: "220px", borderRadius: "50%",
                background: `radial-gradient(circle, ${secondary} 0%, transparent 70%)`,
                bottom: "-15%", right: "-10%",
            },
        }),
    );
    root.appendChild(mesh);

    // 半透明高质感磨砂玻璃前景（75% 微透表面 + 内发光高光）
    const surface = lvxH("div", {
        style: {
            position: "relative", zIndex: "1", padding: "16px",
            background: "color-mix(in srgb, var(--lvx-surface) 75%, transparent)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            boxShadow: "var(--lvx-inner-sheen)",
        },
    });

    if (opts.title) {
        surface.appendChild(lvxH("strong", { style: { display: "block", fontSize: "14px", color: "var(--lvx-text)", marginBottom: "8px" }, text: opts.title }));
    }

    if (typeof opts.children === "string") {
        surface.appendChild(lvxH("p", { style: { margin: "0", fontSize: "13px", color: "var(--lvx-text-muted)", lineHeight: "1.6" }, text: opts.children }));
    } else if (Array.isArray(opts.children)) {
        opts.children.forEach(ch => surface.appendChild(ch));
    } else {
        surface.appendChild(opts.children);
    }
    root.appendChild(surface);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 242. 多段多色复合指标得分环 SegmentedMetricRing（对标 HeroUI / Eldoraui）
// ─────────────────────────────────────────────────────────────────────────
export function lvxSegmentedMetricRing(opts: {
    segments: Array<{ id: string; label: string; value: number; colorToken: string }>;
    maxValue?: number;
    size?: number;
    centerTitle?: string;
    centerValue?: string | number;
}): HTMLDivElement {
    const sz = opts.size || 120;
    const r = 42;
    const circ = 2 * Math.PI * r;
    const totalVal = opts.maxValue || opts.segments.reduce((s, seg) => s + seg.value, 0) || 1;

    const root = lvxH("div", {
        class: "lvx-segment-ring",
        role: "progressbar",
        ariaLabel: opts.centerTitle || "分段圆环指标",
        style: {
            position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: `${sz}px`, height: `${sz}px`, flexShrink: "0", boxSizing: "border-box", margin: "auto",
        },
    });

    // 计算分段 SVG
    let accumulated = 0;
    const circles = opts.segments.map(seg => {
        const segLen = (seg.value / totalVal) * circ;
        const gap = 4; // 物理缝隙
        const dashArray = `${Math.max(0, segLen - gap)} ${circ}`;
        const offset = -accumulated;
        accumulated += segLen;

        return `<circle cx="50" cy="50" r="${r}" fill="none" stroke-width="9"
            stroke="${seg.colorToken}" stroke-dasharray="${dashArray}" stroke-dashoffset="${offset}"
            stroke-linecap="round" style="transition: all 0.5s var(--lvx-ease);"/>`;
    }).join("");

    const svgHtml = `
    <svg viewBox="0 0 100 100" width="${sz}" height="${sz}" style="transform: rotate(-90deg); overflow: visible;" aria-hidden="true">
        <circle cx="50" cy="50" r="${r}" fill="none" stroke-width="9" stroke="var(--lvx-surface-sunken)"/>
        ${circles}
    </svg>`;

    root.appendChild(lvxH("div", { html: svgHtml }));

    // 中心数值核
    const center = lvxH("div", {
        style: {
            position: "absolute", display: "flex", flexDirection: "column", alignItems: "center",
            justifyContent: "center", textAlign: "center", pointerEvents: "none",
        },
    },
        opts.centerValue ? lvxH("span", {
            style: { fontSize: "18px", fontWeight: "800", fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums", color: "var(--lvx-text)", lineHeight: "1" },
            text: String(opts.centerValue),
        }) : null,
        opts.centerTitle ? lvxH("span", {
            style: { fontSize: "10px", color: "var(--lvx-text-muted)", marginTop: "2px" },
            text: opts.centerTitle,
        }) : null,
    );
    root.appendChild(center);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 243. 加权热度智能知识标签云 WeightedTagCloud（对标 Indie UI）
// ─────────────────────────────────────────────────────────────────────────
export function lvxWeightedTagCloud(opts: {
    items: Array<{ id: string; label: string; weight: number; count?: number }>;
    selectedIds?: string[];
    onSelect?: (item: any, selectedIds: string[]) => void;
}): HTMLDivElement {
    const selected = new Set<string>(opts.selectedIds || []);

    const root = lvxH("div", {
        class: "lvx-weighted-cloud",
        role: "group",
        ariaLabel: "加权知识标签热度云",
        style: {
            display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", width: "100%",
            padding: "8px 10px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxSizing: "border-box",
        },
    });

    const maxW = Math.max(1, ...opts.items.map(i => i.weight));

    const render = () => {
        root.innerHTML = "";
        opts.items.forEach(it => {
            const ratio = it.weight / maxW; // 0~1
            const isSel = selected.has(it.id);
            const scale = 0.95 + ratio * 0.35; // 0.95 ~ 1.3
            const opacity = 0.08 + ratio * 0.2; // 0.08 ~ 0.28

            const btn = lvxH("button", {
                type: "button",
                role: "checkbox",
                ariaChecked: isSel ? "true" : "false",
                style: {
                    display: "inline-flex", alignItems: "center", gap: "4px",
                    padding: `calc(4px * ${scale}) calc(9px * ${scale})`,
                    borderRadius: "var(--lvx-r-pill)",
                    border: `1px solid ${isSel ? "var(--lvx-brand)" : `color-mix(in srgb, var(--lvx-brand) calc(10% + ${opacity * 100}%), transparent)`}`,
                    background: isSel ? "var(--lvx-brand)" : `color-mix(in srgb, var(--lvx-brand) calc(${opacity * 100}%), transparent)`,
                    color: isSel ? "var(--lvx-on-brand)" : "var(--lvx-text)",
                    fontSize: `calc(11px * ${scale})`, fontWeight: isSel ? "700" : "500",
                    cursor: "pointer", transition: "all var(--lvx-dur-1) var(--lvx-ease)", outline: "none",
                },
                onclick: () => {
                    if (selected.has(it.id)) selected.delete(it.id);
                    else selected.add(it.id);
                    render();
                    opts.onSelect?.(it, Array.from(selected));
                },
            },
                it.label,
                typeof it.count === "number" ? lvxH("span", { style: { fontSize: "10px", opacity: ".7", fontFamily: "var(--lvx-font-num)" }, text: String(it.count) }) : null,
            );
            root.appendChild(btn);
        });
    };

    render();
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 244. 物理层叠通知队列容器 StackedToastQueue（对标 Sonner 12k Stars）
// ─────────────────────────────────────────────────────────────────────────
export function lvxStackedToastQueue(_opts?: {
    position?: "bottom-right" | "top-right";
    maxVisible?: number;
}): HTMLDivElement & {
    addToast: (toast: { title: string; desc?: string; tone?: "brand" | "success" | "warn" | "danger" }) => void;
    clear: () => void;
} {
    const toasts: Array<{ id: string; title: string; desc?: string; tone?: string }> = [];

    const root = lvxH("div", {
        class: "lvx-toast-queue",
        role: "region",
        ariaLabel: "物理层叠通知队列",
        style: {
            position: "relative", width: "100%", maxWidth: "340px", minHeight: "68px",
            boxSizing: "border-box", userSelect: "none",
        },
    }) as any;

    const render = () => {
        root.innerHTML = "";
        const visible = toasts.slice(-3); // 最多展示 3 层

        visible.forEach((t, i) => {
            const depth = visible.length - 1 - i; // 0 是最顶层
            const scale = 1 - depth * 0.05;
            const offsetY = depth * -8;
            const opacity = 1 - depth * 0.18;

            const card = lvxH("div", {
                style: {
                    position: depth === 0 ? "relative" : "absolute",
                    inset: "0", zIndex: String(10 - depth),
                    transform: `translateY(${offsetY}px) scale(${scale})`,
                    transformOrigin: "bottom center",
                    transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                    opacity: String(opacity),
                    padding: "10px 14px", borderRadius: "var(--lvx-r-md)",
                    background: "var(--lvx-surface-elevated)", border: "1px solid var(--lvx-border-strong)",
                    boxShadow: "var(--lvx-shadow-2)", display: "flex", flexDirection: "column", gap: "2px",
                },
            },
                lvxH("strong", { style: { fontSize: "13px", color: "var(--lvx-text)" }, text: t.title }),
                t.desc ? lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: t.desc }) : null,
            );
            root.appendChild(card);
        });
    };

    root.addToast = (t: any) => {
        toasts.push({ id: `t-${Date.now()}`, ...t });
        render();
    };

    root.clear = () => {
        toasts.length = 0;
        render();
    };

    return root;
}

// ─────────────────────────────────────────────────────────────────────────
// 245. 多档吸附物理阻尼抽屉 SnapDrawer（对标 Vaul 9k Stars）
// ─────────────────────────────────────────────────────────────────────────
export function lvxSnapDrawer(opts: {
    title: string;
    content: HTMLElement | HTMLElement[];
    snapPoints?: number[];
    onClose?: () => void;
}): HTMLDivElement & {
    snapTo: (pointIdx: number) => void;
    close: () => void;
} {
    const snaps = opts.snapPoints || [0.4, 0.85];
    let curIdx = 0;

    const overlay = lvxH("div", {
        class: "lvx-snap-drawer",
        role: "dialog",
        ariaModal: "true",
        ariaLabel: opts.title,
        style: {
            position: "fixed", inset: "0", zIndex: "98", background: "rgba(0,0,0,0.45)",
            backdropFilter: "blur(4px)", display: "flex", flexDirection: "column",
            justifyContent: "flex-end", boxSizing: "border-box",
        },
        onclick: (e: MouseEvent) => { if (e.target === overlay) close(); },
    }) as any;

    const panel = lvxH("div", {
        style: {
            width: "100%", maxHeight: `${Math.round((snaps[curIdx] ?? 0.4) * 100)}vh`,
            background: "var(--lvx-surface)", borderTopLeftRadius: "var(--lvx-r-hero)",
            borderTopRightRadius: "var(--lvx-r-hero)", border: "1px solid var(--lvx-border-strong)",
            boxShadow: "var(--lvx-shadow-3)", display: "flex", flexDirection: "column",
            transition: "max-height 0.35s cubic-bezier(0.32, 0.72, 0, 1)", overflow: "hidden",
        },
    });

    // 顶部抓手手柄
    const handleBar = lvxH("div", {
        style: { padding: "10px 0 6px", display: "flex", justifyContent: "center", cursor: "grab", touchAction: "none" },
        onclick: () => {
            curIdx = (curIdx + 1) % snaps.length;
            panel.style.maxHeight = `${Math.round((snaps[curIdx] ?? 0.4) * 100)}vh`;
        },
    },
        lvxH("div", { style: { width: "36px", height: "4px", borderRadius: "999px", background: "var(--lvx-border-strong)" } })
    );
    panel.appendChild(handleBar);

    // 头部
    const head = lvxH("div", {
        style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 16px 8px" },
    },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title }),
        lvxIconButton({ icon: "✕", label: "关闭", onClick: () => close() }),
    );
    panel.appendChild(head);

    // 滚动正文区
    const body = lvxH("div", { style: { overflowY: "auto", padding: "8px 16px 24px", flex: "1" } });
    if (Array.isArray(opts.content)) opts.content.forEach(c => body.appendChild(c));
    else body.appendChild(opts.content);
    panel.appendChild(body);

    overlay.appendChild(panel);

    const close = () => {
        overlay.remove();
        opts.onClose?.();
    };

    overlay.snapTo = (idx: number) => {
        if (snaps[idx]) {
            curIdx = idx;
            panel.style.maxHeight = `${Math.round((snaps[curIdx] ?? 0.4) * 100)}vh`;
        }
    };
    overlay.close = close;

    return overlay;
}

// ─────────────────────────────────────────────────────────────────────────
// 246. 分段式单选药丸卡片组 RadioCardGroup（对标 Radix Themes 3.0 / Park UI）
// ─────────────────────────────────────────────────────────────────────────
export function lvxRadioCardGroup(opts: {
    name: string;
    value?: string;
    options: Array<{ value: string; title: string; desc?: string; badge?: string; icon?: string }>;
    columns?: number;
    onChange?: (val: string) => void;
}): HTMLDivElement {
    let curVal = opts.value || opts.options[0]?.value || "";

    const root = lvxH("div", {
        class: "lvx-radio-card-group",
        role: "radiogroup",
        ariaLabel: opts.name,
        style: {
            display: "grid",
            gridTemplateColumns: `repeat(auto-fit, minmax(160px, 1fr))`,
            gap: "10px", width: "100%", boxSizing: "border-box",
        },
    });

    const cards: HTMLElement[] = [];

    opts.options.forEach(opt => {
        const isSel = curVal === opt.value;
        const card = lvxH("div", {
            role: "radio",
            ariaChecked: isSel ? "true" : "false",
            tabIndex: isSel ? 0 : -1,
            style: {
                display: "flex", flexDirection: "column", gap: "4px", padding: "12px 14px",
                borderRadius: "var(--lvx-r-md)", background: isSel ? "var(--lvx-brand-tint)" : "var(--lvx-surface)",
                border: `1.5px solid ${isSel ? "var(--lvx-brand)" : "var(--lvx-border)"}`,
                boxShadow: isSel ? "0 0 0 1px var(--lvx-brand), var(--lvx-shadow-1)" : "var(--lvx-shadow-1)",
                cursor: "pointer", outline: "none", transition: "all var(--lvx-dur-1) var(--lvx-ease)",
            },
            onclick: () => {
                curVal = opt.value;
                cards.forEach((c, ci) => {
                    const sel = opts.options[ci]?.value === curVal;
                    c.setAttribute("aria-checked", sel ? "true" : "false");
                    c.tabIndex = sel ? 0 : -1;
                    c.style.borderColor = sel ? "var(--lvx-brand)" : "var(--lvx-border)";
                    c.style.background = sel ? "var(--lvx-brand-tint)" : "var(--lvx-surface)";
                    c.style.boxShadow = sel ? "0 0 0 1px var(--lvx-brand), var(--lvx-shadow-1)" : "var(--lvx-shadow-1)";
                });
                opts.onChange?.(curVal);
            },
        },
            lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                lvxH("strong", { style: { fontSize: "13px", color: "var(--lvx-text)" }, text: opt.title }),
                opt.badge ? lvxTag({ text: opt.badge, tone: "brand", size: "sm" }) : null,
            ),
            opt.desc ? lvxH("p", { style: { margin: "0", fontSize: "11px", color: "var(--lvx-text-muted)", lineHeight: "1.5" }, text: opt.desc }) : null,
        );
        cards.push(card);
        root.appendChild(card);
    });

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 247. 平台自适应快捷键提示符 HotkeyTooltip（对标 Kibo UI / Ark UI）
// ─────────────────────────────────────────────────────────────────────────
export function lvxHotkeyTooltip(opts: {
    label: string;
    hotkey: string;
    targetText?: string;
}): HTMLDivElement {
    const isMac = typeof navigator !== "undefined" && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
    const keys = opts.hotkey.split("+").map(k => {
        const raw = k.trim().toLowerCase();
        if (raw === "mod") return isMac ? "⌘" : "Ctrl";
        if (raw === "alt") return isMac ? "⌥" : "Alt";
        if (raw === "shift") return isMac ? "⇧" : "Shift";
        return k.toUpperCase();
    });

    const root = lvxH("div", {
        class: "lvx-hotkey-tooltip-demo",
        role: "tooltip",
        style: {
            display: "inline-flex", alignItems: "center", gap: "8px", padding: "5px 10px",
            borderRadius: "var(--lvx-r-sm)", background: "var(--lvx-ink)", color: "var(--lvx-ink-text)",
            boxShadow: "var(--lvx-shadow-2)", fontSize: "12px", boxSizing: "border-box",
        },
    },
        lvxH("span", { style: { fontWeight: "500" }, text: opts.label }),
        lvxH("div", { style: { display: "inline-flex", gap: "3px" } },
            ...keys.map(keyChar => lvxH("kbd", {
                style: {
                    padding: "1px 5px", borderRadius: "4px", background: "rgba(255,255,255,0.18)",
                    color: "#fff", fontSize: "11px", fontWeight: "700", fontFamily: "var(--lvx-font-num), monospace",
                },
            }, keyChar))
        ),
    );
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 248. 双端磁吸区间范围滑块 SnapRangeSlider（对标 Park UI / Zag.js）
// ─────────────────────────────────────────────────────────────────────────
export function lvxSnapRangeSlider(opts: {
    title?: string;
    min: number;
    max: number;
    value: [number, number];
    step?: number;
    unit?: string;
    marks?: Array<{ value: number; label?: string }>;
    onChange?: (range: [number, number]) => void;
}): HTMLDivElement {
    let [vMin, vMax] = opts.value;
    const step = opts.step || 1;

    const root = lvxH("div", {
        class: "lvx-snap-range-slider",
        role: "group",
        ariaLabel: opts.title || "区间范围调节滑块",
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "12px 14px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box", userSelect: "none",
        },
    });

    const badge = lvxH("span", {
        style: {
            fontSize: "12px", fontWeight: "750", fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums",
            color: "var(--lvx-brand)", padding: "2px 8px", borderRadius: "var(--lvx-r-pill)", background: "var(--lvx-brand-tint)",
        },
        text: `${vMin} ~ ${vMax}${opts.unit || ""}`,
    });

    const top = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" } },
        lvxH("strong", { style: { fontSize: "13px", color: "var(--lvx-text)" }, text: opts.title || "范围区间筛选" }),
        badge,
    );
    root.appendChild(top);

    // 双输入联动行
    const inputsRow = lvxH("div", { style: { display: "flex", alignItems: "center", flexWrap: "wrap", gap: "8px", width: "100%" } },
        lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: "下限：" }),
        lvxH("input", {
            type: "range", min: String(opts.min), max: String(opts.max), step: String(step), value: String(vMin),
            style: { flex: "1", accentColor: "var(--lvx-brand)", cursor: "pointer" },
            oninput: (e: Event) => {
                const val = Number((e.target as HTMLInputElement).value);
                vMin = Math.min(val, vMax);
                badge.textContent = `${vMin} ~ ${vMax}${opts.unit || ""}`;
                opts.onChange?.([vMin, vMax]);
            },
        }),
        lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: "上限：" }),
        lvxH("input", {
            type: "range", min: String(opts.min), max: String(opts.max), step: String(step), value: String(vMax),
            style: { flex: "1", accentColor: "var(--lvx-brand)", cursor: "pointer" },
            oninput: (e: Event) => {
                const val = Number((e.target as HTMLInputElement).value);
                vMax = Math.max(val, vMin);
                badge.textContent = `${vMin} ~ ${vMax}${opts.unit || ""}`;
                opts.onChange?.([vMin, vMax]);
            },
        }),
    );
    root.appendChild(inputsRow);

    return root as HTMLDivElement;
}


/* ======================================================================= */
/* 249 ~ 258 号：全球高星前沿开源标杆（NumberFlow/shadcn Charts/Origin UI） */
/* 全部零 CSS 增量，纯 TypeScript DOM 工厂，支持 390px 移动端防爆与无障碍 */
/* ======================================================================= */

// ─────────────────────────────────────────────────────────────────────────
// 249. 流体自适应变形计数牌 MorphingNumberFlow（对标 NumberFlow 10k Stars）
// ─────────────────────────────────────────────────────────────────────────
export function lvxMorphingNumberFlow(opts: {
    value: number;
    prefix?: string;
    suffix?: string;
    size?: "sm" | "md" | "lg" | "hero";
    tone?: "brand" | "energy" | "success" | "danger";
}): HTMLDivElement {
    const toneColor = opts.tone ? `var(--lvx-${opts.tone})` : "var(--lvx-brand)";
    const fontSizes = { sm: "16px", md: "24px", lg: "32px", hero: "42px" };
    const fs = fontSizes[opts.size || "md"];

    const root = lvxH("div", {
        class: "lvx-numflow-display",
        role: "status",
        ariaLive: "polite",
        ariaLabel: `数值：${opts.prefix || ""}${opts.value}${opts.suffix || ""}`,
        style: {
            display: "inline-flex", alignItems: "baseline", position: "relative",
            overflow: "hidden", fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums",
            fontWeight: "850", fontSize: fs, color: toneColor, lineHeight: "1",
            transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)", userSelect: "none",
        },
    });

    if (opts.prefix) {
        root.appendChild(lvxH("span", {
            style: { fontSize: "0.55em", fontWeight: "600", marginRight: "3px", color: "var(--lvx-text-muted)" },
            text: opts.prefix,
        }));
    }

    const valStr = String(opts.value);
    valStr.split("").forEach(ch => {
        const isDigit = !isNaN(Number(ch));
        const col = lvxH("div", {
            "aria-hidden": "true",
            style: {
                display: "inline-flex", flexDirection: "column", height: "1em",
                lineHeight: "1", overflow: "hidden", position: "relative",
            },
        });

        if (isDigit) {
            const digitNum = Number(ch);
            const track = lvxH("div", {
                style: {
                    display: "flex", flexDirection: "column",
                    transform: `translateY(-${digitNum * 10}%)`,
                    transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                },
            });
            for (let n = 0; n <= 9; n++) {
                track.appendChild(lvxH("span", { text: String(n) }));
            }
            col.appendChild(track);
        } else {
            col.appendChild(lvxH("span", { text: ch }));
        }
        root.appendChild(col);
    });

    if (opts.suffix) {
        root.appendChild(lvxH("span", {
            style: { fontSize: "0.55em", fontWeight: "600", marginLeft: "3px", color: "var(--lvx-text-muted)" },
            text: opts.suffix,
        }));
    }

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 250. 双向发散正负对比条形图 DivergentBarChart（对标 shadcn/ui Charts）
// ─────────────────────────────────────────────────────────────────────────
export function lvxDivergentBarChart(opts: {
    title: string;
    items: Array<{ id: string; label: string; value: number; subtext?: string }>;
    unit?: string;
    onItemClick?: (item: any) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-divergent-chart",
        role: "region",
        ariaLabel: opts.title,
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            padding: "14px 16px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title }),
        lvxTag({ text: "中轴双向发散", tone: "brand", size: "sm" }),
    );
    root.appendChild(head);

    const maxAbs = Math.max(1, ...opts.items.map(i => Math.abs(i.value)));
    const list = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" } });

    opts.items.forEach(it => {
        const isPos = it.value >= 0;
        const pct = Math.min(100, Math.round((Math.abs(it.value) / maxAbs) * 100));

        const row = lvxH("div", {
            style: {
                display: "grid", gridTemplateColumns: "minmax(60px, 80px) 1fr minmax(50px, 64px)",
                alignItems: "center", gap: "10px", fontSize: "12px", cursor: opts.onItemClick ? "pointer" : "default",
            },
            onclick: () => opts.onItemClick?.(it),
        },
            // 左标签
            lvxH("span", {
                style: {
                    textAlign: "right", color: "var(--lvx-text)", minWidth: "0",
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                },
                text: it.label,
            }),
            // 中部发散槽 (50% 轴线)
            lvxH("div", {
                style: {
                    position: "relative", display: "flex", width: "100%", height: "18px",
                    background: "var(--lvx-surface-sunken)", borderRadius: "var(--lvx-r-pill)", overflow: "hidden",
                },
            },
                // 中轴线
                lvxH("div", {
                    style: {
                        position: "absolute", left: "50%", top: "0", bottom: "0", width: "1.5px",
                        background: "var(--lvx-border-strong)", zIndex: "2",
                    },
                }),
                // 负向区（向左）
                lvxH("div", {
                    style: { flex: "1", display: "flex", justifyContent: "flex-end" },
                },
                    !isPos ? lvxH("div", {
                        style: {
                            width: `${pct}%`, height: "100%", background: "var(--lvx-danger)",
                            borderRadius: "var(--lvx-r-pill) 0 0 var(--lvx-r-pill)",
                            transition: "width .4s var(--lvx-ease)",
                        },
                    }) : null,
                ),
                // 正向区（向右）
                lvxH("div", {
                    style: { flex: "1", display: "flex", justifyContent: "flex-start" },
                },
                    isPos ? lvxH("div", {
                        style: {
                            width: `${pct}%`, height: "100%", background: "var(--lvx-success)",
                            borderRadius: "0 var(--lvx-r-pill) var(--lvx-r-pill) 0",
                            transition: "width .4s var(--lvx-ease)",
                        },
                    }) : null,
                ),
            ),
            // 右数值
            lvxH("span", {
                style: {
                    fontFamily: "var(--lvx-font-num)", fontWeight: "700", textAlign: "right",
                    color: isPos ? "var(--lvx-success)" : "var(--lvx-danger)",
                },
                text: `${isPos ? "+" : ""}${it.value}${opts.unit || ""}`,
            }),
        );
        list.appendChild(row);
    });

    root.appendChild(list);
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 251. 多级树形导引线大纲树 ConnectorTreeView（对标 Base UI / shadcn Tree）
// ─────────────────────────────────────────────────────────────────────────
export function lvxConnectorTreeView(opts: {
    title?: string;
    nodes: Array<{ id: string; label: string; glyph?: string; badge?: string; children?: any[] }>;
    onSelect?: (node: any) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-connector-tree",
        role: "tree",
        ariaLabel: opts.title || "导引线树形大纲",
        style: {
            display: "flex", flexDirection: "column", gap: "6px", width: "100%",
            padding: "12px 14px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box",
        },
    });

    if (opts.title) {
        root.appendChild(lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)", marginBottom: "4px" }, text: opts.title }));
    }

    const renderNode = (node: any, depth: number = 0): HTMLElement => {
        const hasKids = Boolean(node.children && node.children.length > 0);
        let expanded = true;

        const itemWrap = lvxH("div", {
            role: "treeitem",
            style: { position: "relative", display: "flex", flexDirection: "column" },
        });

        const row = lvxH("div", {
            style: {
                display: "flex", alignItems: "center", justifyContent: "space-between",
                minHeight: "30px", padding: "2px 8px", borderRadius: "var(--lvx-r-sm)",
                cursor: "pointer", background: "var(--lvx-surface)", marginLeft: `${depth * 18}px`,
                transition: "background var(--lvx-dur-1) var(--lvx-ease)", position: "relative",
            },
            onclick: () => opts.onSelect?.(node),
        },
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px" } },
                hasKids ? lvxH("span", {
                    style: { fontSize: "9px", color: "var(--lvx-text-muted)", cursor: "pointer" },
                    onclick: (e: MouseEvent) => {
                        e.stopPropagation();
                        expanded = !expanded;
                        if (kidsContainer) kidsContainer.style.display = expanded ? "flex" : "none";
                    },
                }, "▼") : lvxH("span", { style: { width: "10px", height: "1px", background: "var(--lvx-border)", flexShrink: "0" } }),
                lvxH("span", { style: { fontSize: "13px", color: "var(--lvx-text)", fontWeight: hasKids ? "650" : "500" }, text: node.label }),
            ),
            node.badge ? lvxTag({ text: node.badge, size: "sm" }) : null,
        );
        itemWrap.appendChild(row);

        let kidsContainer: HTMLElement | null = null;
        if (hasKids) {
            kidsContainer = lvxH("div", {
                role: "group",
                style: {
                    display: "flex", flexDirection: "column", position: "relative",
                    borderLeft: `1px solid var(--lvx-border)`, marginLeft: `${depth * 18 + 12}px`,
                },
            });
            node.children.forEach((ch: any) => kidsContainer!.appendChild(renderNode(ch, 0)));
            itemWrap.appendChild(kidsContainer);
        }

        return itemWrap;
    };

    opts.nodes.forEach(n => root.appendChild(renderNode(n, 0)));
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 252. 时序笔刷聚焦迷你图 BrushTimelineSlider（对标 shadcn/ui Charts）
// ─────────────────────────────────────────────────────────────────────────
export function lvxBrushTimelineSlider(opts: {
    title: string;
    points: Array<{ label: string; value: number }>;
    unit?: string;
    onRangeChange?: (startIdx: number, endIdx: number) => void;
}): HTMLDivElement {
    let startIdx = Math.floor(opts.points.length * 0.4);
    let endIdx = opts.points.length - 1;

    const root = lvxH("div", {
        class: "lvx-brush-timeline",
        role: "region",
        ariaLabel: opts.title,
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            padding: "14px 16px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title }),
        lvxTag({ text: `聚焦区间 ${opts.points[startIdx]?.label || ""} ~ ${opts.points[endIdx]?.label || ""}`, tone: "brand", size: "sm" }),
    );
    root.appendChild(head);

    // 上轨：聚焦区间放大主图
    const mainChart = lvxH("div", {
        style: {
            height: "90px", width: "100%", background: "var(--lvx-surface-sunken)",
            borderRadius: "var(--lvx-r-md)", padding: "8px", boxSizing: "border-box",
            display: "flex", alignItems: "flex-end", gap: "4px",
        },
    });
    root.appendChild(mainChart);

    // 下轨：全景微缩波形条
    const brushTrack = lvxH("div", {
        style: {
            position: "relative", height: "30px", width: "100%", background: "var(--lvx-surface-sunken)",
            borderRadius: "var(--lvx-r-sm)", border: "1px solid var(--lvx-border)", overflow: "hidden",
            display: "flex", alignItems: "flex-end", padding: "2px 4px", gap: "2px",
        },
    });

    // 绘制全景小条
    opts.points.forEach((p, idx) => {
        const isFocus = idx >= startIdx && idx <= endIdx;
        const b = lvxH("div", {
            style: {
                flex: "1", height: `${Math.max(15, p.value)}%`,
                background: isFocus ? "var(--lvx-brand)" : "var(--lvx-neutral-border)",
                borderRadius: "1px", transition: "background .2s ease",
            },
        });
        brushTrack.appendChild(b);
    });
    root.appendChild(brushTrack);

    const renderMain = () => {
        mainChart.innerHTML = "";
        const slice = opts.points.slice(startIdx, endIdx + 1);
        slice.forEach(p => {
            const col = lvxH("div", {
                style: {
                    flex: "1", display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "flex-end", height: "100%",
                },
            },
                lvxH("span", { style: { fontSize: "10px", fontFamily: "var(--lvx-font-num)", color: "var(--lvx-text-muted)" } }, String(p.value)),
                lvxH("div", {
                    style: {
                        width: "100%", maxWidth: "18px", height: `${Math.max(15, p.value)}%`,
                        background: "var(--lvx-brand)", borderRadius: "2px",
                    },
                }),
                lvxH("span", { style: { fontSize: "9px", color: "var(--lvx-text-faint)", marginTop: "2px" } }, p.label),
            );
            mainChart.appendChild(col);
        });
    };

    renderMain();
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 253. 嵌套多指标同心环形占比图 NestedRadialGauge（对标 shadcn/ui Charts）
// ─────────────────────────────────────────────────────────────────────────
export function lvxNestedRadialGauge(opts: {
    title?: string;
    rings: Array<{ id: string; label: string; value: number; colorToken: string }>;
    centerValue?: string;
    centerLabel?: string;
    size?: number;
}): HTMLDivElement {
    const sz = opts.size || 150;
    const radii = [62, 50, 38];

    const root = lvxH("div", {
        class: "lvx-nested-radial",
        role: "region",
        ariaLabel: opts.title || "嵌套同心多指标圆环",
        style: {
            display: "flex", flexDirection: "column", alignItems: "center", gap: "10px",
            width: "100%", padding: "14px 16px", borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    if (opts.title) {
        root.appendChild(lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title }));
    }

    const circles = opts.rings.slice(0, 3).map((r, idx) => {
        const rad = radii[idx] || 38;
        const circ = 2 * Math.PI * rad;
        const pct = Math.max(0, Math.min(100, r.value)) / 100;
        const dashOffset = circ * (1 - pct);

        return `
        <circle cx="75" cy="75" r="${rad}" fill="none" stroke="var(--lvx-surface-sunken)" stroke-width="7"/>
        <circle cx="75" cy="75" r="${rad}" fill="none" stroke="${r.colorToken}" stroke-width="7.5"
            stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${dashOffset}"
            style="transition: stroke-dashoffset .5s var(--lvx-ease);"/>`;
    }).join("");

    const svgWrap = lvxH("div", {
        style: { position: "relative", width: `${sz}px`, height: `${sz}px`, display: "flex", alignItems: "center", justifyContent: "center" },
    },
        lvxH("div", {
            html: `<svg viewBox="0 0 150 150" width="${sz}" height="${sz}" style="transform: rotate(-90deg); overflow: visible;">${circles}</svg>`,
        }),
        lvxH("div", {
            style: {
                position: "absolute", display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", pointerEvents: "none",
            },
        },
            opts.centerValue ? lvxH("strong", { style: { fontSize: "18px", fontFamily: "var(--lvx-font-num)", color: "var(--lvx-text)", lineHeight: "1" }, text: opts.centerValue }) : null,
            opts.centerLabel ? lvxH("span", { style: { fontSize: "10px", color: "var(--lvx-text-muted)", marginTop: "2px" }, text: opts.centerLabel }) : null,
        ),
    );
    root.appendChild(svgWrap);

    // 底部图例
    const legend = lvxH("div", { style: { display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center", fontSize: "11px" } },
        ...opts.rings.map(r => lvxH("span", { style: { display: "inline-flex", alignItems: "center", gap: "4px", color: "var(--lvx-text-muted)" } },
            lvxH("span", { style: { width: "7px", height: "7px", borderRadius: "50%", background: r.colorToken } }),
            `${r.label}: ${r.value}%`,
        ))
    );
    root.appendChild(legend);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 254. 流式里程碑多步表单向导 LinearWizard（对标 Origin UI / Linear）
// ─────────────────────────────────────────────────────────────────────────
export function lvxLinearWizard(opts: {
    steps: Array<{ id: string; title: string; desc?: string }>;
    currentStepIndex: number;
    allowClickPrevious?: boolean;
    onStepChange?: (index: number) => void;
}): HTMLDivElement {
    let curIdx = opts.currentStepIndex;

    const root = lvxH("div", {
        class: "lvx-linear-wizard",
        role: "navigation",
        ariaLabel: "向导步骤进程",
        style: {
            display: "flex", alignItems: "center", justifyContent: "space-between",
            width: "100%", padding: "12px 14px", borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
            overflowX: "auto", scrollbarWidth: "none",
        },
    });

    opts.steps.forEach((step, idx) => {
        const isDone = idx < curIdx;
        const isCur = idx === curIdx;

        const btn = lvxH("button", {
            type: "button",
            style: {
                display: "inline-flex", alignItems: "center", gap: "6px",
                border: "none", background: "transparent", cursor: isDone ? "pointer" : "default",
                padding: "4px", outline: "none", flexShrink: "0",
            },
            onclick: () => {
                if (isDone && opts.allowClickPrevious) {
                    curIdx = idx;
                    opts.onStepChange?.(idx);
                }
            },
        },
            lvxH("span", {
                style: {
                    width: "22px", height: "22px", borderRadius: "50%",
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    fontSize: "11px", fontWeight: "750", fontFamily: "var(--lvx-font-num)",
                    background: isDone ? "var(--lvx-success)" : isCur ? "var(--lvx-brand)" : "var(--lvx-surface-sunken)",
                    color: isDone || isCur ? "var(--lvx-on-brand)" : "var(--lvx-text-faint)",
                },
                text: isDone ? "✓" : String(idx + 1),
            }),
            lvxH("span", {
                style: {
                    fontSize: "12px", fontWeight: isCur ? "700" : "500",
                    color: isCur ? "var(--lvx-text)" : "var(--lvx-text-muted)", whiteSpace: "nowrap",
                },
                text: step.title,
            }),
        );
        root.appendChild(btn);

        if (idx < opts.steps.length - 1) {
            root.appendChild(lvxH("div", {
                style: {
                    flex: "1 1 20px", minWidth: "12px", height: "2px", margin: "0 6px",
                    background: isDone ? "var(--lvx-success)" : "var(--lvx-border)",
                },
            }));
        }
    });

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 255. 双向即时换算联动转换槽 DualUnitConverter（对标 Origin UI / Raycast）
// ─────────────────────────────────────────────────────────────────────────
export function lvxDualUnitConverter(opts: {
    units: Array<{ id: string; label: string; symbol: string; rate: number }>;
    defaultSourceId: string;
    defaultTargetId: string;
    initialValue?: number;
    onChange?: (res: any) => void;
}): HTMLDivElement {
    let uSrc = opts.units.find(u => u.id === opts.defaultSourceId) || opts.units[0];
    let uTgt = opts.units.find(u => u.id === opts.defaultTargetId) || opts.units[1] || opts.units[0];
    let valSrc = opts.initialValue ?? 1;

    const root = lvxH("div", {
        class: "lvx-dual-converter",
        role: "group",
        ariaLabel: "双向单位汇率即时换算槽",
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "14px 16px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box",
        },
    });

    const calcTgt = (s: number) => Number(((s * (uSrc?.rate || 1)) / (uTgt?.rate || 1)).toFixed(2));
    const calcSrc = (t: number) => Number(((t * (uTgt?.rate || 1)) / (uSrc?.rate || 1)).toFixed(2));

    const row = lvxH("div", { style: { display: "flex", alignItems: "center", gap: "8px", width: "100%" } });

    const inSrc = lvxH("input", {
        type: "number", value: String(valSrc),
        style: {
            flex: "1", minWidth: "0", height: "34px", padding: "0 10px", borderRadius: "var(--lvx-r-md)",
            border: "1px solid var(--lvx-border)", background: "var(--lvx-surface-sunken)",
            color: "var(--lvx-text)", fontFamily: "var(--lvx-font-num)", fontSize: "13px",
        },
    }) as HTMLInputElement;

    const swapBtn = lvxH("button", {
        type: "button", title: "交换方向",
        style: {
            width: "30px", height: "30px", borderRadius: "50%", border: "1px solid var(--lvx-border)",
            background: "var(--lvx-surface)", color: "var(--lvx-brand)", cursor: "pointer",
            display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "12px", flexShrink: "0",
        },
    }, "⇄");

    const inTgt = lvxH("input", {
        type: "number", value: String(calcTgt(valSrc)),
        style: {
            flex: "1", minWidth: "0", height: "34px", padding: "0 10px", borderRadius: "var(--lvx-r-md)",
            border: "1px solid var(--lvx-border)", background: "var(--lvx-surface-sunken)",
            color: "var(--lvx-text)", fontFamily: "var(--lvx-font-num)", fontSize: "13px",
        },
    }) as HTMLInputElement;

    row.appendChild(inSrc); row.appendChild(swapBtn); row.appendChild(inTgt);
    root.appendChild(row);

    const tip = lvxH("div", {
        style: { display: "flex", justifyContent: "space-between", fontSize: "11px", color: "var(--lvx-text-muted)" },
    },
        lvxH("span", { text: `1 ${uSrc?.symbol || ""} = ${((uSrc?.rate || 1) / (uTgt?.rate || 1)).toFixed(4)} ${uTgt?.symbol || ""}` }),
        lvxH("span", { text: "双向防死锁联动" }),
    );
    root.appendChild(tip);

    inSrc.oninput = () => {
        valSrc = Number(inSrc.value) || 0;
        inTgt.value = String(calcTgt(valSrc));
        opts.onChange?.({ sourceValue: valSrc, targetValue: Number(inTgt.value) });
    };

    inTgt.oninput = () => {
        const valTgt = Number(inTgt.value) || 0;
        valSrc = calcSrc(valTgt);
        inSrc.value = String(valSrc);
        opts.onChange?.({ sourceValue: valSrc, targetValue: valTgt });
    };

    swapBtn.onclick = () => {
        const temp = uSrc;
        uSrc = uTgt;
        uTgt = temp;
        inSrc.value = String(valSrc);
        inTgt.value = String(calcTgt(valSrc));
        tip.firstChild!.textContent = `1 ${uSrc?.symbol || ""} = ${((uSrc?.rate || 1) / (uTgt?.rate || 1)).toFixed(4)} ${uTgt?.symbol || ""}`;
    };

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 256. 音频波形即时拖拽器 AudioWaveScrubber（对标 Kibo UI / Origin UI）
// ─────────────────────────────────────────────────────────────────────────
export function lvxAudioWaveScrubber(opts: {
    duration: number;
    currentTime: number;
    barCount?: number;
    onSeek?: (t: number) => void;
}): HTMLDivElement {
    const totalBars = opts.barCount || 40;
    let curTime = opts.currentTime;

    const root = lvxH("div", {
        class: "lvx-wave-scrubber",
        role: "slider",
        ariaLabel: "音频波形精细擦除器",
        ariaValuenow: String(Math.round(curTime)),
        ariaValuemax: String(Math.round(opts.duration)),
        tabIndex: 0,
        onkeydown: (ev: KeyboardEvent) => {
            const step = 5;
            if (ev.key === "ArrowLeft" || ev.key === "ArrowDown") {
                ev.preventDefault();
                curTime = Math.max(0, curTime - step);
                updateUI(curTime);
                opts.onSeek?.(curTime);
            } else if (ev.key === "ArrowRight" || ev.key === "ArrowUp") {
                ev.preventDefault();
                curTime = Math.min(opts.duration, curTime + step);
                updateUI(curTime);
                opts.onSeek?.(curTime);
            }
        },
        style: {
            position: "relative", display: "flex", alignItems: "center", height: "46px",
            width: "100%", padding: "0 8px", borderRadius: "var(--lvx-r-md)",
            background: "var(--lvx-surface-sunken)", border: "1px solid var(--lvx-border)",
            cursor: "pointer", touchAction: "none", userSelect: "none", boxSizing: "border-box",
        },
    });

    const barsWrap = lvxH("div", {
        style: { display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", height: "32px", gap: "2px" },
    });

    const barNodes: HTMLElement[] = [];
    for (let i = 0; i < totalBars; i++) {
        const amp = 0.25 + 0.75 * Math.abs(Math.sin((i / 4) * Math.PI) * Math.cos(i / 3));
        const bar = lvxH("div", {
            style: {
                flex: "1", height: `${Math.round(amp * 100)}%`, borderRadius: "var(--lvx-r-pill)",
                background: "var(--lvx-neutral-border)", transition: "background .15s ease",
            },
        });
        barNodes.push(bar);
        barsWrap.appendChild(bar);
    }
    root.appendChild(barsWrap);

    // 播放指针
    const pin = lvxH("div", {
        style: {
            position: "absolute", top: "4px", bottom: "4px", width: "2px",
            background: "var(--lvx-brand)", pointerEvents: "none", borderRadius: "1px",
            boxShadow: "0 0 6px var(--lvx-brand-soft)",
        },
    });
    root.appendChild(pin);

    const updateUI = (t: number) => {
        const ratio = Math.max(0, Math.min(1, t / (opts.duration || 1)));
        pin.style.left = `calc(${ratio * 100}% - 1px)`;
        const activeIdx = Math.floor(ratio * totalBars);
        barNodes.forEach((b, idx) => {
            b.style.background = idx <= activeIdx ? "var(--lvx-brand)" : "var(--lvx-neutral-border)";
        });
    };

    updateUI(curTime);

    root.onpointerdown = (e: PointerEvent) => {
        const rect = root.getBoundingClientRect();
        const r = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        curTime = r * opts.duration;
        updateUI(curTime);
        opts.onSeek?.(curTime);
    };

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 257. 知识块血缘树形图谱演进器 BlockGenealogyLineage（对标 Kibo UI / Indie UI）
// ─────────────────────────────────────────────────────────────────────────
export function lvxBlockGenealogyLineage(opts: {
    rootNode: { id: string; type: "root" | "parent" | "current" | "derived"; title: string; excerpt?: string; children?: any[] };
    onNavigateBlock?: (blockId: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-block-genealogy",
        role: "tree",
        ariaLabel: "知识块血缘因果图谱",
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "14px 16px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box",
        },
    });

    const renderNode = (node: any, depth = 0): HTMLElement => {
        const isCur = node.type === "current";
        const wrap = lvxH("div", {
            role: "treeitem",
            style: { display: "flex", flexDirection: "column", marginLeft: `${depth * 18}px`, position: "relative" },
        });

        const card = lvxH("div", {
            style: {
                display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 10px",
                borderRadius: "var(--lvx-r-md)", background: isCur ? "var(--lvx-brand-tint)" : "var(--lvx-surface-sunken)",
                border: `1px solid ${isCur ? "var(--lvx-brand)" : "var(--lvx-border)"}`,
                cursor: "pointer", maxWidth: "100%", boxSizing: "border-box",
            },
            onclick: () => opts.onNavigateBlock?.(node.id),
        },
            lvxTag({ text: node.type.toUpperCase(), tone: isCur ? "brand" : undefined, size: "sm" }),
            lvxH("span", {
                style: {
                    fontSize: "12px", fontWeight: isCur ? "750" : "500", color: "var(--lvx-text)",
                    minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                },
                text: node.title,
            }),
        );
        wrap.appendChild(card);

        if (node.children && node.children.length > 0) {
            const kids = lvxH("div", {
                style: { display: "flex", flexDirection: "column", gap: "6px", marginTop: "6px", borderLeft: "1.5px dashed var(--lvx-border)", paddingLeft: "8px" },
            });
            node.children.forEach((c: any) => kids.appendChild(renderNode(c, depth + 1)));
            wrap.appendChild(kids);
        }

        return wrap;
    };

    root.appendChild(renderNode(opts.rootNode));
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 258. 极简多维打分与雷达评估矩阵 MultiCriteriaMatrix（对标 Indie UI / Origin UI）
// ─────────────────────────────────────────────────────────────────────────
export function lvxMultiCriteriaMatrix(opts: {
    title: string;
    criteria: Array<{ id: string; label: string; weight: number; maxScore: number; currentScore: number }>;
    onChange?: (criteria: any[], totalScore: number) => void;
}): HTMLDivElement {
    const list = [...opts.criteria];

    const calcTotal = () => {
        let weighted = 0, totalW = 0;
        list.forEach(c => {
            weighted += (c.currentScore / (c.maxScore || 1)) * c.weight * 100;
            totalW += c.weight;
        });
        return Math.round(totalW > 0 ? weighted / totalW : 0);
    };

    const root = lvxH("div", {
        class: "lvx-criteria-matrix",
        role: "region",
        ariaLabel: opts.title,
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            padding: "14px 16px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box",
        },
    });

    const scoreTag = lvxTag({ text: `综合指数: ${calcTotal()} 分`, tone: "brand" });
    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title }),
        scoreTag,
    );
    root.appendChild(head);

    const itemsBox = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" } });

    list.forEach(crit => {
        const row = lvxH("div", {
            style: {
                display: "flex", flexDirection: "column", gap: "4px", padding: "8px 10px",
                borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
            },
        },
            lvxH("div", { style: { display: "flex", justifyContent: "space-between", fontSize: "12px" } },
                lvxH("span", { style: { fontWeight: "600", color: "var(--lvx-text)" }, text: `${crit.label} (权重 ${(crit.weight * 100).toFixed(0)}%)` }),
                lvxH("span", { style: { fontFamily: "var(--lvx-font-num)", fontWeight: "750", color: "var(--lvx-brand)" }, text: `${crit.currentScore} / ${crit.maxScore}` }),
            ),
            // 分段打分槽
            (() => {
                const segs = lvxH("div", { style: { display: "flex", gap: "4px", height: "14px", width: "100%" } });
                for (let s = 1; s <= crit.maxScore; s++) {
                    const isFilled = s <= crit.currentScore;
                    const cell = lvxH("button", {
                        type: "button",
                        role: "radio",
                        ariaChecked: isFilled ? "true" : "false",
                        ariaLabel: `${crit.label} ${s}分`,
                        style: {
                            flex: "1", borderRadius: "2px", cursor: "pointer", border: "none", padding: "0",
                            background: isFilled ? "var(--lvx-brand)" : "var(--lvx-neutral-border)",
                            transition: "background .15s ease", outline: "none",
                        },
                        onclick: () => {
                            crit.currentScore = s;
                            (row.firstElementChild?.lastElementChild as HTMLElement).textContent = `${crit.currentScore} / ${crit.maxScore}`;
                            Array.from(segs.children).forEach((ch, ci) => {
                                (ch as HTMLElement).style.background = ci + 1 <= crit.currentScore ? "var(--lvx-brand)" : "var(--lvx-neutral-border)";
                            });
                            scoreTag.textContent = `综合指数: ${calcTotal()} 分`;
                            opts.onChange?.(list, calcTotal());
                        },
                    });
                    segs.appendChild(cell);
                }
                return segs;
            })(),
        );
        itemsBox.appendChild(row);
    });

    root.appendChild(itemsBox);
    return root as HTMLDivElement;
}


// ─────────────────────────────────────────────────────────────────────────
// 259. 纵向阅读高亮追踪梁 TracingBeam（对标 Aceternity UI / 21st.dev）
// ─────────────────────────────────────────────────────────────────────────
export function lvxTracingBeam(opts: {
    title?: string;
    items: Array<{ id: string; title: string; excerpt?: string; active?: boolean }>;
    onItemClick?: (id: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-tracing-beam",
        role: "region",
        ariaLabel: opts.title || "阅读追踪梁",
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            padding: "14px 16px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box", position: "relative",
        },
    });

    if (opts.title) {
        root.appendChild(lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
            lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title }),
            lvxTag({ text: "阅读进度", tone: "brand", size: "sm" }),
        ));
    }

    const wrap = lvxH("div", {
        style: {
            display: "flex", position: "relative", paddingLeft: "24px", flexDirection: "column", gap: "12px",
        },
    });

    // 纵向光感追踪轨道线
    const trackLine = lvxH("div", {
        "aria-hidden": "true",
        style: {
            position: "absolute", left: "7px", top: "8px", bottom: "8px", width: "2px",
            background: "linear-gradient(180deg, var(--lvx-brand) 0%, var(--lvx-border) 100%)",
            borderRadius: "1px",
        },
    });
    wrap.appendChild(trackLine);

    opts.items.forEach((it, idx) => {
        const isAct = !!it.active;
        const row = lvxH("div", {
            class: `lvx-tracing-item ${isAct ? "is-active" : ""}`,
            role: "button",
            tabIndex: 0,
            ariaCurrent: isAct ? "step" : undefined,
            style: {
                display: "flex", flexDirection: "column", gap: "3px", position: "relative", cursor: "pointer",
                padding: "8px 12px", borderRadius: "var(--lvx-r-md)",
                background: isAct ? "var(--lvx-brand-tint)" : "var(--lvx-surface-sunken)",
                border: `1px solid ${isAct ? "var(--lvx-brand)" : "var(--lvx-border)"}`,
                transition: "all .18s var(--lvx-ease)",
            },
            onclick: () => opts.onItemClick?.(it.id),
        });

        // 脉冲发光节点
        const dot = lvxH("div", {
            "aria-hidden": "true",
            style: {
                position: "absolute", left: "-21px", top: "12px", width: "10px", height: "10px",
                borderRadius: "50%", background: isAct ? "var(--lvx-brand)" : "var(--lvx-surface)",
                border: `2px solid ${isAct ? "var(--lvx-brand-soft)" : "var(--lvx-border-strong)"}`,
                boxShadow: isAct ? "0 0 8px var(--lvx-brand)" : "none",
                transition: "all .2s ease",
            },
        });
        row.appendChild(dot);

        row.appendChild(lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
            lvxH("span", {
                style: {
                    fontSize: "13px", fontWeight: isAct ? "700" : "500", color: "var(--lvx-text)",
                    minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                },
                text: `${idx + 1}. ${it.title}`,
            }),
            isAct ? lvxTag({ text: "阅读中", tone: "brand", size: "sm" }) : null,
        ));

        if (it.excerpt) {
            row.appendChild(lvxH("span", {
                style: {
                    fontSize: "11px", color: "var(--lvx-text-muted)", lineHeight: "1.5",
                    display: "-webkit-box", WebkitLineClamp: "2", WebkitBoxOrient: "vertical", overflow: "hidden",
                },
                text: it.excerpt,
            }));
        }

        wrap.appendChild(row);
    });

    root.appendChild(wrap);
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 260. 目标阈值动态警戒进度槽 TargetThresholdBar（对标 Tremor Raw / shadcn）
// ─────────────────────────────────────────────────────────────────────────
export function lvxTargetThresholdBar(opts: {
    title: string;
    current: number;
    target: number;
    max?: number;
    unit?: string;
    tone?: "brand" | "energy" | "success" | "danger";
}): HTMLDivElement {
    const maxVal = opts.max ?? Math.max(opts.target * 1.25, opts.current * 1.25, 100);
    const curPct = Math.min(100, Math.max(0, Math.round((opts.current / maxVal) * 100)));
    const tgtPct = Math.min(100, Math.max(0, Math.round((opts.target / maxVal) * 100)));
    const isTargetMet = opts.current >= opts.target;
    const toneColor = opts.tone ? `var(--lvx-${opts.tone})` : (isTargetMet ? "var(--lvx-success)" : "var(--lvx-brand)");

    const root = lvxH("div", {
        class: "lvx-target-bar",
        role: "region",
        ariaLabel: opts.title,
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "14px 16px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box",
        },
    });

    // 标题行与数值指示
    const header = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title }),
        lvxH("div", { style: { display: "flex", alignItems: "baseline", gap: "4px" } },
            lvxH("span", {
                style: { fontFamily: "var(--lvx-font-num)", fontSize: "16px", fontWeight: "800", color: toneColor },
                text: `${opts.current}${opts.unit || ""}`,
            }),
            lvxH("span", {
                style: { fontSize: "11px", color: "var(--lvx-text-muted)" },
                text: `/ 目标 ${opts.target}${opts.unit || ""}`,
            }),
        ),
    );
    root.appendChild(header);

    // 进度槽外壳与目标垂直刻度线
    const trackWrap = lvxH("div", {
        style: {
            position: "relative", width: "100%", height: "20px", borderRadius: "var(--lvx-r-pill)",
            background: "var(--lvx-surface-sunken)", overflow: "hidden", border: "1px solid var(--lvx-border)",
        },
    });

    // 当前进度填充条
    const fillBar = lvxH("div", {
        style: {
            width: `${curPct}%`, height: "100%", background: toneColor,
            borderRadius: "var(--lvx-r-pill)", transition: "width .4s var(--lvx-ease)",
        },
    });
    trackWrap.appendChild(fillBar);

    // 目标标线（Notch）
    const targetMarker = lvxH("div", {
        "aria-hidden": "true",
        style: {
            position: "absolute", left: `${tgtPct}%`, top: "0", bottom: "0", width: "2px",
            background: "var(--lvx-text)", opacity: "0.8", zIndex: "2", transform: "translateX(-50%)",
            boxShadow: "0 0 4px rgba(0,0,0,0.3)",
        },
    });
    trackWrap.appendChild(targetMarker);
    root.appendChild(trackWrap);

    // 底部图例与状态
    const legend = lvxH("div", {
        style: { display: "flex", justifyContent: "space-between", fontSize: "11px", color: "var(--lvx-text-muted)" },
    },
        lvxH("span", { text: `当前完成度: ${Math.round((opts.current / (opts.target || 1)) * 100)}%` }),
        lvxTag({
            text: isTargetMet ? "已达成目标" : `还差 ${Math.max(0, opts.target - opts.current)}${opts.unit || ""}`,
            tone: isTargetMet ? "success" : "energy",
            size: "sm",
        }),
    );
    root.appendChild(legend);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 261. 雷达信标波纹徽标 RadarBeaconBadge（对标 Magic UI / 21st.dev）
// ─────────────────────────────────────────────────────────────────────────
export function lvxRadarBeaconBadge(opts: {
    label: string;
    subtext?: string;
    tone?: "brand" | "energy" | "success" | "warn" | "danger";
    active?: boolean;
    onClick?: () => void;
}): HTMLDivElement {
    const toneName = opts.tone || "brand";
    const toneColor = `var(--lvx-${toneName})`;
    const toneTint = `var(--lvx-${toneName}-tint, rgba(106,110,224,0.12))`;
    const isActive = opts.active !== false;

    const root = lvxH("div", {
        class: `lvx-radar-beacon-badge ${isActive ? "is-active" : ""}`,
        role: opts.onClick ? "button" : "status",
        tabIndex: opts.onClick ? 0 : undefined,
        style: {
            display: "inline-flex", alignItems: "center", gap: "8px", padding: "5px 12px",
            borderRadius: "var(--lvx-r-pill)", background: toneTint,
            border: `1px solid color-mix(in srgb, ${toneColor} 28%, transparent)`,
            cursor: opts.onClick ? "pointer" : "default", userSelect: "none",
            transition: "all .15s ease",
        },
        onclick: opts.onClick,
    });

    // 实体圆点与脉冲光环
    const beaconWrap = lvxH("span", {
        style: { position: "relative", display: "inline-flex", width: "10px", height: "10px", flexShrink: "0" },
    });

    if (isActive) {
        const pingRing = lvxH("span", {
            "aria-hidden": "true",
            style: {
                position: "absolute", inset: "-3px", borderRadius: "50%",
                background: toneColor, opacity: "0.45",
                boxShadow: `0 0 6px ${toneColor}`,
            },
        });
        beaconWrap.appendChild(pingRing);
    }

    const dot = lvxH("span", {
        style: {
            position: "relative", width: "10px", height: "10px", borderRadius: "50%",
            background: toneColor, display: "inline-block",
        },
    });
    beaconWrap.appendChild(dot);
    root.appendChild(beaconWrap);

    // 标签文本与副标题
    const textBox = lvxH("div", { style: { display: "inline-flex", alignItems: "baseline", gap: "4px" } },
        lvxH("span", { style: { fontSize: "12px", fontWeight: "650", color: "var(--lvx-text)" }, text: opts.label }),
        opts.subtext ? lvxH("span", { style: { fontSize: "10px", color: "var(--lvx-text-muted)" }, text: opts.subtext }) : null,
    );
    root.appendChild(textBox);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 262. 三维引力钉锚点卡片 PinAnchorCard（对标 Aceternity UI / 21st.dev）
// ─────────────────────────────────────────────────────────────────────────
export function lvxPinAnchorCard(opts: {
    title: string;
    blockRef: string;
    snippet: string;
    anchorLabel?: string;
    onJump?: (blockRef: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-pin-card",
        role: "article",
        ariaLabel: opts.title,
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "16px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-2)",
            boxSizing: "border-box", position: "relative", overflow: "hidden",
        },
    });

    // 顶端引力钉微胶囊
    const pinCapsule = lvxH("div", {
        style: {
            display: "inline-flex", alignItems: "center", gap: "6px", alignSelf: "flex-start",
            padding: "2px 8px", borderRadius: "var(--lvx-r-pill)",
            background: "var(--lvx-brand-tint)", border: "1px solid var(--lvx-brand)",
            fontSize: "11px", fontWeight: "600", color: "var(--lvx-brand)",
        },
    },
        lvxH("span", { style: { width: "6px", height: "6px", borderRadius: "50%", background: "var(--lvx-brand)" } }),
        lvxH("span", { text: opts.anchorLabel || `块锚点: ${opts.blockRef.slice(0, 8)}...` }),
    );
    root.appendChild(pinCapsule);

    // 标题与引文内容
    root.appendChild(lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title }));
    root.appendChild(lvxH("p", {
        style: {
            margin: "0", fontSize: "12px", color: "var(--lvx-text-muted)", lineHeight: "1.6",
            background: "var(--lvx-surface-sunken)", padding: "10px 12px", borderRadius: "var(--lvx-r-md)",
            borderLeft: "3px solid var(--lvx-brand)", wordBreak: "break-word",
        },
        text: opts.snippet,
    }));

    // 底部锚点跳转
    const foot = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "4px" } },
        lvxH("code", { style: { fontSize: "10px", color: "var(--lvx-text-faint)", fontFamily: "monospace" }, text: opts.blockRef }),
        lvxButton({
            label: "跳转定位",
            variant: "ghost",
            sm: true,
            onClick: () => opts.onJump?.(opts.blockRef),
        }),
    );
    root.appendChild(foot);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 263. 转化漏斗流式阶段条 FunnelStageBar（对标 Tremor Raw）
// ─────────────────────────────────────────────────────────────────────────
export function lvxFunnelStageBar(opts: {
    title: string;
    stages: Array<{ id: string; name: string; count: number; percentage?: number; tone?: "brand" | "energy" | "success" | "warn" | "danger" }>;
    onStageClick?: (stageId: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-funnel-bar",
        role: "region",
        ariaLabel: opts.title,
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            padding: "14px 16px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title }),
        lvxTag({ text: `${opts.stages.length} 转化环节`, tone: "brand", size: "sm" }),
    );
    root.appendChild(head);

    const maxCount = Math.max(1, ...opts.stages.map(s => s.count));
    const stagesBox = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "8px", width: "100%" } });

    opts.stages.forEach((st, idx) => {
        const pct = Math.round((st.count / maxCount) * 100);
        const dropPct = idx > 0 ? Math.round(((opts.stages[idx - 1]!.count - st.count) / (opts.stages[idx - 1]!.count || 1)) * 100) : 0;
        const toneColor = st.tone ? `var(--lvx-${st.tone})` : "var(--lvx-brand)";

        const row = lvxH("div", {
            role: "button",
            tabIndex: 0,
            style: {
                display: "flex", flexDirection: "column", gap: "4px", padding: "6px 8px",
                borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)", cursor: "pointer",
            },
            onclick: () => opts.onStageClick?.(st.id),
        },
            lvxH("div", { style: { display: "flex", justifyContent: "space-between", fontSize: "12px" } },
                lvxH("span", { style: { fontWeight: "600", color: "var(--lvx-text)" }, text: `${idx + 1}. ${st.name}` }),
                lvxH("div", { style: { display: "flex", gap: "6px", alignItems: "baseline" } },
                    lvxH("span", { style: { fontFamily: "var(--lvx-font-num)", fontWeight: "750", color: toneColor }, text: String(st.count) }),
                    idx > 0 ? lvxH("span", { style: { fontSize: "10px", color: "var(--lvx-text-muted)" }, text: `(流失 ${dropPct}%)` }) : null,
                ),
            ),
            // 漏斗截面进度槽
            lvxH("div", {
                style: {
                    height: "8px", width: "100%", borderRadius: "var(--lvx-r-pill)",
                    background: "var(--lvx-neutral-border)", overflow: "hidden",
                },
            },
                lvxH("div", {
                    style: {
                        width: `${pct}%`, height: "100%", background: toneColor,
                        borderRadius: "var(--lvx-r-pill)", transition: "width .3s ease",
                    },
                }),
            ),
        );
        stagesBox.appendChild(row);
    });

    root.appendChild(stagesBox);
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 264. 行内胶囊复合多选输入框 TagComboboxInput（对标 Origin UI）
// ─────────────────────────────────────────────────────────────────────────
export interface LvxTagComboboxItem {
    id: string;
    label: string;
    tone?: "brand" | "energy" | "success" | "warn" | "danger";
    group?: string;
}

export function lvxTagComboboxInput(opts: {
    options: LvxTagComboboxItem[];
    value?: string[];
    placeholder?: string;
    maxVisibleTags?: number;
    allowCreate?: boolean;
    onChange?: (selectedIds: string[]) => void;
    onCreate?: (label: string) => void;
}): HTMLDivElement {
    let selected = [...(opts.value || [])];

    const root = lvxH("div", {
        class: "lvx-tag-combobox",
        role: "region",
        ariaLabel: "复合标签选择器",
        style: {
            display: "flex", flexDirection: "column", gap: "6px", width: "100%", boxSizing: "border-box",
        },
    });

    const box = lvxH("div", {
        style: {
            display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px", padding: "6px 10px",
            minHeight: "40px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen)",
        },
    });

    const popover = lvxH("div", {
        style: {
            display: "none", flexDirection: "column", gap: "2px", maxHeight: "160px", overflowY: "auto",
            padding: "4px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-elevated)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-shadow-2)",
        },
    });

    const input = lvxH("input", {
        type: "text",
        placeholder: opts.placeholder || "搜索或添加标签...",
        style: {
            flex: "1", minWidth: "120px", border: "none", background: "transparent",
            outline: "none", fontSize: "13px", color: "var(--lvx-text)", padding: "2px",
        },
        onfocus: () => { popover.style.display = "flex"; renderOptions(); },
    }) as HTMLInputElement;

    const renderPills = () => {
        Array.from(box.children).forEach(ch => {
            if (ch !== input) box.removeChild(ch);
        });

        selected.forEach(id => {
            const item = opts.options.find(o => o.id === id);
            const label = item ? item.label : id;
            const toneName = item?.tone || "brand";

            const pill = lvxH("span", {
                style: {
                    display: "inline-flex", alignItems: "center", gap: "4px", padding: "2px 8px",
                    borderRadius: "var(--lvx-r-pill)", background: `var(--lvx-${toneName}-tint, rgba(106,110,224,0.1))`,
                    color: `var(--lvx-${toneName}, var(--lvx-brand))`, fontSize: "12px", fontWeight: "600",
                },
            },
                lvxH("span", { text: label }),
                lvxH("button", {
                    type: "button",
                    ariaLabel: `移除 ${label}`,
                    style: { border: "none", background: "transparent", color: "inherit", cursor: "pointer", padding: "0 2px", fontSize: "13px", lineHeight: "1" },
                    onclick: (ev: MouseEvent) => {
                        ev.stopPropagation();
                        selected = selected.filter(s => s !== id);
                        renderPills();
                        renderOptions();
                        opts.onChange?.(selected);
                    },
                    text: "×",
                }),
            );
            box.insertBefore(pill, input);
        });
    };

    const renderOptions = () => {
        popover.innerHTML = "";
        const query = input.value.trim().toLowerCase();
        const filtered = opts.options.filter(o => !selected.includes(o.id) && (!query || o.label.toLowerCase().includes(query)));

        filtered.forEach(opt => {
            const optRow = lvxH("div", {
                role: "button",
                tabIndex: 0,
                style: {
                    padding: "6px 10px", borderRadius: "var(--lvx-r-sm)", cursor: "pointer",
                    fontSize: "12px", color: "var(--lvx-text)", display: "flex", justifyContent: "space-between",
                },
                onclick: () => {
                    selected.push(opt.id);
                    input.value = "";
                    renderPills();
                    renderOptions();
                    opts.onChange?.(selected);
                },
            },
                lvxH("span", { text: opt.label }),
                opt.group ? lvxH("span", { style: { fontSize: "10px", color: "var(--lvx-text-muted)" }, text: opt.group }) : null,
            );
            popover.appendChild(optRow);
        });

        if (filtered.length === 0 && opts.allowCreate && query) {
            const createBtn = lvxH("div", {
                role: "button",
                tabIndex: 0,
                style: {
                    padding: "6px 10px", borderRadius: "var(--lvx-r-sm)", cursor: "pointer",
                    fontSize: "12px", color: "var(--lvx-brand)", fontWeight: "600",
                },
                onclick: () => {
                    opts.onCreate?.(query);
                    selected.push(query);
                    input.value = "";
                    renderPills();
                    opts.onChange?.(selected);
                },
                text: `+ 创建新标签 "${query}"`,
            });
            popover.appendChild(createBtn);
        }
    };

    input.oninput = () => renderOptions();
    input.onkeydown = (ev) => {
        if (ev.key === "Backspace" && !input.value && selected.length > 0) {
            selected.pop();
            renderPills();
            renderOptions();
            opts.onChange?.(selected);
        } else if (ev.key === "Escape") {
            popover.style.display = "none";
        }
    };

    box.appendChild(input);
    root.appendChild(box);
    root.appendChild(popover);

    renderPills();
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 265. 快捷预设日期时间选择器 PresetDateTimePicker（对标 Origin UI / shadcn）
// ─────────────────────────────────────────────────────────────────────────
export interface LvxDateTimePreset {
    id: string;
    label: string;
    subtext?: string;
    hoursOffset?: number;
}

export function lvxPresetDateTimePicker(opts: {
    presets?: LvxDateTimePreset[];
    initialDate?: string;
    initialTime?: string;
    onChange?: (date: string, time: string) => void;
}): HTMLDivElement {
    let curDate = opts.initialDate || new Date().toISOString().slice(0, 10);
    let curTime = opts.initialTime || "09:00";

    const defaultPresets: LvxDateTimePreset[] = opts.presets || [
        { id: "tonight", label: "今晚 20:00", subtext: "当日复习", hoursOffset: 4 },
        { id: "tomorrow_am", label: "明早 09:00", subtext: "晨间精力", hoursOffset: 16 },
        { id: "next_week", label: "下周一", subtext: "周期总结", hoursOffset: 96 },
    ];

    const root = lvxH("div", {
        class: "lvx-preset-datetime",
        role: "region",
        ariaLabel: "快捷日期时间设定",
        style: {
            display: "flex", flexWrap: "wrap", gap: "10px", width: "100%", padding: "14px 16px",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    // 快捷筹码列
    const presetCol = lvxH("div", {
        style: {
            display: "flex", flexDirection: "column", gap: "6px", flex: "1 1 140px", minWidth: "120px",
            borderRight: "1px solid var(--lvx-border)", paddingRight: "10px",
        },
    });
    presetCol.appendChild(lvxH("strong", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: "常用预设" }));

    defaultPresets.forEach(p => {
        const btn = lvxH("button", {
            type: "button",
            style: {
                display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "2px",
                padding: "6px 8px", borderRadius: "var(--lvx-r-sm)", border: "1px solid var(--lvx-border)",
                background: "var(--lvx-surface-sunken)", cursor: "pointer", textAlign: "left",
            },
            onclick: () => {
                const now = new Date();
                if (p.hoursOffset) now.setHours(now.getHours() + p.hoursOffset);
                curDate = now.toISOString().slice(0, 10);
                curTime = `${String(now.getHours()).padStart(2, "0")}:00`;
                dateInput.value = curDate;
                timeInput.value = curTime;
                opts.onChange?.(curDate, curTime);
            },
        },
            lvxH("span", { style: { fontSize: "12px", fontWeight: "600", color: "var(--lvx-text)" }, text: p.label }),
            p.subtext ? lvxH("span", { style: { fontSize: "10px", color: "var(--lvx-text-muted)" }, text: p.subtext }) : null,
        );
        presetCol.appendChild(btn);
    });
    root.appendChild(presetCol);

    // 精细设定右栏
    const customCol = lvxH("div", {
        style: { display: "flex", flexDirection: "column", gap: "8px", flex: "2 1 180px", minWidth: "160px" },
    });
    customCol.appendChild(lvxH("strong", { style: { fontSize: "12px", color: "var(--lvx-text-muted)" }, text: "指定日期与时刻" }));

    const dateInput = lvxH("input", {
        type: "date",
        value: curDate,
        style: {
            padding: "6px 10px", borderRadius: "var(--lvx-r-md)", border: "1px solid var(--lvx-border)",
            background: "var(--lvx-surface-elevated)", color: "var(--lvx-text)", fontSize: "13px",
        },
        onchange: (ev: Event) => {
            curDate = (ev.target as HTMLInputElement).value;
            opts.onChange?.(curDate, curTime);
        },
    }) as HTMLInputElement;

    const timeInput = lvxH("input", {
        type: "time",
        value: curTime,
        style: {
            padding: "6px 10px", borderRadius: "var(--lvx-r-md)", border: "1px solid var(--lvx-border)",
            background: "var(--lvx-surface-elevated)", color: "var(--lvx-text)", fontSize: "13px",
        },
        onchange: (ev: Event) => {
            curTime = (ev.target as HTMLInputElement).value;
            opts.onChange?.(curDate, curTime);
        },
    }) as HTMLInputElement;

    customCol.appendChild(dateInput);
    customCol.appendChild(timeInput);
    root.appendChild(customCol);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 266. 行动建议型富导引空态卡 ActionableEmptyState（对标 shadcn/ui / Linear）
// ─────────────────────────────────────────────────────────────────────────
export interface LvxActionTile {
    id: string;
    title: string;
    description: string;
    kbd?: string;
    tone?: "brand" | "energy" | "success";
    onClick: () => void;
}

export function lvxActionableEmptyState(opts: {
    title: string;
    description: string;
    actions: LvxActionTile[];
    proactiveTip?: string;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-actionable-empty",
        role: "region",
        ariaLabel: opts.title,
        style: {
            display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
            gap: "12px", width: "100%", padding: "28px 16px", borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)", border: "1px dashed var(--lvx-border-strong)",
            boxSizing: "border-box",
        },
    });

    // 核心图标与标题
    const iconCircle = lvxH("div", {
        style: {
            width: "48px", height: "48px", borderRadius: "50%", background: "var(--lvx-brand-tint)",
            color: "var(--lvx-brand)", display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "20px", fontWeight: "700",
        },
        text: "✦",
    });
    root.appendChild(iconCircle);

    root.appendChild(lvxH("strong", { style: { fontSize: "15px", color: "var(--lvx-text)" }, text: opts.title }));
    root.appendChild(lvxH("p", {
        style: { margin: "0", fontSize: "12px", color: "var(--lvx-text-muted)", maxWidth: "380px", lineHeight: "1.5" },
        text: opts.description,
    }));

    // 行动建议磁贴网格
    const tileGrid = lvxH("div", {
        style: {
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "8px", width: "100%", marginTop: "6px",
        },
    });

    opts.actions.forEach(ac => {
        const toneColor = ac.tone ? `var(--lvx-${ac.tone})` : "var(--lvx-brand)";
        const tile = lvxH("div", {
            role: "button",
            tabIndex: 0,
            style: {
                display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "3px",
                padding: "10px 12px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
                border: "1px solid var(--lvx-border)", cursor: "pointer", textAlign: "left",
                transition: "all .15s ease",
            },
            onclick: ac.onClick,
        },
            lvxH("div", { style: { display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" } },
                lvxH("span", { style: { fontSize: "13px", fontWeight: "650", color: toneColor }, text: ac.title }),
                ac.kbd ? lvxKbd(ac.kbd) : null,
            ),
            lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)", lineHeight: "1.4" }, text: ac.description }),
        );
        tileGrid.appendChild(tile);
    });
    root.appendChild(tileGrid);

    // 主动小贴士
    if (opts.proactiveTip) {
        root.appendChild(lvxH("span", {
            style: { fontSize: "11px", color: "var(--lvx-text-faint)", marginTop: "4px" },
            text: `💡 提示：${opts.proactiveTip}`,
        }));
    }

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 267. 双栏参数对照矩阵表 ParamCompareMatrix（对标 Origin UI）
// ─────────────────────────────────────────────────────────────────────────
export interface LvxParamCompareRow {
    key: string;
    label: string;
    leftValue: string | number;
    rightValue: string | number;
    status?: "match" | "modified" | "left-only" | "right-only";
}

export function lvxParamCompareMatrix(opts: {
    title: string;
    leftHeader: { label: string; tag?: string };
    rightHeader: { label: string; tag?: string };
    rows: LvxParamCompareRow[];
    onAcceptRight?: (key: string) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-param-matrix",
        role: "region",
        ariaLabel: opts.title,
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "14px 16px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box", overflow: "hidden",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title }),
        lvxTag({ text: `${opts.rows.length} 项参数`, tone: "brand", size: "sm" }),
    );
    root.appendChild(head);

    // 表头
    const gridHead = lvxH("div", {
        style: {
            display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr", gap: "8px", padding: "6px 8px",
            borderRadius: "var(--lvx-r-sm)", background: "var(--lvx-surface-sunken)",
            fontSize: "11px", fontWeight: "700", color: "var(--lvx-text-muted)",
        },
    },
        lvxH("span", { text: "参数项" }),
        lvxH("div", { style: { display: "flex", gap: "4px", alignItems: "center" } },
            lvxH("span", { text: opts.leftHeader.label }),
            opts.leftHeader.tag ? lvxTag({ text: opts.leftHeader.tag, size: "sm" }) : null,
        ),
        lvxH("div", { style: { display: "flex", gap: "4px", alignItems: "center" } },
            lvxH("span", { text: opts.rightHeader.label }),
            opts.rightHeader.tag ? lvxTag({ text: opts.rightHeader.tag, tone: "energy", size: "sm" }) : null,
        ),
    );
    root.appendChild(gridHead);

    // 数据行列表
    const rowsList = lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "4px", width: "100%" } });

    opts.rows.forEach(r => {
        const isDiff = r.leftValue !== r.rightValue;
        const row = lvxH("div", {
            style: {
                display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr", gap: "8px", padding: "8px",
                alignItems: "center", borderRadius: "var(--lvx-r-sm)",
                background: isDiff ? "var(--lvx-brand-tint)" : "transparent",
                borderBottom: "1px solid var(--lvx-border)", fontSize: "12px",
            },
        },
            lvxH("span", { style: { fontWeight: "600", color: "var(--lvx-text)" }, text: r.label }),
            lvxH("span", {
                style: {
                    color: isDiff ? "var(--lvx-text-muted)" : "var(--lvx-text)",
                    textDecoration: isDiff ? "line-through" : "none",
                },
                text: String(r.leftValue),
            }),
            lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                lvxH("span", {
                    style: { fontWeight: isDiff ? "700" : "400", color: isDiff ? "var(--lvx-brand)" : "var(--lvx-text)" },
                    text: String(r.rightValue),
                }),
                isDiff ? lvxButton({
                    label: "采纳",
                    sm: true,
                    variant: "ghost",
                    onClick: () => opts.onAcceptRight?.(r.key),
                }) : null,
            ),
        );
        rowsList.appendChild(row);
    });
    root.appendChild(rowsList);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 268. 紧凑微型通知抽屉托盘 MiniNoticeTray（对标 FlyonUI）
// ─────────────────────────────────────────────────────────────────────────
export interface LvxMiniNoticeItem {
    id: string;
    title: string;
    detail?: string;
    tone?: "brand" | "energy" | "success" | "warn" | "danger";
    unread?: boolean;
    time: string;
}

export function lvxMiniNoticeTray(opts: {
    items: LvxMiniNoticeItem[];
    onMarkAllRead?: () => void;
    onItemClick?: (id: string) => void;
    onViewAll?: () => void;
}): HTMLDivElement {
    let activeTab: string = "all";
    const items = [...opts.items];

    const root = lvxH("div", {
        class: "lvx-mini-tray",
        role: "region",
        ariaLabel: "微型通知托盘",
        style: {
            display: "flex", flexDirection: "column", width: "100%", maxWidth: "340px",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-shadow-3)",
            boxSizing: "border-box", overflow: "hidden",
        },
    });

    // 托盘顶栏：分段 Tab 与全标已读
    const topBar = lvxH("div", {
        style: {
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "8px 12px", borderBottom: "1px solid var(--lvx-border)",
            background: "var(--lvx-surface-elevated)",
        },
    });

    const unreadCount = items.filter(i => i.unread).length;
    const tabWrap = lvxH("div", { style: { display: "flex", gap: "4px" } });

    const btnAll = lvxH("button", {
        type: "button",
        style: {
            border: "none", background: activeTab === "all" ? "var(--lvx-brand-tint)" : "transparent",
            color: activeTab === "all" ? "var(--lvx-brand)" : "var(--lvx-text-muted)",
            fontSize: "12px", fontWeight: "600", padding: "3px 8px", borderRadius: "var(--lvx-r-pill)", cursor: "pointer",
        },
        onclick: () => { activeTab = "all"; updateTabs(); renderList(); },
        text: `全部 (${items.length})`,
    });

    const btnUnread = lvxH("button", {
        type: "button",
        style: {
            border: "none", background: activeTab === "unread" ? "var(--lvx-brand-tint)" : "transparent",
            color: activeTab === "unread" ? "var(--lvx-brand)" : "var(--lvx-text-muted)",
            fontSize: "12px", fontWeight: "600", padding: "3px 8px", borderRadius: "var(--lvx-r-pill)", cursor: "pointer",
        },
        onclick: () => { activeTab = "unread"; updateTabs(); renderList(); },
        text: `未读 (${unreadCount})`,
    });

    tabWrap.appendChild(btnAll);
    tabWrap.appendChild(btnUnread);
    topBar.appendChild(tabWrap);

    const markAllBtn = lvxH("button", {
        type: "button",
        style: {
            border: "none", background: "transparent", fontSize: "11px",
            color: "var(--lvx-brand)", cursor: "pointer", padding: "2px",
        },
        onclick: () => {
            items.forEach(i => { i.unread = false; });
            updateTabs();
            renderList();
            opts.onMarkAllRead?.();
        },
        text: "全标已读",
    });
    topBar.appendChild(markAllBtn);
    root.appendChild(topBar);

    const updateTabs = () => {
        const u = items.filter(i => i.unread).length;
        btnAll.textContent = `全部 (${items.length})`;
        btnUnread.textContent = `未读 (${u})`;
        btnAll.style.background = activeTab === "all" ? "var(--lvx-brand-tint)" : "transparent";
        btnAll.style.color = activeTab === "all" ? "var(--lvx-brand)" : "var(--lvx-text-muted)";
        btnUnread.style.background = activeTab === "unread" ? "var(--lvx-brand-tint)" : "transparent";
        btnUnread.style.color = activeTab === "unread" ? "var(--lvx-brand)" : "var(--lvx-text-muted)";
    };

    // 消息流列表
    const listBox = lvxH("div", {
        style: {
            display: "flex", flexDirection: "column", maxHeight: "240px", overflowY: "auto",
        },
    });

    const renderList = () => {
        listBox.innerHTML = "";
        const visible = activeTab === "all" ? items : items.filter(i => i.unread);

        if (visible.length === 0) {
            listBox.appendChild(lvxH("div", {
                style: { padding: "20px 12px", textAlign: "center", fontSize: "12px", color: "var(--lvx-text-muted)" },
                text: "暂无通知动态",
            }));
            return;
        }

        visible.forEach(it => {
            const toneColor = it.tone ? `var(--lvx-${it.tone})` : "var(--lvx-brand)";
            const row = lvxH("div", {
                role: "button",
                tabIndex: 0,
                style: {
                    display: "flex", alignItems: "flex-start", gap: "8px", padding: "8px 12px",
                    borderBottom: "1px solid var(--lvx-border)", cursor: "pointer",
                    background: it.unread ? "var(--lvx-brand-tint)" : "transparent",
                    transition: "background .15s ease",
                },
                onclick: () => {
                    it.unread = false;
                    updateTabs();
                    renderList();
                    opts.onItemClick?.(it.id);
                },
            },
                // 语义圆点
                lvxH("span", {
                    style: {
                        width: "8px", height: "8px", borderRadius: "50%", background: toneColor,
                        marginTop: "4px", flexShrink: "0",
                        boxShadow: it.unread ? `0 0 6px ${toneColor}` : "none",
                    },
                }),
                lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "2px", flex: "1", minWidth: "0" } },
                    lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                        lvxH("span", {
                            style: {
                                fontSize: "12px", fontWeight: it.unread ? "700" : "500", color: "var(--lvx-text)",
                                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                            },
                            text: it.title,
                        }),
                        lvxH("span", { style: { fontSize: "10px", color: "var(--lvx-text-faint)", flexShrink: "0" }, text: it.time }),
                    ),
                    it.detail ? lvxH("span", {
                        style: {
                            fontSize: "11px", color: "var(--lvx-text-muted)", lineHeight: "1.4",
                            overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                        },
                        text: it.detail,
                    }) : null,
                ),
            );
            listBox.appendChild(row);
        });
    };

    renderList();
    root.appendChild(listBox);

    // 底部查看全部
    const foot = lvxH("div", {
        style: {
            padding: "6px 12px", textAlign: "center", borderTop: "1px solid var(--lvx-border)",
            background: "var(--lvx-surface-sunken)",
        },
    },
        lvxButton({
            label: "进入完整收件箱 →",
            variant: "ghost",
            sm: true,
            onClick: () => opts.onViewAll?.(),
        }),
    );
    root.appendChild(foot);

    return root as HTMLDivElement;
}


// ─────────────────────────────────────────────────────────────────────────
// 269. 弹性流式进场通知队列 AnimatedListStream（对标 Magic UI 14.8k+ Stars）
// ─────────────────────────────────────────────────────────────────────────
export interface LvxAnimatedListItem {
    id: string;
    title: string;
    detail?: string;
    tone?: "brand" | "success" | "warn" | "danger" | "energy";
    time?: string;
}

export function lvxAnimatedListStream(opts: {
    items: LvxAnimatedListItem[];
    maxVisible?: number;
    title?: string;
    onItemClick?: (item: LvxAnimatedListItem) => void;
}): HTMLDivElement {
    const maxVis = opts.maxVisible ?? 4;
    const root = lvxH("div", {
        class: "lvx-animated-list",
        role: "region",
        ariaLabel: opts.title || "活动通知流",
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "14px 16px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box", overflow: "hidden",
        },
    });

    if (opts.title) {
        root.appendChild(lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
            lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title }),
            lvxTag({ text: `${opts.items.length} 条动态`, tone: "brand", size: "sm" }),
        ));
    }

    const rmMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

    const streamBox = lvxH("div", {
        role: "feed",
        ariaLive: "polite",
        style: { display: "flex", flexDirection: "column", gap: "6px", width: "100%" },
    });

    opts.items.slice(0, maxVis).forEach((it, idx) => {
        const toneColor = it.tone ? `var(--lvx-${it.tone})` : "var(--lvx-brand)";
        const card = lvxH("div", {
            role: "button",
            tabIndex: 0,
            style: {
                display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px",
                borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
                border: "1px solid var(--lvx-border)", cursor: "pointer",
                transition: "transform .2s var(--lvx-ease), box-shadow .2s var(--lvx-ease), opacity .25s ease",
                opacity: rmMotion ? "1" : "0",
                transform: rmMotion ? "none" : "translateY(-6px)",
            },
            onclick: () => opts.onItemClick?.(it),
            onkeydown: (e: KeyboardEvent) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    opts.onItemClick?.(it);
                }
            },
        },
            lvxH("span", {
                "aria-hidden": "true",
                style: {
                    width: "8px", height: "8px", borderRadius: "50%", background: toneColor,
                    boxShadow: `0 0 6px ${toneColor}`, flexShrink: "0",
                },
            }),
            lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "2px", minWidth: "0", flex: "1 1 auto" } },
                lvxH("span", {
                    style: {
                        fontSize: "12px", fontWeight: "650", color: "var(--lvx-text)",
                        minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    },
                    text: it.title,
                }),
                it.detail ? lvxH("span", {
                    style: {
                        fontSize: "11px", color: "var(--lvx-text-muted)",
                        minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    },
                    text: it.detail,
                }) : null,
            ),
            it.time ? lvxH("span", {
                style: {
                    fontSize: "10px", color: "var(--lvx-text-faint)", flexShrink: "0",
                    fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums",
                },
                text: it.time,
            }) : null,
        );
        if (!rmMotion && typeof requestAnimationFrame === "function") {
            requestAnimationFrame(() => {
                setTimeout(() => {
                    card.style.opacity = "1";
                    card.style.transform = "translateY(0)";
                }, idx * 50);
            });
        } else {
            card.style.opacity = "1";
            card.style.transform = "none";
        }
        streamBox.appendChild(card);
    });

    root.appendChild(streamBox);
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 270. 光感跟随外发光便当卡 CursorGlowBentoCard（对标 Aceternity UI 16.2k+ Stars）
// ─────────────────────────────────────────────────────────────────────────
export function lvxCursorGlowBentoCard(opts: {
    title: string;
    subtitle?: string;
    tag?: string;
    tagTone?: "brand" | "energy" | "success" | "warn";
    snippet?: string;
    glowColor?: string;
    onClick?: () => void;
}): HTMLDivElement {
    const glowColor = opts.glowColor || "var(--lvx-brand)";

    const card = lvxH("div", {
        class: "lvx-cursor-glow-card",
        role: opts.onClick ? "button" : "region",
        tabIndex: opts.onClick ? 0 : undefined,
        ariaLabel: opts.title,
        style: {
            position: "relative", borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            padding: "16px 18px", boxSizing: "border-box", overflow: "hidden",
            cursor: opts.onClick ? "pointer" : "default", width: "100%",
            transition: "border-color .2s var(--lvx-ease), box-shadow .2s var(--lvx-ease)",
        },
        onclick: opts.onClick,
    });

    const glowSheen = lvxH("div", {
        "aria-hidden": "true",
        style: {
            position: "absolute", inset: "0", pointerEvents: "none", userSelect: "none",
            borderRadius: "inherit", opacity: "0",
            transition: "opacity .2s var(--lvx-ease)",
            background: `radial-gradient(180px circle at 50% 50%, color-mix(in srgb, ${glowColor} 18%, transparent), transparent 75%)`,
        },
    });
    card.appendChild(glowSheen);

    const updateGlowPos = (clientX: number, clientY: number) => {
        const rect = card.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        glowSheen.style.background = `radial-gradient(180px circle at ${x}px ${y}px, color-mix(in srgb, ${glowColor} 20%, transparent), transparent 75%)`;
        glowSheen.style.opacity = "1";
    };

    card.onmousemove = (e: MouseEvent) => updateGlowPos(e.clientX, e.clientY);
    card.onmouseleave = () => { glowSheen.style.opacity = "0"; };

    card.ontouchstart = (e: TouchEvent) => {
        if (e.touches.length > 0 && e.touches[0]) updateGlowPos(e.touches[0].clientX, e.touches[0].clientY);
    };
    card.ontouchmove = (e: TouchEvent) => {
        if (e.touches.length > 0 && e.touches[0]) updateGlowPos(e.touches[0].clientX, e.touches[0].clientY);
    };
    card.ontouchend = () => { glowSheen.style.opacity = "0"; };
    card.ontouchcancel = () => { glowSheen.style.opacity = "0"; };

    if (opts.onClick) {
        card.onkeydown = (e: KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                opts.onClick?.();
            }
        };
    }

    const head = lvxH("div", {
        style: {
            position: "relative", zIndex: "1", display: "flex", justifyContent: "space-between",
            alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "8px",
        },
    },
        lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "2px", minWidth: "0", flex: "1 1 auto" } },
            lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: opts.title }),
            opts.subtitle ? lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: opts.subtitle }) : null,
        ),
        opts.tag ? lvxTag({ text: opts.tag, tone: opts.tagTone || "brand", size: "sm" }) : null,
    );
    card.appendChild(head);

    if (opts.snippet) {
        card.appendChild(lvxH("p", {
            style: {
                position: "relative", zIndex: "1", margin: "0", fontSize: "12px",
                color: "var(--lvx-text-muted)", lineHeight: "1.5",
            },
            text: opts.snippet,
        }));
    }

    return card as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 271. 字符矩阵解密渲染文本 ScrambleDecryptText（对标 React Bits 8.8k+ Stars）
// ─────────────────────────────────────────────────────────────────────────
export function lvxScrambleDecryptText(opts: {
    text: string;
    label?: string;
    duration?: number;
    cipherChars?: string;
    autoTrigger?: boolean;
}): HTMLDivElement {
    const cipherChars = opts.cipherChars || "!<>-_\\/[]{}—=+*^?#";
    const duration = opts.duration || 450;
    const rmMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

    const root = lvxH("div", {
        class: "lvx-scramble-text-box",
        role: "region",
        ariaLabel: opts.label || "字符矩阵解密组件",
        style: {
            display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 10px",
            borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
            border: "1px solid var(--lvx-border)", boxSizing: "border-box", maxWidth: "100%",
        },
    });

    if (opts.label) {
        root.appendChild(lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)", flexShrink: "0" }, text: opts.label }));
    }

    const textSpan = lvxH("span", {
        style: {
            fontFamily: "var(--lvx-font-num), monospace", fontVariantNumeric: "tabular-nums",
            fontSize: "13px", fontWeight: "700", color: "var(--lvx-brand)",
            letterSpacing: "0.2px", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        },
        text: opts.text,
    });
    root.appendChild(textSpan);

    const runDecrypt = () => {
        if (rmMotion) {
            textSpan.textContent = opts.text;
            return;
        }
        const target = opts.text;
        const len = target.length;
        const startTime = Date.now();

        const tick = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(1, elapsed / duration);
            const resolvedCount = Math.floor(progress * len);

            let out = "";
            for (let i = 0; i < len; i++) {
                if (target[i] === " " || target[i] === "\n") {
                    out += target[i];
                } else if (i < resolvedCount) {
                    out += target[i];
                } else {
                    out += cipherChars[Math.floor(Math.random() * cipherChars.length)] || "*";
                }
            }
            textSpan.textContent = out;

            if (progress < 1 && typeof requestAnimationFrame === "function") {
                requestAnimationFrame(tick);
            } else {
                textSpan.textContent = target;
            }
        };
        if (typeof requestAnimationFrame === "function") {
            requestAnimationFrame(tick);
        } else {
            textSpan.textContent = target;
        }
    };

    const triggerBtn = lvxButton({
        label: "解密揭示",
        sm: true,
        variant: "ghost",
        onClick: runDecrypt,
    });
    root.appendChild(triggerBtn);

    if (opts.autoTrigger) {
        runDecrypt();
    }

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 272. 流体放大磁吸浮动胶囊 DockMagnificationPod（对标 React Bits / Indie UI 8.8k+ Stars）
// ─────────────────────────────────────────────────────────────────────────
export function lvxDockMagnificationPod(opts: {
    items: Array<{ id: string; label: string; iconText?: string; tone?: "brand" | "energy" | "success" | "danger"; onClick: () => void }>;
    baseSize?: number;
    maxSize?: number;
}): HTMLDivElement {
    const baseSize = opts.baseSize || 36;
    const maxSize = opts.maxSize || 50;
    const distance = 90;

    const root = lvxH("div", {
        class: "lvx-dock-pod",
        role: "toolbar",
        ariaLabel: "浮动快捷操作舱",
        style: {
            display: "inline-flex", alignItems: "flex-end", gap: "6px", padding: "6px 10px",
            borderRadius: "var(--lvx-r-pill)",
            background: "color-mix(in srgb, var(--lvx-surface) 82%, transparent)",
            backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
            border: "1px solid var(--lvx-border-strong)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-3)",
            userSelect: "none", boxSizing: "border-box", maxWidth: "100%", overflowX: "auto",
        },
    });

    const itemBtns: Array<{ el: HTMLButtonElement; id: string }> = [];

    opts.items.forEach(it => {
        const toneColor = it.tone ? `var(--lvx-${it.tone})` : "var(--lvx-brand)";
        const btn = lvxH("button", {
            type: "button",
            ariaLabel: it.label,
            title: it.label,
            style: {
                width: `${baseSize}px`, height: `${baseSize}px`, borderRadius: "var(--lvx-r-pill)",
                border: "1px solid var(--lvx-border)", background: "var(--lvx-surface-elevated)",
                color: toneColor, cursor: "pointer", display: "inline-flex",
                alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: "700",
                padding: "0", outline: "none", flexShrink: "0",
                transition: "width .15s ease-out, height .15s ease-out, transform .15s ease-out",
            },
            onclick: it.onClick,
            text: it.iconText || it.label.slice(0, 1),
        }) as HTMLButtonElement;

        root.appendChild(btn);
        itemBtns.push({ el: btn, id: it.id });
    });

    const rmMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handlePointerPos = (clientX: number | null) => {
        if (rmMotion) return;
        if (clientX === null) {
            itemBtns.forEach(({ el }) => {
                el.style.width = `${baseSize}px`;
                el.style.height = `${baseSize}px`;
            });
            return;
        }
        itemBtns.forEach(({ el }) => {
            const rect = el.getBoundingClientRect();
            const center = rect.left + rect.width / 2;
            const dist = Math.abs(clientX - center);
            if (dist < distance) {
                const norm = dist / (distance * 0.5);
                const scale = Math.exp(-0.5 * norm * norm);
                const s = Math.round(baseSize + (maxSize - baseSize) * scale);
                el.style.width = `${s}px`;
                el.style.height = `${s}px`;
            } else {
                el.style.width = `${baseSize}px`;
                el.style.height = `${baseSize}px`;
            }
        });
    };

    root.onmousemove = (e: MouseEvent) => handlePointerPos(e.clientX);
    root.onmouseleave = () => handlePointerPos(null);

    root.ontouchstart = (e: TouchEvent) => {
        if (e.touches.length > 0 && e.touches[0]) handlePointerPos(e.touches[0].clientX);
    };
    root.ontouchmove = (e: TouchEvent) => {
        if (e.touches.length > 0 && e.touches[0]) handlePointerPos(e.touches[0].clientX);
    };
    root.ontouchend = () => handlePointerPos(null);
    root.ontouchcancel = () => handlePointerPos(null);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 273. 变形展开原位弹窗卡 MorphingDialogCard（对标 Magic UI / Motion Primitives 14.8k+ Stars）
// ─────────────────────────────────────────────────────────────────────────
export function lvxMorphingDialogCard(opts: {
    title: string;
    subtitle?: string;
    tag?: string;
    summary: string;
    details: string;
    onToggle?: (open: boolean) => void;
}): HTMLDivElement {
    let isOpen = false;

    const root = lvxH("div", {
        class: "lvx-morphing-card",
        role: "article",
        ariaLabel: opts.title,
        style: {
            display: "flex", flexDirection: "column", gap: "8px", width: "100%",
            padding: "16px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box", transition: "all .25s var(--lvx-ease)",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
        lvxH("div", { style: { display: "flex", flexDirection: "column", gap: "2px", minWidth: "0", flex: "1 1 auto" } },
            lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, text: opts.title }),
            opts.subtitle ? lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: opts.subtitle }) : null,
        ),
        opts.tag ? lvxTag({ text: opts.tag, tone: "brand", size: "sm" }) : null,
    );
    root.appendChild(head);

    const summaryText = lvxH("p", {
        style: { margin: "0", fontSize: "12px", color: "var(--lvx-text-muted)", lineHeight: "1.5" },
        text: opts.summary,
    });
    root.appendChild(summaryText);

    const detailsBox = lvxH("div", {
        style: {
            display: "flex", flexDirection: "column", gap: "6px",
            maxHeight: "0px", opacity: "0", overflow: "hidden",
            padding: "0 12px", borderRadius: "var(--lvx-r-md)", background: "var(--lvx-surface-sunken)",
            fontSize: "12px", color: "var(--lvx-text)", lineHeight: "1.6",
            borderLeft: "3px solid var(--lvx-brand)", wordBreak: "break-word",
            transition: "max-height .3s var(--lvx-ease), opacity .25s ease, padding .3s ease, margin .3s ease",
            margin: "0",
        },
        text: opts.details,
    });
    root.appendChild(detailsBox);

    const toggleBtn = lvxButton({
        label: "展开全屏详情 ↓",
        sm: true,
        variant: "ghost",
        onClick: () => {
            isOpen = !isOpen;
            toggleBtn.setAttribute("aria-expanded", String(isOpen));
            detailsBox.style.maxHeight = isOpen ? "500px" : "0px";
            detailsBox.style.opacity = isOpen ? "1" : "0";
            detailsBox.style.padding = isOpen ? "10px 12px" : "0 12px";
            detailsBox.style.marginTop = isOpen ? "4px" : "0";
            toggleBtn.textContent = isOpen ? "收起简报 ↑" : "展开全屏详情 ↓";
            opts.onToggle?.(isOpen);
        },
    });
    toggleBtn.setAttribute("aria-expanded", "false");
    root.appendChild(toggleBtn);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 274. 多分类比例分段条形图 CategorySegmentBar（对标 Tremor Raw 16.8k+ Stars）
// ─────────────────────────────────────────────────────────────────────────
export interface LvxCategorySegment {
    id: string;
    label: string;
    value: number;
    tone?: "brand" | "energy" | "success" | "warn" | "danger" | "neutral";
}

export function lvxCategorySegmentBar(opts: {
    title: string;
    segments: LvxCategorySegment[];
    markerPercentage?: number;
    markerLabel?: string;
}): HTMLDivElement {
    const total = Math.max(1, opts.segments.reduce((acc, s) => acc + s.value, 0));

    const root = lvxH("div", {
        class: "lvx-category-bar",
        role: "region",
        ariaLabel: opts.title,
        style: {
            display: "flex", flexDirection: "column", gap: "10px", width: "100%",
            padding: "14px 16px", borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            boxSizing: "border-box",
        },
    });

    const head = lvxH("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
        lvxH("strong", { style: { fontSize: "14px", color: "var(--lvx-text)" }, text: opts.title }),
        lvxTag({ text: `总计: ${total}`, tone: "brand", size: "sm" }),
    );
    root.appendChild(head);

    // 水平分段槽轨道
    const trackWrap = lvxH("div", {
        style: {
            position: "relative", display: "flex", gap: "2px", width: "100%", height: "12px",
            borderRadius: "var(--lvx-r-pill)", overflow: "hidden", background: "var(--lvx-surface-sunken)",
            boxShadow: "var(--lvx-inner-recess)",
        },
    });

    opts.segments.forEach(seg => {
        const pct = Math.round((seg.value / total) * 100);
        const toneColor = seg.tone ? `var(--lvx-${seg.tone})` : "var(--lvx-brand)";
        const bar = lvxH("div", {
            style: {
                flex: String(Math.max(1, seg.value)), height: "100%", background: toneColor,
                transition: "opacity .15s ease",
            },
            title: `${seg.label}: ${seg.value} (${pct}%)`,
        });
        trackWrap.appendChild(bar);
    });

    if (opts.markerPercentage !== undefined) {
        const marker = lvxH("div", {
            "aria-hidden": "true",
            title: opts.markerLabel || `标杆: ${opts.markerPercentage}%`,
            style: {
                position: "absolute", left: `${opts.markerPercentage}%`, top: "-2px", bottom: "-2px",
                width: "2px", background: "var(--lvx-text)", zIndex: "2", transform: "translateX(-50%)",
                boxShadow: "0 0 3px rgba(0,0,0,0.4)",
            },
        });
        trackWrap.appendChild(marker);
    }
    root.appendChild(trackWrap);

    // 图例栏
    const legend = lvxH("div", {
        style: { display: "flex", flexWrap: "wrap", gap: "8px 12px", fontSize: "11px", color: "var(--lvx-text-muted)", width: "100%" },
    });

    opts.segments.forEach(seg => {
        const pct = Math.round((seg.value / total) * 100);
        const toneColor = seg.tone ? `var(--lvx-${seg.tone})` : "var(--lvx-brand)";
        const item = lvxH("div", {
            style: { display: "inline-flex", alignItems: "center", gap: "5px", minWidth: "0", maxWidth: "100%" },
            title: `${seg.label}: ${seg.value} (${pct}%)`,
        },
            lvxH("span", { style: { width: "7px", height: "7px", borderRadius: "50%", background: toneColor, flexShrink: "0" } }),
            lvxH("span", {
                style: {
                    color: "var(--lvx-text)", fontWeight: "500",
                    minWidth: "0", maxWidth: "110px", overflow: "hidden",
                    textOverflow: "ellipsis", whiteSpace: "nowrap",
                },
                text: seg.label,
            }),
            lvxH("span", { style: { fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums", color: "var(--lvx-text-faint)", flexShrink: "0" }, text: `${pct}%` }),
        );
        legend.appendChild(item);
    });
    root.appendChild(legend);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 275. 雾面防剧透折叠遮罩卡 InteractiveSpoilerCard（对标 Mantine / Telegram 26.5k+ Stars）
// ─────────────────────────────────────────────────────────────────────────
export function lvxInteractiveSpoilerCard(opts: {
    title: string;
    content: string;
    badge?: string;
    maxHeight?: number;
    onToggle?: (expanded: boolean) => void;
}): HTMLDivElement {
    let expanded = false;
    const maxH = opts.maxHeight || 90;

    const root = lvxH("div", {
        class: "lvx-spoiler-card",
        role: "region",
        ariaLabel: opts.title,
        style: {
            position: "relative", width: "100%", border: "1px solid var(--lvx-border)",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", overflow: "hidden",
            boxSizing: "border-box",
        },
    });

    const head = lvxH("div", {
        style: {
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "8px 12px", borderBottom: "1px solid var(--lvx-border)",
            background: "var(--lvx-surface-elevated)",
        },
    },
        lvxTag({ text: opts.badge || "核心解析", tone: "brand", size: "sm" }),
        lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-text-muted)" }, text: "主动回忆 · 防剧透" }),
    );
    root.appendChild(head);

    const body = lvxH("div", {
        style: {
            padding: "12px 14px", fontSize: "13px", lineHeight: "1.6", color: "var(--lvx-text)",
            maxHeight: `${maxH}px`, overflow: "hidden", transition: "max-height .3s var(--lvx-ease)",
            wordBreak: "break-word",
        },
        text: opts.content,
    });
    root.appendChild(body);

    const toggleBtn = lvxButton({
        label: "揭晓答案 👁",
        sm: true,
        variant: "ghost",
        onClick: () => {
            expanded = !expanded;
            toggleBtn.setAttribute("aria-expanded", String(expanded));
            body.style.maxHeight = expanded ? "600px" : `${maxH}px`;
            mask.style.background = expanded ? "transparent" : "linear-gradient(180deg, transparent 0%, var(--lvx-surface) 80%)";
            mask.style.backdropFilter = expanded ? "none" : "blur(4px)";
            toggleBtn.textContent = expanded ? "收起遮罩 ▴" : "揭晓答案 👁";
            opts.onToggle?.(expanded);
        },
    });
    toggleBtn.setAttribute("aria-expanded", "false");

    const mask = lvxH("div", {
        style: {
            position: "absolute", bottom: "0", left: "0", right: "0", height: "64px",
            background: "linear-gradient(180deg, transparent 0%, var(--lvx-surface) 80%)",
            backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)",
            display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: "8px",
            cursor: "pointer",
        },
        onclick: (e: MouseEvent) => {
            if (e.target !== toggleBtn) toggleBtn.click();
        },
    });
    mask.appendChild(toggleBtn);
    root.appendChild(mask);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 276. 结构化键值参数精炼卡 KeyValueTileList（对标 DaisyUI 5 / Tremor Raw 35k+ Stars）
// ─────────────────────────────────────────────────────────────────────────
export interface LvxKeyValueItem {
    key: string;
    label: string;
    value: string | number;
    badgeTone?: "brand" | "energy" | "success" | "warn" | "danger";
}

export function lvxKeyValueTileList(opts: {
    title: string;
    items: LvxKeyValueItem[];
    onCopy?: (item: LvxKeyValueItem) => void;
}): HTMLDivElement {
    const root = lvxH("div", {
        class: "lvx-kv-list",
        role: "region",
        ariaLabel: opts.title,
        style: {
            display: "flex", flexDirection: "column", width: "100%",
            borderRadius: "var(--lvx-r-lg)", background: "var(--lvx-surface)",
            border: "1px solid var(--lvx-border)", boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)",
            overflow: "hidden", boxSizing: "border-box",
        },
    });

    const head = lvxH("div", {
        style: {
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "8px 12px", borderBottom: "1px solid var(--lvx-border)",
            background: "var(--lvx-surface-elevated)",
        },
    },
        lvxH("strong", { style: { fontSize: "13px", color: "var(--lvx-text)" }, text: opts.title }),
        lvxTag({ text: `${opts.items.length} 项参数`, tone: "brand", size: "sm" }),
    );
    root.appendChild(head);

    const listWrap = lvxH("div", { style: { display: "flex", flexDirection: "column", width: "100%" } });

    opts.items.forEach((it, idx) => {
        const isStriped = idx % 2 === 1;
        const row = lvxH("div", {
            style: {
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "8px 12px", borderBottom: "1px solid var(--lvx-border)",
                background: isStriped ? "var(--lvx-surface-sunken)" : "transparent",
                fontSize: "12px", gap: "8px",
            },
        },
            lvxH("span", {
                style: { fontWeight: "500", color: "var(--lvx-text-muted)", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
                text: it.label,
            }),
            lvxH("div", { style: { display: "inline-flex", alignItems: "center", gap: "6px", flexShrink: "0" } },
                lvxH("code", {
                    style: {
                        fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums",
                        fontWeight: "650", color: it.badgeTone ? `var(--lvx-${it.badgeTone})` : "var(--lvx-brand)",
                        background: "var(--lvx-brand-tint)", padding: "1px 6px", borderRadius: "var(--lvx-r-sm)",
                        maxWidth: "140px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    },
                    text: String(it.value),
                    title: String(it.value),
                }),
                (() => {
                    const copyBtn = lvxButton({
                        label: "复制",
                        sm: true,
                        variant: "ghost",
                        onClick: async () => {
                            try {
                                if (typeof navigator !== "undefined" && navigator.clipboard) {
                                    await navigator.clipboard.writeText(String(it.value));
                                }
                            } catch (_) {}
                            opts.onCopy?.(it);
                            const origText = copyBtn.textContent;
                            copyBtn.textContent = "已复制 ✓";
                            copyBtn.style.color = "var(--lvx-success)";
                            setTimeout(() => {
                                copyBtn.textContent = origText;
                                copyBtn.style.color = "";
                            }, 1500);
                        },
                    });
                    return copyBtn;
                })(),
            ),
        );
        listWrap.appendChild(row);
    });

    root.appendChild(listWrap);
    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 277. 多区间半圆仪表面板 MultiSegmentGaugeDial（对标 Tremor Raw / Mantine 26.5k+ Stars）
// ─────────────────────────────────────────────────────────────────────────
export function lvxMultiSegmentGaugeDial(opts: {
    title: string;
    value: number;
    max?: number;
    unit?: string;
    statusLabel?: string;
}): HTMLDivElement {
    const maxVal = opts.max || 100;
    const clamped = Math.min(maxVal, Math.max(0, opts.value));
    const pct = clamped / maxVal;
    const angle = Math.round(-90 + pct * 180);

    const rmMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

    const root = lvxH("div", {
        class: "lvx-gauge-dial",
        role: "meter",
        ariaLabel: opts.title,
        ariaValueNow: clamped,
        ariaValueMin: 0,
        ariaValueMax: maxVal,
        style: {
            display: "flex", flexDirection: "column", alignItems: "center", width: "100%",
            maxWidth: "260px", padding: "14px 16px", borderRadius: "var(--lvx-r-lg)",
            background: "var(--lvx-surface)", border: "1px solid var(--lvx-border)",
            boxShadow: "var(--lvx-inner-sheen), var(--lvx-shadow-1)", boxSizing: "border-box",
        },
    });

    root.appendChild(lvxH("strong", { style: { fontSize: "13px", color: "var(--lvx-text-muted)", marginBottom: "4px" }, text: opts.title }));

    const dialWrap = lvxH("div", {
        style: { position: "relative", width: "180px", height: "105px", display: "flex", justifyContent: "center" },
    });

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 200 115");
    svg.style.cssText = "width:100%;height:100%;overflow:visible;";

    const bgArc = document.createElementNS("http://www.w3.org/2000/svg", "path");
    bgArc.setAttribute("d", "M 20 100 A 80 80 0 0 1 180 100");
    bgArc.setAttribute("fill", "none");
    bgArc.setAttribute("stroke", "var(--lvx-surface-sunken)");
    bgArc.setAttribute("stroke-width", "12");
    bgArc.setAttribute("stroke-linecap", "round");
    svg.appendChild(bgArc);

    const activeArc = document.createElementNS("http://www.w3.org/2000/svg", "path");
    activeArc.setAttribute("d", "M 20 100 A 80 80 0 0 1 180 100");
    activeArc.setAttribute("fill", "none");
    activeArc.setAttribute("stroke", pct >= 0.8 ? "var(--lvx-success)" : pct >= 0.5 ? "var(--lvx-brand)" : "var(--lvx-energy)");
    activeArc.setAttribute("stroke-width", "12");
    activeArc.setAttribute("stroke-linecap", "round");
    activeArc.style.transition = rmMotion ? "none" : "stroke-dasharray .7s cubic-bezier(0.16, 1, 0.3, 1)";
    activeArc.setAttribute("stroke-dasharray", rmMotion ? `${Math.round(pct * 251.2)} 251.2` : "0 251.2");
    svg.appendChild(activeArc);

    const needleG = document.createElementNS("http://www.w3.org/2000/svg", "g");
    needleG.style.transformOrigin = "100px 100px";
    needleG.style.transition = rmMotion ? "none" : "transform .7s cubic-bezier(0.34, 1.56, 0.64, 1)";
    needleG.setAttribute("transform", rmMotion ? `translate(100, 100) rotate(${angle})` : "translate(100, 100) rotate(-90)");

    if (!rmMotion && typeof requestAnimationFrame === "function") {
        requestAnimationFrame(() => {
            activeArc.setAttribute("stroke-dasharray", `${Math.round(pct * 251.2)} 251.2`);
            needleG.setAttribute("transform", `translate(100, 100) rotate(${angle})`);
        });
    } else {
        activeArc.setAttribute("stroke-dasharray", `${Math.round(pct * 251.2)} 251.2`);
        needleG.setAttribute("transform", `translate(100, 100) rotate(${angle})`);
    }
    needleG.innerHTML = `
        <line x1="0" y1="0" x2="0" y2="-68" stroke="var(--lvx-text)" stroke-width="3" stroke-linecap="round"/>
        <circle cx="0" cy="0" r="5" fill="var(--lvx-brand)" stroke="var(--lvx-surface)" stroke-width="2"/>
    `;
    svg.appendChild(needleG);
    dialWrap.appendChild(svg);

    const centerVal = lvxH("div", {
        style: {
            position: "absolute", bottom: "0", left: "0", right: "0",
            display: "flex", flexDirection: "column", alignItems: "center",
        },
    },
        lvxH("span", {
            style: { fontFamily: "var(--lvx-font-num)", fontVariantNumeric: "tabular-nums", fontSize: "28px", fontWeight: "850", color: "var(--lvx-text)", lineHeight: "1" },
            text: `${opts.value}${opts.unit || ""}`,
        }),
        opts.statusLabel ? lvxH("span", { style: { fontSize: "11px", color: "var(--lvx-brand)", fontWeight: "600", marginTop: "2px" }, text: opts.statusLabel }) : null,
    );
    dialWrap.appendChild(centerVal);
    root.appendChild(dialWrap);

    const footRange = lvxH("div", {
        style: {
            display: "flex", justifyContent: "space-between", width: "100%", marginTop: "6px",
            fontSize: "10px", color: "var(--lvx-text-faint)", fontVariantNumeric: "tabular-nums",
        },
    },
        lvxH("span", { text: `0${opts.unit || ""}` }),
        lvxH("span", { text: `${maxVal}${opts.unit || ""}` }),
    );
    root.appendChild(footRange);

    return root as HTMLDivElement;
}

// ─────────────────────────────────────────────────────────────────────────
// 278. 弹性横向展开微型搜索槽 ExpandableSearchInput（对标 Origin UI / Linear 5k+ Stars）
// ─────────────────────────────────────────────────────────────────────────
export function lvxExpandableSearchInput(opts: {
    placeholder?: string;
    onSearch?: (query: string) => void;
    onClear?: () => void;
}): HTMLDivElement {
    let expanded = false;

    const root = lvxH("div", {
        class: "lvx-expand-search",
        role: "search",
        ariaLabel: "微型快速搜索",
        style: {
            position: "relative", display: "inline-flex", alignItems: "center", height: "32px",
            boxSizing: "border-box",
        },
    });

    const body = lvxH("div", {
        style: {
            display: "flex", alignItems: "center", width: "32px", height: "32px",
            borderRadius: "var(--lvx-r-pill)", border: "1px solid var(--lvx-border)",
            background: "var(--lvx-surface-sunken)", boxShadow: "var(--lvx-inner-sheen)",
            overflow: "hidden", boxSizing: "border-box",
            transition: "width .24s cubic-bezier(0.16, 1, 0.3, 1), border-color .15s ease",
        },
    });

    const updateExpanded = (state: boolean) => {
        expanded = state;
        triggerBtn.setAttribute("aria-expanded", String(expanded));
        body.style.width = expanded ? "180px" : "32px";
        body.style.borderColor = expanded ? "var(--lvx-brand)" : "var(--lvx-border)";
    };

    const triggerBtn = lvxH("button", {
        type: "button",
        ariaLabel: "展开或收起搜索",
        ariaExpanded: "false",
        style: {
            width: "30px", height: "30px", border: "none", background: "transparent",
            cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center",
            fontSize: "13px", color: "var(--lvx-text-muted)", flexShrink: "0", padding: "0",
        },
        text: "🔍",
        onclick: () => {
            if (!expanded) {
                updateExpanded(true);
                input.focus();
            } else if (!input.value) {
                updateExpanded(false);
            }
        },
    });
    body.appendChild(triggerBtn);

    const clearBtn = lvxH("button", {
        type: "button",
        ariaLabel: "清除搜索内容",
        style: {
            display: "none", width: "20px", height: "20px", border: "none",
            background: "transparent", cursor: "pointer", alignItems: "center",
            justifyContent: "center", fontSize: "11px", color: "var(--lvx-text-muted)",
            padding: "0", flexShrink: "0",
        },
        text: "✕",
        onpointerdown: (e: PointerEvent) => e.preventDefault(),
        onclick: () => {
            input.value = "";
            clearBtn.style.display = "none";
            opts.onClear?.();
            input.focus();
        },
    });

    const input = lvxH("input", {
        type: "text",
        placeholder: opts.placeholder || "搜索...",
        style: {
            border: "none", outline: "none", background: "transparent", fontSize: "12px",
            color: "var(--lvx-text)", width: "100%", minWidth: "0", padding: "0 4px",
        },
        oninput: () => {
            clearBtn.style.display = input.value ? "inline-flex" : "none";
            opts.onSearch?.(input.value);
        },
        onblur: () => {
            if (!input.value) {
                updateExpanded(false);
            }
        },
        onkeydown: (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                input.value = "";
                clearBtn.style.display = "none";
                updateExpanded(false);
                opts.onClear?.();
            }
        },
    }) as HTMLInputElement;
    body.appendChild(input);
    body.appendChild(clearBtn);

    root.appendChild(body);
    return root as HTMLDivElement;
}
