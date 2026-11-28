/* lv-kit-compass v200 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var jn=Object.defineProperty;var Pa=Object.getOwnPropertyDescriptor;var Ra=Object.getOwnPropertyNames;var _a=Object.prototype.hasOwnProperty;var Oa=(z,q)=>{for(var I in q)jn(z,I,{get:q[I],enumerable:!0})},ja=(z,q,I,We)=>{if(q&&typeof q=="object"||typeof q=="function")for(let ae of Ra(q))!_a.call(z,ae)&&ae!==I&&jn(z,ae,{get:()=>q[ae],enumerable:!(We=Pa(q,ae))||We.enumerable});return z};var Fa=z=>ja(jn({},"__esModule",{value:!0}),z);var Ua={};Oa(Ua,{createCompassChunk:()=>jo,default:()=>Wa});var Ka=`/* ===== 移动端统一弹射坞（Bottom Sheet · Modern Tactile Glass 2.0）===== */
#lv-launchpad-sheet-mask {
    --lv-lp-bg: linear-gradient(165deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 250, 252, 0.98) 100%);
    --lv-lp-panel-bg: #f8fafc;
    --lv-lp-card-bg: #ffffff;
    --lv-lp-border: rgba(15, 23, 42, 0.075);
    --lv-lp-border-strong: rgba(15, 23, 42, 0.12);
    --lv-lp-text: #0f172a;
    --lv-lp-text-sub: #64748b;
    --lv-lp-accent: #2563eb;
    --lv-lp-accent-soft: rgba(37, 99, 235, 0.09);
    --lv-lp-card-shadow: 0 2px 8px -2px rgba(15, 23, 42, 0.05), 0 1px 2px rgba(15, 23, 42, 0.03), inset 0 1px 0 rgba(255, 255, 255, 0.9);
    --lv-lp-icon-inset: inset 0 1px 0 rgba(255, 255, 255, 0.65);
    position: fixed;
    inset: 0;
    z-index: 1080;
    background: rgba(15, 23, 42, 0.42);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    display: flex;
    align-items: flex-end;
    justify-content: center;
    overscroll-behavior: contain;
    touch-action: none;
    animation: lvSheetMaskIn 160ms ease-out both;
}
:is([data-theme-mode="dark"], [data-appearance="dark"], body.body--dark, body.theme--dark, html.dark) #lv-launchpad-sheet-mask {
    --lv-lp-bg: linear-gradient(165deg, rgba(24, 28, 38, 0.98) 0%, rgba(15, 18, 26, 0.99) 100%);
    --lv-lp-panel-bg: rgba(30, 36, 49, 0.78);
    --lv-lp-card-bg: rgba(33, 39, 53, 0.92);
    --lv-lp-border: rgba(255, 255, 255, 0.085);
    --lv-lp-border-strong: rgba(255, 255, 255, 0.14);
    --lv-lp-text: #f8fafc;
    --lv-lp-text-sub: #94a3b8;
    --lv-lp-accent: #60a5fa;
    --lv-lp-accent-soft: rgba(59, 130, 246, 0.18);
    --lv-lp-card-shadow: 0 4px 14px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.06);
    --lv-lp-icon-inset: inset 0 1px 0 rgba(255, 255, 255, 0.12);
}
#lv-launchpad-sheet-mask .lv-sheet {
    width: 100%;
    max-height: min(92dvh, 780px);
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    touch-action: pan-y;
    background: var(--lv-lp-bg);
    color: var(--lv-lp-text);
    border-radius: 22px 22px 0 0;
    border-top: 1px solid var(--lv-lp-border-strong);
    box-shadow: 0 -16px 48px rgba(15, 23, 42, 0.24);
    padding: 6px max(12px, env(safe-area-inset-right, 0px)) calc(10px + env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
    box-sizing: border-box;
    animation: lvSheetUp 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
    will-change: transform;
}
/* 磁贴徽记胶囊：高对比度清透微胶囊 */
.lv-sheet-tile-badge {
    font-size: 10px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    padding: 1px 7px;
    border-radius: 999px;
    background: var(--lv-lp-accent-soft);
    color: var(--lv-lp-accent);
    border: 1px solid color-mix(in srgb, var(--lv-lp-accent) 18%, transparent);
    line-height: 1.35;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.lv-sheet-tile-badge--success { background: rgba(16, 185, 129, 0.12); color: #059669; border-color: rgba(16, 185, 129, 0.22); }
.lv-sheet-tile-badge--warn { background: rgba(245, 158, 11, 0.14); color: #d97706; border-color: rgba(245, 158, 11, 0.24); }
:is([data-theme-mode="dark"], [data-appearance="dark"], body.body--dark, body.theme--dark, html.dark) .lv-sheet-tile-badge--success { background: rgba(16, 185, 129, 0.18); color: #34d399; border-color: rgba(52, 211, 153, 0.28); }
:is([data-theme-mode="dark"], [data-appearance="dark"], body.body--dark, body.theme--dark, html.dark) .lv-sheet-tile-badge--warn { background: rgba(245, 158, 11, 0.18); color: #fbbf24; border-color: rgba(251, 191, 36, 0.28); }
.lv-sheet-result-count { font-size: 11px; color: var(--lv-lp-text-sub); padding: 0 2px 2px; }
/* 穿透结果分组头（按来源） */
.lv-sheet-result-group { font-size: 11px; font-weight: 700; color: var(--lv-lp-accent); padding: 6px 2px 2px; }
/* 搜索历史 chips */
.lv-sheet-histrow { display: flex; align-items: center; gap: 6px; overflow-x: auto; margin: 0 0 5px; overscroll-behavior-x: contain; scrollbar-width: none; }
.lv-sheet-histrow::-webkit-scrollbar { display: none; }
.lv-sheet-histrow-label { flex-shrink: 0; font-size: 11px; color: var(--lv-lp-text-sub); }
.lv-sheet-histrow-chip {
    flex-shrink: 0;
    border: 1px dashed var(--lv-lp-border-strong);
    background: var(--lv-lp-card-bg);
    border-radius: 999px;
    padding: 3px 10px;
    font-size: 11.5px;
    color: var(--lv-lp-text);
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
}
.lv-sheet-histrow-chip:active { background: var(--lv-lp-accent-soft); color: var(--lv-lp-accent); }
/* 生态直达行（收敛为底部轻量辅助操作，2×2 等宽网格杜绝 390px 挤压截断） */
.lv-sheet-eco-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin: 4px 0 6px; }
.lv-sheet-eco-chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 34px;
    border: 1px dashed var(--lv-lp-border);
    background: transparent;
    border-radius: 8px;
    padding: 6px 8px;
    font-size: 11.5px;
    font-weight: 500;
    color: var(--lv-lp-text-sub);
    cursor: pointer;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    transition: transform 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
.lv-sheet-eco-chip:active { transform: scale(0.97); background: var(--lv-lp-accent-soft); border-color: var(--lv-lp-accent); color: var(--lv-lp-accent); }
/* 最近直达行：上次使用的插件一键再达 */
.lv-sheet-recent { display: flex; align-items: center; gap: 6px; overflow-x: auto; margin: 0 0 6px; padding-bottom: 1px; overscroll-behavior-x: contain; scrollbar-width: none; }
.lv-sheet-recent::-webkit-scrollbar { display: none; }
.lv-sheet-recent-label { flex-shrink: 0; font-size: 11px; font-weight: 600; color: var(--lv-lp-text-sub); }
.lv-sheet-recent-chip {
    flex-shrink: 0;
    border: 1px solid var(--lv-lp-border);
    background: var(--lv-lp-card-bg);
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);
    border-radius: 999px;
    padding: 3px 10px;
    font-size: 11.5px;
    font-weight: 500;
    color: var(--lv-lp-text);
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
}
.lv-sheet-recent-chip:active { background: var(--lv-lp-accent-soft); color: var(--lv-lp-accent); }
.lv-sheet-handle {
    width: 36px;
    height: 4px;
    margin: 0 auto 6px;
    border-radius: 999px;
    background: var(--lv-lp-border-strong);
}
.lv-sheet-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
    margin-bottom: 6px;
}
.lv-sheet-title { font-size: 14.5px; font-weight: 700; color: var(--lv-lp-text); letter-spacing: -0.01em; white-space: nowrap; flex-shrink: 0; }
.lv-sheet-head-actions { display: flex; align-items: center; gap: 4px; margin-left: auto; min-width: 0; flex-shrink: 1; }
.lv-sheet-close {
    position: relative;
    border: 1px solid var(--lv-lp-border);
    background: var(--lv-lp-card-bg);
    width: 30px;
    height: 30px;
    border-radius: 999px;
    display: inline-grid;
    place-items: center;
    font-size: 13px;
    line-height: 1;
    padding: 0;
    color: var(--lv-lp-text-sub);
    cursor: pointer;
    flex-shrink: 0;
    transition: transform 0.12s ease, background-color 0.14s ease, color 0.14s ease;
}
.lv-sheet-close::before {
    content: "";
    position: absolute;
    inset: -7px;
}
.lv-sheet-close:active { transform: scale(0.92); background: var(--lv-lp-accent-soft); color: var(--lv-lp-accent); }
.lv-sheet-search-wrap { position: relative; display: flex; align-items: center; margin-bottom: 5px; }
.lv-sheet-search-wrap .lv-sheet-search { margin-bottom: 0; padding-right: 32px; }
.lv-sheet-search-clear {
    position: absolute;
    right: 6px;
    top: 50%;
    transform: translateY(-50%);
    width: 22px;
    height: 22px;
    min-height: 22px !important;
    border-radius: 999px;
    border: none;
    background: var(--lv-lp-border);
    color: var(--lv-lp-text-sub);
    font-size: 11px;
    display: none;
    place-items: center;
    cursor: pointer;
    padding: 0;
}
.lv-sheet-search-clear.visible { display: grid; }
.lv-sheet-search.b3-text-field,
.lv-sheet-search {
    width: 100%;
    height: 36px;
    box-sizing: border-box;
    margin-bottom: 5px;
    padding: 4px 11px;
    border-radius: 10px;
    border: 1px solid var(--lv-lp-border);
    background: var(--lv-lp-panel-bg);
    color: var(--lv-lp-text);
    font-size: 13px;
    box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.02);
}
.lv-sheet-search:focus {
    background: var(--lv-lp-card-bg);
    border-color: var(--lv-lp-accent);
    box-shadow: 0 0 0 3px var(--lv-lp-accent-soft);
    outline: none;
}
.lv-sheet-results { display: flex; flex-direction: column; gap: 5px; margin-bottom: 6px; }
.lv-sheet-result {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    width: 100%;
    border: 1px solid var(--lv-lp-border);
    background: var(--lv-lp-card-bg);
    box-shadow: var(--lv-lp-card-shadow);
    border-radius: 10px;
    padding: 7px 10px;
    text-align: left;
    cursor: pointer;
}
.lv-sheet-result-badge {
    flex-shrink: 0;
    font-size: 11px;
    font-weight: 600;
    padding: 2px 7px;
    border-radius: 999px;
    background: var(--lv-lp-accent-soft);
    color: var(--lv-lp-accent);
}
.lv-sheet-result-body { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.lv-sheet-result-title { font-size: 13px; font-weight: 600; color: var(--lv-lp-text); }
.lv-sheet-result-snippet {
    font-size: 11.5px;
    color: var(--lv-lp-text-sub);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
/* 磁贴网格自适应列数：1~2 个插件时自动放宽为居中大卡，3+ 恢复三列，杜绝孤卡稀疏 */
.lv-sheet-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; margin-bottom: 6px; }
.lv-sheet-grid--sparse { grid-template-columns: repeat(auto-fit, minmax(150px, 190px)); justify-content: center; }
.lv-sheet-subtitle { font-size: 11px; color: var(--lv-lp-text-sub); margin: 0 0 4px; font-weight: 500; }
.lv-sheet-tile {
    --tile-brand: #3b82f6;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2.5px;
    border: 1px solid var(--lv-lp-border);
    background: var(--lv-lp-card-bg);
    background-image: radial-gradient(80px circle at 85% 15%, color-mix(in srgb, var(--tile-brand) 9%, transparent), transparent 70%);
    box-shadow: var(--lv-lp-card-shadow);
    border-radius: 12px;
    padding: 8px 5px 7px;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
    position: relative;
    min-width: 0;
    transition: transform 0.16s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.16s ease, box-shadow 0.16s ease;
}
.lv-sheet-tile:focus-visible {
    outline: 2px solid var(--lv-lp-accent, #2563eb);
    outline-offset: 2px;
}
.lv-sheet-tile:active {
    transform: scale(0.96);
    border-color: color-mix(in srgb, var(--tile-brand) 55%, transparent);
}
.lv-sheet-tile-dot { width: 10px; height: 10px; border-radius: 999px; background: var(--lv-lp-accent); }
.lv-sheet-tile-name { font-size: 13px; font-weight: 650; color: var(--lv-lp-text); text-align: center; line-height: 1.2; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.lv-sheet-tile-desc {
    font-size: 10.5px;
    color: var(--lv-lp-text-sub);
    text-align: center;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.lv-sheet-tile--expanded { grid-column: 1 / -1; flex-direction: row; flex-wrap: wrap; justify-content: flex-start; padding: 10px; }
.lv-sheet-tile-icon {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 9px;
    background: linear-gradient(135deg, color-mix(in srgb, currentColor 16%, var(--lv-lp-card-bg)) 0%, color-mix(in srgb, currentColor 7%, var(--lv-lp-card-bg)) 100%);
    border: 1px solid color-mix(in srgb, currentColor 24%, transparent);
    box-shadow: 0 4px 10px -2px color-mix(in srgb, currentColor 20%, transparent), var(--lv-lp-icon-inset);
    color: var(--lv-lp-accent);
    margin-bottom: 1px;
}
.lv-sheet-tile-icon svg { width: 17px; height: 17px; }
.lv-sheet-tile-actions { display: flex; flex-wrap: wrap; gap: 6px; width: 100%; margin-top: 6px; }
.lv-sheet-action-chip {
    border: 1px solid var(--lv-lp-border-strong);
    background: var(--lv-lp-card-bg);
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);
    border-radius: 999px;
    padding: 5px 11px;
    font-size: 12px;
    font-weight: 500;
    color: var(--lv-lp-text);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
}
.lv-sheet-action-chip:active { background: var(--lv-lp-accent-soft); color: var(--lv-lp-accent); border-color: var(--lv-lp-accent); }
.lv-sheet-quick-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px; margin: 2px 0 8px; }
.lv-sheet-quick-card { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; min-height: 54px; padding: 8px 3px 7px; border-radius: 12px; background: var(--lv-lp-card-bg); border: 1px solid var(--lv-lp-border-strong); box-shadow: var(--lv-lp-card-shadow); cursor: pointer; text-align: center; font-family: inherit; -webkit-tap-highlight-color: transparent; transition: transform 0.14s ease, background-color 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease, opacity 0.14s ease; }
.lv-sheet-quick-card:active { transform: scale(0.95); background: var(--lv-lp-accent-soft); color: var(--lv-lp-accent); border-color: var(--lv-lp-accent); box-shadow: none; }
.lv-sheet-quick-card[data-busy="true"] { opacity: 0.68; pointer-events: none; }
.lv-sheet-quick-card[data-busy="true"] .lv-sheet-quick-icon { animation: lvSpin 0.8s linear infinite; }
.lv-sheet-quick-icon { font-size: 18.5px; line-height: 1; display: inline-flex; align-items: center; justify-content: center; }
.lv-sheet-quick-text { font-size: 11px; font-weight: 650; color: var(--lv-lp-text); white-space: nowrap; }
.lv-sheet-today-ticker { display: flex; align-items: center; gap: 5px; margin: 0 0 7px; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none; }
.lv-sheet-today-ticker::-webkit-scrollbar { display: none; }
.lv-sheet-ticker-pill { display: inline-flex; align-items: center; gap: 4px; flex-shrink: 0; padding: 2px 8px; border-radius: 999px; background: var(--lv-lp-panel-bg); border: 1px solid var(--lv-lp-border); color: var(--lv-lp-text-sub); font-size: 10.5px; font-family: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; white-space: nowrap; transition: transform 0.12s ease, background-color 0.12s ease, border-color 0.12s ease; }
.lv-sheet-ticker-pill:active { transform: scale(0.95); background: var(--lv-lp-accent-soft); color: var(--lv-lp-accent); border-color: var(--lv-lp-accent); }
.lv-sheet-ticker-pill.done { opacity: 0.92; background: rgba(16, 185, 129, 0.08); border-color: rgba(16, 185, 129, 0.22); }
.lv-sheet-ticker-pill.uninstalled { opacity: 0.45; cursor: default; }
.lv-sheet-ticker-dot { width: 5px; height: 5px; border-radius: 50%; flex-shrink: 0; }
.lv-sheet-ticker-val { font-weight: 700; font-family: monospace; color: var(--lv-lp-text); font-size: 10px; }
.lv-sheet-ticker-pill.done .lv-sheet-ticker-val { color: #10b981; }
.lv-sheet-inbox-panel { display: flex; flex-direction: column; gap: 6px; padding: 8px 10px; margin: 4px 0 8px; border-radius: 12px; background: var(--lv-lp-panel-bg); border: 1px solid var(--lv-lp-border); max-height: 240px; overflow-y: auto; }
.lv-sheet-empty { grid-column: 1 / -1; text-align: center; font-size: 13px; color: var(--lv-lp-text-sub); padding: 14px 0; }
.lv-sheet-hint { text-align: center; font-size: 11px; color: var(--lv-lp-text-sub); }
@keyframes lvSheetMaskIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes lvSheetUp { from { transform: translateY(40%); opacity: 0.6; } to { transform: translateY(0); opacity: 1; } }

/* 收场动画：下滑淡出，替代生硬的瞬间移除 */
#lv-launchpad-sheet-mask.lv-sheet-closing { animation: lvSheetMaskOut 190ms ease-in both; pointer-events: none; }
#lv-launchpad-sheet-mask.lv-sheet-closing .lv-sheet { animation: lvSheetDown 190ms ease-in both; }
@keyframes lvSheetMaskOut { from { opacity: 1; } to { opacity: 0; } }
@keyframes lvSheetDown { from { transform: translateY(0); opacity: 1; } to { transform: translateY(55%); opacity: 0; } }
@media (min-width: 600px) {
    #lv-launchpad-sheet-mask.lv-sheet-closing .lv-sheet { animation: lvSheetCenterOut 160ms ease-in both; }
    @keyframes lvSheetCenterOut { from { transform: scale(1); opacity: 1; } to { transform: scale(0.94); opacity: 0; } }
}
@media (prefers-reduced-motion: reduce) {
    #lv-launchpad-sheet-mask, #lv-launchpad-sheet-mask .lv-sheet { animation: none; }
    /* 通知卡滑入、胶囊弹出、桌面罗盘 popover 入场：系统开启「减弱动态效果」时全部直出 */
    #lv-notice-host .lv-notice-card,
    #lv-notice-host .lv-notice-capsule,
    .lv-desktop-launchpad-popover {
        animation: none !important;
        transition: none !important;
    }
}

/* ===== 极速工作台弹窗（一键记事 / LifeLog） ===== */
.lv-qw-mask{
  --lv-lp-panel-bg:#f8fafc;--lv-lp-card-bg:#ffffff;--lv-lp-card-hover-bg:#f1f5f9;--lv-lp-border:rgba(15,23,42,.09);--lv-lp-border-strong:rgba(15,23,42,.15);--lv-lp-text:#0f172a;--lv-lp-text-sub:#64748b;--lv-lp-accent:#2563eb;--lv-lp-accent-soft:rgba(37,99,235,.1);
  position:fixed;inset:0;z-index:1095;background:rgba(15,23,42,.45);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px max(16px,env(safe-area-inset-right,0px)) max(16px,env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));box-sizing:border-box;animation:lvSheetMaskIn 180ms ease both;
}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark) .lv-qw-mask{
  --lv-lp-panel-bg:rgba(30,36,49,.82);--lv-lp-card-bg:#1e2433;--lv-lp-card-hover-bg:#283044;--lv-lp-border:rgba(255,255,255,.1);--lv-lp-border-strong:rgba(255,255,255,.16);--lv-lp-text:#f8fafc;--lv-lp-text-sub:#94a3b8;--lv-lp-accent:#60a5fa;--lv-lp-accent-soft:rgba(59,130,246,.2);
  background:rgba(0,0,0,.58);
}
.lv-qw-card{width:min(640px,94vw);max-height:92dvh;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,.14));border-radius:18px;box-shadow:0 20px 48px -8px rgba(15,23,42,.28),0 0 0 1px rgba(255,255,255,.08) inset;display:flex;flex-direction:column;overflow:hidden;color:var(--lv-lp-text,#0f172a);font-family:var(--b3-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif);animation:lvSheetCenter 200ms cubic-bezier(.22,1,.36,1) both}
.lv-qw-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:13px 16px 11px;border-bottom:1px solid var(--lv-lp-border,rgba(15,23,42,.08));flex-shrink:0}
.lv-qw-title-wrap{display:flex;align-items:center;gap:7px;min-width:0;flex-wrap:wrap}
.lv-qw-icon{font-size:16px;line-height:1}
.lv-qw-title{font-size:14px;font-weight:700;white-space:nowrap}
.lv-qw-badge{font-size:10.5px;font-weight:600;padding:2.5px 9px;border-radius:999px;background:var(--lv-lp-accent-soft,rgba(37,99,235,.1));color:var(--lv-lp-accent,#2563eb);max-width:210px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lv-qw-badge-btn{cursor:pointer;border:1px solid transparent;font-family:inherit;transition:background-color .15s ease,border-color .15s ease,transform .12s ease}
.lv-qw-badge-btn:hover{border-color:var(--lv-lp-accent);opacity:.92}
.lv-qw-badge-btn:active{transform:scale(.96)}
.lv-qw-close{background:transparent;border:none;cursor:pointer;font-size:14px;padding:4px 7px;border-radius:7px;color:var(--lv-lp-text-sub,#64748b);transition:background-color .14s ease,color .14s ease,transform .12s ease}
.lv-qw-close:hover{background:var(--lv-lp-panel-bg,#f1f5f9);color:var(--lv-lp-text,#0f172a)}
.lv-qw-close:active{transform:scale(.92)}
.lv-qw-body{padding:13px 16px;display:flex;flex-direction:column;gap:9px;overflow-y:auto;overscroll-behavior-y:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y}
.lv-qw-categories,.lv-qw-tags-row,.lv-qw-time-offsets{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
.lv-qw-tags-label{font-size:11px;color:var(--lv-lp-text-sub,#64748b);font-weight:500}
.lv-qw-cat-pill{display:inline-flex;align-items:center;position:relative}
.lv-qw-cat-chip{padding:4px 11px;border-radius:999px;border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,.12));background:var(--lv-lp-panel-bg,#f8fafc);color:var(--lv-lp-text,#0f172a);font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;transition:background-color .15s ease,border-color .15s ease,color .15s ease,transform .12s ease,box-shadow .15s ease}
.lv-qw-cat-chip:active{transform:scale(.96)}
.lv-qw-cat-chip:hover:not(.active){background:var(--lv-lp-accent-soft,rgba(37,99,235,.08));border-color:var(--lv-lp-accent,#2563eb);color:var(--lv-lp-accent,#2563eb)}
.lv-qw-cat-chip.active{background:var(--lv-lp-accent,#2563eb)!important;color:#ffffff!important;border-color:var(--lv-lp-accent,#2563eb)!important;box-shadow:0 2px 8px rgba(37,99,235,.28)}
.lv-qw-cat-chip.active:hover{background:var(--lv-lp-accent,#2563eb)!important;color:#ffffff!important;filter:brightness(1.08)}
.lv-qw-cat-del{margin-left:-16px;margin-right:2px;width:15px;height:15px;border-radius:999px;border:none;background:rgba(15,23,42,.18);color:#fff;font-size:10px;line-height:1;display:inline-grid;place-items:center;cursor:pointer;opacity:.75;transition:opacity .12s ease,background-color .12s ease}
.lv-qw-cat-del:hover{opacity:1;background:#ef4444}
.lv-qw-add-cat-btn{padding:4px 10px;border-radius:999px;border:1px dashed var(--lv-lp-border-strong,rgba(15,23,42,.22));background:transparent;color:var(--lv-lp-text-sub,#64748b);font-size:11.5px;font-weight:600;cursor:pointer;font-family:inherit;transition:border-color .14s ease,color .14s ease,background-color .14s ease}
.lv-qw-add-cat-btn:hover{border-color:var(--lv-lp-accent,#2563eb);color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,.06))}
.lv-qw-add-cat-row{display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:9px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border-strong)}
.lv-qw-add-cat-input{flex:1;min-width:0;padding:4px 8px;border-radius:6px;border:1px solid var(--lv-lp-border-strong);background:var(--lv-lp-card-bg);color:var(--lv-lp-text);font-size:12px;font-family:inherit}
.lv-qw-add-cat-input:focus{outline:none;border-color:var(--lv-lp-accent)}
.lv-qw-nb-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 9px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11.5px}
.lv-qw-nb-select{flex:1;min-width:0;padding:4px 8px;border-radius:6px;border:1px solid var(--lv-lp-border-strong);background:var(--lv-lp-card-bg);color:var(--lv-lp-text);font-size:11.5px;font-family:inherit;cursor:pointer}
.lv-qw-custom-doc-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 9px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11.5px}
.lv-qw-custom-doc-name{flex:1;min-width:0;font-weight:600;color:var(--lv-lp-accent,#2563eb);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lv-qw-custom-doc-btns{display:flex;align-items:center;gap:5px;flex-shrink:0}
.lv-qw-attach-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;padding:6px 0 2px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,.1))}
.lv-qw-attach-triggers{display:flex;align-items:center;gap:5px}
.lv-qw-link-mode-group{display:inline-flex;align-items:center;gap:2px;padding:2px;border-radius:999px;background:var(--lv-lp-panel-bg,#f1f5f9);border:1px solid var(--lv-lp-border,rgba(15,23,42,.1))}
.lv-qw-mode-pill{padding:2px 7px;border:none;border-radius:999px;font-size:10px;font-weight:600;color:var(--lv-lp-text-sub,#64748b);background:transparent;cursor:pointer;transition:all .12s ease}
.lv-qw-mode-pill:hover:not(.is-active){color:var(--lv-lp-accent,#2563eb)}
.lv-qw-mode-pill.is-active{background:var(--lv-lp-card-bg,#fff);color:var(--lv-lp-accent,#2563eb);box-shadow:0 1px 3px rgba(0,0,0,.1)}
.lv-qw-attach-list{display:flex;flex-wrap:wrap;gap:6px;padding:4px 0;max-height:110px;overflow-y:auto}
.lv-qw-attach-chip{display:inline-flex;align-items:center;gap:6px;padding:3px 8px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,.12));font-size:11px}
.lv-qw-attach-thumb{width:22px;height:22px;object-fit:cover;border-radius:4px;flex-shrink:0}
.lv-qw-attach-name{max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}
.lv-qw-attach-size{color:var(--lv-lp-text-sub);font-size:9.5px}
.lv-qw-item-mode-btn{padding:1px 5px;font-size:9.5px;font-weight:600;border-radius:4px;background:var(--lv-lp-accent-soft);color:var(--lv-lp-accent);border:none;cursor:pointer}
.lv-qw-attach-remove{border:none;background:transparent;color:var(--lv-lp-text-sub);cursor:pointer;font-size:11px;padding:0 2px}
.lv-qw-attach-remove:hover{color:#ef4444}
.lv-qw-doc-picker-modal{position:absolute;top:50px;left:14px;right:14px;z-index:25;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong);border-radius:12px;box-shadow:0 12px 30px rgba(0,0,0,.22);padding:10px;display:flex;flex-direction:column;gap:8px;animation:lvFadeIn .15s ease}
.lv-qw-doc-search-input{width:100%;box-sizing:border-box;padding:6px 10px;font-size:12.5px;border:1px solid var(--lv-lp-border-strong);border-radius:8px;background:var(--lv-lp-panel-bg);color:var(--lv-lp-text)}
.lv-qw-doc-results{max-height:180px;overflow-y:auto;display:flex;flex-direction:column;gap:4px}
.lv-qw-doc-item{display:flex;align-items:center;justify-content:space-between;padding:6px 8px;border-radius:6px;cursor:pointer;font-size:12px;border:none;background:transparent;text-align:left;color:var(--lv-lp-text);width:100%}
.lv-qw-doc-item:hover{background:var(--lv-lp-accent-soft);color:var(--lv-lp-accent)}
.lv-qw-textarea.is-dragover{border-color:var(--lv-lp-accent,#2563eb);box-shadow:0 0 0 3px var(--lv-lp-accent-soft,rgba(37,99,235,.2))}
.lv-qw-tag-chip{padding:3px 8px;border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,.1));background:var(--lv-lp-panel-bg,#f8fafc);color:var(--lv-lp-text,#0f172a);font-size:11px;cursor:pointer;font-family:inherit;transition:background-color .12s ease,border-color .12s ease,color .12s ease,transform .1s ease}
.lv-qw-tag-chip:active,.lv-qw-time-chip:active{transform:scale(.95)}
.lv-qw-tag-chip:not([style*="color"]):hover{background:var(--lv-lp-accent-soft,rgba(37,99,235,.1));border-color:var(--lv-lp-accent,#2563eb);color:var(--lv-lp-accent,#2563eb)}
.lv-qw-time-chip{padding:2.5px 7px;border-radius:5px;border:1px solid var(--lv-lp-border,rgba(15,23,42,.08));background:var(--lv-lp-card-bg,#fff);color:var(--lv-lp-text-sub,#64748b);font-size:10.5px;cursor:pointer;font-family:inherit;transition:background-color .12s ease,border-color .12s ease,color .12s ease}
.lv-qw-time-chip:not(.active):hover{background:var(--lv-lp-accent-soft,rgba(37,99,235,.1));border-color:var(--lv-lp-accent,#2563eb);color:var(--lv-lp-accent,#2563eb)}
.lv-qw-time-chip.active{background:var(--lv-lp-accent,#2563eb)!important;border-color:var(--lv-lp-accent,#2563eb)!important;color:#ffffff!important;font-weight:600}
.lv-qw-time-chip.active:hover{background:var(--lv-lp-accent,#2563eb)!important;color:#ffffff!important;filter:brightness(1.08)}
.lv-qw-textarea{width:100%;box-sizing:border-box;min-height:120px;max-height:260px;resize:vertical;border-radius:12px;padding:12px 14px;font-size:14px;line-height:1.65;font-family:inherit;border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,.14));background:var(--lv-lp-card-bg,#fff);color:var(--lv-lp-text,#0f172a);transition:border-color .15s ease,box-shadow .15s ease}
.lv-qw-textarea:focus{outline:none;border-color:var(--lv-lp-accent,#2563eb);box-shadow:0 0 0 3px var(--lv-lp-accent-soft,rgba(37,99,235,.15))}
.lv-qw-preview-tag,.lv-qw-draft-hint,.lv-qw-recent-strip{font-size:11px;color:var(--lv-lp-text-sub,#64748b);padding:4.5px 9px;border-radius:7px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,.1))}
.lv-qw-draft-hint{display:flex;align-items:center;justify-content:space-between;font-size:10.5px}
.lv-qw-recent-strip{display:flex;align-items:center;gap:6px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:10.5px}
.lv-qw-recent-strip .lv-qw-strip-text{flex:1 1 auto;overflow:hidden;text-overflow:ellipsis;min-width:0}
.lv-qw-undo-btn{flex-shrink:0;border:none;cursor:pointer;font-size:10.5px;font-weight:650;padding:2px 8px;border-radius:6px;background:var(--lv-lp-accent-soft,rgba(37,99,235,.12));color:var(--lv-lp-accent,#2563eb);font-family:inherit;-webkit-tap-highlight-color:transparent;transition:transform .12s ease,opacity .12s ease}
.lv-qw-undo-btn:hover{background:var(--lv-lp-accent-soft,rgba(37,99,235,.22));color:var(--lv-lp-accent,#2563eb)}
.lv-qw-cat-count{opacity:.72;font-weight:600}
.lv-restore-warn{font-size:11.5px;line-height:1.55;color:var(--lv-lp-text,#0f172a);background:rgba(245,158,11,.1);border:1px solid rgba(245,158,11,.3);padding:7px 10px;border-radius:8px}
.lv-restore-pick{display:flex;align-items:center;gap:6px}
.lv-restore-summary{display:flex;flex-direction:column;gap:4px;font-size:11.5px;color:var(--lv-lp-text,#0f172a);background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,.1));padding:7px 10px;border-radius:8px}
.lv-qw-attach-strip{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:6px 8px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,.1))}
.lv-qw-attach-thumb{position:relative;width:56px;height:56px;border-radius:9px;overflow:hidden;border:1.5px solid var(--lv-lp-border-strong,rgba(15,23,42,.14));background:var(--lv-lp-panel-bg,#f1f5f9);flex-shrink:0;cursor:pointer;transition:transform .14s ease,box-shadow .14s ease}
.lv-qw-attach-thumb:hover{transform:translateY(-1px);box-shadow:0 4px 10px rgba(0,0,0,.12)}
.lv-qw-attach-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.lv-qw-attach-del{position:absolute;top:0;right:0;width:22px;height:22px;border:none;border-radius:0 0 0 8px;background:rgba(15,23,42,.72);color:#fff;font-size:13px;font-weight:700;line-height:20px;padding:0;cursor:pointer;font-family:inherit;display:flex;align-items:center;justify-content:center;transition:background .15s ease}
.lv-qw-attach-del:hover{background:#ef4444}
.lv-qw-attach-del:active{transform:scale(.88)}
.lv-qw-attach-thumb.lv-qw-attach-busy{display:flex;align-items:center;justify-content:center}
.lv-qw-attach-thumb.lv-qw-attach-busy::after{content:"";width:18px;height:18px;border-radius:50%;border:2px solid var(--lv-lp-accent,#2563eb);border-top-color:transparent;animation:lvSpin .8s linear infinite}
.lv-qw-attach-actions{display:flex;align-items:center;gap:6px;margin-top:4px}
.lv-qw-draft-clear{border:none;background:transparent;color:var(--lv-lp-accent,#2563eb);cursor:pointer;font-size:10.5px;padding:0 2px;font-weight:600}
.lv-qw-preview-text{font-weight:600;color:var(--lv-lp-text,#0f172a)}
.lv-qw-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:10px 16px 13px;border-top:1px solid var(--lv-lp-border,rgba(15,23,42,.08));font-size:11px;color:var(--lv-lp-text-sub,#64748b);flex-shrink:0}
.lv-qw-tip-wrap{display:flex;align-items:center;gap:8px;min-width:0}
.lv-qw-char-count{font-variant-numeric:tabular-nums;opacity:.85}
.lv-qw-actions{display:flex;gap:7px;margin-left:auto}
.lv-qw-btn{padding:6px 13px;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,.12));background:var(--lv-lp-panel-bg,#f8fafc);color:var(--lv-lp-text,#0f172a);transition:background-color .15s ease,border-color .15s ease,transform .12s ease,opacity .15s ease,color .15s ease,filter .15s ease,box-shadow .15s ease}
.lv-qw-btn:not(.lv-qw-btn-primary):not(.lv-qw-btn-secondary):hover:not(:disabled){background:var(--lv-lp-card-hover-bg,#f1f5f9);color:var(--lv-lp-text,#0f172a);border-color:var(--lv-lp-border-strong,rgba(15,23,42,.25))}
.lv-qw-btn:active:not(:disabled){transform:scale(.96)}
.lv-qw-btn:disabled{opacity:.58;cursor:not-allowed}
.lv-qw-btn-secondary{color:var(--lv-lp-accent,#2563eb);border-color:color-mix(in srgb,var(--lv-lp-accent,#2563eb) 35%,var(--lv-lp-border-strong));background:var(--lv-lp-accent-soft,rgba(37,99,235,.08))}
.lv-qw-btn-secondary:hover:not(:disabled){background:var(--lv-lp-accent-soft,rgba(37,99,235,.18))!important;color:var(--lv-lp-accent,#2563eb)!important;border-color:var(--lv-lp-accent,#2563eb)!important;box-shadow:0 1px 4px rgba(37,99,235,.15)}
.lv-qw-btn-primary{background:var(--lv-lp-accent,#2563eb)!important;color:#ffffff!important;border-color:var(--lv-lp-accent,#2563eb)!important;box-shadow:0 2px 6px rgba(37,99,235,.2)}
.lv-qw-btn-primary:hover:not(:disabled){background:var(--lv-lp-accent,#2563eb)!important;color:#ffffff!important;border-color:var(--lv-lp-accent,#2563eb)!important;filter:brightness(1.08);box-shadow:0 4px 12px rgba(37,99,235,.32);transform:translateY(-1px)}
.lv-doc-recycle-btn:hover{background:rgba(239,68,68,.14)!important;color:#ef4444!important;border-color:rgba(239,68,68,.35)!important}
.lv-group-recycle-btn:hover{background:rgba(239,68,68,.16)!important;color:#ef4444!important;border-color:rgba(239,68,68,.4)!important}
.lv-set-keep-btn:hover,.lv-group-diff-btn:hover,.lv-doc-snippet-btn:hover,.lv-doc-jump-btn:hover,.lv-doc-more-btn:hover,.lv-block-locate-btn:hover,.lv-block-single-dedup-btn:hover,.lv-export-audit-btn:hover{background:var(--lv-lp-accent-soft,rgba(37,99,235,.18))!important;color:var(--lv-lp-accent,#2563eb)!important;border-color:var(--lv-lp-accent,#2563eb)!important}
.lv-recycle-all-conflicts-btn:hover,.lv-clean-lifelog-btn:hover,.lv-recycle-clip-group-btn:hover,.lv-toggle-empty-filter-btn:hover{background:rgba(239,68,68,.14)!important;color:#ef4444!important;border-color:rgba(239,68,68,.35)!important}
.lv-qw-btn:focus-visible,.lv-qw-cat-chip:focus-visible,.lv-qw-tag-chip:focus-visible,.lv-qw-time-chip:focus-visible,.lv-qw-close:focus-visible,.lv-qw-badge-btn:focus-visible{outline:2px solid var(--lv-lp-accent,#2563eb);outline-offset:2px}
.lv-qw-btn:focus-visible,.lv-qw-cat-chip:focus-visible,.lv-qw-tag-chip:focus-visible,.lv-qw-time-chip:focus-visible,.lv-qw-close:focus-visible,.lv-qw-badge-btn:focus-visible{outline:2px solid var(--lv-lp-accent,#2563eb);outline-offset:2px}
@media (max-width:600px){
  .lv-qw-textarea,.lv-qw-add-cat-input,.lv-qw-nb-select{font-size:16px}
  .lv-qw-btn{min-height:38px;padding:7px 14px}
}
@media (max-width:480px){
  .lv-qw-card{width:96vw!important;max-width:96vw!important;border-radius:14px!important}
  .lv-qw-foot{flex-direction:column!important;align-items:stretch!important;gap:8px!important;padding:8px 12px 12px!important}
  .lv-qw-actions{width:100%!important;display:flex!important;gap:6px!important}
  .lv-qw-btn{flex:1!important;text-align:center!important;display:inline-flex!important;align-items:center!important;justify-content:center!important}
}
.lv-conflict-tab{padding:5px 12px;border-radius:7px;border:1px solid var(--lv-lp-border,rgba(15,23,42,.12));background:var(--lv-lp-panel-bg,#f8fafc);color:var(--lv-lp-text-sub,#64748b);font-size:11.5px;font-weight:600;cursor:pointer;font-family:inherit;white-space:nowrap;flex-shrink:0;transition:background-color .15s ease,border-color .15s ease,color .15s ease,transform .12s ease}
.lv-conflict-tab:hover{background:var(--lv-lp-accent-soft,rgba(37,99,235,.08));color:var(--lv-lp-accent,#2563eb)}
.lv-conflict-tab:active{transform:scale(.96)}
.lv-conflict-tab.active{background:var(--lv-lp-accent-soft,rgba(37,99,235,.14));border-color:var(--lv-lp-accent,#2563eb);color:var(--lv-lp-accent,#2563eb)}
.lv-diff-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.lv-conflict-tab-view{-webkit-overflow-scrolling:touch;overscroll-behavior-y:contain;touch-action:pan-y}
.lv-reconcile-stat-chip{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,.1));font-size:11px;font-weight:600}
.lv-reconcile-filter-chip{padding:3px 9px;border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,.12));background:var(--lv-lp-panel-bg,#f8fafc);color:var(--lv-lp-text-sub,#64748b);font-size:11px;font-weight:600;cursor:pointer;transition:all .15s ease}
.lv-reconcile-filter-chip:hover{background:var(--lv-lp-accent-soft,rgba(37,99,235,.08));color:var(--lv-lp-accent,#2563eb)}
.lv-reconcile-filter-chip.active{background:var(--lv-lp-accent-soft,rgba(37,99,235,.14));border-color:var(--lv-lp-accent,#2563eb);color:var(--lv-lp-accent,#2563eb)}
@media (max-width:560px){
  .lv-diff-grid{grid-template-columns:1fr!important}
}
@media (max-width:600px){
  .lv-conflict-tab-view{max-height:calc(85dvh - 150px)!important}
}
.lv-cfg-container{display:flex;width:100%;height:100%;min-height:0}
.lv-cfg-sidebar{width:184px;flex-shrink:0;border-right:1px solid var(--lv-lp-border,rgba(15,23,42,.08));background:var(--lv-lp-panel-bg,#f8fafc);display:flex;flex-direction:column;padding:10px 8px;gap:4px;overflow-y:auto;box-sizing:border-box}
.lv-cfg-tab-btn{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:7px;font-size:12.5px;font-weight:500;color:var(--lv-lp-text-sub,#64748b);background:transparent;border:1px solid transparent;cursor:pointer;text-align:left;transition:all .15s ease;user-select:none;font-family:inherit}
.lv-cfg-tab-btn:hover{background:var(--lv-lp-card-bg,#fff);color:var(--lv-lp-text,#0f172a);border-color:var(--lv-lp-border,rgba(15,23,42,.08))}
.lv-cfg-tab-btn.active{background:var(--lv-lp-accent-soft,rgba(37,99,235,.12));color:var(--lv-lp-accent,#2563eb);font-weight:600;border-color:rgba(37,99,235,.2)}
.lv-cfg-panel{flex:1 1 auto;min-width:0;min-height:0;padding:16px 22px;overflow-y:auto;display:flex;flex-direction:column;gap:12px;font-size:12.5px;color:var(--lv-lp-text,#0f172a);box-sizing:border-box}
@media (max-width:600px){
  .lv-cfg-container{flex-direction:column!important}
  .lv-cfg-sidebar{width:100%!important;flex-direction:row!important;overflow-x:auto!important;border-right:none!important;border-bottom:1px solid var(--lv-lp-border,rgba(15,23,42,.08))!important;padding:6px!important;white-space:nowrap!important}
  .lv-cfg-tab-btn{padding:6px 10px!important;font-size:12px!important}
  .lv-cfg-panel{padding:12px 14px!important}
}

/* ===== 设备矩阵适配：平板 / 折叠屏内屏（≥600px）底部抽屉 → 居中悬浮卡片 ===== */
@media (min-width: 600px) {
    #lv-launchpad-sheet-mask { align-items: center; padding: 24px; box-sizing: border-box; }
    #lv-launchpad-sheet-mask .lv-sheet {
        max-width: 560px;
        width: auto;
        min-width: min(420px, 92vw);
        border-radius: 20px;
        max-height: 82dvh;
        animation: lvSheetCenter 200ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .lv-sheet-handle { display: none; }
}
@keyframes lvSheetCenter { from { transform: scale(0.96); opacity: 0; } to { transform: scale(1); opacity: 1; } }

/* 手机横屏矮窗：紧凑布局，隐藏提示行让位内容 */
@media (orientation: landscape) and (max-height: 500px) {
    #lv-launchpad-sheet-mask .lv-sheet { max-height: 92dvh; padding-top: 8px; }
    .lv-sheet-grid { gap: 8px; }
    .lv-sheet-hint { display: none; }
}

/* 触控目标防误触：禁双击缩放，磁贴/行动 chips/结果行/关闭键统一 */
.lv-sheet-tile, .lv-sheet-action-chip, .lv-sheet-result, .lv-sheet-close, .lv-sheet-moon, .lv-sheet-today-chip { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }

/* ===== 今日一站式聚合条：各插件徽记数字一眼总览，点 chip 直达 ===== */
.lv-sheet-today { display: flex; align-items: center; gap: 6px; overflow-x: auto; margin: 0 0 8px; padding: 5px 8px; border-radius: 11px; background: var(--lv-lp-accent-soft); border: 1px solid color-mix(in srgb, var(--lv-lp-accent) 16%, transparent); overscroll-behavior-x: contain; scrollbar-width: none; }
.lv-sheet-today::-webkit-scrollbar { display: none; }
.lv-sheet-today-label { flex-shrink: 0; font-size: 11.5px; font-weight: 700; color: var(--lv-lp-accent); }
.lv-sheet-today-chip {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    border: 1px solid var(--lv-lp-border);
    background: var(--lv-lp-card-bg);
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);
    border-radius: 999px;
    padding: 3.5px 10px;
    font-size: 12px;
    font-weight: 600;
    color: var(--lv-lp-text);
    cursor: pointer;
}
.lv-sheet-today-chip:active { transform: scale(0.96); }
.lv-sheet-today-dot { width: 7px; height: 7px; border-radius: 999px; background: var(--lv-lp-accent); }

/* ===== 专注模式：坞头 🌙 开关 + 入口徽记 ===== */
.lv-sheet-moon {
    border: 1px solid var(--lv-lp-border);
    background: var(--lv-lp-card-bg);
    font-size: 11.5px;
    line-height: 1;
    height: 32px;
    min-width: 32px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 9px;
    border-radius: 999px;
    color: var(--lv-lp-text);
    cursor: pointer;
    white-space: nowrap;
    flex-shrink: 0;
    transition: transform 0.12s ease, background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
.lv-sheet-moon:active { transform: scale(0.95); }
.lv-sheet-moon[aria-pressed="true"] {
    background: var(--lv-lp-accent-soft);
    border-color: color-mix(in srgb, var(--lv-lp-accent) 30%, transparent);
    color: var(--lv-lp-accent);
    font-weight: 600;
}
/* Keep compact visuals while giving phone actions their own usable hit areas. */
#lv-launchpad-sheet-mask button,
#lv-launchpad-sheet-mask .lv-sheet-search {
    min-height: 40px;
}
#lv-launchpad-sheet-mask .lv-sheet-close { width: 44px; height: 44px; min-width: 44px; min-height: 44px; }
#lv-launchpad-sheet-mask .lv-sheet-moon { min-width: 40px; min-height: 40px; padding: 0 10px; }
#lv-launchpad-sheet-mask .lv-sheet-search { font-size: 16px; height: 42px; }
#lv-launchpad-sheet-mask .lv-sheet-action-chip { min-width: 44px; min-height: 40px; }
#lv-launchpad-sheet-mask .lv-sheet-search-clear { width: 36px; height: 36px; min-height: 36px !important; }
#lv-launchpad-sheet-mask .lv-sheet-inbox-panel select,
#lv-launchpad-sheet-mask .lv-sheet-inbox-panel input,
#lv-launchpad-sheet-mask .lv-sheet-inbox-panel button,
#lv-launchpad-sheet-mask .lv-sheet-community-bar button {
    min-height: 44px;
    box-sizing: border-box;
}
#lv-launchpad-sheet-mask .lv-sheet.lv-sheet-dragging { will-change: transform; }
@media (max-width: 600px) {
    #lv-launchpad-sheet-mask select,
    #lv-launchpad-sheet-mask input { font-size: 16px !important; }
}
@media (prefers-reduced-motion: reduce) {
    #lv-launchpad-mobile-ball { transition: none; }
}

.b3-menu__item svg {
    max-width: 16px !important;
    max-height: 16px !important;
    flex-shrink: 0 !important;
}
.b3-menu__icon {
    width: 14px !important;
    height: 14px !important;
    max-width: 16px !important;
    max-height: 16px !important;
    flex-shrink: 0 !important;
}
html[data-lv-motion="off"] #lv-notice-host,
html[data-lv-motion="off"] #lv-notice-host *,
html[data-lv-motion="off"] #lv-quick-workspace-mask,
html[data-lv-motion="off"] #lv-quick-workspace-mask *,
html[data-lv-motion="off"] #lv-launchpad-sheet-mask,
html[data-lv-motion="off"] #lv-launchpad-sheet-mask *,
html[data-lv-motion="off"] #lv-ai-wait-overlay-mask,
html[data-lv-motion="off"] #lv-ai-wait-overlay-mask *,
html[data-lv-motion="off"] .lv-ai-wait-mask,
html[data-lv-motion="off"] .lv-ai-wait-mask *,
html[data-lv-motion="off"] .lv-ai-thinking,
html[data-lv-motion="off"] .lv-ai-thinking *,
html[data-lv-motion="off"] #lv-launchpad-mobile-ball {
    animation: none !important;
    transition: none !important;
}`;function jo(z){let q=z.window,I=z.document,We=z.localStorage,ae=z.Date||globalThis.Date,Ga=z.location,Ue=z.navigator,gt=z.fetch,Pe=z.setTimeout,Oe=z.clearTimeout,Ya=z.setInterval,Va=z.clearInterval,Qa=z.requestAnimationFrame,Za=z.cancelAnimationFrame,tn=z.CustomEvent,Re=z.Event,Ko=z.PROTOCOL_VERSION??200,ct=z.getTodayKey,Xe=z.getSafeLocalStorage,v=z.escapeHtml,Lt=z.lvSurfaceStack,Fn=z.withDocLock,nn=z.getNotifyFocusUntil,ft=z.isNotifyFocusActive,on=z.setNotifyFocusUntil,an=z.clearNotifyFocus,N=z.lvNotify,Kn=z.persistSecretToSiyuanSlot,Wo=z.getAiHub,bt=z.getActivityHub,ln=z.lvActivity,rn=z.lvBackup,Ze=z.LV_FEEDBACK_QQ_GROUP,Pt=z.LV_FEEDBACK_EMAIL,Wn=z.openJoinQqGroup,Rt=z.lvEcosystem,Un=z.getReconciliationWhitelist,Uo=z.saveReconciliationWhitelist,Go=z.addReconciliationWhitelist,Gn=z.removeReconciliationWhitelist,Yo=z.isReconciliationWhitelisted,sn=z.formatSyTimestamp,Vo=z.formatBlockType,Qo=z.isBenignHomonymTitle,Zo=()=>z.getLvAiJudge(),cn=new Proxy({},{get(t,e){let n=Zo(),o=n?.[e];return typeof o=="function"?o.bind(n):o}}),Yn=z.getLaunchpadStates,Vn=z.restoreAllHiddenPlugins,Ne=z.getLaunchpadHub,Ja=z.MOBILE_ENTRY_ID,Jo=z.DESKTOP_ENTRY_ID,ot=z.MOBILE_SHEET_ID,et=z.isMobileFrontend,ne=z.hapticFeedback,yt=z.getMobileEntryMode,dn=z.setMobileEntryMode,Ge=z.refreshEntryBadgeDot,Et=z.getLaunchpadRuntimeBag,dt=z.syncTopBarConvergence,Xo=z.DESKTOP_POPOVER_ID,ea=z.resetPopoverPressGuard,Qn=z.lvPopoverSafeSwap,ta=z.getLaunchpadViewMode,na=z.setLaunchpadViewMode,oa=z.getLaunchpadActionLimit,aa=z.setLaunchpadActionLimit,la=z.isDesktopPopoverOpen,Te=z.closeDesktopLaunchpadPopover,Zn=(...t)=>z.getAiHubUi().buildAiWaterfallFlowchartHtml(...t),Jn=(...t)=>z.getAiHubUi().buildAiTierCardsHtml(...t),Xn=(...t)=>z.getAiHubUi().attachAiHubEventListeners(...t),ia=z.recomputeBallSuppression,Xa=z.wireMobileSuppression,ra=z.armSheetHistory,$e=z.closeMobileSheet,eo=z.getSearchHistory,pn=z.pushSearchHistory,to=z.getRecentTileIds,Ye=z.pushRecentTileId,no=z.resolveIconHref,_t=z.dismissActiveMobilePluginDialogs,el=z.showMessage,un=z.DEFAULT_LIFELOG_CATEGORIES,Ve=z.getQuickWorkspaceConfig,ze=z.saveQuickWorkspaceConfig,re=z.lvKernelPost,oo=z.createSafeAbortController,ao=(...t)=>z.mountLvAiThinkingCard(...t),sa=z.getCategoryEmoji,xt=z.getCurrentOpenDocInfo,at=z.listOpenNotebooks,Ot=z.resolveDailyNotebookId,Qe=z.openDocumentById,ca=z.openBlockById,lo=z.getXiaolvDiaryZoneConfig,io=z.setXiaolvDiaryZoneConfig,da=z.escapeKitIalValue,ro=z.buildXiaolvLifeLogAttrs,jt=z.getDailyNoteBucket,so=z.invalidateTodayDailyNoteCache,Ft=z.escapeSql,co=z.parseKitIalMap,pa=z.parseXiaolvLifeLogBlock,ua=z.formatXiaolvLifeLogText,va=z.formatXiaolvLifeLogMarkdown,po=z.lvOmnisearch,Kt=z.lvAutomation,ga=z.customConfigSections,uo=z.showDocTreeNativeMenu,fa=z.sanitizeFileNameSegment,je=z.lvBlockAssistant,tl=z.getDoubleClickActionId,nl=z.setDoubleClickActionId,vn=z.getTodaySummary,vo=z.syncEntryOpenState,ba=z.safeRequire||(()=>null),ya=z.queryActiveProtyle||(()=>null),gn=()=>{z.ensureStyles?.(),z.injectChunkStyles?.("lv-kit-compass",Ka)};gn();function go(){if(typeof I>"u"||!I.head||typeof I.createElement!="function")return;let t=`
.lv-desktop-launchpad-popover {
  --lv-lp-bg: linear-gradient(165deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 250, 252, 0.98) 100%);
  --lv-lp-panel-bg: #f8fafc;
  --lv-lp-card-bg: #ffffff;
  --lv-lp-card-hover-bg: #ffffff;
  --lv-lp-border: rgba(15, 23, 42, 0.075);
  --lv-lp-border-strong: rgba(15, 23, 42, 0.12);
  --lv-lp-text: #0f172a;
  --lv-lp-text-sub: #64748b;
  --lv-lp-accent: #2563eb;
  --lv-lp-accent-soft: rgba(37, 99, 235, 0.09);
  --lv-lp-card-shadow: 0 2px 6px -1px rgba(15, 23, 42, 0.04), 0 1px 2px -1px rgba(15, 23, 42, 0.03), inset 0 1px 0 rgba(255, 255, 255, 0.9);
  --lv-lp-icon-inset: inset 0 1px 0 rgba(255, 255, 255, 0.65);
  --lv-lp-icon-inset-hover: inset 0 1px 0 rgba(255, 255, 255, 0.8);
  font-family: var(--b3-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif);
  color: var(--lv-lp-text);
  background: var(--lv-lp-bg) !important;
  border: 1px solid var(--lv-lp-border-strong) !important;
  border-radius: 18px;
  box-shadow: 0 24px 56px -12px rgba(15, 23, 42, 0.18), 0 8px 20px -6px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85) !important;
  backdrop-filter: blur(14px) saturate(190%);
  -webkit-backdrop-filter: blur(14px) saturate(190%);
  transition: opacity 0.18s cubic-bezier(0.16, 1, 0.3, 1), transform 0.18s cubic-bezier(0.16, 1, 0.3, 1);
  animation: lvPopoverEnter 0.18s cubic-bezier(0.16, 1, 0.3, 1);
  outline: none;
  box-sizing: border-box;
}
:is([data-theme-mode="dark"], [data-appearance="dark"], body.body--dark, body.theme--dark, html.dark) .lv-desktop-launchpad-popover {
  --lv-lp-bg: linear-gradient(165deg, rgba(24, 28, 38, 0.97) 0%, rgba(15, 18, 26, 0.98) 100%);
  --lv-lp-panel-bg: rgba(30, 36, 49, 0.76);
  --lv-lp-card-bg: rgba(33, 39, 53, 0.92);
  --lv-lp-card-hover-bg: rgba(40, 47, 64, 0.98);
  --lv-lp-border: rgba(255, 255, 255, 0.085);
  --lv-lp-border-strong: rgba(255, 255, 255, 0.14);
  --lv-lp-text: #f8fafc;
  --lv-lp-text-sub: #94a3b8;
  --lv-lp-accent: #60a5fa;
  --lv-lp-accent-soft: rgba(59, 130, 246, 0.18);
  --lv-lp-card-shadow: 0 4px 12px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  --lv-lp-icon-inset: inset 0 1px 0 rgba(255, 255, 255, 0.12);
  --lv-lp-icon-inset-hover: inset 0 1px 0 rgba(255, 255, 255, 0.18);
  box-shadow: 0 28px 60px -10px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
}`,e=I.getElementById("lv-launchpad-desktop-styles");try{let n=e??I.createElement("style");if(e&&e.getAttribute?.("data-lv-ver")==="3.3")return;n.id="lv-launchpad-desktop-styles",n.setAttribute?.("data-lv-ver","3.3"),n.textContent=t+`
#toolbar > :is([id^="plugin_siyuan-"], [id^="plugin_xiaolv-"]):not([data-lv-pinned="true"]):is(
  [id*="checkin"], [id*="home"], [id*="contacts"], [id*="glean"],
  [id*="lv-cards"], [id*="exam"], [id*="speed-switch"], [id*="common"]
) {
  display: none !important;
}
html[data-lv-motion="off"] .lv-desktop-launchpad-popover,
html[data-lv-motion="off"] .lv-desktop-launchpad-popover *,
html[data-lv-motion="off"] #lvLaunchpadDesktopEntry,
html[data-lv-motion="off"] #lvLaunchpadMobileEntry {
  animation: none !important;
  transition: none !important;
}
#lvLaunchpadDesktopEntry {
  display: inline-flex !important;
  position: relative;
  flex-shrink: 0;
}
#lvLaunchpadDesktopEntry,
#lvLaunchpadMobileEntry {
  transition: transform 0.14s ease, background-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;
}
/* LPM-1（2026-11-25 性能优化）：模态弹窗打开期间隐藏移动罗盘入口。
   改用 wireMobileSuppression 显式挂载 .lv-entry-suppressed 类名，彻底清零根级 CSS has 选择器样式失效风暴。 */
#lvLaunchpadMobileEntry.lv-entry-suppressed {
  opacity: 0 !important;
  pointer-events: none !important;
  visibility: hidden !important;
}
#lvLaunchpadDesktopEntry:active,
#lvLaunchpadMobileEntry:active {
  transform: scale(0.91);
}
#lvLaunchpadDesktopEntry.lv-entry-open,
#lvLaunchpadMobileEntry.lv-entry-open {
  background: var(--b3-theme-primary-lightest, rgba(37, 99, 235, 0.14)) !important;
  color: var(--b3-theme-primary, #2563eb) !important;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--b3-theme-primary, #2563eb) 32%, transparent);
}
.lv-desktop-launchpad-popover * {
  box-sizing: border-box;
}
.lv-desktop-launchpad-popover.lv-popover-settled {
  animation: none !important;
}
@keyframes lvPopoverEnter {
  from { opacity: 0; transform: translateY(-8px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.lv-desktop-launchpad-popover.lv-popover-closing {
  opacity: 0;
  transform: translateY(-4px) scale(0.98);
  pointer-events: none;
}
.lv-pop-sub-btn:focus-visible,
.lv-pop-view-tab:focus-visible,
.lv-pop-quick-pill:focus-visible,
.lv-pop-tile:focus-visible,
.lv-pop-action-row:focus-visible,
.lv-pop-hit-item:focus-visible,
.lv-pop-ticker-pill:focus-visible,
.lv-pop-strip-chip:focus-visible,
.lv-pop-pin-btn:focus-visible,
.lv-pop-close-btn:focus-visible,
.lv-pop-search-clear:focus-visible {
  outline: 2px solid var(--lv-lp-accent);
  outline-offset: 2px;
}
.lv-pop-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 10px 12px 9px;
  border-bottom: 1px solid var(--lv-lp-border);
  background: var(--lv-lp-card-bg);
  flex-shrink: 0;
}
.lv-pop-view-tabs {
  display: inline-flex;
  background: var(--lv-lp-panel-bg);
  border: 1px solid var(--lv-lp-border);
  border-radius: 7px;
  padding: 2px;
}
.lv-pop-view-tab {
  border: none;
  background: transparent;
  color: var(--lv-lp-text-sub);
  font-size: 11px;
  padding: 2.5px 6px;
  border-radius: 5px;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.14s ease, color 0.14s ease, box-shadow 0.14s ease;
}
.lv-pop-view-tab.active {
  background: var(--lv-lp-card-bg);
  color: var(--lv-lp-text);
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
}
.lv-pop-sub-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3.5px 7px;
  border-radius: 7px;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  border: 1px solid var(--lv-lp-border);
  background: var(--lv-lp-card-bg);
  color: var(--lv-lp-text);
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.02);
  font-family: inherit;
  transition: transform 0.14s ease, background 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease, color 0.14s ease;
  user-select: none;
}
.lv-pop-header .lv-pop-sub-btn {
  padding: 3px 6px;
}
.lv-pop-footer .lv-pop-sub-btn {
  padding: 3px 6px;
  gap: 3px;
}
.lv-pop-sub-btn:hover,
.lv-pop-sub-btn.active {
  border-color: var(--lv-lp-accent);
  color: var(--lv-lp-accent);
  background: var(--lv-lp-accent-soft);
}
.lv-pop-sub-btn:active,
.lv-pop-view-tab:active,
.lv-pop-strip-chip:active,
.lv-pop-action-row:active,
.lv-pop-hit-item:active {
  transform: scale(0.96);
}
.lv-pop-grid,
.lv-pop-list,
.lv-pop-pref-drawer,
.lv-pop-omni-results {
  scrollbar-width: thin;
  overscroll-behavior: contain;
}
.lv-pop-search-bar {
  margin: 2px 14px 4px;
  padding: 3.5px 9px;
  height: 28px;
  border-radius: 7px;
  border: 1px solid var(--lv-lp-border);
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--lv-lp-panel-bg);
  box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.015);
  flex-shrink: 0;
  transition: background 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
}
.lv-pop-search-bar:focus-within {
  background: var(--lv-lp-card-bg);
  border-color: var(--lv-lp-accent);
  box-shadow: 0 0 0 2px var(--lv-lp-accent-soft);
}
.lv-pop-search-input {
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  outline: none;
  font-size: 11.5px;
  color: var(--lv-lp-text);
  font-family: inherit;
}
.lv-pop-search-input::placeholder {
  color: var(--lv-lp-text-sub);
}
.lv-pop-search-clear {
  display: none;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  border: none;
  background: var(--lv-lp-border);
  color: var(--lv-lp-text-sub);
  font-size: 10px;
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
  transition: background-color 0.12s ease, color 0.12s ease, transform 0.1s ease;
}
.lv-pop-search-clear.visible {
  display: inline-flex;
}
.lv-pop-search-clear:hover {
  background: var(--lv-lp-accent-soft);
  color: var(--lv-lp-accent);
}
.lv-pop-search-clear:active {
  transform: scale(0.9);
}
.lv-pop-search-history {
  display: none;
  align-items: center;
  gap: 5px;
  margin: 0 14px 4px;
  overflow-x: auto;
  scrollbar-width: none;
  flex-shrink: 0;
}
.lv-pop-search-history.visible {
  display: flex;
}
.lv-pop-search-history::-webkit-scrollbar { display: none; }
.lv-pop-save-toast {
  font-size: 10.5px;
  font-weight: 600;
  color: #10b981;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.25);
  padding: 1.5px 8px;
  border-radius: 999px;
  opacity: 0;
  transition: opacity 0.18s ease;
  pointer-events: none;
}
.lv-pop-save-toast.visible {
  opacity: 1;
}
.lv-pop-kbd {
  font-size: 10px;
  background: var(--lv-lp-card-bg);
  padding: 1.5px 5px;
  border-radius: 4px;
  border: 1px solid var(--lv-lp-border);
  color: var(--lv-lp-text-sub);
  font-weight: 500;
  white-space: nowrap;
  box-shadow: 0 1px 0 rgba(15, 23, 42, 0.04);
}
.lv-pop-strip {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 14px 6px;
  border-bottom: 1px solid var(--lv-lp-border);
  overflow-x: auto;
  scrollbar-width: none;
  flex-shrink: 0;
  background: transparent;
}
.lv-pop-strip::-webkit-scrollbar { display: none; }
.lv-pop-strip-label {
  font-size: 10.5px;
  font-weight: 700;
  color: var(--lv-lp-text-sub);
  white-space: nowrap;
  flex-shrink: 0;
}
.lv-pop-strip-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2.5px 9px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 500;
  border: 1px solid var(--lv-lp-border);
  background: var(--lv-lp-card-bg);
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.025);
  color: var(--lv-lp-text);
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  font-family: inherit;
  transition: transform 0.14s ease, background 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease, color 0.14s ease;
}
.lv-pop-strip-chip:hover {
  border-color: var(--lv-lp-accent);
  color: var(--lv-lp-accent);
  background: var(--lv-lp-accent-soft);
}
.lv-pop-tile {
  --tile-brand: #3b82f6;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 9px 8px 8px;
  border-radius: 13px;
  border: 1px solid var(--lv-lp-border);
  background: var(--lv-lp-card-bg);
  background-image: radial-gradient(96px circle at 86% 14%, color-mix(in srgb, var(--tile-brand) 9%, transparent), transparent 72%);
  box-shadow: var(--lv-lp-card-shadow);
  cursor: pointer;
  user-select: none;
  transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), background 0.18s ease, background-image 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
  outline: none;
  min-width: 0;
}
.lv-pop-tile:hover,
.lv-pop-tile.lv-pop-tile-focused {
  background-color: var(--lv-lp-card-hover-bg);
  background-image: radial-gradient(110px circle at 85% 15%, color-mix(in srgb, var(--tile-brand) 15%, transparent), transparent 75%);
  border-color: color-mix(in srgb, var(--tile-brand) 55%, var(--lv-lp-accent));
  transform: translateY(-2px);
  box-shadow: 0 12px 24px -6px color-mix(in srgb, var(--tile-brand) 22%, rgba(15, 23, 42, 0.1)), 0 0 0 1px color-mix(in srgb, var(--tile-brand) 45%, transparent);
}
.lv-pop-tile:active {
  transform: scale(0.97);
}
.lv-pop-icon-wrap {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
  background: linear-gradient(135deg, color-mix(in srgb, currentColor 16%, var(--lv-lp-card-bg)) 0%, color-mix(in srgb, currentColor 7%, var(--lv-lp-card-bg)) 100%);
  border: 1px solid color-mix(in srgb, currentColor 24%, transparent);
  box-shadow: 0 4px 10px -2px color-mix(in srgb, currentColor 20%, transparent), var(--lv-lp-icon-inset);
  position: relative;
  transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.18s ease;
  flex-shrink: 0;
}
.lv-pop-tile:hover .lv-pop-icon-wrap,
.lv-pop-tile.lv-pop-tile-focused .lv-pop-icon-wrap {
  transform: scale(1.08) translateY(-1px);
  box-shadow: 0 6px 14px -2px color-mix(in srgb, currentColor 30%, transparent), var(--lv-lp-icon-inset-hover);
}
.lv-pop-status-dot {
  position: absolute;
  top: -2px;
  right: -2px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  border: 1.5px solid var(--lv-lp-card-bg);
  background: var(--lv-lp-accent);
}
.lv-pop-status-dot.warn { background: #f59e0b; }
.lv-pop-status-dot.error { background: #ef4444; }
.lv-pop-status-dot.success { background: #10b981; }
.lv-pop-tile.lv-pop-list-item {
  flex-direction: row;
  justify-content: space-between;
  text-align: left;
  padding: 7px 11px;
  border-radius: 10px;
}
.lv-pop-tile.lv-pop-list-item:hover,
.lv-pop-tile.lv-pop-list-item.lv-pop-tile-focused {
  transform: none;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06), 0 0 0 1px color-mix(in srgb, var(--tile-brand) 45%, var(--lv-lp-accent));
}
.lv-pop-pin-btn {
  transition: transform 0.12s ease, opacity 0.12s ease;
}
.lv-pop-tile:hover .lv-pop-pin-btn {
  opacity: 0.85 !important;
}
.lv-pop-pin-btn:hover {
  opacity: 1 !important;
  transform: scale(1.15);
  color: var(--lv-lp-accent) !important;
}
.lv-pop-badge {
  font-size: 10px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  padding: 1px 7px;
  border-radius: 999px;
  display: inline-block;
  width: fit-content;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-top: 3px;
  line-height: 1.35;
}
.lv-pop-badge.lv-badge-primary {
  background: var(--lv-lp-accent-soft);
  color: var(--lv-lp-accent);
  border: 1px solid color-mix(in srgb, var(--lv-lp-accent) 18%, transparent);
}
.lv-pop-badge.lv-badge-warn {
  background: rgba(245, 158, 11, 0.14);
  color: #d97706;
  border: 1px solid rgba(245, 158, 11, 0.24);
}
.lv-pop-badge.lv-badge-error {
  background: rgba(239, 68, 68, 0.14);
  color: #dc2626;
  border: 1px solid rgba(239, 68, 68, 0.24);
}
.lv-pop-badge.lv-badge-success {
  background: rgba(16, 185, 129, 0.12);
  color: #059669;
  border: 1px solid rgba(16, 185, 129, 0.22);
}
:is([data-theme-mode="dark"], [data-appearance="dark"], body.body--dark, body.theme--dark, html.dark) .lv-pop-badge.lv-badge-warn {
  background: rgba(245, 158, 11, 0.18);
  color: #fbbf24;
  border-color: rgba(251, 191, 36, 0.28);
}
:is([data-theme-mode="dark"], [data-appearance="dark"], body.body--dark, body.theme--dark, html.dark) .lv-pop-badge.lv-badge-error {
  background: rgba(239, 68, 68, 0.18);
  color: #f87171;
  border-color: rgba(248, 113, 113, 0.28);
}
:is([data-theme-mode="dark"], [data-appearance="dark"], body.body--dark, body.theme--dark, html.dark) .lv-pop-badge.lv-badge-success {
  background: rgba(16, 185, 129, 0.18);
  color: #34d399;
  border-color: rgba(52, 211, 153, 0.28);
}
.lv-pop-actions-drawer {
  border-top: 1px solid var(--lv-lp-border);
  background: var(--lv-lp-panel-bg);
  padding: 5px 14px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  flex-shrink: 0;
}
.lv-pop-action-row {
  padding: 5px 8px;
  border-radius: 8px;
  border: 1px solid var(--lv-lp-border);
  background: var(--lv-lp-card-bg);
  color: var(--lv-lp-text);
  font-size: 11.5px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-align: left;
  width: 100%;
  min-width: 0;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.02);
  transition: transform 0.14s ease, background 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease, color 0.14s ease;
}
.lv-pop-action-row:hover {
  background: var(--lv-lp-card-hover-bg);
  border-color: var(--lv-lp-accent);
  color: var(--lv-lp-accent);
  box-shadow: 0 3px 8px rgba(37, 99, 235, 0.08);
  transform: translateY(-1px);
}
.lv-pop-hit-item {
  padding: 8px 12px;
  border-radius: 9px;
  background: var(--lv-lp-card-bg);
  border: 1px solid var(--lv-lp-border);
  box-shadow: var(--lv-lp-card-shadow);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  text-align: left;
  font-family: inherit;
  transition: background 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
}
.lv-pop-hit-item:hover,
.lv-pop-hit-item.focused {
  background: var(--lv-lp-card-hover-bg);
  border-color: var(--lv-lp-accent);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.1);
}
.lv-pop-pulse-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  display: inline-block;
  margin-right: 5px;
  box-shadow: 0 0 6px rgba(16, 185, 129, 0.7);
}
.lv-pop-inbox-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 14px;
  height: 14px;
  padding: 0 3.5px;
  border-radius: 999px;
  background: #ef4444;
  color: #ffffff;
  font-size: 9px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  margin-left: 3px;
}
.lv-pop-quick-wrap {
  margin: 8px 14px 5px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  flex-shrink: 0;
}
.lv-pop-quick-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
}
.lv-pop-quick-pill {
  --pill-accent: var(--lv-lp-accent);
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  padding: 6.5px 8px;
  min-height: 35px;
  border-radius: 10px;
  background: var(--lv-lp-card-bg);
  border: 1px solid var(--lv-lp-border-strong);
  box-shadow: var(--lv-lp-card-shadow);
  color: var(--lv-lp-text);
  cursor: pointer;
  font-size: 11.5px;
  font-weight: 600;
  font-family: inherit;
  transition: transform 0.16s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, color 0.16s ease, opacity 0.15s ease;
  user-select: none;
  white-space: nowrap;
}
.lv-pop-quick-pill:hover {
  background: color-mix(in srgb, var(--pill-accent) 10%, var(--lv-lp-card-bg));
  border-color: var(--pill-accent);
  color: var(--pill-accent);
  transform: translateY(-1.5px);
  box-shadow: 0 5px 14px -3px color-mix(in srgb, var(--pill-accent) 24%, transparent), 0 0 0 1px color-mix(in srgb, var(--pill-accent) 55%, transparent);
}
.lv-pop-quick-pill:active {
  transform: scale(0.96);
}
.lv-pop-quick-pill[data-busy="true"] {
  opacity: 0.72;
  pointer-events: none;
}
.lv-pop-quick-pill[data-busy="true"] .lv-quick-pill-icon {
  display: inline-block;
  animation: lvSpin 0.8s linear infinite;
}
.lv-pop-quick-pill[data-done="true"] {
  border-color: #10b981;
  color: #10b981;
  background: rgba(16, 185, 129, 0.1);
}
.lv-quick-note-btn { --pill-accent: #f59e0b; }
.lv-quick-lifelog-btn { --pill-accent: #6366f1; }
.lv-quick-clip-btn { --pill-accent: #06b6d4; }
.lv-quick-diary-bottom-btn { --pill-accent: #10b981; }
.lv-quick-task-mgr-btn { --pill-accent: #3b82f6; }
.lv-quick-new-task-btn { --pill-accent: #ec4899; }
.lv-quick-random-walk-btn { --pill-accent: #8b5cf6; }
.lv-quick-reload-btn { --pill-accent: #64748b; }
.lv-pop-quick-pill .lv-quick-pill-left {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}
.lv-pop-quick-pill .lv-quick-pill-icon {
  font-size: 13.5px;
  line-height: 1;
}
.lv-pop-quick-pill .lv-quick-pill-text {
  font-size: 11.5px;
  font-weight: 650;
}
.lv-pop-quick-pill .lv-quick-pill-key {
  font-size: 9px;
  font-weight: 700;
  font-family: monospace;
  padding: 1px 4px;
  border-radius: 4px;
  background: var(--lv-lp-panel-bg);
  border: 1px solid var(--lv-lp-border);
  color: var(--lv-lp-text-sub);
  line-height: 1.2;
}
.lv-pop-today-ticker {
  margin: 2px 14px 4px;
  padding: 3px 8px;
  border-radius: 7px;
  background: var(--lv-lp-panel-bg);
  border: 1px solid var(--lv-lp-border);
  display: flex;
  align-items: center;
  gap: 7px;
  flex-shrink: 0;
  font-size: 10.5px;
}
.lv-pop-ticker-label {
  font-size: 10px;
  font-weight: 600;
  color: var(--lv-lp-text-sub);
  white-space: nowrap;
  flex-shrink: 0;
}
.lv-pop-ticker-pills {
  display: flex;
  align-items: center;
  gap: 5px;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
}
.lv-pop-ticker-pills::-webkit-scrollbar { display: none; }
.lv-pop-ticker-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1.5px 7px;
  border-radius: 999px;
  background: var(--lv-lp-card-bg);
  border: 1px solid var(--lv-lp-border);
  color: var(--lv-lp-text-sub);
  font-size: 10.5px;
  font-family: inherit;
  cursor: pointer;
  white-space: nowrap;
  transition: transform 0.12s ease, background-color 0.12s ease, border-color 0.12s ease, color 0.12s ease;
}
.lv-pop-ticker-pill:hover {
  border-color: var(--lv-lp-accent, #2563eb);
  color: var(--lv-lp-accent, #2563eb) !important;
  background: var(--lv-lp-accent-soft, rgba(37,99,235,0.1));
}
.lv-pop-ticker-pill:active {
  transform: scale(0.95);
}
.lv-pop-ticker-pill.done {
  opacity: 0.92;
  background: rgba(16, 185, 129, 0.08);
  border-color: rgba(16, 185, 129, 0.22);
}
.lv-pop-ticker-pill.uninstalled {
  opacity: 0.45;
  cursor: default;
}
.lv-pop-ticker-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  flex-shrink: 0;
}
.lv-pop-ticker-val {
  font-size: 10px;
  font-family: monospace;
  color: var(--lv-lp-text);
}
.lv-pop-ticker-pill.done .lv-pop-ticker-val {
  color: #10b981;
}
.lv-pop-ticker-all-done {
  font-size: 10px;
  font-weight: 600;
  color: #10b981;
  white-space: nowrap;
  flex-shrink: 0;
}
.lv-pop-inbox-drawer {
  scrollbar-width: thin;
  overscroll-behavior: contain;
}
.lv-inbox-item.unread {
  background: var(--lv-lp-accent-soft) !important;
  border-color: rgba(37, 99, 235, 0.25) !important;
}
.lv-inbox-day-sep {
  font-size: 10px;
  font-weight: 700;
  color: var(--lv-lp-text-sub);
  text-align: center;
  padding: 3px 0 1px;
  letter-spacing: 0.08em;
  opacity: 0.9;
}
@media (max-width: 460px) {
  .lv-desktop-launchpad-popover .lv-pop-quick-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .lv-desktop-launchpad-popover .lv-pop-today-dashboard-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .lv-desktop-launchpad-popover .lv-pop-header { flex-wrap: wrap; row-gap: 8px; }
  .lv-desktop-launchpad-popover .lv-pop-header > div:last-child { width: 100%; flex-wrap: wrap; }
  .lv-desktop-launchpad-popover .lv-pop-footer { flex-wrap: wrap; }
}

/* ===== AI 智能调度中枢五级瀑布可视化与分级说明 ===== */
.lv-ai-hub-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-sizing: border-box;
}
.lv-ai-waterfall-card {
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--lv-lp-panel-bg, #f8fafc);
  border: 1px solid var(--lv-lp-border, rgba(15,23,42,0.08));
}
.lv-ai-waterfall-track {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 6px;
  padding: 6px 2px;
}
.lv-ai-wf-node {
  flex: 1 1 92px;
  min-width: 88px;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--lv-lp-card-bg, #fff);
  border: 1px solid var(--lv-lp-border, rgba(15,23,42,0.08));
  display: flex;
  flex-direction: column;
  gap: 3px;
  transition: all 0.2s ease;
  box-sizing: border-box;
}
.lv-ai-wf-node.preferred {
  border-color: var(--lv-lp-accent, #2563eb) !important;
  box-shadow: 0 0 0 1.5px color-mix(in srgb, var(--lv-lp-accent, #2563eb) 35%, transparent);
  background: var(--lv-lp-accent-soft, rgba(37,99,235,0.08)) !important;
}
.lv-ai-wf-arrow {
  flex: 0 0 auto;
  align-self: center;
  color: var(--lv-lp-text-sub, #64748b);
  font-weight: 700;
  font-size: 13px;
  opacity: 0.55;
  user-select: none;
}
.lv-ai-tier-card {
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--lv-lp-card-bg, #fff);
  border: 1px solid var(--lv-lp-border, rgba(15,23,42,0.08));
  box-shadow: var(--lv-lp-card-shadow);
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: border-color 0.15s ease;
}
.lv-ai-tier-card:hover {
  border-color: var(--lv-lp-border-strong, rgba(15,23,42,0.18));
}
.lv-ai-tier-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}
.lv-ai-chip {
  display: inline-flex;
  align-items: center;
  padding: 1.5px 7px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 600;
  background: var(--lv-lp-panel-bg, #f8fafc);
  border: 1px solid var(--lv-lp-border, rgba(15,23,42,0.08));
  color: var(--lv-lp-text-sub, #64748b);
  white-space: nowrap;
}
.lv-ai-chip.accent {
  background: var(--lv-lp-accent-soft, rgba(37,99,235,0.08));
  color: var(--lv-lp-accent, #2563eb);
  border-color: color-mix(in srgb, var(--lv-lp-accent, #2563eb) 25%, transparent);
}
.lv-ai-chip.success {
  background: rgba(16, 185, 129, 0.08);
  color: #10b981;
  border-color: rgba(16, 185, 129, 0.25);
}
.lv-ai-referrals-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 8px;
  margin: 6px 0;
}
.lv-ai-referral-card {
  padding: 9px 11px;
  border-radius: 8px;
  background: var(--lv-lp-panel-bg, #f8fafc);
  border: 1px solid var(--lv-lp-border, rgba(15,23,42,0.08));
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
  transition: all 0.15s ease;
}
.lv-ai-referral-card.featured {
  border-color: rgba(16, 185, 129, 0.35);
  background: color-mix(in srgb, #10b981 6%, var(--lv-lp-card-bg, #fff));
  box-shadow: 0 2px 6px -1px rgba(16, 185, 129, 0.12);
}
.lv-ai-referral-card:hover {
  transform: translateY(-1px);
  border-color: var(--lv-lp-border-strong, rgba(15,23,42,0.18));
}
.lv-ai-status-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 1.5px 8px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 600;
  border: 1px solid var(--lv-lp-border, rgba(15,23,42,0.1));
  background: var(--lv-lp-panel-bg, #f8fafc);
  color: var(--lv-lp-text-sub, #64748b);
  white-space: nowrap;
}
@media (max-width: 600px) {
  .lv-ai-referrals-grid { grid-template-columns: 1fr; }
  .lv-ai-waterfall-track { flex-wrap: wrap; }
}
@media print {
  #lvLaunchpadDesktopEntry,
  #lvLaunchpadMobileEntry,
  #lv-desktop-launchpad-popover,
  #lv-launchpad-sheet-mask,
  #lv-launchpad-mobile-ball,
  #lv-notice-host,
  #lv-quick-workspace-mask,
  #lv-block-assistant-portal,
  #lv-shared-block-capsule,
  #lv-block-ai-result-card,
  #lv-block-type-picker-root,
  #lv-block-action-store-mask,
  #lv-ai-tier4-confirm-mask,
  .lv-bam,
  .lv-bam-mobile-mask,
  .lv-card-badge-pill,
  .lv-shared-ba-capsule,
  .lv-toast,
  .lv-floating-note,
  .lv-qw-mask,
  .lv-desktop-launchpad-popover {
    display: none !important;
    visibility: hidden !important;
  }
}
`,e||I.head.appendChild(n)}catch{}}let xa='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><path d="M17.5 2.5 21.5 6.5 17.5 10.5 13.5 6.5Z" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none"/></svg>',fo={"siyuan-checkin":'<path d="M8 2v4" fill="none"/><path d="M16 2v4" fill="none"/><rect width="18" height="18" x="3" y="4" rx="2" fill="none"/><path d="M3 10h18" fill="none"/><path d="m9 16 2 2 4-4" fill="none"/>',checkin:'<path d="M8 2v4" fill="none"/><path d="M16 2v4" fill="none"/><rect width="18" height="18" x="3" y="4" rx="2" fill="none"/><path d="M3 10h18" fill="none"/><path d="m9 16 2 2 4-4" fill="none"/>',"siyuan-speed-switch":'<rect x="3" y="3" width="18" height="18" rx="2" fill="none"/><path d="M9 3v18" fill="none"/><path d="m15.5 8-3 4.5h3l-2.5 4.5" fill="none"/>',raikiri:'<rect x="3" y="3" width="18" height="18" rx="2" fill="none"/><path d="M9 3v18" fill="none"/><path d="m15.5 8-3 4.5h3l-2.5 4.5" fill="none"/>',"siyuan-home":'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" fill="none"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" fill="none"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none"/>',"siyuan-glean":'<path d="M12 7v14" fill="none"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" fill="none"/>',glean:'<path d="M12 7v14" fill="none"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" fill="none"/>',"siyuan-exam":'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="none"/><path d="m9 12 2 2 4-4" fill="none"/>',exam:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="none"/><path d="m9 12 2 2 4-4" fill="none"/>',"siyuan-lv-cards":'<rect x="6" y="6" width="14" height="16" rx="2.5" fill="none"/><path d="M4 18V5a2.5 2.5 0 0 1 2.5-2.5H17" fill="none"/><path d="m10 14 2.2 2.2 4.3-4.4" fill="none"/>',cards:'<rect x="6" y="6" width="14" height="16" rx="2.5" fill="none"/><path d="M4 18V5a2.5 2.5 0 0 1 2.5-2.5H17" fill="none"/><path d="m10 14 2.2 2.2 4.3-4.4" fill="none"/>',"siyuan-contacts":'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" fill="none"/><circle cx="9" cy="7" r="4" fill="none"/><path d="M22 21v-2a4 4 0 0 0-3-3.87" fill="none"/><path d="M16 3.13a4 4 0 0 1 0 7.75" fill="none"/>',contacts:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" fill="none"/><circle cx="9" cy="7" r="4" fill="none"/><path d="M22 21v-2a4 4 0 0 0-3-3.87" fill="none"/><path d="M16 3.13a4 4 0 0 1 0 7.75" fill="none"/>',"xiaolv-common":'<rect x="4" y="3" width="16" height="18" rx="2" fill="none"/><path d="m10 10-2 2 2 2" fill="none"/><path d="m14 10 2 2-2 2" fill="none"/><path d="M9 17h6" fill="none"/>',common:'<rect x="4" y="3" width="16" height="18" rx="2" fill="none"/><path d="m10 10-2 2 2 2" fill="none"/><path d="m14 10 2 2-2 2" fill="none"/><path d="M9 17h6" fill="none"/>',"siyuan-quickgate":'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" fill="none"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2s-.7 6.13-6.05 11a22 22 0 0 1-3.95 2z" fill="none"/>',quickgate:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" fill="none"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2s-.7 6.13-6.05 11a22 22 0 0 1-3.95 2z" fill="none"/>'},fn={"siyuan-checkin":"#f59e0b",checkin:"#f59e0b","siyuan-speed-switch":"#38bdf8",raikiri:"#38bdf8","siyuan-home":"#10b981",home:"#10b981","siyuan-glean":"#a855f7",glean:"#a855f7","siyuan-exam":"#3b82f6",exam:"#3b82f6","siyuan-lv-cards":"#f43f5e",cards:"#f43f5e","siyuan-contacts":"#f97316",contacts:"#f97316","xiaolv-common":"#14b8a6",common:"#14b8a6","siyuan-quickgate":"#06b6d4",quickgate:"#06b6d4"};function tt(t,e){return e&&/^#[0-9a-fA-F]{3,8}$/.test(e)?e:(!e||e.startsWith("var(--lv-brand"))&&fn[t]?fn[t]:"var(--b3-theme-primary)"}function Wt(t,e=16){let n=fo[t]||'<rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none"/>';return`<svg viewBox="0 0 24 24" width="${e}" height="${e}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:${e}px;height:${e}px;fill:none!important;stroke:currentColor!important;" aria-hidden="true">${n}</svg>`}function bo(t,e=16){let n=no(t.svgIcon);return n?`<svg viewBox="0 0 24 24" width="${e}" height="${e}" style="width:${e}px;height:${e}px;fill:none!important;stroke:currentColor!important;" aria-hidden="true"><use xlink:href="${n}" href="${n}"></use></svg>`:Wt(t.id,e)}async function qt(t){if(!t)return!1;try{if(typeof Ue<"u"&&Ue.clipboard&&typeof Ue.clipboard.writeText=="function")return await Ue.clipboard.writeText(t),!0}catch{}try{let e=ba("electron");if(e?.clipboard&&typeof e.clipboard.writeText=="function")return e.clipboard.writeText(t),!0}catch{}try{if(typeof I<"u"&&I.body){let e=I.createElement("textarea");e.value=t,e.style.position="fixed",e.style.opacity="0",I.body.appendChild(e),e.select();let n=I.execCommand("copy");return e.remove(),n}}catch{}return!1}function yo(t){let e=new ae(t),n=new ae,o=e.toDateString()===n.toDateString(),r=String(e.getHours()).padStart(2,"0"),l=String(e.getMinutes()).padStart(2,"0");return o?`${r}:${l}`:`${e.getMonth()+1}/${e.getDate()} ${r}:${l}`}function ha(t){let e=new ae(t),n=new ae,o=(l,c)=>l.getFullYear()===c.getFullYear()&&l.getMonth()===c.getMonth()&&l.getDate()===c.getDate();if(o(e,n))return"今天";let r=new ae(n.getTime()-864e5);return o(e,r)?"昨天":`${e.getMonth()+1}/${e.getDate()}`}let lt="lv_quick_note_draft",St="lv_quick_note_draft_at",Ut="lv_quick_note_target_mode",it="lv_lifelog_draft",Tt="lv_lifelog_draft_at";function It(t){let e=Xe();if(!e)return[];try{let n=e.getItem(t),o=n?JSON.parse(n):[];return Array.isArray(o)?o.map(r=>{if(typeof r=="string")return{l:r};if(r&&typeof r=="object"&&typeof r.l=="string"){let l=r;return{l:l.l,b:typeof l.b=="string"?l.b:void 0,bs:Array.isArray(l.bs)?l.bs.filter(c=>typeof c=="string"):void 0}}return null}).filter(r=>r!==null):[]}catch{return[]}}function xo(t,e,n,o){let r=Xe(),l=[{l:e,b:n,bs:o&&o.length>0?o:void 0},...It(t)].slice(0,8);try{r?.setItem(t,JSON.stringify(l))}catch{}return l}function ho(t){let e=Xe(),n=It(t),o=n.shift()||null;try{e?.setItem(t,JSON.stringify(n))}catch{}return o}function bn(){return`lv_lifelog_today_${ct()}`}function yn(){return`lv_quicknote_today_${ct()}`}function ma(){return It(bn())}function wa(t,e,n){return xo(bn(),t,e,n)}function mo(t,e){let n=t[0];if(!n)return'<div class="lv-qw-recent-strip" style="display:none;"></div>';let o="";if(e?.catCounts){let l=new Map;for(let c of t){let i=c.l.match(/^\d{2}:\d{2}\s+(.+?)：/);i&&i[1]&&l.set(i[1],(l.get(i[1])||0)+1)}l.size>0&&(o=` · <span class="lv-qw-cat-count">${[...l.entries()].sort((c,i)=>i[1]-c[1]).slice(0,3).map(([c,i])=>`${v(c)} ${i}`).join(" · ")}</span>`)}let r=n.b?'<button type="button" class="lv-qw-undo-btn" aria-label="撤销最近一条写入" title="从日记中删除刚写入的这条记录">↩ 撤销</button>':"";return`<div class="lv-qw-recent-strip" title="${v(t.map(l=>l.l).join(" | "))}"><span class="lv-qw-strip-text">🕒 今日已记 ${t.length} 条${o} · 最近: ${v(n.l)}</span>${r}</div>`}let xn=!1;async function wo(t,e,n){if(xn)return;let o=It(t)[0];if(!o)return;let r=Array.from(new Set([o.b,...o.bs||[]].filter(l=>!!l)));if(r.length===0){N.capsule({source:e,message:"该条记录缺少块定位，无法撤销",duration:2200,level:"warn",archive:!1});return}xn=!0;try{let l=0;for(let c of r)try{(await re("/api/block/deleteBlock",{id:c})).code!==0&&(l+=1)}catch{l+=1}l===0?(ho(t),ne(8),N.capsule({source:e,message:`↩ 已撤销：${o.l.slice(0,26)}`,duration:2400,level:"success",archive:!1})):(N.capsule({source:e,message:"撤销失败: 部分块可能已被手动删除",duration:2600,level:"warn",archive:!1}),ho(t)),n?.()}finally{xn=!1}}let hn=!1;async function mn(){if(z.getLvEcosystemToggles?.()?.activityLog&&!hn){hn=!0;try{if(ln.getTodayRecords().length===0){N.capsule({source:"罗盘",message:"今日暂无生态活动记录",duration:2400,archive:!1});return}let t=ln.formatAsMarkdown();if(!t||!t.trim()){N.capsule({source:"罗盘",message:"今日暂无生态活动记录",duration:2400,archive:!1});return}let e=!1,n="",o=ct(),r="custom-lv-activity-review-date";try{let l=await re("/api/query/sql",{stmt:`SELECT id, root_id FROM blocks WHERE ial LIKE '%${r}="${o}"%' ORDER BY updated DESC LIMIT 1`}),c=l.code===0&&Array.isArray(l.data)?l.data[0]:null;c?.id&&(await re("/api/block/updateBlock",{id:String(c.id),dataType:"markdown",data:t})).code===0&&(e=!0,n=String(c.root_id||""))}catch{}if(!e){let l=await rt(t,void 0,{attrs:{[r]:o}});l.ok&&(e=!0,n=l.docId||"",l.blockId&&await re("/api/attr/setBlockAttrs",{id:l.blockId,attrs:{[r]:o}}).catch(()=>{}))}if(!e)try{let l=q.siyuanCheckin||q.LvHome;l&&typeof l.appendDailyNote=="function"&&(await l.appendDailyNote(t),e=!0)}catch{}if(e)N.capsule({source:"罗盘",message:"📝 已将今日全生态活动写入日记",duration:2800,level:"success",archive:!1,action:n?{label:"看日记",onClick:()=>{Qe(n)}}:{label:"看日记",onClick:()=>{nt()}}});else{let l=await qt(t);N.capsule({source:"罗盘",message:l?"已复制今日回顾 Markdown，可直接粘贴至日记":"今日回顾已就绪",duration:2800,archive:!1})}}finally{hn=!1}}}function ko(t){if(typeof t.onClick=="function"){try{t.onClick()}catch(e){console.warn("[LvLaunchpad] 穿透结果打开失败:",e);try{N.capsule({source:"穿透搜索",message:"结果打开异常，请重试",duration:2200,level:"warn",archive:!1})}catch{}}return}if(t.linkBlockId){Qe(t.linkBlockId);return}try{N.capsule({source:"穿透搜索",message:"该结果暂不支持直达",duration:2e3,archive:!1})}catch{}}let wn=!1;async function nt(){if(wn)return;wn=!0;let t=Ve();Te(),$e();try{let e="";try{let c=t.diaryNotebookId?.trim()||"";e=await Vt(c||void 0)||""}catch(c){console.warn("[LvLaunchpad] createDailyNote API error:",c)}let n=!!(e&&xt()?.id===e);if(e&&!n)await Qe(e);else if(!e)try{let c=new KeyboardEvent("keydown",{key:"5",code:"Digit5",altKey:!0,bubbles:!0});I.body.dispatchEvent(c),N.capsule({source:"日记",message:"未能直接定位日记文档，已尝试思源原生日记入口 (Alt+5)",duration:2400,level:"warn",archive:!1})}catch{}let o=!1,r=()=>{if(o||typeof I>"u")return!0;let i=(e?I.querySelector(`.layout__wnd--active .protyle:not(.fn__none) .protyle-wysiwyg[data-doc-id="${e}"]`)||I.querySelector(`.protyle:not(.fn__none) .protyle-wysiwyg[data-doc-id="${e}"]`):null)?.closest(".protyle")||ya()||I.querySelector(".protyle:not(.fn__none) .protyle-content, #editor .protyle-content")?.closest(".protyle");if(!i)return!1;let a=i.querySelector(".protyle-scroll__down");a&&a.click();let d=i.querySelector(".protyle-content");d&&(d.scrollTop=d.scrollHeight);try{let p=i.querySelector(".protyle-wysiwyg"),y=p?.lastElementChild,m=y?Array.from(y.querySelectorAll('[contenteditable="true"]')):[],S=(m.length?m[m.length-1]:null)||(y?.getAttribute?.("contenteditable")==="true"?y:null)||y;if(S&&typeof S.focus=="function"){S.focus();let E=q.getSelection?.();if(E){let T=I.createRange();T.selectNodeContents(S),T.collapse(!1),E.removeAllRanges(),E.addRange(T)}o=!e||p?.getAttribute("data-doc-id")===e}}catch{}return o},l=n?[40,220]:[160,420,820,1300];for(let c of l)q.setTimeout(()=>{o||r()},c);N.capsule({source:"日记",message:"⬇️ 已直达今日日记底部",duration:2200,archive:!1,action:{label:"⚡ 记一笔",onClick:()=>Je()}})}finally{wn=!1}}async function ka(){let t=Rt.getDiagnostics(),e=i=>String(i).padStart(2,"0"),n=new ae,r=["🐴 小驴生态诊断报告","──────────────────────────────",`⏱ 生成时间：${`${n.getFullYear()}-${e(n.getMonth()+1)}-${e(n.getDate())} ${e(n.getHours())}:${e(n.getMinutes())}:${e(n.getSeconds())}`}`,`🧭 运行环境：${et()?"移动端":"桌面端"}`];try{let i=typeof Ue<"u"?String(Ue.userAgent):"unknown";r.push(`🌐 UA：${i.length>140?`${i.slice(0,140)}…`:i}`)}catch{}let l="❌ 思源内核不可达（/api/system/version 探测失败，请确认思源已启动）";try{if(typeof gt=="function"){let i=new AbortController,a=Pe(()=>{try{i.abort()}catch{}},3e3),d=await gt("/api/system/version",{method:"POST",body:"{}",signal:i.signal});Oe(a);let p=await d.json().catch(()=>null),y=p?.data,m=typeof y=="string"?y:String(y?.version??"");p&&p.code===0?l=`✅ 正常（内核 ${m||"未知版本"}）`:l=`⚠ 内核响应异常（code=${String(p?.code??"?")}）`}}catch{}r.push(`🔗 内核连通：${l}`),r.push(`🧩 协同宿主：${t.coordinatorHost}`),r.push(`🧩 已联结插件（${t.registeredPlugins.length}）：${t.registeredPlugins.join("、")||"无"}`),r.push(`📡 今日活动：${t.todayActivitiesCount} 项`),r.push(`🤖 AI 网关：${t.hasSharedAiConfig?`已配置（${t.sharedAiModel??"未知模型"}）`:"未配置"}`),r.push(`🩺 协议版本：lv-kit v${t.version}`);try{if(We){let i=0,a=0;for(let d=0;d<We.length;d++){let p=We.key(d);p&&p.startsWith("lv_")&&(i+=(We.getItem(p)||"").length,a+=1)}r.push(`💾 本地状态：${a} 个 lv_* 键，约 ${(i/1024).toFixed(1)} KB`)}}catch{}let c=Rt.getRecentErrors();if(r.push("",`🩺 最近错误（${c.length} 条 / 环形上限 50）：`),c.length===0)r.push("  ✅ 无错误记录");else for(let i of c.slice(-10).reverse()){let a=new ae(i.ts);r.push(`  - [${e(a.getHours())}:${e(a.getMinutes())}:${e(a.getSeconds())}] [${i.source}]${i.count>1?` ×${i.count}`:""} ${i.message}`),i.stack&&r.push(`      ${i.stack.split(`
`).slice(0,2).join(`
      `)}`)}return r.push("──────────────────────────────"),r.push(`📮 反馈渠道：QQ 群 ${Ze} ｜ 邮箱 ${Pt}`),r.push("请将本报告整段一起发送给开发者，即可快速定位问题。"),r.join(`
`)}function kn(t){try{let e=Array.isArray(t)?t[0]?.doOperations?.[0]:t?.doOperations?.[0];if(e&&typeof e=="object")return{blockId:typeof e.id=="string"?e.id:void 0,docId:typeof e.rootID=="string"?e.rootID:typeof e.parentID=="string"?e.parentID:void 0}}catch{}return{}}function Gt(t){try{let e=Array.isArray(t)?t[0]?.doOperations:t?.doOperations;if(Array.isArray(e)){let n=e.map(c=>c&&typeof c.id=="string"?c.id:"").filter(Boolean),o=e.find(c=>c&&typeof c.rootID=="string")?.rootID,r=e.find(c=>c&&typeof c.parentID=="string")?.parentID;return{ids:n,docId:typeof o=="string"?o:typeof r=="string"?r:void 0,blockId:n[0]}}}catch{}return{ids:[]}}function Fe(t=new ae){return Mt(t).ymd}function Ct(t,e){let n=String(t||"").trim();if(!n)return!1;let o=n.match(/^(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])(?:\d{6})?(?:[-_]|$)/);return o?`${o[1]}-${o[2]}-${o[3]}`===e:!0}function ht(t,e,n){let o=jt(n?.cacheScope);if(!o.docId&&!o.ymd)return;let r=Fe(n?.now);(o.ymd!==r||o.ymd===t||e&&o.docId?.docId===e)&&so(n?.cacheScope)}function $n(t,e,n){let o=jt(n);if(!o.docId||!o.docId.docId||o.ymd!==t||o.docId.ymd!==t||!Ct(o.docId.docId,t))return null;let r=String(e||"").trim(),l=r||Yt(),c=o.notebookId||o.docId.notebookId;return l&&c&&l!==c||r&&!c?null:o.docId.docId}function pt(t,e,n,o){let r=String(t||"").trim(),l=String(e||"").trim(),c=String(n||"").trim();if(!r||!l)return!1;if(Fe(o?.now)!==l||!Ct(r,l))return ht(l,r,o),!1;let a=jt(o?.cacheScope);return a.ymd=l,a.notebookId=c,a.docId={date:l.replace(/-/g,""),ymd:l,notebookId:c,docId:r},!0}function Mt(t=new ae){let e=String(t.getFullYear()),n=String(t.getMonth()+1).padStart(2,"0"),o=String(t.getDate()).padStart(2,"0");return{yyyy:e,mm:n,dd:o,yyyymmdd:`${e}${n}${o}`,ymd:`${e}-${n}-${o}`}}function $o(t){let e=String(t||"").trim().replace(/\\+/g,"/").replace(/\/+/g,"/").replace(/\/+$/,"");if(!e)return"";let n=e.startsWith("/")?e:`/${e}`;return n==="/"?"":n}let $a=/^(?:2006|01|02|[-_./ \u4e00-\u9fff])+$/,La=/^now\s*\|\s*date\s*(?:"([^"]*)"|'([^']*)')$/;function Ea(t,e){let n=String(t||"").trim();if(!n)return null;let{yyyy:o,mm:r,dd:l}=Mt(e),c=!1,i=n.replace(/\{\{([\s\S]*?)\}\}/g,(d,p)=>{let m=p.trim().match(La),S=m?m[1]??m[2]??"":"";return!m||!S||!$a.test(S)||!/(?:2006|01|02)/.test(S)||/_2/.test(S)?(c=!0,""):S.replace(/2006|01|02/g,E=>E==="2006"?o:E==="01"?r:E==="02"?l:E)});return c||i.includes("{")||i.includes("}")?null:$o(i)||null}function Yt(){let t=Ve(),e=t.lifeLogNotebookId?.trim()||t.diaryNotebookId?.trim()||t.quickNoteNotebookId?.trim();if(e)return e;try{if(typeof q<"u"){let n=q,o=n.siyuan?.storage?.["local-dailynoteid"]||n.siyuan?.config?.note?.dailyNote?.notebook||n.siyuan?.config?.general?.dailyNote?.notebook;if(o&&typeof o=="string"&&o.trim())return o.trim();let l=Xe()?.getItem("local-dailynoteid");if(l&&typeof l=="string"&&l.trim())return l.trim()}}catch{}return""}function qa(t){if(!Array.isArray(t)||t.length===0)return"";let e=t.filter(r=>typeof r=="string"&&r.trim().length>0).map(r=>r.trim());if(e.length===0)return"";if(e.length===1)return e[0];let n=/^(\d{14})-[a-z0-9]+$/i,o=e.map((r,l)=>{let c=r.match(n);return{id:r,ts:c&&c[1]?c[1]:null,index:l}});return o.sort((r,l)=>{if(r.ts&&l.ts){if(r.ts!==l.ts)return r.ts<l.ts?-1:1}else{if(r.ts&&!l.ts)return-1;if(!r.ts&&l.ts)return 1}return r.index-l.index}),o[0].id}async function Lo(t,e){let n=t?.trim()||"";if(n)try{let r=(await at(!1,e)).find(l=>l.id===n);r&&/管家|人脉|题库|闪卡|拾遗|生态|空间|exam|contacts|home|checkin|glean/i.test(r.name)&&(console.warn("[LvKit HardGuard] 拦截到向插件专属笔记本创建日记的非法调用，强制纠偏至主日记本:",r.name),n="")}catch{}return n}async function Eo(t,e=new ae,n){let o=String(t||"").trim();if(!o)return{status:"unknown",reason:"missing-notebook-id"};let r=n?.postFn??re,l="";try{let d=await r("/api/notebook/getNotebookConf",{notebook:o});if(!d||d.code!==0||!d.data||typeof d.data!="object")return{status:"unknown",reason:`getNotebookConf-failed(code=${String(d?.code??"unknown")})`};let p=d.data,y=p.conf?.dailyNoteSavePath??p.dailyNoteSavePath;typeof y=="string"&&y.trim()&&(l=y.trim())}catch{return{status:"unknown",reason:"getNotebookConf-error"}}if(!l)return{status:"unknown",reason:"empty-dailyNoteSavePath"};let c="",i=!1;try{let d=await r("/api/template/renderSprig",{template:l});if(d&&d.code===0&&typeof d.data=="string"){let p=d.data.trim();p.startsWith("/")&&!p.includes("{{")&&!p.includes("}}")&&(c=$o(p))}else n?.strictSprig&&d&&typeof d.code=="number"&&d.code!==0&&(i=!0)}catch{}if(i)return{status:"unknown",reason:"renderSprig-failed"};if(!c){let d=Ea(l,e);if(d===null)return{status:"unknown",reason:"unsupported-template"};c=d}if(!c)return{status:"unknown",reason:"unresolved-dailyNoteSavePath"};let{ymd:a}=Mt(e);try{let d=await r("/api/filetree/getIDsByHPath",{notebook:o,path:c});if(!d||d.code!==0||!Array.isArray(d.data))return{status:"unknown",reason:`getIDsByHPath-failed(code=${String(d?.code??"unknown")})`};if(d.data.length===0)return{status:"confirmed-missing",notebookId:o,ymd:a};let p=qa(d.data);return p?{status:"found",docId:p}:{status:"unknown",reason:"invalid-hpath-data"}}catch{return{status:"unknown",reason:"getIDsByHPath-error"}}}async function ut(t,e){try{let n=e?.getNow??(()=>new ae),o=e?.date?new ae(e.date.getTime()):new ae(n().getTime()),{yyyy:r,mm:l,dd:c,yyyymmdd:i,ymd:a}=Mt(o),d=t?.trim()||"",p=e?.postFn??re,y={cacheScope:e?.cacheScope,now:n()};if(a===Fe(n())){let D=$n(a,d,e?.cacheScope);if(D)return{status:"found",docId:D}}let m="AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' AND content NOT LIKE '%(Conflicted%' AND hpath NOT LIKE '%(冲突%' AND hpath NOT LIKE '%conflict%' AND hpath NOT LIKE '%(Conflicted%'",S=`(ial LIKE '%custom-dailynote-${i}%' OR ial LIKE '%custom-dailynote-${a}%' OR ial LIKE '%custom-dailynote="${i}"%' OR ial LIKE '%custom-dailynote="${a}"%' OR hpath LIKE '%/${a}%' OR hpath LIKE '%/${i}%' OR hpath LIKE '%/${r}/${l}/${c}%' OR hpath LIKE '%/${r}/${l}/${a}%' OR hpath LIKE '%/${r}年${l}月${c}日%')`,E=!0,T="";if(d)try{let D=`SELECT id FROM blocks WHERE type='d' AND box='${d.replace(/'/g,"''")}' AND ${S} ${m} ORDER BY created ASC LIMIT 1`,g=await p("/api/query/sql",{stmt:D});if(!g||g.code!==0||!Array.isArray(g.data))E=!1,T=`sql-nb-failed(code=${String(g?.code??"unknown")})`;else if(g.data[0]?.id){let $=String(g.data[0].id).trim();if($)return pt($,a,d,y),{status:"found",docId:$};E=!1,T="sql-nb-empty-id"}else g.data.length>0&&(E=!1,T="sql-nb-invalid-row")}catch{E=!1,T="sql-nb-error"}if(!(e?.strictNotebook&&d))try{let D=`SELECT id, box FROM blocks WHERE type='d' AND ${S} ${m} ORDER BY created ASC LIMIT 1`,g=await p("/api/query/sql",{stmt:D});if(!g||g.code!==0||!Array.isArray(g.data))E=!1,T||(T=`sql-global-failed(code=${String(g?.code??"unknown")})`);else if(g.data[0]?.id){let $=String(g.data[0].id).trim();if($){let b=String(g.data[0]?.box||"").trim()||d||Yt();return pt($,a,b,y),{status:"found",docId:$}}E=!1,T||(T="sql-global-empty-id")}else g.data.length>0&&(E=!1,T||(T="sql-global-invalid-row"))}catch{E=!1,T||(T="sql-global-error")}let P=d||await Ot(p);if(!P)return{status:"unknown",reason:T||"missing-target-notebook"};let j=await Eo(P,o,{postFn:p,strictSprig:e?.strictSprig});return j.status==="found"?(pt(j.docId,a,P,{cacheScope:e?.cacheScope,now:n()}),j):E?j.status==="unknown"?j:{status:"confirmed-missing",notebookId:j.notebookId,ymd:j.ymd}:{status:"unknown",reason:T||"sql-not-confirmed-empty"}}catch{return{status:"unknown",reason:"probe-exception"}}}async function Sa(t,e){let n=t?.trim()||"",o=e?.getNow??(()=>new ae),r=Fe(o()),l=$n(r,n,e?.cacheScope);if(l)return l;let c=await ut(n,e);return c.status==="found"?c.docId:null}async function Vt(t,e){let n=e?.getNow??(()=>new ae),o=e?.postFn??re,r=jt(e?.cacheScope),l=Fe(n()),c=e?.skipNormalize?t?.trim()||"":await Lo(t,o),i=Fe(n()),a=e?.expectedNotebookId?.trim()||"",d=e?.expectedYmd?.trim()||"";if(i!==l||d&&d!==i)return console.warn("[LvKit] 建档准备期间日期已跨午夜，拒绝盲建:",d||l,"->",i),null;let p=$n(i,c,e?.cacheScope);if(p)return p;if(!e?.skipPreLockProbe){let g=await ut(c,e);if(g.status==="found")return g.docId;if(g.status==="unknown")return console.warn("[LvKit] 今日日记探查状态未知，拒绝盲建:",g.reason),null;a||(a=g.notebookId),d||(d=g.ymd)}let m=c||a||Yt()||await Ot(o),S=new ae(n().getTime()),{ymd:E}=Mt(S);if(!m)return console.warn("[LvKit] 单飞锁前未解析到目标笔记本，拒绝盲建"),null;if(E!==i||d&&d!==E)return console.warn("[LvKit] 单飞锁前日期已跨日，拒绝向未核验日期建档:",d||i,"->",E),null;if(a&&a!==m)return console.warn("[LvKit] 单飞锁前目标笔记本已切换，拒绝向未核验目标建档:",a,"->",m),null;let T=m,P=`${E}::${T}`,j=r.flightMap.get(P);if(!j){let g=(async()=>{try{if(a&&a!==T)return console.warn("[LvKit] 单飞锁内目标笔记本已切换，拒绝向未核验目标建档:",a,"->",T),null;if(d&&d!==E)return console.warn("[LvKit] 单飞锁内日期已跨日，拒绝向未核验日期建档:",d,"->",E),null;let $=await ut(T,{...e,date:S});if($.status==="found")return Fe(n())!==E||!Ct($.docId,E)?(ht(E,$.docId,{cacheScope:e?.cacheScope,now:n()}),null):(pt($.docId,E,T,{cacheScope:e?.cacheScope,now:n()}),{docId:$.docId,ymd:E,notebookId:T});if($.status!=="confirmed-missing")return console.warn("[LvKit] 单飞锁内今日日记核验状态未知，拒绝盲建:",$.reason),null;let b=Fe(n());if(!$.notebookId||$.notebookId!==T||$.ymd!==E||$.ymd!==b)return console.warn("[LvKit] 今日日记探查绑定目标不一致或已跨日，拒绝盲建:",$,{lockYmd:E,curYmd:b}),null;if(!c&&!e?.strictNotebook){let Y=Yt();if(Y&&Y!==$.notebookId)return console.warn("[LvKit] 探测期间默认日记本设置发生漂移，拒绝向未核验目标建档:",$.notebookId,"->",Y),null}if(Fe(n())!==E)return console.warn("[LvKit] 发起 createDailyNote 前检测到已跨午夜，中止建档:",E,"->",Fe(n())),null;let A=$.notebookId,Q={app:(typeof q<"u"?q?.siyuan?.app?.id:"")||"siyuan",notebook:A},oe=await o("/api/filetree/createDailyNote",Q),fe=oe&&oe.code===0&&oe.data?.id?String(oe.data.id).trim():"";if(fe)return Ct(fe,E)?(pt(fe,E,A,{cacheScope:e?.cacheScope,now:n()}),{docId:fe,ymd:E,notebookId:A}):(ht(E,fe,{cacheScope:e?.cacheScope,now:n()}),null);if(Fe(n())!==E)return ht(E,void 0,{cacheScope:e?.cacheScope,now:n()}),null;let ie=await ut(A,{...e,date:S});if(ie.status==="found"&&Fe(n())===E&&Ct(ie.docId,E))return pt(ie.docId,E,A,{cacheScope:e?.cacheScope,now:n()}),{docId:ie.docId,ymd:E,notebookId:A}}catch($){console.warn("[LvKit] createDailyNote 异常:",$)}return null})().finally(()=>{r.flightMap.get(P)===g&&r.flightMap.delete(P)});r.flightMap.set(P,g),j=g}let D=await j;return!D||!D.docId?null:Fe(n())!==D.ymd?(ht(D.ymd,D.docId,{cacheScope:e?.cacheScope,now:n()}),D.ymd===i?D.docId:null):(pt(D.docId,D.ymd,D.notebookId,{cacheScope:e?.cacheScope,now:n()}),D.docId)}let mt="custom-lv-diary-zone",ol="#### 🐴 小驴记录",qo="🐴 小驴记录",al="lv_diary_zone_config_v1",Qt=new Map;function Ta(t,e){let n=String(t||"__default__"),o=Qt.get(n)||Promise.resolve(),r,l=new Promise(i=>{r=i}),c=o.catch(()=>{}).then(()=>l);return Qt.set(n,c),o.catch(()=>{}).then(async()=>{try{return await e()}finally{r(),Qt.get(n)===c&&Qt.delete(n)}})}function So(t,e=4){let o=String(t?.subType||t?.subtype||"").trim().toLowerCase().match(/^h([1-6])$/);if(o&&o[1])return Number(o[1]);let l=String(t?.markdown||t?.content||"").trim().match(/^(#{1,6})\s+/);return l&&l[1]?l[1].length:e}function Ia(t){return String(t||"").replace(/\{:[^}]*\}\s*$/g,"").replace(/<[^>]+>/g,"").replace(/^#{1,6}\s+/,"").replace(/\u200b/g,"").replace(/\s+/g," ").trim()}async function Ln(t,e){if(!t||typeof t!="string"||!t.trim())throw new Error("[DIARY-ZONE-INVALID-DOC] docId is required");let n=t.trim(),o=e?.postFn||re,r=lo(),l=e?.headingLevel===3?3:e?.headingLevel===4?4:r.headingLevel,c=e?.defaultFolded!==void 0?!!e.defaultFolded:r.defaultFolded;return Ta(n,async()=>{let i=[];try{let P=await o("/api/block/getChildBlocks",{id:n});P?.code===0&&Array.isArray(P.data)&&(i=P.data.filter(j=>j&&typeof j.id=="string"&&j.id.trim().length>0))}catch{i=[]}let a=null,d=!1;for(let P of i){if(co(P.ial)[mt]==="1"){a=P;break}if(P.type==="h"||/^h[1-6]$/i.test(String(P.subType||P.subtype||"")))try{let D=await o("/api/attr/getBlockAttrs",{id:P.id});if(D?.code===0&&D.data?.[mt]==="1"){a=P;break}}catch{}}if(!a)for(let P of i){if(!(P.type==="h"||/^h[1-6]$/i.test(String(P.subType||P.subtype||""))))continue;let D=Ia(P.content||P.markdown||"");if(D===qo||D==="小驴记录"){a=P,d=!0;break}}if(!a)try{let P=Ft(n),j=await o("/api/query/sql",{stmt:`SELECT b.id, b.type, b.subtype, b.content FROM attributes a JOIN blocks b ON a.block_id=b.id WHERE b.root_id='${P}' AND a.name='${mt}' AND a.value='1' ORDER BY b.sort ASC LIMIT 5`});if(j?.code===0&&Array.isArray(j.data))for(let D of j.data){let g=String(D.id||"");if(!g)continue;let $=await o("/api/block/getBlockDOM",{id:g}).catch(()=>null);if(!$||$.code===0&&$.data?.id===g){a={id:g,type:D.type?String(D.type):"h",subtype:D.subtype?String(D.subtype):`h${l}`,content:D.content?String(D.content):""};break}}if(!a){let D=await o("/api/query/sql",{stmt:`SELECT id, type, subtype, content FROM blocks WHERE root_id='${P}' AND type='h' AND content LIKE '%🐴 小驴记录%' ORDER BY sort ASC LIMIT 5`});if(D?.code===0&&Array.isArray(D.data))for(let g of D.data){let $=String(g.id||"");if(!$)continue;let b=await o("/api/block/getBlockDOM",{id:$}).catch(()=>null);if(!b||b.code===0&&b.data?.id===$){a={id:$,type:"h",subtype:g.subtype?String(g.subtype):`h${l}`,content:g.content?String(g.content):""},d=!0;break}}}}catch{}if(a){if(d){let b=await o("/api/attr/setBlockAttrs",{id:a.id,attrs:{[mt]:"1"}});if(b&&typeof b.code=="number"&&b.code!==0)throw new Error(`[DIARY-ZONE-API] setBlockAttrs failed on ${a.id}: ${b.msg||b.code}`)}let P=!1;try{P=(await o("/api/attr/getBlockAttrs",{id:a.id}))?.data?.fold==="1"}catch{P=!1}let j=So(a,l),D=j===3?3:4,g=a.id,$=i.findIndex(b=>b.id===a.id);if($>=0){let b=null;for(let A=$+1;A<i.length;A++){let Q=i[A];if(Q&&(Q.type==="h"||/^h[1-6]$/i.test(String(Q.subType||Q.subtype||"")))&&So(Q,6)<=j)break;Q?.id&&(b=Q.id)}b&&(g=b)}return{ok:!0,docId:n,zoneHeadingId:a.id,anchorBlockId:g,insertPosition:"after",created:!1,folded:P,headingLevel:D}}let y=`${"#".repeat(l)} ${qo}
{: ${mt}="1" }`,m=await o("/api/block/appendBlock",{parentID:n,dataType:"markdown",data:y});if(!m||m.code!==0)throw new Error(`[DIARY-ZONE-CREATE-FAILED] appendBlock failed on ${n}: ${m?.msg||m?.code||"unknown"}`);let S=kn(m.data).blockId;if(!S)throw new Error(`[DIARY-ZONE-CREATE-FAILED] appendBlock returned no zoneHeadingId for ${n}`);let E={[mt]:"1"};c&&(E.fold="1");let T=await o("/api/attr/setBlockAttrs",{id:S,attrs:E});if(T&&typeof T.code=="number"&&T.code!==0)throw new Error(`[DIARY-ZONE-API] setBlockAttrs failed on ${S}: ${T.msg||T.code}`);return{ok:!0,docId:n,zoneHeadingId:S,anchorBlockId:S,insertPosition:"after",created:!0,folded:c,headingLevel:l}})}async function rt(t,e,n){let o=await Lo(e),r=async a=>{if(n?.useDiaryZone!==!1){let p=await Ln(a),y=await re("/api/block/insertBlock",{previousID:p.anchorBlockId,parentID:a,dataType:"markdown",data:t});if(y.code===0){let m=Gt(y.data);if(m.blockId&&n?.attrs&&Object.keys(n.attrs).length>0){let S=await re("/api/attr/setBlockAttrs",{id:m.blockId,attrs:n.attrs});if(S&&typeof S.code=="number"&&S.code!==0)return{ok:!1,msg:S.msg||"写入块属性失败",docId:a,zoneHeadingId:p.zoneHeadingId}}return{ok:!0,docId:m.docId||a,blockId:m.blockId,ids:m.ids,zoneHeadingId:p.zoneHeadingId}}return{ok:!1,msg:y.msg||"插入日记分区块失败",docId:a,zoneHeadingId:p.zoneHeadingId}}let d=await re("/api/block/appendBlock",{data:t,dataType:"markdown",parentID:a});if(d.code===0){let p=Gt(d.data);return p.blockId&&n?.attrs&&Object.keys(n.attrs).length>0&&await re("/api/attr/setBlockAttrs",{id:p.blockId,attrs:n.attrs}),{ok:!0,docId:p.docId||a,blockId:p.blockId,ids:p.ids}}return{ok:!1,msg:d.msg||"追加块失败"}},l=await ut(o),c=l.status==="found"?l.docId:null,i=l.status==="confirmed-missing"?{notebookId:l.notebookId,ymd:l.ymd}:null;if(c){try{let d=await r(c);if(d.ok)return d}catch{}so();let a=await ut(o);if(a.status==="found")c=a.docId;else{if(a.status==="unknown")return{ok:!1,msg:`无法确认今日日记状态（${a.reason}），已中止自动创建以防重复`};c=null,i={notebookId:a.notebookId,ymd:a.ymd}}}else if(l.status==="unknown")return{ok:!1,msg:`无法确认今日日记状态（${l.reason}），已中止自动创建以防重复`};return c||(c=await Vt(o,{skipPreLockProbe:!0,expectedNotebookId:i?.notebookId,expectedYmd:i?.ymd})),c?await r(c):{ok:!1,msg:"无法定位或创建今日日记文档"}}async function Ca(t,e){let n=ro(t),o=ua(t),r=va({...t,eventId:n["custom-lv-event-id"],date:n["custom-lv-date"]}),l=e?.postFn||re;if(t.eventId)try{let i=t.docId?`b.root_id='${Ft(t.docId)}' AND `:"",a=await l("/api/query/sql",{stmt:`SELECT b.id, b.root_id FROM attributes a JOIN blocks b ON a.block_id=b.id WHERE ${i}a.name='custom-lv-event-id' AND a.value='${Ft(t.eventId)}' LIMIT 3`});if(a?.code===0&&Array.isArray(a.data))for(let d of a.data){let p=String(d.id||"");if(!p)continue;let y=await l("/api/block/getBlockDOM",{id:p}).catch(()=>null);if(!y||y.code===0&&y.data?.id===p)return{ok:!0,docId:d.root_id?String(d.root_id):t.docId,blockId:p,attrs:n,text:o,deduplicated:!0}}}catch{}if(t.docId?.trim()){let i=t.docId.trim(),a,d;if(t.useDiaryZone!==!1){let p=await Ln(i,{postFn:e?.postFn});a=p.zoneHeadingId,d=await l("/api/block/insertBlock",{previousID:p.anchorBlockId,parentID:i,dataType:"markdown",data:r})}else d=await l("/api/block/appendBlock",{parentID:i,dataType:"markdown",data:r});if(d?.code===0){let p=Gt(d.data);if(p.blockId){let y=await l("/api/attr/setBlockAttrs",{id:p.blockId,attrs:n});if(y&&typeof y.code=="number"&&y.code!==0)return{ok:!1,docId:i,zoneHeadingId:a,attrs:n,text:o,msg:y.msg||"写入块属性失败"}}return{ok:!0,docId:p.docId||i,blockId:p.blockId,ids:p.ids,zoneHeadingId:a,attrs:n,text:o}}return{ok:!1,docId:i,zoneHeadingId:a,attrs:n,text:o,msg:d?.msg||"写入 LifeLog 失败"}}return{...await rt(r,t.notebook,{useDiaryZone:t.useDiaryZone,attrs:n}),attrs:n,text:o}}async function Ma(t){let e=t?.postFn||re,n=Math.max(1,Math.min(2e3,Number(t?.limit||100))),o=["(a.name = 'custom-lv-lifelog' OR a.name = 'custom-lifelog-type' OR (a.name = 'custom-lv-type' AND a.value = 'event-log'))"];t?.docId&&o.push(`b.root_id = '${Ft(t.docId)}'`);let r=`SELECT DISTINCT b.id, b.root_id, b.content, b.markdown, b.ial, b.created, b.updated
FROM attributes a
JOIN blocks b ON a.block_id = b.id
WHERE ${o.join(" AND ")}
ORDER BY b.created DESC, b.id DESC
LIMIT ${Math.min(2e3,n*4)}`,l=await e("/api/query/sql",{stmt:r});if(l?.code!==0||!Array.isArray(l.data))return[];let c=t?.date?String(t.date).replace(/\D/g,"").slice(0,8):"",i=c.length===8?`${c.slice(0,4)}-${c.slice(4,6)}-${c.slice(6,8)}`:t?.date||"",a=new Set,d=[];for(let p of l.data){let y=String(p.id||"");if(!y||a.has(y))continue;a.add(y);let m=co(p.ial);if(Object.keys(m).length===0)try{let E=await e("/api/attr/getBlockAttrs",{id:y});E?.code===0&&E.data&&(m=E.data)}catch{}let S=pa({id:y,root_id:p.root_id?String(p.root_id):void 0,content:p.content?String(p.content):void 0,markdown:p.markdown?String(p.markdown):void 0,ial:p.ial?String(p.ial):void 0,created:p.created?String(p.created):void 0,updated:p.updated?String(p.updated):void 0,attrs:m});if(S&&!(i&&(S.date||"").replace(/\D/g,"").slice(0,8)!==c&&S.date!==i)&&!(t?.source&&S.source!==t.source)&&!(t?.module&&S.module!==t.module)&&!(t?.type&&S.type!==t.type)&&!(t?.target&&S.target!==t.target)&&(d.push(S),d.length>=n))break}return d}async function Aa(t,e){let n={v:1,ecosystem:"xiaolv",exportedAt:new ae().toISOString(),plugins:{},expectedPlugins:Array.from(t.keys()),failed:[],partial:!1};return await Promise.all(Array.from(t.entries()).map(async([o,r])=>{let l;try{let c=await Promise.race([Promise.resolve().then(()=>r.backup()),new Promise((i,a)=>{l=Pe(()=>a(new Error("backup-timeout")),e?.timeoutMs??1e4)})]);n.plugins[o]={plugin:o,version:"latest",exportedAt:new ae().toISOString(),data:c}}catch{n.failed.push(o),n.partial=!0}finally{l!==void 0&&Oe(l)}})),n}async function Da(t,e){if(!e||e.v!==1||e.ecosystem!=="xiaolv"||!e.plugins||typeof e.plugins!="object"||Array.isArray(e.plugins))throw new Error("[LvBackup] 非合法的小驴全生态灾备包格式");let n=[],o=Array.isArray(e.failed)?[...e.failed]:[];for(let r of e.expectedPlugins??[])!Object.prototype.hasOwnProperty.call(e.plugins,r)&&!o.includes(r)&&o.push(r);for(let[r,l]of Object.entries(e.plugins)){if(!l||l.plugin!==r||!l.data||typeof l.data!="object"||Array.isArray(l.data)){o.push(`${r}(备份数据格式无效)`);continue}let c=t.get(r);if(!c){o.push(`${r}(未安装或未注册恢复切面)`);continue}try{await c.restore(l.data)?n.push(r):o.push(r)}catch{o.push(r)}}return{success:n,failed:o}}function En(t,e){if(t===e)return 1;let n=t.length,o=e.length;if(n===0||o===0)return 0;let r=new Set;for(let c=0;c<n-1;c++)r.add(t.slice(c,c+2));let l=0;for(let c=0;c<o-1;c++)r.has(e.slice(c,c+2))&&l++;return 2*l/(Math.max(1,n-1)+Math.max(1,o-1))}function To(t,e){let n=t.match(/[\u4e00-\u9fa5]|[\w]+|[^\s\w\u4e00-\u9fa5]|\s+/g)||[t],o=e.match(/[\u4e00-\u9fa5]|[\w]+|[^\s\w\u4e00-\u9fa5]|\s+/g)||[e],r=160,l=n.slice(0,r),c=o.slice(0,r),i=Array.from({length:l.length+1},()=>new Array(c.length+1).fill(0));for(let E=1;E<=l.length;E++){let T=i[E],P=i[E-1],j=l[E-1]||"";for(let D=1;D<=c.length;D++){let g=c[D-1]||"";j===g?T[D]=(P[D-1]||0)+1:T[D]=Math.max(P[D]||0,T[D-1]||0)}}let a=l.length,d=c.length,p=[],y=[];for(;a>0||d>0;){let E=l[a-1]||"",T=c[d-1]||"",P=i[a],j=i[a-1];a>0&&d>0&&E===T?(p.push(v(E)),y.push(v(T)),a--,d--):d>0&&(a===0||(P?.[d-1]??0)>=(j?.[d]??0))?(y.push(`<ins style="background:rgba(16,185,129,0.22);color:#059669;text-decoration:none;border-radius:2px;padding:0 2px;font-weight:600;">${v(T)}</ins>`),d--):a>0&&(d===0||(P?.[d-1]??0)<(j?.[d]??0))&&(p.push(`<del style="background:rgba(239,68,68,0.2);color:#ef4444;text-decoration:none;border-radius:2px;padding:0 2px;font-weight:600;">${v(E)}</del>`),a--)}let m=p.reverse().join("").replace(/<\/del><del[^>]*>/g,""),S=y.reverse().join("").replace(/<\/ins><ins[^>]*>/g,"");return{htmlA:m,htmlB:S}}function qn(t,e){let n=t.length,o=e.length,r=t.map(D=>D.content.replace(/\s+/g," ").trim()),l=e.map(D=>D.content.replace(/\s+/g," ").trim()),c=Array.from({length:n+1},()=>new Array(o+1).fill(0));for(let D=1;D<=n;D++){let g=c[D],$=c[D-1],b=r[D-1]||"";for(let A=1;A<=o;A++){let Q=l[A-1]||"";b===Q||En(b,Q)>=.4?g[A]=($[A-1]||0)+1:g[A]=Math.max($[A]||0,g[A-1]||0)}}let i=n,a=o,d=[],p=0,y=0,m=0,S=0,E=0;for(;i>0||a>0;){let D=t[i-1],g=e[a-1],$=r[i-1]||"",b=l[a-1]||"",A=c[i],Q=c[i-1];if(i>0&&a>0&&D&&g&&$===b)d.push({type:"identical",blockA:D,blockB:g}),p++,i--,a--;else if(i>0&&a>0&&D&&g&&En($,b)>=.4){let oe=To(D.content,g.content);d.push({type:"diff",blockA:{id:D.id,content:D.content,type:D.type,diffHtml:oe.htmlA},blockB:{id:g.id,content:g.content,type:g.type,diffHtml:oe.htmlB}}),i--,a--}else a>0&&(i===0||(A?.[a-1]??0)>=(Q?.[a]??0))?(g&&(d.push({type:"unique_b",blockB:g}),m++,E+=g.content.length),a--):i>0&&(a===0||(A?.[a-1]??0)<(Q?.[a]??0))&&(D&&(d.push({type:"unique_a",blockA:D}),y++,S+=D.content.length),i--)}let T=d.reverse(),P=n+o,j=P>0?Math.min(100,Math.round(p*2/P*100)):100;return{totalBlocksA:n,totalBlocksB:o,identicalCount:p,uniqueCountA:y,uniqueCountB:m,uniqueWordsA:S,uniqueWordsB:E,similarityPercent:j,rows:T}}async function Ha(t,e,n=!1){if(e?.aborted)return"";if(!n)try{let o=typeof q<"u"?q.__LV_AI_HUB__:null;if(o&&typeof o.runTask=="function"){let r=await o.runTask({requestId:`nk-${ae.now()}`,generationNonce:1,sourcePlugin:"lv-notice-kit",capability:"L3",taskType:"summary",promptId:"notice-advisor",promptVersion:1,context:{focusBlockContent:t},piiPolicy:"standard",allowFreePool:!1,signal:e||new AbortController().signal}),l=Array.isArray(r?.blocks)?r.blocks.find(c=>c.type==="markdown"):null;if(l?.text)return String(l.text).trim()}}catch{}if(e?.aborted||typeof gt!="function")return"";try{let o=await gt("/api/ai/editor/chat",{method:"POST",headers:{"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify({taskID:`lv-nk-${ae.now()}`,ids:[],history:[],input:t,action:"chat"}),signal:e});if(e?.aborted)return"";if(o.status===404||o.status===405){let c=await re("/api/ai/chat",{prompt:t});return c.code===0&&typeof c.data=="string"?c.data.trim():c.code===0&&c.data?.content?String(c.data.content).trim():""}if(!o.ok)return"";if((o.headers?.get?.("Content-Type")||"").includes("text/event-stream")&&o.body&&typeof o.body.getReader=="function"){let c=o.body.getReader(),i=new TextDecoder("utf-8"),a="",d="",p="";for(;;){let{done:y,value:m}=await c.read();if(y)break;a+=i.decode(m,{stream:!0});let S=a.split(/\r?\n/);a=S.pop()||"";for(let E of S){let T=E.trim();if(T.startsWith("event:"))d=T.slice(6).trim();else if(T.startsWith("data:"))try{let P=JSON.parse(T.slice(5).trim());(!d||d==="content")&&P?.token&&(p+=String(P.token))}catch{}}}return p.trim()}let l=typeof o.text=="function"?await o.text():"";if(!l)return"";try{let c=JSON.parse(l);if(c?.code===0&&typeof c.data=="string")return c.data.trim();if(c?.code===0&&c.data?.content)return String(c.data.content).trim()}catch{}return l.trim()}catch{return""}}let ke={async scanConflictDocs(){try{let e=await re("/api/query/sql",{stmt:"SELECT id, root_id, box, hpath, content, updated, length FROM blocks WHERE type='d' AND (content LIKE '%(冲突%' OR content LIKE '%_conflict_%' OR content LIKE '%conflict%') ORDER BY updated DESC LIMIT 50"});if(e.code===0&&Array.isArray(e.data)){let n=[];for(let o of e.data){let r=String(o.id||o.root_id),l=String(o.box||""),c=String(o.hpath||""),i=String(o.content||""),a=String(o.updated||""),d=Number(o.length)||0,p=i.replace(/\s*[\(_（](?:冲突|conflict)[^\)）]*[\)）]/gi,"").replace(/_conflict_\w+/gi,"").replace(/_conflict/gi,"").trim(),y,m,S,E,T;if(p&&p!==i)try{let j=`SELECT id, box, hpath, content, updated, length FROM blocks WHERE type='d' AND content='${p.replace(/'/g,"''")}' AND id != '${r.replace(/'/g,"''")}' LIMIT 1`,D=await re("/api/query/sql",{stmt:j});if(D.code===0&&Array.isArray(D.data)&&D.data[0]?.id){let g=D.data[0];y=String(g.id),m=String(g.content||p),S=String(g.hpath||""),E=Number(g.length)||0,T=String(g.updated||"")}}catch{}let P=0;try{let j=`SELECT count(1) as cnt FROM blocks WHERE parent_id='${r.replace(/'/g,"''")}' AND type='d' LIMIT 1`,D=await re("/api/query/sql",{stmt:j});D.code===0&&Array.isArray(D.data)&&D.data[0]?.cnt&&(P=Number(D.data[0].cnt)||0)}catch{}n.push({id:r,box:l,hpath:c,title:i,updated:a,length:d,childCount:P,baseDocId:y,baseDocTitle:m,baseDocHPath:S,baseDocLength:E,baseDocUpdated:T})}return n}}catch{}return[]},async scanDuplicateDocTitles(t=40){try{let n=`
                SELECT content as title, count(1) as cnt, group_concat(id, '|||') as ids, group_concat(box, '|||') as boxes, group_concat(hpath, '|||') as paths, group_concat(updated, '|||') as updateds, group_concat(length, '|||') as lengths
                FROM blocks
                WHERE type='d' AND content != ''
                GROUP BY content
                HAVING count(1) > 1
                ORDER BY cnt DESC, max(updated) DESC
                LIMIT ${Math.min(200,Math.max(1,Math.trunc(Number(t)||40)))}
            `,o=await re("/api/query/sql",{stmt:n});if(o.code===0&&Array.isArray(o.data)){let r=[];for(let c of o.data){let i=String(c.ids||"").split("|||").filter(Boolean);r.push(...i)}let l=new Map;if(r.length>0)try{let i=`SELECT parent_id, count(1) as cnt FROM blocks WHERE parent_id IN (${r.slice(0,300).map(d=>`'${d.replace(/'/g,"''")}'`).join(",")}) AND type='d' GROUP BY parent_id`,a=await re("/api/query/sql",{stmt:i});if(a.code===0&&Array.isArray(a.data))for(let d of a.data)d&&d.parent_id&&l.set(String(d.parent_id),Number(d.cnt)||0)}catch{}return o.data.map(c=>{let i=String(c.title),a=String(c.ids||"").split("|||"),d=String(c.boxes||"").split("|||"),p=String(c.paths||"").split("|||"),y=String(c.updateds||"").split("|||"),m=String(c.lengths||"").split("|||").map(A=>Number(A)||0),S=a.map((A,Q)=>({id:A,box:d[Q]||"",hpath:p[Q]||"",updated:y[Q]||"",length:m[Q]||0,childCount:l.get(A)||0}));S.sort((A,Q)=>(Q.childCount||0)-(A.childCount||0)||Q.length-A.length||Q.updated.localeCompare(A.updated));let E=S[0]?.id||"",T=Qo(i),P=Yo(i),j=S.some(A=>A.length===0&&(A.childCount||0)===0),D=!1,g,$=!1;if(new Set(S.map(A=>A.hpath.split("/").slice(0,-1).join("/"))).size>1){let A=Math.min(...S.map(oe=>oe.length));(Math.max(...S.map(oe=>oe.length))-A>80||A===0)&&(D=!0,g="位于不同分类路径且内容体量不同，属于独立文档")}else!T&&S.length>1&&($=!0);return{title:i,count:Number(c.cnt),docs:S,recommendedKeepId:E,isBenign:T,isContentDivergent:D,divergenceReason:g,isIgnored:P,hasEmptyShell:j,isSuspectedFork:$}})}}catch{}return[]},async getDocPreviewSnippet(t,e=140){if(!t)return"";try{let n=`SELECT content FROM blocks WHERE root_id = '${t.replace(/'/g,"''")}' AND (type='p' OR type='h' OR type='i') AND content != '' ORDER BY sort ASC LIMIT 2`,o=await re("/api/query/sql",{stmt:n});if(o.code===0&&Array.isArray(o.data)&&o.data.length>0){let r=o.data.map(l=>String(l.content||"").replace(/[\r\n\t\s]+/g," ").trim()).filter(Boolean).join(" ");return r.length>e?r.slice(0,e)+"…":r}}catch{}return""},async getDocContentBlocks(t,e=200){if(!t)return[];try{let n=`SELECT id, content, type FROM blocks WHERE root_id = '${t.replace(/'/g,"''")}' AND type IN ('p', 'h', 'b', 'i', 'c', 't', 'm', 'q') AND content != '' ORDER BY sort ASC LIMIT ${e}`,o=await re("/api/query/sql",{stmt:n});if(o.code===0&&Array.isArray(o.data))return o.data.map(r=>({id:String(r.id),content:String(r.content||"").replace(/[\r\n\t]+/g," ").trim(),type:String(r.type||"p")})).filter(r=>r.content.length>0)}catch{}return[]},computeBlockDiff(t,e){return qn(t,e)},async scanDocDuplicateBlocks(t,e=6){if(!t)return[];try{let n=Math.min(1e4,Math.max(1,Math.trunc(Number(e)||6))),o=`
                SELECT content, type, count(1) as cnt, group_concat(id, '|||') as ids
                FROM blocks
                WHERE root_id = '${t.replace(/'/g,"''")}' AND type IN ('p', 'h', 'b', 'i', 'c') AND length(content) >= ${n}
                GROUP BY content
                HAVING count(1) > 1
                ORDER BY cnt DESC
                LIMIT 40
            `,r=await re("/api/query/sql",{stmt:o});if(r.code===0&&Array.isArray(r.data))return r.data.map(l=>({content:String(l.content),type:String(l.type||"p"),count:Number(l.cnt),blockIds:String(l.ids||"").split("|||").filter(Boolean)}))}catch{}return[]},async deduplicateDocBlocks(t,e=6,n){let o=0,r=0;try{if(Array.isArray(n)&&n.length>1){let c=n.slice(1);for(let i of c)(await re("/api/block/deleteBlock",{id:i})).code===0&&o++;return{removedCount:o,cleanGroups:1}}let l=await this.scanDocDuplicateBlocks(t,e);for(let c of l)if(c.blockIds.length>1){r++;let i=c.blockIds.slice(1);for(let a of i)(await re("/api/block/deleteBlock",{id:a})).code===0&&o++}}catch{}return{removedCount:o,cleanGroups:r}},async safeRemoveDocToRecycle(t,e){if(!t)return!1;try{let n=await re("/api/block/getBlockInfo",{id:t});if(n?.code!==0||!n?.data)return!1;let o=n.data.box||e,r=n.data.path||`/${t}.sy`;return!o||!r?!1:(await re("/api/filetree/removeDoc",{notebook:o,path:r}))?.code===0?!0:(await re("/api/filetree/removeDocByID",{id:t,notebook:o}))?.code===0}catch{return!1}},async deduplicateDailyLifeLogs(t,e=!1){let n=0,o=0,r=[];try{let l=(t||(()=>{let d=new ae;return`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}`})()).replace(/\D/g,"").slice(0,8);if(!l)return{removedCount:0,duplicateGroups:0,details:[]};let c=`${l.slice(0,4)}-${l.slice(4,6)}-${l.slice(6,8)}`,i=`
                SELECT DISTINCT b.id, b.root_id, b.content, b.created
                FROM attributes a
                JOIN blocks b ON a.block_id = b.id
                WHERE (a.name = 'custom-lifelog-type' OR a.name = 'custom-lv-lifelog')
                  AND (b.created LIKE '${l}%' OR a.value LIKE '%${l}%' OR b.ial LIKE '%${c}%' OR b.ial LIKE '%${l}%')
                ORDER BY b.created ASC
                LIMIT 2000
            `,a=await re("/api/query/sql",{stmt:i});if(a.code===0&&Array.isArray(a.data)){let d=new Map;for(let p of a.data){let y=(p.content||"").replace(/[\r\n\t\s]+/g," ").trim();if(!y)continue;let m=`${p.root_id}:::${y}`,S=d.get(m)||[];S.push({id:String(p.id),content:y}),d.set(m,S)}for(let[p,y]of d.entries())if(y.length>1){o++;let m=y[0]?.content.slice(0,24)||"记事";if(r.push(`「${m}…」重复 ${y.length} 次`),!e){let S=y.slice(1);for(let E of S)(await re("/api/block/deleteBlock",{id:E.id})).code===0&&n++}}}}catch{}return{removedCount:n,duplicateGroups:o,details:r}},async findDuplicateClips(){try{let e=await re("/api/query/sql",{stmt:`
                SELECT a.value as url, count(1) as cnt, group_concat(b.id, '|||') as doc_ids, group_concat(b.content, '|||') as titles, group_concat(b.box, '|||') as boxes, group_concat(b.hpath, '|||') as paths, group_concat(b.updated, '|||') as updateds
                FROM attributes a
                JOIN blocks b ON a.block_id = b.id
                WHERE a.name = 'custom-clip-url' AND a.value != ''
                GROUP BY a.value
                HAVING count(1) > 1
                LIMIT 50
            `});if(e.code===0&&Array.isArray(e.data))return e.data.map(n=>{let o=String(n.doc_ids||"").split("|||"),r=String(n.titles||"").split("|||"),l=String(n.boxes||"").split("|||"),c=String(n.paths||"").split("|||"),i=String(n.updateds||"").split("|||"),a=o.map((d,p)=>({id:d,title:r[p]||"未命名文档",box:l[p]||"",hpath:c[p]||"",updated:i[p]||""}));return{url:String(n.url),count:Number(n.cnt),docIds:o.filter(Boolean),docs:a}})}catch{}return[]},async scanOrphanDailyNotes(){let t=[];try{let e=await Ot(),n=await at(),o=new Map(n.map(i=>[i.id,i.name])),l=`
	                SELECT id, box, hpath, ial, updated, length
	                FROM blocks
	                WHERE type='d' 
	                  AND (ial LIKE '%custom-dailynote-%' OR hpath LIKE '%/daily note/%')
	                  ${e?`AND box != '${e.replace(/'/g,"''")}'`:""}
	                ORDER BY updated DESC
	                LIMIT 100
	            `,c=await re("/api/query/sql",{stmt:l});if(c.code===0&&Array.isArray(c.data))for(let i of c.data){let a=String(i.box||"");if(a&&e&&a===e)continue;let d=typeof i.ial=="string"?i.ial:i.ial&&typeof i.ial=="object"?JSON.stringify(i.ial):String(i.ial||""),p=String(i.hpath||""),y=String(i.id||""),m="",S=d.match(/custom-dailynote-(\d{8})/);if(S&&S[1]){let b=S[1];m=`${b.slice(0,4)}-${b.slice(4,6)}-${b.slice(6,8)}`}else{let b=p.match(/(\d{4}[-/]\d{2}[-/]\d{2})/);b&&b[1]&&(m=b[1].replace(/\//g,"-"))}if(!m)continue;let E=m.replace(/-/g,""),T,P;if(e)try{let b=await re("/api/query/sql",{stmt:`SELECT id, length FROM blocks WHERE type='d' AND box='${e.replace(/'/g,"''")}' AND (ial LIKE '%custom-dailynote-${E}%' OR hpath LIKE '%${m}%') LIMIT 1`});b.code===0&&Array.isArray(b.data)&&b.data[0]?.id&&(T=String(b.data[0].id),P=Number(b.data[0].length)||0)}catch{}let j=await this.getDocPreviewSnippet(y,120),D=Number(i.length)||0,g=D===0||!j.trim(),$=0;try{let b=await re("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${y.replace(/'/g,"''")}' AND type IN ('p','h','i','b','c') AND length(content) > 0 LIMIT 1`});b.code===0&&Array.isArray(b.data)&&b.data[0]?.cnt&&($=Number(b.data[0].cnt)||0)}catch{}t.push({id:y,box:a,boxName:o.get(a)||"未知笔记本",hpath:p,date:m,length:D,updated:String(i.updated||""),mainDocId:T,mainDocBox:e,mainDocLength:P,snippet:j||"(空日记文档，无实质流水)",isEmpty:g,pendingBlocksCount:$})}}catch{}return t},async mergeOrphanDailyNote(t){if(!t)return{ok:!1,mergedCount:0,msg:"孤立文档 ID 为空"};try{let n=(await this.scanOrphanDailyNotes()).find(m=>m.id===t);if(!n)return{ok:!1,mergedCount:0,msg:"未找到该孤立日记记录"};if(n.isEmpty||(n.pendingBlocksCount||0)===0)return await this.safeRemoveDocToRecycle(t,n.box)?(await this.cleanEmptyParentDocTree(t,n.hpath,n.box),{ok:!0,mergedCount:0,msg:"已安全清理空日记占位文档"}):{ok:!1,mergedCount:0,msg:"清理空文档失败"};let o=n.mainDocId,r=n.mainDocBox||await Ot();if(!o&&r){let m=Fe();if(n.date===m){let S=await Vt(r,{strictNotebook:!0,expectedNotebookId:r,expectedYmd:m});S&&(o=S)}else return{ok:!1,mergedCount:0,msg:`未找到 ${n.date} 对应的主日记文档，为避免跨日错并，暂停合并以保数据绝对安全`}}if(!o)return{ok:!1,mergedCount:0,msg:"无法定位或创建主日记文档，暂停合并以保数据绝对安全"};let l=await re("/api/query/sql",{stmt:`SELECT id, type, content FROM blocks WHERE root_id='${t.replace(/'/g,"''")}' AND type IN ('p','h','i','b','c') AND length(content) > 0 ORDER BY sort ASC LIMIT 2000`}),c=l.code===0&&Array.isArray(l.data)?l.data:[],i=await re("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE root_id='${o.replace(/'/g,"''")}' AND type IN ('p','h','i','b','c') LIMIT 2000`}),a=new Set;if(i.code===0&&Array.isArray(i.data))for(let m of i.data){let S=(m.content||"").replace(/[\r\n\t\s]+/g," ").trim();S&&a.add(S)}let d=[];for(let m of c){let S=(m.content||"").replace(/[\r\n\t\s]+/g," ").trim();S&&(a.has(S)||d.push(String(m.content)))}let p=0;if(d.length>0){let m=d.join(`

`),S=await Fn(o,async()=>await re("/api/block/appendBlock",{parentID:o,data:m,dataType:"markdown"}));if(S.code!==0)return{ok:!1,mergedCount:0,msg:`追加到主日记失败: ${S.msg||"未知错误"}`};p=d.length}return await this.safeRemoveDocToRecycle(t,n.box)?(await this.cleanEmptyParentDocTree(t,n.hpath,n.box),{ok:!0,mergedCount:p,msg:`✓ 成功合并 ${p} 条流水至主日记，并已清理孤立文档`}):{ok:!0,mergedCount:p,msg:`内容已成功合并至主日记（${p}条），但移入回收站失败，请手动删除该孤立文档`}}catch(e){return{ok:!1,mergedCount:0,msg:`合并异常: ${e?.message||String(e)}`}}},async cleanEmptyParentDocTree(t,e,n){if(e.includes("/daily note/"))try{let o=e.split("/").filter(Boolean);for(;o.length>1;){o.pop();let r="/"+o.join("/");if(r==="/"||r==="")break;let l=`SELECT id FROM blocks WHERE box='${n.replace(/'/g,"''")}' AND hpath LIKE '${r.replace(/'/g,"''")}/%' AND id != '${t.replace(/'/g,"''")}' LIMIT 1`,c=await re("/api/query/sql",{stmt:l});if(c.code===0&&Array.isArray(c.data)&&c.data.length===0){let i=await re("/api/query/sql",{stmt:`SELECT id FROM blocks WHERE type='d' AND box='${n.replace(/'/g,"''")}' AND hpath='${r.replace(/'/g,"''")}' LIMIT 1`});i.code===0&&Array.isArray(i.data)&&i.data[0]?.id&&await this.safeRemoveDocToRecycle(String(i.data[0].id),n)}else break}}catch{}},generateAuditReportMarkdown(t){let e=new ae,n=`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")} ${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}:${String(e.getSeconds()).padStart(2,"0")}`,o=t.dupDocGroups.reduce((l,c)=>l+c.docs.length,0),r=["# 🐴 小驴生态 · 全思源查重与对账治理审计单",`> 审计时间：${n} · 治理中枢：小驴对账中枢 (lvDeduplicator v2.0)`,"","## 📊 一、 全库对账综述",`- **全库同名文档组**：${t.dupDocGroups.length} 组（共涉及 ${o} 篇文档）`,`- **同步冲突分叉文档**：${t.conflictDocs.length} 篇`,`- **今日日记重复流水**：${t.dupLifeLogState.duplicateGroups} 组`,`- **网页剪藏重复收录**：${t.dupClips.length} 组`,...t.currentDoc?.id?[`- **当前聚焦长文档**：《${t.currentDoc.title}》（发现 ${t.docDupBlocks?.length||0} 组重复内容块）`]:[],"","## 📑 二、 全库同名文档明细"];return t.dupDocGroups.length===0?r.push("✓ 全库文档标题唯一，无任何同名分叉。"):(r.push("| 序号 | 文档标题 | 推荐真身 (Path) | 真身属性 | 候选副本列表 |"),r.push("| :---: | :--- | :--- | :--- | :--- |"),t.dupDocGroups.forEach((l,c)=>{let i=l.docs.find(y=>y.id===l.recommendedKeepId)||l.docs[0],a=l.docs.filter(y=>y.id!==i?.id),d=`${i?`${i.length}字`:"-"}${i?.childCount?` · 含${i.childCount}子文档`:""}`,p=a.map(y=>`${y.hpath||"/"+y.id} (${y.length}字${y.childCount?`·含${y.childCount}子文档`:""})`).join("<br>");r.push(`| ${c+1} | 《${l.title}》 | \`${i?.hpath||"/"+i?.id}\` | ${d} | ${p||"无"} |`)})),r.push(""),r.push("## ⚡ 三、 同步冲突与分叉明细"),t.conflictDocs.length===0?r.push("✓ 未检测到带 (冲突) 或 _conflict_ 后缀的同步分叉文档。"):(r.push("| 序号 | 冲突文档标题 | 所在路径 | 字数 | 更新时间 |"),r.push("| :---: | :--- | :--- | :--- | :--- |"),t.conflictDocs.forEach((l,c)=>{r.push(`| ${c+1} | ${l.title} | \`${l.hpath}\` | ${l.length||0} 字 | ${sn(l.updated)} |`)})),t.dupClips.length>0&&(r.push(""),r.push("## 🌐 四、 重复网页剪藏明细"),r.push("| 序号 | 目标 URL | 重复收录篇数 | 文档列表 |"),r.push("| :---: | :--- | :---: | :--- |"),t.dupClips.forEach((l,c)=>{let i=(l.docs||[]).map(a=>`《${a.title}》(\`${a.hpath}\`)`).join("<br>");r.push(`| ${c+1} | [${l.url}](${l.url}) | ${l.count} | ${i} |`)})),r.push(""),r.push("---"),r.push("*小驴生态 · 100% 本地原生存储与隐私承诺 · 数据主权完整归您所有*"),r.join(`
`)},async cleanAllEmptyShells(t){let e=0,n=0;try{for(let o of t){let l=o.docs.filter(i=>i.length>0||(i.childCount||0)>0)[0]?.id||o.recommendedKeepId,c=o.docs.filter(i=>i.id!==l&&i.length===0&&(i.childCount||0)===0);if(c.length>0){n++;for(let i of c)await this.safeRemoveDocToRecycle(i.id,i.box)&&e++}}}catch{}return{cleanedCount:e,affectedGroups:n}},async renameDoc(t,e,n){let o=fa(e,"",120);if(!t||!o)return{ok:!1,error:"标题或文档 ID 为空"};try{let r=n,l="",c=`SELECT path, box FROM blocks WHERE id='${t.replace(/'/g,"''")}' LIMIT 1`,i=await re("/api/query/sql",{stmt:c});if(i.code===0&&Array.isArray(i.data)&&i.data[0]&&(r=r||i.data[0].box,l=String(i.data[0].path||"")),r||(r=(await re("/api/block/getBlockInfo",{id:t}))?.data?.box),!r)return{ok:!1,error:"无法解析笔记本 ID"};l||(l=`/${t}.sy`),l.endsWith(".sy")||(l+=".sy");let a=await re("/api/filetree/renameDoc",{notebook:r,path:l,title:o});return{ok:a.code===0,error:a.msg}}catch(r){return{ok:!1,error:r?.message||String(r)}}},async mergeDocBlocks(t,e,n){if(!t||!e)return{ok:!1,mergedCount:0,msg:"目标或来源文档 ID 为空"};if(t===e)return{ok:!1,mergedCount:0,msg:"同一文档无需合并"};try{let o=await re("/api/query/sql",{stmt:`SELECT id, type, content, markdown FROM blocks WHERE root_id='${e.replace(/'/g,"''")}' AND type IN ('p','h','i','b','c') AND length(content) > 0 ORDER BY sort ASC LIMIT 2000`}),r=o.code===0&&Array.isArray(o.data)?o.data:[],l=await re("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE root_id='${t.replace(/'/g,"''")}' AND type IN ('p','h','i','b','c') LIMIT 2000`}),c=new Set;if(l.code===0&&Array.isArray(l.data))for(let d of l.data){let p=(d.content||"").replace(/[\r\n\t\s]+/g," ").trim();p&&c.add(p)}let i=[];for(let d of r){let p=(d.content||"").replace(/[\r\n\t\s]+/g," ").trim();if(!p||c.has(p))continue;let y="";typeof d.markdown=="string"&&d.markdown.trim()&&(y=d.markdown.replace(/\{:[^}]*\}\s*$/g,"").trim()),y||(y=String(d.content)),i.push(y)}let a=0;if(i.length>0){let d=i.join(`

`),p=await Fn(t,async()=>await re("/api/block/appendBlock",{parentID:t,data:d,dataType:"markdown"}));if(p.code!==0)return{ok:!1,mergedCount:0,msg:`追加内容失败: ${p.msg||"未知错误"}`};a=i.length}return n?.recycleSource!==!1&&await this.safeRemoveDocToRecycle(e,n?.sourceBox),{ok:!0,mergedCount:a,msg:a>0?`✓ 成功将 ${a} 处增量段落合并至真身，副本已安全归档`:"✓ 副本内容已完全包含在真身中，无新增段落，已直接归档副本"}}catch(o){return{ok:!1,mergedCount:0,msg:`合并异常: ${o?.message||String(o)}`}}},async batchMergeOrphanDailyNotes(){let t=await this.scanOrphanDailyNotes(),e=0,n=0;for(let o of t){let r=await this.mergeOrphanDailyNote(o.id);r.ok&&(r.mergedCount>0&&(e+=r.mergedCount),n++)}return{mergedTotal:e,cleanedTotal:n,count:t.length}},async aiSummarizeVaultHealth(t,e){if(e?.signal?.aborted)throw new Error("AI request aborted");let n=t.dupDocGroups.length,o=t.dupDocGroups.filter(E=>E.hasEmptyShell).length,r=t.dupDocGroups.filter(E=>E.isBenign).length,l=t.dupDocGroups.filter(E=>E.isSuspectedFork&&!E.isBenign).length,c=t.conflictDocs.length,i=t.orphanDailyNotes.length,a=c*12+o*4+l*5+i*6,d=Math.max(30,Math.min(100,100-a)),p="good";d>=95?p="excellent":d>=80?p="good":d>=60?p="warning":p="danger";let y=[];c>0&&y.push(`优先治理 ${c} 篇同步冲突分叉，防止跨设备编辑丢失增量`),o>0&&y.push(`一键清理 ${o} 组误建的 0 字空壳，快速净化知识库树`),l>0&&y.push(`对 ${l} 组同目录疑似版本分叉执行【双栏对比与增量合并】`),r>0&&y.push(`已自动智能保护 ${r} 组月份/结构同名，避免误删`),i>0&&y.push(`建议一键将 ${i} 篇插件专属本误建日记无损迁移回主日记`),y.length===0&&y.push("全库文档健康度极佳，无冗余分叉与空壳！");let m="";try{let E=`你是一位知识库架构与数据健康诊断专家。根据以下思源笔记全库对账指标：
- 全库同名文档组：${n} 组（其中合法时间结构 ${r} 组，含 0 字空壳 ${o} 组，疑似分叉 ${l} 组）
- 同步冲突文档：${c} 篇
- 跨笔记本孤立日记：${i} 篇
- 健康评分：${d} 分
请用简练、专业、鼓励性的两句话（不超过80字）向用户给出宏观评价与处置重心：`,T=q.LvAiRouter||q.__LV_AI_ROUTER__;if(T&&typeof T.chat=="function"){let P=await T.chat({messages:[{role:"user",content:E}],taskType:"summary",signal:e?.signal});if(e?.signal?.aborted)throw new Error("AI request aborted");P.ok&&P.content&&(m=P.content.trim())}!m&&!e?.signal?.aborted&&(m=await Ha(E,e?.signal))}catch(E){if(e?.signal?.aborted)throw E}if(e?.signal?.aborted)throw new Error("AI request aborted");m||(m=d>=90?"全库数据架构基本健康，仅有少量零星空壳或历史分叉，处置后即可达到极简纯净状态。":"检测到多端同步分叉或部分误建空壳，建议优先一键清理 0 字空壳，并对冲突文档执行增量合并。");let S=`
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
                <div style="font-size:24px;font-weight:800;color:${d>=85?"#10b981":d>=70?"#f59e0b":"#ef4444"};">
                    ${d}<span style="font-size:12px;font-weight:600;opacity:.8;">/100分</span>
                </div>
                <div style="flex:1;font-size:11.5px;color:var(--lv-lp-text);line-height:1.5;">
                    <strong>AI 参谋综述：</strong>${v(m)}
                </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;font-size:10.5px;">
                ${y.map(E=>`<span style="padding:2px 8px;border-radius:5px;background:rgba(37,99,235,0.08);color:var(--lv-lp-accent,#2563eb);border:1px solid var(--lv-lp-border);">💡 ${v(E)}</span>`).join("")}
            </div>
        `;return{score:d,level:p,summaryHtml:S,recommendations:y}},async saveAuditReportToHub(t){try{let e=new ae,n=`${e.getFullYear()}${String(e.getMonth()+1).padStart(2,"0")}${String(e.getDate()).padStart(2,"0")}`,o=`${String(e.getHours()).padStart(2,"0")}${String(e.getMinutes()).padStart(2,"0")}${String(e.getSeconds()).padStart(2,"0")}`,r=`对账审计报告-${n}-${o}`,c=((await re("/api/notebook/lsNotebooks",{}))?.data?.notebooks||[]).find(a=>!a.closed&&/^(🐴\s*)?小驴(生态|空间|笔记本)/.test(a.name));if(!c?.id)return{ok:!1};let i=await re("/api/filetree/createDocWithMd",{notebook:c.id,path:`/99-生态杂项/${r}`,markdown:t});if(i.code===0&&i.data)return{ok:!0,path:`/99-生态杂项/${r}`,docId:String(i.data)}}catch{}return{ok:!1}}};function Io(t,e,n="all"){let o=t.filter(i=>i.level==="warn"||i.level==="error").length,r=t.filter(i=>i.category==="siyuan-native"||i.source==="思源原生").length,l=t.filter(i=>n==="unread"?!i.read:n==="alert"?i.level==="warn"||i.level==="error":n==="siyuan"?i.category==="siyuan-native"||i.source==="思源原生":!0),c="";if(l.length===0)c=`
          <div class="lv-inbox-empty" style="text-align:center;padding:22px 12px;color:var(--lv-lp-text-sub,#64748b);font-size:12px;">
            ${n==="unread"?"✨ 太棒了，所有通知均已阅读":n==="alert"?"🛡️ 今日暂无告警或异常消息":n==="siyuan"?"📋 暂无思源原生消息记录（出现同步/报错/插件提示时自动归档）":"🌱 今日通知中心暂无消息，工作区静悄悄"}
          </div>
        `;else{let i="";l.slice(0,40).forEach(a=>{let d=!a.read,p=a.category==="siyuan-native"||a.source==="思源原生",y=v(a.source||"小驴"),m=a.title?v(a.title):"",S=v(a.message||""),E=yo(a.createdAt||ae.now()),T=ha(a.createdAt||ae.now());T!==i&&(i=T,c+=`<div class="lv-inbox-day-sep" aria-hidden="true">— ${v(T)} —</div>`);let P=a.level==="error"?"🛑":a.level==="warn"?"⚠️":a.level==="success"?"✅":"ℹ️",j=(a.repeatCount||1)>1?`<span class="lv-inbox-repeat" style="font-size:10px;font-weight:700;padding:0.5px 5px;border-radius:999px;background:rgba(245,158,11,0.14);color:var(--b3-theme-warning,#d97706);">×${a.repeatCount}</span>`:"",D=p?"font-size:10px;font-weight:600;padding:1px 5px;border-radius:4px;background:rgba(100,116,139,0.14);color:var(--lv-lp-text-sub,#475569);":"font-size:10px;font-weight:600;padding:1px 5px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);",g="";if(a.action&&a.action.label){let $=v(a.action.label);g=`
                  <button type="button" class="lv-pop-sub-btn lv-inbox-action-btn" data-inbox-id="${v(a.id)}" style="padding:2px 7px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);border-color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">
                    ${$}
                  </button>
                `}c+=`
              <div class="lv-inbox-item ${d?"unread":""}" data-inbox-id="${v(a.id)}" ${d?'title="点击标为已读"':""} style="display:flex;align-items:flex-start;gap:8px;padding:8px 10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));position:relative;margin-bottom:5px;${d?"cursor:pointer;":""}">
                ${d?'<span style="width:6px;height:6px;border-radius:50%;background:var(--lv-lp-accent,#2563eb);position:absolute;top:8px;left:4px;" title="未读"></span>':""}
                <span style="font-size:13px;line-height:1;margin-top:2px;" aria-hidden="true">${P}</span>
                <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
                      <span class="lv-inbox-source-tag" style="${D}">${y}</span>
                      ${m?`<strong style="font-size:12px;color:var(--lv-lp-text,#0f172a);">${m}</strong>`:""}
                      ${j}
                    </div>
                    <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                      <button type="button" class="lv-pop-sub-btn lv-inbox-copy-btn" data-inbox-id="${v(a.id)}" title="复制通知文本" style="padding:1px 5px;font-size:10px;opacity:0.8;">复制</button>
                      <span style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);">${E}</span>
                    </div>
                  </div>
                  <div style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);line-height:1.4;word-break:break-word;">
                    ${S}
                  </div>
                </div>
                ${g}
              </div>
            `})}return`
      <div class="lv-pop-inbox-drawer" style="padding:12px 14px;background:var(--lv-lp-panel-bg,#f8fafc);display:flex;flex-direction:column;gap:8px;flex:1 1 auto;min-height:0;overflow-y:auto;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:8px;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));flex-wrap:wrap;gap:6px;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" class="lv-pop-sub-btn lv-pop-inbox-btn" title="返回罗盘主页" style="padding:2.5px 8px;font-size:11px;">← 返回</button>
            <span style="font-weight:700;font-size:12.5px;color:var(--lv-lp-accent,#2563eb);">🔔 通知中心</span>
            <div class="lv-pop-view-tabs" role="tablist" aria-label="通知筛选">
              <button type="button" role="tab" aria-selected="${n==="all"}" class="lv-pop-view-tab lv-inbox-filter-btn ${n==="all"?"active":""}" data-inbox-filter="all">全部 ${t.length}</button>
              <button type="button" role="tab" aria-selected="${n==="unread"}" class="lv-pop-view-tab lv-inbox-filter-btn ${n==="unread"?"active":""}" data-inbox-filter="unread">未读 ${e}</button>
              <button type="button" role="tab" aria-selected="${n==="alert"}" class="lv-pop-view-tab lv-inbox-filter-btn ${n==="alert"?"active":""}" data-inbox-filter="alert">告警 ${o}</button>
              <button type="button" role="tab" aria-selected="${n==="siyuan"}" class="lv-pop-view-tab lv-inbox-filter-btn ${n==="siyuan"?"active":""}" data-inbox-filter="siyuan">思源 ${r}</button>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:5px;">
            <button type="button" class="lv-pop-sub-btn lv-inbox-diag-btn" title="复制生态诊断报告（运行环境/插件矩阵/最近错误），粘贴给开发者即可定位问题" style="padding:2.5px 8px;font-size:10.5px;">🩺 诊断</button>
            <button type="button" class="lv-pop-sub-btn lv-inbox-mark-all-btn" title="标记全部为已读" style="padding:2.5px 8px;font-size:10.5px;">✓ 全部已读</button>
            <button type="button" class="lv-pop-sub-btn lv-inbox-clear-btn" title="清空全部通知历史" style="padding:2.5px 8px;font-size:10.5px;">清空</button>
          </div>
        </div>
        <div class="lv-inbox-rows" style="display:flex;flex-direction:column;padding-top:2px;">
          ${c}
        </div>
      </div>
    `}function Co(t){let e="";t.metrics.forEach(o=>{let r=o.status==="done",l=o.status==="uninstalled",c=r?"done":o.status==="pending"?"pending":l?"uninstalled":"empty",i=l?`${v(o.name)} (未安装/未加载)`:`${v(o.name)}：${v(o.label)} · 点击直达`,a=tt(o.pluginId,o.color),d=r?"✓":o.count>0?String(o.count):o.status==="empty"?"–":"0";e+=`
          <button type="button" class="lv-pop-ticker-pill ${c}" data-recent-id="${v(o.pluginId)}" title="${i}">
            <span class="lv-pop-ticker-dot" style="background:${a};"></span>
            <span class="lv-pop-ticker-name">${v(o.shortName)}</span>
            <strong class="lv-pop-ticker-val">${d}</strong>
          </button>
        `});let n=t.allDone?'<span class="lv-pop-ticker-all-done" title="今日全生态任务全部达成">✓ 全达成</span>':"";return`
      <div class="lv-pop-today-ticker" role="region" aria-label="今日状态微报">
        <span class="lv-pop-ticker-label">📊 今日</span>
        <div class="lv-pop-ticker-pills">
          ${e}
        </div>
        ${n}
      </div>
    `}function Mo(t,e){if(!t)return"";let n=Array.isArray(t.actions)&&t.actions.length>0?t.actions:[`打开${t.fullName||t.name}主界面`],o=n.length,r=e==="all"?n:n.slice(0,Number(e)||3),l=v(t.fullName&&!t.fullName.includes("<")?t.fullName:t.name||""),c=v(t.id),i=e==="all"?`收起至前 3 项 (共 ${o} 项)`:o>r.length?`精选前 ${r.length} 项 · 展开全部 (${o})`:`共 ${o} 项快捷行动`,a="",d=e!=="all"&&r.length>=2;r.forEach(y=>{let m=v(String(y));a+=`
          <button type="button" class="lv-pop-action-row" data-action-plugin="${c}" data-action-name="${m}" title="${m}">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">⚡ ${m}</span>
            ${d?"":'<span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);flex-shrink:0;margin-left:8px;">↵ 执行</span>'}
          </button>
        `});let p=d?`display:grid;grid-template-columns:repeat(${Math.min(3,r.length)},minmax(0,1fr));gap:6px;`:r.length>=4?"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;":"display:flex;flex-direction:column;gap:4px;";return`
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:2px;">
        <span class="lv-pop-actions-title" style="font-size:11px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">⚡ ${l} · 极速二级行动直达</span>
        <button type="button" class="lv-pop-actions-limit-btn" style="border:none;background:transparent;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);cursor:pointer;padding:1px 4px;font-family:inherit;">${v(i)}</button>
      </div>
      <div class="lv-pop-actions-list" style="${p}">
        ${a}
      </div>
    `}function Sn(t,e,n){let o=n?.view||"grid",r=Math.max(0,Math.min(n?.focusedIndex??0,Math.max(0,t.length-1))),l=!!n?.showPrefDrawer,c=!!n?.showInboxDrawer,i=n?.inboxFilter||"all",a=n?.actionLimit??3,d=n?.recentIds??to(),p=n?.allItems??t,y=ft(),m=nn(),S=N.getUnreadCount(),E=e?"收敛全部到小驴罗盘 (新版极简模式)":"平铺全部独立图标到顶栏 (恢复老版布局)",T=e?"收敛":"平铺",P='<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:12px;height:12px;fill:none!important;stroke:currentColor!important;vertical-align:-1px;" aria-hidden="true"><path d="M12 17v5" fill="none"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" fill="none"/></svg>',j='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;fill:none!important;stroke:currentColor!important;flex-shrink:0;color:var(--lv-lp-text-sub,#64748b);" aria-hidden="true"><circle cx="11" cy="11" r="8" fill="none"/><line x1="21" y1="21" x2="16.65" y2="16.65" fill="none"/></svg>',D=y?`🌙 至${new ae(m).toTimeString().slice(0,5)}`:"🌙 专注",g=`
      <div class="lv-pop-header">
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:7px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">${xa}</span>
          <span style="font-weight:700;font-size:13.5px;color:var(--lv-lp-text,#0f172a);white-space:nowrap;letter-spacing:-0.01em;">小驴罗盘</span>
          <span style="font-size:10.5px;font-weight:600;padding:1.5px 6.5px;border-radius:999px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);white-space:nowrap;flex-shrink:0;" title="当前接入小驴罗盘的插件数量（数字键 1-8 可瞬发对应磁贴）">${t.length} 联结</span>
        </div>
        <div style="display:flex;align-items:center;gap:3px;flex-shrink:0;">
          <div class="lv-pop-view-tabs" role="tablist" aria-label="视图切换">
            <button type="button" role="tab" aria-selected="${o==="grid"}" class="lv-pop-view-tab ${o==="grid"?"active":""}" data-view="grid">九宫格</button>
            <button type="button" role="tab" aria-selected="${o==="list"}" class="lv-pop-view-tab ${o==="list"?"active":""}" data-view="list">列表</button>
          </div>
          <button type="button" class="lv-pop-sub-btn lv-pop-focus-btn ${y?"active":""}" title="${y?"点击退出全局专注模式":"开启全局专注模式（静音通知至今晚）"}">${v(D)}</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-inbox-btn ${c?"active":""}" aria-label="通知中心" title="全生态通知中心历史（${S} 未读）">🔔${S>0?`<span class="lv-pop-inbox-badge">${S}</span>`:""}</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-pref-btn ${l?"active":""}" aria-label="设置" title="顶栏与罗盘坞内显隐及跨插件联动设置">⚙ 设置</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-toggle-all-btn" title="${E}">${P}<span>${T}</span></button>
          <button type="button" class="lv-pop-sub-btn lv-pop-close-btn" aria-label="关闭" title="关闭 (Esc)" style="padding:3px 6px;">✕</button>
        </div>
      </div>
    `,$="";if(l){let s="";p.forEach((k,L)=>{let O=v(k.id),ee=v(k.fullName&&!k.fullName.includes("<")?k.fullName:k.name||k.id),h=tt(k.id,k.color),u=Wt(k.id,15),w=L===0,x=L===p.length-1;s+=`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 0;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                <div style="display:flex;align-items:center;gap:7px;min-width:0;flex:1;">
                  <span style="color:${h};display:inline-flex;align-items:center;flex-shrink:0;">${u}</span>
                  <strong style="font-size:12.5px;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ee}</strong>
                </div>
                <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                  <button type="button" class="lv-pop-sub-btn lv-pop-order-up-btn" data-order-id="${O}" title="上移磁贴" aria-label="上移" ${w?"disabled":""} style="padding:2px 6px;font-size:11px;min-width:24px;opacity:${w?"0.4":"1"};">↑</button>
                  <button type="button" class="lv-pop-sub-btn lv-pop-order-down-btn" data-order-id="${O}" title="下移磁贴" aria-label="下移" ${x?"disabled":""} style="padding:2px 6px;font-size:11px;min-width:24px;opacity:${x?"0.4":"1"};">↓</button>
                  <select class="lv-pop-state-select" data-state-id="${O}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 6px;border-radius:6px;font-size:11.5px;font-family:inherit;cursor:pointer;max-width:142px;">
                    <option value="docked" ${k.state==="docked"?"selected":""}>📥 仅在罗盘坞内</option>
                    <option value="pinned" ${k.state==="pinned"?"selected":""}>📌 置顶在外</option>
                    <option value="hidden" ${k.state==="hidden"?"selected":""}>👁️ 彻底隐藏</option>
                  </select>
                </div>
              </div>
            `});let M=Kt.getRules(),B="";M.length>0?M.forEach(k=>{B+=`
                  <label style="padding:7px 10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:pointer;">
                    <div style="display:flex;flex-direction:column;gap:2px;min-width:0;">
                      <span style="font-size:12px;font-weight:600;color:var(--lv-lp-text,#0f172a);">${v(k.name)}</span>
                      <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">${v(k.desc||`${k.triggerSource} → ${k.actionPlugin}`)}</span>
                    </div>
                    <input type="checkbox" class="lv-pop-rule-toggle" data-rule-id="${v(k.id)}" ${k.enabled?"checked":""} style="cursor:pointer;flex-shrink:0;" />
                  </label>
                `}):B='<div style="font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);padding:6px 2px;">各插件启动后注册的跨插件 IFTTT 规则将在此统一管控</div>',$=`
          <div class="lv-pop-pref-drawer" style="padding:12px 16px;background:var(--lv-lp-panel-bg,#f8fafc);display:flex;flex-direction:column;gap:8px;flex:1 1 auto;min-height:0;overflow-y:auto;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:6px;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
              <div style="display:flex;align-items:center;gap:6px;">
                <button type="button" class="lv-pop-sub-btn lv-pop-pref-btn" title="返回罗盘主页" style="padding:2.5px 8px;font-size:11px;">← 返回</button>
                <span style="font-weight:700;font-size:12.5px;color:var(--lv-lp-accent,#2563eb);">⚙ 顶栏与工作台设置</span>
              </div>
              <span class="lv-pop-save-toast" role="status" aria-live="polite">✓ 已保存</span>
            </div>
            <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:7px 11px;border-radius:8px;font-size:11.5px;line-height:1.5;color:var(--lv-lp-text,#0f172a);">
              👋 <strong>顶栏与罗盘主权设置</strong>：自主决定哪些插件<strong>常驻在思源顶栏</strong>，哪些<strong>仅在罗盘坞内收敛</strong>，哪些<strong>彻底隐藏</strong>。
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:2px;flex-wrap:wrap;">
              <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);">📌 顶栏与罗盘图标显隐及排序</div>
              <button type="button" class="lv-pop-sub-btn lv-pop-reset-order-btn" title="恢复插件磁贴默认排序" style="padding:2px 8px;font-size:10.5px;">↺ 恢复默认顺序</button>
            </div>
            <div>${s}</div>
            <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:4px;">⚡ 极速工作台与移动端入口配置</div>
            <div style="display:flex;flex-direction:column;gap:7px;padding:6px 0;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">LifeLog 分类（逗号分隔）</span>
                <input type="text" class="lv-pop-lifelog-cats-input b3-text-field" value="${v(Ve().lifeLogCategories.join(", "))}" style="font-size:11.5px;padding:3px 8px;border-radius:6px;width:196px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">日记目标笔记本</span>
                <select class="lv-pop-notebook-select" data-selected-nb="${v(Ve().lifeLogNotebookId||"")}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 8px;border-radius:6px;font-size:11.5px;width:196px;cursor:pointer;">
                  <option value="">✨ 自动识别默认日记本</option>
                  ${Ve().lifeLogNotebookId?`<option value="${v(Ve().lifeLogNotebookId||"")}" selected>📔 已选: 当前日记本</option>`:""}
                </select>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">手机端罗盘入口形态</span>
                <select class="lv-pop-mobile-mode-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 8px;border-radius:6px;font-size:11.5px;width:196px;cursor:pointer;">
                  <option value="both" ${yt()==="both"?"selected":""}>🔘 悬浮球 + 顶栏按钮 (推荐)</option>
                  <option value="ball" ${yt()==="ball"?"selected":""}>🎯 仅悬浮球</option>
                  <option value="topbar" ${yt()==="topbar"?"selected":""}>📌 仅顶栏按钮</option>
                  <option value="none" ${yt()==="none"?"selected":""}>🙈 隐藏手机端入口</option>
                </select>
              </div>
            </div>
            ${(()=>{let k=N.getMutedCategories?N.getMutedCategories():[];if(!k.length)return"";let L="";return k.forEach(O=>{L+=`
                      <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 0;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11.5px;">
                        <div>
                          <strong style="color:var(--lv-lp-text,#0f172a);">${v(O.category)}</strong>
                          <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);margin-left:6px;">至 ${v(O.untilStr)}</span>
                        </div>
                        <button type="button" class="lv-pop-unmute-btn" data-unmute-cat="${v(O.category)}" style="background:transparent;border:1px solid var(--lv-lp-border);border-radius:4px;padding:1px 6px;font-size:10.5px;cursor:pointer;color:var(--lv-lp-accent,#2563eb);">解除静音</button>
                      </div>
                    `}),`
                  <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:4px;">🔕 已设免打扰提醒分类 (${k.length})</div>
                  <div style="display:flex;flex-direction:column;gap:3px;">${L}</div>
                `})()}
            ${(()=>{let k=typeof q<"u"&&q.loadAiRouterConfig?q.loadAiRouterConfig():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},L=k.preferredProvider||"auto";return`
                  <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:6px;display:flex;align-items:center;justify-content:space-between;">
                    <span>🤖 小驴全生态 AI 智能调度中枢</span>
                    <button type="button" class="lv-pop-sub-btn lv-ai-test-all-btn" title="一键测试全部五级通道连通性与响应延迟" style="padding:1.5px 7px;font-size:10px;">🧪 全级测速</button>
                  </div>
                  <div style="background:rgba(124,58,237,0.06);border:1px solid rgba(124,58,237,0.18);padding:6px 10px;border-radius:6px;font-size:11px;line-height:1.45;color:var(--lv-lp-text);">
                    💡 <strong>全家桶共享</strong>：在此配置一次，闪卡拟题、考试分析、打卡解析、罗盘对账等 8 大插件<strong>全域即刻生效</strong>。默认五级自适应瀑布降级（思源 ➔ 用户Key ➔ 本地Ollama ➔ 免费通道 ➔ 离线规则）。
                  </div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 0;">
                    <span style="font-size:11.5px;color:var(--lv-lp-text);">首选通道模式</span>
                    <select class="lv-ai-pref-provider-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 8px;border-radius:6px;font-size:11px;width:196px;cursor:pointer;">
                      <option value="auto" ${L==="auto"?"selected":""}>🌊 五级自适应瀑布流 (推荐)</option>
                      <option value="siyuan" ${L==="siyuan"?"selected":""}>🟢 优先思源内核智能体</option>
                      <option value="user_custom" ${L==="user_custom"?"selected":""}>🔵 优先自填 Key (OpenAI)</option>
                      <option value="ollama" ${L==="ollama"?"selected":""}>🟣 优先本地 Ollama (100%离线)</option>
                      <option value="public_free" ${L==="public_free"?"selected":""}>🌐 优先免密免费通道</option>
                      <option value="rule_fallback" ${L==="rule_fallback"?"selected":""}>⚡ 强制纯离线规则 (无网络)</option>
                    </select>
                  </div>
                  ${Zn(L)}
                  ${Jn(k,!0)}
                `})()}
            <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:4px;">⚡ 跨插件智能自动化规则 (IFTTT)</div>
            <div style="display:flex;flex-direction:column;gap:5px;">${B}</div>
          </div>
        `}let b="";c&&(b=Io(N.getHistory(),S,i));let A=`
      <div class="lv-pop-search-bar">
        ${j}
        <input type="text" class="lv-pop-search-input" placeholder="搜索全家桶 (习惯 / 切片 / 闪卡 / 人脉 · 按 / 聚焦)..." aria-label="全生态穿透搜索" autocomplete="off" />
        <button type="button" class="lv-pop-search-clear" aria-label="清空搜索" title="清空搜索">✕</button>
        <span class="lv-pop-kbd">/</span>
      </div>
      <div class="lv-pop-search-history" aria-label="最近搜索"></div>
    `,Q=Xe(),oe=!!Q?.getItem(lt)?.trim(),fe=!!Q?.getItem(it)?.trim(),ue=`
      <div class="lv-pop-quick-wrap">
        <div class="lv-pop-quick-strip" role="toolbar" aria-label="极速工作台快捷操作">
          <button type="button" class="lv-pop-quick-pill lv-quick-note-btn" title="一键记事：快速输入并追加至今日日记或当前文档 (快捷键 N)" aria-keyshortcuts="N">
            <span class="lv-quick-pill-left"><span class="lv-quick-pill-icon">⚡</span><span class="lv-quick-pill-text">一键记事</span>${oe?'<span style="width:5px;height:5px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;" title="有未保存草稿"></span>':""}</span><span class="lv-quick-pill-key">N</span>
          </button>
          <button type="button" class="lv-pop-quick-pill lv-quick-lifelog-btn" title="叶归 LifeLog：带时间戳与分类流写入日记 (快捷键 L)" aria-keyshortcuts="L">
            <span class="lv-quick-pill-left"><span class="lv-quick-pill-icon">📒</span><span class="lv-quick-pill-text">LifeLog</span>${fe?'<span style="width:5px;height:5px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;" title="有未保存草稿"></span>':""}</span><span class="lv-quick-pill-key">L</span>
          </button>
          <button type="button" class="lv-pop-quick-pill lv-quick-clip-btn" title="剪贴入库：文本带时间戳入库 · 图片自动存入 assets · 长内容预览确认 (快捷键 V)" aria-keyshortcuts="V">
            <span class="lv-quick-pill-left"><span class="lv-quick-pill-icon">📋</span><span class="lv-quick-pill-text">剪贴入库</span></span><span class="lv-quick-pill-key">V</span>
          </button>
          <button type="button" class="lv-pop-quick-pill lv-quick-diary-bottom-btn" title="直达日记底部：打开今日日记并滚动至末行自动定位光标 (快捷键 B)" aria-keyshortcuts="B">
            <span class="lv-quick-pill-left"><span class="lv-quick-pill-icon">⬇️</span><span class="lv-quick-pill-text">日记底部</span></span><span class="lv-quick-pill-key">B</span>
          </button>
          <button type="button" class="lv-pop-quick-pill lv-quick-task-mgr-btn" title="任务管理器：进入 Task Horizon 跨文档看板 (快捷键 T)" aria-keyshortcuts="T">
            <span class="lv-quick-pill-left"><span class="lv-quick-pill-icon">📋</span><span class="lv-quick-pill-text">任务管理</span></span><span class="lv-quick-pill-key">T</span>
          </button>
          <button type="button" class="lv-pop-quick-pill lv-quick-new-task-btn" title="新建任务：打开任务管理器快速新建任务窗口 (快捷键 K)" aria-keyshortcuts="K">
            <span class="lv-quick-pill-left"><span class="lv-quick-pill-icon">➕</span><span class="lv-quick-pill-text">新建任务</span></span><span class="lv-quick-pill-key">K</span>
          </button>
          <button type="button" class="lv-pop-quick-pill lv-quick-random-walk-btn" title="随机漫步：穿透知识库随机抽取并打开历史笔记 (快捷键 W)" aria-keyshortcuts="W">
            <span class="lv-quick-pill-left"><span class="lv-quick-pill-icon">🎲</span><span class="lv-quick-pill-text">随机漫步</span></span><span class="lv-quick-pill-key">W</span>
          </button>
          <button type="button" class="lv-pop-quick-pill lv-quick-reload-btn" title="重新加载页面：刷新思源界面以应用最新插件、样式或代码片段 (快捷键 R，等效 Ctrl+R)" aria-keyshortcuts="R">
            <span class="lv-quick-pill-left"><span class="lv-quick-pill-icon">🔄</span><span class="lv-quick-pill-text">重新加载</span></span><span class="lv-quick-pill-key">R</span>
          </button>
        </div>
      </div>
    `,W=n?.todaySummary??vn(t),se=Co(W),Z=n?.allItems?n.allItems.length:t.length,de=t.length===0?Z>0?`<div class="lv-pop-empty" style="grid-column:1/-1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px 16px;text-align:center;color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;"><div>已隐藏全部 ${Z} 个已入驻插件</div><button type="button" class="lv-pop-restore-hidden-btn" style="background:var(--lv-lp-accent,#2563eb);color:#fff;border:none;border-radius:999px;padding:6px 16px;font-size:12px;font-weight:600;cursor:pointer;">恢复显示全部隐藏插件</button></div>`:'<div class="lv-pop-empty" style="grid-column:1/-1;padding:24px 16px;text-align:center;color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;">尚未有插件入驻罗盘</div>':"",f="";o==="list"?(f='<div class="lv-pop-list" style="display:flex;flex-direction:column;gap:5px;padding:8px 12px;flex:1 1 auto;min-height:0;overflow-y:auto;max-height:440px;">',de&&(f+=de),t.forEach((s,M)=>{let B=M+1,k=s.state==="pinned",L=M===r,O=k?"已置顶在顶栏 (点击收敛回罗盘)":"置顶到顶栏独立显示",ee=s.badgeType?`lv-badge-${s.badgeType}`:"lv-badge-primary",h=v(s.name),u=v(s.fullName||s.name),w=s.fullName&&!s.fullName.includes("<")&&!s.name.startsWith("小驴")?u:h,x=v(s.desc||s.fullName||""),C=v(String(s.badge??"")),_=v(s.id),G=tt(s.id,s.color),ce=s.badge?`<span class="lv-pop-badge ${v(ee)}" style="margin-top:0;">${C}</span>`:"",te=bo(s,17);f+=`
              <div class="lv-pop-tile lv-pop-list-item ${L?"lv-pop-tile-focused":""}" style="--tile-brand:${G};" data-idx="${M}" data-id="${_}" data-fullname="${u}">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
                  <div class="lv-pop-icon-wrap" style="width:32px;height:32px;border-radius:9px;margin-bottom:0;color:${G};">
                    ${te}
                  </div>
                  <span style="font-weight:650;font-size:13.5px;color:var(--lv-lp-text,#0f172a);white-space:nowrap;">${w}</span>
                  ${w!==h?`<span style="display:none;">${h}</span>`:""}
                  <span style="font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${x}</span>
                </div>
                <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                  ${ce}
                  <span style="font-size:10px;font-weight:700;font-family:monospace;padding:1px 5px;border-radius:4px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));color:var(--lv-lp-text-sub,#64748b);">${B}</span>
                  <button type="button" class="lv-pop-pin-btn" data-pin-id="${_}" title="${O}" style="display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;cursor:pointer;color:${k?"var(--lv-lp-accent,#2563eb)":"var(--lv-lp-text-sub,#64748b)"};opacity:${k?"1":"0.35"};padding:3px;border-radius:4px;">${P}</button>
                </div>
              </div>
            `}),f+="</div>"):(f=`<div class="lv-pop-grid" style="display:grid;grid-template-columns:${t.length>=3?"repeat(3, minmax(0, 1fr))":"repeat(2, minmax(0, 1fr))"};gap:8px;padding:8px 14px 10px;flex:1 1 auto;min-height:0;overflow-y:auto;">`,de&&(f+=de),t.forEach((M,B)=>{let k=B+1,L=M.state==="pinned",O=B===r,ee=d[0]===M.id&&t.length>1,h=L?"已置顶在顶栏 (点击收敛回罗盘)":"置顶到顶栏独立显示",u=M.badgeType?`lv-badge-${M.badgeType}`:"lv-badge-primary",w=M.badgeType||"primary",x=v(M.name),C=v(M.fullName||M.name),_=M.fullName&&!M.fullName.includes("<")&&!M.name.startsWith("小驴")?C:x,G=v(M.desc||M.fullName||""),ce=v(String(M.badge??"")),te=v(M.id),ye=tt(M.id,M.color),V=M.badge?`<span class="lv-pop-badge ${v(u)}">${ce}</span>`:"",xe=M.badge?`<span class="lv-pop-status-dot ${v(w)}" title="${ce}"></span>`:"",Ie=ee?'<span style="font-size:9px;font-weight:700;padding:0.5px 4.5px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);line-height:1.4;">最近</span>':"",He=bo(M,19);f+=`
              <div class="lv-pop-tile ${O?"lv-pop-tile-focused":""}" style="--tile-brand:${ye};" data-idx="${B}" data-id="${te}" data-fullname="${C}">
                <span class="lv-pop-key" style="position:absolute;top:6px;left:6px;font-size:9.5px;font-weight:700;font-family:monospace;padding:0 4.5px;border-radius:5px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));color:var(--lv-lp-text-sub,#64748b);line-height:1.55;">${k}</span>
                <button type="button" class="lv-pop-pin-btn" data-pin-id="${te}" title="${h}" style="position:absolute;top:5px;right:5px;display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;cursor:pointer;color:${L?"var(--lv-lp-accent,#2563eb)":"var(--lv-lp-text-sub,#64748b)"};opacity:${L?"1":"0.28"};padding:3px;border-radius:4px;">${P}</button>
                <div class="lv-pop-icon-wrap" style="color:${ye};">
                  ${He}
                  ${xe}
                </div>
                <div style="display:flex;align-items:center;justify-content:center;gap:4px;width:100%;min-width:0;">
                  <span class="lv-pop-title" style="font-weight:650;font-size:13.5px;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${_}</span>
                  ${_!==x?`<span style="display:none;">${x}</span>`:""}
                  ${Ie}
                </div>
                <span class="lv-pop-desc" style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);margin-top:2.5px;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${G}</span>
                ${V}
              </div>
            `}),f+="</div>");let K='<div class="lv-pop-omni-results" style="display:none;flex-direction:column;gap:6px;padding:10px 14px;max-height:310px;overflow-y:auto;"></div>',ve=t[r]||t[0],be=`
      <div class="lv-pop-actions-drawer">
        ${Mo(ve,a)}
      </div>
    `,H=0;try{H=ln.getTodayRecords().length}catch{}let U=`
      <div class="lv-pop-footer" style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:7px 12px;border-top:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));background:var(--lv-lp-card-bg,#ffffff);flex-shrink:0;font-size:11px;color:var(--lv-lp-text-sub,#64748b);">
        <div style="display:flex;align-items:center;gap:4px;white-space:nowrap;flex-shrink:0;" title="${t.length} 插件协同 · 今日活动 ${H} 项 · P 键置顶">
          <span class="lv-pop-pulse-dot"></span>
          <span>${t.length}协同 · 活动<strong style="color:var(--lv-lp-text,#0f172a);">${H}</strong>项</span>
        </div>
        <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
          <button type="button" class="lv-pop-sub-btn lv-pop-store-btn" title="打开全能块助手资产库，分类装配块级能力与快捷栏">📦 块助手</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-diary-btn" title="将今日全生态活动汇总写入日记或复制">📝 回顾</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-backup-btn" title="一键导出小驴全家桶联合灾备包">💾 备份</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-restore-btn" title="从备份文件恢复小驴全家桶数据（会覆盖当前数据）">♻ 恢复</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-dedup-btn" title="全生态同步对账与多端重复内容治理 (快捷键 D)">🧹 对账</button>
        </div>
      </div>
      <div class="lv-pop-community-bar" style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:5px 12px 7px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));background:color-mix(in srgb, var(--lv-lp-card-bg,#ffffff) 88%, var(--lv-lp-accent-soft,rgba(37,99,235,0.06)));border-radius:0 0 18px 18px;flex-shrink:0;font-size:11px;color:var(--lv-lp-text-sub,#64748b);">
        <div style="display:flex;align-items:center;gap:5px;white-space:nowrap;flex-shrink:0;">
          <span style="font-size:12px;">💬</span>
          <span>QQ 群 <strong style="color:var(--lv-lp-text,#0f172a);font-family:var(--lv-font-mono,monospace);font-weight:700;">${Ze}</strong></span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <button type="button" class="lv-pop-sub-btn lv-pop-sponsor-btn" style="background:rgba(234, 179, 8, 0.12);color:#b45309;border:1px solid rgba(234, 179, 8, 0.35);border-radius:999px;padding:2px 10px;font-size:11px;font-weight:600;display:inline-flex;align-items:center;gap:3px;cursor:pointer;transition:transform 0.12s ease, background 0.15s ease;" title="为小驴投喂 Token 算力，支持生态持续进化">
            <span>⚡ 投喂 Token</span>
          </button>
          <button type="button" class="lv-pop-sub-btn lv-pop-join-qq-btn" style="background:var(--lv-lp-accent,#2563eb);color:#ffffff;border:none;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:600;display:inline-flex;align-items:center;gap:4px;cursor:pointer;transition:transform 0.12s ease, background 0.15s ease;" title="点击一键唤起 QQ 客户端申请加群，并自动复制群号 ${Ze} 到剪贴板">
            <span>🚀 一键加群</span>
          </button>
        </div>
      </div>
    `,F=l?$:c?b:ue+A+se+K+f+be;return g+F+U}function za(t,e,n=!1,o=!1,r="all"){if(typeof I>"u")return;let l=()=>Ao(t,e,n,o,r);try{l()}catch(c){console.error("[LvLaunchpad] 弹射坞打开异常，尝试自愈重试:",c),Te(!0);try{l()}catch(i){console.error("[LvLaunchpad] 弹射坞自愈重试仍失败:",i);try{N.capsule({source:"罗盘",message:"罗盘弹射坞打开异常，请按 Ctrl+Shift+I 查看控制台 [LvLaunchpad] 日志",duration:4e3,level:"error",archive:!1})}catch{}}}}function Ao(t,e,n=!1,o=!1,r="all"){if(typeof I>"u")return;Te(!0),go();let l=t||I.getElementById(Jo),c=Ne().getItems(),i=c.filter(s=>s.state!=="hidden");if(i.length===0&&c.length===0)return;vo(!0),ea();let a=I.createElement("div");a.id=Xo,a.className="lv-desktop-launchpad-popover b3-typography",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","false"),a.setAttribute("aria-label","小驴罗盘全家桶弹射坞"),"tabIndex"in a&&(a.tabIndex=-1);let d=Et(),p=()=>{if(d.lvPopoverPressDepth>0&&d.lvPopoverPressDepth--,d.lvPopoverPressDepth===0&&d.lvPopoverDeferredSwap){let s=d.lvPopoverDeferredSwap;d.lvPopoverDeferredSwap=null;try{s()}catch{}}};a.addEventListener("pointerdown",()=>{d.lvPopoverPressDepth++;let s=!1,M=()=>{if(s)return;s=!0,typeof q<"u"&&typeof q.removeEventListener=="function"&&(q.removeEventListener("pointerup",M,!0),q.removeEventListener("pointercancel",M,!0)),a.removeEventListener("pointerup",M,!0),a.removeEventListener("pointercancel",M,!0);let k=d.lvPopoverPressCleanups.indexOf(B);k>=0&&d.lvPopoverPressCleanups.splice(k,1),p()},B=()=>{s=!0,typeof q<"u"&&typeof q.removeEventListener=="function"&&(q.removeEventListener("pointerup",M,!0),q.removeEventListener("pointercancel",M,!0)),a.removeEventListener("pointerup",M,!0),a.removeEventListener("pointercancel",M,!0)};d.lvPopoverPressCleanups.push(B),a.addEventListener("pointerup",M,{once:!0,capture:!0}),a.addEventListener("pointercancel",M,{once:!0,capture:!0}),typeof q<"u"&&typeof q.addEventListener=="function"&&(q.addEventListener("pointerup",M,{once:!0,capture:!0}),q.addEventListener("pointercancel",M,{once:!0,capture:!0}))},!0);let y=i.length>=3?520:440,m=()=>{if(!(!a||!a.style))try{let s=typeof q<"u"&&typeof q.innerWidth=="number"&&q.innerWidth>0?q.innerWidth:1200,M=typeof q<"u"&&typeof q.innerHeight=="number"&&q.innerHeight>0?q.innerHeight:800,B=Math.min(y,Math.max(280,s-24));if(a.style.width=`${B}px`,a.style.position="fixed",l&&typeof l.getBoundingClientRect=="function"){let k=l.getBoundingClientRect();if(k&&typeof k.bottom=="number"&&k.bottom>0){a.style.top=`${Math.round(k.bottom+6)}px`;let L=Math.max(12,s-B-12),O=Math.round(s-(k.right||0)-8),ee=Math.max(12,Math.min(O,L));a.style.right=`${ee}px`;let h=Math.max(180,Math.min(M-k.bottom-16,M-24));a.style.maxHeight=`${h}px`}else a.style.top="42px",a.style.right="16px",a.style.maxHeight=`${Math.max(180,M-58)}px`}else a.style.top="42px",a.style.right="16px",a.style.maxHeight=`${Math.max(180,M-58)}px`;try{let k=typeof q<"u"&&q.siyuan?.zIndex;a.style.zIndex=String(typeof k=="number"?Math.max(300,k+20):300)}catch{a.style.zIndex="300"}}catch{}};m(),a.style&&(a.style.display="flex",a.style.flexDirection="column",a.style.borderRadius="18px",a.style.overflow="hidden");let S=ta(),E=oa(),T=n,P=o,j=r,D=Math.max(0,Math.min(e??0,Math.max(0,i.length-1))),g=!1,$=[],b=0,A=0,Q=null,oe=!1,fe=null,ie=[];i.forEach(s=>{if(typeof s.badgeProvider=="function")try{let M=s.badgeProvider();M instanceof Promise?ie.push({item:s,promise:M}):M&&typeof M=="string"?s.badge=M:s.badge=void 0}catch{}});let Y=i.length>0&&i.every(s=>s.state==="pinned"),ue=(s="✓ 已保存")=>{if(typeof a.querySelector!="function")return;let M=a.querySelector(".lv-pop-save-toast");if(M){if(M.textContent=s,M.classList?.add?.("visible"),fe!==null)try{Oe(fe)}catch{}fe=Number((typeof q<"u"?q.setTimeout:Pe)(()=>{fe=null;try{M.classList?.remove?.("visible")}catch{}},1600))}},W=()=>{if(!T||typeof a.querySelector!="function")return;let s=a.querySelector(".lv-pop-notebook-select");if(!s)return;let M=s.getAttribute("data-selected-nb")||"";at().then(B=>{if(!s.isConnected||!B.length)return;let k='<option value="">✨ 自动识别默认日记本</option>'+B.map(L=>`<option value="${v(L.id)}" ${L.id===M?"selected":""}>📔 ${v(L.name)}</option>`).join("");s.innerHTML=k}).catch(()=>{})},se=()=>{let s=typeof q<"u"&&q.loadAiRouterConfig||null,M=typeof q<"u"&&q.saveAiRouterConfig||null,B=typeof q<"u"&&q.saveTier2SecretToHost||null;if(typeof s=="function"&&typeof M=="function"){let k=s(),L=a.querySelector(".lv-ai-pref-provider-select")?.value||"auto",O=a.querySelector(".lv-ai-custom-url-input")?.value.trim()||void 0,ee=a.querySelector(".lv-ai-custom-key-input"),h=ee?.value.trim()||"",u=a.querySelector(".lv-ai-custom-model-input")?.value.trim()||void 0,w=a.querySelector(".lv-ai-ollama-url-input")?.value.trim()||void 0,x=!!a.querySelector(".lv-ai-public-free-toggle")?.checked;h&&(typeof B=="function"?Promise.resolve(B(h)):Kn(h)).then(G=>{if(G?.ok){try{if(typeof We<"u"){let te=We.getItem("lv_ai_router_config_v1");if(te){let ye=JSON.parse(te);ye?.userCustom&&"apiKey"in ye.userCustom&&(delete ye.userCustom.apiKey,ye.userCustom.hasSecret=!0,We.setItem("lv_ai_router_config_v1",JSON.stringify(ye)))}}}catch{}let ce=s();ce?.userCustom&&delete ce.userCustom.apiKey,ce.userCustom={...ce.userCustom||{},hasSecret:!0,secretSlot:"lv_ai_secret_tier2_apikey"},M(ce),ee&&(ee.value="",ee.placeholder="•••••••• (已安全存入思源密钥库，留空保持不变)",ee.setAttribute("data-has-secret","true"))}}).catch(()=>{});let C=!!(typeof q<"u"&&q.hasTier2SecretConfigured?.());k.preferredProvider=L==="auto"?void 0:L,k.userCustom={...k.userCustom||{},baseUrl:O,model:u,hasSecret:C,secretSlot:"lv_ai_secret_tier2_apikey"},delete k.userCustom.apiKey,k.ollama={...k.ollama||{},baseUrl:w||"http://127.0.0.1:11434"},k.publicFree={...k.publicFree||{},enabled:x},M(k),ue("✓ AI 调度配置已更新")}},Z=()=>{!T||typeof a.querySelector!="function"||Xn(a,se,ue)},de=()=>{if(typeof a.querySelector=="function")try{let s=a.querySelector(".lv-pop-today-ticker");if(s&&s.parentNode){let M=I.createElement("div");M.innerHTML=Co(vn(i));let B=M.firstElementChild;B&&Qn(()=>{try{s.isConnected&&B.isConnected===!1&&s.parentNode&&s.parentNode.replaceChild(B,s)}catch{}})}}catch{}},f=()=>{if(typeof a.querySelector=="function")try{let s=a.querySelector(".lv-pop-actions-drawer");s&&(s.innerHTML=Mo(i[D],E))}catch{}},K=()=>{if(typeof a.querySelectorAll=="function")try{a.querySelectorAll(".lv-pop-tile").forEach((M,B)=>{if(B===D){if(M.classList&&typeof M.classList.add=="function"&&M.classList.add("lv-pop-tile-focused"),typeof M.scrollIntoView=="function")try{M.scrollIntoView({block:"nearest"})}catch{}}else M.classList&&typeof M.classList.remove=="function"&&M.classList.remove("lv-pop-tile-focused")}),f()}catch{}},ve=()=>{let s=typeof a.querySelector=="function"?a.querySelector(".lv-pop-actions-drawer"):null;s?.addEventListener("mouseenter",()=>{oe=!0}),s?.addEventListener("mouseleave",()=>{oe=!1})},be=()=>{if(typeof a.querySelector!="function")return;let s=a.querySelector(".lv-pop-search-input"),M=a.querySelector(".lv-pop-search-clear"),B=a.querySelector(".lv-pop-search-bar .lv-pop-kbd"),k=a.querySelector(".lv-pop-search-history"),L=a.querySelector(".lv-pop-omni-results"),O=a.querySelector(".lv-pop-grid, .lv-pop-list");if(!s||!L)return;let ee=()=>{if(!k)return;let h=eo();if(!h.length||s.value.trim()){k.classList?.remove?.("visible"),k.innerHTML="";return}k.innerHTML='<span class="lv-pop-strip-label">最近:</span>'+h.slice(0,5).map(u=>`<button type="button" class="lv-pop-strip-chip lv-pop-hist-chip" data-kw="${v(u)}">${v(u)}</button>`).join(""),k.classList?.add?.("visible")};s.addEventListener("focus",()=>{s.value.trim()||ee()}),s.addEventListener("blur",()=>{(typeof q<"u"?q.setTimeout:Pe)(()=>{try{k?.classList?.remove?.("visible")}catch{}},160)}),M?.addEventListener("click",h=>{h.stopPropagation(),s.value="",s.dispatchEvent(new Re("input")),s.focus()}),k?.addEventListener("click",h=>{let u=h.target?.closest(".lv-pop-hist-chip");if(!u)return;h.stopPropagation();let w=u.getAttribute("data-kw")||"";w&&(s.value=w,s.dispatchEvent(new Re("input")),s.focus())}),s.addEventListener("input",()=>{let h=s.value.trim().toLowerCase(),u=++A;if(Q!==null){try{Oe(Q)}catch{}Q=null}if(M&&M.classList?.toggle?.("visible",!!h),B&&(B.textContent=h?"↵":"/"),!h){g=!1,$=[],L.style.display="none",O&&(O.style.display=S==="list"?"flex":"grid"),f(),I.activeElement===s&&ee();return}k?.classList?.remove?.("visible"),g=!0,O&&(O.style.display="none"),L.style.display="flex";let w=i.filter(_=>_.name.toLowerCase().includes(h)||_.fullName&&_.fullName.toLowerCase().includes(h)||_.desc&&_.desc.toLowerCase().includes(h)),x=[];i.forEach(_=>{(_.actions||[]).forEach(G=>{G.toLowerCase().includes(h)&&x.push({plugin:_,action:G})})});let C=(_,G)=>{if(u!==A||typeof a.isConnected=="boolean"&&!a.isConnected)return;$=[];let ce="";if(/^(查重|对账|冲突|排重|dup|dedup)/i.test(h.trim())){let V=$.length;$.push({label:"全思源文档查重与对账治理",onSelect:()=>{pn(h),Te(),wt()}}),ce+=`
                      <button type="button" class="lv-pop-hit-item ${V===b?"focused":""}" data-omni-idx="${V}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:rgba(239,68,68,0.12);color:var(--b3-theme-error,#ef4444);flex-shrink:0;">🧹 治理</span>
                          <span style="font-size:12.5px;font-weight:700;color:var(--lv-lp-accent,#2563eb);white-space:nowrap;">全思源文档查重与对账治理工作室</span>
                          <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">同名文档 · 段落去重 · 同步冲突与日记排重</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">打开 ➔</span>
                      </button>
                    `}if(w.forEach(V=>{let xe=$.length,Ie=tt(V.id,V.color);$.push({label:V.fullName||V.name,onSelect:()=>{Ye(V.id),Te();try{V.onClick()}catch{}}}),ce+=`
                      <button type="button" class="lv-pop-hit-item ${xe===b?"focused":""}" data-omni-idx="${xe}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:${Ie};flex-shrink:0;">插件</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);white-space:nowrap;">${v(V.fullName||V.name)}</span>
                          <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${v(V.desc||"")}</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">启动 ➔</span>
                      </button>
                    `}),x.slice(0,5).forEach(({plugin:V,action:xe})=>{let Ie=$.length;$.push({label:xe,onSelect:()=>{Ye(V.id),Te();try{Ne().executeAction(V.id,xe)}catch{}}}),ce+=`
                      <button type="button" class="lv-pop-hit-item ${Ie===b?"focused":""}" data-omni-idx="${Ie}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.14);color:var(--b3-theme-success,#059669);flex-shrink:0;">⚡ ${v(V.name)}</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,var(--b3-theme-on-background,#0f172a));overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${v(xe)}</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">执行 ➔</span>
                      </button>
                    `}),_.slice(0,12).forEach(V=>{let xe=$.length;$.push({label:V.title,onSelect:()=>{pn(h),Te(),ko(V)}}),ce+=`
                      <button type="button" class="lv-pop-hit-item ${xe===b?"focused":""}" data-omni-idx="${xe}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;overflow:hidden;">
                          <span style="font-size:10px;font-weight:600;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">${v(V.source||V.badge||"小驴")}</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${v(V.title)}</span>
                          ${V.snippet?`<span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${v(V.snippet)}</span>`:""}
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">直达 ➔</span>
                      </button>
                    `}),b>=$.length&&(b=Math.max(0,$.length-1)),!G.done)ce+=`<div style="text-align:center;padding:6px 12px;font-size:11px;color:var(--lv-lp-text-sub,#64748b);">🔍 正在流式检索全生态知识库 (${G.pending} 项进行中)…</div>`;else if($.length===0){let V=s.value.trim();ce=`
                      <div style="text-align:center;padding:22px 16px 12px;font-size:12px;color:var(--lv-lp-text-sub,#64748b);">
                        未在小驴全家桶中穿透检索到与 “<strong style="color:var(--lv-lp-text,#0f172a);">${v(V)}</strong>” 相关的条目
                      </div>
                      <div class="lv-pop-empty-actions" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:0 14px 18px;">
                        <button type="button" class="lv-pop-sub-btn lv-omni-empty-note-btn" data-search-kw="${v(V)}" style="padding:5px 12px;font-size:11.5px;font-weight:600;">⚡ 以此内容一键记事</button>
                        <button type="button" class="lv-pop-sub-btn lv-omni-empty-task-btn" data-search-kw="${v(V)}" style="padding:5px 12px;font-size:11.5px;font-weight:600;">✅ 以此标题新建待办</button>
                      </div>
                    `}L.innerHTML=ce;let ye=a.querySelector(".lv-pop-actions-title");ye&&(ye.textContent=G.done?`🔍 全生态万物穿透检索 · 命中 ${$.length} 条 (↑↓ 选择 · ↵ 直达)`:`🔍 正在流式检索… 已命中 ${$.length} 条`)};b=0,C([],{done:!1,pending:1,total:1}),Q=Number((typeof q<"u"?q.setTimeout:Pe)(()=>{Q=null,u===A&&(typeof a.isConnected=="boolean"&&!a.isConnected||po.searchStream(h,(_,G)=>{C(_,G)}).catch(()=>{}))},85))})},H=s=>{let M=[];if(s?.preserveScroll&&typeof a.querySelector=="function")for(let B of[".lv-pop-grid",".lv-pop-list",".lv-pop-pref-drawer",".lv-pop-inbox-drawer"]){let k=a.querySelector(B);k&&k.scrollTop>0&&M.push({sel:B,top:k.scrollTop})}if(s?.refreshItems){let B=new Map(i.map(k=>[k.id,k.badge]));c=Ne().getItems(),i=c.filter(k=>k.state!=="hidden"),i.forEach(k=>{let L=B.get(k.id);L&&!k.badge&&(k.badge=L)}),Y=i.length>0&&i.every(k=>k.state==="pinned"),D=Math.max(0,Math.min(D,Math.max(0,i.length-1)))}if(g=!1,$=[],oe=!1,a.classList?.add?.("lv-popover-settled"),Qn(()=>{a.innerHTML=Sn(i,Y,{view:S,focusedIndex:D,showPrefDrawer:T,showInboxDrawer:P,inboxFilter:j,actionLimit:E,allItems:c})}),K(),be(),ve(),W(),Z(),M.length&&typeof a.querySelector=="function")for(let{sel:B,top:k}of M){let L=a.querySelector(B);L&&(L.scrollTop=k)}};if(a.innerHTML=Sn(i,Y,{view:S,focusedIndex:D,showPrefDrawer:T,showInboxDrawer:P,inboxFilter:j,actionLimit:E,allItems:c}),K(),be(),ve(),W(),Z(),ie.forEach(({item:s,promise:M})=>{M.then(B=>{if(B&&typeof B=="string"){if(s.badge=B,typeof a.querySelector=="function"){let k=a.querySelector(`[data-id="${s.id}"]`);if(k){let L=k.querySelector(".lv-pop-badge");L||(L=I.createElement("span"),L.className=`lv-pop-badge ${s.badgeType?`lv-badge-${s.badgeType}`:"lv-badge-primary"}`,k.appendChild(L)),L.textContent=B}de()}Ge()}else!B&&s.badge&&(s.badge=void 0,typeof a.querySelector=="function"&&(a.querySelector(`[data-id="${s.id}"]`)?.querySelector(".lv-pop-badge")?.remove(),de()),Ge())}).catch(()=>{})}),typeof a.addEventListener=="function"){a.addEventListener("change",k=>{let L=k.target;if(!L||typeof L.closest!="function")return;let O=L.closest(".lv-pop-state-select");if(O){let te=O.getAttribute("data-state-id"),ye=O.value;te&&(ye==="pinned"||ye==="docked"||ye==="hidden")&&(Ne().setPluginState(te,ye),dt(),H({preserveScroll:!0,refreshItems:!0}),ue("✓ 图标状态已更新"));return}let ee=L.closest(".lv-pop-rule-toggle");if(ee){let te=ee.getAttribute("data-rule-id");te&&(Kt.toggleRule(te,!!ee.checked),ue(ee.checked?"✓ 规则已启用":"✓ 规则已停用"));return}let h=L.closest(".lv-pop-mobile-mode-select");if(h){let te=h.value;(te==="both"||te==="ball"||te==="topbar"||te==="none")&&(dn(te),ue("✓ 入口形态已保存"));return}let u=L.closest(".lv-pop-lifelog-cats-input");if(u){let te=u.value.split(/[,，]/).map(ye=>ye.trim()).filter(Boolean);te.length>0&&(ze({lifeLogCategories:te}),ue("✓ 分类已保存"));return}let w=L.closest(".lv-pop-notebook-select");if(w){let te=w.value.trim();ze({lifeLogNotebookId:te||void 0,diaryNotebookId:te||void 0,quickNoteNotebookId:te||void 0}),te&&at().then(ye=>{let V=ye.find(Ie=>Ie.id===te),xe=w.selectedOptions?.[0];V&&xe&&(xe.textContent=`📔 ${V.name}`)}).catch(()=>{}),ue("✓ 日记本已保存");return}let x=L.closest(".lv-ai-pref-provider-select"),C=L.closest(".lv-ai-custom-url-input"),_=L.closest(".lv-ai-custom-key-input"),G=L.closest(".lv-ai-custom-model-input"),ce=L.closest(".lv-ai-ollama-url-input");if(x||C||_||G||ce){se();return}}),a.addEventListener("click",k=>{let L=k.target;if(!L||typeof L.closest!="function")return;if(L.closest(".lv-pop-restore-hidden-btn")){k.stopPropagation(),Vn(),H({preserveScroll:!1,refreshItems:!0}),ue("✓ 已恢复显示全部隐藏插件");return}let ee=L.closest(".lv-pop-order-up-btn");if(ee){k.stopPropagation();let J=ee.getAttribute("data-order-id");J&&Ne().movePluginOrder?.(J,"up")&&(H({preserveScroll:!0,refreshItems:!0}),ue("✓ 磁贴已上移"));return}let h=L.closest(".lv-pop-order-down-btn");if(h){k.stopPropagation();let J=h.getAttribute("data-order-id");J&&Ne().movePluginOrder?.(J,"down")&&(H({preserveScroll:!0,refreshItems:!0}),ue("✓ 磁贴已下移"));return}if(L.closest(".lv-pop-reset-order-btn")){k.stopPropagation(),Ne().resetPluginOrder?.(),H({preserveScroll:!0,refreshItems:!0}),ue("✓ 已恢复默认顺序");return}if(L.closest(".lv-test-ai-btn")){k.stopPropagation();let J=a.querySelector(".lv-ai-test-badge");J&&(J.textContent="⏳ 测速中...",J.style.color="var(--lv-lp-accent,#2563eb)");let he=q.getSharedAiRouter?q.getSharedAiRouter():null;if(!he){J&&(J.textContent="未检测到调度中枢",J.style.color="#ef4444");return}he.chat({messages:[{role:"user",content:"ping"}],taskType:"chat",timeoutMs:6e3}).then(we=>{if(J)if(we.ok){let Ke=we.provider==="siyuan"?"思源智能体":we.provider==="user_custom"?"自定义Key":we.provider==="ollama"?"本地Ollama":we.provider==="public_free"?"免费公用池":"离线规则";J.textContent=`✓ ${Ke} (${we.latencyMs}ms)`,J.style.color="#10b981"}else J.textContent=`✗ 测试失败: ${we.error||"超时"}`,J.style.color="#ef4444"}).catch(we=>{J&&(J.textContent=`✗ 异常: ${we?.message||String(we)}`,J.style.color="#ef4444")});return}if(L.closest(".lv-quick-note-btn")){k.stopPropagation(),Je();return}if(L.closest(".lv-quick-lifelog-btn")){k.stopPropagation(),Nt();return}let _=L.closest(".lv-quick-clip-btn");if(_){k.stopPropagation(),_.setAttribute("data-busy","true"),en().finally(()=>{try{_.removeAttribute("data-busy")}catch{}});return}let G=L.closest(".lv-quick-diary-bottom-btn");if(G){k.stopPropagation(),G.setAttribute("data-busy","true"),nt().finally(()=>{try{G.removeAttribute("data-busy")}catch{}});return}if(L.closest(".lv-quick-task-mgr-btn")){k.stopPropagation(),Zt();return}let te=L.closest(".lv-quick-new-task-btn");if(te){k.stopPropagation(),te.setAttribute("data-busy","true"),Jt().finally(()=>{try{te.removeAttribute("data-busy")}catch{}});return}let ye=L.closest(".lv-quick-random-walk-btn");if(ye){k.stopPropagation(),ye.setAttribute("data-busy","true"),Ht().finally(()=>{try{ye.removeAttribute("data-busy")}catch{}});return}let V=L.closest(".lv-quick-reload-btn");if(V){k.stopPropagation(),V.setAttribute("data-busy","true"),Cn().finally(()=>{try{V.removeAttribute("data-busy")}catch{}});return}let xe=L.closest(".lv-inbox-filter-btn");if(xe){k.stopPropagation();let J=xe.getAttribute("data-inbox-filter");(J==="all"||J==="unread"||J==="alert"||J==="siyuan")&&(j=J,H({preserveScroll:!0}));return}let Ie=L.closest(".lv-pop-view-tab[data-view]");if(Ie){k.stopPropagation();let J=Ie.getAttribute("data-view")==="list"?"list":"grid";J!==S&&(S=J,na(J),H());return}if(L.closest(".lv-pop-focus-btn")){if(k.stopPropagation(),ft())an(),N.capsule({source:"罗盘",message:"已退出全局专注模式",duration:2e3,archive:!1});else{let J=new ae,he=new ae(J);he.setHours(23,0,0,0),he.getTime()<=J.getTime()&&he.setTime(J.getTime()+2*36e5),on(he.getTime()),N.capsule({source:"罗盘",message:`已开启专注模式至 ${he.toTimeString().slice(0,5)}`,duration:2500,archive:!1})}Ge(),H({preserveScroll:!0});return}if(L.closest(".lv-pop-inbox-btn")){k.stopPropagation(),P=!P,P&&(T=!1),H();return}if(L.closest(".lv-inbox-mark-all-btn")){k.stopPropagation(),N.markAllRead(),Ge(),H({preserveScroll:!0}),N.capsule({source:"通知中心",message:"✓ 已全部标为已读",duration:1600,archive:!1});return}if(L.closest(".lv-inbox-clear-btn")){k.stopPropagation(),N.clearHistory(),Ge(),H(),N.capsule({source:"通知中心",message:"✓ 已清空通知历史",duration:1600,archive:!1});return}let ge=L.closest(".lv-inbox-diag-btn");if(ge){k.stopPropagation();let J=ge.textContent||"🩺 诊断";ge.textContent="…收集",(async()=>{try{let he=await Rt.buildDiagnosticReport(),we=await qt(he);ge.textContent=we?"✓ 已复制":"✗ 复制失败",N.capsule({source:"通知中心",message:we?`🩺 诊断报告已复制，请发 QQ 群 ${Ze} 或邮箱 ${Pt}`:`🩺 报告复制失败，请截图发 QQ 群 ${Ze}`,duration:3e3,archive:!1})}catch(he){ge.textContent="✗ 复制失败",N.capsule({source:"通知中心",message:`🩺 诊断报告生成失败：${he instanceof Error?he.message:"未知错误"}（可截图反馈至 QQ 群 ${Ze}）`,duration:3e3,archive:!1})}finally{Pe(()=>{try{ge.textContent=J}catch{}},1800)}})();return}let De=L.closest(".lv-inbox-copy-btn");if(De){k.stopPropagation();let J=De.getAttribute("data-inbox-id"),he=N.getHistory().find(we=>we.id===J);if(he){let we=`${he.source?`[${he.source}] `:""}${he.title?`${he.title}: `:""}${he.message||""}`.trim();qt(we).then(Ke=>{Ke&&(De.textContent="✓ 已复制",Pe(()=>{try{De.textContent="复制"}catch{}},1200))})}return}let Ee=L.closest(".lv-inbox-action-btn");if(Ee){k.stopPropagation();let J=Ee.getAttribute("data-inbox-id");J&&N.markRead(J);let he=N.getHistory().find(we=>we.id===J);if(he&&he.action?.onClick){Te();try{he.action.onClick()}catch(we){console.warn("[LvNotify] 通知行动执行失败:",we)}}return}let Me=L.closest(".lv-inbox-item.unread");if(Me){k.stopPropagation();let J=Me.getAttribute("data-inbox-id");J&&(N.markRead(J),Ge(),H({preserveScroll:!0}));return}if(L.closest(".lv-pop-pref-btn")){k.stopPropagation(),Te(),Rn();return}let X=L.closest(".lv-pop-unmute-btn");if(X){k.stopPropagation();let J=X.getAttribute("data-unmute-cat");J&&(N.clearCategoryMute(J),N.capsule({source:"免打扰",message:`已恢复「${J}」的正常通知提醒`,duration:2e3,archive:!1}),H({preserveScroll:!0}),ue("✓ 已解除静音"));return}if(L.closest(".lv-pop-actions-limit-btn")){k.stopPropagation(),E=E==="all"?3:"all",aa(E),f();return}let pe=L.closest(".lv-pop-action-row");if(pe){k.stopPropagation();let J=pe.getAttribute("data-action-plugin"),he=pe.getAttribute("data-action-name");if(J&&he){Ye(J),Te();try{Ne().executeAction(J,he)}catch(we){console.warn("[LvLaunchpad] 二级行动失败:",we)}}return}let qe=L.closest(".lv-omni-empty-note-btn");if(qe){k.stopPropagation();let J=qe.getAttribute("data-search-kw")||"";Te(),Je(J);return}let Le=L.closest(".lv-omni-empty-task-btn");if(Le){k.stopPropagation();let J=Le.getAttribute("data-search-kw")||"";Te(),Je("- [ ] "+J);return}let Ce=L.closest(".lv-pop-hit-item");if(Ce){k.stopPropagation();let J=parseInt(Ce.getAttribute("data-omni-idx")||"0",10),he=$[J];he&&he.onSelect();return}let _e=L.closest(".lv-pop-strip-chip:not(.lv-pop-hist-chip), .lv-pop-today-card, .lv-pop-ticker-pill");if(_e){k.stopPropagation();let J=_e.getAttribute("data-recent-id"),he=i.find(we=>we.id===J);if(he){Ye(he.id),Te();try{he.onClick()}catch(we){console.warn("[LvLaunchpad] 快捷启动失败:",we)}}return}let st=L.closest(".lv-pop-diary-btn");if(st){k.stopPropagation(),st.setAttribute("data-busy","true"),mn().finally(()=>{try{st.removeAttribute("data-busy")}catch{}Te()});return}let $t=L.closest(".lv-pop-backup-btn");if($t){k.stopPropagation(),$t.setAttribute("data-busy","true"),N.capsule({source:"罗盘",message:"💾 正在打包小驴全家桶联合备份…",duration:2200,archive:!1}),(async()=>{try{let J=await rn.exportFull(),he=new Blob([JSON.stringify(J,null,2)],{type:"application/json;charset=utf-8"}),we=URL.createObjectURL(he),Ke=I.createElement("a");Ke.href=we,Ke.download=`xiaolv-ecosystem-backup-${ct()}.json`,I.body.appendChild(Ke),Ke.click(),Ke.remove(),Pe(()=>URL.revokeObjectURL(we),1e3);let Bt=J.failed?.length??0;N.capsule({source:"罗盘",message:Bt>0?`已发起部分备份下载：${Object.keys(J.plugins).length} 项成功，${Bt} 项失败；详见备份清单`:"💾 已发起小驴联合备份下载，请核对下载文件",duration:4e3,level:Bt>0?"warn":"success"})}catch{N.card({source:"罗盘",level:"error",message:"备份导出失败，尚未生成可下载文件，请重试",duration:5e3})}finally{try{$t.removeAttribute("data-busy")}catch{}Te()}})();return}if(L.closest(".lv-pop-restore-btn")){k.stopPropagation(),Nn();return}if(L.closest(".lv-pop-store-btn")){k.stopPropagation(),Te(),je.openStoreDialog();return}if(L.closest(".lv-pop-dedup-btn")){k.stopPropagation(),wt();return}if(L.closest(".lv-pop-sponsor-btn")){k.stopPropagation(),_n();return}if(L.closest(".lv-pop-join-qq-btn")){k.stopPropagation(),Wn();return}if(L.closest(".lv-pop-toggle-all-btn")){k.stopPropagation();let J=Y?"docked":"pinned";for(let we of i)Ne().setPluginState(we.id,J);dt(),H({preserveScroll:!0,refreshItems:!0});let he=Math.max(0,(c?.length||0)-i.length);N.capsule({source:"罗盘",message:J==="pinned"?he>0?`📌 已将可见插件平铺至顶栏（${he} 个隐藏插件保持隐藏）`:"📌 已将全部插件平铺至顶栏":"🧭 已将插件收敛回小驴罗盘",duration:1800,archive:!1});return}let _o=L.closest(".lv-pop-pin-btn");if(_o){k.stopPropagation();let J=_o.getAttribute("data-pin-id");if(J){let we=(Yn()[J]||"docked")==="pinned"?"docked":"pinned";Ne().setPluginState(J,we),dt(),H({preserveScroll:!0,refreshItems:!0});let Ke=i.find(Bt=>Bt.id===J);N.capsule({source:"罗盘",message:we==="pinned"?`📌 已置顶「${Ke?.name||J}」到顶栏`:`📥 已将「${Ke?.name||J}」收敛至罗盘`,duration:1600,archive:!1})}return}if(L.closest(".lv-pop-close-btn")){k.stopPropagation(),Te();return}let Oo=L.closest(".lv-pop-tile");if(Oo){let J=Oo.getAttribute("data-idx");if(J!==null){let he=parseInt(J,10),we=i[he];if(we){Ye(we.id),Te();try{we.onClick()}catch(Ke){console.warn("[LvLaunchpad] 启动失败:",Ke)}}}}});let s=null,M=-1,B=()=>{if(s!==null){try{Oe(s)}catch{}s=null}M=-1};a.addEventListener("mousemove",k=>{if(oe){B();return}let L=k.target;if(!L||typeof L.closest!="function")return;if(L.closest(".lv-pop-actions-drawer")){B();return}let O=L.closest(".lv-pop-tile");if(O){let ee=O.getAttribute("data-idx");if(ee!==null){let h=parseInt(ee,10);if(h>=0&&h<i.length&&h!==D){if(M===h&&s!==null)return;B(),M=h;let u=typeof q<"u"&&typeof q.setTimeout=="function"?q.setTimeout.bind(q):Pe;s=Number(u(()=>{s=null,!oe&&a.isConnected&&h!==D&&(D=h,K())},80))}else h===D&&B()}}else B()}),a.addEventListener("mouseleave",B),a.addEventListener("contextmenu",k=>{let O=k.target?.closest?.(".lv-pop-tile");if(O){k.preventDefault(),k.stopPropagation();let ee=O.getAttribute("data-idx");ee!==null&&(D=parseInt(ee,10),K(),oe=!0)}})}let U=Et();if(U.desktopPopoverKeyDownHandler=s=>{if(!s||typeof s.key!="string"||s.isComposing||s.keyCode===229)return;if(s.key==="Escape"){try{s.preventDefault(),s.stopPropagation()}catch{}if(g&&typeof a.querySelector=="function"){let h=a.querySelector(".lv-pop-search-input");if(h&&h.value){h.value="",h.dispatchEvent(new Re("input"));return}}if(T||P){T=!1,P=!1,H();return}Te();return}if(s.key==="Tab"){let h=Array.from(a.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')).filter(x=>x.offsetParent!==null||x===I.activeElement);if(h.length===0)return;try{s.preventDefault(),s.stopPropagation()}catch{}let u=h.indexOf(I.activeElement),w;u===-1?w=0:w=(u+(s.shiftKey?-1:1)+h.length)%h.length,h[w]?.focus();return}if(g){if(s.key==="ArrowDown"){try{s.preventDefault(),s.stopPropagation()}catch{}$.length>0&&(b=(b+1)%$.length,typeof a.querySelectorAll=="function"&&a.querySelectorAll(".lv-pop-hit-item").forEach((h,u)=>{let w=u===b;if(h.classList.toggle("focused",w),w)try{h.scrollIntoView?.({block:"nearest"})}catch{}}));return}if(s.key==="ArrowUp"){try{s.preventDefault(),s.stopPropagation()}catch{}$.length>0&&(b=(b-1+$.length)%$.length,typeof a.querySelectorAll=="function"&&a.querySelectorAll(".lv-pop-hit-item").forEach((h,u)=>{let w=u===b;if(h.classList.toggle("focused",w),w)try{h.scrollIntoView?.({block:"nearest"})}catch{}}));return}if(s.key==="Enter"){try{s.preventDefault(),s.stopPropagation()}catch{}let h=$[b];h&&h.onSelect();return}return}let M=typeof I<"u"?I.activeElement:null,B=M?.tagName?.toUpperCase(),k=!!(M&&(B==="INPUT"||B==="TEXTAREA"||B==="SELECT"||M.isContentEditable)),L=!!(M?.classList?.contains?.("lv-pop-search-input")&&M.value);if(!k&&s.key==="/"&&!T&&!P&&typeof a.querySelector=="function"){let h=a.querySelector(".lv-pop-search-input");if(h){try{s.preventDefault(),s.stopPropagation()}catch{}h.focus();return}}if(T||P)return;let O=S==="list"?1:i.length>=3?3:2;if(s.key==="ArrowDown"){try{s.preventDefault(),s.stopPropagation()}catch{}oe=!1,D+O<i.length?D+=O:D+1<i.length&&(D+=1),K();return}if(s.key==="ArrowUp"){try{s.preventDefault(),s.stopPropagation()}catch{}oe=!1,D-O>=0?D-=O:D-1>=0&&(D-=1),K();return}if(s.key==="ArrowRight"&&!L){try{s.preventDefault(),s.stopPropagation()}catch{}oe=!1,i.length>0&&(D=(D+1)%i.length),K();return}if(s.key==="ArrowLeft"&&!L){try{s.preventDefault(),s.stopPropagation()}catch{}oe=!1,i.length>0&&(D=(D-1+i.length)%i.length),K();return}if((s.key==="Enter"||s.key===" "&&!k)&&!L){try{s.preventDefault(),s.stopPropagation()}catch{}let h=i[D];if(h){Ye(h.id),Te();try{h.onClick()}catch(u){console.warn("[LvLaunchpad] 键盘启动失败:",u)}}return}if(!k&&(s.key==="p"||s.key==="P")){try{s.preventDefault(),s.stopPropagation()}catch{}let h=i[D];if(h){let w=(Yn()[h.id]||"docked")==="pinned"?"docked":"pinned";Ne().setPluginState(h.id,w),dt(),H({preserveScroll:!0,refreshItems:!0})}return}if(!k){if(s.key==="n"||s.key==="N"){try{s.preventDefault(),s.stopPropagation()}catch{}Je();return}if(s.key==="l"||s.key==="L"){try{s.preventDefault(),s.stopPropagation()}catch{}Nt();return}if(s.key==="v"||s.key==="V"){try{s.preventDefault(),s.stopPropagation()}catch{}en();return}if(s.key==="b"||s.key==="B"){try{s.preventDefault(),s.stopPropagation()}catch{}nt();return}if(s.key==="t"||s.key==="T"){try{s.preventDefault(),s.stopPropagation()}catch{}Zt();return}if(s.key==="k"||s.key==="K"){try{s.preventDefault(),s.stopPropagation()}catch{}Jt();return}if(s.key==="w"||s.key==="W"){try{s.preventDefault(),s.stopPropagation()}catch{}Ht();return}if(s.key==="r"||s.key==="R"){try{s.preventDefault(),s.stopPropagation()}catch{}Cn();return}if(s.key==="d"||s.key==="D"){try{s.preventDefault(),s.stopPropagation()}catch{}wt();return}}let ee=parseInt(s.key,10);if(!k&&!isNaN(ee)&&ee>=1&&ee<=i.length){try{s.preventDefault(),s.stopPropagation()}catch{}let h=i[ee-1];if(h){Ye(h.id),Te();try{h.onClick()}catch(u){console.warn("[LvLaunchpad] 键盘瞬发失败:",u)}}return}},typeof q<"u"&&typeof q.addEventListener=="function"&&q.addEventListener("keydown",U.desktopPopoverKeyDownHandler,!0),U.desktopPopoverOutsideClickHandler=s=>{let M=s.target;typeof a.contains=="function"&&!a.contains(M)&&l&&typeof l.contains=="function"&&!l.contains(M)&&Te()},U.desktopPopoverOutsideBindTimer!==null){try{typeof q<"u"?q.clearTimeout(U.desktopPopoverOutsideBindTimer):Oe(U.desktopPopoverOutsideBindTimer)}catch{}U.desktopPopoverOutsideBindTimer=null}let F=typeof q<"u"?q.setTimeout:Pe;if(U.desktopPopoverOutsideBindTimer=Number(F(()=>{U.desktopPopoverOutsideBindTimer=null,!(!U.desktopPopoverOutsideClickHandler||!la())&&typeof q<"u"&&typeof q.addEventListener=="function"&&q.addEventListener("mousedown",U.desktopPopoverOutsideClickHandler,!0)},50)),U.desktopPopoverResizeHandler=m,typeof q<"u"&&typeof q.addEventListener=="function"&&q.addEventListener("resize",U.desktopPopoverResizeHandler),I.body&&typeof I.body.appendChild=="function"){I.body.appendChild(a);try{typeof q<"u"&&q.__LV_SYNC_NOTICE_AVOIDANCE__?.()}catch{}}}function Na(t){if(typeof I>"u")return null;let e=I.createElement("div");e.className="lv-sheet-tile",e.setAttribute("role","button"),e.setAttribute("tabindex","0"),e.setAttribute("aria-label",t.fullName||t.name),e.setAttribute("aria-expanded","false");let n=no(t.svgIcon),o=t.color&&!t.color.startsWith("var(--lv-brand")?t.color:fn[t.id];if(o&&e.style&&typeof e.style.setProperty=="function")try{e.style.setProperty("--tile-brand",o)}catch{}if(n){let m=I.createElement("span");m.className="lv-sheet-tile-icon",o&&(m.style.color=o),m.innerHTML=`<svg aria-hidden="true" style="fill:none!important;stroke:currentColor!important;"><use xlink:href="${n}" href="${n}"></use></svg>`,e.appendChild(m)}else if(fo[t.id]){let m=I.createElement("span");m.className="lv-sheet-tile-icon",o&&(m.style.color=o),m.innerHTML=Wt(t.id,18),e.appendChild(m)}else{let m=I.createElement("span");m.className="lv-sheet-tile-dot",o&&(m.style.background=o),e.appendChild(m)}let r=I.createElement("span");r.className="lv-sheet-tile-name",r.textContent=t.fullName||t.name,e.appendChild(r);let l=I.createElement("span");if(l.className="lv-sheet-tile-desc",l.textContent=t.desc||"",e.appendChild(l),t.badge){let m=I.createElement("span");m.className="lv-sheet-tile-badge",t.badgeType==="success"?m.classList.add("lv-sheet-tile-badge--success"):(t.badgeType==="warn"||t.badgeType==="error")&&m.classList.add("lv-sheet-tile-badge--warn"),m.textContent=t.badge,e.appendChild(m)}let c=!1,i,a=()=>{i!==void 0&&(q.clearTimeout(i),i=void 0)},d=()=>{a(),i=q.setTimeout(()=>{c=!1,i=void 0},1500)};e.addEventListener("click",m=>{if(c){c=!1,a(),m.preventDefault(),m.stopPropagation();return}ne(8),Ye(t.id),$e(),_t();try{t.onClick()}catch(S){console.warn("[LvLaunchpad] 磁贴唤起失败:",S)}}),e.addEventListener("keydown",m=>{let S=m;S.target===e&&(S.key==="Enter"||S.key===" ")&&(S.preventDefault(),e.click())});let p=()=>{ne(14);let m=I.getElementById(ot);if(!m)return;if(e.classList.contains("lv-sheet-tile--expanded")){e.classList.remove("lv-sheet-tile--expanded"),e.setAttribute("aria-expanded","false"),e.querySelectorAll(".lv-sheet-tile-actions").forEach(T=>T.remove());return}let S=Array.isArray(t.actions)?t.actions.filter(T=>typeof T=="string"&&T.trim()!==""):[];if(S.length===0)return;m.querySelectorAll(".lv-sheet-tile--expanded").forEach(T=>{T.classList.remove("lv-sheet-tile--expanded"),T.setAttribute("aria-expanded","false")}),e.classList.add("lv-sheet-tile--expanded"),e.setAttribute("aria-expanded","true"),m.querySelectorAll(".lv-sheet-tile-actions").forEach(T=>T.remove());let E=I.createElement("span");E.className="lv-sheet-tile-actions";for(let T of S){let P=I.createElement("button");P.type="button",P.className="lv-sheet-action-chip",P.textContent=T,P.addEventListener("click",j=>{j.stopPropagation(),ne(8),Ye(t.id),$e(),_t();try{Ne().executeAction(t.id,T)}catch(D){console.warn("[LvLaunchpad] 行动直达失败:",D)}}),E.appendChild(P)}e.appendChild(E)};e.addEventListener("contextmenu",m=>{m.preventDefault(),m.stopPropagation(),p()});let y;return e.addEventListener("touchstart",()=>{c=!1,a(),y!==void 0&&q.clearTimeout(y),y=q.setTimeout(()=>{y=void 0,c=!0,p()},500)},{passive:!0}),e.addEventListener("touchend",()=>{y!==void 0&&(q.clearTimeout(y),y=void 0),c&&d()},{passive:!0}),e.addEventListener("touchmove",()=>{y!==void 0&&(q.clearTimeout(y),y=void 0)},{passive:!0}),e.addEventListener("touchcancel",()=>{y!==void 0&&(q.clearTimeout(y),y=void 0),c&&d()},{passive:!0}),e}function Do(){if(typeof I>"u")return;let t=()=>Ho();try{t()}catch(e){console.error("[LvLaunchpad] 移动端弹射坞打开异常，尝试自愈重试:",e),$e(!0);try{t()}catch(n){console.error("[LvLaunchpad] 移动端弹射坞自愈重试仍失败:",n);try{N.capsule({source:"罗盘",message:"罗盘弹射坞打开异常，请查看控制台 [LvLaunchpad] 日志",duration:4e3,level:"error",archive:!1})}catch{}}}}function Ho(){if(typeof I>"u")return;let t=I.getElementById(ot);if(t)if(t.classList.contains("lv-sheet-closing")){try{t.remove()}catch{}let u=Et();if(u.sheetCloseTimer!==void 0){try{q.clearTimeout(u.sheetCloseTimer)}catch{}u.sheetCloseTimer=void 0}}else return;gn(),vo(!0);let e=I.createElement("div");e.id=ot,e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","小驴罗盘弹射坞"),e.setAttribute("data-prevent-swipe","true");let n=I.createElement("div");n.className="lv-sheet",n.setAttribute("data-prevent-swipe","true"),e.appendChild(n);let o=I.createElement("div");o.className="lv-sheet-handle",o.setAttribute("aria-hidden","true"),n.appendChild(o);let r=Ne().getItems(),l=r.filter(u=>u.state!=="hidden");l.sort((u,w)=>(u.state==="pinned"?0:1)-(w.state==="pinned"?0:1));let c=I.createElement("div");c.className="lv-sheet-head";let i=I.createElement("span");i.className="lv-sheet-title",i.textContent="🧭 小驴罗盘",c.appendChild(i);let a=I.createElement("div");a.className="lv-sheet-head-actions";let d=I.createElement("button");d.type="button",d.className="lv-sheet-moon",d.setAttribute("aria-label","专注模式开关");let p=()=>{let u=ft(),w=nn();d.textContent=u?`🌙 ${new ae(w).toTimeString().slice(0,5)}`:"🌙 专注",d.setAttribute("aria-pressed",String(u)),d.title=u?"点击退出专注模式":"开启专注模式（全生态静音至今晚）"};p(),d.addEventListener("click",()=>{if(ft())an(),ne(8),N.capsule({source:"罗盘",message:"已退出专注模式",duration:2e3,archive:!1});else{let u=new ae,w=new ae(u);w.setHours(23,0,0,0),w.getTime()<=u.getTime()&&w.setTime(u.getTime()+2*36e5),on(w.getTime()),ne(10),N.capsule({source:"罗盘",message:`已开启专注模式至 ${w.toTimeString().slice(0,5)}，通知将静音留档`,duration:2600,archive:!1})}p(),Ge()}),a.appendChild(d);let y=I.createElement("button");y.type="button",y.className="lv-sheet-moon lv-sheet-inbox-btn";let m=N.getUnreadCount();y.textContent=`🔔${m>0?` ${m}`:""}`,y.setAttribute("aria-label","全生态通知中心"),y.title=`通知中心历史 (${m} 未读)`,a.appendChild(y);let S=I.createElement("button");S.type="button",S.className="lv-sheet-moon lv-sheet-pref-btn",S.textContent="⚙",S.setAttribute("aria-label","设置"),S.title="罗盘入口与工作台设置",a.appendChild(S);let E=I.createElement("button");E.type="button",E.className="lv-sheet-close",E.setAttribute("aria-label","关闭"),E.textContent="✕",E.addEventListener("click",()=>$e()),a.appendChild(E),c.appendChild(a),n.appendChild(c);let T=I.createElement("div");T.className="lv-sheet-inbox-panel",T.style.display="none";let P=()=>{T.innerHTML="";let u=N.getHistory(),w=N.getUnreadCount(),x=I.createElement("div");if(x.style.cssText="display:flex;align-items:center;justify-content:space-between;padding-bottom:4px;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));",x.innerHTML=`
          <span style="font-size:12px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">🔔 通知中心 (${w} 未读)</span>
          <div style="display:flex;gap:6px;">
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-diag" title="复制生态诊断报告" style="padding:4px 10px;font-size:11px;">🩺诊断</button>
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-mark" style="padding:4px 10px;font-size:11px;">全读</button>
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-clear" style="padding:4px 10px;font-size:11px;">清空</button>
          </div>
        `,x.querySelector(".lv-mobile-inbox-diag")?.addEventListener("click",()=>{let C=x.querySelector(".lv-mobile-inbox-diag");C&&(C.textContent="…收集"),(async()=>{let _=!1,G="生成失败";try{let ce=await Rt.buildDiagnosticReport();_=await qt(ce)}catch(ce){G=ce instanceof Error?ce.message.slice(0,40):"生成失败"}C&&C.isConnected&&(C.textContent=_?"✓已复制":`✗${G}`),N.capsule({source:"通知中心",message:_?`🩺 诊断报告已复制，请发 QQ 群 ${Ze} 或邮箱 ${Pt}`:`🩺 报告导出失败，可截图发 QQ 群 ${Ze}`,duration:3e3,archive:!1}),Pe(()=>{try{C&&C.isConnected&&(C.textContent="🩺诊断")}catch{}},2200)})()}),x.querySelector(".lv-mobile-inbox-mark")?.addEventListener("click",()=>{N.markAllRead(),y.textContent="🔔",P()}),x.querySelector(".lv-mobile-inbox-clear")?.addEventListener("click",()=>{N.clearHistory(),y.textContent="🔔",P()}),T.appendChild(x),u.length===0){let C=I.createElement("div");C.style.cssText="text-align:center;padding:14px;color:var(--lv-lp-text-sub,#64748b);font-size:11.5px;",C.textContent="🌱 今日通知中心暂无消息",T.appendChild(C)}else u.slice(0,20).forEach(C=>{let _=I.createElement("div");_.style.cssText=`display:flex;flex-direction:column;gap:2px;padding:6px 8px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11px;${C.read?"":"border-left:3px solid var(--lv-lp-accent,#2563eb);cursor:pointer;"}`;let G=(C.repeatCount||1)>1?`<span style="font-size:10px;font-weight:700;padding:0 5px;border-radius:999px;background:rgba(245,158,11,0.16);color:#f59e0b;font-variant-numeric:tabular-nums;">×${C.repeatCount}</span>`:"",ce=C.title?`<strong style="color:var(--lv-lp-text,#0f172a);">${v(C.title)}</strong>`:"";if(_.innerHTML=`
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <div style="display:flex;align-items:center;gap:4px;min-width:0;flex-wrap:wrap;">
                      <span style="font-weight:600;color:var(--lv-lp-accent,#2563eb);">${v(C.source||"小驴")}</span>
                      ${ce}
                      ${G}
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                      <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-copy" style="min-height:28px;padding:3px 10px;font-size:11px;">复制</button>
                      <span style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);font-variant-numeric:tabular-nums;">${yo(C.createdAt||ae.now())}</span>
                    </div>
                  </div>
                  <div style="color:var(--lv-lp-text,#0f172a);word-break:break-word;">${v(C.message)}</div>
                `,_.querySelector(".lv-mobile-inbox-copy")?.addEventListener("click",te=>{te.stopPropagation();let ye=te.currentTarget,V=`${C.source?`[${C.source}] `:""}${C.title?`${C.title}: `:""}${C.message||""}`.trim();qt(V).then(xe=>{xe&&(ye.textContent="已复制",Pe(()=>{try{ye.textContent="复制"}catch{}},1200))})}),C.read||_.addEventListener("click",te=>{if(te.target?.closest?.("button"))return;N.markRead(C.id);let V=N.getUnreadCount();y.textContent=`🔔${V>0?` ${V}`:""}`,P()}),C.action&&C.action.label){let te=I.createElement("button");te.type="button",te.className="lv-sheet-action-chip",te.style.cssText="margin-top:4px;align-self:flex-start;padding:4px 10px;font-size:11px;color:var(--lv-lp-accent);",te.textContent=C.action.label,te.addEventListener("click",()=>{N.markRead(C.id),$e();try{C.action?.onClick?.()}catch{}}),_.appendChild(te)}T.appendChild(_)})};y.addEventListener("click",()=>{ne(8);let u=T.style.display!=="none";T.style.display=u?"none":"flex",y.setAttribute("aria-pressed",String(!u)),u||(j.style.display="none",S.setAttribute("aria-pressed","false"),P())}),n.appendChild(T);let j=I.createElement("div");j.className="lv-sheet-inbox-panel",j.style.display="none";let D=()=>{let u=yt(),w=Ve();j.innerHTML=`
          <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:6px;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));">
            <span style="font-size:12px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">⚙ 手机端入口与工作台设置</span>
            <span class="lv-mobile-pref-saved" style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);">双击悬浮球极速闪记</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;padding:6px 0;font-size:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;">
              <span style="flex-shrink:0;">罗盘入口形态</span>
              <select class="lv-mobile-pref-mode" style="min-height:44px;max-width:58%;min-width:0;padding:4px 8px;border-radius:8px;border:1px solid var(--lv-lp-border-strong);background:var(--lv-lp-card-bg);color:var(--lv-lp-text);font-size:12px;box-sizing:border-box;">
                <option value="both" ${u==="both"?"selected":""}>悬浮球 + 顶栏按钮</option>
                <option value="ball" ${u==="ball"?"selected":""}>仅悬浮球</option>
                <option value="topbar" ${u==="topbar"?"selected":""}>仅顶栏按钮</option>
                <option value="none" ${u==="none"?"selected":""}>隐藏入口</option>
              </select>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;">
              <span style="flex-shrink:0;">LifeLog 分类</span>
              <input type="text" class="lv-mobile-pref-cats b3-text-field" value="${v(w.lifeLogCategories.join(", "))}" style="width:min(185px,58%);min-width:0;min-height:44px;font-size:12px;padding:4px 8px;border-radius:8px;box-sizing:border-box;text-overflow:ellipsis;" />
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;">
              <span style="flex-shrink:0;">日记笔记本</span>
              <select class="lv-mobile-pref-nb-select" style="width:min(185px,58%);min-width:0;min-height:44px;padding:4px 8px;border-radius:8px;border:1px solid var(--lv-lp-border-strong);background:var(--lv-lp-card-bg);color:var(--lv-lp-text);font-size:12px;box-sizing:border-box;text-overflow:ellipsis;">
                <option value="">✨ 自动识别默认日记本</option>
                ${w.lifeLogNotebookId?`<option value="${v(w.lifeLogNotebookId)}" selected>已选: ${v(w.lifeLogNotebookId)}</option>`:""}
              </select>
            </div>
            <button type="button" class="lv-sheet-action-chip lv-mobile-open-full-cfg-btn" style="margin-top:6px;width:100%;min-height:44px;padding:6px 10px;font-size:11.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);border-radius:6px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:4px;">⚙️ 打开全功能分类设置中心 ➔</button>
          </div>
        `,j.querySelector(".lv-mobile-open-full-cfg-btn")?.addEventListener("click",()=>{$e(),Rn("workspace")});let x=(_="✓ 已保存")=>{let G=j.querySelector(".lv-mobile-pref-saved");G&&(G.textContent=_,G.style.color="#10b981",q.setTimeout(()=>{G.isConnected&&(G.textContent="双击悬浮球极速闪记",G.style.color="var(--lv-lp-text-sub,#64748b)")},1500))},C=j.querySelector(".lv-mobile-pref-nb-select");C&&at().then(_=>{if(!C.isConnected||!_.length)return;let G=w.lifeLogNotebookId||"";C.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+_.map(ce=>`<option value="${v(ce.id)}" ${ce.id===G?"selected":""}>📔 ${v(ce.name)}</option>`).join("")}).catch(()=>{}),j.querySelector(".lv-mobile-pref-mode")?.addEventListener("change",_=>{let G=_.target.value;dn(G),x("✓ 入口已切换")}),j.querySelector(".lv-mobile-pref-cats")?.addEventListener("change",_=>{let G=_.target.value.split(/[,，]/).map(ce=>ce.trim()).filter(Boolean);G.length>0&&(ze({lifeLogCategories:G}),x("✓ 分类已保存"))}),C?.addEventListener("change",_=>{let G=_.target.value.trim();ze({lifeLogNotebookId:G||void 0,diaryNotebookId:G||void 0,quickNoteNotebookId:G||void 0}),x("✓ 日记本已保存")})};S.addEventListener("click",()=>{ne(8);let u=j.style.display!=="none";j.style.display=u?"none":"flex",S.setAttribute("aria-pressed",String(!u)),u||(T.style.display="none",y.setAttribute("aria-pressed","false"),D())}),n.appendChild(j);let g=[];l.forEach(u=>{if(typeof u.badgeProvider=="function")try{let w=u.badgeProvider();w instanceof Promise?g.push({item:u,promise:w}):w&&typeof w=="string"?u.badge=w:u.badge=void 0}catch{}});let $=Xe(),b=!!$?.getItem(lt)?.trim(),A=!!$?.getItem(it)?.trim(),Q=b?'<span style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;"></span>':"",oe=A?'<span style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;"></span>':"",fe=I.createElement("div");fe.className="lv-sheet-quick-grid",fe.innerHTML=`
      <button type="button" class="lv-sheet-quick-card" data-action="quick-note" aria-label="一键记事">
        <span class="lv-sheet-quick-icon">⚡</span>
        <span class="lv-sheet-quick-text">一键记事${Q}</span>
      </button>
      <button type="button" class="lv-sheet-quick-card" data-action="paste-clip" aria-label="剪贴入库">
        <span class="lv-sheet-quick-icon">📋</span>
        <span class="lv-sheet-quick-text">剪贴入库</span>
      </button>
      <button type="button" class="lv-sheet-quick-card" data-action="lifelog" aria-label="LifeLog 流">
        <span class="lv-sheet-quick-icon">📒</span>
        <span class="lv-sheet-quick-text">LifeLog${oe}</span>
      </button>
      <button type="button" class="lv-sheet-quick-card" data-action="random-walk" aria-label="随机漫步">
        <span class="lv-sheet-quick-icon">🎲</span>
        <span class="lv-sheet-quick-text">随机漫步</span>
      </button>
      <button type="button" class="lv-sheet-quick-card" data-action="diary-bottom" aria-label="日记底部">
        <span class="lv-sheet-quick-icon">⬇️</span>
        <span class="lv-sheet-quick-text">日记底部</span>
      </button>
      <button type="button" class="lv-sheet-quick-card" data-action="task-mgr" aria-label="任务管理器">
        <span class="lv-sheet-quick-icon">📋</span>
        <span class="lv-sheet-quick-text">任务管理</span>
      </button>
      <button type="button" class="lv-sheet-quick-card" data-action="new-task" aria-label="新建任务">
        <span class="lv-sheet-quick-icon">➕</span>
        <span class="lv-sheet-quick-text">新建任务</span>
      </button>
      <button type="button" class="lv-sheet-quick-card" data-action="daily-review" aria-label="今日回顾">
        <span class="lv-sheet-quick-icon">📝</span>
        <span class="lv-sheet-quick-text">今日回顾</span>
      </button>
    `,fe.addEventListener("click",u=>{let x=u.target?.closest(".lv-sheet-quick-card");if(!x)return;let C=x.getAttribute("data-action");ne(10),C==="quick-note"?($e(),Je()):C==="paste-clip"?(x.setAttribute("data-busy","true"),en().finally(()=>{try{x.removeAttribute("data-busy")}catch{}$e()})):C==="lifelog"?($e(),Nt()):C==="random-walk"?(x.setAttribute("data-busy","true"),Ht().finally(()=>{try{x.removeAttribute("data-busy")}catch{}$e()})):C==="diary-bottom"?(x.setAttribute("data-busy","true"),nt().finally(()=>{try{x.removeAttribute("data-busy")}catch{}})):C==="task-mgr"?Zt():C==="new-task"?(x.setAttribute("data-busy","true"),Jt().finally(()=>{try{x.removeAttribute("data-busy")}catch{}$e()})):C==="daily-review"&&(x.setAttribute("data-busy","true"),mn().finally(()=>{try{x.removeAttribute("data-busy")}catch{}$e()}))}),n.appendChild(fe);let ie=I.createElement("div");ie.className="lv-sheet-search-wrap";let Y=I.createElement("input");Y.type="text",Y.className="lv-sheet-search b3-text-field",Y.placeholder="🔍 搜索全家桶 (习惯 / 切片 / 资产 / 闪卡)…",Y.setAttribute("aria-label","全生态穿透搜索");let ue=I.createElement("button");ue.type="button",ue.className="lv-sheet-search-clear",ue.setAttribute("aria-label","清空搜索"),ue.textContent="✕",ue.addEventListener("click",()=>{ne(6),Y.value="",Y.dispatchEvent(new Re("input")),Y.focus({preventScroll:!0})}),ie.appendChild(Y),ie.appendChild(ue),n.appendChild(ie);let W=I.createElement("div");W.className="lv-sheet-results",n.appendChild(W);let se=I.createElement("div");se.className="lv-sheet-histrow",se.style.display="none";let Z=()=>{se.textContent="";let u=eo();if(!u.length||I.activeElement!==Y){se.style.display="none";return}se.style.display="flex";let w=I.createElement("span");w.className="lv-sheet-histrow-label",w.textContent="最近搜索",se.appendChild(w);for(let x of u.slice(0,5)){let C=I.createElement("button");C.type="button",C.className="lv-sheet-histrow-chip",C.textContent=x,C.addEventListener("click",()=>{ne(6),Y.value=x,Y.dispatchEvent(new Re("input")),Y.focus({preventScroll:!0})}),se.appendChild(C)}};Y.addEventListener("focus",()=>{Y.value.trim()||Z()}),Y.addEventListener("blur",()=>{q.setTimeout(()=>{I.activeElement!==Y&&!Y.value.trim()&&(se.style.display="none")},180)}),n.appendChild(se);let de=I.createElement("div");de.className="lv-sheet-today-ticker";let f=0,K=!1;de.addEventListener("pointerdown",()=>{f+=1});let ve=()=>{f>0&&(f-=1),f===0&&K&&I.getElementById(ot)&&(K=!1,be())};de.addEventListener("pointerup",ve),de.addEventListener("pointercancel",ve);let be=()=>{if(f>0){K=!0;return}K=!1,de.textContent="",vn(l).metrics.forEach(x=>{let C=x.status==="done",_=I.createElement("button");_.type="button",_.className=`lv-sheet-ticker-pill ${x.status}`,_.setAttribute("aria-label",`${x.name}：${x.label}`);let G=tt(x.pluginId,x.color),ce=C?"✓":x.count>0?String(x.count):x.status==="empty"?"–":"0";_.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${G};"></span><span>${v(x.shortName)}</span><span class="lv-sheet-ticker-val">${ce}</span>`,_.addEventListener("click",()=>{ne(8);let te=l.find(ye=>ye.id===x.pluginId);if(te){Ye(te.id),$e();try{te.onClick()}catch(ye){console.warn("[LvLaunchpad] 今日直达失败:",ye)}}}),de.appendChild(_)});let w=new Set(["siyuan-checkin","siyuan-lv-cards","siyuan-home","siyuan-glean"]);for(let x of l){if(w.has(x.id))continue;let C=/(\d+)/.exec(x.badge??"");if(C&&Number(C[1])>0){let _=I.createElement("button");_.type="button",_.className="lv-sheet-ticker-pill pending",_.setAttribute("aria-label",`今日待办直达 ${x.fullName||x.name}`);let G=tt(x.id,x.color);_.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${G};"></span><span>${v(x.name)}</span><span class="lv-sheet-ticker-val">${v(C[1]||"")}</span>`,_.addEventListener("click",()=>{ne(8),Ye(x.id),$e();try{x.onClick()}catch(ce){console.warn("[LvLaunchpad] 今日直达失败:",ce)}}),de.appendChild(_)}}};be(),n.appendChild(de),g.forEach(({item:u,promise:w})=>{w.then(x=>{x&&typeof x=="string"?(u.badge=x,I.getElementById(ot)&&(be(),Ge())):!x&&u.badge&&(u.badge=void 0,I.getElementById(ot)&&(be(),Ge()))}).catch(()=>{})});let H=I.createElement("div");H.className="lv-sheet-eco-row";let U=[{label:"⚡ 打开雷切切片库",action:()=>{if(!Ne().executeAction("siyuan-speed-switch","打开切片库")){let w=q.siyuanSpeedSwitch;w&&typeof w.showSwitcher=="function"&&w.showSwitcher(!0)}}},{label:"💾 全家桶联合备份",action:async()=>{N.capsule({source:"罗盘",message:"💾 正在打包联合备份…",duration:2e3,archive:!1});try{let u=await rn.exportFull(),w=JSON.stringify(u,null,2),x=u.failed?.length??0,C=Object.keys(u.plugins||{}).length;if(et()){let te=`/temp/xiaolv-backup-${ct()}.json`,V=(xe=>{let Ie=new TextEncoder().encode(xe),He="",Ae=32768;for(let me=0;me<Ie.length;me+=Ae){let Se=Ie.subarray(me,me+Ae),ge="";for(let De=0;De<Se.length;De++)ge+=String.fromCharCode(Se[De]);He+=ge}return btoa(He)})(w);if(!V)throw new Error("base64 encode failed");if(typeof FormData<"u"&&typeof Blob<"u"&&typeof gt=="function"){let xe=new FormData;xe.append("path",te),xe.append("isDir","false"),xe.append("file",new Blob([w],{type:"application/json;charset=utf-8"}),`xiaolv-backup-${ct()}.json`),await kt(xe)}else{let xe=await re("/api/file/putFile",{path:te,file:V,isDir:!1});if(xe.code!==0)throw new Error(xe.msg||"putFile failed")}N.capsule({source:"罗盘",message:`💾 备份已写入工作空间 ${te}${x>0?`（${C} 项成功，${x} 项失败）`:""}`,duration:4500,level:x>0?"warn":"success",archive:!1});return}let _=new Blob([w],{type:"application/json;charset=utf-8"}),G=URL.createObjectURL(_),ce=I.createElement("a");ce.href=G,ce.download=`xiaolv-ecosystem-backup-${ct()}.json`,I.body.appendChild(ce),ce.click(),ce.remove(),Pe(()=>URL.revokeObjectURL(G),1e3),N.capsule({source:"罗盘",message:x>0?`已发起部分备份下载：${C} 项成功，${x} 项失败；详见备份清单`:"💾 联合备份下载已发起",duration:3200,level:x>0?"warn":"success"})}catch{N.capsule({source:"罗盘",message:"备份导出失败，请重试",duration:3e3,level:"error"})}}},{label:"♻️ 从备份恢复",action:async()=>{Nn()}},{label:"🧹 冲突排查与对账",action:async()=>{wt()}}];for(let u of U){let w=I.createElement("button");w.type="button",w.className="lv-sheet-eco-chip",w.textContent=u.label,w.title=u.label,w.addEventListener("click",()=>{ne(8);try{u.action()}catch(x){console.warn("[LvLaunchpad] eco action failed",x)}$e()}),H.appendChild(w)}let F=0,s;Y.addEventListener("input",()=>{let u=++F,w=Y.value.trim();if(s!==void 0){try{q.clearTimeout(s)}catch{}s=void 0}if(ue.classList.toggle("visible",!!w),W.textContent="",!w){Z();return}se.style.display="none";let x=I.createElement("div");x.className="lv-sheet-result-count",x.textContent="🔍 正在流式检索全生态…",W.appendChild(x),s=q.setTimeout(()=>{s=void 0,!(u!==F||!I.getElementById(ot))&&po.searchStream(w,(C,_)=>{if(u!==F||!I.getElementById(ot))return;if(W.textContent="",/^(查重|对账|冲突|排重|dup|dedup)/i.test(w.trim())){let V=I.createElement("button");V.type="button",V.className="lv-sheet-result",V.style.border="1px solid var(--lv-lp-accent, #2563eb)",V.style.background="var(--lv-lp-accent-soft, rgba(37,99,235,0.08))",V.innerHTML=`
                        <span class="lv-sheet-result-badge" style="background:rgba(239,68,68,0.12);color:#ef4444;">🧹 治理</span>
                        <span class="lv-sheet-result-body">
                            <span class="lv-sheet-result-title" style="color:var(--lv-lp-accent,#2563eb);font-weight:700;">全思源文档查重与对账治理</span>
                            <span class="lv-sheet-result-snippet">同名文档 · 段落去重 · 同步冲突与日记排重</span>
                        </span>
                    `,V.onclick=()=>{$e(),wt()},W.appendChild(V)}if(C.length>0){let V=I.createElement("div");V.className="lv-sheet-result-count";let xe=_.done?"":` · ${_.pending} 项检索中`;V.textContent=(C.length>12?`共 ${C.length} 条穿透结果 · 显示前 12 条`:`${C.length} 条穿透结果`)+xe,W.appendChild(V)}let ce=C.slice(0,12),te=new Map;for(let V of ce){let xe=V.source||V.badge||"小驴",Ie=te.get(xe);Ie?Ie.push(V):te.set(xe,[V])}let ye={打卡:"🏃",管家:"🏠",拾遗:"🔖",雷切:"✂️",闪卡:"🎴",考试:"📝",人脉:"👥",常用:"🔤"};for(let[V,xe]of te){let Ie=ye[V]||"🔹",He=I.createElement("div");He.className="lv-sheet-result-group",He.textContent=`${Ie} ${V} · ${xe.length} 条`,W.appendChild(He);for(let Ae of xe){let me=I.createElement("button");me.type="button",me.className="lv-sheet-result";let Se=I.createElement("span");Se.className="lv-sheet-result-badge",Se.textContent=`${Ie} ${V}`,me.appendChild(Se);let ge=I.createElement("span");ge.className="lv-sheet-result-body";let De=I.createElement("span");if(De.className="lv-sheet-result-title",De.textContent=Ae.title,ge.appendChild(De),Ae.snippet){let Ee=I.createElement("span");Ee.className="lv-sheet-result-snippet",Ee.textContent=Ae.snippet,ge.appendChild(Ee)}me.appendChild(ge),me.addEventListener("click",()=>{pn(w),$e(),_t(),ko(Ae)}),W.appendChild(me)}}if(!C.length){let V=I.createElement("div");V.className=_.done?"lv-sheet-empty":"lv-sheet-result-count",_.done?(V.innerHTML=`
                            <div style="margin-bottom:8px;">未找到与 “<strong>${v(w)}</strong>” 相关的条目</div>
                            <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
                                <button type="button" class="lv-sheet-action-chip lv-mobile-empty-note" style="padding:4px 10px;font-size:11px;">⚡ 一键记事</button>
                                <button type="button" class="lv-sheet-action-chip lv-mobile-empty-task" style="padding:4px 10px;font-size:11px;">✅ 新建待办</button>
                            </div>
                        `,V.querySelector(".lv-mobile-empty-note")?.addEventListener("click",()=>{$e(),Je(w)}),V.querySelector(".lv-mobile-empty-task")?.addEventListener("click",()=>{$e(),Je("- [ ] "+w)})):V.textContent=`🔍 正在流式检索全生态 (${_.pending} 项进行中)…`,W.appendChild(V)}}).catch(()=>{})},85)});let M=to().map(u=>l.find(w=>w.id===u)).filter(u=>!!u);if(M.length>0){let u=I.createElement("div");u.className="lv-sheet-recent";let w=I.createElement("span");w.className="lv-sheet-recent-label",w.textContent="最近使用",u.appendChild(w);for(let x of M.slice(0,4)){let C=I.createElement("button");C.type="button",C.className="lv-sheet-recent-chip",C.setAttribute("data-recent-id",x.id),C.style.display="inline-flex",C.style.alignItems="center",C.style.gap="5px";let _=tt(x.id,x.color);C.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${_};"></span><span>${v(x.name||x.fullName||x.id)}</span>`,C.addEventListener("click",()=>{ne(8),Ye(x.id),$e(),_t();try{x.onClick()}catch(G){console.warn("[LvLaunchpad] 最近使用唤起失败:",G)}}),u.appendChild(C)}n.appendChild(u)}let B=I.createElement("div");B.className=l.length>0&&l.length<=2?"lv-sheet-grid lv-sheet-grid--sparse":"lv-sheet-grid";for(let u of l){let w=Na(u);w&&B.appendChild(w)}if(!l.length){let u=I.createElement("div");if(u.className="lv-sheet-empty",r.length>0){let w=I.createElement("div");w.textContent=`已隐藏全部 ${r.length} 个已入驻插件`,u.appendChild(w);let x=I.createElement("button");x.type="button",x.className="lv-sheet-restore-hidden-btn",x.textContent="恢复显示全部隐藏插件",x.style.cssText="margin-top:8px;min-height:44px;padding:8px 16px;border-radius:999px;border:none;background:var(--b3-theme-primary,#2563eb);color:#fff;font-size:12.5px;font-weight:600;cursor:pointer;",x.addEventListener("click",()=>{Vn(),$e(!0),Do()}),u.appendChild(x)}else u.textContent="尚未有插件入驻罗盘";B.appendChild(u)}if(l.length>0){let u=I.createElement("div");u.className="lv-sheet-subtitle",u.textContent=`${l.length} 个插件入驻 · 长按磁贴展开快捷行动`,n.appendChild(u)}n.appendChild(B),n.appendChild(H),e.addEventListener("keydown",u=>{let w=u,x=w.target;if(x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA"||x.isContentEditable===!0))return;let C=Number(w.key);if(!Number.isInteger(C)||C<1||C>9)return;let G=B.querySelectorAll(".lv-sheet-tile")[C-1];G&&(w.preventDefault(),G.click())});let k=I.createElement("div");k.className="lv-sheet-hint",k.textContent="点击磁贴直达 · 长按展开行动 · 下滑 / 返回键 / 点空白关闭",n.appendChild(k);let L=I.createElement("div");L.className="lv-sheet-community-bar",L.style.cssText="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:8px 16px 12px;margin-top:6px;border-top:1px dashed var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));font-size:11px;color:var(--b3-theme-on-surface);opacity:0.85;",L.innerHTML=`
        <div style="display:flex;align-items:center;gap:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span>💬 反馈群：<strong style="font-family:monospace;">${Ze}</strong></span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" class="lv-sheet-store-btn" style="min-height:44px;background:rgba(99, 102, 241, 0.15);color:#4f46e5;border:1px solid rgba(99, 102, 241, 0.35);border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:600;cursor:pointer;">📦 块助手</button>
            <button type="button" class="lv-sheet-sponsor-btn" style="min-height:44px;background:rgba(234, 179, 8, 0.15);color:#b45309;border:1px solid rgba(234, 179, 8, 0.35);border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:600;cursor:pointer;">⚡ 投喂 Token</button>
            <button type="button" class="lv-sheet-join-qq-btn" style="min-height:44px;background:var(--b3-theme-primary);color:#fff;border:none;border-radius:999px;padding:6px 14px;font-size:11.5px;font-weight:600;cursor:pointer;">🚀 加群</button>
        </div>
    `,L.querySelector(".lv-sheet-store-btn")?.addEventListener("click",u=>{u.stopPropagation(),$e(),je.openStoreDialog()}),L.querySelector(".lv-sheet-sponsor-btn")?.addEventListener("click",u=>{u.stopPropagation(),_n()}),L.querySelector(".lv-sheet-join-qq-btn")?.addEventListener("click",u=>{u.stopPropagation(),Wn()}),n.appendChild(L),e.addEventListener("click",u=>{if(u.target===e){let w=ae.now(),x=u.clientX||0,C=u.clientY||0;if(w-z.getLastMobileTopbarTap().ts<360&&Math.hypot(x-z.getLastMobileTopbarTap().x,C-z.getLastMobileTopbarTap().y)<36){z.setLastMobileTopbarTap({ts:0,x:0,y:0}),ne(14),$e(!0),Nt();return}$e()}});let O=0,ee=!1,h=()=>{if(ee){ee=!1;try{n.classList.remove("lv-sheet-dragging"),n.style.transform="",n.style.animation=""}catch{}}};n.addEventListener("touchstart",u=>{O=u.touches[0]?.clientY??0},{passive:!0}),n.addEventListener("touchmove",u=>{let x=(u.touches[0]?.clientY??0)-O;if(!ee)if(x>24&&n.scrollTop<=2){ee=!0,n.classList.add("lv-sheet-dragging");try{n.style.animation="none"}catch{}}else return;let C=Math.max(0,x)*.5;try{n.style.transform=`translateY(${C.toFixed(1)}px)`}catch{}},{passive:!0}),n.addEventListener("touchend",u=>{let w=(u.changedTouches[0]?.clientY??0)-O,x=ee;h(),w>60?$e():x&&ne(6)},{passive:!0}),n.addEventListener("touchcancel",h,{passive:!0});try{Lt.push({id:"lv-launchpad-mobile-sheet",dismiss:()=>($e(),!0)})}catch{}try{let u=typeof q<"u"&&q.siyuan?.zIndex;e.style.zIndex=String(typeof u=="number"?Math.max(1080,u+30):1080)}catch{}if(I.body.appendChild(e),ia(),typeof q<"u"&&q.visualViewport){let u=()=>{let w=q.visualViewport;if(!w||!e.isConnected)return;let x=Math.max(0,q.innerHeight-(w.offsetTop+w.height));x>100?(e.style.top="auto",e.style.bottom=`${x}px`,e.style.height=`${w.height}px`):(e.style.top="",e.style.bottom="",e.style.height="")};q.visualViewport.addEventListener("resize",u),q.visualViewport.addEventListener("scroll",u,{passive:!0}),Et().sheetViewportCleanup=()=>{q.visualViewport?.removeEventListener("resize",u),q.visualViewport?.removeEventListener("scroll",u),Et().sheetViewportCleanup=void 0}}if(e.addEventListener("keydown",u=>{let w=u;if(w.key!=="Tab")return;let x=Array.from(e.querySelectorAll("button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])")).filter(G=>!G.hasAttribute("disabled")&&G.offsetParent!==null);if(x.length===0)return;let C=x[0],_=x[x.length-1];!C||!_||(w.shiftKey&&I.activeElement===C?(w.preventDefault(),_.focus({preventScroll:!0})):!w.shiftKey&&I.activeElement===_&&(w.preventDefault(),C.focus({preventScroll:!0})))}),!et())try{Y.focus({preventScroll:!0})}catch{}ra(),ne(8)}function zo(t){try{let e=q,n=[e?.siyuan?.ws?.app?.plugins,e?.siyuan?.plugins,e?.app?.plugins];for(let o of n)if(Array.isArray(o)){let r=o.find(l=>l?.name===t);if(r)return r}}catch{}return null}function No(){if(!(typeof I>"u")){try{let t=I.querySelector("#barSetting");if(t){t.click(),q.setTimeout(()=>{try{let e=I.querySelector('.config__tab-item[data-name="bazaar"], .config__tabs .config__tab-item[data-name="bazaar"]');e&&e.click()}catch{}},260);return}}catch{}try{let t=I.createElement("a");t.href="siyuan://settings/bazaar",t.style.display="none",I.body.appendChild(t),t.click(),t.remove()}catch{}}}let At=-1;function Zt(){Te(),$e();let t=[()=>typeof globalThis.__taskHorizonOpenManagerFromTopbarEntry=="function"?globalThis.__taskHorizonOpenManagerFromTopbarEntry()!==!1:!1,()=>{let n=globalThis.__taskHorizonPluginInstance||zo("siyuan-plugin-task-horizon");return n&&typeof n.openTaskManager=="function"?n.openTaskManager()!==!1:!1},()=>{let n=I.querySelector('[data-task-horizon-window-topbar="1"], [aria-label*="任务管理器"], [title*="任务管理器"], [id*="siyuan-plugin-task-horizon_task-manager"]');return n?(n.click(),!0):!1},()=>{let n=q.TaskHorizon||q.taskHorizon||q.siyuanTaskHorizon;return n&&typeof n.openView=="function"?(n.openView("calendar"),!0):!1}],e=At>=0&&At<t.length?[At,...t.map((n,o)=>o).filter(n=>n!==At)]:t.map((n,o)=>o);for(let n of e){let o=t[n];if(o)try{if(o()){At=n;return}}catch{}}try{if(Ne().executeAction("siyuan-checkin","查看今日待办")){N.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开今日待办",duration:2200,archive:!1});return}if(Ne().executeAction("siyuan-home","打开管家面板")){N.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开小驴管家",duration:2200,archive:!1});return}}catch{}N.capsule({source:"罗盘",message:"请在集市启用「任务管理器 (Task Horizon)」插件",duration:3200,archive:!1,action:{label:"打开集市",onClick:No}})}let Tn=!1,Dt=-1;async function Jt(){if(Tn)return;Tn=!0,Te(),$e();let t=[async()=>{let e=globalThis;return typeof e.tmQuickAddOpen=="function"?(await e.tmQuickAddOpen(),!0):typeof e.tmAdd=="function"?(await e.tmAdd(),!0):!1},async()=>{let e=globalThis.__taskHorizonPluginInstance||zo("siyuan-plugin-task-horizon");return e&&typeof e.openQuickAddTaskWindow=="function"?await e.openQuickAddTaskWindow()!==!1:!1},async()=>{let e=I.querySelector(".tm-topbar-add-btn, .tm-quick-add-btn, [data-action='quick-add'], [onclick*='tmAdd'], [onclick*='tmQuickAddOpen'], [data-tm-floating-tooltip-label='新建任务'], [aria-label*='新建任务'], [title*='新建任务']");return e?(e.click(),!0):!1}];try{let e=Dt>=0&&Dt<t.length?[Dt,...t.map((n,o)=>o).filter(n=>n!==Dt)]:t.map((n,o)=>o);for(let n of e){let o=t[n];if(o)try{if(await o()){Dt=n;return}}catch{}}try{if(Ne().executeAction("siyuan-checkin","快速记事")){N.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开快速记事",duration:2200,archive:!1});return}}catch{}N.capsule({source:"罗盘",message:"未检测到任务管理器",duration:3200,archive:!1,action:{label:"记一条待办",onClick:()=>Je("- [ ] ")}})}finally{Tn=!1}}let In=!1;async function Cn(){if(!In){In=!0,Te(!0),$e(),N.capsule({source:"罗盘",message:"🔄 正在重载思源界面…",duration:1500,archive:!1}),await new Promise(t=>Pe(t,60));try{let t=await re("/api/ui/reloadUI",{});if(t&&t.code===0)return;N.capsule({source:"罗盘",message:"内核重载接口异常，已降级为浏览器刷新",duration:2e3,level:"warn",archive:!1})}catch{}finally{In=!1}try{typeof q<"u"&&q.location&&typeof q.location.reload=="function"&&q.location.reload()}catch{}}}let Xt=[],Mn=!1;async function Ht(){if(Mn)return;Mn=!0,Te(),$e();let t=xt()?.id||"",e=new Set(Xt);t&&e.add(t);let n=r=>{let l=r.filter(S=>S&&S.id);if(!l.length)return null;let c=l.filter(S=>!e.has(String(S.id))),i=c.length>0?c:l,a=i[Math.floor(Math.random()*i.length)]||i[0],d=a.content||a.hpath||"未命名笔记",p=String(d).split("/").pop()||"笔记",y=String(a.hpath||"").split("/").filter(Boolean),m=y.length>1?y.slice(0,-1).join("/"):void 0;return{id:String(a.id),title:p,folder:m}},o=async(r,l,c="漫步",i,a="")=>{if(!await Qe(r))return!1;Xt.push(r),Xt.length>12&&Xt.shift();let p=i?` · ${i.slice(0,18)}`:"";N.capsule({source:c,message:`🎲 ${a}《${l.slice(0,18)}》${p}`,duration:3800,archive:!1,action:{label:"换一篇",onClick:()=>{Ht()}}});try{bt().record({category:"note",source:"罗盘",title:`漫步至《${l.slice(0,20)}》`,linkBlockId:r})}catch{}return!0};try{try{let S=await re("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' AND length(trim(content)) > 0 AND updated > strftime('%Y%m%d%H%M%S','now','-90 days') AND hpath NOT LIKE '%/templates%' AND hpath NOT LIKE '%/模板%' ORDER BY random() LIMIT 12"}),E=Array.isArray(S?.data)?n(S.data):null;if(E&&await o(E.id,E.title,"漫步",E.folder,"近期 · "))return}catch{}let l=await re("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' AND length(trim(content)) > 0 AND hpath NOT LIKE '%/templates%' AND hpath NOT LIKE '%/模板%' ORDER BY random() LIMIT 12"}),c=Array.isArray(l?.data)?n(l.data):null;if(c&&await o(c.id,c.title,"漫步",c.folder))return;let a=await re("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' ORDER BY random() LIMIT 12"}),d=Array.isArray(a?.data)?n(a.data):null;if(d&&await o(d.id,d.title,"漫步",d.folder))return;let p=typeof q<"u"?q.siyuanContacts:null;if(p&&typeof p.searchPeople=="function")try{let m=await p.searchPeople("");if(Array.isArray(m)&&m.length>0){let S=m.filter(P=>P?.docId),E=S.filter(P=>!e.has(String(P.docId))),T=E.length>0?E:S;if(T.length>0){let P=T[Math.floor(Math.random()*T.length)],j=P.name?`人脉·${P.name}`:"人脉档案";if(await o(String(P.docId),j,"人脉漫步"))return}}}catch{}let y=await re("/api/filetree/searchDocs",{k:""});if(Array.isArray(y?.data)&&y.data.length>0){let m=y.data.filter(E=>E?.path&&!/\/(templates|模板)\//i.test(String(E.hPath||E.path))).map(E=>({id:String(E.path).replace(/^.*\//,"").replace(/\.sy$/i,""),content:String(E.hPath||E.path).split("/").pop()||"笔记",hpath:E.hPath})),S=n(m);if(S&&await o(S.id,S.title,"漫步",S.folder))return}N.capsule({source:"漫步",message:"当前知识库与人脉库暂无可漫游的文档",duration:2400,level:"warn",archive:!1})}catch(r){console.warn("[LvLaunchpad] 随机漫步查询失败:",r),N.capsule({source:"漫步",message:"随机漫步查询异常，请稍后重试",duration:2400,level:"warn",archive:!1})}finally{Mn=!1}}let An=!1,Dn="",Hn=0;function zn(t,e){let n=t.split(/\r?\n/).map(o=>o.trim()).filter(Boolean);if(n.length>1&&n.every(o=>/^https?:\/\/\S+$/i.test(o)))return n.map(o=>`- **${e}** 🔗 [${o}](${o})`).join(`
`);if(/^https?:\/\/\S+$/i.test(t))return`- **${e}** 🔗 [${t}](${t})`;if(t.includes(`
`)){let o=t.split(/\r?\n/);return`- **${e}** 📋 剪贴速记：
`+o.map(r=>`  ${r.trim()?"> "+r:">"}`).join(`
`)}return`- **${e}** 📋 ${t}`}async function Ba(){try{let e=(typeof q<"u"?q.require?.("electron"):null)?.clipboard?.readImage?.();if(!e||typeof e.isEmpty=="function"&&e.isEmpty())return null;let n=typeof e.toPNG=="function"?e.toPNG():null,o=globalThis.Buffer;if(!n||!o?.from)return null;let r=String(o.from(n).toString("base64")||"");if(!r)return null;let l=new ae,i=`lv-clip-${`${l.getFullYear()}${String(l.getMonth()+1).padStart(2,"0")}${String(l.getDate()).padStart(2,"0")}-${String(l.getHours()).padStart(2,"0")}${String(l.getMinutes()).padStart(2,"0")}${String(l.getSeconds()).padStart(2,"0")}`}.png`;return(await re("/api/file/putFile",{path:`/assets/${i}`,file:r,isDir:!1})).code!==0?null:`![剪贴图片](assets/${i})`}catch{return null}}async function Bo(t,e,n){try{if(typeof I>"u")return null;let o=await new Promise((T,P)=>{let j=new FileReader;j.onload=()=>T(String(j.result||"")),j.onerror=()=>P(new Error("read failed")),j.readAsDataURL(t)});if(!o)return null;let r=await new Promise(T=>{let P=new Image;P.onload=()=>T(P),P.onerror=()=>T(null),P.src=o});if(!r||!(r.naturalWidth>0))return null;let c=Math.min(1,1600/Math.max(r.naturalWidth,r.naturalHeight)),i=Math.max(1,Math.round(r.naturalWidth*c)),a=Math.max(1,Math.round(r.naturalHeight*c)),d=I.createElement("canvas");d.width=i,d.height=a;let p=d.getContext("2d");if(!p)return null;p.fillStyle="#ffffff",p.fillRect(0,0,i,a),p.drawImage(r,0,0,i,a);let y=d.toDataURL("image/jpeg",.85),m=y.slice(y.indexOf(",")+1);if(!m)return null;let S=`lv-lifelog-${e}-${String(n).padStart(2,"0")}.jpg`;return(await re("/api/file/putFile",{path:`/assets/${S}`,file:m,isDir:!1})).code!==0?null:{path:`assets/${S}`,thumb:y}}catch{return null}}function Nn(){vt({icon:"♻️",title:"联合备份 · 恢复",badgeHtml:'<span class="lv-qw-badge">将覆盖当前各插件数据</span>',bodyHtml:'<div class="lv-restore-warn">⚠️ 恢复会用备份包中的数据<strong>覆盖</strong>各插件当前数据，请确认已了解影响。</div><div class="lv-restore-pick"><button type="button" class="lv-qw-tag-chip lv-restore-pick-btn">📂 选择备份文件 (.json)</button><input type="file" class="lv-restore-input" accept=".json,application/json,text/plain,application/octet-stream" style="display:none;" /></div><div class="lv-restore-summary" style="display:none;"></div>',primaryLabel:"确认恢复并覆盖",onSave:async(l,c)=>{let a=(typeof I<"u"?I.querySelector("#lv-quick-workspace-mask .lv-restore-input"):null)?.files?.[0];if(!a){N.capsule({source:"联合备份",message:"请先选择备份文件（.json）",duration:2200,level:"warn",archive:!1});return}let d=l?.textContent||"确认恢复并覆盖";l&&(l.textContent="恢复中…");try{let p=await a.text(),y=JSON.parse(p),m=await rn.restoreFull(y);c();let S=m.success.length,E=m.failed||[];N.capsule({source:"联合备份",message:E.length>0?`♻️ 恢复完成：${S} 个插件成功，${E.length} 项失败（${E.slice(0,3).join("、")}${E.length>3?"…":""}）`:`♻️ 恢复完成：${S} 个插件数据已回灌`,duration:4200,level:E.length>0?"warn":"success",archive:!1})}catch{l&&(l.textContent=d),N.capsule({source:"联合备份",message:"恢复失败：文件解析或写入异常，请确认是本生态导出的备份包",duration:3200,level:"error",archive:!1})}}});let t=typeof I<"u"?I.getElementById("lv-quick-workspace-mask"):null,e=t?.querySelector(".lv-restore-pick-btn"),n=t?.querySelector(".lv-restore-input"),o=t?.querySelector(".lv-restore-summary"),r=t?.querySelector(".lv-qw-btn-primary");r&&(r.disabled=!0),e?.addEventListener("click",()=>{ne(6),n?.click()}),n?.addEventListener("change",()=>{let l=n.files?.[0];!l||!o||l.text().then(c=>{let i=JSON.parse(c),a=Object.keys(i?.plugins||{}),d=Array.isArray(i?.failed)?i.failed.length:0,p=String(i?.exportedAt||"").replace("T"," ").slice(0,19);o.style.display="flex",o.innerHTML=`📦 ${v(String(i?.ecosystem||"?"))} 备份 · 导出于 ${v(p||"未知时间")} · 含 <strong>${a.length}</strong> 个插件数据${d>0?` · 导出时 ${d} 项失败`:""}${a.length?`<br><span style="opacity:.75;">${v(a.slice(0,6).join(" · "))}${a.length>6?" …":""}</span>`:""}`,r&&(r.disabled=!1)}).catch(()=>{o.style.display="flex",o.textContent="⚠️ 无法解析该文件：不是合法的小驴灾备包（.json）",r&&(r.disabled=!0)})})}function zt(t,e){return typeof I>"u"?Promise.resolve(!1):new Promise(n=>{let o=!1,r=`lv-confirm-${ae.now()}-${Math.random().toString(36).slice(2,6)}`,l=I.createElement("div");l.className="b3-dialog__container lv-dialog",l.style.zIndex="100001",l.innerHTML=`
            <div class="b3-dialog" style="max-width: 420px; width: 90vw;">
                <div class="b3-dialog__header">
                    <div class="b3-dialog__title">${v(t)}</div>
                    <button class="b3-dialog__close" type="button" aria-label="关闭"><svg><use xlink:href="#iconClose"></use></svg></button>
                </div>
                <div class="b3-dialog__content" style="padding: 16px 20px; line-height: 1.6; font-size: 13px; color: var(--b3-theme-on-surface); white-space: pre-wrap;">${v(e)}</div>
                <div class="b3-dialog__action">
                    <button class="b3-button b3-button--cancel" type="button">取消</button>
                    <button class="b3-button b3-button--text" type="button">确认</button>
                </div>
            </div>
        `;let c=null,i=d=>{if(!o){o=!0;try{c?.()}catch{}c=null,I.removeEventListener("keydown",a,!0),l.remove(),n(d)}},a=d=>{d.isComposing||d.keyCode===229||(d.key==="Escape"?(d.preventDefault(),d.stopPropagation(),i(!1)):d.key==="Enter"&&(d.preventDefault(),i(!0)))};c=Lt.push({id:r,type:"dialog",dismiss:()=>(i(!1),!0)}),I.addEventListener("keydown",a,!0),l.querySelector(".b3-dialog__close")?.addEventListener("click",()=>i(!1)),l.querySelector(".b3-button--cancel")?.addEventListener("click",()=>i(!1)),l.querySelector(".b3-button--text")?.addEventListener("click",()=>i(!0)),l.addEventListener("click",d=>{d.target===l&&i(!1)}),I.body.appendChild(l)})}function Bn(t,e,n=""){return typeof I>"u"?Promise.resolve(null):new Promise(o=>{let r=!1,l=`lv-prompt-${ae.now()}-${Math.random().toString(36).slice(2,6)}`,c=I.createElement("div");c.className="b3-dialog__container lv-dialog",c.style.zIndex="100001",c.innerHTML=`
            <div class="b3-dialog" style="max-width: 440px; width: 90vw;">
                <div class="b3-dialog__header">
                    <div class="b3-dialog__title">${v(t)}</div>
                    <button class="b3-dialog__close" type="button" aria-label="关闭"><svg><use xlink:href="#iconClose"></use></svg></button>
                </div>
                <div class="b3-dialog__content" style="padding: 16px 20px; line-height: 1.5; font-size: 12.5px; color: var(--b3-theme-on-surface);">
                    <div style="margin-bottom: 8px;">${v(e)}</div>
                    <input type="text" class="b3-text-field fn__block" value="${v(n)}" style="width: 100%; box-sizing: border-box; padding: 6px 10px; font-size: 13px;" />
                </div>
                <div class="b3-dialog__action">
                    <button class="b3-button b3-button--cancel" type="button">取消</button>
                    <button class="b3-button b3-button--text" type="button">确定</button>
                </div>
            </div>
        `;let i=c.querySelector("input"),a=null,d=y=>{if(!r){r=!0;try{a?.()}catch{}a=null,I.removeEventListener("keydown",p,!0),c.remove(),o(y)}},p=y=>{y.isComposing||y.keyCode===229||(y.key==="Escape"?(y.preventDefault(),y.stopPropagation(),d(null)):y.key==="Enter"&&(y.preventDefault(),d(i?.value.trim()??null)))};a=Lt.push({id:l,type:"dialog",dismiss:()=>(d(null),!0)}),I.addEventListener("keydown",p,!0),c.querySelector(".b3-dialog__close")?.addEventListener("click",()=>d(null)),c.querySelector(".b3-button--cancel")?.addEventListener("click",()=>d(null)),c.querySelector(".b3-button--text")?.addEventListener("click",()=>d(i?.value.trim()??null)),c.addEventListener("click",y=>{y.target===c&&d(null)}),I.body.appendChild(c),Pe(()=>{i?.focus(),i?.select()},50)})}function wt(){let t="doc-titles",e=[],n=[],o=[],r={removedCount:0,duplicateGroups:0,details:[]},l=[],c=[],i=[],a="",d=6,p="all",y=!0,m=!1,S=!1,E=!1,T=null,P=null,j=null,D=new Map,g=()=>{try{P?.abort()}catch{}P=null;try{j?.destroy()}catch{}j=null,E=!1},$=()=>{for(let f of D.values()){try{f.ctrl?.abort()}catch{}try{f.handle?.destroy()}catch{}}D.clear()},b=xt();vt({icon:"🧹",title:"全思源文档查重与对账治理",badgeHtml:'<span class="lv-qw-badge">全库级自愈中枢 v3.0</span>',onBeforeClose:()=>{g(),$()},bodyHtml:`
            <div class="lv-conflict-top-bar" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                <div class="lv-reconcile-stats" style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">
                    <span class="lv-reconcile-stat-chip lv-stat-titles" title="全库检测到的同名文档组数">📑 同名文档: <b class="lv-stat-titles-val">...</b></span>
                    <span class="lv-reconcile-stat-chip lv-stat-empty" style="color:#ef4444;" title="内容为 0 字且无子文档的误建空壳">⚪ 0字空壳: <b class="lv-stat-empty-val">...</b></span>
                    <span class="lv-reconcile-stat-chip lv-stat-conflicts" style="color:#d97706;" title="多端同步冲突文档">⚡ 同步冲突: <b class="lv-stat-conflicts-val">...</b></span>
                    <span class="lv-reconcile-stat-chip lv-stat-orphans" style="color:#2563eb;" title="误建在插件专属本的孤立日记">📅 孤立日记: <b class="lv-stat-orphans-val">...</b></span>
                </div>
                <div style="display:flex;gap:6px;align-items:center;">
                    <button type="button" class="lv-qw-tag-chip lv-ai-health-btn" style="padding:3px 9px;font-size:11px;color:#7c3aed;background:rgba(124,58,237,0.08);border:1px solid rgba(124,58,237,0.25);font-weight:700;">🤖 AI 全景体检</button>
                    <button type="button" class="lv-qw-tag-chip lv-export-audit-btn" style="padding:3px 9px;font-size:11px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));">📄 导出对账单</button>
                </div>
            </div>
            <div class="lv-ai-health-container" style="display:none;margin-bottom:8px;padding:12px 14px;border-radius:10px;background:linear-gradient(135deg,rgba(124,58,237,0.05) 0%,rgba(37,99,235,0.05) 100%);border:1px solid rgba(124,58,237,0.2);"></div>
            <div class="lv-conflict-tabs" style="display:flex;gap:6px;margin-bottom:8px;border-bottom:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));padding-bottom:6px;align-items:center;overflow-x:auto;">
                <button type="button" class="lv-conflict-tab active" data-tab="doc-titles">📑 全库同名文档 <span class="lv-dup-tab-badge lv-dup-badge-titles" style="font-size:10px;padding:1px 5px;border-radius:10px;background:rgba(15,23,42,0.06);margin-left:2px;">...</span></button>
                <button type="button" class="lv-conflict-tab" data-tab="sync-conflict">⚡ 同步冲突与对账 <span class="lv-dup-tab-badge lv-dup-badge-conflicts" style="font-size:10px;padding:1px 5px;border-radius:10px;background:rgba(15,23,42,0.06);margin-left:2px;">...</span></button>
                <button type="button" class="lv-conflict-tab" data-tab="doc-blocks">📝 当前文档排重 <span class="lv-dup-tab-badge lv-dup-badge-blocks" style="font-size:10px;padding:1px 5px;border-radius:10px;background:rgba(15,23,42,0.06);margin-left:2px;">...</span></button>
                <button type="button" class="lv-conflict-tab" data-tab="whitelist">🛡️ 忽略白名单 <span class="lv-dup-tab-badge lv-dup-badge-whitelist" style="font-size:10px;padding:1px 5px;border-radius:10px;background:rgba(15,23,42,0.06);margin-left:2px;">0</span></button>
            </div>
            <div class="lv-conflict-tab-view" style="min-height:220px;max-height:60vh;overflow-y:auto;display:flex;flex-direction:column;gap:8px;font-size:12px;">
                <div style="text-align:center;padding:28px;color:var(--lv-lp-text-sub,#64748b);">⏳ 正在深度检索思源全库…</div>
            </div>
            <div class="lv-conflict-result" style="display:none;margin-top:8px;padding:8px 12px;border-radius:8px;font-size:11.5px;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);color:var(--lv-lp-text,#0f172a);"></div>
        `,primaryLabel:"一键清理全库 0 字空壳",secondaryLabel:"重新检测",onSave:async(f,K,ve)=>{if(ve){se();return}let be=f?.textContent||"一键安全治理";f&&(f.textContent="治理执行中…");try{if(t==="doc-titles"){let H=e.reduce((s,M)=>s+M.docs.filter(B=>B.id!==M.recommendedKeepId&&B.length===0&&(B.childCount||0)===0).length,0);if(H===0){N.capsule({source:"查重对账",message:"全库暂无可安全清理的 0 字空壳同名副本",duration:2500,level:"info",archive:!1}),f&&(f.textContent=be);return}if(!await zt("🧹 0字空壳安全清理",`系统检测到全库共有 ${H} 篇 0 字且无子文档的误建空壳副本！

这些空壳通常因误触新建或大纲占位产生，清理后将移入废纸篓（可随时撤销还原），并完整保留已有正文的真身。

确认立即清理？`)){f&&(f.textContent=be);return}let F=await ke.cleanAllEmptyShells(e);if(K(),typeof q<"u")try{q.dispatchEvent(new tn("lv-dedup:reconciled",{detail:{mode:"doc-titles",count:F.cleanedCount,at:new ae().toISOString()}}))}catch{}N.capsule({source:"文档查重",message:F.cleanedCount>0?`🧹 清理完成：已将 ${F.cleanedCount} 篇 0 字空壳副本移入废纸篓`:"全库文档名称唯一，无需清理",duration:3500,level:"success",archive:!1})}else if(t==="doc-blocks"){if(!b?.id){N.capsule({source:"段落排重",message:"未检测到活跃打开的文档",duration:2500,level:"warn",archive:!1});return}let H=await ke.deduplicateDocBlocks(b.id,d);if(K(),typeof q<"u")try{q.dispatchEvent(new tn("lv-dedup:reconciled",{detail:{mode:"doc-blocks",count:H.removedCount,at:new ae().toISOString()}}))}catch{}N.capsule({source:"段落排重",message:H.removedCount>0?`🧹 清理完成：已从《${b.title}》剔除 ${H.removedCount} 处重复块！`:"当前文档内容唯一，无重复块",duration:3500,level:"success",archive:!1})}else if(t==="sync-conflict"){let H=0;for(let M of o)await ke.safeRemoveDocToRecycle(M.id,M.box)&&H++;let U=await ke.deduplicateDailyLifeLogs(void 0,!1),F=0;for(let M of l)if(M.docIds.length>1){let B=M.docIds.slice(1);for(let k of B){let L=M.docs?.find(O=>O.id===k);await ke.safeRemoveDocToRecycle(k,L?.box)&&F++}}K();let s=H+U.removedCount+F;if(typeof q<"u")try{q.dispatchEvent(new tn("lv-dedup:reconciled",{detail:{mode:"sync-conflict",count:s,at:new ae().toISOString()}}))}catch{}N.capsule({source:"对账治理",message:s>0?`🧹 治理完成：已清理 ${H} 篇冲突分叉、${U.removedCount} 条重复流水、${F} 篇冗余剪藏！`:"全库同步与记事状态极佳，无冗余数据！",duration:3800,level:"success",archive:!1})}else K()}catch{f&&(f.textContent=be),N.capsule({source:"查重对账",message:"去重执行异常，请稍后重试",duration:2500,level:"error",archive:!1})}}});let A=typeof I<"u"?I.getElementById("lv-quick-workspace-mask"):null,Q=A?.querySelector(".lv-qw-card");Q&&(Q.style.width="min(1060px, 96vw)",Q.style.maxWidth="1060px");let oe=A?.querySelector(".lv-conflict-tab-view"),fe=A?.querySelector(".lv-qw-btn-primary"),ie=A?.querySelector(".lv-ai-health-container"),Y=()=>{let f=A?.querySelector(".lv-dup-badge-titles"),K=A?.querySelector(".lv-dup-badge-blocks"),ve=A?.querySelector(".lv-dup-badge-conflicts"),be=A?.querySelector(".lv-dup-badge-whitelist"),H=Un(),U=e.filter(L=>!L.isBenign&&!L.isIgnored).length;f&&(f.textContent=String(U)),K&&(K.textContent=String(i.length)),ve&&(ve.textContent=String(o.length+r.duplicateGroups+l.length+c.length)),be&&(be.textContent=String(H.size));let F=e.reduce((L,O)=>L+O.docs.filter(ee=>ee.id!==O.recommendedKeepId&&ee.length===0&&(ee.childCount||0)===0).length,0),s=A?.querySelector(".lv-stat-titles-val"),M=A?.querySelector(".lv-stat-empty-val"),B=A?.querySelector(".lv-stat-conflicts-val"),k=A?.querySelector(".lv-stat-orphans-val");if(s&&(s.textContent=`${e.length}组`),M&&(M.textContent=`${F}篇`),B&&(B.textContent=`${o.length}篇`),k&&(k.textContent=`${c.length}篇`),fe)if(t==="doc-titles")fe.textContent=F>0?`🧹 一键清理全库 0 字空壳 (${F}篇)`:"全库同名状态受控";else if(t==="sync-conflict"){let L=o.length>0||r.duplicateGroups>0||l.length>0;fe.textContent=L?"一键安全治理清洗":"同步状态极佳"}else t==="doc-blocks"?fe.textContent=i.length>0?`清理当前文档 ${i.length} 组重复`:"文档内容健康":fe.textContent="完成"},ue=()=>{if(ie){if(!S){ie.style.display="none";return}if(ie.style.display="block",E){(!j||j.element?.parentElement!==ie)&&(j?.destroy(),j=ao(ie,{scenario:"doc-judge",compact:!0,title:"🤖 AI 全库文档架构健康度诊断中",cancelLabel:"⏹ 取消诊断",signal:P?.signal,onCancel:()=>{g(),S=!1,ue()}}));return}j?.destroy(),j=null,T&&(ie.innerHTML=`
                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px;">
                    <div style="display:flex;align-items:center;gap:6px;">
                        <span style="font-weight:700;color:#7c3aed;">🤖 全库对账健康度 AI 诊断简报</span>
                        <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(124,58,237,0.1);color:#7c3aed;font-weight:600;">双引擎参谋</span>
                    </div>
                    <button type="button" class="lv-qw-tag-chip lv-close-health-btn" style="padding:1px 6px;font-size:10px;">收起</button>
                </div>
                ${T.summaryHtml}
            `)}},W=()=>{if(oe)if($(),Y(),ue(),A?.querySelectorAll(".lv-conflict-tab").forEach(f=>{f.classList.toggle("active",f.getAttribute("data-tab")===t)}),t==="doc-titles"){if(e.length===0){oe.innerHTML='<div style="text-align:center;padding:36px 16px;color:#10b981;font-weight:600;">🎉 全库检测通过：全库所有文档标题唯一，无任何同名重复分叉！</div>';return}let f=a.trim().toLowerCase(),K=e;f&&(K=K.filter(s=>s.title.toLowerCase().includes(f)||s.docs.some(M=>M.hpath.toLowerCase().includes(f)))),m||(K=K.filter(s=>!s.isIgnored)),y&&(K=K.filter(s=>!s.isBenign)),p==="empty"?K=K.filter(s=>s.hasEmptyShell):p==="fork"&&(K=K.filter(s=>s.isSuspectedFork));let ve=e.filter(s=>s.isBenign).length,be=e.filter(s=>s.hasEmptyShell).length,H=e.filter(s=>s.isSuspectedFork&&!s.isBenign).length,U=e.filter(s=>s.isIgnored).length;n=K,oe.innerHTML=`
                <div style="display:flex;gap:6px;margin-bottom:6px;align-items:center;flex-wrap:wrap;">
                    <input type="search" class="lv-dup-search-input" placeholder="🔍 快速过滤同名文档（输入标题或路径关键字）…" value="${v(a)}" style="flex:1;min-width:200px;box-sizing:border-box;padding:6px 10px;border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));background:var(--lv-lp-card-bg,#fff);font-size:11.5px;color:var(--lv-lp-text,#0f172a);outline:none;">
                    <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
                        <button type="button" class="lv-reconcile-filter-chip ${p==="all"?"active":""}" data-cat="all">全部 (${e.length})</button>
                        <button type="button" class="lv-reconcile-filter-chip ${p==="empty"?"active":""}" data-cat="empty" style="${be>0?"color:#ef4444;":""}">⚪ 仅看含空壳 (${be})</button>
                        <button type="button" class="lv-reconcile-filter-chip ${p==="fork"?"active":""}" data-cat="fork" style="${H>0?"color:#d97706;":""}">⚠️ 仅看疑似分叉 (${H})</button>
                        <button type="button" class="lv-qw-tag-chip lv-toggle-benign-filter-btn" style="padding:4px 9px;font-size:11px;white-space:nowrap;${y?"background:rgba(16,185,129,0.12);color:#059669;border-color:rgba(16,185,129,0.3);font-weight:700;":""}" title="点击切换是否隐藏月份（如11月）、年份（如2024）等合法同名结构">🟢 ${y?`已排除 ${ve} 组时间/结构同名`:"显示全部 (含月份/年份)"}</button>
                        ${U>0?`<button type="button" class="lv-qw-tag-chip lv-toggle-ignored-filter-btn" style="padding:4px 9px;font-size:11px;${m?"background:rgba(37,99,235,0.1);color:#2563eb;font-weight:700;":""}">🛡️ ${m?"已显示白名单":`查看已忽略 (${U})`}</button>`:""}
                    </div>
                </div>
                <div class="lv-restore-warn" style="font-size:11px;margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                    <div>
                        全库共发现 <strong>${e.length}</strong> 组同名文档${ve>0&&y?`（已智能保护并隐去 <strong>${ve}</strong> 组月份/年份/章节结构名）`:""}。系统支持充分内容比对与增量合并，独立主题请勿误删。
                    </div>
                    <div style="font-size:10.5px;opacity:.8;">
                        💡 提示：点击【⚖️ 双栏对比】或【🤖 AI 研判】可一键采纳合并/改名建议
                    </div>
                </div>
                ${K.length===0?`
                    <div style="text-align:center;padding:28px;color:var(--lv-lp-text-sub,#64748b);">当前筛选视图下无匹配的疑似重复同名文档</div>
                `:K.map((s,M)=>{let B=`g_${M}_`+v(s.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_").slice(0,32),k=s.docs.filter(L=>L.id!==s.recommendedKeepId&&L.length===0&&(L.childCount||0)===0);return`
                        <div style="padding:9px 12px;border-radius:9px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.1));display:flex;flex-direction:column;gap:7px;">
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                                <div style="display:flex;align-items:center;gap:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:200px;">
                                    <span style="font-weight:700;font-size:12.5px;color:var(--lv-lp-text);">《${v(s.title)}》</span>
                                    <span style="font-size:10px;opacity:.75;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft);color:var(--lv-lp-accent);">${s.count} 篇同名</span>
                                    ${s.isBenign?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.12);color:#059669;font-weight:600;">🟢 时间/结构目录（合法同名）</span>':""}
                                    ${s.isContentDivergent?`<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(245,158,11,0.12);color:#d97706;font-weight:600;" title="${v(s.divergenceReason||"")}">💡 路径/内容独立 (建议保留两者)</span>`:""}
                                    ${s.hasEmptyShell?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(239,68,68,0.12);color:#ef4444;font-weight:600;">⚪ 含 0 字空壳</span>':""}
                                    ${s.isSuspectedFork?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(217,119,6,0.12);color:#d97706;font-weight:600;">⚠️ 疑似版本分叉</span>':""}
                                    ${s.isIgnored?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(100,116,139,0.12);color:#475569;font-weight:600;">🛡️ 已加白名单</span>':""}
                                </div>
                                <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;flex-wrap:wrap;">
                                    <button type="button" class="lv-qw-tag-chip lv-group-diff-btn" data-group-index="${M}" data-drawer-id="${B}" data-group-title="${v(s.title)}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);">⚖️ 双栏对比</button>
                                    <button type="button" class="lv-qw-tag-chip lv-group-ai-judge-btn" data-group-index="${M}" data-drawer-id="${B}" data-group-title="${v(s.title)}" style="padding:2px 8px;font-size:10.5px;color:#7c3aed;background:rgba(124,58,237,0.08);border:1px solid rgba(124,58,237,0.25);font-weight:700;" title="调动 AI 深入分析语义关系并给出可一键采纳的处置方案">🤖 AI 研判</button>
                                    ${s.isIgnored?`
                                        <button type="button" class="lv-qw-tag-chip lv-toggle-whitelist-group-btn" data-group-index="${M}" data-group-title="${v(s.title)}" data-action="remove" style="padding:2px 8px;font-size:10.5px;color:#64748b;">↩️ 移出白名单</button>
                                    `:`
                                        <button type="button" class="lv-qw-tag-chip lv-toggle-whitelist-group-btn" data-group-index="${M}" data-group-title="${v(s.title)}" data-action="add" style="padding:2px 8px;font-size:10.5px;color:#475569;" title="将本组加入白名单，后续体检不再提示同名">🛡️ 保持现状(忽略)</button>
                                    `}
                                    ${k.length>0?`
                                        <button type="button" class="lv-qw-tag-chip lv-clean-group-empty-btn" data-group-index="${M}" data-group-title="${v(s.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);font-weight:700;">⚪ 清理本组空壳</button>
                                    `:""}
                                    ${s.isBenign?"":`<button type="button" class="lv-qw-tag-chip lv-group-recycle-btn" data-group-index="${M}" data-group-title="${v(s.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);">🧹 清理本组副本</button>`}
                                </div>
                            </div>
                            <div class="lv-diff-drawer-${B}" style="display:none;padding:10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px dashed var(--lv-lp-accent);font-size:11px;"></div>
                            <div class="lv-ai-drawer-${B}" style="display:none;padding:10px 12px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid rgba(124,58,237,0.3);font-size:11px;box-shadow:0 2px 10px rgba(124,58,237,0.06);"></div>
                            <div style="display:flex;flex-direction:column;gap:5px;">
                                ${s.docs.map(L=>{let O=L.id===s.recommendedKeepId,ee=L.length===0&&(L.childCount||0)===0;return`
                                        <div class="lv-doc-entry-row" data-doc-id="${L.id}" data-doc-box="${L.box}" style="display:flex;flex-direction:column;padding:6px 9px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid ${O&&!s.isBenign?"#10b981":"var(--lv-lp-border)"};font-size:11px;">
                                            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                                                <div style="flex:1;min-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                                                    ${s.isBenign?'<span style="color:#059669;font-weight:600;margin-right:4px;">[📁 目录节点]</span>':O?'<span style="color:#10b981;font-weight:700;margin-right:4px;">[🌟 推荐真身]</span>':'<span style="color:#94a3b8;margin-right:4px;">[副本]</span>'}
                                                    <span style="opacity:.85;font-weight:600;" title="${v(L.hpath)}">${v(L.hpath||"/"+L.id)}</span>
                                                    <span style="opacity:.55;margin-left:6px;font-size:10.5px;">(${L.length} 字 · ${sn(L.updated)})</span>
                                                    ${ee?'<span style="font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(239,68,68,0.12);color:#ef4444;font-weight:700;margin-left:4px;" title="此文档内容为 0 字且无子文档，属于误建空壳">⚪ 0字空壳</span>':""}
                                                    ${(L.childCount||0)>0?`<span style="font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(245,158,11,0.12);color:#d97706;font-weight:600;margin-left:4px;" title="此文档下含有 ${L.childCount} 篇子文档，移入回收站将同时级联移动！">📁 含 ${L.childCount} 篇子文档</span>`:""}
                                                </div>
                                                <div style="display:flex;gap:4px;flex-shrink:0;">
                                                    ${!O&&!s.isBenign?`<button type="button" class="lv-qw-tag-chip lv-set-keep-btn" data-group-index="${M}" data-group-title="${v(s.title)}" data-doc-id="${L.id}" style="padding:2px 6px;font-size:10px;color:var(--lv-lp-accent);">设为真身</button>`:""}
                                                    <button type="button" class="lv-qw-tag-chip lv-rename-doc-btn" data-doc-id="${L.id}" data-doc-box="${L.box}" data-doc-title="${v(s.title)}" style="padding:2px 6px;font-size:10px;color:#475569;" title="重命名此文档标题以消除同名混淆">✏️ 改名</button>
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-snippet-btn" data-doc-id="${L.id}" style="padding:2px 7px;font-size:10.5px;">👁 摘要</button>
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${L.id}" style="padding:2px 7px;font-size:10.5px;">打开</button>
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${L.id}" data-doc-box="${L.box}" style="padding:2px 6px;font-size:11px;" title="思源原生菜单 (右键/重命名/移动/历史/导出)">⋯</button>
                                                    ${s.isBenign?"":`<button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${L.id}" data-doc-box="${L.box}" data-child-count="${L.childCount||0}" data-doc-title="${v(s.title)}" style="padding:2px 7px;font-size:10.5px;color:#ef4444;">移入回收站</button>`}
                                                </div>
                                            </div>
                                            <div class="lv-snippet-drawer-${L.id}" style="display:none;margin-top:5px;padding:5px 8px;border-radius:4px;background:rgba(15,23,42,0.03);font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);border-left:2px solid var(--lv-lp-accent);word-break:break-all;"></div>
                                        </div>
                                    `}).join("")}
                            </div>
                        </div>
                    `}).join("")}
            `;let F=oe.querySelector(".lv-dup-search-input");F&&F.addEventListener("input",()=>{a=F.value,W();let s=oe.querySelector(".lv-dup-search-input");s&&(s.focus(),s.setSelectionRange(s.value.length,s.value.length))})}else if(t==="sync-conflict")oe.innerHTML=`
                <div class="lv-restore-warn" style="font-size:11px;margin-bottom:6px;">
                    💡 多端并发记事时，两端生成的 Block ID 独立，思源三向合并会自动保留双方内容，偶发重复追加。小驴对账中枢可在毫秒级定位分叉，支持增量合并与智能规范改名。
                </div>
                <div style="padding:10px 12px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                        <strong>1. 同步冲突分叉文档 (Conflict Docs)</strong>
                        <div style="display:flex;align-items:center;gap:6px;">
                            <span style="font-weight:600;color:${o.length>0?"#ef4444":"#10b981"};">${o.length>0?`⚠️ 发现 ${o.length} 篇`:"✓ 无冲突"}</span>
                            ${o.length>0?'<button type="button" class="lv-qw-tag-chip lv-recycle-all-conflicts-btn" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);">🧹 清理所有冲突分叉</button>':""}
                        </div>
                    </div>
                    ${o.length===0?`
                        <div style="font-size:11px;color:#10b981;">✓ 全库未检测到因同步分叉生成的带 (冲突) 后缀文档。</div>
                    `:`
                        <div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                            ${o.map(f=>{let K=cn.judgeConflictPair(f);return`
                                <div class="lv-doc-entry-row" data-doc-id="${f.id}" data-doc-box="${f.box}" style="display:flex;flex-direction:column;gap:4px;padding:6px 9px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid rgba(239,68,68,0.25);font-size:11px;">
                                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                                        <div style="flex:1;min-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                                            <span style="color:#ef4444;font-weight:700;">[⚡ 冲突版]</span>
                                            <span style="opacity:.85;font-weight:600;" title="${v(f.title)}">${v(f.title)}</span>
                                            <span style="opacity:.5;margin-left:6px;font-size:10.5px;">(${f.length||0} 字 · ${sn(f.updated)})</span>
                                        </div>
                                        <div style="display:flex;gap:4px;flex-shrink:0;">
                                            ${f.baseDocId?`
                                                <button type="button" class="lv-qw-tag-chip lv-conflict-merge-btn" data-conflict-id="${f.id}" data-base-id="${f.baseDocId}" style="padding:2px 8px;font-size:10.5px;color:#2563eb;background:rgba(37,99,235,0.08);border:1px solid rgba(37,99,235,0.25);font-weight:700;">🔄 增量合并进原件</button>
                                            `:""}
                                            <button type="button" class="lv-qw-tag-chip lv-conflict-rename-btn" data-doc-id="${f.id}" data-doc-box="${f.box}" data-suggested-title="${v(K.suggestedTitle)}" style="padding:2px 7px;font-size:10.5px;color:#475569;">✏️ 规范改名</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${f.id}" style="padding:2px 7px;font-size:10.5px;">打开对比</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${f.id}" data-doc-box="${f.box}" style="padding:2px 6px;font-size:11px;" title="思源原生菜单">⋯</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${f.id}" data-doc-box="${f.box}" style="padding:2px 7px;font-size:10.5px;color:#ef4444;">移入回收站</button>
                                        </div>
                                    </div>
                                    ${f.baseDocId?`
                                        <div style="font-size:10.5px;padding:3px 6px;border-radius:4px;background:rgba(16,185,129,0.06);color:#059669;display:flex;align-items:center;gap:6px;">
                                            <span>✓ 已匹配原件真身：《${v(f.baseDocTitle||"")}》(${f.baseDocLength||0}字 · \`${v(f.baseDocHPath||"")}\`)</span>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${f.baseDocId}" style="padding:1px 5px;font-size:9.5px;">打开原件</button>
                                        </div>
                                    `:`
                                        <div style="font-size:10px;color:var(--lv-lp-text-sub);">ℹ️ 全库未检索到同名原件文档（可能已被移动或改名），建议人工查阅</div>
                                    `}
                                    <div style="font-size:10px;padding:3px 6px;border-radius:4px;background:rgba(124,58,237,0.06);color:#6d28d9;">
                                        🤖 <strong>AI 参谋建议：</strong>${v(K.recommendation)}
                                    </div>
                                </div>
                            `}).join("")}
                        </div>
                    `}
                </div>
                <div style="padding:10px 12px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                        <strong>2. 跨笔记本分立孤立日记 (Orphan Daily Notes)</strong>
                        <div style="display:flex;align-items:center;gap:6px;">
                            <span style="font-weight:600;color:${c.length>0?"#f59e0b":"#10b981"};">${c.length>0?`⚠️ 发现 ${c.length} 篇分立日记`:"✓ 无孤立日记"}</span>
                            ${c.length>1?'<button type="button" class="lv-qw-tag-chip lv-batch-merge-orphans-btn" style="padding:2px 8px;font-size:10.5px;color:#2563eb;background:rgba(37,99,235,0.08);border:1px solid rgba(37,99,235,0.25);font-weight:700;">🔄 一键归并所有孤立日记</button>':""}
                        </div>
                    </div>
                    ${c.length===0?`
                        <div style="font-size:11px;color:#10b981;">✓ 全生态日记路径规范，无误建在插件专属本的孤立日记。</div>
                    `:`
                        <div style="display:flex;flex-direction:column;gap:5px;max-height:200px;overflow-y:auto;">
                            ${c.map(f=>{let K=cn.judgeOrphanDailyNote(f);return`
                                <div style="display:flex;flex-direction:column;gap:4px;padding:6px 8px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid rgba(245,158,11,0.25);font-size:11px;">
                                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                                        <div style="display:flex;align-items:center;gap:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:70%;">
                                            <span style="font-weight:700;color:#d97706;">📅 ${v(f.date)}</span>
                                            <span style="font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(100,116,139,0.12);color:#475569;">${v(f.boxName)}</span>
                                            ${f.isEmpty?'<span style="font-size:10px;color:#94a3b8;">(0字空占位)</span>':`<span style="font-size:10px;color:#059669;font-weight:600;">(含 ${f.pendingBlocksCount||1} 笔流水 · ${f.length}字)</span>`}
                                        </div>
                                        <div style="display:flex;gap:4px;flex-shrink:0;">
                                            <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${f.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                            <button type="button" class="lv-qw-tag-chip lv-merge-orphan-daily-btn" data-orphan-id="${f.id}" style="padding:2px 8px;font-size:10.5px;color:#2563eb;background:rgba(37,99,235,0.08);border:1px solid rgba(37,99,235,0.25);font-weight:700;">${f.isEmpty?"🧹 清理空占位":"🔄 一键合并进主日记"}</button>
                                        </div>
                                    </div>
                                    <div style="font-size:10.5px;color:var(--lv-lp-text-sub);background:rgba(15,23,42,0.02);padding:4px 6px;border-radius:4px;word-break:break-all;">
                                        ${v(f.snippet)}
                                    </div>
                                    <div style="font-size:10px;padding:3px 6px;border-radius:4px;background:rgba(124,58,237,0.06);color:#6d28d9;">
                                        🤖 <strong>AI 参谋建议：</strong>${v(K.recommendation)}
                                    </div>
                                    <div style="font-size:10px;color:${f.mainDocId?"#10b981":"#64748b"};display:flex;align-items:center;gap:4px;">
                                        ${f.mainDocId?`✓ 对应主日记已就绪 (${f.mainDocLength||0}字)`:"ℹ️ 主日记尚未生成（合并时将自动初始化主日记）"}
                                    </div>
                                </div>
                            `}).join("")}
                        </div>
                    `}
                </div>
                <div style="padding:10px 12px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;">
                        <strong>3. 今日日记重复 LifeLog 流水</strong>
                        <div style="display:flex;align-items:center;gap:6px;">
                            <span style="font-weight:600;color:${r.duplicateGroups>0?"#f59e0b":"#10b981"};">${r.duplicateGroups>0?`⚠️ 发现 ${r.duplicateGroups} 组重复`:"✓ 无重复"}</span>
                            ${r.duplicateGroups>0?'<button type="button" class="lv-qw-tag-chip lv-clean-lifelog-btn" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);">🧹 清洗重复流水</button>':""}
                        </div>
                    </div>
                    <div style="font-size:11px;color:var(--lv-lp-text-sub);">${r.duplicateGroups>0?`重复流水：${r.details.join("；")}`:"今日日记各端记事顺序唯一，无时间戳或内容重复块。"}</div>
                </div>
                <div style="padding:10px 12px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;">
                        <strong>4. 读库重复网页剪藏 (Duplicate Clips)</strong>
                        <span style="font-weight:600;color:${l.length>0?"#f59e0b":"#10b981"};">${l.length>0?`⚠️ 发现 ${l.length} 组重复`:"✓ 无重复"}</span>
                    </div>
                    ${l.length===0?`
                        <div style="font-size:11px;color:#10b981;">✓ 读库文章 URL 指纹唯一，无多端重复剪藏收录。</div>
                    `:`
                        <div style="display:flex;flex-direction:column;gap:4px;max-height:160px;overflow-y:auto;">
                            ${l.map(f=>`
                                <div style="display:flex;flex-direction:column;gap:4px;padding:6px 8px;border-radius:5px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border);font-size:11px;">
                                    <div style="display:flex;justify-content:space-between;align-items:center;">
                                        <span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:70%;" title="${v(f.url)}">🌐 ${v(f.url)}</span>
                                        <button type="button" class="lv-qw-tag-chip lv-recycle-clip-group-btn" data-clip-url="${v(f.url)}" style="padding:2px 7px;font-size:10px;color:#ef4444;">清理冗余剪藏</button>
                                    </div>
                                    <div style="display:flex;flex-direction:column;gap:2px;">
                                        ${(f.docs||[]).map((K,ve)=>`
                                            <div style="display:flex;justify-content:space-between;align-items:center;padding:2px 6px;border-radius:4px;background:rgba(15,23,42,0.02);font-size:10.5px;">
                                                <span style="opacity:.85;">${ve===0?"[🌟 推荐保留] ":"[副本] "}《${v(K.title)}》</span>
                                                <div style="display:flex;gap:4px;">
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${K.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                                    ${ve>0?`<button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${K.id}" data-doc-box="${K.box}" style="padding:1px 5px;font-size:10px;color:#ef4444;">移入回收站</button>`:""}
                                                </div>
                                            </div>
                                        `).join("")}
                                    </div>
                                </div>
                            `).join("")}
                        </div>
                    `}
                </div>
            `;else if(t==="doc-blocks"){if(!b?.id){oe.innerHTML=`
                    <div style="text-align:center;padding:36px 16px;color:var(--lv-lp-text-sub,#64748b);">
                        💡 请先在思源笔记中打开需要排重的长文档，然后再次点击查重对账。<br>
                        <span style="font-size:11px;opacity:.75;margin-top:6px;display:inline-block;">支持扫描长文内重复粘贴的段落、列表、代码块并一键保留首块。</span>
                    </div>
                `;return}if(i.length===0){oe.innerHTML=`
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;">
                        <span style="color:var(--lv-lp-text-sub);">排重敏感度：</span>
                        <div style="display:flex;gap:4px;">
                            <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${d===6?"active":""}" data-len="6" style="padding:2px 7px;font-size:10.5px;${d===6?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥6字 (默认)</button>
                            <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${d===15?"active":""}" data-len="15" style="padding:2px 7px;font-size:10.5px;${d===15?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥15字 (长句)</button>
                            <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${d===30?"active":""}" data-len="30" style="padding:2px 7px;font-size:10.5px;${d===30?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥30字 (段落)</button>
                        </div>
                    </div>
                    <div style="padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);margin-bottom:8px;">
                        当前聚焦文档：<strong>《${v(b.title)}》</strong>
                    </div>
                    <div style="text-align:center;padding:28px 16px;color:#10b981;font-weight:600;">
                        🎉 文档内容健康度极佳！未检测到任何重复粘贴的段落或列表块（阈值 ≥${d}字）。
                    </div>
                `;return}oe.innerHTML=`
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;">
                    <span style="color:var(--lv-lp-text-sub);">排重敏感度：</span>
                    <div style="display:flex;gap:4px;">
                        <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${d===6?"active":""}" data-len="6" style="padding:2px 7px;font-size:10.5px;${d===6?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥6字 (默认)</button>
                        <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${d===15?"active":""}" data-len="15" style="padding:2px 7px;font-size:10.5px;${d===15?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥15字 (长句)</button>
                        <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${d===30?"active":""}" data-len="30" style="padding:2px 7px;font-size:10.5px;${d===30?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥30字 (段落)</button>
                    </div>
                </div>
                <div style="padding:8px 12px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11.5px;">
                    目标文档：<strong>《${v(b.title)}》</strong> · 发现 <strong>${i.length}</strong> 组重复块（预计可精简 <strong>${i.reduce((f,K)=>f+(K.blockIds.length-1),0)}</strong> 处冗余，约 <strong>${i.reduce((f,K)=>f+(K.blockIds.length-1)*K.content.length,0)}</strong> 字）：
                </div>
                ${i.map(f=>`
                    <div style="padding:8px 10px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;display:flex;flex-direction:column;gap:5px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                            <span style="color:var(--lv-lp-accent);font-weight:600;">${Vo(f.type)} · 重复出现 ${f.count} 次</span>
                            <div style="display:flex;gap:4px;">
                                <button type="button" class="lv-qw-tag-chip lv-block-single-dedup-btn" data-block-ids="${f.blockIds.join(",")}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent);">🧹 单组排重</button>
                                <button type="button" class="lv-qw-tag-chip lv-block-locate-btn" data-block-id="${f.blockIds[0]}" data-root-id="${b.id}" style="padding:2px 7px;font-size:10.5px;">定位高亮</button>
                            </div>
                        </div>
                        <div style="background:var(--lv-lp-card-bg);padding:6px 8px;border-radius:5px;border:1px solid var(--lv-lp-border);word-break:break-all;color:var(--lv-lp-text);font-family:monospace;font-size:10.5px;">
                            ${v(f.content.slice(0,160))}${f.content.length>160?"…":""}
                        </div>
                    </div>
                `).join("")}
            `}else{let f=Array.from(Un());oe.innerHTML=`
                <div class="lv-restore-warn" style="font-size:11px;margin-bottom:8px;">
                    🛡️ 白名单中的同名文档组在全库体检中将保持现状并自动隐去，避免反复打扰。您可随时按需将其移出白名单恢复日常审计。
                </div>
                ${f.length===0?`
                    <div style="text-align:center;padding:36px 16px;color:var(--lv-lp-text-sub,#64748b);">
                        暂无白名单记录。在「全库同名文档」列表中点击【🛡️ 保持现状(忽略)】可将合法同名项加入此处。
                    </div>
                `:`
                    <div style="display:flex;flex-direction:column;gap:6px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;padding:4px 0;">
                            <span style="font-size:11.5px;font-weight:600;">当前已忽略同名文档 (${f.length} 个标题)：</span>
                            <button type="button" class="lv-qw-tag-chip lv-clear-whitelist-btn" style="padding:2px 8px;font-size:10.5px;color:#ef4444;">清空白名单</button>
                        </div>
                        ${f.map(K=>`
                            <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;">
                                <div style="display:flex;align-items:center;gap:6px;">
                                    <span style="color:#059669;font-weight:700;">🛡️ 《${v(K)}》</span>
                                    <span style="font-size:10px;color:var(--lv-lp-text-sub);">已设为免打扰</span>
                                </div>
                                <button type="button" class="lv-qw-tag-chip lv-whitelist-remove-item-btn" data-title="${v(K)}" style="padding:2px 7px;font-size:10px;color:#64748b;">移出白名单</button>
                            </div>
                        `).join("")}
                    </div>
                `}
            `}},se=async()=>{oe&&(oe.innerHTML='<div style="text-align:center;padding:32px;color:var(--lv-lp-accent);">🔍 正在全景分析思源全库文档与段落…</div>',e=await ke.scanDuplicateDocTitles(),o=await ke.scanConflictDocs(),r=await ke.deduplicateDailyLifeLogs(void 0,!0),l=await ke.findDuplicateClips(),c=await ke.scanOrphanDailyNotes(),b?.id&&(i=await ke.scanDocDuplicateBlocks(b.id,d)),W())},Z=f=>{if(!f)return;let K=f.getAttribute("data-group-index");if(K!==null){let be=Number(K);if(!isNaN(be)&&be>=0&&be<n.length)return n[be]}let ve=f.getAttribute("data-group-title");if(ve)return n.find(be=>be.title===ve)||e.find(be=>be.title===ve)},de=async(f,K,ve,be)=>{let H=K.docs.find(O=>O.id===K.recommendedKeepId)||K.docs[0];if(!H){f.style.display="none";return}let U=K.docs.filter(O=>O.id!==H.id),F=(be?U.find(O=>O.id===be):null)||U[0]||K.docs[1]||H;f.innerHTML=`
            <div style="text-align:center;padding:16px;color:var(--lv-lp-accent,#2563eb);display:flex;align-items:center;justify-content:center;gap:6px;">
                <span>⏳</span>
                <span>正在块级拉取两篇文档正文并进行 LCS 差异对账比对…</span>
            </div>
        `;let[s,M]=await Promise.all([ke.getDocContentBlocks(H.id,200),ke.getDocContentBlocks(F.id,200)]),B=qn(s,M),k=n.indexOf(K),L=U.length>1?`
            <div style="display:flex;align-items:center;gap:4px;">
                <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">对比副本:</span>
                <select class="lv-diff-cand-select" data-group-index="${k}" data-drawer-id="${ve}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.15));padding:2px 6px;border-radius:4px;font-size:11px;color:var(--lv-lp-text,#0f172a);cursor:pointer;max-width:200px;">
                    ${U.map(O=>`<option value="${O.id}" ${O.id===F.id?"selected":""}>${v(O.hpath||O.id)} (${O.length}字)</option>`).join("")}
                </select>
            </div>
        `:"";f.innerHTML=`
            <div style="display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;padding-bottom:6px;border-bottom:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-weight:700;font-size:12px;color:var(--lv-lp-text);">⚖️ 《${v(K.title)}》 差异对账 (LCS 块级比对)</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(37,99,235,0.08);color:var(--lv-lp-accent,#2563eb);font-weight:600;">相似度: ${B.similarityPercent}%</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.1);color:#059669;font-weight:600;">🟢 真身独有 ${B.uniqueCountA} 块 (${B.uniqueWordsA}字)</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(245,158,11,0.1);color:#d97706;font-weight:600;">🟠 副本独有 ${B.uniqueCountB} 块 (${B.uniqueWordsB}字)</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(15,23,42,0.05);color:var(--lv-lp-text-sub,#64748b);">⚪ 相同 ${B.identicalCount} 块</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;">
                        ${L}
                        <button type="button" class="lv-qw-tag-chip lv-close-diff-drawer-btn" data-drawer-id="${ve}" style="padding:1px 7px;font-size:10.5px;">收起</button>
                    </div>
                </div>

                <div class="lv-diff-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                    <div style="padding:6px 8px;border-radius:6px;background:rgba(16,185,129,0.04);border:1px solid rgba(16,185,129,0.25);">
                        <div style="display:flex;align-items:center;justify-content:space-between;">
                            <strong style="color:#059669;font-size:11.5px;">🌟 推荐真身 (${H.length} 字 · ${s.length} 块)</strong>
                            <div style="display:flex;gap:4px;">
                                <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${H.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${H.id}" data-doc-box="${H.box}" style="padding:1px 5px;font-size:10px;" title="原生菜单">⋯</button>
                            </div>
                        </div>
                        <div style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px;" title="${v(H.hpath)}">${v(H.hpath||"/"+H.id)}</div>
                    </div>
                    <div style="padding:6px 8px;border-radius:6px;background:rgba(245,158,11,0.04);border:1px solid rgba(245,158,11,0.25);">
                        <div style="display:flex;align-items:center;justify-content:space-between;">
                            <strong style="color:#d97706;font-size:11.5px;">📑 候选副本 (${F.length} 字 · ${M.length} 块)</strong>
                            <div style="display:flex;gap:4px;">
                                <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${F.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${F.id}" data-doc-box="${F.box}" style="padding:1px 5px;font-size:10px;" title="原生菜单">⋯</button>
                            </div>
                        </div>
                        <div style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px;" title="${v(F.hpath)}">${v(F.hpath||"/"+F.id)}</div>
                    </div>
                </div>

                <div class="lv-diff-rows-container" style="max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;padding:6px;background:rgba(15,23,42,0.02);border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11px;">
                    ${B.rows.length===0?`
                        <div style="text-align:center;padding:16px;color:var(--lv-lp-text-sub,#64748b);">两篇文档当前均暂无正文段落（或均为 0 字空壳）</div>
                    `:B.rows.map(O=>O.type==="identical"?`
                                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:3px 6px;border-radius:4px;background:rgba(15,23,42,0.02);opacity:0.65;font-size:10.5px;">
                                    <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${v(O.blockA.content)}"><span style="color:#64748b;">[相同]</span> ${v(O.blockA.content)}</div>
                                    <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${v(O.blockB.content)}"><span style="color:#64748b;">[相同]</span> ${v(O.blockB.content)}</div>
                                </div>
                            `:O.type==="diff"?`
                                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:4px 6px;border-radius:4px;background:rgba(15,23,42,0.03);">
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(239,68,68,0.06);border-left:2px solid #ef4444;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#ef4444;font-weight:700;margin-bottom:2px;">真身原段 (${O.blockA.type})</div>
                                        ${O.blockA.diffHtml||v(O.blockA.content)}
                                    </div>
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(16,185,129,0.06);border-left:2px solid #10b981;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#059669;font-weight:700;margin-bottom:2px;">副本修改 (${O.blockB.type})</div>
                                        ${O.blockB.diffHtml||v(O.blockB.content)}
                                    </div>
                                </div>
                            `:O.type==="unique_a"?`
                                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:4px 6px;border-radius:4px;background:rgba(15,23,42,0.03);">
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(16,185,129,0.06);border-left:2px solid #10b981;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#059669;font-weight:700;margin-bottom:2px;">+ 仅真身含有 (${O.blockA.type})</div>
                                        ${v(O.blockA.content)}
                                    </div>
                                    <div style="padding:6px;color:var(--lv-lp-text-sub,#64748b);font-style:italic;opacity:0.4;display:flex;align-items:center;">(副本缺失此段)</div>
                                </div>
                            `:`
                                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:4px 6px;border-radius:4px;background:rgba(15,23,42,0.03);">
                                    <div style="padding:6px;color:var(--lv-lp-text-sub,#64748b);font-style:italic;opacity:0.4;display:flex;align-items:center;">(真身缺失此段)</div>
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(245,158,11,0.06);border-left:2px solid #d97706;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#d97706;font-weight:700;margin-bottom:2px;">+ 仅副本含有 (${O.blockB.type})</div>
                                        ${v(O.blockB.content)}
                                    </div>
                                </div>
                            `).join("")}
                </div>

                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:4px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));flex-wrap:wrap;gap:6px;">
                    <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">💡 快捷处置建议：若副本含独有内容，推荐【增量合并】；若属于冗余分叉，可直接【移入回收站】</span>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;">
                        <button type="button" class="lv-qw-tag-chip lv-merge-pair-btn" data-keep-id="${H.id}" data-candidate-id="${F.id}" data-candidate-box="${F.box}" style="padding:3px 10px;font-size:11px;color:#2563eb;background:rgba(37,99,235,0.08);border:1px solid rgba(37,99,235,0.25);font-weight:700;">🔄 增量合并进真身</button>
                        <button type="button" class="lv-qw-tag-chip lv-set-keep-btn" data-group-index="${k}" data-group-title="${v(K.title)}" data-doc-id="${F.id}" style="padding:3px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);">🔄 设为真身</button>
                        <button type="button" class="lv-qw-tag-chip lv-rename-doc-btn" data-doc-id="${F.id}" data-doc-box="${F.box}" data-doc-title="${v(K.title)}" style="padding:3px 8px;font-size:10.5px;color:#475569;">✏️ 改名</button>
                        <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${F.id}" data-doc-box="${F.box}" data-child-count="${F.childCount||0}" data-doc-title="${v(K.title)}" style="padding:3px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.2);">🧹 移入回收站</button>
                    </div>
                </div>
            </div>
        `};A?.addEventListener("click",async f=>{let K=f.target?.closest(".lv-conflict-tab");if(K){f.stopPropagation(),ne(6),t=K.getAttribute("data-tab")||"doc-titles",W();return}let ve=f.target?.closest(".lv-reconcile-filter-chip");if(ve){f.stopPropagation(),ne(4),p=ve.getAttribute("data-cat")||"all",W();return}if(f.target?.closest(".lv-ai-health-btn")){if(f.stopPropagation(),ne(6),S=!S,!S&&E){g(),ue();return}if(S&&!T){g();let R=oo();P=R,E=!0,ue(),ke.aiSummarizeVaultHealth({dupDocGroups:e,conflictDocs:o,orphanDailyNotes:c,dupClips:l},{signal:R.signal}).then(X=>{R.signal.aborted||P!==R||!A?.isConnected||(P=null,j?.destroy(),j=null,T=X,E=!1,ue())}).catch(()=>{R.signal.aborted||P!==R||(g(),S=!1,ue())})}else ue();return}if(f.target?.closest(".lv-close-health-btn")){f.stopPropagation(),g(),S=!1,ue();return}let U=f.target?.closest(".lv-min-len-btn");if(U){f.stopPropagation(),ne(6),d=Number(U.getAttribute("data-len"))||6,b?.id&&oe&&(oe.innerHTML=`<div style="text-align:center;padding:32px;color:var(--lv-lp-accent);">🔍 正在按敏感度 ≥${d}字 检索重复块…</div>`,ke.scanDocDuplicateBlocks(b.id,d).then(R=>{i=R,W()}));return}let F=f.target?.closest(".lv-doc-jump-btn");if(F){f.stopPropagation();let R=F.getAttribute("data-doc-id");R&&Qe(R);return}let s=f.target?.closest(".lv-doc-recycle-btn");if(s){f.stopPropagation();let R=s.getAttribute("data-doc-id"),X=s.getAttribute("data-doc-box"),le=Number(s.getAttribute("data-child-count")||0);if(le>0&&typeof q<"u"){let pe=s.getAttribute("data-doc-title")||"该文档";if(!await zt("⚠️ 安全拦截告警",`文档《${pe}》下含有 ${le} 篇子文档！
移入废纸篓将同时级联移动这 ${le} 篇子文档。

请确认是否仍要移入回收站？`))return}R&&(ne(8),ke.safeRemoveDocToRecycle(R,X||void 0).then(pe=>{pe&&(N.capsule({source:"查重对账",message:"✓ 冗余副本已移入废纸篓（可随时撤销还原）",duration:2500,level:"info",archive:!1}),se())}));return}let M=f.target?.closest(".lv-set-keep-btn");if(M){f.stopPropagation(),ne(4);let R=Z(M),X=M.getAttribute("data-doc-id");R&&X&&(R.recommendedKeepId=X,W());return}let B=f.target?.closest(".lv-rename-doc-btn");if(B){f.stopPropagation(),ne(4);let R=B.getAttribute("data-doc-id"),X=B.getAttribute("data-doc-box"),le=B.getAttribute("data-doc-title")||"";if(R&&typeof q<"u"){let pe=await Bn("✏️ 文档区分改名",`请输入《${le}》的新标题（消除同名混淆）：`,`${le} (区分)`);if(pe&&pe.trim()&&pe.trim()!==le){B.disabled=!0,B.textContent="改名中…";let qe=await ke.renameDoc(R,pe.trim(),X||void 0);qe.ok?(N.capsule({source:"对账改名",message:`✓ 已成功改名为《${pe.trim()}》`,duration:2500,level:"success",archive:!1}),se()):(B.disabled=!1,B.textContent="✏️ 改名",N.capsule({source:"对账改名",message:`改名失败: ${qe.error||"未知错误"}`,duration:2500,level:"error",archive:!1}))}}return}let k=f.target?.closest(".lv-toggle-whitelist-group-btn");if(k){f.stopPropagation(),ne(6);let R=Z(k),X=R?.title||k.getAttribute("data-group-title"),le=k.getAttribute("data-action");X&&(le==="add"?(Go(X),N.capsule({source:"对账白名单",message:`✓ 已将《${X}》加入白名单`,duration:2200,level:"info",archive:!1})):(Gn(X),N.capsule({source:"对账白名单",message:`✓ 已将《${X}》移出白名单`,duration:2200,level:"info",archive:!1})),R&&(R.isIgnored=le==="add"),W());return}let L=f.target?.closest(".lv-clean-group-empty-btn");if(L){f.stopPropagation(),ne(8);let R=Z(L);if(R){let X=R.docs.filter(le=>le.id!==R.recommendedKeepId&&le.length===0&&(le.childCount||0)===0);if(X.length>0){L.disabled=!0,L.textContent="清理中…";let le=0,pe=0;for(let Le of X)await ke.safeRemoveDocToRecycle(Le.id,Le.box)?le++:pe++;let qe=pe>0?`（${pe} 篇已失效跳过）`:"";N.capsule({source:"查重对账",message:le>0?`✓ 已清理 ${le} 篇 0 字空壳副本${qe}`:"本组空壳已不存在或已清理",duration:2500,level:le>0?"success":"info",archive:!1}),se()}}return}let O=f.target?.closest(".lv-group-diff-btn");if(O){f.stopPropagation(),ne(6);let R=Z(O);if(R){let le=O.getAttribute("data-drawer-id")||v(R.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_"),pe=A?.querySelector(`.lv-diff-drawer-${le}`);if(pe){if(pe.style.display!=="none"){pe.style.display="none";return}pe.style.display="block",de(pe,R,le)}}return}let ee=f.target?.closest(".lv-merge-pair-btn");if(ee){f.stopPropagation(),ne(8);let R=ee.getAttribute("data-keep-id"),X=ee.getAttribute("data-candidate-id"),le=ee.getAttribute("data-candidate-box");if(R&&X){ee.disabled=!0,ee.textContent="合并中…";let pe=await ke.mergeDocBlocks(R,X,{recycleSource:!0,sourceBox:le||void 0});N.capsule({source:"对账合并",message:pe.msg,duration:3500,level:pe.ok?"success":"error",archive:!1}),se()}return}let h=f.target?.closest(".lv-group-ai-judge-btn");if(h){f.stopPropagation(),ne(6);let R=Z(h);if(R){let le=h.getAttribute("data-drawer-id")||v(R.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_"),pe=A?.querySelector(`.lv-ai-drawer-${le}`);if(pe)if(pe.style.display==="none"){let qe=D.get(le);if(qe){try{qe.ctrl?.abort()}catch{}try{qe.handle?.destroy()}catch{}D.delete(le)}let Le=R.docs[0],Ce=R.docs[1]||Le;if(!Le||!Ce){pe.style.display="none";return}let _e=oo();pe.style.display="block";let st=ao(pe,{scenario:"doc-judge",compact:!0,title:`🤖 AI 双文档语义研判 · 《${R.title}》`,cancelLabel:"⏹ 取消研判",signal:_e.signal,onCancel:()=>{try{_e.abort(new DOMException("User cancelled","AbortError"))}catch{_e.abort()}D.delete(le),st.destroy(),pe.style.display="none"}});D.set(le,{ctrl:_e,handle:st}),Promise.all([ke.getDocPreviewSnippet(Le.id,500),ke.getDocPreviewSnippet(Ce.id,500)]).then(async([$t,On])=>{if(_e.signal.aborted||D.get(le)?.ctrl!==_e||!pe.isConnected)return;let Po={id:Le.id,title:R.title,box:Le.box,hpath:Le.hpath,updated:Le.updated,length:Le.length,snippet:$t},Ro={id:Ce.id,title:R.title,box:Ce.box,hpath:Ce.hpath,updated:Ce.updated,length:Ce.length,snippet:On},Be=await cn.judgeDocPair(Po,Ro,{signal:_e.signal});_e.signal.aborted||D.get(le)?.ctrl!==_e||!pe.isConnected||(st.destroy(),D.delete(le),pe.innerHTML=`
                                <div style="display:flex;flex-direction:column;gap:8px;">
                                    <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(124,58,237,0.15);padding-bottom:6px;">
                                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                            <span style="font-weight:700;color:#7c3aed;">🤖 AI 对账智能参谋研判</span>
                                            <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(124,58,237,0.1);color:#7c3aed;font-weight:600;">${Be.channel==="siyuan"||Be.channel==="siyuan-ai"?"🟢 思源内核智能体":Be.channel==="user_custom"?"🔵 自定义 Key":Be.channel==="ollama"?"🟣 本地 Ollama":Be.channel==="public_free"?"🌐 免费公用通道 (已脱敏)":"⚡ 启发式离线引擎"}${Be.latencyMs?` · ${Be.latencyMs}ms`:""}</span>
                                            ${Be.fallbackTrace?`<span style="font-size:9.5px;padding:1px 5px;border-radius:3px;background:rgba(245,158,11,0.15);color:#d97706;" title="降级链路: ${v(Be.fallbackTrace)}">⚠️ 自动降级</span>`:""}
                                            <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(15,23,42,0.06);color:var(--lv-lp-text-sub);">相似度: 约 ${Be.similarityPercent}%</span>
                                        </div>
                                        <button type="button" class="lv-qw-tag-chip lv-close-ai-drawer-btn" data-drawer-id="${le}" style="padding:1px 6px;font-size:10px;">收起</button>
                                    </div>
                                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                                        <div style="padding:6px 8px;border-radius:6px;background:rgba(15,23,42,0.02);border:1px solid var(--lv-lp-border);font-size:10.5px;">
                                            <strong style="color:var(--lv-lp-text);">📄 文档 A (${Le.length}字)</strong>
                                            <div style="color:var(--lv-lp-text-sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${v(Le.hpath)}">${v(Le.hpath||"/"+Le.id)}</div>
                                            <div style="margin-top:4px;color:var(--lv-lp-text);font-family:monospace;background:var(--lv-lp-card-bg);padding:4px 6px;border-radius:4px;border:1px solid var(--lv-lp-border);max-height:60px;overflow-y:auto;">${v($t||"(无正文)")}</div>
                                        </div>
                                        <div style="padding:6px 8px;border-radius:6px;background:rgba(15,23,42,0.02);border:1px solid var(--lv-lp-border);font-size:10.5px;">
                                            <strong style="color:var(--lv-lp-text);">📄 文档 B (${Ce.length}字)</strong>
                                            <div style="color:var(--lv-lp-text-sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${v(Ce.hpath)}">${v(Ce.hpath||"/"+Ce.id)}</div>
                                            <div style="margin-top:4px;color:var(--lv-lp-text);font-family:monospace;background:var(--lv-lp-card-bg);padding:4px 6px;border-radius:4px;border:1px solid var(--lv-lp-border);max-height:60px;overflow-y:auto;">${v(On||"(无正文)")}</div>
                                        </div>
                                    </div>
                                    <div style="padding:8px 10px;border-radius:6px;background:rgba(124,58,237,0.04);border-left:3px solid #7c3aed;font-size:11px;line-height:1.55;color:var(--lv-lp-text);white-space:pre-wrap;">${v(Be.rawMarkdown)}</div>
                                    <div style="display:flex;align-items:center;justify-content:space-between;padding-top:4px;border-top:1px dashed var(--lv-lp-border);flex-wrap:wrap;gap:6px;">
                                        <span style="font-size:10px;color:var(--lv-lp-text-sub);">🔒 决策权 100% 由您掌控：支持一键采纳 AI 方案或手动处置：</span>
                                        <div style="display:flex;gap:4px;flex-wrap:wrap;">
                                            ${Be.suggestedAction==="merge-incremental"?`
                                                <button type="button" class="lv-qw-tag-chip lv-merge-pair-btn" data-keep-id="${Le.id}" data-candidate-id="${Ce.id}" data-candidate-box="${Ce.box}" style="padding:2px 8px;font-size:10.5px;color:#2563eb;background:rgba(37,99,235,0.08);border:1px solid rgba(37,99,235,0.25);font-weight:700;">⚡ 采纳 AI：智能合并增量</button>
                                            `:Be.suggestedAction==="keep-second"?`
                                                <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${Le.id}" data-doc-box="${Le.box}" data-child-count="${Le.childCount||0}" data-doc-title="${v(R.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);font-weight:700;">⚡ 采纳 AI：清理空壳 A</button>
                                            `:Be.suggestedAction==="keep-first"?`
                                                <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${Ce.id}" data-doc-box="${Ce.box}" data-child-count="${Ce.childCount||0}" data-doc-title="${v(R.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);font-weight:700;">⚡ 采纳 AI：清理空壳 B</button>
                                            `:Be.suggestedRenameTitle?`
                                                <button type="button" class="lv-qw-tag-chip lv-adopt-rename-btn" data-doc-id="${Ce.id}" data-doc-box="${Ce.box}" data-new-title="${v(Be.suggestedRenameTitle)}" style="padding:2px 8px;font-size:10.5px;color:#059669;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);font-weight:700;">⚡ 采纳 AI：改名《${v(Be.suggestedRenameTitle)}》</button>
                                            `:""}
                                            <button type="button" class="lv-qw-tag-chip lv-toggle-whitelist-group-btn" data-group-title="${v(R.title)}" data-action="add" style="padding:2px 8px;font-size:10.5px;color:#059669;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);font-weight:700;">🟢 保留两者(加白名单)</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${Ce.id}" data-doc-box="${Ce.box}" data-child-count="${Ce.childCount||0}" data-doc-title="${v(R.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.2);">仅保留 A (回收 B)</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${Le.id}" data-doc-box="${Le.box}" data-child-count="${Le.childCount||0}" data-doc-title="${v(R.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.2);">仅保留 B (回收 A)</button>
                                        </div>
                                    </div>
                                </div>
                            `)}).catch(()=>{_e.signal.aborted||D.get(le)?.ctrl!==_e||(st.destroy(),D.delete(le),pe.style.display="none")})}else{let qe=D.get(le);if(qe){try{qe.ctrl?.abort()}catch{}try{qe.handle?.destroy()}catch{}D.delete(le)}pe.style.display="none"}}return}let u=f.target?.closest(".lv-adopt-rename-btn");if(u){f.stopPropagation(),ne(6);let R=u.getAttribute("data-doc-id"),X=u.getAttribute("data-doc-box"),le=u.getAttribute("data-new-title");if(R&&le){u.disabled=!0,u.textContent="改名中…";let pe=await ke.renameDoc(R,le,X||void 0);pe.ok?(N.capsule({source:"对账改名",message:`✓ 已成功改名为《${le}》`,duration:2500,level:"success",archive:!1}),se()):(u.disabled=!1,N.capsule({source:"对账改名",message:`改名失败: ${pe.error||"未知错误"}`,duration:2500,level:"error",archive:!1}))}return}let w=f.target?.closest(".lv-close-ai-drawer-btn");if(w){f.stopPropagation();let R=w.getAttribute("data-drawer-id");if(R){let X=D.get(R);if(X){try{X.ctrl?.abort()}catch{}try{X.handle?.destroy()}catch{}D.delete(R)}let le=A?.querySelector(`.lv-ai-drawer-${R}`);le&&(le.style.display="none")}return}let x=f.target?.closest(".lv-close-diff-drawer-btn");if(x){f.stopPropagation();let R=x.getAttribute("data-drawer-id");if(R){let X=A?.querySelector(`.lv-diff-drawer-${R}`);X&&(X.style.display="none")}return}let C=f.target?.closest(".lv-group-recycle-btn");if(C){f.stopPropagation();let R=Z(C);if(!R){N.capsule({source:"查重对账",message:"未定位到目标文档组，请刷新后重试",duration:2500,level:"warn",archive:!1});return}let X=R.docs.filter(qe=>qe.id!==R.recommendedKeepId);if(X.length===0){N.capsule({source:"查重对账",message:"本组仅保留推荐真身，暂无可清理副本",duration:2500,level:"info",archive:!1});return}let le=X.reduce((qe,Le)=>qe+(Le.childCount||0),0);if(le>0&&typeof q<"u"&&!await zt("⚠️ 安全拦截告警",`待清理的副本中含有目录父文档（共含 ${le} 篇子文档）！
继续清理将一并级联移入废纸篓。

请确认是否继续清理？`))return;ne(8),C.disabled=!0;let pe=C.textContent;C.textContent="清理中…";try{let qe=0,Le=0;for(let Ce of X)await ke.safeRemoveDocToRecycle(Ce.id,Ce.box)?qe++:Le++;if(qe>0){let Ce=Le>0?`（${Le} 篇已失效跳过）`:"";N.capsule({source:"查重对账",message:`✓ 已将《${R.title}》的 ${qe} 篇副本移入废纸篓${Ce}`,duration:3e3,level:"success",archive:!1})}else N.capsule({source:"查重对账",message:`本组 ${X.length} 篇副本已不存在或已被其他端清理，无需重复操作`,duration:3e3,level:"info",archive:!1});se()}catch{C.disabled=!1,C.textContent=pe,N.capsule({source:"查重对账",message:"清理副本过程中发生异常，请重试",duration:3e3,level:"error",archive:!1})}return}let _=f.target?.closest(".lv-doc-snippet-btn");if(_){f.stopPropagation();let R=_.getAttribute("data-doc-id");if(R){let X=A?.querySelector(`.lv-snippet-drawer-${R}`);X&&(X.style.display==="none"?(X.style.display="block",X.textContent="摘要检索中…",ke.getDocPreviewSnippet(R).then(le=>{X.textContent=le?`📄 正文速览：${le}`:"（此文档暂无段落正文或为空文档）"})):X.style.display="none")}return}let G=f.target?.closest(".lv-block-single-dedup-btn");if(G){f.stopPropagation();let R=(G.getAttribute("data-block-ids")||"").split(",").filter(Boolean);b?.id&&R.length>1&&(ne(8),G.textContent="排重中…",ke.deduplicateDocBlocks(b.id,d,R).then(X=>{N.capsule({source:"段落排重",message:`✓ 已从当前文档剔除 ${X.removedCount} 处冗余块（保留首块）`,duration:2500,level:"success",archive:!1}),se()}));return}let ce=f.target?.closest(".lv-conflict-merge-btn");if(ce){f.stopPropagation(),ne(8);let R=ce.getAttribute("data-conflict-id"),X=ce.getAttribute("data-base-id");if(R&&X){ce.disabled=!0,ce.textContent="合并中…";let le=await ke.mergeDocBlocks(X,R,{recycleSource:!0});N.capsule({source:"冲突合并",message:le.msg,duration:3500,level:le.ok?"success":"error",archive:!1}),se()}return}let te=f.target?.closest(".lv-conflict-rename-btn");if(te){f.stopPropagation(),ne(4);let R=te.getAttribute("data-doc-id"),X=te.getAttribute("data-doc-box"),le=te.getAttribute("data-suggested-title")||"分叉文档";if(R&&typeof q<"u"){let pe=await Bn("✏️ 冲突文档规范改名","请为该冲突文档输入规范名称：",le);if(pe&&pe.trim()){te.disabled=!0,te.textContent="改名中…";let qe=await ke.renameDoc(R,pe.trim(),X||void 0);qe.ok?(N.capsule({source:"冲突改名",message:`✓ 已规范改名为《${pe.trim()}》`,duration:2500,level:"success",archive:!1}),se()):(te.disabled=!1,N.capsule({source:"冲突改名",message:`改名失败: ${qe.error||"未知错误"}`,duration:2500,level:"error",archive:!1}))}}return}let ye=f.target?.closest(".lv-recycle-all-conflicts-btn");if(ye){f.stopPropagation(),ne(8),ye.textContent="清理中…",Promise.all(o.map(R=>ke.safeRemoveDocToRecycle(R.id,R.box))).then(R=>{let X=R.filter(Boolean).length;N.capsule({source:"冲突治理",message:`✓ 已将 ${X} 篇同步分叉文档移入废纸篓`,duration:2500,level:"success",archive:!1}),se()});return}let V=f.target?.closest(".lv-clean-lifelog-btn");if(V){f.stopPropagation(),ne(8),V.textContent="清洗中…",ke.deduplicateDailyLifeLogs(void 0,!1).then(R=>{N.capsule({source:"日记对账",message:`✓ 已剔除 ${R.removedCount} 条多端重复追加的流水`,duration:2500,level:"success",archive:!1}),se()});return}if(f.target?.closest(".lv-toggle-ignored-filter-btn")){f.stopPropagation(),ne(4),m=!m,W();return}let Ie=f.target?.closest(".lv-export-audit-btn");if(Ie){f.stopPropagation(),ne(8),Ie.textContent="生成中…";let R=ke.generateAuditReportMarkdown({dupDocGroups:e,conflictDocs:o,dupLifeLogState:r,dupClips:l,currentDoc:b?{id:b.id,title:b.title}:void 0,docDupBlocks:i});try{typeof Ue<"u"&&Ue.clipboard&&Ue.clipboard.writeText(R)}catch{}ke.saveAuditReportToHub(R).then(X=>{Ie.textContent="📄 导出对账单",X.ok?N.card({title:"📄 对账审计单已生成并安全归档",message:`全库对账报告已复制至剪贴板，并安全归档至「🐴 小驴生态${X.path}」！`,actions:[{label:"打开对账文档",primary:!0,onClick:()=>{X.docId&&Qe(X.docId)}}],level:"success",duration:6500}):N.capsule({source:"对账审计",message:"✓ 全库对账报告已复制至剪贴板（Markdown）",duration:3200,level:"success"})});return}let He=f.target?.closest(".lv-block-locate-btn");if(He){f.stopPropagation(),ne(6);let R=He.getAttribute("data-block-id"),X=He.getAttribute("data-root-id");R&&(ca(R,X||void 0),N.capsule({source:"定位高亮",message:"已在编辑器高亮聚焦首块位置",duration:2e3,level:"info",archive:!1}));return}if(f.target?.closest(".lv-toggle-benign-filter-btn")){f.stopPropagation(),ne(6),y=!y,W();return}let me=f.target?.closest(".lv-merge-orphan-daily-btn");if(me){f.stopPropagation();let R=me.getAttribute("data-orphan-id");R&&(ne(8),me.disabled=!0,me.textContent="处理中…",ke.mergeOrphanDailyNote(R).then(X=>{N.capsule({source:"日记对账",message:X.msg,duration:3500,level:X.ok?"success":"error",archive:!1}),se()}));return}let Se=f.target?.closest(".lv-batch-merge-orphans-btn");if(Se){f.stopPropagation(),ne(8),Se.disabled=!0,Se.textContent="批量归并中…";let R=await ke.batchMergeOrphanDailyNotes();N.capsule({source:"日记对账",message:`✓ 批量治理完成：已归并 ${R.mergedTotal} 条流水，清理 ${R.cleanedTotal} 篇孤立文档`,duration:3800,level:"success",archive:!1}),se();return}let ge=f.target?.closest(".lv-whitelist-remove-item-btn");if(ge){f.stopPropagation(),ne(6);let R=ge.getAttribute("data-title");R&&(Gn(R),N.capsule({source:"白名单",message:`✓ 已将《${R}》移出白名单`,duration:2e3,level:"info",archive:!1}),W());return}if(f.target?.closest(".lv-clear-whitelist-btn")){f.stopPropagation(),ne(8),typeof q<"u"&&await zt("🛡️ 清空白名单确认",`确认清空所有已忽略的白名单标题吗？

清空后全库同名检测将重新提示这些文档。`)&&(Uo(new Set),N.capsule({source:"白名单",message:"✓ 白名单已清空",duration:2e3,level:"info",archive:!1}),W());return}let Ee=f.target?.closest(".lv-doc-more-btn");if(Ee){f.stopPropagation(),ne(4);let R=Ee.getAttribute("data-doc-id"),X=Ee.getAttribute("data-doc-box");if(R&&X){let le=Ee.getBoundingClientRect();uo({notebookId:X,docId:R,position:{x:le.left,y:le.bottom+4}})}return}let Me=f.target?.closest(".lv-recycle-clip-group-btn");if(Me){f.stopPropagation();let R=Me.getAttribute("data-clip-url"),X=l.find(le=>le.url===R);if(X&&X.docIds.length>1){ne(8),Me.textContent="清理中…";let le=X.docIds.slice(1);Promise.all(le.map(pe=>{let qe=X.docs?.find(Le=>Le.id===pe);return ke.safeRemoveDocToRecycle(pe,qe?.box)})).then(pe=>{let qe=pe.filter(Boolean).length;N.capsule({source:"剪藏去重",message:`✓ 已清理 ${qe} 篇重复网页剪藏`,duration:2500,level:"success",archive:!1}),se()})}return}}),A?.addEventListener("contextmenu",f=>{let K=f.target?.closest(".lv-doc-entry-row");if(K){let ve=K.getAttribute("data-doc-id"),be=K.getAttribute("data-doc-box");ve&&be&&(f.preventDefault(),f.stopPropagation(),uo({notebookId:be,docId:ve,position:{x:f.clientX,y:f.clientY}}))}}),A?.addEventListener("change",async f=>{let K=f.target?.closest(".lv-diff-cand-select");if(K){f.stopPropagation();let ve=Z(K),H=K.getAttribute("data-drawer-id")||(ve?v(ve.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_"):""),U=A?.querySelector(`.lv-diff-drawer-${H}`);ve&&U&&de(U,ve,H,K.value);return}}),se()}function Pn(t,e,n){let o=!!n?.manual,r=Ve(),l=xt(),c=Xe(),i=c?.getItem(Ut),a=i==="current"&&l?"current":i==="custom"&&r.quickNoteDocumentId?.trim()?"custom":"daily",d=()=>a==="current"&&l?`目标: ${l.title.slice(0,14)} ↻`:a==="custom"?"目标: 指定文档 ↻":"目标: 今日日记 ↻",p=()=>`入库格式：时间戳 + 引用块，追加至${a==="daily"?"今日日记":a==="current"&&l?`《${l.title.slice(0,14)}》`:"指定文档"}`;vt({icon:"📋",title:o?"剪贴入库 · 手动粘贴":"剪贴入库 · 长内容预览",badgeHtml:`${o?"":`${t.length} 字 · `}<button type="button" class="lv-qw-badge lv-qw-badge-btn lv-qw-clip-target-btn" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${v(d())}</button>`,bodyHtml:`<textarea class="lv-qw-textarea b3-text-field" placeholder="${o?et()?"当前环境无法自动读取剪贴板，请长按屏幕粘贴内容到这里...":"当前环境无法自动读取剪贴板，请长按 / Ctrl+V 粘贴内容到这里...":"确认或编辑剪贴内容后入库..."}" rows="8"></textarea><div class="lv-qw-preview-tag lv-qw-clip-hint" style="margin-top:6px;">${v(p())}</div>`,primaryLabel:"保存入库",showCharCount:!0,onSave:async(m,S)=>{let T=((typeof I<"u"?I.querySelector("#lv-quick-workspace-mask textarea"):null)?.value||"").trim();if(!T){N.capsule({source:"剪贴板",message:"内容为空，已取消入库",duration:1800,archive:!1});return}let P=m?.textContent||"保存入库";m&&(m.textContent="入库中…");try{let j=a==="current"&&l?l.id:a==="custom"&&r.quickNoteDocumentId?r.quickNoteDocumentId.trim():"",D;if(j){let g=await re("/api/block/appendBlock",{data:`${zn(T,e)}
`,dataType:"markdown",parentID:j}),$=kn(g.data);D={ok:g.code===0,msg:g.msg,docId:$.docId||j,blockId:$.blockId}}else D=await rt(zn(T,e));if(D.ok){Dn=t,Hn=ae.now(),S();let g=T.replace(/[\r\n\t]+/g," ").slice(0,22),$=D.blockId||D.docId,b=a==="daily"?"日记":a==="current"&&l?`《${l.title.slice(0,14)}》`:"指定文档";N.capsule({source:"剪贴板",message:`📋 已存入${b}: ${g}${T.length>22?"…":""}`,duration:3200,level:"success",archive:!1,action:{label:"定位",onClick:()=>{$?Qe($):nt()}}});try{bt().record({category:"clip",source:"罗盘",title:`剪贴入库: ${g}`,detail:T.slice(0,120),linkBlockId:$})}catch{}}else m&&(m.textContent="重试保存"),N.capsule({source:"剪贴板",message:`记录失败: ${D.msg||"无法写入今日日记"}`,duration:3e3,level:"error"})}catch{m&&(m.textContent=P),N.capsule({source:"剪贴板",message:"入库异常，请稍后重试",duration:2800,level:"warn"})}}});let y=typeof I<"u"?I.getElementById("lv-quick-workspace-mask"):null;y?.querySelector(".lv-qw-clip-target-btn")?.addEventListener("click",()=>{ne(6),a==="daily"?a=l?"current":r.quickNoteDocumentId?.trim()?"custom":"daily":a==="current"?a=r.quickNoteDocumentId?.trim()?"custom":"daily":a="daily";try{c?.setItem(Ut,a)}catch{}let m=y?.querySelector(".lv-qw-clip-target-btn");m&&(m.textContent=d());let S=y?.querySelector(".lv-qw-clip-hint");S&&(S.textContent=p())}),!o&&t&&q.setTimeout(()=>{try{let m=I.querySelector("#lv-quick-workspace-mask textarea");m&&(m.value=t,m.dispatchEvent(new Re("input")))}catch{}},70)}async function en(){if(!An){An=!0,Te(),$e();try{let t="",e=!1;try{typeof Ue<"u"&&Ue.clipboard&&typeof Ue.clipboard.readText=="function"&&(t=await Ue.clipboard.readText())}catch{e=!0}let n=typeof q<"u"?q.require?.("electron"):null;if(!t&&n?.clipboard?.readText)try{t=n.clipboard.readText()}catch{}t=t?t.trim():"";let o=new ae,r=`${String(o.getHours()).padStart(2,"0")}:${String(o.getMinutes()).padStart(2,"0")}`;if(!t){let i=await Ba();if(i){let a=await rt(`- **${r}** 🖼️ ${i}`);if(a.ok){let d=a.blockId||a.docId;N.capsule({source:"剪贴板",message:"🖼️ 剪贴板图片已存入 assets 并写入日记",duration:3200,level:"success",archive:!1,action:{label:"看日记",onClick:()=>{d?Qe(d):nt()}}});try{bt().record({category:"clip",source:"罗盘",title:"剪贴图片入库",linkBlockId:d})}catch{}return}N.capsule({source:"剪贴板",message:"图片已存入 assets，但写入日记失败，请手动插入",duration:3e3,level:"warn",archive:!1});return}try{if(n?.clipboard?.readImage&&!n.clipboard.readImage().isEmpty?.()){N.capsule({source:"剪贴板",message:"🖼️ 检测到剪贴板图片，但当前环境不支持自动存图",duration:2400,level:"warn",archive:!1});return}}catch{}if(e){Pn("",r,{manual:!0});return}N.capsule({source:"剪贴板",message:"📋 剪贴板为空或未授权读取",duration:2200,level:"warn",archive:!1});return}let l=ae.now();if(t===Dn&&l-Hn<5e3){N.capsule({source:"剪贴板",message:"📋 刚刚已存入相同剪贴内容，避免重复写入",duration:1800,archive:!1});return}if(t.length>300){Pn(t,r);return}let c=await rt(zn(t,r));if(c.ok){Dn=t,Hn=l;let i=t.replace(/[\r\n\t]+/g," ").slice(0,22),a=c.blockId||c.docId;N.capsule({source:"剪贴板",message:`📋 已存入日记: ${i}${t.length>22?"…":""}`,duration:3200,level:"success",archive:!1,action:{label:"看日记",onClick:()=>{a?Qe(a):nt()}}});try{bt().record({category:"clip",source:"罗盘",title:`剪贴入库: ${i}`,detail:t.slice(0,120),linkBlockId:a})}catch{}}else N.capsule({source:"剪贴板",message:`记录失败: ${c.msg||"无法写入今日日记"}`,duration:3e3,level:"error"})}finally{An=!1}}}function vt(t){if(typeof I>"u")return null;Te(),$e();try{I.getElementById("lv-quick-workspace-mask")?.remove()}catch{}gn();let e=I.createElement("div");e.id="lv-quick-workspace-mask",e.className="lv-qw-mask",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true");let n=t.secondaryLabel?`<button type="button" class="lv-qw-btn lv-qw-btn-secondary" title="Ctrl+Shift+Enter">${v(t.secondaryLabel)}</button>`:"",o=t.showCharCount?'<span class="lv-qw-char-count">0 字</span>':"";e.innerHTML=`<div class="lv-qw-card"><div class="lv-qw-head"><div class="lv-qw-title-wrap"><span class="lv-qw-icon">${t.icon}</span><span class="lv-qw-title">${v(t.title)}</span>${t.badgeHtml}</div><button type="button" class="lv-qw-close" aria-label="关闭">✕</button></div><div class="lv-qw-body">${t.bodyHtml}</div><div class="lv-qw-foot"><div class="lv-qw-tip-wrap"><span class="lv-qw-tip">${t.secondaryLabel?et()?`点「${v(t.secondaryLabel)}」可连续记录`:"Ctrl+Enter/S 保存 · Ctrl+Shift+Enter 续记 · Esc":et()?"点「保存」入库 · 点 ✕ 关闭":"Ctrl+Enter/S 保存 · Esc 取消"}</span>${o}</div><div class="lv-qw-actions"><button type="button" class="lv-qw-btn lv-qw-btn-cancel">取消</button>${n}<button type="button" class="lv-qw-btn lv-qw-btn-primary">${v(t.primaryLabel)}</button></div></div></div>`;let r=!1,l,c=()=>{try{t.onBeforeClose?.()}catch{}if(l){try{l()}catch{}l=void 0}try{Lt.pop("lv-quick-workspace-modal")}catch{}try{e.remove()}catch{}try{I.querySelectorAll(".lv-qw-lightbox").forEach(T=>T.remove())}catch{}q.removeEventListener("keydown",p,!0)};try{Lt.push({id:"lv-quick-workspace-modal",dismiss:()=>(c(),!0)})}catch{}let i=e.querySelector(".lv-qw-btn-primary"),a=e.querySelector(".lv-qw-btn-secondary"),d=async T=>{if(!r){r=!0,i&&(i.disabled=!0),a&&(a.disabled=!0);try{await t.onSave(T?a:i,c,T)}finally{r=!1,e.isConnected&&(i&&(i.disabled=!1),a&&(a.disabled=!1))}}};e.querySelector(".lv-qw-close")?.addEventListener("click",c),e.querySelector(".lv-qw-btn-cancel")?.addEventListener("click",c),i?.addEventListener("click",()=>{d(!1)}),a?.addEventListener("click",()=>{d(!0)}),e.addEventListener("click",T=>{T.target===e&&c()});let p=T=>{if(!(T.isComposing||T.keyCode===229)){if(T.key==="Escape"){let P=I.querySelector(".lv-qw-lightbox");if(P){T.preventDefault(),T.stopPropagation();try{P.remove()}catch{}return}if(e.querySelector(".lv-qw-add-cat-row"))return;T.preventDefault(),T.stopPropagation(),c()}else if((T.ctrlKey||T.metaKey)&&(T.key==="Enter"||T.key==="s"||T.key==="S")){if(T.isComposing||T.keyCode===229)return;T.preventDefault(),T.stopPropagation(),d(!!(T.shiftKey&&t.secondaryLabel))}}};if(q.addEventListener("keydown",p,!0),I.body.appendChild(e),typeof q<"u"&&q.visualViewport){let T=()=>{let P=q.visualViewport;if(!P||!e.isConnected)return;let j=Math.max(0,q.innerHeight-(P.offsetTop+P.height));e.style.paddingBottom=j>80?`${j+12}px`:""};q.visualViewport.addEventListener("resize",T),l=()=>q.visualViewport?.removeEventListener("resize",T)}let y=e.querySelector("textarea"),m=e.querySelector(".lv-qw-char-count"),S=()=>{m&&y&&(m.textContent=`${y.value.length} 字`)},E=()=>{if(y)try{y.style.height="auto";let T=280;y.style.overflowY=y.scrollHeight>T?"auto":"hidden",y.style.height=`${Math.min(y.scrollHeight,T)}px`}catch{}};return y?.addEventListener("input",()=>{S(),E()}),q.setTimeout(()=>{y&&(y.focus(),S(),E())},60),e}async function kt(t){let e=await gt("/api/file/putFile",{method:"POST",body:t}),n=await e.json().catch(()=>null);if(!e.ok||!n||n.code!==0)throw new Error(`putFile failed (HTTP ${e.status}${n&&n.code!==0?`, code ${n.code}`:""})`)}function Je(t=""){let e=Ve(),n=xt(),o=Xe(),r=o?.getItem(Ut),l=r==="current"&&n?"current":r==="custom"&&e.quickNoteDocumentId?.trim()||e.quickNoteDocumentId?.trim()&&r!=="daily"?"custom":"daily",c=e.quickNoteNotebookId||e.lifeLogNotebookId||"",i=e.quickNoteDocumentId?.trim()||"",a=e.quickNoteDocumentTitle?.trim()||"",d=()=>l==="current"&&n?`目标: ${n.title.slice(0,12)} ↻`:l==="custom"?`目标: ${(a||"指定文档").slice(0,12)} ↻`:"目标: 今日日记 ↻",p=null,y=0,m=null,S=!1,E=()=>{if(m!==null){try{Oe(m)}catch{}m=null}S=!1},T=()=>{if(m!==null){try{Oe(m)}catch{}m=null}if(!(!S||!p)){S=!1;try{p.value?(o?.setItem(lt,p.value),o?.setItem(St,String(ae.now()))):(o?.removeItem(lt),o?.removeItem(St))}catch{}}},P=()=>{if(S=!0,m!==null)try{Oe(m)}catch{}let H=typeof q<"u"&&typeof q.setTimeout=="function"?q.setTimeout:Pe;m=Number(H(()=>{m=null,T()},300))},j=()=>mo(It(yn())),D=j(),g=n?'<button type="button" class="lv-qw-tag-chip" data-insert="doclink" title="插入当前文档双链">📎 当前文档</button>':"",$=[],b=e.quickNoteAttachMode==="local-link"?"local-link":"assets",A=vt({icon:"⚡",title:"一键记事",showCharCount:!0,badgeHtml:`<button type="button" class="lv-qw-badge lv-qw-badge-btn" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${v(d())}</button>`,bodyHtml:`
            <div class="lv-qw-nb-row" style="${l==="daily"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📔 日记本</span>
                <select class="lv-qw-nb-select"><option value="">✨ 自动识别默认日记本</option></select>
            </div>
            <div class="lv-qw-custom-doc-row" style="${l==="custom"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📄 指定文档</span>
                <span class="lv-qw-custom-doc-name" title="${a||""}">${v(a||(i?"已选文档":"尚未设定指定文档"))}</span>
                <div class="lv-qw-custom-doc-btns">
                    ${n?`<button type="button" class="lv-qw-tag-chip lv-qw-bind-cur-btn" title="将当前打开的《${v(n.title)}》设为指定文档">📎 设为当前</button>`:""}
                    <button type="button" class="lv-qw-tag-chip lv-qw-pick-doc-btn" title="搜索并绑定思源笔记本中的任意文档">🔍 选取文档</button>
                </div>
            </div>
            <div class="lv-qw-tags-row">
                <span class="lv-qw-tags-label">标记:</span>
                <button type="button" class="lv-qw-tag-chip" data-insert="#灵感 ">#灵感</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="#待办 ">#待办</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="- [ ] ">- [ ] 待办</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="> ">&gt; 引用</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="time">⏱ 时间</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="date">📅 日期</button>
                ${g}
            </div>
            <textarea class="lv-qw-textarea b3-text-field" placeholder="${et()?"记录想法或待办...":"记录想法或待办... (Ctrl+Enter 保存，Tab 缩进，支持列表续行/拖拽/粘贴)"}" rows="5"></textarea>
            <div class="lv-qw-attach-bar">
                <div class="lv-qw-attach-triggers">
                    <button type="button" class="lv-qw-tag-chip lv-qw-btn-img" title="添加本地图片 (PNG/JPG/GIF/WebP/SVG)">🖼️ 图片</button>
                    <button type="button" class="lv-qw-tag-chip lv-qw-btn-video" title="添加本地视频 (MP4/WebM/MOV/MKV)">📹 视频</button>
                    <button type="button" class="lv-qw-tag-chip lv-qw-btn-file" title="添加任意本地文件">📎 文件</button>
                    <input type="file" class="lv-qw-hidden-file-input" multiple style="display:none;" />
                </div>
                <div class="lv-qw-link-mode-group" title="电脑端插入方式：存入知识库 assets 跨端漫游，或仅插入本地路径 file:// 直链节省存储">
                    <button type="button" class="lv-qw-mode-pill ${b==="assets"?"is-active":""}" data-attach-mode="assets" title="【存入知识库】：将文件复制上传至思源 assets 目录，支持多端同步漫游">💾 存入知识库</button>
                    <button type="button" class="lv-qw-mode-pill ${b==="local-link"?"is-active":""}" data-attach-mode="local-link" title="【对应链接】：仅插入本地文件路径直链 (file:///)，不拷贝大文件，节省磁盘与流量">🔗 对应链接</button>
                </div>
            </div>
            <div class="lv-qw-attach-list" style="display:none;"></div>
            <div class="lv-qw-draft-hint" style="display:none;"><span class="lv-qw-draft-hint-text">🌱 已恢复未保存草稿</span><button type="button" class="lv-qw-draft-clear">清空</button></div>
            ${D}
        `,primaryLabel:"保存入库",secondaryLabel:"保存并继续",onBeforeClose:T,onSave:async(H,U,F)=>{T();let s=p?.value?.trim()||"";if(!s&&$.length===0){N.capsule({source:"一键记事",message:"请输入记事内容或添加附件",duration:1800,archive:!1}),p?.focus();return}if(l==="custom"&&!i){N.capsule({source:"一键记事",message:"请先指定目标文档",duration:2400,level:"warn",archive:!1}),se(B=>{i=B.id,a=B.content,ze({quickNoteDocumentId:i,quickNoteDocumentTitle:a}),W()});return}let M=H?.textContent||"保存入库";H&&(H.textContent=$.length>0?"处理附件中…":"保存中…");try{let B=[];if($.length>0){let ee=new ae,h=w=>String(w).padStart(2,"0"),u=`${ee.getFullYear()}${h(ee.getMonth()+1)}${h(ee.getDate())}-${h(ee.getHours())}${h(ee.getMinutes())}${h(ee.getSeconds())}`;for(let w=0;w<$.length;w++){let x=$[w];if(x)if(x.mode==="assets"){let C=x.name.includes(".")?x.name.split(".").pop():x.type==="image"?"png":x.type==="video"?"mp4":"bin",_=`lv-qn-${u}-${w}-${Math.random().toString(36).slice(2,6)}.${C}`;try{let G=new FormData;G.append("path",`/data/assets/${_}`),G.append("file",x.file,_),G.append("isDir","false"),await kt(G),x.type==="image"?B.push(`![${x.name}](assets/${_})`):x.type==="video"?B.push(`<video controls src="assets/${_}" style="max-width:100%; border-radius:8px;"></video>`):B.push(`[📎 ${x.name}](assets/${_})`)}catch(G){console.warn("[LvQuickNote] 附件写入 assets 失败:",G)}}else{let C=x.localPath||x.file.path||"";if(C){let _=C.replace(/\\/g,"/"),G=_.startsWith("/")?`file://${_}`:`file:///${_}`;x.type==="image"?B.push(`![${x.name}](${G})`):x.type==="video"?B.push(`<video controls src="${G}" style="max-width:100%; border-radius:8px;"></video>
[📹 本地视频: ${x.name}](${G})`):B.push(`[📎 本地文件: ${x.name}](${G})`)}else{let _=x.name.includes(".")?x.name.split(".").pop():"bin",G=`lv-qn-${u}-${w}-${Math.random().toString(36).slice(2,6)}.${_}`;try{let ce=new FormData;ce.append("path",`/data/assets/${G}`),ce.append("file",x.file,G),ce.append("isDir","false"),await kt(ce),B.push(x.type==="image"?`![${x.name}](assets/${G})`:`[📎 ${x.name}](assets/${G})`)}catch{}}}}}let k=[s,...B].filter(Boolean).join(`

`),L=l==="current"&&n?n.id:l==="custom"&&i?i:"",O;if(L){let ee=await re("/api/block/appendBlock",{data:`${k}
`,dataType:"markdown",parentID:L}),h=kn(ee.data);O={ok:ee.code===0,msg:ee.msg,docId:h.docId||L,blockId:h.blockId}}else O=await rt(`${k}
`,c||e.quickNoteNotebookId);if(O.ok){E();try{o?.removeItem(lt),o?.removeItem(St)}catch{}let ee=(s.split(/\r?\n/)[0]||($[0]?.name?`[附件] ${$[0].name}`:"记事")).replace(/[\r\n\t]+/g," ").trim().slice(0,30);xo(yn(),ee,O.blockId);let h=O.blockId||O.docId;try{bt().record({category:"note",source:"一键记事",title:ee,linkBlockId:h})}catch{}if($.forEach(u=>{if(u.previewUrl)try{URL.revokeObjectURL(u.previewUrl)}catch{}}),$.length=0,K(),F){y+=1,p&&(p.value="",p.dispatchEvent(new Re("input")),p.focus()),E();let u=A?.querySelector(".lv-qw-draft-hint");u&&(u.style.display="none");let w=A?.querySelector(".lv-qw-recent-strip");w&&(w.outerHTML=j()),H&&(H.textContent=y>1?`✓ 已存 ${y} 条，继续`:"✓ 已存，继续记"),q.setTimeout(()=>{H&&H.isConnected&&(H.textContent=M)},1200),N.capsule({source:"一键记事",message:"⚡ 已入库，可继续记录下一条",duration:1800,archive:!1})}else{U();let u=l==="current"&&n?n.title:l==="custom"?a||"指定文档":"今日日记";N.capsule({source:"一键记事",message:l==="daily"?"⚡ 已成功记入今日日记":`⚡ 已成功存入《${u}》`,duration:2600,level:"success",archive:!1,action:h?{label:"定位",onClick:()=>{Qe(h)}}:void 0})}}else H&&(H.textContent="重试保存"),N.capsule({source:"一键记事",message:`保存失败: ${O.msg||"请检查内核状态"}`,duration:2800})}catch{H&&(H.textContent="重试保存"),N.capsule({source:"一键记事",message:"保存异常",duration:2800})}}});if(!A)return;p=A.querySelector(".lv-qw-textarea");let Q=A.querySelector(".lv-qw-badge-btn"),oe=A.querySelector(".lv-qw-nb-row"),fe=A.querySelector(".lv-qw-nb-select"),ie=A.querySelector(".lv-qw-custom-doc-row"),Y=A.querySelector(".lv-qw-custom-doc-name"),ue=A.querySelector(".lv-qw-draft-hint"),W=()=>{Y&&(Y.textContent=a||(i?"已选文档":"尚未设定指定文档"),Y.title=a||""),Q&&(Q.textContent=d())};i&&!a&&re("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE id = '${i.replace(/'/g,"''")}' AND type='d' LIMIT 1`}).then(H=>{H.code===0&&Array.isArray(H.data)&&H.data[0]?.content&&(a=String(H.data[0].content).trim(),W())}),A.querySelector(".lv-qw-bind-cur-btn")?.addEventListener("click",()=>{n&&(i=n.id,a=n.title,ze({quickNoteDocumentId:i,quickNoteDocumentTitle:a}),W(),ne(8),N.capsule({source:"一键记事",message:`已设定指定文档为《${n.title}》`,duration:2200,archive:!1}))});let se=H=>{let U=A.querySelector(".lv-qw-card");if(!U)return;let F=U.querySelector(".lv-qw-doc-picker-modal");if(F){F.remove();return}let s=I.createElement("div");s.className="lv-qw-doc-picker-modal",s.innerHTML=`
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <strong style="font-size:12px;color:var(--lv-lp-text);">🔍 选取指定目标文档</strong>
                <button type="button" class="lv-qw-doc-picker-close" aria-label="关闭选取" title="关闭 (Esc)" style="border:none;background:transparent;cursor:pointer;color:var(--lv-lp-text-sub);font-size:14px;padding:4px 8px;min-width:32px;min-height:32px;border-radius:5px;">✕</button>
            </div>
            <input type="text" class="lv-qw-doc-search-input" placeholder="输入关键词搜索文档..." autofocus />
            <div class="lv-qw-doc-results"></div>
        `;let M=s.querySelector(".lv-qw-doc-search-input"),B=s.querySelector(".lv-qw-doc-results"),k=()=>{s.remove()};s.querySelector(".lv-qw-doc-picker-close")?.addEventListener("click",k);let L=async ee=>{if(!B)return;let h=ee.replace(/['\\%_]/g,"").trim(),w=`SELECT id, content, hpath FROM blocks WHERE type='d' ${h?`AND content LIKE '%${h}%'`:""} AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' ORDER BY updated DESC LIMIT 8`;try{let x=await re("/api/query/sql",{stmt:w});if(!s.isConnected)return;x.code===0&&Array.isArray(x.data)&&x.data.length>0?(B.innerHTML=x.data.map(C=>`
                        <button type="button" class="lv-qw-doc-item" data-id="${v(C.id)}" data-title="${v(C.content||"未命名")}">
                            <span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">📄 ${v(C.content||"未命名")}</span>
                            <small style="color:var(--lv-lp-text-sub);margin-left:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px;">${v(C.hpath||"")}</small>
                        </button>
                    `).join(""),B.querySelectorAll(".lv-qw-doc-item").forEach(C=>{C.addEventListener("click",()=>{let _=C.getAttribute("data-id")||"",G=C.getAttribute("data-title")||"";H({id:_,content:G}),k()})})):B.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">未找到相关文档</div>'}catch{B&&(B.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索失败</div>')}},O=null;M?.addEventListener("input",()=>{O&&Oe(O),O=q.setTimeout(()=>{L(M.value)},120)}),U.appendChild(s),L(""),q.setTimeout(()=>M?.focus(),40)};A.querySelector(".lv-qw-pick-doc-btn")?.addEventListener("click",()=>{ne(6),se(H=>{i=H.id,a=H.content,ze({quickNoteDocumentId:i,quickNoteDocumentTitle:a}),W(),N.capsule({source:"一键记事",message:`已设定指定文档为《${H.content}》`,duration:2200,archive:!1})})});let Z=A.querySelector(".lv-qw-hidden-file-input"),de=A.querySelector(".lv-qw-attach-list"),f=A.querySelectorAll(".lv-qw-mode-pill");f.forEach(H=>{H.addEventListener("click",()=>{let U=H.getAttribute("data-attach-mode");U&&U!==b&&(b=U,f.forEach(F=>F.classList.toggle("is-active",F.getAttribute("data-attach-mode")===U)),ze({quickNoteAttachMode:U}),$.forEach(F=>{F.mode=U}),K(),ne(6),N.capsule({source:"一键记事",message:U==="assets"?"已切换：存入知识库 (assets 跨端漫游)":"已切换：插入对应链接 (file:// 本地直链)",duration:1800,archive:!1}))})});let K=()=>{if(de){if($.length===0){de.style.display="none",de.innerHTML="";return}de.style.display="flex",de.innerHTML=$.map(H=>`
            <div class="lv-qw-attach-chip" data-att-id="${H.id}">
                ${H.previewUrl?`<img class="lv-qw-attach-thumb" src="${H.previewUrl}" alt="${v(H.name)}" />`:`<span style="font-size:14px;">${H.type==="video"?"📹":"📎"}</span>`}
                <span class="lv-qw-attach-name" title="${v(H.name)}">${v(H.name)}</span>
                <small class="lv-qw-attach-size">${H.sizeStr}</small>
                <button type="button" class="lv-qw-item-mode-btn" data-toggle="${H.id}" title="点击切换此文件的插入模式">${H.mode==="assets"?"💾 知识库":"🔗 本地链"}</button>
                <button type="button" class="lv-qw-attach-remove" data-del="${H.id}" title="移除附件">✕</button>
            </div>
        `).join(""),de.querySelectorAll("[data-toggle]").forEach(H=>{H.addEventListener("click",U=>{U.stopPropagation();let F=H.getAttribute("data-toggle"),s=$.find(M=>M.id===F);s&&(s.mode=s.mode==="assets"?"local-link":"assets",K())})}),de.querySelectorAll("[data-del]").forEach(H=>{H.addEventListener("click",U=>{U.stopPropagation();let F=H.getAttribute("data-del"),s=$.findIndex(M=>M.id===F);if(s>=0){let M=$[s];if(M&&M.previewUrl)try{URL.revokeObjectURL(M.previewUrl)}catch{}$.splice(s,1),K()}})})}},ve=H=>{for(let U of H){let F=U.type.startsWith("image/")?"image":U.type.startsWith("video/")?"video":"file",s=String(U.path||""),M=U.size>1024*1024?`${(U.size/(1024*1024)).toFixed(1)}MB`:`${Math.round(U.size/1024)}KB`,B=F==="image"?URL.createObjectURL(U):void 0;$.push({id:`att-${ae.now()}-${Math.random().toString(36).slice(2,6)}`,file:U,name:U.name,sizeStr:M,type:F,mode:b,localPath:s,previewUrl:B})}K(),ne(8)};A.querySelector(".lv-qw-btn-img")?.addEventListener("click",()=>{Z&&(Z.accept="image/*",Z.click())}),A.querySelector(".lv-qw-btn-video")?.addEventListener("click",()=>{Z&&(Z.accept="video/*",Z.click())}),A.querySelector(".lv-qw-btn-file")?.addEventListener("click",()=>{Z&&(Z.accept="*/*",Z.click())}),Z?.addEventListener("change",()=>{Z.files?.length&&(ve(Array.from(Z.files)),Z.value="")}),p?.addEventListener("dragover",H=>{H.preventDefault(),p.classList.add("is-dragover")}),p?.addEventListener("dragleave",()=>{p.classList.remove("is-dragover")}),p?.addEventListener("drop",H=>{H.preventDefault(),p.classList.remove("is-dragover"),H.dataTransfer?.files?.length&&(ve(Array.from(H.dataTransfer.files)),N.capsule({source:"一键记事",message:`📎 已拖入 ${H.dataTransfer.files.length} 个文件`,duration:1800,archive:!1}))}),p?.addEventListener("paste",H=>{H.clipboardData?.files?.length&&(ve(Array.from(H.clipboardData.files)),N.capsule({source:"一键记事",message:"📎 已添加剪贴板文件",duration:1800,archive:!1}))});let be=o?.getItem(lt);if(be&&p){if(p.value=be,ue){let H=Number(o?.getItem(St)||0),U=ue.querySelector(".lv-qw-draft-hint-text")||ue.querySelector("span");if(U&&H>0){let F=new ae(H);U.textContent=`🌱 已恢复未保存草稿 · 存于 ${String(F.getHours()).padStart(2,"0")}:${String(F.getMinutes()).padStart(2,"0")}`}ue.style.display="flex"}}else t&&p&&(p.value=t);fe&&(at().then(H=>{!fe.isConnected||!H.length||(fe.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+H.map(U=>`<option value="${v(U.id)}" ${U.id===c?"selected":""}>📔 ${v(U.name)}</option>`).join(""))}).catch(()=>{}),fe.addEventListener("change",()=>{c=fe.value.trim(),ze({quickNoteNotebookId:c||void 0})})),A.querySelector(".lv-qw-draft-clear")?.addEventListener("click",()=>{E();try{o?.removeItem(lt),o?.removeItem(St)}catch{}p&&(p.value="",p.dispatchEvent(new Re("input"))),E(),ue&&(ue.style.display="none"),p?.focus()}),A.addEventListener("click",H=>{H.target?.closest(".lv-qw-undo-btn")&&(H.stopPropagation(),wo(yn(),"一键记事",()=>{let F=A?.querySelector(".lv-qw-recent-strip");F&&(F.outerHTML=j())}))}),Q?.addEventListener("click",()=>{ne(6),l==="daily"?l=n?"current":"custom":l==="current"?l="custom":l="daily";try{o?.setItem(Ut,l)}catch{}Q.textContent=d(),oe&&(oe.style.display=l==="daily"?"flex":"none"),ie&&(ie.style.display=l==="custom"?"flex":"none")}),A.querySelector(".lv-qw-tags-row")?.addEventListener("click",H=>{let U=H.target?.closest(".lv-qw-tag-chip");if(!U||!p)return;let F=U.getAttribute("data-insert")||"";ne(6);let s=F;if(F==="time")s=`${String(new ae().getHours()).padStart(2,"0")}:${String(new ae().getMinutes()).padStart(2,"0")} `;else if(F==="date"){let k=new ae;s=`${k.getFullYear()}-${String(k.getMonth()+1).padStart(2,"0")}-${String(k.getDate()).padStart(2,"0")} `}else F==="doclink"&&n&&(s=`[《${n.title}》](siyuan://blocks/${n.id}) `);let M=p.selectionStart??p.value.length,B=p.selectionEnd??p.value.length;p.value=p.value.slice(0,M)+s+p.value.slice(B),p.selectionStart=p.selectionEnd=M+s.length,p.dispatchEvent(new Re("input")),p.focus();try{o?.setItem(lt,p.value)}catch{}}),p?.addEventListener("keydown",H=>{if(!(H.isComposing||H.keyCode===229)){if(H.key==="Tab"&&!H.shiftKey){H.preventDefault();let U=p.selectionStart??p.value.length,F=p.selectionEnd??p.value.length;p.value=p.value.slice(0,U)+"  "+p.value.slice(F),p.selectionStart=p.selectionEnd=U+2,p.dispatchEvent(new Re("input"));return}if(H.key==="Enter"&&!H.ctrlKey&&!H.metaKey&&!H.shiftKey){let U=p.selectionStart,F=p.value,s=F.lastIndexOf(`
`,U-1)+1,M=F.slice(s,U),B=M.match(/^(\s*)(- \[[ x]\] |- |\* |\d+\. )/);if(B){if(H.preventDefault(),M.trim()===B[0].trim()){p.value=F.slice(0,s)+F.slice(U),p.selectionStart=p.selectionEnd=s,p.dispatchEvent(new Re("input"));return}let k=`
`+(B[0].includes("[ ]")||B[0].includes("[x]")?`${B[1]}- [ ] `:B[0]);p.value=F.slice(0,U)+k+F.slice(p.selectionEnd),p.selectionStart=p.selectionEnd=U+k.length,p.dispatchEvent(new Re("input"))}}}}),p?.addEventListener("input",P)}function Nt(){let t=Ve(),e=xt(),n=Xe(),o=t.lifeLogCategories?.length?[...t.lifeLogCategories]:[...un],r=new Set(un),l=o[0]||"日记",c=t.lifeLogNotebookId||"",i=0,a=!1,d=n?.getItem("lv-lifelog-target-mode"),p=d==="current"&&e?"current":d==="custom"&&t.lifeLogDocumentId?.trim()?"custom":"daily",y=t.lifeLogDocumentId?.trim()||"",m=t.lifeLogDocumentTitle?.trim()||"",S=()=>p==="current"&&e?`目标: ${e.title.slice(0,12)} ↻`:p==="custom"?`目标: ${(m||"指定文档").slice(0,12)} ↻`:"目标: 今日日记 ↻",E=[],T=t.quickNoteAttachMode==="local-link"?"local-link":"assets",P=()=>{let h=new ae(ae.now()-i*6e4);return`${String(h.getHours()).padStart(2,"0")}:${String(h.getMinutes()).padStart(2,"0")}`},j=()=>o.map(w=>{let x=!r.has(w)&&o.length>1?`<button type="button" class="lv-qw-cat-del" data-del-cat="${v(w)}" title="删除自定义分类">×</button>`:"";return`<span class="lv-qw-cat-pill"><button type="button" class="lv-qw-cat-chip ${w===l?"active":""}" data-cat="${v(w)}">${sa(w)} ${v(w)}</button>${x}</span>`}).join("")+(a?'<div class="lv-qw-add-cat-row" style="width:100%;"><input type="text" class="lv-qw-add-cat-input" placeholder="输入新分类名（如：运动、阅读）…" maxlength="12" /><button type="button" class="lv-qw-btn lv-qw-btn-primary lv-qw-add-cat-confirm" style="padding:4px 10px;font-size:11px;">添加</button><button type="button" class="lv-qw-btn lv-qw-add-cat-cancel" style="padding:4px 9px;font-size:11px;">取消</button></div>':'<button type="button" class="lv-qw-add-cat-btn" title="添加自定义分类">+ 自定义</button>'),D=()=>mo(ma(),{catCounts:!0}),g=D(),$=e?'<button type="button" class="lv-qw-tag-chip" data-insert="doclink" title="插入当前文档双链">📎 当前文档</button>':"",b=null,A=null,Q=!1,oe=()=>{if(A!==null){try{Oe(A)}catch{}A=null}Q=!1},fe=()=>{if(A!==null){try{Oe(A)}catch{}A=null}if(!(!Q||!b)){Q=!1;try{b.value?(n?.setItem(it,b.value),n?.setItem(Tt,String(ae.now()))):(n?.removeItem(it),n?.removeItem(Tt))}catch{}}},ie=()=>{if(Q=!0,A!==null)try{Oe(A)}catch{}let h=typeof q<"u"&&typeof q.setTimeout=="function"?q.setTimeout:Pe;A=Number(h(()=>{A=null,fe()},300))},Y=vt({icon:"📒",title:"LifeLog 流",showCharCount:!0,badgeHtml:`<button type="button" class="lv-qw-badge lv-qw-badge-btn lv-qw-ll-badge-target" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${v(S())}</button>`,bodyHtml:`
            <div class="lv-qw-nb-row" style="${p==="daily"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📔 日记本</span>
                <select class="lv-qw-nb-select lv-qw-ll-nb-select"><option value="">✨ 自动识别默认日记本</option></select>
            </div>
            <div class="lv-qw-custom-doc-row" style="${p==="custom"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📄 指定文档</span>
                <span class="lv-qw-custom-doc-name" title="${m||""}">${v(m||(y?"已选文档":"尚未设定指定文档"))}</span>
                <div class="lv-qw-custom-doc-btns">
                    ${e?`<button type="button" class="lv-qw-tag-chip lv-qw-bind-cur-btn" title="将当前打开的《${v(e.title)}》设为指定文档">📎 设为当前</button>`:""}
                    <button type="button" class="lv-qw-tag-chip lv-qw-pick-doc-btn" title="搜索并绑定思源笔记本中的任意文档">🔍 选取文档</button>
                </div>
            </div>
            <div class="lv-qw-categories">${j()}</div>
            <div class="lv-qw-tags-row">
                <span class="lv-qw-tags-label">标记:</span>
                <button type="button" class="lv-qw-tag-chip" data-insert="#进展 ">#进展</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="#待办 ">#待办</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="- [ ] ">- [ ] 待办</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="> ">&gt; 引用</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="time">⏱ 时间</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="date">📅 日期</button>
                ${$}
            </div>
            <textarea class="lv-qw-textarea b3-text-field" placeholder="${et()?"记录进展、状态或思考（点下方 📷 可添加照片）...":"记录进展、状态或思考... (Ctrl+Enter 记录，Tab 缩进，支持列表续行/拖拽/粘贴)"}" rows="5"></textarea>
            <div class="lv-qw-attach-bar">
                <div class="lv-qw-attach-triggers">
                    <button type="button" class="lv-qw-tag-chip lv-qw-btn-img lv-qw-photo-btn" title="添加本地图片 (PNG/JPG/GIF/WebP/SVG)">🖼️ 图片</button>
                    <button type="button" class="lv-qw-tag-chip lv-qw-btn-video" title="添加本地视频 (MP4/WebM/MOV/MKV)">📹 视频</button>
                    <button type="button" class="lv-qw-tag-chip lv-qw-btn-file" title="添加任意本地文件">📎 文件</button>
                    <input type="file" class="lv-qw-hidden-file-input" multiple style="display:none;" />
                </div>
                <div class="lv-qw-link-mode-group" title="电脑端插入方式：存入知识库 assets 跨端漫游，或仅插入本地路径 file:// 直链节省存储">
                    <button type="button" class="lv-qw-mode-pill ${T==="assets"?"is-active":""}" data-attach-mode="assets" title="【存入知识库】：将文件复制上传至思源 assets 目录，支持多端同步漫游">💾 存入知识库</button>
                    <button type="button" class="lv-qw-mode-pill ${T==="local-link"?"is-active":""}" data-attach-mode="local-link" title="【对应链接】：仅插入本地文件路径直链 (file:///)，不拷贝大文件，节省磁盘与流量">🔗 对应链接</button>
                </div>
            </div>
            <div class="lv-qw-attach-strip lv-qw-attach-list" style="display:none;"></div>
            <div class="lv-qw-draft-hint" style="display:none;"><span class="lv-qw-draft-hint-text">🌱 已恢复未保存草稿</span><button type="button" class="lv-qw-draft-clear">清空</button></div>
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                <div class="lv-qw-preview-tag" style="flex:1;min-width:170px;">预览：<span class="lv-qw-preview-text">${P()} ${v(l)}：...</span></div>
                <div class="lv-qw-time-offsets">
                    <button type="button" class="lv-qw-time-chip active" data-offset="0">现在</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="5">-5分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="15">-15分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="30">-30分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="60">-1时</button>
                </div>
            </div>
            ${g}
        `,primaryLabel:"记录到日记",secondaryLabel:"记完继续",onBeforeClose:fe,onSave:async(h,u,w)=>{fe();let x=b?.value?.trim()||"";if(!x&&E.length===0){N.capsule({source:"LifeLog",message:"请输入日志内容或添加附件",duration:1800,archive:!1}),b?.focus();return}if(p==="custom"&&!y){N.capsule({source:"LifeLog",message:"请先指定目标文档",duration:2400,level:"warn",archive:!1}),U(_=>{y=_.id,m=_.content,ze({lifeLogDocumentId:y,lifeLogDocumentTitle:m}),H()});return}let C=h?.textContent||"记录到日记";h&&(h.textContent=E.length>0?"处理附件中…":"记录中…");try{let _=[];if(E.length>0){let me=ae.now();for(let Se=0;Se<E.length;Se++){let ge=E[Se];if(ge)if(ge.mode==="assets"){let De=ge.name.includes(".")?ge.name.split(".").pop():"bin",Ee=`lv-lifelog-${me}-${Se}-${Math.random().toString(36).slice(2,6)}.${De}`;try{if(ge.type==="image"){let Me=await Bo(ge.file,`${me}`,Se+1);if(Me?.path)_.push(`![${ge.name}](${Me.path})`);else{let R=new FormData;R.append("path",`/data/assets/${Ee}`),R.append("file",ge.file,Ee),R.append("isDir","false"),await kt(R),_.push(`![${ge.name}](assets/${Ee})`)}}else{let Me=new FormData;Me.append("path",`/data/assets/${Ee}`),Me.append("file",ge.file,Ee),Me.append("isDir","false"),await kt(Me),ge.type==="video"?_.push(`<video controls src="assets/${Ee}" style="max-width:100%; border-radius:8px;"></video>`):_.push(`[📎 ${ge.name}](assets/${Ee})`)}}catch(Me){console.warn("[LvLifeLog] 附件写入 assets 失败:",Me)}}else{let De=ge.localPath||ge.file.path||"";if(De){let Ee=De.replace(/\\/g,"/"),Me=Ee.startsWith("/")?`file://${Ee}`:`file:///${Ee}`;ge.type==="image"?_.push(`![${ge.name}](${Me})`):ge.type==="video"?_.push(`<video controls src="${Me}" style="max-width:100%; border-radius:8px;"></video>
[📹 本地视频: ${ge.name}](${Me})`):_.push(`[📎 本地文件: ${ge.name}](${Me})`)}else{let Ee=ge.name.includes(".")?ge.name.split(".").pop():"bin",Me=`lv-lifelog-${me}-${Se}-${Math.random().toString(36).slice(2,6)}.${Ee}`;try{let R=new FormData;R.append("path",`/data/assets/${Me}`),R.append("file",ge.file,Me),R.append("isDir","false"),await kt(R),_.push(ge.type==="image"?`![${ge.name}](assets/${Me})`:`[📎 ${ge.name}](assets/${Me})`)}catch{}}}}}let G=P(),ce={time:G,type:l,body:x||"附件记录",source:"lv-launchpad",module:"lifelog",notebook:c||t.lifeLogNotebookId},te=ro(ce),ye=`${G} ${l}：${x}`,V=Object.entries(te).map(([me,Se])=>`${me}="${da(Se)}"`).join(" "),xe=_.length?_.join(`

`):"",Ie=xe?`${ye}
{: ${V} }

${xe}
`:`${ye}
{: ${V} }
`,He=p==="current"&&e?e.id:p==="custom"&&y?y:"",Ae;if(He){let me=await re("/api/block/appendBlock",{data:Ie,dataType:"markdown",parentID:He}),Se=Gt(me.data);Se.blockId&&await re("/api/attr/setBlockAttrs",{id:Se.blockId,attrs:te}),Ae={ok:me.code===0,msg:me.msg,docId:Se.docId||He,blockId:Se.blockId,ids:Se.ids}}else Ae=await rt(Ie,c||t.lifeLogNotebookId,{attrs:te});if(Ae.ok){oe();try{n?.removeItem(it),n?.removeItem(Tt)}catch{}let me=Ae.blockId||Ae.docId,Se=(Ae.ids||[]).filter(R=>R!==Ae.blockId),ge=E.filter(R=>R.type==="image").length,De=E.filter(R=>R.type!=="image").length,Ee=[];ge&&Ee.push(`📷×${ge}`),De&&Ee.push(`📎×${De}`);let Me=Ee.length?`${ye} ${Ee.join(" ")}`:ye;wa(Me,Ae.blockId,Se),E.length=0,B();try{bt().record({category:"note",source:"LifeLog",title:`${l}：${x.replace(/[\r\n]+/g," ").slice(0,24)}`,linkBlockId:me})}catch{}if(w){b&&(b.value="",b.dispatchEvent(new Re("input")),b.focus()),oe();let R=Y?.querySelector(".lv-qw-draft-hint");R&&(R.style.display="none");let X=Y?.querySelector(".lv-qw-recent-strip");X&&(X.outerHTML=D());let le=Ee.length?` · ${Ee.join(" ")}`:"";h&&(h.textContent="✓ 已记，继续"),q.setTimeout(()=>{h&&h.isConnected&&(h.textContent=C)},1200),N.capsule({source:"LifeLog",message:`📒 已记录（${l}${le}），继续下一条`,duration:1800,archive:!1})}else u(),N.capsule({source:"LifeLog",message:`📒 已记录至${p==="current"?"当前文档":p==="custom"?"指定文档":"今日日记"}（${l}${E.length?` · 📎×${E.length}`:""}）`,duration:2600,level:"success",archive:!1,action:{label:"查看",onClick:()=>{me?Qe(me):nt()}}})}else h&&(h.textContent="重试记录"),N.capsule({source:"LifeLog",message:`记录失败: ${Ae.msg||"异常"}`,duration:3e3})}catch{h&&(h.textContent="重试记录"),N.capsule({source:"LifeLog",message:"记录异常",duration:3e3})}}});if(!Y)return;b=Y.querySelector("textarea");let ue=Y.querySelector(".lv-qw-preview-text"),W=Y.querySelector(".lv-qw-categories"),se=Y.querySelector(".lv-qw-time-offsets"),Z=Y.querySelector(".lv-qw-draft-hint"),de=Y.querySelector(".lv-qw-ll-nb-select"),f=Y.querySelector(".lv-qw-ll-badge-target"),K=Y.querySelector(".lv-qw-nb-row"),ve=Y.querySelector(".lv-qw-custom-doc-row"),be=Y.querySelector(".lv-qw-custom-doc-name"),H=()=>{be&&(be.textContent=m||(y?"已选文档":"尚未设定指定文档"),be.title=m||""),f&&(f.textContent=S())};f&&f.addEventListener("click",()=>{p==="daily"?p=e?"current":"custom":p==="current"?p="custom":p="daily";try{n?.setItem("lv-lifelog-target-mode",p)}catch{}K&&(K.style.display=p==="daily"?"flex":"none"),ve&&(ve.style.display=p==="custom"?"flex":"none"),f.textContent=S(),ne(6)}),de&&(at().then(h=>{!de.isConnected||!h.length||(de.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+h.map(u=>`<option value="${v(u.id)}" ${u.id===c?"selected":""}>📔 ${v(u.name)}</option>`).join(""))}).catch(()=>{}),de.addEventListener("change",()=>{c=de.value.trim(),ze({lifeLogNotebookId:c||void 0})})),Y.querySelector(".lv-qw-bind-cur-btn")?.addEventListener("click",()=>{e&&(y=e.id,m=e.title,ze({lifeLogDocumentId:y,lifeLogDocumentTitle:m}),H(),ne(8),N.capsule({source:"LifeLog",message:`已设定指定文档为《${e.title}》`,duration:2200,archive:!1}))});let U=h=>{let u=Y.querySelector(".lv-qw-card");if(!u)return;let w=u.querySelector(".lv-qw-doc-picker-modal");if(w){w.remove();return}let x=I.createElement("div");x.className="lv-qw-doc-picker-modal",x.innerHTML=`
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <strong style="font-size:12px;color:var(--lv-lp-text);">🔍 选取 LifeLog 指定目标文档</strong>
                <button type="button" class="lv-qw-doc-picker-close" aria-label="关闭选取" title="关闭 (Esc)" style="border:none;background:transparent;cursor:pointer;color:var(--lv-lp-text-sub);font-size:14px;padding:4px 8px;min-width:32px;min-height:32px;border-radius:5px;">✕</button>
            </div>
            <input type="text" class="lv-qw-doc-search-input" placeholder="输入关键词搜索文档..." autofocus />
            <div class="lv-qw-doc-results"></div>
        `;let C=x.querySelector(".lv-qw-doc-search-input"),_=x.querySelector(".lv-qw-doc-results"),G=()=>x.remove();x.querySelector(".lv-qw-doc-picker-close")?.addEventListener("click",G);let ce=async ye=>{if(_){_.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索中…</div>';try{let V=ye.trim(),xe=V.replace(/'/g,"''").replace(/([%_\\])/g,"\\$1"),Ie=V?`SELECT id, content FROM blocks WHERE type='d' AND content LIKE '%${xe}%' ESCAPE '\\' ORDER BY updated DESC LIMIT 15`:"SELECT id, content FROM blocks WHERE type='d' ORDER BY updated DESC LIMIT 15",He=await re("/api/query/sql",{stmt:Ie}),Ae=Array.isArray(He.data)?He.data:[];Ae.length>0?(_.innerHTML=Ae.map(me=>`
                        <button type="button" class="lv-qw-doc-item" data-doc-id="${me.id}" data-doc-title="${v(me.content||"未命名文档")}">
                            <span>📄 ${v(me.content||"未命名文档")}</span>
                            <small style="color:var(--lv-lp-text-sub);font-size:10px;">${me.id.slice(0,15)}</small>
                        </button>
                    `).join(""),_.querySelectorAll(".lv-qw-doc-item").forEach(me=>{me.addEventListener("click",()=>{let Se=me.getAttribute("data-doc-id")||"",ge=me.getAttribute("data-doc-title")||"";h({id:Se,content:ge}),G()})})):_.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">未找到相关文档</div>'}catch{_&&(_.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索失败</div>')}}},te=null;C?.addEventListener("input",()=>{te&&Oe(te),te=q.setTimeout(()=>{ce(C.value)},120)}),u.appendChild(x),ce(""),q.setTimeout(()=>C?.focus(),40)};Y.querySelector(".lv-qw-pick-doc-btn")?.addEventListener("click",()=>{ne(6),U(h=>{y=h.id,m=h.content,ze({lifeLogDocumentId:y,lifeLogDocumentTitle:m}),H(),N.capsule({source:"LifeLog",message:`已设定指定文档为《${h.content}》`,duration:2200,archive:!1})})});let F=Y.querySelector(".lv-qw-hidden-file-input"),s=Y.querySelector(".lv-qw-attach-list"),M=Y.querySelectorAll(".lv-qw-mode-pill");M.forEach(h=>{h.addEventListener("click",()=>{let u=h.getAttribute("data-attach-mode");u&&u!==T&&(T=u,M.forEach(w=>w.classList.toggle("is-active",w.getAttribute("data-attach-mode")===u)),ze({quickNoteAttachMode:u}),E.forEach(w=>{w.mode=u}),B(),ne(6),N.capsule({source:"LifeLog",message:u==="assets"?"已切换：存入知识库 (assets 跨端漫游)":"已切换：插入对应链接 (file:// 本地直链)",duration:1800,archive:!1}))})});let B=()=>{if(s){if(E.length===0){s.style.display="none",s.innerHTML="",O();return}s.style.display="flex",s.innerHTML=E.map(h=>`
            <div class="lv-qw-attach-chip" data-att-id="${h.id}">
                ${h.previewUrl?`<img class="lv-qw-attach-thumb" src="${h.previewUrl}" alt="${v(h.name)}" />`:`<span style="font-size:14px;">${h.type==="video"?"📹":"📎"}</span>`}
                <span class="lv-qw-attach-name" title="${v(h.name)}">${v(h.name)}</span>
                <small class="lv-qw-attach-size">${h.sizeStr}</small>
                <button type="button" class="lv-qw-item-mode-btn" data-toggle="${h.id}" title="点击切换此文件的插入模式">${h.mode==="assets"?"💾 知识库":"🔗 本地链"}</button>
                <button type="button" class="lv-qw-attach-remove" data-del="${h.id}" title="移除附件">✕</button>
            </div>
        `).join(""),s.querySelectorAll("[data-toggle]").forEach(h=>{h.addEventListener("click",u=>{u.stopPropagation();let w=h.getAttribute("data-toggle"),x=E.find(C=>C.id===w);x&&(x.mode=x.mode==="assets"?"local-link":"assets",B())})}),s.querySelectorAll("[data-del]").forEach(h=>{h.addEventListener("click",u=>{u.stopPropagation();let w=h.getAttribute("data-del"),x=E.findIndex(C=>C.id===w);if(x>=0){let C=E[x];if(C){if(C.previewUrl)try{URL.revokeObjectURL(C.previewUrl)}catch{}re("/api/file/removeFile",{path:`/data/assets/${C.name}`}).catch(()=>{})}E.splice(x,1),B()}})}),O()}},k=h=>{for(let u of h){let w=u.type.startsWith("image/")?"image":u.type.startsWith("video/")?"video":"file",x=String(u.path||""),C=u.size>1024*1024?`${(u.size/(1024*1024)).toFixed(1)}MB`:`${Math.round(u.size/1024)}KB`,_=w==="image"?URL.createObjectURL(u):void 0;E.push({id:`att-${ae.now()}-${Math.random().toString(36).slice(2,6)}`,file:u,name:u.name,sizeStr:C,type:w,mode:T,localPath:x,previewUrl:_})}B(),ne(8)};Y.querySelector(".lv-qw-btn-img")?.addEventListener("click",()=>{F&&(F.accept="image/*",F.click())}),Y.querySelector(".lv-qw-btn-video")?.addEventListener("click",()=>{F&&(F.accept="video/*",F.click())}),Y.querySelector(".lv-qw-btn-file")?.addEventListener("click",()=>{F&&(F.accept="*/*",F.click())}),F?.addEventListener("change",()=>{F.files?.length&&(k(Array.from(F.files)),F.value="")}),b?.addEventListener("dragover",h=>{h.preventDefault(),b.classList.add("is-dragover")}),b?.addEventListener("dragleave",()=>{b.classList.remove("is-dragover")}),b?.addEventListener("drop",h=>{h.preventDefault(),b.classList.remove("is-dragover"),h.dataTransfer?.files?.length&&(k(Array.from(h.dataTransfer.files)),N.capsule({source:"LifeLog",message:`📎 已拖入 ${h.dataTransfer.files.length} 个文件`,duration:1800,archive:!1}))}),b?.addEventListener("paste",h=>{let u=h;u.clipboardData?.files?.length&&(k(Array.from(u.clipboardData.files)),N.capsule({source:"LifeLog",message:"📎 已添加剪贴板文件",duration:1800,archive:!1}))}),Y.querySelector(".lv-qw-tags-row")?.addEventListener("click",h=>{let u=h.target?.closest(".lv-qw-tag-chip");if(!u||!b)return;let w=u.getAttribute("data-insert")||"";ne(6);let x=w;if(w==="time")x=`${String(new ae().getHours()).padStart(2,"0")}:${String(new ae().getMinutes()).padStart(2,"0")} `;else if(w==="date"){let G=new ae;x=`${G.getFullYear()}-${String(G.getMonth()+1).padStart(2,"0")}-${String(G.getDate()).padStart(2,"0")} `}else w==="doclink"&&e&&(x=`[《${e.title}》](siyuan://blocks/${e.id}) `);let C=b.selectionStart??b.value.length,_=b.selectionEnd??b.value.length;b.value=b.value.slice(0,C)+x+b.value.slice(_),b.selectionStart=b.selectionEnd=C+x.length,b.dispatchEvent(new Re("input")),b.focus();try{n?.setItem(it,b.value)}catch{}});let L=n?.getItem(it);if(L&&b&&(b.value=L,Z)){let h=Number(n?.getItem(Tt)||0),u=Z.querySelector(".lv-qw-draft-hint-text")||Z.querySelector("span");if(u&&h>0){let w=new ae(h);u.textContent=`🌱 已恢复未保存草稿 · 存于 ${String(w.getHours()).padStart(2,"0")}:${String(w.getMinutes()).padStart(2,"0")}`}Z.style.display="flex"}Y.addEventListener("click",h=>{h.target?.closest(".lv-qw-undo-btn")&&(h.stopPropagation(),wo(bn(),"LifeLog",()=>{let w=Y?.querySelector(".lv-qw-recent-strip");w&&(w.outerHTML=D())}))}),Y.querySelector(".lv-qw-draft-clear")?.addEventListener("click",()=>{oe();try{n?.removeItem(it),n?.removeItem(Tt)}catch{}b&&(b.value="",b.dispatchEvent(new Re("input"))),oe(),Z&&(Z.style.display="none"),b?.focus()}),Y.addEventListener("click",h=>{let u=h.target?.closest(".lv-qw-attach-thumb img");if(u?.src){h.stopPropagation(),ne(6);let w=I.createElement("div");w.className="lv-qw-lightbox",w.style.cssText="position:fixed;inset:0;z-index:1150;background:rgba(0,0,0,0.85);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;cursor:zoom-out;animation:lvNoticeFadeIn .15s ease-out;",w.innerHTML=`<img src="${v(u.src)}" style="max-width:92vw;max-height:88vh;object-fit:contain;border-radius:8px;box-shadow:0 12px 36px rgba(0,0,0,0.5);" /><button type="button" class="lv-qw-lightbox-close" aria-label="关闭图片" title="关闭 (Esc)" style="position:absolute;top:16px;right:20px;font-size:24px;color:#fff;background:transparent;border:none;cursor:pointer;padding:8px;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;">✕</button>`;let x=()=>{w.remove()};w.addEventListener("click",x),I.body.appendChild(w)}});let O=()=>{if(!ue)return;let h=E.filter(C=>C.type==="image").length,u=E.filter(C=>C.type!=="image").length,w=[];h&&w.push(`📷×${h}`),u&&w.push(`📎×${u}`);let x=w.length?` ${w.join(" ")}`:"";ue.textContent=`${P()} ${l}：${b?.value?.trim()||"..."}${x}`};O();let ee=()=>{let u=W?.querySelector(".lv-qw-add-cat-input")?.value?.trim();a=!1,u&&(o.includes(u)||(o.push(u),ze({lifeLogCategories:o})),l=u,ne(8)),W&&(W.innerHTML=j()),O(),b?.focus()};W?.addEventListener("keydown",h=>{let u=h;u.isComposing||u.keyCode===229||W.querySelector(".lv-qw-add-cat-input")&&(u.key==="Enter"?(u.preventDefault(),u.stopPropagation(),ee()):u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),a=!1,W.innerHTML=j(),b?.focus()))}),W?.addEventListener("click",h=>{let u=h.target;if(u?.closest(".lv-qw-add-cat-btn")){ne(8),a=!0,W.innerHTML=j(),q.setTimeout(()=>W.querySelector(".lv-qw-add-cat-input")?.focus(),20);return}if(u?.closest(".lv-qw-add-cat-confirm")){ee();return}if(u?.closest(".lv-qw-add-cat-cancel")){a=!1,W.innerHTML=j(),b?.focus();return}let w=u?.closest(".lv-qw-cat-del");if(w){h.stopPropagation();let C=w.getAttribute("data-del-cat"),_=C?o.indexOf(C):-1;_!==-1&&o.length>1&&(o.splice(_,1),l===C&&(l=o[0]||"日记"),ze({lifeLogCategories:o}),W.innerHTML=j(),O(),ne(6));return}let x=u?.closest(".lv-qw-cat-chip");x&&(W.querySelectorAll(".lv-qw-cat-chip").forEach(C=>C.classList.remove("active")),x.classList.add("active"),l=x.getAttribute("data-cat")||"日记",ne(6),O())}),se?.addEventListener("click",h=>{let u=h.target?.closest(".lv-qw-time-chip");u&&(se.querySelectorAll(".lv-qw-time-chip").forEach(w=>w.classList.remove("active")),u.classList.add("active"),i=parseInt(u.getAttribute("data-offset")||"0",10),ne(6),O())}),b?.addEventListener("keydown",h=>{if(!(h.isComposing||h.keyCode===229)&&h.key==="Tab"&&!h.shiftKey){h.preventDefault();let u=b.selectionStart??b.value.length,w=b.selectionEnd??b.value.length;b.value=b.value.slice(0,u)+"  "+b.value.slice(w),b.selectionStart=b.selectionEnd=u+2,b.dispatchEvent(new Re("input"))}}),b?.addEventListener("input",()=>{ie(),O()})}function Rn(t="topbar"){if(typeof I>"u")return;Te(),$e();let e=t,n=vt({icon:"⚙️",title:"小驴罗盘与全生态统一设置",badgeHtml:'<span class="lv-qw-badge">通用调度中枢</span>',bodyHtml:`
            <div class="lv-cfg-container" style="display:flex;width:100%;height:100%;min-height:0;flex:1 1 auto;">
                <div class="lv-cfg-sidebar"></div>
                <div class="lv-cfg-panel"></div>
            </div>
        `,primaryLabel:"保存并关闭",onSave:async(g,$)=>{$(),N.capsule({source:"罗盘设置",message:"✓ 设置已全部保存生效",duration:2200,level:"success",archive:!1})}});if(!n)return;let o=n.querySelector(".lv-qw-card");o&&(o.style.width="min(760px, 94vw)",o.style.maxWidth="760px",o.style.height="min(560px, 86vh)",o.style.maxHeight="560px",o.style.display="flex",o.style.flexDirection="column");let r=n.querySelector(".lv-qw-body");r&&(r.style.flex="1 1 auto",r.style.minHeight="0",r.style.padding="0",r.style.display="flex",r.style.overflow="hidden");let l=n.querySelector(".lv-qw-tip"),c=g=>{l&&(l.textContent=g||"✓ 已实时自动保存",l.style.color="var(--lv-lp-accent, #2563eb)",l.style.fontWeight="600",q.setTimeout(()=>{l&&(l.textContent=et()?"点「保存并关闭」退出 · 修改已实时生效":"修改实时生效 · Esc 或点「保存并关闭」退出",l.style.color="",l.style.fontWeight="")},2200))},i=(g,$,b)=>{let A=m.find(Q=>Q.id===g);A&&A.render($,b)},a=g=>{let $=je.getEnabledActions(!0).filter(A=>A.installed!==!1&&!A.destructive&&A.id!=="delete-block");return[`<option value="none" ${g==="none"?"selected":""}>🚫 关闭双击（仅单击展开菜单）</option>`,...$.map(A=>`<option value="${v(A.id)}" ${A.id===g?"selected":""}>${v(A.glyph||"⚡")} ${v(A.label)}</option>`)].join("")},d={"siyuan-checkin":"小驴打卡","siyuan-home":"小驴管家","siyuan-contacts":"小驴人脉","siyuan-glean":"小驴拾遗","siyuan-lv-cards":"小驴闪卡","siyuan-exam":"小驴考试","xiaolv-common":"小驴常用","siyuan-speed-switch":"小驴雷切"},p=()=>{let g=z.getLvEcosystemToggles(),$=Object.entries(d).map(([b,A])=>{let Q=g.aiSharedKeyAllowedPlugins?.[b]!==!1;return`<label style="display:inline-flex;align-items:center;gap:4px;font-size:11px;padding:2px 7px;border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));background:var(--lv-lp-card-bg,#fff);cursor:pointer;">
                <input type="checkbox" class="lv-eco-ai-plugin-allow" data-plugin-id="${v(b)}" ${Q?"checked":""} />
                <span>${v(A)}</span>
            </label>`}).join("");return`
            <div class="lv-eco-controls-card" style="display:flex;flex-direction:column;gap:8px;padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));margin-bottom:8px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                    <strong style="font-size:12.5px;color:var(--lv-lp-text);">🎛️ 生态共用能力总控（6 大独立开关）</strong>
                    <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">单仓插件可按需逐项关闭，即时生效</span>
                </div>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <span>① 块助手（默认关闭 · 400ms 零闪烁点选）</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="blockAssistant" ${g.blockAssistant?"checked":""} />
                </label>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;padding-left:14px;color:var(--lv-lp-text-sub,#64748b);">
                    <span>↳ 仅用快捷键 Alt+B 唤醒（隐藏悬浮入口）</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="blockAssistantAltBOnly" ${g.blockAssistantAltBOnly?"checked":""} />
                </label>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <span>② 小驴罗盘总入口（顶栏磁贴 / 移动球 / 弹出坞）</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="launchpad" ${g.launchpad?"checked":""} />
                </label>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <span>③ 统一通知中心</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="noticeCenter" ${g.noticeCenter?"checked":""} />
                </label>
                <div style="display:flex;flex-wrap:wrap;gap:12px;padding-left:14px;font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);">
                    <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
                        <input type="checkbox" class="lv-eco-toggle" data-key="externalModalHarmonizer" ${g.externalModalHarmonizer?"checked":""} />
                        <span>第三方弹窗收拢哨兵</span>
                    </label>
                    <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
                        <input type="checkbox" class="lv-eco-toggle" data-key="nativeMessageBridge" ${g.nativeMessageBridge?"checked":""} />
                        <span>原生 #message 接管</span>
                    </label>
                </div>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <span>④ 仅允许思源本体 AI（硬阻断一切外部模型与公用池外发）</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="aiSiyuanOnly" ${g.aiSiyuanOnly?"checked":""} />
                </label>
                <div style="padding-left:14px;display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">↳ 共享 AI Key 按插件授权（取消勾选将拒绝读取共享密钥）：</span>
                    <div style="display:flex;flex-wrap:wrap;gap:5px;">${$}</div>
                </div>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <span>⑤ 活动流与日记联动（关闭后停采活动与停写日记）</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="activityLog" ${g.activityLog?"checked":""} />
                </label>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
                        <input type="checkbox" class="lv-eco-toggle" data-key="autoSnapshotVault" ${g.autoSnapshotVault?"checked":""} />
                        <span>⑥ 8 仓共用跨机自动快照容灾</span>
                    </label>
                    <button type="button" class="lv-qw-tag-chip lv-eco-open-vault-wizard-btn" style="padding:2px 9px;font-size:11px;">🛡️ 打开恢复向导</button>
                </div>
            </div>
        `},y=(g,$)=>{g.querySelectorAll(".lv-eco-toggle").forEach(b=>{b.addEventListener("change",()=>{let A=b.getAttribute("data-key");if(!A)return;let Q=!!b.checked;if(z.setLvEcosystemToggles({[A]:Q}),A==="blockAssistant")try{je.setEnabled(Q)}catch{}$("✓ 生态总控开关已更新")})}),g.querySelectorAll(".lv-eco-ai-plugin-allow").forEach(b=>{b.addEventListener("change",()=>{let A=b.getAttribute("data-plugin-id");if(!A)return;let oe={...z.getLvEcosystemToggles().aiSharedKeyAllowedPlugins||{},[A]:!!b.checked};z.setLvEcosystemToggles({aiSharedKeyAllowedPlugins:oe}),$("✓ 共享 AI Key 插件授权已更新")})}),g.querySelector(".lv-eco-open-vault-wizard-btn")?.addEventListener("click",()=>{z.openVaultRestoreWizard?.()})},m=[{id:"topbar",title:"顶栏与罗盘",icon:"📌",render:(g,$)=>{let b=Ne(),A=b.getItems(),Q=je.isEnabled(),oe=je.getDoubleClickActionId();g.innerHTML=p()+`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);">
                        👋 <strong>顶栏与罗盘主权管理</strong>：自主决定哪些生态插件<strong>常驻在思源顶栏</strong>，哪些<strong>仅在罗盘坞内收敛</strong>，哪些<strong>彻底隐藏</strong>（仅保留快捷键/穿透搜索唤醒）。
                    </div>
                    <div style="display:flex;flex-direction:column;gap:8px;padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">🧩 启用块助手（编辑器右缘浮标与 Alt+B 菜单）</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">关闭后立即移除页面胶囊与浮层，且 Alt+B 不再弹出；装任意 1 个小驴插件即可完整使用</span>
                            </div>
                            <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;flex-shrink:0;font-size:12px;font-weight:600;color:var(--lv-lp-text);">
                                <input type="checkbox" class="lv-cfg-block-assistant-toggle" ${Q?"checked":""} />
                                <span class="lv-cfg-block-assistant-state">${Q?"已启用":"已停用"}</span>
                            </label>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12px;color:var(--lv-lp-text);display:block;">双击胶囊/快捷入口触发动作</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">双击块助手胶囊时直接执行的高频动作（仅含当前已启用动作）</span>
                            </div>
                            <select class="lv-cfg-ba-dblclick-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:4px 8px;border-radius:6px;font-size:12px;cursor:pointer;flex-shrink:0;max-width:220px;">
                                ${a(oe)}
                            </select>
                        </div>
                    </div>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px;flex-wrap:wrap;">
                        <div style="font-weight:700;font-size:12.5px;color:var(--lv-lp-accent,#2563eb);">📌 生态插件列表、排序与驻留形态</div>
                        <div style="display:flex;gap:6px;flex-wrap:wrap;">
                            <button type="button" class="lv-qw-tag-chip lv-cfg-reset-order-btn" style="padding:3px 9px;font-size:11px;color:var(--lv-lp-text-sub);">↺ 恢复默认顺序</button>
                            <button type="button" class="lv-qw-tag-chip lv-cfg-all-pinned-btn" style="padding:3px 9px;font-size:11px;color:var(--lv-lp-accent);">📌 全部平铺到顶栏</button>
                            <button type="button" class="lv-qw-tag-chip lv-cfg-all-docked-btn" style="padding:3px 9px;font-size:11px;color:var(--lv-lp-accent);">📥 全部收敛到罗盘</button>
                        </div>
                    </div>
                    <div class="lv-cfg-plugins-list" style="display:flex;flex-direction:column;gap:6px;">
                        ${A.map((W,se)=>{let Z=v(W.id),de=v(W.fullName&&!W.fullName.includes("<")?W.fullName:W.name||W.id),f=tt(W.id,W.color),K=Wt(W.id,16),ve=se===0,be=se===A.length-1;return`
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));flex-wrap:wrap;">
                                    <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 160px;">
                                        <span style="color:${f};display:inline-flex;align-items:center;flex-shrink:0;">${K}</span>
                                        <div style="display:flex;flex-direction:column;gap:1px;min-width:0;">
                                            <strong style="font-size:13px;color:var(--lv-lp-text);">${de}</strong>
                                            <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${v(W.desc||"")}</span>
                                        </div>
                                    </div>
                                    <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                                        <button type="button" class="lv-qw-tag-chip lv-cfg-order-up-btn" data-order-id="${Z}" title="上移磁贴" aria-label="上移" ${ve?"disabled":""} style="padding:3px 7px;font-size:11px;min-width:26px;opacity:${ve?"0.4":"1"};">↑</button>
                                        <button type="button" class="lv-qw-tag-chip lv-cfg-order-down-btn" data-order-id="${Z}" title="下移磁贴" aria-label="下移" ${be?"disabled":""} style="padding:3px 7px;font-size:11px;min-width:26px;opacity:${be?"0.4":"1"};">↓</button>
                                        <select class="lv-cfg-state-select" data-plugin-id="${Z}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:4px 8px;border-radius:6px;font-size:12px;cursor:pointer;flex-shrink:0;max-width:155px;">
                                            <option value="docked" ${W.state==="docked"?"selected":""}>📥 仅在罗盘坞内 (顶栏隐藏)</option>
                                            <option value="pinned" ${W.state==="pinned"?"selected":""}>📌 置顶在外 (顶栏+坞内同时显示)</option>
                                            <option value="hidden" ${W.state==="hidden"?"selected":""}>👁️ 彻底隐藏 (仅快捷键唤醒)</option>
                                        </select>
                                    </div>
                                </div>
                            `}).join("")}
                    </div>
                `,y(g,$);let fe=g.querySelector(".lv-cfg-block-assistant-toggle"),ie=g.querySelector(".lv-cfg-block-assistant-state"),Y=W=>{fe&&(fe.checked=W),ie&&(ie.textContent=W?"已启用":"已停用")};if(fe?.addEventListener("change",()=>{let W=!!fe.checked;je.setEnabled(W),Y(W),$(W?"✓ 已启用块助手":"✓ 已停用并清理块助手")}),typeof q<"u"){let W=se=>{if(!g.isConnected){q.removeEventListener("lv-block-assistant-toggle",W);return}let Z=se?.detail?.enabled;Y(typeof Z=="boolean"?Z:je.isEnabled())};q.addEventListener("lv-block-assistant-toggle",W)}let ue=g.querySelector(".lv-cfg-ba-dblclick-select");ue?.addEventListener("change",()=>{let W=je.setDoubleClickActionId(ue.value);ue.value=W,$(W==="none"?"✓ 已关闭胶囊双击触发":"✓ 双击触发动作已保存")}),g.querySelectorAll(".lv-cfg-state-select").forEach(W=>{W.addEventListener("change",()=>{let se=W.getAttribute("data-plugin-id"),Z=W.value;se&&(Z==="pinned"||Z==="docked"||Z==="hidden")&&(b.setPluginState(se,Z),dt(),$("✓ 图标状态已更新"))})}),g.querySelectorAll(".lv-cfg-order-up-btn").forEach(W=>{W.addEventListener("click",()=>{let se=W.getAttribute("data-order-id");se&&b.movePluginOrder?.(se,"up")&&(i("topbar",g,$),$("✓ 磁贴已上移"))})}),g.querySelectorAll(".lv-cfg-order-down-btn").forEach(W=>{W.addEventListener("click",()=>{let se=W.getAttribute("data-order-id");se&&b.movePluginOrder?.(se,"down")&&(i("topbar",g,$),$("✓ 磁贴已下移"))})}),g.querySelector(".lv-cfg-reset-order-btn")?.addEventListener("click",()=>{b.resetPluginOrder?.(),i("topbar",g,$),$("✓ 已恢复默认顺序")}),g.querySelector(".lv-cfg-all-pinned-btn")?.addEventListener("click",()=>{b.getItems().forEach(W=>b.setPluginState(W.id,"pinned")),dt(),i("topbar",g,$),$("✓ 已全部平铺至顶栏")}),g.querySelector(".lv-cfg-all-docked-btn")?.addEventListener("click",()=>{b.getItems().forEach(W=>b.setPluginState(W.id,"docked")),dt(),i("topbar",g,$),$("✓ 已全部收敛至罗盘")})}},{id:"block-assistant",title:"块助手",icon:"🧩",render:(g,$)=>{let b=je.isEnabled(),A=je.getDoubleClickActionId();g.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);">
                        🧩 <strong>全能块助手（1–8 任意插件原生底座）</strong>：装任意 1 个小驴插件即可享用完整思源本体块增强（默认「🔄 转换块类型」+ 聚焦/引用/折叠/克隆），并按已装插件动态装配专属跨插件流转。
                    </div>
                    <div style="display:flex;flex-direction:column;gap:12px;">
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">启用块助手（悬浮胶囊与 Alt+B 菜单）</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">关闭后立即卸载页面胶囊且 Alt+B 不再弹出</span>
                            </div>
                            <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;flex-shrink:0;font-size:12px;font-weight:600;color:var(--lv-lp-text);">
                                <input type="checkbox" class="lv-cfg-block-assistant-toggle" ${b?"checked":""} />
                                <span class="lv-cfg-block-assistant-state">${b?"已启用":"已停用"}</span>
                            </label>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">双击胶囊/快捷入口触发动作</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">默认「🔄 转换块类型」，支持改为任意已启用动作或关闭双击</span>
                            </div>
                            <select class="lv-cfg-ba-dblclick-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                ${a(A)}
                            </select>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">动作资产库与 5 槽常驻排序</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">自定义启用动作、置顶常驻槽位与声明式快捷指令</span>
                            </div>
                            <button type="button" class="lv-qw-tag-chip lv-cfg-open-ba-store-btn" style="padding:5px 12px;font-size:12px;font-weight:600;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));">📦 打开块助手资产库</button>
                        </div>
                    </div>
                `;let Q=g.querySelector(".lv-cfg-block-assistant-toggle"),oe=g.querySelector(".lv-cfg-block-assistant-state");Q?.addEventListener("change",()=>{let ie=!!Q.checked;je.setEnabled(ie),oe&&(oe.textContent=ie?"已启用":"已停用"),$(ie?"✓ 已启用块助手":"✓ 已停用并清理块助手")});let fe=g.querySelector(".lv-cfg-ba-dblclick-select");fe?.addEventListener("change",()=>{let ie=je.setDoubleClickActionId(fe.value);fe.value=ie,$(ie==="none"?"✓ 已关闭胶囊双击触发":"✓ 双击触发动作已保存")}),g.querySelector(".lv-cfg-open-ba-store-btn")?.addEventListener("click",()=>{je.openStoreDialog({onConfigChange:()=>{g.isConnected&&i("block-assistant",g,$)}})})}},{id:"workspace",title:"极速工作台",icon:"⚡",render:(g,$)=>{let b=Ve(),A=lo(),Q=yt(),oe=b.lifeLogCategories||un,fe=["日记","工作","家庭","思考","记录","读书","复盘","灵感","健康"];g.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);">
                        ⚡ <strong>极速工作台与随手记</strong>：全局快捷键 N (一键记事)、L (叶归 LifeLog)、V (剪贴入库) 以及手机端悬浮球的核心配置。
                    </div>
                    <div style="display:flex;flex-direction:column;gap:12px;">
                        <div style="display:flex;flex-direction:column;gap:6px;">
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);">LifeLog 分类流（逗号分隔）</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">点击下方常用标签可直接追加</span>
                            </div>
                            <input type="text" class="lv-cfg-lifelog-cats b3-text-field" value="${v(oe.join(", "))}" style="font-size:12px;padding:6px 10px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);" />
                            <div class="lv-cfg-cat-chips" style="display:flex;gap:5px;flex-wrap:wrap;margin-top:2px;">
                                ${fe.map(Z=>`<button type="button" class="lv-qw-tag-chip lv-cfg-add-cat-btn" data-cat="${v(Z)}" style="padding:2px 7px;font-size:11px;${oe.includes(Z)?"background:var(--lv-lp-accent-soft);color:var(--lv-lp-accent);font-weight:600;":""}">${v(Z)}</button>`).join("")}
                            </div>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">日记目标笔记本</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">新写日记或追加 LifeLog 时默认定位的笔记本</span>
                            </div>
                            <select class="lv-cfg-nb-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                <option value="">✨ 自动识别默认日记本</option>
                                ${b.lifeLogNotebookId?`<option value="${v(b.lifeLogNotebookId)}" selected>📔 已选笔记本</option>`:""}
                            </select>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">📔 日记小驴记录区默认折叠</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">开启后各插件写入当日日记的记录自动收敛在折叠的「🐴 小驴记录」区，不干扰手写日记</span>
                            </div>
                            <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;flex-shrink:0;font-size:12px;font-weight:600;color:var(--lv-lp-text);">
                                <input type="checkbox" class="lv-cfg-diary-zone-fold-toggle" ${A.defaultFolded?"checked":""} />
                                <span class="lv-cfg-diary-zone-fold-state">${A.defaultFolded?"默认折叠":"默认展开"}</span>
                            </label>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">标题级别：四级(默认)/三级</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">当日日记「🐴 小驴记录」分区的标题层级（已移动位置或既有分区保持原位置不重复创建）</span>
                            </div>
                            <select class="lv-cfg-diary-zone-level-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                <option value="4" ${A.headingLevel===4?"selected":""}>四级标题 #### 🐴 小驴记录（默认）</option>
                                <option value="3" ${A.headingLevel===3?"selected":""}>三级标题 ### 🐴 小驴记录</option>
                            </select>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">手机端罗盘入口形态</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">移动端思源上的入口呈现（双击悬浮球可瞬发闪记）</span>
                            </div>
                            <select class="lv-cfg-mobile-mode-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                <option value="both" ${Q==="both"?"selected":""}>🔘 悬浮球 + 顶栏按钮 (推荐)</option>
                                <option value="ball" ${Q==="ball"?"selected":""}>🎯 仅悬浮球</option>
                                <option value="topbar" ${Q==="topbar"?"selected":""}>📌 仅顶栏按钮</option>
                                <option value="none" ${Q==="none"?"selected":""}>🙈 隐藏手机端入口</option>
                            </select>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">一键记事附件保存方式</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">随手粘贴或拖入的截图与照片存储策略</span>
                            </div>
                            <select class="lv-cfg-attach-mode-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                <option value="assets" ${b.quickNoteAttachMode!=="local-link"?"selected":""}>📁 统一存入思源 assets 资源库 (推荐)</option>
                                <option value="local-link" ${b.quickNoteAttachMode==="local-link"?"selected":""}>🔗 本地相对文件链接</option>
                            </select>
                        </div>
                    </div>
                `;let ie=g.querySelector(".lv-cfg-lifelog-cats"),Y=()=>{if(!ie)return;let Z=ie.value.split(/[,，]/).map(de=>de.trim()).filter(Boolean);Z.length>0&&(ze({lifeLogCategories:Z}),$("✓ 分类已保存"))};ie?.addEventListener("change",Y),g.querySelectorAll(".lv-cfg-add-cat-btn").forEach(Z=>{Z.addEventListener("click",()=>{let de=Z.getAttribute("data-cat");if(!de||!ie)return;let f=ie.value.split(/[,，]/).map(K=>K.trim()).filter(Boolean);f.includes(de)||(f.push(de),ie.value=f.join(", "),Y(),i("workspace",g,$))})});let ue=g.querySelector(".lv-cfg-diary-zone-fold-toggle"),W=g.querySelector(".lv-cfg-diary-zone-fold-state");ue?.addEventListener("change",()=>{let Z=!!ue.checked;io({defaultFolded:Z}),W&&(W.textContent=Z?"默认折叠":"默认展开"),$(Z?"✓ 日记小驴记录区已设为默认折叠":"✓ 日记小驴记录区已设为默认展开")}),g.querySelector(".lv-cfg-diary-zone-level-select")?.addEventListener("change",Z=>{let de=Number(Z.target.value)===3?3:4;io({headingLevel:de}),$(`✓ 小驴记录区标题级别已设为${de===3?"三级":"四级"}`)});let se=g.querySelector(".lv-cfg-nb-select");se&&(at().then(Z=>{!se.isConnected||!Z.length||(se.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+Z.map(de=>`<option value="${v(de.id)}" ${de.id===b.lifeLogNotebookId?"selected":""}>📔 ${v(de.name)}</option>`).join(""))}).catch(()=>{}),se.addEventListener("change",()=>{let Z=se.value.trim();ze({lifeLogNotebookId:Z||void 0,diaryNotebookId:Z||void 0,quickNoteNotebookId:Z||void 0}),$("✓ 目标日记本已更新")})),g.querySelector(".lv-cfg-mobile-mode-select")?.addEventListener("change",Z=>{let de=Z.target.value;(de==="both"||de==="ball"||de==="topbar"||de==="none")&&(dn(de),$("✓ 手机端入口已保存"))}),g.querySelector(".lv-cfg-attach-mode-select")?.addEventListener("change",Z=>{let de=Z.target.value;ze({quickNoteAttachMode:de}),$("✓ 附件存储策略已保存")})}},{id:"appearance",title:"动态与庆祝",icon:"🎨",render:g=>{g.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);margin-bottom:8px;">
                        🎨 <strong>全生态动态与庆祝效果</strong>：集中管理减弱动态效果与关闭庆祝撒花，对本机全部小驴插件生效，各单插件不再重复设置。
                    </div>
                    <div class="lv-cfg-uiprefs-mount"></div>
                `;let $=g.querySelector(".lv-cfg-uiprefs-mount"),b=typeof q<"u"&&q.LvUiPrefs||null;$&&b&&typeof b.createLvUiPrefsSection=="function"?$.appendChild(b.createLvUiPrefsSection({scope:"ecosystem"})):$&&($.innerHTML=`
                        <div style="padding:16px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:12px;color:var(--lv-lp-text-sub);">
                            已接入全生态统一偏好键（lv_ui_prefs_v1），支持动效总档（完整/精简/关闭）与庆祝效果自主配置。
                        </div>
                    `)}},{id:"ai",title:"AI 调度中枢",icon:"🤖",render:(g,$)=>{try{Wo().getConfig()}catch{}let b=typeof q<"u"&&q.loadAiRouterConfig||null,A=typeof q<"u"&&q.saveAiRouterConfig||null,Q=typeof b=="function"?b():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},oe=Q.preferredProvider||"auto";g.innerHTML=`
                    <div class="lv-ai-hub-container">
                        <div style="background:rgba(124,58,237,0.06);border:1px solid rgba(124,58,237,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text);">
                            🤖 <strong>全生态统一 AI 调度中枢</strong>：在此配置一次，闪卡拟题、考试分析、打卡解析、罗盘对账等 8 大官方插件<strong>全域即刻生效</strong>。默认五级智能阶梯切换（思源智能体 ➔ 自配密钥 ➔ 本地 Ollama ➔ 免费通道 ➔ 离线规则）。
                        </div>
                        ${Zn(oe)}
                        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));flex-wrap:wrap;gap:8px;">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">首选通道模式</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">优先尝试的 AI 推理后端，异常或离线时自动按上方五级阶梯瀑布降级</span>
                            </div>
                            <select class="lv-cfg-ai-pref-provider" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                <option value="auto" ${oe==="auto"?"selected":""}>🌊 五级自适应瀑布流 (推荐)</option>
                                <option value="siyuan" ${oe==="siyuan"?"selected":""}>🟢 优先思源内核智能体</option>
                                <option value="user_custom" ${oe==="user_custom"?"selected":""}>🔵 优先自填 Key (OpenAI兼容)</option>
                                <option value="ollama" ${oe==="ollama"?"selected":""}>🟣 优先本地 Ollama (100%离线)</option>
                                <option value="public_free" ${oe==="public_free"?"selected":""}>🌐 优先免密免费通道</option>
                                <option value="rule_fallback" ${oe==="rule_fallback"?"selected":""}>⚡ 强制纯离线规则 (无网络)</option>
                            </select>
                        </div>
                        ${Jn(Q,!1)}
                    </div>
                `,Xn(g,()=>{if(typeof b!="function"||typeof A!="function")return;let ie=b(),Y=g.querySelector(".lv-cfg-ai-pref-provider")?.value||"auto",ue=g.querySelector(".lv-cfg-ai-custom-url")?.value.trim()||void 0,W=g.querySelector(".lv-cfg-ai-custom-key"),se=W?.value.trim()||"",Z=g.querySelector(".lv-cfg-ai-custom-model")?.value.trim()||void 0,de=g.querySelector(".lv-cfg-ai-ollama-url")?.value.trim()||void 0,f=!!g.querySelector(".lv-cfg-ai-public-free-toggle")?.checked;if(se){let ve=typeof q<"u"&&q.saveTier2SecretToHost||null;(typeof ve=="function"?Promise.resolve(ve(se)):Kn(se)).then(H=>{if(H?.ok){try{if(typeof We<"u"){let F=We.getItem("lv_ai_router_config_v1");if(F){let s=JSON.parse(F);s?.userCustom&&"apiKey"in s.userCustom&&(delete s.userCustom.apiKey,s.userCustom.hasSecret=!0,We.setItem("lv_ai_router_config_v1",JSON.stringify(s)))}}}catch{}let U=b();U?.userCustom&&delete U.userCustom.apiKey,U.userCustom={...U.userCustom||{},hasSecret:!0,secretSlot:"lv_ai_secret_tier2_apikey"},A(U),W&&(W.value="",W.placeholder="•••••••• (已安全存入思源密钥库，留空保持不变)",W.setAttribute("data-has-secret","true"))}}).catch(()=>{})}let K=!!(typeof q<"u"&&q.hasTier2SecretConfigured?.());ie.preferredProvider=Y==="auto"?void 0:Y,ie.userCustom={...ie.userCustom||{},baseUrl:ue,model:Z,hasSecret:K,secretSlot:"lv_ai_secret_tier2_apikey"},delete ie.userCustom.apiKey,ie.ollama={...ie.ollama||{},baseUrl:de},ie.publicFree={...ie.publicFree||{},enabled:f},A(ie)},$)}},{id:"notice",title:"通知与免打扰",icon:"🔕",render:(g,$)=>{let b=ft(),A=nn(),Q=N.getMutedCategories?N.getMutedCategories():[],oe=N.getHistory(),fe=N.getUnreadCount();g.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);">
                        🔕 <strong>四级渐进降噪与长效免打扰</strong>：微动效 ➔ 瞬时微胶囊 ➔ 交互卡片 ➔ 静默留档。支持按分类长效静音或开启全局专注。
                    </div>
                    <div style="display:flex;flex-direction:column;gap:12px;">
                        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:13px;color:var(--lv-lp-text);display:block;">🌙 全局专注模式</strong>
                                <span style="font-size:11.5px;color:var(--lv-lp-text-sub);">${b?`当前处于专注模式（静音至 ${new ae(A).toTimeString().slice(0,5)}）`:"开启后全生态交互卡片与微胶囊将静音留存至历史，不打扰沉浸思考"}</span>
                            </div>
                            <button type="button" class="lv-qw-tag-chip lv-cfg-toggle-focus-btn" style="padding:4px 12px;font-size:12px;font-weight:600;${b?"color:#ef4444;background:rgba(239,68,68,0.08);":"color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);"}">
                                ${b?"退出专注模式":"开启专注模式"}
                            </button>
                        </div>
                        <div style="display:flex;flex-direction:column;gap:6px;">
                            <div style="display:flex;align-items:center;justify-content:space-between;">
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);">🔕 已设免打扰提醒分类 (${Q.length})</strong>
                                ${Q.length>0?'<button type="button" class="lv-qw-tag-chip lv-cfg-clear-all-mute-btn" style="padding:2px 8px;font-size:11px;color:#ef4444;">清空全部免打扰</button>':""}
                            </div>
                            ${Q.length===0?`
                                <div style="padding:14px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));font-size:12px;color:var(--lv-lp-text-sub);text-align:center;">当前无任何被静音的分类，所有生态提醒均正常送达。</div>
                            `:`
                                <div style="display:flex;flex-direction:column;gap:4px;">
                                    ${Q.map(ie=>`
                                        <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));font-size:12px;">
                                            <div>
                                                <strong style="color:var(--lv-lp-text);">${v(ie.category)}</strong>
                                                <span style="font-size:11px;color:var(--lv-lp-text-sub);margin-left:8px;">静音至 ${v(ie.untilStr)}</span>
                                            </div>
                                            <button type="button" class="lv-qw-tag-chip lv-cfg-unmute-cat-btn" data-cat="${v(ie.category)}" style="padding:2px 8px;font-size:11px;color:var(--lv-lp-accent);">解除静音</button>
                                        </div>
                                    `).join("")}
                                </div>
                            `}
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">通知中心收件箱历史</strong>
                                <span style="font-size:11.5px;color:var(--lv-lp-text-sub);">已留存 ${oe.length} 条通知记录 · 其中 ${fe} 条未读</span>
                            </div>
                            <div style="display:flex;gap:6px;">
                                <button type="button" class="lv-qw-tag-chip lv-cfg-mark-all-read-btn" style="padding:3px 9px;font-size:11.5px;color:var(--lv-lp-accent);">全部标记已读</button>
                                <button type="button" class="lv-qw-tag-chip lv-cfg-clear-history-btn" style="padding:3px 9px;font-size:11.5px;color:#ef4444;">清空历史记录</button>
                            </div>
                        </div>
                    </div>
                `,g.querySelector(".lv-cfg-toggle-focus-btn")?.addEventListener("click",()=>{if(ft())an(),ne(8),$("已退出专注模式");else{let ie=new ae,Y=new ae(ie);Y.setHours(23,0,0,0),Y.getTime()<=ie.getTime()&&Y.setTime(ie.getTime()+2*36e5),on(Y.getTime()),ne(10),$(`已开启专注模式至 ${Y.toTimeString().slice(0,5)}`)}i("notice",g,$),Ge()}),g.querySelectorAll(".lv-cfg-unmute-cat-btn").forEach(ie=>{ie.addEventListener("click",()=>{let Y=ie.getAttribute("data-cat");Y&&(N.clearCategoryMute(Y),$(`已恢复「${Y}」正常提醒`),i("notice",g,$))})}),g.querySelector(".lv-cfg-clear-all-mute-btn")?.addEventListener("click",()=>{Q.forEach(ie=>N.clearCategoryMute(ie.category)),$("已清空全部免打扰设置"),i("notice",g,$)}),g.querySelector(".lv-cfg-mark-all-read-btn")?.addEventListener("click",()=>{N.markAllRead(),$("已全部标为已读"),i("notice",g,$),Ge()}),g.querySelector(".lv-cfg-clear-history-btn")?.addEventListener("click",()=>{N.clearHistory(),$("已清空通知历史记录"),i("notice",g,$),Ge()})}},{id:"automation",title:"自动化联动",icon:"🔄",render:(g,$)=>{let b=Kt.getRules();g.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);">
                        🔄 <strong>跨插件智能自动化规则 (IFTTT)</strong>：罗盘统一纳管各插件注册的跨插件联动事件。
                    </div>
                    <div style="display:flex;flex-direction:column;gap:8px;">
                        ${b.length===0?`
                            <div style="padding:20px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));font-size:12px;color:var(--lv-lp-text-sub);text-align:center;">
                                暂无活跃的跨插件自动化规则。<br><span style="font-size:11px;opacity:0.8;">打卡、闪卡、拾遗等插件在启动并开启对应联动时，规则将在此自动聚合管控。</span>
                            </div>
                        `:b.map(A=>`
                            <label style="padding:9px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;">
                                <div style="display:flex;flex-direction:column;gap:2px;min-width:0;">
                                    <strong style="font-size:13px;color:var(--lv-lp-text);">${v(A.name)}</strong>
                                    <span style="font-size:11px;color:var(--lv-lp-text-sub);">${v(A.desc||`${A.triggerSource} ➔ ${A.actionPlugin}`)}</span>
                                </div>
                                <input type="checkbox" class="lv-cfg-rule-toggle" data-rule-id="${v(A.id)}" ${A.enabled?"checked":""} style="cursor:pointer;flex-shrink:0;width:18px;height:18px;" />
                            </label>
                        `).join("")}
                    </div>
                `,g.querySelectorAll(".lv-cfg-rule-toggle").forEach(A=>{A.addEventListener("change",()=>{let Q=A.getAttribute("data-rule-id");Q&&(Kt.toggleRule(Q,!!A.checked),$(A.checked?"✓ 规则已启用":"✓ 规则已停用"))})})}}],S=[...m,...ga],E=S.find(g=>g.id===e)||S[0];E&&(e=E.id);let T=n.querySelector(".lv-cfg-sidebar"),P=n.querySelector(".lv-cfg-panel"),j=()=>{T&&(T.innerHTML=S.map(g=>`
            <button type="button" class="lv-cfg-tab-btn ${g.id===e?"active":""}" data-cfg-tab="${g.id}">
                <span>${g.icon}</span>
                <span>${v(g.title)}</span>
                ${g.badge?`<span style="font-size:10px;padding:1px 5px;border-radius:10px;background:rgba(37,99,235,0.1);color:#2563eb;margin-left:auto;">${v(g.badge)}</span>`:""}
            </button>
        `).join(""),T.querySelectorAll(".lv-cfg-tab-btn").forEach(g=>{g.addEventListener("click",()=>{let $=g.getAttribute("data-cfg-tab");$&&$!==e&&(ne(6),e=$,j(),D())})}))},D=()=>{if(!P)return;P.innerHTML="";let g=S.find($=>$.id===e)||S[0];g&&g.render(P,c)};j(),D()}function _n(){if(typeof I>"u")return;let t=I.getElementById("lv-sponsor-modal-mask");if(t)try{t.remove()}catch{}let n=`${z.resolveLvAssetBase?z.resolveLvAssetBase():"./"}lv-sponsor-card.png`,o=I.createElement("div");o.id="lv-sponsor-modal-mask",o.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.58);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;animation:lvNoticeFadeIn 0.16s ease-out both;";let r=I.createElement("div");r.style.cssText="position:relative;background:var(--lv-lp-card-bg,#ffffff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));border-radius:18px;box-shadow:0 20px 48px -12px rgba(15,23,42,0.28);max-width:min(92vw,680px);max-height:min(92vh,840px);overflow-y:auto;padding:20px 22px;display:flex;flex-direction:column;align-items:center;gap:14px;box-sizing:border-box;",r.innerHTML=`
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;">
            <div style="display:flex;align-items:center;gap:8px;">
                <span style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:8px;background:rgba(234,179,8,0.15);color:#eab308;font-size:16px;">⚡</span>
                <strong style="font-size:15px;color:var(--lv-lp-text,#0f172a);">为小飞驴投喂 Token 算力</strong>
            </div>
            <button type="button" class="lv-sponsor-close-btn" style="border:none;background:var(--lv-lp-panel-bg,#f1f5f9);color:var(--lv-lp-text-sub,#64748b);width:28px;height:28px;border-radius:50%;cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;" title="关闭">✕</button>
        </div>
        <div style="font-size:12px;color:var(--lv-lp-text-sub,#64748b);line-height:1.55;text-align:center;max-width:560px;">
            小飞驴全生态 8 大插件由独立开发者业余倾力打磨。您的每一份投喂，都将直接转化为源源不断的 Token 算力、模型测试与功能进化动力！
        </div>
        <div class="lv-sponsor-img-box" style="width:100%;display:flex;justify-content:center;border-radius:12px;overflow:hidden;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
            <img class="lv-sponsor-img" src="${v(n)}" alt="小飞驴生态投喂 Token 赞助码" style="width:100%;max-width:620px;height:auto;display:block;border-radius:12px;" />
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;padding-top:2px;flex-wrap:wrap;gap:8px;">
            <span style="font-size:11px;color:var(--lv-lp-text-sub,#94a3b8);">📱 打开微信 / 支付宝 [扫一扫] 直接投喂 · 点击空白处或 Esc 键关闭</span>
            <button type="button" class="lv-pop-sub-btn lv-sponsor-done-btn" style="padding:5px 16px;font-size:12px;font-weight:600;border-radius:8px;background:var(--lv-lp-panel-bg,#f1f5f9);color:var(--lv-lp-text,#0f172a);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));cursor:pointer;">✕ 关闭</button>
        </div>
    `;let l=r.querySelector(".lv-sponsor-img"),c=r.querySelector(".lv-sponsor-img-box");l&&c&&l.addEventListener("error",()=>{c.innerHTML=`<div style="padding:20px;text-align:center;font-size:13px;line-height:1.7;color:var(--lv-lp-text,#0f172a);">感谢支持小飞驴生态！暂未加载赞助二维码，欢迎加入官方交流反馈群 <strong>${v(Ze)}</strong> 或联系邮箱 <strong>${v(Pt)}</strong>。</div>`}),o.appendChild(r),I.body.appendChild(o);let i=d=>{d.key==="Escape"&&a()},a=()=>{try{I.removeEventListener("keydown",i),o.remove()}catch{}};I.addEventListener("keydown",i),o.addEventListener("click",d=>{d.target===o&&a()}),r.querySelector(".lv-sponsor-close-btn")?.addEventListener("click",a),r.querySelector(".lv-sponsor-done-btn")?.addEventListener("click",a)}return{version:Ko,ensureDesktopStyles:go,computeStringSimilarity:En,computeInlineTokenDiff:To,computeBlockLevelLcsDiff:qn,lvDeduplicator:ke,buildInboxDrawerHtml:Io,buildLaunchpadPopoverHtml:Sn,openDesktopLaunchpadPopover:za,openDesktopLaunchpadPopoverImpl:Ao,openMobileSheet:Do,openMobileSheetImpl:Ho,openPluginBazaarSettings:No,openTaskManager:Zt,openNewTask:Jt,reloadUI:Cn,randomWalk:Ht,compressAndPutImageFile:Bo,openEcosystemRestoreDialog:Nn,lvConfirm:zt,lvPrompt:Bn,openConflictResolverDialog:wt,openClipPreviewModal:Pn,pasteToDailyNote:en,mountQuickModal:vt,openQuickNoteDialog:Je,openLifeLogDialog:Nt,openQuickWorkspaceConfig:Rn,openSponsorModal:_n,openDiaryBottom:nt,writeTodayActivityReview:mn,buildDiagnosticReport:ka,findTodayDailyNoteDocIdByFileTree:Eo,findTodayDailyNoteProbe:ut,findTodayDailyNoteDocId:Sa,findOrCreateTodayDailyNoteDocId:Vt,ensureXiaolvDiaryZone:Ln,appendMarkdownToDailyNote:rt,appendXiaolvLifeLogToDailyNote:Ca,queryXiaolvLifeLogs:Ma,exportBackupFull:Aa,restoreBackupFull:Da}}var Fo={protocol:200,init:jo};try{if(typeof window<"u"){let z=window;z.__LV_KIT_CHUNKS__||(z.__LV_KIT_CHUNKS__={}),z.__LV_KIT_CHUNKS__["lv-kit-compass"]=Fo}}catch{}var Wa=Fo;return Fa(Ua);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-compass"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
