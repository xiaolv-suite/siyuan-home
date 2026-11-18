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

export const LV_UI_CSS = `
[data-lv-ui]{
  /* ---- 画布与文字 ---- */
  --lvx-canvas:#F4F5FB;
  --lvx-surface:#FFFFFF;
  --lvx-text:#26262E;
  --lvx-text-muted:rgba(38,38,46,.62);
  --lvx-text-faint:rgba(38,38,46,.42);
  --lvx-border:rgba(28,27,38,.14);
  --lvx-border-strong:rgba(28,27,38,.26);
  /* ---- 主色：柔雾紫 ---- */
  --lvx-brand:#6A6EE0;
  --lvx-brand-strong:#585CC9;
  --lvx-brand-soft:#A5A6F6;
  --lvx-brand-tint:rgba(106,110,224,.10);
  --lvx-on-brand:#FFFFFF;
  /* ---- 能量色：暖橘 ---- */
  --lvx-energy:#F59E0B;
  --lvx-energy-strong:#D97706;
  --lvx-energy-tint:rgba(245,158,11,.12);
  /* ---- 墨色锚 ---- */
  --lvx-ink:#1C1B26;
  --lvx-ink-text:#F4F5FB;
  --lvx-ink-muted:rgba(244,245,251,.64);
  /* ---- 语义色 ---- */
  --lvx-success:#2F9E68;
  --lvx-success-tint:rgba(47,158,104,.12);
  --lvx-warn:#D97706;
  --lvx-warn-tint:rgba(217,119,6,.12);
  --lvx-danger:#E5484D;
  --lvx-danger-tint:rgba(229,72,77,.12);
  /* ---- 形状与动效 ---- */
  --lvx-r-sm:8px;--lvx-r-md:12px;--lvx-r-lg:16px;--lvx-r-hero:24px;--lvx-r-pill:999px;
  --lvx-dur-1:.15s;--lvx-dur-2:.3s;--lvx-ease:cubic-bezier(.4,0,.2,1);
  --lvx-focus-ring:0 0 0 3px rgba(106,110,224,.28);
  --lvx-font-num:"SF Pro Display",-apple-system,"Segoe UI",system-ui,sans-serif;
  --lvx-shadow-1:0 1px 3px rgba(0,0,0,.06),0 1px 2px rgba(0,0,0,.04);
  --lvx-shadow-2:0 4px 12px rgba(0,0,0,.08),0 2px 4px rgba(0,0,0,.04);
  --lvx-shadow-3:0 12px 32px rgba(0,0,0,.12),0 4px 8px rgba(0,0,0,.06);
  /* ---- b3 隔离罩（白名单 7 项，色彩类；仅在 [data-lv-ui] 根内生效） ---- */
  --b3-theme-primary:var(--lvx-brand);
  --b3-theme-on-primary:var(--lvx-on-brand);
  --b3-theme-primary-light:var(--lvx-brand-soft);
  --b3-surface:var(--lvx-surface);
  --b3-theme-on-surface:var(--lvx-text);
  --b3-theme-on-surface-light:var(--lvx-text-muted);
  --b3-border-color:var(--lvx-border);
  --b3-theme-error:var(--lvx-danger);
  --b3-theme-warning:var(--lvx-warn);
  /* ---- 基础排版 ---- */
  box-sizing:border-box;
  color:var(--lvx-text);
  font-size:14px;line-height:1.5;
}
[data-lv-ui] *,
[data-lv-ui] *::before,
[data-lv-ui] *::after{box-sizing:border-box;}
[data-lv-ui][data-lv-theme="dark"]{
  --lvx-canvas:#17181F;
  --lvx-surface:#1F2029;
  --lvx-text:#ECECF3;
  --lvx-text-muted:rgba(236,236,243,.64);
  --lvx-text-faint:rgba(236,236,243,.42);
  --lvx-border:rgba(236,236,243,.16);
  --lvx-border-strong:rgba(236,236,243,.30);
  --lvx-brand:#9B9EF0;
  --lvx-brand-strong:#B7B9F6;
  --lvx-brand-soft:rgba(155,158,240,.30);
  --lvx-brand-tint:rgba(155,158,240,.16);
  --lvx-on-brand:#17181F;
  --lvx-energy:#FBB254;
  --lvx-energy-strong:#F59E0B;
  --lvx-ink:#23242E;
  --lvx-ink-text:#ECECF3;
  --lvx-ink-muted:rgba(236,236,243,.64);
  --lvx-focus-ring:0 0 0 3px rgba(155,158,240,.34);
  --lvx-shadow-1:0 1px 3px rgba(0,0,0,.35),0 1px 2px rgba(0,0,0,.25);
  --lvx-shadow-2:0 4px 12px rgba(0,0,0,.45),0 2px 4px rgba(0,0,0,.30);
  --lvx-shadow-3:0 12px 32px rgba(0,0,0,.60),0 4px 8px rgba(0,0,0,.40);
  --lvx-danger:#ff7a76;--lvx-danger-tint:rgba(255,122,118,.14);
  --lvx-warn:#f0b45c;--lvx-warn-tint:rgba(240,180,92,.14);
  --lvx-success:#34d399;--lvx-success-tint:rgba(52,211,153,.14);
}

/* ========================================================================= */
/* 2. Button（默认居中；--row 左对齐行变体）                                  */
/* ========================================================================= */

[data-lv-ui] .lvx-btn{
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  min-height:36px;padding:0 16px;border-radius:var(--lvx-r-pill);
  border:1px solid transparent;cursor:pointer;user-select:none;
  font:inherit;font-size:13px;font-weight:500;white-space:nowrap;
  background:var(--lvx-surface);color:var(--lvx-text);
  border-color:var(--lvx-border);
  transition:background var(--lvx-dur-1) var(--lvx-ease),border-color var(--lvx-dur-1) var(--lvx-ease),color var(--lvx-dur-1) var(--lvx-ease),box-shadow var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-btn:hover{border-color:var(--lvx-border-strong);background:var(--lvx-brand-tint);}
[data-lv-ui] .lvx-btn:focus-visible{outline:none;box-shadow:var(--lvx-focus-ring);}
[data-lv-ui] .lvx-btn:active{transform:translateY(1px);}
[data-lv-ui] .lvx-btn:disabled{opacity:.5;cursor:not-allowed;transform:none;}
/* 左对齐行变体：设置行/列表行按钮，杜绝 b3-button 左对齐混用痛点 */
[data-lv-ui] .lvx-btn--row{justify-content:flex-start;width:100%;text-align:left;}
[data-lv-ui] .lvx-btn--primary{background:var(--lvx-brand);border-color:transparent;color:var(--lvx-on-brand);}
[data-lv-ui] .lvx-btn--primary:hover{background:var(--lvx-brand-strong);border-color:transparent;}
[data-lv-ui] .lvx-btn--ghost{background:transparent;border-color:transparent;color:var(--lvx-brand);}
[data-lv-ui] .lvx-btn--ghost:hover{background:var(--lvx-brand-tint);}
[data-lv-ui] .lvx-btn--danger{background:transparent;border-color:var(--lvx-danger);color:var(--lvx-danger);}
[data-lv-ui] .lvx-btn--danger:hover{background:var(--lvx-danger-tint);}
[data-lv-ui] .lvx-btn--sm{min-height:28px;padding:0 12px;font-size:12px;}
[data-lv-ui] .lvx-btn--lg{min-height:44px;padding:0 22px;font-size:14px;}

/* ========================================================================= */
/* 3. IconButton                                                              */
/* ========================================================================= */

[data-lv-ui] .lvx-iconbtn{
  display:inline-flex;align-items:center;justify-content:center;
  width:36px;height:36px;padding:0;border-radius:var(--lvx-r-pill);
  border:1px solid transparent;background:transparent;color:inherit;cursor:pointer;
  transition:background var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-iconbtn:hover{background:var(--lvx-brand-tint);}
[data-lv-ui] .lvx-iconbtn:focus-visible{outline:none;box-shadow:var(--lvx-focus-ring);}
[data-lv-ui] .lvx-iconbtn:disabled{opacity:.5;cursor:not-allowed;}
[data-lv-ui] .lvx-iconbtn svg,[data-lv-ui] .lvx-iconbtn img{width:16px;height:16px;}

/* ========================================================================= */
/* 4. Chip / Tag / Badge / Avatar                                             */
/* ========================================================================= */

[data-lv-ui] .lvx-chip{
  display:inline-flex;align-items:center;justify-content:center;gap:4px;
  padding:2px 10px;border-radius:var(--lvx-r-pill);
  font-size:12px;font-weight:500;line-height:1.6;white-space:nowrap;
  background:var(--lvx-brand-tint);color:var(--lvx-brand);
}
[data-lv-ui] .lvx-chip--neutral{background:rgba(127,127,127,.12);color:var(--lvx-text-muted);}
[data-lv-ui] .lvx-chip--energy{background:var(--lvx-energy-tint);color:var(--lvx-energy-strong);}
[data-lv-ui] .lvx-chip--success{background:var(--lvx-success-tint);color:var(--lvx-success);}
[data-lv-ui] .lvx-chip--warn{background:var(--lvx-warn-tint);color:var(--lvx-warn);}
[data-lv-ui] .lvx-chip--danger{background:var(--lvx-danger-tint);color:var(--lvx-danger);}
[data-lv-ui] .lvx-tag{
  display:inline-flex;align-items:center;justify-content:center;
  padding:1px 8px;border-radius:var(--lvx-r-sm);
  font-size:11px;font-weight:500;background:rgba(127,127,127,.12);color:var(--lvx-text-muted);
}
[data-lv-ui] .lvx-badge{
  display:inline-flex;align-items:center;justify-content:center;
  min-width:18px;height:18px;padding:0 5px;border-radius:var(--lvx-r-pill);
  font-size:11px;font-weight:600;background:var(--lvx-brand);color:var(--lvx-on-brand);
}
[data-lv-ui] .lvx-badge--energy{background:var(--lvx-energy);color:#fff;}
[data-lv-ui] .lvx-avatar{
  display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;
  width:40px;height:40px;border-radius:var(--lvx-r-pill);overflow:hidden;
  background:var(--lvx-brand-tint);color:var(--lvx-brand);
  font-size:15px;font-weight:600;user-select:none;
}
[data-lv-ui] .lvx-avatar img{width:100%;height:100%;object-fit:cover;}
[data-lv-ui] .lvx-avatar--sm{width:28px;height:28px;font-size:12px;}
[data-lv-ui] .lvx-avatar--lg{width:56px;height:56px;font-size:20px;}

/* ========================================================================= */
/* 5. Card / HeroNum（大数字主角）                                            */
/* ========================================================================= */

[data-lv-ui] .lvx-card{
  background:var(--lvx-surface);
  border:1px solid var(--lvx-border);
  border-radius:var(--lvx-r-lg);
  padding:16px;
}
[data-lv-ui] .lvx-card--flat{border-color:transparent;background:var(--lvx-canvas);}
/* hero 深卡：每屏至多一块（DL2 §2 层次） */
[data-lv-ui] .lvx-card--hero{
  background:var(--lvx-ink);border-color:transparent;border-radius:var(--lvx-r-hero);
  color:var(--lvx-ink-text);
}
[data-lv-ui] .lvx-herton{
  font-family:var(--lvx-font-num);
  font-size:44px;line-height:1.1;font-weight:750;
  font-variant-numeric:tabular-nums;letter-spacing:-.5px;
}
[data-lv-ui] .lvx-herton--energy{color:var(--lvx-energy);}
[data-lv-ui] .lvx-herton--brand{color:var(--lvx-brand);}
[data-lv-ui] .lvx-card--hero .lvx-herton--brand{color:var(--lvx-brand-soft);}
[data-lv-ui] .lvx-herton-label{font-size:12px;color:var(--lvx-text-muted);font-weight:500;}

/* ========================================================================= */
/* 6. Switch / Checkbox / Radio / Segmented                                   */
/* ========================================================================= */

[data-lv-ui] .lvx-switch{position:relative;display:inline-flex;width:38px;height:22px;flex-shrink:0;}
[data-lv-ui] .lvx-switch input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer;z-index:1;}
[data-lv-ui] .lvx-switch__track{position:absolute;inset:0;border-radius:var(--lvx-r-pill);background:rgba(127,127,127,.30);transition:background var(--lvx-dur-1) var(--lvx-ease);pointer-events:none;}
[data-lv-ui] .lvx-switch__knob{position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform var(--lvx-dur-1) var(--lvx-ease);pointer-events:none;}
[data-lv-ui] .lvx-switch input:checked~.lvx-switch__track{background:var(--lvx-brand);}
[data-lv-ui] .lvx-switch input:checked~.lvx-switch__knob{transform:translateX(16px);}
[data-lv-ui] .lvx-switch input:focus-visible~.lvx-switch__track{outline:none;box-shadow:var(--lvx-focus-ring);}
[data-lv-ui] .lvx-switch input:disabled{cursor:not-allowed;}
[data-lv-ui] .lvx-switch.is-disabled{opacity:.45;}

[data-lv-ui] .lvx-check,[data-lv-ui] .lvx-radio{position:relative;display:inline-flex;width:18px;height:18px;flex-shrink:0;}
[data-lv-ui] .lvx-check input,[data-lv-ui] .lvx-radio input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer;z-index:1;}
[data-lv-ui] .lvx-check__box,[data-lv-ui] .lvx-radio__box{position:absolute;inset:0;border:1.5px solid var(--lvx-border-strong);background:var(--lvx-surface);transition:background var(--lvx-dur-1) var(--lvx-ease),border-color var(--lvx-dur-1) var(--lvx-ease);pointer-events:none;}
[data-lv-ui] .lvx-check__box{border-radius:5px;}
[data-lv-ui] .lvx-radio__box{border-radius:50%;}
[data-lv-ui] .lvx-check__box::after{content:"";position:absolute;left:4.5px;top:1.5px;width:5px;height:9px;border:solid var(--lvx-on-brand);border-width:0 2px 2px 0;transform:rotate(45deg) scale(0);transition:transform var(--lvx-dur-1) var(--lvx-ease);}
[data-lv-ui] .lvx-radio__box::after{content:"";position:absolute;inset:3.5px;border-radius:50%;background:var(--lvx-on-brand);transform:scale(0);transition:transform var(--lvx-dur-1) var(--lvx-ease);}
[data-lv-ui] .lvx-check input:checked~.lvx-check__box{background:var(--lvx-brand);border-color:var(--lvx-brand);}
[data-lv-ui] .lvx-check input:checked~.lvx-check__box::after{transform:rotate(45deg) scale(1);}
[data-lv-ui] .lvx-radio input:checked~.lvx-radio__box{background:var(--lvx-brand);border-color:var(--lvx-brand);}
[data-lv-ui] .lvx-radio input:checked~.lvx-radio__box::after{transform:scale(1);}
[data-lv-ui] .lvx-check input:focus-visible~.lvx-check__box,[data-lv-ui] .lvx-radio input:focus-visible~.lvx-radio__box{outline:none;box-shadow:var(--lvx-focus-ring);}

[data-lv-ui] .lvx-seg{display:inline-flex;align-items:center;gap:2px;padding:3px;border-radius:var(--lvx-r-pill);background:rgba(127,127,127,.12);}
[data-lv-ui] .lvx-seg__item{
  display:inline-flex;align-items:center;justify-content:center;gap:4px;
  min-height:28px;padding:0 14px;border-radius:var(--lvx-r-pill);
  border:none;background:transparent;color:var(--lvx-text-muted);cursor:pointer;
  font:inherit;font-size:12px;font-weight:500;white-space:nowrap;
  transition:background var(--lvx-dur-1) var(--lvx-ease),color var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-seg__item[aria-pressed="true"],[data-lv-ui] .lvx-seg__item[aria-checked="true"]{background:var(--lvx-brand);color:var(--lvx-on-brand);}
[data-lv-ui] .lvx-seg__item:focus-visible{outline:none;box-shadow:var(--lvx-focus-ring);}

/* ========================================================================= */
/* 7. Input / Textarea / Select / Field                                       */
/* ========================================================================= */

[data-lv-ui] .lvx-input,[data-lv-ui] .lvx-textarea,[data-lv-ui] .lvx-select{
  width:100%;padding:0 12px;min-height:36px;
  border-radius:var(--lvx-r-md);border:1px solid var(--lvx-border);
  background:var(--lvx-surface);color:var(--lvx-text);font:inherit;font-size:13px;
  transition:border-color var(--lvx-dur-1) var(--lvx-ease),box-shadow var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-textarea{padding:8px 12px;min-height:72px;resize:vertical;line-height:1.5;height:auto;}
[data-lv-ui] .lvx-input:hover,[data-lv-ui] .lvx-textarea:hover,[data-lv-ui] .lvx-select:hover{border-color:var(--lvx-border-strong);}
[data-lv-ui] .lvx-input:focus,[data-lv-ui] .lvx-textarea:focus,[data-lv-ui] .lvx-select:focus{outline:none;border-color:var(--lvx-brand);box-shadow:var(--lvx-focus-ring);}
[data-lv-ui] .lvx-input::placeholder,[data-lv-ui] .lvx-textarea::placeholder{color:var(--lvx-text-faint);}
[data-lv-ui] .lvx-input:disabled,[data-lv-ui] .lvx-textarea:disabled,[data-lv-ui] .lvx-select:disabled{opacity:.5;cursor:not-allowed;}
[data-lv-ui] .lvx-input[aria-invalid="true"],[data-lv-ui] .lvx-textarea[aria-invalid="true"]{border-color:var(--lvx-danger);}
[data-lv-ui] .lvx-select{appearance:none;-webkit-appearance:none;padding-right:30px;
  background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%23888' stroke-width='1.6' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat:no-repeat;background-position:right 10px center;}
[data-lv-ui] .lvx-field{display:flex;flex-direction:column;gap:6px;}
[data-lv-ui] .lvx-field__label{font-size:13px;font-weight:500;color:var(--lvx-text);}
[data-lv-ui] .lvx-field__label small{font-weight:400;color:var(--lvx-text-muted);margin-left:6px;}
[data-lv-ui] .lvx-field__error{font-size:12px;color:var(--lvx-danger);display:none;}
[data-lv-ui] .lvx-field.is-error .lvx-field__error{display:block;}
[data-lv-ui] .lvx-field.is-error .lvx-input,[data-lv-ui] .lvx-field.is-error .lvx-textarea,[data-lv-ui] .lvx-field.is-error .lvx-select{border-color:var(--lvx-danger);}

/* ========================================================================= */
/* 8. Empty / Progress / DialogShell                                          */
/* ========================================================================= */

[data-lv-ui] .lvx-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:32px 16px;text-align:center;color:var(--lvx-text-muted);}
[data-lv-ui] .lvx-empty__icon{font-size:34px;line-height:1;}
[data-lv-ui] .lvx-empty__title{font-size:14px;font-weight:600;color:var(--lvx-text);}
[data-lv-ui] .lvx-empty__desc{font-size:12px;max-width:280px;}
[data-lv-ui] .lvx-empty__action{margin-top:6px;}

[data-lv-ui] .lvx-progress{position:relative;width:100%;height:8px;border-radius:var(--lvx-r-pill);background:rgba(127,127,127,.16);overflow:hidden;}
[data-lv-ui] .lvx-progress__bar{position:absolute;inset:0 auto 0 0;border-radius:var(--lvx-r-pill);background:var(--lvx-brand);transition:width var(--lvx-dur-2) var(--lvx-ease);}
[data-lv-ui] .lvx-progress--energy .lvx-progress__bar{background:var(--lvx-energy);}
/* 进度条属于进度域：reduced-motion 下仅去动画，宽度始终如实呈现（白名单：永不关） */
@media (prefers-reduced-motion: reduce){
  [data-lv-ui] .lvx-progress__bar{transition:none;}
}
[data-lv-ui] .lvx-dialog{
  display:flex;flex-direction:column;
  background:var(--lvx-surface);border-radius:var(--lvx-r-hero);
  color:var(--lvx-text);max-height:100%;
}
[data-lv-ui] .lvx-dialog__head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:16px 20px 8px;font-size:15px;font-weight:600;}
[data-lv-ui] .lvx-dialog__body{flex:1;overflow:auto;padding:8px 20px;}
[data-lv-ui] .lvx-dialog__foot{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:12px 20px 16px;}
[data-lv-ui] .lvx-dialog__foot--row{justify-content:space-between;}

/* ---- Skeleton（加载占位；v3 组件提前产出）----
   加载指示域 = 白名单：永不因外观偏好关闭，仅系统减弱动效时静态化（占位如实呈现） */
[data-lv-ui] .lvx-skeleton{
  border-radius:var(--lvx-r-md);
  background:linear-gradient(90deg,rgba(127,127,127,.10) 25%,rgba(127,127,127,.18) 37%,rgba(127,127,127,.10) 63%);
  background-size:200% 100%;
  animation:lvx-shimmer 1.4s linear infinite;
}
[data-lv-ui] .lvx-skeleton--text{height:14px;}
[data-lv-ui] .lvx-skeleton--title{height:20px;width:55%;}
[data-lv-ui] .lvx-skeleton--circle{border-radius:50%;}
[data-lv-ui] .lvx-skeleton--rect{border-radius:var(--lvx-r-lg);}
[data-lv-ui] .lvx-skeleton-group{display:flex;flex-direction:column;gap:10px;width:100%;}
@keyframes lvx-shimmer{from{background-position:100% 0}to{background-position:-100% 0}}
@media (prefers-reduced-motion: reduce){
  [data-lv-ui] .lvx-skeleton{animation:none;opacity:.55;}
}

/* ---- ErrorState（错误态；v3 组件提前产出）----
   错误警示域 = 白名单语义：本体静态无装饰动画，role=alert 由使用方或工厂补足 */
[data-lv-ui] .lvx-error{
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;
  padding:32px 20px;text-align:center;
  border:1px solid var(--lvx-danger-tint);border-radius:var(--lvx-r-lg);
  background:var(--lvx-danger-tint);
}
[data-lv-ui] .lvx-error__icon{font-size:30px;line-height:1;color:var(--lvx-danger);}
[data-lv-ui] .lvx-error__title{font-size:14px;font-weight:600;color:var(--lvx-danger);}
[data-lv-ui] .lvx-error__desc{font-size:12px;color:var(--lvx-text-muted);max-width:320px;}
[data-lv-ui] .lvx-error__actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:6px;}
[data-lv-ui] .lvx-error--warn{border-color:var(--lvx-warn-tint);background:var(--lvx-warn-tint);}
[data-lv-ui] .lvx-error--warn .lvx-error__icon,[data-lv-ui] .lvx-error--warn .lvx-error__title{color:var(--lvx-warn);}

/* ========================================================================= */
/* 8·五、v2 第一批：Alert / Divider / Tooltip / Tabs / Pagination / Breadcrumb */
/* ========================================================================= */

/* ---- Alert/Callout：信息条（四 tone，静态，无装饰动画） ---- */
[data-lv-ui] .lvx-alert{
  display:flex;align-items:flex-start;gap:10px;
  padding:12px 14px;border-radius:var(--lvx-r-md);
  border:1px solid var(--lvx-brand-tint);background:var(--lvx-brand-tint);
  font-size:13px;color:var(--lvx-text);
}
[data-lv-ui] .lvx-alert__icon{flex-shrink:0;line-height:1.4;}
[data-lv-ui] .lvx-alert__body{flex:1;min-width:0;}
[data-lv-ui] .lvx-alert__title{font-weight:600;display:block;}
[data-lv-ui] .lvx-alert__desc{display:block;font-size:12px;color:var(--lvx-text-muted);margin-top:2px;}
[data-lv-ui] .lvx-alert--success{border-color:var(--lvx-success-tint);background:var(--lvx-success-tint);}
[data-lv-ui] .lvx-alert--success .lvx-alert__icon{color:var(--lvx-success);}
[data-lv-ui] .lvx-alert--warn{border-color:var(--lvx-warn-tint);background:var(--lvx-warn-tint);}
[data-lv-ui] .lvx-alert--warn .lvx-alert__icon{color:var(--lvx-warn);}
[data-lv-ui] .lvx-alert--danger{border-color:var(--lvx-danger-tint);background:var(--lvx-danger-tint);}
[data-lv-ui] .lvx-alert--danger .lvx-alert__icon{color:var(--lvx-danger);}

/* ---- Divider：分割线（水平/垂直 + 嵌字变体） ---- */
[data-lv-ui] .lvx-divider{border:none;margin:12px 0;height:1px;background:var(--lvx-border);}
[data-lv-ui] .lvx-divider--vertical{width:1px;height:auto;align-self:stretch;margin:0 12px;}
[data-lv-ui] .lvx-divider--text{
  display:flex;align-items:center;gap:12px;height:auto;background:none;
  font-size:12px;color:var(--lvx-text-faint);white-space:nowrap;
}
[data-lv-ui] .lvx-divider--text::before,
[data-lv-ui] .lvx-divider--text::after{content:"";flex:1;height:1px;background:var(--lvx-border);}

/* ---- Tooltip：CSS-only（data-tip 属性；零 JS；focus-visible 可达） ---- */
[data-lv-ui] .lvx-tooltip{position:relative;display:inline-flex;}
[data-lv-ui] .lvx-tooltip::after{
  content:attr(data-tip);
  position:absolute;left:50%;bottom:calc(100% + 6px);transform:translateX(-50%);
  padding:5px 10px;border-radius:var(--lvx-r-sm);
  background:var(--lvx-ink);color:var(--lvx-ink-text);
  font-size:11px;line-height:1.4;white-space:nowrap;
  opacity:0;pointer-events:none;transition:opacity var(--lvx-dur-1) var(--lvx-ease);
  z-index:10;
}
[data-lv-ui] .lvx-tooltip:hover::after,
[data-lv-ui] .lvx-tooltip:focus-visible::after,
[data-lv-ui] .lvx-tooltip:focus-within::after{opacity:1;}
[data-lv-ui] .lvx-tooltip:focus-visible{outline:none;box-shadow:var(--lvx-focus-ring);}

/* ---- Tabs：页签结构（选中态胶囊；面板逻辑由使用方绑定） ---- */
[data-lv-ui] .lvx-tabs__list{display:inline-flex;gap:2px;padding:3px;border-radius:var(--lvx-r-pill);background:rgba(127,127,127,.10);}
[data-lv-ui] .lvx-tabs__tab{
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  min-height:30px;padding:0 16px;border-radius:var(--lvx-r-pill);
  border:none;background:transparent;color:var(--lvx-text-muted);cursor:pointer;
  font:inherit;font-size:13px;font-weight:500;white-space:nowrap;
  transition:background var(--lvx-dur-1) var(--lvx-ease),color var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-tabs__tab[aria-selected="true"]{background:var(--lvx-brand);color:var(--lvx-on-brand);}
[data-lv-ui] .lvx-tabs__tab:focus-visible{outline:none;box-shadow:var(--lvx-focus-ring);}
[data-lv-ui] .lvx-tabs__panel{padding:12px 2px;}

/* ---- Pagination：胶囊页码组 ---- */
[data-lv-ui] .lvx-pagination{display:inline-flex;align-items:center;gap:4px;}
[data-lv-ui] .lvx-pagination__page{
  display:inline-flex;align-items:center;justify-content:center;
  min-width:30px;height:30px;padding:0 6px;border-radius:var(--lvx-r-pill);
  border:none;background:transparent;color:var(--lvx-text);cursor:pointer;
  font:inherit;font-size:12px;font-variant-numeric:tabular-nums;
  transition:background var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-pagination__page:hover{background:var(--lvx-brand-tint);}
[data-lv-ui] .lvx-pagination__page[aria-current="true"]{background:var(--lvx-brand);color:var(--lvx-on-brand);font-weight:600;}
[data-lv-ui] .lvx-pagination__page:disabled{opacity:.4;cursor:not-allowed;}
[data-lv-ui] .lvx-pagination__page:focus-visible{outline:none;box-shadow:var(--lvx-focus-ring);}
[data-lv-ui] .lvx-pagination__ellipsis{padding:0 4px;color:var(--lvx-text-faint);font-size:12px;}

/* ---- v2 第二批：Result / Drawer / Popover / Slider / Menu ---- */

/* ---- Result：结果页（四 tone 大图标 + 标题 + 描述 + 操作） ---- */
[data-lv-ui] .lvx-result{
  display:flex;flex-direction:column;align-items:center;gap:10px;
  padding:48px 24px;text-align:center;
}
[data-lv-ui] .lvx-result__icon{font-size:44px;line-height:1;}
[data-lv-ui] .lvx-result--success .lvx-result__icon{color:var(--lvx-success);}
[data-lv-ui] .lvx-result--error .lvx-result__icon{color:var(--lvx-danger);}
[data-lv-ui] .lvx-result--warning .lvx-result__icon{color:var(--lvx-warn);}
[data-lv-ui] .lvx-result--info .lvx-result__icon{color:var(--lvx-brand);}
[data-lv-ui] .lvx-result__title{font-size:18px;font-weight:650;color:var(--lvx-text);}
[data-lv-ui] .lvx-result__desc{font-size:13px;color:var(--lvx-text-muted);max-width:360px;}
[data-lv-ui] .lvx-result__actions{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;justify-content:center;}

/* ---- Drawer：抽屉容器（mask+panel 一体；开合由 [data-open] 控制，transition 为功能反馈） ---- */
[data-lv-ui] .lvx-drawer-mask{position:fixed;inset:0;background:var(--lvx-ink);opacity:0;pointer-events:none;transition:opacity var(--lvx-dur-2) var(--lvx-ease);z-index:30;}
[data-lv-ui] .lvx-drawer{position:fixed;top:0;right:0;bottom:0;width:360px;max-width:88vw;display:flex;flex-direction:column;background:var(--lvx-surface);box-shadow:-12px 0 40px rgba(0,0,0,.18);z-index:31;transform:translateX(100%);transition:transform var(--lvx-dur-2) var(--lvx-ease);}
[data-lv-ui] .lvx-drawer--left{right:auto;left:0;transform:translateX(-100%);}
[data-lv-ui][data-open="true"] .lvx-drawer-mask{opacity:.55;pointer-events:auto;}
[data-lv-ui][data-open="true"] .lvx-drawer{transform:translateX(0);}
[data-lv-ui] .lvx-drawer__head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:16px 20px 8px;font-size:15px;font-weight:600;}
[data-lv-ui] .lvx-drawer__body{flex:1;overflow:auto;padding:8px 20px;}
[data-lv-ui] .lvx-drawer__foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 20px 16px;}
@media (prefers-reduced-motion: reduce){
  [data-lv-ui] .lvx-drawer,[data-lv-ui] .lvx-drawer-mask{transition:none;}
}

/* ---- Popover：气泡卡（定位与显隐由使用方控制；默认隐藏） ---- */
[data-lv-ui] .lvx-popover{display:none;position:absolute;min-width:200px;padding:12px;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-shadow-3, 0 12px 32px rgba(0,0,0,.12));z-index:20;}
[data-lv-ui] .lvx-popover[data-open="true"]{display:block;}

/* ---- Slider：range 表单皮肤（拇指 accent；轨道由使用方按值填充可选） ---- */
[data-lv-ui] .lvx-slider{-webkit-appearance:none;appearance:none;width:100%;height:6px;border-radius:var(--lvx-r-pill);background:rgba(127,127,127,.18);outline:none;cursor:pointer;}
[data-lv-ui] .lvx-slider::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:var(--lvx-brand);box-shadow:0 1px 4px rgba(0,0,0,.25);cursor:pointer;border:none;}
[data-lv-ui] .lvx-slider::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:var(--lvx-brand);box-shadow:0 1px 4px rgba(0,0,0,.25);cursor:pointer;border:none;}
[data-lv-ui] .lvx-slider:focus-visible{outline:none;box-shadow:var(--lvx-focus-ring);}
[data-lv-ui] .lvx-slider:disabled{opacity:.5;cursor:not-allowed;}

/* ---- Menu：下拉/上下文菜单容器（divider/label/danger 变体；显隐由使用方控制） ---- */
[data-lv-ui] .lvx-menu{min-width:180px;padding:6px;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);border:1px solid var(--lvx-border);box-shadow:var(--lvx-shadow-3, 0 12px 32px rgba(0,0,0,.12));}
[data-lv-ui] .lvx-menu__item{
  display:flex;align-items:center;gap:8px;width:100%;min-height:32px;padding:0 10px;
  border-radius:var(--lvx-r-sm);border:none;background:transparent;color:var(--lvx-text);
  cursor:pointer;font:inherit;font-size:13px;text-align:left;
  transition:background var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-menu__item:hover{background:var(--lvx-brand-tint);}
[data-lv-ui] .lvx-menu__item:focus-visible{outline:none;box-shadow:var(--lvx-focus-ring);}
[data-lv-ui] .lvx-menu__item--danger{color:var(--lvx-danger);}
[data-lv-ui] .lvx-menu__item--danger:hover{background:var(--lvx-danger-tint);}
[data-lv-ui] .lvx-menu__divider{height:1px;margin:6px 4px;background:var(--lvx-border);}
[data-lv-ui] .lvx-menu__label{padding:4px 10px;font-size:11px;color:var(--lvx-text-faint);}

/* ---- Breadcrumb：面包屑（分隔符自动注入；aria-current 尾项） ---- */
[data-lv-ui] .lvx-breadcrumb{display:flex;align-items:center;flex-wrap:wrap;gap:6px;font-size:12px;color:var(--lvx-text-muted);}
[data-lv-ui] .lvx-breadcrumb__item{color:var(--lvx-text-muted);text-decoration:none;}
[data-lv-ui] .lvx-breadcrumb__item:hover{color:var(--lvx-brand);}
[data-lv-ui] .lvx-breadcrumb__item[aria-current="true"]{color:var(--lvx-text);font-weight:500;}
[data-lv-ui] .lvx-breadcrumb__item + .lvx-breadcrumb__item::before{content:"/";margin-right:6px;color:var(--lvx-text-faint);}

/* ---- Timeline：时间线（垂直轴线 + 节点 dot + 标题 + 内容；支持四 tone） ---- */
[data-lv-ui] .lvx-timeline{display:flex;flex-direction:column;position:relative;padding:4px 0 4px 18px;margin:0;}
[data-lv-ui] .lvx-timeline::before{content:"";position:absolute;left:5px;top:8px;bottom:8px;width:2px;background:var(--lvx-border);border-radius:var(--lvx-r-pill);}
[data-lv-ui] .lvx-timeline__item{position:relative;padding-bottom:16px;display:flex;flex-direction:column;gap:4px;}
[data-lv-ui] .lvx-timeline__item:last-child{padding-bottom:0;}
[data-lv-ui] .lvx-timeline__dot{position:absolute;left:-18px;top:4px;width:12px;height:12px;border-radius:50%;background:var(--lvx-brand);border:2px solid var(--lvx-surface);box-shadow:0 0 0 1px var(--lvx-border);}
[data-lv-ui] .lvx-timeline__dot--energy{background:var(--lvx-energy);}
[data-lv-ui] .lvx-timeline__dot--success{background:var(--lvx-success);}
[data-lv-ui] .lvx-timeline__dot--muted{background:var(--lvx-text-faint);}
[data-lv-ui] .lvx-timeline__head{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--lvx-text);}
[data-lv-ui] .lvx-timeline__time{font-size:11px;font-weight:normal;color:var(--lvx-text-muted);}
[data-lv-ui] .lvx-timeline__content{font-size:12px;color:var(--lvx-text-muted);line-height:1.45;}

/* ---- List / ListItem：通用列表容器与项 ---- */
[data-lv-ui] .lvx-list{display:flex;flex-direction:column;gap:2px;width:100%;padding:0;margin:0;list-style:none;}
[data-lv-ui] .lvx-list-item{
  display:flex;align-items:center;gap:12px;
  padding:10px 12px;border-radius:var(--lvx-r-md);
  color:var(--lvx-text);font-size:13px;
  transition:background var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-list-item--interactive{cursor:pointer;}
[data-lv-ui] .lvx-list-item--interactive:hover{background:var(--lvx-brand-tint);}
[data-lv-ui] .lvx-list-item--interactive:focus-visible{outline:none;box-shadow:var(--lvx-focus-ring);}
[data-lv-ui] .lvx-list-item__prefix{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;}
[data-lv-ui] .lvx-list-item__main{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;}
[data-lv-ui] .lvx-list-item__title{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
[data-lv-ui] .lvx-list-item__desc{font-size:12px;color:var(--lvx-text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
[data-lv-ui] .lvx-list-item__suffix{display:inline-flex;align-items:center;gap:6px;flex-shrink:0;color:var(--lvx-text-muted);}

/* ---- Table：数据表格（响应式包裹 + 双主题交替/悬浮行） ---- */
[data-lv-ui] .lvx-table-wrap{width:100%;overflow-x:auto;border-radius:var(--lvx-r-lg);border:1px solid var(--lvx-border);}
[data-lv-ui] .lvx-table{width:100%;border-collapse:collapse;font-size:13px;text-align:left;color:var(--lvx-text);}
[data-lv-ui] .lvx-table th{
  padding:10px 14px;font-weight:600;color:var(--lvx-text-muted);
  background:rgba(127,127,127,.05);border-bottom:1px solid var(--lvx-border);
  white-space:nowrap;
}
[data-lv-ui] .lvx-table td{
  padding:10px 14px;border-bottom:1px solid var(--lvx-border);
  transition:background var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-table tr:last-child td{border-bottom:none;}
[data-lv-ui] .lvx-table tr:hover td{background:var(--lvx-brand-tint);}
[data-lv-ui] .lvx-table--compact th,
[data-lv-ui] .lvx-table--compact td{padding:6px 10px;font-size:12px;}

/* ---- Combobox：组合下拉选择框（输入搜索 + 快捷选择） ---- */
[data-lv-ui] .lvx-combobox{position:relative;display:inline-flex;align-items:center;width:100%;}
[data-lv-ui] .lvx-combobox__input{
  width:100%;min-height:36px;padding:0 32px 0 14px;
  border-radius:var(--lvx-r-pill);border:1px solid var(--lvx-border);
  background:var(--lvx-surface);color:var(--lvx-text);font:inherit;font-size:13px;
  outline:none;transition:border-color var(--lvx-dur-1) var(--lvx-ease),box-shadow var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-combobox__input:focus{border-color:var(--lvx-brand);box-shadow:var(--lvx-focus-ring);}
[data-lv-ui] .lvx-combobox__arrow{
  position:absolute;right:12px;pointer-events:none;color:var(--lvx-text-faint);
  font-size:11px;transition:transform var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-combobox[data-open="true"] .lvx-combobox__arrow{transform:rotate(180deg);}
[data-lv-ui] .lvx-combobox__dropdown{
  display:none;position:absolute;top:calc(100% + 4px);left:0;right:0;max-height:220px;
  overflow-y:auto;background:var(--lvx-surface);border:1px solid var(--lvx-border);
  border-radius:var(--lvx-r-lg);box-shadow:var(--lvx-shadow-3, 0 12px 32px rgba(0,0,0,.12));
  z-index:25;padding:4px;
}
[data-lv-ui] .lvx-combobox[data-open="true"] .lvx-combobox__dropdown{display:block;}
[data-lv-ui] .lvx-combobox__option{
  display:flex;align-items:center;justify-content:space-between;width:100%;
  padding:8px 10px;border-radius:var(--lvx-r-sm);border:none;background:transparent;
  color:var(--lvx-text);font:inherit;font-size:13px;cursor:pointer;text-align:left;
  transition:background var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-combobox__option:hover{background:var(--lvx-brand-tint);}
[data-lv-ui] .lvx-combobox__option[aria-selected="true"]{color:var(--lvx-brand);font-weight:600;background:var(--lvx-brand-tint);}

/* ---- Tree：树形层级（缩进 + 展开箭头 + 选中高亮；role=tree） ---- */
[data-lv-ui] .lvx-tree{display:flex;flex-direction:column;gap:1px;width:100%;padding:0;margin:0;list-style:none;}
[data-lv-ui] .lvx-tree__node{
  display:flex;align-items:center;gap:6px;width:100%;
  min-height:30px;padding:4px 8px;border-radius:var(--lvx-r-sm);
  color:var(--lvx-text);font-size:13px;border:none;background:transparent;
  cursor:pointer;text-align:left;font:inherit;
  transition:background var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-tree__node:hover{background:var(--lvx-brand-tint);}
[data-lv-ui] .lvx-tree__node:focus-visible{outline:none;box-shadow:var(--lvx-focus-ring);}
[data-lv-ui] .lvx-tree__node[aria-selected="true"]{background:var(--lvx-brand-tint);color:var(--lvx-brand);font-weight:600;}
[data-lv-ui] .lvx-tree__arrow{
  display:inline-flex;align-items:center;justify-content:center;
  width:16px;height:16px;font-size:10px;color:var(--lvx-text-faint);
  transition:transform var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-tree__node[aria-expanded="true"] .lvx-tree__arrow{transform:rotate(90deg);}
[data-lv-ui] .lvx-tree__icon{flex-shrink:0;font-size:14px;}
[data-lv-ui] .lvx-tree__label{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
[data-lv-ui] .lvx-tree__badge{font-size:11px;color:var(--lvx-text-faint);margin-left:auto;}

/* ---- Calendar / DatePicker：日历网格与日期选择 ---- */
[data-lv-ui] .lvx-calendar{
  display:inline-flex;flex-direction:column;gap:8px;
  padding:12px;border-radius:var(--lvx-r-lg);background:var(--lvx-surface);
  border:1px solid var(--lvx-border);width:260px;
}
[data-lv-ui] .lvx-calendar__head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;font-weight:600;}
[data-lv-ui] .lvx-calendar__grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;}
[data-lv-ui] .lvx-calendar__weekday{font-size:11px;font-weight:600;color:var(--lvx-text-muted);padding:4px 0;}
[data-lv-ui] .lvx-calendar__day{
  display:inline-flex;align-items:center;justify-content:center;
  height:30px;border-radius:var(--lvx-r-sm);border:none;background:transparent;
  color:var(--lvx-text);font:inherit;font-size:12px;cursor:pointer;
  transition:background var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-calendar__day:hover{background:var(--lvx-brand-tint);}
[data-lv-ui] .lvx-calendar__day--today{border:1px solid var(--lvx-brand);font-weight:600;color:var(--lvx-brand);}
[data-lv-ui] .lvx-calendar__day--selected{background:var(--lvx-brand)!important;color:var(--lvx-on-brand)!important;font-weight:600;}
[data-lv-ui] .lvx-calendar__day--outside{opacity:.35;pointer-events:none;}

/* ---- TimePicker：时间选择器（时:分 快捷下拉） ---- */
[data-lv-ui] .lvx-timepicker{display:inline-flex;align-items:center;gap:6px;position:relative;}
[data-lv-ui] .lvx-timepicker__input{
  width:96px;min-height:36px;padding:0 12px;text-align:center;
  border-radius:var(--lvx-r-pill);border:1px solid var(--lvx-border);
  background:var(--lvx-surface);color:var(--lvx-text);font:inherit;font-size:13px;
  font-family:var(--lvx-font-num);outline:none;
  transition:border-color var(--lvx-dur-1) var(--lvx-ease),box-shadow var(--lvx-dur-1) var(--lvx-ease);
}
[data-lv-ui] .lvx-timepicker__input:focus{border-color:var(--lvx-brand);box-shadow:var(--lvx-focus-ring);}
[data-lv-ui] .lvx-timepicker__popover{
  display:none;position:absolute;top:calc(100% + 4px);left:0;
  display:flex;gap:4px;padding:6px;border-radius:var(--lvx-r-md);
  background:var(--lvx-surface);border:1px solid var(--lvx-border);
  box-shadow:var(--lvx-shadow-3, 0 12px 32px rgba(0,0,0,.12));z-index:25;
}
[data-lv-ui] .lvx-timepicker[data-open="false"] .lvx-timepicker__popover{display:none;}
[data-lv-ui] .lvx-timepicker[data-open="true"] .lvx-timepicker__popover{display:flex;}
[data-lv-ui] .lvx-timepicker__col{display:flex;flex-direction:column;max-height:160px;overflow-y:auto;width:48px;padding:2px;}
[data-lv-ui] .lvx-timepicker__cell{
  min-height:26px;padding:2px 0;border-radius:var(--lvx-r-sm);border:none;background:transparent;
  color:var(--lvx-text);font:inherit;font-size:12px;font-family:var(--lvx-font-num);
  cursor:pointer;text-align:center;
}
[data-lv-ui] .lvx-timepicker__cell:hover{background:var(--lvx-brand-tint);}
[data-lv-ui] .lvx-timepicker__cell[aria-selected="true"]{background:var(--lvx-brand);color:var(--lvx-on-brand);font-weight:600;}

/* ========================================================================= */
/* 9. 装饰动效偏好门控（data-lv-motion / data-lv-glow 由 lv-ui-prefs 写入）    */
/* ========================================================================= */

[data-lv-glow="off"] [data-lv-ui] .lvx-btn--primary:active,[data-lv-glow="off"] [data-lv-ui] .lvx-btn:active{transform:none;}
[data-lv-motion="minimal"] [data-lv-ui] .lvx-btn,[data-lv-motion="off"] [data-lv-ui] .lvx-btn,
[data-lv-motion="minimal"] [data-lv-ui] .lvx-switch__track,[data-lv-motion="off"] [data-lv-ui] .lvx-switch__track,
[data-lv-motion="minimal"] [data-lv-ui] .lvx-switch__knob,[data-lv-motion="off"] [data-lv-ui] .lvx-switch__knob{transition:none;}
@media (prefers-reduced-motion: reduce){
  [data-lv-ui] .lvx-btn,[data-lv-ui] .lvx-switch__track,[data-lv-ui] .lvx-switch__knob{transition:none;}
}

/* ========================================================================= */
/* 10. 移动端（390×844）适配                                                  */
/* ========================================================================= */

@media (pointer:coarse){
  [data-lv-ui] .lvx-btn{min-height:44px;}
  [data-lv-ui] .lvx-btn--sm{min-height:36px;}
  [data-lv-ui] .lvx-iconbtn{width:44px;height:44px;}
  [data-lv-ui] .lvx-input,[data-lv-ui] .lvx-select{min-height:44px;}
  [data-lv-ui] .lvx-seg__item{min-height:36px;}
}
@media (max-width: 420px){
  [data-lv-ui] .lvx-card{padding:14px;border-radius:var(--lvx-r-md);}
  [data-lv-ui] .lvx-herton{font-size:40px;}
  [data-lv-ui] .lvx-dialog{border-radius:var(--lvx-r-lg);}
}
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

/** 把任意元素升级为 lv-ui 根（挂 token + b3 隔离罩；主题/偏好属性由 lv-theme/lv-ui-prefs 写入） */
export function setupLvUiRoot<T extends HTMLElement>(el: T): T {
    try {
        el.setAttribute("data-lv-ui", "1");
    } catch {
        // ignore
    }
    return el;
}

export interface LvxButtonOptions {
    label?: string;
    variant?: "default" | "primary" | "ghost" | "danger";
    /** 左对齐行变体（设置行/列表行；默认居中对齐） */
    row?: boolean;
    sm?: boolean;
    lg?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
    type?: "button" | "submit";
    onClick?: (ev: MouseEvent) => void;
}

export function lvxButton(opts: LvxButtonOptions): HTMLButtonElement {
    const variant = opts.variant && opts.variant !== "default" ? ` lvx-btn--${opts.variant}` : "";
    return lvxH("button", {
        type: opts.type || "button",
        class: `lvx-btn${variant}${opts.row ? " lvx-btn--row" : ""}${opts.sm ? " lvx-btn--sm" : ""}${opts.lg ? " lvx-btn--lg" : ""}`,
        text: opts.label,
        disabled: opts.disabled,
        ariaLabel: opts.ariaLabel,
        onclick: opts.onClick,
    });
}

export function lvxIconButton(opts: { icon: string; label: string; disabled?: boolean; onClick?: (ev: MouseEvent) => void }): HTMLButtonElement {
    const btn = lvxH("button", { type: "button", class: "lvx-iconbtn", ariaLabel: opts.label, disabled: opts.disabled, onclick: opts.onClick });
    btn.innerHTML = opts.icon;
    return btn;
}

export type LvxTone = "brand" | "neutral" | "energy" | "success" | "warn" | "danger";

export function lvxChip(opts: { text: string; tone?: LvxTone }): HTMLSpanElement {
    return lvxH("span", { class: `lvx-chip${opts.tone && opts.tone !== "brand" ? ` lvx-chip--${opts.tone}` : ""}`, text: opts.text });
}

export function lvxTag(text: string): HTMLSpanElement {
    return lvxH("span", { class: "lvx-tag", text });
}

export function lvxBadge(opts: { text: string; tone?: "brand" | "energy" }): HTMLSpanElement {
    return lvxH("span", { class: `lvx-badge${opts.tone === "energy" ? " lvx-badge--energy" : ""}`, text: opts.text });
}

export function lvxAvatar(opts: { src?: string; text?: string; size?: "sm" | "md" | "lg" }): HTMLSpanElement {
    const size = opts.size && opts.size !== "md" ? ` lvx-avatar--${opts.size}` : "";
    const el = lvxH("span", { class: `lvx-avatar${size}` });
    if (opts.src) {
        const img = lvxH("img", { src: opts.src, alt: opts.text || "" });
        el.appendChild(img);
    } else {
        el.textContent = opts.text || "";
    }
    return el;
}

export function lvxCard(opts: { children?: Array<LvUiChild | Array<LvUiChild>>; hero?: boolean; flat?: boolean }): HTMLDivElement {
    const mods = opts.hero ? " lvx-card--hero" : opts.flat ? " lvx-card--flat" : "";
    return lvxH("div", { class: `lvx-card${mods}` }, ...opts.children || []);
}

/** 大数字主角块（40-48px/750 + 小标签灰阶在上层语义）；每屏 hero 深卡至多一块 */
export function lvxHeroNum(opts: { value: string | number; label?: string; tone?: "brand" | "energy" }): HTMLDivElement {
    return lvxH("div", { class: "lvx-hero" },
        opts.label ? lvxH("span", { class: "lvx-herton-label", text: opts.label }) : null,
        lvxH("div", { class: `lvx-herton${opts.tone ? ` lvx-herton--${opts.tone}` : ""}`, text: String(opts.value) }),
    );
}

export function lvxSwitch(opts: { checked?: boolean; disabled?: boolean; ariaLabel: string; onChange?: (checked: boolean) => void }): HTMLLabelElement {
    const input = lvxH("input", { type: "checkbox", "aria-label": opts.ariaLabel }) as HTMLInputElement;
    input.checked = !!opts.checked;
    input.disabled = !!opts.disabled;
    if (opts.onChange) input.addEventListener("change", () => opts.onChange!(input.checked));
    const wrap = lvxH("span", { class: `lvx-switch${opts.disabled ? " is-disabled" : ""}` },
        input,
        lvxH("span", { class: "lvx-switch__track" }),
        lvxH("span", { class: "lvx-switch__knob" }),
    );
    return lvxH("label", { class: "lvx-field-switch" }, wrap);
}

export function lvxCheckbox(opts: { checked?: boolean; label?: string; disabled?: boolean; onChange?: (checked: boolean) => void }): HTMLLabelElement {
    const input = lvxH("input", { type: "checkbox" }) as HTMLInputElement;
    input.checked = !!opts.checked;
    input.disabled = !!opts.disabled;
    if (opts.onChange) input.addEventListener("change", () => opts.onChange!(input.checked));
    return lvxH("label", { class: "lvx-row-check" },
        lvxH("span", { class: "lvx-check" }, input, lvxH("span", { class: "lvx-check__box" })),
        opts.label ? lvxH("span", { text: opts.label }) : null,
    );
}

export function lvxRadio(opts: { checked?: boolean; name: string; label?: string; onChange?: (checked: boolean) => void }): HTMLLabelElement {
    const input = lvxH("input", { type: "radio", name: opts.name }) as HTMLInputElement;
    input.checked = !!opts.checked;
    if (opts.onChange) input.addEventListener("change", () => opts.onChange!(input.checked));
    return lvxH("label", { class: "lvx-row-check" },
        lvxH("span", { class: "lvx-radio" }, input, lvxH("span", { class: "lvx-radio__box" })),
        opts.label ? lvxH("span", { text: opts.label }) : null,
    );
}

export interface LvxSegmentedOption { value: string; label: string }

export function lvxSegmented(opts: { options: LvxSegmentedOption[]; value?: string; ariaLabel?: string; onChange?: (value: string) => void }): HTMLDivElement {
    const seg = lvxH("div", { class: "lvx-seg", role: "group", ariaLabel: opts.ariaLabel });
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

export function lvxInput(opts: { value?: string; placeholder?: string; type?: string; ariaLabel?: string; invalid?: boolean; onInput?: (value: string) => void }): HTMLInputElement {
    const input = lvxH("input", { type: opts.type || "text", class: "lvx-input", placeholder: opts.placeholder, ariaLabel: opts.ariaLabel }) as HTMLInputElement;
    if (opts.value !== undefined) input.value = opts.value;
    if (opts.invalid) input.setAttribute("aria-invalid", "true");
    if (opts.onInput) input.addEventListener("input", () => opts.onInput!(input.value));
    return input;
}

export function lvxTextarea(opts: { value?: string; placeholder?: string; ariaLabel?: string; onInput?: (value: string) => void }): HTMLTextAreaElement {
    const el = lvxH("textarea", { class: "lvx-textarea", placeholder: opts.placeholder, ariaLabel: opts.ariaLabel }) as HTMLTextAreaElement;
    if (opts.value !== undefined) el.value = opts.value;
    if (opts.onInput) el.addEventListener("input", () => opts.onInput!(el.value));
    return el;
}

export function lvxSelect(opts: { options: LvxSegmentedOption[]; value?: string; ariaLabel?: string; onChange?: (value: string) => void }): HTMLSelectElement {
    const select = lvxH("select", { class: "lvx-select", ariaLabel: opts.ariaLabel }) as HTMLSelectElement;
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
export function lvxProgress(opts: { value: number; tone?: "brand" | "energy"; ariaLabel?: string }): HTMLDivElement {
    const pct = Math.max(0, Math.min(100, Math.round(opts.value * 100)));
    const bar = lvxH("div", { class: "lvx-progress__bar", style: { width: `${pct}%` } });
    const el = lvxH("div", {
        class: `lvx-progress${opts.tone === "energy" ? " lvx-progress--energy" : ""}`,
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

/** 信息条（Alert/Callout；静态，无装饰动画） */
export function lvxAlert(opts: { icon?: string; title: string; desc?: string; tone?: LvxAlertTone; ariaLabel?: string }): HTMLDivElement {
    const tone = opts.tone && opts.tone !== "brand" ? ` lvx-alert--${opts.tone}` : "";
    const el = lvxH("div", { class: `lvx-alert${tone}`, role: "status", ariaLabel: opts.ariaLabel });
    el.appendChild(lvxH("span", { class: "lvx-alert__icon", text: opts.icon || (opts.tone === "success" ? "✓" : opts.tone === "warn" ? "⚠" : opts.tone === "danger" ? "✕" : "ℹ") }));
    const body = lvxH("div", { class: "lvx-alert__body" },
        lvxH("span", { class: "lvx-alert__title", text: opts.title }),
        opts.desc ? lvxH("span", { class: "lvx-alert__desc", text: opts.desc }) : null);
    el.appendChild(body);
    return el;
}

/** 分割线；text 传入时渲染嵌字分割线 */
export function lvxDivider(opts?: { vertical?: boolean; text?: string }): HTMLDivElement {
    if (opts?.text) return lvxH("div", { class: "lvx-divider lvx-divider--text", role: "separator", text: opts.text });
    return lvxH("div", { class: `lvx-divider${opts?.vertical ? " lvx-divider--vertical" : ""}`, role: "separator" });
}

/** Tooltip 包装器：包裹任意触发元素；data-tip 为提示文案（CSS-only，hover/focus 显形） */
export function lvxTooltip(opts: { tip: string; trigger: HTMLElement }): HTMLSpanElement {
    return lvxH("span", { class: "lvx-tooltip", "data-tip": opts.tip, tabIndex: 0 }, opts.trigger);
}

export interface LvxTabOption { id: string; label: string }

/** 页签结构（aria-selected 语义；面板挂载与切换逻辑由使用方绑定 onChange） */
export function lvxTabs(opts: { options: LvxTabOption[]; value?: string; ariaLabel?: string; onChange?: (id: string) => void }): HTMLDivElement {
    const list = lvxH("div", { class: "lvx-tabs__list", role: "tablist", ariaLabel: opts.ariaLabel });
    const buttons: HTMLButtonElement[] = [];
    for (const opt of opts.options) {
        const btn = lvxH("button", {
            type: "button",
            class: "lvx-tabs__tab",
            role: "tab",
            text: opt.label,
            "aria-selected": opts.value === opt.id ? "true" : "false",
            onclick: () => {
                for (const b of buttons) b.setAttribute("aria-selected", b === btn ? "true" : "false");
                opts.onChange?.(opt.id);
            },
        });
        buttons.push(btn);
        list.appendChild(btn);
    }
    return list;
}

export interface LvxPaginationPage { label: string; page?: number; current?: boolean; disabled?: boolean; ellipsis?: boolean }

/** 页码组（aria-current 页语义；点击回调带页码，ellipsis 项不回调） */
export function lvxPagination(opts: { pages: LvxPaginationPage[]; onChange?: (page: number) => void; ariaLabel?: string }): HTMLDivElement {
    const nav = lvxH("div", { class: "lvx-pagination", role: "navigation", ariaLabel: opts.ariaLabel || "分页" });
    for (const pg of opts.pages) {
        if (pg.ellipsis) {
            nav.appendChild(lvxH("span", { class: "lvx-pagination__ellipsis", text: pg.label || "…" }));
            continue;
        }
        nav.appendChild(lvxH("button", {
            type: "button",
            class: "lvx-pagination__page",
            text: pg.label,
            disabled: pg.disabled,
            "aria-current": pg.current ? "true" : undefined,
            ariaLabel: pg.page !== undefined ? `第 ${pg.page} 页` : undefined,
            onclick: () => { if (!pg.disabled && pg.page !== undefined) opts.onChange?.(pg.page); },
        }));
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

/** 滑杆（range 表单皮肤；value 填充效果可选由使用方以背景渐变增强） */
export function lvxSlider(opts: { value?: number; min?: number; max?: number; step?: number; ariaLabel?: string; disabled?: boolean; onInput?: (value: number) => void }): HTMLInputElement {
    const input = lvxH("input", {
        type: "range",
        class: "lvx-slider",
        min: opts.min ?? 0,
        max: opts.max ?? 100,
        step: opts.step ?? 1,
        ariaLabel: opts.ariaLabel,
    }) as HTMLInputElement;
    if (opts.value !== undefined) input.value = String(opts.value);
    input.disabled = !!opts.disabled;
    if (opts.onInput) input.addEventListener("input", () => opts.onInput!(Number(input.value)));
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

/** 面包屑（尾项 aria-current；分隔符由 CSS ::before 自动注入） */
export function lvxBreadcrumb(opts: { items: LvxBreadcrumbItem[]; ariaLabel?: string }): HTMLElement {
    const nav = lvxH("nav", { class: "lvx-breadcrumb", ariaLabel: opts.ariaLabel || "面包屑" });
    for (const item of opts.items) {
        nav.appendChild(lvxH(item.onClick ? "button" : "span", {
            class: "lvx-breadcrumb__item",
            text: item.label,
            "aria-current": item.current ? "true" : undefined,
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
        class: `lvx-list-item${interactive ? " lvx-list-item--interactive" : ""}`,
        role: "listitem",
        ariaLabel: opts.ariaLabel,
        onclick: opts.onClick,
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
}

/** 数据表格（响应式包裹 + 双主题交替/悬浮行 + 紧凑变体） */
export function lvxTable(opts: { columns: LvxTableColumn[]; rows: Array<Record<string, string | number | HTMLElement>>; compact?: boolean; ariaLabel?: string }): HTMLDivElement {
    const wrap = lvxH("div", { class: "lvx-table-wrap" });
    const table = lvxH("table", {
        class: `lvx-table${opts.compact ? " lvx-table--compact" : ""}`,
        ariaLabel: opts.ariaLabel,
    });
    const thead = lvxH("thead", {});
    const headerRow = lvxH("tr", {});
    for (const col of opts.columns) {
        const style: Record<string, string> = {};
        if (col.width) style.width = typeof col.width === "number" ? `${col.width}px` : col.width;
        if (col.align) style.textAlign = col.align;
        headerRow.appendChild(lvxH("th", { text: col.title, style }));
    }
    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = lvxH("tbody", {});
    for (const rowData of opts.rows) {
        const tr = lvxH("tr", {});
        for (const col of opts.columns) {
            const cellVal = rowData[col.key];
            const td = lvxH("td", { style: col.align ? { textAlign: col.align } : undefined });
            if (cellVal && typeof cellVal === "object" && ("nodeType" in (cellVal as any) || "tagName" in (cellVal as any))) {
                td.appendChild(cellVal as HTMLElement);
            } else {
                td.textContent = cellVal !== undefined ? String(cellVal) : "";
            }
            tr.appendChild(td);
        }
        tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    wrap.appendChild(table);
    return wrap;
}

export interface LvxComboboxOption {
    value: string;
    label: string;
}

/** 组合下拉选择框（输入搜索 + 快捷下拉选择） */
export function lvxCombobox(opts: {
    options: LvxComboboxOption[];
    value?: string;
    placeholder?: string;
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

    const arrow = lvxH("span", { class: "lvx-combobox__arrow", text: "▼", "aria-hidden": "true" });
    const dropdown = lvxH("div", { class: "lvx-combobox__dropdown", role: "listbox" });

    function renderOptions(filterText = "") {
        dropdown.innerHTML = "";
        const lower = filterText.toLowerCase();
        const filtered = opts.options.filter(o => !lower || o.label.toLowerCase().includes(lower));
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
                    opts.value = opt.value;
                    renderOptions();
                    opts.onChange?.(opt.value);
                },
            });
            dropdown.appendChild(btn);
        }
    }
    renderOptions();

    input.addEventListener("focus", () => {
        box.setAttribute("data-open", "true");
        renderOptions(input.value);
    });
    input.addEventListener("input", () => {
        box.setAttribute("data-open", "true");
        renderOptions(input.value);
    });

    box.appendChild(input);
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

        const arrow = lvxH("span", {
            class: "lvx-tree__arrow",
            text: hasChildren ? "▶" : "",
            "aria-hidden": "true",
        });
        btn.appendChild(arrow);

        if (node.icon) {
            btn.appendChild(lvxH("span", { class: "lvx-tree__icon", text: node.icon }));
        }
        btn.appendChild(lvxH("span", { class: "lvx-label", text: node.label }));
        if (node.badge !== undefined) {
            btn.appendChild(lvxH("span", { class: "lvx-tree__badge", text: String(node.badge) }));
        }

        const childContainer = hasChildren ? lvxH("div", {
            class: "lvx-tree__group",
            role: "group",
            style: { display: node.expanded ? "flex" : "none", flexDirection: "column", gap: "1px" },
        }) : null;

        btn.addEventListener("click", () => {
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

/** 日历网格（零依赖纯计算；月份翻页 + 今天标识 + 选中回调） */
export function lvxCalendar(opts: {
    year?: number;
    month?: number; // 1-12
    selectedDate?: string; // YYYY-MM-DD
    ariaLabel?: string;
    onSelectDate?: (dateStr: string) => void;
}): HTMLDivElement {
    const now = new Date();
    let currentYear = opts.year || now.getFullYear();
    let currentMonth = opts.month || (now.getMonth() + 1);
    let selected = opts.selectedDate || "";

    const card = lvxH("div", { class: "lvx-calendar", role: "region", ariaLabel: opts.ariaLabel || "日历" });
    const head = lvxH("div", { class: "lvx-calendar__head" });
    const prevBtn = lvxButton({ label: "‹", sm: true });
    const title = lvxH("span", { text: "" });
    const nextBtn = lvxButton({ label: "›", sm: true });
    head.appendChild(prevBtn);
    head.appendChild(title);
    head.appendChild(nextBtn);
    card.appendChild(head);

    const weekdays = ["一", "二", "三", "四", "五", "六", "日"];
    const weekRow = lvxH("div", { class: "lvx-calendar__grid" });
    for (const w of weekdays) {
        weekRow.appendChild(lvxH("span", { class: "lvx-calendar__weekday", text: w }));
    }
    card.appendChild(weekRow);

    const grid = lvxH("div", { class: "lvx-calendar__grid" });
    card.appendChild(grid);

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

        const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

        for (let d = 1; d <= totalDays; d++) {
            const dateStr = `${currentYear}-${String(currentMonth).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
            const isToday = dateStr === todayStr;
            const isSelected = dateStr === selected;
            let cls = "lvx-calendar__day";
            if (isToday) cls += " lvx-calendar__day--today";
            if (isSelected) cls += " lvx-calendar__day--selected";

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

    renderMonth();
    return card;
}

/** 时间选择器（时:分 快捷面板与输入联动） */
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
    const hourCol = lvxH("div", { class: "lvx-timepicker__col" });
    const minCol = lvxH("div", { class: "lvx-timepicker__col" });

    let [curH, curM] = (input.value || "09:00").split(":");
    curH = curH || "09";
    curM = curM || "00";

    for (let h = 0; h < 24; h++) {
        const hs = String(h).padStart(2, "0");
        const cell = lvxH("button", {
            type: "button",
            class: "lvx-timepicker__cell",
            text: hs,
            "aria-selected": hs === curH ? "true" : "false",
            onclick: () => {
                curH = hs;
                input.value = `${curH}:${curM}`;
                opts.onChange?.(input.value);
            },
        });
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
                input.value = `${curH}:${curM}`;
                wrap.setAttribute("data-open", "false");
                opts.onChange?.(input.value);
            },
        });
        minCol.appendChild(cell);
    }

    input.addEventListener("focus", () => wrap.setAttribute("data-open", "true"));

    popover.appendChild(hourCol);
    popover.appendChild(minCol);
    wrap.appendChild(input);
    wrap.appendChild(popover);
    return wrap;
}
