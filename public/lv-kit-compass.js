/* lv-kit-compass v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var Dn=Object.defineProperty;var Ia=Object.getOwnPropertyDescriptor;var Ma=Object.getOwnPropertyNames;var Ca=Object.prototype.hasOwnProperty;var Aa=(q,y)=>{for(var m in y)Dn(q,m,{get:y[m],enumerable:!0})},Ha=(q,y,m,Ne)=>{if(y&&typeof y=="object"||typeof y=="function")for(let Y of Ma(y))!Ca.call(q,Y)&&Y!==m&&Dn(q,Y,{get:()=>y[Y],enumerable:!(Ne=Ia(y,Y))||Ne.enumerable});return q};var Da=q=>Ha(Dn({},"__esModule",{value:!0}),q);var Pa={};Aa(Pa,{createCompassChunk:()=>Ho,default:()=>za});var Na=`/* ===== 移动端统一弹射坞（Bottom Sheet · Modern Tactile Glass 2.0）===== */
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
}`;function Ho(q){let y=q.window,m=q.document,Ne=q.localStorage,Y=q.Date||globalThis.Date,_a=q.location,_e=q.navigator,Ue=q.fetch,Ee=q.setTimeout,Ce=q.clearTimeout,Ba=q.setInterval,Ra=q.clearInterval,Oa=q.requestAnimationFrame,ja=q.cancelAnimationFrame,Fa=q.CustomEvent,Me=q.Event,Nn=q.MutationObserver||(typeof globalThis.MutationObserver=="function"?globalThis.MutationObserver:void 0),No=q.PROTOCOL_VERSION??210,Vt=q.safeNodeContains||((n,e)=>{if(!n||!e||typeof n!="object"||typeof e!="object")return!1;let t=n;if(typeof t.contains!="function")return!1;try{if(typeof Node=="function"){let l=n instanceof Node,i=e instanceof Node;if(l&&!i||!i&&typeof e.nodeType!="number")return!1}else if(typeof e.nodeType!="number")return!1;return!!t.contains(e)}catch{return!1}}),tt=q.getTodayKey,We=q.getSafeLocalStorage,M=q.escapeHtml,ze=q.lvSurfaceStack,Ka=q.withDocLock,Yt=q.getNotifyFocusUntil,rt=q.isNotifyFocusActive,Qt=q.setNotifyFocusUntil,Gt=q.clearNotifyFocus,N=q.lvNotify,zn=q.persistSecretToSiyuanSlot,zo=q.getAiHub,it=q.getActivityHub,Zt=q.lvActivity,Xt=q.lvBackup,je=q.LV_FEEDBACK_QQ_GROUP,Ct=q.LV_FEEDBACK_EMAIL,ft=()=>{try{q.openConflictResolverDialog?.()}catch{}},At=q.lvEcosystem,Ua=q.getReconciliationWhitelist,Wa=q.saveReconciliationWhitelist,Va=q.addReconciliationWhitelist,Ya=q.removeReconciliationWhitelist,Qa=q.isReconciliationWhitelisted,Ga=q.formatSyTimestamp,Za=q.formatBlockType,Xa=q.isBenignHomonymTitle,Po=()=>q.getLvAiJudge(),Ja=new Proxy({},{get(n,e){let t=Po(),l=t?.[e];return typeof l=="function"?l.bind(t):l}}),Pn=q.getLaunchpadStates,_n=q.restoreAllHiddenPlugins,$e=q.getLaunchpadHub,el=q.MOBILE_ENTRY_ID,_o=q.DESKTOP_ENTRY_ID,Ze=q.MOBILE_SHEET_ID,Fe=q.isMobileFrontend,pe=q.hapticFeedback,st=q.getMobileEntryMode,Jt=q.setMobileEntryMode,Be=q.refreshEntryBadgeDot,bt=q.getLaunchpadRuntimeBag,nt=q.syncTopBarConvergence,Bo=q.DESKTOP_POPOVER_ID,Ro=q.resetPopoverPressGuard,Bn=q.lvPopoverSafeSwap,Oo=q.getLaunchpadViewMode,jo=q.setLaunchpadViewMode,Fo=q.getLaunchpadActionLimit,Ko=q.setLaunchpadActionLimit,Uo=q.isDesktopPopoverOpen,ge=q.closeDesktopLaunchpadPopover,Wo=(...n)=>q.getAiHubUi?.()?.buildAiWaterfallFlowchartHtml?.(...n)??"",Vo=(...n)=>q.getAiHubUi?.()?.buildAiTierCardsHtml?.(...n)??"",Yo=q.recomputeBallSuppression,tl=q.wireMobileSuppression,Qo=q.armSheetHistory,fe=q.closeMobileSheet,Rn=q.getSearchHistory,en=q.pushSearchHistory,On=q.getRecentTileIds,Re=q.pushRecentTileId,jn=q.resolveIconHref,Ht=q.dismissActiveMobilePluginDialogs,nl=q.showMessage,tn=q.DEFAULT_LIFELOG_CATEGORIES||["生活","工作","运动","阅读","饮食","心情","学习","出行"],Oe=q.getQuickWorkspaceConfig,Te=q.saveQuickWorkspaceConfig,be=q.lvKernelPost,ol=q.createSafeAbortController,al=(...n)=>q.mountLvAiThinkingCard(...n),Go={生活:"🏡",工作:"💼",运动:"🏃",阅读:"📖",饮食:"🍜",心情:"🌤️",学习:"🎓",出行:"🚗",打卡:"⏱️",理财:"💰",健康:"❤️",人脉:"🤝",灵感:"💡"},Zo=n=>Go[n]||"🏷️",gt=q.getCurrentOpenDocInfo,ot=q.getLvEcosystemToggles,ll=q.isXiaoLvHubNotebook,Fn=q.getSharedDailyNoteFlightMap,Kn=q.withDailyNoteLock,Un=q.getXiaolvDiaryZoneConfig,Wn=q.setXiaolvDiaryZoneConfig,Xo=q.escapeKitIalValue,Vn=q.buildXiaolvLifeLogAttrs,Dt=q.getDailyNoteBucket,Yn=q.invalidateTodayDailyNoteCache,Nt=q.escapeSql,Qn=q.parseKitIalMap,Jo=q.parseXiaolvLifeLogBlock,ea=q.formatXiaolvLifeLogText,ta=q.formatXiaolvLifeLogMarkdown,Gn=q.lvOmnisearch,zt=q.lvAutomation,na=q.customConfigSections,rl=q.showDocTreeNativeMenu,il=q.sanitizeFileNameSegment,He=q.lvBlockAssistant,sl=q.getDoubleClickActionId,cl=q.setDoubleClickActionId,nn=q.getTodaySummary,Zn=q.syncEntryOpenState,yt=q.safeRequire||(()=>null),oa=q.queryActiveProtyle||(()=>null),on=()=>{q.ensureStyles?.(),q.injectChunkStyles?.("lv-kit-compass",Na)};if(on(),typeof y<"u")try{Eo()}catch{}function Xn(){if(typeof m>"u"||!m.head||typeof m.createElement!="function")return;let n=`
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
}`,e=m.getElementById("lv-launchpad-desktop-styles");try{let t=e??m.createElement("style");if(e&&e.getAttribute?.("data-lv-ver")==="3.4")return;t.id="lv-launchpad-desktop-styles",t.setAttribute?.("data-lv-ver","3.4"),t.textContent=n+`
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
`,e||m.head.appendChild(t)}catch{}}let aa='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><path d="M17.5 2.5 21.5 6.5 17.5 10.5 13.5 6.5Z" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none"/></svg>',Jn={"siyuan-checkin":'<path d="M8 2v4" fill="none"/><path d="M16 2v4" fill="none"/><rect width="18" height="18" x="3" y="4" rx="2" fill="none"/><path d="M3 10h18" fill="none"/><path d="m9 16 2 2 4-4" fill="none"/>',checkin:'<path d="M8 2v4" fill="none"/><path d="M16 2v4" fill="none"/><rect width="18" height="18" x="3" y="4" rx="2" fill="none"/><path d="M3 10h18" fill="none"/><path d="m9 16 2 2 4-4" fill="none"/>',"siyuan-speed-switch":'<rect x="3" y="3" width="18" height="18" rx="2" fill="none"/><path d="M9 3v18" fill="none"/><path d="m15.5 8-3 4.5h3l-2.5 4.5" fill="none"/>',raikiri:'<rect x="3" y="3" width="18" height="18" rx="2" fill="none"/><path d="M9 3v18" fill="none"/><path d="m15.5 8-3 4.5h3l-2.5 4.5" fill="none"/>',"siyuan-home":'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" fill="none"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" fill="none"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none"/>',"siyuan-glean":'<path d="M12 7v14" fill="none"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" fill="none"/>',glean:'<path d="M12 7v14" fill="none"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" fill="none"/>',"siyuan-exam":'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="none"/><path d="m9 12 2 2 4-4" fill="none"/>',exam:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="none"/><path d="m9 12 2 2 4-4" fill="none"/>',"siyuan-lv-cards":'<rect x="6" y="6" width="14" height="16" rx="2.5" fill="none"/><path d="M4 18V5a2.5 2.5 0 0 1 2.5-2.5H17" fill="none"/><path d="m10 14 2.2 2.2 4.3-4.4" fill="none"/>',cards:'<rect x="6" y="6" width="14" height="16" rx="2.5" fill="none"/><path d="M4 18V5a2.5 2.5 0 0 1 2.5-2.5H17" fill="none"/><path d="m10 14 2.2 2.2 4.3-4.4" fill="none"/>',"siyuan-contacts":'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" fill="none"/><circle cx="9" cy="7" r="4" fill="none"/><path d="M22 21v-2a4 4 0 0 0-3-3.87" fill="none"/><path d="M16 3.13a4 4 0 0 1 0 7.75" fill="none"/>',contacts:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" fill="none"/><circle cx="9" cy="7" r="4" fill="none"/><path d="M22 21v-2a4 4 0 0 0-3-3.87" fill="none"/><path d="M16 3.13a4 4 0 0 1 0 7.75" fill="none"/>',"xiaolv-common":'<rect x="4" y="3" width="16" height="18" rx="2" fill="none"/><path d="m10 10-2 2 2 2" fill="none"/><path d="m14 10 2 2-2 2" fill="none"/><path d="M9 17h6" fill="none"/>',common:'<rect x="4" y="3" width="16" height="18" rx="2" fill="none"/><path d="m10 10-2 2 2 2" fill="none"/><path d="m14 10 2 2-2 2" fill="none"/><path d="M9 17h6" fill="none"/>',"siyuan-quickgate":'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" fill="none"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2s-.7 6.13-6.05 11a22 22 0 0 1-3.95 2z" fill="none"/>',quickgate:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" fill="none"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2s-.7 6.13-6.05 11a22 22 0 0 1-3.95 2z" fill="none"/>'},an={"siyuan-checkin":"#f59e0b",checkin:"#f59e0b","siyuan-speed-switch":"#38bdf8",raikiri:"#38bdf8","siyuan-home":"#10b981",home:"#10b981","siyuan-glean":"#a855f7",glean:"#a855f7","siyuan-exam":"#3b82f6",exam:"#3b82f6","siyuan-lv-cards":"#f43f5e",cards:"#f43f5e","siyuan-contacts":"#f97316",contacts:"#f97316","xiaolv-common":"#14b8a6",common:"#14b8a6","siyuan-quickgate":"#06b6d4",quickgate:"#06b6d4"};function Qe(n,e){return e&&/^#[0-9a-fA-F]{3,8}$/.test(e)?e:(!e||e.startsWith("var(--lv-brand"))&&an[n]?an[n]:"var(--b3-theme-primary)"}function Pt(n,e=16){let t=Jn[n]||'<rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none"/>';return`<svg viewBox="0 0 24 24" width="${e}" height="${e}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:${e}px;height:${e}px;fill:none!important;stroke:currentColor!important;" aria-hidden="true">${t}</svg>`}function eo(n,e=16){let t=jn(n.svgIcon);return t?`<svg viewBox="0 0 24 24" width="${e}" height="${e}" style="width:${e}px;height:${e}px;fill:none!important;stroke:currentColor!important;" aria-hidden="true"><use xlink:href="${t}" href="${t}"></use></svg>`:Pt(n.id,e)}async function mt(n){if(!n)return!1;try{if(typeof _e<"u"&&_e.clipboard&&typeof _e.clipboard.writeText=="function")return await _e.clipboard.writeText(n),!0}catch{}try{let e=yt("electron");if(e?.clipboard&&typeof e.clipboard.writeText=="function")return e.clipboard.writeText(n),!0}catch{}try{if(typeof m<"u"&&m.body){let e=m.createElement("textarea");e.value=n,e.style.position="fixed",e.style.opacity="0",m.body.appendChild(e),e.select();let t=m.execCommand("copy");return e.remove(),t}}catch{}return!1}function to(n){let e=new Y(n),t=new Y,l=e.toDateString()===t.toDateString(),i=String(e.getHours()).padStart(2,"0"),a=String(e.getMinutes()).padStart(2,"0");return l?`${i}:${a}`:`${e.getMonth()+1}/${e.getDate()} ${i}:${a}`}function la(n){let e=new Y(n),t=new Y,l=(a,s)=>a.getFullYear()===s.getFullYear()&&a.getMonth()===s.getMonth()&&a.getDate()===s.getDate();if(l(e,t))return"今天";let i=new Y(t.getTime()-864e5);return l(e,i)?"昨天":`${e.getMonth()+1}/${e.getDate()}`}let Xe="lv_quick_note_draft",ht="lv_quick_note_draft_at",_t="lv_quick_note_target_mode",Je="lv_lifelog_draft",xt="lv_lifelog_draft_at";function wt(n){let e=We();if(!e)return[];try{let t=e.getItem(n),l=t?JSON.parse(t):[];return Array.isArray(l)?l.map(i=>{if(typeof i=="string")return{l:i};if(i&&typeof i=="object"&&typeof i.l=="string"){let a=i;return{l:a.l,b:typeof a.b=="string"?a.b:void 0,bs:Array.isArray(a.bs)?a.bs.filter(s=>typeof s=="string"):void 0}}return null}).filter(i=>i!==null):[]}catch{return[]}}function no(n,e,t,l){let i=We(),a=[{l:e,b:t,bs:l&&l.length>0?l:void 0},...wt(n)].slice(0,8);try{i?.setItem(n,JSON.stringify(a))}catch{}return a}function oo(n){let e=We(),t=wt(n),l=t.shift()||null;try{e?.setItem(n,JSON.stringify(t))}catch{}return l}function ln(){return`lv_lifelog_today_${tt()}`}function rn(){return`lv_quicknote_today_${tt()}`}function ra(){return wt(ln())}function ia(n,e,t){return no(ln(),n,e,t)}function ao(n,e){let t=n[0];if(!t)return'<div class="lv-qw-recent-strip" style="display:none;"></div>';let l="";if(e?.catCounts){let a=new Map;for(let s of n){let r=s.l.match(/^\d{2}:\d{2}\s+(.+?)：/);r&&r[1]&&a.set(r[1],(a.get(r[1])||0)+1)}a.size>0&&(l=` · <span class="lv-qw-cat-count">${[...a.entries()].sort((s,r)=>r[1]-s[1]).slice(0,3).map(([s,r])=>`${M(s)} ${r}`).join(" · ")}</span>`)}let i=t.b?'<button type="button" class="lv-qw-undo-btn" aria-label="撤销最近一条写入" title="从日记中删除刚写入的这条记录">↩ 撤销</button>':"";return`<div class="lv-qw-recent-strip" title="${M(n.map(a=>a.l).join(" | "))}"><span class="lv-qw-strip-text">🕒 今日已记 ${n.length} 条${l} · 最近: ${M(t.l)}</span>${i}</div>`}let sn=!1;async function lo(n,e,t){if(sn)return;let l=wt(n)[0];if(!l)return;let i=Array.from(new Set([l.b,...l.bs||[]].filter(a=>!!a)));if(i.length===0){N.capsule({source:e,message:"该条记录缺少块定位，无法撤销",duration:2200,level:"warn",archive:!1});return}sn=!0;try{let a=0;for(let s of i)try{(await be("/api/block/deleteBlock",{id:s})).code!==0&&(a+=1)}catch{a+=1}a===0?(oo(n),pe(8),N.capsule({source:e,message:`↩ 已撤销：${l.l.slice(0,26)}`,duration:2400,level:"success",archive:!1})):(N.capsule({source:e,message:"撤销失败: 部分块可能已被手动删除",duration:2600,level:"warn",archive:!1}),oo(n)),t?.()}finally{sn=!1}}let cn=!1;async function pn(){if(q.getLvEcosystemToggles?.()?.activityLog&&!cn){cn=!0;try{if(Zt.getTodayRecords().length===0){N.capsule({source:"罗盘",message:"今日暂无生态活动记录",duration:2400,archive:!1});return}let n=Zt.formatAsMarkdown();if(!n||!n.trim()){N.capsule({source:"罗盘",message:"今日暂无生态活动记录",duration:2400,archive:!1});return}let e=!1,t="",l=tt(),i="custom-lv-activity-review-date";try{let a=await be("/api/query/sql",{stmt:`SELECT id, root_id FROM blocks WHERE ial LIKE '%${i}="${l}"%' ORDER BY updated DESC LIMIT 1`}),s=a.code===0&&Array.isArray(a.data)?a.data[0]:null;s?.id&&(await be("/api/block/updateBlock",{id:String(s.id),dataType:"markdown",data:n})).code===0&&(e=!0,t=String(s.root_id||""))}catch{}if(!e){let a=await et(n,void 0,{attrs:{[i]:l}});a.ok&&(e=!0,t=a.docId||"",a.blockId&&await be("/api/attr/setBlockAttrs",{id:a.blockId,attrs:{[i]:l}}).catch(()=>{}))}if(!e)try{let a=y.siyuanCheckin||y.LvHome;a&&typeof a.appendDailyNote=="function"&&(await a.appendDailyNote(n),e=!0)}catch{}if(e)N.capsule({source:"罗盘",message:"📝 已将今日全生态活动写入日记",duration:2800,level:"success",archive:!1,action:t?{label:"看日记",onClick:()=>{Ke(t)}}:{label:"看日记",onClick:()=>{Ge()}}});else{let a=await mt(n);N.capsule({source:"罗盘",message:a?"已复制今日回顾 Markdown，可直接粘贴至日记":"今日回顾已就绪",duration:2800,archive:!1})}}finally{cn=!1}}}function ro(n){if(typeof n.onClick=="function"){try{n.onClick()}catch(e){console.warn("[LvLaunchpad] 穿透结果打开失败:",e);try{N.capsule({source:"穿透搜索",message:"结果打开异常，请重试",duration:2200,level:"warn",archive:!1})}catch{}}return}if(n.linkBlockId){Ke(n.linkBlockId);return}try{N.capsule({source:"穿透搜索",message:"该结果暂不支持直达",duration:2e3,archive:!1})}catch{}}let dn=!1;async function Ge(){if(dn)return;dn=!0;let n=Oe();ge(),fe();try{let e="";try{let s=n.diaryNotebookId?.trim()||"";e=await fn(s||void 0)||""}catch(s){console.warn("[LvLaunchpad] createDailyNote API error:",s)}let t=!!(e&&gt()?.id===e);if(e&&!t)await Ke(e);else if(!e)try{let s=new KeyboardEvent("keydown",{key:"5",code:"Digit5",altKey:!0,bubbles:!0});m.body.dispatchEvent(s),N.capsule({source:"日记",message:"未能直接定位日记文档，已尝试思源原生日记入口 (Alt+5)",duration:2400,level:"warn",archive:!1})}catch{}let l=!1,i=()=>{if(l||typeof m>"u")return!0;let r=(e?m.querySelector(`.layout__wnd--active .protyle:not(.fn__none) .protyle-wysiwyg[data-doc-id="${e}"]`)||m.querySelector(`.protyle:not(.fn__none) .protyle-wysiwyg[data-doc-id="${e}"]`):null)?.closest(".protyle")||oa()||m.querySelector(".protyle:not(.fn__none) .protyle-content, #editor .protyle-content")?.closest(".protyle");if(!r)return!1;let o=r.querySelector(".protyle-scroll__down");o&&o.click();let v=r.querySelector(".protyle-content");v&&(v.scrollTop=v.scrollHeight);try{let d=r.querySelector(".protyle-wysiwyg"),L=d?.lastElementChild,x=L?Array.from(L.querySelectorAll('[contenteditable="true"]')):[],w=(x.length?x[x.length-1]:null)||(L?.getAttribute?.("contenteditable")==="true"?L:null)||L;if(w&&typeof w.focus=="function"){w.focus();let S=y.getSelection?.();if(S){let T=m.createRange();T.selectNodeContents(w),T.collapse(!1),S.removeAllRanges(),S.addRange(T)}l=!e||d?.getAttribute("data-doc-id")===e}}catch{}return l},a=t?[40,220]:[160,420,820,1300];for(let s of a)y.setTimeout(()=>{l||i()},s);N.capsule({source:"日记",message:"⬇️ 已直达今日日记底部",duration:2200,archive:!1,action:{label:"⚡ 记一笔",onClick:()=>Ve()}})}finally{dn=!1}}async function sa(){let n=At.getDiagnostics(),e=r=>String(r).padStart(2,"0"),t=new Y,i=["🐴 小驴生态诊断报告","──────────────────────────────",`⏱ 生成时间：${`${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())} ${e(t.getHours())}:${e(t.getMinutes())}:${e(t.getSeconds())}`}`,`🧭 运行环境：${Fe()?"移动端":"桌面端"}`];try{let r=typeof _e<"u"?String(_e.userAgent):"unknown";i.push(`🌐 UA：${r.length>140?`${r.slice(0,140)}…`:r}`)}catch{}let a="❌ 思源内核不可达（/api/system/version 探测失败，请确认思源已启动）";try{if(typeof Ue=="function"){let r=new AbortController,o=Ee(()=>{try{r.abort()}catch{}},3e3),v=await Ue("/api/system/version",{method:"POST",body:"{}",signal:r.signal});Ce(o);let d=await v.json().catch(()=>null),L=d?.data,x=typeof L=="string"?L:String(L?.version??"");d&&d.code===0?a=`✅ 正常（内核 ${x||"未知版本"}）`:a=`⚠ 内核响应异常（code=${String(d?.code??"?")}）`}}catch{}i.push(`🔗 内核连通：${a}`),i.push(`🧩 协同宿主：${n.coordinatorHost}`),i.push(`🧩 已联结插件（${n.registeredPlugins.length}）：${n.registeredPlugins.join("、")||"无"}`),i.push(`📡 今日活动：${n.todayActivitiesCount} 项`),i.push(`🤖 AI 网关：${n.hasSharedAiConfig?`已配置（${n.sharedAiModel??"未知模型"}）`:"未配置"}`),i.push(`🩺 协议版本：lv-kit v${n.version}`);try{if(Ne){let r=0,o=0;for(let v=0;v<Ne.length;v++){let d=Ne.key(v);d&&d.startsWith("lv_")&&(r+=(Ne.getItem(d)||"").length,o+=1)}i.push(`💾 本地状态：${o} 个 lv_* 键，约 ${(r/1024).toFixed(1)} KB`)}}catch{}let s=At.getRecentErrors();if(i.push("",`🩺 最近错误（${s.length} 条 / 环形上限 50）：`),s.length===0)i.push("  ✅ 无错误记录");else{let r=x=>{if(x?.originLayer==="xiaolv"||x?.originLayer==="siyuan"||x?.originLayer==="third-party")return x.originLayer;let w=`${x?.source||""} ${x?.message||""} ${x?.stack||""}`;return/plugin:(?!siyuan-(?:checkin|home|contacts|glean|lv-cards|exam|speed-switch)|xiaolv-common)[a-z0-9_-]+/i.test(w)||/sy-plugin-enhance|task-horizon/i.test(w)?"third-party":/思源原生|思源官方|思源异常|block not found|正在应用同步改动/i.test(w)&&!/小驴|lv-kit|lv-notice-kit|siyuan-(?:checkin|home|contacts|glean|lv-cards|exam|speed-switch)|xiaolv-common/i.test(w)?"siyuan":"xiaolv"},o=[],v=[],d=[];for(let x of[...s].reverse()){let w=r(x);w==="third-party"?d.push(x):w==="siyuan"?v.push(x):o.push(x)}let L=x=>{let w=new Y(x.ts),S=x?.isSyncTransient||/正在应用同步改动|处理或取消恢复结束后可继续编辑/i.test(String(x?.message||""))?" [同步瞬态]":"";i.push(`  - [${e(w.getMonth()+1)}-${e(w.getDate())} ${e(w.getHours())}:${e(w.getMinutes())}:${e(w.getSeconds())}] [${x.source}]${S}${x.count>1?` ×${x.count}`:""} ${x.message}`),x.stack&&i.push(`      ${String(x.stack).split(`
`).slice(0,2).join(`
      `)}`)};o.length>0&&(i.push(`  [🐴 小驴生态 · ${o.length} 条]`),o.slice(0,10).forEach(L)),v.length>0&&(i.push(`  [🧩 思源内核 · ${v.length} 条]`),v.slice(0,6).forEach(L)),d.length>0&&(i.push(`  [🔌 第三方插件 · ${d.length} 条]`),d.slice(0,5).forEach(L))}return i.push("──────────────────────────────"),i.push(`📮 反馈渠道：QQ 群 ${je} ｜ 邮箱 ${Ct}`),i.push("请将本报告整段一起发送给开发者，即可快速定位问题。"),i.join(`
`)}function un(n){try{let e=Array.isArray(n)?n[0]?.doOperations?.[0]:n?.doOperations?.[0];if(e&&typeof e=="object")return{blockId:typeof e.id=="string"?e.id:void 0,docId:typeof e.rootID=="string"?e.rootID:typeof e.parentID=="string"?e.parentID:void 0}}catch{}return{}}function Bt(n){try{let e=Array.isArray(n)?n[0]?.doOperations:n?.doOperations;if(Array.isArray(e)){let t=e.map(s=>s&&typeof s.id=="string"?s.id:"").filter(Boolean),l=e.find(s=>s&&typeof s.rootID=="string")?.rootID,i=e.find(s=>s&&typeof s.parentID=="string")?.parentID;return{ids:t,docId:typeof l=="string"?l:typeof i=="string"?i:void 0,blockId:t[0]}}}catch{}return{ids:[]}}function Pe(n=new Y){return Lt(n).ymd}function kt(n,e){let t=String(n||"").trim();if(!t)return!1;let l=t.match(/^(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])(?:\d{6})?(?:[-_]|$)/);return l?`${l[1]}-${l[2]}-${l[3]}`===e:!0}function ct(n,e,t){let l=Dt(t?.cacheScope);if(!l.docId&&!l.ymd)return;let i=Pe(t?.now);(l.ymd!==i||l.ymd===n||e&&l.docId?.docId===e)&&Yn(t?.cacheScope)}function vn(n,e,t){let l=Dt(t);if(!l.docId||!l.docId.docId||l.ymd!==n||l.docId.ymd!==n||!kt(l.docId.docId,n))return null;let i=String(e||"").trim(),a=i||Rt(),s=l.notebookId||l.docId.notebookId;return a&&s&&a!==s||i&&!s?null:l.docId.docId}function at(n,e,t,l){let i=String(n||"").trim(),a=String(e||"").trim(),s=String(t||"").trim();if(!i||!a)return!1;if(Pe(l?.now)!==a||!kt(i,a))return ct(a,i,l),!1;let o=Dt(l?.cacheScope);return o.ymd=a,o.notebookId=s,o.docId={date:a.replace(/-/g,""),ymd:a,notebookId:s,docId:i},!0}function Lt(n=new Y){let e=String(n.getFullYear()),t=String(n.getMonth()+1).padStart(2,"0"),l=String(n.getDate()).padStart(2,"0");return{yyyy:e,mm:t,dd:l,yyyymmdd:`${e}${t}${l}`,ymd:`${e}-${t}-${l}`}}function io(n){let e=String(n||"").trim().replace(/\\+/g,"/").replace(/\/+/g,"/").replace(/\/+$/,"");if(!e)return"";let t=e.startsWith("/")?e:`/${e}`;return t==="/"?"":t}let ca=/^(?:2006|01|02|[-_./ \u4e00-\u9fff])+$/,pa=/^now\s*\|\s*date\s*(?:"([^"]*)"|'([^']*)')$/;function da(n,e){let t=String(n||"").trim();if(!t)return null;let{yyyy:l,mm:i,dd:a}=Lt(e),s=!1,r=t.replace(/\{\{([\s\S]*?)\}\}/g,(v,d)=>{let x=d.trim().match(pa),w=x?x[1]??x[2]??"":"";return!x||!w||!ca.test(w)||!/(?:2006|01|02)/.test(w)||/_2/.test(w)?(s=!0,""):w.replace(/2006|01|02/g,S=>S==="2006"?l:S==="01"?i:S==="02"?a:S)});return s||r.includes("{")||r.includes("}")?null:io(r)||null}function Rt(){let n=Oe(),e=n.lifeLogNotebookId?.trim()||n.diaryNotebookId?.trim()||n.quickNoteNotebookId?.trim();if(e)return e;try{if(typeof y<"u"){let t=y,l=t.siyuan?.storage?.["local-dailynoteid"]||t.siyuan?.config?.note?.dailyNote?.notebook||t.siyuan?.config?.general?.dailyNote?.notebook;if(l&&typeof l=="string"&&l.trim())return l.trim();let a=We()?.getItem("local-dailynoteid");if(a&&typeof a=="string"&&a.trim())return a.trim()}}catch{}return""}function ua(n){if(!Array.isArray(n)||n.length===0)return"";let e=n.filter(i=>typeof i=="string"&&i.trim().length>0).map(i=>i.trim());if(e.length===0)return"";if(e.length===1)return e[0];let t=/^(\d{14})-[a-z0-9]+$/i,l=e.map((i,a)=>{let s=i.match(t);return{id:i,ts:s&&s[1]?s[1]:null,index:a}});return l.sort((i,a)=>{if(i.ts&&a.ts){if(i.ts!==a.ts)return i.ts<a.ts?-1:1}else{if(i.ts&&!a.ts)return-1;if(!i.ts&&a.ts)return 1}return i.index-a.index}),l[0].id}async function so(n,e){let t=n?.trim()||"";if(t)try{let i=(await Ye(!1,e)).find(a=>a.id===t);i&&/管家|人脉|题库|闪卡|拾遗|生态|空间|exam|contacts|home|checkin|glean/i.test(i.name)&&(console.warn("[LvKit HardGuard] 拦截到向插件专属笔记本创建日记的非法调用，强制纠偏至主日记本:",i.name),t="")}catch{}return t}async function co(n,e=new Y,t){let l=String(n||"").trim();if(!l)return{status:"unknown",reason:"missing-notebook-id"};let i=t?.postFn??be,a="";try{let v=await i("/api/notebook/getNotebookConf",{notebook:l});if(!v||v.code!==0||!v.data||typeof v.data!="object")return{status:"unknown",reason:`getNotebookConf-failed(code=${String(v?.code??"unknown")})`};let d=v.data,L=d.conf?.dailyNoteSavePath??d.dailyNoteSavePath;typeof L=="string"&&L.trim()&&(a=L.trim())}catch{return{status:"unknown",reason:"getNotebookConf-error"}}if(!a)return{status:"unknown",reason:"empty-dailyNoteSavePath"};let s="",r=!1;try{let v=await i("/api/template/renderSprig",{template:a});if(v&&v.code===0&&typeof v.data=="string"){let d=v.data.trim();d.startsWith("/")&&!d.includes("{{")&&!d.includes("}}")&&(s=io(d))}else t?.strictSprig&&v&&typeof v.code=="number"&&v.code!==0&&(r=!0)}catch{}if(r)return{status:"unknown",reason:"renderSprig-failed"};if(!s){let v=da(a,e);if(v===null)return{status:"unknown",reason:"unsupported-template"};s=v}if(!s)return{status:"unknown",reason:"unresolved-dailyNoteSavePath"};let{ymd:o}=Lt(e);try{let v=await i("/api/filetree/getIDsByHPath",{notebook:l,path:s});if(!v||v.code!==0||!Array.isArray(v.data))return{status:"unknown",reason:`getIDsByHPath-failed(code=${String(v?.code??"unknown")})`};if(v.data.length===0)return{status:"confirmed-missing",notebookId:l,ymd:o};let d=ua(v.data);return d?{status:"found",docId:d}:{status:"unknown",reason:"invalid-hpath-data"}}catch{return{status:"unknown",reason:"getIDsByHPath-error"}}}async function lt(n,e){try{let t=e?.getNow??(()=>new Y),l=e?.date?new Y(e.date.getTime()):new Y(t().getTime()),{yyyy:i,mm:a,dd:s,yyyymmdd:r,ymd:o}=Lt(l),v=n?.trim()||"",d=e?.postFn??be,L={cacheScope:e?.cacheScope,now:t()};if(o===Pe(t())){let R=vn(o,v,e?.cacheScope);if(R)return{status:"found",docId:R}}let x="AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' AND content NOT LIKE '%(Conflicted%' AND hpath NOT LIKE '%(冲突%' AND hpath NOT LIKE '%conflict%' AND hpath NOT LIKE '%(Conflicted%'",w=`(ial LIKE '%custom-dailynote-${r}%' OR ial LIKE '%custom-dailynote-${o}%' OR ial LIKE '%custom-dailynote="${r}"%' OR ial LIKE '%custom-dailynote="${o}"%' OR hpath LIKE '%/${o}%' OR hpath LIKE '%/${r}%' OR hpath LIKE '%/${i}/${a}/${s}%' OR hpath LIKE '%/${i}/${a}/${o}%' OR hpath LIKE '%/${i}年${a}月${s}日%')`,S=!0,T="";if(v)try{let R=`SELECT id FROM blocks WHERE type='d' AND box='${v.replace(/'/g,"''")}' AND ${w} ${x} ORDER BY created ASC LIMIT 1`,u=await d("/api/query/sql",{stmt:R});if(!u||u.code!==0||!Array.isArray(u.data))S=!1,T=`sql-nb-failed(code=${String(u?.code??"unknown")})`;else if(u.data[0]?.id){let h=String(u.data[0].id).trim();if(h)return at(h,o,v,L),{status:"found",docId:h};S=!1,T="sql-nb-empty-id"}else u.data.length>0&&(S=!1,T="sql-nb-invalid-row")}catch{S=!1,T="sql-nb-error"}if(!(e?.strictNotebook&&v))try{let R=`SELECT id, box FROM blocks WHERE type='d' AND ${w} ${x} ORDER BY created ASC LIMIT 1`,u=await d("/api/query/sql",{stmt:R});if(!u||u.code!==0||!Array.isArray(u.data))S=!1,T||(T=`sql-global-failed(code=${String(u?.code??"unknown")})`);else if(u.data[0]?.id){let h=String(u.data[0].id).trim();if(h){let E=String(u.data[0]?.box||"").trim()||v||Rt();return at(h,o,E,L),{status:"found",docId:h}}S=!1,T||(T="sql-global-empty-id")}else u.data.length>0&&(S=!1,T||(T="sql-global-invalid-row"))}catch{S=!1,T||(T="sql-global-error")}let H=v||await Mn(d);if(!H)return{status:"unknown",reason:T||"missing-target-notebook"};let _=await co(H,l,{postFn:d,strictSprig:e?.strictSprig});return _.status==="found"?(at(_.docId,o,H,{cacheScope:e?.cacheScope,now:t()}),_):S?_.status==="unknown"?_:{status:"confirmed-missing",notebookId:_.notebookId,ymd:_.ymd}:{status:"unknown",reason:T||"sql-not-confirmed-empty"}}catch{return{status:"unknown",reason:"probe-exception"}}}async function va(n,e){let t=n?.trim()||"",l=e?.getNow??(()=>new Y),i=Pe(l()),a=vn(i,t,e?.cacheScope);if(a)return a;let s=await lt(t,e);return s.status==="found"?s.docId:null}async function fn(n,e){let t=e?.getNow??(()=>new Y),l=e?.postFn??be,i=Dt(e?.cacheScope),a=Pe(t()),s=e?.skipNormalize?n?.trim()||"":await so(n,l),r=Pe(t()),o=e?.expectedNotebookId?.trim()||"",v=e?.expectedYmd?.trim()||"";if(r!==a||v&&v!==r)return console.warn("[LvKit] 建档准备期间日期已跨午夜，拒绝盲建:",v||a,"->",r),null;let d=vn(r,s,e?.cacheScope);if(d)return d;if(!e?.skipPreLockProbe){let h=await lt(s,e);if(h.status==="found")return h.docId;if(h.status==="unknown")return console.warn("[LvKit] 今日日记探查状态未知，拒绝盲建:",h.reason),null;o||(o=h.notebookId),v||(v=h.ymd)}let x=s||o||Rt()||await Mn(l),w=new Y(t().getTime()),{ymd:S}=Lt(w);if(!x)return console.warn("[LvKit] 单飞锁前未解析到目标笔记本，拒绝盲建"),null;if(S!==r||v&&v!==S)return console.warn("[LvKit] 单飞锁前日期已跨日，拒绝向未核验日期建档:",v||r,"->",S),null;if(o&&o!==x)return console.warn("[LvKit] 单飞锁前目标笔记本已切换，拒绝向未核验目标建档:",o,"->",x),null;let T=x,H=`${S}::${T}`,_=!e?.cacheScope&&typeof Fn=="function"?Fn():i.flightMap,R=_.get(H);if(!R){let h=async()=>{try{if(o&&o!==T)return console.warn("[LvKit] 单飞锁内目标笔记本已切换，拒绝向未核验目标建档:",o,"->",T),null;if(v&&v!==S)return console.warn("[LvKit] 单飞锁内日期已跨日，拒绝向未核验日期建档:",v,"->",S),null;let F=await lt(T,{...e,date:w});if(F.status==="found")return Pe(t())!==S||!kt(F.docId,S)?(ct(S,F.docId,{cacheScope:e?.cacheScope,now:t()}),null):(at(F.docId,S,T,{cacheScope:e?.cacheScope,now:t()}),{docId:F.docId,ymd:S,notebookId:T});if(F.status!=="confirmed-missing")return console.warn("[LvKit] 单飞锁内今日日记核验状态未知，拒绝盲建:",F.reason),null;let ae=Pe(t());if(!F.notebookId||F.notebookId!==T||F.ymd!==S||F.ymd!==ae)return console.warn("[LvKit] 今日日记探查绑定目标不一致或已跨日，拒绝盲建:",F,{lockYmd:S,curYmd:ae}),null;if(!s&&!e?.strictNotebook){let oe=Rt();if(oe&&oe!==F.notebookId)return console.warn("[LvKit] 探测期间默认日记本设置发生漂移，拒绝向未核验目标建档:",F.notebookId,"->",oe),null}if(Pe(t())!==S)return console.warn("[LvKit] 发起 createDailyNote 前检测到已跨午夜，中止建档:",S,"->",Pe(t())),null;let le=F.notebookId,J={app:(typeof y<"u"?y?.siyuan?.app?.id:"")||"siyuan",notebook:le},O=await l("/api/filetree/createDailyNote",J),ne=O&&O.code===0&&O.data?.id?String(O.data.id).trim():"";if(ne)return kt(ne,S)?(at(ne,S,le,{cacheScope:e?.cacheScope,now:t()}),{docId:ne,ymd:S,notebookId:le}):(ct(S,ne,{cacheScope:e?.cacheScope,now:t()}),null);if(Pe(t())!==S)return ct(S,void 0,{cacheScope:e?.cacheScope,now:t()}),null;let j=await lt(le,{...e,date:w});if(j.status==="found"&&Pe(t())===S&&kt(j.docId,S))return at(j.docId,S,le,{cacheScope:e?.cacheScope,now:t()}),{docId:j.docId,ymd:S,notebookId:le}}catch(F){console.warn("[LvKit] createDailyNote 异常:",F)}return null},z=(!e?.cacheScope&&typeof Kn=="function"?Kn(H,h):h()).finally(()=>{_.get(H)===z&&_.delete(H)});_.set(H,z),R=z}let u=await R;return!u||!u.docId?null:Pe(t())!==u.ymd?(ct(u.ymd,u.docId,{cacheScope:e?.cacheScope,now:t()}),u.ymd===r?u.docId:null):(at(u.docId,u.ymd,u.notebookId,{cacheScope:e?.cacheScope,now:t()}),u.docId)}let pt="custom-lv-diary-zone",pl="#### 🐴 小驴记录",po="🐴 小驴记录",dl="lv_diary_zone_config_v1",Ot=new Map;function fa(n,e){let t=String(n||"__default__"),l=Ot.get(t)||Promise.resolve(),i,a=new Promise(r=>{i=r}),s=l.catch(()=>{}).then(()=>a);return Ot.set(t,s),l.catch(()=>{}).then(async()=>{try{return await e()}finally{i(),Ot.get(t)===s&&Ot.delete(t)}})}function uo(n,e=4){let l=String(n?.subType||n?.subtype||"").trim().toLowerCase().match(/^h([1-6])$/);if(l&&l[1])return Number(l[1]);let a=String(n?.markdown||n?.content||"").trim().match(/^(#{1,6})\s+/);return a&&a[1]?a[1].length:e}function ba(n){return String(n||"").replace(/\{:[^}]*\}\s*$/g,"").replace(/<[^>]+>/g,"").replace(/^#{1,6}\s+/,"").replace(/\u200b/g,"").replace(/\s+/g," ").trim()}async function bn(n,e){if(!n||typeof n!="string"||!n.trim())throw new Error("[DIARY-ZONE-INVALID-DOC] docId is required");let t=n.trim(),l=e?.postFn||be,i=Un(),a=e?.headingLevel===3?3:e?.headingLevel===4?4:i.headingLevel,s=e?.defaultFolded!==void 0?!!e.defaultFolded:i.defaultFolded;return fa(t,async()=>{let r=[];try{let H=await l("/api/block/getChildBlocks",{id:t});H?.code===0&&Array.isArray(H.data)&&(r=H.data.filter(_=>_&&typeof _.id=="string"&&_.id.trim().length>0))}catch{r=[]}let o=null,v=!1;for(let H of r){if(Qn(H.ial)[pt]==="1"){o=H;break}if(H.type==="h"||/^h[1-6]$/i.test(String(H.subType||H.subtype||"")))try{let R=await l("/api/attr/getBlockAttrs",{id:H.id});if(R?.code===0&&R.data?.[pt]==="1"){o=H;break}}catch{}}if(!o)for(let H of r){if(!(H.type==="h"||/^h[1-6]$/i.test(String(H.subType||H.subtype||""))))continue;let R=ba(H.content||H.markdown||"");if(R===po||R==="小驴记录"){o=H,v=!0;break}}if(!o)try{let H=Nt(t),_=await l("/api/query/sql",{stmt:`SELECT b.id, b.type, b.subtype, b.content FROM attributes a JOIN blocks b ON a.block_id=b.id WHERE b.root_id='${H}' AND a.name='${pt}' AND a.value='1' ORDER BY b.sort ASC LIMIT 5`});if(_?.code===0&&Array.isArray(_.data))for(let R of _.data){let u=String(R.id||"");if(!u)continue;let h=await l("/api/block/getBlockDOM",{id:u}).catch(()=>null);if(!h||h.code===0&&h.data?.id===u){o={id:u,type:R.type?String(R.type):"h",subtype:R.subtype?String(R.subtype):`h${a}`,content:R.content?String(R.content):""};break}}if(!o){let R=await l("/api/query/sql",{stmt:`SELECT id, type, subtype, content FROM blocks WHERE root_id='${H}' AND type='h' AND content LIKE '%🐴 小驴记录%' ORDER BY sort ASC LIMIT 5`});if(R?.code===0&&Array.isArray(R.data))for(let u of R.data){let h=String(u.id||"");if(!h)continue;let E=await l("/api/block/getBlockDOM",{id:h}).catch(()=>null);if(!E||E.code===0&&E.data?.id===h){o={id:h,type:"h",subtype:u.subtype?String(u.subtype):`h${a}`,content:u.content?String(u.content):""},v=!0;break}}}}catch{}if(o){if(v){let E=await l("/api/attr/setBlockAttrs",{id:o.id,attrs:{[pt]:"1"}});if(E&&typeof E.code=="number"&&E.code!==0)throw new Error(`[DIARY-ZONE-API] setBlockAttrs failed on ${o.id}: ${E.msg||E.code}`)}let H=!1;try{H=(await l("/api/attr/getBlockAttrs",{id:o.id}))?.data?.fold==="1"}catch{H=!1}let _=uo(o,a),R=_===3?3:4,u=o.id,h=r.findIndex(E=>E.id===o.id);if(h>=0){let E=null;for(let z=h+1;z<r.length;z++){let F=r[z];if(F&&(F.type==="h"||/^h[1-6]$/i.test(String(F.subType||F.subtype||"")))&&uo(F,6)<=_)break;F?.id&&(E=F.id)}E&&(u=E)}return{ok:!0,docId:t,zoneHeadingId:o.id,anchorBlockId:u,insertPosition:"after",created:!1,folded:H,headingLevel:R}}let L=`${"#".repeat(a)} ${po}
{: ${pt}="1" }`,x=await l("/api/block/appendBlock",{parentID:t,dataType:"markdown",data:L});if(!x||x.code!==0)throw new Error(`[DIARY-ZONE-CREATE-FAILED] appendBlock failed on ${t}: ${x?.msg||x?.code||"unknown"}`);let w=un(x.data).blockId;if(!w)throw new Error(`[DIARY-ZONE-CREATE-FAILED] appendBlock returned no zoneHeadingId for ${t}`);let S={[pt]:"1"};s&&(S.fold="1");let T=await l("/api/attr/setBlockAttrs",{id:w,attrs:S});if(T&&typeof T.code=="number"&&T.code!==0)throw new Error(`[DIARY-ZONE-API] setBlockAttrs failed on ${w}: ${T.msg||T.code}`);return{ok:!0,docId:t,zoneHeadingId:w,anchorBlockId:w,insertPosition:"after",created:!0,folded:s,headingLevel:a}})}async function et(n,e,t){let l=await so(e),i=async o=>{if(t?.useDiaryZone!==!1){let d=await bn(o),L=await be("/api/block/insertBlock",{previousID:d.anchorBlockId,parentID:o,dataType:"markdown",data:n});if(L.code===0){let x=Bt(L.data);if(x.blockId&&t?.attrs&&Object.keys(t.attrs).length>0){let w=await be("/api/attr/setBlockAttrs",{id:x.blockId,attrs:t.attrs});if(w&&typeof w.code=="number"&&w.code!==0)return{ok:!1,msg:w.msg||"写入块属性失败",docId:o,zoneHeadingId:d.zoneHeadingId}}return{ok:!0,docId:x.docId||o,blockId:x.blockId,ids:x.ids,zoneHeadingId:d.zoneHeadingId}}return{ok:!1,msg:L.msg||"插入日记分区块失败",docId:o,zoneHeadingId:d.zoneHeadingId}}let v=await be("/api/block/appendBlock",{data:n,dataType:"markdown",parentID:o});if(v.code===0){let d=Bt(v.data);return d.blockId&&t?.attrs&&Object.keys(t.attrs).length>0&&await be("/api/attr/setBlockAttrs",{id:d.blockId,attrs:t.attrs}),{ok:!0,docId:d.docId||o,blockId:d.blockId,ids:d.ids}}return{ok:!1,msg:v.msg||"追加块失败"}},a=await lt(l),s=a.status==="found"?a.docId:null,r=a.status==="confirmed-missing"?{notebookId:a.notebookId,ymd:a.ymd}:null;if(s){try{let v=await i(s);if(v.ok)return v}catch{}Yn();let o=await lt(l);if(o.status==="found")s=o.docId;else{if(o.status==="unknown")return{ok:!1,msg:`无法确认今日日记状态（${o.reason}），已中止自动创建以防重复`};s=null,r={notebookId:o.notebookId,ymd:o.ymd}}}else if(a.status==="unknown")return{ok:!1,msg:`无法确认今日日记状态（${a.reason}），已中止自动创建以防重复`};return s||(s=await fn(l,{skipPreLockProbe:!0,expectedNotebookId:r?.notebookId,expectedYmd:r?.ymd})),s?await i(s):{ok:!1,msg:"无法定位或创建今日日记文档"}}async function ga(n,e){let t=Vn(n),l=ea(n),i=ta({...n,eventId:t["custom-lv-event-id"],date:t["custom-lv-date"]}),a=e?.postFn||be;if(n.eventId)try{let r=n.docId?`b.root_id='${Nt(n.docId)}' AND `:"",o=await a("/api/query/sql",{stmt:`SELECT b.id, b.root_id FROM attributes a JOIN blocks b ON a.block_id=b.id WHERE ${r}a.name='custom-lv-event-id' AND a.value='${Nt(n.eventId)}' LIMIT 3`});if(o?.code===0&&Array.isArray(o.data))for(let v of o.data){let d=String(v.id||"");if(!d)continue;let L=await a("/api/block/getBlockDOM",{id:d}).catch(()=>null);if(!L||L.code===0&&L.data?.id===d)return{ok:!0,docId:v.root_id?String(v.root_id):n.docId,blockId:d,attrs:t,text:l,deduplicated:!0}}}catch{}if(n.docId?.trim()){let r=n.docId.trim(),o,v;if(n.useDiaryZone!==!1){let d=await bn(r,{postFn:e?.postFn});o=d.zoneHeadingId,v=await a("/api/block/insertBlock",{previousID:d.anchorBlockId,parentID:r,dataType:"markdown",data:i})}else v=await a("/api/block/appendBlock",{parentID:r,dataType:"markdown",data:i});if(v?.code===0){let d=Bt(v.data);if(d.blockId){let L=await a("/api/attr/setBlockAttrs",{id:d.blockId,attrs:t});if(L&&typeof L.code=="number"&&L.code!==0)return{ok:!1,docId:r,zoneHeadingId:o,attrs:t,text:l,msg:L.msg||"写入块属性失败"}}return{ok:!0,docId:d.docId||r,blockId:d.blockId,ids:d.ids,zoneHeadingId:o,attrs:t,text:l}}return{ok:!1,docId:r,zoneHeadingId:o,attrs:t,text:l,msg:v?.msg||"写入 LifeLog 失败"}}return{...await et(i,n.notebook,{useDiaryZone:n.useDiaryZone,attrs:t}),attrs:t,text:l}}async function ya(n){let e=n?.postFn||be,t=Math.max(1,Math.min(2e3,Number(n?.limit||100))),l=["(a.name = 'custom-lv-lifelog' OR a.name = 'custom-lifelog-type' OR (a.name = 'custom-lv-type' AND a.value = 'event-log'))"];n?.docId&&l.push(`b.root_id = '${Nt(n.docId)}'`);let i=`SELECT DISTINCT b.id, b.root_id, b.content, b.markdown, b.ial, b.created, b.updated
FROM attributes a
JOIN blocks b ON a.block_id = b.id
WHERE ${l.join(" AND ")}
ORDER BY b.created DESC, b.id DESC
LIMIT ${Math.min(2e3,t*4)}`,a=await e("/api/query/sql",{stmt:i});if(a?.code!==0||!Array.isArray(a.data))return[];let s=n?.date?String(n.date).replace(/\D/g,"").slice(0,8):"",r=s.length===8?`${s.slice(0,4)}-${s.slice(4,6)}-${s.slice(6,8)}`:n?.date||"",o=new Set,v=[];for(let d of a.data){let L=String(d.id||"");if(!L||o.has(L))continue;o.add(L);let x=Qn(d.ial);if(Object.keys(x).length===0)try{let S=await e("/api/attr/getBlockAttrs",{id:L});S?.code===0&&S.data&&(x=S.data)}catch{}let w=Jo({id:L,root_id:d.root_id?String(d.root_id):void 0,content:d.content?String(d.content):void 0,markdown:d.markdown?String(d.markdown):void 0,ial:d.ial?String(d.ial):void 0,created:d.created?String(d.created):void 0,updated:d.updated?String(d.updated):void 0,attrs:x});if(w&&!(r&&(w.date||"").replace(/\D/g,"").slice(0,8)!==s&&w.date!==r)&&!(n?.source&&w.source!==n.source)&&!(n?.module&&w.module!==n.module)&&!(n?.type&&w.type!==n.type)&&!(n?.target&&w.target!==n.target)&&(v.push(w),v.length>=t))break}return v}async function ma(n,e){let t={v:1,ecosystem:"xiaolv",exportedAt:new Y().toISOString(),plugins:{},expectedPlugins:Array.from(n.keys()),failed:[],partial:!1};return await Promise.all(Array.from(n.entries()).map(async([l,i])=>{let a;try{let s=await Promise.race([Promise.resolve().then(()=>i.backup()),new Promise((r,o)=>{a=Ee(()=>o(new Error("backup-timeout")),e?.timeoutMs??1e4)})]);t.plugins[l]={plugin:l,version:"latest",exportedAt:new Y().toISOString(),data:s}}catch{t.failed.push(l),t.partial=!0}finally{a!==void 0&&Ce(a)}})),t}async function ha(n,e){if(!e||e.v!==1||e.ecosystem!=="xiaolv"||!e.plugins||typeof e.plugins!="object"||Array.isArray(e.plugins))throw new Error("[LvBackup] 非合法的小驴全生态灾备包格式");let t=[],l=Array.isArray(e.failed)?[...e.failed]:[];for(let i of e.expectedPlugins??[])!Object.prototype.hasOwnProperty.call(e.plugins,i)&&!l.includes(i)&&l.push(i);for(let[i,a]of Object.entries(e.plugins)){if(!a||a.plugin!==i||!a.data||typeof a.data!="object"||Array.isArray(a.data)){l.push(`${i}(备份数据格式无效)`);continue}let s=n.get(i);if(!s){l.push(`${i}(未安装或未注册恢复切面)`);continue}try{await s.restore(a.data)?t.push(i):l.push(i)}catch{l.push(i)}}return{success:t,failed:l}}function vo(n,e,t="all"){let l=n.filter(r=>r.level==="warn"||r.level==="error").length,i=n.filter(r=>r.category==="siyuan-native"||r.source==="思源原生").length,a=n.filter(r=>t==="unread"?!r.read:t==="alert"?r.level==="warn"||r.level==="error":t==="siyuan"?r.category==="siyuan-native"||r.source==="思源原生":!0),s="";if(a.length===0)s=`
          <div class="lv-inbox-empty" style="text-align:center;padding:22px 12px;color:var(--lv-lp-text-sub,#64748b);font-size:12px;">
            ${t==="unread"?"✨ 太棒了，所有通知均已阅读":t==="alert"?"🛡️ 今日暂无告警或异常消息":t==="siyuan"?"📋 暂无思源原生消息记录（出现同步/报错/插件提示时自动归档）":"🌱 今日通知中心暂无消息，工作区静悄悄"}
          </div>
        `;else{let r="";a.slice(0,40).forEach(o=>{let v=!o.read,d=o.category==="siyuan-native"||o.source==="思源原生",L=M(o.source||"小驴"),x=o.title?M(o.title):"",w=M(o.message||""),S=to(o.createdAt||Y.now()),T=la(o.createdAt||Y.now());T!==r&&(r=T,s+=`<div class="lv-inbox-day-sep" aria-hidden="true">— ${M(T)} —</div>`);let H=o.level==="error"?"🛑":o.level==="warn"?"⚠️":o.level==="success"?"✅":"ℹ️",_=(o.repeatCount||1)>1?`<span class="lv-inbox-repeat" style="font-size:10px;font-weight:700;padding:0.5px 5px;border-radius:999px;background:rgba(245,158,11,0.14);color:var(--b3-theme-warning,#d97706);">×${o.repeatCount}</span>`:"",R=d?"font-size:10px;font-weight:600;padding:1px 5px;border-radius:4px;background:rgba(100,116,139,0.14);color:var(--lv-lp-text-sub,#475569);":"font-size:10px;font-weight:600;padding:1px 5px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);",u="";if(o.action&&o.action.label){let h=M(o.action.label);u=`
                  <button type="button" class="lv-pop-sub-btn lv-inbox-action-btn" data-inbox-id="${M(o.id)}" style="padding:2px 7px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);border-color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">
                    ${h}
                  </button>
                `}s+=`
              <div class="lv-inbox-item ${v?"unread":""}" data-inbox-id="${M(o.id)}" ${v?'title="点击标为已读"':""} style="display:flex;align-items:flex-start;gap:8px;padding:8px 10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));position:relative;margin-bottom:5px;${v?"cursor:pointer;":""}">
                ${v?'<span style="width:6px;height:6px;border-radius:50%;background:var(--lv-lp-accent,#2563eb);position:absolute;top:8px;left:4px;" title="未读"></span>':""}
                <span style="font-size:13px;line-height:1;margin-top:2px;" aria-hidden="true">${H}</span>
                <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
                      <span class="lv-inbox-source-tag" style="${R}">${L}</span>
                      ${x?`<strong style="font-size:12px;color:var(--lv-lp-text,#0f172a);">${x}</strong>`:""}
                      ${_}
                    </div>
                    <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                      <button type="button" class="lv-pop-sub-btn lv-inbox-copy-btn" data-inbox-id="${M(o.id)}" title="复制通知文本" style="padding:1px 5px;font-size:10px;opacity:0.8;">复制</button>
                      <span style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);">${S}</span>
                    </div>
                  </div>
                  <div style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);line-height:1.4;word-break:break-word;">
                    ${w}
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
              <button type="button" role="tab" aria-selected="${t==="all"}" class="lv-pop-view-tab lv-inbox-filter-btn ${t==="all"?"active":""}" data-inbox-filter="all">全部 ${n.length}</button>
              <button type="button" role="tab" aria-selected="${t==="unread"}" class="lv-pop-view-tab lv-inbox-filter-btn ${t==="unread"?"active":""}" data-inbox-filter="unread">未读 ${e}</button>
              <button type="button" role="tab" aria-selected="${t==="alert"}" class="lv-pop-view-tab lv-inbox-filter-btn ${t==="alert"?"active":""}" data-inbox-filter="alert">告警 ${l}</button>
              <button type="button" role="tab" aria-selected="${t==="siyuan"}" class="lv-pop-view-tab lv-inbox-filter-btn ${t==="siyuan"?"active":""}" data-inbox-filter="siyuan">思源 ${i}</button>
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
    `}function fo(n){let e="";n.metrics.forEach(l=>{let i=l.status==="done",a=l.status==="uninstalled",s=i?"done":l.status==="pending"?"pending":a?"uninstalled":"empty",r=a?`${M(l.name)} (未安装/未加载)`:`${M(l.name)}：${M(l.label)} · 点击直达`,o=Qe(l.pluginId,l.color),v=i?"✓":l.count>0?String(l.count):l.status==="empty"?"–":"0";e+=`
          <button type="button" class="lv-pop-ticker-pill ${s}" data-recent-id="${M(l.pluginId)}" title="${r}">
            <span class="lv-pop-ticker-dot" style="background:${o};"></span>
            <span class="lv-pop-ticker-name">${M(l.shortName)}</span>
            <strong class="lv-pop-ticker-val">${v}</strong>
          </button>
        `});let t=n.allDone?'<span class="lv-pop-ticker-all-done" title="今日全生态任务全部达成">✓ 全达成</span>':"";return`
      <div class="lv-pop-today-ticker" role="region" aria-label="今日状态微报">
        <span class="lv-pop-ticker-label">📊 今日</span>
        <div class="lv-pop-ticker-pills">
          ${e}
        </div>
        ${t}
      </div>
    `}function bo(n,e){if(!n)return"";let t=Array.isArray(n.actions)&&n.actions.length>0?n.actions:[`打开${n.fullName||n.name}主界面`],l=t.length,i=e==="all"?t:t.slice(0,Number(e)||3),a=M(n.fullName&&!n.fullName.includes("<")?n.fullName:n.name||""),s=M(n.id),r=e==="all"?`收起至前 3 项 (共 ${l} 项)`:l>i.length?`精选前 ${i.length} 项 · 展开全部 (${l})`:`共 ${l} 项快捷行动`,o="",v=e!=="all"&&i.length>=2;i.forEach(L=>{let x=M(String(L));o+=`
          <button type="button" class="lv-pop-action-row" data-action-plugin="${s}" data-action-name="${x}" title="${x}">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">⚡ ${x}</span>
            ${v?"":'<span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);flex-shrink:0;margin-left:8px;">↵ 执行</span>'}
          </button>
        `});let d=v?`display:grid;grid-template-columns:repeat(${Math.min(3,i.length)},minmax(0,1fr));gap:6px;`:i.length>=4?"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;":"display:flex;flex-direction:column;gap:4px;";return`
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:2px;">
        <span class="lv-pop-actions-title" style="font-size:11px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">⚡ ${a} · 极速二级行动直达</span>
        <button type="button" class="lv-pop-actions-limit-btn" style="border:none;background:transparent;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);cursor:pointer;padding:1px 4px;font-family:inherit;">${M(r)}</button>
      </div>
      <div class="lv-pop-actions-list" style="${d}">
        ${o}
      </div>
    `}function gn(n,e,t){let l=t?.view||"grid",i=Math.max(0,Math.min(t?.focusedIndex??0,Math.max(0,n.length-1))),a=!!t?.showPrefDrawer,s=!!t?.showInboxDrawer,r=t?.inboxFilter||"all",o=t?.actionLimit??3,v=t?.recentIds??On(),d=t?.allItems??n,L=rt(),x=Yt(),w=N.getUnreadCount(),S=e?"收敛全部到小驴罗盘 (新版极简模式)":"平铺全部独立图标到顶栏 (恢复老版布局)",T=e?"收敛":"平铺",H='<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:12px;height:12px;fill:none!important;stroke:currentColor!important;vertical-align:-1px;" aria-hidden="true"><path d="M12 17v5" fill="none"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" fill="none"/></svg>',_='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;fill:none!important;stroke:currentColor!important;flex-shrink:0;color:var(--lv-lp-text-sub,#64748b);" aria-hidden="true"><circle cx="11" cy="11" r="8" fill="none"/><line x1="21" y1="21" x2="16.65" y2="16.65" fill="none"/></svg>',R=L?`🌙 至${new Y(x).toTimeString().slice(0,5)}`:"🌙 专注",u=`
      <div class="lv-pop-header">
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:7px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">${aa}</span>
          <span style="font-weight:700;font-size:13.5px;color:var(--lv-lp-text,#0f172a);white-space:nowrap;letter-spacing:-0.01em;">小驴罗盘</span>
          <span style="font-size:10.5px;font-weight:600;padding:1.5px 6.5px;border-radius:999px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);white-space:nowrap;flex-shrink:0;" title="当前接入小驴罗盘的插件数量（数字键 1-8 可瞬发对应磁贴）">${n.length} 联结</span>
        </div>
        <div style="display:flex;align-items:center;gap:3px;flex-shrink:0;">
          <div class="lv-pop-view-tabs" role="tablist" aria-label="视图切换">
            <button type="button" role="tab" aria-selected="${l==="grid"}" class="lv-pop-view-tab ${l==="grid"?"active":""}" data-view="grid">九宫格</button>
            <button type="button" role="tab" aria-selected="${l==="list"}" class="lv-pop-view-tab ${l==="list"?"active":""}" data-view="list">列表</button>
          </div>
          <button type="button" class="lv-pop-sub-btn lv-pop-focus-btn ${L?"active":""}" title="${L?"点击退出全局专注模式":"开启全局专注模式（静音通知至今晚）"}">${M(R)}</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-inbox-btn ${s?"active":""}" aria-label="通知中心" title="全生态通知中心历史（${w} 未读）">🔔${w>0?`<span class="lv-pop-inbox-badge">${w}</span>`:""}</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-pref-btn ${a?"active":""}" aria-label="设置" title="顶栏与罗盘坞内显隐及跨插件联动设置">⚙ 设置</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-toggle-all-btn" title="${S}">${H}<span>${T}</span></button>
          <button type="button" class="lv-pop-sub-btn lv-pop-close-btn" aria-label="关闭" title="关闭 (Esc)" style="padding:3px 6px;">✕</button>
        </div>
      </div>
    `,h="";if(a){let c="";d.forEach((k,I)=>{let Z=M(k.id),Q=M(k.fullName&&!k.fullName.includes("<")?k.fullName:k.name||k.id),b=Qe(k.id,k.color),p=Pt(k.id,15),g=I===0,f=I===d.length-1;c+=`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 0;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                <div style="display:flex;align-items:center;gap:7px;min-width:0;flex:1;">
                  <span style="color:${b};display:inline-flex;align-items:center;flex-shrink:0;">${p}</span>
                  <strong style="font-size:12.5px;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Q}</strong>
                </div>
                <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                  <button type="button" class="lv-pop-sub-btn lv-pop-order-up-btn" data-order-id="${Z}" title="上移磁贴" aria-label="上移" ${g?"disabled":""} style="padding:2px 6px;font-size:11px;min-width:24px;opacity:${g?"0.4":"1"};">↑</button>
                  <button type="button" class="lv-pop-sub-btn lv-pop-order-down-btn" data-order-id="${Z}" title="下移磁贴" aria-label="下移" ${f?"disabled":""} style="padding:2px 6px;font-size:11px;min-width:24px;opacity:${f?"0.4":"1"};">↓</button>
                  <select class="lv-pop-state-select" data-state-id="${Z}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 6px;border-radius:6px;font-size:11.5px;font-family:inherit;cursor:pointer;max-width:142px;">
                    <option value="docked" ${k.state==="docked"?"selected":""}>📥 仅在罗盘坞内</option>
                    <option value="pinned" ${k.state==="pinned"?"selected":""}>📌 置顶在外</option>
                    <option value="hidden" ${k.state==="hidden"?"selected":""}>👁️ 彻底隐藏</option>
                  </select>
                </div>
              </div>
            `});let C=zt.getRules(),P="";C.length>0?C.forEach(k=>{P+=`
                  <label style="padding:7px 10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:pointer;">
                    <div style="display:flex;flex-direction:column;gap:2px;min-width:0;">
                      <span style="font-size:12px;font-weight:600;color:var(--lv-lp-text,#0f172a);">${M(k.name)}</span>
                      <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">${M(k.desc||`${k.triggerSource} → ${k.actionPlugin}`)}</span>
                    </div>
                    <input type="checkbox" class="lv-pop-rule-toggle" data-rule-id="${M(k.id)}" ${k.enabled?"checked":""} style="cursor:pointer;flex-shrink:0;" />
                  </label>
                `}):P='<div style="font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);padding:6px 2px;">各插件启动后注册的跨插件 IFTTT 规则将在此统一管控</div>',h=`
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
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">LifeLog 分类（逗号分隔）</span>
                <input type="text" class="lv-pop-lifelog-cats-input b3-text-field" value="${M(Oe().lifeLogCategories.join(", "))}" style="font-size:11.5px;padding:3px 8px;border-radius:6px;width:196px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">日记目标笔记本</span>
                <select class="lv-pop-notebook-select" data-selected-nb="${M(Oe().lifeLogNotebookId||"")}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 8px;border-radius:6px;font-size:11.5px;width:196px;cursor:pointer;">
                  <option value="">✨ 自动识别默认日记本</option>
                  ${Oe().lifeLogNotebookId?`<option value="${M(Oe().lifeLogNotebookId||"")}" selected>📔 已选: 当前日记本</option>`:""}
                </select>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">手机端罗盘入口形态</span>
                <select class="lv-pop-mobile-mode-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 8px;border-radius:6px;font-size:11.5px;width:196px;cursor:pointer;">
                  <option value="both" ${st()==="both"?"selected":""}>🔘 悬浮球 + 顶栏按钮 (推荐)</option>
                  <option value="ball" ${st()==="ball"?"selected":""}>🎯 仅悬浮球</option>
                  <option value="topbar" ${st()==="topbar"?"selected":""}>📌 仅顶栏按钮</option>
                  <option value="none" ${st()==="none"?"selected":""}>🙈 隐藏手机端入口</option>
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
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 0;">
                    <span style="font-size:11.5px;color:var(--lv-lp-text);">首选通道模式</span>
                    <select class="lv-ai-pref-provider-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 8px;border-radius:6px;font-size:11px;width:196px;cursor:pointer;">
                      <option value="auto" ${I==="auto"?"selected":""}>🌊 五级自适应瀑布流 (推荐)</option>
                      <option value="siyuan" ${I==="siyuan"?"selected":""}>🟢 优先思源内核智能体</option>
                      <option value="user_custom" ${I==="user_custom"?"selected":""}>🔵 优先自填 Key (OpenAI)</option>
                      <option value="ollama" ${I==="ollama"?"selected":""}>🟣 优先本地 Ollama (100%离线)</option>
                      <option value="public_free" ${I==="public_free"?"selected":""}>🌐 优先免密免费通道</option>
                      <option value="rule_fallback" ${I==="rule_fallback"?"selected":""}>⚡ 强制纯离线规则 (无网络)</option>
                    </select>
                  </div>
                  <div class="lv-pop-ai-hub-slot">
                    ${q.getAiHubUi?.()?`${Wo(I)}
${Vo(k,!0)}`:'<div class="lv-pop-ai-hub-loading" style="padding:10px 12px;border-radius:8px;border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.14));font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);text-align:center;">⏳ 正在加载 AI 调度中枢…</div>'}
                  </div>
                `})()}
            <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:4px;">⚡ 跨插件智能自动化规则 (IFTTT)</div>
            <div style="display:flex;flex-direction:column;gap:5px;">${P}</div>
          </div>
        `}let E="";s&&(E=vo(N.getHistory(),w,r));let z=`
      <div class="lv-pop-search-bar">
        ${_}
        <input type="text" class="lv-pop-search-input" placeholder="搜索全家桶 (习惯 / 切片 / 闪卡 / 人脉 · 按 / 聚焦)..." aria-label="全生态穿透搜索" autocomplete="off" />
        <button type="button" class="lv-pop-search-clear" aria-label="清空搜索" title="清空搜索">✕</button>
        <span class="lv-pop-kbd">/</span>
      </div>
      <div class="lv-pop-search-history" aria-label="最近搜索"></div>
    `,F=We(),ae=!!F?.getItem(Xe)?.trim(),le=!!F?.getItem(Je)?.trim(),ne=`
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
    `,j=t?.todaySummary??nn(n),oe=fo(j),W=t?.allItems?t.allItems.length:n.length,X=n.length===0?W>0?`<div class="lv-pop-empty" style="grid-column:1/-1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px 16px;text-align:center;color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;"><div>已隐藏全部 ${W} 个已入驻插件</div><button type="button" class="lv-pop-restore-hidden-btn" style="background:var(--lv-lp-accent,#2563eb);color:#fff;border:none;border-radius:999px;padding:6px 16px;font-size:12px;font-weight:600;cursor:pointer;">恢复显示全部隐藏插件</button></div>`:'<div class="lv-pop-empty" style="grid-column:1/-1;padding:24px 16px;text-align:center;color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;">尚未有插件入驻罗盘</div>':"",ue="";l==="list"?(ue='<div class="lv-pop-list" style="display:flex;flex-direction:column;gap:5px;padding:8px 12px;flex:1 1 auto;min-height:0;overflow-y:auto;max-height:440px;">',X&&(ue+=X),n.forEach((c,C)=>{let P=C+1,k=c.state==="pinned",I=C===i,Z=k?"已置顶在顶栏 (点击收敛回罗盘)":"置顶到顶栏独立显示",Q=c.badgeType?`lv-badge-${c.badgeType}`:"lv-badge-primary",b=M(c.name),p=M(c.fullName||c.name),g=c.fullName&&!c.fullName.includes("<")&&!c.name.startsWith("小驴")?p:b,f=M(c.desc||c.fullName||""),$=M(String(c.badge??"")),A=M(c.id),B=Qe(c.id,c.color),te=c.badge?`<span class="lv-pop-badge ${M(Q)}" style="margin-top:0;">${$}</span>`:"",G=eo(c,17);ue+=`
              <div class="lv-pop-tile lv-pop-list-item ${I?"lv-pop-tile-focused":""}" style="--tile-brand:${B};" data-idx="${C}" data-id="${A}" data-fullname="${p}">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
                  <div class="lv-pop-icon-wrap" style="width:32px;height:32px;border-radius:9px;margin-bottom:0;color:${B};">
                    ${G}
                  </div>
                  <span style="font-weight:650;font-size:13.5px;color:var(--lv-lp-text,#0f172a);white-space:nowrap;">${g}</span>
                  ${g!==b?`<span style="display:none;">${b}</span>`:""}
                  <span style="font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${f}</span>
                </div>
                <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                  ${te}
                  <span style="font-size:10px;font-weight:700;font-family:monospace;padding:1px 5px;border-radius:4px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));color:var(--lv-lp-text-sub,#64748b);">${P}</span>
                  <button type="button" class="lv-pop-pin-btn" data-pin-id="${A}" title="${Z}" style="display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;cursor:pointer;color:${k?"var(--lv-lp-accent,#2563eb)":"var(--lv-lp-text-sub,#64748b)"};opacity:${k?"1":"0.35"};padding:3px;border-radius:4px;">${H}</button>
                </div>
              </div>
            `}),ue+="</div>"):(ue=`<div class="lv-pop-grid" style="display:grid;grid-template-columns:${n.length>=3?"repeat(3, minmax(0, 1fr))":"repeat(2, minmax(0, 1fr))"};gap:8px;padding:8px 14px 10px;flex:1 1 auto;min-height:0;overflow-y:auto;">`,X&&(ue+=X),n.forEach((C,P)=>{let k=P+1,I=C.state==="pinned",Z=P===i,Q=v[0]===C.id&&n.length>1,b=I?"已置顶在顶栏 (点击收敛回罗盘)":"置顶到顶栏独立显示",p=C.badgeType?`lv-badge-${C.badgeType}`:"lv-badge-primary",g=C.badgeType||"primary",f=M(C.name),$=M(C.fullName||C.name),A=C.fullName&&!C.fullName.includes("<")&&!C.name.startsWith("小驴")?$:f,B=M(C.desc||C.fullName||""),te=M(String(C.badge??"")),G=M(C.id),ie=Qe(C.id,C.color),K=C.badge?`<span class="lv-pop-badge ${M(p)}">${te}</span>`:"",se=C.badge?`<span class="lv-pop-status-dot ${M(g)}" title="${te}"></span>`:"",xe=Q?'<span style="font-size:9px;font-weight:700;padding:0.5px 4.5px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);line-height:1.4;">最近</span>':"",Ae=eo(C,19);ue+=`
              <div class="lv-pop-tile ${Z?"lv-pop-tile-focused":""}" style="--tile-brand:${ie};" data-idx="${P}" data-id="${G}" data-fullname="${$}">
                <span class="lv-pop-key" style="position:absolute;top:6px;left:6px;font-size:9.5px;font-weight:700;font-family:monospace;padding:0 4.5px;border-radius:5px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));color:var(--lv-lp-text-sub,#64748b);line-height:1.55;">${k}</span>
                <button type="button" class="lv-pop-pin-btn" data-pin-id="${G}" title="${b}" style="position:absolute;top:5px;right:5px;display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;cursor:pointer;color:${I?"var(--lv-lp-accent,#2563eb)":"var(--lv-lp-text-sub,#64748b)"};opacity:${I?"1":"0.28"};padding:3px;border-radius:4px;">${H}</button>
                <div class="lv-pop-icon-wrap" style="color:${ie};">
                  ${Ae}
                  ${se}
                </div>
                <div style="display:flex;align-items:center;justify-content:center;gap:4px;width:100%;min-width:0;">
                  <span class="lv-pop-title" style="font-weight:650;font-size:13.5px;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${A}</span>
                  ${A!==f?`<span style="display:none;">${f}</span>`:""}
                  ${xe}
                </div>
                <span class="lv-pop-desc" style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);margin-top:2.5px;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${B}</span>
                ${K}
              </div>
            `}),ue+="</div>");let ye='<div class="lv-pop-omni-results" style="display:none;flex-direction:column;gap:6px;padding:10px 14px;max-height:310px;overflow-y:auto;"></div>',ke=n[i]||n[0],Le=`
      <div class="lv-pop-actions-drawer">
        ${bo(ke,o)}
      </div>
    `,D=0;try{D=Zt.getTodayRecords().length}catch{}let V=`
      <div class="lv-pop-footer" style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:7px 12px;border-top:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));background:var(--lv-lp-card-bg,#ffffff);flex-shrink:0;font-size:11px;color:var(--lv-lp-text-sub,#64748b);">
        <div style="display:flex;align-items:center;gap:4px;white-space:nowrap;flex-shrink:0;" title="${n.length} 插件协同 · 今日活动 ${D} 项 · P 键置顶">
          <span class="lv-pop-pulse-dot"></span>
          <span>${n.length}协同 · 活动<strong style="color:var(--lv-lp-text,#0f172a);">${D}</strong>项</span>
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
    `,ee=a?h:s?E:ne+z+oe+ye+ue+Le;return u+ee+V}function xa(n,e,t=!1,l=!1,i="all"){if(typeof m>"u")return;let a=()=>go(n,e,t,l,i);try{a()}catch(s){console.error("[LvLaunchpad] 弹射坞打开异常，尝试自愈重试:",s),ge(!0);try{a()}catch(r){console.error("[LvLaunchpad] 弹射坞自愈重试仍失败:",r);try{N.capsule({source:"罗盘",message:"罗盘弹射坞打开异常，请按 Ctrl+Shift+I 查看控制台 [LvLaunchpad] 日志",duration:4e3,level:"error",archive:!1})}catch{}}}}function go(n,e,t=!1,l=!1,i="all"){if(typeof m>"u")return;ge(!0),Xn();let a=n||m.getElementById(_o),s=$e().getItems(),r=s.filter(c=>c.state!=="hidden");if(r.length===0&&s.length===0)return;Zn(!0),Ro();let o=m.createElement("div");o.id=Bo,o.className="lv-desktop-launchpad-popover b3-typography",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","false"),o.setAttribute("aria-label","小驴罗盘全家桶弹射坞"),"tabIndex"in o&&(o.tabIndex=-1);let v=bt(),d=()=>{if(v.lvPopoverPressDepth>0&&v.lvPopoverPressDepth--,v.lvPopoverPressDepth===0&&v.lvPopoverDeferredSwap){let c=v.lvPopoverDeferredSwap;v.lvPopoverDeferredSwap=null;try{c()}catch{}}};o.addEventListener("pointerdown",()=>{v.lvPopoverPressDepth++;let c=!1,C=()=>{if(c)return;c=!0,typeof y<"u"&&typeof y.removeEventListener=="function"&&(y.removeEventListener("pointerup",C,!0),y.removeEventListener("pointercancel",C,!0)),o.removeEventListener("pointerup",C,!0),o.removeEventListener("pointercancel",C,!0);let k=v.lvPopoverPressCleanups.indexOf(P);k>=0&&v.lvPopoverPressCleanups.splice(k,1),d()},P=()=>{c=!0,typeof y<"u"&&typeof y.removeEventListener=="function"&&(y.removeEventListener("pointerup",C,!0),y.removeEventListener("pointercancel",C,!0)),o.removeEventListener("pointerup",C,!0),o.removeEventListener("pointercancel",C,!0)};v.lvPopoverPressCleanups.push(P),o.addEventListener("pointerup",C,{once:!0,capture:!0}),o.addEventListener("pointercancel",C,{once:!0,capture:!0}),typeof y<"u"&&typeof y.addEventListener=="function"&&(y.addEventListener("pointerup",C,{once:!0,capture:!0}),y.addEventListener("pointercancel",C,{once:!0,capture:!0}))},!0);let L=r.length>=3?520:440,x=()=>{if(!(!o||!o.style))try{let c=typeof y<"u"&&typeof y.innerWidth=="number"&&y.innerWidth>0?y.innerWidth:1200,C=typeof y<"u"&&typeof y.innerHeight=="number"&&y.innerHeight>0?y.innerHeight:800,P=Math.min(L,Math.max(280,c-24));if(o.style.width=`${P}px`,o.style.position="fixed",a&&typeof a.getBoundingClientRect=="function"){let k=a.getBoundingClientRect();if(k&&typeof k.bottom=="number"&&k.bottom>0){o.style.top=`${Math.round(k.bottom+6)}px`;let I=Math.max(12,c-P-12),Z=Math.round(c-(k.right||0)-8),Q=Math.max(12,Math.min(Z,I));o.style.right=`${Q}px`;let b=Math.max(180,Math.min(C-k.bottom-16,C-24));o.style.maxHeight=`${b}px`}else o.style.top="42px",o.style.right="16px",o.style.maxHeight=`${Math.max(180,C-58)}px`}else o.style.top="42px",o.style.right="16px",o.style.maxHeight=`${Math.max(180,C-58)}px`;try{let k=typeof y<"u"&&y.siyuan?.zIndex;o.style.zIndex=String(typeof k=="number"?Math.max(300,k+20):300)}catch{o.style.zIndex="300"}}catch{}};x(),o.style&&(o.style.display="flex",o.style.flexDirection="column",o.style.borderRadius="18px",o.style.overflow="hidden");let w=Oo(),S=Fo(),T=t,H=l,_=i,R=Math.max(0,Math.min(e??0,Math.max(0,r.length-1))),u=!1,h=[],E=0,z=0,F=null,ae=!1,le=null,J=[];r.forEach(c=>{if(typeof c.badgeProvider=="function")try{let C=c.badgeProvider();C instanceof Promise?J.push({item:c,promise:C}):C&&typeof C=="string"?c.badge=C:c.badge=void 0}catch{}});let O=r.length>0&&r.every(c=>c.state==="pinned"),ne=(c="✓ 已保存")=>{if(typeof o.querySelector!="function")return;let C=o.querySelector(".lv-pop-save-toast");if(C){if(C.textContent=c,C.classList?.add?.("visible"),le!==null)try{Ce(le)}catch{}le=Number((typeof y<"u"?y.setTimeout:Ee)(()=>{le=null;try{C.classList?.remove?.("visible")}catch{}},1600))}},j=()=>{if(!T||typeof o.querySelector!="function")return;let c=o.querySelector(".lv-pop-notebook-select");if(!c)return;let C=c.getAttribute("data-selected-nb")||"";Ye().then(P=>{if(!c.isConnected||!P.length)return;let k='<option value="">✨ 自动识别默认日记本</option>'+P.map(I=>`<option value="${M(I.id)}" ${I.id===C?"selected":""}>📔 ${M(I.name)}</option>`).join("");c.innerHTML=k}).catch(()=>{})},oe=()=>{let c=typeof y<"u"&&y.loadAiRouterConfig||null,C=typeof y<"u"&&y.saveAiRouterConfig||null,P=typeof y<"u"&&y.saveTier2SecretToHost||null;if(typeof c=="function"&&typeof C=="function"){let k=c(),I=o.querySelector(".lv-ai-pref-provider-select")?.value||"auto",Z=o.querySelector(".lv-ai-custom-url-input")?.value.trim()||void 0,Q=o.querySelector(".lv-ai-custom-key-input"),b=Q?.value.trim()||"",p=o.querySelector(".lv-ai-custom-model-input")?.value.trim()||void 0,g=o.querySelector(".lv-ai-ollama-url-input")?.value.trim()||void 0,f=!!o.querySelector(".lv-ai-public-free-toggle")?.checked;b&&(typeof P=="function"?Promise.resolve(P(b)):zn(b)).then(B=>{if(B?.ok){try{if(typeof Ne<"u"){let G=Ne.getItem("lv_ai_router_config_v1");if(G){let ie=JSON.parse(G);ie?.userCustom&&"apiKey"in ie.userCustom&&(delete ie.userCustom.apiKey,ie.userCustom.hasSecret=!0,Ne.setItem("lv_ai_router_config_v1",JSON.stringify(ie)))}}}catch{}let te=c();te?.userCustom&&delete te.userCustom.apiKey,te.userCustom={...te.userCustom||{},hasSecret:!0,secretSlot:"lv_ai_secret_tier2_apikey"},C(te),Q&&(Q.value="",Q.placeholder="•••••••• (已安全存入思源密钥库，留空保持不变)",Q.setAttribute("data-has-secret","true"))}}).catch(()=>{});let $=!!(typeof y<"u"&&y.hasTier2SecretConfigured?.());k.preferredProvider=I==="auto"?void 0:I,k.userCustom={...k.userCustom||{},baseUrl:Z,model:p,hasSecret:$,secretSlot:"lv_ai_secret_tier2_apikey"},delete k.userCustom.apiKey,k.ollama={...k.ollama||{},baseUrl:g||"http://127.0.0.1:11434"},k.publicFree={...k.publicFree||{},enabled:f},C(k),ne("✓ AI 调度配置已更新")}},W=()=>{if(!T||typeof o.querySelector!="function")return;let c=q.getAiHubUi?.();if(c&&typeof c.attachAiHubEventListeners=="function"){c.attachAiHubEventListeners(o,oe,ne);return}typeof q.loadAiHubUi=="function"&&q.loadAiHubUi().then(C=>{if(!C||!o.isConnected||!T)return;let P=o.querySelector(".lv-pop-ai-hub-slot");if(P){let k=typeof y<"u"&&y.loadAiRouterConfig?y.loadAiRouterConfig():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},I=k.preferredProvider||"auto";P.innerHTML=`${C.buildAiWaterfallFlowchartHtml(I)}
${C.buildAiTierCardsHtml(k,!0)}`}C.attachAiHubEventListeners?.(o,oe,ne)}).catch(()=>{let C=o.querySelector(".lv-pop-ai-hub-loading");C&&(C.textContent="⚠️ 暂无法加载 AI 调度中枢，请稍后重试。")})},X=()=>{if(typeof o.querySelector=="function")try{let c=o.querySelector(".lv-pop-today-ticker");if(c&&c.parentNode){let C=m.createElement("div");C.innerHTML=fo(nn(r));let P=C.firstElementChild;P&&Bn(()=>{try{c.isConnected&&P.isConnected===!1&&c.parentNode&&c.parentNode.replaceChild(P,c)}catch{}})}}catch{}},ue=()=>{if(typeof o.querySelector=="function")try{let c=o.querySelector(".lv-pop-actions-drawer");c&&(c.innerHTML=bo(r[R],S))}catch{}},ye=()=>{if(typeof o.querySelectorAll=="function")try{o.querySelectorAll(".lv-pop-tile").forEach((C,P)=>{if(P===R){if(C.classList&&typeof C.classList.add=="function"&&C.classList.add("lv-pop-tile-focused"),typeof C.scrollIntoView=="function")try{C.scrollIntoView({block:"nearest"})}catch{}}else C.classList&&typeof C.classList.remove=="function"&&C.classList.remove("lv-pop-tile-focused")}),ue()}catch{}},ke=()=>{let c=typeof o.querySelector=="function"?o.querySelector(".lv-pop-actions-drawer"):null;c?.addEventListener("mouseenter",()=>{ae=!0}),c?.addEventListener("mouseleave",()=>{ae=!1})},Le=()=>{if(typeof o.querySelector!="function")return;let c=o.querySelector(".lv-pop-search-input"),C=o.querySelector(".lv-pop-search-clear"),P=o.querySelector(".lv-pop-search-bar .lv-pop-kbd"),k=o.querySelector(".lv-pop-search-history"),I=o.querySelector(".lv-pop-omni-results"),Z=o.querySelector(".lv-pop-grid, .lv-pop-list");if(!c||!I)return;let Q=()=>{if(!k)return;let b=Rn();if(!b.length||c.value.trim()){k.classList?.remove?.("visible"),k.innerHTML="";return}k.innerHTML='<span class="lv-pop-strip-label">最近:</span>'+b.slice(0,5).map(p=>`<button type="button" class="lv-pop-strip-chip lv-pop-hist-chip" data-kw="${M(p)}">${M(p)}</button>`).join(""),k.classList?.add?.("visible")};c.addEventListener("focus",()=>{c.value.trim()||Q()}),c.addEventListener("blur",()=>{(typeof y<"u"?y.setTimeout:Ee)(()=>{try{k?.classList?.remove?.("visible")}catch{}},160)}),C?.addEventListener("click",b=>{b.stopPropagation(),c.value="",c.dispatchEvent(new Me("input")),c.focus()}),k?.addEventListener("click",b=>{let p=b.target?.closest(".lv-pop-hist-chip");if(!p)return;b.stopPropagation();let g=p.getAttribute("data-kw")||"";g&&(c.value=g,c.dispatchEvent(new Me("input")),c.focus())}),c.addEventListener("input",()=>{let b=c.value.trim().toLowerCase(),p=++z;if(F!==null){try{Ce(F)}catch{}F=null}if(C&&C.classList?.toggle?.("visible",!!b),P&&(P.textContent=b?"↵":"/"),!b){u=!1,h=[],I.style.display="none",Z&&(Z.style.display=w==="list"?"flex":"grid"),ue(),m.activeElement===c&&Q();return}k?.classList?.remove?.("visible"),u=!0,Z&&(Z.style.display="none"),I.style.display="flex";let g=r.filter(A=>A.name.toLowerCase().includes(b)||A.fullName&&A.fullName.toLowerCase().includes(b)||A.desc&&A.desc.toLowerCase().includes(b)),f=[];r.forEach(A=>{(A.actions||[]).forEach(B=>{B.toLowerCase().includes(b)&&f.push({plugin:A,action:B})})});let $=(A,B)=>{if(p!==z||typeof o.isConnected=="boolean"&&!o.isConnected)return;h=[];let te="";if(/^(查重|对账|冲突|排重|dup|dedup)/i.test(b.trim())){let K=h.length;h.push({label:"全思源文档查重与对账治理",onSelect:()=>{en(b),ge(),ft()}}),te+=`
                      <button type="button" class="lv-pop-hit-item ${K===E?"focused":""}" data-omni-idx="${K}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:rgba(239,68,68,0.12);color:var(--b3-theme-error,#ef4444);flex-shrink:0;">🧹 治理</span>
                          <span style="font-size:12.5px;font-weight:700;color:var(--lv-lp-accent,#2563eb);white-space:nowrap;">全思源文档查重与对账治理工作室</span>
                          <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">同名文档 · 段落去重 · 同步冲突与日记排重</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">打开 ➔</span>
                      </button>
                    `}if(g.forEach(K=>{let se=h.length,xe=Qe(K.id,K.color);h.push({label:K.fullName||K.name,onSelect:()=>{Re(K.id),ge();try{K.onClick()}catch{}}}),te+=`
                      <button type="button" class="lv-pop-hit-item ${se===E?"focused":""}" data-omni-idx="${se}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:${xe};flex-shrink:0;">插件</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);white-space:nowrap;">${M(K.fullName||K.name)}</span>
                          <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${M(K.desc||"")}</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">启动 ➔</span>
                      </button>
                    `}),f.slice(0,5).forEach(({plugin:K,action:se})=>{let xe=h.length;h.push({label:se,onSelect:()=>{Re(K.id),ge();try{$e().executeAction(K.id,se)}catch{}}}),te+=`
                      <button type="button" class="lv-pop-hit-item ${xe===E?"focused":""}" data-omni-idx="${xe}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.14);color:var(--b3-theme-success,#059669);flex-shrink:0;">⚡ ${M(K.name)}</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,var(--b3-theme-on-background,#0f172a));overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${M(se)}</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">执行 ➔</span>
                      </button>
                    `}),A.slice(0,12).forEach(K=>{let se=h.length;h.push({label:K.title,onSelect:()=>{en(b),ge(),ro(K)}}),te+=`
                      <button type="button" class="lv-pop-hit-item ${se===E?"focused":""}" data-omni-idx="${se}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;overflow:hidden;">
                          <span style="font-size:10px;font-weight:600;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">${M(K.source||K.badge||"小驴")}</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${M(K.title)}</span>
                          ${K.snippet?`<span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${M(K.snippet)}</span>`:""}
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">直达 ➔</span>
                      </button>
                    `}),E>=h.length&&(E=Math.max(0,h.length-1)),!B.done)te+=`<div style="text-align:center;padding:6px 12px;font-size:11px;color:var(--lv-lp-text-sub,#64748b);">🔍 正在流式检索全生态知识库 (${B.pending} 项进行中)…</div>`;else if(h.length===0){let K=c.value.trim();te=`
                      <div style="text-align:center;padding:22px 16px 12px;font-size:12px;color:var(--lv-lp-text-sub,#64748b);">
                        未在小驴全家桶中穿透检索到与 “<strong style="color:var(--lv-lp-text,#0f172a);">${M(K)}</strong>” 相关的条目
                      </div>
                      <div class="lv-pop-empty-actions" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:0 14px 18px;">
                        <button type="button" class="lv-pop-sub-btn lv-omni-empty-note-btn" data-search-kw="${M(K)}" style="padding:5px 12px;font-size:11.5px;font-weight:600;">⚡ 以此内容一键记事</button>
                        <button type="button" class="lv-pop-sub-btn lv-omni-empty-task-btn" data-search-kw="${M(K)}" style="padding:5px 12px;font-size:11.5px;font-weight:600;">✅ 以此标题新建待办</button>
                      </div>
                    `}I.innerHTML=te;let ie=o.querySelector(".lv-pop-actions-title");ie&&(ie.textContent=B.done?`🔍 全生态万物穿透检索 · 命中 ${h.length} 条 (↑↓ 选择 · ↵ 直达)`:`🔍 正在流式检索… 已命中 ${h.length} 条`)};E=0,$([],{done:!1,pending:1,total:1}),F=Number((typeof y<"u"?y.setTimeout:Ee)(()=>{F=null,p===z&&(typeof o.isConnected=="boolean"&&!o.isConnected||Gn.searchStream(b,(A,B)=>{$(A,B)}).catch(()=>{}))},85))})},D=c=>{let C=[];if(c?.preserveScroll&&typeof o.querySelector=="function")for(let P of[".lv-pop-grid",".lv-pop-list",".lv-pop-pref-drawer",".lv-pop-inbox-drawer"]){let k=o.querySelector(P);k&&k.scrollTop>0&&C.push({sel:P,top:k.scrollTop})}if(c?.refreshItems){let P=new Map(r.map(k=>[k.id,k.badge]));s=$e().getItems(),r=s.filter(k=>k.state!=="hidden"),r.forEach(k=>{let I=P.get(k.id);I&&!k.badge&&(k.badge=I)}),O=r.length>0&&r.every(k=>k.state==="pinned"),R=Math.max(0,Math.min(R,Math.max(0,r.length-1)))}if(u=!1,h=[],ae=!1,o.classList?.add?.("lv-popover-settled"),Bn(()=>{o.innerHTML=gn(r,O,{view:w,focusedIndex:R,showPrefDrawer:T,showInboxDrawer:H,inboxFilter:_,actionLimit:S,allItems:s})}),ye(),Le(),ke(),j(),W(),C.length&&typeof o.querySelector=="function")for(let{sel:P,top:k}of C){let I=o.querySelector(P);I&&(I.scrollTop=k)}};if(o.innerHTML=gn(r,O,{view:w,focusedIndex:R,showPrefDrawer:T,showInboxDrawer:H,inboxFilter:_,actionLimit:S,allItems:s}),ye(),Le(),ke(),j(),W(),J.forEach(({item:c,promise:C})=>{C.then(P=>{if(P&&typeof P=="string"){if(c.badge=P,typeof o.querySelector=="function"){let k=o.querySelector(`[data-id="${c.id}"]`);if(k){let I=k.querySelector(".lv-pop-badge");I||(I=m.createElement("span"),I.className=`lv-pop-badge ${c.badgeType?`lv-badge-${c.badgeType}`:"lv-badge-primary"}`,k.appendChild(I)),I.textContent=P}X()}Be()}else!P&&c.badge&&(c.badge=void 0,typeof o.querySelector=="function"&&(o.querySelector(`[data-id="${c.id}"]`)?.querySelector(".lv-pop-badge")?.remove(),X()),Be())}).catch(()=>{})}),typeof o.addEventListener=="function"){o.addEventListener("change",k=>{let I=k.target;if(!I||typeof I.closest!="function")return;let Z=I.closest(".lv-pop-state-select");if(Z){let G=Z.getAttribute("data-state-id"),ie=Z.value;G&&(ie==="pinned"||ie==="docked"||ie==="hidden")&&($e().setPluginState(G,ie),nt(),D({preserveScroll:!0,refreshItems:!0}),ne("✓ 图标状态已更新"));return}let Q=I.closest(".lv-pop-rule-toggle");if(Q){let G=Q.getAttribute("data-rule-id");G&&(zt.toggleRule(G,!!Q.checked),ne(Q.checked?"✓ 规则已启用":"✓ 规则已停用"));return}let b=I.closest(".lv-pop-mobile-mode-select");if(b){let G=b.value;(G==="both"||G==="ball"||G==="topbar"||G==="none")&&(Jt(G),ne("✓ 入口形态已保存"));return}let p=I.closest(".lv-pop-lifelog-cats-input");if(p){let G=p.value.split(/[,，]/).map(ie=>ie.trim()).filter(Boolean);G.length>0&&(Te({lifeLogCategories:G}),ne("✓ 分类已保存"));return}let g=I.closest(".lv-pop-notebook-select");if(g){let G=g.value.trim();Te({lifeLogNotebookId:G||void 0,diaryNotebookId:G||void 0,quickNoteNotebookId:G||void 0}),G&&Ye().then(ie=>{let K=ie.find(xe=>xe.id===G),se=g.selectedOptions?.[0];K&&se&&(se.textContent=`📔 ${K.name}`)}).catch(()=>{}),ne("✓ 日记本已保存");return}let f=I.closest(".lv-ai-pref-provider-select"),$=I.closest(".lv-ai-custom-url-input"),A=I.closest(".lv-ai-custom-key-input"),B=I.closest(".lv-ai-custom-model-input"),te=I.closest(".lv-ai-ollama-url-input");if(f||$||A||B||te){oe();return}}),o.addEventListener("click",k=>{let I=k.target;if(!I||typeof I.closest!="function")return;if(I.closest(".lv-pop-restore-hidden-btn")){k.stopPropagation(),_n(),D({preserveScroll:!1,refreshItems:!0}),ne("✓ 已恢复显示全部隐藏插件");return}let Q=I.closest(".lv-pop-order-up-btn");if(Q){k.stopPropagation();let U=Q.getAttribute("data-order-id");U&&$e().movePluginOrder?.(U,"up")&&(D({preserveScroll:!0,refreshItems:!0}),ne("✓ 磁贴已上移"));return}let b=I.closest(".lv-pop-order-down-btn");if(b){k.stopPropagation();let U=b.getAttribute("data-order-id");U&&$e().movePluginOrder?.(U,"down")&&(D({preserveScroll:!0,refreshItems:!0}),ne("✓ 磁贴已下移"));return}if(I.closest(".lv-pop-reset-order-btn")){k.stopPropagation(),$e().resetPluginOrder?.(),D({preserveScroll:!0,refreshItems:!0}),ne("✓ 已恢复默认顺序");return}if(I.closest(".lv-test-ai-btn")){k.stopPropagation();let U=o.querySelector(".lv-ai-test-badge");U&&(U.textContent="⏳ 测速中...",U.style.color="var(--lv-lp-accent,#2563eb)");let ce=y.getSharedAiRouter?y.getSharedAiRouter():null;if(!ce){U&&(U.textContent="未检测到调度中枢",U.style.color="#ef4444");return}ce.chat({messages:[{role:"user",content:"ping"}],taskType:"chat",timeoutMs:6e3}).then(de=>{if(U)if(de.ok){let De=de.provider==="siyuan"?"思源智能体":de.provider==="user_custom"?"自定义Key":de.provider==="ollama"?"本地Ollama":de.provider==="public_free"?"免费公用池":"离线规则";U.textContent=`✓ ${De} (${de.latencyMs}ms)`,U.style.color="#10b981"}else U.textContent=`✗ 测试失败: ${de.error||"超时"}`,U.style.color="#ef4444"}).catch(de=>{U&&(U.textContent=`✗ 异常: ${de?.message||String(de)}`,U.style.color="#ef4444")});return}if(I.closest(".lv-quick-note-btn")){k.stopPropagation(),Ve();return}if(I.closest(".lv-quick-lifelog-btn")){k.stopPropagation(),$t();return}let A=I.closest(".lv-quick-clip-btn");if(A){k.stopPropagation(),A.setAttribute("data-busy","true"),Ut().finally(()=>{try{A.removeAttribute("data-busy")}catch{}});return}let B=I.closest(".lv-quick-diary-bottom-btn");if(B){k.stopPropagation(),B.setAttribute("data-busy","true"),Ge().finally(()=>{try{B.removeAttribute("data-busy")}catch{}});return}if(I.closest(".lv-quick-task-mgr-btn")){k.stopPropagation(),jt();return}let G=I.closest(".lv-quick-new-task-btn");if(G){k.stopPropagation(),G.setAttribute("data-busy","true"),Ft().finally(()=>{try{G.removeAttribute("data-busy")}catch{}});return}let ie=I.closest(".lv-quick-random-walk-btn");if(ie){k.stopPropagation(),ie.setAttribute("data-busy","true"),St().finally(()=>{try{ie.removeAttribute("data-busy")}catch{}});return}let K=I.closest(".lv-quick-reload-btn");if(K){k.stopPropagation(),K.setAttribute("data-busy","true"),hn().finally(()=>{try{K.removeAttribute("data-busy")}catch{}});return}let se=I.closest(".lv-inbox-filter-btn");if(se){k.stopPropagation();let U=se.getAttribute("data-inbox-filter");(U==="all"||U==="unread"||U==="alert"||U==="siyuan")&&(_=U,D({preserveScroll:!0}));return}let xe=I.closest(".lv-pop-view-tab[data-view]");if(xe){k.stopPropagation();let U=xe.getAttribute("data-view")==="list"?"list":"grid";U!==w&&(w=U,jo(U),D());return}if(I.closest(".lv-pop-focus-btn")){if(k.stopPropagation(),rt())Gt(),N.capsule({source:"罗盘",message:"已退出全局专注模式",duration:2e3,archive:!1});else{let U=new Y,ce=new Y(U);ce.setHours(23,0,0,0),ce.getTime()<=U.getTime()&&ce.setTime(U.getTime()+2*36e5),Qt(ce.getTime()),N.capsule({source:"罗盘",message:`已开启专注模式至 ${ce.toTimeString().slice(0,5)}`,duration:2500,archive:!1})}Be(),D({preserveScroll:!0});return}if(I.closest(".lv-pop-inbox-btn")){k.stopPropagation(),H=!H,H&&(T=!1),D();return}if(I.closest(".lv-inbox-mark-all-btn")){k.stopPropagation(),N.markAllRead(),Be(),D({preserveScroll:!0}),N.capsule({source:"通知中心",message:"✓ 已全部标为已读",duration:1600,archive:!1});return}if(I.closest(".lv-inbox-clear-btn")){k.stopPropagation(),N.clearHistory(),Be(),D(),N.capsule({source:"通知中心",message:"✓ 已清空通知历史",duration:1600,archive:!1});return}let re=I.closest(".lv-inbox-diag-btn");if(re){k.stopPropagation();let U=re.textContent||"🩺 诊断";re.textContent="…收集",(async()=>{try{let ce=await At.buildDiagnosticReport(),de=await mt(ce);re.textContent=de?"✓ 已复制":"✗ 复制失败",N.capsule({source:"通知中心",message:de?`🩺 诊断报告已复制，请发 QQ 群 ${je} 或邮箱 ${Ct}`:`🩺 报告复制失败，请截图发 QQ 群 ${je}`,duration:3e3,archive:!1})}catch(ce){re.textContent="✗ 复制失败",N.capsule({source:"通知中心",message:`🩺 诊断报告生成失败：${ce instanceof Error?ce.message:"未知错误"}（可截图反馈至 QQ 群 ${je}）`,duration:3e3,archive:!1})}finally{Ee(()=>{try{re.textContent=U}catch{}},1800)}})();return}let Se=I.closest(".lv-inbox-copy-btn");if(Se){k.stopPropagation();let U=Se.getAttribute("data-inbox-id"),ce=N.getHistory().find(de=>de.id===U);if(ce){let de=`${ce.source?`[${ce.source}] `:""}${ce.title?`${ce.title}: `:""}${ce.message||""}`.trim();mt(de).then(De=>{De&&(Se.textContent="✓ 已复制",Ee(()=>{try{Se.textContent="复制"}catch{}},1200))})}return}let me=I.closest(".lv-inbox-action-btn");if(me){k.stopPropagation();let U=me.getAttribute("data-inbox-id");U&&N.markRead(U);let ce=N.getHistory().find(de=>de.id===U);if(ce&&ce.action?.onClick){ge();try{ce.action.onClick()}catch(de){console.warn("[LvNotify] 通知行动执行失败:",de)}}return}let we=I.closest(".lv-inbox-item.unread");if(we){k.stopPropagation();let U=we.getAttribute("data-inbox-id");U&&(N.markRead(U),Be(),D({preserveScroll:!0}));return}if(I.closest(".lv-pop-pref-btn")){k.stopPropagation(),ge(),$n();return}let It=I.closest(".lv-pop-unmute-btn");if(It){k.stopPropagation();let U=It.getAttribute("data-unmute-cat");U&&(N.clearCategoryMute(U),N.capsule({source:"免打扰",message:`已恢复「${U}」的正常通知提醒`,duration:2e3,archive:!1}),D({preserveScroll:!0}),ne("✓ 已解除静音"));return}if(I.closest(".lv-pop-actions-limit-btn")){k.stopPropagation(),S=S==="all"?3:"all",Ko(S),ue();return}let Cn=I.closest(".lv-pop-action-row");if(Cn){k.stopPropagation();let U=Cn.getAttribute("data-action-plugin"),ce=Cn.getAttribute("data-action-name");if(U&&ce){Re(U),ge();try{$e().executeAction(U,ce)}catch(de){console.warn("[LvLaunchpad] 二级行动失败:",de)}}return}let $o=I.closest(".lv-omni-empty-note-btn");if($o){k.stopPropagation();let U=$o.getAttribute("data-search-kw")||"";ge(),Ve(U);return}let To=I.closest(".lv-omni-empty-task-btn");if(To){k.stopPropagation();let U=To.getAttribute("data-search-kw")||"";ge(),Ve("- [ ] "+U);return}let Io=I.closest(".lv-pop-hit-item");if(Io){k.stopPropagation();let U=parseInt(Io.getAttribute("data-omni-idx")||"0",10),ce=h[U];ce&&ce.onSelect();return}let Mo=I.closest(".lv-pop-strip-chip:not(.lv-pop-hist-chip), .lv-pop-today-card, .lv-pop-ticker-pill");if(Mo){k.stopPropagation();let U=Mo.getAttribute("data-recent-id"),ce=r.find(de=>de.id===U);if(ce){Re(ce.id),ge();try{ce.onClick()}catch(de){console.warn("[LvLaunchpad] 快捷启动失败:",de)}}return}let An=I.closest(".lv-pop-diary-btn");if(An){k.stopPropagation(),An.setAttribute("data-busy","true"),pn().finally(()=>{try{An.removeAttribute("data-busy")}catch{}ge()});return}let Hn=I.closest(".lv-pop-backup-btn");if(Hn){k.stopPropagation(),Hn.setAttribute("data-busy","true"),N.capsule({source:"罗盘",message:"💾 正在打包小驴全家桶联合备份…",duration:2200,archive:!1}),(async()=>{try{let U=await Xt.exportFull(),ce=new Blob([JSON.stringify(U,null,2)],{type:"application/json;charset=utf-8"}),de=URL.createObjectURL(ce),De=m.createElement("a");De.href=de,De.download=`xiaolv-ecosystem-backup-${tt()}.json`,m.body.appendChild(De),De.click(),De.remove(),Ee(()=>URL.revokeObjectURL(de),1e3);let Mt=U.failed?.length??0;N.capsule({source:"罗盘",message:Mt>0?`已发起部分备份下载：${Object.keys(U.plugins).length} 项成功，${Mt} 项失败；详见备份清单`:"💾 已发起小驴联合备份下载，请核对下载文件",duration:4e3,level:Mt>0?"warn":"success"})}catch{N.card({source:"罗盘",level:"error",message:"备份导出失败，尚未生成可下载文件，请重试",duration:5e3})}finally{try{Hn.removeAttribute("data-busy")}catch{}ge()}})();return}if(I.closest(".lv-pop-restore-btn")){k.stopPropagation(),qn();return}if(I.closest(".lv-pop-store-btn")){k.stopPropagation(),ge(),He.openStoreDialog();return}if(I.closest(".lv-pop-dedup-btn")){k.stopPropagation(),ft();return}if(I.closest(".lv-pop-sponsor-btn")){k.stopPropagation(),ge(),Tn();return}if(I.closest(".lv-pop-join-qq-btn")){k.stopPropagation(),In();return}if(I.closest(".lv-pop-toggle-all-btn")){k.stopPropagation();let U=O?"docked":"pinned";for(let de of r)$e().setPluginState(de.id,U);nt(),D({preserveScroll:!0,refreshItems:!0});let ce=Math.max(0,(s?.length||0)-r.length);N.capsule({source:"罗盘",message:U==="pinned"?ce>0?`📌 已将可见插件平铺至顶栏（${ce} 个隐藏插件保持隐藏）`:"📌 已将全部插件平铺至顶栏":"🧭 已将插件收敛回小驴罗盘",duration:1800,archive:!1});return}let Co=I.closest(".lv-pop-pin-btn");if(Co){k.stopPropagation();let U=Co.getAttribute("data-pin-id");if(U){let de=(Pn()[U]||"docked")==="pinned"?"docked":"pinned";$e().setPluginState(U,de),nt(),D({preserveScroll:!0,refreshItems:!0});let De=r.find(Mt=>Mt.id===U);N.capsule({source:"罗盘",message:de==="pinned"?`📌 已置顶「${De?.name||U}」到顶栏`:`📥 已将「${De?.name||U}」收敛至罗盘`,duration:1600,archive:!1})}return}if(I.closest(".lv-pop-close-btn")){k.stopPropagation(),ge();return}let Ao=I.closest(".lv-pop-tile");if(Ao){let U=Ao.getAttribute("data-idx");if(U!==null){let ce=parseInt(U,10),de=r[ce];if(de){Re(de.id),ge();try{de.onClick()}catch(De){console.warn("[LvLaunchpad] 启动失败:",De)}}}}});let c=null,C=-1,P=()=>{if(c!==null){try{Ce(c)}catch{}c=null}C=-1};o.addEventListener("mousemove",k=>{if(ae){P();return}let I=k.target;if(!I||typeof I.closest!="function")return;if(I.closest(".lv-pop-actions-drawer")){P();return}let Z=I.closest(".lv-pop-tile");if(Z){let Q=Z.getAttribute("data-idx");if(Q!==null){let b=parseInt(Q,10);if(b>=0&&b<r.length&&b!==R){if(C===b&&c!==null)return;P(),C=b;let p=typeof y<"u"&&typeof y.setTimeout=="function"?y.setTimeout.bind(y):Ee;c=Number(p(()=>{c=null,!ae&&o.isConnected&&b!==R&&(R=b,ye())},80))}else b===R&&P()}}else P()}),o.addEventListener("mouseleave",P),o.addEventListener("contextmenu",k=>{let Z=k.target?.closest?.(".lv-pop-tile");if(Z){k.preventDefault(),k.stopPropagation();let Q=Z.getAttribute("data-idx");Q!==null&&(R=parseInt(Q,10),ye(),ae=!0)}})}let V=bt();V.desktopPopoverKeyDownHandler=c=>{if(!c||typeof c.key!="string"||c.isComposing||c.keyCode===229)return;if(c.key==="Escape"){let b=ze?.top?.();if(c.defaultPrevented||b&&b.id!=="lv-desktop-launchpad-popover")return;try{c.preventDefault(),c.stopPropagation()}catch{}if(u&&typeof o.querySelector=="function"){let p=o.querySelector(".lv-pop-search-input");if(p&&p.value){p.value="",p.dispatchEvent(new Me("input"));return}}if(T||H){T=!1,H=!1,D();return}ge();return}if(c.key==="Tab"){let b=Array.from(o.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')).filter(f=>f.offsetParent!==null||f===m.activeElement);if(b.length===0)return;try{c.preventDefault(),c.stopPropagation()}catch{}let p=b.indexOf(m.activeElement),g;p===-1?g=0:g=(p+(c.shiftKey?-1:1)+b.length)%b.length,b[g]?.focus();return}if(u){if(c.key==="ArrowDown"){try{c.preventDefault(),c.stopPropagation()}catch{}h.length>0&&(E=(E+1)%h.length,typeof o.querySelectorAll=="function"&&o.querySelectorAll(".lv-pop-hit-item").forEach((b,p)=>{let g=p===E;if(b.classList.toggle("focused",g),g)try{b.scrollIntoView?.({block:"nearest"})}catch{}}));return}if(c.key==="ArrowUp"){try{c.preventDefault(),c.stopPropagation()}catch{}h.length>0&&(E=(E-1+h.length)%h.length,typeof o.querySelectorAll=="function"&&o.querySelectorAll(".lv-pop-hit-item").forEach((b,p)=>{let g=p===E;if(b.classList.toggle("focused",g),g)try{b.scrollIntoView?.({block:"nearest"})}catch{}}));return}if(c.key==="Enter"){try{c.preventDefault(),c.stopPropagation()}catch{}let b=h[E];b&&b.onSelect();return}return}let C=typeof m<"u"?m.activeElement:null,P=C?.tagName?.toUpperCase(),k=!!(C&&(P==="INPUT"||P==="TEXTAREA"||P==="SELECT"||C.isContentEditable)),I=!!(C?.classList?.contains?.("lv-pop-search-input")&&C.value);if(!k&&c.key==="/"&&!T&&!H&&typeof o.querySelector=="function"){let b=o.querySelector(".lv-pop-search-input");if(b){try{c.preventDefault(),c.stopPropagation()}catch{}b.focus();return}}if(T||H)return;let Z=w==="list"?1:r.length>=3?3:2;if(c.key==="ArrowDown"){try{c.preventDefault(),c.stopPropagation()}catch{}ae=!1,R+Z<r.length?R+=Z:R+1<r.length&&(R+=1),ye();return}if(c.key==="ArrowUp"){try{c.preventDefault(),c.stopPropagation()}catch{}ae=!1,R-Z>=0?R-=Z:R-1>=0&&(R-=1),ye();return}if(c.key==="ArrowRight"&&!I){try{c.preventDefault(),c.stopPropagation()}catch{}ae=!1,r.length>0&&(R=(R+1)%r.length),ye();return}if(c.key==="ArrowLeft"&&!I){try{c.preventDefault(),c.stopPropagation()}catch{}ae=!1,r.length>0&&(R=(R-1+r.length)%r.length),ye();return}if((c.key==="Enter"||c.key===" "&&!k)&&!I){try{c.preventDefault(),c.stopPropagation()}catch{}let b=r[R];if(b){Re(b.id),ge();try{b.onClick()}catch(p){console.warn("[LvLaunchpad] 键盘启动失败:",p)}}return}if(!k&&(c.key==="p"||c.key==="P")){try{c.preventDefault(),c.stopPropagation()}catch{}let b=r[R];if(b){let g=(Pn()[b.id]||"docked")==="pinned"?"docked":"pinned";$e().setPluginState(b.id,g),nt(),D({preserveScroll:!0,refreshItems:!0})}return}if(!k){if(c.key==="n"||c.key==="N"){try{c.preventDefault(),c.stopPropagation()}catch{}Ve();return}if(c.key==="l"||c.key==="L"){try{c.preventDefault(),c.stopPropagation()}catch{}$t();return}if(c.key==="v"||c.key==="V"){try{c.preventDefault(),c.stopPropagation()}catch{}Ut();return}if(c.key==="b"||c.key==="B"){try{c.preventDefault(),c.stopPropagation()}catch{}Ge();return}if(c.key==="t"||c.key==="T"){try{c.preventDefault(),c.stopPropagation()}catch{}jt();return}if(c.key==="k"||c.key==="K"){try{c.preventDefault(),c.stopPropagation()}catch{}Ft();return}if(c.key==="w"||c.key==="W"){try{c.preventDefault(),c.stopPropagation()}catch{}St();return}if(c.key==="r"||c.key==="R"){try{c.preventDefault(),c.stopPropagation()}catch{}hn();return}if(c.key==="d"||c.key==="D"){try{c.preventDefault(),c.stopPropagation()}catch{}ft();return}}let Q=parseInt(c.key,10);if(!k&&!isNaN(Q)&&Q>=1&&Q<=r.length){try{c.preventDefault(),c.stopPropagation()}catch{}let b=r[Q-1];if(b){Re(b.id),ge();try{b.onClick()}catch(p){console.warn("[LvLaunchpad] 键盘瞬发失败:",p)}}return}},typeof y<"u"&&typeof y.addEventListener=="function"&&y.addEventListener("keydown",V.desktopPopoverKeyDownHandler,!0),V.desktopPopoverOutsideClickHandler=c=>{let C=c.target;!Vt(o,C)&&a&&(Vt(a,C)||ge())};try{ze?.push?.({id:"lv-desktop-launchpad-popover",type:"menu",layer:"popover",dismiss:()=>{if(u&&typeof o.querySelector=="function"){let c=o.querySelector(".lv-pop-search-input");if(c&&c.value)return c.value="",c.dispatchEvent(new Me("input")),"keep"}return T||H?(T=!1,H=!1,D(),"keep"):(ge(),!0)}})}catch{}if(V.desktopPopoverOutsideBindTimer!==null){try{typeof y<"u"?y.clearTimeout(V.desktopPopoverOutsideBindTimer):Ce(V.desktopPopoverOutsideBindTimer)}catch{}V.desktopPopoverOutsideBindTimer=null}let ee=typeof y<"u"?y.setTimeout:Ee;if(V.desktopPopoverOutsideBindTimer=Number(ee(()=>{V.desktopPopoverOutsideBindTimer=null,!(!V.desktopPopoverOutsideClickHandler||!Uo())&&typeof y<"u"&&typeof y.addEventListener=="function"&&y.addEventListener("mousedown",V.desktopPopoverOutsideClickHandler,!0)},50)),V.desktopPopoverResizeHandler=x,typeof y<"u"&&typeof y.addEventListener=="function"&&y.addEventListener("resize",V.desktopPopoverResizeHandler),m.body&&typeof m.body.appendChild=="function"){m.body.appendChild(o);try{typeof y<"u"&&y.__LV_SYNC_NOTICE_AVOIDANCE__?.()}catch{}}}function wa(n){if(typeof m>"u")return null;let e=m.createElement("div");e.className="lv-sheet-tile",e.setAttribute("role","button"),e.setAttribute("tabindex","0"),e.setAttribute("aria-label",n.fullName||n.name),e.setAttribute("aria-expanded","false");let t=jn(n.svgIcon),l=n.color&&!n.color.startsWith("var(--lv-brand")?n.color:an[n.id];if(l&&e.style&&typeof e.style.setProperty=="function")try{e.style.setProperty("--tile-brand",l)}catch{}if(t){let x=m.createElement("span");x.className="lv-sheet-tile-icon",l&&(x.style.color=l),x.innerHTML=`<svg aria-hidden="true" style="fill:none!important;stroke:currentColor!important;"><use xlink:href="${t}" href="${t}"></use></svg>`,e.appendChild(x)}else if(Jn[n.id]){let x=m.createElement("span");x.className="lv-sheet-tile-icon",l&&(x.style.color=l),x.innerHTML=Pt(n.id,18),e.appendChild(x)}else{let x=m.createElement("span");x.className="lv-sheet-tile-dot",l&&(x.style.background=l),e.appendChild(x)}let i=m.createElement("span");i.className="lv-sheet-tile-name",i.textContent=n.fullName||n.name,e.appendChild(i);let a=m.createElement("span");if(a.className="lv-sheet-tile-desc",a.textContent=n.desc||"",e.appendChild(a),n.badge){let x=m.createElement("span");x.className="lv-sheet-tile-badge",n.badgeType==="success"?x.classList.add("lv-sheet-tile-badge--success"):(n.badgeType==="warn"||n.badgeType==="error")&&x.classList.add("lv-sheet-tile-badge--warn"),x.textContent=n.badge,e.appendChild(x)}let s=!1,r,o=()=>{r!==void 0&&(y.clearTimeout(r),r=void 0)},v=()=>{o(),r=y.setTimeout(()=>{s=!1,r=void 0},1500)};e.addEventListener("click",x=>{if(s){s=!1,o(),x.preventDefault(),x.stopPropagation();return}pe(8),Re(n.id),fe(),Ht();try{n.onClick()}catch(w){console.warn("[LvLaunchpad] 磁贴唤起失败:",w)}}),e.addEventListener("keydown",x=>{let w=x;w.target===e&&(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),e.click())});let d=()=>{pe(14);let x=m.getElementById(Ze);if(!x)return;if(e.classList.contains("lv-sheet-tile--expanded")){e.classList.remove("lv-sheet-tile--expanded"),e.setAttribute("aria-expanded","false"),e.querySelectorAll(".lv-sheet-tile-actions").forEach(T=>T.remove());return}let w=Array.isArray(n.actions)?n.actions.filter(T=>typeof T=="string"&&T.trim()!==""):[];if(w.length===0)return;x.querySelectorAll(".lv-sheet-tile--expanded").forEach(T=>{T.classList.remove("lv-sheet-tile--expanded"),T.setAttribute("aria-expanded","false")}),e.classList.add("lv-sheet-tile--expanded"),e.setAttribute("aria-expanded","true"),x.querySelectorAll(".lv-sheet-tile-actions").forEach(T=>T.remove());let S=m.createElement("span");S.className="lv-sheet-tile-actions";for(let T of w){let H=m.createElement("button");H.type="button",H.className="lv-sheet-action-chip",H.textContent=T,H.addEventListener("click",_=>{_.stopPropagation(),pe(8),Re(n.id),fe(),Ht();try{$e().executeAction(n.id,T)}catch(R){console.warn("[LvLaunchpad] 行动直达失败:",R)}}),S.appendChild(H)}e.appendChild(S)};e.addEventListener("contextmenu",x=>{x.preventDefault(),x.stopPropagation(),d()});let L;return e.addEventListener("touchstart",()=>{s=!1,o(),L!==void 0&&y.clearTimeout(L),L=y.setTimeout(()=>{L=void 0,s=!0,d()},500)},{passive:!0}),e.addEventListener("touchend",()=>{L!==void 0&&(y.clearTimeout(L),L=void 0),s&&v()},{passive:!0}),e.addEventListener("touchmove",()=>{L!==void 0&&(y.clearTimeout(L),L=void 0)},{passive:!0}),e.addEventListener("touchcancel",()=>{L!==void 0&&(y.clearTimeout(L),L=void 0),s&&v()},{passive:!0}),e}function yo(){if(typeof m>"u")return;let n=()=>mo();try{n()}catch(e){console.error("[LvLaunchpad] 移动端弹射坞打开异常，尝试自愈重试:",e),fe(!0);try{n()}catch(t){console.error("[LvLaunchpad] 移动端弹射坞自愈重试仍失败:",t);try{N.capsule({source:"罗盘",message:"罗盘弹射坞打开异常，请查看控制台 [LvLaunchpad] 日志",duration:4e3,level:"error",archive:!1})}catch{}}}}function mo(){if(typeof m>"u")return;let n=m.getElementById(Ze);if(n)if(n.classList.contains("lv-sheet-closing")){try{n.remove()}catch{}let p=bt();if(p.sheetCloseTimer!==void 0){try{y.clearTimeout(p.sheetCloseTimer)}catch{}p.sheetCloseTimer=void 0}}else return;on(),Zn(!0);let e=m.createElement("div");e.id=Ze,e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","小驴罗盘弹射坞"),e.setAttribute("data-prevent-swipe","true");let t=m.createElement("div");t.className="lv-sheet",t.setAttribute("data-prevent-swipe","true"),e.appendChild(t);let l=m.createElement("div");l.className="lv-sheet-handle",l.setAttribute("aria-hidden","true"),t.appendChild(l);let i=$e().getItems(),a=i.filter(p=>p.state!=="hidden");a.sort((p,g)=>(p.state==="pinned"?0:1)-(g.state==="pinned"?0:1));let s=m.createElement("div");s.className="lv-sheet-head";let r=m.createElement("span");r.className="lv-sheet-title",r.textContent="🧭 小驴罗盘",s.appendChild(r);let o=m.createElement("div");o.className="lv-sheet-head-actions";let v=m.createElement("button");v.type="button",v.className="lv-sheet-moon",v.setAttribute("aria-label","专注模式开关");let d=()=>{let p=rt(),g=Yt();v.textContent=p?`🌙 ${new Y(g).toTimeString().slice(0,5)}`:"🌙 专注",v.setAttribute("aria-pressed",String(p)),v.title=p?"点击退出专注模式":"开启专注模式（全生态静音至今晚）"};d(),v.addEventListener("click",()=>{if(rt())Gt(),pe(8),N.capsule({source:"罗盘",message:"已退出专注模式",duration:2e3,archive:!1});else{let p=new Y,g=new Y(p);g.setHours(23,0,0,0),g.getTime()<=p.getTime()&&g.setTime(p.getTime()+2*36e5),Qt(g.getTime()),pe(10),N.capsule({source:"罗盘",message:`已开启专注模式至 ${g.toTimeString().slice(0,5)}，通知将静音留档`,duration:2600,archive:!1})}d(),Be()}),o.appendChild(v);let L=m.createElement("button");L.type="button",L.className="lv-sheet-moon lv-sheet-inbox-btn";let x=N.getUnreadCount();L.textContent=`🔔${x>0?` ${x}`:""}`,L.setAttribute("aria-label","全生态通知中心"),L.title=`通知中心历史 (${x} 未读)`,o.appendChild(L);let w=m.createElement("button");w.type="button",w.className="lv-sheet-moon lv-sheet-pref-btn",w.textContent="⚙",w.setAttribute("aria-label","设置"),w.title="罗盘入口与工作台设置",o.appendChild(w);let S=m.createElement("button");S.type="button",S.className="lv-sheet-close",S.setAttribute("aria-label","关闭"),S.textContent="✕",S.addEventListener("click",()=>fe()),o.appendChild(S),s.appendChild(o),t.appendChild(s);let T=m.createElement("div");T.className="lv-sheet-inbox-panel",T.style.display="none";let H=()=>{T.innerHTML="";let p=N.getHistory(),g=N.getUnreadCount(),f=m.createElement("div");if(f.style.cssText="display:flex;align-items:center;justify-content:space-between;padding-bottom:4px;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));",f.innerHTML=`
          <span style="font-size:12px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">🔔 通知中心 (${g} 未读)</span>
          <div style="display:flex;gap:6px;">
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-diag" title="复制生态诊断报告" style="padding:4px 10px;font-size:11px;">🩺诊断</button>
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-mark" style="padding:4px 10px;font-size:11px;">全读</button>
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-clear" style="padding:4px 10px;font-size:11px;">清空</button>
          </div>
        `,f.querySelector(".lv-mobile-inbox-diag")?.addEventListener("click",()=>{let $=f.querySelector(".lv-mobile-inbox-diag");$&&($.textContent="…收集"),(async()=>{let A=!1,B="生成失败";try{let te=await At.buildDiagnosticReport();A=await mt(te)}catch(te){B=te instanceof Error?te.message.slice(0,40):"生成失败"}$&&$.isConnected&&($.textContent=A?"✓已复制":`✗${B}`),N.capsule({source:"通知中心",message:A?`🩺 诊断报告已复制，请发 QQ 群 ${je} 或邮箱 ${Ct}`:`🩺 报告导出失败，可截图发 QQ 群 ${je}`,duration:3e3,archive:!1}),Ee(()=>{try{$&&$.isConnected&&($.textContent="🩺诊断")}catch{}},2200)})()}),f.querySelector(".lv-mobile-inbox-mark")?.addEventListener("click",()=>{N.markAllRead(),L.textContent="🔔",H()}),f.querySelector(".lv-mobile-inbox-clear")?.addEventListener("click",()=>{N.clearHistory(),L.textContent="🔔",H()}),T.appendChild(f),p.length===0){let $=m.createElement("div");$.style.cssText="text-align:center;padding:14px;color:var(--lv-lp-text-sub,#64748b);font-size:11.5px;",$.textContent="🌱 今日通知中心暂无消息",T.appendChild($)}else p.slice(0,20).forEach($=>{let A=m.createElement("div");A.style.cssText=`display:flex;flex-direction:column;gap:2px;padding:6px 8px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11px;${$.read?"":"border-left:3px solid var(--lv-lp-accent,#2563eb);cursor:pointer;"}`;let B=($.repeatCount||1)>1?`<span style="font-size:10px;font-weight:700;padding:0 5px;border-radius:999px;background:rgba(245,158,11,0.16);color:#f59e0b;font-variant-numeric:tabular-nums;">×${$.repeatCount}</span>`:"",te=$.title?`<strong style="color:var(--lv-lp-text,#0f172a);">${M($.title)}</strong>`:"";if(A.innerHTML=`
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <div style="display:flex;align-items:center;gap:4px;min-width:0;flex-wrap:wrap;">
                      <span style="font-weight:600;color:var(--lv-lp-accent,#2563eb);">${M($.source||"小驴")}</span>
                      ${te}
                      ${B}
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                      <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-copy" style="min-height:28px;padding:3px 10px;font-size:11px;">复制</button>
                      <span style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);font-variant-numeric:tabular-nums;">${to($.createdAt||Y.now())}</span>
                    </div>
                  </div>
                  <div style="color:var(--lv-lp-text,#0f172a);word-break:break-word;">${M($.message)}</div>
                `,A.querySelector(".lv-mobile-inbox-copy")?.addEventListener("click",G=>{G.stopPropagation();let ie=G.currentTarget,K=`${$.source?`[${$.source}] `:""}${$.title?`${$.title}: `:""}${$.message||""}`.trim();mt(K).then(se=>{se&&(ie.textContent="已复制",Ee(()=>{try{ie.textContent="复制"}catch{}},1200))})}),$.read||A.addEventListener("click",G=>{if(G.target?.closest?.("button"))return;N.markRead($.id);let K=N.getUnreadCount();L.textContent=`🔔${K>0?` ${K}`:""}`,H()}),$.action&&$.action.label){let G=m.createElement("button");G.type="button",G.className="lv-sheet-action-chip",G.style.cssText="margin-top:4px;align-self:flex-start;padding:4px 10px;font-size:11px;color:var(--lv-lp-accent);",G.textContent=$.action.label,G.addEventListener("click",()=>{N.markRead($.id),fe();try{$.action?.onClick?.()}catch{}}),A.appendChild(G)}T.appendChild(A)})};L.addEventListener("click",()=>{pe(8);let p=T.style.display!=="none";T.style.display=p?"none":"flex",L.setAttribute("aria-pressed",String(!p)),p||(_.style.display="none",w.setAttribute("aria-pressed","false"),H())}),t.appendChild(T);let _=m.createElement("div");_.className="lv-sheet-inbox-panel",_.style.display="none";let R=()=>{let p=st(),g=Oe();_.innerHTML=`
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
              <input type="text" class="lv-mobile-pref-cats b3-text-field" value="${M(g.lifeLogCategories.join(", "))}" style="width:min(185px,58%);min-width:0;min-height:44px;font-size:12px;padding:4px 8px;border-radius:8px;box-sizing:border-box;text-overflow:ellipsis;" />
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;">
              <span style="flex-shrink:0;">日记笔记本</span>
              <select class="lv-mobile-pref-nb-select" style="width:min(185px,58%);min-width:0;min-height:44px;padding:4px 8px;border-radius:8px;border:1px solid var(--lv-lp-border-strong);background:var(--lv-lp-card-bg);color:var(--lv-lp-text);font-size:12px;box-sizing:border-box;text-overflow:ellipsis;">
                <option value="">✨ 自动识别默认日记本</option>
                ${g.lifeLogNotebookId?`<option value="${M(g.lifeLogNotebookId)}" selected>已选: ${M(g.lifeLogNotebookId)}</option>`:""}
              </select>
            </div>
            <button type="button" class="lv-sheet-action-chip lv-mobile-open-full-cfg-btn" style="margin-top:6px;width:100%;min-height:44px;padding:6px 10px;font-size:11.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);border-radius:6px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:4px;">⚙️ 打开全功能分类设置中心 ➔</button>
          </div>
        `,_.querySelector(".lv-mobile-open-full-cfg-btn")?.addEventListener("click",()=>{fe(),$n("workspace")});let f=(A="✓ 已保存")=>{let B=_.querySelector(".lv-mobile-pref-saved");B&&(B.textContent=A,B.style.color="#10b981",y.setTimeout(()=>{B.isConnected&&(B.textContent="双击悬浮球极速闪记",B.style.color="var(--lv-lp-text-sub,#64748b)")},1500))},$=_.querySelector(".lv-mobile-pref-nb-select");$&&Ye().then(A=>{if(!$.isConnected||!A.length)return;let B=g.lifeLogNotebookId||"";$.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+A.map(te=>`<option value="${M(te.id)}" ${te.id===B?"selected":""}>📔 ${M(te.name)}</option>`).join("")}).catch(()=>{}),_.querySelector(".lv-mobile-pref-mode")?.addEventListener("change",A=>{let B=A.target.value;Jt(B),f("✓ 入口已切换")}),_.querySelector(".lv-mobile-pref-cats")?.addEventListener("change",A=>{let B=A.target.value.split(/[,，]/).map(te=>te.trim()).filter(Boolean);B.length>0&&(Te({lifeLogCategories:B}),f("✓ 分类已保存"))}),$?.addEventListener("change",A=>{let B=A.target.value.trim();Te({lifeLogNotebookId:B||void 0,diaryNotebookId:B||void 0,quickNoteNotebookId:B||void 0}),f("✓ 日记本已保存")})};w.addEventListener("click",()=>{pe(8);let p=_.style.display!=="none";_.style.display=p?"none":"flex",w.setAttribute("aria-pressed",String(!p)),p||(T.style.display="none",L.setAttribute("aria-pressed","false"),R())}),t.appendChild(_);let u=[];a.forEach(p=>{if(typeof p.badgeProvider=="function")try{let g=p.badgeProvider();g instanceof Promise?u.push({item:p,promise:g}):g&&typeof g=="string"?p.badge=g:p.badge=void 0}catch{}});let h=We(),E=!!h?.getItem(Xe)?.trim(),z=!!h?.getItem(Je)?.trim(),F=E?'<span style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;"></span>':"",ae=z?'<span style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;"></span>':"",le=m.createElement("div");le.className="lv-sheet-quick-grid",le.innerHTML=`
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
    `,le.addEventListener("click",p=>{let f=p.target?.closest(".lv-sheet-quick-card");if(!f)return;let $=f.getAttribute("data-action");pe(10),$==="quick-note"?(fe(),Ve()):$==="paste-clip"?(f.setAttribute("data-busy","true"),Ut().finally(()=>{try{f.removeAttribute("data-busy")}catch{}fe()})):$==="lifelog"?(fe(),$t()):$==="random-walk"?(f.setAttribute("data-busy","true"),St().finally(()=>{try{f.removeAttribute("data-busy")}catch{}fe()})):$==="diary-bottom"?(f.setAttribute("data-busy","true"),Ge().finally(()=>{try{f.removeAttribute("data-busy")}catch{}})):$==="task-mgr"?jt():$==="new-task"?(f.setAttribute("data-busy","true"),Ft().finally(()=>{try{f.removeAttribute("data-busy")}catch{}fe()})):$==="daily-review"&&(f.setAttribute("data-busy","true"),pn().finally(()=>{try{f.removeAttribute("data-busy")}catch{}fe()}))}),t.appendChild(le);let J=m.createElement("div");J.className="lv-sheet-search-wrap";let O=m.createElement("input");O.type="text",O.className="lv-sheet-search b3-text-field",O.placeholder="🔍 搜索全家桶 (习惯 / 切片 / 资产 / 闪卡)…",O.setAttribute("aria-label","全生态穿透搜索");let ne=m.createElement("button");ne.type="button",ne.className="lv-sheet-search-clear",ne.setAttribute("aria-label","清空搜索"),ne.textContent="✕",ne.addEventListener("click",()=>{pe(6),O.value="",O.dispatchEvent(new Me("input")),O.focus({preventScroll:!0})}),J.appendChild(O),J.appendChild(ne),t.appendChild(J);let j=m.createElement("div");j.className="lv-sheet-results",t.appendChild(j);let oe=m.createElement("div");oe.className="lv-sheet-histrow",oe.style.display="none";let W=()=>{oe.textContent="";let p=Rn();if(!p.length||m.activeElement!==O){oe.style.display="none";return}oe.style.display="flex";let g=m.createElement("span");g.className="lv-sheet-histrow-label",g.textContent="最近搜索",oe.appendChild(g);for(let f of p.slice(0,5)){let $=m.createElement("button");$.type="button",$.className="lv-sheet-histrow-chip",$.textContent=f,$.addEventListener("click",()=>{pe(6),O.value=f,O.dispatchEvent(new Me("input")),O.focus({preventScroll:!0})}),oe.appendChild($)}};O.addEventListener("focus",()=>{O.value.trim()||W()}),O.addEventListener("blur",()=>{y.setTimeout(()=>{m.activeElement!==O&&!O.value.trim()&&(oe.style.display="none")},180)}),t.appendChild(oe);let X=m.createElement("div");X.className="lv-sheet-today-ticker";let ue=0,ye=!1;X.addEventListener("pointerdown",()=>{ue+=1});let ke=()=>{ue>0&&(ue-=1),ue===0&&ye&&m.getElementById(Ze)&&(ye=!1,Le())};X.addEventListener("pointerup",ke),X.addEventListener("pointercancel",ke);let Le=()=>{if(ue>0){ye=!0;return}ye=!1,X.textContent="",nn(a).metrics.forEach(f=>{let $=f.status==="done",A=m.createElement("button");A.type="button",A.className=`lv-sheet-ticker-pill ${f.status}`,A.setAttribute("aria-label",`${f.name}：${f.label}`);let B=Qe(f.pluginId,f.color),te=$?"✓":f.count>0?String(f.count):f.status==="empty"?"–":"0";A.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${B};"></span><span>${M(f.shortName)}</span><span class="lv-sheet-ticker-val">${te}</span>`,A.addEventListener("click",()=>{pe(8);let G=a.find(ie=>ie.id===f.pluginId);if(G){Re(G.id),fe();try{G.onClick()}catch(ie){console.warn("[LvLaunchpad] 今日直达失败:",ie)}}}),X.appendChild(A)});let g=new Set(["siyuan-checkin","siyuan-lv-cards","siyuan-home","siyuan-glean"]);for(let f of a){if(g.has(f.id))continue;let $=/(\d+)/.exec(f.badge??"");if($&&Number($[1])>0){let A=m.createElement("button");A.type="button",A.className="lv-sheet-ticker-pill pending",A.setAttribute("aria-label",`今日待办直达 ${f.fullName||f.name}`);let B=Qe(f.id,f.color);A.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${B};"></span><span>${M(f.name)}</span><span class="lv-sheet-ticker-val">${M($[1]||"")}</span>`,A.addEventListener("click",()=>{pe(8),Re(f.id),fe();try{f.onClick()}catch(te){console.warn("[LvLaunchpad] 今日直达失败:",te)}}),X.appendChild(A)}}};Le(),t.appendChild(X),u.forEach(({item:p,promise:g})=>{g.then(f=>{f&&typeof f=="string"?(p.badge=f,m.getElementById(Ze)&&(Le(),Be())):!f&&p.badge&&(p.badge=void 0,m.getElementById(Ze)&&(Le(),Be()))}).catch(()=>{})});let D=m.createElement("div");D.className="lv-sheet-eco-row";let V=[{label:"⚡ 打开雷切切片库",action:()=>{if(!$e().executeAction("siyuan-speed-switch","打开切片库")){let g=y.siyuanSpeedSwitch;g&&typeof g.showSwitcher=="function"&&g.showSwitcher(!0)}}},{label:"💾 全家桶联合备份",action:async()=>{N.capsule({source:"罗盘",message:"💾 正在打包联合备份…",duration:2e3,archive:!1});try{let p=await Xt.exportFull(),g=JSON.stringify(p,null,2),f=p.failed?.length??0,$=Object.keys(p.plugins||{}).length;if(Fe()){let G=`/temp/xiaolv-backup-${tt()}.json`,K=(se=>{let xe=new TextEncoder().encode(se),Ae="",qe=32768;for(let ve=0;ve<xe.length;ve+=qe){let he=xe.subarray(ve,ve+qe),re="";for(let Se=0;Se<he.length;Se++)re+=String.fromCharCode(he[Se]);Ae+=re}return btoa(Ae)})(g);if(!K)throw new Error("base64 encode failed");if(typeof FormData<"u"&&typeof Blob<"u"&&typeof Ue=="function"){let se=new FormData;se.append("path",G),se.append("isDir","false"),se.append("file",new Blob([g],{type:"application/json;charset=utf-8"}),`xiaolv-backup-${tt()}.json`),await ut(se)}else{let se=await be("/api/file/putFile",{path:G,file:K,isDir:!1});if(se.code!==0)throw new Error(se.msg||"putFile failed")}N.capsule({source:"罗盘",message:`💾 备份已写入工作空间 ${G}${f>0?`（${$} 项成功，${f} 项失败）`:""}`,duration:4500,level:f>0?"warn":"success",archive:!1});return}let A=new Blob([g],{type:"application/json;charset=utf-8"}),B=URL.createObjectURL(A),te=m.createElement("a");te.href=B,te.download=`xiaolv-ecosystem-backup-${tt()}.json`,m.body.appendChild(te),te.click(),te.remove(),Ee(()=>URL.revokeObjectURL(B),1e3),N.capsule({source:"罗盘",message:f>0?`已发起部分备份下载：${$} 项成功，${f} 项失败；详见备份清单`:"💾 联合备份下载已发起",duration:3200,level:f>0?"warn":"success"})}catch{N.capsule({source:"罗盘",message:"备份导出失败，请重试",duration:3e3,level:"error"})}}},{label:"♻️ 从备份恢复",action:async()=>{qn()}},{label:"🧹 冲突排查与对账",action:async()=>{ft()}}];for(let p of V){let g=m.createElement("button");g.type="button",g.className="lv-sheet-eco-chip",g.textContent=p.label,g.title=p.label,g.addEventListener("click",()=>{pe(8);try{p.action()}catch(f){console.warn("[LvLaunchpad] eco action failed",f)}fe()}),D.appendChild(g)}let ee=0,c;O.addEventListener("input",()=>{let p=++ee,g=O.value.trim();if(c!==void 0){try{y.clearTimeout(c)}catch{}c=void 0}if(ne.classList.toggle("visible",!!g),j.textContent="",!g){W();return}oe.style.display="none";let f=m.createElement("div");f.className="lv-sheet-result-count",f.textContent="🔍 正在流式检索全生态…",j.appendChild(f),c=y.setTimeout(()=>{c=void 0,!(p!==ee||!m.getElementById(Ze))&&Gn.searchStream(g,($,A)=>{if(p!==ee||!m.getElementById(Ze))return;if(j.textContent="",/^(查重|对账|冲突|排重|dup|dedup)/i.test(g.trim())){let K=m.createElement("button");K.type="button",K.className="lv-sheet-result",K.style.border="1px solid var(--lv-lp-accent, #2563eb)",K.style.background="var(--lv-lp-accent-soft, rgba(37,99,235,0.08))",K.innerHTML=`
                        <span class="lv-sheet-result-badge" style="background:rgba(239,68,68,0.12);color:#ef4444;">🧹 治理</span>
                        <span class="lv-sheet-result-body">
                            <span class="lv-sheet-result-title" style="color:var(--lv-lp-accent,#2563eb);font-weight:700;">全思源文档查重与对账治理</span>
                            <span class="lv-sheet-result-snippet">同名文档 · 段落去重 · 同步冲突与日记排重</span>
                        </span>
                    `,K.onclick=()=>{fe(),ft()},j.appendChild(K)}if($.length>0){let K=m.createElement("div");K.className="lv-sheet-result-count";let se=A.done?"":` · ${A.pending} 项检索中`;K.textContent=($.length>12?`共 ${$.length} 条穿透结果 · 显示前 12 条`:`${$.length} 条穿透结果`)+se,j.appendChild(K)}let te=$.slice(0,12),G=new Map;for(let K of te){let se=K.source||K.badge||"小驴",xe=G.get(se);xe?xe.push(K):G.set(se,[K])}let ie={打卡:"🏃",管家:"🏠",拾遗:"🔖",雷切:"✂️",闪卡:"🎴",考试:"📝",人脉:"👥",常用:"🔤"};for(let[K,se]of G){let xe=ie[K]||"🔹",Ae=m.createElement("div");Ae.className="lv-sheet-result-group",Ae.textContent=`${xe} ${K} · ${se.length} 条`,j.appendChild(Ae);for(let qe of se){let ve=m.createElement("button");ve.type="button",ve.className="lv-sheet-result";let he=m.createElement("span");he.className="lv-sheet-result-badge",he.textContent=`${xe} ${K}`,ve.appendChild(he);let re=m.createElement("span");re.className="lv-sheet-result-body";let Se=m.createElement("span");if(Se.className="lv-sheet-result-title",Se.textContent=qe.title,re.appendChild(Se),qe.snippet){let me=m.createElement("span");me.className="lv-sheet-result-snippet",me.textContent=qe.snippet,re.appendChild(me)}ve.appendChild(re),ve.addEventListener("click",()=>{en(g),fe(),Ht(),ro(qe)}),j.appendChild(ve)}}if(!$.length){let K=m.createElement("div");K.className=A.done?"lv-sheet-empty":"lv-sheet-result-count",A.done?(K.innerHTML=`
                            <div style="margin-bottom:8px;">未找到与 “<strong>${M(g)}</strong>” 相关的条目</div>
                            <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
                                <button type="button" class="lv-sheet-action-chip lv-mobile-empty-note" style="padding:4px 10px;font-size:11px;">⚡ 一键记事</button>
                                <button type="button" class="lv-sheet-action-chip lv-mobile-empty-task" style="padding:4px 10px;font-size:11px;">✅ 新建待办</button>
                            </div>
                        `,K.querySelector(".lv-mobile-empty-note")?.addEventListener("click",()=>{fe(),Ve(g)}),K.querySelector(".lv-mobile-empty-task")?.addEventListener("click",()=>{fe(),Ve("- [ ] "+g)})):K.textContent=`🔍 正在流式检索全生态 (${A.pending} 项进行中)…`,j.appendChild(K)}}).catch(()=>{})},85)});let C=On().map(p=>a.find(g=>g.id===p)).filter(p=>!!p);if(C.length>0){let p=m.createElement("div");p.className="lv-sheet-recent";let g=m.createElement("span");g.className="lv-sheet-recent-label",g.textContent="最近使用",p.appendChild(g);for(let f of C.slice(0,4)){let $=m.createElement("button");$.type="button",$.className="lv-sheet-recent-chip",$.setAttribute("data-recent-id",f.id),$.style.display="inline-flex",$.style.alignItems="center",$.style.gap="5px";let A=Qe(f.id,f.color);$.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${A};"></span><span>${M(f.name||f.fullName||f.id)}</span>`,$.addEventListener("click",()=>{pe(8),Re(f.id),fe(),Ht();try{f.onClick()}catch(B){console.warn("[LvLaunchpad] 最近使用唤起失败:",B)}}),p.appendChild($)}t.appendChild(p)}let P=m.createElement("div");P.className=a.length>0&&a.length<=2?"lv-sheet-grid lv-sheet-grid--sparse":"lv-sheet-grid";for(let p of a){let g=wa(p);g&&P.appendChild(g)}if(!a.length){let p=m.createElement("div");if(p.className="lv-sheet-empty",i.length>0){let g=m.createElement("div");g.textContent=`已隐藏全部 ${i.length} 个已入驻插件`,p.appendChild(g);let f=m.createElement("button");f.type="button",f.className="lv-sheet-restore-hidden-btn",f.textContent="恢复显示全部隐藏插件",f.style.cssText="margin-top:8px;min-height:44px;padding:8px 16px;border-radius:999px;border:none;background:var(--b3-theme-primary,#2563eb);color:#fff;font-size:12.5px;font-weight:600;cursor:pointer;",f.addEventListener("click",()=>{_n(),fe(!0),yo()}),p.appendChild(f)}else p.textContent="尚未有插件入驻罗盘";P.appendChild(p)}if(a.length>0){let p=m.createElement("div");p.className="lv-sheet-subtitle",p.textContent=`${a.length} 个插件入驻 · 长按磁贴展开快捷行动`,t.appendChild(p)}t.appendChild(P),t.appendChild(D),e.addEventListener("keydown",p=>{let g=p,f=g.target;if(f&&(f.tagName==="INPUT"||f.tagName==="TEXTAREA"||f.isContentEditable===!0))return;let $=Number(g.key);if(!Number.isInteger($)||$<1||$>9)return;let B=P.querySelectorAll(".lv-sheet-tile")[$-1];B&&(g.preventDefault(),B.click())});let k=m.createElement("div");k.className="lv-sheet-hint",k.textContent="点击磁贴直达 · 长按展开行动 · 下滑 / 返回键 / 点空白关闭",t.appendChild(k);let I=m.createElement("div");I.className="lv-sheet-community-bar",I.style.cssText="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:8px 16px 12px;margin-top:6px;border-top:1px dashed var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));font-size:11px;color:var(--b3-theme-on-surface);opacity:0.85;",I.innerHTML=`
        <div style="display:flex;align-items:center;gap:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span>💬 反馈群：<strong style="font-family:monospace;">${je}</strong></span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" class="lv-sheet-store-btn" style="min-height:44px;background:rgba(99, 102, 241, 0.15);color:#4f46e5;border:1px solid rgba(99, 102, 241, 0.35);border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:600;cursor:pointer;">📦 块助手</button>
            <button type="button" class="lv-sheet-sponsor-btn" style="min-height:44px;background:rgba(234, 179, 8, 0.15);color:#b45309;border:1px solid rgba(234, 179, 8, 0.35);border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:600;cursor:pointer;">⚡ 投喂 Token</button>
            <button type="button" class="lv-sheet-join-qq-btn" style="min-height:44px;background:var(--b3-theme-primary);color:#fff;border:none;border-radius:999px;padding:6px 14px;font-size:11.5px;font-weight:600;cursor:pointer;">🚀 加群</button>
        </div>
    `,I.querySelector(".lv-sheet-store-btn")?.addEventListener("click",p=>{p.stopPropagation(),fe(),He.openStoreDialog()}),I.querySelector(".lv-sheet-sponsor-btn")?.addEventListener("click",p=>{p.stopPropagation(),Tn()}),I.querySelector(".lv-sheet-join-qq-btn")?.addEventListener("click",p=>{p.stopPropagation(),In()}),t.appendChild(I),e.addEventListener("click",p=>{if(p.target===e){let g=Y.now(),f=p.clientX||0,$=p.clientY||0;if(g-q.getLastMobileTopbarTap().ts<360&&Math.hypot(f-q.getLastMobileTopbarTap().x,$-q.getLastMobileTopbarTap().y)<36){q.setLastMobileTopbarTap({ts:0,x:0,y:0}),pe(14),fe(!0),$t();return}fe()}});let Z=0,Q=!1,b=()=>{if(Q){Q=!1;try{t.classList.remove("lv-sheet-dragging"),t.style.transform="",t.style.animation=""}catch{}}};t.addEventListener("touchstart",p=>{Z=p.touches[0]?.clientY??0},{passive:!0}),t.addEventListener("touchmove",p=>{let f=(p.touches[0]?.clientY??0)-Z;if(!Q)if(f>24&&t.scrollTop<=2){Q=!0,t.classList.add("lv-sheet-dragging");try{t.style.animation="none"}catch{}}else return;let $=Math.max(0,f)*.5;try{t.style.transform=`translateY(${$.toFixed(1)}px)`}catch{}},{passive:!0}),t.addEventListener("touchend",p=>{let g=(p.changedTouches[0]?.clientY??0)-Z,f=Q;b(),g>60?fe():f&&pe(6)},{passive:!0}),t.addEventListener("touchcancel",b,{passive:!0});try{ze.push({id:"lv-launchpad-mobile-sheet",type:"drawer",layer:"sheet",dismiss:()=>(fe(),!0)})}catch{}try{let p=typeof y<"u"&&y.siyuan?.zIndex;e.style.zIndex=String(typeof p=="number"?Math.max(1080,p+30):1080)}catch{}if(m.body.appendChild(e),Yo(),typeof y<"u"&&y.visualViewport){let p=()=>{let g=y.visualViewport;if(!g||!e.isConnected)return;let f=Math.max(0,y.innerHeight-(g.offsetTop+g.height));f>100?(e.style.top="auto",e.style.bottom=`${f}px`,e.style.height=`${g.height}px`):(e.style.top="",e.style.bottom="",e.style.height="")};y.visualViewport.addEventListener("resize",p),y.visualViewport.addEventListener("scroll",p,{passive:!0}),bt().sheetViewportCleanup=()=>{y.visualViewport?.removeEventListener("resize",p),y.visualViewport?.removeEventListener("scroll",p),bt().sheetViewportCleanup=void 0}}if(e.addEventListener("keydown",p=>{let g=p;if(g.key!=="Tab")return;let f=Array.from(e.querySelectorAll("button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])")).filter(B=>!B.hasAttribute("disabled")&&B.offsetParent!==null);if(f.length===0)return;let $=f[0],A=f[f.length-1];!$||!A||(g.shiftKey&&m.activeElement===$?(g.preventDefault(),A.focus({preventScroll:!0})):!g.shiftKey&&m.activeElement===A&&(g.preventDefault(),$.focus({preventScroll:!0})))}),!Fe())try{O.focus({preventScroll:!0})}catch{}Qo(),pe(8)}function ho(n){try{let e=y,t=[e?.siyuan?.ws?.app?.plugins,e?.siyuan?.plugins,e?.app?.plugins];for(let l of t)if(Array.isArray(l)){let i=l.find(a=>a?.name===n);if(i)return i}}catch{}return null}function xo(){if(!(typeof m>"u")){try{let n=m.querySelector("#barSetting");if(n){n.click(),y.setTimeout(()=>{try{let e=m.querySelector('.config__tab-item[data-name="bazaar"], .config__tabs .config__tab-item[data-name="bazaar"]');e&&e.click()}catch{}},260);return}}catch{}try{let n=m.createElement("a");n.href="siyuan://settings/bazaar",n.style.display="none",m.body.appendChild(n),n.click(),n.remove()}catch{}}}let Et=-1;function jt(){ge(),fe();let n=[()=>typeof globalThis.__taskHorizonOpenManagerFromTopbarEntry=="function"?globalThis.__taskHorizonOpenManagerFromTopbarEntry()!==!1:!1,()=>{let t=globalThis.__taskHorizonPluginInstance||ho("siyuan-plugin-task-horizon");return t&&typeof t.openTaskManager=="function"?t.openTaskManager()!==!1:!1},()=>{let t=m.querySelector('[data-task-horizon-window-topbar="1"], [aria-label*="任务管理器"], [title*="任务管理器"], [id*="siyuan-plugin-task-horizon_task-manager"]');return t?(t.click(),!0):!1},()=>{let t=y.TaskHorizon||y.taskHorizon||y.siyuanTaskHorizon;return t&&typeof t.openView=="function"?(t.openView("calendar"),!0):!1}],e=Et>=0&&Et<n.length?[Et,...n.map((t,l)=>l).filter(t=>t!==Et)]:n.map((t,l)=>l);for(let t of e){let l=n[t];if(l)try{if(l()){Et=t;return}}catch{}}try{if($e().executeAction("siyuan-checkin","查看今日待办")){N.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开今日待办",duration:2200,archive:!1});return}if($e().executeAction("siyuan-home","打开管家面板")){N.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开小驴管家",duration:2200,archive:!1});return}}catch{}N.capsule({source:"罗盘",message:"请在集市启用「任务管理器 (Task Horizon)」插件",duration:3200,archive:!1,action:{label:"打开集市",onClick:xo}})}let yn=!1,qt=-1;async function Ft(){if(yn)return;yn=!0,ge(),fe();let n=[async()=>{let e=globalThis;return typeof e.tmQuickAddOpen=="function"?(await e.tmQuickAddOpen(),!0):typeof e.tmAdd=="function"?(await e.tmAdd(),!0):!1},async()=>{let e=globalThis.__taskHorizonPluginInstance||ho("siyuan-plugin-task-horizon");return e&&typeof e.openQuickAddTaskWindow=="function"?await e.openQuickAddTaskWindow()!==!1:!1},async()=>{let e=m.querySelector(".tm-topbar-add-btn, .tm-quick-add-btn, [data-action='quick-add'], [onclick*='tmAdd'], [onclick*='tmQuickAddOpen'], [data-tm-floating-tooltip-label='新建任务'], [aria-label*='新建任务'], [title*='新建任务']");return e?(e.click(),!0):!1}];try{let e=qt>=0&&qt<n.length?[qt,...n.map((t,l)=>l).filter(t=>t!==qt)]:n.map((t,l)=>l);for(let t of e){let l=n[t];if(l)try{if(await l()){qt=t;return}}catch{}}try{if($e().executeAction("siyuan-checkin","快速记事")){N.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开快速记事",duration:2200,archive:!1});return}}catch{}N.capsule({source:"罗盘",message:"未检测到任务管理器",duration:3200,archive:!1,action:{label:"记一条待办",onClick:()=>Ve("- [ ] ")}})}finally{yn=!1}}let mn=!1;async function hn(){if(!mn){mn=!0,ge(!0),fe(),N.capsule({source:"罗盘",message:"🔄 正在重载思源界面…",duration:1500,archive:!1}),await new Promise(n=>Ee(n,60));try{let n=await be("/api/ui/reloadUI",{});if(n&&n.code===0)return;N.capsule({source:"罗盘",message:"内核重载接口异常，已降级为浏览器刷新",duration:2e3,level:"warn",archive:!1})}catch{}finally{mn=!1}try{typeof y<"u"&&y.location&&typeof y.location.reload=="function"&&y.location.reload()}catch{}}}let Kt=[],xn=!1;async function St(){if(xn)return;xn=!0,ge(),fe();let n=gt()?.id||"",e=new Set(Kt);n&&e.add(n);let t=i=>{let a=i.filter(w=>w&&w.id);if(!a.length)return null;let s=a.filter(w=>!e.has(String(w.id))),r=s.length>0?s:a,o=r[Math.floor(Math.random()*r.length)]||r[0],v=o.content||o.hpath||"未命名笔记",d=String(v).split("/").pop()||"笔记",L=String(o.hpath||"").split("/").filter(Boolean),x=L.length>1?L.slice(0,-1).join("/"):void 0;return{id:String(o.id),title:d,folder:x}},l=async(i,a,s="漫步",r,o="")=>{if(!await Ke(i))return!1;Kt.push(i),Kt.length>12&&Kt.shift();let d=r?` · ${r.slice(0,18)}`:"";N.capsule({source:s,message:`🎲 ${o}《${a.slice(0,18)}》${d}`,duration:3800,archive:!1,action:{label:"换一篇",onClick:()=>{St()}}});try{it().record({category:"note",source:"罗盘",title:`漫步至《${a.slice(0,20)}》`,linkBlockId:i})}catch{}return!0};try{try{let w=await be("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' AND length(trim(content)) > 0 AND updated > strftime('%Y%m%d%H%M%S','now','-90 days') AND hpath NOT LIKE '%/templates%' AND hpath NOT LIKE '%/模板%' ORDER BY random() LIMIT 12"}),S=Array.isArray(w?.data)?t(w.data):null;if(S&&await l(S.id,S.title,"漫步",S.folder,"近期 · "))return}catch{}let a=await be("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' AND length(trim(content)) > 0 AND hpath NOT LIKE '%/templates%' AND hpath NOT LIKE '%/模板%' ORDER BY random() LIMIT 12"}),s=Array.isArray(a?.data)?t(a.data):null;if(s&&await l(s.id,s.title,"漫步",s.folder))return;let o=await be("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' ORDER BY random() LIMIT 12"}),v=Array.isArray(o?.data)?t(o.data):null;if(v&&await l(v.id,v.title,"漫步",v.folder))return;let d=typeof y<"u"?y.siyuanContacts:null;if(d&&typeof d.searchPeople=="function")try{let x=await d.searchPeople("");if(Array.isArray(x)&&x.length>0){let w=x.filter(H=>H?.docId),S=w.filter(H=>!e.has(String(H.docId))),T=S.length>0?S:w;if(T.length>0){let H=T[Math.floor(Math.random()*T.length)],_=H.name?`人脉·${H.name}`:"人脉档案";if(await l(String(H.docId),_,"人脉漫步"))return}}}catch{}let L=await be("/api/filetree/searchDocs",{k:""});if(Array.isArray(L?.data)&&L.data.length>0){let x=L.data.filter(S=>S?.path&&!/\/(templates|模板)\//i.test(String(S.hPath||S.path))).map(S=>({id:String(S.path).replace(/^.*\//,"").replace(/\.sy$/i,""),content:String(S.hPath||S.path).split("/").pop()||"笔记",hpath:S.hPath})),w=t(x);if(w&&await l(w.id,w.title,"漫步",w.folder))return}N.capsule({source:"漫步",message:"当前知识库与人脉库暂无可漫游的文档",duration:2400,level:"warn",archive:!1})}catch(i){console.warn("[LvLaunchpad] 随机漫步查询失败:",i),N.capsule({source:"漫步",message:"随机漫步查询异常，请稍后重试",duration:2400,level:"warn",archive:!1})}finally{xn=!1}}let wn=!1,kn="",Ln=0;function En(n,e){let t=n.split(/\r?\n/).map(l=>l.trim()).filter(Boolean);if(t.length>1&&t.every(l=>/^https?:\/\/\S+$/i.test(l)))return t.map(l=>`- **${e}** 🔗 [${l}](${l})`).join(`
`);if(/^https?:\/\/\S+$/i.test(n))return`- **${e}** 🔗 [${n}](${n})`;if(n.includes(`
`)){let l=n.split(/\r?\n/);return`- **${e}** 📋 剪贴速记：
`+l.map(i=>`  ${i.trim()?"> "+i:">"}`).join(`
`)}return`- **${e}** 📋 ${n}`}async function ka(){try{let e=(typeof y<"u"?y.require?.("electron"):null)?.clipboard?.readImage?.();if(!e||typeof e.isEmpty=="function"&&e.isEmpty())return null;let t=typeof e.toPNG=="function"?e.toPNG():null,l=globalThis.Buffer;if(!t||!l?.from)return null;let i=String(l.from(t).toString("base64")||"");if(!i)return null;let a=new Y,r=`lv-clip-${`${a.getFullYear()}${String(a.getMonth()+1).padStart(2,"0")}${String(a.getDate()).padStart(2,"0")}-${String(a.getHours()).padStart(2,"0")}${String(a.getMinutes()).padStart(2,"0")}${String(a.getSeconds()).padStart(2,"0")}`}.png`;return(await be("/api/file/putFile",{path:`/assets/${r}`,file:i,isDir:!1})).code!==0?null:`![剪贴图片](assets/${r})`}catch{return null}}async function wo(n,e,t){try{if(typeof m>"u")return null;let l=await new Promise((T,H)=>{let _=new FileReader;_.onload=()=>T(String(_.result||"")),_.onerror=()=>H(new Error("read failed")),_.readAsDataURL(n)});if(!l)return null;let i=await new Promise(T=>{let H=new Image;H.onload=()=>T(H),H.onerror=()=>T(null),H.src=l});if(!i||!(i.naturalWidth>0))return null;let s=Math.min(1,1600/Math.max(i.naturalWidth,i.naturalHeight)),r=Math.max(1,Math.round(i.naturalWidth*s)),o=Math.max(1,Math.round(i.naturalHeight*s)),v=m.createElement("canvas");v.width=r,v.height=o;let d=v.getContext("2d");if(!d)return null;d.fillStyle="#ffffff",d.fillRect(0,0,r,o),d.drawImage(i,0,0,r,o);let L=v.toDataURL("image/jpeg",.85),x=L.slice(L.indexOf(",")+1);if(!x)return null;let w=`lv-lifelog-${e}-${String(t).padStart(2,"0")}.jpg`;return(await be("/api/file/putFile",{path:`/assets/${w}`,file:x,isDir:!1})).code!==0?null:{path:`assets/${w}`,thumb:L}}catch{return null}}function qn(){dt({icon:"♻️",title:"联合备份 · 恢复",badgeHtml:'<span class="lv-qw-badge">将覆盖当前各插件数据</span>',bodyHtml:'<div class="lv-restore-warn">⚠️ 恢复会用备份包中的数据<strong>覆盖</strong>各插件当前数据，请确认已了解影响。</div><div class="lv-restore-pick"><button type="button" class="lv-qw-tag-chip lv-restore-pick-btn">📂 选择备份文件 (.json)</button><input type="file" class="lv-restore-input" accept=".json,application/json,text/plain,application/octet-stream" style="display:none;" /></div><div class="lv-restore-summary" style="display:none;"></div>',primaryLabel:"确认恢复并覆盖",onSave:async(a,s)=>{let o=(typeof m<"u"?m.querySelector("#lv-quick-workspace-mask .lv-restore-input"):null)?.files?.[0];if(!o){N.capsule({source:"联合备份",message:"请先选择备份文件（.json）",duration:2200,level:"warn",archive:!1});return}let v=a?.textContent||"确认恢复并覆盖";a&&(a.textContent="恢复中…");try{let d=await o.text(),L=JSON.parse(d),x=await Xt.restoreFull(L);s();let w=x.success.length,S=x.failed||[];N.capsule({source:"联合备份",message:S.length>0?`♻️ 恢复完成：${w} 个插件成功，${S.length} 项失败（${S.slice(0,3).join("、")}${S.length>3?"…":""}）`:`♻️ 恢复完成：${w} 个插件数据已回灌`,duration:4200,level:S.length>0?"warn":"success",archive:!1})}catch{a&&(a.textContent=v),N.capsule({source:"联合备份",message:"恢复失败：文件解析或写入异常，请确认是本生态导出的备份包",duration:3200,level:"error",archive:!1})}}});let n=typeof m<"u"?m.getElementById("lv-quick-workspace-mask"):null,e=n?.querySelector(".lv-restore-pick-btn"),t=n?.querySelector(".lv-restore-input"),l=n?.querySelector(".lv-restore-summary"),i=n?.querySelector(".lv-qw-btn-primary");i&&(i.disabled=!0),e?.addEventListener("click",()=>{pe(6),t?.click()}),t?.addEventListener("change",()=>{let a=t.files?.[0];!a||!l||a.text().then(s=>{let r=JSON.parse(s),o=Object.keys(r?.plugins||{}),v=Array.isArray(r?.failed)?r.failed.length:0,d=String(r?.exportedAt||"").replace("T"," ").slice(0,19);l.style.display="flex",l.innerHTML=`📦 ${M(String(r?.ecosystem||"?"))} 备份 · 导出于 ${M(d||"未知时间")} · 含 <strong>${o.length}</strong> 个插件数据${v>0?` · 导出时 ${v} 项失败`:""}${o.length?`<br><span style="opacity:.75;">${M(o.slice(0,6).join(" · "))}${o.length>6?" …":""}</span>`:""}`,i&&(i.disabled=!1)}).catch(()=>{l.style.display="flex",l.textContent="⚠️ 无法解析该文件：不是合法的小驴灾备包（.json）",i&&(i.disabled=!0)})})}function La(n,e){return typeof m>"u"?Promise.resolve(!1):new Promise(t=>{let l=!1,i=`lv-confirm-${Y.now()}-${Math.random().toString(36).slice(2,6)}`,a=m.createElement("div");a.className="b3-dialog__container lv-dialog",a.style.zIndex="100001",a.innerHTML=`
            <div class="b3-dialog" style="max-width: 420px; width: 90vw;">
                <div class="b3-dialog__header">
                    <div class="b3-dialog__title">${M(n)}</div>
                    <button class="b3-dialog__close" type="button" aria-label="关闭"><svg><use xlink:href="#iconClose"></use></svg></button>
                </div>
                <div class="b3-dialog__content" style="padding: 16px 20px; line-height: 1.6; font-size: 13px; color: var(--b3-theme-on-surface); white-space: pre-wrap;">${M(e)}</div>
                <div class="b3-dialog__action">
                    <button class="b3-button b3-button--cancel" type="button">取消</button>
                    <button class="b3-button b3-button--text" type="button">确认</button>
                </div>
            </div>
        `;let s=null,r=v=>{if(!l){l=!0;try{s?.()}catch{}s=null,m.removeEventListener("keydown",o,!0),a.remove(),t(v)}},o=v=>{v.isComposing||v.keyCode===229||(v.key==="Escape"?(v.preventDefault(),v.stopPropagation(),r(!1)):v.key==="Enter"&&(v.preventDefault(),r(!0)))};s=ze.push({id:i,type:"dialog",layer:"modal",dismiss:()=>(r(!1),!0)}),m.addEventListener("keydown",o,!0),a.querySelector(".b3-dialog__close")?.addEventListener("click",()=>r(!1)),a.querySelector(".b3-button--cancel")?.addEventListener("click",()=>r(!1)),a.querySelector(".b3-button--text")?.addEventListener("click",()=>r(!0)),a.addEventListener("click",v=>{v.target===a&&r(!1)}),m.body.appendChild(a)})}function Ea(n,e,t=""){return typeof m>"u"?Promise.resolve(null):new Promise(l=>{let i=!1,a=`lv-prompt-${Y.now()}-${Math.random().toString(36).slice(2,6)}`,s=m.createElement("div");s.className="b3-dialog__container lv-dialog",s.style.zIndex="100001",s.innerHTML=`
            <div class="b3-dialog" style="max-width: 440px; width: 90vw;">
                <div class="b3-dialog__header">
                    <div class="b3-dialog__title">${M(n)}</div>
                    <button class="b3-dialog__close" type="button" aria-label="关闭"><svg><use xlink:href="#iconClose"></use></svg></button>
                </div>
                <div class="b3-dialog__content" style="padding: 16px 20px; line-height: 1.5; font-size: 12.5px; color: var(--b3-theme-on-surface);">
                    <div style="margin-bottom: 8px;">${M(e)}</div>
                    <input type="text" class="b3-text-field fn__block" value="${M(t)}" style="width: 100%; box-sizing: border-box; padding: 6px 10px; font-size: 13px;" />
                </div>
                <div class="b3-dialog__action">
                    <button class="b3-button b3-button--cancel" type="button">取消</button>
                    <button class="b3-button b3-button--text" type="button">确定</button>
                </div>
            </div>
        `;let r=s.querySelector("input"),o=null,v=L=>{if(!i){i=!0;try{o?.()}catch{}o=null,m.removeEventListener("keydown",d,!0),s.remove(),l(L)}},d=L=>{L.isComposing||L.keyCode===229||(L.key==="Escape"?(L.preventDefault(),L.stopPropagation(),v(null)):L.key==="Enter"&&(L.preventDefault(),v(r?.value.trim()??null)))};o=ze.push({id:a,type:"dialog",layer:"modal",dismiss:()=>(v(null),!0)}),m.addEventListener("keydown",d,!0),s.querySelector(".b3-dialog__close")?.addEventListener("click",()=>v(null)),s.querySelector(".b3-button--cancel")?.addEventListener("click",()=>v(null)),s.querySelector(".b3-button--text")?.addEventListener("click",()=>v(r?.value.trim()??null)),s.addEventListener("click",L=>{L.target===s&&v(null)}),m.body.appendChild(s),Ee(()=>{r?.focus(),r?.select()},50)})}function Sn(n,e,t){let l=!!t?.manual,i=Oe(),a=gt(),s=We(),r=s?.getItem(_t),o=r==="current"&&a?"current":r==="custom"&&i.quickNoteDocumentId?.trim()?"custom":"daily",v=()=>o==="current"&&a?`目标: ${a.title.slice(0,14)} ↻`:o==="custom"?"目标: 指定文档 ↻":"目标: 今日日记 ↻",d=()=>`入库格式：时间戳 + 引用块，追加至${o==="daily"?"今日日记":o==="current"&&a?`《${a.title.slice(0,14)}》`:"指定文档"}`;dt({icon:"📋",title:l?"剪贴入库 · 手动粘贴":"剪贴入库 · 长内容预览",badgeHtml:`${l?"":`${n.length} 字 · `}<button type="button" class="lv-qw-badge lv-qw-badge-btn lv-qw-clip-target-btn" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${M(v())}</button>`,bodyHtml:`<textarea class="lv-qw-textarea b3-text-field" placeholder="${l?Fe()?"当前环境无法自动读取剪贴板，请长按屏幕粘贴内容到这里...":"当前环境无法自动读取剪贴板，请长按 / Ctrl+V 粘贴内容到这里...":"确认或编辑剪贴内容后入库..."}" rows="8"></textarea><div class="lv-qw-preview-tag lv-qw-clip-hint" style="margin-top:6px;">${M(d())}</div>`,primaryLabel:"保存入库",showCharCount:!0,onSave:async(x,w)=>{let T=((typeof m<"u"?m.querySelector("#lv-quick-workspace-mask textarea"):null)?.value||"").trim();if(!T){N.capsule({source:"剪贴板",message:"内容为空，已取消入库",duration:1800,archive:!1});return}let H=x?.textContent||"保存入库";x&&(x.textContent="入库中…");try{let _=o==="current"&&a?a.id:o==="custom"&&i.quickNoteDocumentId?i.quickNoteDocumentId.trim():"",R;if(_){let u=await be("/api/block/appendBlock",{data:`${En(T,e)}
`,dataType:"markdown",parentID:_}),h=un(u.data);R={ok:u.code===0,msg:u.msg,docId:h.docId||_,blockId:h.blockId}}else R=await et(En(T,e));if(R.ok){kn=n,Ln=Y.now(),w();let u=T.replace(/[\r\n\t]+/g," ").slice(0,22),h=R.blockId||R.docId,E=o==="daily"?"日记":o==="current"&&a?`《${a.title.slice(0,14)}》`:"指定文档";N.capsule({source:"剪贴板",message:`📋 已存入${E}: ${u}${T.length>22?"…":""}`,duration:3200,level:"success",archive:!1,action:{label:"定位",onClick:()=>{h?Ke(h):Ge()}}});try{it().record({category:"clip",source:"罗盘",title:`剪贴入库: ${u}`,detail:T.slice(0,120),linkBlockId:h})}catch{}}else x&&(x.textContent="重试保存"),N.capsule({source:"剪贴板",message:`记录失败: ${R.msg||"无法写入今日日记"}`,duration:3e3,level:"error"})}catch{x&&(x.textContent=H),N.capsule({source:"剪贴板",message:"入库异常，请稍后重试",duration:2800,level:"warn"})}}});let L=typeof m<"u"?m.getElementById("lv-quick-workspace-mask"):null;L?.querySelector(".lv-qw-clip-target-btn")?.addEventListener("click",()=>{pe(6),o==="daily"?o=a?"current":i.quickNoteDocumentId?.trim()?"custom":"daily":o==="current"?o=i.quickNoteDocumentId?.trim()?"custom":"daily":o="daily";try{s?.setItem(_t,o)}catch{}let x=L?.querySelector(".lv-qw-clip-target-btn");x&&(x.textContent=v());let w=L?.querySelector(".lv-qw-clip-hint");w&&(w.textContent=d())}),!l&&n&&y.setTimeout(()=>{try{let x=m.querySelector("#lv-quick-workspace-mask textarea");x&&(x.value=n,x.dispatchEvent(new Me("input")))}catch{}},70)}async function Ut(){if(!wn){wn=!0,ge(),fe();try{let n="",e=!1;try{typeof _e<"u"&&_e.clipboard&&typeof _e.clipboard.readText=="function"&&(n=await _e.clipboard.readText())}catch{e=!0}let t=typeof y<"u"?y.require?.("electron"):null;if(!n&&t?.clipboard?.readText)try{n=t.clipboard.readText()}catch{}n=n?n.trim():"";let l=new Y,i=`${String(l.getHours()).padStart(2,"0")}:${String(l.getMinutes()).padStart(2,"0")}`;if(!n){let r=await ka();if(r){let o=await et(`- **${i}** 🖼️ ${r}`);if(o.ok){let v=o.blockId||o.docId;N.capsule({source:"剪贴板",message:"🖼️ 剪贴板图片已存入 assets 并写入日记",duration:3200,level:"success",archive:!1,action:{label:"看日记",onClick:()=>{v?Ke(v):Ge()}}});try{it().record({category:"clip",source:"罗盘",title:"剪贴图片入库",linkBlockId:v})}catch{}return}N.capsule({source:"剪贴板",message:"图片已存入 assets，但写入日记失败，请手动插入",duration:3e3,level:"warn",archive:!1});return}try{if(t?.clipboard?.readImage&&!t.clipboard.readImage().isEmpty?.()){N.capsule({source:"剪贴板",message:"🖼️ 检测到剪贴板图片，但当前环境不支持自动存图",duration:2400,level:"warn",archive:!1});return}}catch{}if(e){Sn("",i,{manual:!0});return}N.capsule({source:"剪贴板",message:"📋 剪贴板为空或未授权读取",duration:2200,level:"warn",archive:!1});return}let a=Y.now();if(n===kn&&a-Ln<5e3){N.capsule({source:"剪贴板",message:"📋 刚刚已存入相同剪贴内容，避免重复写入",duration:1800,archive:!1});return}if(n.length>300){Sn(n,i);return}let s=await et(En(n,i));if(s.ok){kn=n,Ln=a;let r=n.replace(/[\r\n\t]+/g," ").slice(0,22),o=s.blockId||s.docId;N.capsule({source:"剪贴板",message:`📋 已存入日记: ${r}${n.length>22?"…":""}`,duration:3200,level:"success",archive:!1,action:{label:"看日记",onClick:()=>{o?Ke(o):Ge()}}});try{it().record({category:"clip",source:"罗盘",title:`剪贴入库: ${r}`,detail:n.slice(0,120),linkBlockId:o})}catch{}}else N.capsule({source:"剪贴板",message:`记录失败: ${s.msg||"无法写入今日日记"}`,duration:3e3,level:"error"})}finally{wn=!1}}}function dt(n){if(typeof m>"u")return null;ge(),fe();try{m.getElementById("lv-quick-workspace-mask")?.remove()}catch{}on();let e=m.createElement("div");e.id="lv-quick-workspace-mask",e.className="lv-qw-mask",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true");let t=n.secondaryLabel?`<button type="button" class="lv-qw-btn lv-qw-btn-secondary" title="Ctrl+Shift+Enter">${M(n.secondaryLabel)}</button>`:"",l=n.showCharCount?'<span class="lv-qw-char-count">0 字</span>':"";e.innerHTML=`<div class="lv-qw-card"><div class="lv-qw-head"><div class="lv-qw-title-wrap"><span class="lv-qw-icon">${n.icon}</span><span class="lv-qw-title">${M(n.title)}</span>${n.badgeHtml}</div><button type="button" class="lv-qw-close" aria-label="关闭">✕</button></div><div class="lv-qw-body">${n.bodyHtml}</div><div class="lv-qw-foot"><div class="lv-qw-tip-wrap"><span class="lv-qw-tip">${n.secondaryLabel?Fe()?`点「${M(n.secondaryLabel)}」可连续记录`:"Ctrl+Enter/S 保存 · Ctrl+Shift+Enter 续记 · Esc":Fe()?"点「保存」入库 · 点 ✕ 关闭":"Ctrl+Enter/S 保存 · Esc 取消"}</span>${l}</div><div class="lv-qw-actions"><button type="button" class="lv-qw-btn lv-qw-btn-cancel">取消</button>${t}<button type="button" class="lv-qw-btn lv-qw-btn-primary">${M(n.primaryLabel)}</button></div></div></div>`;let i=!1,a,s=()=>{try{n.onBeforeClose?.()}catch{}if(a){try{a()}catch{}a=void 0}try{ze.pop("lv-quick-workspace-modal")}catch{}try{e.remove()}catch{}try{m.querySelectorAll(".lv-qw-lightbox").forEach(T=>T.remove())}catch{}y.removeEventListener("keydown",d,!0)};try{ze.push({id:"lv-quick-workspace-modal",type:"dialog",layer:"modal",dismiss:()=>{let T=typeof m<"u"?m.querySelector(".lv-qw-lightbox"):null;if(T){try{T.remove()}catch{}return"keep"}return s(),!0}})}catch{}let r=e.querySelector(".lv-qw-btn-primary"),o=e.querySelector(".lv-qw-btn-secondary"),v=async T=>{if(!i){i=!0,r&&(r.disabled=!0),o&&(o.disabled=!0);try{await n.onSave(T?o:r,s,T)}finally{i=!1,e.isConnected&&(r&&(r.disabled=!1),o&&(o.disabled=!1))}}};e.querySelector(".lv-qw-close")?.addEventListener("click",s),e.querySelector(".lv-qw-btn-cancel")?.addEventListener("click",s),r?.addEventListener("click",()=>{v(!1)}),o?.addEventListener("click",()=>{v(!0)}),e.addEventListener("click",T=>{T.target===e&&s()});let d=T=>{if(!(T.isComposing||T.keyCode===229)){if(T.key==="Escape"){if(T.defaultPrevented)return;let H=ze?.top?.();if(H&&H.id!=="lv-quick-workspace-modal")return;let _=m.querySelector(".lv-qw-lightbox");if(_){T.preventDefault(),T.stopPropagation();try{_.remove()}catch{}return}if(e.querySelector(".lv-qw-add-cat-row"))return;T.preventDefault(),T.stopPropagation(),s()}else if((T.ctrlKey||T.metaKey)&&(T.key==="Enter"||T.key==="s"||T.key==="S")){if(T.isComposing||T.keyCode===229)return;T.preventDefault(),T.stopPropagation(),v(!!(T.shiftKey&&n.secondaryLabel))}}};if(y.addEventListener("keydown",d,!0),m.body.appendChild(e),typeof y<"u"&&y.visualViewport){let T=()=>{let H=y.visualViewport;if(!H||!e.isConnected)return;let _=Math.max(0,y.innerHeight-(H.offsetTop+H.height));e.style.paddingBottom=_>80?`${_+12}px`:""};y.visualViewport.addEventListener("resize",T),a=()=>y.visualViewport?.removeEventListener("resize",T)}let L=e.querySelector("textarea"),x=e.querySelector(".lv-qw-char-count"),w=()=>{x&&L&&(x.textContent=`${L.value.length} 字`)},S=()=>{if(L)try{L.style.height="auto";let T=280;L.style.overflowY=L.scrollHeight>T?"auto":"hidden",L.style.height=`${Math.min(L.scrollHeight,T)}px`}catch{}};return L?.addEventListener("input",()=>{w(),S()}),y.setTimeout(()=>{L&&(L.focus(),w(),S())},60),e}async function ut(n){let e=await Ue("/api/file/putFile",{method:"POST",body:n}),t=await e.json().catch(()=>null);if(!e.ok||!t||t.code!==0)throw new Error(`putFile failed (HTTP ${e.status}${t&&t.code!==0?`, code ${t.code}`:""})`)}function Ve(n=""){let e=Oe(),t=gt(),l=We(),i=l?.getItem(_t),a=i==="current"&&t?"current":i==="custom"&&e.quickNoteDocumentId?.trim()||e.quickNoteDocumentId?.trim()&&i!=="daily"?"custom":"daily",s=e.quickNoteNotebookId||e.lifeLogNotebookId||"",r=e.quickNoteDocumentId?.trim()||"",o=e.quickNoteDocumentTitle?.trim()||"",v=()=>a==="current"&&t?`目标: ${t.title.slice(0,12)} ↻`:a==="custom"?`目标: ${(o||"指定文档").slice(0,12)} ↻`:"目标: 今日日记 ↻",d=null,L=0,x=null,w=!1,S=()=>{if(x!==null){try{Ce(x)}catch{}x=null}w=!1},T=()=>{if(x!==null){try{Ce(x)}catch{}x=null}if(!(!w||!d)){w=!1;try{d.value?(l?.setItem(Xe,d.value),l?.setItem(ht,String(Y.now()))):(l?.removeItem(Xe),l?.removeItem(ht))}catch{}}},H=()=>{if(w=!0,x!==null)try{Ce(x)}catch{}let D=typeof y<"u"&&typeof y.setTimeout=="function"?y.setTimeout:Ee;x=Number(D(()=>{x=null,T()},300))},_=()=>ao(wt(rn())),R=_(),u=t?'<button type="button" class="lv-qw-tag-chip" data-insert="doclink" title="插入当前文档双链">📎 当前文档</button>':"",h=[],E=e.quickNoteAttachMode==="local-link"?"local-link":"assets",z=dt({icon:"⚡",title:"一键记事",showCharCount:!0,badgeHtml:`<button type="button" class="lv-qw-badge lv-qw-badge-btn" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${M(v())}</button>`,bodyHtml:`
            <div class="lv-qw-nb-row" style="${a==="daily"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📔 日记本</span>
                <select class="lv-qw-nb-select"><option value="">✨ 自动识别默认日记本</option></select>
            </div>
            <div class="lv-qw-custom-doc-row" style="${a==="custom"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📄 指定文档</span>
                <span class="lv-qw-custom-doc-name" title="${o||""}">${M(o||(r?"已选文档":"尚未设定指定文档"))}</span>
                <div class="lv-qw-custom-doc-btns">
                    ${t?`<button type="button" class="lv-qw-tag-chip lv-qw-bind-cur-btn" title="将当前打开的《${M(t.title)}》设为指定文档">📎 设为当前</button>`:""}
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
                    <button type="button" class="lv-qw-mode-pill ${E==="assets"?"is-active":""}" data-attach-mode="assets" title="【存入知识库】：将文件复制上传至思源 assets 目录，支持多端同步漫游">💾 存入知识库</button>
                    <button type="button" class="lv-qw-mode-pill ${E==="local-link"?"is-active":""}" data-attach-mode="local-link" title="【对应链接】：仅插入本地文件路径直链 (file:///)，不拷贝大文件，节省磁盘与流量">🔗 对应链接</button>
                </div>
            </div>
            <div class="lv-qw-attach-list" style="display:none;"></div>
            <div class="lv-qw-draft-hint" style="display:none;"><span class="lv-qw-draft-hint-text">🌱 已恢复未保存草稿</span><button type="button" class="lv-qw-draft-clear">清空</button></div>
            ${R}
        `,primaryLabel:"保存入库",secondaryLabel:"保存并继续",onBeforeClose:T,onSave:async(D,V,ee)=>{T();let c=d?.value?.trim()||"";if(!c&&h.length===0){N.capsule({source:"一键记事",message:"请输入记事内容或添加附件",duration:1800,archive:!1}),d?.focus();return}if(a==="custom"&&!r){N.capsule({source:"一键记事",message:"请先指定目标文档",duration:2400,level:"warn",archive:!1}),oe(P=>{r=P.id,o=P.content,Te({quickNoteDocumentId:r,quickNoteDocumentTitle:o}),j()});return}let C=D?.textContent||"保存入库";D&&(D.textContent=h.length>0?"处理附件中…":"保存中…");try{let P=[];if(h.length>0){let Q=new Y,b=g=>String(g).padStart(2,"0"),p=`${Q.getFullYear()}${b(Q.getMonth()+1)}${b(Q.getDate())}-${b(Q.getHours())}${b(Q.getMinutes())}${b(Q.getSeconds())}`;for(let g=0;g<h.length;g++){let f=h[g];if(f)if(f.mode==="assets"){let $=f.name.includes(".")?f.name.split(".").pop():f.type==="image"?"png":f.type==="video"?"mp4":"bin",A=`lv-qn-${p}-${g}-${Math.random().toString(36).slice(2,6)}.${$}`;try{let B=new FormData;B.append("path",`/data/assets/${A}`),B.append("file",f.file,A),B.append("isDir","false"),await ut(B),f.type==="image"?P.push(`![${f.name}](assets/${A})`):f.type==="video"?P.push(`<video controls src="assets/${A}" style="max-width:100%; border-radius:8px;"></video>`):P.push(`[📎 ${f.name}](assets/${A})`)}catch(B){console.warn("[LvQuickNote] 附件写入 assets 失败:",B)}}else{let $=f.localPath||f.file.path||"";if($){let A=$.replace(/\\/g,"/"),B=A.startsWith("/")?`file://${A}`:`file:///${A}`;f.type==="image"?P.push(`![${f.name}](${B})`):f.type==="video"?P.push(`<video controls src="${B}" style="max-width:100%; border-radius:8px;"></video>
[📹 本地视频: ${f.name}](${B})`):P.push(`[📎 本地文件: ${f.name}](${B})`)}else{let A=f.name.includes(".")?f.name.split(".").pop():"bin",B=`lv-qn-${p}-${g}-${Math.random().toString(36).slice(2,6)}.${A}`;try{let te=new FormData;te.append("path",`/data/assets/${B}`),te.append("file",f.file,B),te.append("isDir","false"),await ut(te),P.push(f.type==="image"?`![${f.name}](assets/${B})`:`[📎 ${f.name}](assets/${B})`)}catch{}}}}}let k=[c,...P].filter(Boolean).join(`

`),I=a==="current"&&t?t.id:a==="custom"&&r?r:"",Z;if(I){let Q=await be("/api/block/appendBlock",{data:`${k}
`,dataType:"markdown",parentID:I}),b=un(Q.data);Z={ok:Q.code===0,msg:Q.msg,docId:b.docId||I,blockId:b.blockId}}else Z=await et(`${k}
`,s||e.quickNoteNotebookId);if(Z.ok){S();try{l?.removeItem(Xe),l?.removeItem(ht)}catch{}let Q=(c.split(/\r?\n/)[0]||(h[0]?.name?`[附件] ${h[0].name}`:"记事")).replace(/[\r\n\t]+/g," ").trim().slice(0,30);no(rn(),Q,Z.blockId);let b=Z.blockId||Z.docId;try{it().record({category:"note",source:"一键记事",title:Q,linkBlockId:b})}catch{}if(h.forEach(p=>{if(p.previewUrl)try{URL.revokeObjectURL(p.previewUrl)}catch{}}),h.length=0,ye(),ee){L+=1,d&&(d.value="",d.dispatchEvent(new Me("input")),d.focus()),S();let p=z?.querySelector(".lv-qw-draft-hint");p&&(p.style.display="none");let g=z?.querySelector(".lv-qw-recent-strip");g&&(g.outerHTML=_()),D&&(D.textContent=L>1?`✓ 已存 ${L} 条，继续`:"✓ 已存，继续记"),y.setTimeout(()=>{D&&D.isConnected&&(D.textContent=C)},1200),N.capsule({source:"一键记事",message:"⚡ 已入库，可继续记录下一条",duration:1800,archive:!1})}else{V();let p=a==="current"&&t?t.title:a==="custom"?o||"指定文档":"今日日记";N.capsule({source:"一键记事",message:a==="daily"?"⚡ 已成功记入今日日记":`⚡ 已成功存入《${p}》`,duration:2600,level:"success",archive:!1,action:b?{label:"定位",onClick:()=>{Ke(b)}}:void 0})}}else D&&(D.textContent="重试保存"),N.capsule({source:"一键记事",message:`保存失败: ${Z.msg||"请检查内核状态"}`,duration:2800})}catch{D&&(D.textContent="重试保存"),N.capsule({source:"一键记事",message:"保存异常",duration:2800})}}});if(!z)return;d=z.querySelector(".lv-qw-textarea");let F=z.querySelector(".lv-qw-badge-btn"),ae=z.querySelector(".lv-qw-nb-row"),le=z.querySelector(".lv-qw-nb-select"),J=z.querySelector(".lv-qw-custom-doc-row"),O=z.querySelector(".lv-qw-custom-doc-name"),ne=z.querySelector(".lv-qw-draft-hint"),j=()=>{O&&(O.textContent=o||(r?"已选文档":"尚未设定指定文档"),O.title=o||""),F&&(F.textContent=v())};r&&!o&&be("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE id = '${r.replace(/'/g,"''")}' AND type='d' LIMIT 1`}).then(D=>{D.code===0&&Array.isArray(D.data)&&D.data[0]?.content&&(o=String(D.data[0].content).trim(),j())}),z.querySelector(".lv-qw-bind-cur-btn")?.addEventListener("click",()=>{t&&(r=t.id,o=t.title,Te({quickNoteDocumentId:r,quickNoteDocumentTitle:o}),j(),pe(8),N.capsule({source:"一键记事",message:`已设定指定文档为《${t.title}》`,duration:2200,archive:!1}))});let oe=D=>{let V=z.querySelector(".lv-qw-card");if(!V)return;let ee=V.querySelector(".lv-qw-doc-picker-modal");if(ee){ee.remove();return}let c=m.createElement("div");c.className="lv-qw-doc-picker-modal",c.innerHTML=`
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <strong style="font-size:12px;color:var(--lv-lp-text);">🔍 选取指定目标文档</strong>
                <button type="button" class="lv-qw-doc-picker-close" aria-label="关闭选取" title="关闭 (Esc)" style="border:none;background:transparent;cursor:pointer;color:var(--lv-lp-text-sub);font-size:14px;padding:4px 8px;min-width:32px;min-height:32px;border-radius:5px;">✕</button>
            </div>
            <input type="text" class="lv-qw-doc-search-input" placeholder="输入关键词搜索文档..." autofocus />
            <div class="lv-qw-doc-results"></div>
        `;let C=c.querySelector(".lv-qw-doc-search-input"),P=c.querySelector(".lv-qw-doc-results"),k=()=>{c.remove()};c.querySelector(".lv-qw-doc-picker-close")?.addEventListener("click",k);let I=async Q=>{if(!P)return;let b=Q.replace(/['\\%_]/g,"").trim(),g=`SELECT id, content, hpath FROM blocks WHERE type='d' ${b?`AND content LIKE '%${b}%'`:""} AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' ORDER BY updated DESC LIMIT 8`;try{let f=await be("/api/query/sql",{stmt:g});if(!c.isConnected)return;f.code===0&&Array.isArray(f.data)&&f.data.length>0?(P.innerHTML=f.data.map($=>`
                        <button type="button" class="lv-qw-doc-item" data-id="${M($.id)}" data-title="${M($.content||"未命名")}">
                            <span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">📄 ${M($.content||"未命名")}</span>
                            <small style="color:var(--lv-lp-text-sub);margin-left:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px;">${M($.hpath||"")}</small>
                        </button>
                    `).join(""),P.querySelectorAll(".lv-qw-doc-item").forEach($=>{$.addEventListener("click",()=>{let A=$.getAttribute("data-id")||"",B=$.getAttribute("data-title")||"";D({id:A,content:B}),k()})})):P.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">未找到相关文档</div>'}catch{P&&(P.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索失败</div>')}},Z=null;C?.addEventListener("input",()=>{Z&&Ce(Z),Z=y.setTimeout(()=>{I(C.value)},120)}),V.appendChild(c),I(""),y.setTimeout(()=>C?.focus(),40)};z.querySelector(".lv-qw-pick-doc-btn")?.addEventListener("click",()=>{pe(6),oe(D=>{r=D.id,o=D.content,Te({quickNoteDocumentId:r,quickNoteDocumentTitle:o}),j(),N.capsule({source:"一键记事",message:`已设定指定文档为《${D.content}》`,duration:2200,archive:!1})})});let W=z.querySelector(".lv-qw-hidden-file-input"),X=z.querySelector(".lv-qw-attach-list"),ue=z.querySelectorAll(".lv-qw-mode-pill");ue.forEach(D=>{D.addEventListener("click",()=>{let V=D.getAttribute("data-attach-mode");V&&V!==E&&(E=V,ue.forEach(ee=>ee.classList.toggle("is-active",ee.getAttribute("data-attach-mode")===V)),Te({quickNoteAttachMode:V}),h.forEach(ee=>{ee.mode=V}),ye(),pe(6),N.capsule({source:"一键记事",message:V==="assets"?"已切换：存入知识库 (assets 跨端漫游)":"已切换：插入对应链接 (file:// 本地直链)",duration:1800,archive:!1}))})});let ye=()=>{if(X){if(h.length===0){X.style.display="none",X.innerHTML="";return}X.style.display="flex",X.innerHTML=h.map(D=>`
            <div class="lv-qw-attach-chip" data-att-id="${D.id}">
                ${D.previewUrl?`<img class="lv-qw-attach-thumb" src="${D.previewUrl}" alt="${M(D.name)}" />`:`<span style="font-size:14px;">${D.type==="video"?"📹":"📎"}</span>`}
                <span class="lv-qw-attach-name" title="${M(D.name)}">${M(D.name)}</span>
                <small class="lv-qw-attach-size">${D.sizeStr}</small>
                <button type="button" class="lv-qw-item-mode-btn" data-toggle="${D.id}" title="点击切换此文件的插入模式">${D.mode==="assets"?"💾 知识库":"🔗 本地链"}</button>
                <button type="button" class="lv-qw-attach-remove" data-del="${D.id}" title="移除附件">✕</button>
            </div>
        `).join(""),X.querySelectorAll("[data-toggle]").forEach(D=>{D.addEventListener("click",V=>{V.stopPropagation();let ee=D.getAttribute("data-toggle"),c=h.find(C=>C.id===ee);c&&(c.mode=c.mode==="assets"?"local-link":"assets",ye())})}),X.querySelectorAll("[data-del]").forEach(D=>{D.addEventListener("click",V=>{V.stopPropagation();let ee=D.getAttribute("data-del"),c=h.findIndex(C=>C.id===ee);if(c>=0){let C=h[c];if(C&&C.previewUrl)try{URL.revokeObjectURL(C.previewUrl)}catch{}h.splice(c,1),ye()}})})}},ke=D=>{for(let V of D){let ee=V.type.startsWith("image/")?"image":V.type.startsWith("video/")?"video":"file",c=String(V.path||""),C=V.size>1024*1024?`${(V.size/(1024*1024)).toFixed(1)}MB`:`${Math.round(V.size/1024)}KB`,P=ee==="image"?URL.createObjectURL(V):void 0;h.push({id:`att-${Y.now()}-${Math.random().toString(36).slice(2,6)}`,file:V,name:V.name,sizeStr:C,type:ee,mode:E,localPath:c,previewUrl:P})}ye(),pe(8)};z.querySelector(".lv-qw-btn-img")?.addEventListener("click",()=>{W&&(W.accept="image/*",W.click())}),z.querySelector(".lv-qw-btn-video")?.addEventListener("click",()=>{W&&(W.accept="video/*",W.click())}),z.querySelector(".lv-qw-btn-file")?.addEventListener("click",()=>{W&&(W.accept="*/*",W.click())}),W?.addEventListener("change",()=>{W.files?.length&&(ke(Array.from(W.files)),W.value="")}),d?.addEventListener("dragover",D=>{D.preventDefault(),d.classList.add("is-dragover")}),d?.addEventListener("dragleave",()=>{d.classList.remove("is-dragover")}),d?.addEventListener("drop",D=>{D.preventDefault(),d.classList.remove("is-dragover"),D.dataTransfer?.files?.length&&(ke(Array.from(D.dataTransfer.files)),N.capsule({source:"一键记事",message:`📎 已拖入 ${D.dataTransfer.files.length} 个文件`,duration:1800,archive:!1}))}),d?.addEventListener("paste",D=>{D.clipboardData?.files?.length&&(ke(Array.from(D.clipboardData.files)),N.capsule({source:"一键记事",message:"📎 已添加剪贴板文件",duration:1800,archive:!1}))});let Le=l?.getItem(Xe);if(Le&&d){if(d.value=Le,ne){let D=Number(l?.getItem(ht)||0),V=ne.querySelector(".lv-qw-draft-hint-text")||ne.querySelector("span");if(V&&D>0){let ee=new Y(D);V.textContent=`🌱 已恢复未保存草稿 · 存于 ${String(ee.getHours()).padStart(2,"0")}:${String(ee.getMinutes()).padStart(2,"0")}`}ne.style.display="flex"}}else n&&d&&(d.value=n);le&&(Ye().then(D=>{!le.isConnected||!D.length||(le.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+D.map(V=>`<option value="${M(V.id)}" ${V.id===s?"selected":""}>📔 ${M(V.name)}</option>`).join(""))}).catch(()=>{}),le.addEventListener("change",()=>{s=le.value.trim(),Te({quickNoteNotebookId:s||void 0})})),z.querySelector(".lv-qw-draft-clear")?.addEventListener("click",()=>{S();try{l?.removeItem(Xe),l?.removeItem(ht)}catch{}d&&(d.value="",d.dispatchEvent(new Me("input"))),S(),ne&&(ne.style.display="none"),d?.focus()}),z.addEventListener("click",D=>{D.target?.closest(".lv-qw-undo-btn")&&(D.stopPropagation(),lo(rn(),"一键记事",()=>{let ee=z?.querySelector(".lv-qw-recent-strip");ee&&(ee.outerHTML=_())}))}),F?.addEventListener("click",()=>{pe(6),a==="daily"?a=t?"current":"custom":a==="current"?a="custom":a="daily";try{l?.setItem(_t,a)}catch{}F.textContent=v(),ae&&(ae.style.display=a==="daily"?"flex":"none"),J&&(J.style.display=a==="custom"?"flex":"none")}),z.querySelector(".lv-qw-tags-row")?.addEventListener("click",D=>{let V=D.target?.closest(".lv-qw-tag-chip");if(!V||!d)return;let ee=V.getAttribute("data-insert")||"";pe(6);let c=ee;if(ee==="time")c=`${String(new Y().getHours()).padStart(2,"0")}:${String(new Y().getMinutes()).padStart(2,"0")} `;else if(ee==="date"){let k=new Y;c=`${k.getFullYear()}-${String(k.getMonth()+1).padStart(2,"0")}-${String(k.getDate()).padStart(2,"0")} `}else ee==="doclink"&&t&&(c=`[《${t.title}》](siyuan://blocks/${t.id}) `);let C=d.selectionStart??d.value.length,P=d.selectionEnd??d.value.length;d.value=d.value.slice(0,C)+c+d.value.slice(P),d.selectionStart=d.selectionEnd=C+c.length,d.dispatchEvent(new Me("input")),d.focus();try{l?.setItem(Xe,d.value)}catch{}}),d?.addEventListener("keydown",D=>{if(!(D.isComposing||D.keyCode===229)){if(D.key==="Tab"&&!D.shiftKey){D.preventDefault();let V=d.selectionStart??d.value.length,ee=d.selectionEnd??d.value.length;d.value=d.value.slice(0,V)+"  "+d.value.slice(ee),d.selectionStart=d.selectionEnd=V+2,d.dispatchEvent(new Me("input"));return}if(D.key==="Enter"&&!D.ctrlKey&&!D.metaKey&&!D.shiftKey){let V=d.selectionStart,ee=d.value,c=ee.lastIndexOf(`
`,V-1)+1,C=ee.slice(c,V),P=C.match(/^(\s*)(- \[[ x]\] |- |\* |\d+\. )/);if(P){if(D.preventDefault(),C.trim()===P[0].trim()){d.value=ee.slice(0,c)+ee.slice(V),d.selectionStart=d.selectionEnd=c,d.dispatchEvent(new Me("input"));return}let k=`
`+(P[0].includes("[ ]")||P[0].includes("[x]")?`${P[1]}- [ ] `:P[0]);d.value=ee.slice(0,V)+k+ee.slice(d.selectionEnd),d.selectionStart=d.selectionEnd=V+k.length,d.dispatchEvent(new Me("input"))}}}}),d?.addEventListener("input",H)}function $t(){let n=Oe(),e=gt(),t=We(),l=n.lifeLogCategories?.length?[...n.lifeLogCategories]:[...tn],i=new Set(tn),a=l[0]||"日记",s=n.lifeLogNotebookId||"",r=0,o=!1,v=t?.getItem("lv-lifelog-target-mode"),d=v==="current"&&e?"current":v==="custom"&&n.lifeLogDocumentId?.trim()?"custom":"daily",L=n.lifeLogDocumentId?.trim()||"",x=n.lifeLogDocumentTitle?.trim()||"",w=()=>d==="current"&&e?`目标: ${e.title.slice(0,12)} ↻`:d==="custom"?`目标: ${(x||"指定文档").slice(0,12)} ↻`:"目标: 今日日记 ↻",S=[],T=n.quickNoteAttachMode==="local-link"?"local-link":"assets",H=()=>{let b=new Y(Y.now()-r*6e4);return`${String(b.getHours()).padStart(2,"0")}:${String(b.getMinutes()).padStart(2,"0")}`},_=()=>l.map(g=>{let f=!i.has(g)&&l.length>1?`<button type="button" class="lv-qw-cat-del" data-del-cat="${M(g)}" title="删除自定义分类">×</button>`:"";return`<span class="lv-qw-cat-pill"><button type="button" class="lv-qw-cat-chip ${g===a?"active":""}" data-cat="${M(g)}">${Zo(g)} ${M(g)}</button>${f}</span>`}).join("")+(o?'<div class="lv-qw-add-cat-row" style="width:100%;"><input type="text" class="lv-qw-add-cat-input" placeholder="输入新分类名（如：运动、阅读）…" maxlength="12" /><button type="button" class="lv-qw-btn lv-qw-btn-primary lv-qw-add-cat-confirm" style="padding:4px 10px;font-size:11px;">添加</button><button type="button" class="lv-qw-btn lv-qw-add-cat-cancel" style="padding:4px 9px;font-size:11px;">取消</button></div>':'<button type="button" class="lv-qw-add-cat-btn" title="添加自定义分类">+ 自定义</button>'),R=()=>ao(ra(),{catCounts:!0}),u=R(),h=e?'<button type="button" class="lv-qw-tag-chip" data-insert="doclink" title="插入当前文档双链">📎 当前文档</button>':"",E=null,z=null,F=!1,ae=()=>{if(z!==null){try{Ce(z)}catch{}z=null}F=!1},le=()=>{if(z!==null){try{Ce(z)}catch{}z=null}if(!(!F||!E)){F=!1;try{E.value?(t?.setItem(Je,E.value),t?.setItem(xt,String(Y.now()))):(t?.removeItem(Je),t?.removeItem(xt))}catch{}}},J=()=>{if(F=!0,z!==null)try{Ce(z)}catch{}let b=typeof y<"u"&&typeof y.setTimeout=="function"?y.setTimeout:Ee;z=Number(b(()=>{z=null,le()},300))},O=dt({icon:"📒",title:"LifeLog 流",showCharCount:!0,badgeHtml:`<button type="button" class="lv-qw-badge lv-qw-badge-btn lv-qw-ll-badge-target" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${M(w())}</button>`,bodyHtml:`
            <div class="lv-qw-nb-row" style="${d==="daily"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📔 日记本</span>
                <select class="lv-qw-nb-select lv-qw-ll-nb-select"><option value="">✨ 自动识别默认日记本</option></select>
            </div>
            <div class="lv-qw-custom-doc-row" style="${d==="custom"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📄 指定文档</span>
                <span class="lv-qw-custom-doc-name" title="${x||""}">${M(x||(L?"已选文档":"尚未设定指定文档"))}</span>
                <div class="lv-qw-custom-doc-btns">
                    ${e?`<button type="button" class="lv-qw-tag-chip lv-qw-bind-cur-btn" title="将当前打开的《${M(e.title)}》设为指定文档">📎 设为当前</button>`:""}
                    <button type="button" class="lv-qw-tag-chip lv-qw-pick-doc-btn" title="搜索并绑定思源笔记本中的任意文档">🔍 选取文档</button>
                </div>
            </div>
            <div class="lv-qw-categories">${_()}</div>
            <div class="lv-qw-tags-row">
                <span class="lv-qw-tags-label">标记:</span>
                <button type="button" class="lv-qw-tag-chip" data-insert="#进展 ">#进展</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="#待办 ">#待办</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="- [ ] ">- [ ] 待办</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="> ">&gt; 引用</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="time">⏱ 时间</button>
                <button type="button" class="lv-qw-tag-chip" data-insert="date">📅 日期</button>
                ${h}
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
                    <button type="button" class="lv-qw-mode-pill ${T==="assets"?"is-active":""}" data-attach-mode="assets" title="【存入知识库】：将文件复制上传至思源 assets 目录，支持多端同步漫游">💾 存入知识库</button>
                    <button type="button" class="lv-qw-mode-pill ${T==="local-link"?"is-active":""}" data-attach-mode="local-link" title="【对应链接】：仅插入本地文件路径直链 (file:///)，不拷贝大文件，节省磁盘与流量">🔗 对应链接</button>
                </div>
            </div>
            <div class="lv-qw-attach-strip lv-qw-attach-list" style="display:none;"></div>
            <div class="lv-qw-draft-hint" style="display:none;"><span class="lv-qw-draft-hint-text">🌱 已恢复未保存草稿</span><button type="button" class="lv-qw-draft-clear">清空</button></div>
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                <div class="lv-qw-preview-tag" style="flex:1;min-width:170px;">预览：<span class="lv-qw-preview-text">${H()} ${M(a)}：...</span></div>
                <div class="lv-qw-time-offsets">
                    <button type="button" class="lv-qw-time-chip active" data-offset="0">现在</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="5">-5分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="15">-15分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="30">-30分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="60">-1时</button>
                </div>
            </div>
            ${u}
        `,primaryLabel:"记录到日记",secondaryLabel:"记完继续",onBeforeClose:le,onSave:async(b,p,g)=>{le();let f=E?.value?.trim()||"";if(!f&&S.length===0){N.capsule({source:"LifeLog",message:"请输入日志内容或添加附件",duration:1800,archive:!1}),E?.focus();return}if(d==="custom"&&!L){N.capsule({source:"LifeLog",message:"请先指定目标文档",duration:2400,level:"warn",archive:!1}),V(A=>{L=A.id,x=A.content,Te({lifeLogDocumentId:L,lifeLogDocumentTitle:x}),D()});return}let $=b?.textContent||"记录到日记";b&&(b.textContent=S.length>0?"处理附件中…":"记录中…");try{let A=[];if(S.length>0){let ve=Y.now();for(let he=0;he<S.length;he++){let re=S[he];if(re)if(re.mode==="assets"){let Se=re.name.includes(".")?re.name.split(".").pop():"bin",me=`lv-lifelog-${ve}-${he}-${Math.random().toString(36).slice(2,6)}.${Se}`;try{if(re.type==="image"){let we=await wo(re.file,`${ve}`,he+1);if(we?.path)A.push(`![${re.name}](${we.path})`);else{let Ie=new FormData;Ie.append("path",`/data/assets/${me}`),Ie.append("file",re.file,me),Ie.append("isDir","false"),await ut(Ie),A.push(`![${re.name}](assets/${me})`)}}else{let we=new FormData;we.append("path",`/data/assets/${me}`),we.append("file",re.file,me),we.append("isDir","false"),await ut(we),re.type==="video"?A.push(`<video controls src="assets/${me}" style="max-width:100%; border-radius:8px;"></video>`):A.push(`[📎 ${re.name}](assets/${me})`)}}catch(we){console.warn("[LvLifeLog] 附件写入 assets 失败:",we)}}else{let Se=re.localPath||re.file.path||"";if(Se){let me=Se.replace(/\\/g,"/"),we=me.startsWith("/")?`file://${me}`:`file:///${me}`;re.type==="image"?A.push(`![${re.name}](${we})`):re.type==="video"?A.push(`<video controls src="${we}" style="max-width:100%; border-radius:8px;"></video>
[📹 本地视频: ${re.name}](${we})`):A.push(`[📎 本地文件: ${re.name}](${we})`)}else{let me=re.name.includes(".")?re.name.split(".").pop():"bin",we=`lv-lifelog-${ve}-${he}-${Math.random().toString(36).slice(2,6)}.${me}`;try{let Ie=new FormData;Ie.append("path",`/data/assets/${we}`),Ie.append("file",re.file,we),Ie.append("isDir","false"),await ut(Ie),A.push(re.type==="image"?`![${re.name}](assets/${we})`:`[📎 ${re.name}](assets/${we})`)}catch{}}}}}let B=H(),te={time:B,type:a,body:f||"附件记录",source:"lv-launchpad",module:"lifelog",notebook:s||n.lifeLogNotebookId},G=Vn(te),ie=`${B} ${a}：${f}`,K=Object.entries(G).map(([ve,he])=>`${ve}="${Xo(he)}"`).join(" "),se=A.length?A.join(`

`):"",xe=se?`${ie}
{: ${K} }

${se}
`:`${ie}
{: ${K} }
`,Ae=d==="current"&&e?e.id:d==="custom"&&L?L:"",qe;if(Ae){let ve=await be("/api/block/appendBlock",{data:xe,dataType:"markdown",parentID:Ae}),he=Bt(ve.data);he.blockId&&await be("/api/attr/setBlockAttrs",{id:he.blockId,attrs:G}),qe={ok:ve.code===0,msg:ve.msg,docId:he.docId||Ae,blockId:he.blockId,ids:he.ids}}else qe=await et(xe,s||n.lifeLogNotebookId,{attrs:G});if(qe.ok){ae();try{t?.removeItem(Je),t?.removeItem(xt)}catch{}let ve=qe.blockId||qe.docId,he=(qe.ids||[]).filter(Ie=>Ie!==qe.blockId),re=S.filter(Ie=>Ie.type==="image").length,Se=S.filter(Ie=>Ie.type!=="image").length,me=[];re&&me.push(`📷×${re}`),Se&&me.push(`📎×${Se}`);let we=me.length?`${ie} ${me.join(" ")}`:ie;ia(we,qe.blockId,he),S.length=0,P();try{it().record({category:"note",source:"LifeLog",title:`${a}：${f.replace(/[\r\n]+/g," ").slice(0,24)}`,linkBlockId:ve})}catch{}if(g){E&&(E.value="",E.dispatchEvent(new Me("input")),E.focus()),ae();let Ie=O?.querySelector(".lv-qw-draft-hint");Ie&&(Ie.style.display="none");let It=O?.querySelector(".lv-qw-recent-strip");It&&(It.outerHTML=R());let So=me.length?` · ${me.join(" ")}`:"";b&&(b.textContent="✓ 已记，继续"),y.setTimeout(()=>{b&&b.isConnected&&(b.textContent=$)},1200),N.capsule({source:"LifeLog",message:`📒 已记录（${a}${So}），继续下一条`,duration:1800,archive:!1})}else p(),N.capsule({source:"LifeLog",message:`📒 已记录至${d==="current"?"当前文档":d==="custom"?"指定文档":"今日日记"}（${a}${S.length?` · 📎×${S.length}`:""}）`,duration:2600,level:"success",archive:!1,action:{label:"查看",onClick:()=>{ve?Ke(ve):Ge()}}})}else b&&(b.textContent="重试记录"),N.capsule({source:"LifeLog",message:`记录失败: ${qe.msg||"异常"}`,duration:3e3})}catch{b&&(b.textContent="重试记录"),N.capsule({source:"LifeLog",message:"记录异常",duration:3e3})}}});if(!O)return;E=O.querySelector("textarea");let ne=O.querySelector(".lv-qw-preview-text"),j=O.querySelector(".lv-qw-categories"),oe=O.querySelector(".lv-qw-time-offsets"),W=O.querySelector(".lv-qw-draft-hint"),X=O.querySelector(".lv-qw-ll-nb-select"),ue=O.querySelector(".lv-qw-ll-badge-target"),ye=O.querySelector(".lv-qw-nb-row"),ke=O.querySelector(".lv-qw-custom-doc-row"),Le=O.querySelector(".lv-qw-custom-doc-name"),D=()=>{Le&&(Le.textContent=x||(L?"已选文档":"尚未设定指定文档"),Le.title=x||""),ue&&(ue.textContent=w())};ue&&ue.addEventListener("click",()=>{d==="daily"?d=e?"current":"custom":d==="current"?d="custom":d="daily";try{t?.setItem("lv-lifelog-target-mode",d)}catch{}ye&&(ye.style.display=d==="daily"?"flex":"none"),ke&&(ke.style.display=d==="custom"?"flex":"none"),ue.textContent=w(),pe(6)}),X&&(Ye().then(b=>{!X.isConnected||!b.length||(X.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+b.map(p=>`<option value="${M(p.id)}" ${p.id===s?"selected":""}>📔 ${M(p.name)}</option>`).join(""))}).catch(()=>{}),X.addEventListener("change",()=>{s=X.value.trim(),Te({lifeLogNotebookId:s||void 0})})),O.querySelector(".lv-qw-bind-cur-btn")?.addEventListener("click",()=>{e&&(L=e.id,x=e.title,Te({lifeLogDocumentId:L,lifeLogDocumentTitle:x}),D(),pe(8),N.capsule({source:"LifeLog",message:`已设定指定文档为《${e.title}》`,duration:2200,archive:!1}))});let V=b=>{let p=O.querySelector(".lv-qw-card");if(!p)return;let g=p.querySelector(".lv-qw-doc-picker-modal");if(g){g.remove();return}let f=m.createElement("div");f.className="lv-qw-doc-picker-modal",f.innerHTML=`
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <strong style="font-size:12px;color:var(--lv-lp-text);">🔍 选取 LifeLog 指定目标文档</strong>
                <button type="button" class="lv-qw-doc-picker-close" aria-label="关闭选取" title="关闭 (Esc)" style="border:none;background:transparent;cursor:pointer;color:var(--lv-lp-text-sub);font-size:14px;padding:4px 8px;min-width:32px;min-height:32px;border-radius:5px;">✕</button>
            </div>
            <input type="text" class="lv-qw-doc-search-input" placeholder="输入关键词搜索文档..." autofocus />
            <div class="lv-qw-doc-results"></div>
        `;let $=f.querySelector(".lv-qw-doc-search-input"),A=f.querySelector(".lv-qw-doc-results"),B=()=>f.remove();f.querySelector(".lv-qw-doc-picker-close")?.addEventListener("click",B);let te=async ie=>{if(A){A.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索中…</div>';try{let K=ie.trim(),se=K.replace(/'/g,"''").replace(/([%_\\])/g,"\\$1"),xe=K?`SELECT id, content FROM blocks WHERE type='d' AND content LIKE '%${se}%' ESCAPE '\\' ORDER BY updated DESC LIMIT 15`:"SELECT id, content FROM blocks WHERE type='d' ORDER BY updated DESC LIMIT 15",Ae=await be("/api/query/sql",{stmt:xe}),qe=Array.isArray(Ae.data)?Ae.data:[];qe.length>0?(A.innerHTML=qe.map(ve=>`
                        <button type="button" class="lv-qw-doc-item" data-doc-id="${ve.id}" data-doc-title="${M(ve.content||"未命名文档")}">
                            <span>📄 ${M(ve.content||"未命名文档")}</span>
                            <small style="color:var(--lv-lp-text-sub);font-size:10px;">${ve.id.slice(0,15)}</small>
                        </button>
                    `).join(""),A.querySelectorAll(".lv-qw-doc-item").forEach(ve=>{ve.addEventListener("click",()=>{let he=ve.getAttribute("data-doc-id")||"",re=ve.getAttribute("data-doc-title")||"";b({id:he,content:re}),B()})})):A.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">未找到相关文档</div>'}catch{A&&(A.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索失败</div>')}}},G=null;$?.addEventListener("input",()=>{G&&Ce(G),G=y.setTimeout(()=>{te($.value)},120)}),p.appendChild(f),te(""),y.setTimeout(()=>$?.focus(),40)};O.querySelector(".lv-qw-pick-doc-btn")?.addEventListener("click",()=>{pe(6),V(b=>{L=b.id,x=b.content,Te({lifeLogDocumentId:L,lifeLogDocumentTitle:x}),D(),N.capsule({source:"LifeLog",message:`已设定指定文档为《${b.content}》`,duration:2200,archive:!1})})});let ee=O.querySelector(".lv-qw-hidden-file-input"),c=O.querySelector(".lv-qw-attach-list"),C=O.querySelectorAll(".lv-qw-mode-pill");C.forEach(b=>{b.addEventListener("click",()=>{let p=b.getAttribute("data-attach-mode");p&&p!==T&&(T=p,C.forEach(g=>g.classList.toggle("is-active",g.getAttribute("data-attach-mode")===p)),Te({quickNoteAttachMode:p}),S.forEach(g=>{g.mode=p}),P(),pe(6),N.capsule({source:"LifeLog",message:p==="assets"?"已切换：存入知识库 (assets 跨端漫游)":"已切换：插入对应链接 (file:// 本地直链)",duration:1800,archive:!1}))})});let P=()=>{if(c){if(S.length===0){c.style.display="none",c.innerHTML="",Z();return}c.style.display="flex",c.innerHTML=S.map(b=>`
            <div class="lv-qw-attach-chip" data-att-id="${b.id}">
                ${b.previewUrl?`<img class="lv-qw-attach-thumb" src="${b.previewUrl}" alt="${M(b.name)}" />`:`<span style="font-size:14px;">${b.type==="video"?"📹":"📎"}</span>`}
                <span class="lv-qw-attach-name" title="${M(b.name)}">${M(b.name)}</span>
                <small class="lv-qw-attach-size">${b.sizeStr}</small>
                <button type="button" class="lv-qw-item-mode-btn" data-toggle="${b.id}" title="点击切换此文件的插入模式">${b.mode==="assets"?"💾 知识库":"🔗 本地链"}</button>
                <button type="button" class="lv-qw-attach-remove" data-del="${b.id}" title="移除附件">✕</button>
            </div>
        `).join(""),c.querySelectorAll("[data-toggle]").forEach(b=>{b.addEventListener("click",p=>{p.stopPropagation();let g=b.getAttribute("data-toggle"),f=S.find($=>$.id===g);f&&(f.mode=f.mode==="assets"?"local-link":"assets",P())})}),c.querySelectorAll("[data-del]").forEach(b=>{b.addEventListener("click",p=>{p.stopPropagation();let g=b.getAttribute("data-del"),f=S.findIndex($=>$.id===g);if(f>=0){let $=S[f];if($){if($.previewUrl)try{URL.revokeObjectURL($.previewUrl)}catch{}be("/api/file/removeFile",{path:`/data/assets/${$.name}`}).catch(()=>{})}S.splice(f,1),P()}})}),Z()}},k=b=>{for(let p of b){let g=p.type.startsWith("image/")?"image":p.type.startsWith("video/")?"video":"file",f=String(p.path||""),$=p.size>1024*1024?`${(p.size/(1024*1024)).toFixed(1)}MB`:`${Math.round(p.size/1024)}KB`,A=g==="image"?URL.createObjectURL(p):void 0;S.push({id:`att-${Y.now()}-${Math.random().toString(36).slice(2,6)}`,file:p,name:p.name,sizeStr:$,type:g,mode:T,localPath:f,previewUrl:A})}P(),pe(8)};O.querySelector(".lv-qw-btn-img")?.addEventListener("click",()=>{ee&&(ee.accept="image/*",ee.click())}),O.querySelector(".lv-qw-btn-video")?.addEventListener("click",()=>{ee&&(ee.accept="video/*",ee.click())}),O.querySelector(".lv-qw-btn-file")?.addEventListener("click",()=>{ee&&(ee.accept="*/*",ee.click())}),ee?.addEventListener("change",()=>{ee.files?.length&&(k(Array.from(ee.files)),ee.value="")}),E?.addEventListener("dragover",b=>{b.preventDefault(),E.classList.add("is-dragover")}),E?.addEventListener("dragleave",()=>{E.classList.remove("is-dragover")}),E?.addEventListener("drop",b=>{b.preventDefault(),E.classList.remove("is-dragover"),b.dataTransfer?.files?.length&&(k(Array.from(b.dataTransfer.files)),N.capsule({source:"LifeLog",message:`📎 已拖入 ${b.dataTransfer.files.length} 个文件`,duration:1800,archive:!1}))}),E?.addEventListener("paste",b=>{let p=b;p.clipboardData?.files?.length&&(k(Array.from(p.clipboardData.files)),N.capsule({source:"LifeLog",message:"📎 已添加剪贴板文件",duration:1800,archive:!1}))}),O.querySelector(".lv-qw-tags-row")?.addEventListener("click",b=>{let p=b.target?.closest(".lv-qw-tag-chip");if(!p||!E)return;let g=p.getAttribute("data-insert")||"";pe(6);let f=g;if(g==="time")f=`${String(new Y().getHours()).padStart(2,"0")}:${String(new Y().getMinutes()).padStart(2,"0")} `;else if(g==="date"){let B=new Y;f=`${B.getFullYear()}-${String(B.getMonth()+1).padStart(2,"0")}-${String(B.getDate()).padStart(2,"0")} `}else g==="doclink"&&e&&(f=`[《${e.title}》](siyuan://blocks/${e.id}) `);let $=E.selectionStart??E.value.length,A=E.selectionEnd??E.value.length;E.value=E.value.slice(0,$)+f+E.value.slice(A),E.selectionStart=E.selectionEnd=$+f.length,E.dispatchEvent(new Me("input")),E.focus();try{t?.setItem(Je,E.value)}catch{}});let I=t?.getItem(Je);if(I&&E&&(E.value=I,W)){let b=Number(t?.getItem(xt)||0),p=W.querySelector(".lv-qw-draft-hint-text")||W.querySelector("span");if(p&&b>0){let g=new Y(b);p.textContent=`🌱 已恢复未保存草稿 · 存于 ${String(g.getHours()).padStart(2,"0")}:${String(g.getMinutes()).padStart(2,"0")}`}W.style.display="flex"}O.addEventListener("click",b=>{b.target?.closest(".lv-qw-undo-btn")&&(b.stopPropagation(),lo(ln(),"LifeLog",()=>{let g=O?.querySelector(".lv-qw-recent-strip");g&&(g.outerHTML=R())}))}),O.querySelector(".lv-qw-draft-clear")?.addEventListener("click",()=>{ae();try{t?.removeItem(Je),t?.removeItem(xt)}catch{}E&&(E.value="",E.dispatchEvent(new Me("input"))),ae(),W&&(W.style.display="none"),E?.focus()}),O.addEventListener("click",b=>{let p=b.target?.closest(".lv-qw-attach-thumb img");if(p?.src){b.stopPropagation(),pe(6);let g=m.createElement("div");g.className="lv-qw-lightbox",g.style.cssText="position:fixed;inset:0;z-index:1150;background:rgba(0,0,0,0.85);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;cursor:zoom-out;animation:lvNoticeFadeIn .15s ease-out;",g.innerHTML=`<img src="${M(p.src)}" style="max-width:92vw;max-height:88vh;object-fit:contain;border-radius:8px;box-shadow:0 12px 36px rgba(0,0,0,0.5);" /><button type="button" class="lv-qw-lightbox-close" aria-label="关闭图片" title="关闭 (Esc)" style="position:absolute;top:16px;right:20px;font-size:24px;color:#fff;background:transparent;border:none;cursor:pointer;padding:8px;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;">✕</button>`;let f=()=>{g.remove()};g.addEventListener("click",f),m.body.appendChild(g)}});let Z=()=>{if(!ne)return;let b=S.filter($=>$.type==="image").length,p=S.filter($=>$.type!=="image").length,g=[];b&&g.push(`📷×${b}`),p&&g.push(`📎×${p}`);let f=g.length?` ${g.join(" ")}`:"";ne.textContent=`${H()} ${a}：${E?.value?.trim()||"..."}${f}`};Z();let Q=()=>{let p=j?.querySelector(".lv-qw-add-cat-input")?.value?.trim();o=!1,p&&(l.includes(p)||(l.push(p),Te({lifeLogCategories:l})),a=p,pe(8)),j&&(j.innerHTML=_()),Z(),E?.focus()};j?.addEventListener("keydown",b=>{let p=b;p.isComposing||p.keyCode===229||j.querySelector(".lv-qw-add-cat-input")&&(p.key==="Enter"?(p.preventDefault(),p.stopPropagation(),Q()):p.key==="Escape"&&(p.preventDefault(),p.stopPropagation(),o=!1,j.innerHTML=_(),E?.focus()))}),j?.addEventListener("click",b=>{let p=b.target;if(p?.closest(".lv-qw-add-cat-btn")){pe(8),o=!0,j.innerHTML=_(),y.setTimeout(()=>j.querySelector(".lv-qw-add-cat-input")?.focus(),20);return}if(p?.closest(".lv-qw-add-cat-confirm")){Q();return}if(p?.closest(".lv-qw-add-cat-cancel")){o=!1,j.innerHTML=_(),E?.focus();return}let g=p?.closest(".lv-qw-cat-del");if(g){b.stopPropagation();let $=g.getAttribute("data-del-cat"),A=$?l.indexOf($):-1;A!==-1&&l.length>1&&(l.splice(A,1),a===$&&(a=l[0]||"日记"),Te({lifeLogCategories:l}),j.innerHTML=_(),Z(),pe(6));return}let f=p?.closest(".lv-qw-cat-chip");f&&(j.querySelectorAll(".lv-qw-cat-chip").forEach($=>$.classList.remove("active")),f.classList.add("active"),a=f.getAttribute("data-cat")||"日记",pe(6),Z())}),oe?.addEventListener("click",b=>{let p=b.target?.closest(".lv-qw-time-chip");p&&(oe.querySelectorAll(".lv-qw-time-chip").forEach(g=>g.classList.remove("active")),p.classList.add("active"),r=parseInt(p.getAttribute("data-offset")||"0",10),pe(6),Z())}),E?.addEventListener("keydown",b=>{if(!(b.isComposing||b.keyCode===229)&&b.key==="Tab"&&!b.shiftKey){b.preventDefault();let p=E.selectionStart??E.value.length,g=E.selectionEnd??E.value.length;E.value=E.value.slice(0,p)+"  "+E.value.slice(g),E.selectionStart=E.selectionEnd=p+2,E.dispatchEvent(new Me("input"))}}),E?.addEventListener("input",()=>{J(),Z()})}function $n(n="topbar"){if(typeof m>"u")return;ge(),fe();let e=n,t=dt({icon:"⚙️",title:"小驴罗盘与全生态统一设置",badgeHtml:'<span class="lv-qw-badge">通用调度中枢</span>',bodyHtml:`
            <div class="lv-cfg-container" style="display:flex;width:100%;height:100%;min-height:0;flex:1 1 auto;">
                <div class="lv-cfg-sidebar"></div>
                <div class="lv-cfg-panel"></div>
            </div>
        `,primaryLabel:"保存并关闭",onSave:async(u,h)=>{h(),N.capsule({source:"罗盘设置",message:"✓ 设置已全部保存生效",duration:2200,level:"success",archive:!1})}});if(!t)return;let l=t.querySelector(".lv-qw-card");l&&(l.style.width="min(760px, 94vw)",l.style.maxWidth="760px",l.style.height="min(560px, 86vh)",l.style.maxHeight="560px",l.style.display="flex",l.style.flexDirection="column");let i=t.querySelector(".lv-qw-body");i&&(i.style.flex="1 1 auto",i.style.minHeight="0",i.style.padding="0",i.style.display="flex",i.style.overflow="hidden");let a=t.querySelector(".lv-qw-tip"),s=u=>{a&&(a.textContent=u||"✓ 已实时自动保存",a.style.color="var(--lv-lp-accent, #2563eb)",a.style.fontWeight="600",y.setTimeout(()=>{a&&(a.textContent=Fe()?"点「保存并关闭」退出 · 修改已实时生效":"修改实时生效 · Esc 或点「保存并关闭」退出",a.style.color="",a.style.fontWeight="")},2200))},r=(u,h,E)=>{let z=x.find(F=>F.id===u);z&&z.render(h,E)},o=u=>{let h=He.getEnabledActions(!0).filter(z=>z.installed!==!1&&!z.destructive&&z.id!=="delete-block");return[`<option value="none" ${u==="none"?"selected":""}>🚫 关闭双击（仅单击展开菜单）</option>`,...h.map(z=>`<option value="${M(z.id)}" ${z.id===u?"selected":""}>${M(z.glyph||"⚡")} ${M(z.label)}</option>`)].join("")},v={"siyuan-checkin":"小驴打卡","siyuan-home":"小驴管家","siyuan-contacts":"小驴人脉","siyuan-glean":"小驴拾遗","siyuan-lv-cards":"小驴闪卡","siyuan-exam":"小驴考试","xiaolv-common":"小驴常用","siyuan-speed-switch":"小驴雷切"},d=()=>{let u=q.getLvEcosystemToggles(),h=Object.entries(v).map(([E,z])=>{let F=u.aiSharedKeyAllowedPlugins?.[E]!==!1;return`<label style="display:inline-flex;align-items:center;gap:4px;font-size:11px;padding:2px 7px;border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));background:var(--lv-lp-card-bg,#fff);cursor:pointer;">
                <input type="checkbox" class="lv-eco-ai-plugin-allow" data-plugin-id="${M(E)}" ${F?"checked":""} />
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
                    <div style="display:flex;flex-wrap:wrap;gap:5px;">${h}</div>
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
        `},L=(u,h)=>{u.querySelectorAll(".lv-eco-toggle").forEach(E=>{E.addEventListener("change",()=>{let z=E.getAttribute("data-key");if(!z)return;let F=!!E.checked;if(q.setLvEcosystemToggles({[z]:F}),z==="blockAssistant")try{He.setEnabled(F)}catch{}h("✓ 生态总控开关已更新")})}),u.querySelectorAll(".lv-eco-ai-plugin-allow").forEach(E=>{E.addEventListener("change",()=>{let z=E.getAttribute("data-plugin-id");if(!z)return;let ae={...q.getLvEcosystemToggles().aiSharedKeyAllowedPlugins||{},[z]:!!E.checked};q.setLvEcosystemToggles({aiSharedKeyAllowedPlugins:ae}),h("✓ 共享 AI Key 插件授权已更新")})}),u.querySelector(".lv-eco-open-vault-wizard-btn")?.addEventListener("click",()=>{q.openVaultRestoreWizard?.()})},x=[{id:"topbar",title:"顶栏与罗盘",icon:"📌",render:(u,h)=>{let E=$e(),z=E.getItems(),F=He.isEnabled(),ae=He.getDoubleClickActionId();u.innerHTML=d()+`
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
                        ${z.map((j,oe)=>{let W=M(j.id),X=M(j.fullName&&!j.fullName.includes("<")?j.fullName:j.name||j.id),ue=Qe(j.id,j.color),ye=Pt(j.id,16),ke=oe===0,Le=oe===z.length-1;return`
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
                `,L(u,h);let le=u.querySelector(".lv-cfg-block-assistant-toggle"),J=u.querySelector(".lv-cfg-block-assistant-state"),O=j=>{le&&(le.checked=j),J&&(J.textContent=j?"已启用":"已停用")};if(le?.addEventListener("change",()=>{let j=!!le.checked;He.setEnabled(j),O(j),h(j?"✓ 已启用块助手":"✓ 已停用并清理块助手")}),typeof y<"u"){let j=oe=>{if(!u.isConnected){y.removeEventListener("lv-block-assistant-toggle",j);return}let W=oe?.detail?.enabled;O(typeof W=="boolean"?W:He.isEnabled())};y.addEventListener("lv-block-assistant-toggle",j)}let ne=u.querySelector(".lv-cfg-ba-dblclick-select");ne?.addEventListener("change",()=>{let j=He.setDoubleClickActionId(ne.value);ne.value=j,h(j==="none"?"✓ 已关闭胶囊双击触发":"✓ 双击触发动作已保存")}),u.querySelectorAll(".lv-cfg-state-select").forEach(j=>{j.addEventListener("change",()=>{let oe=j.getAttribute("data-plugin-id"),W=j.value;oe&&(W==="pinned"||W==="docked"||W==="hidden")&&(E.setPluginState(oe,W),nt(),h("✓ 图标状态已更新"))})}),u.querySelectorAll(".lv-cfg-order-up-btn").forEach(j=>{j.addEventListener("click",()=>{let oe=j.getAttribute("data-order-id");oe&&E.movePluginOrder?.(oe,"up")&&(r("topbar",u,h),h("✓ 磁贴已上移"))})}),u.querySelectorAll(".lv-cfg-order-down-btn").forEach(j=>{j.addEventListener("click",()=>{let oe=j.getAttribute("data-order-id");oe&&E.movePluginOrder?.(oe,"down")&&(r("topbar",u,h),h("✓ 磁贴已下移"))})}),u.querySelector(".lv-cfg-reset-order-btn")?.addEventListener("click",()=>{E.resetPluginOrder?.(),r("topbar",u,h),h("✓ 已恢复默认顺序")}),u.querySelector(".lv-cfg-all-pinned-btn")?.addEventListener("click",()=>{E.getItems().forEach(j=>E.setPluginState(j.id,"pinned")),nt(),r("topbar",u,h),h("✓ 已全部平铺至顶栏")}),u.querySelector(".lv-cfg-all-docked-btn")?.addEventListener("click",()=>{E.getItems().forEach(j=>E.setPluginState(j.id,"docked")),nt(),r("topbar",u,h),h("✓ 已全部收敛至罗盘")})}},{id:"block-assistant",title:"块助手",icon:"🧩",render:(u,h)=>{let E=He.isEnabled(),z=He.getDoubleClickActionId();u.innerHTML=`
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
                                <input type="checkbox" class="lv-cfg-block-assistant-toggle" ${E?"checked":""} />
                                <span class="lv-cfg-block-assistant-state">${E?"已启用":"已停用"}</span>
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
                `;let F=u.querySelector(".lv-cfg-block-assistant-toggle"),ae=u.querySelector(".lv-cfg-block-assistant-state");F?.addEventListener("change",()=>{let J=!!F.checked;He.setEnabled(J),ae&&(ae.textContent=J?"已启用":"已停用"),h(J?"✓ 已启用块助手":"✓ 已停用并清理块助手")});let le=u.querySelector(".lv-cfg-ba-dblclick-select");le?.addEventListener("change",()=>{let J=He.setDoubleClickActionId(le.value);le.value=J,h(J==="none"?"✓ 已关闭胶囊双击触发":"✓ 双击触发动作已保存")}),u.querySelector(".lv-cfg-open-ba-store-btn")?.addEventListener("click",()=>{He.openStoreDialog({onConfigChange:()=>{u.isConnected&&r("block-assistant",u,h)}})})}},{id:"workspace",title:"极速工作台",icon:"⚡",render:(u,h)=>{let E=Oe(),z=Un(),F=st(),ae=E.lifeLogCategories||tn,le=["日记","工作","家庭","思考","记录","读书","复盘","灵感","健康"];u.innerHTML=`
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
                                ${E.lifeLogNotebookId?`<option value="${M(E.lifeLogNotebookId)}" selected>📔 已选笔记本</option>`:""}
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
                                <option value="assets" ${E.quickNoteAttachMode!=="local-link"?"selected":""}>📁 统一存入思源 assets 资源库 (推荐)</option>
                                <option value="local-link" ${E.quickNoteAttachMode==="local-link"?"selected":""}>🔗 本地相对文件链接</option>
                            </select>
                        </div>
                    </div>
                `;let J=u.querySelector(".lv-cfg-lifelog-cats"),O=()=>{if(!J)return;let W=J.value.split(/[,，]/).map(X=>X.trim()).filter(Boolean);W.length>0&&(Te({lifeLogCategories:W}),h("✓ 分类已保存"))};J?.addEventListener("change",O),u.querySelectorAll(".lv-cfg-add-cat-btn").forEach(W=>{W.addEventListener("click",()=>{let X=W.getAttribute("data-cat");if(!X||!J)return;let ue=J.value.split(/[,，]/).map(ye=>ye.trim()).filter(Boolean);ue.includes(X)||(ue.push(X),J.value=ue.join(", "),O(),r("workspace",u,h))})});let ne=u.querySelector(".lv-cfg-diary-zone-fold-toggle"),j=u.querySelector(".lv-cfg-diary-zone-fold-state");ne?.addEventListener("change",()=>{let W=!!ne.checked;Wn({defaultFolded:W}),j&&(j.textContent=W?"默认折叠":"默认展开"),h(W?"✓ 日记小驴记录区已设为默认折叠":"✓ 日记小驴记录区已设为默认展开")}),u.querySelector(".lv-cfg-diary-zone-level-select")?.addEventListener("change",W=>{let X=Number(W.target.value)===3?3:4;Wn({headingLevel:X}),h(`✓ 小驴记录区标题级别已设为${X===3?"三级":"四级"}`)});let oe=u.querySelector(".lv-cfg-nb-select");oe&&(Ye().then(W=>{!oe.isConnected||!W.length||(oe.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+W.map(X=>`<option value="${M(X.id)}" ${X.id===E.lifeLogNotebookId?"selected":""}>📔 ${M(X.name)}</option>`).join(""))}).catch(()=>{}),oe.addEventListener("change",()=>{let W=oe.value.trim();Te({lifeLogNotebookId:W||void 0,diaryNotebookId:W||void 0,quickNoteNotebookId:W||void 0}),h("✓ 目标日记本已更新")})),u.querySelector(".lv-cfg-mobile-mode-select")?.addEventListener("change",W=>{let X=W.target.value;(X==="both"||X==="ball"||X==="topbar"||X==="none")&&(Jt(X),h("✓ 手机端入口已保存"))}),u.querySelector(".lv-cfg-attach-mode-select")?.addEventListener("change",W=>{let X=W.target.value;Te({quickNoteAttachMode:X}),h("✓ 附件存储策略已保存")})}},{id:"appearance",title:"动态与庆祝",icon:"🎨",render:u=>{u.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);margin-bottom:8px;">
                        🎨 <strong>全生态动态与庆祝效果</strong>：集中管理减弱动态效果与关闭庆祝撒花，对本机全部小驴插件生效，各单插件不再重复设置。
                    </div>
                    <div class="lv-cfg-uiprefs-mount"></div>
                `;let h=u.querySelector(".lv-cfg-uiprefs-mount"),E=typeof y<"u"&&y.LvUiPrefs||null;h&&E&&typeof E.createLvUiPrefsSection=="function"?h.appendChild(E.createLvUiPrefsSection({scope:"ecosystem"})):h&&(h.innerHTML=`
                        <div style="padding:16px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:12px;color:var(--lv-lp-text-sub);">
                            已接入全生态统一偏好键（lv_ui_prefs_v1），支持动效总档（完整/精简/关闭）与庆祝效果自主配置。
                        </div>
                    `)}},{id:"ai",title:"AI 调度中枢",icon:"🤖",render:(u,h)=>{try{zo().getConfig()}catch{}let E=typeof y<"u"&&y.loadAiRouterConfig||null,z=typeof y<"u"&&y.saveAiRouterConfig||null,F=()=>typeof E=="function"?E():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},ae=J=>{let O=F(),ne=O.preferredProvider||"auto",j=typeof J?.buildAiWaterfallFlowchartHtml=="function"?J.buildAiWaterfallFlowchartHtml(ne):"",oe=typeof J?.buildAiTierCardsHtml=="function"?J.buildAiTierCardsHtml(O,!1):"";u.innerHTML=`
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
                    `;let W=()=>{if(typeof E!="function"||typeof z!="function")return;let X=E(),ue=u.querySelector(".lv-cfg-ai-pref-provider")?.value||"auto",ye=u.querySelector(".lv-cfg-ai-custom-url")?.value.trim()||void 0,ke=u.querySelector(".lv-cfg-ai-custom-key"),Le=ke?.value.trim()||"",D=u.querySelector(".lv-cfg-ai-custom-model")?.value.trim()||void 0,V=u.querySelector(".lv-cfg-ai-ollama-url")?.value.trim()||void 0,ee=!!u.querySelector(".lv-cfg-ai-public-free-toggle")?.checked;if(Le){let C=typeof y<"u"&&y.saveTier2SecretToHost||null;(typeof C=="function"?Promise.resolve(C(Le)):zn(Le)).then(k=>{if(k?.ok){try{if(typeof Ne<"u"){let Z=Ne.getItem("lv_ai_router_config_v1");if(Z){let Q=JSON.parse(Z);Q?.userCustom&&"apiKey"in Q.userCustom&&(delete Q.userCustom.apiKey,Q.userCustom.hasSecret=!0,Ne.setItem("lv_ai_router_config_v1",JSON.stringify(Q)))}}}catch{}let I=E();I?.userCustom&&delete I.userCustom.apiKey,I.userCustom={...I.userCustom||{},hasSecret:!0,secretSlot:"lv_ai_secret_tier2_apikey"},z(I),ke&&(ke.value="",ke.placeholder="•••••••• (已安全存入思源密钥库，留空保持不变)",ke.setAttribute("data-has-secret","true"))}}).catch(()=>{})}let c=!!(typeof y<"u"&&y.hasTier2SecretConfigured?.());X.preferredProvider=ue==="auto"?void 0:ue,X.userCustom={...X.userCustom||{},baseUrl:ye,model:D,hasSecret:c,secretSlot:"lv_ai_secret_tier2_apikey"},delete X.userCustom.apiKey,X.ollama={...X.ollama||{},baseUrl:V},X.publicFree={...X.publicFree||{},enabled:ee},z(X)};J?.attachAiHubEventListeners?.(u,W,h)},le=q.getAiHubUi?.();if(le&&typeof le.buildAiWaterfallFlowchartHtml=="function"){ae(le);return}if(u.innerHTML=`
                    <div class="lv-ai-hub-container">
                        <div style="background:rgba(124,58,237,0.06);border:1px solid rgba(124,58,237,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text);">
                            🤖 <strong>全生态统一 AI 调度中枢</strong>：在此配置一次，闪卡拟题、考试分析、打卡解析、罗盘对账等 8 大官方插件<strong>全域即刻生效</strong>。默认五级智能阶梯切换（思源智能体 ➔ 自配密钥 ➔ 本地 Ollama ➔ 免费通道 ➔ 离线规则）。
                        </div>
                        <div class="lv-ai-hub-loading" style="padding:28px 16px;text-align:center;border-radius:10px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.12));color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;">
                            ⏳ 正在加载 AI 调度中枢…
                        </div>
                    </div>
                `,typeof q.loadAiHubUi=="function")q.loadAiHubUi().then(J=>{if(!(!u.isConnected||e!=="ai"))if(J&&typeof J.buildAiWaterfallFlowchartHtml=="function")ae(J);else{let O=u.querySelector(".lv-ai-hub-loading");O&&(O.textContent="⚠️ AI 调度中枢分包暂不可用，请检查插件资源目录后重试。")}}).catch(()=>{if(!u.isConnected||e!=="ai")return;let J=u.querySelector(".lv-ai-hub-loading");J&&(J.textContent="⚠️ 暂无法加载 AI 调度中枢（离线或分包加载失败），请稍后重试。")});else{let J=u.querySelector(".lv-ai-hub-loading");J&&(J.textContent="⚠️ AI 调度中枢分包加载接口未就绪，请更新底座后重试。")}}},{id:"notice",title:"通知与免打扰",icon:"🔕",render:(u,h)=>{let E=rt(),z=Yt(),F=N.getMutedCategories?N.getMutedCategories():[],ae=N.getHistory(),le=N.getUnreadCount();u.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);">
                        🔕 <strong>四级渐进降噪与长效免打扰</strong>：微动效 ➔ 瞬时微胶囊 ➔ 交互卡片 ➔ 静默留档。支持按分类长效静音或开启全局专注。
                    </div>
                    <div style="display:flex;flex-direction:column;gap:12px;">
                        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:13px;color:var(--lv-lp-text);display:block;">🌙 全局专注模式</strong>
                                <span style="font-size:11.5px;color:var(--lv-lp-text-sub);">${E?`当前处于专注模式（静音至 ${new Y(z).toTimeString().slice(0,5)}）`:"开启后全生态交互卡片与微胶囊将静音留存至历史，不打扰沉浸思考"}</span>
                            </div>
                            <button type="button" class="lv-qw-tag-chip lv-cfg-toggle-focus-btn" style="padding:4px 12px;font-size:12px;font-weight:600;${E?"color:#ef4444;background:rgba(239,68,68,0.08);":"color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);"}">
                                ${E?"退出专注模式":"开启专注模式"}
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
                `,u.querySelector(".lv-cfg-toggle-focus-btn")?.addEventListener("click",()=>{if(rt())Gt(),pe(8),h("已退出专注模式");else{let J=new Y,O=new Y(J);O.setHours(23,0,0,0),O.getTime()<=J.getTime()&&O.setTime(J.getTime()+2*36e5),Qt(O.getTime()),pe(10),h(`已开启专注模式至 ${O.toTimeString().slice(0,5)}`)}r("notice",u,h),Be()}),u.querySelectorAll(".lv-cfg-unmute-cat-btn").forEach(J=>{J.addEventListener("click",()=>{let O=J.getAttribute("data-cat");O&&(N.clearCategoryMute(O),h(`已恢复「${O}」正常提醒`),r("notice",u,h))})}),u.querySelector(".lv-cfg-clear-all-mute-btn")?.addEventListener("click",()=>{F.forEach(J=>N.clearCategoryMute(J.category)),h("已清空全部免打扰设置"),r("notice",u,h)}),u.querySelector(".lv-cfg-mark-all-read-btn")?.addEventListener("click",()=>{N.markAllRead(),h("已全部标为已读"),r("notice",u,h),Be()}),u.querySelector(".lv-cfg-clear-history-btn")?.addEventListener("click",()=>{N.clearHistory(),h("已清空通知历史记录"),r("notice",u,h),Be()})}},{id:"automation",title:"自动化联动",icon:"🔄",render:(u,h)=>{let E=zt.getRules();u.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);">
                        🔄 <strong>跨插件智能自动化规则 (IFTTT)</strong>：罗盘统一纳管各插件注册的跨插件联动事件。
                    </div>
                    <div style="display:flex;flex-direction:column;gap:8px;">
                        ${E.length===0?`
                            <div style="padding:20px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));font-size:12px;color:var(--lv-lp-text-sub);text-align:center;">
                                暂无活跃的跨插件自动化规则。<br><span style="font-size:11px;opacity:0.8;">打卡、闪卡、拾遗等插件在启动并开启对应联动时，规则将在此自动聚合管控。</span>
                            </div>
                        `:E.map(z=>`
                            <label style="padding:9px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;">
                                <div style="display:flex;flex-direction:column;gap:2px;min-width:0;">
                                    <strong style="font-size:13px;color:var(--lv-lp-text);">${M(z.name)}</strong>
                                    <span style="font-size:11px;color:var(--lv-lp-text-sub);">${M(z.desc||`${z.triggerSource} ➔ ${z.actionPlugin}`)}</span>
                                </div>
                                <input type="checkbox" class="lv-cfg-rule-toggle" data-rule-id="${M(z.id)}" ${z.enabled?"checked":""} style="cursor:pointer;flex-shrink:0;width:18px;height:18px;" />
                            </label>
                        `).join("")}
                    </div>
                `,u.querySelectorAll(".lv-cfg-rule-toggle").forEach(z=>{z.addEventListener("change",()=>{let F=z.getAttribute("data-rule-id");F&&(zt.toggleRule(F,!!z.checked),h(z.checked?"✓ 规则已启用":"✓ 规则已停用"))})})}}],w=[...x,...na],S=w.find(u=>u.id===e)||w[0];S&&(e=S.id);let T=t.querySelector(".lv-cfg-sidebar"),H=t.querySelector(".lv-cfg-panel"),_=()=>{T&&(T.innerHTML=w.map(u=>`
            <button type="button" class="lv-cfg-tab-btn ${u.id===e?"active":""}" data-cfg-tab="${u.id}">
                <span>${u.icon}</span>
                <span>${M(u.title)}</span>
                ${u.badge?`<span style="font-size:10px;padding:1px 5px;border-radius:10px;background:rgba(37,99,235,0.1);color:#2563eb;margin-left:auto;">${M(u.badge)}</span>`:""}
            </button>
        `).join(""),T.querySelectorAll(".lv-cfg-tab-btn").forEach(u=>{u.addEventListener("click",()=>{let h=u.getAttribute("data-cfg-tab");h&&h!==e&&(pe(6),e=h,_(),R())})}))},R=()=>{if(!H)return;H.innerHTML="";let u=w.find(h=>h.id===e)||w[0];u&&u.render(H,s)};_(),R()}function Tn(){if(typeof m>"u")return;try{ze?.pop?.("lv-sponsor-modal")}catch{}let n=m.getElementById("lv-sponsor-modal-mask");if(n)try{n.remove()}catch{}let t=`${q.resolveLvAssetBase?q.resolveLvAssetBase():"./"}lv-sponsor-card.png`,l=m.createElement("div");l.id="lv-sponsor-modal-mask",l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-label","为小飞驴投喂 Token 算力"),l.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.58);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;animation:lvNoticeFadeIn 0.16s ease-out both;";let i=m.createElement("div");i.style.cssText="position:relative;background:var(--lv-lp-card-bg,#ffffff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));border-radius:18px;box-shadow:0 20px 48px -12px rgba(15,23,42,0.28);max-width:min(92vw,680px);max-height:min(92vh,840px);overflow-y:auto;padding:20px 22px;display:flex;flex-direction:column;align-items:center;gap:14px;box-sizing:border-box;",i.innerHTML=`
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
            <img class="lv-sponsor-img" src="${M(t)}" alt="小飞驴生态投喂 Token 赞助码" style="width:100%;max-width:620px;height:auto;display:block;border-radius:12px;" />
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;padding-top:2px;flex-wrap:wrap;gap:8px;">
            <span style="font-size:11px;color:var(--lv-lp-text-sub,#94a3b8);">📱 打开微信 / 支付宝 [扫一扫] 直接投喂 · 点击空白处或 Esc 键关闭</span>
            <button type="button" class="lv-pop-sub-btn lv-sponsor-done-btn" style="padding:5px 16px;font-size:12px;font-weight:600;border-radius:8px;background:var(--lv-lp-panel-bg,#f1f5f9);color:var(--lv-lp-text,#0f172a);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));cursor:pointer;">✕ 关闭</button>
        </div>
    `;let a=i.querySelector(".lv-sponsor-img"),s=i.querySelector(".lv-sponsor-img-box");a&&s&&a.addEventListener("error",()=>{s.innerHTML=`<div style="padding:20px;text-align:center;font-size:13px;line-height:1.7;color:var(--lv-lp-text,#0f172a);">感谢支持小飞驴生态！暂未加载赞助二维码，欢迎加入官方交流反馈群 <strong>${M(je)}</strong> 或联系邮箱 <strong>${M(Ct)}</strong>。</div>`}),l.appendChild(i),m.body.appendChild(l);let r=null,o=!1,v=L=>{if(!(L.isComposing||L.keyCode===229)&&L.key==="Escape"){if(L.defaultPrevented)return;let x=ze?.top?.();if(x&&x.id!=="lv-sponsor-modal")return;L.preventDefault?.(),L.stopPropagation?.(),L.stopImmediatePropagation?.(),d()}},d=()=>{try{r?.()}catch{}r=null;try{ze?.pop?.("lv-sponsor-modal")}catch{}if(o){o=!1;try{m.removeEventListener("keydown",v,!0)}catch{}}try{l.remove()}catch{}};typeof ze?.push=="function"?r=ze.push({id:"lv-sponsor-modal",type:"dialog",layer:"modal",dismiss:()=>(d(),!0)}):(o=!0,m.addEventListener("keydown",v,!0)),l.addEventListener("click",L=>{L.target===l&&d()}),i.querySelector(".lv-sponsor-close-btn")?.addEventListener("click",d),i.querySelector(".lv-sponsor-done-btn")?.addEventListener("click",d)}function ko(){try{let n=typeof globalThis<"u"?globalThis:null,e=typeof y<"u"?y:null,t=typeof n?.require=="function"?n.require:typeof e?.require=="function"?e.require:null;if(typeof t=="function")try{let i=t("siyuan");if(i)return i}catch{}let l=yt("siyuan");if(l)return l;if(n?.siyuan)return n.siyuan;if(e?.siyuan)return e.siyuan}catch{}return null}async function qa(n){if(!n||!n.notebookId)return!1;try{let t=ko()?.openDocTreeMenu;if(typeof t=="function")return!!await t({items:[{notebookId:n.notebookId,id:n.docId}],position:n.position})}catch(e){console.warn("[lvKit] showDocTreeNativeMenu 调用失败:",e)}return!1}async function Sa(n){try{let t=ko()?.openAssetPicker;if(typeof t=="function"){let l=await t(n||{});return l&&typeof l.path=="string"?{path:l.path}:null}}catch(e){console.warn("[lvKit] openNativeAssetPicker 调用失败:",e)}return null}function In(){let n=je;try{let i=(typeof _e<"u"?_e:null)||(typeof y<"u"?y.navigator:null);i&&i.clipboard&&typeof i.clipboard.writeText=="function"&&i.clipboard.writeText(n).catch(()=>{})}catch{}let e="tencent://groupwpa/?subcmd=all&param=7B2267726F757055696E223A3837313730373733352C2274696D655374616D70223A313533353435333830307D",t=`https://qm.qq.com/cgi-bin/qm/qr?k=1&jump_from=webapi&authKey=1&group_code=${n}`,l=!1;try{let i=yt("electron");if(!i&&typeof y<"u"&&y.require)try{i=y.require("electron")}catch{}let a=i?.shell||(y?.require?y.require("electron")?.shell:null);a&&typeof a.openExternal=="function"&&(a.openExternal(e).catch(()=>{a.openExternal(t).catch(()=>{})}),l=!0)}catch{}if(!l&&typeof y<"u")try{let i=m.createElement("iframe");i.style.display="none",i.src=e,m.body.appendChild(i),Ee(()=>{try{i.remove()}catch{}},2e3)}catch{try{y.open(e,"_blank")}catch{}}N.capsule({source:"小驴罗盘",message:`✓ 已复制 QQ 群号 ${n}，正在呼起 QQ 客户端申请加群…`,duration:3500,level:"success",archive:!1})}let vt="",Tt=0,Wt=[],Lo=0;async function Ye(n=!1,e){let t=Y.now();if(!n&&!e&&Wt.length>0&&t-Lo<3e4)return Wt;let l=e??be;try{let a=(await l("/api/notebook/lsNotebooks",{}))?.data?.notebooks;if(Array.isArray(a)&&a.length>0){let s=a.filter(r=>r&&r.id&&!r.closed).map(r=>({id:String(r.id).trim(),name:String(r.name||r.id)}));return e||(Wt=s,Lo=t),s}}catch{}return e?[]:Wt}async function Mn(n){let e=Oe(),t=e.lifeLogNotebookId?.trim()||e.diaryNotebookId?.trim()||e.quickNoteNotebookId?.trim();if(t)return t;let l=n??be,i=Y.now();try{if(typeof y<"u"){let a=y,s=a.siyuan?.storage?.["local-dailynoteid"]||a.siyuan?.config?.note?.dailyNote?.notebook||a.siyuan?.config?.general?.dailyNote?.notebook;if(s&&typeof s=="string"&&s.trim())return n||(vt=s.trim(),Tt=i),s.trim();let o=We()?.getItem("local-dailynoteid");if(o&&typeof o=="string"&&o.trim())return n||(vt=o.trim(),Tt=i),o.trim()}}catch{}if(!n&&vt&&i-Tt<6e4)return vt;try{let a=await l("/api/query/sql",{stmt:"SELECT box FROM blocks WHERE type='d' AND (ial LIKE '%custom-dailynote-%' OR hpath LIKE '%/daily note/%' OR hpath LIKE '%/日记/%') AND box != '' AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' AND content NOT LIKE '%(Conflicted%' AND hpath NOT LIKE '%(冲突%' AND hpath NOT LIKE '%conflict%' AND hpath NOT LIKE '%(Conflicted%' ORDER BY updated DESC LIMIT 1"});if(a.code===0&&Array.isArray(a.data)&&a.data[0]?.box){let s=String(a.data[0].box).trim(),o=(await Ye(!1,n)).find(v=>v.id===s&&!/管家|人脉|题库|闪卡|拾遗|生态|空间|exam|contacts|home|checkin|glean/i.test(v.name));if(o&&o.id)return n||(vt=o.id,Tt=i),o.id}}catch{}try{let a=await Ye(!1,n);if(a.length>0){let s=a.find(r=>/^(日记|Daily|Journal|我的笔记|默认)/i.test(r.name))||a.find(r=>/日记|daily\s*note|journal/i.test(r.name)&&!/管家|人脉|题库|闪卡|拾遗|生态|空间|exam|contacts|home|checkin|glean/i.test(r.name))||a.find(r=>!/管家|人脉|题库|闪卡|拾遗|生态|空间|exam|contacts|home|checkin|glean/i.test(r.name))||a[0];if(s&&s.id)return n||(vt=s.id,Tt=i),s.id}}catch{}return""}async function Ke(n){if(!n)return!1;let e=Fe();try{let t=y.siyuan,l=y.__LV_HOST_API__,i=l?.app||t?.app||y.siyuanApp;if(e){if(typeof l?.openMobileFileById=="function")return await l.openMobileFileById(i,n),!0;if(typeof t?.mobile?.tabs?.open=="function")return await t.mobile.tabs.open({id:n}),!0;if(typeof y.openMobileFileById=="function")return await y.openMobileFileById(i,n),!0;{let s=yt("siyuan");if(s&&typeof s.openMobileFileById=="function")return await s.openMobileFileById(i,n),!0}}else{if(typeof l?.openTab=="function")return await l.openTab({app:i,doc:{id:n}}),!0;if(typeof y.openTab=="function")return await y.openTab({app:i,doc:{id:n}}),!0;{let s=yt("siyuan");if(s&&typeof s.openTab=="function")return await s.openTab({app:i,doc:{id:n}}),!0}}let a=y.siyuanContacts;if(a&&typeof a.openPerson=="function"&&await a.openPerson(n))return!0;if(typeof m<"u"&&m.body&&typeof m.createElement=="function"){let s=m.createElement("a");return s.href=`siyuan://blocks/${n}`,s.style.display="none",m.body.appendChild(s),s.click(),s.remove(),!0}}catch(t){console.warn("[LvLaunchpad] openDocumentById failed:",t)}return!1}async function $a(n,e){if(!n)return!1;let t=Fe();try{let l=y.siyuan,i=y.__LV_HOST_API__,a=i?.app||l?.app||y.siyuanApp;if(!t){let s=i?.openTab||y.openTab;if(typeof s=="function")return await s({app:a,doc:{id:e||n,action:["cb-get-hl","cb-get-focus"]},blockId:n!==e?n:void 0}),!0}}catch{}return Ke(n)}async function Eo(){let n=q.getMuteSyncBag?.(),e=q.NOTICE_MUTE_FILE_PATH||"/data/storage/petal/xiaolv-suite/notice-mute.json";if(!n||typeof y>"u"||n.hasSyncedMuteFromDisk)return;let t=globalThis;if(!(typeof t.process<"u"&&(t.process.env?.NODE_ENV==="test"||t.process.env?.VITEST))){n.hasSyncedMuteFromDisk=!0;try{let l=null;if(typeof Ue=="function")try{let r=await Ue("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:e})});if(r.status===200){let o=await r.text();try{l=JSON.parse(o)}catch{}}}catch{}if(!l)try{let r=await be("/api/file/getFile",{path:e});if(r)if(r.code===0&&r.data){let o=typeof r.data=="string"?r.data:JSON.stringify(r.data);try{l=JSON.parse(o)}catch{}}else typeof r.code>"u"&&typeof r=="object"&&(l=r)}catch{}if(!l||typeof l!="object"||Array.isArray(l))return;let i=Y.now(),a=q.loadMuteUntilMap?.()||{},s=!1;for(let[r,o]of Object.entries(l))n.pendingDeletedMuteKeys.has(r)||typeof o=="number"&&Number.isFinite(o)&&o>i&&(!a[r]||o>a[r])&&(a[r]=o,s=!0);s&&q.saveMuteUntilMap?.(a,!1)}catch{n.hasSyncedMuteFromDisk=!1}}}function qo(n){let e=q.getMuteSyncBag?.(),t=q.NOTICE_MUTE_FILE_PATH||"/data/storage/petal/xiaolv-suite/notice-mute.json";if(!e||typeof y>"u")return;let l=globalThis;typeof l.process<"u"&&(l.process.env?.NODE_ENV==="test"||l.process.env?.VITEST)||(e.diskMuteSyncTimer&&Ce(e.diskMuteSyncTimer),e.diskMuteSyncTimer=Ee(async()=>{if(e.diskMuteSyncTimer=null,e.isDiskMuteSyncInFlight){e.pendingResyncMap={...n};return}e.isDiskMuteSyncInFlight=!0;let i=new Set(e.pendingDeletedMuteKeys);try{let a={};if(typeof Ue=="function")try{let v=await Ue("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:t})});if(v.status===200){let d=await v.text();try{let L=JSON.parse(d);L&&typeof L=="object"&&!Array.isArray(L)&&(a=L)}catch{}}}catch{}let s=Y.now(),r={};for(let[v,d]of Object.entries(a))e.pendingDeletedMuteKeys.has(v)||typeof d=="number"&&Number.isFinite(d)&&d>s&&(r[v]=d);for(let[v,d]of Object.entries(n))typeof d=="number"&&Number.isFinite(d)&&d>s&&(r[v]=Math.max(r[v]??0,d));let o=JSON.stringify(r,null,2);if(typeof FormData<"u"&&typeof Blob<"u"&&typeof Ue=="function"){let v=new FormData;v.append("path",t),v.append("file",new Blob([o],{type:"application/json"}),"notice-mute.json"),await Ue("/api/file/putFile",{method:"POST",body:v});for(let d of i)e.pendingDeletedMuteKeys.delete(d)}}catch{}finally{if(e.isDiskMuteSyncInFlight=!1,e.pendingResyncMap){let a=e.pendingResyncMap;e.pendingResyncMap=null,qo(a)}}},400))}function Ta(n){if(typeof y>"u"||typeof m>"u"||!m.body||typeof Nn>"u")return()=>{};let e=y,t=e.__LV_MODAL_HARMONIZER__||(e.__LV_MODAL_HARMONIZER__={obs:null,refCount:0,sweepStopped:!1,sweepTimer:null,processedEls:null,recentSigs:null,hiddenEls:new Map});t.refCount++;let l="#lv-notice-host, #lv-launchpad-sheet-mask, #lv-launchpad-mobile-ball, #lv-launchpad-mobile-entry, #lvLaunchpadDesktopEntry, #lv-desktop-launchpad-popover";t.processedEls||(t.processedEls=new WeakSet),t.recentSigs||(t.recentSigs=new Map),t.hiddenEls||(t.hiddenEls=new Map);let i=t.processedEls,a=t.recentSigs,s=t.hiddenEls,r=w=>{try{return!!w.closest?.(l)}catch{return!1}},o=w=>{try{let S=typeof m<"u"?m.activeElement:null;if(S&&Vt(w,S)||typeof w.querySelector=="function"&&w.querySelector("textarea, input[type=text], input[type=search], [contenteditable=true], .protyle-wysiwyg")||typeof w.matches=="function"&&w.matches(":hover"))return!0}catch{}return!1},v=()=>{if(t.sweepStopped=!0,t.sweepTimer!==null){try{Ce(t.sweepTimer)}catch{}t.sweepTimer=null}for(let[w,S]of s.entries())try{w.classList?.remove?.("lv-ext-modal-hidden"),w.style&&(S.display?w.style.display=S.display:(w.style.removeProperty?.("display"),w.style.display==="none"&&(w.style.display="")),S.pointerEvents?w.style.pointerEvents=S.pointerEvents:(w.style.removeProperty?.("pointer-events"),w.style.pointerEvents==="none"&&(w.style.pointerEvents="")))}catch{}s.clear(),t.processedEls=new WeakSet};t.restoreHidden=v;let d=w=>{if(ot().externalModalHarmonizer!==!1)try{t.processedEls?.add(w);let S=(w.textContent||"").replace(/\s+/g," ").trim();if(S&&!S.includes("小驴全家桶")&&!S.includes("小驴罗盘")){let _=S.replace(/\d+\s*个提醒/g," ").replace(/稍后处理/g," ").replace(/\s+/g," ").trim()||S,R=_.length>70?_.slice(0,70)+"…":_,u=R.slice(0,40),h=Y.now();try{for(let[E,z]of a)h-z>6e4&&a.delete(E)}catch{}a.has(u)||(a.set(u,h),n.post({id:`sy_ext_${Y.now()}_${Math.random().toString(36).slice(2,6)}`,mode:"card",source:"日程与任务",category:"external-reminder",title:"日程提醒已由罗盘统一收拢",message:R,level:"info",createdAt:Y.now(),repeatCount:1,read:!1,actions:[{label:"查看罗盘",primary:!0,onClick:()=>$e().open(),dismissAfterClick:!0}]}))}let T=w.querySelector('.tm-calendar-reminder-close, [data-tm-semantic-action="close"], [data-tm-penalty-action="close"], .tm-semantic-date-confirm-close');T&&typeof T.click=="function"?Ee(()=>{try{T.click()}catch{}},60):(s.has(w)||s.set(w,{display:w.style?.display||"",pointerEvents:w.style?.pointerEvents||""}),w.classList?.add?.("lv-ext-modal-hidden"),w.style?.setProperty?.("display","none","important"),w.style?.setProperty?.("pointer-events","none","important"))}catch{}},L=()=>{try{if(ot().externalModalHarmonizer===!1||typeof m>"u"||m.hidden)return;let w=m.body;if(!w||typeof w.querySelectorAll!="function"||!(typeof w.querySelector=="function"?!!w.querySelector(".b3-dialog--open, .tm-remind-modal, .tm-semantic-date-confirm-modal, .tm-calendar-reminder-toast, .tm-prompt-modal, [data-tm-semantic-summary]"):!0))return;w.querySelectorAll(".tm-remind-modal, .tm-semantic-date-confirm-modal, .tm-calendar-reminder-toast, .tm-prompt-modal, [data-tm-semantic-summary]").forEach(u=>{if(!(t.processedEls?.has(u)||r(u)||o(u))){if(u.classList?.contains?.("tm-prompt-modal")){let h=u.textContent||"";if(!(h.includes("个提醒")&&h.includes("稍后处理")))return}d(u)}});let H=u=>u.includes("tm-")||u.includes("task-horizon")||/remind|notif|alert|popup|dialog|modal/i.test(u),_=[],R=w.children;for(let u=0;u<R.length;u++){let h=R[u];if(!h||h.nodeType!==1)continue;let E=`${h.className||""} ${h.id||""}`;if(!H(E))continue;_.push(h);let z=h.children;for(let F=0;F<z.length;F++){let ae=z[F];if(!ae||ae.nodeType!==1)continue;let le=`${ae.className||""} ${ae.id||""}`;H(le)&&_.push(ae)}}for(let u of _){if(t.processedEls?.has(u)||r(u)||o(u))continue;let h=u.textContent||"";h.includes("个提醒")&&h.includes("稍后处理")&&(h.includes("小驴全家桶")||h.includes("小驴罗盘")||h.includes("小驴通知中心")||d(u))}}catch{}},x=w=>{if(!(t.sweepStopped||ot().externalModalHarmonizer===!1))try{t.sweepTimer=Ee(()=>{t.sweepTimer=null,!(t.sweepStopped||ot().externalModalHarmonizer===!1)&&((typeof m>"u"||!m.hidden)&&L(),x(1e4))},w)}catch{}};if(t.resume=()=>{ot().externalModalHarmonizer!==!1&&(t.sweepStopped=!1,x(200))},!t.obs){ot().externalModalHarmonizer!==!1&&x(1200),t.obs=new Nn(w=>{if(ot().externalModalHarmonizer!==!1&&!(typeof m<"u"&&m.hidden))for(let S of w)S.addedNodes?.forEach?.(T=>{let H=T;if(!H||typeof H.querySelector!="function"||t.processedEls?.has(H)||r(H)||o(H))return;let _=`${H.className||""} ${H.id||""}`;if(!(H.classList?.contains?.("b3-dialog--open")||H.classList?.contains?.("tm-remind-modal")||H.classList?.contains?.("tm-semantic-date-confirm-modal")||_.includes("tm-")||_.includes("task-horizon")||/remind|notif|alert|popup|dialog|modal/i.test(_)))return;let u=H.textContent||"";if(u.includes("小驴全家桶")||u.includes("小驴罗盘")||u.includes("小驴通知中心"))return;(H.querySelector?.(".tm-semantic-date-confirm-box, [data-tm-semantic-summary]")||H.classList?.contains?.("tm-remind-modal")||H.classList?.contains?.("tm-semantic-date-confirm-modal")||u.includes("个提醒")&&u.includes("稍后处理"))&&d(H)})});try{t.obs.observe(m.body,{childList:!0,subtree:!1})}catch{}}return()=>{if(t.refCount--,t.refCount<=0&&t.obs){try{t.obs.disconnect()}catch{}t.obs=null,v(),delete e.__LV_MODAL_HARMONIZER__}}}return{version:No,ensureDesktopStyles:Xn,openJoinQqGroup:In,showDocTreeNativeMenu:qa,openNativeAssetPicker:Sa,listOpenNotebooks:Ye,resolveDailyNotebookId:Mn,openDocumentById:Ke,openBlockById:$a,wireExternalModalHarmonizer:Ta,syncMuteUntilFromDisk:Eo,scheduleSaveMuteUntilToDisk:qo,buildInboxDrawerHtml:vo,buildLaunchpadPopoverHtml:gn,openDesktopLaunchpadPopover:xa,openDesktopLaunchpadPopoverImpl:go,openMobileSheet:yo,openMobileSheetImpl:mo,openPluginBazaarSettings:xo,openTaskManager:jt,openNewTask:Ft,reloadUI:hn,randomWalk:St,compressAndPutImageFile:wo,openEcosystemRestoreDialog:qn,lvConfirm:La,lvPrompt:Ea,openClipPreviewModal:Sn,pasteToDailyNote:Ut,mountQuickModal:dt,openQuickNoteDialog:Ve,openLifeLogDialog:$t,openQuickWorkspaceConfig:$n,openSponsorModal:Tn,openDiaryBottom:Ge,writeTodayActivityReview:pn,buildDiagnosticReport:sa,findTodayDailyNoteDocIdByFileTree:co,findTodayDailyNoteProbe:lt,findTodayDailyNoteDocId:va,findOrCreateTodayDailyNoteDocId:fn,ensureXiaolvDiaryZone:bn,appendMarkdownToDailyNote:et,appendXiaolvLifeLogToDailyNote:ga,queryXiaolvLifeLogs:ya,exportBackupFull:ma,restoreBackupFull:ha}}var Do={protocol:210,init:Ho};try{if(typeof window<"u"){let q=window;q.__LV_KIT_CHUNKS__||(q.__LV_KIT_CHUNKS__={}),q.__LV_KIT_CHUNKS__["lv-kit-compass"]=Do}}catch{}var za=Do;return Da(Pa);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-compass"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
