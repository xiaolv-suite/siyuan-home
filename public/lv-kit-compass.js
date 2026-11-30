/* lv-kit-compass v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var _n=Object.defineProperty;var Na=Object.getOwnPropertyDescriptor;var za=Object.getOwnPropertyNames;var Pa=Object.prototype.hasOwnProperty;var _a=(L,y)=>{for(var m in y)_n(L,m,{get:y[m],enumerable:!0})},Ba=(L,y,m,Ne)=>{if(y&&typeof y=="object"||typeof y=="function")for(let Y of za(y))!Pa.call(L,Y)&&Y!==m&&_n(L,Y,{get:()=>y[Y],enumerable:!(Ne=Na(y,Y))||Ne.enumerable});return L};var Ra=L=>Ba(_n({},"__esModule",{value:!0}),L);var Fa={};_a(Fa,{createCompassChunk:()=>_o,default:()=>ja});var Oa=`/* ===== 移动端统一弹射坞（Bottom Sheet · Modern Tactile Glass 2.0）===== */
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
    --lv-lp-store-color: #4f46e5;
    --lv-lp-sponsor-color: #b45309;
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
    --lv-lp-store-color: #a5b4fc;
    --lv-lp-sponsor-color: #fcd34d;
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
    min-height: 36px;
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
  --lv-lp-panel-bg:#f8fafc;--lv-lp-card-bg:#ffffff;--lv-lp-card-hover-bg:#f1f5f9;--lv-lp-border:rgba(15,23,42,.09);--lv-lp-border-strong:rgba(15,23,42,.15);--lv-lp-text:#0f172a;--lv-lp-text-sub:#64748b;--lv-lp-accent:#2563eb;--lv-lp-accent-soft:rgba(37,99,235,.1);--lv-lp-ai:#7c3aed;--lv-lp-success:#059669;--lv-lp-warn:#d97706;
  position:fixed;inset:0;z-index:1095;background:rgba(15,23,42,.45);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px max(16px,env(safe-area-inset-right,0px)) max(16px,env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));box-sizing:border-box;animation:lvSheetMaskIn 180ms ease both;
}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark) .lv-qw-mask{
  --lv-lp-panel-bg:rgba(30,36,49,.82);--lv-lp-card-bg:#1e2433;--lv-lp-card-hover-bg:#283044;--lv-lp-border:rgba(255,255,255,.1);--lv-lp-border-strong:rgba(255,255,255,.16);--lv-lp-text:#f8fafc;--lv-lp-text-sub:#94a3b8;--lv-lp-accent:#60a5fa;--lv-lp-accent-soft:rgba(59,130,246,.2);--lv-lp-ai:#c4b5fd;--lv-lp-success:#34d399;--lv-lp-warn:#fbbf24;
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

#lv-launchpad-sheet-mask .b3-menu__item svg,
#lv-desktop-launchpad-popover .b3-menu__item svg,
.lv-desktop-launchpad-popover .b3-menu__item svg {
    max-width: 16px !important;
    max-height: 16px !important;
    flex-shrink: 0 !important;
}
#lv-launchpad-sheet-mask .b3-menu__icon,
#lv-desktop-launchpad-popover .b3-menu__icon,
.lv-desktop-launchpad-popover .b3-menu__icon {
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
}`;function _o(L){let y=L.window,m=L.document,Ne=L.localStorage,Y=L.Date||globalThis.Date,Ka=L.location,_e=L.navigator,Ue=L.fetch,Ee=L.setTimeout,Ce=L.clearTimeout,Ua=L.setInterval,Wa=L.clearInterval,Va=L.requestAnimationFrame,Ya=L.cancelAnimationFrame,Qa=L.CustomEvent,Me=L.Event,Bn=L.MutationObserver||(typeof globalThis.MutationObserver=="function"?globalThis.MutationObserver:void 0),Ro=L.PROTOCOL_VERSION??210,Zt=L.safeNodeContains||((t,e)=>{if(!t||!e||typeof t!="object"||typeof e!="object")return!1;let n=t;if(typeof n.contains!="function")return!1;try{if(typeof Node=="function"){let a=t instanceof Node,i=e instanceof Node;if(a&&!i||!i&&typeof e.nodeType!="number")return!1}else if(typeof e.nodeType!="number")return!1;return!!n.contains(e)}catch{return!1}}),ot=L.getTodayKey,We=L.getSafeLocalStorage,M=L.escapeHtml,ze=L.lvSurfaceStack,Ga=L.withDocLock,Xt=L.getNotifyFocusUntil,it=L.isNotifyFocusActive,Jt=L.setNotifyFocusUntil,en=L.clearNotifyFocus,N=L.lvNotify,Rn=L.persistSecretToSiyuanSlot,Oo=L.getAiHub,st=L.getActivityHub,tn=L.lvActivity,nn=L.lvBackup,je=L.LV_FEEDBACK_QQ_GROUP,Ht=L.LV_FEEDBACK_EMAIL,Dt=L.sanitizeLvUserError||((t,e="未知原因")=>String(t?.msg||t?.message||e)),gt=()=>{try{L.openConflictResolverDialog?.()}catch{}},Nt=L.lvEcosystem,Za=L.getReconciliationWhitelist,Xa=L.saveReconciliationWhitelist,Ja=L.addReconciliationWhitelist,el=L.removeReconciliationWhitelist,tl=L.isReconciliationWhitelisted,nl=L.formatSyTimestamp,ol=L.formatBlockType,al=L.isBenignHomonymTitle,jo=()=>L.getLvAiJudge(),ll=new Proxy({},{get(t,e){let n=jo(),a=n?.[e];return typeof a=="function"?a.bind(n):a}}),On=L.getLaunchpadStates,jn=L.restoreAllHiddenPlugins,Se=L.getLaunchpadHub,rl=L.MOBILE_ENTRY_ID,Fo=L.DESKTOP_ENTRY_ID,Xe=L.MOBILE_SHEET_ID,Fe=L.isMobileFrontend,pe=L.hapticFeedback,ct=L.getMobileEntryMode,on=L.setMobileEntryMode,Be=L.refreshEntryBadgeDot,bt=L.getLaunchpadRuntimeBag,Je=L.syncTopBarConvergence,Ko=L.DESKTOP_POPOVER_ID,Uo=L.resetPopoverPressGuard,Fn=L.lvPopoverSafeSwap,Wo=L.getLaunchpadViewMode,Vo=L.setLaunchpadViewMode,Yo=L.getLaunchpadActionLimit,Qo=L.setLaunchpadActionLimit,Go=L.isDesktopPopoverOpen,be=L.closeDesktopLaunchpadPopover,Zo=(...t)=>L.getAiHubUi?.()?.buildAiWaterfallFlowchartHtml?.(...t)??"",Xo=(...t)=>L.getAiHubUi?.()?.buildAiTierCardsHtml?.(...t)??"",Jo=L.recomputeBallSuppression,il=L.wireMobileSuppression,ea=L.armSheetHistory,fe=L.closeMobileSheet,Kn=L.getSearchHistory,an=L.pushSearchHistory,Un=L.getRecentTileIds,Re=L.pushRecentTileId,Wn=L.resolveIconHref,zt=L.dismissActiveMobilePluginDialogs,ta=L.showMessage,ln=L.DEFAULT_LIFELOG_CATEGORIES||["生活","工作","运动","阅读","饮食","心情","学习","出行"],Oe=L.getQuickWorkspaceConfig,Te=L.saveQuickWorkspaceConfig,ge=L.lvKernelPost,sl=L.createSafeAbortController,cl=(...t)=>L.mountLvAiThinkingCard(...t),na={生活:"🏡",工作:"💼",运动:"🏃",阅读:"📖",饮食:"🍜",心情:"🌤️",学习:"🎓",出行:"🚗",打卡:"⏱️",理财:"💰",健康:"❤️",人脉:"🤝",灵感:"💡"},oa=t=>na[t]||"🏷️",yt=L.getCurrentOpenDocInfo,at=L.getLvEcosystemToggles,pl=L.isXiaoLvHubNotebook,Vn=L.getSharedDailyNoteFlightMap,Yn=L.withDailyNoteLock,Qn=L.getXiaolvDiaryZoneConfig,Gn=L.setXiaolvDiaryZoneConfig,aa=L.escapeKitIalValue,Zn=L.buildXiaolvLifeLogAttrs,Pt=L.getDailyNoteBucket,Xn=L.invalidateTodayDailyNoteCache,_t=L.escapeSql,Bt=t=>{if(!t)return{};if(typeof t=="object"&&!Array.isArray(t)){let a={};for(let[i,l]of Object.entries(t))l!=null&&(a[i]=String(l));return a}let e=String(t),n={};for(let a of e.matchAll(/([a-zA-Z0-9-]+)="([^"]*)"/g)){let i=a[1];i&&(n[i]=(a[2]??"").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&"))}return n},Jn=t=>{if(!t||typeof t!="object")return null;let e={...Bt(t.ial),...t.attrs||{}};if(t.dom){let A=t.dom.match(/<div[^>]*data-node-id="[^"]*"[^>]*>/i)?.[0]||t.dom;for(let P of A.matchAll(/(custom-[a-z][a-z0-9-]*)="([^"]*)"/g)){let B=P[1];!B||e[B]||(e[B]=(P[2]??"").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&"))}}if(t.markdown){let A=t.markdown.match(/\{:([^}]*)\}\s*$/);if(A&&A[1])for(let[P,B]of Object.entries(Bt(A[1])))e[P]||(e[P]=B)}let n="";if(typeof t.markdown=="string"&&t.markdown.trim()?n=t.markdown.replace(/\{:[^}]*\}\s*$/g,"").trim():typeof t.content=="string"&&t.content.trim()?n=t.content.trim():typeof t.dom=="string"&&t.dom.trim()&&(n=[...t.dom.matchAll(/<div[^>]*contenteditable="true"[^>]*>([\s\S]*?)<\/div>/gi)].map(P=>(P[1]??"").replace(/<[^>]+>/g,"")).join(`
`).replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/\u200b/g,"").trim()),n=n.replace(/^[-*+]\s+/,"").trim(),!n)return null;let a=e["custom-lv-lifelog"]==="1",i=!!e["custom-lifelog-type"],l=e["custom-lv-type"]==="event-log",s=n.match(/^(\d{2}:\d{2})\s+([^：:]+)[：:]\s*([\s\S]+)$/);if(!a&&!i&&!l&&!s)return null;let r=s?.[1]||"",o=s?.[2]?.trim()||e["custom-lifelog-type"]||e["custom-lv-action"]||"日常记录",v=s?.[3]?.trim()||n,d,E,h=v.match(/\s*\(\(([a-zA-Z0-9-]+)(?:\s+["']([^"']*)["'])?\)\)\s*$/);h&&(d=h[1],E=h[2]||void 0,v=v.slice(0,h.index).trim());let x=[],q=v.replace(/(?:^|\s)#([^\s#]+)/g,(A,P)=>{let B=P.replace(/#$/,"").trim();return B&&!x.includes(B)&&x.push(B),""}).replace(/\s+/g," ").trim(),$=e["custom-lv-date"]||e["custom-lv-biz-date"]||"";if(!$&&t.created){let A=String(t.created).replace(/\D/g,"");A.length>=8&&($=`${A.slice(0,4)}-${A.slice(4,6)}-${A.slice(6,8)}`)}return{blockId:String(t.blockId||t.id||""),docId:t.root_id||t.rootID,time:r,date:$,type:e["custom-lifelog-type"]||o,body:q||v,tags:x,refDocId:d,refDocTitle:E,source:e["custom-lv-source"]||"legacy",module:e["custom-lv-module"]||"lifelog",eventId:e["custom-lv-event-id"],target:e["custom-lv-target"],amount:e["custom-lv-amount"],quantity:e["custom-lv-quantity"],odometer:e["custom-lv-odometer"],rawContent:n,attrs:e,isLegacy:!a}},mt=(t,e)=>{let n=!1;t.addEventListener("pointerdown",a=>{n=a.target!==t}),t.addEventListener("pointercancel",()=>{n=!1}),t.addEventListener("pointerup",()=>{Ee(()=>{n=!1},0)}),t.addEventListener("click",a=>{let i=n;n=!1,!i&&a.target===t&&e(a)})},Ve=(t,e)=>{let n=Dt(e,"未知原因");console.warn(`[LvLaunchpad] ${t}:`,e);try{if(typeof N?.capsule=="function"){N.capsule({source:"小驴罗盘",message:`${t}：${n}`,level:"error",duration:2800});return}}catch{}try{ta(`${t}：${n}`,2800,"error","小驴罗盘")}catch{}},la=()=>{if(typeof m>"u"||L.isLaunchpadOnboardingDone?.())return;let t=Se().getItems();t.length<3||(L.markLaunchpadOnboardingDonePermanently?.(),N.card({source:"罗盘",category:"launchpad-onboarding",title:"👋 欢迎使用小驴罗盘",message:`已为你收敛 ${t.length} 个插件的入口：点磁贴直达主界面、长按磁贴展开快捷行动、顶部搜索穿透全家桶、🌙 一键专注静音。可在各插件设置中自定义。`,level:"info",duration:0,firstRun:!0,actions:[{label:"我知道了",primary:!0,onClick:()=>{L.markLaunchpadOnboardingDonePermanently?.()}}],onDismiss:()=>{L.markLaunchpadOnboardingDonePermanently?.()}}))},ra=t=>{typeof m>"u"||L.isLaunchpadOnboardingDone?.()||(L.markLaunchpadOnboardingDonePermanently?.(),N.card({source:"小驴罗盘",category:"launchpad-convergence",title:"🧭 顶栏已升级为小驴罗盘中枢",message:`已为您将 ${t} 个插件自动收敛至顶栏罗盘图标，告别顶栏拥挤。点击罗盘可直达所有插件与 LifeLog 随手记；若习惯老版独立图标，可一键恢复平铺顶栏！`,level:"info",duration:12e3,firstRun:!0,actions:[{label:"我知道了",primary:!0,onClick:()=>{L.markLaunchpadOnboardingDonePermanently?.()}},{label:"打开罗盘看看",onClick:()=>{L.markLaunchpadOnboardingDonePermanently?.(),xo()}},{label:"一键恢复平铺顶栏",onClick:()=>{L.markLaunchpadOnboardingDonePermanently?.();let e=Se();for(let n of e.getItems())e.setPluginState(n.id,"pinned");Je()}}],onDismiss:()=>{L.markLaunchpadOnboardingDonePermanently?.()}}))},ia=L.formatXiaolvLifeLogText,sa=L.formatXiaolvLifeLogMarkdown,eo=L.lvOmnisearch,Rt=L.lvAutomation,ca=L.customConfigSections,dl=L.showDocTreeNativeMenu,ul=L.sanitizeFileNameSegment,He=L.lvBlockAssistant,vl=L.getDoubleClickActionId,fl=L.setDoubleClickActionId,rn=L.getTodaySummary,to=L.syncEntryOpenState,ht=L.safeRequire||(()=>null),pa=L.queryActiveProtyle||(()=>null),sn=()=>{L.ensureStyles?.(),L.injectChunkStyles?.("lv-kit-compass",Oa)};if(sn(),typeof y<"u")try{Io()}catch{}function no(){if(typeof m>"u"||!m.head||typeof m.createElement!="function")return;let t=`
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
}`,e=m.getElementById("lv-launchpad-desktop-styles");try{let n=e??m.createElement("style");if(e&&e.getAttribute?.("data-lv-ver")==="3.4")return;n.id="lv-launchpad-desktop-styles",n.setAttribute?.("data-lv-ver","3.4"),n.textContent=t+`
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
#lvLaunchpadMobileEntry {
  position: relative;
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
`,e||m.head.appendChild(n)}catch{}}let da='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><path d="M17.5 2.5 21.5 6.5 17.5 10.5 13.5 6.5Z" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none"/></svg>',oo={"siyuan-checkin":'<path d="M8 2v4" fill="none"/><path d="M16 2v4" fill="none"/><rect width="18" height="18" x="3" y="4" rx="2" fill="none"/><path d="M3 10h18" fill="none"/><path d="m9 16 2 2 4-4" fill="none"/>',checkin:'<path d="M8 2v4" fill="none"/><path d="M16 2v4" fill="none"/><rect width="18" height="18" x="3" y="4" rx="2" fill="none"/><path d="M3 10h18" fill="none"/><path d="m9 16 2 2 4-4" fill="none"/>',"siyuan-speed-switch":'<rect x="3" y="3" width="18" height="18" rx="2" fill="none"/><path d="M9 3v18" fill="none"/><path d="m15.5 8-3 4.5h3l-2.5 4.5" fill="none"/>',raikiri:'<rect x="3" y="3" width="18" height="18" rx="2" fill="none"/><path d="M9 3v18" fill="none"/><path d="m15.5 8-3 4.5h3l-2.5 4.5" fill="none"/>',"siyuan-home":'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" fill="none"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" fill="none"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none"/>',"siyuan-glean":'<path d="M12 7v14" fill="none"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" fill="none"/>',glean:'<path d="M12 7v14" fill="none"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" fill="none"/>',"siyuan-exam":'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="none"/><path d="m9 12 2 2 4-4" fill="none"/>',exam:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="none"/><path d="m9 12 2 2 4-4" fill="none"/>',"siyuan-lv-cards":'<rect x="6" y="6" width="14" height="16" rx="2.5" fill="none"/><path d="M4 18V5a2.5 2.5 0 0 1 2.5-2.5H17" fill="none"/><path d="m10 14 2.2 2.2 4.3-4.4" fill="none"/>',cards:'<rect x="6" y="6" width="14" height="16" rx="2.5" fill="none"/><path d="M4 18V5a2.5 2.5 0 0 1 2.5-2.5H17" fill="none"/><path d="m10 14 2.2 2.2 4.3-4.4" fill="none"/>',"siyuan-contacts":'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" fill="none"/><circle cx="9" cy="7" r="4" fill="none"/><path d="M22 21v-2a4 4 0 0 0-3-3.87" fill="none"/><path d="M16 3.13a4 4 0 0 1 0 7.75" fill="none"/>',contacts:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" fill="none"/><circle cx="9" cy="7" r="4" fill="none"/><path d="M22 21v-2a4 4 0 0 0-3-3.87" fill="none"/><path d="M16 3.13a4 4 0 0 1 0 7.75" fill="none"/>',"xiaolv-common":'<rect x="4" y="3" width="16" height="18" rx="2" fill="none"/><path d="m10 10-2 2 2 2" fill="none"/><path d="m14 10 2 2-2 2" fill="none"/><path d="M9 17h6" fill="none"/>',common:'<rect x="4" y="3" width="16" height="18" rx="2" fill="none"/><path d="m10 10-2 2 2 2" fill="none"/><path d="m14 10 2 2-2 2" fill="none"/><path d="M9 17h6" fill="none"/>',"siyuan-quickgate":'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" fill="none"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2s-.7 6.13-6.05 11a22 22 0 0 1-3.95 2z" fill="none"/>',quickgate:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" fill="none"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2s-.7 6.13-6.05 11a22 22 0 0 1-3.95 2z" fill="none"/>'},cn={"siyuan-checkin":"#f59e0b",checkin:"#f59e0b","siyuan-speed-switch":"#38bdf8",raikiri:"#38bdf8","siyuan-home":"#10b981",home:"#10b981","siyuan-glean":"#a855f7",glean:"#a855f7","siyuan-exam":"#3b82f6",exam:"#3b82f6","siyuan-lv-cards":"#f43f5e",cards:"#f43f5e","siyuan-contacts":"#f97316",contacts:"#f97316","xiaolv-common":"#14b8a6",common:"#14b8a6","siyuan-quickgate":"#06b6d4",quickgate:"#06b6d4"};function Ge(t,e){return e&&/^#[0-9a-fA-F]{3,8}$/.test(e)?e:(!e||e.startsWith("var(--lv-brand"))&&cn[t]?cn[t]:"var(--b3-theme-primary)"}function Ot(t,e=16){let n=oo[t]||'<rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none"/>';return`<svg viewBox="0 0 24 24" width="${e}" height="${e}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:${e}px;height:${e}px;fill:none!important;stroke:currentColor!important;" aria-hidden="true">${n}</svg>`}function ao(t,e=16){let n=Wn(t.svgIcon);return n?`<svg viewBox="0 0 24 24" width="${e}" height="${e}" style="width:${e}px;height:${e}px;fill:none!important;stroke:currentColor!important;" aria-hidden="true"><use xlink:href="${n}" href="${n}"></use></svg>`:Ot(t.id,e)}async function xt(t){if(!t)return!1;try{if(typeof _e<"u"&&_e.clipboard&&typeof _e.clipboard.writeText=="function")return await _e.clipboard.writeText(t),!0}catch{}try{let e=ht("electron");if(e?.clipboard&&typeof e.clipboard.writeText=="function")return e.clipboard.writeText(t),!0}catch{}try{if(typeof m<"u"&&m.body){let e=m.createElement("textarea");e.value=t,e.style.position="fixed",e.style.opacity="0",m.body.appendChild(e),e.select();let n=m.execCommand("copy");return e.remove(),n}}catch{}return!1}function lo(t){let e=new Y(t),n=new Y,a=e.toDateString()===n.toDateString(),i=String(e.getHours()).padStart(2,"0"),l=String(e.getMinutes()).padStart(2,"0");return a?`${i}:${l}`:`${e.getMonth()+1}/${e.getDate()} ${i}:${l}`}function ua(t){let e=new Y(t),n=new Y,a=(l,s)=>l.getFullYear()===s.getFullYear()&&l.getMonth()===s.getMonth()&&l.getDate()===s.getDate();if(a(e,n))return"今天";let i=new Y(n.getTime()-864e5);return a(e,i)?"昨天":`${e.getMonth()+1}/${e.getDate()}`}let et="lv_quick_note_draft",wt="lv_quick_note_draft_at",jt="lv_quick_note_target_mode",tt="lv_lifelog_draft",kt="lv_lifelog_draft_at";function Lt(t){let e=We();if(!e)return[];try{let n=e.getItem(t),a=n?JSON.parse(n):[];return Array.isArray(a)?a.map(i=>{if(typeof i=="string")return{l:i};if(i&&typeof i=="object"&&typeof i.l=="string"){let l=i;return{l:l.l,b:typeof l.b=="string"?l.b:void 0,bs:Array.isArray(l.bs)?l.bs.filter(s=>typeof s=="string"):void 0}}return null}).filter(i=>i!==null):[]}catch{return[]}}function ro(t,e,n,a){let i=We(),l=[{l:e,b:n,bs:a&&a.length>0?a:void 0},...Lt(t)].slice(0,8);try{i?.setItem(t,JSON.stringify(l))}catch{}return l}function io(t){let e=We(),n=Lt(t),a=n.shift()||null;try{e?.setItem(t,JSON.stringify(n))}catch{}return a}function pn(){return`lv_lifelog_today_${ot()}`}function dn(){return`lv_quicknote_today_${ot()}`}function va(){return Lt(pn())}function fa(t,e,n){return ro(pn(),t,e,n)}function so(t,e){let n=t[0];if(!n)return'<div class="lv-qw-recent-strip" style="display:none;"></div>';let a="";if(e?.catCounts){let l=new Map;for(let s of t){let r=s.l.match(/^\d{2}:\d{2}\s+(.+?)：/);r&&r[1]&&l.set(r[1],(l.get(r[1])||0)+1)}l.size>0&&(a=` · <span class="lv-qw-cat-count">${[...l.entries()].sort((s,r)=>r[1]-s[1]).slice(0,3).map(([s,r])=>`${M(s)} ${r}`).join(" · ")}</span>`)}let i=n.b?'<button type="button" class="lv-qw-undo-btn" aria-label="撤销最近一条写入" title="从日记中删除刚写入的这条记录">↩ 撤销</button>':"";return`<div class="lv-qw-recent-strip" title="${M(t.map(l=>l.l).join(" | "))}"><span class="lv-qw-strip-text">🕒 今日已记 ${t.length} 条${a} · 最近: ${M(n.l)}</span>${i}</div>`}let un=!1;async function co(t,e,n){if(un)return;let a=Lt(t)[0];if(!a)return;let i=Array.from(new Set([a.b,...a.bs||[]].filter(l=>!!l)));if(i.length===0){N.capsule({source:e,message:"该条记录缺少块定位，无法撤销",duration:2200,level:"warn",archive:!1});return}un=!0;try{let l=0;for(let s of i)try{(await ge("/api/block/deleteBlock",{id:s})).code!==0&&(l+=1)}catch{l+=1}l===0?(io(t),pe(8),N.capsule({source:e,message:`↩ 已撤销：${a.l.slice(0,26)}`,duration:2400,level:"success",archive:!1})):(N.capsule({source:e,message:"撤销失败: 部分块可能已被手动删除",duration:2600,level:"warn",archive:!1}),io(t)),n?.()}finally{un=!1}}let vn=!1;async function fn(){if(L.getLvEcosystemToggles?.()?.activityLog&&!vn){vn=!0;try{if(tn.getTodayRecords().length===0){N.capsule({source:"罗盘",message:"今日暂无生态活动记录",duration:2400,archive:!1});return}let t=tn.formatAsMarkdown();if(!t||!t.trim()){N.capsule({source:"罗盘",message:"今日暂无生态活动记录",duration:2400,archive:!1});return}let e=!1,n="",a=ot(),i="custom-lv-activity-review-date";try{let l=await ge("/api/query/sql",{stmt:`SELECT id, root_id FROM blocks WHERE ial LIKE '%${i}="${a}"%' ORDER BY updated DESC LIMIT 1`}),s=l.code===0&&Array.isArray(l.data)?l.data[0]:null;s?.id&&(await ge("/api/block/updateBlock",{id:String(s.id),dataType:"markdown",data:t})).code===0&&(e=!0,n=String(s.root_id||""))}catch{}if(!e){let l=await nt(t,void 0,{attrs:{[i]:a}});l.ok&&(e=!0,n=l.docId||"",l.blockId&&await ge("/api/attr/setBlockAttrs",{id:l.blockId,attrs:{[i]:a}}).catch(()=>{}))}if(!e)try{let l=y.siyuanCheckin||y.LvHome;l&&typeof l.appendDailyNote=="function"&&(await l.appendDailyNote(t),e=!0)}catch{}if(e)N.capsule({source:"罗盘",message:"📝 已将今日全生态活动写入日记",duration:2800,level:"success",archive:!1,action:n?{label:"看日记",onClick:()=>{Ke(n)}}:{label:"看日记",onClick:()=>{Ze()}}});else{let l=await xt(t);N.capsule({source:"罗盘",message:l?"已复制今日回顾 Markdown，可直接粘贴至日记":"今日回顾已就绪",duration:2800,archive:!1})}}finally{vn=!1}}}function po(t){if(typeof t.onClick=="function"){try{t.onClick()}catch(e){console.warn("[LvLaunchpad] 穿透结果打开失败:",e);try{N.capsule({source:"穿透搜索",message:"结果打开异常，请重试",duration:2200,level:"warn",archive:!1})}catch{}}return}if(t.linkBlockId){Ke(t.linkBlockId);return}try{N.capsule({source:"穿透搜索",message:"该结果暂不支持直达",duration:2e3,archive:!1})}catch{}}let gn=!1;async function Ze(){if(gn)return;gn=!0;let t=Oe();be(),fe();try{let e="";try{let s=t.diaryNotebookId?.trim()||"";e=await mn(s||void 0)||""}catch(s){console.warn("[LvLaunchpad] createDailyNote API error:",s)}let n=!!(e&&yt()?.id===e);if(e&&!n)await Ke(e);else if(!e)try{let s=new KeyboardEvent("keydown",{key:"5",code:"Digit5",altKey:!0,bubbles:!0});m.body.dispatchEvent(s),N.capsule({source:"日记",message:"未能直接定位日记文档，已尝试思源原生日记入口 (Alt+5)",duration:2400,level:"warn",archive:!1})}catch{}let a=!1,i=()=>{if(a||typeof m>"u")return!0;let r=(e?m.querySelector(`.layout__wnd--active .protyle:not(.fn__none) .protyle-wysiwyg[data-doc-id="${e}"]`)||m.querySelector(`.protyle:not(.fn__none) .protyle-wysiwyg[data-doc-id="${e}"]`):null)?.closest(".protyle")||pa()||m.querySelector(".protyle:not(.fn__none) .protyle-content, #editor .protyle-content")?.closest(".protyle");if(!r)return!1;let o=r.querySelector(".protyle-scroll__down");o&&o.click();let v=r.querySelector(".protyle-content");v&&(v.scrollTop=v.scrollHeight);try{let d=r.querySelector(".protyle-wysiwyg"),E=d?.lastElementChild,h=E?Array.from(E.querySelectorAll('[contenteditable="true"]')):[],x=(h.length?h[h.length-1]:null)||(E?.getAttribute?.("contenteditable")==="true"?E:null)||E;if(x&&typeof x.focus=="function"){x.focus();let q=y.getSelection?.();if(q){let $=m.createRange();$.selectNodeContents(x),$.collapse(!1),q.removeAllRanges(),q.addRange($)}a=!e||d?.getAttribute("data-doc-id")===e}}catch{}return a},l=n?[40,220]:[160,420,820,1300];for(let s of l)y.setTimeout(()=>{a||i()},s);N.capsule({source:"日记",message:"⬇️ 已直达今日日记底部",duration:2200,archive:!1,action:{label:"⚡ 记一笔",onClick:()=>Ye()}})}finally{gn=!1}}async function ga(){let t=Nt.getDiagnostics(),e=r=>String(r).padStart(2,"0"),n=new Y,i=["🐴 小驴生态诊断报告","──────────────────────────────",`⏱ 生成时间：${`${n.getFullYear()}-${e(n.getMonth()+1)}-${e(n.getDate())} ${e(n.getHours())}:${e(n.getMinutes())}:${e(n.getSeconds())}`}`,`🧭 运行环境：${Fe()?"移动端":"桌面端"}`];try{let r=typeof _e<"u"?String(_e.userAgent):"unknown";i.push(`🌐 UA：${r.length>140?`${r.slice(0,140)}…`:r}`)}catch{}let l="❌ 思源内核不可达（/api/system/version 探测失败，请确认思源已启动）";try{if(typeof Ue=="function"){let r=new AbortController,o=Ee(()=>{try{r.abort()}catch{}},3e3),v=await Ue("/api/system/version",{method:"POST",body:"{}",signal:r.signal});Ce(o);let d=await v.json().catch(()=>null),E=d?.data,h=typeof E=="string"?E:String(E?.version??"");d&&d.code===0?l=`✅ 正常（内核 ${h||"未知版本"}）`:l=`⚠ 内核响应异常（code=${String(d?.code??"?")}）`}}catch{}i.push(`🔗 内核连通：${l}`),i.push(`🧩 协同宿主：${t.coordinatorHost}`),i.push(`🧩 已联结插件（${t.registeredPlugins.length}）：${t.registeredPlugins.join("、")||"无"}`),i.push(`📡 今日活动：${t.todayActivitiesCount} 项`),i.push(`🤖 AI 网关：${t.hasSharedAiConfig?`已配置（${t.sharedAiModel??"未知模型"}）`:"未配置"}`),i.push(`🩺 协议版本：lv-kit v${t.version}`);try{if(Ne){let r=0,o=0;for(let v=0;v<Ne.length;v++){let d=Ne.key(v);d&&d.startsWith("lv_")&&(r+=(Ne.getItem(d)||"").length,o+=1)}i.push(`💾 本地状态：${o} 个 lv_* 键，约 ${(r/1024).toFixed(1)} KB`)}}catch{}let s=Nt.getRecentErrors();if(i.push("",`🩺 最近错误（${s.length} 条 / 环形上限 50）：`),s.length===0)i.push("  ✅ 无错误记录");else{let r=h=>{if(h?.originLayer==="xiaolv"||h?.originLayer==="siyuan"||h?.originLayer==="third-party")return h.originLayer;let x=`${h?.source||""} ${h?.message||""} ${h?.stack||""}`;return/plugin:(?!siyuan-(?:checkin|home|contacts|glean|lv-cards|exam|speed-switch)|xiaolv-common)[a-z0-9_-]+/i.test(x)||/sy-plugin-enhance|task-horizon/i.test(x)?"third-party":/思源原生|思源官方|思源异常|block not found|正在应用同步改动/i.test(x)&&!/小驴|lv-kit|lv-notice-kit|siyuan-(?:checkin|home|contacts|glean|lv-cards|exam|speed-switch)|xiaolv-common/i.test(x)?"siyuan":"xiaolv"},o=[],v=[],d=[];for(let h of[...s].reverse()){let x=r(h);x==="third-party"?d.push(h):x==="siyuan"?v.push(h):o.push(h)}let E=h=>{let x=new Y(h.ts),q=h?.isSyncTransient||/正在应用同步改动|处理或取消恢复结束后可继续编辑/i.test(String(h?.message||""))?" [同步瞬态]":"";i.push(`  - [${e(x.getMonth()+1)}-${e(x.getDate())} ${e(x.getHours())}:${e(x.getMinutes())}:${e(x.getSeconds())}] [${h.source}]${q}${h.count>1?` ×${h.count}`:""} ${h.message}`),h.stack&&i.push(`      ${String(h.stack).split(`
`).slice(0,2).join(`
      `)}`)};o.length>0&&(i.push(`  [🐴 小驴生态 · ${o.length} 条]`),o.slice(0,10).forEach(E)),v.length>0&&(i.push(`  [🧩 思源内核 · ${v.length} 条]`),v.slice(0,6).forEach(E)),d.length>0&&(i.push(`  [🔌 第三方插件 · ${d.length} 条]`),d.slice(0,5).forEach(E))}return i.push("──────────────────────────────"),i.push(`📮 反馈渠道：QQ 群 ${je} ｜ 邮箱 ${Ht}`),i.push("请将本报告整段一起发送给开发者，即可快速定位问题。"),i.join(`
`)}function bn(t){try{let e=Array.isArray(t)?t[0]?.doOperations?.[0]:t?.doOperations?.[0];if(e&&typeof e=="object")return{blockId:typeof e.id=="string"?e.id:void 0,docId:typeof e.rootID=="string"?e.rootID:typeof e.parentID=="string"?e.parentID:void 0}}catch{}return{}}function Ft(t){try{let e=Array.isArray(t)?t[0]?.doOperations:t?.doOperations;if(Array.isArray(e)){let n=e.map(s=>s&&typeof s.id=="string"?s.id:"").filter(Boolean),a=e.find(s=>s&&typeof s.rootID=="string")?.rootID,i=e.find(s=>s&&typeof s.parentID=="string")?.parentID;return{ids:n,docId:typeof a=="string"?a:typeof i=="string"?i:void 0,blockId:n[0]}}}catch{}return{ids:[]}}function Pe(t=new Y){return St(t).ymd}function Et(t,e){let n=String(t||"").trim();if(!n)return!1;let a=n.match(/^(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])(?:\d{6})?(?:[-_]|$)/);return a?`${a[1]}-${a[2]}-${a[3]}`===e:!0}function pt(t,e,n){let a=Pt(n?.cacheScope);if(!a.docId&&!a.ymd)return;let i=Pe(n?.now);(a.ymd!==i||a.ymd===t||e&&a.docId?.docId===e)&&Xn(n?.cacheScope)}function yn(t,e,n){let a=Pt(n);if(!a.docId||!a.docId.docId||a.ymd!==t||a.docId.ymd!==t||!Et(a.docId.docId,t))return null;let i=String(e||"").trim(),l=i||Kt(),s=a.notebookId||a.docId.notebookId;return l&&s&&l!==s||i&&!s?null:a.docId.docId}function lt(t,e,n,a){let i=String(t||"").trim(),l=String(e||"").trim(),s=String(n||"").trim();if(!i||!l)return!1;if(Pe(a?.now)!==l||!Et(i,l))return pt(l,i,a),!1;let o=Pt(a?.cacheScope);return o.ymd=l,o.notebookId=s,o.docId={date:l.replace(/-/g,""),ymd:l,notebookId:s,docId:i},!0}function St(t=new Y){let e=String(t.getFullYear()),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0");return{yyyy:e,mm:n,dd:a,yyyymmdd:`${e}${n}${a}`,ymd:`${e}-${n}-${a}`}}function uo(t){let e=String(t||"").trim().replace(/\\+/g,"/").replace(/\/+/g,"/").replace(/\/+$/,"");if(!e)return"";let n=e.startsWith("/")?e:`/${e}`;return n==="/"?"":n}let ba=/^(?:2006|01|02|[-_./ \u4e00-\u9fff])+$/,ya=/^now\s*\|\s*date\s*(?:"([^"]*)"|'([^']*)')$/;function ma(t,e){let n=String(t||"").trim();if(!n)return null;let{yyyy:a,mm:i,dd:l}=St(e),s=!1,r=n.replace(/\{\{([\s\S]*?)\}\}/g,(v,d)=>{let h=d.trim().match(ya),x=h?h[1]??h[2]??"":"";return!h||!x||!ba.test(x)||!/(?:2006|01|02)/.test(x)||/_2/.test(x)?(s=!0,""):x.replace(/2006|01|02/g,q=>q==="2006"?a:q==="01"?i:q==="02"?l:q)});return s||r.includes("{")||r.includes("}")?null:uo(r)||null}function Kt(){let t=Oe(),e=t.lifeLogNotebookId?.trim()||t.diaryNotebookId?.trim()||t.quickNoteNotebookId?.trim();if(e)return e;try{if(typeof y<"u"){let n=y,a=n.siyuan?.storage?.["local-dailynoteid"]||n.siyuan?.config?.note?.dailyNote?.notebook||n.siyuan?.config?.general?.dailyNote?.notebook;if(a&&typeof a=="string"&&a.trim())return a.trim();let l=We()?.getItem("local-dailynoteid");if(l&&typeof l=="string"&&l.trim())return l.trim()}}catch{}return""}function ha(t){if(!Array.isArray(t)||t.length===0)return"";let e=t.filter(i=>typeof i=="string"&&i.trim().length>0).map(i=>i.trim());if(e.length===0)return"";if(e.length===1)return e[0];let n=/^(\d{14})-[a-z0-9]+$/i,a=e.map((i,l)=>{let s=i.match(n);return{id:i,ts:s&&s[1]?s[1]:null,index:l}});return a.sort((i,l)=>{if(i.ts&&l.ts){if(i.ts!==l.ts)return i.ts<l.ts?-1:1}else{if(i.ts&&!l.ts)return-1;if(!i.ts&&l.ts)return 1}return i.index-l.index}),a[0].id}async function vo(t,e){let n=t?.trim()||"";if(n)try{let i=(await Qe(!1,e)).find(l=>l.id===n);i&&/管家|人脉|题库|闪卡|拾遗|生态|空间|exam|contacts|home|checkin|glean/i.test(i.name)&&(console.warn("[LvKit HardGuard] 拦截到向插件专属笔记本创建日记的非法调用，强制纠偏至主日记本:",i.name),n="")}catch{}return n}async function fo(t,e=new Y,n){let a=String(t||"").trim();if(!a)return{status:"unknown",reason:"missing-notebook-id"};let i=n?.postFn??ge,l="";try{let v=await i("/api/notebook/getNotebookConf",{notebook:a});if(!v||v.code!==0||!v.data||typeof v.data!="object")return{status:"unknown",reason:`getNotebookConf-failed(code=${String(v?.code??"unknown")})`};let d=v.data,E=d.conf?.dailyNoteSavePath??d.dailyNoteSavePath;typeof E=="string"&&E.trim()&&(l=E.trim())}catch{return{status:"unknown",reason:"getNotebookConf-error"}}if(!l)return{status:"unknown",reason:"empty-dailyNoteSavePath"};let s="",r=!1;try{let v=await i("/api/template/renderSprig",{template:l});if(v&&v.code===0&&typeof v.data=="string"){let d=v.data.trim();d.startsWith("/")&&!d.includes("{{")&&!d.includes("}}")&&(s=uo(d))}else n?.strictSprig&&v&&typeof v.code=="number"&&v.code!==0&&(r=!0)}catch{}if(r)return{status:"unknown",reason:"renderSprig-failed"};if(!s){let v=ma(l,e);if(v===null)return{status:"unknown",reason:"unsupported-template"};s=v}if(!s)return{status:"unknown",reason:"unresolved-dailyNoteSavePath"};let{ymd:o}=St(e);try{let v=await i("/api/filetree/getIDsByHPath",{notebook:a,path:s});if(!v||v.code!==0||!Array.isArray(v.data))return{status:"unknown",reason:`getIDsByHPath-failed(code=${String(v?.code??"unknown")})`};if(v.data.length===0)return{status:"confirmed-missing",notebookId:a,ymd:o};let d=ha(v.data);return d?{status:"found",docId:d}:{status:"unknown",reason:"invalid-hpath-data"}}catch{return{status:"unknown",reason:"getIDsByHPath-error"}}}async function rt(t,e){try{let n=e?.getNow??(()=>new Y),a=e?.date?new Y(e.date.getTime()):new Y(n().getTime()),{yyyy:i,mm:l,dd:s,yyyymmdd:r,ymd:o}=St(a),v=t?.trim()||"",d=e?.postFn??ge,E={cacheScope:e?.cacheScope,now:n()};if(o===Pe(n())){let B=yn(o,v,e?.cacheScope);if(B)return{status:"found",docId:B}}let h="AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' AND content NOT LIKE '%(Conflicted%' AND hpath NOT LIKE '%(冲突%' AND hpath NOT LIKE '%conflict%' AND hpath NOT LIKE '%(Conflicted%'",x=`(ial LIKE '%custom-dailynote-${r}%' OR ial LIKE '%custom-dailynote-${o}%' OR ial LIKE '%custom-dailynote="${r}"%' OR ial LIKE '%custom-dailynote="${o}"%' OR hpath LIKE '%/${o}%' OR hpath LIKE '%/${r}%' OR hpath LIKE '%/${i}/${l}/${s}%' OR hpath LIKE '%/${i}/${l}/${o}%' OR hpath LIKE '%/${i}年${l}月${s}日%')`,q=!0,$="";if(v)try{let B=`SELECT id FROM blocks WHERE type='d' AND box='${v.replace(/'/g,"''")}' AND ${x} ${h} ORDER BY created ASC LIMIT 1`,u=await d("/api/query/sql",{stmt:B});if(!u||u.code!==0||!Array.isArray(u.data))q=!1,$=`sql-nb-failed(code=${String(u?.code??"unknown")})`;else if(u.data[0]?.id){let w=String(u.data[0].id).trim();if(w)return lt(w,o,v,E),{status:"found",docId:w};q=!1,$="sql-nb-empty-id"}else u.data.length>0&&(q=!1,$="sql-nb-invalid-row")}catch{q=!1,$="sql-nb-error"}if(!(e?.strictNotebook&&v))try{let B=`SELECT id, box FROM blocks WHERE type='d' AND ${x} ${h} ORDER BY created ASC LIMIT 1`,u=await d("/api/query/sql",{stmt:B});if(!u||u.code!==0||!Array.isArray(u.data))q=!1,$||($=`sql-global-failed(code=${String(u?.code??"unknown")})`);else if(u.data[0]?.id){let w=String(u.data[0].id).trim();if(w){let S=String(u.data[0]?.box||"").trim()||v||Kt();return lt(w,o,S,E),{status:"found",docId:w}}q=!1,$||($="sql-global-empty-id")}else u.data.length>0&&(q=!1,$||($="sql-global-invalid-row"))}catch{q=!1,$||($="sql-global-error")}let A=v||await Dn(d);if(!A)return{status:"unknown",reason:$||"missing-target-notebook"};let P=await fo(A,a,{postFn:d,strictSprig:e?.strictSprig});return P.status==="found"?(lt(P.docId,o,A,{cacheScope:e?.cacheScope,now:n()}),P):q?P.status==="unknown"?P:{status:"confirmed-missing",notebookId:P.notebookId,ymd:P.ymd}:{status:"unknown",reason:$||"sql-not-confirmed-empty"}}catch{return{status:"unknown",reason:"probe-exception"}}}async function xa(t,e){let n=t?.trim()||"",a=e?.getNow??(()=>new Y),i=Pe(a()),l=yn(i,n,e?.cacheScope);if(l)return l;let s=await rt(n,e);return s.status==="found"?s.docId:null}async function mn(t,e){let n=e?.getNow??(()=>new Y),a=e?.postFn??ge,i=Pt(e?.cacheScope),l=Pe(n()),s=e?.skipNormalize?t?.trim()||"":await vo(t,a),r=Pe(n()),o=e?.expectedNotebookId?.trim()||"",v=e?.expectedYmd?.trim()||"";if(r!==l||v&&v!==r)return console.warn("[LvKit] 建档准备期间日期已跨午夜，拒绝盲建:",v||l,"->",r),null;let d=yn(r,s,e?.cacheScope);if(d)return d;if(!e?.skipPreLockProbe){let w=await rt(s,e);if(w.status==="found")return w.docId;if(w.status==="unknown")return console.warn("[LvKit] 今日日记探查状态未知，拒绝盲建:",w.reason),null;o||(o=w.notebookId),v||(v=w.ymd)}let h=s||o||Kt()||await Dn(a),x=new Y(n().getTime()),{ymd:q}=St(x);if(!h)return console.warn("[LvKit] 单飞锁前未解析到目标笔记本，拒绝盲建"),null;if(q!==r||v&&v!==q)return console.warn("[LvKit] 单飞锁前日期已跨日，拒绝向未核验日期建档:",v||r,"->",q),null;if(o&&o!==h)return console.warn("[LvKit] 单飞锁前目标笔记本已切换，拒绝向未核验目标建档:",o,"->",h),null;let $=h,A=`${q}::${$}`,P=!e?.cacheScope&&typeof Vn=="function"?Vn():i.flightMap,B=P.get(A);if(!B){let w=async()=>{try{if(o&&o!==$)return console.warn("[LvKit] 单飞锁内目标笔记本已切换，拒绝向未核验目标建档:",o,"->",$),null;if(v&&v!==q)return console.warn("[LvKit] 单飞锁内日期已跨日，拒绝向未核验日期建档:",v,"->",q),null;let F=await rt($,{...e,date:x});if(F.status==="found")return Pe(n())!==q||!Et(F.docId,q)?(pt(q,F.docId,{cacheScope:e?.cacheScope,now:n()}),null):(lt(F.docId,q,$,{cacheScope:e?.cacheScope,now:n()}),{docId:F.docId,ymd:q,notebookId:$});if(F.status!=="confirmed-missing")return console.warn("[LvKit] 单飞锁内今日日记核验状态未知，拒绝盲建:",F.reason),null;let ae=Pe(n());if(!F.notebookId||F.notebookId!==$||F.ymd!==q||F.ymd!==ae)return console.warn("[LvKit] 今日日记探查绑定目标不一致或已跨日，拒绝盲建:",F,{lockYmd:q,curYmd:ae}),null;if(!s&&!e?.strictNotebook){let oe=Kt();if(oe&&oe!==F.notebookId)return console.warn("[LvKit] 探测期间默认日记本设置发生漂移，拒绝向未核验目标建档:",F.notebookId,"->",oe),null}if(Pe(n())!==q)return console.warn("[LvKit] 发起 createDailyNote 前检测到已跨午夜，中止建档:",q,"->",Pe(n())),null;let le=F.notebookId,J={app:(typeof y<"u"?y?.siyuan?.app?.id:"")||"siyuan",notebook:le},O=await a("/api/filetree/createDailyNote",J),ne=O&&O.code===0&&O.data?.id?String(O.data.id).trim():"";if(ne)return Et(ne,q)?(lt(ne,q,le,{cacheScope:e?.cacheScope,now:n()}),{docId:ne,ymd:q,notebookId:le}):(pt(q,ne,{cacheScope:e?.cacheScope,now:n()}),null);if(Pe(n())!==q)return pt(q,void 0,{cacheScope:e?.cacheScope,now:n()}),null;let j=await rt(le,{...e,date:x});if(j.status==="found"&&Pe(n())===q&&Et(j.docId,q))return lt(j.docId,q,le,{cacheScope:e?.cacheScope,now:n()}),{docId:j.docId,ymd:q,notebookId:le}}catch(F){console.warn("[LvKit] createDailyNote 异常:",F)}return null},z=(!e?.cacheScope&&typeof Yn=="function"?Yn(A,w):w()).finally(()=>{P.get(A)===z&&P.delete(A)});P.set(A,z),B=z}let u=await B;return!u||!u.docId?null:Pe(n())!==u.ymd?(pt(u.ymd,u.docId,{cacheScope:e?.cacheScope,now:n()}),u.ymd===r?u.docId:null):(lt(u.docId,u.ymd,u.notebookId,{cacheScope:e?.cacheScope,now:n()}),u.docId)}let dt="custom-lv-diary-zone",gl="#### 🐴 小驴记录",go="🐴 小驴记录",bl="lv_diary_zone_config_v1",Ut=new Map;function wa(t,e){let n=String(t||"__default__"),a=Ut.get(n)||Promise.resolve(),i,l=new Promise(r=>{i=r}),s=a.catch(()=>{}).then(()=>l);return Ut.set(n,s),a.catch(()=>{}).then(async()=>{try{return await e()}finally{i(),Ut.get(n)===s&&Ut.delete(n)}})}function bo(t,e=4){let a=String(t?.subType||t?.subtype||"").trim().toLowerCase().match(/^h([1-6])$/);if(a&&a[1])return Number(a[1]);let l=String(t?.markdown||t?.content||"").trim().match(/^(#{1,6})\s+/);return l&&l[1]?l[1].length:e}function ka(t){return String(t||"").replace(/\{:[^}]*\}\s*$/g,"").replace(/<[^>]+>/g,"").replace(/^#{1,6}\s+/,"").replace(/\u200b/g,"").replace(/\s+/g," ").trim()}async function hn(t,e){if(!t||typeof t!="string"||!t.trim())throw new Error("[DIARY-ZONE-INVALID-DOC] docId is required");let n=t.trim(),a=e?.postFn||ge,i=Qn(),l=e?.headingLevel===3?3:e?.headingLevel===4?4:i.headingLevel,s=e?.defaultFolded!==void 0?!!e.defaultFolded:i.defaultFolded;return wa(n,async()=>{let r=[];try{let A=await a("/api/block/getChildBlocks",{id:n});A?.code===0&&Array.isArray(A.data)&&(r=A.data.filter(P=>P&&typeof P.id=="string"&&P.id.trim().length>0))}catch{r=[]}let o=null,v=!1;for(let A of r){if(Bt(A.ial)[dt]==="1"){o=A;break}if(A.type==="h"||/^h[1-6]$/i.test(String(A.subType||A.subtype||"")))try{let B=await a("/api/attr/getBlockAttrs",{id:A.id});if(B?.code===0&&B.data?.[dt]==="1"){o=A;break}}catch{}}if(!o)for(let A of r){if(!(A.type==="h"||/^h[1-6]$/i.test(String(A.subType||A.subtype||""))))continue;let B=ka(A.content||A.markdown||"");if(B===go||B==="小驴记录"){o=A,v=!0;break}}if(!o)try{let A=_t(n),P=await a("/api/query/sql",{stmt:`SELECT b.id, b.type, b.subtype, b.content FROM attributes a JOIN blocks b ON a.block_id=b.id WHERE b.root_id='${A}' AND a.name='${dt}' AND a.value='1' ORDER BY b.sort ASC LIMIT 5`});if(P?.code===0&&Array.isArray(P.data))for(let B of P.data){let u=String(B.id||"");if(!u)continue;let w=await a("/api/block/getBlockDOM",{id:u}).catch(()=>null);if(!w||w.code===0&&w.data?.id===u){o={id:u,type:B.type?String(B.type):"h",subtype:B.subtype?String(B.subtype):`h${l}`,content:B.content?String(B.content):""};break}}if(!o){let B=await a("/api/query/sql",{stmt:`SELECT id, type, subtype, content FROM blocks WHERE root_id='${A}' AND type='h' AND content LIKE '%🐴 小驴记录%' ORDER BY sort ASC LIMIT 5`});if(B?.code===0&&Array.isArray(B.data))for(let u of B.data){let w=String(u.id||"");if(!w)continue;let S=await a("/api/block/getBlockDOM",{id:w}).catch(()=>null);if(!S||S.code===0&&S.data?.id===w){o={id:w,type:"h",subtype:u.subtype?String(u.subtype):`h${l}`,content:u.content?String(u.content):""},v=!0;break}}}}catch{}if(o){if(v){let S=await a("/api/attr/setBlockAttrs",{id:o.id,attrs:{[dt]:"1"}});if(S&&typeof S.code=="number"&&S.code!==0)throw new Error(`[DIARY-ZONE-API] setBlockAttrs failed on ${o.id}: ${S.msg||S.code}`)}let A=!1;try{A=(await a("/api/attr/getBlockAttrs",{id:o.id}))?.data?.fold==="1"}catch{A=!1}let P=bo(o,l),B=P===3?3:4,u=o.id,w=r.findIndex(S=>S.id===o.id);if(w>=0){let S=null;for(let z=w+1;z<r.length;z++){let F=r[z];if(F&&(F.type==="h"||/^h[1-6]$/i.test(String(F.subType||F.subtype||"")))&&bo(F,6)<=P)break;F?.id&&(S=F.id)}S&&(u=S)}return{ok:!0,docId:n,zoneHeadingId:o.id,anchorBlockId:u,insertPosition:"after",created:!1,folded:A,headingLevel:B}}let E=`${"#".repeat(l)} ${go}
{: ${dt}="1" }`,h=await a("/api/block/appendBlock",{parentID:n,dataType:"markdown",data:E});if(!h||h.code!==0)throw new Error(`[DIARY-ZONE-CREATE-FAILED] appendBlock failed on ${n}: ${h?.msg||h?.code||"unknown"}`);let x=bn(h.data).blockId;if(!x)throw new Error(`[DIARY-ZONE-CREATE-FAILED] appendBlock returned no zoneHeadingId for ${n}`);let q={[dt]:"1"};s&&(q.fold="1");let $=await a("/api/attr/setBlockAttrs",{id:x,attrs:q});if($&&typeof $.code=="number"&&$.code!==0)throw new Error(`[DIARY-ZONE-API] setBlockAttrs failed on ${x}: ${$.msg||$.code}`);return{ok:!0,docId:n,zoneHeadingId:x,anchorBlockId:x,insertPosition:"after",created:!0,folded:s,headingLevel:l}})}async function nt(t,e,n){let a=await vo(e),i=async o=>{if(n?.useDiaryZone!==!1){let d=await hn(o),E=await ge("/api/block/insertBlock",{previousID:d.anchorBlockId,parentID:o,dataType:"markdown",data:t});if(E.code===0){let h=Ft(E.data);if(h.blockId&&n?.attrs&&Object.keys(n.attrs).length>0){let x=await ge("/api/attr/setBlockAttrs",{id:h.blockId,attrs:n.attrs});if(x&&typeof x.code=="number"&&x.code!==0)return{ok:!1,msg:Dt(x,"写入块属性失败"),docId:o,zoneHeadingId:d.zoneHeadingId}}return{ok:!0,docId:h.docId||o,blockId:h.blockId,ids:h.ids,zoneHeadingId:d.zoneHeadingId}}return{ok:!1,msg:Dt(E,"插入日记分区块失败"),docId:o,zoneHeadingId:d.zoneHeadingId}}let v=await ge("/api/block/appendBlock",{data:t,dataType:"markdown",parentID:o});if(v.code===0){let d=Ft(v.data);return d.blockId&&n?.attrs&&Object.keys(n.attrs).length>0&&await ge("/api/attr/setBlockAttrs",{id:d.blockId,attrs:n.attrs}),{ok:!0,docId:d.docId||o,blockId:d.blockId,ids:d.ids}}return{ok:!1,msg:Dt(v,"追加块失败")}},l=await rt(a),s=l.status==="found"?l.docId:null,r=l.status==="confirmed-missing"?{notebookId:l.notebookId,ymd:l.ymd}:null;if(s){try{let v=await i(s);if(v.ok)return v}catch{}Xn();let o=await rt(a);if(o.status==="found")s=o.docId;else{if(o.status==="unknown")return{ok:!1,msg:`无法确认今日日记状态（${o.reason}），已中止自动创建以防重复`};s=null,r={notebookId:o.notebookId,ymd:o.ymd}}}else if(l.status==="unknown")return{ok:!1,msg:`无法确认今日日记状态（${l.reason}），已中止自动创建以防重复`};return s||(s=await mn(a,{skipPreLockProbe:!0,expectedNotebookId:r?.notebookId,expectedYmd:r?.ymd})),s?await i(s):{ok:!1,msg:"无法定位或创建今日日记文档"}}async function La(t,e){let n=Zn(t),a=ia(t),i=sa({...t,eventId:n["custom-lv-event-id"],date:n["custom-lv-date"]}),l=e?.postFn||ge;if(t.eventId)try{let r=t.docId?`b.root_id='${_t(t.docId)}' AND `:"",o=await l("/api/query/sql",{stmt:`SELECT b.id, b.root_id FROM attributes a JOIN blocks b ON a.block_id=b.id WHERE ${r}a.name='custom-lv-event-id' AND a.value='${_t(t.eventId)}' LIMIT 3`});if(o?.code===0&&Array.isArray(o.data))for(let v of o.data){let d=String(v.id||"");if(!d)continue;let E=await l("/api/block/getBlockDOM",{id:d}).catch(()=>null);if(!E||E.code===0&&E.data?.id===d)return{ok:!0,docId:v.root_id?String(v.root_id):t.docId,blockId:d,attrs:n,text:a,deduplicated:!0}}}catch{}if(t.docId?.trim()){let r=t.docId.trim(),o,v;if(t.useDiaryZone!==!1){let d=await hn(r,{postFn:e?.postFn});o=d.zoneHeadingId,v=await l("/api/block/insertBlock",{previousID:d.anchorBlockId,parentID:r,dataType:"markdown",data:i})}else v=await l("/api/block/appendBlock",{parentID:r,dataType:"markdown",data:i});if(v?.code===0){let d=Ft(v.data);if(d.blockId){let E=await l("/api/attr/setBlockAttrs",{id:d.blockId,attrs:n});if(E&&typeof E.code=="number"&&E.code!==0)return{ok:!1,docId:r,zoneHeadingId:o,attrs:n,text:a,msg:E.msg||"写入块属性失败"}}return{ok:!0,docId:d.docId||r,blockId:d.blockId,ids:d.ids,zoneHeadingId:o,attrs:n,text:a}}return{ok:!1,docId:r,zoneHeadingId:o,attrs:n,text:a,msg:v?.msg||"写入 LifeLog 失败"}}return{...await nt(i,t.notebook,{useDiaryZone:t.useDiaryZone,attrs:n}),attrs:n,text:a}}async function Ea(t){let e=t?.postFn||ge,n=Math.max(1,Math.min(2e3,Number(t?.limit||100))),a=["(a.name = 'custom-lv-lifelog' OR a.name = 'custom-lifelog-type' OR (a.name = 'custom-lv-type' AND a.value = 'event-log'))"];t?.docId&&a.push(`b.root_id = '${_t(t.docId)}'`);let i=`SELECT DISTINCT b.id, b.root_id, b.content, b.markdown, b.ial, b.created, b.updated
FROM attributes a
JOIN blocks b ON a.block_id = b.id
WHERE ${a.join(" AND ")}
ORDER BY b.created DESC, b.id DESC
LIMIT ${Math.min(2e3,n*4)}`,l=await e("/api/query/sql",{stmt:i});if(l?.code!==0||!Array.isArray(l.data))return[];let s=t?.date?String(t.date).replace(/\D/g,"").slice(0,8):"",r=s.length===8?`${s.slice(0,4)}-${s.slice(4,6)}-${s.slice(6,8)}`:t?.date||"",o=new Set,v=[];for(let d of l.data){let E=String(d.id||"");if(!E||o.has(E))continue;o.add(E);let h=Bt(d.ial);if(Object.keys(h).length===0)try{let q=await e("/api/attr/getBlockAttrs",{id:E});q?.code===0&&q.data&&(h=q.data)}catch{}let x=Jn({id:E,root_id:d.root_id?String(d.root_id):void 0,content:d.content?String(d.content):void 0,markdown:d.markdown?String(d.markdown):void 0,ial:d.ial?String(d.ial):void 0,created:d.created?String(d.created):void 0,updated:d.updated?String(d.updated):void 0,attrs:h});if(x&&!(r&&(x.date||"").replace(/\D/g,"").slice(0,8)!==s&&x.date!==r)&&!(t?.source&&x.source!==t.source)&&!(t?.module&&x.module!==t.module)&&!(t?.type&&x.type!==t.type)&&!(t?.target&&x.target!==t.target)&&(v.push(x),v.length>=n))break}return v}async function Sa(t,e){let n={v:1,ecosystem:"xiaolv",exportedAt:new Y().toISOString(),plugins:{},expectedPlugins:Array.from(t.keys()),failed:[],partial:!1};return await Promise.all(Array.from(t.entries()).map(async([a,i])=>{let l;try{let s=await Promise.race([Promise.resolve().then(()=>i.backup()),new Promise((r,o)=>{l=Ee(()=>o(new Error("backup-timeout")),e?.timeoutMs??1e4)})]);n.plugins[a]={plugin:a,version:"latest",exportedAt:new Y().toISOString(),data:s}}catch{n.failed.push(a),n.partial=!0}finally{l!==void 0&&Ce(l)}})),n}async function qa(t,e){if(!e||e.v!==1||e.ecosystem!=="xiaolv"||!e.plugins||typeof e.plugins!="object"||Array.isArray(e.plugins))throw new Error("[LvBackup] 非合法的小驴全生态灾备包格式");let n=[],a=Array.isArray(e.failed)?[...e.failed]:[];for(let i of e.expectedPlugins??[])!Object.prototype.hasOwnProperty.call(e.plugins,i)&&!a.includes(i)&&a.push(i);for(let[i,l]of Object.entries(e.plugins)){if(!l||l.plugin!==i||!l.data||typeof l.data!="object"||Array.isArray(l.data)){a.push(`${i}(备份数据格式无效)`);continue}let s=t.get(i);if(!s){a.push(`${i}(未安装或未注册恢复切面)`);continue}try{await s.restore(l.data)?n.push(i):a.push(i)}catch{a.push(i)}}return{success:n,failed:a}}function yo(t,e,n="all"){let a=t.filter(r=>r.level==="warn"||r.level==="error").length,i=t.filter(r=>r.category==="siyuan-native"||r.source==="思源原生").length,l=t.filter(r=>n==="unread"?!r.read:n==="alert"?r.level==="warn"||r.level==="error":n==="siyuan"?r.category==="siyuan-native"||r.source==="思源原生":!0),s="";if(l.length===0)s=`
          <div class="lv-inbox-empty" style="text-align:center;padding:22px 12px;color:var(--lv-lp-text-sub,#64748b);font-size:12px;">
            ${n==="unread"?"✨ 太棒了，所有通知均已阅读":n==="alert"?"🛡️ 今日暂无告警或异常消息":n==="siyuan"?"📋 暂无思源原生消息记录（出现同步/报错/插件提示时自动归档）":"🌱 今日通知中心暂无消息，工作区静悄悄"}
          </div>
        `;else{let r="";l.slice(0,40).forEach(o=>{let v=!o.read,d=o.category==="siyuan-native"||o.source==="思源原生",E=M(o.source||"小驴"),h=o.title?M(o.title):"",x=M(o.message||""),q=lo(o.createdAt||Y.now()),$=ua(o.createdAt||Y.now());$!==r&&(r=$,s+=`<div class="lv-inbox-day-sep" aria-hidden="true">— ${M($)} —</div>`);let A=o.level==="error"?"🛑":o.level==="warn"?"⚠️":o.level==="success"?"✅":"ℹ️",P=(o.repeatCount||1)>1?`<span class="lv-inbox-repeat" style="font-size:10px;font-weight:700;padding:0.5px 5px;border-radius:999px;background:rgba(245,158,11,0.14);color:var(--b3-theme-warning,#d97706);">×${o.repeatCount}</span>`:"",B=d?"font-size:10px;font-weight:600;padding:1px 5px;border-radius:4px;background:rgba(100,116,139,0.14);color:var(--lv-lp-text-sub,#475569);":"font-size:10px;font-weight:600;padding:1px 5px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);",u="";if(o.action&&o.action.label){let w=M(o.action.label);u=`
                  <button type="button" class="lv-pop-sub-btn lv-inbox-action-btn" data-inbox-id="${M(o.id)}" style="padding:2px 7px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);border-color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">
                    ${w}
                  </button>
                `}s+=`
              <div class="lv-inbox-item ${v?"unread":""}" data-inbox-id="${M(o.id)}" ${v?'title="点击标为已读"':""} style="display:flex;align-items:flex-start;gap:8px;padding:8px 10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));position:relative;margin-bottom:5px;${v?"cursor:pointer;":""}">
                ${v?'<span style="width:6px;height:6px;border-radius:50%;background:var(--lv-lp-accent,#2563eb);position:absolute;top:8px;left:4px;" title="未读"></span>':""}
                <span style="font-size:13px;line-height:1;margin-top:2px;" aria-hidden="true">${A}</span>
                <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
                      <span class="lv-inbox-source-tag" style="${B}">${E}</span>
                      ${h?`<strong style="font-size:12px;color:var(--lv-lp-text,#0f172a);">${h}</strong>`:""}
                      ${P}
                    </div>
                    <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                      <button type="button" class="lv-pop-sub-btn lv-inbox-copy-btn" data-inbox-id="${M(o.id)}" title="复制通知文本" style="padding:1px 5px;font-size:10px;opacity:0.8;">复制</button>
                      <span style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);">${q}</span>
                    </div>
                  </div>
                  <div style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);line-height:1.4;word-break:break-word;">
                    ${x}
                  </div>
                </div>
                ${u}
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
              <button type="button" role="tab" aria-selected="${n==="alert"}" class="lv-pop-view-tab lv-inbox-filter-btn ${n==="alert"?"active":""}" data-inbox-filter="alert">告警 ${a}</button>
              <button type="button" role="tab" aria-selected="${n==="siyuan"}" class="lv-pop-view-tab lv-inbox-filter-btn ${n==="siyuan"?"active":""}" data-inbox-filter="siyuan">思源 ${i}</button>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:5px;">
            <button type="button" class="lv-pop-sub-btn lv-inbox-diag-btn" title="复制生态诊断报告（运行环境/插件矩阵/最近错误），粘贴给开发者即可定位问题" style="padding:2.5px 8px;font-size:10.5px;">🩺 诊断</button>
            <button type="button" class="lv-pop-sub-btn lv-inbox-mark-all-btn" title="标记全部为已读" style="padding:2.5px 8px;font-size:10.5px;">✓ 全部已读</button>
            <button type="button" class="lv-pop-sub-btn lv-inbox-clear-btn" title="清空全部通知历史" style="padding:2.5px 8px;font-size:10.5px;">清空</button>
          </div>
        </div>
        <div class="lv-inbox-rows" style="display:flex;flex-direction:column;padding-top:2px;">
          ${s}
        </div>
      </div>
    `}function mo(t){let e="";t.metrics.forEach(a=>{let i=a.status==="done",l=a.status==="uninstalled",s=i?"done":a.status==="pending"?"pending":l?"uninstalled":"empty",r=l?`${M(a.name)} (未安装/未加载)`:`${M(a.name)}：${M(a.label)} · 点击直达`,o=Ge(a.pluginId,a.color),v=i?"✓":a.count>0?String(a.count):a.status==="empty"?"–":"0";e+=`
          <button type="button" class="lv-pop-ticker-pill ${s}" data-recent-id="${M(a.pluginId)}" title="${r}">
            <span class="lv-pop-ticker-dot" style="background:${o};"></span>
            <span class="lv-pop-ticker-name">${M(a.shortName)}</span>
            <strong class="lv-pop-ticker-val">${v}</strong>
          </button>
        `});let n=t.allDone?'<span class="lv-pop-ticker-all-done" title="今日全生态任务全部达成">✓ 全达成</span>':"";return`
      <div class="lv-pop-today-ticker" role="region" aria-label="今日状态微报">
        <span class="lv-pop-ticker-label">📊 今日</span>
        <div class="lv-pop-ticker-pills">
          ${e}
        </div>
        ${n}
      </div>
    `}function ho(t,e){if(!t)return"";let n=Array.isArray(t.actions)&&t.actions.length>0?t.actions:[`打开${t.fullName||t.name}主界面`],a=n.length,i=e==="all"?n:n.slice(0,Number(e)||3),l=M(t.fullName&&!t.fullName.includes("<")?t.fullName:t.name||""),s=M(t.id),r=e==="all"?`收起至前 3 项 (共 ${a} 项)`:a>i.length?`精选前 ${i.length} 项 · 展开全部 (${a})`:`共 ${a} 项快捷行动`,o="",v=e!=="all"&&i.length>=2;i.forEach(E=>{let h=M(String(E));o+=`
          <button type="button" class="lv-pop-action-row" data-action-plugin="${s}" data-action-name="${h}" title="${h}">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">⚡ ${h}</span>
            ${v?"":'<span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);flex-shrink:0;margin-left:8px;">↵ 执行</span>'}
          </button>
        `});let d=v?`display:grid;grid-template-columns:repeat(${Math.min(3,i.length)},minmax(0,1fr));gap:6px;`:i.length>=4?"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;":"display:flex;flex-direction:column;gap:4px;";return`
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:2px;">
        <span class="lv-pop-actions-title" style="font-size:11px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">⚡ ${l} · 极速二级行动直达</span>
        <button type="button" class="lv-pop-actions-limit-btn" style="border:none;background:transparent;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);cursor:pointer;padding:1px 4px;font-family:inherit;">${M(r)}</button>
      </div>
      <div class="lv-pop-actions-list" style="${d}">
        ${o}
      </div>
    `}function xn(t,e,n){let a=n?.view||"grid",i=Math.max(0,Math.min(n?.focusedIndex??0,Math.max(0,t.length-1))),l=!!n?.showPrefDrawer,s=!!n?.showInboxDrawer,r=n?.inboxFilter||"all",o=n?.actionLimit??3,v=n?.recentIds??Un(),d=n?.allItems??t,E=it(),h=Xt(),x=N.getUnreadCount(),q=e?"收敛全部到小驴罗盘 (新版极简模式)":"平铺全部独立图标到顶栏 (恢复老版布局)",$=e?"收敛":"平铺",A='<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:12px;height:12px;fill:none!important;stroke:currentColor!important;vertical-align:-1px;" aria-hidden="true"><path d="M12 17v5" fill="none"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" fill="none"/></svg>',P='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;fill:none!important;stroke:currentColor!important;flex-shrink:0;color:var(--lv-lp-text-sub,#64748b);" aria-hidden="true"><circle cx="11" cy="11" r="8" fill="none"/><line x1="21" y1="21" x2="16.65" y2="16.65" fill="none"/></svg>',B=E?`🌙 至${new Y(h).toTimeString().slice(0,5)}`:"🌙 专注",u=`
      <div class="lv-pop-header">
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:7px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">${da}</span>
          <span style="font-weight:700;font-size:13.5px;color:var(--lv-lp-text,#0f172a);white-space:nowrap;letter-spacing:-0.01em;">小驴罗盘</span>
          <span style="font-size:10.5px;font-weight:600;padding:1.5px 6.5px;border-radius:999px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);white-space:nowrap;flex-shrink:0;" title="当前接入小驴罗盘的插件数量（数字键 1-8 可瞬发对应磁贴）">${t.length} 联结</span>
        </div>
        <div style="display:flex;align-items:center;gap:3px;flex-shrink:0;">
          <div class="lv-pop-view-tabs" role="tablist" aria-label="视图切换">
            <button type="button" role="tab" aria-selected="${a==="grid"}" class="lv-pop-view-tab ${a==="grid"?"active":""}" data-view="grid">九宫格</button>
            <button type="button" role="tab" aria-selected="${a==="list"}" class="lv-pop-view-tab ${a==="list"?"active":""}" data-view="list">列表</button>
          </div>
          <button type="button" class="lv-pop-sub-btn lv-pop-focus-btn ${E?"active":""}" title="${E?"点击退出全局专注模式":"开启全局专注模式（静音通知至今晚）"}">${M(B)}</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-inbox-btn ${s?"active":""}" aria-label="通知中心" title="全生态通知中心历史（${x} 未读）">🔔${x>0?`<span class="lv-pop-inbox-badge">${x}</span>`:""}</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-pref-btn ${l?"active":""}" aria-label="设置" title="顶栏与罗盘坞内显隐及跨插件联动设置">⚙ 设置</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-toggle-all-btn" title="${q}">${A}<span>${$}</span></button>
          <button type="button" class="lv-pop-sub-btn lv-pop-close-btn" aria-label="关闭" title="关闭 (Esc)" style="padding:3px 6px;">✕</button>
        </div>
      </div>
    `,w="";if(l){let c="";d.forEach((k,I)=>{let Z=M(k.id),Q=M(k.fullName&&!k.fullName.includes("<")?k.fullName:k.name||k.id),g=Ge(k.id,k.color),p=Ot(k.id,15),b=I===0,f=I===d.length-1;c+=`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 0;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                <div style="display:flex;align-items:center;gap:7px;min-width:0;flex:1;">
                  <span style="color:${g};display:inline-flex;align-items:center;flex-shrink:0;">${p}</span>
                  <strong style="font-size:12.5px;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Q}</strong>
                </div>
                <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                  <button type="button" class="lv-pop-sub-btn lv-pop-order-up-btn" data-order-id="${Z}" title="上移磁贴" aria-label="上移" ${b?"disabled":""} style="padding:2px 6px;font-size:11px;min-width:24px;opacity:${b?"0.4":"1"};">↑</button>
                  <button type="button" class="lv-pop-sub-btn lv-pop-order-down-btn" data-order-id="${Z}" title="下移磁贴" aria-label="下移" ${f?"disabled":""} style="padding:2px 6px;font-size:11px;min-width:24px;opacity:${f?"0.4":"1"};">↓</button>
                  <select class="lv-pop-state-select" data-state-id="${Z}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 6px;border-radius:6px;font-size:11.5px;font-family:inherit;cursor:pointer;max-width:142px;">
                    <option value="docked" ${k.state==="docked"?"selected":""}>📥 仅在罗盘坞内</option>
                    <option value="pinned" ${k.state==="pinned"?"selected":""}>📌 置顶在外</option>
                    <option value="hidden" ${k.state==="hidden"?"selected":""}>👁️ 彻底隐藏</option>
                  </select>
                </div>
              </div>
            `});let C=Rt.getRules(),_="";C.length>0?C.forEach(k=>{_+=`
                  <label style="padding:7px 10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:pointer;">
                    <div style="display:flex;flex-direction:column;gap:2px;min-width:0;">
                      <span style="font-size:12px;font-weight:600;color:var(--lv-lp-text,#0f172a);">${M(k.name)}</span>
                      <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">${M(k.desc||`${k.triggerSource} → ${k.actionPlugin}`)}</span>
                    </div>
                    <input type="checkbox" class="lv-pop-rule-toggle" data-rule-id="${M(k.id)}" ${k.enabled?"checked":""} style="cursor:pointer;flex-shrink:0;" />
                  </label>
                `}):_='<div style="font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);padding:6px 2px;">各插件启动后注册的跨插件 IFTTT 规则将在此统一管控</div>',w=`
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
            <div>${c}</div>
            <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:4px;">⚡ 极速工作台与移动端入口配置</div>
            <div style="display:flex;flex-direction:column;gap:7px;padding:6px 0;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">LifeLog 分类（逗号分隔）</span>
                <input type="text" class="lv-pop-lifelog-cats-input b3-text-field" value="${M(Oe().lifeLogCategories.join(", "))}" style="font-size:11.5px;padding:3px 8px;border-radius:6px;width:min(196px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">日记目标笔记本</span>
                <select class="lv-pop-notebook-select" data-selected-nb="${M(Oe().lifeLogNotebookId||"")}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 8px;border-radius:6px;font-size:11.5px;width:min(196px,100%);min-width:0;max-width:100%;box-sizing:border-box;cursor:pointer;">
                  <option value="">✨ 自动识别默认日记本</option>
                  ${Oe().lifeLogNotebookId?`<option value="${M(Oe().lifeLogNotebookId||"")}" selected>📔 已选: 当前日记本</option>`:""}
                </select>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">手机端罗盘入口形态</span>
                <select class="lv-pop-mobile-mode-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 8px;border-radius:6px;font-size:11.5px;width:min(196px,100%);min-width:0;max-width:100%;box-sizing:border-box;cursor:pointer;">
                  <option value="both" ${ct()==="both"?"selected":""}>🔘 悬浮球 + 顶栏按钮 (推荐)</option>
                  <option value="ball" ${ct()==="ball"?"selected":""}>🎯 仅悬浮球</option>
                  <option value="topbar" ${ct()==="topbar"?"selected":""}>📌 仅顶栏按钮</option>
                  <option value="none" ${ct()==="none"?"selected":""}>🙈 隐藏手机端入口</option>
                </select>
              </div>
            </div>
            ${(()=>{let k=N.getMutedCategories?N.getMutedCategories():[];if(!k.length)return"";let I="";return k.forEach(Z=>{I+=`
                      <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 0;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11.5px;">
                        <div>
                          <strong style="color:var(--lv-lp-text,#0f172a);">${M(Z.category)}</strong>
                          <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);margin-left:6px;">至 ${M(Z.untilStr)}</span>
                        </div>
                        <button type="button" class="lv-pop-unmute-btn" data-unmute-cat="${M(Z.category)}" style="background:transparent;border:1px solid var(--lv-lp-border);border-radius:4px;padding:1px 6px;font-size:10.5px;cursor:pointer;color:var(--lv-lp-accent,#2563eb);">解除静音</button>
                      </div>
                    `}),`
                  <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:4px;">🔕 已设免打扰提醒分类 (${k.length})</div>
                  <div style="display:flex;flex-direction:column;gap:3px;">${I}</div>
                `})()}
            ${(()=>{let k=typeof y<"u"&&y.loadAiRouterConfig?y.loadAiRouterConfig():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},I=k.preferredProvider||"auto";return`
                  <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:6px;display:flex;align-items:center;justify-content:space-between;">
                    <span>🤖 小驴全生态 AI 智能调度中枢</span>
                    <button type="button" class="lv-pop-sub-btn lv-ai-test-all-btn" title="一键测试全部五级通道连通性与响应延迟" style="padding:1.5px 7px;font-size:10px;">🧪 全级测速</button>
                  </div>
                  <div style="background:rgba(124,58,237,0.06);border:1px solid rgba(124,58,237,0.18);padding:6px 10px;border-radius:6px;font-size:11px;line-height:1.45;color:var(--lv-lp-text);">
                    💡 <strong>全家桶共享</strong>：在此配置一次，闪卡拟题、考试分析、打卡解析、罗盘对账等 8 大插件<strong>全域即刻生效</strong>。默认五级自适应瀑布降级（思源 ➔ 用户Key ➔ 本地Ollama ➔ 免费通道 ➔ 离线规则）。
                  </div>
                  <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:4px 0;">
                    <span style="font-size:11.5px;color:var(--lv-lp-text);">首选通道模式</span>
                    <select class="lv-ai-pref-provider-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 8px;border-radius:6px;font-size:11px;width:min(196px,100%);min-width:0;max-width:100%;box-sizing:border-box;cursor:pointer;">
                      <option value="auto" ${I==="auto"?"selected":""}>🌊 五级自适应瀑布流 (推荐)</option>
                      <option value="siyuan" ${I==="siyuan"?"selected":""}>🟢 优先思源内核智能体</option>
                      <option value="user_custom" ${I==="user_custom"?"selected":""}>🔵 优先自填 Key (OpenAI)</option>
                      <option value="ollama" ${I==="ollama"?"selected":""}>🟣 优先本地 Ollama (100%离线)</option>
                      <option value="public_free" ${I==="public_free"?"selected":""}>🌐 优先免密免费通道</option>
                      <option value="rule_fallback" ${I==="rule_fallback"?"selected":""}>⚡ 强制纯离线规则 (无网络)</option>
                    </select>
                  </div>
                  <div class="lv-pop-ai-hub-slot">
                    ${L.getAiHubUi?.()?`${Zo(I)}
${Xo(k,!0)}`:'<div class="lv-pop-ai-hub-loading" style="padding:10px 12px;border-radius:8px;border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.14));font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);text-align:center;">⏳ 正在加载 AI 调度中枢…</div>'}
                  </div>
                `})()}
            <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:4px;">⚡ 跨插件智能自动化规则 (IFTTT)</div>
            <div style="display:flex;flex-direction:column;gap:5px;">${_}</div>
          </div>
        `}let S="";s&&(S=yo(N.getHistory(),x,r));let z=`
      <div class="lv-pop-search-bar">
        ${P}
        <input type="text" class="lv-pop-search-input" placeholder="搜索全家桶 (习惯 / 切片 / 闪卡 / 人脉 · 按 / 聚焦)..." aria-label="全生态穿透搜索" autocomplete="off" />
        <button type="button" class="lv-pop-search-clear" aria-label="清空搜索" title="清空搜索">✕</button>
        <span class="lv-pop-kbd">/</span>
      </div>
      <div class="lv-pop-search-history" aria-label="最近搜索"></div>
    `,F=We(),ae=!!F?.getItem(et)?.trim(),le=!!F?.getItem(tt)?.trim(),ne=`
      <div class="lv-pop-quick-wrap">
        <div class="lv-pop-quick-strip" role="toolbar" aria-label="极速工作台快捷操作">
          <button type="button" class="lv-pop-quick-pill lv-quick-note-btn" title="一键记事：快速输入并追加至今日日记或当前文档 (快捷键 N)" aria-keyshortcuts="N">
            <span class="lv-quick-pill-left"><span class="lv-quick-pill-icon">⚡</span><span class="lv-quick-pill-text">一键记事</span>${ae?'<span style="width:5px;height:5px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;" title="有未保存草稿"></span>':""}</span><span class="lv-quick-pill-key">N</span>
          </button>
          <button type="button" class="lv-pop-quick-pill lv-quick-lifelog-btn" title="叶归 LifeLog：带时间戳与分类流写入日记 (快捷键 L)" aria-keyshortcuts="L">
            <span class="lv-quick-pill-left"><span class="lv-quick-pill-icon">📒</span><span class="lv-quick-pill-text">LifeLog</span>${le?'<span style="width:5px;height:5px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;" title="有未保存草稿"></span>':""}</span><span class="lv-quick-pill-key">L</span>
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
    `,j=n?.todaySummary??rn(t),oe=mo(j),W=n?.allItems?n.allItems.length:t.length,X=t.length===0?W>0?`<div class="lv-pop-empty" style="grid-column:1/-1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px 16px;text-align:center;color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;"><div>已隐藏全部 ${W} 个已入驻插件</div><button type="button" class="lv-pop-restore-hidden-btn" style="background:var(--lv-lp-accent,#2563eb);color:#fff;border:none;border-radius:999px;padding:6px 16px;font-size:12px;font-weight:600;cursor:pointer;">恢复显示全部隐藏插件</button></div>`:'<div class="lv-pop-empty" style="grid-column:1/-1;padding:24px 16px;text-align:center;color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;">尚未有插件入驻罗盘</div>':"",ue="";a==="list"?(ue='<div class="lv-pop-list" style="display:flex;flex-direction:column;gap:5px;padding:8px 12px;flex:1 1 auto;min-height:0;overflow-y:auto;max-height:440px;">',X&&(ue+=X),t.forEach((c,C)=>{let _=C+1,k=c.state==="pinned",I=C===i,Z=k?"已置顶在顶栏 (点击收敛回罗盘)":"置顶到顶栏独立显示",Q=c.badgeType?`lv-badge-${c.badgeType}`:"lv-badge-primary",g=M(c.name),p=M(c.fullName||c.name),b=c.fullName&&!c.fullName.includes("<")&&!c.name.startsWith("小驴")?p:g,f=M(c.desc||c.fullName||""),T=M(String(c.badge??"")),H=M(c.id),R=Ge(c.id,c.color),te=c.badge?`<span class="lv-pop-badge ${M(Q)}" style="margin-top:0;">${T}</span>`:"",G=ao(c,17);ue+=`
              <div class="lv-pop-tile lv-pop-list-item ${I?"lv-pop-tile-focused":""}" style="--tile-brand:${R};" data-idx="${C}" data-id="${H}" data-fullname="${p}">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
                  <div class="lv-pop-icon-wrap" style="width:32px;height:32px;border-radius:9px;margin-bottom:0;color:${R};">
                    ${G}
                  </div>
                  <span style="font-weight:650;font-size:13.5px;color:var(--lv-lp-text,#0f172a);white-space:nowrap;">${b}</span>
                  ${b!==g?`<span style="display:none;">${g}</span>`:""}
                  <span style="font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${f}</span>
                </div>
                <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                  ${te}
                  <span style="font-size:10px;font-weight:700;font-family:monospace;padding:1px 5px;border-radius:4px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));color:var(--lv-lp-text-sub,#64748b);">${_}</span>
                  <button type="button" class="lv-pop-pin-btn" data-pin-id="${H}" title="${Z}" style="display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;cursor:pointer;color:${k?"var(--lv-lp-accent,#2563eb)":"var(--lv-lp-text-sub,#64748b)"};opacity:${k?"1":"0.35"};padding:3px;border-radius:4px;">${A}</button>
                </div>
              </div>
            `}),ue+="</div>"):(ue=`<div class="lv-pop-grid" style="display:grid;grid-template-columns:${t.length>=3?"repeat(3, minmax(0, 1fr))":"repeat(2, minmax(0, 1fr))"};gap:8px;padding:8px 14px 10px;flex:1 1 auto;min-height:0;overflow-y:auto;">`,X&&(ue+=X),t.forEach((C,_)=>{let k=_+1,I=C.state==="pinned",Z=_===i,Q=v[0]===C.id&&t.length>1,g=I?"已置顶在顶栏 (点击收敛回罗盘)":"置顶到顶栏独立显示",p=C.badgeType?`lv-badge-${C.badgeType}`:"lv-badge-primary",b=C.badgeType||"primary",f=M(C.name),T=M(C.fullName||C.name),H=C.fullName&&!C.fullName.includes("<")&&!C.name.startsWith("小驴")?T:f,R=M(C.desc||C.fullName||""),te=M(String(C.badge??"")),G=M(C.id),ie=Ge(C.id,C.color),K=C.badge?`<span class="lv-pop-badge ${M(p)}">${te}</span>`:"",se=C.badge?`<span class="lv-pop-status-dot ${M(b)}" title="${te}"></span>`:"",xe=Q?'<span style="font-size:9px;font-weight:700;padding:0.5px 4.5px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);line-height:1.4;">最近</span>':"",Ae=ao(C,19);ue+=`
              <div class="lv-pop-tile ${Z?"lv-pop-tile-focused":""}" style="--tile-brand:${ie};" data-idx="${_}" data-id="${G}" data-fullname="${T}">
                <span class="lv-pop-key" style="position:absolute;top:6px;left:6px;font-size:9.5px;font-weight:700;font-family:monospace;padding:0 4.5px;border-radius:5px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));color:var(--lv-lp-text-sub,#64748b);line-height:1.55;">${k}</span>
                <button type="button" class="lv-pop-pin-btn" data-pin-id="${G}" title="${g}" style="position:absolute;top:5px;right:5px;display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;cursor:pointer;color:${I?"var(--lv-lp-accent,#2563eb)":"var(--lv-lp-text-sub,#64748b)"};opacity:${I?"1":"0.28"};padding:3px;border-radius:4px;">${A}</button>
                <div class="lv-pop-icon-wrap" style="color:${ie};">
                  ${Ae}
                  ${se}
                </div>
                <div style="display:flex;align-items:center;justify-content:center;gap:4px;width:100%;min-width:0;">
                  <span class="lv-pop-title" style="font-weight:650;font-size:13.5px;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${H}</span>
                  ${H!==f?`<span style="display:none;">${f}</span>`:""}
                  ${xe}
                </div>
                <span class="lv-pop-desc" style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);margin-top:2.5px;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${R}</span>
                ${K}
              </div>
            `}),ue+="</div>");let ye='<div class="lv-pop-omni-results" style="display:none;flex-direction:column;gap:6px;padding:10px 14px;max-height:310px;overflow-y:auto;"></div>',ke=t[i]||t[0],Le=`
      <div class="lv-pop-actions-drawer">
        ${ho(ke,o)}
      </div>
    `,D=0;try{D=tn.getTodayRecords().length}catch{}let V=`
      <div class="lv-pop-footer" style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:7px 12px;border-top:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));background:var(--lv-lp-card-bg,#ffffff);flex-shrink:0;font-size:11px;color:var(--lv-lp-text-sub,#64748b);">
        <div style="display:flex;align-items:center;gap:4px;white-space:nowrap;flex-shrink:0;" title="${t.length} 插件协同 · 今日活动 ${D} 项 · P 键置顶">
          <span class="lv-pop-pulse-dot"></span>
          <span>${t.length}协同 · 活动<strong style="color:var(--lv-lp-text,#0f172a);">${D}</strong>项</span>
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
          <span>QQ 群 <strong style="color:var(--lv-lp-text,#0f172a);font-family:var(--lv-font-mono,monospace);font-weight:700;">${je}</strong></span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <button type="button" class="lv-pop-sub-btn lv-pop-sponsor-btn" style="background:rgba(234, 179, 8, 0.12);color:#b45309;border:1px solid rgba(234, 179, 8, 0.35);border-radius:999px;padding:2px 10px;font-size:11px;font-weight:600;display:inline-flex;align-items:center;gap:3px;cursor:pointer;transition:transform 0.12s ease, background 0.15s ease;" title="为小驴投喂 Token 算力，支持生态持续进化">
            <span>⚡ 投喂 Token</span>
          </button>
          <button type="button" class="lv-pop-sub-btn lv-pop-join-qq-btn" style="background:var(--lv-lp-accent,#2563eb);color:#ffffff;border:none;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:600;display:inline-flex;align-items:center;gap:4px;cursor:pointer;transition:transform 0.12s ease, background 0.15s ease;" title="点击一键唤起 QQ 客户端申请加群，并自动复制群号 ${je} 到剪贴板">
            <span>🚀 一键加群</span>
          </button>
        </div>
      </div>
    `,ee=l?w:s?S:ne+z+oe+ye+ue+Le;return u+ee+V}function xo(t,e,n=!1,a=!1,i="all"){if(typeof m>"u")return;let l=()=>wo(t,e,n,a,i);try{l()}catch(s){console.error("[LvLaunchpad] 弹射坞打开异常，尝试自愈重试:",s),be(!0);try{l()}catch(r){console.error("[LvLaunchpad] 弹射坞自愈重试仍失败:",r);try{N.capsule({source:"罗盘",message:"罗盘弹射坞打开异常，请按 Ctrl+Shift+I 查看控制台 [LvLaunchpad] 日志",duration:4e3,level:"error",archive:!1})}catch{}}}}function wo(t,e,n=!1,a=!1,i="all"){if(typeof m>"u")return;be(!0),no();let l=t||m.getElementById(Fo),s=Se().getItems(),r=s.filter(c=>c.state!=="hidden");if(r.length===0&&s.length===0)return;to(!0),Uo();let o=m.createElement("div");o.id=Ko,o.className="lv-desktop-launchpad-popover b3-typography",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","false"),o.setAttribute("aria-label","小驴罗盘全家桶弹射坞"),"tabIndex"in o&&(o.tabIndex=-1);let v=bt(),d=()=>{if(v.lvPopoverPressDepth>0&&v.lvPopoverPressDepth--,v.lvPopoverPressDepth===0&&v.lvPopoverDeferredSwap){let c=v.lvPopoverDeferredSwap;v.lvPopoverDeferredSwap=null;try{c()}catch{}}};o.addEventListener("pointerdown",()=>{v.lvPopoverPressDepth++;let c=!1,C=()=>{if(c)return;c=!0,typeof y<"u"&&typeof y.removeEventListener=="function"&&(y.removeEventListener("pointerup",C,!0),y.removeEventListener("pointercancel",C,!0)),o.removeEventListener("pointerup",C,!0),o.removeEventListener("pointercancel",C,!0);let k=v.lvPopoverPressCleanups.indexOf(_);k>=0&&v.lvPopoverPressCleanups.splice(k,1),d()},_=()=>{c=!0,typeof y<"u"&&typeof y.removeEventListener=="function"&&(y.removeEventListener("pointerup",C,!0),y.removeEventListener("pointercancel",C,!0)),o.removeEventListener("pointerup",C,!0),o.removeEventListener("pointercancel",C,!0)};v.lvPopoverPressCleanups.push(_),o.addEventListener("pointerup",C,{once:!0,capture:!0}),o.addEventListener("pointercancel",C,{once:!0,capture:!0}),typeof y<"u"&&typeof y.addEventListener=="function"&&(y.addEventListener("pointerup",C,{once:!0,capture:!0}),y.addEventListener("pointercancel",C,{once:!0,capture:!0}))},!0);let E=r.length>=3?520:440,h=()=>{if(!(!o||!o.style))try{let c=typeof y<"u"&&typeof y.innerWidth=="number"&&y.innerWidth>0?y.innerWidth:1200,C=typeof y<"u"&&typeof y.innerHeight=="number"&&y.innerHeight>0?y.innerHeight:800,_=Math.min(E,Math.max(280,c-24));if(o.style.width=`${_}px`,o.style.position="fixed",l&&typeof l.getBoundingClientRect=="function"){let k=l.getBoundingClientRect();if(k&&typeof k.bottom=="number"&&k.bottom>0){o.style.top=`${Math.round(k.bottom+6)}px`;let I=Math.max(12,c-_-12),Z=Math.round(c-(k.right||0)-8),Q=Math.max(12,Math.min(Z,I));o.style.right=`${Q}px`;let g=Math.max(180,Math.min(C-k.bottom-16,C-24));o.style.maxHeight=`${g}px`}else o.style.top="42px",o.style.right="16px",o.style.maxHeight=`${Math.max(180,C-58)}px`}else o.style.top="42px",o.style.right="16px",o.style.maxHeight=`${Math.max(180,C-58)}px`;try{let k=typeof y<"u"&&y.siyuan?.zIndex;o.style.zIndex=String(typeof k=="number"?Math.max(300,k+20):300)}catch{o.style.zIndex="300"}}catch{}};h(),o.style&&(o.style.display="flex",o.style.flexDirection="column",o.style.borderRadius="18px",o.style.overflow="hidden");let x=Wo(),q=Yo(),$=n,A=a,P=i,B=Math.max(0,Math.min(e??0,Math.max(0,r.length-1))),u=!1,w=[],S=0,z=0,F=null,ae=!1,le=null,J=[];r.forEach(c=>{if(typeof c.badgeProvider=="function")try{let C=c.badgeProvider();C instanceof Promise?J.push({item:c,promise:C}):C&&typeof C=="string"?c.badge=C:c.badge=void 0}catch{}});let O=r.length>0&&r.every(c=>c.state==="pinned"),ne=(c="✓ 已保存")=>{if(typeof o.querySelector!="function")return;let C=o.querySelector(".lv-pop-save-toast");if(C){if(C.textContent=c,C.classList?.add?.("visible"),le!==null)try{Ce(le)}catch{}le=Number((typeof y<"u"?y.setTimeout:Ee)(()=>{le=null;try{C.classList?.remove?.("visible")}catch{}},1600))}},j=()=>{if(!$||typeof o.querySelector!="function")return;let c=o.querySelector(".lv-pop-notebook-select");if(!c)return;let C=c.getAttribute("data-selected-nb")||"";Qe().then(_=>{if(!c.isConnected||!_.length)return;let k='<option value="">✨ 自动识别默认日记本</option>'+_.map(I=>`<option value="${M(I.id)}" ${I.id===C?"selected":""}>📔 ${M(I.name)}</option>`).join("");c.innerHTML=k}).catch(()=>{})},oe=()=>{let c=typeof y<"u"&&y.loadAiRouterConfig||null,C=typeof y<"u"&&y.saveAiRouterConfig||null,_=typeof y<"u"&&y.saveTier2SecretToHost||null;if(typeof c=="function"&&typeof C=="function"){let k=c(),I=o.querySelector(".lv-ai-pref-provider-select")?.value||"auto",Z=o.querySelector(".lv-ai-custom-url-input")?.value.trim()||void 0,Q=o.querySelector(".lv-ai-custom-key-input"),g=Q?.value.trim()||"",p=o.querySelector(".lv-ai-custom-model-input")?.value.trim()||void 0,b=o.querySelector(".lv-ai-ollama-url-input")?.value.trim()||void 0,f=!!o.querySelector(".lv-ai-public-free-toggle")?.checked;g&&(typeof _=="function"?Promise.resolve(_(g)):Rn(g)).then(R=>{if(R?.ok){try{if(typeof Ne<"u"){let G=Ne.getItem("lv_ai_router_config_v1");if(G){let ie=JSON.parse(G);ie?.userCustom&&"apiKey"in ie.userCustom&&(delete ie.userCustom.apiKey,ie.userCustom.hasSecret=!0,Ne.setItem("lv_ai_router_config_v1",JSON.stringify(ie)))}}}catch{}let te=c();te?.userCustom&&delete te.userCustom.apiKey,te.userCustom={...te.userCustom||{},hasSecret:!0,secretSlot:"lv_ai_secret_tier2_apikey"},C(te),Q&&(Q.value="",Q.placeholder="•••••••• (已安全存入思源密钥库，留空保持不变)",Q.setAttribute("data-has-secret","true"))}}).catch(()=>{});let T=!!(typeof y<"u"&&y.hasTier2SecretConfigured?.());k.preferredProvider=I==="auto"?void 0:I,k.userCustom={...k.userCustom||{},baseUrl:Z,model:p,hasSecret:T,secretSlot:"lv_ai_secret_tier2_apikey"},delete k.userCustom.apiKey,k.ollama={...k.ollama||{},baseUrl:b||"http://127.0.0.1:11434"},k.publicFree={...k.publicFree||{},enabled:f},C(k),ne("✓ AI 调度配置已更新")}},W=()=>{if(!$||typeof o.querySelector!="function")return;let c=L.getAiHubUi?.();if(c&&typeof c.attachAiHubEventListeners=="function"){c.attachAiHubEventListeners(o,oe,ne);return}typeof L.loadAiHubUi=="function"&&L.loadAiHubUi().then(C=>{if(!C||!o.isConnected||!$)return;let _=o.querySelector(".lv-pop-ai-hub-slot");if(_){let k=typeof y<"u"&&y.loadAiRouterConfig?y.loadAiRouterConfig():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},I=k.preferredProvider||"auto";_.innerHTML=`${C.buildAiWaterfallFlowchartHtml(I)}
${C.buildAiTierCardsHtml(k,!0)}`}C.attachAiHubEventListeners?.(o,oe,ne)}).catch(()=>{let C=o.querySelector(".lv-pop-ai-hub-loading");C&&(C.textContent="⚠️ 暂无法加载 AI 调度中枢，请稍后重试。")})},X=()=>{if(typeof o.querySelector=="function")try{let c=o.querySelector(".lv-pop-today-ticker");if(c&&c.parentNode){let C=m.createElement("div");C.innerHTML=mo(rn(r));let _=C.firstElementChild;_&&Fn(()=>{try{c.isConnected&&_.isConnected===!1&&c.parentNode&&c.parentNode.replaceChild(_,c)}catch{}})}}catch{}},ue=()=>{if(typeof o.querySelector=="function")try{let c=o.querySelector(".lv-pop-actions-drawer");c&&(c.innerHTML=ho(r[B],q))}catch{}},ye=()=>{if(typeof o.querySelectorAll=="function")try{o.querySelectorAll(".lv-pop-tile").forEach((C,_)=>{if(_===B){if(C.classList&&typeof C.classList.add=="function"&&C.classList.add("lv-pop-tile-focused"),typeof C.scrollIntoView=="function")try{C.scrollIntoView({block:"nearest"})}catch{}}else C.classList&&typeof C.classList.remove=="function"&&C.classList.remove("lv-pop-tile-focused")}),ue()}catch{}},ke=()=>{let c=typeof o.querySelector=="function"?o.querySelector(".lv-pop-actions-drawer"):null;c?.addEventListener("mouseenter",()=>{ae=!0}),c?.addEventListener("mouseleave",()=>{ae=!1})},Le=()=>{if(typeof o.querySelector!="function")return;let c=o.querySelector(".lv-pop-search-input"),C=o.querySelector(".lv-pop-search-clear"),_=o.querySelector(".lv-pop-search-bar .lv-pop-kbd"),k=o.querySelector(".lv-pop-search-history"),I=o.querySelector(".lv-pop-omni-results"),Z=o.querySelector(".lv-pop-grid, .lv-pop-list");if(!c||!I)return;let Q=()=>{if(!k)return;let g=Kn();if(!g.length||c.value.trim()){k.classList?.remove?.("visible"),k.innerHTML="";return}k.innerHTML='<span class="lv-pop-strip-label">最近:</span>'+g.slice(0,5).map(p=>`<button type="button" class="lv-pop-strip-chip lv-pop-hist-chip" data-kw="${M(p)}">${M(p)}</button>`).join(""),k.classList?.add?.("visible")};c.addEventListener("focus",()=>{c.value.trim()||Q()}),c.addEventListener("blur",()=>{(typeof y<"u"?y.setTimeout:Ee)(()=>{try{k?.classList?.remove?.("visible")}catch{}},160)}),C?.addEventListener("click",g=>{g.stopPropagation(),c.value="",c.dispatchEvent(new Me("input")),c.focus()}),k?.addEventListener("click",g=>{let p=g.target?.closest(".lv-pop-hist-chip");if(!p)return;g.stopPropagation();let b=p.getAttribute("data-kw")||"";b&&(c.value=b,c.dispatchEvent(new Me("input")),c.focus())}),c.addEventListener("input",()=>{let g=c.value.trim().toLowerCase(),p=++z;if(F!==null){try{Ce(F)}catch{}F=null}if(C&&C.classList?.toggle?.("visible",!!g),_&&(_.textContent=g?"↵":"/"),!g){u=!1,w=[],I.style.display="none",Z&&(Z.style.display=x==="list"?"flex":"grid"),ue(),m.activeElement===c&&Q();return}k?.classList?.remove?.("visible"),u=!0,Z&&(Z.style.display="none"),I.style.display="flex";let b=r.filter(H=>H.name.toLowerCase().includes(g)||H.fullName&&H.fullName.toLowerCase().includes(g)||H.desc&&H.desc.toLowerCase().includes(g)),f=[];r.forEach(H=>{(H.actions||[]).forEach(R=>{R.toLowerCase().includes(g)&&f.push({plugin:H,action:R})})});let T=(H,R)=>{if(p!==z||typeof o.isConnected=="boolean"&&!o.isConnected)return;w=[];let te="";if(/^(查重|对账|冲突|排重|dup|dedup)/i.test(g.trim())){let K=w.length;w.push({label:"全思源文档查重与对账治理",onSelect:()=>{an(g),be(),gt()}}),te+=`
                      <button type="button" class="lv-pop-hit-item ${K===S?"focused":""}" data-omni-idx="${K}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:rgba(239,68,68,0.12);color:var(--b3-theme-error,#ef4444);flex-shrink:0;">🧹 治理</span>
                          <span style="font-size:12.5px;font-weight:700;color:var(--lv-lp-accent,#2563eb);white-space:nowrap;">全思源文档查重与对账治理工作室</span>
                          <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">同名文档 · 段落去重 · 同步冲突与日记排重</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">打开 ➔</span>
                      </button>
                    `}if(b.forEach(K=>{let se=w.length,xe=Ge(K.id,K.color);w.push({label:K.fullName||K.name,onSelect:()=>{Re(K.id),be();try{K.onClick()}catch{}}}),te+=`
                      <button type="button" class="lv-pop-hit-item ${se===S?"focused":""}" data-omni-idx="${se}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:${xe};flex-shrink:0;">插件</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);white-space:nowrap;">${M(K.fullName||K.name)}</span>
                          <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${M(K.desc||"")}</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">启动 ➔</span>
                      </button>
                    `}),f.slice(0,5).forEach(({plugin:K,action:se})=>{let xe=w.length;w.push({label:se,onSelect:()=>{Re(K.id),be();try{Se().executeAction(K.id,se)}catch{}}}),te+=`
                      <button type="button" class="lv-pop-hit-item ${xe===S?"focused":""}" data-omni-idx="${xe}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.14);color:var(--b3-theme-success,#059669);flex-shrink:0;">⚡ ${M(K.name)}</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,var(--b3-theme-on-background,#0f172a));overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${M(se)}</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">执行 ➔</span>
                      </button>
                    `}),H.slice(0,12).forEach(K=>{let se=w.length;w.push({label:K.title,onSelect:()=>{an(g),be(),po(K)}}),te+=`
                      <button type="button" class="lv-pop-hit-item ${se===S?"focused":""}" data-omni-idx="${se}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;overflow:hidden;">
                          <span style="font-size:10px;font-weight:600;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">${M(K.source||K.badge||"小驴")}</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${M(K.title)}</span>
                          ${K.snippet?`<span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${M(K.snippet)}</span>`:""}
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">直达 ➔</span>
                      </button>
                    `}),S>=w.length&&(S=Math.max(0,w.length-1)),!R.done)te+=`<div style="text-align:center;padding:6px 12px;font-size:11px;color:var(--lv-lp-text-sub,#64748b);">🔍 正在流式检索全生态知识库 (${R.pending} 项进行中)…</div>`;else if(w.length===0){let K=c.value.trim();te=`
                      <div style="text-align:center;padding:22px 16px 12px;font-size:12px;color:var(--lv-lp-text-sub,#64748b);">
                        未在小驴全家桶中穿透检索到与 “<strong style="color:var(--lv-lp-text,#0f172a);">${M(K)}</strong>” 相关的条目
                      </div>
                      <div class="lv-pop-empty-actions" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:0 14px 18px;">
                        <button type="button" class="lv-pop-sub-btn lv-omni-empty-note-btn" data-search-kw="${M(K)}" style="padding:5px 12px;font-size:11.5px;font-weight:600;">⚡ 以此内容一键记事</button>
                        <button type="button" class="lv-pop-sub-btn lv-omni-empty-task-btn" data-search-kw="${M(K)}" style="padding:5px 12px;font-size:11.5px;font-weight:600;">✅ 以此标题新建待办</button>
                      </div>
                    `}I.innerHTML=te;let ie=o.querySelector(".lv-pop-actions-title");ie&&(ie.textContent=R.done?`🔍 全生态万物穿透检索 · 命中 ${w.length} 条 (↑↓ 选择 · ↵ 直达)`:`🔍 正在流式检索… 已命中 ${w.length} 条`)};S=0,T([],{done:!1,pending:1,total:1}),F=Number((typeof y<"u"?y.setTimeout:Ee)(()=>{F=null,p===z&&(typeof o.isConnected=="boolean"&&!o.isConnected||eo.searchStream(g,(H,R)=>{T(H,R)}).catch(()=>{}))},85))})},D=c=>{let C=[];if(c?.preserveScroll&&typeof o.querySelector=="function")for(let _ of[".lv-pop-grid",".lv-pop-list",".lv-pop-pref-drawer",".lv-pop-inbox-drawer"]){let k=o.querySelector(_);k&&k.scrollTop>0&&C.push({sel:_,top:k.scrollTop})}if(c?.refreshItems){let _=new Map(r.map(k=>[k.id,k.badge]));s=Se().getItems(),r=s.filter(k=>k.state!=="hidden"),r.forEach(k=>{let I=_.get(k.id);I&&!k.badge&&(k.badge=I)}),O=r.length>0&&r.every(k=>k.state==="pinned"),B=Math.max(0,Math.min(B,Math.max(0,r.length-1)))}if(u=!1,w=[],ae=!1,o.classList?.add?.("lv-popover-settled"),Fn(()=>{o.innerHTML=xn(r,O,{view:x,focusedIndex:B,showPrefDrawer:$,showInboxDrawer:A,inboxFilter:P,actionLimit:q,allItems:s})}),ye(),Le(),ke(),j(),W(),C.length&&typeof o.querySelector=="function")for(let{sel:_,top:k}of C){let I=o.querySelector(_);I&&(I.scrollTop=k)}};if(o.innerHTML=xn(r,O,{view:x,focusedIndex:B,showPrefDrawer:$,showInboxDrawer:A,inboxFilter:P,actionLimit:q,allItems:s}),ye(),Le(),ke(),j(),W(),J.forEach(({item:c,promise:C})=>{C.then(_=>{if(_&&typeof _=="string"){if(c.badge=_,typeof o.querySelector=="function"){let k=o.querySelector(`[data-id="${c.id}"]`);if(k){let I=k.querySelector(".lv-pop-badge");I||(I=m.createElement("span"),I.className=`lv-pop-badge ${c.badgeType?`lv-badge-${c.badgeType}`:"lv-badge-primary"}`,k.appendChild(I)),I.textContent=_}X()}Be()}else!_&&c.badge&&(c.badge=void 0,typeof o.querySelector=="function"&&(o.querySelector(`[data-id="${c.id}"]`)?.querySelector(".lv-pop-badge")?.remove(),X()),Be())}).catch(()=>{})}),typeof o.addEventListener=="function"){o.addEventListener("change",k=>{let I=k.target;if(!I||typeof I.closest!="function")return;let Z=I.closest(".lv-pop-state-select");if(Z){let G=Z.getAttribute("data-state-id"),ie=Z.value;G&&(ie==="pinned"||ie==="docked"||ie==="hidden")&&(Se().setPluginState(G,ie),Je(),D({preserveScroll:!0,refreshItems:!0}),ne("✓ 图标状态已更新"));return}let Q=I.closest(".lv-pop-rule-toggle");if(Q){let G=Q.getAttribute("data-rule-id");G&&(Rt.toggleRule(G,!!Q.checked),ne(Q.checked?"✓ 规则已启用":"✓ 规则已停用"));return}let g=I.closest(".lv-pop-mobile-mode-select");if(g){let G=g.value;(G==="both"||G==="ball"||G==="topbar"||G==="none")&&(on(G),ne("✓ 入口形态已保存"));return}let p=I.closest(".lv-pop-lifelog-cats-input");if(p){let G=p.value.split(/[,，]/).map(ie=>ie.trim()).filter(Boolean);G.length>0&&(Te({lifeLogCategories:G}),ne("✓ 分类已保存"));return}let b=I.closest(".lv-pop-notebook-select");if(b){let G=b.value.trim();Te({lifeLogNotebookId:G||void 0,diaryNotebookId:G||void 0,quickNoteNotebookId:G||void 0}),G&&Qe().then(ie=>{let K=ie.find(xe=>xe.id===G),se=b.selectedOptions?.[0];K&&se&&(se.textContent=`📔 ${K.name}`)}).catch(()=>{}),ne("✓ 日记本已保存");return}let f=I.closest(".lv-ai-pref-provider-select"),T=I.closest(".lv-ai-custom-url-input"),H=I.closest(".lv-ai-custom-key-input"),R=I.closest(".lv-ai-custom-model-input"),te=I.closest(".lv-ai-ollama-url-input");if(f||T||H||R||te){oe();return}}),o.addEventListener("click",k=>{let I=k.target;if(!I||typeof I.closest!="function")return;if(I.closest(".lv-pop-restore-hidden-btn")){k.stopPropagation(),jn(),D({preserveScroll:!1,refreshItems:!0}),ne("✓ 已恢复显示全部隐藏插件");return}let Q=I.closest(".lv-pop-order-up-btn");if(Q){k.stopPropagation();let U=Q.getAttribute("data-order-id");U&&Se().movePluginOrder?.(U,"up")&&(D({preserveScroll:!0,refreshItems:!0}),ne("✓ 磁贴已上移"));return}let g=I.closest(".lv-pop-order-down-btn");if(g){k.stopPropagation();let U=g.getAttribute("data-order-id");U&&Se().movePluginOrder?.(U,"down")&&(D({preserveScroll:!0,refreshItems:!0}),ne("✓ 磁贴已下移"));return}if(I.closest(".lv-pop-reset-order-btn")){k.stopPropagation(),Se().resetPluginOrder?.(),D({preserveScroll:!0,refreshItems:!0}),ne("✓ 已恢复默认顺序");return}if(I.closest(".lv-test-ai-btn")){k.stopPropagation();let U=o.querySelector(".lv-ai-test-badge");U&&(U.textContent="⏳ 测速中...",U.style.color="var(--lv-lp-accent,#2563eb)");let ce=y.getSharedAiRouter?y.getSharedAiRouter():null;if(!ce){U&&(U.textContent="未检测到调度中枢",U.style.color="#ef4444");return}ce.chat({messages:[{role:"user",content:"ping"}],taskType:"chat",timeoutMs:6e3}).then(de=>{if(U)if(de.ok){let De=de.provider==="siyuan"?"思源智能体":de.provider==="user_custom"?"自定义Key":de.provider==="ollama"?"本地Ollama":de.provider==="public_free"?"免费公用池":"离线规则";U.textContent=`✓ ${De} (${de.latencyMs}ms)`,U.style.color="#10b981"}else U.textContent=`✗ 测试失败: ${de.error||"超时"}`,U.style.color="#ef4444"}).catch(de=>{U&&(U.textContent=`✗ 异常: ${de?.message||String(de)}`,U.style.color="#ef4444")});return}if(I.closest(".lv-quick-note-btn")){k.stopPropagation(),Ye();return}if(I.closest(".lv-quick-lifelog-btn")){k.stopPropagation(),It();return}let H=I.closest(".lv-quick-clip-btn");if(H){k.stopPropagation(),H.setAttribute("data-busy","true"),Qt().finally(()=>{try{H.removeAttribute("data-busy")}catch{}});return}let R=I.closest(".lv-quick-diary-bottom-btn");if(R){k.stopPropagation(),R.setAttribute("data-busy","true"),Ze().finally(()=>{try{R.removeAttribute("data-busy")}catch{}});return}if(I.closest(".lv-quick-task-mgr-btn")){k.stopPropagation(),Wt();return}let G=I.closest(".lv-quick-new-task-btn");if(G){k.stopPropagation(),G.setAttribute("data-busy","true"),Vt().finally(()=>{try{G.removeAttribute("data-busy")}catch{}});return}let ie=I.closest(".lv-quick-random-walk-btn");if(ie){k.stopPropagation(),ie.setAttribute("data-busy","true"),Tt().finally(()=>{try{ie.removeAttribute("data-busy")}catch{}});return}let K=I.closest(".lv-quick-reload-btn");if(K){k.stopPropagation(),K.setAttribute("data-busy","true"),Ln().finally(()=>{try{K.removeAttribute("data-busy")}catch{}});return}let se=I.closest(".lv-inbox-filter-btn");if(se){k.stopPropagation();let U=se.getAttribute("data-inbox-filter");(U==="all"||U==="unread"||U==="alert"||U==="siyuan")&&(P=U,D({preserveScroll:!0}));return}let xe=I.closest(".lv-pop-view-tab[data-view]");if(xe){k.stopPropagation();let U=xe.getAttribute("data-view")==="list"?"list":"grid";U!==x&&(x=U,Vo(U),D());return}if(I.closest(".lv-pop-focus-btn")){if(k.stopPropagation(),it())en(),N.capsule({source:"罗盘",message:"已退出全局专注模式",duration:2e3,archive:!1});else{let U=new Y,ce=new Y(U);ce.setHours(23,0,0,0),ce.getTime()<=U.getTime()&&ce.setTime(U.getTime()+2*36e5),Jt(ce.getTime()),N.capsule({source:"罗盘",message:`已开启专注模式至 ${ce.toTimeString().slice(0,5)}`,duration:2500,archive:!1})}Be(),D({preserveScroll:!0});return}if(I.closest(".lv-pop-inbox-btn")){k.stopPropagation(),A=!A,A&&($=!1),D();return}if(I.closest(".lv-inbox-mark-all-btn")){k.stopPropagation(),N.markAllRead(),Be(),D({preserveScroll:!0}),N.capsule({source:"通知中心",message:"✓ 已全部标为已读",duration:1600,archive:!1});return}if(I.closest(".lv-inbox-clear-btn")){k.stopPropagation(),N.clearHistory(),Be(),D(),N.capsule({source:"通知中心",message:"✓ 已清空通知历史",duration:1600,archive:!1});return}let re=I.closest(".lv-inbox-diag-btn");if(re){k.stopPropagation();let U=re.textContent||"🩺 诊断";re.textContent="…收集",(async()=>{try{let ce=await Nt.buildDiagnosticReport(),de=await xt(ce);re.textContent=de?"✓ 已复制":"✗ 复制失败",N.capsule({source:"通知中心",message:de?`🩺 诊断报告已复制，请发 QQ 群 ${je} 或邮箱 ${Ht}`:`🩺 报告复制失败，请截图发 QQ 群 ${je}`,duration:3e3,archive:!1})}catch(ce){re.textContent="✗ 复制失败",N.capsule({source:"通知中心",message:`🩺 诊断报告生成失败：${ce instanceof Error?ce.message:"未知错误"}（可截图反馈至 QQ 群 ${je}）`,duration:3e3,archive:!1})}finally{Ee(()=>{try{re.textContent=U}catch{}},1800)}})();return}let $e=I.closest(".lv-inbox-copy-btn");if($e){k.stopPropagation();let U=$e.getAttribute("data-inbox-id"),ce=N.getHistory().find(de=>de.id===U);if(ce){let de=`${ce.source?`[${ce.source}] `:""}${ce.title?`${ce.title}: `:""}${ce.message||""}`.trim();xt(de).then(De=>{De&&($e.textContent="✓ 已复制",Ee(()=>{try{$e.textContent="复制"}catch{}},1200))})}return}let me=I.closest(".lv-inbox-action-btn");if(me){k.stopPropagation();let U=me.getAttribute("data-inbox-id");U&&N.markRead(U);let ce=N.getHistory().find(de=>de.id===U);if(ce&&ce.action?.onClick){be();try{ce.action.onClick()}catch(de){console.warn("[LvNotify] 通知行动执行失败:",de)}}return}let we=I.closest(".lv-inbox-item.unread");if(we){k.stopPropagation();let U=we.getAttribute("data-inbox-id");U&&(N.markRead(U),Be(),D({preserveScroll:!0}));return}if(I.closest(".lv-pop-pref-btn")){k.stopPropagation(),be(),Cn();return}let Ct=I.closest(".lv-pop-unmute-btn");if(Ct){k.stopPropagation();let U=Ct.getAttribute("data-unmute-cat");U&&(N.clearCategoryMute(U),N.capsule({source:"免打扰",message:`已恢复「${U}」的正常通知提醒`,duration:2e3,archive:!1}),D({preserveScroll:!0}),ne("✓ 已解除静音"));return}if(I.closest(".lv-pop-actions-limit-btn")){k.stopPropagation(),q=q==="all"?3:"all",Qo(q),ue();return}let Nn=I.closest(".lv-pop-action-row");if(Nn){k.stopPropagation();let U=Nn.getAttribute("data-action-plugin"),ce=Nn.getAttribute("data-action-name");if(U&&ce){Re(U),be();try{Se().executeAction(U,ce)}catch(de){Ve("二级行动失败",de)}}return}let Ao=I.closest(".lv-omni-empty-note-btn");if(Ao){k.stopPropagation();let U=Ao.getAttribute("data-search-kw")||"";be(),Ye(U);return}let Ho=I.closest(".lv-omni-empty-task-btn");if(Ho){k.stopPropagation();let U=Ho.getAttribute("data-search-kw")||"";be(),Ye("- [ ] "+U);return}let Do=I.closest(".lv-pop-hit-item");if(Do){k.stopPropagation();let U=parseInt(Do.getAttribute("data-omni-idx")||"0",10),ce=w[U];ce&&ce.onSelect();return}let No=I.closest(".lv-pop-strip-chip:not(.lv-pop-hist-chip), .lv-pop-today-card, .lv-pop-ticker-pill");if(No){k.stopPropagation();let U=No.getAttribute("data-recent-id"),ce=r.find(de=>de.id===U);if(ce){Re(ce.id),be();try{ce.onClick()}catch(de){Ve("快捷启动失败",de)}}return}let zn=I.closest(".lv-pop-diary-btn");if(zn){k.stopPropagation(),zn.setAttribute("data-busy","true"),fn().finally(()=>{try{zn.removeAttribute("data-busy")}catch{}be()});return}let Pn=I.closest(".lv-pop-backup-btn");if(Pn){k.stopPropagation(),Pn.setAttribute("data-busy","true"),N.capsule({source:"罗盘",message:"💾 正在打包小驴全家桶联合备份…",duration:2200,archive:!1}),(async()=>{try{let U=await nn.exportFull(),ce=new Blob([JSON.stringify(U,null,2)],{type:"application/json;charset=utf-8"}),de=URL.createObjectURL(ce),De=m.createElement("a");De.href=de,De.download=`xiaolv-ecosystem-backup-${ot()}.json`,m.body.appendChild(De),De.click(),De.remove(),Ee(()=>URL.revokeObjectURL(de),1e3);let At=U.failed?.length??0;N.capsule({source:"罗盘",message:At>0?`已发起部分备份下载：${Object.keys(U.plugins).length} 项成功，${At} 项失败；详见备份清单`:"💾 已发起小驴联合备份下载，请核对下载文件",duration:4e3,level:At>0?"warn":"success"})}catch{N.card({source:"罗盘",level:"error",message:"备份导出失败，尚未生成可下载文件，请重试",duration:5e3})}finally{try{Pn.removeAttribute("data-busy")}catch{}be()}})();return}if(I.closest(".lv-pop-restore-btn")){k.stopPropagation(),In();return}if(I.closest(".lv-pop-store-btn")){k.stopPropagation(),be(),He.openStoreDialog();return}if(I.closest(".lv-pop-dedup-btn")){k.stopPropagation(),gt();return}if(I.closest(".lv-pop-sponsor-btn")){k.stopPropagation(),be(),An();return}if(I.closest(".lv-pop-join-qq-btn")){k.stopPropagation(),Hn();return}if(I.closest(".lv-pop-toggle-all-btn")){k.stopPropagation();let U=O?"docked":"pinned";for(let de of r)Se().setPluginState(de.id,U);Je(),D({preserveScroll:!0,refreshItems:!0});let ce=Math.max(0,(s?.length||0)-r.length);N.capsule({source:"罗盘",message:U==="pinned"?ce>0?`📌 已将可见插件平铺至顶栏（${ce} 个隐藏插件保持隐藏）`:"📌 已将全部插件平铺至顶栏":"🧭 已将插件收敛回小驴罗盘",duration:1800,archive:!1});return}let zo=I.closest(".lv-pop-pin-btn");if(zo){k.stopPropagation();let U=zo.getAttribute("data-pin-id");if(U){let de=(On()[U]||"docked")==="pinned"?"docked":"pinned";Se().setPluginState(U,de),Je(),D({preserveScroll:!0,refreshItems:!0});let De=r.find(At=>At.id===U);N.capsule({source:"罗盘",message:de==="pinned"?`📌 已置顶「${De?.name||U}」到顶栏`:`📥 已将「${De?.name||U}」收敛至罗盘`,duration:1600,archive:!1})}return}if(I.closest(".lv-pop-close-btn")){k.stopPropagation(),be();return}let Po=I.closest(".lv-pop-tile");if(Po){let U=Po.getAttribute("data-idx");if(U!==null){let ce=parseInt(U,10),de=r[ce];if(de){Re(de.id),be();try{de.onClick()}catch(De){Ve("启动失败",De)}}}}});let c=null,C=-1,_=()=>{if(c!==null){try{Ce(c)}catch{}c=null}C=-1};o.addEventListener("mousemove",k=>{if(ae){_();return}let I=k.target;if(!I||typeof I.closest!="function")return;if(I.closest(".lv-pop-actions-drawer")){_();return}let Z=I.closest(".lv-pop-tile");if(Z){let Q=Z.getAttribute("data-idx");if(Q!==null){let g=parseInt(Q,10);if(g>=0&&g<r.length&&g!==B){if(C===g&&c!==null)return;_(),C=g;let p=typeof y<"u"&&typeof y.setTimeout=="function"?y.setTimeout.bind(y):Ee;c=Number(p(()=>{c=null,!ae&&o.isConnected&&g!==B&&(B=g,ye())},80))}else g===B&&_()}}else _()}),o.addEventListener("mouseleave",_),o.addEventListener("contextmenu",k=>{let Z=k.target?.closest?.(".lv-pop-tile");if(Z){k.preventDefault(),k.stopPropagation();let Q=Z.getAttribute("data-idx");Q!==null&&(B=parseInt(Q,10),ye(),ae=!0)}})}let V=bt();V.desktopPopoverKeyDownHandler=c=>{if(!c||typeof c.key!="string"||c.isComposing||c.keyCode===229)return;if(c.key==="Escape"){let g=ze?.top?.();if(c.defaultPrevented||g&&g.id!=="lv-desktop-launchpad-popover")return;try{c.preventDefault(),c.stopPropagation()}catch{}if(u&&typeof o.querySelector=="function"){let p=o.querySelector(".lv-pop-search-input");if(p&&p.value){p.value="",p.dispatchEvent(new Me("input"));return}}if($||A){$=!1,A=!1,D();return}be();return}if(c.key==="Tab"){let g=Array.from(o.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')).filter(f=>f.offsetParent!==null||f===m.activeElement);if(g.length===0)return;try{c.preventDefault(),c.stopPropagation()}catch{}let p=g.indexOf(m.activeElement),b;p===-1?b=0:b=(p+(c.shiftKey?-1:1)+g.length)%g.length,g[b]?.focus();return}if(u){if(c.key==="ArrowDown"){try{c.preventDefault(),c.stopPropagation()}catch{}w.length>0&&(S=(S+1)%w.length,typeof o.querySelectorAll=="function"&&o.querySelectorAll(".lv-pop-hit-item").forEach((g,p)=>{let b=p===S;if(g.classList.toggle("focused",b),b)try{g.scrollIntoView?.({block:"nearest"})}catch{}}));return}if(c.key==="ArrowUp"){try{c.preventDefault(),c.stopPropagation()}catch{}w.length>0&&(S=(S-1+w.length)%w.length,typeof o.querySelectorAll=="function"&&o.querySelectorAll(".lv-pop-hit-item").forEach((g,p)=>{let b=p===S;if(g.classList.toggle("focused",b),b)try{g.scrollIntoView?.({block:"nearest"})}catch{}}));return}if(c.key==="Enter"){try{c.preventDefault(),c.stopPropagation()}catch{}let g=w[S];g&&g.onSelect();return}return}let C=typeof m<"u"?m.activeElement:null,_=C?.tagName?.toUpperCase(),k=!!(C&&(_==="INPUT"||_==="TEXTAREA"||_==="SELECT"||C.isContentEditable)),I=!!(C?.classList?.contains?.("lv-pop-search-input")&&C.value);if(!k&&c.key==="/"&&!$&&!A&&typeof o.querySelector=="function"){let g=o.querySelector(".lv-pop-search-input");if(g){try{c.preventDefault(),c.stopPropagation()}catch{}g.focus();return}}if($||A)return;let Z=x==="list"?1:r.length>=3?3:2;if(c.key==="ArrowDown"){try{c.preventDefault(),c.stopPropagation()}catch{}ae=!1,B+Z<r.length?B+=Z:B+1<r.length&&(B+=1),ye();return}if(c.key==="ArrowUp"){try{c.preventDefault(),c.stopPropagation()}catch{}ae=!1,B-Z>=0?B-=Z:B-1>=0&&(B-=1),ye();return}if(c.key==="ArrowRight"&&!I){try{c.preventDefault(),c.stopPropagation()}catch{}ae=!1,r.length>0&&(B=(B+1)%r.length),ye();return}if(c.key==="ArrowLeft"&&!I){try{c.preventDefault(),c.stopPropagation()}catch{}ae=!1,r.length>0&&(B=(B-1+r.length)%r.length),ye();return}if((c.key==="Enter"||c.key===" "&&!k)&&!I){try{c.preventDefault(),c.stopPropagation()}catch{}let g=r[B];if(g){Re(g.id),be();try{g.onClick()}catch(p){Ve("键盘启动失败",p)}}return}if(!k&&(c.key==="p"||c.key==="P")){try{c.preventDefault(),c.stopPropagation()}catch{}let g=r[B];if(g){let b=(On()[g.id]||"docked")==="pinned"?"docked":"pinned";Se().setPluginState(g.id,b),Je(),D({preserveScroll:!0,refreshItems:!0})}return}if(!k){if(c.key==="n"||c.key==="N"){try{c.preventDefault(),c.stopPropagation()}catch{}Ye();return}if(c.key==="l"||c.key==="L"){try{c.preventDefault(),c.stopPropagation()}catch{}It();return}if(c.key==="v"||c.key==="V"){try{c.preventDefault(),c.stopPropagation()}catch{}Qt();return}if(c.key==="b"||c.key==="B"){try{c.preventDefault(),c.stopPropagation()}catch{}Ze();return}if(c.key==="t"||c.key==="T"){try{c.preventDefault(),c.stopPropagation()}catch{}Wt();return}if(c.key==="k"||c.key==="K"){try{c.preventDefault(),c.stopPropagation()}catch{}Vt();return}if(c.key==="w"||c.key==="W"){try{c.preventDefault(),c.stopPropagation()}catch{}Tt();return}if(c.key==="r"||c.key==="R"){try{c.preventDefault(),c.stopPropagation()}catch{}Ln();return}if(c.key==="d"||c.key==="D"){try{c.preventDefault(),c.stopPropagation()}catch{}gt();return}}let Q=parseInt(c.key,10);if(!k&&!isNaN(Q)&&Q>=1&&Q<=r.length){try{c.preventDefault(),c.stopPropagation()}catch{}let g=r[Q-1];if(g){Re(g.id),be();try{g.onClick()}catch(p){Ve("键盘瞬发失败",p)}}return}},typeof y<"u"&&typeof y.addEventListener=="function"&&y.addEventListener("keydown",V.desktopPopoverKeyDownHandler,!0),V.desktopPopoverOutsideClickHandler=c=>{let C=c.target;!Zt(o,C)&&l&&(Zt(l,C)||be())};try{ze?.push?.({id:"lv-desktop-launchpad-popover",type:"menu",layer:"popover",dismiss:()=>{if(u&&typeof o.querySelector=="function"){let c=o.querySelector(".lv-pop-search-input");if(c&&c.value)return c.value="",c.dispatchEvent(new Me("input")),"keep"}return $||A?($=!1,A=!1,D(),"keep"):(be(),!0)}})}catch{}if(V.desktopPopoverOutsideBindTimer!==null){try{typeof y<"u"?y.clearTimeout(V.desktopPopoverOutsideBindTimer):Ce(V.desktopPopoverOutsideBindTimer)}catch{}V.desktopPopoverOutsideBindTimer=null}let ee=typeof y<"u"?y.setTimeout:Ee;if(V.desktopPopoverOutsideBindTimer=Number(ee(()=>{V.desktopPopoverOutsideBindTimer=null,!(!V.desktopPopoverOutsideClickHandler||!Go())&&typeof y<"u"&&typeof y.addEventListener=="function"&&y.addEventListener("mousedown",V.desktopPopoverOutsideClickHandler,!0)},50)),V.desktopPopoverResizeHandler=h,typeof y<"u"&&typeof y.addEventListener=="function"&&y.addEventListener("resize",V.desktopPopoverResizeHandler),m.body&&typeof m.body.appendChild=="function"){m.body.appendChild(o);try{typeof y<"u"&&y.__LV_SYNC_NOTICE_AVOIDANCE__?.()}catch{}}}function $a(t){if(typeof m>"u")return null;let e=m.createElement("div");e.className="lv-sheet-tile",e.setAttribute("role","button"),e.setAttribute("tabindex","0"),e.setAttribute("aria-label",t.fullName||t.name),e.setAttribute("aria-expanded","false");let n=Wn(t.svgIcon),a=t.color&&!t.color.startsWith("var(--lv-brand")?t.color:cn[t.id];if(a&&e.style&&typeof e.style.setProperty=="function")try{e.style.setProperty("--tile-brand",a)}catch{}if(n){let h=m.createElement("span");h.className="lv-sheet-tile-icon",a&&(h.style.color=a),h.innerHTML=`<svg aria-hidden="true" style="fill:none!important;stroke:currentColor!important;"><use xlink:href="${n}" href="${n}"></use></svg>`,e.appendChild(h)}else if(oo[t.id]){let h=m.createElement("span");h.className="lv-sheet-tile-icon",a&&(h.style.color=a),h.innerHTML=Ot(t.id,18),e.appendChild(h)}else{let h=m.createElement("span");h.className="lv-sheet-tile-dot",a&&(h.style.background=a),e.appendChild(h)}let i=m.createElement("span");i.className="lv-sheet-tile-name",i.textContent=t.fullName||t.name,e.appendChild(i);let l=m.createElement("span");if(l.className="lv-sheet-tile-desc",l.textContent=t.desc||"",e.appendChild(l),t.badge){let h=m.createElement("span");h.className="lv-sheet-tile-badge",t.badgeType==="success"?h.classList.add("lv-sheet-tile-badge--success"):(t.badgeType==="warn"||t.badgeType==="error")&&h.classList.add("lv-sheet-tile-badge--warn"),h.textContent=t.badge,e.appendChild(h)}let s=!1,r,o=()=>{r!==void 0&&(y.clearTimeout(r),r=void 0)},v=()=>{o(),r=y.setTimeout(()=>{s=!1,r=void 0},1500)};e.addEventListener("click",h=>{if(s){s=!1,o(),h.preventDefault(),h.stopPropagation();return}pe(8),Re(t.id),fe(),zt();try{t.onClick()}catch(x){Ve("磁贴唤起失败",x)}}),e.addEventListener("keydown",h=>{let x=h;x.target===e&&(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),e.click())});let d=()=>{pe(14);let h=m.getElementById(Xe);if(!h)return;if(e.classList.contains("lv-sheet-tile--expanded")){e.classList.remove("lv-sheet-tile--expanded"),e.setAttribute("aria-expanded","false"),e.querySelectorAll(".lv-sheet-tile-actions").forEach($=>$.remove());return}let x=Array.isArray(t.actions)?t.actions.filter($=>typeof $=="string"&&$.trim()!==""):[];if(x.length===0)return;h.querySelectorAll(".lv-sheet-tile--expanded").forEach($=>{$.classList.remove("lv-sheet-tile--expanded"),$.setAttribute("aria-expanded","false")}),e.classList.add("lv-sheet-tile--expanded"),e.setAttribute("aria-expanded","true"),h.querySelectorAll(".lv-sheet-tile-actions").forEach($=>$.remove());let q=m.createElement("span");q.className="lv-sheet-tile-actions";for(let $ of x){let A=m.createElement("button");A.type="button",A.className="lv-sheet-action-chip",A.textContent=$,A.addEventListener("click",P=>{P.stopPropagation(),pe(8),Re(t.id),fe(),zt();try{Se().executeAction(t.id,$)}catch(B){Ve("行动直达失败",B)}}),q.appendChild(A)}e.appendChild(q)};e.addEventListener("contextmenu",h=>{h.preventDefault(),h.stopPropagation(),d()});let E;return e.addEventListener("touchstart",()=>{s=!1,o(),E!==void 0&&y.clearTimeout(E),E=y.setTimeout(()=>{E=void 0,s=!0,d()},500)},{passive:!0}),e.addEventListener("touchend",()=>{E!==void 0&&(y.clearTimeout(E),E=void 0),s&&v()},{passive:!0}),e.addEventListener("touchmove",()=>{E!==void 0&&(y.clearTimeout(E),E=void 0)},{passive:!0}),e.addEventListener("touchcancel",()=>{E!==void 0&&(y.clearTimeout(E),E=void 0),s&&v()},{passive:!0}),e}function ko(){if(typeof m>"u")return;let t=()=>Lo();try{t()}catch(e){console.error("[LvLaunchpad] 移动端弹射坞打开异常，尝试自愈重试:",e),fe(!0);try{t()}catch(n){console.error("[LvLaunchpad] 移动端弹射坞自愈重试仍失败:",n);try{N.capsule({source:"罗盘",message:"罗盘弹射坞打开异常，请查看控制台 [LvLaunchpad] 日志",duration:4e3,level:"error",archive:!1})}catch{}}}}function Lo(){if(typeof m>"u")return;let t=m.getElementById(Xe);if(t)if(t.classList.contains("lv-sheet-closing")){try{t.remove()}catch{}let p=bt();if(p.sheetCloseTimer!==void 0){try{y.clearTimeout(p.sheetCloseTimer)}catch{}p.sheetCloseTimer=void 0}}else return;sn(),to(!0);let e=m.createElement("div");e.id=Xe,e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","小驴罗盘弹射坞"),e.setAttribute("data-prevent-swipe","true");let n=m.createElement("div");n.className="lv-sheet",n.setAttribute("data-prevent-swipe","true"),e.appendChild(n);let a=m.createElement("div");a.className="lv-sheet-handle",a.setAttribute("aria-hidden","true"),n.appendChild(a);let i=Se().getItems(),l=i.filter(p=>p.state!=="hidden");l.sort((p,b)=>(p.state==="pinned"?0:1)-(b.state==="pinned"?0:1));let s=m.createElement("div");s.className="lv-sheet-head";let r=m.createElement("span");r.className="lv-sheet-title",r.textContent="🧭 小驴罗盘",s.appendChild(r);let o=m.createElement("div");o.className="lv-sheet-head-actions";let v=m.createElement("button");v.type="button",v.className="lv-sheet-moon",v.setAttribute("aria-label","专注模式开关");let d=()=>{let p=it(),b=Xt();v.textContent=p?`🌙 ${new Y(b).toTimeString().slice(0,5)}`:"🌙 专注",v.setAttribute("aria-pressed",String(p)),v.title=p?"点击退出专注模式":"开启专注模式（全生态静音至今晚）"};d(),v.addEventListener("click",()=>{if(it())en(),pe(8),N.capsule({source:"罗盘",message:"已退出专注模式",duration:2e3,archive:!1});else{let p=new Y,b=new Y(p);b.setHours(23,0,0,0),b.getTime()<=p.getTime()&&b.setTime(p.getTime()+2*36e5),Jt(b.getTime()),pe(10),N.capsule({source:"罗盘",message:`已开启专注模式至 ${b.toTimeString().slice(0,5)}，通知将静音留档`,duration:2600,archive:!1})}d(),Be()}),o.appendChild(v);let E=m.createElement("button");E.type="button",E.className="lv-sheet-moon lv-sheet-inbox-btn";let h=N.getUnreadCount();E.textContent=`🔔${h>0?` ${h}`:""}`,E.setAttribute("aria-label","全生态通知中心"),E.title=`通知中心历史 (${h} 未读)`,o.appendChild(E);let x=m.createElement("button");x.type="button",x.className="lv-sheet-moon lv-sheet-pref-btn",x.textContent="⚙",x.setAttribute("aria-label","设置"),x.title="罗盘入口与工作台设置",o.appendChild(x);let q=m.createElement("button");q.type="button",q.className="lv-sheet-close",q.setAttribute("aria-label","关闭"),q.textContent="✕",q.addEventListener("click",()=>fe()),o.appendChild(q),s.appendChild(o),n.appendChild(s);let $=m.createElement("div");$.className="lv-sheet-inbox-panel",$.style.display="none";let A=()=>{$.innerHTML="";let p=N.getHistory(),b=N.getUnreadCount(),f=m.createElement("div");if(f.style.cssText="display:flex;align-items:center;justify-content:space-between;padding-bottom:4px;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));",f.innerHTML=`
          <span style="font-size:12px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">🔔 通知中心 (${b} 未读)</span>
          <div style="display:flex;gap:6px;">
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-diag" title="复制生态诊断报告" style="padding:4px 10px;font-size:11px;">🩺诊断</button>
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-mark" style="padding:4px 10px;font-size:11px;">全读</button>
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-clear" style="padding:4px 10px;font-size:11px;">清空</button>
          </div>
        `,f.querySelector(".lv-mobile-inbox-diag")?.addEventListener("click",()=>{let T=f.querySelector(".lv-mobile-inbox-diag");T&&(T.textContent="…收集"),(async()=>{let H=!1,R="生成失败";try{let te=await Nt.buildDiagnosticReport();H=await xt(te)}catch(te){R=te instanceof Error?te.message.slice(0,40):"生成失败"}T&&T.isConnected&&(T.textContent=H?"✓已复制":`✗${R}`),N.capsule({source:"通知中心",message:H?`🩺 诊断报告已复制，请发 QQ 群 ${je} 或邮箱 ${Ht}`:`🩺 报告导出失败，可截图发 QQ 群 ${je}`,duration:3e3,archive:!1}),Ee(()=>{try{T&&T.isConnected&&(T.textContent="🩺诊断")}catch{}},2200)})()}),f.querySelector(".lv-mobile-inbox-mark")?.addEventListener("click",()=>{N.markAllRead(),E.textContent="🔔",A()}),f.querySelector(".lv-mobile-inbox-clear")?.addEventListener("click",()=>{N.clearHistory(),E.textContent="🔔",A()}),$.appendChild(f),p.length===0){let T=m.createElement("div");T.style.cssText="text-align:center;padding:14px;color:var(--lv-lp-text-sub,#64748b);font-size:11.5px;",T.textContent="🌱 今日通知中心暂无消息",$.appendChild(T)}else p.slice(0,20).forEach(T=>{let H=m.createElement("div");H.style.cssText=`display:flex;flex-direction:column;gap:2px;padding:6px 8px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11px;${T.read?"":"border-left:3px solid var(--lv-lp-accent,#2563eb);cursor:pointer;"}`;let R=(T.repeatCount||1)>1?`<span style="font-size:10px;font-weight:700;padding:0 5px;border-radius:999px;background:rgba(245,158,11,0.16);color:#f59e0b;font-variant-numeric:tabular-nums;">×${T.repeatCount}</span>`:"",te=T.title?`<strong style="color:var(--lv-lp-text,#0f172a);">${M(T.title)}</strong>`:"";if(H.innerHTML=`
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <div style="display:flex;align-items:center;gap:4px;min-width:0;flex-wrap:wrap;">
                      <span style="font-weight:600;color:var(--lv-lp-accent,#2563eb);">${M(T.source||"小驴")}</span>
                      ${te}
                      ${R}
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                      <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-copy" style="min-height:36px;padding:6px 12px;font-size:11.5px;">复制</button>
                      <span style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);font-variant-numeric:tabular-nums;">${lo(T.createdAt||Y.now())}</span>
                    </div>
                  </div>
                  <div style="color:var(--lv-lp-text,#0f172a);word-break:break-word;">${M(T.message)}</div>
                `,H.querySelector(".lv-mobile-inbox-copy")?.addEventListener("click",G=>{G.stopPropagation();let ie=G.currentTarget,K=`${T.source?`[${T.source}] `:""}${T.title?`${T.title}: `:""}${T.message||""}`.trim();xt(K).then(se=>{se&&(ie.textContent="已复制",Ee(()=>{try{ie.textContent="复制"}catch{}},1200))})}),T.read||H.addEventListener("click",G=>{if(G.target?.closest?.("button"))return;N.markRead(T.id);let K=N.getUnreadCount();E.textContent=`🔔${K>0?` ${K}`:""}`,A()}),T.action&&T.action.label){let G=m.createElement("button");G.type="button",G.className="lv-sheet-action-chip",G.style.cssText="margin-top:4px;align-self:flex-start;padding:4px 10px;font-size:11px;color:var(--lv-lp-accent);",G.textContent=T.action.label,G.addEventListener("click",()=>{N.markRead(T.id),fe();try{T.action?.onClick?.()}catch{}}),H.appendChild(G)}$.appendChild(H)})};E.addEventListener("click",()=>{pe(8);let p=$.style.display!=="none";$.style.display=p?"none":"flex",E.setAttribute("aria-pressed",String(!p)),p||(P.style.display="none",x.setAttribute("aria-pressed","false"),A())}),n.appendChild($);let P=m.createElement("div");P.className="lv-sheet-inbox-panel",P.style.display="none";let B=()=>{let p=ct(),b=Oe();P.innerHTML=`
          <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:6px;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));">
            <span style="font-size:12px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">⚙ 手机端入口与工作台设置</span>
            <span class="lv-mobile-pref-saved" style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);">双击悬浮球极速闪记</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;padding:6px 0;font-size:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;">
              <span style="flex-shrink:0;">罗盘入口形态</span>
              <select class="lv-mobile-pref-mode" style="min-height:44px;max-width:58%;min-width:0;padding:4px 8px;border-radius:8px;border:1px solid var(--lv-lp-border-strong);background:var(--lv-lp-card-bg);color:var(--lv-lp-text);font-size:12px;box-sizing:border-box;">
                <option value="both" ${p==="both"?"selected":""}>悬浮球 + 顶栏按钮</option>
                <option value="ball" ${p==="ball"?"selected":""}>仅悬浮球</option>
                <option value="topbar" ${p==="topbar"?"selected":""}>仅顶栏按钮</option>
                <option value="none" ${p==="none"?"selected":""}>隐藏入口</option>
              </select>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;">
              <span style="flex-shrink:0;">LifeLog 分类</span>
              <input type="text" class="lv-mobile-pref-cats b3-text-field" value="${M(b.lifeLogCategories.join(", "))}" style="width:min(185px,58%);min-width:0;min-height:44px;font-size:12px;padding:4px 8px;border-radius:8px;box-sizing:border-box;text-overflow:ellipsis;" />
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;">
              <span style="flex-shrink:0;">日记笔记本</span>
              <select class="lv-mobile-pref-nb-select" style="width:min(185px,58%);min-width:0;min-height:44px;padding:4px 8px;border-radius:8px;border:1px solid var(--lv-lp-border-strong);background:var(--lv-lp-card-bg);color:var(--lv-lp-text);font-size:12px;box-sizing:border-box;text-overflow:ellipsis;">
                <option value="">✨ 自动识别默认日记本</option>
                ${b.lifeLogNotebookId?`<option value="${M(b.lifeLogNotebookId)}" selected>已选: ${M(b.lifeLogNotebookId)}</option>`:""}
              </select>
            </div>
            <button type="button" class="lv-sheet-action-chip lv-mobile-open-full-cfg-btn" style="margin-top:6px;width:100%;min-height:44px;padding:6px 10px;font-size:11.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);border-radius:6px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:4px;">⚙️ 打开全功能分类设置中心 ➔</button>
          </div>
        `,P.querySelector(".lv-mobile-open-full-cfg-btn")?.addEventListener("click",()=>{fe(),Cn("workspace")});let f=(H="✓ 已保存")=>{let R=P.querySelector(".lv-mobile-pref-saved");R&&(R.textContent=H,R.style.color="#10b981",y.setTimeout(()=>{R.isConnected&&(R.textContent="双击悬浮球极速闪记",R.style.color="var(--lv-lp-text-sub,#64748b)")},1500))},T=P.querySelector(".lv-mobile-pref-nb-select");T&&Qe().then(H=>{if(!T.isConnected||!H.length)return;let R=b.lifeLogNotebookId||"";T.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+H.map(te=>`<option value="${M(te.id)}" ${te.id===R?"selected":""}>📔 ${M(te.name)}</option>`).join("")}).catch(()=>{}),P.querySelector(".lv-mobile-pref-mode")?.addEventListener("change",H=>{let R=H.target.value;on(R),f("✓ 入口已切换")}),P.querySelector(".lv-mobile-pref-cats")?.addEventListener("change",H=>{let R=H.target.value.split(/[,，]/).map(te=>te.trim()).filter(Boolean);R.length>0&&(Te({lifeLogCategories:R}),f("✓ 分类已保存"))}),T?.addEventListener("change",H=>{let R=H.target.value.trim();Te({lifeLogNotebookId:R||void 0,diaryNotebookId:R||void 0,quickNoteNotebookId:R||void 0}),f("✓ 日记本已保存")})};x.addEventListener("click",()=>{pe(8);let p=P.style.display!=="none";P.style.display=p?"none":"flex",x.setAttribute("aria-pressed",String(!p)),p||($.style.display="none",E.setAttribute("aria-pressed","false"),B())}),n.appendChild(P);let u=[];l.forEach(p=>{if(typeof p.badgeProvider=="function")try{let b=p.badgeProvider();b instanceof Promise?u.push({item:p,promise:b}):b&&typeof b=="string"?p.badge=b:p.badge=void 0}catch{}});let w=We(),S=!!w?.getItem(et)?.trim(),z=!!w?.getItem(tt)?.trim(),F=S?'<span style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;"></span>':"",ae=z?'<span style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;"></span>':"",le=m.createElement("div");le.className="lv-sheet-quick-grid",le.innerHTML=`
      <button type="button" class="lv-sheet-quick-card" data-action="quick-note" aria-label="一键记事">
        <span class="lv-sheet-quick-icon">⚡</span>
        <span class="lv-sheet-quick-text">一键记事${F}</span>
      </button>
      <button type="button" class="lv-sheet-quick-card" data-action="paste-clip" aria-label="剪贴入库">
        <span class="lv-sheet-quick-icon">📋</span>
        <span class="lv-sheet-quick-text">剪贴入库</span>
      </button>
      <button type="button" class="lv-sheet-quick-card" data-action="lifelog" aria-label="LifeLog 流">
        <span class="lv-sheet-quick-icon">📒</span>
        <span class="lv-sheet-quick-text">LifeLog${ae}</span>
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
    `,le.addEventListener("click",p=>{let f=p.target?.closest(".lv-sheet-quick-card");if(!f)return;let T=f.getAttribute("data-action");pe(10),T==="quick-note"?(fe(),Ye()):T==="paste-clip"?(f.setAttribute("data-busy","true"),Qt().finally(()=>{try{f.removeAttribute("data-busy")}catch{}fe()})):T==="lifelog"?(fe(),It()):T==="random-walk"?(f.setAttribute("data-busy","true"),Tt().finally(()=>{try{f.removeAttribute("data-busy")}catch{}fe()})):T==="diary-bottom"?(f.setAttribute("data-busy","true"),Ze().finally(()=>{try{f.removeAttribute("data-busy")}catch{}})):T==="task-mgr"?Wt():T==="new-task"?(f.setAttribute("data-busy","true"),Vt().finally(()=>{try{f.removeAttribute("data-busy")}catch{}fe()})):T==="daily-review"&&(f.setAttribute("data-busy","true"),fn().finally(()=>{try{f.removeAttribute("data-busy")}catch{}fe()}))}),n.appendChild(le);let J=m.createElement("div");J.className="lv-sheet-search-wrap";let O=m.createElement("input");O.type="text",O.className="lv-sheet-search b3-text-field",O.placeholder="🔍 搜索全家桶 (习惯 / 切片 / 资产 / 闪卡)…",O.setAttribute("aria-label","全生态穿透搜索");let ne=m.createElement("button");ne.type="button",ne.className="lv-sheet-search-clear",ne.setAttribute("aria-label","清空搜索"),ne.textContent="✕",ne.addEventListener("click",()=>{pe(6),O.value="",O.dispatchEvent(new Me("input")),O.focus({preventScroll:!0})}),J.appendChild(O),J.appendChild(ne),n.appendChild(J);let j=m.createElement("div");j.className="lv-sheet-results",n.appendChild(j);let oe=m.createElement("div");oe.className="lv-sheet-histrow",oe.style.display="none";let W=()=>{oe.textContent="";let p=Kn();if(!p.length||m.activeElement!==O){oe.style.display="none";return}oe.style.display="flex";let b=m.createElement("span");b.className="lv-sheet-histrow-label",b.textContent="最近搜索",oe.appendChild(b);for(let f of p.slice(0,5)){let T=m.createElement("button");T.type="button",T.className="lv-sheet-histrow-chip",T.textContent=f,T.addEventListener("click",()=>{pe(6),O.value=f,O.dispatchEvent(new Me("input")),O.focus({preventScroll:!0})}),oe.appendChild(T)}};O.addEventListener("focus",()=>{O.value.trim()||W()}),O.addEventListener("blur",()=>{y.setTimeout(()=>{m.activeElement!==O&&!O.value.trim()&&(oe.style.display="none")},180)}),n.appendChild(oe);let X=m.createElement("div");X.className="lv-sheet-today-ticker";let ue=0,ye=!1;X.addEventListener("pointerdown",()=>{ue+=1});let ke=()=>{ue>0&&(ue-=1),ue===0&&ye&&m.getElementById(Xe)&&(ye=!1,Le())};X.addEventListener("pointerup",ke),X.addEventListener("pointercancel",ke);let Le=()=>{if(ue>0){ye=!0;return}ye=!1,X.textContent="",rn(l).metrics.forEach(f=>{let T=f.status==="done",H=m.createElement("button");H.type="button",H.className=`lv-sheet-ticker-pill ${f.status}`,H.setAttribute("aria-label",`${f.name}：${f.label}`);let R=Ge(f.pluginId,f.color),te=T?"✓":f.count>0?String(f.count):f.status==="empty"?"–":"0";H.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${R};"></span><span>${M(f.shortName)}</span><span class="lv-sheet-ticker-val">${te}</span>`,H.addEventListener("click",()=>{pe(8);let G=l.find(ie=>ie.id===f.pluginId);if(G){Re(G.id),fe();try{G.onClick()}catch(ie){Ve("今日直达失败",ie)}}}),X.appendChild(H)});let b=new Set(["siyuan-checkin","siyuan-lv-cards","siyuan-home","siyuan-glean"]);for(let f of l){if(b.has(f.id))continue;let T=/(\d+)/.exec(f.badge??"");if(T&&Number(T[1])>0){let H=m.createElement("button");H.type="button",H.className="lv-sheet-ticker-pill pending",H.setAttribute("aria-label",`今日待办直达 ${f.fullName||f.name}`);let R=Ge(f.id,f.color);H.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${R};"></span><span>${M(f.name)}</span><span class="lv-sheet-ticker-val">${M(T[1]||"")}</span>`,H.addEventListener("click",()=>{pe(8),Re(f.id),fe();try{f.onClick()}catch(te){Ve("今日直达失败",te)}}),X.appendChild(H)}}};Le(),n.appendChild(X),u.forEach(({item:p,promise:b})=>{b.then(f=>{f&&typeof f=="string"?(p.badge=f,m.getElementById(Xe)&&(Le(),Be())):!f&&p.badge&&(p.badge=void 0,m.getElementById(Xe)&&(Le(),Be()))}).catch(()=>{})});let D=m.createElement("div");D.className="lv-sheet-eco-row";let V=[{label:"⚡ 打开雷切切片库",action:()=>{if(!Se().executeAction("siyuan-speed-switch","打开切片库")){let b=y.siyuanSpeedSwitch;b&&typeof b.showSwitcher=="function"&&b.showSwitcher(!0)}}},{label:"💾 全家桶联合备份",action:async()=>{N.capsule({source:"罗盘",message:"💾 正在打包联合备份…",duration:2e3,archive:!1});try{let p=await nn.exportFull(),b=JSON.stringify(p,null,2),f=p.failed?.length??0,T=Object.keys(p.plugins||{}).length;if(Fe()){let G=`/temp/xiaolv-backup-${ot()}.json`,K=(se=>{let xe=new TextEncoder().encode(se),Ae="",qe=32768;for(let ve=0;ve<xe.length;ve+=qe){let he=xe.subarray(ve,ve+qe),re="";for(let $e=0;$e<he.length;$e++)re+=String.fromCharCode(he[$e]);Ae+=re}return btoa(Ae)})(b);if(!K)throw new Error("base64 encode failed");if(typeof FormData<"u"&&typeof Blob<"u"&&typeof Ue=="function"){let se=new FormData;se.append("path",G),se.append("isDir","false"),se.append("file",new Blob([b],{type:"application/json;charset=utf-8"}),`xiaolv-backup-${ot()}.json`),await vt(se)}else{let se=await ge("/api/file/putFile",{path:G,file:K,isDir:!1});if(se.code!==0)throw new Error(se.msg||"putFile failed")}N.capsule({source:"罗盘",message:`💾 备份已写入工作空间 ${G}${f>0?`（${T} 项成功，${f} 项失败）`:""}`,duration:4500,level:f>0?"warn":"success",archive:!1});return}let H=new Blob([b],{type:"application/json;charset=utf-8"}),R=URL.createObjectURL(H),te=m.createElement("a");te.href=R,te.download=`xiaolv-ecosystem-backup-${ot()}.json`,m.body.appendChild(te),te.click(),te.remove(),Ee(()=>URL.revokeObjectURL(R),1e3),N.capsule({source:"罗盘",message:f>0?`已发起部分备份下载：${T} 项成功，${f} 项失败；详见备份清单`:"💾 联合备份下载已发起",duration:3200,level:f>0?"warn":"success"})}catch{N.capsule({source:"罗盘",message:"备份导出失败，请重试",duration:3e3,level:"error"})}}},{label:"♻️ 从备份恢复",action:async()=>{In()}},{label:"🧹 冲突排查与对账",action:async()=>{gt()}}];for(let p of V){let b=m.createElement("button");b.type="button",b.className="lv-sheet-eco-chip",b.textContent=p.label,b.title=p.label,b.addEventListener("click",()=>{pe(8);try{p.action()}catch(f){console.warn("[LvLaunchpad] eco action failed",f)}fe()}),D.appendChild(b)}let ee=0,c;O.addEventListener("input",()=>{let p=++ee,b=O.value.trim();if(c!==void 0){try{y.clearTimeout(c)}catch{}c=void 0}if(ne.classList.toggle("visible",!!b),j.textContent="",!b){W();return}oe.style.display="none";let f=m.createElement("div");f.className="lv-sheet-result-count",f.textContent="🔍 正在流式检索全生态…",j.appendChild(f),c=y.setTimeout(()=>{c=void 0,!(p!==ee||!m.getElementById(Xe))&&eo.searchStream(b,(T,H)=>{if(p!==ee||!m.getElementById(Xe))return;if(j.textContent="",/^(查重|对账|冲突|排重|dup|dedup)/i.test(b.trim())){let K=m.createElement("button");K.type="button",K.className="lv-sheet-result",K.style.border="1px solid var(--lv-lp-accent, #2563eb)",K.style.background="var(--lv-lp-accent-soft, rgba(37,99,235,0.08))",K.innerHTML=`
                        <span class="lv-sheet-result-badge" style="background:rgba(239,68,68,0.12);color:#ef4444;">🧹 治理</span>
                        <span class="lv-sheet-result-body">
                            <span class="lv-sheet-result-title" style="color:var(--lv-lp-accent,#2563eb);font-weight:700;">全思源文档查重与对账治理</span>
                            <span class="lv-sheet-result-snippet">同名文档 · 段落去重 · 同步冲突与日记排重</span>
                        </span>
                    `,K.onclick=()=>{fe(),gt()},j.appendChild(K)}if(T.length>0){let K=m.createElement("div");K.className="lv-sheet-result-count";let se=H.done?"":` · ${H.pending} 项检索中`;K.textContent=(T.length>12?`共 ${T.length} 条穿透结果 · 显示前 12 条`:`${T.length} 条穿透结果`)+se,j.appendChild(K)}let te=T.slice(0,12),G=new Map;for(let K of te){let se=K.source||K.badge||"小驴",xe=G.get(se);xe?xe.push(K):G.set(se,[K])}let ie={打卡:"🏃",管家:"🏠",拾遗:"🔖",雷切:"✂️",闪卡:"🎴",考试:"📝",人脉:"👥",常用:"🔤"};for(let[K,se]of G){let xe=ie[K]||"🔹",Ae=m.createElement("div");Ae.className="lv-sheet-result-group",Ae.textContent=`${xe} ${K} · ${se.length} 条`,j.appendChild(Ae);for(let qe of se){let ve=m.createElement("button");ve.type="button",ve.className="lv-sheet-result";let he=m.createElement("span");he.className="lv-sheet-result-badge",he.textContent=`${xe} ${K}`,ve.appendChild(he);let re=m.createElement("span");re.className="lv-sheet-result-body";let $e=m.createElement("span");if($e.className="lv-sheet-result-title",$e.textContent=qe.title,re.appendChild($e),qe.snippet){let me=m.createElement("span");me.className="lv-sheet-result-snippet",me.textContent=qe.snippet,re.appendChild(me)}ve.appendChild(re),ve.addEventListener("click",()=>{an(b),fe(),zt(),po(qe)}),j.appendChild(ve)}}if(!T.length){let K=m.createElement("div");K.className=H.done?"lv-sheet-empty":"lv-sheet-result-count",H.done?(K.innerHTML=`
                            <div style="margin-bottom:8px;">未找到与 “<strong>${M(b)}</strong>” 相关的条目</div>
                            <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
                                <button type="button" class="lv-sheet-action-chip lv-mobile-empty-note" style="padding:4px 10px;font-size:11px;">⚡ 一键记事</button>
                                <button type="button" class="lv-sheet-action-chip lv-mobile-empty-task" style="padding:4px 10px;font-size:11px;">✅ 新建待办</button>
                            </div>
                        `,K.querySelector(".lv-mobile-empty-note")?.addEventListener("click",()=>{fe(),Ye(b)}),K.querySelector(".lv-mobile-empty-task")?.addEventListener("click",()=>{fe(),Ye("- [ ] "+b)})):K.textContent=`🔍 正在流式检索全生态 (${H.pending} 项进行中)…`,j.appendChild(K)}}).catch(()=>{})},85)});let C=Un().map(p=>l.find(b=>b.id===p)).filter(p=>!!p);if(C.length>0){let p=m.createElement("div");p.className="lv-sheet-recent";let b=m.createElement("span");b.className="lv-sheet-recent-label",b.textContent="最近使用",p.appendChild(b);for(let f of C.slice(0,4)){let T=m.createElement("button");T.type="button",T.className="lv-sheet-recent-chip",T.setAttribute("data-recent-id",f.id),T.style.display="inline-flex",T.style.alignItems="center",T.style.gap="5px";let H=Ge(f.id,f.color);T.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${H};"></span><span>${M(f.name||f.fullName||f.id)}</span>`,T.addEventListener("click",()=>{pe(8),Re(f.id),fe(),zt();try{f.onClick()}catch(R){Ve("最近使用唤起失败",R)}}),p.appendChild(T)}n.appendChild(p)}let _=m.createElement("div");_.className=l.length>0&&l.length<=2?"lv-sheet-grid lv-sheet-grid--sparse":"lv-sheet-grid";for(let p of l){let b=$a(p);b&&_.appendChild(b)}if(!l.length){let p=m.createElement("div");if(p.className="lv-sheet-empty",i.length>0){let b=m.createElement("div");b.textContent=`已隐藏全部 ${i.length} 个已入驻插件`,p.appendChild(b);let f=m.createElement("button");f.type="button",f.className="lv-sheet-restore-hidden-btn",f.textContent="恢复显示全部隐藏插件",f.style.cssText="margin-top:8px;min-height:44px;padding:8px 16px;border-radius:999px;border:none;background:var(--b3-theme-primary,#2563eb);color:#fff;font-size:12.5px;font-weight:600;cursor:pointer;",f.addEventListener("click",()=>{jn(),fe(!0),ko()}),p.appendChild(f)}else p.textContent="尚未有插件入驻罗盘";_.appendChild(p)}if(l.length>0){let p=m.createElement("div");p.className="lv-sheet-subtitle",p.textContent=`${l.length} 个插件入驻 · 长按磁贴展开快捷行动`,n.appendChild(p)}n.appendChild(_),n.appendChild(D),e.addEventListener("keydown",p=>{let b=p,f=b.target;if(f&&(f.tagName==="INPUT"||f.tagName==="TEXTAREA"||f.isContentEditable===!0))return;let T=Number(b.key);if(!Number.isInteger(T)||T<1||T>9)return;let R=_.querySelectorAll(".lv-sheet-tile")[T-1];R&&(b.preventDefault(),R.click())});let k=m.createElement("div");k.className="lv-sheet-hint",k.textContent="点击磁贴直达 · 长按展开行动 · 下滑 / 返回键 / 点空白关闭",n.appendChild(k);let I=m.createElement("div");I.className="lv-sheet-community-bar",I.style.cssText="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:8px 16px 12px;margin-top:6px;border-top:1px dashed var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));font-size:11px;color:var(--b3-theme-on-surface);opacity:0.85;",I.innerHTML=`
        <div style="display:flex;align-items:center;gap:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span>💬 反馈群：<strong style="font-family:monospace;">${je}</strong></span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" class="lv-sheet-store-btn" style="min-height:44px;background:rgba(99, 102, 241, 0.15);color:var(--lv-lp-store-color,#4f46e5);border:1px solid rgba(99, 102, 241, 0.35);border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:600;cursor:pointer;">📦 块助手</button>
            <button type="button" class="lv-sheet-sponsor-btn" style="min-height:44px;background:rgba(234, 179, 8, 0.15);color:var(--lv-lp-sponsor-color,#b45309);border:1px solid rgba(234, 179, 8, 0.35);border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:600;cursor:pointer;">⚡ 投喂 Token</button>
            <button type="button" class="lv-sheet-join-qq-btn" style="min-height:44px;background:var(--b3-theme-primary);color:#fff;border:none;border-radius:999px;padding:6px 14px;font-size:11.5px;font-weight:600;cursor:pointer;">🚀 加群</button>
        </div>
    `,I.querySelector(".lv-sheet-store-btn")?.addEventListener("click",p=>{p.stopPropagation(),fe(),He.openStoreDialog()}),I.querySelector(".lv-sheet-sponsor-btn")?.addEventListener("click",p=>{p.stopPropagation(),An()}),I.querySelector(".lv-sheet-join-qq-btn")?.addEventListener("click",p=>{p.stopPropagation(),Hn()}),n.appendChild(I),mt(e,p=>{let b=Y.now(),f=p.clientX||0,T=p.clientY||0;if(b-L.getLastMobileTopbarTap().ts<360&&Math.hypot(f-L.getLastMobileTopbarTap().x,T-L.getLastMobileTopbarTap().y)<36){L.setLastMobileTopbarTap({ts:0,x:0,y:0}),pe(14),fe(!0),It();return}fe()});let Z=0,Q=!1,g=()=>{if(Q){Q=!1;try{n.classList.remove("lv-sheet-dragging"),n.style.transform="",n.style.animation=""}catch{}}};n.addEventListener("touchstart",p=>{Z=p.touches[0]?.clientY??0},{passive:!0}),n.addEventListener("touchmove",p=>{let f=(p.touches[0]?.clientY??0)-Z;if(!Q)if(f>24&&n.scrollTop<=2){Q=!0,n.classList.add("lv-sheet-dragging");try{n.style.animation="none"}catch{}}else return;let T=Math.max(0,f)*.5;try{n.style.transform=`translateY(${T.toFixed(1)}px)`}catch{}},{passive:!0}),n.addEventListener("touchend",p=>{let b=(p.changedTouches[0]?.clientY??0)-Z,f=Q;g(),b>60?fe():f&&pe(6)},{passive:!0}),n.addEventListener("touchcancel",g,{passive:!0});try{ze.push({id:"lv-launchpad-mobile-sheet",type:"drawer",layer:"sheet",dismiss:()=>(fe(),!0)})}catch{}try{let p=typeof y<"u"&&y.siyuan?.zIndex;e.style.zIndex=String(typeof p=="number"?Math.max(1080,p+30):1080)}catch{}if(m.body.appendChild(e),Jo(),typeof y<"u"&&y.visualViewport){let p=()=>{let b=y.visualViewport;if(!b||!e.isConnected)return;let f=Math.max(0,y.innerHeight-(b.offsetTop+b.height));f>100?(e.style.top="auto",e.style.bottom=`${f}px`,e.style.height=`${b.height}px`):(e.style.top="",e.style.bottom="",e.style.height="")};y.visualViewport.addEventListener("resize",p),y.visualViewport.addEventListener("scroll",p,{passive:!0}),bt().sheetViewportCleanup=()=>{y.visualViewport?.removeEventListener("resize",p),y.visualViewport?.removeEventListener("scroll",p),bt().sheetViewportCleanup=void 0}}if(e.addEventListener("keydown",p=>{let b=p;if(b.key!=="Tab")return;let f=Array.from(e.querySelectorAll("button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])")).filter(R=>!R.hasAttribute("disabled")&&R.offsetParent!==null);if(f.length===0)return;let T=f[0],H=f[f.length-1];!T||!H||(b.shiftKey&&m.activeElement===T?(b.preventDefault(),H.focus({preventScroll:!0})):!b.shiftKey&&m.activeElement===H&&(b.preventDefault(),T.focus({preventScroll:!0})))}),!Fe())try{O.focus({preventScroll:!0})}catch{}ea(),pe(8)}function Eo(t){try{let e=y,n=[e?.siyuan?.ws?.app?.plugins,e?.siyuan?.plugins,e?.app?.plugins];for(let a of n)if(Array.isArray(a)){let i=a.find(l=>l?.name===t);if(i)return i}}catch{}return null}function So(){if(!(typeof m>"u")){try{let t=m.querySelector("#barSetting");if(t){t.click(),y.setTimeout(()=>{try{let e=m.querySelector('.config__tab-item[data-name="bazaar"], .config__tabs .config__tab-item[data-name="bazaar"]');e&&e.click()}catch{}},260);return}}catch{}try{let t=m.createElement("a");t.href="siyuan://settings/bazaar",t.style.display="none",m.body.appendChild(t),t.click(),t.remove()}catch{}}}let qt=-1;function Wt(){be(),fe();let t=[()=>typeof globalThis.__taskHorizonOpenManagerFromTopbarEntry=="function"?globalThis.__taskHorizonOpenManagerFromTopbarEntry()!==!1:!1,()=>{let n=globalThis.__taskHorizonPluginInstance||Eo("siyuan-plugin-task-horizon");return n&&typeof n.openTaskManager=="function"?n.openTaskManager()!==!1:!1},()=>{let n=m.querySelector('[data-task-horizon-window-topbar="1"], [aria-label*="任务管理器"], [title*="任务管理器"], [id*="siyuan-plugin-task-horizon_task-manager"]');return n?(n.click(),!0):!1},()=>{let n=y.TaskHorizon||y.taskHorizon||y.siyuanTaskHorizon;return n&&typeof n.openView=="function"?(n.openView("calendar"),!0):!1}],e=qt>=0&&qt<t.length?[qt,...t.map((n,a)=>a).filter(n=>n!==qt)]:t.map((n,a)=>a);for(let n of e){let a=t[n];if(a)try{if(a()){qt=n;return}}catch{}}try{if(Se().executeAction("siyuan-checkin","查看今日待办")){N.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开今日待办",duration:2200,archive:!1});return}if(Se().executeAction("siyuan-home","打开管家面板")){N.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开小驴管家",duration:2200,archive:!1});return}}catch{}N.capsule({source:"罗盘",message:"请在集市启用「任务管理器 (Task Horizon)」插件",duration:3200,archive:!1,action:{label:"打开集市",onClick:So}})}let wn=!1,$t=-1;async function Vt(){if(wn)return;wn=!0,be(),fe();let t=[async()=>{let e=globalThis;return typeof e.tmQuickAddOpen=="function"?(await e.tmQuickAddOpen(),!0):typeof e.tmAdd=="function"?(await e.tmAdd(),!0):!1},async()=>{let e=globalThis.__taskHorizonPluginInstance||Eo("siyuan-plugin-task-horizon");return e&&typeof e.openQuickAddTaskWindow=="function"?await e.openQuickAddTaskWindow()!==!1:!1},async()=>{let e=m.querySelector(".tm-topbar-add-btn, .tm-quick-add-btn, [data-action='quick-add'], [onclick*='tmAdd'], [onclick*='tmQuickAddOpen'], [data-tm-floating-tooltip-label='新建任务'], [aria-label*='新建任务'], [title*='新建任务']");return e?(e.click(),!0):!1}];try{let e=$t>=0&&$t<t.length?[$t,...t.map((n,a)=>a).filter(n=>n!==$t)]:t.map((n,a)=>a);for(let n of e){let a=t[n];if(a)try{if(await a()){$t=n;return}}catch{}}try{if(Se().executeAction("siyuan-checkin","快速记事")){N.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开快速记事",duration:2200,archive:!1});return}}catch{}N.capsule({source:"罗盘",message:"未检测到任务管理器",duration:3200,archive:!1,action:{label:"记一条待办",onClick:()=>Ye("- [ ] ")}})}finally{wn=!1}}let kn=!1;async function Ln(){if(!kn){kn=!0,be(!0),fe(),N.capsule({source:"罗盘",message:"🔄 正在重载思源界面…",duration:1500,archive:!1}),await new Promise(t=>Ee(t,60));try{let t=await ge("/api/ui/reloadUI",{});if(t&&t.code===0)return;N.capsule({source:"罗盘",message:"内核重载接口异常，已降级为浏览器刷新",duration:2e3,level:"warn",archive:!1})}catch{}finally{kn=!1}try{typeof y<"u"&&y.location&&typeof y.location.reload=="function"&&y.location.reload()}catch{}}}let Yt=[],En=!1;async function Tt(){if(En)return;En=!0,be(),fe();let t=yt()?.id||"",e=new Set(Yt);t&&e.add(t);let n=i=>{let l=i.filter(x=>x&&x.id);if(!l.length)return null;let s=l.filter(x=>!e.has(String(x.id))),r=s.length>0?s:l,o=r[Math.floor(Math.random()*r.length)]||r[0],v=o.content||o.hpath||"未命名笔记",d=String(v).split("/").pop()||"笔记",E=String(o.hpath||"").split("/").filter(Boolean),h=E.length>1?E.slice(0,-1).join("/"):void 0;return{id:String(o.id),title:d,folder:h}},a=async(i,l,s="漫步",r,o="")=>{if(!await Ke(i))return!1;Yt.push(i),Yt.length>12&&Yt.shift();let d=r?` · ${r.slice(0,18)}`:"";N.capsule({source:s,message:`🎲 ${o}《${l.slice(0,18)}》${d}`,duration:3800,archive:!1,action:{label:"换一篇",onClick:()=>{Tt()}}});try{st().record({category:"note",source:"罗盘",title:`漫步至《${l.slice(0,20)}》`,linkBlockId:i})}catch{}return!0};try{try{let x=await ge("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' AND length(trim(content)) > 0 AND updated > strftime('%Y%m%d%H%M%S','now','-90 days') AND hpath NOT LIKE '%/templates%' AND hpath NOT LIKE '%/模板%' ORDER BY random() LIMIT 12"}),q=Array.isArray(x?.data)?n(x.data):null;if(q&&await a(q.id,q.title,"漫步",q.folder,"近期 · "))return}catch{}let l=await ge("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' AND length(trim(content)) > 0 AND hpath NOT LIKE '%/templates%' AND hpath NOT LIKE '%/模板%' ORDER BY random() LIMIT 12"}),s=Array.isArray(l?.data)?n(l.data):null;if(s&&await a(s.id,s.title,"漫步",s.folder))return;let o=await ge("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' ORDER BY random() LIMIT 12"}),v=Array.isArray(o?.data)?n(o.data):null;if(v&&await a(v.id,v.title,"漫步",v.folder))return;let d=typeof y<"u"?y.siyuanContacts:null;if(d&&typeof d.searchPeople=="function")try{let h=await d.searchPeople("");if(Array.isArray(h)&&h.length>0){let x=h.filter(A=>A?.docId),q=x.filter(A=>!e.has(String(A.docId))),$=q.length>0?q:x;if($.length>0){let A=$[Math.floor(Math.random()*$.length)],P=A.name?`人脉·${A.name}`:"人脉档案";if(await a(String(A.docId),P,"人脉漫步"))return}}}catch{}let E=await ge("/api/filetree/searchDocs",{k:""});if(Array.isArray(E?.data)&&E.data.length>0){let h=E.data.filter(q=>q?.path&&!/\/(templates|模板)\//i.test(String(q.hPath||q.path))).map(q=>({id:String(q.path).replace(/^.*\//,"").replace(/\.sy$/i,""),content:String(q.hPath||q.path).split("/").pop()||"笔记",hpath:q.hPath})),x=n(h);if(x&&await a(x.id,x.title,"漫步",x.folder))return}N.capsule({source:"漫步",message:"当前知识库与人脉库暂无可漫游的文档",duration:2400,level:"warn",archive:!1})}catch(i){console.warn("[LvLaunchpad] 随机漫步查询失败:",i),N.capsule({source:"漫步",message:"随机漫步查询异常，请稍后重试",duration:2400,level:"warn",archive:!1})}finally{En=!1}}let Sn=!1,qn="",$n=0;function Tn(t,e){let n=t.split(/\r?\n/).map(a=>a.trim()).filter(Boolean);if(n.length>1&&n.every(a=>/^https?:\/\/\S+$/i.test(a)))return n.map(a=>`- **${e}** 🔗 [${a}](${a})`).join(`
`);if(/^https?:\/\/\S+$/i.test(t))return`- **${e}** 🔗 [${t}](${t})`;if(t.includes(`
`)){let a=t.split(/\r?\n/);return`- **${e}** 📋 剪贴速记：
`+a.map(i=>`  ${i.trim()?"> "+i:">"}`).join(`
`)}return`- **${e}** 📋 ${t}`}async function Ta(){try{let e=(typeof y<"u"?y.require?.("electron"):null)?.clipboard?.readImage?.();if(!e||typeof e.isEmpty=="function"&&e.isEmpty())return null;let n=typeof e.toPNG=="function"?e.toPNG():null,a=globalThis.Buffer;if(!n||!a?.from)return null;let i=String(a.from(n).toString("base64")||"");if(!i)return null;let l=new Y,r=`lv-clip-${`${l.getFullYear()}${String(l.getMonth()+1).padStart(2,"0")}${String(l.getDate()).padStart(2,"0")}-${String(l.getHours()).padStart(2,"0")}${String(l.getMinutes()).padStart(2,"0")}${String(l.getSeconds()).padStart(2,"0")}`}.png`;return(await ge("/api/file/putFile",{path:`/assets/${r}`,file:i,isDir:!1})).code!==0?null:`![剪贴图片](assets/${r})`}catch{return null}}async function qo(t,e,n){try{if(typeof m>"u")return null;let a=await new Promise(($,A)=>{let P=new FileReader;P.onload=()=>$(String(P.result||"")),P.onerror=()=>A(new Error("read failed")),P.readAsDataURL(t)});if(!a)return null;let i=await new Promise($=>{let A=new Image;A.onload=()=>$(A),A.onerror=()=>$(null),A.src=a});if(!i||!(i.naturalWidth>0))return null;let s=Math.min(1,1600/Math.max(i.naturalWidth,i.naturalHeight)),r=Math.max(1,Math.round(i.naturalWidth*s)),o=Math.max(1,Math.round(i.naturalHeight*s)),v=m.createElement("canvas");v.width=r,v.height=o;let d=v.getContext("2d");if(!d)return null;d.fillStyle="#ffffff",d.fillRect(0,0,r,o),d.drawImage(i,0,0,r,o);let E=v.toDataURL("image/jpeg",.85),h=E.slice(E.indexOf(",")+1);if(!h)return null;let x=`lv-lifelog-${e}-${String(n).padStart(2,"0")}.jpg`;return(await ge("/api/file/putFile",{path:`/assets/${x}`,file:h,isDir:!1})).code!==0?null:{path:`assets/${x}`,thumb:E}}catch{return null}}function In(){ut({icon:"♻️",title:"联合备份 · 恢复",badgeHtml:'<span class="lv-qw-badge">将覆盖当前各插件数据</span>',bodyHtml:'<div class="lv-restore-warn">⚠️ 恢复会用备份包中的数据<strong>覆盖</strong>各插件当前数据，请确认已了解影响。</div><div class="lv-restore-pick"><button type="button" class="lv-qw-tag-chip lv-restore-pick-btn">📂 选择备份文件 (.json)</button><input type="file" class="lv-restore-input" accept=".json,application/json,text/plain,application/octet-stream" style="display:none;" /></div><div class="lv-restore-summary" style="display:none;"></div>',primaryLabel:"确认恢复并覆盖",onSave:async(l,s)=>{let o=(typeof m<"u"?m.querySelector("#lv-quick-workspace-mask .lv-restore-input"):null)?.files?.[0];if(!o){N.capsule({source:"联合备份",message:"请先选择备份文件（.json）",duration:2200,level:"warn",archive:!1});return}let v=l?.textContent||"确认恢复并覆盖";l&&(l.textContent="恢复中…");try{let d=await o.text(),E=JSON.parse(d),h=await nn.restoreFull(E);s();let x=h.success.length,q=h.failed||[];N.capsule({source:"联合备份",message:q.length>0?`♻️ 恢复完成：${x} 个插件成功，${q.length} 项失败（${q.slice(0,3).join("、")}${q.length>3?"…":""}）`:`♻️ 恢复完成：${x} 个插件数据已回灌`,duration:4200,level:q.length>0?"warn":"success",archive:!1})}catch{l&&(l.textContent=v),N.capsule({source:"联合备份",message:"恢复失败：文件解析或写入异常，请确认是本生态导出的备份包",duration:3200,level:"error",archive:!1})}}});let t=typeof m<"u"?m.getElementById("lv-quick-workspace-mask"):null,e=t?.querySelector(".lv-restore-pick-btn"),n=t?.querySelector(".lv-restore-input"),a=t?.querySelector(".lv-restore-summary"),i=t?.querySelector(".lv-qw-btn-primary");i&&(i.disabled=!0),e?.addEventListener("click",()=>{pe(6),n?.click()}),n?.addEventListener("change",()=>{let l=n.files?.[0];!l||!a||l.text().then(s=>{let r=JSON.parse(s),o=Object.keys(r?.plugins||{}),v=Array.isArray(r?.failed)?r.failed.length:0,d=String(r?.exportedAt||"").replace("T"," ").slice(0,19);a.style.display="flex",a.innerHTML=`📦 ${M(String(r?.ecosystem||"?"))} 备份 · 导出于 ${M(d||"未知时间")} · 含 <strong>${o.length}</strong> 个插件数据${v>0?` · 导出时 ${v} 项失败`:""}${o.length?`<br><span style="opacity:.75;">${M(o.slice(0,6).join(" · "))}${o.length>6?" …":""}</span>`:""}`,i&&(i.disabled=!1)}).catch(()=>{a.style.display="flex",a.textContent="⚠️ 无法解析该文件：不是合法的小驴灾备包（.json）",i&&(i.disabled=!0)})})}function Ia(t,e){return typeof m>"u"?Promise.resolve(!1):new Promise(n=>{let a=!1,i=`lv-confirm-${Y.now()}-${Math.random().toString(36).slice(2,6)}`,l=m.createElement("div");l.className="b3-dialog__container lv-dialog",l.style.zIndex="100001",l.innerHTML=`
            <div class="b3-dialog" style="max-width: 420px; width: 90vw;">
                <div class="b3-dialog__header">
                    <div class="b3-dialog__title">${M(t)}</div>
                    <button class="b3-dialog__close" type="button" aria-label="关闭"><svg><use xlink:href="#iconClose"></use></svg></button>
                </div>
                <div class="b3-dialog__content" style="padding: 16px 20px; line-height: 1.6; font-size: 13px; color: var(--b3-theme-on-surface); white-space: pre-wrap;">${M(e)}</div>
                <div class="b3-dialog__action">
                    <button class="b3-button b3-button--cancel" type="button">取消</button>
                    <button class="b3-button b3-button--text" type="button">确认</button>
                </div>
            </div>
        `;let s=null,r=v=>{if(!a){a=!0;try{s?.()}catch{}s=null,m.removeEventListener("keydown",o,!0),l.remove(),n(v)}},o=v=>{v.isComposing||v.keyCode===229||(v.key==="Escape"?(v.preventDefault(),v.stopPropagation(),r(!1)):v.key==="Enter"&&(v.preventDefault(),r(!0)))};s=ze.push({id:i,type:"dialog",layer:"modal",dismiss:()=>(r(!1),!0)}),m.addEventListener("keydown",o,!0),l.querySelector(".b3-dialog__close")?.addEventListener("click",()=>r(!1)),l.querySelector(".b3-button--cancel")?.addEventListener("click",()=>r(!1)),l.querySelector(".b3-button--text")?.addEventListener("click",()=>r(!0)),mt(l,()=>r(!1)),m.body.appendChild(l)})}function Ma(t,e,n=""){return typeof m>"u"?Promise.resolve(null):new Promise(a=>{let i=!1,l=`lv-prompt-${Y.now()}-${Math.random().toString(36).slice(2,6)}`,s=m.createElement("div");s.className="b3-dialog__container lv-dialog",s.style.zIndex="100001",s.innerHTML=`
            <div class="b3-dialog" style="max-width: 440px; width: 90vw;">
                <div class="b3-dialog__header">
                    <div class="b3-dialog__title">${M(t)}</div>
                    <button class="b3-dialog__close" type="button" aria-label="关闭"><svg><use xlink:href="#iconClose"></use></svg></button>
                </div>
                <div class="b3-dialog__content" style="padding: 16px 20px; line-height: 1.5; font-size: 12.5px; color: var(--b3-theme-on-surface);">
                    <div style="margin-bottom: 8px;">${M(e)}</div>
                    <input type="text" class="b3-text-field fn__block" value="${M(n)}" style="width: 100%; box-sizing: border-box; padding: 6px 10px; font-size: 13px;" />
                </div>
                <div class="b3-dialog__action">
                    <button class="b3-button b3-button--cancel" type="button">取消</button>
                    <button class="b3-button b3-button--text" type="button">确定</button>
                </div>
            </div>
        `;let r=s.querySelector("input"),o=null,v=E=>{if(!i){i=!0;try{o?.()}catch{}o=null,m.removeEventListener("keydown",d,!0),s.remove(),a(E)}},d=E=>{E.isComposing||E.keyCode===229||(E.key==="Escape"?(E.preventDefault(),E.stopPropagation(),v(null)):E.key==="Enter"&&(E.preventDefault(),v(r?.value.trim()??null)))};o=ze.push({id:l,type:"dialog",layer:"modal",dismiss:()=>(v(null),!0)}),m.addEventListener("keydown",d,!0),s.querySelector(".b3-dialog__close")?.addEventListener("click",()=>v(null)),s.querySelector(".b3-button--cancel")?.addEventListener("click",()=>v(null)),s.querySelector(".b3-button--text")?.addEventListener("click",()=>v(r?.value.trim()??null)),mt(s,()=>v(null)),m.body.appendChild(s),Ee(()=>{r?.focus(),r?.select()},50)})}function Mn(t,e,n){let a=!!n?.manual,i=Oe(),l=yt(),s=We(),r=s?.getItem(jt),o=r==="current"&&l?"current":r==="custom"&&i.quickNoteDocumentId?.trim()?"custom":"daily",v=()=>o==="current"&&l?`目标: ${l.title.slice(0,14)} ↻`:o==="custom"?"目标: 指定文档 ↻":"目标: 今日日记 ↻",d=()=>`入库格式：时间戳 + 引用块，追加至${o==="daily"?"今日日记":o==="current"&&l?`《${l.title.slice(0,14)}》`:"指定文档"}`;ut({icon:"📋",title:a?"剪贴入库 · 手动粘贴":"剪贴入库 · 长内容预览",badgeHtml:`${a?"":`${t.length} 字 · `}<button type="button" class="lv-qw-badge lv-qw-badge-btn lv-qw-clip-target-btn" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${M(v())}</button>`,bodyHtml:`<textarea class="lv-qw-textarea b3-text-field" placeholder="${a?Fe()?"当前环境无法自动读取剪贴板，请长按屏幕粘贴内容到这里...":"当前环境无法自动读取剪贴板，请长按 / Ctrl+V 粘贴内容到这里...":"确认或编辑剪贴内容后入库..."}" rows="8"></textarea><div class="lv-qw-preview-tag lv-qw-clip-hint" style="margin-top:6px;">${M(d())}</div>`,primaryLabel:"保存入库",showCharCount:!0,onSave:async(h,x)=>{let $=((typeof m<"u"?m.querySelector("#lv-quick-workspace-mask textarea"):null)?.value||"").trim();if(!$){N.capsule({source:"剪贴板",message:"内容为空，已取消入库",duration:1800,archive:!1});return}let A=h?.textContent||"保存入库";h&&(h.textContent="入库中…");try{let P=o==="current"&&l?l.id:o==="custom"&&i.quickNoteDocumentId?i.quickNoteDocumentId.trim():"",B;if(P){let u=await ge("/api/block/appendBlock",{data:`${Tn($,e)}
`,dataType:"markdown",parentID:P}),w=bn(u.data);B={ok:u.code===0,msg:u.msg,docId:w.docId||P,blockId:w.blockId}}else B=await nt(Tn($,e));if(B.ok){qn=t,$n=Y.now(),x();let u=$.replace(/[\r\n\t]+/g," ").slice(0,22),w=B.blockId||B.docId,S=o==="daily"?"日记":o==="current"&&l?`《${l.title.slice(0,14)}》`:"指定文档";N.capsule({source:"剪贴板",message:`📋 已存入${S}: ${u}${$.length>22?"…":""}`,duration:3200,level:"success",archive:!1,action:{label:"定位",onClick:()=>{w?Ke(w):Ze()}}});try{st().record({category:"clip",source:"罗盘",title:`剪贴入库: ${u}`,detail:$.slice(0,120),linkBlockId:w})}catch{}}else h&&(h.textContent="重试保存"),N.capsule({source:"剪贴板",message:`记录失败: ${B.msg||"无法写入今日日记"}`,duration:3e3,level:"error"})}catch{h&&(h.textContent=A),N.capsule({source:"剪贴板",message:"入库异常，请稍后重试",duration:2800,level:"warn"})}}});let E=typeof m<"u"?m.getElementById("lv-quick-workspace-mask"):null;E?.querySelector(".lv-qw-clip-target-btn")?.addEventListener("click",()=>{pe(6),o==="daily"?o=l?"current":i.quickNoteDocumentId?.trim()?"custom":"daily":o==="current"?o=i.quickNoteDocumentId?.trim()?"custom":"daily":o="daily";try{s?.setItem(jt,o)}catch{}let h=E?.querySelector(".lv-qw-clip-target-btn");h&&(h.textContent=v());let x=E?.querySelector(".lv-qw-clip-hint");x&&(x.textContent=d())}),!a&&t&&y.setTimeout(()=>{try{let h=m.querySelector("#lv-quick-workspace-mask textarea");h&&(h.value=t,h.dispatchEvent(new Me("input")))}catch{}},70)}async function Qt(){if(!Sn){Sn=!0,be(),fe();try{let t="",e=!1;try{typeof _e<"u"&&_e.clipboard&&typeof _e.clipboard.readText=="function"&&(t=await _e.clipboard.readText())}catch{e=!0}let n=typeof y<"u"?y.require?.("electron"):null;if(!t&&n?.clipboard?.readText)try{t=n.clipboard.readText()}catch{}t=t?t.trim():"";let a=new Y,i=`${String(a.getHours()).padStart(2,"0")}:${String(a.getMinutes()).padStart(2,"0")}`;if(!t){let r=await Ta();if(r){let o=await nt(`- **${i}** 🖼️ ${r}`);if(o.ok){let v=o.blockId||o.docId;N.capsule({source:"剪贴板",message:"🖼️ 剪贴板图片已存入 assets 并写入日记",duration:3200,level:"success",archive:!1,action:{label:"看日记",onClick:()=>{v?Ke(v):Ze()}}});try{st().record({category:"clip",source:"罗盘",title:"剪贴图片入库",linkBlockId:v})}catch{}return}N.capsule({source:"剪贴板",message:"图片已存入 assets，但写入日记失败，请手动插入",duration:3e3,level:"warn",archive:!1});return}try{if(n?.clipboard?.readImage&&!n.clipboard.readImage().isEmpty?.()){N.capsule({source:"剪贴板",message:"🖼️ 检测到剪贴板图片，但当前环境不支持自动存图",duration:2400,level:"warn",archive:!1});return}}catch{}if(e){Mn("",i,{manual:!0});return}N.capsule({source:"剪贴板",message:"📋 剪贴板为空或未授权读取",duration:2200,level:"warn",archive:!1});return}let l=Y.now();if(t===qn&&l-$n<5e3){N.capsule({source:"剪贴板",message:"📋 刚刚已存入相同剪贴内容，避免重复写入",duration:1800,archive:!1});return}if(t.length>300){Mn(t,i);return}let s=await nt(Tn(t,i));if(s.ok){qn=t,$n=l;let r=t.replace(/[\r\n\t]+/g," ").slice(0,22),o=s.blockId||s.docId;N.capsule({source:"剪贴板",message:`📋 已存入日记: ${r}${t.length>22?"…":""}`,duration:3200,level:"success",archive:!1,action:{label:"看日记",onClick:()=>{o?Ke(o):Ze()}}});try{st().record({category:"clip",source:"罗盘",title:`剪贴入库: ${r}`,detail:t.slice(0,120),linkBlockId:o})}catch{}}else N.capsule({source:"剪贴板",message:`记录失败: ${s.msg||"无法写入今日日记"}`,duration:3e3,level:"error"})}finally{Sn=!1}}}function ut(t){if(typeof m>"u")return null;be(),fe();try{m.getElementById("lv-quick-workspace-mask")?.remove()}catch{}sn();let e=m.createElement("div");e.id="lv-quick-workspace-mask",e.className="lv-qw-mask",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true");let n=t.secondaryLabel?`<button type="button" class="lv-qw-btn lv-qw-btn-secondary" title="Ctrl+Shift+Enter">${M(t.secondaryLabel)}</button>`:"",a=t.showCharCount?'<span class="lv-qw-char-count">0 字</span>':"";e.innerHTML=`<div class="lv-qw-card"><div class="lv-qw-head"><div class="lv-qw-title-wrap"><span class="lv-qw-icon">${t.icon}</span><span class="lv-qw-title">${M(t.title)}</span>${t.badgeHtml}</div><button type="button" class="lv-qw-close" aria-label="关闭">✕</button></div><div class="lv-qw-body">${t.bodyHtml}</div><div class="lv-qw-foot"><div class="lv-qw-tip-wrap"><span class="lv-qw-tip">${t.secondaryLabel?Fe()?`点「${M(t.secondaryLabel)}」可连续记录`:"Ctrl+Enter/S 保存 · Ctrl+Shift+Enter 续记 · Esc":Fe()?"点「保存」入库 · 点 ✕ 关闭":"Ctrl+Enter/S 保存 · Esc 取消"}</span>${a}</div><div class="lv-qw-actions"><button type="button" class="lv-qw-btn lv-qw-btn-cancel">取消</button>${n}<button type="button" class="lv-qw-btn lv-qw-btn-primary">${M(t.primaryLabel)}</button></div></div></div>`;let i=!1,l,s=()=>{try{t.onBeforeClose?.()}catch{}if(l){try{l()}catch{}l=void 0}try{ze.pop("lv-quick-workspace-modal")}catch{}try{e.remove()}catch{}try{m.querySelectorAll(".lv-qw-lightbox").forEach($=>$.remove())}catch{}y.removeEventListener("keydown",d,!0)};try{ze.push({id:"lv-quick-workspace-modal",type:"dialog",layer:"modal",dismiss:()=>{let $=typeof m<"u"?m.querySelector(".lv-qw-lightbox"):null;if($){try{$.remove()}catch{}return"keep"}return s(),!0}})}catch{}let r=e.querySelector(".lv-qw-btn-primary"),o=e.querySelector(".lv-qw-btn-secondary"),v=async $=>{if(!i){i=!0,r&&(r.disabled=!0),o&&(o.disabled=!0);try{await t.onSave($?o:r,s,$)}finally{i=!1,e.isConnected&&(r&&(r.disabled=!1),o&&(o.disabled=!1))}}};e.querySelector(".lv-qw-close")?.addEventListener("click",s),e.querySelector(".lv-qw-btn-cancel")?.addEventListener("click",s),r?.addEventListener("click",()=>{v(!1)}),o?.addEventListener("click",()=>{v(!0)}),mt(e,s);let d=$=>{if(!($.isComposing||$.keyCode===229)){if($.key==="Escape"){if($.defaultPrevented)return;let A=ze?.top?.();if(A&&A.id!=="lv-quick-workspace-modal")return;let P=m.querySelector(".lv-qw-lightbox");if(P){$.preventDefault(),$.stopPropagation();try{P.remove()}catch{}return}if(e.querySelector(".lv-qw-add-cat-row"))return;$.preventDefault(),$.stopPropagation(),s()}else if(($.ctrlKey||$.metaKey)&&($.key==="Enter"||$.key==="s"||$.key==="S")){if($.isComposing||$.keyCode===229)return;$.preventDefault(),$.stopPropagation(),v(!!($.shiftKey&&t.secondaryLabel))}}};if(y.addEventListener("keydown",d,!0),m.body.appendChild(e),typeof y<"u"&&y.visualViewport){let $=()=>{let A=y.visualViewport;if(!A||!e.isConnected)return;let P=Math.max(0,y.innerHeight-(A.offsetTop+A.height));e.style.paddingBottom=P>80?`${P+12}px`:""};y.visualViewport.addEventListener("resize",$),l=()=>y.visualViewport?.removeEventListener("resize",$)}let E=e.querySelector("textarea"),h=e.querySelector(".lv-qw-char-count"),x=()=>{h&&E&&(h.textContent=`${E.value.length} 字`)},q=()=>{if(E)try{E.style.height="auto";let $=280;E.style.overflowY=E.scrollHeight>$?"auto":"hidden",E.style.height=`${Math.min(E.scrollHeight,$)}px`}catch{}};return E?.addEventListener("input",()=>{x(),q()}),y.setTimeout(()=>{E&&(E.focus(),x(),q())},60),e}async function vt(t){let e=await Ue("/api/file/putFile",{method:"POST",body:t}),n=await e.json().catch(()=>null);if(!e.ok||!n||n.code!==0)throw new Error(`putFile failed (HTTP ${e.status}${n&&n.code!==0?`, code ${n.code}`:""})`)}function Ye(t=""){let e=Oe(),n=yt(),a=We(),i=a?.getItem(jt),l=i==="current"&&n?"current":i==="custom"&&e.quickNoteDocumentId?.trim()||e.quickNoteDocumentId?.trim()&&i!=="daily"?"custom":"daily",s=e.quickNoteNotebookId||e.lifeLogNotebookId||"",r=e.quickNoteDocumentId?.trim()||"",o=e.quickNoteDocumentTitle?.trim()||"",v=()=>l==="current"&&n?`目标: ${n.title.slice(0,12)} ↻`:l==="custom"?`目标: ${(o||"指定文档").slice(0,12)} ↻`:"目标: 今日日记 ↻",d=null,E=0,h=null,x=!1,q=()=>{if(h!==null){try{Ce(h)}catch{}h=null}x=!1},$=()=>{if(h!==null){try{Ce(h)}catch{}h=null}if(!(!x||!d)){x=!1;try{d.value?(a?.setItem(et,d.value),a?.setItem(wt,String(Y.now()))):(a?.removeItem(et),a?.removeItem(wt))}catch{}}},A=()=>{if(x=!0,h!==null)try{Ce(h)}catch{}let D=typeof y<"u"&&typeof y.setTimeout=="function"?y.setTimeout:Ee;h=Number(D(()=>{h=null,$()},300))},P=()=>so(Lt(dn())),B=P(),u=n?'<button type="button" class="lv-qw-tag-chip" data-insert="doclink" title="插入当前文档双链">📎 当前文档</button>':"",w=[],S=e.quickNoteAttachMode==="local-link"?"local-link":"assets",z=ut({icon:"⚡",title:"一键记事",showCharCount:!0,badgeHtml:`<button type="button" class="lv-qw-badge lv-qw-badge-btn" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${M(v())}</button>`,bodyHtml:`
            <div class="lv-qw-nb-row" style="${l==="daily"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📔 日记本</span>
                <select class="lv-qw-nb-select"><option value="">✨ 自动识别默认日记本</option></select>
            </div>
            <div class="lv-qw-custom-doc-row" style="${l==="custom"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📄 指定文档</span>
                <span class="lv-qw-custom-doc-name" title="${o||""}">${M(o||(r?"已选文档":"尚未设定指定文档"))}</span>
                <div class="lv-qw-custom-doc-btns">
                    ${n?`<button type="button" class="lv-qw-tag-chip lv-qw-bind-cur-btn" title="将当前打开的《${M(n.title)}》设为指定文档">📎 设为当前</button>`:""}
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
                ${u}
            </div>
            <textarea class="lv-qw-textarea b3-text-field" placeholder="${Fe()?"记录想法或待办...":"记录想法或待办... (Ctrl+Enter 保存，Tab 缩进，支持列表续行/拖拽/粘贴)"}" rows="5"></textarea>
            <div class="lv-qw-attach-bar">
                <div class="lv-qw-attach-triggers">
                    <button type="button" class="lv-qw-tag-chip lv-qw-btn-img" title="添加本地图片 (PNG/JPG/GIF/WebP/SVG)">🖼️ 图片</button>
                    <button type="button" class="lv-qw-tag-chip lv-qw-btn-video" title="添加本地视频 (MP4/WebM/MOV/MKV)">📹 视频</button>
                    <button type="button" class="lv-qw-tag-chip lv-qw-btn-file" title="添加任意本地文件">📎 文件</button>
                    <input type="file" class="lv-qw-hidden-file-input" multiple style="display:none;" />
                </div>
                <div class="lv-qw-link-mode-group" title="电脑端插入方式：存入知识库 assets 跨端漫游，或仅插入本地路径 file:// 直链节省存储">
                    <button type="button" class="lv-qw-mode-pill ${S==="assets"?"is-active":""}" data-attach-mode="assets" title="【存入知识库】：将文件复制上传至思源 assets 目录，支持多端同步漫游">💾 存入知识库</button>
                    <button type="button" class="lv-qw-mode-pill ${S==="local-link"?"is-active":""}" data-attach-mode="local-link" title="【对应链接】：仅插入本地文件路径直链 (file:///)，不拷贝大文件，节省磁盘与流量">🔗 对应链接</button>
                </div>
            </div>
            <div class="lv-qw-attach-list" style="display:none;"></div>
            <div class="lv-qw-draft-hint" style="display:none;"><span class="lv-qw-draft-hint-text">🌱 已恢复未保存草稿</span><button type="button" class="lv-qw-draft-clear">清空</button></div>
            ${B}
        `,primaryLabel:"保存入库",secondaryLabel:"保存并继续",onBeforeClose:$,onSave:async(D,V,ee)=>{$();let c=d?.value?.trim()||"";if(!c&&w.length===0){N.capsule({source:"一键记事",message:"请输入记事内容或添加附件",duration:1800,archive:!1}),d?.focus();return}if(l==="custom"&&!r){N.capsule({source:"一键记事",message:"请先指定目标文档",duration:2400,level:"warn",archive:!1}),oe(_=>{r=_.id,o=_.content,Te({quickNoteDocumentId:r,quickNoteDocumentTitle:o}),j()});return}let C=D?.textContent||"保存入库";D&&(D.textContent=w.length>0?"处理附件中…":"保存中…");try{let _=[];if(w.length>0){let Q=new Y,g=b=>String(b).padStart(2,"0"),p=`${Q.getFullYear()}${g(Q.getMonth()+1)}${g(Q.getDate())}-${g(Q.getHours())}${g(Q.getMinutes())}${g(Q.getSeconds())}`;for(let b=0;b<w.length;b++){let f=w[b];if(f)if(f.mode==="assets"){let T=f.name.includes(".")?f.name.split(".").pop():f.type==="image"?"png":f.type==="video"?"mp4":"bin",H=`lv-qn-${p}-${b}-${Math.random().toString(36).slice(2,6)}.${T}`;try{let R=new FormData;R.append("path",`/data/assets/${H}`),R.append("file",f.file,H),R.append("isDir","false"),await vt(R),f.type==="image"?_.push(`![${f.name}](assets/${H})`):f.type==="video"?_.push(`<video controls src="assets/${H}" style="max-width:100%; border-radius:8px;"></video>`):_.push(`[📎 ${f.name}](assets/${H})`)}catch(R){console.warn("[LvQuickNote] 附件写入 assets 失败:",R)}}else{let T=f.localPath||f.file.path||"";if(T){let H=T.replace(/\\/g,"/"),R=H.startsWith("/")?`file://${H}`:`file:///${H}`;f.type==="image"?_.push(`![${f.name}](${R})`):f.type==="video"?_.push(`<video controls src="${R}" style="max-width:100%; border-radius:8px;"></video>
[📹 本地视频: ${f.name}](${R})`):_.push(`[📎 本地文件: ${f.name}](${R})`)}else{let H=f.name.includes(".")?f.name.split(".").pop():"bin",R=`lv-qn-${p}-${b}-${Math.random().toString(36).slice(2,6)}.${H}`;try{let te=new FormData;te.append("path",`/data/assets/${R}`),te.append("file",f.file,R),te.append("isDir","false"),await vt(te),_.push(f.type==="image"?`![${f.name}](assets/${R})`:`[📎 ${f.name}](assets/${R})`)}catch{}}}}}let k=[c,..._].filter(Boolean).join(`

`),I=l==="current"&&n?n.id:l==="custom"&&r?r:"",Z;if(I){let Q=await ge("/api/block/appendBlock",{data:`${k}
`,dataType:"markdown",parentID:I}),g=bn(Q.data);Z={ok:Q.code===0,msg:Q.msg,docId:g.docId||I,blockId:g.blockId}}else Z=await nt(`${k}
`,s||e.quickNoteNotebookId);if(Z.ok){q();try{a?.removeItem(et),a?.removeItem(wt)}catch{}let Q=(c.split(/\r?\n/)[0]||(w[0]?.name?`[附件] ${w[0].name}`:"记事")).replace(/[\r\n\t]+/g," ").trim().slice(0,30);ro(dn(),Q,Z.blockId);let g=Z.blockId||Z.docId;try{st().record({category:"note",source:"一键记事",title:Q,linkBlockId:g})}catch{}if(w.forEach(p=>{if(p.previewUrl)try{URL.revokeObjectURL(p.previewUrl)}catch{}}),w.length=0,ye(),ee){E+=1,d&&(d.value="",d.dispatchEvent(new Me("input")),d.focus()),q();let p=z?.querySelector(".lv-qw-draft-hint");p&&(p.style.display="none");let b=z?.querySelector(".lv-qw-recent-strip");b&&(b.outerHTML=P()),D&&(D.textContent=E>1?`✓ 已存 ${E} 条，继续`:"✓ 已存，继续记"),y.setTimeout(()=>{D&&D.isConnected&&(D.textContent=C)},1200),N.capsule({source:"一键记事",message:"⚡ 已入库，可继续记录下一条",duration:1800,archive:!1})}else{V();let p=l==="current"&&n?n.title:l==="custom"?o||"指定文档":"今日日记";N.capsule({source:"一键记事",message:l==="daily"?"⚡ 已成功记入今日日记":`⚡ 已成功存入《${p}》`,duration:2600,level:"success",archive:!1,action:g?{label:"定位",onClick:()=>{Ke(g)}}:void 0})}}else D&&(D.textContent="重试保存"),N.capsule({source:"一键记事",message:`保存失败: ${Z.msg||"请检查内核状态"}`,duration:2800})}catch{D&&(D.textContent="重试保存"),N.capsule({source:"一键记事",message:"保存异常",duration:2800})}}});if(!z)return;d=z.querySelector(".lv-qw-textarea");let F=z.querySelector(".lv-qw-badge-btn"),ae=z.querySelector(".lv-qw-nb-row"),le=z.querySelector(".lv-qw-nb-select"),J=z.querySelector(".lv-qw-custom-doc-row"),O=z.querySelector(".lv-qw-custom-doc-name"),ne=z.querySelector(".lv-qw-draft-hint"),j=()=>{O&&(O.textContent=o||(r?"已选文档":"尚未设定指定文档"),O.title=o||""),F&&(F.textContent=v())};r&&!o&&ge("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE id = '${r.replace(/'/g,"''")}' AND type='d' LIMIT 1`}).then(D=>{D.code===0&&Array.isArray(D.data)&&D.data[0]?.content&&(o=String(D.data[0].content).trim(),j())}),z.querySelector(".lv-qw-bind-cur-btn")?.addEventListener("click",()=>{n&&(r=n.id,o=n.title,Te({quickNoteDocumentId:r,quickNoteDocumentTitle:o}),j(),pe(8),N.capsule({source:"一键记事",message:`已设定指定文档为《${n.title}》`,duration:2200,archive:!1}))});let oe=D=>{let V=z.querySelector(".lv-qw-card");if(!V)return;let ee=V.querySelector(".lv-qw-doc-picker-modal");if(ee){ee.remove();return}let c=m.createElement("div");c.className="lv-qw-doc-picker-modal",c.innerHTML=`
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <strong style="font-size:12px;color:var(--lv-lp-text);">🔍 选取指定目标文档</strong>
                <button type="button" class="lv-qw-doc-picker-close" aria-label="关闭选取" title="关闭 (Esc)" style="border:none;background:transparent;cursor:pointer;color:var(--lv-lp-text-sub);font-size:14px;padding:4px 8px;min-width:32px;min-height:32px;border-radius:5px;">✕</button>
            </div>
            <input type="text" class="lv-qw-doc-search-input" placeholder="输入关键词搜索文档..." autofocus />
            <div class="lv-qw-doc-results"></div>
        `;let C=c.querySelector(".lv-qw-doc-search-input"),_=c.querySelector(".lv-qw-doc-results"),k=()=>{c.remove()};c.querySelector(".lv-qw-doc-picker-close")?.addEventListener("click",k);let I=async Q=>{if(!_)return;let g=Q.replace(/['\\%_]/g,"").trim(),b=`SELECT id, content, hpath FROM blocks WHERE type='d' ${g?`AND content LIKE '%${g}%'`:""} AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' ORDER BY updated DESC LIMIT 8`;try{let f=await ge("/api/query/sql",{stmt:b});if(!c.isConnected)return;f.code===0&&Array.isArray(f.data)&&f.data.length>0?(_.innerHTML=f.data.map(T=>`
                        <button type="button" class="lv-qw-doc-item" data-id="${M(T.id)}" data-title="${M(T.content||"未命名")}">
                            <span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">📄 ${M(T.content||"未命名")}</span>
                            <small style="color:var(--lv-lp-text-sub);margin-left:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px;">${M(T.hpath||"")}</small>
                        </button>
                    `).join(""),_.querySelectorAll(".lv-qw-doc-item").forEach(T=>{T.addEventListener("click",()=>{let H=T.getAttribute("data-id")||"",R=T.getAttribute("data-title")||"";D({id:H,content:R}),k()})})):_.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">未找到相关文档</div>'}catch{_&&(_.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索失败</div>')}},Z=null;C?.addEventListener("input",()=>{Z&&Ce(Z),Z=y.setTimeout(()=>{I(C.value)},120)}),V.appendChild(c),I(""),y.setTimeout(()=>C?.focus(),40)};z.querySelector(".lv-qw-pick-doc-btn")?.addEventListener("click",()=>{pe(6),oe(D=>{r=D.id,o=D.content,Te({quickNoteDocumentId:r,quickNoteDocumentTitle:o}),j(),N.capsule({source:"一键记事",message:`已设定指定文档为《${D.content}》`,duration:2200,archive:!1})})});let W=z.querySelector(".lv-qw-hidden-file-input"),X=z.querySelector(".lv-qw-attach-list"),ue=z.querySelectorAll(".lv-qw-mode-pill");ue.forEach(D=>{D.addEventListener("click",()=>{let V=D.getAttribute("data-attach-mode");V&&V!==S&&(S=V,ue.forEach(ee=>ee.classList.toggle("is-active",ee.getAttribute("data-attach-mode")===V)),Te({quickNoteAttachMode:V}),w.forEach(ee=>{ee.mode=V}),ye(),pe(6),N.capsule({source:"一键记事",message:V==="assets"?"已切换：存入知识库 (assets 跨端漫游)":"已切换：插入对应链接 (file:// 本地直链)",duration:1800,archive:!1}))})});let ye=()=>{if(X){if(w.length===0){X.style.display="none",X.innerHTML="";return}X.style.display="flex",X.innerHTML=w.map(D=>`
            <div class="lv-qw-attach-chip" data-att-id="${D.id}">
                ${D.previewUrl?`<img class="lv-qw-attach-thumb" src="${D.previewUrl}" alt="${M(D.name)}" />`:`<span style="font-size:14px;">${D.type==="video"?"📹":"📎"}</span>`}
                <span class="lv-qw-attach-name" title="${M(D.name)}">${M(D.name)}</span>
                <small class="lv-qw-attach-size">${D.sizeStr}</small>
                <button type="button" class="lv-qw-item-mode-btn" data-toggle="${D.id}" title="点击切换此文件的插入模式">${D.mode==="assets"?"💾 知识库":"🔗 本地链"}</button>
                <button type="button" class="lv-qw-attach-remove" data-del="${D.id}" title="移除附件">✕</button>
            </div>
        `).join(""),X.querySelectorAll("[data-toggle]").forEach(D=>{D.addEventListener("click",V=>{V.stopPropagation();let ee=D.getAttribute("data-toggle"),c=w.find(C=>C.id===ee);c&&(c.mode=c.mode==="assets"?"local-link":"assets",ye())})}),X.querySelectorAll("[data-del]").forEach(D=>{D.addEventListener("click",V=>{V.stopPropagation();let ee=D.getAttribute("data-del"),c=w.findIndex(C=>C.id===ee);if(c>=0){let C=w[c];if(C&&C.previewUrl)try{URL.revokeObjectURL(C.previewUrl)}catch{}w.splice(c,1),ye()}})})}},ke=D=>{for(let V of D){let ee=V.type.startsWith("image/")?"image":V.type.startsWith("video/")?"video":"file",c=String(V.path||""),C=V.size>1024*1024?`${(V.size/(1024*1024)).toFixed(1)}MB`:`${Math.round(V.size/1024)}KB`,_=ee==="image"?URL.createObjectURL(V):void 0;w.push({id:`att-${Y.now()}-${Math.random().toString(36).slice(2,6)}`,file:V,name:V.name,sizeStr:C,type:ee,mode:S,localPath:c,previewUrl:_})}ye(),pe(8)};z.querySelector(".lv-qw-btn-img")?.addEventListener("click",()=>{W&&(W.accept="image/*",W.click())}),z.querySelector(".lv-qw-btn-video")?.addEventListener("click",()=>{W&&(W.accept="video/*",W.click())}),z.querySelector(".lv-qw-btn-file")?.addEventListener("click",()=>{W&&(W.accept="*/*",W.click())}),W?.addEventListener("change",()=>{W.files?.length&&(ke(Array.from(W.files)),W.value="")}),d?.addEventListener("dragover",D=>{D.preventDefault(),d.classList.add("is-dragover")}),d?.addEventListener("dragleave",()=>{d.classList.remove("is-dragover")}),d?.addEventListener("drop",D=>{D.preventDefault(),d.classList.remove("is-dragover"),D.dataTransfer?.files?.length&&(ke(Array.from(D.dataTransfer.files)),N.capsule({source:"一键记事",message:`📎 已拖入 ${D.dataTransfer.files.length} 个文件`,duration:1800,archive:!1}))}),d?.addEventListener("paste",D=>{D.clipboardData?.files?.length&&(ke(Array.from(D.clipboardData.files)),N.capsule({source:"一键记事",message:"📎 已添加剪贴板文件",duration:1800,archive:!1}))});let Le=a?.getItem(et);if(Le&&d){if(d.value=Le,ne){let D=Number(a?.getItem(wt)||0),V=ne.querySelector(".lv-qw-draft-hint-text")||ne.querySelector("span");if(V&&D>0){let ee=new Y(D);V.textContent=`🌱 已恢复未保存草稿 · 存于 ${String(ee.getHours()).padStart(2,"0")}:${String(ee.getMinutes()).padStart(2,"0")}`}ne.style.display="flex"}}else t&&d&&(d.value=t);le&&(Qe().then(D=>{!le.isConnected||!D.length||(le.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+D.map(V=>`<option value="${M(V.id)}" ${V.id===s?"selected":""}>📔 ${M(V.name)}</option>`).join(""))}).catch(()=>{}),le.addEventListener("change",()=>{s=le.value.trim(),Te({quickNoteNotebookId:s||void 0})})),z.querySelector(".lv-qw-draft-clear")?.addEventListener("click",()=>{q();try{a?.removeItem(et),a?.removeItem(wt)}catch{}d&&(d.value="",d.dispatchEvent(new Me("input"))),q(),ne&&(ne.style.display="none"),d?.focus()}),z.addEventListener("click",D=>{D.target?.closest(".lv-qw-undo-btn")&&(D.stopPropagation(),co(dn(),"一键记事",()=>{let ee=z?.querySelector(".lv-qw-recent-strip");ee&&(ee.outerHTML=P())}))}),F?.addEventListener("click",()=>{pe(6),l==="daily"?l=n?"current":"custom":l==="current"?l="custom":l="daily";try{a?.setItem(jt,l)}catch{}F.textContent=v(),ae&&(ae.style.display=l==="daily"?"flex":"none"),J&&(J.style.display=l==="custom"?"flex":"none")}),z.querySelector(".lv-qw-tags-row")?.addEventListener("click",D=>{let V=D.target?.closest(".lv-qw-tag-chip");if(!V||!d)return;let ee=V.getAttribute("data-insert")||"";pe(6);let c=ee;if(ee==="time")c=`${String(new Y().getHours()).padStart(2,"0")}:${String(new Y().getMinutes()).padStart(2,"0")} `;else if(ee==="date"){let k=new Y;c=`${k.getFullYear()}-${String(k.getMonth()+1).padStart(2,"0")}-${String(k.getDate()).padStart(2,"0")} `}else ee==="doclink"&&n&&(c=`[《${n.title}》](siyuan://blocks/${n.id}) `);let C=d.selectionStart??d.value.length,_=d.selectionEnd??d.value.length;d.value=d.value.slice(0,C)+c+d.value.slice(_),d.selectionStart=d.selectionEnd=C+c.length,d.dispatchEvent(new Me("input")),d.focus();try{a?.setItem(et,d.value)}catch{}}),d?.addEventListener("keydown",D=>{if(!(D.isComposing||D.keyCode===229)){if(D.key==="Tab"&&!D.shiftKey){D.preventDefault();let V=d.selectionStart??d.value.length,ee=d.selectionEnd??d.value.length;d.value=d.value.slice(0,V)+"  "+d.value.slice(ee),d.selectionStart=d.selectionEnd=V+2,d.dispatchEvent(new Me("input"));return}if(D.key==="Enter"&&!D.ctrlKey&&!D.metaKey&&!D.shiftKey){let V=d.selectionStart,ee=d.value,c=ee.lastIndexOf(`
`,V-1)+1,C=ee.slice(c,V),_=C.match(/^(\s*)(- \[[ x]\] |- |\* |\d+\. )/);if(_){if(D.preventDefault(),C.trim()===_[0].trim()){d.value=ee.slice(0,c)+ee.slice(V),d.selectionStart=d.selectionEnd=c,d.dispatchEvent(new Me("input"));return}let k=`
`+(_[0].includes("[ ]")||_[0].includes("[x]")?`${_[1]}- [ ] `:_[0]);d.value=ee.slice(0,V)+k+ee.slice(d.selectionEnd),d.selectionStart=d.selectionEnd=V+k.length,d.dispatchEvent(new Me("input"))}}}}),d?.addEventListener("input",A)}function It(){let t=Oe(),e=yt(),n=We(),a=t.lifeLogCategories?.length?[...t.lifeLogCategories]:[...ln],i=new Set(ln),l=a[0]||"日记",s=t.lifeLogNotebookId||"",r=0,o=!1,v=n?.getItem("lv-lifelog-target-mode"),d=v==="current"&&e?"current":v==="custom"&&t.lifeLogDocumentId?.trim()?"custom":"daily",E=t.lifeLogDocumentId?.trim()||"",h=t.lifeLogDocumentTitle?.trim()||"",x=()=>d==="current"&&e?`目标: ${e.title.slice(0,12)} ↻`:d==="custom"?`目标: ${(h||"指定文档").slice(0,12)} ↻`:"目标: 今日日记 ↻",q=[],$=t.quickNoteAttachMode==="local-link"?"local-link":"assets",A=()=>{let g=new Y(Y.now()-r*6e4);return`${String(g.getHours()).padStart(2,"0")}:${String(g.getMinutes()).padStart(2,"0")}`},P=()=>a.map(b=>{let f=!i.has(b)&&a.length>1?`<button type="button" class="lv-qw-cat-del" data-del-cat="${M(b)}" title="删除自定义分类">×</button>`:"";return`<span class="lv-qw-cat-pill"><button type="button" class="lv-qw-cat-chip ${b===l?"active":""}" data-cat="${M(b)}">${oa(b)} ${M(b)}</button>${f}</span>`}).join("")+(o?'<div class="lv-qw-add-cat-row" style="width:100%;"><input type="text" class="lv-qw-add-cat-input" placeholder="输入新分类名（如：运动、阅读）…" maxlength="12" /><button type="button" class="lv-qw-btn lv-qw-btn-primary lv-qw-add-cat-confirm" style="padding:4px 10px;font-size:11px;">添加</button><button type="button" class="lv-qw-btn lv-qw-add-cat-cancel" style="padding:4px 9px;font-size:11px;">取消</button></div>':'<button type="button" class="lv-qw-add-cat-btn" title="添加自定义分类">+ 自定义</button>'),B=()=>so(va(),{catCounts:!0}),u=B(),w=e?'<button type="button" class="lv-qw-tag-chip" data-insert="doclink" title="插入当前文档双链">📎 当前文档</button>':"",S=null,z=null,F=!1,ae=()=>{if(z!==null){try{Ce(z)}catch{}z=null}F=!1},le=()=>{if(z!==null){try{Ce(z)}catch{}z=null}if(!(!F||!S)){F=!1;try{S.value?(n?.setItem(tt,S.value),n?.setItem(kt,String(Y.now()))):(n?.removeItem(tt),n?.removeItem(kt))}catch{}}},J=()=>{if(F=!0,z!==null)try{Ce(z)}catch{}let g=typeof y<"u"&&typeof y.setTimeout=="function"?y.setTimeout:Ee;z=Number(g(()=>{z=null,le()},300))},O=ut({icon:"📒",title:"LifeLog 流",showCharCount:!0,badgeHtml:`<button type="button" class="lv-qw-badge lv-qw-badge-btn lv-qw-ll-badge-target" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${M(x())}</button>`,bodyHtml:`
            <div class="lv-qw-nb-row" style="${d==="daily"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📔 日记本</span>
                <select class="lv-qw-nb-select lv-qw-ll-nb-select"><option value="">✨ 自动识别默认日记本</option></select>
            </div>
            <div class="lv-qw-custom-doc-row" style="${d==="custom"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📄 指定文档</span>
                <span class="lv-qw-custom-doc-name" title="${h||""}">${M(h||(E?"已选文档":"尚未设定指定文档"))}</span>
                <div class="lv-qw-custom-doc-btns">
                    ${e?`<button type="button" class="lv-qw-tag-chip lv-qw-bind-cur-btn" title="将当前打开的《${M(e.title)}》设为指定文档">📎 设为当前</button>`:""}
                    <button type="button" class="lv-qw-tag-chip lv-qw-pick-doc-btn" title="搜索并绑定思源笔记本中的任意文档">🔍 选取文档</button>
                </div>
            </div>
            <div class="lv-qw-categories">${P()}</div>
            <div class="lv-qw-tags-row">
                <span class="lv-qw-tags-label">标记:</span>
                <button type="button" class="lv-qw-tag-chip" data-insert="#进展 ">#进展</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="#待办 ">#待办</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="- [ ] ">- [ ] 待办</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="> ">&gt; 引用</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="time">⏱ 时间</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="date">📅 日期</button>
                ${w}
            </div>
            <textarea class="lv-qw-textarea b3-text-field" placeholder="${Fe()?"记录进展、状态或思考（点下方 📷 可添加照片）...":"记录进展、状态或思考... (Ctrl+Enter 记录，Tab 缩进，支持列表续行/拖拽/粘贴)"}" rows="5"></textarea>
            <div class="lv-qw-attach-bar">
                <div class="lv-qw-attach-triggers">
                    <button type="button" class="lv-qw-tag-chip lv-qw-btn-img lv-qw-photo-btn" title="添加本地图片 (PNG/JPG/GIF/WebP/SVG)">🖼️ 图片</button>
                    <button type="button" class="lv-qw-tag-chip lv-qw-btn-video" title="添加本地视频 (MP4/WebM/MOV/MKV)">📹 视频</button>
                    <button type="button" class="lv-qw-tag-chip lv-qw-btn-file" title="添加任意本地文件">📎 文件</button>
                    <input type="file" class="lv-qw-hidden-file-input" multiple style="display:none;" />
                </div>
                <div class="lv-qw-link-mode-group" title="电脑端插入方式：存入知识库 assets 跨端漫游，或仅插入本地路径 file:// 直链节省存储">
                    <button type="button" class="lv-qw-mode-pill ${$==="assets"?"is-active":""}" data-attach-mode="assets" title="【存入知识库】：将文件复制上传至思源 assets 目录，支持多端同步漫游">💾 存入知识库</button>
                    <button type="button" class="lv-qw-mode-pill ${$==="local-link"?"is-active":""}" data-attach-mode="local-link" title="【对应链接】：仅插入本地文件路径直链 (file:///)，不拷贝大文件，节省磁盘与流量">🔗 对应链接</button>
                </div>
            </div>
            <div class="lv-qw-attach-strip lv-qw-attach-list" style="display:none;"></div>
            <div class="lv-qw-draft-hint" style="display:none;"><span class="lv-qw-draft-hint-text">🌱 已恢复未保存草稿</span><button type="button" class="lv-qw-draft-clear">清空</button></div>
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                <div class="lv-qw-preview-tag" style="flex:1;min-width:170px;">预览：<span class="lv-qw-preview-text">${A()} ${M(l)}：...</span></div>
                <div class="lv-qw-time-offsets">
                    <button type="button" class="lv-qw-time-chip active" data-offset="0">现在</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="5">-5分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="15">-15分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="30">-30分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="60">-1时</button>
                </div>
            </div>
            ${u}
        `,primaryLabel:"记录到日记",secondaryLabel:"记完继续",onBeforeClose:le,onSave:async(g,p,b)=>{le();let f=S?.value?.trim()||"";if(!f&&q.length===0){N.capsule({source:"LifeLog",message:"请输入日志内容或添加附件",duration:1800,archive:!1}),S?.focus();return}if(d==="custom"&&!E){N.capsule({source:"LifeLog",message:"请先指定目标文档",duration:2400,level:"warn",archive:!1}),V(H=>{E=H.id,h=H.content,Te({lifeLogDocumentId:E,lifeLogDocumentTitle:h}),D()});return}let T=g?.textContent||"记录到日记";g&&(g.textContent=q.length>0?"处理附件中…":"记录中…");try{let H=[];if(q.length>0){let ve=Y.now();for(let he=0;he<q.length;he++){let re=q[he];if(re)if(re.mode==="assets"){let $e=re.name.includes(".")?re.name.split(".").pop():"bin",me=`lv-lifelog-${ve}-${he}-${Math.random().toString(36).slice(2,6)}.${$e}`;try{if(re.type==="image"){let we=await qo(re.file,`${ve}`,he+1);if(we?.path)H.push(`![${re.name}](${we.path})`);else{let Ie=new FormData;Ie.append("path",`/data/assets/${me}`),Ie.append("file",re.file,me),Ie.append("isDir","false"),await vt(Ie),H.push(`![${re.name}](assets/${me})`)}}else{let we=new FormData;we.append("path",`/data/assets/${me}`),we.append("file",re.file,me),we.append("isDir","false"),await vt(we),re.type==="video"?H.push(`<video controls src="assets/${me}" style="max-width:100%; border-radius:8px;"></video>`):H.push(`[📎 ${re.name}](assets/${me})`)}}catch(we){console.warn("[LvLifeLog] 附件写入 assets 失败:",we)}}else{let $e=re.localPath||re.file.path||"";if($e){let me=$e.replace(/\\/g,"/"),we=me.startsWith("/")?`file://${me}`:`file:///${me}`;re.type==="image"?H.push(`![${re.name}](${we})`):re.type==="video"?H.push(`<video controls src="${we}" style="max-width:100%; border-radius:8px;"></video>
[📹 本地视频: ${re.name}](${we})`):H.push(`[📎 本地文件: ${re.name}](${we})`)}else{let me=re.name.includes(".")?re.name.split(".").pop():"bin",we=`lv-lifelog-${ve}-${he}-${Math.random().toString(36).slice(2,6)}.${me}`;try{let Ie=new FormData;Ie.append("path",`/data/assets/${we}`),Ie.append("file",re.file,we),Ie.append("isDir","false"),await vt(Ie),H.push(re.type==="image"?`![${re.name}](assets/${we})`:`[📎 ${re.name}](assets/${we})`)}catch{}}}}}let R=A(),te={time:R,type:l,body:f||"附件记录",source:"lv-launchpad",module:"lifelog",notebook:s||t.lifeLogNotebookId},G=Zn(te),ie=`${R} ${l}：${f}`,K=Object.entries(G).map(([ve,he])=>`${ve}="${aa(he)}"`).join(" "),se=H.length?H.join(`

`):"",xe=se?`${ie}
{: ${K} }

${se}
`:`${ie}
{: ${K} }
`,Ae=d==="current"&&e?e.id:d==="custom"&&E?E:"",qe;if(Ae){let ve=await ge("/api/block/appendBlock",{data:xe,dataType:"markdown",parentID:Ae}),he=Ft(ve.data);he.blockId&&await ge("/api/attr/setBlockAttrs",{id:he.blockId,attrs:G}),qe={ok:ve.code===0,msg:ve.msg,docId:he.docId||Ae,blockId:he.blockId,ids:he.ids}}else qe=await nt(xe,s||t.lifeLogNotebookId,{attrs:G});if(qe.ok){ae();try{n?.removeItem(tt),n?.removeItem(kt)}catch{}let ve=qe.blockId||qe.docId,he=(qe.ids||[]).filter(Ie=>Ie!==qe.blockId),re=q.filter(Ie=>Ie.type==="image").length,$e=q.filter(Ie=>Ie.type!=="image").length,me=[];re&&me.push(`📷×${re}`),$e&&me.push(`📎×${$e}`);let we=me.length?`${ie} ${me.join(" ")}`:ie;fa(we,qe.blockId,he),q.length=0,_();try{st().record({category:"note",source:"LifeLog",title:`${l}：${f.replace(/[\r\n]+/g," ").slice(0,24)}`,linkBlockId:ve})}catch{}if(b){S&&(S.value="",S.dispatchEvent(new Me("input")),S.focus()),ae();let Ie=O?.querySelector(".lv-qw-draft-hint");Ie&&(Ie.style.display="none");let Ct=O?.querySelector(".lv-qw-recent-strip");Ct&&(Ct.outerHTML=B());let Co=me.length?` · ${me.join(" ")}`:"";g&&(g.textContent="✓ 已记，继续"),y.setTimeout(()=>{g&&g.isConnected&&(g.textContent=T)},1200),N.capsule({source:"LifeLog",message:`📒 已记录（${l}${Co}），继续下一条`,duration:1800,archive:!1})}else p(),N.capsule({source:"LifeLog",message:`📒 已记录至${d==="current"?"当前文档":d==="custom"?"指定文档":"今日日记"}（${l}${q.length?` · 📎×${q.length}`:""}）`,duration:2600,level:"success",archive:!1,action:{label:"查看",onClick:()=>{ve?Ke(ve):Ze()}}})}else g&&(g.textContent="重试记录"),N.capsule({source:"LifeLog",message:`记录失败: ${qe.msg||"异常"}`,duration:3e3})}catch{g&&(g.textContent="重试记录"),N.capsule({source:"LifeLog",message:"记录异常",duration:3e3})}}});if(!O)return;S=O.querySelector("textarea");let ne=O.querySelector(".lv-qw-preview-text"),j=O.querySelector(".lv-qw-categories"),oe=O.querySelector(".lv-qw-time-offsets"),W=O.querySelector(".lv-qw-draft-hint"),X=O.querySelector(".lv-qw-ll-nb-select"),ue=O.querySelector(".lv-qw-ll-badge-target"),ye=O.querySelector(".lv-qw-nb-row"),ke=O.querySelector(".lv-qw-custom-doc-row"),Le=O.querySelector(".lv-qw-custom-doc-name"),D=()=>{Le&&(Le.textContent=h||(E?"已选文档":"尚未设定指定文档"),Le.title=h||""),ue&&(ue.textContent=x())};ue&&ue.addEventListener("click",()=>{d==="daily"?d=e?"current":"custom":d==="current"?d="custom":d="daily";try{n?.setItem("lv-lifelog-target-mode",d)}catch{}ye&&(ye.style.display=d==="daily"?"flex":"none"),ke&&(ke.style.display=d==="custom"?"flex":"none"),ue.textContent=x(),pe(6)}),X&&(Qe().then(g=>{!X.isConnected||!g.length||(X.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+g.map(p=>`<option value="${M(p.id)}" ${p.id===s?"selected":""}>📔 ${M(p.name)}</option>`).join(""))}).catch(()=>{}),X.addEventListener("change",()=>{s=X.value.trim(),Te({lifeLogNotebookId:s||void 0})})),O.querySelector(".lv-qw-bind-cur-btn")?.addEventListener("click",()=>{e&&(E=e.id,h=e.title,Te({lifeLogDocumentId:E,lifeLogDocumentTitle:h}),D(),pe(8),N.capsule({source:"LifeLog",message:`已设定指定文档为《${e.title}》`,duration:2200,archive:!1}))});let V=g=>{let p=O.querySelector(".lv-qw-card");if(!p)return;let b=p.querySelector(".lv-qw-doc-picker-modal");if(b){b.remove();return}let f=m.createElement("div");f.className="lv-qw-doc-picker-modal",f.innerHTML=`
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <strong style="font-size:12px;color:var(--lv-lp-text);">🔍 选取 LifeLog 指定目标文档</strong>
                <button type="button" class="lv-qw-doc-picker-close" aria-label="关闭选取" title="关闭 (Esc)" style="border:none;background:transparent;cursor:pointer;color:var(--lv-lp-text-sub);font-size:14px;padding:4px 8px;min-width:32px;min-height:32px;border-radius:5px;">✕</button>
            </div>
            <input type="text" class="lv-qw-doc-search-input" placeholder="输入关键词搜索文档..." autofocus />
            <div class="lv-qw-doc-results"></div>
        `;let T=f.querySelector(".lv-qw-doc-search-input"),H=f.querySelector(".lv-qw-doc-results"),R=()=>f.remove();f.querySelector(".lv-qw-doc-picker-close")?.addEventListener("click",R);let te=async ie=>{if(H){H.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索中…</div>';try{let K=ie.trim(),se=K.replace(/'/g,"''").replace(/([%_\\])/g,"\\$1"),xe=K?`SELECT id, content FROM blocks WHERE type='d' AND content LIKE '%${se}%' ESCAPE '\\' ORDER BY updated DESC LIMIT 15`:"SELECT id, content FROM blocks WHERE type='d' ORDER BY updated DESC LIMIT 15",Ae=await ge("/api/query/sql",{stmt:xe}),qe=Array.isArray(Ae.data)?Ae.data:[];qe.length>0?(H.innerHTML=qe.map(ve=>`
                        <button type="button" class="lv-qw-doc-item" data-doc-id="${ve.id}" data-doc-title="${M(ve.content||"未命名文档")}">
                            <span>📄 ${M(ve.content||"未命名文档")}</span>
                            <small style="color:var(--lv-lp-text-sub);font-size:10px;">${ve.id.slice(0,15)}</small>
                        </button>
                    `).join(""),H.querySelectorAll(".lv-qw-doc-item").forEach(ve=>{ve.addEventListener("click",()=>{let he=ve.getAttribute("data-doc-id")||"",re=ve.getAttribute("data-doc-title")||"";g({id:he,content:re}),R()})})):H.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">未找到相关文档</div>'}catch{H&&(H.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索失败</div>')}}},G=null;T?.addEventListener("input",()=>{G&&Ce(G),G=y.setTimeout(()=>{te(T.value)},120)}),p.appendChild(f),te(""),y.setTimeout(()=>T?.focus(),40)};O.querySelector(".lv-qw-pick-doc-btn")?.addEventListener("click",()=>{pe(6),V(g=>{E=g.id,h=g.content,Te({lifeLogDocumentId:E,lifeLogDocumentTitle:h}),D(),N.capsule({source:"LifeLog",message:`已设定指定文档为《${g.content}》`,duration:2200,archive:!1})})});let ee=O.querySelector(".lv-qw-hidden-file-input"),c=O.querySelector(".lv-qw-attach-list"),C=O.querySelectorAll(".lv-qw-mode-pill");C.forEach(g=>{g.addEventListener("click",()=>{let p=g.getAttribute("data-attach-mode");p&&p!==$&&($=p,C.forEach(b=>b.classList.toggle("is-active",b.getAttribute("data-attach-mode")===p)),Te({quickNoteAttachMode:p}),q.forEach(b=>{b.mode=p}),_(),pe(6),N.capsule({source:"LifeLog",message:p==="assets"?"已切换：存入知识库 (assets 跨端漫游)":"已切换：插入对应链接 (file:// 本地直链)",duration:1800,archive:!1}))})});let _=()=>{if(c){if(q.length===0){c.style.display="none",c.innerHTML="",Z();return}c.style.display="flex",c.innerHTML=q.map(g=>`
            <div class="lv-qw-attach-chip" data-att-id="${g.id}">
                ${g.previewUrl?`<img class="lv-qw-attach-thumb" src="${g.previewUrl}" alt="${M(g.name)}" />`:`<span style="font-size:14px;">${g.type==="video"?"📹":"📎"}</span>`}
                <span class="lv-qw-attach-name" title="${M(g.name)}">${M(g.name)}</span>
                <small class="lv-qw-attach-size">${g.sizeStr}</small>
                <button type="button" class="lv-qw-item-mode-btn" data-toggle="${g.id}" title="点击切换此文件的插入模式">${g.mode==="assets"?"💾 知识库":"🔗 本地链"}</button>
                <button type="button" class="lv-qw-attach-remove" data-del="${g.id}" title="移除附件">✕</button>
            </div>
        `).join(""),c.querySelectorAll("[data-toggle]").forEach(g=>{g.addEventListener("click",p=>{p.stopPropagation();let b=g.getAttribute("data-toggle"),f=q.find(T=>T.id===b);f&&(f.mode=f.mode==="assets"?"local-link":"assets",_())})}),c.querySelectorAll("[data-del]").forEach(g=>{g.addEventListener("click",p=>{p.stopPropagation();let b=g.getAttribute("data-del"),f=q.findIndex(T=>T.id===b);if(f>=0){let T=q[f];if(T){if(T.previewUrl)try{URL.revokeObjectURL(T.previewUrl)}catch{}ge("/api/file/removeFile",{path:`/data/assets/${T.name}`}).catch(()=>{})}q.splice(f,1),_()}})}),Z()}},k=g=>{for(let p of g){let b=p.type.startsWith("image/")?"image":p.type.startsWith("video/")?"video":"file",f=String(p.path||""),T=p.size>1024*1024?`${(p.size/(1024*1024)).toFixed(1)}MB`:`${Math.round(p.size/1024)}KB`,H=b==="image"?URL.createObjectURL(p):void 0;q.push({id:`att-${Y.now()}-${Math.random().toString(36).slice(2,6)}`,file:p,name:p.name,sizeStr:T,type:b,mode:$,localPath:f,previewUrl:H})}_(),pe(8)};O.querySelector(".lv-qw-btn-img")?.addEventListener("click",()=>{ee&&(ee.accept="image/*",ee.click())}),O.querySelector(".lv-qw-btn-video")?.addEventListener("click",()=>{ee&&(ee.accept="video/*",ee.click())}),O.querySelector(".lv-qw-btn-file")?.addEventListener("click",()=>{ee&&(ee.accept="*/*",ee.click())}),ee?.addEventListener("change",()=>{ee.files?.length&&(k(Array.from(ee.files)),ee.value="")}),S?.addEventListener("dragover",g=>{g.preventDefault(),S.classList.add("is-dragover")}),S?.addEventListener("dragleave",()=>{S.classList.remove("is-dragover")}),S?.addEventListener("drop",g=>{g.preventDefault(),S.classList.remove("is-dragover"),g.dataTransfer?.files?.length&&(k(Array.from(g.dataTransfer.files)),N.capsule({source:"LifeLog",message:`📎 已拖入 ${g.dataTransfer.files.length} 个文件`,duration:1800,archive:!1}))}),S?.addEventListener("paste",g=>{let p=g;p.clipboardData?.files?.length&&(k(Array.from(p.clipboardData.files)),N.capsule({source:"LifeLog",message:"📎 已添加剪贴板文件",duration:1800,archive:!1}))}),O.querySelector(".lv-qw-tags-row")?.addEventListener("click",g=>{let p=g.target?.closest(".lv-qw-tag-chip");if(!p||!S)return;let b=p.getAttribute("data-insert")||"";pe(6);let f=b;if(b==="time")f=`${String(new Y().getHours()).padStart(2,"0")}:${String(new Y().getMinutes()).padStart(2,"0")} `;else if(b==="date"){let R=new Y;f=`${R.getFullYear()}-${String(R.getMonth()+1).padStart(2,"0")}-${String(R.getDate()).padStart(2,"0")} `}else b==="doclink"&&e&&(f=`[《${e.title}》](siyuan://blocks/${e.id}) `);let T=S.selectionStart??S.value.length,H=S.selectionEnd??S.value.length;S.value=S.value.slice(0,T)+f+S.value.slice(H),S.selectionStart=S.selectionEnd=T+f.length,S.dispatchEvent(new Me("input")),S.focus();try{n?.setItem(tt,S.value)}catch{}});let I=n?.getItem(tt);if(I&&S&&(S.value=I,W)){let g=Number(n?.getItem(kt)||0),p=W.querySelector(".lv-qw-draft-hint-text")||W.querySelector("span");if(p&&g>0){let b=new Y(g);p.textContent=`🌱 已恢复未保存草稿 · 存于 ${String(b.getHours()).padStart(2,"0")}:${String(b.getMinutes()).padStart(2,"0")}`}W.style.display="flex"}O.addEventListener("click",g=>{g.target?.closest(".lv-qw-undo-btn")&&(g.stopPropagation(),co(pn(),"LifeLog",()=>{let b=O?.querySelector(".lv-qw-recent-strip");b&&(b.outerHTML=B())}))}),O.querySelector(".lv-qw-draft-clear")?.addEventListener("click",()=>{ae();try{n?.removeItem(tt),n?.removeItem(kt)}catch{}S&&(S.value="",S.dispatchEvent(new Me("input"))),ae(),W&&(W.style.display="none"),S?.focus()}),O.addEventListener("click",g=>{let p=g.target?.closest(".lv-qw-attach-thumb img");if(p?.src){g.stopPropagation(),pe(6);let b=m.createElement("div");b.className="lv-qw-lightbox",b.style.cssText="position:fixed;inset:0;z-index:1150;background:rgba(0,0,0,0.85);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;cursor:zoom-out;animation:lvNoticeFadeIn .15s ease-out;",b.innerHTML=`<img src="${M(p.src)}" style="max-width:92vw;max-height:88vh;object-fit:contain;border-radius:8px;box-shadow:0 12px 36px rgba(0,0,0,0.5);" /><button type="button" class="lv-qw-lightbox-close" aria-label="关闭图片" title="关闭 (Esc)" style="position:absolute;top:16px;right:20px;font-size:24px;color:#fff;background:transparent;border:none;cursor:pointer;padding:8px;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;">✕</button>`;let f=()=>{b.remove()};b.addEventListener("click",f),m.body.appendChild(b)}});let Z=()=>{if(!ne)return;let g=q.filter(T=>T.type==="image").length,p=q.filter(T=>T.type!=="image").length,b=[];g&&b.push(`📷×${g}`),p&&b.push(`📎×${p}`);let f=b.length?` ${b.join(" ")}`:"";ne.textContent=`${A()} ${l}：${S?.value?.trim()||"..."}${f}`};Z();let Q=()=>{let p=j?.querySelector(".lv-qw-add-cat-input")?.value?.trim();o=!1,p&&(a.includes(p)||(a.push(p),Te({lifeLogCategories:a})),l=p,pe(8)),j&&(j.innerHTML=P()),Z(),S?.focus()};j?.addEventListener("keydown",g=>{let p=g;p.isComposing||p.keyCode===229||j.querySelector(".lv-qw-add-cat-input")&&(p.key==="Enter"?(p.preventDefault(),p.stopPropagation(),Q()):p.key==="Escape"&&(p.preventDefault(),p.stopPropagation(),o=!1,j.innerHTML=P(),S?.focus()))}),j?.addEventListener("click",g=>{let p=g.target;if(p?.closest(".lv-qw-add-cat-btn")){pe(8),o=!0,j.innerHTML=P(),y.setTimeout(()=>j.querySelector(".lv-qw-add-cat-input")?.focus(),20);return}if(p?.closest(".lv-qw-add-cat-confirm")){Q();return}if(p?.closest(".lv-qw-add-cat-cancel")){o=!1,j.innerHTML=P(),S?.focus();return}let b=p?.closest(".lv-qw-cat-del");if(b){g.stopPropagation();let T=b.getAttribute("data-del-cat"),H=T?a.indexOf(T):-1;H!==-1&&a.length>1&&(a.splice(H,1),l===T&&(l=a[0]||"日记"),Te({lifeLogCategories:a}),j.innerHTML=P(),Z(),pe(6));return}let f=p?.closest(".lv-qw-cat-chip");f&&(j.querySelectorAll(".lv-qw-cat-chip").forEach(T=>T.classList.remove("active")),f.classList.add("active"),l=f.getAttribute("data-cat")||"日记",pe(6),Z())}),oe?.addEventListener("click",g=>{let p=g.target?.closest(".lv-qw-time-chip");p&&(oe.querySelectorAll(".lv-qw-time-chip").forEach(b=>b.classList.remove("active")),p.classList.add("active"),r=parseInt(p.getAttribute("data-offset")||"0",10),pe(6),Z())}),S?.addEventListener("keydown",g=>{if(!(g.isComposing||g.keyCode===229)&&g.key==="Tab"&&!g.shiftKey){g.preventDefault();let p=S.selectionStart??S.value.length,b=S.selectionEnd??S.value.length;S.value=S.value.slice(0,p)+"  "+S.value.slice(b),S.selectionStart=S.selectionEnd=p+2,S.dispatchEvent(new Me("input"))}}),S?.addEventListener("input",()=>{J(),Z()})}function Cn(t="topbar"){if(typeof m>"u")return;be(),fe();let e=t,n=ut({icon:"⚙️",title:"小驴罗盘与全生态统一设置",badgeHtml:'<span class="lv-qw-badge">通用调度中枢</span>',bodyHtml:`
            <div class="lv-cfg-container" style="display:flex;width:100%;height:100%;min-height:0;flex:1 1 auto;">
                <div class="lv-cfg-sidebar"></div>
                <div class="lv-cfg-panel"></div>
            </div>
        `,primaryLabel:"保存并关闭",onSave:async(u,w)=>{w(),N.capsule({source:"罗盘设置",message:"✓ 设置已全部保存生效",duration:2200,level:"success",archive:!1})}});if(!n)return;let a=n.querySelector(".lv-qw-card");a&&(a.style.width="min(760px, 94vw)",a.style.maxWidth="760px",a.style.height="min(560px, 86vh)",a.style.maxHeight="560px",a.style.display="flex",a.style.flexDirection="column");let i=n.querySelector(".lv-qw-body");i&&(i.style.flex="1 1 auto",i.style.minHeight="0",i.style.padding="0",i.style.display="flex",i.style.overflow="hidden");let l=n.querySelector(".lv-qw-tip"),s=u=>{l&&(l.textContent=u||"✓ 已实时自动保存",l.style.color="var(--lv-lp-accent, #2563eb)",l.style.fontWeight="600",y.setTimeout(()=>{l&&(l.textContent=Fe()?"点「保存并关闭」退出 · 修改已实时生效":"修改实时生效 · Esc 或点「保存并关闭」退出",l.style.color="",l.style.fontWeight="")},2200))},r=(u,w,S)=>{let z=h.find(F=>F.id===u);z&&z.render(w,S)},o=u=>{let w=He.getEnabledActions(!0).filter(z=>z.installed!==!1&&!z.destructive&&z.id!=="delete-block");return[`<option value="none" ${u==="none"?"selected":""}>🚫 关闭双击（仅单击展开菜单）</option>`,...w.map(z=>`<option value="${M(z.id)}" ${z.id===u?"selected":""}>${M(z.glyph||"⚡")} ${M(z.label)}</option>`)].join("")},v={"siyuan-checkin":"小驴打卡","siyuan-home":"小驴管家","siyuan-contacts":"小驴人脉","siyuan-glean":"小驴拾遗","siyuan-lv-cards":"小驴闪卡","siyuan-exam":"小驴考试","xiaolv-common":"小驴常用","siyuan-speed-switch":"小驴雷切"},d=()=>{let u=L.getLvEcosystemToggles(),w=Object.entries(v).map(([S,z])=>{let F=u.aiSharedKeyAllowedPlugins?.[S]!==!1;return`<label style="display:inline-flex;align-items:center;gap:4px;font-size:11px;padding:2px 7px;border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));background:var(--lv-lp-card-bg,#fff);cursor:pointer;">
                <input type="checkbox" class="lv-eco-ai-plugin-allow" data-plugin-id="${M(S)}" ${F?"checked":""} />
                <span>${M(z)}</span>
            </label>`}).join("");return`
            <div class="lv-eco-controls-card" style="display:flex;flex-direction:column;gap:8px;padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));margin-bottom:8px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                    <strong style="font-size:12.5px;color:var(--lv-lp-text);">🎛️ 生态共用能力总控（6 大独立开关）</strong>
                    <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">单仓插件可按需逐项关闭，即时生效</span>
                </div>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <span>① 块助手（默认关闭 · 400ms 零闪烁点选）</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="blockAssistant" ${u.blockAssistant?"checked":""} />
                </label>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;padding-left:14px;color:var(--lv-lp-text-sub,#64748b);">
                    <span>↳ 仅用快捷键 Alt+B 唤醒（隐藏悬浮入口）</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="blockAssistantAltBOnly" ${u.blockAssistantAltBOnly?"checked":""} />
                </label>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <span>② 小驴罗盘总入口（顶栏磁贴 / 移动球 / 弹出坞）</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="launchpad" ${u.launchpad?"checked":""} />
                </label>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <span>③ 统一通知中心</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="noticeCenter" ${u.noticeCenter?"checked":""} />
                </label>
                <div style="display:flex;flex-wrap:wrap;gap:12px;padding-left:14px;font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);">
                    <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
                        <input type="checkbox" class="lv-eco-toggle" data-key="externalModalHarmonizer" ${u.externalModalHarmonizer?"checked":""} />
                        <span>第三方弹窗收拢哨兵</span>
                    </label>
                    <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
                        <input type="checkbox" class="lv-eco-toggle" data-key="nativeMessageBridge" ${u.nativeMessageBridge?"checked":""} />
                        <span>原生 #message 接管</span>
                    </label>
                </div>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <span>④ 仅允许思源本体 AI（硬阻断一切外部模型与公用池外发）</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="aiSiyuanOnly" ${u.aiSiyuanOnly?"checked":""} />
                </label>
                <div style="padding-left:14px;display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">↳ 共享 AI Key 按插件授权（取消勾选将拒绝读取共享密钥）：</span>
                    <div style="display:flex;flex-wrap:wrap;gap:5px;">${w}</div>
                </div>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <span>⑤ 活动流与日记联动（关闭后停采活动与停写日记）</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="activityLog" ${u.activityLog?"checked":""} />
                </label>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
                        <input type="checkbox" class="lv-eco-toggle" data-key="autoSnapshotVault" ${u.autoSnapshotVault?"checked":""} />
                        <span>⑥ 8 仓共用跨机自动快照容灾</span>
                    </label>
                    <button type="button" class="lv-qw-tag-chip lv-eco-open-vault-wizard-btn" style="padding:2px 9px;font-size:11px;">🛡️ 打开恢复向导</button>
                </div>
            </div>
        `},E=(u,w)=>{u.querySelectorAll(".lv-eco-toggle").forEach(S=>{S.addEventListener("change",()=>{let z=S.getAttribute("data-key");if(!z)return;let F=!!S.checked;if(L.setLvEcosystemToggles({[z]:F}),z==="blockAssistant")try{He.setEnabled(F)}catch{}w("✓ 生态总控开关已更新")})}),u.querySelectorAll(".lv-eco-ai-plugin-allow").forEach(S=>{S.addEventListener("change",()=>{let z=S.getAttribute("data-plugin-id");if(!z)return;let ae={...L.getLvEcosystemToggles().aiSharedKeyAllowedPlugins||{},[z]:!!S.checked};L.setLvEcosystemToggles({aiSharedKeyAllowedPlugins:ae}),w("✓ 共享 AI Key 插件授权已更新")})}),u.querySelector(".lv-eco-open-vault-wizard-btn")?.addEventListener("click",()=>{L.openVaultRestoreWizard?.()})},h=[{id:"topbar",title:"顶栏与罗盘",icon:"📌",render:(u,w)=>{let S=Se(),z=S.getItems(),F=He.isEnabled(),ae=He.getDoubleClickActionId();u.innerHTML=d()+`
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
                                <input type="checkbox" class="lv-cfg-block-assistant-toggle" ${F?"checked":""} />
                                <span class="lv-cfg-block-assistant-state">${F?"已启用":"已停用"}</span>
                            </label>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12px;color:var(--lv-lp-text);display:block;">双击胶囊/快捷入口触发动作</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">双击块助手胶囊时直接执行的高频动作（仅含当前已启用动作）</span>
                            </div>
                            <select class="lv-cfg-ba-dblclick-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:4px 8px;border-radius:6px;font-size:12px;cursor:pointer;flex-shrink:0;max-width:220px;">
                                ${o(ae)}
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
                        ${z.map((j,oe)=>{let W=M(j.id),X=M(j.fullName&&!j.fullName.includes("<")?j.fullName:j.name||j.id),ue=Ge(j.id,j.color),ye=Ot(j.id,16),ke=oe===0,Le=oe===z.length-1;return`
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));flex-wrap:wrap;">
                                    <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 160px;">
                                        <span style="color:${ue};display:inline-flex;align-items:center;flex-shrink:0;">${ye}</span>
                                        <div style="display:flex;flex-direction:column;gap:1px;min-width:0;">
                                            <strong style="font-size:13px;color:var(--lv-lp-text);">${X}</strong>
                                            <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${M(j.desc||"")}</span>
                                        </div>
                                    </div>
                                    <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                                        <button type="button" class="lv-qw-tag-chip lv-cfg-order-up-btn" data-order-id="${W}" title="上移磁贴" aria-label="上移" ${ke?"disabled":""} style="padding:3px 7px;font-size:11px;min-width:26px;opacity:${ke?"0.4":"1"};">↑</button>
                                        <button type="button" class="lv-qw-tag-chip lv-cfg-order-down-btn" data-order-id="${W}" title="下移磁贴" aria-label="下移" ${Le?"disabled":""} style="padding:3px 7px;font-size:11px;min-width:26px;opacity:${Le?"0.4":"1"};">↓</button>
                                        <select class="lv-cfg-state-select" data-plugin-id="${W}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:4px 8px;border-radius:6px;font-size:12px;cursor:pointer;flex-shrink:0;max-width:155px;">
                                            <option value="docked" ${j.state==="docked"?"selected":""}>📥 仅在罗盘坞内 (顶栏隐藏)</option>
                                            <option value="pinned" ${j.state==="pinned"?"selected":""}>📌 置顶在外 (顶栏+坞内同时显示)</option>
                                            <option value="hidden" ${j.state==="hidden"?"selected":""}>👁️ 彻底隐藏 (仅快捷键唤醒)</option>
                                        </select>
                                    </div>
                                </div>
                            `}).join("")}
                    </div>
                `,E(u,w);let le=u.querySelector(".lv-cfg-block-assistant-toggle"),J=u.querySelector(".lv-cfg-block-assistant-state"),O=j=>{le&&(le.checked=j),J&&(J.textContent=j?"已启用":"已停用")};if(le?.addEventListener("change",()=>{let j=!!le.checked;He.setEnabled(j),O(j),w(j?"✓ 已启用块助手":"✓ 已停用并清理块助手")}),typeof y<"u"){let j=oe=>{if(!u.isConnected){y.removeEventListener("lv-block-assistant-toggle",j);return}let W=oe?.detail?.enabled;O(typeof W=="boolean"?W:He.isEnabled())};y.addEventListener("lv-block-assistant-toggle",j)}let ne=u.querySelector(".lv-cfg-ba-dblclick-select");ne?.addEventListener("change",()=>{let j=He.setDoubleClickActionId(ne.value);ne.value=j,w(j==="none"?"✓ 已关闭胶囊双击触发":"✓ 双击触发动作已保存")}),u.querySelectorAll(".lv-cfg-state-select").forEach(j=>{j.addEventListener("change",()=>{let oe=j.getAttribute("data-plugin-id"),W=j.value;oe&&(W==="pinned"||W==="docked"||W==="hidden")&&(S.setPluginState(oe,W),Je(),w("✓ 图标状态已更新"))})}),u.querySelectorAll(".lv-cfg-order-up-btn").forEach(j=>{j.addEventListener("click",()=>{let oe=j.getAttribute("data-order-id");oe&&S.movePluginOrder?.(oe,"up")&&(r("topbar",u,w),w("✓ 磁贴已上移"))})}),u.querySelectorAll(".lv-cfg-order-down-btn").forEach(j=>{j.addEventListener("click",()=>{let oe=j.getAttribute("data-order-id");oe&&S.movePluginOrder?.(oe,"down")&&(r("topbar",u,w),w("✓ 磁贴已下移"))})}),u.querySelector(".lv-cfg-reset-order-btn")?.addEventListener("click",()=>{S.resetPluginOrder?.(),r("topbar",u,w),w("✓ 已恢复默认顺序")}),u.querySelector(".lv-cfg-all-pinned-btn")?.addEventListener("click",()=>{S.getItems().forEach(j=>S.setPluginState(j.id,"pinned")),Je(),r("topbar",u,w),w("✓ 已全部平铺至顶栏")}),u.querySelector(".lv-cfg-all-docked-btn")?.addEventListener("click",()=>{S.getItems().forEach(j=>S.setPluginState(j.id,"docked")),Je(),r("topbar",u,w),w("✓ 已全部收敛至罗盘")})}},{id:"block-assistant",title:"块助手",icon:"🧩",render:(u,w)=>{let S=He.isEnabled(),z=He.getDoubleClickActionId();u.innerHTML=`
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
                                <input type="checkbox" class="lv-cfg-block-assistant-toggle" ${S?"checked":""} />
                                <span class="lv-cfg-block-assistant-state">${S?"已启用":"已停用"}</span>
                            </label>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">双击胶囊/快捷入口触发动作</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">默认「🔄 转换块类型」，支持改为任意已启用动作或关闭双击</span>
                            </div>
                            <select class="lv-cfg-ba-dblclick-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                ${o(z)}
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
                `;let F=u.querySelector(".lv-cfg-block-assistant-toggle"),ae=u.querySelector(".lv-cfg-block-assistant-state");F?.addEventListener("change",()=>{let J=!!F.checked;He.setEnabled(J),ae&&(ae.textContent=J?"已启用":"已停用"),w(J?"✓ 已启用块助手":"✓ 已停用并清理块助手")});let le=u.querySelector(".lv-cfg-ba-dblclick-select");le?.addEventListener("change",()=>{let J=He.setDoubleClickActionId(le.value);le.value=J,w(J==="none"?"✓ 已关闭胶囊双击触发":"✓ 双击触发动作已保存")}),u.querySelector(".lv-cfg-open-ba-store-btn")?.addEventListener("click",()=>{He.openStoreDialog({onConfigChange:()=>{u.isConnected&&r("block-assistant",u,w)}})})}},{id:"workspace",title:"极速工作台",icon:"⚡",render:(u,w)=>{let S=Oe(),z=Qn(),F=ct(),ae=S.lifeLogCategories||ln,le=["日记","工作","家庭","思考","记录","读书","复盘","灵感","健康"];u.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);">
                        ⚡ <strong>极速工作台与随手记</strong>：全局快捷键 N (一键记事)、L (叶归 LifeLog)、V (剪贴入库) 以及手机端悬浮球的核心配置。
                    </div>
                    <div style="display:flex;flex-direction:column;gap:12px;">
                        <div style="display:flex;flex-direction:column;gap:6px;">
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);">LifeLog 分类流（逗号分隔）</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">点击下方常用标签可直接追加</span>
                            </div>
                            <input type="text" class="lv-cfg-lifelog-cats b3-text-field" value="${M(ae.join(", "))}" style="font-size:12px;padding:6px 10px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);" />
                            <div class="lv-cfg-cat-chips" style="display:flex;gap:5px;flex-wrap:wrap;margin-top:2px;">
                                ${le.map(W=>`<button type="button" class="lv-qw-tag-chip lv-cfg-add-cat-btn" data-cat="${M(W)}" style="padding:2px 7px;font-size:11px;${ae.includes(W)?"background:var(--lv-lp-accent-soft);color:var(--lv-lp-accent);font-weight:600;":""}">${M(W)}</button>`).join("")}
                            </div>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">日记目标笔记本</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">新写日记或追加 LifeLog 时默认定位的笔记本</span>
                            </div>
                            <select class="lv-cfg-nb-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                <option value="">✨ 自动识别默认日记本</option>
                                ${S.lifeLogNotebookId?`<option value="${M(S.lifeLogNotebookId)}" selected>📔 已选笔记本</option>`:""}
                            </select>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">📔 日记小驴记录区默认折叠</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">开启后各插件写入当日日记的记录自动收敛在折叠的「🐴 小驴记录」区，不干扰手写日记</span>
                            </div>
                            <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;flex-shrink:0;font-size:12px;font-weight:600;color:var(--lv-lp-text);">
                                <input type="checkbox" class="lv-cfg-diary-zone-fold-toggle" ${z.defaultFolded?"checked":""} />
                                <span class="lv-cfg-diary-zone-fold-state">${z.defaultFolded?"默认折叠":"默认展开"}</span>
                            </label>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">标题级别：四级(默认)/三级</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">当日日记「🐴 小驴记录」分区的标题层级（已移动位置或既有分区保持原位置不重复创建）</span>
                            </div>
                            <select class="lv-cfg-diary-zone-level-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                <option value="4" ${z.headingLevel===4?"selected":""}>四级标题 #### 🐴 小驴记录（默认）</option>
                                <option value="3" ${z.headingLevel===3?"selected":""}>三级标题 ### 🐴 小驴记录</option>
                            </select>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">手机端罗盘入口形态</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">移动端思源上的入口呈现（双击悬浮球可瞬发闪记）</span>
                            </div>
                            <select class="lv-cfg-mobile-mode-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                <option value="both" ${F==="both"?"selected":""}>🔘 悬浮球 + 顶栏按钮 (推荐)</option>
                                <option value="ball" ${F==="ball"?"selected":""}>🎯 仅悬浮球</option>
                                <option value="topbar" ${F==="topbar"?"selected":""}>📌 仅顶栏按钮</option>
                                <option value="none" ${F==="none"?"selected":""}>🙈 隐藏手机端入口</option>
                            </select>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">一键记事附件保存方式</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">随手粘贴或拖入的截图与照片存储策略</span>
                            </div>
                            <select class="lv-cfg-attach-mode-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                <option value="assets" ${S.quickNoteAttachMode!=="local-link"?"selected":""}>📁 统一存入思源 assets 资源库 (推荐)</option>
                                <option value="local-link" ${S.quickNoteAttachMode==="local-link"?"selected":""}>🔗 本地相对文件链接</option>
                            </select>
                        </div>
                    </div>
                `;let J=u.querySelector(".lv-cfg-lifelog-cats"),O=()=>{if(!J)return;let W=J.value.split(/[,，]/).map(X=>X.trim()).filter(Boolean);W.length>0&&(Te({lifeLogCategories:W}),w("✓ 分类已保存"))};J?.addEventListener("change",O),u.querySelectorAll(".lv-cfg-add-cat-btn").forEach(W=>{W.addEventListener("click",()=>{let X=W.getAttribute("data-cat");if(!X||!J)return;let ue=J.value.split(/[,，]/).map(ye=>ye.trim()).filter(Boolean);ue.includes(X)||(ue.push(X),J.value=ue.join(", "),O(),r("workspace",u,w))})});let ne=u.querySelector(".lv-cfg-diary-zone-fold-toggle"),j=u.querySelector(".lv-cfg-diary-zone-fold-state");ne?.addEventListener("change",()=>{let W=!!ne.checked;Gn({defaultFolded:W}),j&&(j.textContent=W?"默认折叠":"默认展开"),w(W?"✓ 日记小驴记录区已设为默认折叠":"✓ 日记小驴记录区已设为默认展开")}),u.querySelector(".lv-cfg-diary-zone-level-select")?.addEventListener("change",W=>{let X=Number(W.target.value)===3?3:4;Gn({headingLevel:X}),w(`✓ 小驴记录区标题级别已设为${X===3?"三级":"四级"}`)});let oe=u.querySelector(".lv-cfg-nb-select");oe&&(Qe().then(W=>{!oe.isConnected||!W.length||(oe.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+W.map(X=>`<option value="${M(X.id)}" ${X.id===S.lifeLogNotebookId?"selected":""}>📔 ${M(X.name)}</option>`).join(""))}).catch(()=>{}),oe.addEventListener("change",()=>{let W=oe.value.trim();Te({lifeLogNotebookId:W||void 0,diaryNotebookId:W||void 0,quickNoteNotebookId:W||void 0}),w("✓ 目标日记本已更新")})),u.querySelector(".lv-cfg-mobile-mode-select")?.addEventListener("change",W=>{let X=W.target.value;(X==="both"||X==="ball"||X==="topbar"||X==="none")&&(on(X),w("✓ 手机端入口已保存"))}),u.querySelector(".lv-cfg-attach-mode-select")?.addEventListener("change",W=>{let X=W.target.value;Te({quickNoteAttachMode:X}),w("✓ 附件存储策略已保存")})}},{id:"appearance",title:"动态与庆祝",icon:"🎨",render:u=>{u.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);margin-bottom:8px;">
                        🎨 <strong>全生态动态与庆祝效果</strong>：集中管理减弱动态效果与关闭庆祝撒花，对本机全部小驴插件生效，各单插件不再重复设置。
                    </div>
                    <div class="lv-cfg-uiprefs-mount"></div>
                `;let w=u.querySelector(".lv-cfg-uiprefs-mount"),S=typeof y<"u"&&y.LvUiPrefs||null;w&&S&&typeof S.createLvUiPrefsSection=="function"?w.appendChild(S.createLvUiPrefsSection({scope:"ecosystem"})):w&&(w.innerHTML=`
                        <div style="padding:16px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:12px;color:var(--lv-lp-text-sub);">
                            已接入全生态统一偏好键（lv_ui_prefs_v1），支持动效总档（完整/精简/关闭）与庆祝效果自主配置。
                        </div>
                    `)}},{id:"ai",title:"AI 调度中枢",icon:"🤖",render:(u,w)=>{try{Oo().getConfig()}catch{}let S=typeof y<"u"&&y.loadAiRouterConfig||null,z=typeof y<"u"&&y.saveAiRouterConfig||null,F=()=>typeof S=="function"?S():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},ae=J=>{let O=F(),ne=O.preferredProvider||"auto",j=typeof J?.buildAiWaterfallFlowchartHtml=="function"?J.buildAiWaterfallFlowchartHtml(ne):"",oe=typeof J?.buildAiTierCardsHtml=="function"?J.buildAiTierCardsHtml(O,!1):"";u.innerHTML=`
                        <div class="lv-ai-hub-container">
                            <div style="background:rgba(124,58,237,0.06);border:1px solid rgba(124,58,237,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text);">
                                🤖 <strong>全生态统一 AI 调度中枢</strong>：在此配置一次，闪卡拟题、考试分析、打卡解析、罗盘对账等 8 大官方插件<strong>全域即刻生效</strong>。默认五级智能阶梯切换（思源智能体 ➔ 自配密钥 ➔ 本地 Ollama ➔ 免费通道 ➔ 离线规则）。
                            </div>
                            ${j}
                            <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));flex-wrap:wrap;gap:8px;">
                                <div>
                                    <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">首选通道模式</strong>
                                    <span style="font-size:11px;color:var(--lv-lp-text-sub);">优先尝试的 AI 推理后端，异常或离线时自动按上方五级阶梯瀑布降级</span>
                                </div>
                                <select class="lv-cfg-ai-pref-provider" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                    <option value="auto" ${ne==="auto"?"selected":""}>🌊 五级自适应瀑布流 (推荐)</option>
                                    <option value="siyuan" ${ne==="siyuan"?"selected":""}>🟢 优先思源内核智能体</option>
                                    <option value="user_custom" ${ne==="user_custom"?"selected":""}>🔵 优先自填 Key (OpenAI兼容)</option>
                                    <option value="ollama" ${ne==="ollama"?"selected":""}>🟣 优先本地 Ollama (100%离线)</option>
                                    <option value="public_free" ${ne==="public_free"?"selected":""}>🌐 优先免密免费通道</option>
                                    <option value="rule_fallback" ${ne==="rule_fallback"?"selected":""}>⚡ 强制纯离线规则 (无网络)</option>
                                </select>
                            </div>
                            ${oe}
                        </div>
                    `;let W=()=>{if(typeof S!="function"||typeof z!="function")return;let X=S(),ue=u.querySelector(".lv-cfg-ai-pref-provider")?.value||"auto",ye=u.querySelector(".lv-cfg-ai-custom-url")?.value.trim()||void 0,ke=u.querySelector(".lv-cfg-ai-custom-key"),Le=ke?.value.trim()||"",D=u.querySelector(".lv-cfg-ai-custom-model")?.value.trim()||void 0,V=u.querySelector(".lv-cfg-ai-ollama-url")?.value.trim()||void 0,ee=!!u.querySelector(".lv-cfg-ai-public-free-toggle")?.checked;if(Le){let C=typeof y<"u"&&y.saveTier2SecretToHost||null;(typeof C=="function"?Promise.resolve(C(Le)):Rn(Le)).then(k=>{if(k?.ok){try{if(typeof Ne<"u"){let Z=Ne.getItem("lv_ai_router_config_v1");if(Z){let Q=JSON.parse(Z);Q?.userCustom&&"apiKey"in Q.userCustom&&(delete Q.userCustom.apiKey,Q.userCustom.hasSecret=!0,Ne.setItem("lv_ai_router_config_v1",JSON.stringify(Q)))}}}catch{}let I=S();I?.userCustom&&delete I.userCustom.apiKey,I.userCustom={...I.userCustom||{},hasSecret:!0,secretSlot:"lv_ai_secret_tier2_apikey"},z(I),ke&&(ke.value="",ke.placeholder="•••••••• (已安全存入思源密钥库，留空保持不变)",ke.setAttribute("data-has-secret","true"))}}).catch(()=>{})}let c=!!(typeof y<"u"&&y.hasTier2SecretConfigured?.());X.preferredProvider=ue==="auto"?void 0:ue,X.userCustom={...X.userCustom||{},baseUrl:ye,model:D,hasSecret:c,secretSlot:"lv_ai_secret_tier2_apikey"},delete X.userCustom.apiKey,X.ollama={...X.ollama||{},baseUrl:V},X.publicFree={...X.publicFree||{},enabled:ee},z(X)};J?.attachAiHubEventListeners?.(u,W,w)},le=L.getAiHubUi?.();if(le&&typeof le.buildAiWaterfallFlowchartHtml=="function"){ae(le);return}if(u.innerHTML=`
                    <div class="lv-ai-hub-container">
                        <div style="background:rgba(124,58,237,0.06);border:1px solid rgba(124,58,237,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text);">
                            🤖 <strong>全生态统一 AI 调度中枢</strong>：在此配置一次，闪卡拟题、考试分析、打卡解析、罗盘对账等 8 大官方插件<strong>全域即刻生效</strong>。默认五级智能阶梯切换（思源智能体 ➔ 自配密钥 ➔ 本地 Ollama ➔ 免费通道 ➔ 离线规则）。
                        </div>
                        <div class="lv-ai-hub-loading" style="padding:28px 16px;text-align:center;border-radius:10px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.12));color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;">
                            ⏳ 正在加载 AI 调度中枢…
                        </div>
                    </div>
                `,typeof L.loadAiHubUi=="function")L.loadAiHubUi().then(J=>{if(!(!u.isConnected||e!=="ai"))if(J&&typeof J.buildAiWaterfallFlowchartHtml=="function")ae(J);else{let O=u.querySelector(".lv-ai-hub-loading");O&&(O.textContent="⚠️ AI 调度中枢分包暂不可用，请检查插件资源目录后重试。")}}).catch(()=>{if(!u.isConnected||e!=="ai")return;let J=u.querySelector(".lv-ai-hub-loading");J&&(J.textContent="⚠️ 暂无法加载 AI 调度中枢（离线或分包加载失败），请稍后重试。")});else{let J=u.querySelector(".lv-ai-hub-loading");J&&(J.textContent="⚠️ AI 调度中枢分包加载接口未就绪，请更新底座后重试。")}}},{id:"notice",title:"通知与免打扰",icon:"🔕",render:(u,w)=>{let S=it(),z=Xt(),F=N.getMutedCategories?N.getMutedCategories():[],ae=N.getHistory(),le=N.getUnreadCount();u.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);">
                        🔕 <strong>四级渐进降噪与长效免打扰</strong>：微动效 ➔ 瞬时微胶囊 ➔ 交互卡片 ➔ 静默留档。支持按分类长效静音或开启全局专注。
                    </div>
                    <div style="display:flex;flex-direction:column;gap:12px;">
                        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:13px;color:var(--lv-lp-text);display:block;">🌙 全局专注模式</strong>
                                <span style="font-size:11.5px;color:var(--lv-lp-text-sub);">${S?`当前处于专注模式（静音至 ${new Y(z).toTimeString().slice(0,5)}）`:"开启后全生态交互卡片与微胶囊将静音留存至历史，不打扰沉浸思考"}</span>
                            </div>
                            <button type="button" class="lv-qw-tag-chip lv-cfg-toggle-focus-btn" style="padding:4px 12px;font-size:12px;font-weight:600;${S?"color:#ef4444;background:rgba(239,68,68,0.08);":"color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);"}">
                                ${S?"退出专注模式":"开启专注模式"}
                            </button>
                        </div>
                        <div style="display:flex;flex-direction:column;gap:6px;">
                            <div style="display:flex;align-items:center;justify-content:space-between;">
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);">🔕 已设免打扰提醒分类 (${F.length})</strong>
                                ${F.length>0?'<button type="button" class="lv-qw-tag-chip lv-cfg-clear-all-mute-btn" style="padding:2px 8px;font-size:11px;color:#ef4444;">清空全部免打扰</button>':""}
                            </div>
                            ${F.length===0?`
                                <div style="padding:14px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));font-size:12px;color:var(--lv-lp-text-sub);text-align:center;">当前无任何被静音的分类，所有生态提醒均正常送达。</div>
                            `:`
                                <div style="display:flex;flex-direction:column;gap:4px;">
                                    ${F.map(J=>`
                                        <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));font-size:12px;">
                                            <div>
                                                <strong style="color:var(--lv-lp-text);">${M(J.category)}</strong>
                                                <span style="font-size:11px;color:var(--lv-lp-text-sub);margin-left:8px;">静音至 ${M(J.untilStr)}</span>
                                            </div>
                                            <button type="button" class="lv-qw-tag-chip lv-cfg-unmute-cat-btn" data-cat="${M(J.category)}" style="padding:2px 8px;font-size:11px;color:var(--lv-lp-accent);">解除静音</button>
                                        </div>
                                    `).join("")}
                                </div>
                            `}
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">通知中心收件箱历史</strong>
                                <span style="font-size:11.5px;color:var(--lv-lp-text-sub);">已留存 ${ae.length} 条通知记录 · 其中 ${le} 条未读</span>
                            </div>
                            <div style="display:flex;gap:6px;">
                                <button type="button" class="lv-qw-tag-chip lv-cfg-mark-all-read-btn" style="padding:3px 9px;font-size:11.5px;color:var(--lv-lp-accent);">全部标记已读</button>
                                <button type="button" class="lv-qw-tag-chip lv-cfg-clear-history-btn" style="padding:3px 9px;font-size:11.5px;color:#ef4444;">清空历史记录</button>
                            </div>
                        </div>
                    </div>
                `,u.querySelector(".lv-cfg-toggle-focus-btn")?.addEventListener("click",()=>{if(it())en(),pe(8),w("已退出专注模式");else{let J=new Y,O=new Y(J);O.setHours(23,0,0,0),O.getTime()<=J.getTime()&&O.setTime(J.getTime()+2*36e5),Jt(O.getTime()),pe(10),w(`已开启专注模式至 ${O.toTimeString().slice(0,5)}`)}r("notice",u,w),Be()}),u.querySelectorAll(".lv-cfg-unmute-cat-btn").forEach(J=>{J.addEventListener("click",()=>{let O=J.getAttribute("data-cat");O&&(N.clearCategoryMute(O),w(`已恢复「${O}」正常提醒`),r("notice",u,w))})}),u.querySelector(".lv-cfg-clear-all-mute-btn")?.addEventListener("click",()=>{F.forEach(J=>N.clearCategoryMute(J.category)),w("已清空全部免打扰设置"),r("notice",u,w)}),u.querySelector(".lv-cfg-mark-all-read-btn")?.addEventListener("click",()=>{N.markAllRead(),w("已全部标为已读"),r("notice",u,w),Be()}),u.querySelector(".lv-cfg-clear-history-btn")?.addEventListener("click",()=>{N.clearHistory(),w("已清空通知历史记录"),r("notice",u,w),Be()})}},{id:"automation",title:"自动化联动",icon:"🔄",render:(u,w)=>{let S=Rt.getRules();u.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);">
                        🔄 <strong>跨插件智能自动化规则 (IFTTT)</strong>：罗盘统一纳管各插件注册的跨插件联动事件。
                    </div>
                    <div style="display:flex;flex-direction:column;gap:8px;">
                        ${S.length===0?`
                            <div style="padding:20px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));font-size:12px;color:var(--lv-lp-text-sub);text-align:center;">
                                暂无活跃的跨插件自动化规则。<br><span style="font-size:11px;opacity:0.8;">打卡、闪卡、拾遗等插件在启动并开启对应联动时，规则将在此自动聚合管控。</span>
                            </div>
                        `:S.map(z=>`
                            <label style="padding:9px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;">
                                <div style="display:flex;flex-direction:column;gap:2px;min-width:0;">
                                    <strong style="font-size:13px;color:var(--lv-lp-text);">${M(z.name)}</strong>
                                    <span style="font-size:11px;color:var(--lv-lp-text-sub);">${M(z.desc||`${z.triggerSource} ➔ ${z.actionPlugin}`)}</span>
                                </div>
                                <input type="checkbox" class="lv-cfg-rule-toggle" data-rule-id="${M(z.id)}" ${z.enabled?"checked":""} style="cursor:pointer;flex-shrink:0;width:18px;height:18px;" />
                            </label>
                        `).join("")}
                    </div>
                `,u.querySelectorAll(".lv-cfg-rule-toggle").forEach(z=>{z.addEventListener("change",()=>{let F=z.getAttribute("data-rule-id");F&&(Rt.toggleRule(F,!!z.checked),w(z.checked?"✓ 规则已启用":"✓ 规则已停用"))})})}}],x=[...h,...ca],q=x.find(u=>u.id===e)||x[0];q&&(e=q.id);let $=n.querySelector(".lv-cfg-sidebar"),A=n.querySelector(".lv-cfg-panel"),P=()=>{$&&($.innerHTML=x.map(u=>`
            <button type="button" class="lv-cfg-tab-btn ${u.id===e?"active":""}" data-cfg-tab="${u.id}">
                <span>${u.icon}</span>
                <span>${M(u.title)}</span>
                ${u.badge?`<span style="font-size:10px;padding:1px 5px;border-radius:10px;background:rgba(37,99,235,0.1);color:#2563eb;margin-left:auto;">${M(u.badge)}</span>`:""}
            </button>
        `).join(""),$.querySelectorAll(".lv-cfg-tab-btn").forEach(u=>{u.addEventListener("click",()=>{let w=u.getAttribute("data-cfg-tab");w&&w!==e&&(pe(6),e=w,P(),B())})}))},B=()=>{if(!A)return;A.innerHTML="";let u=x.find(w=>w.id===e)||x[0];u&&u.render(A,s)};P(),B()}function An(){if(typeof m>"u")return;try{ze?.pop?.("lv-sponsor-modal")}catch{}let t=m.getElementById("lv-sponsor-modal-mask");if(t)try{t.remove()}catch{}let n=`${L.resolveLvAssetBase?L.resolveLvAssetBase():"./"}lv-sponsor-card.png`,a=m.createElement("div");a.id="lv-sponsor-modal-mask",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","为小飞驴投喂 Token 算力"),a.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.58);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;animation:lvNoticeFadeIn 0.16s ease-out both;";let i=m.createElement("div");i.style.cssText="position:relative;background:var(--lv-lp-card-bg,#ffffff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));border-radius:18px;box-shadow:0 20px 48px -12px rgba(15,23,42,0.28);max-width:min(92vw,680px);max-height:min(92vh,840px);overflow-y:auto;padding:20px 22px;display:flex;flex-direction:column;align-items:center;gap:14px;box-sizing:border-box;",i.innerHTML=`
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;">
            <div style="display:flex;align-items:center;gap:8px;">
                <span style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:8px;background:rgba(234,179,8,0.15);color:#eab308;font-size:16px;">⚡</span>
                <strong style="font-size:15px;color:var(--lv-lp-text,#0f172a);">为小飞驴投喂 Token 算力</strong>
            </div>
            <button type="button" class="lv-sponsor-close-btn" style="border:none;background:var(--lv-lp-panel-bg,#f1f5f9);color:var(--lv-lp-text-sub,#64748b);min-width:36px;min-height:36px;width:36px;height:36px;border-radius:50%;cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;" title="关闭">✕</button>
        </div>
        <div style="font-size:12px;color:var(--lv-lp-text-sub,#64748b);line-height:1.55;text-align:center;max-width:560px;">
            小飞驴全生态 8 大插件由独立开发者业余倾力打磨。您的每一份投喂，都将直接转化为源源不断的 Token 算力、模型测试与功能进化动力！
        </div>
        <div class="lv-sponsor-img-box" style="width:100%;display:flex;justify-content:center;border-radius:12px;overflow:hidden;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
            <img class="lv-sponsor-img" src="${M(n)}" alt="小飞驴生态投喂 Token 赞助码" style="width:100%;max-width:620px;height:auto;display:block;border-radius:12px;" />
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;padding-top:2px;flex-wrap:wrap;gap:8px;">
            <span style="font-size:11px;color:var(--lv-lp-text-sub,#94a3b8);">📱 打开微信 / 支付宝 [扫一扫] 直接投喂 · 点击空白处或 Esc 键关闭</span>
            <button type="button" class="lv-pop-sub-btn lv-sponsor-done-btn" style="padding:5px 16px;font-size:12px;font-weight:600;border-radius:8px;background:var(--lv-lp-panel-bg,#f1f5f9);color:var(--lv-lp-text,#0f172a);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));cursor:pointer;">✕ 关闭</button>
        </div>
    `;let l=i.querySelector(".lv-sponsor-img"),s=i.querySelector(".lv-sponsor-img-box");l&&s&&l.addEventListener("error",()=>{s.innerHTML=`<div style="padding:20px;text-align:center;font-size:13px;line-height:1.7;color:var(--lv-lp-text,#0f172a);">感谢支持小飞驴生态！暂未加载赞助二维码，欢迎加入官方交流反馈群 <strong>${M(je)}</strong> 或联系邮箱 <strong>${M(Ht)}</strong>。</div>`}),a.appendChild(i),m.body.appendChild(a);let r=null,o=!1,v=E=>{if(!(E.isComposing||E.keyCode===229)&&E.key==="Escape"){if(E.defaultPrevented)return;let h=ze?.top?.();if(h&&h.id!=="lv-sponsor-modal")return;E.preventDefault?.(),E.stopPropagation?.(),E.stopImmediatePropagation?.(),d()}},d=()=>{try{r?.()}catch{}r=null;try{ze?.pop?.("lv-sponsor-modal")}catch{}if(o){o=!1;try{m.removeEventListener("keydown",v,!0)}catch{}}try{a.remove()}catch{}};typeof ze?.push=="function"?r=ze.push({id:"lv-sponsor-modal",type:"dialog",layer:"modal",dismiss:()=>(d(),!0)}):(o=!0,m.addEventListener("keydown",v,!0)),mt(a,d),i.querySelector(".lv-sponsor-close-btn")?.addEventListener("click",d),i.querySelector(".lv-sponsor-done-btn")?.addEventListener("click",d)}function $o(){try{let t=typeof globalThis<"u"?globalThis:null,e=typeof y<"u"?y:null,n=typeof t?.require=="function"?t.require:typeof e?.require=="function"?e.require:null;if(typeof n=="function")try{let i=n("siyuan");if(i)return i}catch{}let a=ht("siyuan");if(a)return a;if(t?.siyuan)return t.siyuan;if(e?.siyuan)return e.siyuan}catch{}return null}async function Ca(t){if(!t||!t.notebookId)return!1;try{let n=$o()?.openDocTreeMenu;if(typeof n=="function")return!!await n({items:[{notebookId:t.notebookId,id:t.docId}],position:t.position})}catch(e){console.warn("[lvKit] showDocTreeNativeMenu 调用失败:",e)}return!1}async function Aa(t){try{let n=$o()?.openAssetPicker;if(typeof n=="function"){let a=await n(t||{});return a&&typeof a.path=="string"?{path:a.path}:null}}catch(e){console.warn("[lvKit] openNativeAssetPicker 调用失败:",e)}return null}function Hn(){let t=je;try{let i=(typeof _e<"u"?_e:null)||(typeof y<"u"?y.navigator:null);i&&i.clipboard&&typeof i.clipboard.writeText=="function"&&i.clipboard.writeText(t).catch(()=>{})}catch{}let e="tencent://groupwpa/?subcmd=all&param=7B2267726F757055696E223A3837313730373733352C2274696D655374616D70223A313533353435333830307D",n=`https://qm.qq.com/cgi-bin/qm/qr?k=1&jump_from=webapi&authKey=1&group_code=${t}`,a=!1;try{let i=ht("electron");if(!i&&typeof y<"u"&&y.require)try{i=y.require("electron")}catch{}let l=i?.shell||(y?.require?y.require("electron")?.shell:null);l&&typeof l.openExternal=="function"&&(l.openExternal(e).catch(()=>{l.openExternal(n).catch(()=>{})}),a=!0)}catch{}if(!a&&typeof y<"u")try{let i=m.createElement("iframe");i.style.display="none",i.src=e,m.body.appendChild(i),Ee(()=>{try{i.remove()}catch{}},2e3)}catch{try{y.open(e,"_blank")}catch{}}N.capsule({source:"小驴罗盘",message:`✓ 已复制 QQ 群号 ${t}，正在呼起 QQ 客户端申请加群…`,duration:3500,level:"success",archive:!1})}let ft="",Mt=0,Gt=[],To=0;async function Qe(t=!1,e){let n=Y.now();if(!t&&!e&&Gt.length>0&&n-To<3e4)return Gt;let a=e??ge;try{let l=(await a("/api/notebook/lsNotebooks",{}))?.data?.notebooks;if(Array.isArray(l)&&l.length>0){let s=l.filter(r=>r&&r.id&&!r.closed).map(r=>({id:String(r.id).trim(),name:String(r.name||r.id)}));return e||(Gt=s,To=n),s}}catch{}return e?[]:Gt}async function Dn(t){let e=Oe(),n=e.lifeLogNotebookId?.trim()||e.diaryNotebookId?.trim()||e.quickNoteNotebookId?.trim();if(n)return n;let a=t??ge,i=Y.now();try{if(typeof y<"u"){let l=y,s=l.siyuan?.storage?.["local-dailynoteid"]||l.siyuan?.config?.note?.dailyNote?.notebook||l.siyuan?.config?.general?.dailyNote?.notebook;if(s&&typeof s=="string"&&s.trim())return t||(ft=s.trim(),Mt=i),s.trim();let o=We()?.getItem("local-dailynoteid");if(o&&typeof o=="string"&&o.trim())return t||(ft=o.trim(),Mt=i),o.trim()}}catch{}if(!t&&ft&&i-Mt<6e4)return ft;try{let l=await a("/api/query/sql",{stmt:"SELECT box FROM blocks WHERE type='d' AND (ial LIKE '%custom-dailynote-%' OR hpath LIKE '%/daily note/%' OR hpath LIKE '%/日记/%') AND box != '' AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' AND content NOT LIKE '%(Conflicted%' AND hpath NOT LIKE '%(冲突%' AND hpath NOT LIKE '%conflict%' AND hpath NOT LIKE '%(Conflicted%' ORDER BY updated DESC LIMIT 1"});if(l.code===0&&Array.isArray(l.data)&&l.data[0]?.box){let s=String(l.data[0].box).trim(),o=(await Qe(!1,t)).find(v=>v.id===s&&!/管家|人脉|题库|闪卡|拾遗|生态|空间|exam|contacts|home|checkin|glean/i.test(v.name));if(o&&o.id)return t||(ft=o.id,Mt=i),o.id}}catch{}try{let l=await Qe(!1,t);if(l.length>0){let s=l.find(r=>/^(日记|Daily|Journal|我的笔记|默认)/i.test(r.name))||l.find(r=>/日记|daily\s*note|journal/i.test(r.name)&&!/管家|人脉|题库|闪卡|拾遗|生态|空间|exam|contacts|home|checkin|glean/i.test(r.name))||l.find(r=>!/管家|人脉|题库|闪卡|拾遗|生态|空间|exam|contacts|home|checkin|glean/i.test(r.name))||l[0];if(s&&s.id)return t||(ft=s.id,Mt=i),s.id}}catch{}return""}async function Ke(t){if(!t)return!1;let e=Fe();try{let n=y.siyuan,a=y.__LV_HOST_API__,i=a?.app||n?.app||y.siyuanApp;if(e){if(typeof a?.openMobileFileById=="function")return await a.openMobileFileById(i,t),!0;if(typeof n?.mobile?.tabs?.open=="function")return await n.mobile.tabs.open({id:t}),!0;if(typeof y.openMobileFileById=="function")return await y.openMobileFileById(i,t),!0;{let s=ht("siyuan");if(s&&typeof s.openMobileFileById=="function")return await s.openMobileFileById(i,t),!0}}else{if(typeof a?.openTab=="function")return await a.openTab({app:i,doc:{id:t}}),!0;if(typeof y.openTab=="function")return await y.openTab({app:i,doc:{id:t}}),!0;{let s=ht("siyuan");if(s&&typeof s.openTab=="function")return await s.openTab({app:i,doc:{id:t}}),!0}}let l=y.siyuanContacts;if(l&&typeof l.openPerson=="function"&&await l.openPerson(t))return!0;if(typeof m<"u"&&m.body&&typeof m.createElement=="function"){let s=m.createElement("a");return s.href=`siyuan://blocks/${t}`,s.style.display="none",m.body.appendChild(s),s.click(),s.remove(),!0}}catch(n){console.warn("[LvLaunchpad] openDocumentById failed:",n)}return!1}async function Ha(t,e){if(!t)return!1;let n=Fe();try{let a=y.siyuan,i=y.__LV_HOST_API__,l=i?.app||a?.app||y.siyuanApp;if(!n){let s=i?.openTab||y.openTab;if(typeof s=="function")return await s({app:l,doc:{id:e||t,action:["cb-get-hl","cb-get-focus"]},blockId:t!==e?t:void 0}),!0}}catch{}return Ke(t)}async function Io(){let t=L.getMuteSyncBag?.(),e=L.NOTICE_MUTE_FILE_PATH||"/data/storage/petal/xiaolv-suite/notice-mute.json";if(!t||typeof y>"u"||t.hasSyncedMuteFromDisk)return;let n=globalThis;if(!(typeof n.process<"u"&&(n.process.env?.NODE_ENV==="test"||n.process.env?.VITEST))){t.hasSyncedMuteFromDisk=!0;try{let a=null;if(typeof Ue=="function")try{let r=await Ue("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:e})});if(r.status===200){let o=await r.text();try{a=JSON.parse(o)}catch{}}}catch{}if(!a)try{let r=await ge("/api/file/getFile",{path:e});if(r)if(r.code===0&&r.data){let o=typeof r.data=="string"?r.data:JSON.stringify(r.data);try{a=JSON.parse(o)}catch{}}else typeof r.code>"u"&&typeof r=="object"&&(a=r)}catch{}if(!a||typeof a!="object"||Array.isArray(a))return;let i=Y.now(),l=L.loadMuteUntilMap?.()||{},s=!1;for(let[r,o]of Object.entries(a))t.pendingDeletedMuteKeys.has(r)||typeof o=="number"&&Number.isFinite(o)&&o>i&&(!l[r]||o>l[r])&&(l[r]=o,s=!0);s&&L.saveMuteUntilMap?.(l,!1)}catch{t.hasSyncedMuteFromDisk=!1}}}function Mo(t){let e=L.getMuteSyncBag?.(),n=L.NOTICE_MUTE_FILE_PATH||"/data/storage/petal/xiaolv-suite/notice-mute.json";if(!e||typeof y>"u")return;let a=globalThis;typeof a.process<"u"&&(a.process.env?.NODE_ENV==="test"||a.process.env?.VITEST)||(e.diskMuteSyncTimer&&Ce(e.diskMuteSyncTimer),e.diskMuteSyncTimer=Ee(async()=>{if(e.diskMuteSyncTimer=null,e.isDiskMuteSyncInFlight){e.pendingResyncMap={...t};return}e.isDiskMuteSyncInFlight=!0;let i=new Set(e.pendingDeletedMuteKeys);try{let l={};if(typeof Ue=="function")try{let v=await Ue("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:n})});if(v.status===200){let d=await v.text();try{let E=JSON.parse(d);E&&typeof E=="object"&&!Array.isArray(E)&&(l=E)}catch{}}}catch{}let s=Y.now(),r={};for(let[v,d]of Object.entries(l))e.pendingDeletedMuteKeys.has(v)||typeof d=="number"&&Number.isFinite(d)&&d>s&&(r[v]=d);for(let[v,d]of Object.entries(t))typeof d=="number"&&Number.isFinite(d)&&d>s&&(r[v]=Math.max(r[v]??0,d));let o=JSON.stringify(r,null,2);if(typeof FormData<"u"&&typeof Blob<"u"&&typeof Ue=="function"){let v=new FormData;v.append("path",n),v.append("file",new Blob([o],{type:"application/json"}),"notice-mute.json"),await Ue("/api/file/putFile",{method:"POST",body:v});for(let d of i)e.pendingDeletedMuteKeys.delete(d)}}catch{}finally{if(e.isDiskMuteSyncInFlight=!1,e.pendingResyncMap){let l=e.pendingResyncMap;e.pendingResyncMap=null,Mo(l)}}},400))}function Da(t){if(typeof y>"u"||typeof m>"u"||!m.body||typeof Bn>"u")return()=>{};let e=y,n=e.__LV_MODAL_HARMONIZER__||(e.__LV_MODAL_HARMONIZER__={obs:null,refCount:0,sweepStopped:!1,sweepTimer:null,processedEls:null,recentSigs:null,hiddenEls:new Map});n.refCount++;let a="#lv-notice-host, #lv-launchpad-sheet-mask, #lv-launchpad-mobile-ball, #lv-launchpad-mobile-entry, #lvLaunchpadDesktopEntry, #lv-desktop-launchpad-popover";n.processedEls||(n.processedEls=new WeakSet),n.recentSigs||(n.recentSigs=new Map),n.hiddenEls||(n.hiddenEls=new Map);let i=n.processedEls,l=n.recentSigs,s=n.hiddenEls,r=x=>{try{return!!x.closest?.(a)}catch{return!1}},o=x=>{try{let q=typeof m<"u"?m.activeElement:null;if(q&&Zt(x,q)||typeof x.querySelector=="function"&&x.querySelector("textarea, input[type=text], input[type=search], [contenteditable=true], .protyle-wysiwyg")||typeof x.matches=="function"&&x.matches(":hover"))return!0}catch{}return!1},v=()=>{if(n.sweepStopped=!0,n.sweepTimer!==null){try{Ce(n.sweepTimer)}catch{}n.sweepTimer=null}for(let[x,q]of s.entries())try{x.classList?.remove?.("lv-ext-modal-hidden"),x.style&&(q.display?x.style.display=q.display:(x.style.removeProperty?.("display"),x.style.display==="none"&&(x.style.display="")),q.pointerEvents?x.style.pointerEvents=q.pointerEvents:(x.style.removeProperty?.("pointer-events"),x.style.pointerEvents==="none"&&(x.style.pointerEvents="")))}catch{}s.clear(),n.processedEls=new WeakSet};n.restoreHidden=v;let d=x=>{if(at().externalModalHarmonizer!==!1)try{n.processedEls?.add(x);let q=(x.textContent||"").replace(/\s+/g," ").trim();if(q&&!q.includes("小驴全家桶")&&!q.includes("小驴罗盘")){let P=q.replace(/\d+\s*个提醒/g," ").replace(/稍后处理/g," ").replace(/\s+/g," ").trim()||q,B=P.length>70?P.slice(0,70)+"…":P,u=B.slice(0,40),w=Y.now();try{for(let[S,z]of l)w-z>6e4&&l.delete(S)}catch{}l.has(u)||(l.set(u,w),t.post({id:`sy_ext_${Y.now()}_${Math.random().toString(36).slice(2,6)}`,mode:"card",source:"日程与任务",category:"external-reminder",title:"日程提醒已由罗盘统一收拢",message:B,level:"info",createdAt:Y.now(),repeatCount:1,read:!1,actions:[{label:"查看罗盘",primary:!0,onClick:()=>Se().open(),dismissAfterClick:!0}]}))}let $=x.querySelector('.tm-calendar-reminder-close, [data-tm-semantic-action="close"], [data-tm-penalty-action="close"], .tm-semantic-date-confirm-close');$&&typeof $.click=="function"?Ee(()=>{try{$.click()}catch{}},60):(s.has(x)||s.set(x,{display:x.style?.display||"",pointerEvents:x.style?.pointerEvents||""}),x.classList?.add?.("lv-ext-modal-hidden"),x.style?.setProperty?.("display","none","important"),x.style?.setProperty?.("pointer-events","none","important"))}catch{}},E=()=>{try{if(at().externalModalHarmonizer===!1||typeof m>"u"||m.hidden)return;let x=m.body;if(!x||typeof x.querySelectorAll!="function"||!(typeof x.querySelector=="function"?!!x.querySelector(".b3-dialog--open, .tm-remind-modal, .tm-semantic-date-confirm-modal, .tm-calendar-reminder-toast, .tm-prompt-modal, [data-tm-semantic-summary]"):!0))return;x.querySelectorAll(".tm-remind-modal, .tm-semantic-date-confirm-modal, .tm-calendar-reminder-toast, .tm-prompt-modal, [data-tm-semantic-summary]").forEach(u=>{if(!(n.processedEls?.has(u)||r(u)||o(u))){if(u.classList?.contains?.("tm-prompt-modal")){let w=u.textContent||"";if(!(w.includes("个提醒")&&w.includes("稍后处理")))return}d(u)}});let A=u=>u.includes("tm-")||u.includes("task-horizon")||/remind|notif|alert|popup|dialog|modal/i.test(u),P=[],B=x.children;for(let u=0;u<B.length;u++){let w=B[u];if(!w||w.nodeType!==1)continue;let S=`${w.className||""} ${w.id||""}`;if(!A(S))continue;P.push(w);let z=w.children;for(let F=0;F<z.length;F++){let ae=z[F];if(!ae||ae.nodeType!==1)continue;let le=`${ae.className||""} ${ae.id||""}`;A(le)&&P.push(ae)}}for(let u of P){if(n.processedEls?.has(u)||r(u)||o(u))continue;let w=u.textContent||"";w.includes("个提醒")&&w.includes("稍后处理")&&(w.includes("小驴全家桶")||w.includes("小驴罗盘")||w.includes("小驴通知中心")||d(u))}}catch{}},h=x=>{if(!(n.sweepStopped||at().externalModalHarmonizer===!1))try{n.sweepTimer=Ee(()=>{n.sweepTimer=null,!(n.sweepStopped||at().externalModalHarmonizer===!1)&&((typeof m>"u"||!m.hidden)&&E(),h(1e4))},x)}catch{}};if(n.resume=()=>{at().externalModalHarmonizer!==!1&&(n.sweepStopped=!1,h(200))},!n.obs){at().externalModalHarmonizer!==!1&&h(1200),n.obs=new Bn(x=>{if(at().externalModalHarmonizer!==!1&&!(typeof m<"u"&&m.hidden))for(let q of x)q.addedNodes?.forEach?.($=>{let A=$;if(!A||typeof A.querySelector!="function"||n.processedEls?.has(A)||r(A)||o(A))return;let P=`${A.className||""} ${A.id||""}`;if(!(A.classList?.contains?.("b3-dialog--open")||A.classList?.contains?.("tm-remind-modal")||A.classList?.contains?.("tm-semantic-date-confirm-modal")||P.includes("tm-")||P.includes("task-horizon")||/remind|notif|alert|popup|dialog|modal/i.test(P)))return;let u=A.textContent||"";if(u.includes("小驴全家桶")||u.includes("小驴罗盘")||u.includes("小驴通知中心"))return;(A.querySelector?.(".tm-semantic-date-confirm-box, [data-tm-semantic-summary]")||A.classList?.contains?.("tm-remind-modal")||A.classList?.contains?.("tm-semantic-date-confirm-modal")||u.includes("个提醒")&&u.includes("稍后处理"))&&d(A)})});try{n.obs.observe(m.body,{childList:!0,subtree:!1})}catch{}}return()=>{if(n.refCount--,n.refCount<=0&&n.obs){try{n.obs.disconnect()}catch{}n.obs=null,v(),delete e.__LV_MODAL_HARMONIZER__}}}return{version:Ro,ensureDesktopStyles:no,openJoinQqGroup:Hn,showDocTreeNativeMenu:Ca,openNativeAssetPicker:Aa,listOpenNotebooks:Qe,resolveDailyNotebookId:Dn,openDocumentById:Ke,openBlockById:Ha,wireExternalModalHarmonizer:Da,syncMuteUntilFromDisk:Io,scheduleSaveMuteUntilToDisk:Mo,buildInboxDrawerHtml:yo,buildLaunchpadPopoverHtml:xn,openDesktopLaunchpadPopover:xo,openDesktopLaunchpadPopoverImpl:wo,openMobileSheet:ko,openMobileSheetImpl:Lo,openPluginBazaarSettings:So,openTaskManager:Wt,openNewTask:Vt,reloadUI:Ln,randomWalk:Tt,compressAndPutImageFile:qo,openEcosystemRestoreDialog:In,lvConfirm:Ia,lvPrompt:Ma,openClipPreviewModal:Mn,pasteToDailyNote:Qt,mountQuickModal:ut,openQuickNoteDialog:Ye,openLifeLogDialog:It,openQuickWorkspaceConfig:Cn,openSponsorModal:An,openDiaryBottom:Ze,writeTodayActivityReview:fn,buildDiagnosticReport:ga,findTodayDailyNoteDocIdByFileTree:fo,findTodayDailyNoteProbe:rt,findTodayDailyNoteDocId:xa,findOrCreateTodayDailyNoteDocId:mn,ensureXiaolvDiaryZone:hn,appendMarkdownToDailyNote:nt,appendXiaolvLifeLogToDailyNote:La,queryXiaolvLifeLogs:Ea,parseXiaolvLifeLogBlock:Jn,maybeShowOnboardingCard:la,maybeShowDesktopConvergenceOnboarding:ra,exportBackupFull:Sa,restoreBackupFull:qa}}var Bo={protocol:210,init:_o};try{if(typeof window<"u"){let L=window;L.__LV_KIT_CHUNKS__||(L.__LV_KIT_CHUNKS__={}),L.__LV_KIT_CHUNKS__["lv-kit-compass"]=Bo}}catch{}var ja=Bo;return Ra(Fa);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-compass"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
