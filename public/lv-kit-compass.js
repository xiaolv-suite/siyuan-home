/* lv-kit-compass v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var Rn=Object.defineProperty;var Ya=Object.getOwnPropertyDescriptor;var Qa=Object.getOwnPropertyNames;var Za=Object.prototype.hasOwnProperty;var Ga=(q,f)=>{for(var g in f)Rn(q,g,{get:f[g],enumerable:!0})},Xa=(q,f,g,Me)=>{if(f&&typeof f=="object"||typeof f=="function")for(let Y of Qa(f))!Za.call(q,Y)&&Y!==g&&Rn(q,Y,{get:()=>f[Y],enumerable:!(Me=Ya(f,Y))||Me.enumerable});return q};var Ja=q=>Xa(Rn({},"__esModule",{value:!0}),q);var nr={};Ga(nr,{createCompassChunk:()=>Vo,default:()=>tr});var er=`/* ===== 移动端统一弹射坞（Bottom Sheet · Modern Tactile Glass 2.0）===== */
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
}`;function Vo(q){let f=q.window,g=q.document,Me=q.localStorage,Y=q.Date||globalThis.Date,or=q.location,Be=q.navigator,Ve=q.fetch,ke=q.setTimeout,Ae=q.clearTimeout,ar=q.setInterval,rr=q.clearInterval,lr=q.requestAnimationFrame,ir=q.cancelAnimationFrame,sr=q.CustomEvent,He=q.Event,jn=q.MutationObserver||(typeof globalThis.MutationObserver=="function"?globalThis.MutationObserver:void 0),Qo=q.PROTOCOL_VERSION??210,en=q.safeNodeContains||((t,e)=>{if(!t||!e||typeof t!="object"||typeof e!="object")return!1;let n=t;if(typeof n.contains!="function")return!1;try{if(typeof Node=="function"){let o=t instanceof Node,l=e instanceof Node;if(o&&!l||!l&&typeof e.nodeType!="number")return!1}else if(typeof e.nodeType!="number")return!1;return!!n.contains(e)}catch{return!1}}),et=q.getTodayKey,Ce=q.getSafeLocalStorage,M=q.escapeHtml,Ne=q.lvSurfaceStack,cr=q.withDocLock,tn=q.getNotifyFocusUntil,rt=q.isNotifyFocusActive,nn=q.setNotifyFocusUntil,on=q.clearNotifyFocus,D=q.lvNotify,Fn=q.persistSecretToSiyuanSlot,Zo=q.getAiHub,ct=q.getActivityHub,bt=q.lvActivity,an=q.lvBackup,Ke=q.LV_FEEDBACK_QQ_GROUP,Dt=q.LV_FEEDBACK_EMAIL,Nt=q.sanitizeLvUserError||((t,e="未知原因")=>String(t?.msg||t?.message||e)),yt=()=>{try{q.openConflictResolverDialog?.()}catch{}},zt=q.lvEcosystem,dr=q.getReconciliationWhitelist,pr=q.saveReconciliationWhitelist,ur=q.addReconciliationWhitelist,fr=q.removeReconciliationWhitelist,vr=q.isReconciliationWhitelisted,gr=q.formatSyTimestamp,br=q.formatBlockType,yr=q.isBenignHomonymTitle,Go=()=>q.getLvAiJudge(),mr=new Proxy({},{get(t,e){let n=Go(),o=n?.[e];return typeof o=="function"?o.bind(n):o}}),Kn=q.getLaunchpadStates,Un=q.restoreAllHiddenPlugins,Se=q.getLaunchpadHub,hr=q.MOBILE_ENTRY_ID,Xo=q.DESKTOP_ENTRY_ID,Ye=q.MOBILE_SHEET_ID,Re=q.isMobileFrontend,de=q.hapticFeedback,dt=q.getMobileEntryMode,rn=q.setMobileEntryMode,ze=q.refreshEntryBadgeDot,Ue=q.getLaunchpadRuntimeBag,tt=q.syncTopBarConvergence,Wn=q.DESKTOP_POPOVER_ID,Vn=q.iconIdCandidates||(t=>t?[t]:[]),Jo=q.bedlineDue||(()=>!1),ea=q.isDesktopPopoverOpen,Pt=q.syncEntryOpenState;function Yn(){let t=Ue();if(t.lvPopoverPressDepth=0,t.lvPopoverDeferredSwap=null,t.lvPopoverPressCleanups.length>0){let e=t.lvPopoverPressCleanups.splice(0,t.lvPopoverPressCleanups.length);for(let n of e)try{n()}catch{}}}function Qn(t){let e=Ue();if(e.lvPopoverPressDepth>0){e.lvPopoverDeferredSwap=t;return}t()}let Zn="lv_launchpad_view_mode",Gn="lv_launchpad_action_limit";function ta(){let t=Ce();if(!t)return"grid";try{return t.getItem(Zn)==="list"?"list":"grid"}catch{return"grid"}}function na(t){let e=Ce();if(e)try{e.setItem(Zn,t)}catch{}}function oa(){let t=Ce();if(!t)return 3;try{return t.getItem(Gn)==="all"?"all":3}catch{return 3}}function aa(t){let e=Ce();if(e)try{e.setItem(Gn,String(t))}catch{}}function be(t=!1){if(typeof g>"u")return;try{Ne.pop("lv-desktop-launchpad-popover")}catch{}Yn(),Pt(!1);try{ze()}catch{}let e=g.getElementById(Wn);if(!e)return;let n=Ue();if(n.desktopPopoverOutsideBindTimer!==null){try{typeof f<"u"?f.clearTimeout(n.desktopPopoverOutsideBindTimer):Ae(n.desktopPopoverOutsideBindTimer)}catch{}n.desktopPopoverOutsideBindTimer=null}if(n.desktopPopoverKeyDownHandler&&typeof f<"u"&&(f.removeEventListener("keydown",n.desktopPopoverKeyDownHandler,!0),n.desktopPopoverKeyDownHandler=null),n.desktopPopoverOutsideClickHandler&&typeof f<"u"&&(f.removeEventListener("mousedown",n.desktopPopoverOutsideClickHandler,!0),n.desktopPopoverOutsideClickHandler=null),n.desktopPopoverResizeHandler&&typeof f<"u"&&(f.removeEventListener("resize",n.desktopPopoverResizeHandler),n.desktopPopoverResizeHandler=null),t){try{e.remove()}catch{}try{typeof f<"u"&&f.__LV_SYNC_NOTICE_AVOIDANCE__?.()}catch{}return}e.classList&&typeof e.classList.add=="function"&&e.classList.add("lv-popover-closing");try{typeof f<"u"&&f.__LV_SYNC_NOTICE_AVOIDANCE__?.()}catch{}ke(()=>{try{e.remove()}catch{}try{typeof f<"u"&&f.__LV_SYNC_NOTICE_AVOIDANCE__?.()}catch{}},150)}let ra=(...t)=>q.getAiHubUi?.()?.buildAiWaterfallFlowchartHtml?.(...t)??"",la=(...t)=>q.getAiHubUi?.()?.buildAiTierCardsHtml?.(...t)??"",Xn=q.recomputeBallSuppression,xr=q.wireMobileSuppression;function ia(){let t=Ue();if(!(t.sheetHistoryArmed||typeof f>"u"))try{let e=f.history;if(!e||typeof e.pushState!="function")return;e.pushState({lvSheet:!0},""),t.sheetHistoryArmed=!0,t.sheetPopHandler=()=>{t.sheetHistoryArmed=!1,t.sheetPopHandler=void 0,fe()},typeof f.addEventListener=="function"&&f.addEventListener("popstate",t.sheetPopHandler)}catch{}}function sa(){let t=Ue();if(!!t.sheetPopHandler&&typeof f<"u"&&typeof f.removeEventListener=="function"&&t.sheetPopHandler)try{f.removeEventListener("popstate",t.sheetPopHandler)}catch{}if(t.sheetPopHandler=void 0,t.sheetHistoryArmed&&typeof f<"u"){t.sheetHistoryArmed=!1;try{let n=f.history;n?.state?.lvSheet&&typeof n.back=="function"&&n.back()}catch{}}}function fe(t=!1){if(typeof g>"u")return;let e=Ue();if(Pt(!1),e.sheetViewportCleanup){try{e.sheetViewportCleanup()}catch{}e.sheetViewportCleanup=void 0}sa();let n=g.getElementById(Ye);if(!n||!t&&n.classList.contains("lv-sheet-closing"))return;try{Ne.pop("lv-launchpad-mobile-sheet")}catch{}ze(),Xn();let o=typeof globalThis.matchMedia=="function"&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;if(t||o){if(e.sheetCloseTimer!==void 0){try{f.clearTimeout(e.sheetCloseTimer)}catch{}e.sheetCloseTimer=void 0}try{n.remove()}catch{}return}if(n.classList.add("lv-sheet-closing"),e.sheetCloseTimer!==void 0)try{f.clearTimeout(e.sheetCloseTimer)}catch{}e.sheetCloseTimer=f.setTimeout(()=>{if(e.sheetCloseTimer=void 0,g.getElementById(Ye)===n)try{n.remove()}catch{}},190)}let Jn="lv_launchpad_recent_tiles",ca=6,eo="lv_launchpad_search_history",da=6;function ln(){let t=Ce();if(!t)return[];try{let e=JSON.parse(t.getItem(eo)??"[]");return Array.isArray(e)?e.filter(n=>typeof n=="string"&&n.trim()!==""):[]}catch{return[]}}function sn(t){let e=t.trim(),n=Ce();if(!(!n||!e))try{let o=[e,...ln().filter(l=>l!==e)].slice(0,da);n.setItem(eo,JSON.stringify(o))}catch{}}function cn(){let t=Ce();if(!t)return[];try{let e=t.getItem(Jn),n=e?JSON.parse(e):[];return Array.isArray(n)?n.filter(o=>typeof o=="string"):[]}catch{return[]}}function je(t){let e=Ce();if(!(!e||!t))try{let n=[t,...cn().filter(o=>o!==t)].slice(0,ca);e.setItem(Jn,JSON.stringify(n))}catch{}}function to(t){if(!t||typeof g>"u")return null;for(let e of Vn(t))try{if(g.getElementById(e))return`#${e}`}catch{}try{let e=l=>l.toLowerCase().replace(/[^a-z0-9]/g,""),n=new Set(Vn(t).map(e)),o=g.querySelectorAll("symbol[id]");for(let l of Array.from(o))if(n.has(e(l.id)))return`#${l.id}`}catch{}return null}function _t(){if(!(typeof g>"u"||!Re()))try{let t=[".b3-dialog__container.lc-checkin-dialog",".b3-dialog__container.lvct-mobile-dialog",".b3-dialog__container.glean-dialog--fullscreen",".lv-hub-mobile-dialog",".lv-review-mobile-dialog",".b3-dialog__container.lv-exam-dialog",".b3-dialog__container.sw-mobile-switcher-dialog",".b3-dialog__container.xlc-sheet"],e=new Set;g.querySelectorAll(t.join(", ")).forEach(n=>e.add(n)),g.querySelectorAll(".lv-mobile-host").forEach(n=>{let o=n.closest?.(".b3-dialog__container");o&&e.add(o)}),e.forEach(n=>{let o=n.querySelector(".b3-dialog__close")||n.closest(".b3-dialog--open")?.querySelector(".b3-dialog__close");o&&o.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0}))})}catch{}}let pa="lv_launchpad_bedline_reminder",no="lv_launchpad_bedline_last";function ua(){try{return(typeof Me<"u"?Me.getItem(pa):null)!=="off"}catch{return!0}}function fa(t=new Y){if(!ua()||!Jo(t)||rt()||t.getHours()<20)return!1;let e=bt.getDailyStats(),n=Number(e?.total??0);if(n<=0)return!1;let o=t.toDateString();try{if(typeof Me<"u"){if(Me.getItem(no)===o)return!1;Me.setItem(no,o)}}catch{}return D.card({source:"罗盘",title:"🌙 今日回顾",message:`今天共 ${n} 项生态活动，花一分钟写进日记吧——明天翻开就是完整的自己。`,level:"info",duration:0,category:"bedline",actions:[{label:"立即写入",primary:!0,onClick:async()=>{try{let l=bt.formatAsMarkdown();if(!l||!l.trim()){D.capsule({source:"罗盘",message:"今日暂无生态活动记录",duration:2500});return}try{await Be.clipboard.writeText(l),D.capsule({source:"罗盘",message:"已复制今日回顾，可直接粘贴进日记",duration:3e3})}catch{D.capsule({source:"罗盘",message:"今日回顾已就绪",duration:2500})}}catch{}}},{label:"明天再说"}]}),!0}let va=q.showMessage,dn=q.DEFAULT_LIFELOG_CATEGORIES||["生活","工作","运动","阅读","饮食","心情","学习","出行"],Fe=q.getQuickWorkspaceConfig,$e=q.saveQuickWorkspaceConfig,ge=q.lvKernelPost,wr=q.createSafeAbortController,kr=(...t)=>q.mountLvAiThinkingCard(...t),ga={生活:"🏡",工作:"💼",运动:"🏃",阅读:"📖",饮食:"🍜",心情:"🌤️",学习:"🎓",出行:"🚗",打卡:"⏱️",理财:"💰",健康:"❤️",人脉:"🤝",灵感:"💡"},ba=t=>ga[t]||"🏷️",mt=q.getCurrentOpenDocInfo,lt=q.getLvEcosystemToggles,Er=q.isXiaoLvHubNotebook,oo=q.getSharedDailyNoteFlightMap,ao=q.withDailyNoteLock,ro=q.getXiaolvDiaryZoneConfig,lo=q.setXiaolvDiaryZoneConfig,ya=q.escapeKitIalValue,io=q.buildXiaolvLifeLogAttrs,Bt=q.getDailyNoteBucket,so=q.invalidateTodayDailyNoteCache,Ot=q.escapeSql,Rt=t=>{if(!t)return{};if(typeof t=="object"&&!Array.isArray(t)){let o={};for(let[l,r]of Object.entries(t))r!=null&&(o[l]=String(r));return o}let e=String(t),n={};for(let o of e.matchAll(/([a-zA-Z0-9-]+)="([^"]*)"/g)){let l=o[1];l&&(n[l]=(o[2]??"").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&"))}return n},co=t=>{if(!t||typeof t!="object")return null;let e={...Rt(t.ial),...t.attrs||{}};if(t.dom){let A=t.dom.match(/<div[^>]*data-node-id="[^"]*"[^>]*>/i)?.[0]||t.dom;for(let P of A.matchAll(/(custom-[a-z][a-z0-9-]*)="([^"]*)"/g)){let B=P[1];!B||e[B]||(e[B]=(P[2]??"").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&"))}}if(t.markdown){let A=t.markdown.match(/\{:([^}]*)\}\s*$/);if(A&&A[1])for(let[P,B]of Object.entries(Rt(A[1])))e[P]||(e[P]=B)}let n="";if(typeof t.markdown=="string"&&t.markdown.trim()?n=t.markdown.replace(/\{:[^}]*\}\s*$/g,"").trim():typeof t.content=="string"&&t.content.trim()?n=t.content.trim():typeof t.dom=="string"&&t.dom.trim()&&(n=[...t.dom.matchAll(/<div[^>]*contenteditable="true"[^>]*>([\s\S]*?)<\/div>/gi)].map(P=>(P[1]??"").replace(/<[^>]+>/g,"")).join(`
`).replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/\u200b/g,"").trim()),n=n.replace(/^[-*+]\s+/,"").trim(),!n)return null;let o=e["custom-lv-lifelog"]==="1",l=!!e["custom-lifelog-type"],r=e["custom-lv-type"]==="event-log",s=n.match(/^(\d{2}:\d{2})\s+([^：:]+)[：:]\s*([\s\S]+)$/);if(!o&&!l&&!r&&!s)return null;let i=s?.[1]||"",a=s?.[2]?.trim()||e["custom-lifelog-type"]||e["custom-lv-action"]||"日常记录",u=s?.[3]?.trim()||n,p,E,h=u.match(/\s*\(\(([a-zA-Z0-9-]+)(?:\s+["']([^"']*)["'])?\)\)\s*$/);h&&(p=h[1],E=h[2]||void 0,u=u.slice(0,h.index).trim());let x=[],L=u.replace(/(?:^|\s)#([^\s#]+)/g,(A,P)=>{let B=P.replace(/#$/,"").trim();return B&&!x.includes(B)&&x.push(B),""}).replace(/\s+/g," ").trim(),T=e["custom-lv-date"]||e["custom-lv-biz-date"]||"";if(!T&&t.created){let A=String(t.created).replace(/\D/g,"");A.length>=8&&(T=`${A.slice(0,4)}-${A.slice(4,6)}-${A.slice(6,8)}`)}return{blockId:String(t.blockId||t.id||""),docId:t.root_id||t.rootID,time:i,date:T,type:e["custom-lifelog-type"]||a,body:L||u,tags:x,refDocId:p,refDocTitle:E,source:e["custom-lv-source"]||"legacy",module:e["custom-lv-module"]||"lifelog",eventId:e["custom-lv-event-id"],target:e["custom-lv-target"],amount:e["custom-lv-amount"],quantity:e["custom-lv-quantity"],odometer:e["custom-lv-odometer"],rawContent:n,attrs:e,isLegacy:!o}},ht=(t,e)=>{let n=!1;t.addEventListener("pointerdown",o=>{n=o.target!==t}),t.addEventListener("pointercancel",()=>{n=!1}),t.addEventListener("pointerup",()=>{ke(()=>{n=!1},0)}),t.addEventListener("click",o=>{let l=n;n=!1,!l&&o.target===t&&e(o)})},Qe=(t,e)=>{let n=Nt(e,"未知原因");console.warn(`[LvLaunchpad] ${t}:`,e);try{if(typeof D?.capsule=="function"){D.capsule({source:"小驴罗盘",message:`${t}：${n}`,level:"error",duration:2800});return}}catch{}try{va(`${t}：${n}`,2800,"error","小驴罗盘")}catch{}},ma=()=>{if(typeof g>"u"||q.isLaunchpadOnboardingDone?.())return;let t=Se().getItems();t.length<3||(q.markLaunchpadOnboardingDonePermanently?.(),D.card({source:"罗盘",category:"launchpad-onboarding",title:"👋 欢迎使用小驴罗盘",message:`已为你收敛 ${t.length} 个插件的入口：点磁贴直达主界面、长按磁贴展开快捷行动、顶部搜索穿透全家桶、🌙 一键专注静音。可在各插件设置中自定义。`,level:"info",duration:0,firstRun:!0,actions:[{label:"我知道了",primary:!0,onClick:()=>{q.markLaunchpadOnboardingDonePermanently?.()}}],onDismiss:()=>{q.markLaunchpadOnboardingDonePermanently?.()}}))},ha=t=>{typeof g>"u"||q.isLaunchpadOnboardingDone?.()||(q.markLaunchpadOnboardingDonePermanently?.(),D.card({source:"小驴罗盘",category:"launchpad-convergence",title:"🧭 顶栏已升级为小驴罗盘中枢",message:`已为您将 ${t} 个插件自动收敛至顶栏罗盘图标，告别顶栏拥挤。点击罗盘可直达所有插件与 LifeLog 随手记；若习惯老版独立图标，可一键恢复平铺顶栏！`,level:"info",duration:12e3,firstRun:!0,actions:[{label:"我知道了",primary:!0,onClick:()=>{q.markLaunchpadOnboardingDonePermanently?.()}},{label:"打开罗盘看看",onClick:()=>{q.markLaunchpadOnboardingDonePermanently?.(),Io()}},{label:"一键恢复平铺顶栏",onClick:()=>{q.markLaunchpadOnboardingDonePermanently?.();let e=Se();for(let n of e.getItems())e.setPluginState(n.id,"pinned");tt()}}],onDismiss:()=>{q.markLaunchpadOnboardingDonePermanently?.()}}))},xa=q.formatXiaolvLifeLogText,wa=q.formatXiaolvLifeLogMarkdown,po=q.lvOmnisearch,jt=q.lvAutomation,ka=q.customConfigSections,Lr=q.showDocTreeNativeMenu,Sr=q.sanitizeFileNameSegment,Pe=q.lvBlockAssistant,Tr=q.getDoubleClickActionId,qr=q.setDoubleClickActionId;function Ft(t){let e=s=>`<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true">${s}</svg>`,o=[{id:"checkin",pluginId:"siyuan-checkin",name:"习惯打卡",shortName:"打卡",color:"#10b981",iconSvg:e('<circle cx="12" cy="12" r="10" fill="none"/><path d="m9 12 2 2 4-4" fill="none"/>')},{id:"cards",pluginId:"siyuan-lv-cards",name:"卡片复习",shortName:"闪卡",color:"#f59e0b",iconSvg:e('<rect width="18" height="14" x="3" y="5" rx="2" fill="none"/><path d="M7 15h4M7 9h10" fill="none"/>')},{id:"home",pluginId:"siyuan-home",name:"生活到期",shortName:"管家",color:"#3b82f6",iconSvg:e('<rect width="18" height="18" x="3" y="4" rx="2" fill="none"/><line x1="16" x2="16" y1="2" y2="6" fill="none"/><line x1="8" x2="8" y1="2" y2="6" fill="none"/><line x1="3" x2="21" y1="10" y2="10" fill="none"/>')},{id:"glean",pluginId:"siyuan-glean",name:"稍后阅读",shortName:"拾遗",color:"#8b5cf6",iconSvg:e('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="none"/><path d="M6 6h10M6 10h10" fill="none"/>')}].map(s=>{let i=t.find(x=>x.id===s.pluginId);if(!i)return{...s,count:0,badgeText:"",label:"未开启",status:"uninstalled"};let a=String(i.badge??"").trim(),u=0,p,E="empty",h="暂无待办";if(s.id==="checkin"){let x=/(\d+)\s*\/\s*(\d+)/.exec(a);if(x)u=Number(x[1]),p=Number(x[2]),p>0&&u>=p?(E="done",h=`${u}/${p} 全部达成 ✓`):(E=u>0?"pending":"empty",h=`${u}/${p} 项打卡`);else{let L=/(\d+)/.exec(a);L?(u=Number(L[1]),a.includes("✓")||u===0?(E="done",h="今日全达成 ✓"):(E="pending",h=`${u} 项待完成`)):a.includes("✓")&&(E="done",h="今日全达成 ✓")}}else{let x={cards:"复习完成 ✓",home:"无临期事务 ✓",glean:"阅读已清空 ✓"},L={cards:"张待复习",home:"项临期待办",glean:"篇稍后读"},T=/(\d+)/.exec(a);T?(u=Number(T[1]),u===0||a.includes("✓")?(E="done",h=x[s.id]||"已完成 ✓"):(E="pending",h=`${u} ${L[s.id]||"项待办"}`)):a.includes("✓")&&(E="done",h=x[s.id]||"已完成 ✓")}return{...s,count:u,total:p,badgeText:a,label:h,status:E}}),l=o.filter(s=>s.status!=="uninstalled"),r=l.length>0&&l.every(s=>s.status==="done");return{date:et(),metrics:o,allDone:r}}let xt=q.safeRequire||(()=>null),Ea=q.queryActiveProtyle||(()=>null),pn=()=>{q.ensureStyles?.(),q.injectChunkStyles?.("lv-kit-compass",er)};if(pn(),typeof f<"u")try{_o()}catch{}function uo(){if(typeof g>"u"||!g.head||typeof g.createElement!="function")return;let t=`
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
}`,e=g.getElementById("lv-launchpad-desktop-styles");try{let n=e??g.createElement("style");if(e&&e.getAttribute?.("data-lv-ver")==="3.4")return;n.id="lv-launchpad-desktop-styles",n.setAttribute?.("data-lv-ver","3.4"),n.textContent=t+`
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
`,e||g.head.appendChild(n)}catch{}}let La='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><path d="M17.5 2.5 21.5 6.5 17.5 10.5 13.5 6.5Z" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none"/></svg>',fo={"siyuan-checkin":'<path d="M8 2v4" fill="none"/><path d="M16 2v4" fill="none"/><rect width="18" height="18" x="3" y="4" rx="2" fill="none"/><path d="M3 10h18" fill="none"/><path d="m9 16 2 2 4-4" fill="none"/>',checkin:'<path d="M8 2v4" fill="none"/><path d="M16 2v4" fill="none"/><rect width="18" height="18" x="3" y="4" rx="2" fill="none"/><path d="M3 10h18" fill="none"/><path d="m9 16 2 2 4-4" fill="none"/>',"siyuan-speed-switch":'<rect x="3" y="3" width="18" height="18" rx="2" fill="none"/><path d="M9 3v18" fill="none"/><path d="m15.5 8-3 4.5h3l-2.5 4.5" fill="none"/>',raikiri:'<rect x="3" y="3" width="18" height="18" rx="2" fill="none"/><path d="M9 3v18" fill="none"/><path d="m15.5 8-3 4.5h3l-2.5 4.5" fill="none"/>',"siyuan-home":'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" fill="none"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" fill="none"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none"/>',"siyuan-glean":'<path d="M12 7v14" fill="none"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" fill="none"/>',glean:'<path d="M12 7v14" fill="none"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" fill="none"/>',"siyuan-exam":'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="none"/><path d="m9 12 2 2 4-4" fill="none"/>',exam:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="none"/><path d="m9 12 2 2 4-4" fill="none"/>',"siyuan-lv-cards":'<rect x="6" y="6" width="14" height="16" rx="2.5" fill="none"/><path d="M4 18V5a2.5 2.5 0 0 1 2.5-2.5H17" fill="none"/><path d="m10 14 2.2 2.2 4.3-4.4" fill="none"/>',cards:'<rect x="6" y="6" width="14" height="16" rx="2.5" fill="none"/><path d="M4 18V5a2.5 2.5 0 0 1 2.5-2.5H17" fill="none"/><path d="m10 14 2.2 2.2 4.3-4.4" fill="none"/>',"siyuan-contacts":'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" fill="none"/><circle cx="9" cy="7" r="4" fill="none"/><path d="M22 21v-2a4 4 0 0 0-3-3.87" fill="none"/><path d="M16 3.13a4 4 0 0 1 0 7.75" fill="none"/>',contacts:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" fill="none"/><circle cx="9" cy="7" r="4" fill="none"/><path d="M22 21v-2a4 4 0 0 0-3-3.87" fill="none"/><path d="M16 3.13a4 4 0 0 1 0 7.75" fill="none"/>',"xiaolv-common":'<rect x="4" y="3" width="16" height="18" rx="2" fill="none"/><path d="m10 10-2 2 2 2" fill="none"/><path d="m14 10 2 2-2 2" fill="none"/><path d="M9 17h6" fill="none"/>',common:'<rect x="4" y="3" width="16" height="18" rx="2" fill="none"/><path d="m10 10-2 2 2 2" fill="none"/><path d="m14 10 2 2-2 2" fill="none"/><path d="M9 17h6" fill="none"/>',"siyuan-quickgate":'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" fill="none"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2s-.7 6.13-6.05 11a22 22 0 0 1-3.95 2z" fill="none"/>',quickgate:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" fill="none"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2s-.7 6.13-6.05 11a22 22 0 0 1-3.95 2z" fill="none"/>'},un={"siyuan-checkin":"#f59e0b",checkin:"#f59e0b","siyuan-speed-switch":"#38bdf8",raikiri:"#38bdf8","siyuan-home":"#10b981",home:"#10b981","siyuan-glean":"#a855f7",glean:"#a855f7","siyuan-exam":"#3b82f6",exam:"#3b82f6","siyuan-lv-cards":"#f43f5e",cards:"#f43f5e","siyuan-contacts":"#f97316",contacts:"#f97316","xiaolv-common":"#14b8a6",common:"#14b8a6","siyuan-quickgate":"#06b6d4",quickgate:"#06b6d4"};function Xe(t,e){return e&&/^#[0-9a-fA-F]{3,8}$/.test(e)?e:(!e||e.startsWith("var(--lv-brand"))&&un[t]?un[t]:"var(--b3-theme-primary)"}function Kt(t,e=16){let n=fo[t]||'<rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none"/>';return`<svg viewBox="0 0 24 24" width="${e}" height="${e}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:${e}px;height:${e}px;fill:none!important;stroke:currentColor!important;" aria-hidden="true">${n}</svg>`}function vo(t,e=16){let n=to(t.svgIcon);return n?`<svg viewBox="0 0 24 24" width="${e}" height="${e}" style="width:${e}px;height:${e}px;fill:none!important;stroke:currentColor!important;" aria-hidden="true"><use xlink:href="${n}" href="${n}"></use></svg>`:Kt(t.id,e)}async function wt(t){if(!t)return!1;try{if(typeof Be<"u"&&Be.clipboard&&typeof Be.clipboard.writeText=="function")return await Be.clipboard.writeText(t),!0}catch{}try{let e=xt("electron");if(e?.clipboard&&typeof e.clipboard.writeText=="function")return e.clipboard.writeText(t),!0}catch{}try{if(typeof g<"u"&&g.body){let e=g.createElement("textarea");e.value=t,e.style.position="fixed",e.style.opacity="0",g.body.appendChild(e),e.select();let n=g.execCommand("copy");return e.remove(),n}}catch{}return!1}function go(t){let e=new Y(t),n=new Y,o=e.toDateString()===n.toDateString(),l=String(e.getHours()).padStart(2,"0"),r=String(e.getMinutes()).padStart(2,"0");return o?`${l}:${r}`:`${e.getMonth()+1}/${e.getDate()} ${l}:${r}`}function Sa(t){let e=new Y(t),n=new Y,o=(r,s)=>r.getFullYear()===s.getFullYear()&&r.getMonth()===s.getMonth()&&r.getDate()===s.getDate();if(o(e,n))return"今天";let l=new Y(n.getTime()-864e5);return o(e,l)?"昨天":`${e.getMonth()+1}/${e.getDate()}`}let nt="lv_quick_note_draft",kt="lv_quick_note_draft_at",Ut="lv_quick_note_target_mode",ot="lv_lifelog_draft",Et="lv_lifelog_draft_at";function Lt(t){let e=Ce();if(!e)return[];try{let n=e.getItem(t),o=n?JSON.parse(n):[];return Array.isArray(o)?o.map(l=>{if(typeof l=="string")return{l};if(l&&typeof l=="object"&&typeof l.l=="string"){let r=l;return{l:r.l,b:typeof r.b=="string"?r.b:void 0,bs:Array.isArray(r.bs)?r.bs.filter(s=>typeof s=="string"):void 0}}return null}).filter(l=>l!==null):[]}catch{return[]}}function bo(t,e,n,o){let l=Ce(),r=[{l:e,b:n,bs:o&&o.length>0?o:void 0},...Lt(t)].slice(0,8);try{l?.setItem(t,JSON.stringify(r))}catch{}return r}function yo(t){let e=Ce(),n=Lt(t),o=n.shift()||null;try{e?.setItem(t,JSON.stringify(n))}catch{}return o}function fn(){return`lv_lifelog_today_${et()}`}function vn(){return`lv_quicknote_today_${et()}`}function Ta(){return Lt(fn())}function qa(t,e,n){return bo(fn(),t,e,n)}function mo(t,e){let n=t[0];if(!n)return'<div class="lv-qw-recent-strip" style="display:none;"></div>';let o="";if(e?.catCounts){let r=new Map;for(let s of t){let i=s.l.match(/^\d{2}:\d{2}\s+(.+?)：/);i&&i[1]&&r.set(i[1],(r.get(i[1])||0)+1)}r.size>0&&(o=` · <span class="lv-qw-cat-count">${[...r.entries()].sort((s,i)=>i[1]-s[1]).slice(0,3).map(([s,i])=>`${M(s)} ${i}`).join(" · ")}</span>`)}let l=n.b?'<button type="button" class="lv-qw-undo-btn" aria-label="撤销最近一条写入" title="从日记中删除刚写入的这条记录">↩ 撤销</button>':"";return`<div class="lv-qw-recent-strip" title="${M(t.map(r=>r.l).join(" | "))}"><span class="lv-qw-strip-text">🕒 今日已记 ${t.length} 条${o} · 最近: ${M(n.l)}</span>${l}</div>`}let gn=!1;async function ho(t,e,n){if(gn)return;let o=Lt(t)[0];if(!o)return;let l=Array.from(new Set([o.b,...o.bs||[]].filter(r=>!!r)));if(l.length===0){D.capsule({source:e,message:"该条记录缺少块定位，无法撤销",duration:2200,level:"warn",archive:!1});return}gn=!0;try{let r=0;for(let s of l)try{(await ge("/api/block/deleteBlock",{id:s})).code!==0&&(r+=1)}catch{r+=1}r===0?(yo(t),de(8),D.capsule({source:e,message:`↩ 已撤销：${o.l.slice(0,26)}`,duration:2400,level:"success",archive:!1})):(D.capsule({source:e,message:"撤销失败: 部分块可能已被手动删除",duration:2600,level:"warn",archive:!1}),yo(t)),n?.()}finally{gn=!1}}let bn=!1;async function yn(){if(q.getLvEcosystemToggles?.()?.activityLog&&!bn){bn=!0;try{if(bt.getTodayRecords().length===0){D.capsule({source:"罗盘",message:"今日暂无生态活动记录",duration:2400,archive:!1});return}let t=bt.formatAsMarkdown();if(!t||!t.trim()){D.capsule({source:"罗盘",message:"今日暂无生态活动记录",duration:2400,archive:!1});return}let e=!1,n="",o=et(),l="custom-lv-activity-review-date";try{let r=await ge("/api/query/sql",{stmt:`SELECT id, root_id FROM blocks WHERE ial LIKE '%${l}="${o}"%' ORDER BY updated DESC LIMIT 1`}),s=r.code===0&&Array.isArray(r.data)?r.data[0]:null;s?.id&&(await ge("/api/block/updateBlock",{id:String(s.id),dataType:"markdown",data:t})).code===0&&(e=!0,n=String(s.root_id||""))}catch{}if(!e){let r=await at(t,void 0,{attrs:{[l]:o}});r.ok&&(e=!0,n=r.docId||"",r.blockId&&await ge("/api/attr/setBlockAttrs",{id:r.blockId,attrs:{[l]:o}}).catch(()=>{}))}if(!e)try{let r=f.siyuanCheckin||f.LvHome;r&&typeof r.appendDailyNote=="function"&&(await r.appendDailyNote(t),e=!0)}catch{}if(e)D.capsule({source:"罗盘",message:"📝 已将今日全生态活动写入日记",duration:2800,level:"success",archive:!1,action:n?{label:"看日记",onClick:()=>{We(n)}}:{label:"看日记",onClick:()=>{Je()}}});else{let r=await wt(t);D.capsule({source:"罗盘",message:r?"已复制今日回顾 Markdown，可直接粘贴至日记":"今日回顾已就绪",duration:2800,archive:!1})}}finally{bn=!1}}}function xo(t){if(typeof t.onClick=="function"){try{t.onClick()}catch(e){console.warn("[LvLaunchpad] 穿透结果打开失败:",e);try{D.capsule({source:"穿透搜索",message:"结果打开异常，请重试",duration:2200,level:"warn",archive:!1})}catch{}}return}if(t.linkBlockId){We(t.linkBlockId);return}try{D.capsule({source:"穿透搜索",message:"该结果暂不支持直达",duration:2e3,archive:!1})}catch{}}let mn=!1;async function Je(){if(mn)return;mn=!0;let t=Fe();be(),fe();try{let e="";try{let s=t.diaryNotebookId?.trim()||"";e=await wn(s||void 0)||""}catch(s){console.warn("[LvLaunchpad] createDailyNote API error:",s)}let n=!!(e&&mt()?.id===e);if(e&&!n)await We(e);else if(!e)try{let s=new KeyboardEvent("keydown",{key:"5",code:"Digit5",altKey:!0,bubbles:!0});g.body.dispatchEvent(s),D.capsule({source:"日记",message:"未能直接定位日记文档，已尝试思源原生日记入口 (Alt+5)",duration:2400,level:"warn",archive:!1})}catch{}let o=!1,l=()=>{if(o||typeof g>"u")return!0;let i=(e?g.querySelector(`.layout__wnd--active .protyle:not(.fn__none) .protyle-wysiwyg[data-doc-id="${e}"]`)||g.querySelector(`.protyle:not(.fn__none) .protyle-wysiwyg[data-doc-id="${e}"]`):null)?.closest(".protyle")||Ea()||g.querySelector(".protyle:not(.fn__none) .protyle-content, #editor .protyle-content")?.closest(".protyle");if(!i)return!1;let a=i.querySelector(".protyle-scroll__down");a&&a.click();let u=i.querySelector(".protyle-content");u&&(u.scrollTop=u.scrollHeight);try{let p=i.querySelector(".protyle-wysiwyg"),E=p?.lastElementChild,h=E?Array.from(E.querySelectorAll('[contenteditable="true"]')):[],x=(h.length?h[h.length-1]:null)||(E?.getAttribute?.("contenteditable")==="true"?E:null)||E;if(x&&typeof x.focus=="function"){x.focus();let L=f.getSelection?.();if(L){let T=g.createRange();T.selectNodeContents(x),T.collapse(!1),L.removeAllRanges(),L.addRange(T)}o=!e||p?.getAttribute("data-doc-id")===e}}catch{}return o},r=n?[40,220]:[160,420,820,1300];for(let s of r)f.setTimeout(()=>{o||l()},s);D.capsule({source:"日记",message:"⬇️ 已直达今日日记底部",duration:2200,archive:!1,action:{label:"⚡ 记一笔",onClick:()=>Ze()}})}finally{mn=!1}}async function $a(){let t=zt.getDiagnostics(),e=i=>String(i).padStart(2,"0"),n=new Y,l=["🐴 小驴生态诊断报告","──────────────────────────────",`⏱ 生成时间：${`${n.getFullYear()}-${e(n.getMonth()+1)}-${e(n.getDate())} ${e(n.getHours())}:${e(n.getMinutes())}:${e(n.getSeconds())}`}`,`🧭 运行环境：${Re()?"移动端":"桌面端"}`];try{let i=typeof Be<"u"?String(Be.userAgent):"unknown";l.push(`🌐 UA：${i.length>140?`${i.slice(0,140)}…`:i}`)}catch{}let r="❌ 思源内核不可达（/api/system/version 探测失败，请确认思源已启动）";try{if(typeof Ve=="function"){let i=new AbortController,a=ke(()=>{try{i.abort()}catch{}},3e3),u=await Ve("/api/system/version",{method:"POST",body:"{}",signal:i.signal});Ae(a);let p=await u.json().catch(()=>null),E=p?.data,h=typeof E=="string"?E:String(E?.version??"");p&&p.code===0?r=`✅ 正常（内核 ${h||"未知版本"}）`:r=`⚠ 内核响应异常（code=${String(p?.code??"?")}）`}}catch{}l.push(`🔗 内核连通：${r}`),l.push(`🧩 协同宿主：${t.coordinatorHost}`),l.push(`🧩 已联结插件（${t.registeredPlugins.length}）：${t.registeredPlugins.join("、")||"无"}`),l.push(`📡 今日活动：${t.todayActivitiesCount} 项`),l.push(`🤖 AI 网关：${t.hasSharedAiConfig?`已配置（${t.sharedAiModel??"未知模型"}）`:"未配置"}`),l.push(`🩺 协议版本：lv-kit v${t.version}`);try{if(Me){let i=0,a=0;for(let u=0;u<Me.length;u++){let p=Me.key(u);p&&p.startsWith("lv_")&&(i+=(Me.getItem(p)||"").length,a+=1)}l.push(`💾 本地状态：${a} 个 lv_* 键，约 ${(i/1024).toFixed(1)} KB`)}}catch{}let s=zt.getRecentErrors();if(l.push("",`🩺 最近错误（${s.length} 条 / 环形上限 50）：`),s.length===0)l.push("  ✅ 无错误记录");else{let i=h=>{if(h?.originLayer==="xiaolv"||h?.originLayer==="siyuan"||h?.originLayer==="third-party")return h.originLayer;let x=`${h?.source||""} ${h?.message||""} ${h?.stack||""}`;return/plugin:(?!siyuan-(?:checkin|home|contacts|glean|lv-cards|exam|speed-switch)|xiaolv-common)[a-z0-9_-]+/i.test(x)||/sy-plugin-enhance|task-horizon/i.test(x)?"third-party":/思源原生|思源官方|思源异常|block not found|正在应用同步改动/i.test(x)&&!/小驴|lv-kit|lv-notice-kit|siyuan-(?:checkin|home|contacts|glean|lv-cards|exam|speed-switch)|xiaolv-common/i.test(x)?"siyuan":"xiaolv"},a=[],u=[],p=[];for(let h of[...s].reverse()){let x=i(h);x==="third-party"?p.push(h):x==="siyuan"?u.push(h):a.push(h)}let E=h=>{let x=new Y(h.ts),L=h?.isSyncTransient||/正在应用同步改动|处理或取消恢复结束后可继续编辑/i.test(String(h?.message||""))?" [同步瞬态]":"";l.push(`  - [${e(x.getMonth()+1)}-${e(x.getDate())} ${e(x.getHours())}:${e(x.getMinutes())}:${e(x.getSeconds())}] [${h.source}]${L}${h.count>1?` ×${h.count}`:""} ${h.message}`),h.stack&&l.push(`      ${String(h.stack).split(`
`).slice(0,2).join(`
      `)}`)};a.length>0&&(l.push(`  [🐴 小驴生态 · ${a.length} 条]`),a.slice(0,10).forEach(E)),u.length>0&&(l.push(`  [🧩 思源内核 · ${u.length} 条]`),u.slice(0,6).forEach(E)),p.length>0&&(l.push(`  [🔌 第三方插件 · ${p.length} 条]`),p.slice(0,5).forEach(E))}return l.push("──────────────────────────────"),l.push(`📮 反馈渠道：QQ 群 ${Ke} ｜ 邮箱 ${Dt}`),l.push("请将本报告整段一起发送给开发者，即可快速定位问题。"),l.join(`
`)}function hn(t){try{let e=Array.isArray(t)?t[0]?.doOperations?.[0]:t?.doOperations?.[0];if(e&&typeof e=="object")return{blockId:typeof e.id=="string"?e.id:void 0,docId:typeof e.rootID=="string"?e.rootID:typeof e.parentID=="string"?e.parentID:void 0}}catch{}return{}}function Wt(t){try{let e=Array.isArray(t)?t[0]?.doOperations:t?.doOperations;if(Array.isArray(e)){let n=e.map(s=>s&&typeof s.id=="string"?s.id:"").filter(Boolean),o=e.find(s=>s&&typeof s.rootID=="string")?.rootID,l=e.find(s=>s&&typeof s.parentID=="string")?.parentID;return{ids:n,docId:typeof o=="string"?o:typeof l=="string"?l:void 0,blockId:n[0]}}}catch{}return{ids:[]}}function Oe(t=new Y){return Tt(t).ymd}function St(t,e){let n=String(t||"").trim();if(!n)return!1;let o=n.match(/^(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])(?:\d{6})?(?:[-_]|$)/);return o?`${o[1]}-${o[2]}-${o[3]}`===e:!0}function pt(t,e,n){let o=Bt(n?.cacheScope);if(!o.docId&&!o.ymd)return;let l=Oe(n?.now);(o.ymd!==l||o.ymd===t||e&&o.docId?.docId===e)&&so(n?.cacheScope)}function xn(t,e,n){let o=Bt(n);if(!o.docId||!o.docId.docId||o.ymd!==t||o.docId.ymd!==t||!St(o.docId.docId,t))return null;let l=String(e||"").trim(),r=l||Vt(),s=o.notebookId||o.docId.notebookId;return r&&s&&r!==s||l&&!s?null:o.docId.docId}function it(t,e,n,o){let l=String(t||"").trim(),r=String(e||"").trim(),s=String(n||"").trim();if(!l||!r)return!1;if(Oe(o?.now)!==r||!St(l,r))return pt(r,l,o),!1;let a=Bt(o?.cacheScope);return a.ymd=r,a.notebookId=s,a.docId={date:r.replace(/-/g,""),ymd:r,notebookId:s,docId:l},!0}function Tt(t=new Y){let e=String(t.getFullYear()),n=String(t.getMonth()+1).padStart(2,"0"),o=String(t.getDate()).padStart(2,"0");return{yyyy:e,mm:n,dd:o,yyyymmdd:`${e}${n}${o}`,ymd:`${e}-${n}-${o}`}}function wo(t){let e=String(t||"").trim().replace(/\\+/g,"/").replace(/\/+/g,"/").replace(/\/+$/,"");if(!e)return"";let n=e.startsWith("/")?e:`/${e}`;return n==="/"?"":n}let Ia=/^(?:2006|01|02|[-_./ \u4e00-\u9fff])+$/,Ma=/^now\s*\|\s*date\s*(?:"([^"]*)"|'([^']*)')$/;function Ca(t,e){let n=String(t||"").trim();if(!n)return null;let{yyyy:o,mm:l,dd:r}=Tt(e),s=!1,i=n.replace(/\{\{([\s\S]*?)\}\}/g,(u,p)=>{let h=p.trim().match(Ma),x=h?h[1]??h[2]??"":"";return!h||!x||!Ia.test(x)||!/(?:2006|01|02)/.test(x)||/_2/.test(x)?(s=!0,""):x.replace(/2006|01|02/g,L=>L==="2006"?o:L==="01"?l:L==="02"?r:L)});return s||i.includes("{")||i.includes("}")?null:wo(i)||null}function Vt(){let t=Fe(),e=t.lifeLogNotebookId?.trim()||t.diaryNotebookId?.trim()||t.quickNoteNotebookId?.trim();if(e)return e;try{if(typeof f<"u"){let n=f,o=n.siyuan?.storage?.["local-dailynoteid"]||n.siyuan?.config?.note?.dailyNote?.notebook||n.siyuan?.config?.general?.dailyNote?.notebook;if(o&&typeof o=="string"&&o.trim())return o.trim();let r=Ce()?.getItem("local-dailynoteid");if(r&&typeof r=="string"&&r.trim())return r.trim()}}catch{}return""}function Aa(t){if(!Array.isArray(t)||t.length===0)return"";let e=t.filter(l=>typeof l=="string"&&l.trim().length>0).map(l=>l.trim());if(e.length===0)return"";if(e.length===1)return e[0];let n=/^(\d{14})-[a-z0-9]+$/i,o=e.map((l,r)=>{let s=l.match(n);return{id:l,ts:s&&s[1]?s[1]:null,index:r}});return o.sort((l,r)=>{if(l.ts&&r.ts){if(l.ts!==r.ts)return l.ts<r.ts?-1:1}else{if(l.ts&&!r.ts)return-1;if(!l.ts&&r.ts)return 1}return l.index-r.index}),o[0].id}async function ko(t,e){let n=t?.trim()||"";if(n)try{let l=(await Ge(!1,e)).find(r=>r.id===n);l&&/管家|人脉|题库|闪卡|拾遗|生态|空间|exam|contacts|home|checkin|glean/i.test(l.name)&&(console.warn("[LvKit HardGuard] 拦截到向插件专属笔记本创建日记的非法调用，强制纠偏至主日记本:",l.name),n="")}catch{}return n}async function Eo(t,e=new Y,n){let o=String(t||"").trim();if(!o)return{status:"unknown",reason:"missing-notebook-id"};let l=n?.postFn??ge,r="";try{let u=await l("/api/notebook/getNotebookConf",{notebook:o});if(!u||u.code!==0||!u.data||typeof u.data!="object")return{status:"unknown",reason:`getNotebookConf-failed(code=${String(u?.code??"unknown")})`};let p=u.data,E=p.conf?.dailyNoteSavePath??p.dailyNoteSavePath;typeof E=="string"&&E.trim()&&(r=E.trim())}catch{return{status:"unknown",reason:"getNotebookConf-error"}}if(!r)return{status:"unknown",reason:"empty-dailyNoteSavePath"};let s="",i=!1;try{let u=await l("/api/template/renderSprig",{template:r});if(u&&u.code===0&&typeof u.data=="string"){let p=u.data.trim();p.startsWith("/")&&!p.includes("{{")&&!p.includes("}}")&&(s=wo(p))}else n?.strictSprig&&u&&typeof u.code=="number"&&u.code!==0&&(i=!0)}catch{}if(i)return{status:"unknown",reason:"renderSprig-failed"};if(!s){let u=Ca(r,e);if(u===null)return{status:"unknown",reason:"unsupported-template"};s=u}if(!s)return{status:"unknown",reason:"unresolved-dailyNoteSavePath"};let{ymd:a}=Tt(e);try{let u=await l("/api/filetree/getIDsByHPath",{notebook:o,path:s});if(!u||u.code!==0||!Array.isArray(u.data))return{status:"unknown",reason:`getIDsByHPath-failed(code=${String(u?.code??"unknown")})`};if(u.data.length===0)return{status:"confirmed-missing",notebookId:o,ymd:a};let p=Aa(u.data);return p?{status:"found",docId:p}:{status:"unknown",reason:"invalid-hpath-data"}}catch{return{status:"unknown",reason:"getIDsByHPath-error"}}}async function st(t,e){try{let n=e?.getNow??(()=>new Y),o=e?.date?new Y(e.date.getTime()):new Y(n().getTime()),{yyyy:l,mm:r,dd:s,yyyymmdd:i,ymd:a}=Tt(o),u=t?.trim()||"",p=e?.postFn??ge,E={cacheScope:e?.cacheScope,now:n()};if(a===Oe(n())){let B=xn(a,u,e?.cacheScope);if(B)return{status:"found",docId:B}}let h="AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' AND content NOT LIKE '%(Conflicted%' AND hpath NOT LIKE '%(冲突%' AND hpath NOT LIKE '%conflict%' AND hpath NOT LIKE '%(Conflicted%'",x=`(ial LIKE '%custom-dailynote-${i}%' OR ial LIKE '%custom-dailynote-${a}%' OR ial LIKE '%custom-dailynote="${i}"%' OR ial LIKE '%custom-dailynote="${a}"%' OR hpath LIKE '%/${a}%' OR hpath LIKE '%/${i}%' OR hpath LIKE '%/${l}/${r}/${s}%' OR hpath LIKE '%/${l}/${r}/${a}%' OR hpath LIKE '%/${l}年${r}月${s}日%')`,L=!0,T="";if(u)try{let B=`SELECT id FROM blocks WHERE type='d' AND box='${u.replace(/'/g,"''")}' AND ${x} ${h} ORDER BY created ASC LIMIT 1`,v=await p("/api/query/sql",{stmt:B});if(!v||v.code!==0||!Array.isArray(v.data))L=!1,T=`sql-nb-failed(code=${String(v?.code??"unknown")})`;else if(v.data[0]?.id){let w=String(v.data[0].id).trim();if(w)return it(w,a,u,E),{status:"found",docId:w};L=!1,T="sql-nb-empty-id"}else v.data.length>0&&(L=!1,T="sql-nb-invalid-row")}catch{L=!1,T="sql-nb-error"}if(!(e?.strictNotebook&&u))try{let B=`SELECT id, box FROM blocks WHERE type='d' AND ${x} ${h} ORDER BY created ASC LIMIT 1`,v=await p("/api/query/sql",{stmt:B});if(!v||v.code!==0||!Array.isArray(v.data))L=!1,T||(T=`sql-global-failed(code=${String(v?.code??"unknown")})`);else if(v.data[0]?.id){let w=String(v.data[0].id).trim();if(w){let S=String(v.data[0]?.box||"").trim()||u||Vt();return it(w,a,S,E),{status:"found",docId:w}}L=!1,T||(T="sql-global-empty-id")}else v.data.length>0&&(L=!1,T||(T="sql-global-invalid-row"))}catch{L=!1,T||(T="sql-global-error")}let A=u||await Pn(p);if(!A)return{status:"unknown",reason:T||"missing-target-notebook"};let P=await Eo(A,o,{postFn:p,strictSprig:e?.strictSprig});return P.status==="found"?(it(P.docId,a,A,{cacheScope:e?.cacheScope,now:n()}),P):L?P.status==="unknown"?P:{status:"confirmed-missing",notebookId:P.notebookId,ymd:P.ymd}:{status:"unknown",reason:T||"sql-not-confirmed-empty"}}catch{return{status:"unknown",reason:"probe-exception"}}}async function Ha(t,e){let n=t?.trim()||"",o=e?.getNow??(()=>new Y),l=Oe(o()),r=xn(l,n,e?.cacheScope);if(r)return r;let s=await st(n,e);return s.status==="found"?s.docId:null}async function wn(t,e){let n=e?.getNow??(()=>new Y),o=e?.postFn??ge,l=Bt(e?.cacheScope),r=Oe(n()),s=e?.skipNormalize?t?.trim()||"":await ko(t,o),i=Oe(n()),a=e?.expectedNotebookId?.trim()||"",u=e?.expectedYmd?.trim()||"";if(i!==r||u&&u!==i)return console.warn("[LvKit] 建档准备期间日期已跨午夜，拒绝盲建:",u||r,"->",i),null;let p=xn(i,s,e?.cacheScope);if(p)return p;if(!e?.skipPreLockProbe){let w=await st(s,e);if(w.status==="found")return w.docId;if(w.status==="unknown")return console.warn("[LvKit] 今日日记探查状态未知，拒绝盲建:",w.reason),null;a||(a=w.notebookId),u||(u=w.ymd)}let h=s||a||Vt()||await Pn(o),x=new Y(n().getTime()),{ymd:L}=Tt(x);if(!h)return console.warn("[LvKit] 单飞锁前未解析到目标笔记本，拒绝盲建"),null;if(L!==i||u&&u!==L)return console.warn("[LvKit] 单飞锁前日期已跨日，拒绝向未核验日期建档:",u||i,"->",L),null;if(a&&a!==h)return console.warn("[LvKit] 单飞锁前目标笔记本已切换，拒绝向未核验目标建档:",a,"->",h),null;let T=h,A=`${L}::${T}`,P=!e?.cacheScope&&typeof oo=="function"?oo():l.flightMap,B=P.get(A);if(!B){let w=async()=>{try{if(a&&a!==T)return console.warn("[LvKit] 单飞锁内目标笔记本已切换，拒绝向未核验目标建档:",a,"->",T),null;if(u&&u!==L)return console.warn("[LvKit] 单飞锁内日期已跨日，拒绝向未核验日期建档:",u,"->",L),null;let F=await st(T,{...e,date:x});if(F.status==="found")return Oe(n())!==L||!St(F.docId,L)?(pt(L,F.docId,{cacheScope:e?.cacheScope,now:n()}),null):(it(F.docId,L,T,{cacheScope:e?.cacheScope,now:n()}),{docId:F.docId,ymd:L,notebookId:T});if(F.status!=="confirmed-missing")return console.warn("[LvKit] 单飞锁内今日日记核验状态未知，拒绝盲建:",F.reason),null;let ae=Oe(n());if(!F.notebookId||F.notebookId!==T||F.ymd!==L||F.ymd!==ae)return console.warn("[LvKit] 今日日记探查绑定目标不一致或已跨日，拒绝盲建:",F,{lockYmd:L,curYmd:ae}),null;if(!s&&!e?.strictNotebook){let oe=Vt();if(oe&&oe!==F.notebookId)return console.warn("[LvKit] 探测期间默认日记本设置发生漂移，拒绝向未核验目标建档:",F.notebookId,"->",oe),null}if(Oe(n())!==L)return console.warn("[LvKit] 发起 createDailyNote 前检测到已跨午夜，中止建档:",L,"->",Oe(n())),null;let re=F.notebookId,J={app:(typeof f<"u"?f?.siyuan?.app?.id:"")||"siyuan",notebook:re},R=await o("/api/filetree/createDailyNote",J),ne=R&&R.code===0&&R.data?.id?String(R.data.id).trim():"";if(ne)return St(ne,L)?(it(ne,L,re,{cacheScope:e?.cacheScope,now:n()}),{docId:ne,ymd:L,notebookId:re}):(pt(L,ne,{cacheScope:e?.cacheScope,now:n()}),null);if(Oe(n())!==L)return pt(L,void 0,{cacheScope:e?.cacheScope,now:n()}),null;let j=await st(re,{...e,date:x});if(j.status==="found"&&Oe(n())===L&&St(j.docId,L))return it(j.docId,L,re,{cacheScope:e?.cacheScope,now:n()}),{docId:j.docId,ymd:L,notebookId:re}}catch(F){console.warn("[LvKit] createDailyNote 异常:",F)}return null},z=(!e?.cacheScope&&typeof ao=="function"?ao(A,w):w()).finally(()=>{P.get(A)===z&&P.delete(A)});P.set(A,z),B=z}let v=await B;return!v||!v.docId?null:Oe(n())!==v.ymd?(pt(v.ymd,v.docId,{cacheScope:e?.cacheScope,now:n()}),v.ymd===i?v.docId:null):(it(v.docId,v.ymd,v.notebookId,{cacheScope:e?.cacheScope,now:n()}),v.docId)}let ut="custom-lv-diary-zone",$r="#### 🐴 小驴记录",Lo="🐴 小驴记录",Ir="lv_diary_zone_config_v1",Yt=new Map;function Da(t,e){let n=String(t||"__default__"),o=Yt.get(n)||Promise.resolve(),l,r=new Promise(i=>{l=i}),s=o.catch(()=>{}).then(()=>r);return Yt.set(n,s),o.catch(()=>{}).then(async()=>{try{return await e()}finally{l(),Yt.get(n)===s&&Yt.delete(n)}})}function So(t,e=4){let o=String(t?.subType||t?.subtype||"").trim().toLowerCase().match(/^h([1-6])$/);if(o&&o[1])return Number(o[1]);let r=String(t?.markdown||t?.content||"").trim().match(/^(#{1,6})\s+/);return r&&r[1]?r[1].length:e}function Na(t){return String(t||"").replace(/\{:[^}]*\}\s*$/g,"").replace(/<[^>]+>/g,"").replace(/^#{1,6}\s+/,"").replace(/\u200b/g,"").replace(/\s+/g," ").trim()}async function kn(t,e){if(!t||typeof t!="string"||!t.trim())throw new Error("[DIARY-ZONE-INVALID-DOC] docId is required");let n=t.trim(),o=e?.postFn||ge,l=ro(),r=e?.headingLevel===3?3:e?.headingLevel===4?4:l.headingLevel,s=e?.defaultFolded!==void 0?!!e.defaultFolded:l.defaultFolded;return Da(n,async()=>{let i=[];try{let A=await o("/api/block/getChildBlocks",{id:n});A?.code===0&&Array.isArray(A.data)&&(i=A.data.filter(P=>P&&typeof P.id=="string"&&P.id.trim().length>0))}catch{i=[]}let a=null,u=!1;for(let A of i){if(Rt(A.ial)[ut]==="1"){a=A;break}if(A.type==="h"||/^h[1-6]$/i.test(String(A.subType||A.subtype||"")))try{let B=await o("/api/attr/getBlockAttrs",{id:A.id});if(B?.code===0&&B.data?.[ut]==="1"){a=A;break}}catch{}}if(!a)for(let A of i){if(!(A.type==="h"||/^h[1-6]$/i.test(String(A.subType||A.subtype||""))))continue;let B=Na(A.content||A.markdown||"");if(B===Lo||B==="小驴记录"){a=A,u=!0;break}}if(!a)try{let A=Ot(n),P=await o("/api/query/sql",{stmt:`SELECT b.id, b.type, b.subtype, b.content FROM attributes a JOIN blocks b ON a.block_id=b.id WHERE b.root_id='${A}' AND a.name='${ut}' AND a.value='1' ORDER BY b.sort ASC LIMIT 5`});if(P?.code===0&&Array.isArray(P.data))for(let B of P.data){let v=String(B.id||"");if(!v)continue;let w=await o("/api/block/getBlockDOM",{id:v}).catch(()=>null);if(!w||w.code===0&&w.data?.id===v){a={id:v,type:B.type?String(B.type):"h",subtype:B.subtype?String(B.subtype):`h${r}`,content:B.content?String(B.content):""};break}}if(!a){let B=await o("/api/query/sql",{stmt:`SELECT id, type, subtype, content FROM blocks WHERE root_id='${A}' AND type='h' AND content LIKE '%🐴 小驴记录%' ORDER BY sort ASC LIMIT 5`});if(B?.code===0&&Array.isArray(B.data))for(let v of B.data){let w=String(v.id||"");if(!w)continue;let S=await o("/api/block/getBlockDOM",{id:w}).catch(()=>null);if(!S||S.code===0&&S.data?.id===w){a={id:w,type:"h",subtype:v.subtype?String(v.subtype):`h${r}`,content:v.content?String(v.content):""},u=!0;break}}}}catch{}if(a){if(u){let S=await o("/api/attr/setBlockAttrs",{id:a.id,attrs:{[ut]:"1"}});if(S&&typeof S.code=="number"&&S.code!==0)throw new Error(`[DIARY-ZONE-API] setBlockAttrs failed on ${a.id}: ${S.msg||S.code}`)}let A=!1;try{A=(await o("/api/attr/getBlockAttrs",{id:a.id}))?.data?.fold==="1"}catch{A=!1}let P=So(a,r),B=P===3?3:4,v=a.id,w=i.findIndex(S=>S.id===a.id);if(w>=0){let S=null;for(let z=w+1;z<i.length;z++){let F=i[z];if(F&&(F.type==="h"||/^h[1-6]$/i.test(String(F.subType||F.subtype||"")))&&So(F,6)<=P)break;F?.id&&(S=F.id)}S&&(v=S)}return{ok:!0,docId:n,zoneHeadingId:a.id,anchorBlockId:v,insertPosition:"after",created:!1,folded:A,headingLevel:B}}let E=`${"#".repeat(r)} ${Lo}
{: ${ut}="1" }`,h=await o("/api/block/appendBlock",{parentID:n,dataType:"markdown",data:E});if(!h||h.code!==0)throw new Error(`[DIARY-ZONE-CREATE-FAILED] appendBlock failed on ${n}: ${h?.msg||h?.code||"unknown"}`);let x=hn(h.data).blockId;if(!x)throw new Error(`[DIARY-ZONE-CREATE-FAILED] appendBlock returned no zoneHeadingId for ${n}`);let L={[ut]:"1"};s&&(L.fold="1");let T=await o("/api/attr/setBlockAttrs",{id:x,attrs:L});if(T&&typeof T.code=="number"&&T.code!==0)throw new Error(`[DIARY-ZONE-API] setBlockAttrs failed on ${x}: ${T.msg||T.code}`);return{ok:!0,docId:n,zoneHeadingId:x,anchorBlockId:x,insertPosition:"after",created:!0,folded:s,headingLevel:r}})}async function at(t,e,n){let o=await ko(e),l=async a=>{if(n?.useDiaryZone!==!1){let p=await kn(a),E=await ge("/api/block/insertBlock",{previousID:p.anchorBlockId,parentID:a,dataType:"markdown",data:t});if(E.code===0){let h=Wt(E.data);if(h.blockId&&n?.attrs&&Object.keys(n.attrs).length>0){let x=await ge("/api/attr/setBlockAttrs",{id:h.blockId,attrs:n.attrs});if(x&&typeof x.code=="number"&&x.code!==0)return{ok:!1,msg:Nt(x,"写入块属性失败"),docId:a,zoneHeadingId:p.zoneHeadingId}}return{ok:!0,docId:h.docId||a,blockId:h.blockId,ids:h.ids,zoneHeadingId:p.zoneHeadingId}}return{ok:!1,msg:Nt(E,"插入日记分区块失败"),docId:a,zoneHeadingId:p.zoneHeadingId}}let u=await ge("/api/block/appendBlock",{data:t,dataType:"markdown",parentID:a});if(u.code===0){let p=Wt(u.data);return p.blockId&&n?.attrs&&Object.keys(n.attrs).length>0&&await ge("/api/attr/setBlockAttrs",{id:p.blockId,attrs:n.attrs}),{ok:!0,docId:p.docId||a,blockId:p.blockId,ids:p.ids}}return{ok:!1,msg:Nt(u,"追加块失败")}},r=await st(o),s=r.status==="found"?r.docId:null,i=r.status==="confirmed-missing"?{notebookId:r.notebookId,ymd:r.ymd}:null;if(s){try{let u=await l(s);if(u.ok)return u}catch{}so();let a=await st(o);if(a.status==="found")s=a.docId;else{if(a.status==="unknown")return{ok:!1,msg:`无法确认今日日记状态（${a.reason}），已中止自动创建以防重复`};s=null,i={notebookId:a.notebookId,ymd:a.ymd}}}else if(r.status==="unknown")return{ok:!1,msg:`无法确认今日日记状态（${r.reason}），已中止自动创建以防重复`};return s||(s=await wn(o,{skipPreLockProbe:!0,expectedNotebookId:i?.notebookId,expectedYmd:i?.ymd})),s?await l(s):{ok:!1,msg:"无法定位或创建今日日记文档"}}async function za(t,e){let n=io(t),o=xa(t),l=wa({...t,eventId:n["custom-lv-event-id"],date:n["custom-lv-date"]}),r=e?.postFn||ge;if(t.eventId)try{let i=t.docId?`b.root_id='${Ot(t.docId)}' AND `:"",a=await r("/api/query/sql",{stmt:`SELECT b.id, b.root_id FROM attributes a JOIN blocks b ON a.block_id=b.id WHERE ${i}a.name='custom-lv-event-id' AND a.value='${Ot(t.eventId)}' LIMIT 3`});if(a?.code===0&&Array.isArray(a.data))for(let u of a.data){let p=String(u.id||"");if(!p)continue;let E=await r("/api/block/getBlockDOM",{id:p}).catch(()=>null);if(!E||E.code===0&&E.data?.id===p)return{ok:!0,docId:u.root_id?String(u.root_id):t.docId,blockId:p,attrs:n,text:o,deduplicated:!0}}}catch{}if(t.docId?.trim()){let i=t.docId.trim(),a,u;if(t.useDiaryZone!==!1){let p=await kn(i,{postFn:e?.postFn});a=p.zoneHeadingId,u=await r("/api/block/insertBlock",{previousID:p.anchorBlockId,parentID:i,dataType:"markdown",data:l})}else u=await r("/api/block/appendBlock",{parentID:i,dataType:"markdown",data:l});if(u?.code===0){let p=Wt(u.data);if(p.blockId){let E=await r("/api/attr/setBlockAttrs",{id:p.blockId,attrs:n});if(E&&typeof E.code=="number"&&E.code!==0)return{ok:!1,docId:i,zoneHeadingId:a,attrs:n,text:o,msg:E.msg||"写入块属性失败"}}return{ok:!0,docId:p.docId||i,blockId:p.blockId,ids:p.ids,zoneHeadingId:a,attrs:n,text:o}}return{ok:!1,docId:i,zoneHeadingId:a,attrs:n,text:o,msg:u?.msg||"写入 LifeLog 失败"}}return{...await at(l,t.notebook,{useDiaryZone:t.useDiaryZone,attrs:n}),attrs:n,text:o}}async function Pa(t){let e=t?.postFn||ge,n=Math.max(1,Math.min(2e3,Number(t?.limit||100))),o=["(a.name = 'custom-lv-lifelog' OR a.name = 'custom-lifelog-type' OR (a.name = 'custom-lv-type' AND a.value = 'event-log'))"];t?.docId&&o.push(`b.root_id = '${Ot(t.docId)}'`);let l=`SELECT DISTINCT b.id, b.root_id, b.content, b.markdown, b.ial, b.created, b.updated
FROM attributes a
JOIN blocks b ON a.block_id = b.id
WHERE ${o.join(" AND ")}
ORDER BY b.created DESC, b.id DESC
LIMIT ${Math.min(2e3,n*4)}`,r=await e("/api/query/sql",{stmt:l});if(r?.code!==0||!Array.isArray(r.data))return[];let s=t?.date?String(t.date).replace(/\D/g,"").slice(0,8):"",i=s.length===8?`${s.slice(0,4)}-${s.slice(4,6)}-${s.slice(6,8)}`:t?.date||"",a=new Set,u=[];for(let p of r.data){let E=String(p.id||"");if(!E||a.has(E))continue;a.add(E);let h=Rt(p.ial);if(Object.keys(h).length===0)try{let L=await e("/api/attr/getBlockAttrs",{id:E});L?.code===0&&L.data&&(h=L.data)}catch{}let x=co({id:E,root_id:p.root_id?String(p.root_id):void 0,content:p.content?String(p.content):void 0,markdown:p.markdown?String(p.markdown):void 0,ial:p.ial?String(p.ial):void 0,created:p.created?String(p.created):void 0,updated:p.updated?String(p.updated):void 0,attrs:h});if(x&&!(i&&(x.date||"").replace(/\D/g,"").slice(0,8)!==s&&x.date!==i)&&!(t?.source&&x.source!==t.source)&&!(t?.module&&x.module!==t.module)&&!(t?.type&&x.type!==t.type)&&!(t?.target&&x.target!==t.target)&&(u.push(x),u.length>=n))break}return u}async function _a(t,e){let n={v:1,ecosystem:"xiaolv",exportedAt:new Y().toISOString(),plugins:{},expectedPlugins:Array.from(t.keys()),failed:[],partial:!1};return await Promise.all(Array.from(t.entries()).map(async([o,l])=>{let r;try{let s=await Promise.race([Promise.resolve().then(()=>l.backup()),new Promise((i,a)=>{r=ke(()=>a(new Error("backup-timeout")),e?.timeoutMs??1e4)})]);n.plugins[o]={plugin:o,version:"latest",exportedAt:new Y().toISOString(),data:s}}catch{n.failed.push(o),n.partial=!0}finally{r!==void 0&&Ae(r)}})),n}async function Ba(t,e){if(!e||e.v!==1||e.ecosystem!=="xiaolv"||!e.plugins||typeof e.plugins!="object"||Array.isArray(e.plugins))throw new Error("[LvBackup] 非合法的小驴全生态灾备包格式");let n=[],o=Array.isArray(e.failed)?[...e.failed]:[];for(let l of e.expectedPlugins??[])!Object.prototype.hasOwnProperty.call(e.plugins,l)&&!o.includes(l)&&o.push(l);for(let[l,r]of Object.entries(e.plugins)){if(!r||r.plugin!==l||!r.data||typeof r.data!="object"||Array.isArray(r.data)){o.push(`${l}(备份数据格式无效)`);continue}let s=t.get(l);if(!s){o.push(`${l}(未安装或未注册恢复切面)`);continue}try{await s.restore(r.data)?n.push(l):o.push(l)}catch{o.push(l)}}return{success:n,failed:o}}function To(t,e,n="all"){let o=t.filter(i=>i.level==="warn"||i.level==="error").length,l=t.filter(i=>i.category==="siyuan-native"||i.source==="思源原生").length,r=t.filter(i=>n==="unread"?!i.read:n==="alert"?i.level==="warn"||i.level==="error":n==="siyuan"?i.category==="siyuan-native"||i.source==="思源原生":!0),s="";if(r.length===0)s=`
          <div class="lv-inbox-empty" style="text-align:center;padding:22px 12px;color:var(--lv-lp-text-sub,#64748b);font-size:12px;">
            ${n==="unread"?"✨ 太棒了，所有通知均已阅读":n==="alert"?"🛡️ 今日暂无告警或异常消息":n==="siyuan"?"📋 暂无思源原生消息记录（出现同步/报错/插件提示时自动归档）":"🌱 今日通知中心暂无消息，工作区静悄悄"}
          </div>
        `;else{let i="";r.slice(0,40).forEach(a=>{let u=!a.read,p=a.category==="siyuan-native"||a.source==="思源原生",E=M(a.source||"小驴"),h=a.title?M(a.title):"",x=M(a.message||""),L=go(a.createdAt||Y.now()),T=Sa(a.createdAt||Y.now());T!==i&&(i=T,s+=`<div class="lv-inbox-day-sep" aria-hidden="true">— ${M(T)} —</div>`);let A=a.level==="error"?"🛑":a.level==="warn"?"⚠️":a.level==="success"?"✅":"ℹ️",P=(a.repeatCount||1)>1?`<span class="lv-inbox-repeat" style="font-size:10px;font-weight:700;padding:0.5px 5px;border-radius:999px;background:rgba(245,158,11,0.14);color:var(--b3-theme-warning,#d97706);">×${a.repeatCount}</span>`:"",B=p?"font-size:10px;font-weight:600;padding:1px 5px;border-radius:4px;background:rgba(100,116,139,0.14);color:var(--lv-lp-text-sub,#475569);":"font-size:10px;font-weight:600;padding:1px 5px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);",v="";if(a.action&&a.action.label){let w=M(a.action.label);v=`
                  <button type="button" class="lv-pop-sub-btn lv-inbox-action-btn" data-inbox-id="${M(a.id)}" style="padding:2px 7px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);border-color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">
                    ${w}
                  </button>
                `}s+=`
              <div class="lv-inbox-item ${u?"unread":""}" data-inbox-id="${M(a.id)}" ${u?'title="点击标为已读"':""} style="display:flex;align-items:flex-start;gap:8px;padding:8px 10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));position:relative;margin-bottom:5px;${u?"cursor:pointer;":""}">
                ${u?'<span style="width:6px;height:6px;border-radius:50%;background:var(--lv-lp-accent,#2563eb);position:absolute;top:8px;left:4px;" title="未读"></span>':""}
                <span style="font-size:13px;line-height:1;margin-top:2px;" aria-hidden="true">${A}</span>
                <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
                      <span class="lv-inbox-source-tag" style="${B}">${E}</span>
                      ${h?`<strong style="font-size:12px;color:var(--lv-lp-text,#0f172a);">${h}</strong>`:""}
                      ${P}
                    </div>
                    <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                      <button type="button" class="lv-pop-sub-btn lv-inbox-copy-btn" data-inbox-id="${M(a.id)}" title="复制通知文本" style="padding:1px 5px;font-size:10px;opacity:0.8;">复制</button>
                      <span style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);">${L}</span>
                    </div>
                  </div>
                  <div style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);line-height:1.4;word-break:break-word;">
                    ${x}
                  </div>
                </div>
                ${v}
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
              <button type="button" role="tab" aria-selected="${n==="siyuan"}" class="lv-pop-view-tab lv-inbox-filter-btn ${n==="siyuan"?"active":""}" data-inbox-filter="siyuan">思源 ${l}</button>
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
    `}function qo(t){let e="";t.metrics.forEach(o=>{let l=o.status==="done",r=o.status==="uninstalled",s=l?"done":o.status==="pending"?"pending":r?"uninstalled":"empty",i=r?`${M(o.name)} (未安装/未加载)`:`${M(o.name)}：${M(o.label)} · 点击直达`,a=Xe(o.pluginId,o.color),u=l?"✓":o.count>0?String(o.count):o.status==="empty"?"–":"0";e+=`
          <button type="button" class="lv-pop-ticker-pill ${s}" data-recent-id="${M(o.pluginId)}" title="${i}">
            <span class="lv-pop-ticker-dot" style="background:${a};"></span>
            <span class="lv-pop-ticker-name">${M(o.shortName)}</span>
            <strong class="lv-pop-ticker-val">${u}</strong>
          </button>
        `});let n=t.allDone?'<span class="lv-pop-ticker-all-done" title="今日全生态任务全部达成">✓ 全达成</span>':"";return`
      <div class="lv-pop-today-ticker" role="region" aria-label="今日状态微报">
        <span class="lv-pop-ticker-label">📊 今日</span>
        <div class="lv-pop-ticker-pills">
          ${e}
        </div>
        ${n}
      </div>
    `}function $o(t,e){if(!t)return"";let n=Array.isArray(t.actions)&&t.actions.length>0?t.actions:[`打开${t.fullName||t.name}主界面`],o=n.length,l=e==="all"?n:n.slice(0,Number(e)||3),r=M(t.fullName&&!t.fullName.includes("<")?t.fullName:t.name||""),s=M(t.id),i=e==="all"?`收起至前 3 项 (共 ${o} 项)`:o>l.length?`精选前 ${l.length} 项 · 展开全部 (${o})`:`共 ${o} 项快捷行动`,a="",u=e!=="all"&&l.length>=2;l.forEach(E=>{let h=M(String(E));a+=`
          <button type="button" class="lv-pop-action-row" data-action-plugin="${s}" data-action-name="${h}" title="${h}">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">⚡ ${h}</span>
            ${u?"":'<span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);flex-shrink:0;margin-left:8px;">↵ 执行</span>'}
          </button>
        `});let p=u?`display:grid;grid-template-columns:repeat(${Math.min(3,l.length)},minmax(0,1fr));gap:6px;`:l.length>=4?"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;":"display:flex;flex-direction:column;gap:4px;";return`
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:2px;">
        <span class="lv-pop-actions-title" style="font-size:11px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">⚡ ${r} · 极速二级行动直达</span>
        <button type="button" class="lv-pop-actions-limit-btn" style="border:none;background:transparent;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);cursor:pointer;padding:1px 4px;font-family:inherit;">${M(i)}</button>
      </div>
      <div class="lv-pop-actions-list" style="${p}">
        ${a}
      </div>
    `}function En(t,e,n){let o=n?.view||"grid",l=Math.max(0,Math.min(n?.focusedIndex??0,Math.max(0,t.length-1))),r=!!n?.showPrefDrawer,s=!!n?.showInboxDrawer,i=n?.inboxFilter||"all",a=n?.actionLimit??3,u=n?.recentIds??cn(),p=n?.allItems??t,E=rt(),h=tn(),x=D.getUnreadCount(),L=e?"收敛全部到小驴罗盘 (新版极简模式)":"平铺全部独立图标到顶栏 (恢复老版布局)",T=e?"收敛":"平铺",A='<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:12px;height:12px;fill:none!important;stroke:currentColor!important;vertical-align:-1px;" aria-hidden="true"><path d="M12 17v5" fill="none"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" fill="none"/></svg>',P='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;fill:none!important;stroke:currentColor!important;flex-shrink:0;color:var(--lv-lp-text-sub,#64748b);" aria-hidden="true"><circle cx="11" cy="11" r="8" fill="none"/><line x1="21" y1="21" x2="16.65" y2="16.65" fill="none"/></svg>',B=E?`🌙 至${new Y(h).toTimeString().slice(0,5)}`:"🌙 专注",v=`
      <div class="lv-pop-header">
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:7px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">${La}</span>
          <span style="font-weight:700;font-size:13.5px;color:var(--lv-lp-text,#0f172a);white-space:nowrap;letter-spacing:-0.01em;">小驴罗盘</span>
          <span style="font-size:10.5px;font-weight:600;padding:1.5px 6.5px;border-radius:999px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);white-space:nowrap;flex-shrink:0;" title="当前接入小驴罗盘的插件数量（数字键 1-8 可瞬发对应磁贴）">${t.length} 联结</span>
        </div>
        <div style="display:flex;align-items:center;gap:3px;flex-shrink:0;">
          <div class="lv-pop-view-tabs" role="tablist" aria-label="视图切换">
            <button type="button" role="tab" aria-selected="${o==="grid"}" class="lv-pop-view-tab ${o==="grid"?"active":""}" data-view="grid">九宫格</button>
            <button type="button" role="tab" aria-selected="${o==="list"}" class="lv-pop-view-tab ${o==="list"?"active":""}" data-view="list">列表</button>
          </div>
          <button type="button" class="lv-pop-sub-btn lv-pop-focus-btn ${E?"active":""}" title="${E?"点击退出全局专注模式":"开启全局专注模式（静音通知至今晚）"}">${M(B)}</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-inbox-btn ${s?"active":""}" aria-label="通知中心" title="全生态通知中心历史（${x} 未读）">🔔${x>0?`<span class="lv-pop-inbox-badge">${x}</span>`:""}</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-pref-btn ${r?"active":""}" aria-label="设置" title="顶栏与罗盘坞内显隐及跨插件联动设置">⚙ 设置</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-toggle-all-btn" title="${L}">${A}<span>${T}</span></button>
          <button type="button" class="lv-pop-sub-btn lv-pop-close-btn" aria-label="关闭" title="关闭 (Esc)" style="padding:3px 6px;">✕</button>
        </div>
      </div>
    `,w="";if(r){let c="";p.forEach((k,I)=>{let G=M(k.id),Q=M(k.fullName&&!k.fullName.includes("<")?k.fullName:k.name||k.id),y=Xe(k.id,k.color),d=Kt(k.id,15),m=I===0,b=I===p.length-1;c+=`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 0;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                <div style="display:flex;align-items:center;gap:7px;min-width:0;flex:1;">
                  <span style="color:${y};display:inline-flex;align-items:center;flex-shrink:0;">${d}</span>
                  <strong style="font-size:12.5px;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Q}</strong>
                </div>
                <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                  <button type="button" class="lv-pop-sub-btn lv-pop-order-up-btn" data-order-id="${G}" title="上移磁贴" aria-label="上移" ${m?"disabled":""} style="padding:2px 6px;font-size:11px;min-width:24px;opacity:${m?"0.4":"1"};">↑</button>
                  <button type="button" class="lv-pop-sub-btn lv-pop-order-down-btn" data-order-id="${G}" title="下移磁贴" aria-label="下移" ${b?"disabled":""} style="padding:2px 6px;font-size:11px;min-width:24px;opacity:${b?"0.4":"1"};">↓</button>
                  <select class="lv-pop-state-select" data-state-id="${G}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 6px;border-radius:6px;font-size:11.5px;font-family:inherit;cursor:pointer;max-width:142px;">
                    <option value="docked" ${k.state==="docked"?"selected":""}>📥 仅在罗盘坞内</option>
                    <option value="pinned" ${k.state==="pinned"?"selected":""}>📌 置顶在外</option>
                    <option value="hidden" ${k.state==="hidden"?"selected":""}>👁️ 彻底隐藏</option>
                  </select>
                </div>
              </div>
            `});let C=jt.getRules(),_="";C.length>0?C.forEach(k=>{_+=`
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
                <input type="text" class="lv-pop-lifelog-cats-input b3-text-field" value="${M(Fe().lifeLogCategories.join(", "))}" style="font-size:11.5px;padding:3px 8px;border-radius:6px;width:min(196px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">日记目标笔记本</span>
                <select class="lv-pop-notebook-select" data-selected-nb="${M(Fe().lifeLogNotebookId||"")}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 8px;border-radius:6px;font-size:11.5px;width:min(196px,100%);min-width:0;max-width:100%;box-sizing:border-box;cursor:pointer;">
                  <option value="">✨ 自动识别默认日记本</option>
                  ${Fe().lifeLogNotebookId?`<option value="${M(Fe().lifeLogNotebookId||"")}" selected>📔 已选: 当前日记本</option>`:""}
                </select>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">手机端罗盘入口形态</span>
                <select class="lv-pop-mobile-mode-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 8px;border-radius:6px;font-size:11.5px;width:min(196px,100%);min-width:0;max-width:100%;box-sizing:border-box;cursor:pointer;">
                  <option value="both" ${dt()==="both"?"selected":""}>🔘 悬浮球 + 顶栏按钮 (推荐)</option>
                  <option value="ball" ${dt()==="ball"?"selected":""}>🎯 仅悬浮球</option>
                  <option value="topbar" ${dt()==="topbar"?"selected":""}>📌 仅顶栏按钮</option>
                  <option value="none" ${dt()==="none"?"selected":""}>🙈 隐藏手机端入口</option>
                </select>
              </div>
            </div>
            ${(()=>{let k=D.getMutedCategories?D.getMutedCategories():[];if(!k.length)return"";let I="";return k.forEach(G=>{I+=`
                      <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 0;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11.5px;">
                        <div>
                          <strong style="color:var(--lv-lp-text,#0f172a);">${M(G.category)}</strong>
                          <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);margin-left:6px;">至 ${M(G.untilStr)}</span>
                        </div>
                        <button type="button" class="lv-pop-unmute-btn" data-unmute-cat="${M(G.category)}" style="background:transparent;border:1px solid var(--lv-lp-border);border-radius:4px;padding:1px 6px;font-size:10.5px;cursor:pointer;color:var(--lv-lp-accent,#2563eb);">解除静音</button>
                      </div>
                    `}),`
                  <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:4px;">🔕 已设免打扰提醒分类 (${k.length})</div>
                  <div style="display:flex;flex-direction:column;gap:3px;">${I}</div>
                `})()}
            ${(()=>{let k=typeof f<"u"&&f.loadAiRouterConfig?f.loadAiRouterConfig():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},I=k.preferredProvider||"auto";return`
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
                    ${q.getAiHubUi?.()?`${ra(I)}
${la(k,!0)}`:'<div class="lv-pop-ai-hub-loading" style="padding:10px 12px;border-radius:8px;border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.14));font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);text-align:center;">⏳ 正在加载 AI 调度中枢…</div>'}
                  </div>
                `})()}
            <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:4px;">⚡ 跨插件智能自动化规则 (IFTTT)</div>
            <div style="display:flex;flex-direction:column;gap:5px;">${_}</div>
          </div>
        `}let S="";s&&(S=To(D.getHistory(),x,i));let z=`
      <div class="lv-pop-search-bar">
        ${P}
        <input type="text" class="lv-pop-search-input" placeholder="搜索全家桶 (习惯 / 切片 / 闪卡 / 人脉 · 按 / 聚焦)..." aria-label="全生态穿透搜索" autocomplete="off" />
        <button type="button" class="lv-pop-search-clear" aria-label="清空搜索" title="清空搜索">✕</button>
        <span class="lv-pop-kbd">/</span>
      </div>
      <div class="lv-pop-search-history" aria-label="最近搜索"></div>
    `,F=Ce(),ae=!!F?.getItem(nt)?.trim(),re=!!F?.getItem(ot)?.trim(),ne=`
      <div class="lv-pop-quick-wrap">
        <div class="lv-pop-quick-strip" role="toolbar" aria-label="极速工作台快捷操作">
          <button type="button" class="lv-pop-quick-pill lv-quick-note-btn" title="一键记事：快速输入并追加至今日日记或当前文档 (快捷键 N)" aria-keyshortcuts="N">
            <span class="lv-quick-pill-left"><span class="lv-quick-pill-icon">⚡</span><span class="lv-quick-pill-text">一键记事</span>${ae?'<span style="width:5px;height:5px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;" title="有未保存草稿"></span>':""}</span><span class="lv-quick-pill-key">N</span>
          </button>
          <button type="button" class="lv-pop-quick-pill lv-quick-lifelog-btn" title="叶归 LifeLog：带时间戳与分类流写入日记 (快捷键 L)" aria-keyshortcuts="L">
            <span class="lv-quick-pill-left"><span class="lv-quick-pill-icon">📒</span><span class="lv-quick-pill-text">LifeLog</span>${re?'<span style="width:5px;height:5px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;" title="有未保存草稿"></span>':""}</span><span class="lv-quick-pill-key">L</span>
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
    `,j=n?.todaySummary??Ft(t),oe=qo(j),W=n?.allItems?n.allItems.length:t.length,X=t.length===0?W>0?`<div class="lv-pop-empty" style="grid-column:1/-1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px 16px;text-align:center;color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;"><div>已隐藏全部 ${W} 个已入驻插件</div><button type="button" class="lv-pop-restore-hidden-btn" style="background:var(--lv-lp-accent,#2563eb);color:#fff;border:none;border-radius:999px;padding:6px 16px;font-size:12px;font-weight:600;cursor:pointer;">恢复显示全部隐藏插件</button></div>`:'<div class="lv-pop-empty" style="grid-column:1/-1;padding:24px 16px;text-align:center;color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;">尚未有插件入驻罗盘</div>':"",ue="";o==="list"?(ue='<div class="lv-pop-list" style="display:flex;flex-direction:column;gap:5px;padding:8px 12px;flex:1 1 auto;min-height:0;overflow-y:auto;max-height:440px;">',X&&(ue+=X),t.forEach((c,C)=>{let _=C+1,k=c.state==="pinned",I=C===l,G=k?"已置顶在顶栏 (点击收敛回罗盘)":"置顶到顶栏独立显示",Q=c.badgeType?`lv-badge-${c.badgeType}`:"lv-badge-primary",y=M(c.name),d=M(c.fullName||c.name),m=c.fullName&&!c.fullName.includes("<")&&!c.name.startsWith("小驴")?d:y,b=M(c.desc||c.fullName||""),$=M(String(c.badge??"")),H=M(c.id),O=Xe(c.id,c.color),te=c.badge?`<span class="lv-pop-badge ${M(Q)}" style="margin-top:0;">${$}</span>`:"",Z=vo(c,17);ue+=`
              <div class="lv-pop-tile lv-pop-list-item ${I?"lv-pop-tile-focused":""}" style="--tile-brand:${O};" data-idx="${C}" data-id="${H}" data-fullname="${d}">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
                  <div class="lv-pop-icon-wrap" style="width:32px;height:32px;border-radius:9px;margin-bottom:0;color:${O};">
                    ${Z}
                  </div>
                  <span style="font-weight:650;font-size:13.5px;color:var(--lv-lp-text,#0f172a);white-space:nowrap;">${m}</span>
                  ${m!==y?`<span style="display:none;">${y}</span>`:""}
                  <span style="font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${b}</span>
                </div>
                <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                  ${te}
                  <span style="font-size:10px;font-weight:700;font-family:monospace;padding:1px 5px;border-radius:4px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));color:var(--lv-lp-text-sub,#64748b);">${_}</span>
                  <button type="button" class="lv-pop-pin-btn" data-pin-id="${H}" title="${G}" style="display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;cursor:pointer;color:${k?"var(--lv-lp-accent,#2563eb)":"var(--lv-lp-text-sub,#64748b)"};opacity:${k?"1":"0.35"};padding:3px;border-radius:4px;">${A}</button>
                </div>
              </div>
            `}),ue+="</div>"):(ue=`<div class="lv-pop-grid" style="display:grid;grid-template-columns:${t.length>=3?"repeat(3, minmax(0, 1fr))":"repeat(2, minmax(0, 1fr))"};gap:8px;padding:8px 14px 10px;flex:1 1 auto;min-height:0;overflow-y:auto;">`,X&&(ue+=X),t.forEach((C,_)=>{let k=_+1,I=C.state==="pinned",G=_===l,Q=u[0]===C.id&&t.length>1,y=I?"已置顶在顶栏 (点击收敛回罗盘)":"置顶到顶栏独立显示",d=C.badgeType?`lv-badge-${C.badgeType}`:"lv-badge-primary",m=C.badgeType||"primary",b=M(C.name),$=M(C.fullName||C.name),H=C.fullName&&!C.fullName.includes("<")&&!C.name.startsWith("小驴")?$:b,O=M(C.desc||C.fullName||""),te=M(String(C.badge??"")),Z=M(C.id),ie=Xe(C.id,C.color),K=C.badge?`<span class="lv-pop-badge ${M(d)}">${te}</span>`:"",se=C.badge?`<span class="lv-pop-status-dot ${M(m)}" title="${te}"></span>`:"",xe=Q?'<span style="font-size:9px;font-weight:700;padding:0.5px 4.5px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);line-height:1.4;">最近</span>':"",De=vo(C,19);ue+=`
              <div class="lv-pop-tile ${G?"lv-pop-tile-focused":""}" style="--tile-brand:${ie};" data-idx="${_}" data-id="${Z}" data-fullname="${$}">
                <span class="lv-pop-key" style="position:absolute;top:6px;left:6px;font-size:9.5px;font-weight:700;font-family:monospace;padding:0 4.5px;border-radius:5px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));color:var(--lv-lp-text-sub,#64748b);line-height:1.55;">${k}</span>
                <button type="button" class="lv-pop-pin-btn" data-pin-id="${Z}" title="${y}" style="position:absolute;top:5px;right:5px;display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;cursor:pointer;color:${I?"var(--lv-lp-accent,#2563eb)":"var(--lv-lp-text-sub,#64748b)"};opacity:${I?"1":"0.28"};padding:3px;border-radius:4px;">${A}</button>
                <div class="lv-pop-icon-wrap" style="color:${ie};">
                  ${De}
                  ${se}
                </div>
                <div style="display:flex;align-items:center;justify-content:center;gap:4px;width:100%;min-width:0;">
                  <span class="lv-pop-title" style="font-weight:650;font-size:13.5px;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${H}</span>
                  ${H!==b?`<span style="display:none;">${b}</span>`:""}
                  ${xe}
                </div>
                <span class="lv-pop-desc" style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);margin-top:2.5px;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${O}</span>
                ${K}
              </div>
            `}),ue+="</div>");let ye='<div class="lv-pop-omni-results" style="display:none;flex-direction:column;gap:6px;padding:10px 14px;max-height:310px;overflow-y:auto;"></div>',Ee=t[l]||t[0],Le=`
      <div class="lv-pop-actions-drawer">
        ${$o(Ee,a)}
      </div>
    `,N=0;try{N=bt.getTodayRecords().length}catch{}let V=`
      <div class="lv-pop-footer" style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:7px 12px;border-top:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));background:var(--lv-lp-card-bg,#ffffff);flex-shrink:0;font-size:11px;color:var(--lv-lp-text-sub,#64748b);">
        <div style="display:flex;align-items:center;gap:4px;white-space:nowrap;flex-shrink:0;" title="${t.length} 插件协同 · 今日活动 ${N} 项 · P 键置顶">
          <span class="lv-pop-pulse-dot"></span>
          <span>${t.length}协同 · 活动<strong style="color:var(--lv-lp-text,#0f172a);">${N}</strong>项</span>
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
          <span>QQ 群 <strong style="color:var(--lv-lp-text,#0f172a);font-family:var(--lv-font-mono,monospace);font-weight:700;">${Ke}</strong></span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <button type="button" class="lv-pop-sub-btn lv-pop-sponsor-btn" style="background:rgba(234, 179, 8, 0.12);color:#b45309;border:1px solid rgba(234, 179, 8, 0.35);border-radius:999px;padding:2px 10px;font-size:11px;font-weight:600;display:inline-flex;align-items:center;gap:3px;cursor:pointer;transition:transform 0.12s ease, background 0.15s ease;" title="为小驴投喂 Token 算力，支持生态持续进化">
            <span>⚡ 投喂 Token</span>
          </button>
          <button type="button" class="lv-pop-sub-btn lv-pop-join-qq-btn" style="background:var(--lv-lp-accent,#2563eb);color:#ffffff;border:none;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:600;display:inline-flex;align-items:center;gap:4px;cursor:pointer;transition:transform 0.12s ease, background 0.15s ease;" title="点击一键唤起 QQ 客户端申请加群，并自动复制群号 ${Ke} 到剪贴板">
            <span>🚀 一键加群</span>
          </button>
        </div>
      </div>
    `,ee=r?w:s?S:ne+z+oe+ye+ue+Le;return v+ee+V}function Io(t,e,n=!1,o=!1,l="all"){if(typeof g>"u")return;let r=()=>Mo(t,e,n,o,l);try{r()}catch(s){console.error("[LvLaunchpad] 弹射坞打开异常，尝试自愈重试:",s),be(!0);try{r()}catch(i){console.error("[LvLaunchpad] 弹射坞自愈重试仍失败:",i);try{D.capsule({source:"罗盘",message:"罗盘弹射坞打开异常，请按 Ctrl+Shift+I 查看控制台 [LvLaunchpad] 日志",duration:4e3,level:"error",archive:!1})}catch{}}}}function Mo(t,e,n=!1,o=!1,l="all"){if(typeof g>"u")return;be(!0),uo();let r=t||g.getElementById(Xo),s=Se().getItems(),i=s.filter(c=>c.state!=="hidden");if(i.length===0&&s.length===0)return;Pt(!0),Yn();let a=g.createElement("div");a.id=Wn,a.className="lv-desktop-launchpad-popover b3-typography",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","false"),a.setAttribute("aria-label","小驴罗盘全家桶弹射坞"),"tabIndex"in a&&(a.tabIndex=-1);let u=Ue(),p=()=>{if(u.lvPopoverPressDepth>0&&u.lvPopoverPressDepth--,u.lvPopoverPressDepth===0&&u.lvPopoverDeferredSwap){let c=u.lvPopoverDeferredSwap;u.lvPopoverDeferredSwap=null;try{c()}catch{}}};a.addEventListener("pointerdown",()=>{u.lvPopoverPressDepth++;let c=!1,C=()=>{if(c)return;c=!0,typeof f<"u"&&typeof f.removeEventListener=="function"&&(f.removeEventListener("pointerup",C,!0),f.removeEventListener("pointercancel",C,!0)),a.removeEventListener("pointerup",C,!0),a.removeEventListener("pointercancel",C,!0);let k=u.lvPopoverPressCleanups.indexOf(_);k>=0&&u.lvPopoverPressCleanups.splice(k,1),p()},_=()=>{c=!0,typeof f<"u"&&typeof f.removeEventListener=="function"&&(f.removeEventListener("pointerup",C,!0),f.removeEventListener("pointercancel",C,!0)),a.removeEventListener("pointerup",C,!0),a.removeEventListener("pointercancel",C,!0)};u.lvPopoverPressCleanups.push(_),a.addEventListener("pointerup",C,{once:!0,capture:!0}),a.addEventListener("pointercancel",C,{once:!0,capture:!0}),typeof f<"u"&&typeof f.addEventListener=="function"&&(f.addEventListener("pointerup",C,{once:!0,capture:!0}),f.addEventListener("pointercancel",C,{once:!0,capture:!0}))},!0);let E=i.length>=3?520:440,h=()=>{if(!(!a||!a.style))try{let c=typeof f<"u"&&typeof f.innerWidth=="number"&&f.innerWidth>0?f.innerWidth:1200,C=typeof f<"u"&&typeof f.innerHeight=="number"&&f.innerHeight>0?f.innerHeight:800,_=Math.min(E,Math.max(280,c-24));if(a.style.width=`${_}px`,a.style.position="fixed",r&&typeof r.getBoundingClientRect=="function"){let k=r.getBoundingClientRect();if(k&&typeof k.bottom=="number"&&k.bottom>0){a.style.top=`${Math.round(k.bottom+6)}px`;let I=Math.max(12,c-_-12),G=Math.round(c-(k.right||0)-8),Q=Math.max(12,Math.min(G,I));a.style.right=`${Q}px`;let y=Math.max(180,Math.min(C-k.bottom-16,C-24));a.style.maxHeight=`${y}px`}else a.style.top="42px",a.style.right="16px",a.style.maxHeight=`${Math.max(180,C-58)}px`}else a.style.top="42px",a.style.right="16px",a.style.maxHeight=`${Math.max(180,C-58)}px`;try{let k=typeof f<"u"&&f.siyuan?.zIndex;a.style.zIndex=String(typeof k=="number"?Math.max(300,k+20):300)}catch{a.style.zIndex="300"}}catch{}};h(),a.style&&(a.style.display="flex",a.style.flexDirection="column",a.style.borderRadius="18px",a.style.overflow="hidden");let x=ta(),L=oa(),T=n,A=o,P=l,B=Math.max(0,Math.min(e??0,Math.max(0,i.length-1))),v=!1,w=[],S=0,z=0,F=null,ae=!1,re=null,J=[];i.forEach(c=>{if(typeof c.badgeProvider=="function")try{let C=c.badgeProvider();C instanceof Promise?J.push({item:c,promise:C}):C&&typeof C=="string"?c.badge=C:c.badge=void 0}catch{}});let R=i.length>0&&i.every(c=>c.state==="pinned"),ne=(c="✓ 已保存")=>{if(typeof a.querySelector!="function")return;let C=a.querySelector(".lv-pop-save-toast");if(C){if(C.textContent=c,C.classList?.add?.("visible"),re!==null)try{Ae(re)}catch{}re=Number((typeof f<"u"?f.setTimeout:ke)(()=>{re=null;try{C.classList?.remove?.("visible")}catch{}},1600))}},j=()=>{if(!T||typeof a.querySelector!="function")return;let c=a.querySelector(".lv-pop-notebook-select");if(!c)return;let C=c.getAttribute("data-selected-nb")||"";Ge().then(_=>{if(!c.isConnected||!_.length)return;let k='<option value="">✨ 自动识别默认日记本</option>'+_.map(I=>`<option value="${M(I.id)}" ${I.id===C?"selected":""}>📔 ${M(I.name)}</option>`).join("");c.innerHTML=k}).catch(()=>{})},oe=()=>{let c=typeof f<"u"&&f.loadAiRouterConfig||null,C=typeof f<"u"&&f.saveAiRouterConfig||null,_=typeof f<"u"&&f.saveTier2SecretToHost||null;if(typeof c=="function"&&typeof C=="function"){let k=c(),I=a.querySelector(".lv-ai-pref-provider-select")?.value||"auto",G=a.querySelector(".lv-ai-custom-url-input")?.value.trim()||void 0,Q=a.querySelector(".lv-ai-custom-key-input"),y=Q?.value.trim()||"",d=a.querySelector(".lv-ai-custom-model-input")?.value.trim()||void 0,m=a.querySelector(".lv-ai-ollama-url-input")?.value.trim()||void 0,b=!!a.querySelector(".lv-ai-public-free-toggle")?.checked;y&&(typeof _=="function"?Promise.resolve(_(y)):Fn(y)).then(O=>{if(O?.ok){try{if(typeof Me<"u"){let Z=Me.getItem("lv_ai_router_config_v1");if(Z){let ie=JSON.parse(Z);ie?.userCustom&&"apiKey"in ie.userCustom&&(delete ie.userCustom.apiKey,ie.userCustom.hasSecret=!0,Me.setItem("lv_ai_router_config_v1",JSON.stringify(ie)))}}}catch{}let te=c();te?.userCustom&&delete te.userCustom.apiKey,te.userCustom={...te.userCustom||{},hasSecret:!0,secretSlot:"lv_ai_secret_tier2_apikey"},C(te),Q&&(Q.value="",Q.placeholder="•••••••• (已安全存入思源密钥库，留空保持不变)",Q.setAttribute("data-has-secret","true"))}}).catch(()=>{});let $=!!(typeof f<"u"&&f.hasTier2SecretConfigured?.());k.preferredProvider=I==="auto"?void 0:I,k.userCustom={...k.userCustom||{},baseUrl:G,model:d,hasSecret:$,secretSlot:"lv_ai_secret_tier2_apikey"},delete k.userCustom.apiKey,k.ollama={...k.ollama||{},baseUrl:m||"http://127.0.0.1:11434"},k.publicFree={...k.publicFree||{},enabled:b},C(k),ne("✓ AI 调度配置已更新")}},W=()=>{if(!T||typeof a.querySelector!="function")return;let c=q.getAiHubUi?.();if(c&&typeof c.attachAiHubEventListeners=="function"){c.attachAiHubEventListeners(a,oe,ne);return}typeof q.loadAiHubUi=="function"&&q.loadAiHubUi().then(C=>{if(!C||!a.isConnected||!T)return;let _=a.querySelector(".lv-pop-ai-hub-slot");if(_){let k=typeof f<"u"&&f.loadAiRouterConfig?f.loadAiRouterConfig():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},I=k.preferredProvider||"auto";_.innerHTML=`${C.buildAiWaterfallFlowchartHtml(I)}
${C.buildAiTierCardsHtml(k,!0)}`}C.attachAiHubEventListeners?.(a,oe,ne)}).catch(()=>{let C=a.querySelector(".lv-pop-ai-hub-loading");C&&(C.textContent="⚠️ 暂无法加载 AI 调度中枢，请稍后重试。")})},X=()=>{if(typeof a.querySelector=="function")try{let c=a.querySelector(".lv-pop-today-ticker");if(c&&c.parentNode){let C=g.createElement("div");C.innerHTML=qo(Ft(i));let _=C.firstElementChild;_&&Qn(()=>{try{c.isConnected&&_.isConnected===!1&&c.parentNode&&c.parentNode.replaceChild(_,c)}catch{}})}}catch{}},ue=()=>{if(typeof a.querySelector=="function")try{let c=a.querySelector(".lv-pop-actions-drawer");c&&(c.innerHTML=$o(i[B],L))}catch{}},ye=()=>{if(typeof a.querySelectorAll=="function")try{a.querySelectorAll(".lv-pop-tile").forEach((C,_)=>{if(_===B){if(C.classList&&typeof C.classList.add=="function"&&C.classList.add("lv-pop-tile-focused"),typeof C.scrollIntoView=="function")try{C.scrollIntoView({block:"nearest"})}catch{}}else C.classList&&typeof C.classList.remove=="function"&&C.classList.remove("lv-pop-tile-focused")}),ue()}catch{}},Ee=()=>{let c=typeof a.querySelector=="function"?a.querySelector(".lv-pop-actions-drawer"):null;c?.addEventListener("mouseenter",()=>{ae=!0}),c?.addEventListener("mouseleave",()=>{ae=!1})},Le=()=>{if(typeof a.querySelector!="function")return;let c=a.querySelector(".lv-pop-search-input"),C=a.querySelector(".lv-pop-search-clear"),_=a.querySelector(".lv-pop-search-bar .lv-pop-kbd"),k=a.querySelector(".lv-pop-search-history"),I=a.querySelector(".lv-pop-omni-results"),G=a.querySelector(".lv-pop-grid, .lv-pop-list");if(!c||!I)return;let Q=()=>{if(!k)return;let y=ln();if(!y.length||c.value.trim()){k.classList?.remove?.("visible"),k.innerHTML="";return}k.innerHTML='<span class="lv-pop-strip-label">最近:</span>'+y.slice(0,5).map(d=>`<button type="button" class="lv-pop-strip-chip lv-pop-hist-chip" data-kw="${M(d)}">${M(d)}</button>`).join(""),k.classList?.add?.("visible")};c.addEventListener("focus",()=>{c.value.trim()||Q()}),c.addEventListener("blur",()=>{(typeof f<"u"?f.setTimeout:ke)(()=>{try{k?.classList?.remove?.("visible")}catch{}},160)}),C?.addEventListener("click",y=>{y.stopPropagation(),c.value="",c.dispatchEvent(new He("input")),c.focus()}),k?.addEventListener("click",y=>{let d=y.target?.closest(".lv-pop-hist-chip");if(!d)return;y.stopPropagation();let m=d.getAttribute("data-kw")||"";m&&(c.value=m,c.dispatchEvent(new He("input")),c.focus())}),c.addEventListener("input",()=>{let y=c.value.trim().toLowerCase(),d=++z;if(F!==null){try{Ae(F)}catch{}F=null}if(C&&C.classList?.toggle?.("visible",!!y),_&&(_.textContent=y?"↵":"/"),!y){v=!1,w=[],I.style.display="none",G&&(G.style.display=x==="list"?"flex":"grid"),ue(),g.activeElement===c&&Q();return}k?.classList?.remove?.("visible"),v=!0,G&&(G.style.display="none"),I.style.display="flex";let m=i.filter(H=>H.name.toLowerCase().includes(y)||H.fullName&&H.fullName.toLowerCase().includes(y)||H.desc&&H.desc.toLowerCase().includes(y)),b=[];i.forEach(H=>{(H.actions||[]).forEach(O=>{O.toLowerCase().includes(y)&&b.push({plugin:H,action:O})})});let $=(H,O)=>{if(d!==z||typeof a.isConnected=="boolean"&&!a.isConnected)return;w=[];let te="";if(/^(查重|对账|冲突|排重|dup|dedup)/i.test(y.trim())){let K=w.length;w.push({label:"全思源文档查重与对账治理",onSelect:()=>{sn(y),be(),yt()}}),te+=`
                      <button type="button" class="lv-pop-hit-item ${K===S?"focused":""}" data-omni-idx="${K}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:rgba(239,68,68,0.12);color:var(--b3-theme-error,#ef4444);flex-shrink:0;">🧹 治理</span>
                          <span style="font-size:12.5px;font-weight:700;color:var(--lv-lp-accent,#2563eb);white-space:nowrap;">全思源文档查重与对账治理工作室</span>
                          <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">同名文档 · 段落去重 · 同步冲突与日记排重</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">打开 ➔</span>
                      </button>
                    `}if(m.forEach(K=>{let se=w.length,xe=Xe(K.id,K.color);w.push({label:K.fullName||K.name,onSelect:()=>{je(K.id),be();try{K.onClick()}catch{}}}),te+=`
                      <button type="button" class="lv-pop-hit-item ${se===S?"focused":""}" data-omni-idx="${se}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:${xe};flex-shrink:0;">插件</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);white-space:nowrap;">${M(K.fullName||K.name)}</span>
                          <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${M(K.desc||"")}</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">启动 ➔</span>
                      </button>
                    `}),b.slice(0,5).forEach(({plugin:K,action:se})=>{let xe=w.length;w.push({label:se,onSelect:()=>{je(K.id),be();try{Se().executeAction(K.id,se)}catch{}}}),te+=`
                      <button type="button" class="lv-pop-hit-item ${xe===S?"focused":""}" data-omni-idx="${xe}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.14);color:var(--b3-theme-success,#059669);flex-shrink:0;">⚡ ${M(K.name)}</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,var(--b3-theme-on-background,#0f172a));overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${M(se)}</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">执行 ➔</span>
                      </button>
                    `}),H.slice(0,12).forEach(K=>{let se=w.length;w.push({label:K.title,onSelect:()=>{sn(y),be(),xo(K)}}),te+=`
                      <button type="button" class="lv-pop-hit-item ${se===S?"focused":""}" data-omni-idx="${se}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;overflow:hidden;">
                          <span style="font-size:10px;font-weight:600;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">${M(K.source||K.badge||"小驴")}</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${M(K.title)}</span>
                          ${K.snippet?`<span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${M(K.snippet)}</span>`:""}
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">直达 ➔</span>
                      </button>
                    `}),S>=w.length&&(S=Math.max(0,w.length-1)),!O.done)te+=`<div style="text-align:center;padding:6px 12px;font-size:11px;color:var(--lv-lp-text-sub,#64748b);">🔍 正在流式检索全生态知识库 (${O.pending} 项进行中)…</div>`;else if(w.length===0){let K=c.value.trim();te=`
                      <div style="text-align:center;padding:22px 16px 12px;font-size:12px;color:var(--lv-lp-text-sub,#64748b);">
                        未在小驴全家桶中穿透检索到与 “<strong style="color:var(--lv-lp-text,#0f172a);">${M(K)}</strong>” 相关的条目
                      </div>
                      <div class="lv-pop-empty-actions" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:0 14px 18px;">
                        <button type="button" class="lv-pop-sub-btn lv-omni-empty-note-btn" data-search-kw="${M(K)}" style="padding:5px 12px;font-size:11.5px;font-weight:600;">⚡ 以此内容一键记事</button>
                        <button type="button" class="lv-pop-sub-btn lv-omni-empty-task-btn" data-search-kw="${M(K)}" style="padding:5px 12px;font-size:11.5px;font-weight:600;">✅ 以此标题新建待办</button>
                      </div>
                    `}I.innerHTML=te;let ie=a.querySelector(".lv-pop-actions-title");ie&&(ie.textContent=O.done?`🔍 全生态万物穿透检索 · 命中 ${w.length} 条 (↑↓ 选择 · ↵ 直达)`:`🔍 正在流式检索… 已命中 ${w.length} 条`)};S=0,$([],{done:!1,pending:1,total:1}),F=Number((typeof f<"u"?f.setTimeout:ke)(()=>{F=null,d===z&&(typeof a.isConnected=="boolean"&&!a.isConnected||po.searchStream(y,(H,O)=>{$(H,O)}).catch(()=>{}))},85))})},N=c=>{let C=[];if(c?.preserveScroll&&typeof a.querySelector=="function")for(let _ of[".lv-pop-grid",".lv-pop-list",".lv-pop-pref-drawer",".lv-pop-inbox-drawer"]){let k=a.querySelector(_);k&&k.scrollTop>0&&C.push({sel:_,top:k.scrollTop})}if(c?.refreshItems){let _=new Map(i.map(k=>[k.id,k.badge]));s=Se().getItems(),i=s.filter(k=>k.state!=="hidden"),i.forEach(k=>{let I=_.get(k.id);I&&!k.badge&&(k.badge=I)}),R=i.length>0&&i.every(k=>k.state==="pinned"),B=Math.max(0,Math.min(B,Math.max(0,i.length-1)))}if(v=!1,w=[],ae=!1,a.classList?.add?.("lv-popover-settled"),Qn(()=>{a.innerHTML=En(i,R,{view:x,focusedIndex:B,showPrefDrawer:T,showInboxDrawer:A,inboxFilter:P,actionLimit:L,allItems:s})}),ye(),Le(),Ee(),j(),W(),C.length&&typeof a.querySelector=="function")for(let{sel:_,top:k}of C){let I=a.querySelector(_);I&&(I.scrollTop=k)}};if(a.innerHTML=En(i,R,{view:x,focusedIndex:B,showPrefDrawer:T,showInboxDrawer:A,inboxFilter:P,actionLimit:L,allItems:s}),ye(),Le(),Ee(),j(),W(),J.forEach(({item:c,promise:C})=>{C.then(_=>{if(_&&typeof _=="string"){if(c.badge=_,typeof a.querySelector=="function"){let k=a.querySelector(`[data-id="${c.id}"]`);if(k){let I=k.querySelector(".lv-pop-badge");I||(I=g.createElement("span"),I.className=`lv-pop-badge ${c.badgeType?`lv-badge-${c.badgeType}`:"lv-badge-primary"}`,k.appendChild(I)),I.textContent=_}X()}ze()}else!_&&c.badge&&(c.badge=void 0,typeof a.querySelector=="function"&&(a.querySelector(`[data-id="${c.id}"]`)?.querySelector(".lv-pop-badge")?.remove(),X()),ze())}).catch(()=>{})}),typeof a.addEventListener=="function"){a.addEventListener("change",k=>{let I=k.target;if(!I||typeof I.closest!="function")return;let G=I.closest(".lv-pop-state-select");if(G){let Z=G.getAttribute("data-state-id"),ie=G.value;Z&&(ie==="pinned"||ie==="docked"||ie==="hidden")&&(Se().setPluginState(Z,ie),tt(),N({preserveScroll:!0,refreshItems:!0}),ne("✓ 图标状态已更新"));return}let Q=I.closest(".lv-pop-rule-toggle");if(Q){let Z=Q.getAttribute("data-rule-id");Z&&(jt.toggleRule(Z,!!Q.checked),ne(Q.checked?"✓ 规则已启用":"✓ 规则已停用"));return}let y=I.closest(".lv-pop-mobile-mode-select");if(y){let Z=y.value;(Z==="both"||Z==="ball"||Z==="topbar"||Z==="none")&&(rn(Z),ne("✓ 入口形态已保存"));return}let d=I.closest(".lv-pop-lifelog-cats-input");if(d){let Z=d.value.split(/[,，]/).map(ie=>ie.trim()).filter(Boolean);Z.length>0&&($e({lifeLogCategories:Z}),ne("✓ 分类已保存"));return}let m=I.closest(".lv-pop-notebook-select");if(m){let Z=m.value.trim();$e({lifeLogNotebookId:Z||void 0,diaryNotebookId:Z||void 0,quickNoteNotebookId:Z||void 0}),Z&&Ge().then(ie=>{let K=ie.find(xe=>xe.id===Z),se=m.selectedOptions?.[0];K&&se&&(se.textContent=`📔 ${K.name}`)}).catch(()=>{}),ne("✓ 日记本已保存");return}let b=I.closest(".lv-ai-pref-provider-select"),$=I.closest(".lv-ai-custom-url-input"),H=I.closest(".lv-ai-custom-key-input"),O=I.closest(".lv-ai-custom-model-input"),te=I.closest(".lv-ai-ollama-url-input");if(b||$||H||O||te){oe();return}}),a.addEventListener("click",k=>{let I=k.target;if(!I||typeof I.closest!="function")return;if(I.closest(".lv-pop-restore-hidden-btn")){k.stopPropagation(),Un(),N({preserveScroll:!1,refreshItems:!0}),ne("✓ 已恢复显示全部隐藏插件");return}let Q=I.closest(".lv-pop-order-up-btn");if(Q){k.stopPropagation();let U=Q.getAttribute("data-order-id");U&&Se().movePluginOrder?.(U,"up")&&(N({preserveScroll:!0,refreshItems:!0}),ne("✓ 磁贴已上移"));return}let y=I.closest(".lv-pop-order-down-btn");if(y){k.stopPropagation();let U=y.getAttribute("data-order-id");U&&Se().movePluginOrder?.(U,"down")&&(N({preserveScroll:!0,refreshItems:!0}),ne("✓ 磁贴已下移"));return}if(I.closest(".lv-pop-reset-order-btn")){k.stopPropagation(),Se().resetPluginOrder?.(),N({preserveScroll:!0,refreshItems:!0}),ne("✓ 已恢复默认顺序");return}if(I.closest(".lv-test-ai-btn")){k.stopPropagation();let U=a.querySelector(".lv-ai-test-badge");U&&(U.textContent="⏳ 测速中...",U.style.color="var(--lv-lp-accent,#2563eb)");let ce=f.getSharedAiRouter?f.getSharedAiRouter():null;if(!ce){U&&(U.textContent="未检测到调度中枢",U.style.color="#ef4444");return}ce.chat({messages:[{role:"user",content:"ping"}],taskType:"chat",timeoutMs:6e3}).then(pe=>{if(U)if(pe.ok){let _e=pe.provider==="siyuan"?"思源智能体":pe.provider==="user_custom"?"自定义Key":pe.provider==="ollama"?"本地Ollama":pe.provider==="public_free"?"免费公用池":"离线规则";U.textContent=`✓ ${_e} (${pe.latencyMs}ms)`,U.style.color="#10b981"}else U.textContent=`✗ 测试失败: ${pe.error||"超时"}`,U.style.color="#ef4444"}).catch(pe=>{U&&(U.textContent=`✗ 异常: ${pe?.message||String(pe)}`,U.style.color="#ef4444")});return}if(I.closest(".lv-quick-note-btn")){k.stopPropagation(),Ze();return}if(I.closest(".lv-quick-lifelog-btn")){k.stopPropagation(),Mt();return}let H=I.closest(".lv-quick-clip-btn");if(H){k.stopPropagation(),H.setAttribute("data-busy","true"),Xt().finally(()=>{try{H.removeAttribute("data-busy")}catch{}});return}let O=I.closest(".lv-quick-diary-bottom-btn");if(O){k.stopPropagation(),O.setAttribute("data-busy","true"),Je().finally(()=>{try{O.removeAttribute("data-busy")}catch{}});return}if(I.closest(".lv-quick-task-mgr-btn")){k.stopPropagation(),Qt();return}let Z=I.closest(".lv-quick-new-task-btn");if(Z){k.stopPropagation(),Z.setAttribute("data-busy","true"),Zt().finally(()=>{try{Z.removeAttribute("data-busy")}catch{}});return}let ie=I.closest(".lv-quick-random-walk-btn");if(ie){k.stopPropagation(),ie.setAttribute("data-busy","true"),It().finally(()=>{try{ie.removeAttribute("data-busy")}catch{}});return}let K=I.closest(".lv-quick-reload-btn");if(K){k.stopPropagation(),K.setAttribute("data-busy","true"),Tn().finally(()=>{try{K.removeAttribute("data-busy")}catch{}});return}let se=I.closest(".lv-inbox-filter-btn");if(se){k.stopPropagation();let U=se.getAttribute("data-inbox-filter");(U==="all"||U==="unread"||U==="alert"||U==="siyuan")&&(P=U,N({preserveScroll:!0}));return}let xe=I.closest(".lv-pop-view-tab[data-view]");if(xe){k.stopPropagation();let U=xe.getAttribute("data-view")==="list"?"list":"grid";U!==x&&(x=U,na(U),N());return}if(I.closest(".lv-pop-focus-btn")){if(k.stopPropagation(),rt())on(),D.capsule({source:"罗盘",message:"已退出全局专注模式",duration:2e3,archive:!1});else{let U=new Y,ce=new Y(U);ce.setHours(23,0,0,0),ce.getTime()<=U.getTime()&&ce.setTime(U.getTime()+2*36e5),nn(ce.getTime()),D.capsule({source:"罗盘",message:`已开启专注模式至 ${ce.toTimeString().slice(0,5)}`,duration:2500,archive:!1})}ze(),N({preserveScroll:!0});return}if(I.closest(".lv-pop-inbox-btn")){k.stopPropagation(),A=!A,A&&(T=!1),N();return}if(I.closest(".lv-inbox-mark-all-btn")){k.stopPropagation(),D.markAllRead(),ze(),N({preserveScroll:!0}),D.capsule({source:"通知中心",message:"✓ 已全部标为已读",duration:1600,archive:!1});return}if(I.closest(".lv-inbox-clear-btn")){k.stopPropagation(),D.clearHistory(),ze(),N(),D.capsule({source:"通知中心",message:"✓ 已清空通知历史",duration:1600,archive:!1});return}let le=I.closest(".lv-inbox-diag-btn");if(le){k.stopPropagation();let U=le.textContent||"🩺 诊断";le.textContent="…收集",(async()=>{try{let ce=await zt.buildDiagnosticReport(),pe=await wt(ce);le.textContent=pe?"✓ 已复制":"✗ 复制失败",D.capsule({source:"通知中心",message:pe?`🩺 诊断报告已复制，请发 QQ 群 ${Ke} 或邮箱 ${Dt}`:`🩺 报告复制失败，请截图发 QQ 群 ${Ke}`,duration:3e3,archive:!1})}catch(ce){le.textContent="✗ 复制失败",D.capsule({source:"通知中心",message:`🩺 诊断报告生成失败：${ce instanceof Error?ce.message:"未知错误"}（可截图反馈至 QQ 群 ${Ke}）`,duration:3e3,archive:!1})}finally{ke(()=>{try{le.textContent=U}catch{}},1800)}})();return}let qe=I.closest(".lv-inbox-copy-btn");if(qe){k.stopPropagation();let U=qe.getAttribute("data-inbox-id"),ce=D.getHistory().find(pe=>pe.id===U);if(ce){let pe=`${ce.source?`[${ce.source}] `:""}${ce.title?`${ce.title}: `:""}${ce.message||""}`.trim();wt(pe).then(_e=>{_e&&(qe.textContent="✓ 已复制",ke(()=>{try{qe.textContent="复制"}catch{}},1200))})}return}let me=I.closest(".lv-inbox-action-btn");if(me){k.stopPropagation();let U=me.getAttribute("data-inbox-id");U&&D.markRead(U);let ce=D.getHistory().find(pe=>pe.id===U);if(ce&&ce.action?.onClick){be();try{ce.action.onClick()}catch(pe){console.warn("[LvNotify] 通知行动执行失败:",pe)}}return}let we=I.closest(".lv-inbox-item.unread");if(we){k.stopPropagation();let U=we.getAttribute("data-inbox-id");U&&(D.markRead(U),ze(),N({preserveScroll:!0}));return}if(I.closest(".lv-pop-pref-btn")){k.stopPropagation(),be(),Dn();return}let At=I.closest(".lv-pop-unmute-btn");if(At){k.stopPropagation();let U=At.getAttribute("data-unmute-cat");U&&(D.clearCategoryMute(U),D.capsule({source:"免打扰",message:`已恢复「${U}」的正常通知提醒`,duration:2e3,archive:!1}),N({preserveScroll:!0}),ne("✓ 已解除静音"));return}if(I.closest(".lv-pop-actions-limit-btn")){k.stopPropagation(),L=L==="all"?3:"all",aa(L),ue();return}let _n=I.closest(".lv-pop-action-row");if(_n){k.stopPropagation();let U=_n.getAttribute("data-action-plugin"),ce=_n.getAttribute("data-action-name");if(U&&ce){je(U),be();try{Se().executeAction(U,ce)}catch(pe){Qe("二级行动失败",pe)}}return}let Ro=I.closest(".lv-omni-empty-note-btn");if(Ro){k.stopPropagation();let U=Ro.getAttribute("data-search-kw")||"";be(),Ze(U);return}let jo=I.closest(".lv-omni-empty-task-btn");if(jo){k.stopPropagation();let U=jo.getAttribute("data-search-kw")||"";be(),Ze("- [ ] "+U);return}let Fo=I.closest(".lv-pop-hit-item");if(Fo){k.stopPropagation();let U=parseInt(Fo.getAttribute("data-omni-idx")||"0",10),ce=w[U];ce&&ce.onSelect();return}let Ko=I.closest(".lv-pop-strip-chip:not(.lv-pop-hist-chip), .lv-pop-today-card, .lv-pop-ticker-pill");if(Ko){k.stopPropagation();let U=Ko.getAttribute("data-recent-id"),ce=i.find(pe=>pe.id===U);if(ce){je(ce.id),be();try{ce.onClick()}catch(pe){Qe("快捷启动失败",pe)}}return}let Bn=I.closest(".lv-pop-diary-btn");if(Bn){k.stopPropagation(),Bn.setAttribute("data-busy","true"),yn().finally(()=>{try{Bn.removeAttribute("data-busy")}catch{}be()});return}let On=I.closest(".lv-pop-backup-btn");if(On){k.stopPropagation(),On.setAttribute("data-busy","true"),D.capsule({source:"罗盘",message:"💾 正在打包小驴全家桶联合备份…",duration:2200,archive:!1}),(async()=>{try{let U=await an.exportFull(),ce=new Blob([JSON.stringify(U,null,2)],{type:"application/json;charset=utf-8"}),pe=URL.createObjectURL(ce),_e=g.createElement("a");_e.href=pe,_e.download=`xiaolv-ecosystem-backup-${et()}.json`,g.body.appendChild(_e),_e.click(),_e.remove(),ke(()=>URL.revokeObjectURL(pe),1e3);let Ht=U.failed?.length??0;D.capsule({source:"罗盘",message:Ht>0?`已发起部分备份下载：${Object.keys(U.plugins).length} 项成功，${Ht} 项失败；详见备份清单`:"💾 已发起小驴联合备份下载，请核对下载文件",duration:4e3,level:Ht>0?"warn":"success"})}catch{D.card({source:"罗盘",level:"error",message:"备份导出失败，尚未生成可下载文件，请重试",duration:5e3})}finally{try{On.removeAttribute("data-busy")}catch{}be()}})();return}if(I.closest(".lv-pop-restore-btn")){k.stopPropagation(),An();return}if(I.closest(".lv-pop-store-btn")){k.stopPropagation(),be(),Pe.openStoreDialog();return}if(I.closest(".lv-pop-dedup-btn")){k.stopPropagation(),yt();return}if(I.closest(".lv-pop-sponsor-btn")){k.stopPropagation(),be(),Nn();return}if(I.closest(".lv-pop-join-qq-btn")){k.stopPropagation(),zn();return}if(I.closest(".lv-pop-toggle-all-btn")){k.stopPropagation();let U=R?"docked":"pinned";for(let pe of i)Se().setPluginState(pe.id,U);tt(),N({preserveScroll:!0,refreshItems:!0});let ce=Math.max(0,(s?.length||0)-i.length);D.capsule({source:"罗盘",message:U==="pinned"?ce>0?`📌 已将可见插件平铺至顶栏（${ce} 个隐藏插件保持隐藏）`:"📌 已将全部插件平铺至顶栏":"🧭 已将插件收敛回小驴罗盘",duration:1800,archive:!1});return}let Uo=I.closest(".lv-pop-pin-btn");if(Uo){k.stopPropagation();let U=Uo.getAttribute("data-pin-id");if(U){let pe=(Kn()[U]||"docked")==="pinned"?"docked":"pinned";Se().setPluginState(U,pe),tt(),N({preserveScroll:!0,refreshItems:!0});let _e=i.find(Ht=>Ht.id===U);D.capsule({source:"罗盘",message:pe==="pinned"?`📌 已置顶「${_e?.name||U}」到顶栏`:`📥 已将「${_e?.name||U}」收敛至罗盘`,duration:1600,archive:!1})}return}if(I.closest(".lv-pop-close-btn")){k.stopPropagation(),be();return}let Wo=I.closest(".lv-pop-tile");if(Wo){let U=Wo.getAttribute("data-idx");if(U!==null){let ce=parseInt(U,10),pe=i[ce];if(pe){je(pe.id),be();try{pe.onClick()}catch(_e){Qe("启动失败",_e)}}}}});let c=null,C=-1,_=()=>{if(c!==null){try{Ae(c)}catch{}c=null}C=-1};a.addEventListener("mousemove",k=>{if(ae){_();return}let I=k.target;if(!I||typeof I.closest!="function")return;if(I.closest(".lv-pop-actions-drawer")){_();return}let G=I.closest(".lv-pop-tile");if(G){let Q=G.getAttribute("data-idx");if(Q!==null){let y=parseInt(Q,10);if(y>=0&&y<i.length&&y!==B){if(C===y&&c!==null)return;_(),C=y;let d=typeof f<"u"&&typeof f.setTimeout=="function"?f.setTimeout.bind(f):ke;c=Number(d(()=>{c=null,!ae&&a.isConnected&&y!==B&&(B=y,ye())},80))}else y===B&&_()}}else _()}),a.addEventListener("mouseleave",_),a.addEventListener("contextmenu",k=>{let G=k.target?.closest?.(".lv-pop-tile");if(G){k.preventDefault(),k.stopPropagation();let Q=G.getAttribute("data-idx");Q!==null&&(B=parseInt(Q,10),ye(),ae=!0)}})}let V=Ue();V.desktopPopoverKeyDownHandler=c=>{if(!c||typeof c.key!="string"||c.isComposing||c.keyCode===229)return;if(c.key==="Escape"){let y=Ne?.top?.();if(c.defaultPrevented||y&&y.id!=="lv-desktop-launchpad-popover")return;try{c.preventDefault(),c.stopPropagation()}catch{}if(v&&typeof a.querySelector=="function"){let d=a.querySelector(".lv-pop-search-input");if(d&&d.value){d.value="",d.dispatchEvent(new He("input"));return}}if(T||A){T=!1,A=!1,N();return}be();return}if(c.key==="Tab"){let y=Array.from(a.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')).filter(b=>b.offsetParent!==null||b===g.activeElement);if(y.length===0)return;try{c.preventDefault(),c.stopPropagation()}catch{}let d=y.indexOf(g.activeElement),m;d===-1?m=0:m=(d+(c.shiftKey?-1:1)+y.length)%y.length,y[m]?.focus();return}if(v){if(c.key==="ArrowDown"){try{c.preventDefault(),c.stopPropagation()}catch{}w.length>0&&(S=(S+1)%w.length,typeof a.querySelectorAll=="function"&&a.querySelectorAll(".lv-pop-hit-item").forEach((y,d)=>{let m=d===S;if(y.classList.toggle("focused",m),m)try{y.scrollIntoView?.({block:"nearest"})}catch{}}));return}if(c.key==="ArrowUp"){try{c.preventDefault(),c.stopPropagation()}catch{}w.length>0&&(S=(S-1+w.length)%w.length,typeof a.querySelectorAll=="function"&&a.querySelectorAll(".lv-pop-hit-item").forEach((y,d)=>{let m=d===S;if(y.classList.toggle("focused",m),m)try{y.scrollIntoView?.({block:"nearest"})}catch{}}));return}if(c.key==="Enter"){try{c.preventDefault(),c.stopPropagation()}catch{}let y=w[S];y&&y.onSelect();return}return}let C=typeof g<"u"?g.activeElement:null,_=C?.tagName?.toUpperCase(),k=!!(C&&(_==="INPUT"||_==="TEXTAREA"||_==="SELECT"||C.isContentEditable)),I=!!(C?.classList?.contains?.("lv-pop-search-input")&&C.value);if(!k&&c.key==="/"&&!T&&!A&&typeof a.querySelector=="function"){let y=a.querySelector(".lv-pop-search-input");if(y){try{c.preventDefault(),c.stopPropagation()}catch{}y.focus();return}}if(T||A)return;let G=x==="list"?1:i.length>=3?3:2;if(c.key==="ArrowDown"){try{c.preventDefault(),c.stopPropagation()}catch{}ae=!1,B+G<i.length?B+=G:B+1<i.length&&(B+=1),ye();return}if(c.key==="ArrowUp"){try{c.preventDefault(),c.stopPropagation()}catch{}ae=!1,B-G>=0?B-=G:B-1>=0&&(B-=1),ye();return}if(c.key==="ArrowRight"&&!I){try{c.preventDefault(),c.stopPropagation()}catch{}ae=!1,i.length>0&&(B=(B+1)%i.length),ye();return}if(c.key==="ArrowLeft"&&!I){try{c.preventDefault(),c.stopPropagation()}catch{}ae=!1,i.length>0&&(B=(B-1+i.length)%i.length),ye();return}if((c.key==="Enter"||c.key===" "&&!k)&&!I){try{c.preventDefault(),c.stopPropagation()}catch{}let y=i[B];if(y){je(y.id),be();try{y.onClick()}catch(d){Qe("键盘启动失败",d)}}return}if(!k&&(c.key==="p"||c.key==="P")){try{c.preventDefault(),c.stopPropagation()}catch{}let y=i[B];if(y){let m=(Kn()[y.id]||"docked")==="pinned"?"docked":"pinned";Se().setPluginState(y.id,m),tt(),N({preserveScroll:!0,refreshItems:!0})}return}if(!k){if(c.key==="n"||c.key==="N"){try{c.preventDefault(),c.stopPropagation()}catch{}Ze();return}if(c.key==="l"||c.key==="L"){try{c.preventDefault(),c.stopPropagation()}catch{}Mt();return}if(c.key==="v"||c.key==="V"){try{c.preventDefault(),c.stopPropagation()}catch{}Xt();return}if(c.key==="b"||c.key==="B"){try{c.preventDefault(),c.stopPropagation()}catch{}Je();return}if(c.key==="t"||c.key==="T"){try{c.preventDefault(),c.stopPropagation()}catch{}Qt();return}if(c.key==="k"||c.key==="K"){try{c.preventDefault(),c.stopPropagation()}catch{}Zt();return}if(c.key==="w"||c.key==="W"){try{c.preventDefault(),c.stopPropagation()}catch{}It();return}if(c.key==="r"||c.key==="R"){try{c.preventDefault(),c.stopPropagation()}catch{}Tn();return}if(c.key==="d"||c.key==="D"){try{c.preventDefault(),c.stopPropagation()}catch{}yt();return}}let Q=parseInt(c.key,10);if(!k&&!isNaN(Q)&&Q>=1&&Q<=i.length){try{c.preventDefault(),c.stopPropagation()}catch{}let y=i[Q-1];if(y){je(y.id),be();try{y.onClick()}catch(d){Qe("键盘瞬发失败",d)}}return}},typeof f<"u"&&typeof f.addEventListener=="function"&&f.addEventListener("keydown",V.desktopPopoverKeyDownHandler,!0),V.desktopPopoverOutsideClickHandler=c=>{let C=c.target;!en(a,C)&&r&&(en(r,C)||be())};try{Ne?.push?.({id:"lv-desktop-launchpad-popover",type:"menu",layer:"popover",dismiss:()=>{if(v&&typeof a.querySelector=="function"){let c=a.querySelector(".lv-pop-search-input");if(c&&c.value)return c.value="",c.dispatchEvent(new He("input")),"keep"}return T||A?(T=!1,A=!1,N(),"keep"):(be(),!0)}})}catch{}if(V.desktopPopoverOutsideBindTimer!==null){try{typeof f<"u"?f.clearTimeout(V.desktopPopoverOutsideBindTimer):Ae(V.desktopPopoverOutsideBindTimer)}catch{}V.desktopPopoverOutsideBindTimer=null}let ee=typeof f<"u"?f.setTimeout:ke;if(V.desktopPopoverOutsideBindTimer=Number(ee(()=>{V.desktopPopoverOutsideBindTimer=null,!(!V.desktopPopoverOutsideClickHandler||!ea())&&typeof f<"u"&&typeof f.addEventListener=="function"&&f.addEventListener("mousedown",V.desktopPopoverOutsideClickHandler,!0)},50)),V.desktopPopoverResizeHandler=h,typeof f<"u"&&typeof f.addEventListener=="function"&&f.addEventListener("resize",V.desktopPopoverResizeHandler),g.body&&typeof g.body.appendChild=="function"){g.body.appendChild(a);try{typeof f<"u"&&f.__LV_SYNC_NOTICE_AVOIDANCE__?.()}catch{}}}function Oa(t){if(typeof g>"u")return null;let e=g.createElement("div");e.className="lv-sheet-tile",e.setAttribute("role","button"),e.setAttribute("tabindex","0"),e.setAttribute("aria-label",t.fullName||t.name),e.setAttribute("aria-expanded","false");let n=to(t.svgIcon),o=t.color&&!t.color.startsWith("var(--lv-brand")?t.color:un[t.id];if(o&&e.style&&typeof e.style.setProperty=="function")try{e.style.setProperty("--tile-brand",o)}catch{}if(n){let h=g.createElement("span");h.className="lv-sheet-tile-icon",o&&(h.style.color=o),h.innerHTML=`<svg aria-hidden="true" style="fill:none!important;stroke:currentColor!important;"><use xlink:href="${n}" href="${n}"></use></svg>`,e.appendChild(h)}else if(fo[t.id]){let h=g.createElement("span");h.className="lv-sheet-tile-icon",o&&(h.style.color=o),h.innerHTML=Kt(t.id,18),e.appendChild(h)}else{let h=g.createElement("span");h.className="lv-sheet-tile-dot",o&&(h.style.background=o),e.appendChild(h)}let l=g.createElement("span");l.className="lv-sheet-tile-name",l.textContent=t.fullName||t.name,e.appendChild(l);let r=g.createElement("span");if(r.className="lv-sheet-tile-desc",r.textContent=t.desc||"",e.appendChild(r),t.badge){let h=g.createElement("span");h.className="lv-sheet-tile-badge",t.badgeType==="success"?h.classList.add("lv-sheet-tile-badge--success"):(t.badgeType==="warn"||t.badgeType==="error")&&h.classList.add("lv-sheet-tile-badge--warn"),h.textContent=t.badge,e.appendChild(h)}let s=!1,i,a=()=>{i!==void 0&&(f.clearTimeout(i),i=void 0)},u=()=>{a(),i=f.setTimeout(()=>{s=!1,i=void 0},1500)};e.addEventListener("click",h=>{if(s){s=!1,a(),h.preventDefault(),h.stopPropagation();return}de(8),je(t.id),fe(),_t();try{t.onClick()}catch(x){Qe("磁贴唤起失败",x)}}),e.addEventListener("keydown",h=>{let x=h;x.target===e&&(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),e.click())});let p=()=>{de(14);let h=g.getElementById(Ye);if(!h)return;if(e.classList.contains("lv-sheet-tile--expanded")){e.classList.remove("lv-sheet-tile--expanded"),e.setAttribute("aria-expanded","false"),e.querySelectorAll(".lv-sheet-tile-actions").forEach(T=>T.remove());return}let x=Array.isArray(t.actions)?t.actions.filter(T=>typeof T=="string"&&T.trim()!==""):[];if(x.length===0)return;h.querySelectorAll(".lv-sheet-tile--expanded").forEach(T=>{T.classList.remove("lv-sheet-tile--expanded"),T.setAttribute("aria-expanded","false")}),e.classList.add("lv-sheet-tile--expanded"),e.setAttribute("aria-expanded","true"),h.querySelectorAll(".lv-sheet-tile-actions").forEach(T=>T.remove());let L=g.createElement("span");L.className="lv-sheet-tile-actions";for(let T of x){let A=g.createElement("button");A.type="button",A.className="lv-sheet-action-chip",A.textContent=T,A.addEventListener("click",P=>{P.stopPropagation(),de(8),je(t.id),fe(),_t();try{Se().executeAction(t.id,T)}catch(B){Qe("行动直达失败",B)}}),L.appendChild(A)}e.appendChild(L)};e.addEventListener("contextmenu",h=>{h.preventDefault(),h.stopPropagation(),p()});let E;return e.addEventListener("touchstart",()=>{s=!1,a(),E!==void 0&&f.clearTimeout(E),E=f.setTimeout(()=>{E=void 0,s=!0,p()},500)},{passive:!0}),e.addEventListener("touchend",()=>{E!==void 0&&(f.clearTimeout(E),E=void 0),s&&u()},{passive:!0}),e.addEventListener("touchmove",()=>{E!==void 0&&(f.clearTimeout(E),E=void 0)},{passive:!0}),e.addEventListener("touchcancel",()=>{E!==void 0&&(f.clearTimeout(E),E=void 0),s&&u()},{passive:!0}),e}function Co(){if(typeof g>"u")return;let t=()=>Ao();try{t()}catch(e){console.error("[LvLaunchpad] 移动端弹射坞打开异常，尝试自愈重试:",e),fe(!0);try{t()}catch(n){console.error("[LvLaunchpad] 移动端弹射坞自愈重试仍失败:",n);try{D.capsule({source:"罗盘",message:"罗盘弹射坞打开异常，请查看控制台 [LvLaunchpad] 日志",duration:4e3,level:"error",archive:!1})}catch{}}}}function Ao(){if(typeof g>"u")return;let t=g.getElementById(Ye);if(t)if(t.classList.contains("lv-sheet-closing")){try{t.remove()}catch{}let d=Ue();if(d.sheetCloseTimer!==void 0){try{f.clearTimeout(d.sheetCloseTimer)}catch{}d.sheetCloseTimer=void 0}}else return;pn(),Pt(!0);let e=g.createElement("div");e.id=Ye,e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","小驴罗盘弹射坞"),e.setAttribute("data-prevent-swipe","true");let n=g.createElement("div");n.className="lv-sheet",n.setAttribute("data-prevent-swipe","true"),e.appendChild(n);let o=g.createElement("div");o.className="lv-sheet-handle",o.setAttribute("aria-hidden","true"),n.appendChild(o);let l=Se().getItems(),r=l.filter(d=>d.state!=="hidden");r.sort((d,m)=>(d.state==="pinned"?0:1)-(m.state==="pinned"?0:1));let s=g.createElement("div");s.className="lv-sheet-head";let i=g.createElement("span");i.className="lv-sheet-title",i.textContent="🧭 小驴罗盘",s.appendChild(i);let a=g.createElement("div");a.className="lv-sheet-head-actions";let u=g.createElement("button");u.type="button",u.className="lv-sheet-moon",u.setAttribute("aria-label","专注模式开关");let p=()=>{let d=rt(),m=tn();u.textContent=d?`🌙 ${new Y(m).toTimeString().slice(0,5)}`:"🌙 专注",u.setAttribute("aria-pressed",String(d)),u.title=d?"点击退出专注模式":"开启专注模式（全生态静音至今晚）"};p(),u.addEventListener("click",()=>{if(rt())on(),de(8),D.capsule({source:"罗盘",message:"已退出专注模式",duration:2e3,archive:!1});else{let d=new Y,m=new Y(d);m.setHours(23,0,0,0),m.getTime()<=d.getTime()&&m.setTime(d.getTime()+2*36e5),nn(m.getTime()),de(10),D.capsule({source:"罗盘",message:`已开启专注模式至 ${m.toTimeString().slice(0,5)}，通知将静音留档`,duration:2600,archive:!1})}p(),ze()}),a.appendChild(u);let E=g.createElement("button");E.type="button",E.className="lv-sheet-moon lv-sheet-inbox-btn";let h=D.getUnreadCount();E.textContent=`🔔${h>0?` ${h}`:""}`,E.setAttribute("aria-label","全生态通知中心"),E.title=`通知中心历史 (${h} 未读)`,a.appendChild(E);let x=g.createElement("button");x.type="button",x.className="lv-sheet-moon lv-sheet-pref-btn",x.textContent="⚙",x.setAttribute("aria-label","设置"),x.title="罗盘入口与工作台设置",a.appendChild(x);let L=g.createElement("button");L.type="button",L.className="lv-sheet-close",L.setAttribute("aria-label","关闭"),L.textContent="✕",L.addEventListener("click",()=>fe()),a.appendChild(L),s.appendChild(a),n.appendChild(s);let T=g.createElement("div");T.className="lv-sheet-inbox-panel",T.style.display="none";let A=()=>{T.innerHTML="";let d=D.getHistory(),m=D.getUnreadCount(),b=g.createElement("div");if(b.style.cssText="display:flex;align-items:center;justify-content:space-between;padding-bottom:4px;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));",b.innerHTML=`
          <span style="font-size:12px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">🔔 通知中心 (${m} 未读)</span>
          <div style="display:flex;gap:6px;">
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-diag" title="复制生态诊断报告" style="padding:4px 10px;font-size:11px;">🩺诊断</button>
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-mark" style="padding:4px 10px;font-size:11px;">全读</button>
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-clear" style="padding:4px 10px;font-size:11px;">清空</button>
          </div>
        `,b.querySelector(".lv-mobile-inbox-diag")?.addEventListener("click",()=>{let $=b.querySelector(".lv-mobile-inbox-diag");$&&($.textContent="…收集"),(async()=>{let H=!1,O="生成失败";try{let te=await zt.buildDiagnosticReport();H=await wt(te)}catch(te){O=te instanceof Error?te.message.slice(0,40):"生成失败"}$&&$.isConnected&&($.textContent=H?"✓已复制":`✗${O}`),D.capsule({source:"通知中心",message:H?`🩺 诊断报告已复制，请发 QQ 群 ${Ke} 或邮箱 ${Dt}`:`🩺 报告导出失败，可截图发 QQ 群 ${Ke}`,duration:3e3,archive:!1}),ke(()=>{try{$&&$.isConnected&&($.textContent="🩺诊断")}catch{}},2200)})()}),b.querySelector(".lv-mobile-inbox-mark")?.addEventListener("click",()=>{D.markAllRead(),E.textContent="🔔",A()}),b.querySelector(".lv-mobile-inbox-clear")?.addEventListener("click",()=>{D.clearHistory(),E.textContent="🔔",A()}),T.appendChild(b),d.length===0){let $=g.createElement("div");$.style.cssText="text-align:center;padding:14px;color:var(--lv-lp-text-sub,#64748b);font-size:11.5px;",$.textContent="🌱 今日通知中心暂无消息",T.appendChild($)}else d.slice(0,20).forEach($=>{let H=g.createElement("div");H.style.cssText=`display:flex;flex-direction:column;gap:2px;padding:6px 8px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11px;${$.read?"":"border-left:3px solid var(--lv-lp-accent,#2563eb);cursor:pointer;"}`;let O=($.repeatCount||1)>1?`<span style="font-size:10px;font-weight:700;padding:0 5px;border-radius:999px;background:rgba(245,158,11,0.16);color:#f59e0b;font-variant-numeric:tabular-nums;">×${$.repeatCount}</span>`:"",te=$.title?`<strong style="color:var(--lv-lp-text,#0f172a);">${M($.title)}</strong>`:"";if(H.innerHTML=`
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <div style="display:flex;align-items:center;gap:4px;min-width:0;flex-wrap:wrap;">
                      <span style="font-weight:600;color:var(--lv-lp-accent,#2563eb);">${M($.source||"小驴")}</span>
                      ${te}
                      ${O}
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                      <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-copy" style="min-height:36px;padding:6px 12px;font-size:11.5px;">复制</button>
                      <span style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);font-variant-numeric:tabular-nums;">${go($.createdAt||Y.now())}</span>
                    </div>
                  </div>
                  <div style="color:var(--lv-lp-text,#0f172a);word-break:break-word;">${M($.message)}</div>
                `,H.querySelector(".lv-mobile-inbox-copy")?.addEventListener("click",Z=>{Z.stopPropagation();let ie=Z.currentTarget,K=`${$.source?`[${$.source}] `:""}${$.title?`${$.title}: `:""}${$.message||""}`.trim();wt(K).then(se=>{se&&(ie.textContent="已复制",ke(()=>{try{ie.textContent="复制"}catch{}},1200))})}),$.read||H.addEventListener("click",Z=>{if(Z.target?.closest?.("button"))return;D.markRead($.id);let K=D.getUnreadCount();E.textContent=`🔔${K>0?` ${K}`:""}`,A()}),$.action&&$.action.label){let Z=g.createElement("button");Z.type="button",Z.className="lv-sheet-action-chip",Z.style.cssText="margin-top:4px;align-self:flex-start;padding:4px 10px;font-size:11px;color:var(--lv-lp-accent);",Z.textContent=$.action.label,Z.addEventListener("click",()=>{D.markRead($.id),fe();try{$.action?.onClick?.()}catch{}}),H.appendChild(Z)}T.appendChild(H)})};E.addEventListener("click",()=>{de(8);let d=T.style.display!=="none";T.style.display=d?"none":"flex",E.setAttribute("aria-pressed",String(!d)),d||(P.style.display="none",x.setAttribute("aria-pressed","false"),A())}),n.appendChild(T);let P=g.createElement("div");P.className="lv-sheet-inbox-panel",P.style.display="none";let B=()=>{let d=dt(),m=Fe();P.innerHTML=`
          <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:6px;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));">
            <span style="font-size:12px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">⚙ 手机端入口与工作台设置</span>
            <span class="lv-mobile-pref-saved" style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);">双击悬浮球极速闪记</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;padding:6px 0;font-size:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;">
              <span style="flex-shrink:0;">罗盘入口形态</span>
              <select class="lv-mobile-pref-mode" style="min-height:44px;max-width:58%;min-width:0;padding:4px 8px;border-radius:8px;border:1px solid var(--lv-lp-border-strong);background:var(--lv-lp-card-bg);color:var(--lv-lp-text);font-size:12px;box-sizing:border-box;">
                <option value="both" ${d==="both"?"selected":""}>悬浮球 + 顶栏按钮</option>
                <option value="ball" ${d==="ball"?"selected":""}>仅悬浮球</option>
                <option value="topbar" ${d==="topbar"?"selected":""}>仅顶栏按钮</option>
                <option value="none" ${d==="none"?"selected":""}>隐藏入口</option>
              </select>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;">
              <span style="flex-shrink:0;">LifeLog 分类</span>
              <input type="text" class="lv-mobile-pref-cats b3-text-field" value="${M(m.lifeLogCategories.join(", "))}" style="width:min(185px,58%);min-width:0;min-height:44px;font-size:12px;padding:4px 8px;border-radius:8px;box-sizing:border-box;text-overflow:ellipsis;" />
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;">
              <span style="flex-shrink:0;">日记笔记本</span>
              <select class="lv-mobile-pref-nb-select" style="width:min(185px,58%);min-width:0;min-height:44px;padding:4px 8px;border-radius:8px;border:1px solid var(--lv-lp-border-strong);background:var(--lv-lp-card-bg);color:var(--lv-lp-text);font-size:12px;box-sizing:border-box;text-overflow:ellipsis;">
                <option value="">✨ 自动识别默认日记本</option>
                ${m.lifeLogNotebookId?`<option value="${M(m.lifeLogNotebookId)}" selected>已选: ${M(m.lifeLogNotebookId)}</option>`:""}
              </select>
            </div>
            <button type="button" class="lv-sheet-action-chip lv-mobile-open-full-cfg-btn" style="margin-top:6px;width:100%;min-height:44px;padding:6px 10px;font-size:11.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);border-radius:6px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:4px;">⚙️ 打开全功能分类设置中心 ➔</button>
          </div>
        `,P.querySelector(".lv-mobile-open-full-cfg-btn")?.addEventListener("click",()=>{fe(),Dn("workspace")});let b=(H="✓ 已保存")=>{let O=P.querySelector(".lv-mobile-pref-saved");O&&(O.textContent=H,O.style.color="#10b981",f.setTimeout(()=>{O.isConnected&&(O.textContent="双击悬浮球极速闪记",O.style.color="var(--lv-lp-text-sub,#64748b)")},1500))},$=P.querySelector(".lv-mobile-pref-nb-select");$&&Ge().then(H=>{if(!$.isConnected||!H.length)return;let O=m.lifeLogNotebookId||"";$.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+H.map(te=>`<option value="${M(te.id)}" ${te.id===O?"selected":""}>📔 ${M(te.name)}</option>`).join("")}).catch(()=>{}),P.querySelector(".lv-mobile-pref-mode")?.addEventListener("change",H=>{let O=H.target.value;rn(O),b("✓ 入口已切换")}),P.querySelector(".lv-mobile-pref-cats")?.addEventListener("change",H=>{let O=H.target.value.split(/[,，]/).map(te=>te.trim()).filter(Boolean);O.length>0&&($e({lifeLogCategories:O}),b("✓ 分类已保存"))}),$?.addEventListener("change",H=>{let O=H.target.value.trim();$e({lifeLogNotebookId:O||void 0,diaryNotebookId:O||void 0,quickNoteNotebookId:O||void 0}),b("✓ 日记本已保存")})};x.addEventListener("click",()=>{de(8);let d=P.style.display!=="none";P.style.display=d?"none":"flex",x.setAttribute("aria-pressed",String(!d)),d||(T.style.display="none",E.setAttribute("aria-pressed","false"),B())}),n.appendChild(P);let v=[];r.forEach(d=>{if(typeof d.badgeProvider=="function")try{let m=d.badgeProvider();m instanceof Promise?v.push({item:d,promise:m}):m&&typeof m=="string"?d.badge=m:d.badge=void 0}catch{}});let w=Ce(),S=!!w?.getItem(nt)?.trim(),z=!!w?.getItem(ot)?.trim(),F=S?'<span style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;"></span>':"",ae=z?'<span style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;"></span>':"",re=g.createElement("div");re.className="lv-sheet-quick-grid",re.innerHTML=`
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
    `,re.addEventListener("click",d=>{let b=d.target?.closest(".lv-sheet-quick-card");if(!b)return;let $=b.getAttribute("data-action");de(10),$==="quick-note"?(fe(),Ze()):$==="paste-clip"?(b.setAttribute("data-busy","true"),Xt().finally(()=>{try{b.removeAttribute("data-busy")}catch{}fe()})):$==="lifelog"?(fe(),Mt()):$==="random-walk"?(b.setAttribute("data-busy","true"),It().finally(()=>{try{b.removeAttribute("data-busy")}catch{}fe()})):$==="diary-bottom"?(b.setAttribute("data-busy","true"),Je().finally(()=>{try{b.removeAttribute("data-busy")}catch{}})):$==="task-mgr"?Qt():$==="new-task"?(b.setAttribute("data-busy","true"),Zt().finally(()=>{try{b.removeAttribute("data-busy")}catch{}fe()})):$==="daily-review"&&(b.setAttribute("data-busy","true"),yn().finally(()=>{try{b.removeAttribute("data-busy")}catch{}fe()}))}),n.appendChild(re);let J=g.createElement("div");J.className="lv-sheet-search-wrap";let R=g.createElement("input");R.type="text",R.className="lv-sheet-search b3-text-field",R.placeholder="🔍 搜索全家桶 (习惯 / 切片 / 资产 / 闪卡)…",R.setAttribute("aria-label","全生态穿透搜索");let ne=g.createElement("button");ne.type="button",ne.className="lv-sheet-search-clear",ne.setAttribute("aria-label","清空搜索"),ne.textContent="✕",ne.addEventListener("click",()=>{de(6),R.value="",R.dispatchEvent(new He("input")),R.focus({preventScroll:!0})}),J.appendChild(R),J.appendChild(ne),n.appendChild(J);let j=g.createElement("div");j.className="lv-sheet-results",n.appendChild(j);let oe=g.createElement("div");oe.className="lv-sheet-histrow",oe.style.display="none";let W=()=>{oe.textContent="";let d=ln();if(!d.length||g.activeElement!==R){oe.style.display="none";return}oe.style.display="flex";let m=g.createElement("span");m.className="lv-sheet-histrow-label",m.textContent="最近搜索",oe.appendChild(m);for(let b of d.slice(0,5)){let $=g.createElement("button");$.type="button",$.className="lv-sheet-histrow-chip",$.textContent=b,$.addEventListener("click",()=>{de(6),R.value=b,R.dispatchEvent(new He("input")),R.focus({preventScroll:!0})}),oe.appendChild($)}};R.addEventListener("focus",()=>{R.value.trim()||W()}),R.addEventListener("blur",()=>{f.setTimeout(()=>{g.activeElement!==R&&!R.value.trim()&&(oe.style.display="none")},180)}),n.appendChild(oe);let X=g.createElement("div");X.className="lv-sheet-today-ticker";let ue=0,ye=!1;X.addEventListener("pointerdown",()=>{ue+=1});let Ee=()=>{ue>0&&(ue-=1),ue===0&&ye&&g.getElementById(Ye)&&(ye=!1,Le())};X.addEventListener("pointerup",Ee),X.addEventListener("pointercancel",Ee);let Le=()=>{if(ue>0){ye=!0;return}ye=!1,X.textContent="",Ft(r).metrics.forEach(b=>{let $=b.status==="done",H=g.createElement("button");H.type="button",H.className=`lv-sheet-ticker-pill ${b.status}`,H.setAttribute("aria-label",`${b.name}：${b.label}`);let O=Xe(b.pluginId,b.color),te=$?"✓":b.count>0?String(b.count):b.status==="empty"?"–":"0";H.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${O};"></span><span>${M(b.shortName)}</span><span class="lv-sheet-ticker-val">${te}</span>`,H.addEventListener("click",()=>{de(8);let Z=r.find(ie=>ie.id===b.pluginId);if(Z){je(Z.id),fe();try{Z.onClick()}catch(ie){Qe("今日直达失败",ie)}}}),X.appendChild(H)});let m=new Set(["siyuan-checkin","siyuan-lv-cards","siyuan-home","siyuan-glean"]);for(let b of r){if(m.has(b.id))continue;let $=/(\d+)/.exec(b.badge??"");if($&&Number($[1])>0){let H=g.createElement("button");H.type="button",H.className="lv-sheet-ticker-pill pending",H.setAttribute("aria-label",`今日待办直达 ${b.fullName||b.name}`);let O=Xe(b.id,b.color);H.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${O};"></span><span>${M(b.name)}</span><span class="lv-sheet-ticker-val">${M($[1]||"")}</span>`,H.addEventListener("click",()=>{de(8),je(b.id),fe();try{b.onClick()}catch(te){Qe("今日直达失败",te)}}),X.appendChild(H)}}};Le(),n.appendChild(X),v.forEach(({item:d,promise:m})=>{m.then(b=>{b&&typeof b=="string"?(d.badge=b,g.getElementById(Ye)&&(Le(),ze())):!b&&d.badge&&(d.badge=void 0,g.getElementById(Ye)&&(Le(),ze()))}).catch(()=>{})});let N=g.createElement("div");N.className="lv-sheet-eco-row";let V=[{label:"⚡ 打开雷切切片库",action:()=>{if(!Se().executeAction("siyuan-speed-switch","打开切片库")){let m=f.siyuanSpeedSwitch;m&&typeof m.showSwitcher=="function"&&m.showSwitcher(!0)}}},{label:"💾 全家桶联合备份",action:async()=>{D.capsule({source:"罗盘",message:"💾 正在打包联合备份…",duration:2e3,archive:!1});try{let d=await an.exportFull(),m=JSON.stringify(d,null,2),b=d.failed?.length??0,$=Object.keys(d.plugins||{}).length;if(Re()){let Z=`/temp/xiaolv-backup-${et()}.json`,K=(se=>{let xe=new TextEncoder().encode(se),De="",Te=32768;for(let ve=0;ve<xe.length;ve+=Te){let he=xe.subarray(ve,ve+Te),le="";for(let qe=0;qe<he.length;qe++)le+=String.fromCharCode(he[qe]);De+=le}return btoa(De)})(m);if(!K)throw new Error("base64 encode failed");if(typeof FormData<"u"&&typeof Blob<"u"&&typeof Ve=="function"){let se=new FormData;se.append("path",Z),se.append("isDir","false"),se.append("file",new Blob([m],{type:"application/json;charset=utf-8"}),`xiaolv-backup-${et()}.json`),await vt(se)}else{let se=await ge("/api/file/putFile",{path:Z,file:K,isDir:!1});if(se.code!==0)throw new Error(se.msg||"putFile failed")}D.capsule({source:"罗盘",message:`💾 备份已写入工作空间 ${Z}${b>0?`（${$} 项成功，${b} 项失败）`:""}`,duration:4500,level:b>0?"warn":"success",archive:!1});return}let H=new Blob([m],{type:"application/json;charset=utf-8"}),O=URL.createObjectURL(H),te=g.createElement("a");te.href=O,te.download=`xiaolv-ecosystem-backup-${et()}.json`,g.body.appendChild(te),te.click(),te.remove(),ke(()=>URL.revokeObjectURL(O),1e3),D.capsule({source:"罗盘",message:b>0?`已发起部分备份下载：${$} 项成功，${b} 项失败；详见备份清单`:"💾 联合备份下载已发起",duration:3200,level:b>0?"warn":"success"})}catch{D.capsule({source:"罗盘",message:"备份导出失败，请重试",duration:3e3,level:"error"})}}},{label:"♻️ 从备份恢复",action:async()=>{An()}},{label:"🧹 冲突排查与对账",action:async()=>{yt()}}];for(let d of V){let m=g.createElement("button");m.type="button",m.className="lv-sheet-eco-chip",m.textContent=d.label,m.title=d.label,m.addEventListener("click",()=>{de(8);try{d.action()}catch(b){console.warn("[LvLaunchpad] eco action failed",b)}fe()}),N.appendChild(m)}let ee=0,c;R.addEventListener("input",()=>{let d=++ee,m=R.value.trim();if(c!==void 0){try{f.clearTimeout(c)}catch{}c=void 0}if(ne.classList.toggle("visible",!!m),j.textContent="",!m){W();return}oe.style.display="none";let b=g.createElement("div");b.className="lv-sheet-result-count",b.textContent="🔍 正在流式检索全生态…",j.appendChild(b),c=f.setTimeout(()=>{c=void 0,!(d!==ee||!g.getElementById(Ye))&&po.searchStream(m,($,H)=>{if(d!==ee||!g.getElementById(Ye))return;if(j.textContent="",/^(查重|对账|冲突|排重|dup|dedup)/i.test(m.trim())){let K=g.createElement("button");K.type="button",K.className="lv-sheet-result",K.style.border="1px solid var(--lv-lp-accent, #2563eb)",K.style.background="var(--lv-lp-accent-soft, rgba(37,99,235,0.08))",K.innerHTML=`
                        <span class="lv-sheet-result-badge" style="background:rgba(239,68,68,0.12);color:#ef4444;">🧹 治理</span>
                        <span class="lv-sheet-result-body">
                            <span class="lv-sheet-result-title" style="color:var(--lv-lp-accent,#2563eb);font-weight:700;">全思源文档查重与对账治理</span>
                            <span class="lv-sheet-result-snippet">同名文档 · 段落去重 · 同步冲突与日记排重</span>
                        </span>
                    `,K.onclick=()=>{fe(),yt()},j.appendChild(K)}if($.length>0){let K=g.createElement("div");K.className="lv-sheet-result-count";let se=H.done?"":` · ${H.pending} 项检索中`;K.textContent=($.length>12?`共 ${$.length} 条穿透结果 · 显示前 12 条`:`${$.length} 条穿透结果`)+se,j.appendChild(K)}let te=$.slice(0,12),Z=new Map;for(let K of te){let se=K.source||K.badge||"小驴",xe=Z.get(se);xe?xe.push(K):Z.set(se,[K])}let ie={打卡:"🏃",管家:"🏠",拾遗:"🔖",雷切:"✂️",闪卡:"🎴",考试:"📝",人脉:"👥",常用:"🔤"};for(let[K,se]of Z){let xe=ie[K]||"🔹",De=g.createElement("div");De.className="lv-sheet-result-group",De.textContent=`${xe} ${K} · ${se.length} 条`,j.appendChild(De);for(let Te of se){let ve=g.createElement("button");ve.type="button",ve.className="lv-sheet-result";let he=g.createElement("span");he.className="lv-sheet-result-badge",he.textContent=`${xe} ${K}`,ve.appendChild(he);let le=g.createElement("span");le.className="lv-sheet-result-body";let qe=g.createElement("span");if(qe.className="lv-sheet-result-title",qe.textContent=Te.title,le.appendChild(qe),Te.snippet){let me=g.createElement("span");me.className="lv-sheet-result-snippet",me.textContent=Te.snippet,le.appendChild(me)}ve.appendChild(le),ve.addEventListener("click",()=>{sn(m),fe(),_t(),xo(Te)}),j.appendChild(ve)}}if(!$.length){let K=g.createElement("div");K.className=H.done?"lv-sheet-empty":"lv-sheet-result-count",H.done?(K.innerHTML=`
                            <div style="margin-bottom:8px;">未找到与 “<strong>${M(m)}</strong>” 相关的条目</div>
                            <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
                                <button type="button" class="lv-sheet-action-chip lv-mobile-empty-note" style="padding:4px 10px;font-size:11px;">⚡ 一键记事</button>
                                <button type="button" class="lv-sheet-action-chip lv-mobile-empty-task" style="padding:4px 10px;font-size:11px;">✅ 新建待办</button>
                            </div>
                        `,K.querySelector(".lv-mobile-empty-note")?.addEventListener("click",()=>{fe(),Ze(m)}),K.querySelector(".lv-mobile-empty-task")?.addEventListener("click",()=>{fe(),Ze("- [ ] "+m)})):K.textContent=`🔍 正在流式检索全生态 (${H.pending} 项进行中)…`,j.appendChild(K)}}).catch(()=>{})},85)});let C=cn().map(d=>r.find(m=>m.id===d)).filter(d=>!!d);if(C.length>0){let d=g.createElement("div");d.className="lv-sheet-recent";let m=g.createElement("span");m.className="lv-sheet-recent-label",m.textContent="最近使用",d.appendChild(m);for(let b of C.slice(0,4)){let $=g.createElement("button");$.type="button",$.className="lv-sheet-recent-chip",$.setAttribute("data-recent-id",b.id),$.style.display="inline-flex",$.style.alignItems="center",$.style.gap="5px";let H=Xe(b.id,b.color);$.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${H};"></span><span>${M(b.name||b.fullName||b.id)}</span>`,$.addEventListener("click",()=>{de(8),je(b.id),fe(),_t();try{b.onClick()}catch(O){Qe("最近使用唤起失败",O)}}),d.appendChild($)}n.appendChild(d)}let _=g.createElement("div");_.className=r.length>0&&r.length<=2?"lv-sheet-grid lv-sheet-grid--sparse":"lv-sheet-grid";for(let d of r){let m=Oa(d);m&&_.appendChild(m)}if(!r.length){let d=g.createElement("div");if(d.className="lv-sheet-empty",l.length>0){let m=g.createElement("div");m.textContent=`已隐藏全部 ${l.length} 个已入驻插件`,d.appendChild(m);let b=g.createElement("button");b.type="button",b.className="lv-sheet-restore-hidden-btn",b.textContent="恢复显示全部隐藏插件",b.style.cssText="margin-top:8px;min-height:44px;padding:8px 16px;border-radius:999px;border:none;background:var(--b3-theme-primary,#2563eb);color:#fff;font-size:12.5px;font-weight:600;cursor:pointer;",b.addEventListener("click",()=>{Un(),fe(!0),Co()}),d.appendChild(b)}else d.textContent="尚未有插件入驻罗盘";_.appendChild(d)}if(r.length>0){let d=g.createElement("div");d.className="lv-sheet-subtitle",d.textContent=`${r.length} 个插件入驻 · 长按磁贴展开快捷行动`,n.appendChild(d)}n.appendChild(_),n.appendChild(N),e.addEventListener("keydown",d=>{let m=d,b=m.target;if(b&&(b.tagName==="INPUT"||b.tagName==="TEXTAREA"||b.isContentEditable===!0))return;let $=Number(m.key);if(!Number.isInteger($)||$<1||$>9)return;let O=_.querySelectorAll(".lv-sheet-tile")[$-1];O&&(m.preventDefault(),O.click())});let k=g.createElement("div");k.className="lv-sheet-hint",k.textContent="点击磁贴直达 · 长按展开行动 · 下滑 / 返回键 / 点空白关闭",n.appendChild(k);let I=g.createElement("div");I.className="lv-sheet-community-bar",I.style.cssText="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:8px 16px 12px;margin-top:6px;border-top:1px dashed var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));font-size:11px;color:var(--b3-theme-on-surface);opacity:0.85;",I.innerHTML=`
        <div style="display:flex;align-items:center;gap:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span>💬 反馈群：<strong style="font-family:monospace;">${Ke}</strong></span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" class="lv-sheet-store-btn" style="min-height:44px;background:rgba(99, 102, 241, 0.15);color:var(--lv-lp-store-color,#4f46e5);border:1px solid rgba(99, 102, 241, 0.35);border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:600;cursor:pointer;">📦 块助手</button>
            <button type="button" class="lv-sheet-sponsor-btn" style="min-height:44px;background:rgba(234, 179, 8, 0.15);color:var(--lv-lp-sponsor-color,#b45309);border:1px solid rgba(234, 179, 8, 0.35);border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:600;cursor:pointer;">⚡ 投喂 Token</button>
            <button type="button" class="lv-sheet-join-qq-btn" style="min-height:44px;background:var(--b3-theme-primary);color:#fff;border:none;border-radius:999px;padding:6px 14px;font-size:11.5px;font-weight:600;cursor:pointer;">🚀 加群</button>
        </div>
    `,I.querySelector(".lv-sheet-store-btn")?.addEventListener("click",d=>{d.stopPropagation(),fe(),Pe.openStoreDialog()}),I.querySelector(".lv-sheet-sponsor-btn")?.addEventListener("click",d=>{d.stopPropagation(),Nn()}),I.querySelector(".lv-sheet-join-qq-btn")?.addEventListener("click",d=>{d.stopPropagation(),zn()}),n.appendChild(I),ht(e,d=>{let m=Y.now(),b=d.clientX||0,$=d.clientY||0;if(m-q.getLastMobileTopbarTap().ts<360&&Math.hypot(b-q.getLastMobileTopbarTap().x,$-q.getLastMobileTopbarTap().y)<36){q.setLastMobileTopbarTap({ts:0,x:0,y:0}),de(14),fe(!0),Mt();return}fe()});let G=0,Q=!1,y=()=>{if(Q){Q=!1;try{n.classList.remove("lv-sheet-dragging"),n.style.transform="",n.style.animation=""}catch{}}};n.addEventListener("touchstart",d=>{G=d.touches[0]?.clientY??0},{passive:!0}),n.addEventListener("touchmove",d=>{let b=(d.touches[0]?.clientY??0)-G;if(!Q)if(b>24&&n.scrollTop<=2){Q=!0,n.classList.add("lv-sheet-dragging");try{n.style.animation="none"}catch{}}else return;let $=Math.max(0,b)*.5;try{n.style.transform=`translateY(${$.toFixed(1)}px)`}catch{}},{passive:!0}),n.addEventListener("touchend",d=>{let m=(d.changedTouches[0]?.clientY??0)-G,b=Q;y(),m>60?fe():b&&de(6)},{passive:!0}),n.addEventListener("touchcancel",y,{passive:!0});try{Ne.push({id:"lv-launchpad-mobile-sheet",type:"drawer",layer:"sheet",dismiss:()=>(fe(),!0)})}catch{}try{let d=typeof f<"u"&&f.siyuan?.zIndex;e.style.zIndex=String(typeof d=="number"?Math.max(1080,d+30):1080)}catch{}if(g.body.appendChild(e),Xn(),typeof f<"u"&&f.visualViewport){let d=()=>{let m=f.visualViewport;if(!m||!e.isConnected)return;let b=Math.max(0,f.innerHeight-(m.offsetTop+m.height));b>100?(e.style.top="auto",e.style.bottom=`${b}px`,e.style.height=`${m.height}px`):(e.style.top="",e.style.bottom="",e.style.height="")};f.visualViewport.addEventListener("resize",d),f.visualViewport.addEventListener("scroll",d,{passive:!0}),Ue().sheetViewportCleanup=()=>{f.visualViewport?.removeEventListener("resize",d),f.visualViewport?.removeEventListener("scroll",d),Ue().sheetViewportCleanup=void 0}}if(e.addEventListener("keydown",d=>{let m=d;if(m.key!=="Tab")return;let b=Array.from(e.querySelectorAll("button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])")).filter(O=>!O.hasAttribute("disabled")&&O.offsetParent!==null);if(b.length===0)return;let $=b[0],H=b[b.length-1];!$||!H||(m.shiftKey&&g.activeElement===$?(m.preventDefault(),H.focus({preventScroll:!0})):!m.shiftKey&&g.activeElement===H&&(m.preventDefault(),$.focus({preventScroll:!0})))}),!Re())try{R.focus({preventScroll:!0})}catch{}ia(),de(8)}function Ho(t){try{let e=f,n=[e?.siyuan?.ws?.app?.plugins,e?.siyuan?.plugins,e?.app?.plugins];for(let o of n)if(Array.isArray(o)){let l=o.find(r=>r?.name===t);if(l)return l}}catch{}return null}function Do(){if(!(typeof g>"u")){try{let t=g.querySelector("#barSetting");if(t){t.click(),f.setTimeout(()=>{try{let e=g.querySelector('.config__tab-item[data-name="bazaar"], .config__tabs .config__tab-item[data-name="bazaar"]');e&&e.click()}catch{}},260);return}}catch{}try{let t=g.createElement("a");t.href="siyuan://settings/bazaar",t.style.display="none",g.body.appendChild(t),t.click(),t.remove()}catch{}}}let qt=-1;function Qt(){be(),fe();let t=[()=>typeof globalThis.__taskHorizonOpenManagerFromTopbarEntry=="function"?globalThis.__taskHorizonOpenManagerFromTopbarEntry()!==!1:!1,()=>{let n=globalThis.__taskHorizonPluginInstance||Ho("siyuan-plugin-task-horizon");return n&&typeof n.openTaskManager=="function"?n.openTaskManager()!==!1:!1},()=>{let n=g.querySelector('[data-task-horizon-window-topbar="1"], [aria-label*="任务管理器"], [title*="任务管理器"], [id*="siyuan-plugin-task-horizon_task-manager"]');return n?(n.click(),!0):!1},()=>{let n=f.TaskHorizon||f.taskHorizon||f.siyuanTaskHorizon;return n&&typeof n.openView=="function"?(n.openView("calendar"),!0):!1}],e=qt>=0&&qt<t.length?[qt,...t.map((n,o)=>o).filter(n=>n!==qt)]:t.map((n,o)=>o);for(let n of e){let o=t[n];if(o)try{if(o()){qt=n;return}}catch{}}try{if(Se().executeAction("siyuan-checkin","查看今日待办")){D.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开今日待办",duration:2200,archive:!1});return}if(Se().executeAction("siyuan-home","打开管家面板")){D.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开小驴管家",duration:2200,archive:!1});return}}catch{}D.capsule({source:"罗盘",message:"请在集市启用「任务管理器 (Task Horizon)」插件",duration:3200,archive:!1,action:{label:"打开集市",onClick:Do}})}let Ln=!1,$t=-1;async function Zt(){if(Ln)return;Ln=!0,be(),fe();let t=[async()=>{let e=globalThis;return typeof e.tmQuickAddOpen=="function"?(await e.tmQuickAddOpen(),!0):typeof e.tmAdd=="function"?(await e.tmAdd(),!0):!1},async()=>{let e=globalThis.__taskHorizonPluginInstance||Ho("siyuan-plugin-task-horizon");return e&&typeof e.openQuickAddTaskWindow=="function"?await e.openQuickAddTaskWindow()!==!1:!1},async()=>{let e=g.querySelector(".tm-topbar-add-btn, .tm-quick-add-btn, [data-action='quick-add'], [onclick*='tmAdd'], [onclick*='tmQuickAddOpen'], [data-tm-floating-tooltip-label='新建任务'], [aria-label*='新建任务'], [title*='新建任务']");return e?(e.click(),!0):!1}];try{let e=$t>=0&&$t<t.length?[$t,...t.map((n,o)=>o).filter(n=>n!==$t)]:t.map((n,o)=>o);for(let n of e){let o=t[n];if(o)try{if(await o()){$t=n;return}}catch{}}try{if(Se().executeAction("siyuan-checkin","快速记事")){D.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开快速记事",duration:2200,archive:!1});return}}catch{}D.capsule({source:"罗盘",message:"未检测到任务管理器",duration:3200,archive:!1,action:{label:"记一条待办",onClick:()=>Ze("- [ ] ")}})}finally{Ln=!1}}let Sn=!1;async function Tn(){if(!Sn){Sn=!0,be(!0),fe(),D.capsule({source:"罗盘",message:"🔄 正在重载思源界面…",duration:1500,archive:!1}),await new Promise(t=>ke(t,60));try{let t=await ge("/api/ui/reloadUI",{});if(t&&t.code===0)return;D.capsule({source:"罗盘",message:"内核重载接口异常，已降级为浏览器刷新",duration:2e3,level:"warn",archive:!1})}catch{}finally{Sn=!1}try{typeof f<"u"&&f.location&&typeof f.location.reload=="function"&&f.location.reload()}catch{}}}let Gt=[],qn=!1;async function It(){if(qn)return;qn=!0,be(),fe();let t=mt()?.id||"",e=new Set(Gt);t&&e.add(t);let n=l=>{let r=l.filter(x=>x&&x.id);if(!r.length)return null;let s=r.filter(x=>!e.has(String(x.id))),i=s.length>0?s:r,a=i[Math.floor(Math.random()*i.length)]||i[0],u=a.content||a.hpath||"未命名笔记",p=String(u).split("/").pop()||"笔记",E=String(a.hpath||"").split("/").filter(Boolean),h=E.length>1?E.slice(0,-1).join("/"):void 0;return{id:String(a.id),title:p,folder:h}},o=async(l,r,s="漫步",i,a="")=>{if(!await We(l))return!1;Gt.push(l),Gt.length>12&&Gt.shift();let p=i?` · ${i.slice(0,18)}`:"";D.capsule({source:s,message:`🎲 ${a}《${r.slice(0,18)}》${p}`,duration:3800,archive:!1,action:{label:"换一篇",onClick:()=>{It()}}});try{ct().record({category:"note",source:"罗盘",title:`漫步至《${r.slice(0,20)}》`,linkBlockId:l})}catch{}return!0};try{try{let x=await ge("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' AND length(trim(content)) > 0 AND updated > strftime('%Y%m%d%H%M%S','now','-90 days') AND hpath NOT LIKE '%/templates%' AND hpath NOT LIKE '%/模板%' ORDER BY random() LIMIT 12"}),L=Array.isArray(x?.data)?n(x.data):null;if(L&&await o(L.id,L.title,"漫步",L.folder,"近期 · "))return}catch{}let r=await ge("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' AND length(trim(content)) > 0 AND hpath NOT LIKE '%/templates%' AND hpath NOT LIKE '%/模板%' ORDER BY random() LIMIT 12"}),s=Array.isArray(r?.data)?n(r.data):null;if(s&&await o(s.id,s.title,"漫步",s.folder))return;let a=await ge("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' ORDER BY random() LIMIT 12"}),u=Array.isArray(a?.data)?n(a.data):null;if(u&&await o(u.id,u.title,"漫步",u.folder))return;let p=typeof f<"u"?f.siyuanContacts:null;if(p&&typeof p.searchPeople=="function")try{let h=await p.searchPeople("");if(Array.isArray(h)&&h.length>0){let x=h.filter(A=>A?.docId),L=x.filter(A=>!e.has(String(A.docId))),T=L.length>0?L:x;if(T.length>0){let A=T[Math.floor(Math.random()*T.length)],P=A.name?`人脉·${A.name}`:"人脉档案";if(await o(String(A.docId),P,"人脉漫步"))return}}}catch{}let E=await ge("/api/filetree/searchDocs",{k:""});if(Array.isArray(E?.data)&&E.data.length>0){let h=E.data.filter(L=>L?.path&&!/\/(templates|模板)\//i.test(String(L.hPath||L.path))).map(L=>({id:String(L.path).replace(/^.*\//,"").replace(/\.sy$/i,""),content:String(L.hPath||L.path).split("/").pop()||"笔记",hpath:L.hPath})),x=n(h);if(x&&await o(x.id,x.title,"漫步",x.folder))return}D.capsule({source:"漫步",message:"当前知识库与人脉库暂无可漫游的文档",duration:2400,level:"warn",archive:!1})}catch(l){console.warn("[LvLaunchpad] 随机漫步查询失败:",l),D.capsule({source:"漫步",message:"随机漫步查询异常，请稍后重试",duration:2400,level:"warn",archive:!1})}finally{qn=!1}}let $n=!1,In="",Mn=0;function Cn(t,e){let n=t.split(/\r?\n/).map(o=>o.trim()).filter(Boolean);if(n.length>1&&n.every(o=>/^https?:\/\/\S+$/i.test(o)))return n.map(o=>`- **${e}** 🔗 [${o}](${o})`).join(`
`);if(/^https?:\/\/\S+$/i.test(t))return`- **${e}** 🔗 [${t}](${t})`;if(t.includes(`
`)){let o=t.split(/\r?\n/);return`- **${e}** 📋 剪贴速记：
`+o.map(l=>`  ${l.trim()?"> "+l:">"}`).join(`
`)}return`- **${e}** 📋 ${t}`}async function Ra(){try{let e=(typeof f<"u"?f.require?.("electron"):null)?.clipboard?.readImage?.();if(!e||typeof e.isEmpty=="function"&&e.isEmpty())return null;let n=typeof e.toPNG=="function"?e.toPNG():null,o=globalThis.Buffer;if(!n||!o?.from)return null;let l=String(o.from(n).toString("base64")||"");if(!l)return null;let r=new Y,i=`lv-clip-${`${r.getFullYear()}${String(r.getMonth()+1).padStart(2,"0")}${String(r.getDate()).padStart(2,"0")}-${String(r.getHours()).padStart(2,"0")}${String(r.getMinutes()).padStart(2,"0")}${String(r.getSeconds()).padStart(2,"0")}`}.png`;return(await ge("/api/file/putFile",{path:`/assets/${i}`,file:l,isDir:!1})).code!==0?null:`![剪贴图片](assets/${i})`}catch{return null}}async function No(t,e,n){try{if(typeof g>"u")return null;let o=await new Promise((T,A)=>{let P=new FileReader;P.onload=()=>T(String(P.result||"")),P.onerror=()=>A(new Error("read failed")),P.readAsDataURL(t)});if(!o)return null;let l=await new Promise(T=>{let A=new Image;A.onload=()=>T(A),A.onerror=()=>T(null),A.src=o});if(!l||!(l.naturalWidth>0))return null;let s=Math.min(1,1600/Math.max(l.naturalWidth,l.naturalHeight)),i=Math.max(1,Math.round(l.naturalWidth*s)),a=Math.max(1,Math.round(l.naturalHeight*s)),u=g.createElement("canvas");u.width=i,u.height=a;let p=u.getContext("2d");if(!p)return null;p.fillStyle="#ffffff",p.fillRect(0,0,i,a),p.drawImage(l,0,0,i,a);let E=u.toDataURL("image/jpeg",.85),h=E.slice(E.indexOf(",")+1);if(!h)return null;let x=`lv-lifelog-${e}-${String(n).padStart(2,"0")}.jpg`;return(await ge("/api/file/putFile",{path:`/assets/${x}`,file:h,isDir:!1})).code!==0?null:{path:`assets/${x}`,thumb:E}}catch{return null}}function An(){ft({icon:"♻️",title:"联合备份 · 恢复",badgeHtml:'<span class="lv-qw-badge">将覆盖当前各插件数据</span>',bodyHtml:'<div class="lv-restore-warn">⚠️ 恢复会用备份包中的数据<strong>覆盖</strong>各插件当前数据，请确认已了解影响。</div><div class="lv-restore-pick"><button type="button" class="lv-qw-tag-chip lv-restore-pick-btn">📂 选择备份文件 (.json)</button><input type="file" class="lv-restore-input" accept=".json,application/json,text/plain,application/octet-stream" style="display:none;" /></div><div class="lv-restore-summary" style="display:none;"></div>',primaryLabel:"确认恢复并覆盖",onSave:async(r,s)=>{let a=(typeof g<"u"?g.querySelector("#lv-quick-workspace-mask .lv-restore-input"):null)?.files?.[0];if(!a){D.capsule({source:"联合备份",message:"请先选择备份文件（.json）",duration:2200,level:"warn",archive:!1});return}let u=r?.textContent||"确认恢复并覆盖";r&&(r.textContent="恢复中…");try{let p=await a.text(),E=JSON.parse(p),h=await an.restoreFull(E);s();let x=h.success.length,L=h.failed||[];D.capsule({source:"联合备份",message:L.length>0?`♻️ 恢复完成：${x} 个插件成功，${L.length} 项失败（${L.slice(0,3).join("、")}${L.length>3?"…":""}）`:`♻️ 恢复完成：${x} 个插件数据已回灌`,duration:4200,level:L.length>0?"warn":"success",archive:!1})}catch{r&&(r.textContent=u),D.capsule({source:"联合备份",message:"恢复失败：文件解析或写入异常，请确认是本生态导出的备份包",duration:3200,level:"error",archive:!1})}}});let t=typeof g<"u"?g.getElementById("lv-quick-workspace-mask"):null,e=t?.querySelector(".lv-restore-pick-btn"),n=t?.querySelector(".lv-restore-input"),o=t?.querySelector(".lv-restore-summary"),l=t?.querySelector(".lv-qw-btn-primary");l&&(l.disabled=!0),e?.addEventListener("click",()=>{de(6),n?.click()}),n?.addEventListener("change",()=>{let r=n.files?.[0];!r||!o||r.text().then(s=>{let i=JSON.parse(s),a=Object.keys(i?.plugins||{}),u=Array.isArray(i?.failed)?i.failed.length:0,p=String(i?.exportedAt||"").replace("T"," ").slice(0,19);o.style.display="flex",o.innerHTML=`📦 ${M(String(i?.ecosystem||"?"))} 备份 · 导出于 ${M(p||"未知时间")} · 含 <strong>${a.length}</strong> 个插件数据${u>0?` · 导出时 ${u} 项失败`:""}${a.length?`<br><span style="opacity:.75;">${M(a.slice(0,6).join(" · "))}${a.length>6?" …":""}</span>`:""}`,l&&(l.disabled=!1)}).catch(()=>{o.style.display="flex",o.textContent="⚠️ 无法解析该文件：不是合法的小驴灾备包（.json）",l&&(l.disabled=!0)})})}function ja(t,e){return typeof g>"u"?Promise.resolve(!1):new Promise(n=>{let o=!1,l=`lv-confirm-${Y.now()}-${Math.random().toString(36).slice(2,6)}`,r=g.createElement("div");r.className="b3-dialog__container lv-dialog",r.style.zIndex="100001",r.innerHTML=`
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
        `;let s=null,i=u=>{if(!o){o=!0;try{s?.()}catch{}s=null,g.removeEventListener("keydown",a,!0),r.remove(),n(u)}},a=u=>{u.isComposing||u.keyCode===229||(u.key==="Escape"?(u.preventDefault(),u.stopPropagation(),i(!1)):u.key==="Enter"&&(u.preventDefault(),i(!0)))};s=Ne.push({id:l,type:"dialog",layer:"modal",dismiss:()=>(i(!1),!0)}),g.addEventListener("keydown",a,!0),r.querySelector(".b3-dialog__close")?.addEventListener("click",()=>i(!1)),r.querySelector(".b3-button--cancel")?.addEventListener("click",()=>i(!1)),r.querySelector(".b3-button--text")?.addEventListener("click",()=>i(!0)),ht(r,()=>i(!1)),g.body.appendChild(r)})}function Fa(t,e,n=""){return typeof g>"u"?Promise.resolve(null):new Promise(o=>{let l=!1,r=`lv-prompt-${Y.now()}-${Math.random().toString(36).slice(2,6)}`,s=g.createElement("div");s.className="b3-dialog__container lv-dialog",s.style.zIndex="100001",s.innerHTML=`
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
        `;let i=s.querySelector("input"),a=null,u=E=>{if(!l){l=!0;try{a?.()}catch{}a=null,g.removeEventListener("keydown",p,!0),s.remove(),o(E)}},p=E=>{E.isComposing||E.keyCode===229||(E.key==="Escape"?(E.preventDefault(),E.stopPropagation(),u(null)):E.key==="Enter"&&(E.preventDefault(),u(i?.value.trim()??null)))};a=Ne.push({id:r,type:"dialog",layer:"modal",dismiss:()=>(u(null),!0)}),g.addEventListener("keydown",p,!0),s.querySelector(".b3-dialog__close")?.addEventListener("click",()=>u(null)),s.querySelector(".b3-button--cancel")?.addEventListener("click",()=>u(null)),s.querySelector(".b3-button--text")?.addEventListener("click",()=>u(i?.value.trim()??null)),ht(s,()=>u(null)),g.body.appendChild(s),ke(()=>{i?.focus(),i?.select()},50)})}function Hn(t,e,n){let o=!!n?.manual,l=Fe(),r=mt(),s=Ce(),i=s?.getItem(Ut),a=i==="current"&&r?"current":i==="custom"&&l.quickNoteDocumentId?.trim()?"custom":"daily",u=()=>a==="current"&&r?`目标: ${r.title.slice(0,14)} ↻`:a==="custom"?"目标: 指定文档 ↻":"目标: 今日日记 ↻",p=()=>`入库格式：时间戳 + 引用块，追加至${a==="daily"?"今日日记":a==="current"&&r?`《${r.title.slice(0,14)}》`:"指定文档"}`;ft({icon:"📋",title:o?"剪贴入库 · 手动粘贴":"剪贴入库 · 长内容预览",badgeHtml:`${o?"":`${t.length} 字 · `}<button type="button" class="lv-qw-badge lv-qw-badge-btn lv-qw-clip-target-btn" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${M(u())}</button>`,bodyHtml:`<textarea class="lv-qw-textarea b3-text-field" placeholder="${o?Re()?"当前环境无法自动读取剪贴板，请长按屏幕粘贴内容到这里...":"当前环境无法自动读取剪贴板，请长按 / Ctrl+V 粘贴内容到这里...":"确认或编辑剪贴内容后入库..."}" rows="8"></textarea><div class="lv-qw-preview-tag lv-qw-clip-hint" style="margin-top:6px;">${M(p())}</div>`,primaryLabel:"保存入库",showCharCount:!0,onSave:async(h,x)=>{let T=((typeof g<"u"?g.querySelector("#lv-quick-workspace-mask textarea"):null)?.value||"").trim();if(!T){D.capsule({source:"剪贴板",message:"内容为空，已取消入库",duration:1800,archive:!1});return}let A=h?.textContent||"保存入库";h&&(h.textContent="入库中…");try{let P=a==="current"&&r?r.id:a==="custom"&&l.quickNoteDocumentId?l.quickNoteDocumentId.trim():"",B;if(P){let v=await ge("/api/block/appendBlock",{data:`${Cn(T,e)}
`,dataType:"markdown",parentID:P}),w=hn(v.data);B={ok:v.code===0,msg:v.msg,docId:w.docId||P,blockId:w.blockId}}else B=await at(Cn(T,e));if(B.ok){In=t,Mn=Y.now(),x();let v=T.replace(/[\r\n\t]+/g," ").slice(0,22),w=B.blockId||B.docId,S=a==="daily"?"日记":a==="current"&&r?`《${r.title.slice(0,14)}》`:"指定文档";D.capsule({source:"剪贴板",message:`📋 已存入${S}: ${v}${T.length>22?"…":""}`,duration:3200,level:"success",archive:!1,action:{label:"定位",onClick:()=>{w?We(w):Je()}}});try{ct().record({category:"clip",source:"罗盘",title:`剪贴入库: ${v}`,detail:T.slice(0,120),linkBlockId:w})}catch{}}else h&&(h.textContent="重试保存"),D.capsule({source:"剪贴板",message:`记录失败: ${B.msg||"无法写入今日日记"}`,duration:3e3,level:"error"})}catch{h&&(h.textContent=A),D.capsule({source:"剪贴板",message:"入库异常，请稍后重试",duration:2800,level:"warn"})}}});let E=typeof g<"u"?g.getElementById("lv-quick-workspace-mask"):null;E?.querySelector(".lv-qw-clip-target-btn")?.addEventListener("click",()=>{de(6),a==="daily"?a=r?"current":l.quickNoteDocumentId?.trim()?"custom":"daily":a==="current"?a=l.quickNoteDocumentId?.trim()?"custom":"daily":a="daily";try{s?.setItem(Ut,a)}catch{}let h=E?.querySelector(".lv-qw-clip-target-btn");h&&(h.textContent=u());let x=E?.querySelector(".lv-qw-clip-hint");x&&(x.textContent=p())}),!o&&t&&f.setTimeout(()=>{try{let h=g.querySelector("#lv-quick-workspace-mask textarea");h&&(h.value=t,h.dispatchEvent(new He("input")))}catch{}},70)}async function Xt(){if(!$n){$n=!0,be(),fe();try{let t="",e=!1;try{typeof Be<"u"&&Be.clipboard&&typeof Be.clipboard.readText=="function"&&(t=await Be.clipboard.readText())}catch{e=!0}let n=typeof f<"u"?f.require?.("electron"):null;if(!t&&n?.clipboard?.readText)try{t=n.clipboard.readText()}catch{}t=t?t.trim():"";let o=new Y,l=`${String(o.getHours()).padStart(2,"0")}:${String(o.getMinutes()).padStart(2,"0")}`;if(!t){let i=await Ra();if(i){let a=await at(`- **${l}** 🖼️ ${i}`);if(a.ok){let u=a.blockId||a.docId;D.capsule({source:"剪贴板",message:"🖼️ 剪贴板图片已存入 assets 并写入日记",duration:3200,level:"success",archive:!1,action:{label:"看日记",onClick:()=>{u?We(u):Je()}}});try{ct().record({category:"clip",source:"罗盘",title:"剪贴图片入库",linkBlockId:u})}catch{}return}D.capsule({source:"剪贴板",message:"图片已存入 assets，但写入日记失败，请手动插入",duration:3e3,level:"warn",archive:!1});return}try{if(n?.clipboard?.readImage&&!n.clipboard.readImage().isEmpty?.()){D.capsule({source:"剪贴板",message:"🖼️ 检测到剪贴板图片，但当前环境不支持自动存图",duration:2400,level:"warn",archive:!1});return}}catch{}if(e){Hn("",l,{manual:!0});return}D.capsule({source:"剪贴板",message:"📋 剪贴板为空或未授权读取",duration:2200,level:"warn",archive:!1});return}let r=Y.now();if(t===In&&r-Mn<5e3){D.capsule({source:"剪贴板",message:"📋 刚刚已存入相同剪贴内容，避免重复写入",duration:1800,archive:!1});return}if(t.length>300){Hn(t,l);return}let s=await at(Cn(t,l));if(s.ok){In=t,Mn=r;let i=t.replace(/[\r\n\t]+/g," ").slice(0,22),a=s.blockId||s.docId;D.capsule({source:"剪贴板",message:`📋 已存入日记: ${i}${t.length>22?"…":""}`,duration:3200,level:"success",archive:!1,action:{label:"看日记",onClick:()=>{a?We(a):Je()}}});try{ct().record({category:"clip",source:"罗盘",title:`剪贴入库: ${i}`,detail:t.slice(0,120),linkBlockId:a})}catch{}}else D.capsule({source:"剪贴板",message:`记录失败: ${s.msg||"无法写入今日日记"}`,duration:3e3,level:"error"})}finally{$n=!1}}}function ft(t){if(typeof g>"u")return null;be(),fe();try{g.getElementById("lv-quick-workspace-mask")?.remove()}catch{}pn();let e=g.createElement("div");e.id="lv-quick-workspace-mask",e.className="lv-qw-mask",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true");let n=t.secondaryLabel?`<button type="button" class="lv-qw-btn lv-qw-btn-secondary" title="Ctrl+Shift+Enter">${M(t.secondaryLabel)}</button>`:"",o=t.showCharCount?'<span class="lv-qw-char-count">0 字</span>':"";e.innerHTML=`<div class="lv-qw-card"><div class="lv-qw-head"><div class="lv-qw-title-wrap"><span class="lv-qw-icon">${t.icon}</span><span class="lv-qw-title">${M(t.title)}</span>${t.badgeHtml}</div><button type="button" class="lv-qw-close" aria-label="关闭">✕</button></div><div class="lv-qw-body">${t.bodyHtml}</div><div class="lv-qw-foot"><div class="lv-qw-tip-wrap"><span class="lv-qw-tip">${t.secondaryLabel?Re()?`点「${M(t.secondaryLabel)}」可连续记录`:"Ctrl+Enter/S 保存 · Ctrl+Shift+Enter 续记 · Esc":Re()?"点「保存」入库 · 点 ✕ 关闭":"Ctrl+Enter/S 保存 · Esc 取消"}</span>${o}</div><div class="lv-qw-actions"><button type="button" class="lv-qw-btn lv-qw-btn-cancel">取消</button>${n}<button type="button" class="lv-qw-btn lv-qw-btn-primary">${M(t.primaryLabel)}</button></div></div></div>`;let l=!1,r,s=()=>{try{t.onBeforeClose?.()}catch{}if(r){try{r()}catch{}r=void 0}try{Ne.pop("lv-quick-workspace-modal")}catch{}try{e.remove()}catch{}try{g.querySelectorAll(".lv-qw-lightbox").forEach(T=>T.remove())}catch{}f.removeEventListener("keydown",p,!0)};try{Ne.push({id:"lv-quick-workspace-modal",type:"dialog",layer:"modal",dismiss:()=>{let T=typeof g<"u"?g.querySelector(".lv-qw-lightbox"):null;if(T){try{T.remove()}catch{}return"keep"}return s(),!0}})}catch{}let i=e.querySelector(".lv-qw-btn-primary"),a=e.querySelector(".lv-qw-btn-secondary"),u=async T=>{if(!l){l=!0,i&&(i.disabled=!0),a&&(a.disabled=!0);try{await t.onSave(T?a:i,s,T)}finally{l=!1,e.isConnected&&(i&&(i.disabled=!1),a&&(a.disabled=!1))}}};e.querySelector(".lv-qw-close")?.addEventListener("click",s),e.querySelector(".lv-qw-btn-cancel")?.addEventListener("click",s),i?.addEventListener("click",()=>{u(!1)}),a?.addEventListener("click",()=>{u(!0)}),ht(e,s);let p=T=>{if(!(T.isComposing||T.keyCode===229)){if(T.key==="Escape"){if(T.defaultPrevented)return;let A=Ne?.top?.();if(A&&A.id!=="lv-quick-workspace-modal")return;let P=g.querySelector(".lv-qw-lightbox");if(P){T.preventDefault(),T.stopPropagation();try{P.remove()}catch{}return}if(e.querySelector(".lv-qw-add-cat-row"))return;T.preventDefault(),T.stopPropagation(),s()}else if((T.ctrlKey||T.metaKey)&&(T.key==="Enter"||T.key==="s"||T.key==="S")){if(T.isComposing||T.keyCode===229)return;T.preventDefault(),T.stopPropagation(),u(!!(T.shiftKey&&t.secondaryLabel))}}};if(f.addEventListener("keydown",p,!0),g.body.appendChild(e),typeof f<"u"&&f.visualViewport){let T=()=>{let A=f.visualViewport;if(!A||!e.isConnected)return;let P=Math.max(0,f.innerHeight-(A.offsetTop+A.height));e.style.paddingBottom=P>80?`${P+12}px`:""};f.visualViewport.addEventListener("resize",T),r=()=>f.visualViewport?.removeEventListener("resize",T)}let E=e.querySelector("textarea"),h=e.querySelector(".lv-qw-char-count"),x=()=>{h&&E&&(h.textContent=`${E.value.length} 字`)},L=()=>{if(E)try{E.style.height="auto";let T=280;E.style.overflowY=E.scrollHeight>T?"auto":"hidden",E.style.height=`${Math.min(E.scrollHeight,T)}px`}catch{}};return E?.addEventListener("input",()=>{x(),L()}),f.setTimeout(()=>{E&&(E.focus(),x(),L())},60),e}async function vt(t){let e=await Ve("/api/file/putFile",{method:"POST",body:t}),n=await e.json().catch(()=>null);if(!e.ok||!n||n.code!==0)throw new Error(`putFile failed (HTTP ${e.status}${n&&n.code!==0?`, code ${n.code}`:""})`)}function Ze(t=""){let e=Fe(),n=mt(),o=Ce(),l=o?.getItem(Ut),r=l==="current"&&n?"current":l==="custom"&&e.quickNoteDocumentId?.trim()||e.quickNoteDocumentId?.trim()&&l!=="daily"?"custom":"daily",s=e.quickNoteNotebookId||e.lifeLogNotebookId||"",i=e.quickNoteDocumentId?.trim()||"",a=e.quickNoteDocumentTitle?.trim()||"",u=()=>r==="current"&&n?`目标: ${n.title.slice(0,12)} ↻`:r==="custom"?`目标: ${(a||"指定文档").slice(0,12)} ↻`:"目标: 今日日记 ↻",p=null,E=0,h=null,x=!1,L=()=>{if(h!==null){try{Ae(h)}catch{}h=null}x=!1},T=()=>{if(h!==null){try{Ae(h)}catch{}h=null}if(!(!x||!p)){x=!1;try{p.value?(o?.setItem(nt,p.value),o?.setItem(kt,String(Y.now()))):(o?.removeItem(nt),o?.removeItem(kt))}catch{}}},A=()=>{if(x=!0,h!==null)try{Ae(h)}catch{}let N=typeof f<"u"&&typeof f.setTimeout=="function"?f.setTimeout:ke;h=Number(N(()=>{h=null,T()},300))},P=()=>mo(Lt(vn())),B=P(),v=n?'<button type="button" class="lv-qw-tag-chip" data-insert="doclink" title="插入当前文档双链">📎 当前文档</button>':"",w=[],S=e.quickNoteAttachMode==="local-link"?"local-link":"assets",z=ft({icon:"⚡",title:"一键记事",showCharCount:!0,badgeHtml:`<button type="button" class="lv-qw-badge lv-qw-badge-btn" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${M(u())}</button>`,bodyHtml:`
            <div class="lv-qw-nb-row" style="${r==="daily"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📔 日记本</span>
                <select class="lv-qw-nb-select"><option value="">✨ 自动识别默认日记本</option></select>
            </div>
            <div class="lv-qw-custom-doc-row" style="${r==="custom"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📄 指定文档</span>
                <span class="lv-qw-custom-doc-name" title="${a||""}">${M(a||(i?"已选文档":"尚未设定指定文档"))}</span>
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
                ${v}
            </div>
            <textarea class="lv-qw-textarea b3-text-field" placeholder="${Re()?"记录想法或待办...":"记录想法或待办... (Ctrl+Enter 保存，Tab 缩进，支持列表续行/拖拽/粘贴)"}" rows="5"></textarea>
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
        `,primaryLabel:"保存入库",secondaryLabel:"保存并继续",onBeforeClose:T,onSave:async(N,V,ee)=>{T();let c=p?.value?.trim()||"";if(!c&&w.length===0){D.capsule({source:"一键记事",message:"请输入记事内容或添加附件",duration:1800,archive:!1}),p?.focus();return}if(r==="custom"&&!i){D.capsule({source:"一键记事",message:"请先指定目标文档",duration:2400,level:"warn",archive:!1}),oe(_=>{i=_.id,a=_.content,$e({quickNoteDocumentId:i,quickNoteDocumentTitle:a}),j()});return}let C=N?.textContent||"保存入库";N&&(N.textContent=w.length>0?"处理附件中…":"保存中…");try{let _=[];if(w.length>0){let Q=new Y,y=m=>String(m).padStart(2,"0"),d=`${Q.getFullYear()}${y(Q.getMonth()+1)}${y(Q.getDate())}-${y(Q.getHours())}${y(Q.getMinutes())}${y(Q.getSeconds())}`;for(let m=0;m<w.length;m++){let b=w[m];if(b)if(b.mode==="assets"){let $=b.name.includes(".")?b.name.split(".").pop():b.type==="image"?"png":b.type==="video"?"mp4":"bin",H=`lv-qn-${d}-${m}-${Math.random().toString(36).slice(2,6)}.${$}`;try{let O=new FormData;O.append("path",`/data/assets/${H}`),O.append("file",b.file,H),O.append("isDir","false"),await vt(O),b.type==="image"?_.push(`![${b.name}](assets/${H})`):b.type==="video"?_.push(`<video controls src="assets/${H}" style="max-width:100%; border-radius:8px;"></video>`):_.push(`[📎 ${b.name}](assets/${H})`)}catch(O){console.warn("[LvQuickNote] 附件写入 assets 失败:",O)}}else{let $=b.localPath||b.file.path||"";if($){let H=$.replace(/\\/g,"/"),O=H.startsWith("/")?`file://${H}`:`file:///${H}`;b.type==="image"?_.push(`![${b.name}](${O})`):b.type==="video"?_.push(`<video controls src="${O}" style="max-width:100%; border-radius:8px;"></video>
[📹 本地视频: ${b.name}](${O})`):_.push(`[📎 本地文件: ${b.name}](${O})`)}else{let H=b.name.includes(".")?b.name.split(".").pop():"bin",O=`lv-qn-${d}-${m}-${Math.random().toString(36).slice(2,6)}.${H}`;try{let te=new FormData;te.append("path",`/data/assets/${O}`),te.append("file",b.file,O),te.append("isDir","false"),await vt(te),_.push(b.type==="image"?`![${b.name}](assets/${O})`:`[📎 ${b.name}](assets/${O})`)}catch{}}}}}let k=[c,..._].filter(Boolean).join(`

`),I=r==="current"&&n?n.id:r==="custom"&&i?i:"",G;if(I){let Q=await ge("/api/block/appendBlock",{data:`${k}
`,dataType:"markdown",parentID:I}),y=hn(Q.data);G={ok:Q.code===0,msg:Q.msg,docId:y.docId||I,blockId:y.blockId}}else G=await at(`${k}
`,s||e.quickNoteNotebookId);if(G.ok){L();try{o?.removeItem(nt),o?.removeItem(kt)}catch{}let Q=(c.split(/\r?\n/)[0]||(w[0]?.name?`[附件] ${w[0].name}`:"记事")).replace(/[\r\n\t]+/g," ").trim().slice(0,30);bo(vn(),Q,G.blockId);let y=G.blockId||G.docId;try{ct().record({category:"note",source:"一键记事",title:Q,linkBlockId:y})}catch{}if(w.forEach(d=>{if(d.previewUrl)try{URL.revokeObjectURL(d.previewUrl)}catch{}}),w.length=0,ye(),ee){E+=1,p&&(p.value="",p.dispatchEvent(new He("input")),p.focus()),L();let d=z?.querySelector(".lv-qw-draft-hint");d&&(d.style.display="none");let m=z?.querySelector(".lv-qw-recent-strip");m&&(m.outerHTML=P()),N&&(N.textContent=E>1?`✓ 已存 ${E} 条，继续`:"✓ 已存，继续记"),f.setTimeout(()=>{N&&N.isConnected&&(N.textContent=C)},1200),D.capsule({source:"一键记事",message:"⚡ 已入库，可继续记录下一条",duration:1800,archive:!1})}else{V();let d=r==="current"&&n?n.title:r==="custom"?a||"指定文档":"今日日记";D.capsule({source:"一键记事",message:r==="daily"?"⚡ 已成功记入今日日记":`⚡ 已成功存入《${d}》`,duration:2600,level:"success",archive:!1,action:y?{label:"定位",onClick:()=>{We(y)}}:void 0})}}else N&&(N.textContent="重试保存"),D.capsule({source:"一键记事",message:`保存失败: ${G.msg||"请检查内核状态"}`,duration:2800})}catch{N&&(N.textContent="重试保存"),D.capsule({source:"一键记事",message:"保存异常",duration:2800})}}});if(!z)return;p=z.querySelector(".lv-qw-textarea");let F=z.querySelector(".lv-qw-badge-btn"),ae=z.querySelector(".lv-qw-nb-row"),re=z.querySelector(".lv-qw-nb-select"),J=z.querySelector(".lv-qw-custom-doc-row"),R=z.querySelector(".lv-qw-custom-doc-name"),ne=z.querySelector(".lv-qw-draft-hint"),j=()=>{R&&(R.textContent=a||(i?"已选文档":"尚未设定指定文档"),R.title=a||""),F&&(F.textContent=u())};i&&!a&&ge("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE id = '${i.replace(/'/g,"''")}' AND type='d' LIMIT 1`}).then(N=>{N.code===0&&Array.isArray(N.data)&&N.data[0]?.content&&(a=String(N.data[0].content).trim(),j())}),z.querySelector(".lv-qw-bind-cur-btn")?.addEventListener("click",()=>{n&&(i=n.id,a=n.title,$e({quickNoteDocumentId:i,quickNoteDocumentTitle:a}),j(),de(8),D.capsule({source:"一键记事",message:`已设定指定文档为《${n.title}》`,duration:2200,archive:!1}))});let oe=N=>{let V=z.querySelector(".lv-qw-card");if(!V)return;let ee=V.querySelector(".lv-qw-doc-picker-modal");if(ee){ee.remove();return}let c=g.createElement("div");c.className="lv-qw-doc-picker-modal",c.innerHTML=`
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <strong style="font-size:12px;color:var(--lv-lp-text);">🔍 选取指定目标文档</strong>
                <button type="button" class="lv-qw-doc-picker-close" aria-label="关闭选取" title="关闭 (Esc)" style="border:none;background:transparent;cursor:pointer;color:var(--lv-lp-text-sub);font-size:14px;padding:4px 8px;min-width:32px;min-height:32px;border-radius:5px;">✕</button>
            </div>
            <input type="text" class="lv-qw-doc-search-input" placeholder="输入关键词搜索文档..." autofocus />
            <div class="lv-qw-doc-results"></div>
        `;let C=c.querySelector(".lv-qw-doc-search-input"),_=c.querySelector(".lv-qw-doc-results"),k=()=>{c.remove()};c.querySelector(".lv-qw-doc-picker-close")?.addEventListener("click",k);let I=async Q=>{if(!_)return;let y=Q.replace(/['\\%_]/g,"").trim(),m=`SELECT id, content, hpath FROM blocks WHERE type='d' ${y?`AND content LIKE '%${y}%'`:""} AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' ORDER BY updated DESC LIMIT 8`;try{let b=await ge("/api/query/sql",{stmt:m});if(!c.isConnected)return;b.code===0&&Array.isArray(b.data)&&b.data.length>0?(_.innerHTML=b.data.map($=>`
                        <button type="button" class="lv-qw-doc-item" data-id="${M($.id)}" data-title="${M($.content||"未命名")}">
                            <span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">📄 ${M($.content||"未命名")}</span>
                            <small style="color:var(--lv-lp-text-sub);margin-left:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px;">${M($.hpath||"")}</small>
                        </button>
                    `).join(""),_.querySelectorAll(".lv-qw-doc-item").forEach($=>{$.addEventListener("click",()=>{let H=$.getAttribute("data-id")||"",O=$.getAttribute("data-title")||"";N({id:H,content:O}),k()})})):_.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">未找到相关文档</div>'}catch{_&&(_.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索失败</div>')}},G=null;C?.addEventListener("input",()=>{G&&Ae(G),G=f.setTimeout(()=>{I(C.value)},120)}),V.appendChild(c),I(""),f.setTimeout(()=>C?.focus(),40)};z.querySelector(".lv-qw-pick-doc-btn")?.addEventListener("click",()=>{de(6),oe(N=>{i=N.id,a=N.content,$e({quickNoteDocumentId:i,quickNoteDocumentTitle:a}),j(),D.capsule({source:"一键记事",message:`已设定指定文档为《${N.content}》`,duration:2200,archive:!1})})});let W=z.querySelector(".lv-qw-hidden-file-input"),X=z.querySelector(".lv-qw-attach-list"),ue=z.querySelectorAll(".lv-qw-mode-pill");ue.forEach(N=>{N.addEventListener("click",()=>{let V=N.getAttribute("data-attach-mode");V&&V!==S&&(S=V,ue.forEach(ee=>ee.classList.toggle("is-active",ee.getAttribute("data-attach-mode")===V)),$e({quickNoteAttachMode:V}),w.forEach(ee=>{ee.mode=V}),ye(),de(6),D.capsule({source:"一键记事",message:V==="assets"?"已切换：存入知识库 (assets 跨端漫游)":"已切换：插入对应链接 (file:// 本地直链)",duration:1800,archive:!1}))})});let ye=()=>{if(X){if(w.length===0){X.style.display="none",X.innerHTML="";return}X.style.display="flex",X.innerHTML=w.map(N=>`
            <div class="lv-qw-attach-chip" data-att-id="${N.id}">
                ${N.previewUrl?`<img class="lv-qw-attach-thumb" src="${N.previewUrl}" alt="${M(N.name)}" />`:`<span style="font-size:14px;">${N.type==="video"?"📹":"📎"}</span>`}
                <span class="lv-qw-attach-name" title="${M(N.name)}">${M(N.name)}</span>
                <small class="lv-qw-attach-size">${N.sizeStr}</small>
                <button type="button" class="lv-qw-item-mode-btn" data-toggle="${N.id}" title="点击切换此文件的插入模式">${N.mode==="assets"?"💾 知识库":"🔗 本地链"}</button>
                <button type="button" class="lv-qw-attach-remove" data-del="${N.id}" title="移除附件">✕</button>
            </div>
        `).join(""),X.querySelectorAll("[data-toggle]").forEach(N=>{N.addEventListener("click",V=>{V.stopPropagation();let ee=N.getAttribute("data-toggle"),c=w.find(C=>C.id===ee);c&&(c.mode=c.mode==="assets"?"local-link":"assets",ye())})}),X.querySelectorAll("[data-del]").forEach(N=>{N.addEventListener("click",V=>{V.stopPropagation();let ee=N.getAttribute("data-del"),c=w.findIndex(C=>C.id===ee);if(c>=0){let C=w[c];if(C&&C.previewUrl)try{URL.revokeObjectURL(C.previewUrl)}catch{}w.splice(c,1),ye()}})})}},Ee=N=>{for(let V of N){let ee=V.type.startsWith("image/")?"image":V.type.startsWith("video/")?"video":"file",c=String(V.path||""),C=V.size>1024*1024?`${(V.size/(1024*1024)).toFixed(1)}MB`:`${Math.round(V.size/1024)}KB`,_=ee==="image"?URL.createObjectURL(V):void 0;w.push({id:`att-${Y.now()}-${Math.random().toString(36).slice(2,6)}`,file:V,name:V.name,sizeStr:C,type:ee,mode:S,localPath:c,previewUrl:_})}ye(),de(8)};z.querySelector(".lv-qw-btn-img")?.addEventListener("click",()=>{W&&(W.accept="image/*",W.click())}),z.querySelector(".lv-qw-btn-video")?.addEventListener("click",()=>{W&&(W.accept="video/*",W.click())}),z.querySelector(".lv-qw-btn-file")?.addEventListener("click",()=>{W&&(W.accept="*/*",W.click())}),W?.addEventListener("change",()=>{W.files?.length&&(Ee(Array.from(W.files)),W.value="")}),p?.addEventListener("dragover",N=>{N.preventDefault(),p.classList.add("is-dragover")}),p?.addEventListener("dragleave",()=>{p.classList.remove("is-dragover")}),p?.addEventListener("drop",N=>{N.preventDefault(),p.classList.remove("is-dragover"),N.dataTransfer?.files?.length&&(Ee(Array.from(N.dataTransfer.files)),D.capsule({source:"一键记事",message:`📎 已拖入 ${N.dataTransfer.files.length} 个文件`,duration:1800,archive:!1}))}),p?.addEventListener("paste",N=>{N.clipboardData?.files?.length&&(Ee(Array.from(N.clipboardData.files)),D.capsule({source:"一键记事",message:"📎 已添加剪贴板文件",duration:1800,archive:!1}))});let Le=o?.getItem(nt);if(Le&&p){if(p.value=Le,ne){let N=Number(o?.getItem(kt)||0),V=ne.querySelector(".lv-qw-draft-hint-text")||ne.querySelector("span");if(V&&N>0){let ee=new Y(N);V.textContent=`🌱 已恢复未保存草稿 · 存于 ${String(ee.getHours()).padStart(2,"0")}:${String(ee.getMinutes()).padStart(2,"0")}`}ne.style.display="flex"}}else t&&p&&(p.value=t);re&&(Ge().then(N=>{!re.isConnected||!N.length||(re.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+N.map(V=>`<option value="${M(V.id)}" ${V.id===s?"selected":""}>📔 ${M(V.name)}</option>`).join(""))}).catch(()=>{}),re.addEventListener("change",()=>{s=re.value.trim(),$e({quickNoteNotebookId:s||void 0})})),z.querySelector(".lv-qw-draft-clear")?.addEventListener("click",()=>{L();try{o?.removeItem(nt),o?.removeItem(kt)}catch{}p&&(p.value="",p.dispatchEvent(new He("input"))),L(),ne&&(ne.style.display="none"),p?.focus()}),z.addEventListener("click",N=>{N.target?.closest(".lv-qw-undo-btn")&&(N.stopPropagation(),ho(vn(),"一键记事",()=>{let ee=z?.querySelector(".lv-qw-recent-strip");ee&&(ee.outerHTML=P())}))}),F?.addEventListener("click",()=>{de(6),r==="daily"?r=n?"current":"custom":r==="current"?r="custom":r="daily";try{o?.setItem(Ut,r)}catch{}F.textContent=u(),ae&&(ae.style.display=r==="daily"?"flex":"none"),J&&(J.style.display=r==="custom"?"flex":"none")}),z.querySelector(".lv-qw-tags-row")?.addEventListener("click",N=>{let V=N.target?.closest(".lv-qw-tag-chip");if(!V||!p)return;let ee=V.getAttribute("data-insert")||"";de(6);let c=ee;if(ee==="time")c=`${String(new Y().getHours()).padStart(2,"0")}:${String(new Y().getMinutes()).padStart(2,"0")} `;else if(ee==="date"){let k=new Y;c=`${k.getFullYear()}-${String(k.getMonth()+1).padStart(2,"0")}-${String(k.getDate()).padStart(2,"0")} `}else ee==="doclink"&&n&&(c=`[《${n.title}》](siyuan://blocks/${n.id}) `);let C=p.selectionStart??p.value.length,_=p.selectionEnd??p.value.length;p.value=p.value.slice(0,C)+c+p.value.slice(_),p.selectionStart=p.selectionEnd=C+c.length,p.dispatchEvent(new He("input")),p.focus();try{o?.setItem(nt,p.value)}catch{}}),p?.addEventListener("keydown",N=>{if(!(N.isComposing||N.keyCode===229)){if(N.key==="Tab"&&!N.shiftKey){N.preventDefault();let V=p.selectionStart??p.value.length,ee=p.selectionEnd??p.value.length;p.value=p.value.slice(0,V)+"  "+p.value.slice(ee),p.selectionStart=p.selectionEnd=V+2,p.dispatchEvent(new He("input"));return}if(N.key==="Enter"&&!N.ctrlKey&&!N.metaKey&&!N.shiftKey){let V=p.selectionStart,ee=p.value,c=ee.lastIndexOf(`
`,V-1)+1,C=ee.slice(c,V),_=C.match(/^(\s*)(- \[[ x]\] |- |\* |\d+\. )/);if(_){if(N.preventDefault(),C.trim()===_[0].trim()){p.value=ee.slice(0,c)+ee.slice(V),p.selectionStart=p.selectionEnd=c,p.dispatchEvent(new He("input"));return}let k=`
`+(_[0].includes("[ ]")||_[0].includes("[x]")?`${_[1]}- [ ] `:_[0]);p.value=ee.slice(0,V)+k+ee.slice(p.selectionEnd),p.selectionStart=p.selectionEnd=V+k.length,p.dispatchEvent(new He("input"))}}}}),p?.addEventListener("input",A)}function Mt(){let t=Fe(),e=mt(),n=Ce(),o=t.lifeLogCategories?.length?[...t.lifeLogCategories]:[...dn],l=new Set(dn),r=o[0]||"日记",s=t.lifeLogNotebookId||"",i=0,a=!1,u=n?.getItem("lv-lifelog-target-mode"),p=u==="current"&&e?"current":u==="custom"&&t.lifeLogDocumentId?.trim()?"custom":"daily",E=t.lifeLogDocumentId?.trim()||"",h=t.lifeLogDocumentTitle?.trim()||"",x=()=>p==="current"&&e?`目标: ${e.title.slice(0,12)} ↻`:p==="custom"?`目标: ${(h||"指定文档").slice(0,12)} ↻`:"目标: 今日日记 ↻",L=[],T=t.quickNoteAttachMode==="local-link"?"local-link":"assets",A=()=>{let y=new Y(Y.now()-i*6e4);return`${String(y.getHours()).padStart(2,"0")}:${String(y.getMinutes()).padStart(2,"0")}`},P=()=>o.map(m=>{let b=!l.has(m)&&o.length>1?`<button type="button" class="lv-qw-cat-del" data-del-cat="${M(m)}" title="删除自定义分类">×</button>`:"";return`<span class="lv-qw-cat-pill"><button type="button" class="lv-qw-cat-chip ${m===r?"active":""}" data-cat="${M(m)}">${ba(m)} ${M(m)}</button>${b}</span>`}).join("")+(a?'<div class="lv-qw-add-cat-row" style="width:100%;"><input type="text" class="lv-qw-add-cat-input" placeholder="输入新分类名（如：运动、阅读）…" maxlength="12" /><button type="button" class="lv-qw-btn lv-qw-btn-primary lv-qw-add-cat-confirm" style="padding:4px 10px;font-size:11px;">添加</button><button type="button" class="lv-qw-btn lv-qw-add-cat-cancel" style="padding:4px 9px;font-size:11px;">取消</button></div>':'<button type="button" class="lv-qw-add-cat-btn" title="添加自定义分类">+ 自定义</button>'),B=()=>mo(Ta(),{catCounts:!0}),v=B(),w=e?'<button type="button" class="lv-qw-tag-chip" data-insert="doclink" title="插入当前文档双链">📎 当前文档</button>':"",S=null,z=null,F=!1,ae=()=>{if(z!==null){try{Ae(z)}catch{}z=null}F=!1},re=()=>{if(z!==null){try{Ae(z)}catch{}z=null}if(!(!F||!S)){F=!1;try{S.value?(n?.setItem(ot,S.value),n?.setItem(Et,String(Y.now()))):(n?.removeItem(ot),n?.removeItem(Et))}catch{}}},J=()=>{if(F=!0,z!==null)try{Ae(z)}catch{}let y=typeof f<"u"&&typeof f.setTimeout=="function"?f.setTimeout:ke;z=Number(y(()=>{z=null,re()},300))},R=ft({icon:"📒",title:"LifeLog 流",showCharCount:!0,badgeHtml:`<button type="button" class="lv-qw-badge lv-qw-badge-btn lv-qw-ll-badge-target" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${M(x())}</button>`,bodyHtml:`
            <div class="lv-qw-nb-row" style="${p==="daily"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📔 日记本</span>
                <select class="lv-qw-nb-select lv-qw-ll-nb-select"><option value="">✨ 自动识别默认日记本</option></select>
            </div>
            <div class="lv-qw-custom-doc-row" style="${p==="custom"?"":"display:none;"}">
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
            <textarea class="lv-qw-textarea b3-text-field" placeholder="${Re()?"记录进展、状态或思考（点下方 📷 可添加照片）...":"记录进展、状态或思考... (Ctrl+Enter 记录，Tab 缩进，支持列表续行/拖拽/粘贴)"}" rows="5"></textarea>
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
                <div class="lv-qw-preview-tag" style="flex:1;min-width:170px;">预览：<span class="lv-qw-preview-text">${A()} ${M(r)}：...</span></div>
                <div class="lv-qw-time-offsets">
                    <button type="button" class="lv-qw-time-chip active" data-offset="0">现在</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="5">-5分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="15">-15分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="30">-30分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="60">-1时</button>
                </div>
            </div>
            ${v}
        `,primaryLabel:"记录到日记",secondaryLabel:"记完继续",onBeforeClose:re,onSave:async(y,d,m)=>{re();let b=S?.value?.trim()||"";if(!b&&L.length===0){D.capsule({source:"LifeLog",message:"请输入日志内容或添加附件",duration:1800,archive:!1}),S?.focus();return}if(p==="custom"&&!E){D.capsule({source:"LifeLog",message:"请先指定目标文档",duration:2400,level:"warn",archive:!1}),V(H=>{E=H.id,h=H.content,$e({lifeLogDocumentId:E,lifeLogDocumentTitle:h}),N()});return}let $=y?.textContent||"记录到日记";y&&(y.textContent=L.length>0?"处理附件中…":"记录中…");try{let H=[];if(L.length>0){let ve=Y.now();for(let he=0;he<L.length;he++){let le=L[he];if(le)if(le.mode==="assets"){let qe=le.name.includes(".")?le.name.split(".").pop():"bin",me=`lv-lifelog-${ve}-${he}-${Math.random().toString(36).slice(2,6)}.${qe}`;try{if(le.type==="image"){let we=await No(le.file,`${ve}`,he+1);if(we?.path)H.push(`![${le.name}](${we.path})`);else{let Ie=new FormData;Ie.append("path",`/data/assets/${me}`),Ie.append("file",le.file,me),Ie.append("isDir","false"),await vt(Ie),H.push(`![${le.name}](assets/${me})`)}}else{let we=new FormData;we.append("path",`/data/assets/${me}`),we.append("file",le.file,me),we.append("isDir","false"),await vt(we),le.type==="video"?H.push(`<video controls src="assets/${me}" style="max-width:100%; border-radius:8px;"></video>`):H.push(`[📎 ${le.name}](assets/${me})`)}}catch(we){console.warn("[LvLifeLog] 附件写入 assets 失败:",we)}}else{let qe=le.localPath||le.file.path||"";if(qe){let me=qe.replace(/\\/g,"/"),we=me.startsWith("/")?`file://${me}`:`file:///${me}`;le.type==="image"?H.push(`![${le.name}](${we})`):le.type==="video"?H.push(`<video controls src="${we}" style="max-width:100%; border-radius:8px;"></video>
[📹 本地视频: ${le.name}](${we})`):H.push(`[📎 本地文件: ${le.name}](${we})`)}else{let me=le.name.includes(".")?le.name.split(".").pop():"bin",we=`lv-lifelog-${ve}-${he}-${Math.random().toString(36).slice(2,6)}.${me}`;try{let Ie=new FormData;Ie.append("path",`/data/assets/${we}`),Ie.append("file",le.file,we),Ie.append("isDir","false"),await vt(Ie),H.push(le.type==="image"?`![${le.name}](assets/${we})`:`[📎 ${le.name}](assets/${we})`)}catch{}}}}}let O=A(),te={time:O,type:r,body:b||"附件记录",source:"lv-launchpad",module:"lifelog",notebook:s||t.lifeLogNotebookId},Z=io(te),ie=`${O} ${r}：${b}`,K=Object.entries(Z).map(([ve,he])=>`${ve}="${ya(he)}"`).join(" "),se=H.length?H.join(`

`):"",xe=se?`${ie}
{: ${K} }

${se}
`:`${ie}
{: ${K} }
`,De=p==="current"&&e?e.id:p==="custom"&&E?E:"",Te;if(De){let ve=await ge("/api/block/appendBlock",{data:xe,dataType:"markdown",parentID:De}),he=Wt(ve.data);he.blockId&&await ge("/api/attr/setBlockAttrs",{id:he.blockId,attrs:Z}),Te={ok:ve.code===0,msg:ve.msg,docId:he.docId||De,blockId:he.blockId,ids:he.ids}}else Te=await at(xe,s||t.lifeLogNotebookId,{attrs:Z});if(Te.ok){ae();try{n?.removeItem(ot),n?.removeItem(Et)}catch{}let ve=Te.blockId||Te.docId,he=(Te.ids||[]).filter(Ie=>Ie!==Te.blockId),le=L.filter(Ie=>Ie.type==="image").length,qe=L.filter(Ie=>Ie.type!=="image").length,me=[];le&&me.push(`📷×${le}`),qe&&me.push(`📎×${qe}`);let we=me.length?`${ie} ${me.join(" ")}`:ie;qa(we,Te.blockId,he),L.length=0,_();try{ct().record({category:"note",source:"LifeLog",title:`${r}：${b.replace(/[\r\n]+/g," ").slice(0,24)}`,linkBlockId:ve})}catch{}if(m){S&&(S.value="",S.dispatchEvent(new He("input")),S.focus()),ae();let Ie=R?.querySelector(".lv-qw-draft-hint");Ie&&(Ie.style.display="none");let At=R?.querySelector(".lv-qw-recent-strip");At&&(At.outerHTML=B());let Oo=me.length?` · ${me.join(" ")}`:"";y&&(y.textContent="✓ 已记，继续"),f.setTimeout(()=>{y&&y.isConnected&&(y.textContent=$)},1200),D.capsule({source:"LifeLog",message:`📒 已记录（${r}${Oo}），继续下一条`,duration:1800,archive:!1})}else d(),D.capsule({source:"LifeLog",message:`📒 已记录至${p==="current"?"当前文档":p==="custom"?"指定文档":"今日日记"}（${r}${L.length?` · 📎×${L.length}`:""}）`,duration:2600,level:"success",archive:!1,action:{label:"查看",onClick:()=>{ve?We(ve):Je()}}})}else y&&(y.textContent="重试记录"),D.capsule({source:"LifeLog",message:`记录失败: ${Te.msg||"异常"}`,duration:3e3})}catch{y&&(y.textContent="重试记录"),D.capsule({source:"LifeLog",message:"记录异常",duration:3e3})}}});if(!R)return;S=R.querySelector("textarea");let ne=R.querySelector(".lv-qw-preview-text"),j=R.querySelector(".lv-qw-categories"),oe=R.querySelector(".lv-qw-time-offsets"),W=R.querySelector(".lv-qw-draft-hint"),X=R.querySelector(".lv-qw-ll-nb-select"),ue=R.querySelector(".lv-qw-ll-badge-target"),ye=R.querySelector(".lv-qw-nb-row"),Ee=R.querySelector(".lv-qw-custom-doc-row"),Le=R.querySelector(".lv-qw-custom-doc-name"),N=()=>{Le&&(Le.textContent=h||(E?"已选文档":"尚未设定指定文档"),Le.title=h||""),ue&&(ue.textContent=x())};ue&&ue.addEventListener("click",()=>{p==="daily"?p=e?"current":"custom":p==="current"?p="custom":p="daily";try{n?.setItem("lv-lifelog-target-mode",p)}catch{}ye&&(ye.style.display=p==="daily"?"flex":"none"),Ee&&(Ee.style.display=p==="custom"?"flex":"none"),ue.textContent=x(),de(6)}),X&&(Ge().then(y=>{!X.isConnected||!y.length||(X.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+y.map(d=>`<option value="${M(d.id)}" ${d.id===s?"selected":""}>📔 ${M(d.name)}</option>`).join(""))}).catch(()=>{}),X.addEventListener("change",()=>{s=X.value.trim(),$e({lifeLogNotebookId:s||void 0})})),R.querySelector(".lv-qw-bind-cur-btn")?.addEventListener("click",()=>{e&&(E=e.id,h=e.title,$e({lifeLogDocumentId:E,lifeLogDocumentTitle:h}),N(),de(8),D.capsule({source:"LifeLog",message:`已设定指定文档为《${e.title}》`,duration:2200,archive:!1}))});let V=y=>{let d=R.querySelector(".lv-qw-card");if(!d)return;let m=d.querySelector(".lv-qw-doc-picker-modal");if(m){m.remove();return}let b=g.createElement("div");b.className="lv-qw-doc-picker-modal",b.innerHTML=`
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <strong style="font-size:12px;color:var(--lv-lp-text);">🔍 选取 LifeLog 指定目标文档</strong>
                <button type="button" class="lv-qw-doc-picker-close" aria-label="关闭选取" title="关闭 (Esc)" style="border:none;background:transparent;cursor:pointer;color:var(--lv-lp-text-sub);font-size:14px;padding:4px 8px;min-width:32px;min-height:32px;border-radius:5px;">✕</button>
            </div>
            <input type="text" class="lv-qw-doc-search-input" placeholder="输入关键词搜索文档..." autofocus />
            <div class="lv-qw-doc-results"></div>
        `;let $=b.querySelector(".lv-qw-doc-search-input"),H=b.querySelector(".lv-qw-doc-results"),O=()=>b.remove();b.querySelector(".lv-qw-doc-picker-close")?.addEventListener("click",O);let te=async ie=>{if(H){H.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索中…</div>';try{let K=ie.trim(),se=K.replace(/'/g,"''").replace(/([%_\\])/g,"\\$1"),xe=K?`SELECT id, content FROM blocks WHERE type='d' AND content LIKE '%${se}%' ESCAPE '\\' ORDER BY updated DESC LIMIT 15`:"SELECT id, content FROM blocks WHERE type='d' ORDER BY updated DESC LIMIT 15",De=await ge("/api/query/sql",{stmt:xe}),Te=Array.isArray(De.data)?De.data:[];Te.length>0?(H.innerHTML=Te.map(ve=>`
                        <button type="button" class="lv-qw-doc-item" data-doc-id="${ve.id}" data-doc-title="${M(ve.content||"未命名文档")}">
                            <span>📄 ${M(ve.content||"未命名文档")}</span>
                            <small style="color:var(--lv-lp-text-sub);font-size:10px;">${ve.id.slice(0,15)}</small>
                        </button>
                    `).join(""),H.querySelectorAll(".lv-qw-doc-item").forEach(ve=>{ve.addEventListener("click",()=>{let he=ve.getAttribute("data-doc-id")||"",le=ve.getAttribute("data-doc-title")||"";y({id:he,content:le}),O()})})):H.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">未找到相关文档</div>'}catch{H&&(H.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索失败</div>')}}},Z=null;$?.addEventListener("input",()=>{Z&&Ae(Z),Z=f.setTimeout(()=>{te($.value)},120)}),d.appendChild(b),te(""),f.setTimeout(()=>$?.focus(),40)};R.querySelector(".lv-qw-pick-doc-btn")?.addEventListener("click",()=>{de(6),V(y=>{E=y.id,h=y.content,$e({lifeLogDocumentId:E,lifeLogDocumentTitle:h}),N(),D.capsule({source:"LifeLog",message:`已设定指定文档为《${y.content}》`,duration:2200,archive:!1})})});let ee=R.querySelector(".lv-qw-hidden-file-input"),c=R.querySelector(".lv-qw-attach-list"),C=R.querySelectorAll(".lv-qw-mode-pill");C.forEach(y=>{y.addEventListener("click",()=>{let d=y.getAttribute("data-attach-mode");d&&d!==T&&(T=d,C.forEach(m=>m.classList.toggle("is-active",m.getAttribute("data-attach-mode")===d)),$e({quickNoteAttachMode:d}),L.forEach(m=>{m.mode=d}),_(),de(6),D.capsule({source:"LifeLog",message:d==="assets"?"已切换：存入知识库 (assets 跨端漫游)":"已切换：插入对应链接 (file:// 本地直链)",duration:1800,archive:!1}))})});let _=()=>{if(c){if(L.length===0){c.style.display="none",c.innerHTML="",G();return}c.style.display="flex",c.innerHTML=L.map(y=>`
            <div class="lv-qw-attach-chip" data-att-id="${y.id}">
                ${y.previewUrl?`<img class="lv-qw-attach-thumb" src="${y.previewUrl}" alt="${M(y.name)}" />`:`<span style="font-size:14px;">${y.type==="video"?"📹":"📎"}</span>`}
                <span class="lv-qw-attach-name" title="${M(y.name)}">${M(y.name)}</span>
                <small class="lv-qw-attach-size">${y.sizeStr}</small>
                <button type="button" class="lv-qw-item-mode-btn" data-toggle="${y.id}" title="点击切换此文件的插入模式">${y.mode==="assets"?"💾 知识库":"🔗 本地链"}</button>
                <button type="button" class="lv-qw-attach-remove" data-del="${y.id}" title="移除附件">✕</button>
            </div>
        `).join(""),c.querySelectorAll("[data-toggle]").forEach(y=>{y.addEventListener("click",d=>{d.stopPropagation();let m=y.getAttribute("data-toggle"),b=L.find($=>$.id===m);b&&(b.mode=b.mode==="assets"?"local-link":"assets",_())})}),c.querySelectorAll("[data-del]").forEach(y=>{y.addEventListener("click",d=>{d.stopPropagation();let m=y.getAttribute("data-del"),b=L.findIndex($=>$.id===m);if(b>=0){let $=L[b];if($){if($.previewUrl)try{URL.revokeObjectURL($.previewUrl)}catch{}ge("/api/file/removeFile",{path:`/data/assets/${$.name}`}).catch(()=>{})}L.splice(b,1),_()}})}),G()}},k=y=>{for(let d of y){let m=d.type.startsWith("image/")?"image":d.type.startsWith("video/")?"video":"file",b=String(d.path||""),$=d.size>1024*1024?`${(d.size/(1024*1024)).toFixed(1)}MB`:`${Math.round(d.size/1024)}KB`,H=m==="image"?URL.createObjectURL(d):void 0;L.push({id:`att-${Y.now()}-${Math.random().toString(36).slice(2,6)}`,file:d,name:d.name,sizeStr:$,type:m,mode:T,localPath:b,previewUrl:H})}_(),de(8)};R.querySelector(".lv-qw-btn-img")?.addEventListener("click",()=>{ee&&(ee.accept="image/*",ee.click())}),R.querySelector(".lv-qw-btn-video")?.addEventListener("click",()=>{ee&&(ee.accept="video/*",ee.click())}),R.querySelector(".lv-qw-btn-file")?.addEventListener("click",()=>{ee&&(ee.accept="*/*",ee.click())}),ee?.addEventListener("change",()=>{ee.files?.length&&(k(Array.from(ee.files)),ee.value="")}),S?.addEventListener("dragover",y=>{y.preventDefault(),S.classList.add("is-dragover")}),S?.addEventListener("dragleave",()=>{S.classList.remove("is-dragover")}),S?.addEventListener("drop",y=>{y.preventDefault(),S.classList.remove("is-dragover"),y.dataTransfer?.files?.length&&(k(Array.from(y.dataTransfer.files)),D.capsule({source:"LifeLog",message:`📎 已拖入 ${y.dataTransfer.files.length} 个文件`,duration:1800,archive:!1}))}),S?.addEventListener("paste",y=>{let d=y;d.clipboardData?.files?.length&&(k(Array.from(d.clipboardData.files)),D.capsule({source:"LifeLog",message:"📎 已添加剪贴板文件",duration:1800,archive:!1}))}),R.querySelector(".lv-qw-tags-row")?.addEventListener("click",y=>{let d=y.target?.closest(".lv-qw-tag-chip");if(!d||!S)return;let m=d.getAttribute("data-insert")||"";de(6);let b=m;if(m==="time")b=`${String(new Y().getHours()).padStart(2,"0")}:${String(new Y().getMinutes()).padStart(2,"0")} `;else if(m==="date"){let O=new Y;b=`${O.getFullYear()}-${String(O.getMonth()+1).padStart(2,"0")}-${String(O.getDate()).padStart(2,"0")} `}else m==="doclink"&&e&&(b=`[《${e.title}》](siyuan://blocks/${e.id}) `);let $=S.selectionStart??S.value.length,H=S.selectionEnd??S.value.length;S.value=S.value.slice(0,$)+b+S.value.slice(H),S.selectionStart=S.selectionEnd=$+b.length,S.dispatchEvent(new He("input")),S.focus();try{n?.setItem(ot,S.value)}catch{}});let I=n?.getItem(ot);if(I&&S&&(S.value=I,W)){let y=Number(n?.getItem(Et)||0),d=W.querySelector(".lv-qw-draft-hint-text")||W.querySelector("span");if(d&&y>0){let m=new Y(y);d.textContent=`🌱 已恢复未保存草稿 · 存于 ${String(m.getHours()).padStart(2,"0")}:${String(m.getMinutes()).padStart(2,"0")}`}W.style.display="flex"}R.addEventListener("click",y=>{y.target?.closest(".lv-qw-undo-btn")&&(y.stopPropagation(),ho(fn(),"LifeLog",()=>{let m=R?.querySelector(".lv-qw-recent-strip");m&&(m.outerHTML=B())}))}),R.querySelector(".lv-qw-draft-clear")?.addEventListener("click",()=>{ae();try{n?.removeItem(ot),n?.removeItem(Et)}catch{}S&&(S.value="",S.dispatchEvent(new He("input"))),ae(),W&&(W.style.display="none"),S?.focus()}),R.addEventListener("click",y=>{let d=y.target?.closest(".lv-qw-attach-thumb img");if(d?.src){y.stopPropagation(),de(6);let m=g.createElement("div");m.className="lv-qw-lightbox",m.style.cssText="position:fixed;inset:0;z-index:1150;background:rgba(0,0,0,0.85);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;cursor:zoom-out;animation:lvNoticeFadeIn .15s ease-out;",m.innerHTML=`<img src="${M(d.src)}" style="max-width:92vw;max-height:88vh;object-fit:contain;border-radius:8px;box-shadow:0 12px 36px rgba(0,0,0,0.5);" /><button type="button" class="lv-qw-lightbox-close" aria-label="关闭图片" title="关闭 (Esc)" style="position:absolute;top:16px;right:20px;font-size:24px;color:#fff;background:transparent;border:none;cursor:pointer;padding:8px;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;">✕</button>`;let b=()=>{m.remove()};m.addEventListener("click",b),g.body.appendChild(m)}});let G=()=>{if(!ne)return;let y=L.filter($=>$.type==="image").length,d=L.filter($=>$.type!=="image").length,m=[];y&&m.push(`📷×${y}`),d&&m.push(`📎×${d}`);let b=m.length?` ${m.join(" ")}`:"";ne.textContent=`${A()} ${r}：${S?.value?.trim()||"..."}${b}`};G();let Q=()=>{let d=j?.querySelector(".lv-qw-add-cat-input")?.value?.trim();a=!1,d&&(o.includes(d)||(o.push(d),$e({lifeLogCategories:o})),r=d,de(8)),j&&(j.innerHTML=P()),G(),S?.focus()};j?.addEventListener("keydown",y=>{let d=y;d.isComposing||d.keyCode===229||j.querySelector(".lv-qw-add-cat-input")&&(d.key==="Enter"?(d.preventDefault(),d.stopPropagation(),Q()):d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),a=!1,j.innerHTML=P(),S?.focus()))}),j?.addEventListener("click",y=>{let d=y.target;if(d?.closest(".lv-qw-add-cat-btn")){de(8),a=!0,j.innerHTML=P(),f.setTimeout(()=>j.querySelector(".lv-qw-add-cat-input")?.focus(),20);return}if(d?.closest(".lv-qw-add-cat-confirm")){Q();return}if(d?.closest(".lv-qw-add-cat-cancel")){a=!1,j.innerHTML=P(),S?.focus();return}let m=d?.closest(".lv-qw-cat-del");if(m){y.stopPropagation();let $=m.getAttribute("data-del-cat"),H=$?o.indexOf($):-1;H!==-1&&o.length>1&&(o.splice(H,1),r===$&&(r=o[0]||"日记"),$e({lifeLogCategories:o}),j.innerHTML=P(),G(),de(6));return}let b=d?.closest(".lv-qw-cat-chip");b&&(j.querySelectorAll(".lv-qw-cat-chip").forEach($=>$.classList.remove("active")),b.classList.add("active"),r=b.getAttribute("data-cat")||"日记",de(6),G())}),oe?.addEventListener("click",y=>{let d=y.target?.closest(".lv-qw-time-chip");d&&(oe.querySelectorAll(".lv-qw-time-chip").forEach(m=>m.classList.remove("active")),d.classList.add("active"),i=parseInt(d.getAttribute("data-offset")||"0",10),de(6),G())}),S?.addEventListener("keydown",y=>{if(!(y.isComposing||y.keyCode===229)&&y.key==="Tab"&&!y.shiftKey){y.preventDefault();let d=S.selectionStart??S.value.length,m=S.selectionEnd??S.value.length;S.value=S.value.slice(0,d)+"  "+S.value.slice(m),S.selectionStart=S.selectionEnd=d+2,S.dispatchEvent(new He("input"))}}),S?.addEventListener("input",()=>{J(),G()})}function Dn(t="topbar"){if(typeof g>"u")return;be(),fe();let e=t,n=ft({icon:"⚙️",title:"小驴罗盘与全生态统一设置",badgeHtml:'<span class="lv-qw-badge">通用调度中枢</span>',bodyHtml:`
            <div class="lv-cfg-container" style="display:flex;width:100%;height:100%;min-height:0;flex:1 1 auto;">
                <div class="lv-cfg-sidebar"></div>
                <div class="lv-cfg-panel"></div>
            </div>
        `,primaryLabel:"保存并关闭",onSave:async(v,w)=>{w(),D.capsule({source:"罗盘设置",message:"✓ 设置已全部保存生效",duration:2200,level:"success",archive:!1})}});if(!n)return;let o=n.querySelector(".lv-qw-card");o&&(o.style.width="min(760px, 94vw)",o.style.maxWidth="760px",o.style.height="min(560px, 86vh)",o.style.maxHeight="560px",o.style.display="flex",o.style.flexDirection="column");let l=n.querySelector(".lv-qw-body");l&&(l.style.flex="1 1 auto",l.style.minHeight="0",l.style.padding="0",l.style.display="flex",l.style.overflow="hidden");let r=n.querySelector(".lv-qw-tip"),s=v=>{r&&(r.textContent=v||"✓ 已实时自动保存",r.style.color="var(--lv-lp-accent, #2563eb)",r.style.fontWeight="600",f.setTimeout(()=>{r&&(r.textContent=Re()?"点「保存并关闭」退出 · 修改已实时生效":"修改实时生效 · Esc 或点「保存并关闭」退出",r.style.color="",r.style.fontWeight="")},2200))},i=(v,w,S)=>{let z=h.find(F=>F.id===v);z&&z.render(w,S)},a=v=>{let w=Pe.getEnabledActions(!0).filter(z=>z.installed!==!1&&!z.destructive&&z.id!=="delete-block");return[`<option value="none" ${v==="none"?"selected":""}>🚫 关闭双击（仅单击展开菜单）</option>`,...w.map(z=>`<option value="${M(z.id)}" ${z.id===v?"selected":""}>${M(z.glyph||"⚡")} ${M(z.label)}</option>`)].join("")},u={"siyuan-checkin":"小驴打卡","siyuan-home":"小驴管家","siyuan-contacts":"小驴人脉","siyuan-glean":"小驴拾遗","siyuan-lv-cards":"小驴闪卡","siyuan-exam":"小驴考试","xiaolv-common":"小驴常用","siyuan-speed-switch":"小驴雷切"},p=()=>{let v=q.getLvEcosystemToggles(),w=Object.entries(u).map(([S,z])=>{let F=v.aiSharedKeyAllowedPlugins?.[S]!==!1;return`<label style="display:inline-flex;align-items:center;gap:4px;font-size:11px;padding:2px 7px;border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));background:var(--lv-lp-card-bg,#fff);cursor:pointer;">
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
                    <input type="checkbox" class="lv-eco-toggle" data-key="blockAssistant" ${v.blockAssistant?"checked":""} />
                </label>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;padding-left:14px;color:var(--lv-lp-text-sub,#64748b);">
                    <span>↳ 仅用快捷键 Alt+B 唤醒（隐藏悬浮入口）</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="blockAssistantAltBOnly" ${v.blockAssistantAltBOnly?"checked":""} />
                </label>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <span>② 小驴罗盘总入口（顶栏磁贴 / 移动球 / 弹出坞）</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="launchpad" ${v.launchpad?"checked":""} />
                </label>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <span>③ 统一通知中心</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="noticeCenter" ${v.noticeCenter?"checked":""} />
                </label>
                <div style="display:flex;flex-wrap:wrap;gap:12px;padding-left:14px;font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);">
                    <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
                        <input type="checkbox" class="lv-eco-toggle" data-key="externalModalHarmonizer" ${v.externalModalHarmonizer?"checked":""} />
                        <span>第三方弹窗收拢哨兵</span>
                    </label>
                    <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
                        <input type="checkbox" class="lv-eco-toggle" data-key="nativeMessageBridge" ${v.nativeMessageBridge?"checked":""} />
                        <span>原生 #message 接管</span>
                    </label>
                </div>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <span>④ 仅允许思源本体 AI（硬阻断一切外部模型与公用池外发）</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="aiSiyuanOnly" ${v.aiSiyuanOnly?"checked":""} />
                </label>
                <div style="padding-left:14px;display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">↳ 共享 AI Key 按插件授权（取消勾选将拒绝读取共享密钥）：</span>
                    <div style="display:flex;flex-wrap:wrap;gap:5px;">${w}</div>
                </div>
                <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <span>⑤ 活动流与日记联动（关闭后停采活动与停写日记）</span>
                    <input type="checkbox" class="lv-eco-toggle" data-key="activityLog" ${v.activityLog?"checked":""} />
                </label>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                    <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
                        <input type="checkbox" class="lv-eco-toggle" data-key="autoSnapshotVault" ${v.autoSnapshotVault?"checked":""} />
                        <span>⑥ 8 仓共用跨机自动快照容灾</span>
                    </label>
                    <button type="button" class="lv-qw-tag-chip lv-eco-open-vault-wizard-btn" style="padding:2px 9px;font-size:11px;">🛡️ 打开恢复向导</button>
                </div>
            </div>
        `},E=(v,w)=>{v.querySelectorAll(".lv-eco-toggle").forEach(S=>{S.addEventListener("change",()=>{let z=S.getAttribute("data-key");if(!z)return;let F=!!S.checked;if(q.setLvEcosystemToggles({[z]:F}),z==="blockAssistant")try{Pe.setEnabled(F)}catch{}w("✓ 生态总控开关已更新")})}),v.querySelectorAll(".lv-eco-ai-plugin-allow").forEach(S=>{S.addEventListener("change",()=>{let z=S.getAttribute("data-plugin-id");if(!z)return;let ae={...q.getLvEcosystemToggles().aiSharedKeyAllowedPlugins||{},[z]:!!S.checked};q.setLvEcosystemToggles({aiSharedKeyAllowedPlugins:ae}),w("✓ 共享 AI Key 插件授权已更新")})}),v.querySelector(".lv-eco-open-vault-wizard-btn")?.addEventListener("click",()=>{q.openVaultRestoreWizard?.()})},h=[{id:"topbar",title:"顶栏与罗盘",icon:"📌",render:(v,w)=>{let S=Se(),z=S.getItems(),F=Pe.isEnabled(),ae=Pe.getDoubleClickActionId();v.innerHTML=p()+`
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
                                ${a(ae)}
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
                        ${z.map((j,oe)=>{let W=M(j.id),X=M(j.fullName&&!j.fullName.includes("<")?j.fullName:j.name||j.id),ue=Xe(j.id,j.color),ye=Kt(j.id,16),Ee=oe===0,Le=oe===z.length-1;return`
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));flex-wrap:wrap;">
                                    <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 160px;">
                                        <span style="color:${ue};display:inline-flex;align-items:center;flex-shrink:0;">${ye}</span>
                                        <div style="display:flex;flex-direction:column;gap:1px;min-width:0;">
                                            <strong style="font-size:13px;color:var(--lv-lp-text);">${X}</strong>
                                            <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${M(j.desc||"")}</span>
                                        </div>
                                    </div>
                                    <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                                        <button type="button" class="lv-qw-tag-chip lv-cfg-order-up-btn" data-order-id="${W}" title="上移磁贴" aria-label="上移" ${Ee?"disabled":""} style="padding:3px 7px;font-size:11px;min-width:26px;opacity:${Ee?"0.4":"1"};">↑</button>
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
                `,E(v,w);let re=v.querySelector(".lv-cfg-block-assistant-toggle"),J=v.querySelector(".lv-cfg-block-assistant-state"),R=j=>{re&&(re.checked=j),J&&(J.textContent=j?"已启用":"已停用")};if(re?.addEventListener("change",()=>{let j=!!re.checked;Pe.setEnabled(j),R(j),w(j?"✓ 已启用块助手":"✓ 已停用并清理块助手")}),typeof f<"u"){let j=oe=>{if(!v.isConnected){f.removeEventListener("lv-block-assistant-toggle",j);return}let W=oe?.detail?.enabled;R(typeof W=="boolean"?W:Pe.isEnabled())};f.addEventListener("lv-block-assistant-toggle",j)}let ne=v.querySelector(".lv-cfg-ba-dblclick-select");ne?.addEventListener("change",()=>{let j=Pe.setDoubleClickActionId(ne.value);ne.value=j,w(j==="none"?"✓ 已关闭胶囊双击触发":"✓ 双击触发动作已保存")}),v.querySelectorAll(".lv-cfg-state-select").forEach(j=>{j.addEventListener("change",()=>{let oe=j.getAttribute("data-plugin-id"),W=j.value;oe&&(W==="pinned"||W==="docked"||W==="hidden")&&(S.setPluginState(oe,W),tt(),w("✓ 图标状态已更新"))})}),v.querySelectorAll(".lv-cfg-order-up-btn").forEach(j=>{j.addEventListener("click",()=>{let oe=j.getAttribute("data-order-id");oe&&S.movePluginOrder?.(oe,"up")&&(i("topbar",v,w),w("✓ 磁贴已上移"))})}),v.querySelectorAll(".lv-cfg-order-down-btn").forEach(j=>{j.addEventListener("click",()=>{let oe=j.getAttribute("data-order-id");oe&&S.movePluginOrder?.(oe,"down")&&(i("topbar",v,w),w("✓ 磁贴已下移"))})}),v.querySelector(".lv-cfg-reset-order-btn")?.addEventListener("click",()=>{S.resetPluginOrder?.(),i("topbar",v,w),w("✓ 已恢复默认顺序")}),v.querySelector(".lv-cfg-all-pinned-btn")?.addEventListener("click",()=>{S.getItems().forEach(j=>S.setPluginState(j.id,"pinned")),tt(),i("topbar",v,w),w("✓ 已全部平铺至顶栏")}),v.querySelector(".lv-cfg-all-docked-btn")?.addEventListener("click",()=>{S.getItems().forEach(j=>S.setPluginState(j.id,"docked")),tt(),i("topbar",v,w),w("✓ 已全部收敛至罗盘")})}},{id:"block-assistant",title:"块助手",icon:"🧩",render:(v,w)=>{let S=Pe.isEnabled(),z=Pe.getDoubleClickActionId();v.innerHTML=`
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
                                ${a(z)}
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
                `;let F=v.querySelector(".lv-cfg-block-assistant-toggle"),ae=v.querySelector(".lv-cfg-block-assistant-state");F?.addEventListener("change",()=>{let J=!!F.checked;Pe.setEnabled(J),ae&&(ae.textContent=J?"已启用":"已停用"),w(J?"✓ 已启用块助手":"✓ 已停用并清理块助手")});let re=v.querySelector(".lv-cfg-ba-dblclick-select");re?.addEventListener("change",()=>{let J=Pe.setDoubleClickActionId(re.value);re.value=J,w(J==="none"?"✓ 已关闭胶囊双击触发":"✓ 双击触发动作已保存")}),v.querySelector(".lv-cfg-open-ba-store-btn")?.addEventListener("click",()=>{Pe.openStoreDialog({onConfigChange:()=>{v.isConnected&&i("block-assistant",v,w)}})})}},{id:"workspace",title:"极速工作台",icon:"⚡",render:(v,w)=>{let S=Fe(),z=ro(),F=dt(),ae=S.lifeLogCategories||dn,re=["日记","工作","家庭","思考","记录","读书","复盘","灵感","健康"];v.innerHTML=`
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
                                ${re.map(W=>`<button type="button" class="lv-qw-tag-chip lv-cfg-add-cat-btn" data-cat="${M(W)}" style="padding:2px 7px;font-size:11px;${ae.includes(W)?"background:var(--lv-lp-accent-soft);color:var(--lv-lp-accent);font-weight:600;":""}">${M(W)}</button>`).join("")}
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
                `;let J=v.querySelector(".lv-cfg-lifelog-cats"),R=()=>{if(!J)return;let W=J.value.split(/[,，]/).map(X=>X.trim()).filter(Boolean);W.length>0&&($e({lifeLogCategories:W}),w("✓ 分类已保存"))};J?.addEventListener("change",R),v.querySelectorAll(".lv-cfg-add-cat-btn").forEach(W=>{W.addEventListener("click",()=>{let X=W.getAttribute("data-cat");if(!X||!J)return;let ue=J.value.split(/[,，]/).map(ye=>ye.trim()).filter(Boolean);ue.includes(X)||(ue.push(X),J.value=ue.join(", "),R(),i("workspace",v,w))})});let ne=v.querySelector(".lv-cfg-diary-zone-fold-toggle"),j=v.querySelector(".lv-cfg-diary-zone-fold-state");ne?.addEventListener("change",()=>{let W=!!ne.checked;lo({defaultFolded:W}),j&&(j.textContent=W?"默认折叠":"默认展开"),w(W?"✓ 日记小驴记录区已设为默认折叠":"✓ 日记小驴记录区已设为默认展开")}),v.querySelector(".lv-cfg-diary-zone-level-select")?.addEventListener("change",W=>{let X=Number(W.target.value)===3?3:4;lo({headingLevel:X}),w(`✓ 小驴记录区标题级别已设为${X===3?"三级":"四级"}`)});let oe=v.querySelector(".lv-cfg-nb-select");oe&&(Ge().then(W=>{!oe.isConnected||!W.length||(oe.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+W.map(X=>`<option value="${M(X.id)}" ${X.id===S.lifeLogNotebookId?"selected":""}>📔 ${M(X.name)}</option>`).join(""))}).catch(()=>{}),oe.addEventListener("change",()=>{let W=oe.value.trim();$e({lifeLogNotebookId:W||void 0,diaryNotebookId:W||void 0,quickNoteNotebookId:W||void 0}),w("✓ 目标日记本已更新")})),v.querySelector(".lv-cfg-mobile-mode-select")?.addEventListener("change",W=>{let X=W.target.value;(X==="both"||X==="ball"||X==="topbar"||X==="none")&&(rn(X),w("✓ 手机端入口已保存"))}),v.querySelector(".lv-cfg-attach-mode-select")?.addEventListener("change",W=>{let X=W.target.value;$e({quickNoteAttachMode:X}),w("✓ 附件存储策略已保存")})}},{id:"appearance",title:"动态与庆祝",icon:"🎨",render:v=>{v.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);margin-bottom:8px;">
                        🎨 <strong>全生态动态与庆祝效果</strong>：集中管理减弱动态效果与关闭庆祝撒花，对本机全部小驴插件生效，各单插件不再重复设置。
                    </div>
                    <div class="lv-cfg-uiprefs-mount"></div>
                `;let w=v.querySelector(".lv-cfg-uiprefs-mount"),S=typeof f<"u"&&f.LvUiPrefs||null;w&&S&&typeof S.createLvUiPrefsSection=="function"?w.appendChild(S.createLvUiPrefsSection({scope:"ecosystem"})):w&&(w.innerHTML=`
                        <div style="padding:16px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:12px;color:var(--lv-lp-text-sub);">
                            已接入全生态统一偏好键（lv_ui_prefs_v1），支持动效总档（完整/精简/关闭）与庆祝效果自主配置。
                        </div>
                    `)}},{id:"ai",title:"AI 调度中枢",icon:"🤖",render:(v,w)=>{try{Zo().getConfig()}catch{}let S=typeof f<"u"&&f.loadAiRouterConfig||null,z=typeof f<"u"&&f.saveAiRouterConfig||null,F=()=>typeof S=="function"?S():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},ae=J=>{let R=F(),ne=R.preferredProvider||"auto",j=typeof J?.buildAiWaterfallFlowchartHtml=="function"?J.buildAiWaterfallFlowchartHtml(ne):"",oe=typeof J?.buildAiTierCardsHtml=="function"?J.buildAiTierCardsHtml(R,!1):"";v.innerHTML=`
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
                    `;let W=()=>{if(typeof S!="function"||typeof z!="function")return;let X=S(),ue=v.querySelector(".lv-cfg-ai-pref-provider")?.value||"auto",ye=v.querySelector(".lv-cfg-ai-custom-url")?.value.trim()||void 0,Ee=v.querySelector(".lv-cfg-ai-custom-key"),Le=Ee?.value.trim()||"",N=v.querySelector(".lv-cfg-ai-custom-model")?.value.trim()||void 0,V=v.querySelector(".lv-cfg-ai-ollama-url")?.value.trim()||void 0,ee=!!v.querySelector(".lv-cfg-ai-public-free-toggle")?.checked;if(Le){let C=typeof f<"u"&&f.saveTier2SecretToHost||null;(typeof C=="function"?Promise.resolve(C(Le)):Fn(Le)).then(k=>{if(k?.ok){try{if(typeof Me<"u"){let G=Me.getItem("lv_ai_router_config_v1");if(G){let Q=JSON.parse(G);Q?.userCustom&&"apiKey"in Q.userCustom&&(delete Q.userCustom.apiKey,Q.userCustom.hasSecret=!0,Me.setItem("lv_ai_router_config_v1",JSON.stringify(Q)))}}}catch{}let I=S();I?.userCustom&&delete I.userCustom.apiKey,I.userCustom={...I.userCustom||{},hasSecret:!0,secretSlot:"lv_ai_secret_tier2_apikey"},z(I),Ee&&(Ee.value="",Ee.placeholder="•••••••• (已安全存入思源密钥库，留空保持不变)",Ee.setAttribute("data-has-secret","true"))}}).catch(()=>{})}let c=!!(typeof f<"u"&&f.hasTier2SecretConfigured?.());X.preferredProvider=ue==="auto"?void 0:ue,X.userCustom={...X.userCustom||{},baseUrl:ye,model:N,hasSecret:c,secretSlot:"lv_ai_secret_tier2_apikey"},delete X.userCustom.apiKey,X.ollama={...X.ollama||{},baseUrl:V},X.publicFree={...X.publicFree||{},enabled:ee},z(X)};J?.attachAiHubEventListeners?.(v,W,w)},re=q.getAiHubUi?.();if(re&&typeof re.buildAiWaterfallFlowchartHtml=="function"){ae(re);return}if(v.innerHTML=`
                    <div class="lv-ai-hub-container">
                        <div style="background:rgba(124,58,237,0.06);border:1px solid rgba(124,58,237,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text);">
                            🤖 <strong>全生态统一 AI 调度中枢</strong>：在此配置一次，闪卡拟题、考试分析、打卡解析、罗盘对账等 8 大官方插件<strong>全域即刻生效</strong>。默认五级智能阶梯切换（思源智能体 ➔ 自配密钥 ➔ 本地 Ollama ➔ 免费通道 ➔ 离线规则）。
                        </div>
                        <div class="lv-ai-hub-loading" style="padding:28px 16px;text-align:center;border-radius:10px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.12));color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;">
                            ⏳ 正在加载 AI 调度中枢…
                        </div>
                    </div>
                `,typeof q.loadAiHubUi=="function")q.loadAiHubUi().then(J=>{if(!(!v.isConnected||e!=="ai"))if(J&&typeof J.buildAiWaterfallFlowchartHtml=="function")ae(J);else{let R=v.querySelector(".lv-ai-hub-loading");R&&(R.textContent="⚠️ AI 调度中枢分包暂不可用，请检查插件资源目录后重试。")}}).catch(()=>{if(!v.isConnected||e!=="ai")return;let J=v.querySelector(".lv-ai-hub-loading");J&&(J.textContent="⚠️ 暂无法加载 AI 调度中枢（离线或分包加载失败），请稍后重试。")});else{let J=v.querySelector(".lv-ai-hub-loading");J&&(J.textContent="⚠️ AI 调度中枢分包加载接口未就绪，请更新底座后重试。")}}},{id:"notice",title:"通知与免打扰",icon:"🔕",render:(v,w)=>{let S=rt(),z=tn(),F=D.getMutedCategories?D.getMutedCategories():[],ae=D.getHistory(),re=D.getUnreadCount();v.innerHTML=`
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
                                <span style="font-size:11.5px;color:var(--lv-lp-text-sub);">已留存 ${ae.length} 条通知记录 · 其中 ${re} 条未读</span>
                            </div>
                            <div style="display:flex;gap:6px;">
                                <button type="button" class="lv-qw-tag-chip lv-cfg-mark-all-read-btn" style="padding:3px 9px;font-size:11.5px;color:var(--lv-lp-accent);">全部标记已读</button>
                                <button type="button" class="lv-qw-tag-chip lv-cfg-clear-history-btn" style="padding:3px 9px;font-size:11.5px;color:#ef4444;">清空历史记录</button>
                            </div>
                        </div>
                    </div>
                `,v.querySelector(".lv-cfg-toggle-focus-btn")?.addEventListener("click",()=>{if(rt())on(),de(8),w("已退出专注模式");else{let J=new Y,R=new Y(J);R.setHours(23,0,0,0),R.getTime()<=J.getTime()&&R.setTime(J.getTime()+2*36e5),nn(R.getTime()),de(10),w(`已开启专注模式至 ${R.toTimeString().slice(0,5)}`)}i("notice",v,w),ze()}),v.querySelectorAll(".lv-cfg-unmute-cat-btn").forEach(J=>{J.addEventListener("click",()=>{let R=J.getAttribute("data-cat");R&&(D.clearCategoryMute(R),w(`已恢复「${R}」正常提醒`),i("notice",v,w))})}),v.querySelector(".lv-cfg-clear-all-mute-btn")?.addEventListener("click",()=>{F.forEach(J=>D.clearCategoryMute(J.category)),w("已清空全部免打扰设置"),i("notice",v,w)}),v.querySelector(".lv-cfg-mark-all-read-btn")?.addEventListener("click",()=>{D.markAllRead(),w("已全部标为已读"),i("notice",v,w),ze()}),v.querySelector(".lv-cfg-clear-history-btn")?.addEventListener("click",()=>{D.clearHistory(),w("已清空通知历史记录"),i("notice",v,w),ze()})}},{id:"automation",title:"自动化联动",icon:"🔄",render:(v,w)=>{let S=jt.getRules();v.innerHTML=`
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
                `,v.querySelectorAll(".lv-cfg-rule-toggle").forEach(z=>{z.addEventListener("change",()=>{let F=z.getAttribute("data-rule-id");F&&(jt.toggleRule(F,!!z.checked),w(z.checked?"✓ 规则已启用":"✓ 规则已停用"))})})}}],x=[...h,...ka],L=x.find(v=>v.id===e)||x[0];L&&(e=L.id);let T=n.querySelector(".lv-cfg-sidebar"),A=n.querySelector(".lv-cfg-panel"),P=()=>{T&&(T.innerHTML=x.map(v=>`
            <button type="button" class="lv-cfg-tab-btn ${v.id===e?"active":""}" data-cfg-tab="${v.id}">
                <span>${v.icon}</span>
                <span>${M(v.title)}</span>
                ${v.badge?`<span style="font-size:10px;padding:1px 5px;border-radius:10px;background:rgba(37,99,235,0.1);color:#2563eb;margin-left:auto;">${M(v.badge)}</span>`:""}
            </button>
        `).join(""),T.querySelectorAll(".lv-cfg-tab-btn").forEach(v=>{v.addEventListener("click",()=>{let w=v.getAttribute("data-cfg-tab");w&&w!==e&&(de(6),e=w,P(),B())})}))},B=()=>{if(!A)return;A.innerHTML="";let v=x.find(w=>w.id===e)||x[0];v&&v.render(A,s)};P(),B()}function Nn(){if(typeof g>"u")return;try{Ne?.pop?.("lv-sponsor-modal")}catch{}let t=g.getElementById("lv-sponsor-modal-mask");if(t)try{t.remove()}catch{}let n=`${q.resolveLvAssetBase?q.resolveLvAssetBase():"./"}lv-sponsor-card.png`,o=g.createElement("div");o.id="lv-sponsor-modal-mask",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-label","为小飞驴投喂 Token 算力"),o.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.58);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;animation:lvNoticeFadeIn 0.16s ease-out both;";let l=g.createElement("div");l.style.cssText="position:relative;background:var(--lv-lp-card-bg,#ffffff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));border-radius:18px;box-shadow:0 20px 48px -12px rgba(15,23,42,0.28);max-width:min(92vw,680px);max-height:min(92vh,840px);overflow-y:auto;padding:20px 22px;display:flex;flex-direction:column;align-items:center;gap:14px;box-sizing:border-box;",l.innerHTML=`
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
    `;let r=l.querySelector(".lv-sponsor-img"),s=l.querySelector(".lv-sponsor-img-box");r&&s&&r.addEventListener("error",()=>{s.innerHTML=`<div style="padding:20px;text-align:center;font-size:13px;line-height:1.7;color:var(--lv-lp-text,#0f172a);">感谢支持小飞驴生态！暂未加载赞助二维码，欢迎加入官方交流反馈群 <strong>${M(Ke)}</strong> 或联系邮箱 <strong>${M(Dt)}</strong>。</div>`}),o.appendChild(l),g.body.appendChild(o);let i=null,a=!1,u=E=>{if(!(E.isComposing||E.keyCode===229)&&E.key==="Escape"){if(E.defaultPrevented)return;let h=Ne?.top?.();if(h&&h.id!=="lv-sponsor-modal")return;E.preventDefault?.(),E.stopPropagation?.(),E.stopImmediatePropagation?.(),p()}},p=()=>{try{i?.()}catch{}i=null;try{Ne?.pop?.("lv-sponsor-modal")}catch{}if(a){a=!1;try{g.removeEventListener("keydown",u,!0)}catch{}}try{o.remove()}catch{}};typeof Ne?.push=="function"?i=Ne.push({id:"lv-sponsor-modal",type:"dialog",layer:"modal",dismiss:()=>(p(),!0)}):(a=!0,g.addEventListener("keydown",u,!0)),ht(o,p),l.querySelector(".lv-sponsor-close-btn")?.addEventListener("click",p),l.querySelector(".lv-sponsor-done-btn")?.addEventListener("click",p)}function zo(){try{let t=typeof globalThis<"u"?globalThis:null,e=typeof f<"u"?f:null,n=typeof t?.require=="function"?t.require:typeof e?.require=="function"?e.require:null;if(typeof n=="function")try{let l=n("siyuan");if(l)return l}catch{}let o=xt("siyuan");if(o)return o;if(t?.siyuan)return t.siyuan;if(e?.siyuan)return e.siyuan}catch{}return null}async function Ka(t){if(!t||!t.notebookId)return!1;try{let n=zo()?.openDocTreeMenu;if(typeof n=="function")return!!await n({items:[{notebookId:t.notebookId,id:t.docId}],position:t.position})}catch(e){console.warn("[lvKit] showDocTreeNativeMenu 调用失败:",e)}return!1}async function Ua(t){try{let n=zo()?.openAssetPicker;if(typeof n=="function"){let o=await n(t||{});return o&&typeof o.path=="string"?{path:o.path}:null}}catch(e){console.warn("[lvKit] openNativeAssetPicker 调用失败:",e)}return null}function zn(){let t=Ke;try{let l=(typeof Be<"u"?Be:null)||(typeof f<"u"?f.navigator:null);l&&l.clipboard&&typeof l.clipboard.writeText=="function"&&l.clipboard.writeText(t).catch(()=>{})}catch{}let e="tencent://groupwpa/?subcmd=all&param=7B2267726F757055696E223A3837313730373733352C2274696D655374616D70223A313533353435333830307D",n=`https://qm.qq.com/cgi-bin/qm/qr?k=1&jump_from=webapi&authKey=1&group_code=${t}`,o=!1;try{let l=xt("electron");if(!l&&typeof f<"u"&&f.require)try{l=f.require("electron")}catch{}let r=l?.shell||(f?.require?f.require("electron")?.shell:null);r&&typeof r.openExternal=="function"&&(r.openExternal(e).catch(()=>{r.openExternal(n).catch(()=>{})}),o=!0)}catch{}if(!o&&typeof f<"u")try{let l=g.createElement("iframe");l.style.display="none",l.src=e,g.body.appendChild(l),ke(()=>{try{l.remove()}catch{}},2e3)}catch{try{f.open(e,"_blank")}catch{}}D.capsule({source:"小驴罗盘",message:`✓ 已复制 QQ 群号 ${t}，正在呼起 QQ 客户端申请加群…`,duration:3500,level:"success",archive:!1})}let gt="",Ct=0,Jt=[],Po=0;async function Ge(t=!1,e){let n=Y.now();if(!t&&!e&&Jt.length>0&&n-Po<3e4)return Jt;let o=e??ge;try{let r=(await o("/api/notebook/lsNotebooks",{}))?.data?.notebooks;if(Array.isArray(r)&&r.length>0){let s=r.filter(i=>i&&i.id&&!i.closed).map(i=>({id:String(i.id).trim(),name:String(i.name||i.id)}));return e||(Jt=s,Po=n),s}}catch{}return e?[]:Jt}async function Pn(t){let e=Fe(),n=e.lifeLogNotebookId?.trim()||e.diaryNotebookId?.trim()||e.quickNoteNotebookId?.trim();if(n)return n;let o=t??ge,l=Y.now();try{if(typeof f<"u"){let r=f,s=r.siyuan?.storage?.["local-dailynoteid"]||r.siyuan?.config?.note?.dailyNote?.notebook||r.siyuan?.config?.general?.dailyNote?.notebook;if(s&&typeof s=="string"&&s.trim())return t||(gt=s.trim(),Ct=l),s.trim();let a=Ce()?.getItem("local-dailynoteid");if(a&&typeof a=="string"&&a.trim())return t||(gt=a.trim(),Ct=l),a.trim()}}catch{}if(!t&&gt&&l-Ct<6e4)return gt;try{let r=await o("/api/query/sql",{stmt:"SELECT box FROM blocks WHERE type='d' AND (ial LIKE '%custom-dailynote-%' OR hpath LIKE '%/daily note/%' OR hpath LIKE '%/日记/%') AND box != '' AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' AND content NOT LIKE '%(Conflicted%' AND hpath NOT LIKE '%(冲突%' AND hpath NOT LIKE '%conflict%' AND hpath NOT LIKE '%(Conflicted%' ORDER BY updated DESC LIMIT 1"});if(r.code===0&&Array.isArray(r.data)&&r.data[0]?.box){let s=String(r.data[0].box).trim(),a=(await Ge(!1,t)).find(u=>u.id===s&&!/管家|人脉|题库|闪卡|拾遗|生态|空间|exam|contacts|home|checkin|glean/i.test(u.name));if(a&&a.id)return t||(gt=a.id,Ct=l),a.id}}catch{}try{let r=await Ge(!1,t);if(r.length>0){let s=r.find(i=>/^(日记|Daily|Journal|我的笔记|默认)/i.test(i.name))||r.find(i=>/日记|daily\s*note|journal/i.test(i.name)&&!/管家|人脉|题库|闪卡|拾遗|生态|空间|exam|contacts|home|checkin|glean/i.test(i.name))||r.find(i=>!/管家|人脉|题库|闪卡|拾遗|生态|空间|exam|contacts|home|checkin|glean/i.test(i.name))||r[0];if(s&&s.id)return t||(gt=s.id,Ct=l),s.id}}catch{}return""}async function We(t){if(!t)return!1;let e=Re();try{let n=f.siyuan,o=f.__LV_HOST_API__,l=o?.app||n?.app||f.siyuanApp;if(e){if(typeof o?.openMobileFileById=="function")return await o.openMobileFileById(l,t),!0;if(typeof n?.mobile?.tabs?.open=="function")return await n.mobile.tabs.open({id:t}),!0;if(typeof f.openMobileFileById=="function")return await f.openMobileFileById(l,t),!0;{let s=xt("siyuan");if(s&&typeof s.openMobileFileById=="function")return await s.openMobileFileById(l,t),!0}}else{if(typeof o?.openTab=="function")return await o.openTab({app:l,doc:{id:t}}),!0;if(typeof f.openTab=="function")return await f.openTab({app:l,doc:{id:t}}),!0;{let s=xt("siyuan");if(s&&typeof s.openTab=="function")return await s.openTab({app:l,doc:{id:t}}),!0}}let r=f.siyuanContacts;if(r&&typeof r.openPerson=="function"&&await r.openPerson(t))return!0;if(typeof g<"u"&&g.body&&typeof g.createElement=="function"){let s=g.createElement("a");return s.href=`siyuan://blocks/${t}`,s.style.display="none",g.body.appendChild(s),s.click(),s.remove(),!0}}catch(n){console.warn("[LvLaunchpad] openDocumentById failed:",n)}return!1}async function Wa(t,e){if(!t)return!1;let n=Re();try{let o=f.siyuan,l=f.__LV_HOST_API__,r=l?.app||o?.app||f.siyuanApp;if(!n){let s=l?.openTab||f.openTab;if(typeof s=="function")return await s({app:r,doc:{id:e||t,action:["cb-get-hl","cb-get-focus"]},blockId:t!==e?t:void 0}),!0}}catch{}return We(t)}async function _o(){let t=q.getMuteSyncBag?.(),e=q.NOTICE_MUTE_FILE_PATH||"/data/storage/petal/xiaolv-suite/notice-mute.json";if(!t||typeof f>"u"||t.hasSyncedMuteFromDisk)return;let n=globalThis;if(!(typeof n.process<"u"&&(n.process.env?.NODE_ENV==="test"||n.process.env?.VITEST))){t.hasSyncedMuteFromDisk=!0;try{let o=null;if(typeof Ve=="function")try{let i=await Ve("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:e})});if(i.status===200){let a=await i.text();try{o=JSON.parse(a)}catch{}}}catch{}if(!o)try{let i=await ge("/api/file/getFile",{path:e});if(i)if(i.code===0&&i.data){let a=typeof i.data=="string"?i.data:JSON.stringify(i.data);try{o=JSON.parse(a)}catch{}}else typeof i.code>"u"&&typeof i=="object"&&(o=i)}catch{}if(!o||typeof o!="object"||Array.isArray(o))return;let l=Y.now(),r=q.loadMuteUntilMap?.()||{},s=!1;for(let[i,a]of Object.entries(o))t.pendingDeletedMuteKeys.has(i)||typeof a=="number"&&Number.isFinite(a)&&a>l&&(!r[i]||a>r[i])&&(r[i]=a,s=!0);s&&q.saveMuteUntilMap?.(r,!1)}catch{t.hasSyncedMuteFromDisk=!1}}}function Bo(t){let e=q.getMuteSyncBag?.(),n=q.NOTICE_MUTE_FILE_PATH||"/data/storage/petal/xiaolv-suite/notice-mute.json";if(!e||typeof f>"u")return;let o=globalThis;typeof o.process<"u"&&(o.process.env?.NODE_ENV==="test"||o.process.env?.VITEST)||(e.diskMuteSyncTimer&&Ae(e.diskMuteSyncTimer),e.diskMuteSyncTimer=ke(async()=>{if(e.diskMuteSyncTimer=null,e.isDiskMuteSyncInFlight){e.pendingResyncMap={...t};return}e.isDiskMuteSyncInFlight=!0;let l=new Set(e.pendingDeletedMuteKeys);try{let r={};if(typeof Ve=="function")try{let u=await Ve("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:n})});if(u.status===200){let p=await u.text();try{let E=JSON.parse(p);E&&typeof E=="object"&&!Array.isArray(E)&&(r=E)}catch{}}}catch{}let s=Y.now(),i={};for(let[u,p]of Object.entries(r))e.pendingDeletedMuteKeys.has(u)||typeof p=="number"&&Number.isFinite(p)&&p>s&&(i[u]=p);for(let[u,p]of Object.entries(t))typeof p=="number"&&Number.isFinite(p)&&p>s&&(i[u]=Math.max(i[u]??0,p));let a=JSON.stringify(i,null,2);if(typeof FormData<"u"&&typeof Blob<"u"&&typeof Ve=="function"){let u=new FormData;u.append("path",n),u.append("file",new Blob([a],{type:"application/json"}),"notice-mute.json"),await Ve("/api/file/putFile",{method:"POST",body:u});for(let p of l)e.pendingDeletedMuteKeys.delete(p)}}catch{}finally{if(e.isDiskMuteSyncInFlight=!1,e.pendingResyncMap){let r=e.pendingResyncMap;e.pendingResyncMap=null,Bo(r)}}},400))}function Va(t){if(typeof f>"u"||typeof g>"u"||!g.body||typeof jn>"u")return()=>{};let e=f,n=e.__LV_MODAL_HARMONIZER__||(e.__LV_MODAL_HARMONIZER__={obs:null,refCount:0,sweepStopped:!1,sweepTimer:null,processedEls:null,recentSigs:null,hiddenEls:new Map});n.refCount++;let o="#lv-notice-host, #lv-launchpad-sheet-mask, #lv-launchpad-mobile-ball, #lv-launchpad-mobile-entry, #lvLaunchpadDesktopEntry, #lv-desktop-launchpad-popover";n.processedEls||(n.processedEls=new WeakSet),n.recentSigs||(n.recentSigs=new Map),n.hiddenEls||(n.hiddenEls=new Map);let l=n.processedEls,r=n.recentSigs,s=n.hiddenEls,i=x=>{try{return!!x.closest?.(o)}catch{return!1}},a=x=>{try{let L=typeof g<"u"?g.activeElement:null;if(L&&en(x,L)||typeof x.querySelector=="function"&&x.querySelector("textarea, input[type=text], input[type=search], [contenteditable=true], .protyle-wysiwyg")||typeof x.matches=="function"&&x.matches(":hover"))return!0}catch{}return!1},u=()=>{if(n.sweepStopped=!0,n.sweepTimer!==null){try{Ae(n.sweepTimer)}catch{}n.sweepTimer=null}for(let[x,L]of s.entries())try{x.classList?.remove?.("lv-ext-modal-hidden"),x.style&&(L.display?x.style.display=L.display:(x.style.removeProperty?.("display"),x.style.display==="none"&&(x.style.display="")),L.pointerEvents?x.style.pointerEvents=L.pointerEvents:(x.style.removeProperty?.("pointer-events"),x.style.pointerEvents==="none"&&(x.style.pointerEvents="")))}catch{}s.clear(),n.processedEls=new WeakSet};n.restoreHidden=u;let p=x=>{if(lt().externalModalHarmonizer!==!1)try{n.processedEls?.add(x);let L=(x.textContent||"").replace(/\s+/g," ").trim();if(L&&!L.includes("小驴全家桶")&&!L.includes("小驴罗盘")){let P=L.replace(/\d+\s*个提醒/g," ").replace(/稍后处理/g," ").replace(/\s+/g," ").trim()||L,B=P.length>70?P.slice(0,70)+"…":P,v=B.slice(0,40),w=Y.now();try{for(let[S,z]of r)w-z>6e4&&r.delete(S)}catch{}r.has(v)||(r.set(v,w),t.post({id:`sy_ext_${Y.now()}_${Math.random().toString(36).slice(2,6)}`,mode:"card",source:"日程与任务",category:"external-reminder",title:"日程提醒已由罗盘统一收拢",message:B,level:"info",createdAt:Y.now(),repeatCount:1,read:!1,actions:[{label:"查看罗盘",primary:!0,onClick:()=>Se().open(),dismissAfterClick:!0}]}))}let T=x.querySelector('.tm-calendar-reminder-close, [data-tm-penalty-action="close"]');T&&typeof T.click=="function"?ke(()=>{try{T.click()}catch{}},60):(s.has(x)||s.set(x,{display:x.style?.display||"",pointerEvents:x.style?.pointerEvents||""}),x.classList?.add?.("lv-ext-modal-hidden"),x.style?.setProperty?.("display","none","important"),x.style?.setProperty?.("pointer-events","none","important"))}catch{}},E=()=>{try{if(lt().externalModalHarmonizer===!1||typeof g>"u"||g.hidden)return;let x=g.body;if(!x||typeof x.querySelectorAll!="function"||!(typeof x.querySelector=="function"?!!x.querySelector(".b3-dialog--open, .tm-remind-modal, .tm-calendar-reminder-toast, .tm-prompt-modal"):!0))return;x.querySelectorAll(".tm-remind-modal, .tm-calendar-reminder-toast, .tm-prompt-modal").forEach(v=>{if(!(n.processedEls?.has(v)||i(v)||a(v))){if(v.classList?.contains?.("tm-prompt-modal")){let w=v.textContent||"";if(!(w.includes("个提醒")&&w.includes("稍后处理")))return}p(v)}});let A=v=>v.includes("tm-")||v.includes("task-horizon")||/remind|notif|alert|popup|dialog|modal/i.test(v),P=[],B=x.children;for(let v=0;v<B.length;v++){let w=B[v];if(!w||w.nodeType!==1)continue;let S=`${w.className||""} ${w.id||""}`;if(!A(S))continue;P.push(w);let z=w.children;for(let F=0;F<z.length;F++){let ae=z[F];if(!ae||ae.nodeType!==1)continue;let re=`${ae.className||""} ${ae.id||""}`;A(re)&&P.push(ae)}}for(let v of P){if(n.processedEls?.has(v)||i(v)||a(v))continue;let w=v.textContent||"";w.includes("个提醒")&&w.includes("稍后处理")&&(w.includes("小驴全家桶")||w.includes("小驴罗盘")||w.includes("小驴通知中心")||p(v))}}catch{}},h=x=>{if(!(n.sweepStopped||lt().externalModalHarmonizer===!1))try{n.sweepTimer=ke(()=>{n.sweepTimer=null,!(n.sweepStopped||lt().externalModalHarmonizer===!1)&&((typeof g>"u"||!g.hidden)&&E(),h(1e4))},x)}catch{}};if(n.resume=()=>{lt().externalModalHarmonizer!==!1&&(n.sweepStopped=!1,h(200))},!n.obs){lt().externalModalHarmonizer!==!1&&h(1200),n.obs=new jn(x=>{if(lt().externalModalHarmonizer!==!1&&!(typeof g<"u"&&g.hidden))for(let L of x)L.addedNodes?.forEach?.(T=>{let A=T;if(!A||typeof A.querySelector!="function"||n.processedEls?.has(A)||i(A)||a(A))return;let P=`${A.className||""} ${A.id||""}`;if(!(A.classList?.contains?.("b3-dialog--open")||A.classList?.contains?.("tm-remind-modal")||A.classList?.contains?.("tm-calendar-reminder-toast")||P.includes("tm-")||P.includes("task-horizon")||/remind|notif|alert|popup|dialog|modal/i.test(P)))return;let v=A.textContent||"";if(v.includes("小驴全家桶")||v.includes("小驴罗盘")||v.includes("小驴通知中心"))return;(A.classList?.contains?.("tm-remind-modal")||A.classList?.contains?.("tm-calendar-reminder-toast")||v.includes("个提醒")&&v.includes("稍后处理"))&&p(A)})});try{n.obs.observe(g.body,{childList:!0,subtree:!1})}catch{}}return()=>{if(n.refCount--,n.refCount<=0&&n.obs){try{n.obs.disconnect()}catch{}n.obs=null,u(),delete e.__LV_MODAL_HARMONIZER__}}}return{version:Qo,ensureDesktopStyles:uo,openJoinQqGroup:zn,showDocTreeNativeMenu:Ka,openNativeAssetPicker:Ua,listOpenNotebooks:Ge,resolveDailyNotebookId:Pn,openDocumentById:We,openBlockById:Wa,wireExternalModalHarmonizer:Va,syncMuteUntilFromDisk:_o,scheduleSaveMuteUntilToDisk:Bo,buildInboxDrawerHtml:To,buildLaunchpadPopoverHtml:En,getTodaySummary:Ft,openDesktopLaunchpadPopover:Io,openDesktopLaunchpadPopoverImpl:Mo,closeDesktopLaunchpadPopover:be,openMobileSheet:Co,openMobileSheetImpl:Ao,closeMobileSheet:fe,checkAndTriggerBedline:fa,openPluginBazaarSettings:Do,openTaskManager:Qt,openNewTask:Zt,reloadUI:Tn,randomWalk:It,compressAndPutImageFile:No,openEcosystemRestoreDialog:An,lvConfirm:ja,lvPrompt:Fa,openClipPreviewModal:Hn,pasteToDailyNote:Xt,mountQuickModal:ft,openQuickNoteDialog:Ze,openLifeLogDialog:Mt,openQuickWorkspaceConfig:Dn,openSponsorModal:Nn,openDiaryBottom:Je,writeTodayActivityReview:yn,buildDiagnosticReport:$a,findTodayDailyNoteDocIdByFileTree:Eo,findTodayDailyNoteProbe:st,findTodayDailyNoteDocId:Ha,findOrCreateTodayDailyNoteDocId:wn,ensureXiaolvDiaryZone:kn,appendMarkdownToDailyNote:at,appendXiaolvLifeLogToDailyNote:za,queryXiaolvLifeLogs:Pa,parseXiaolvLifeLogBlock:co,maybeShowOnboardingCard:ma,maybeShowDesktopConvergenceOnboarding:ha,exportBackupFull:_a,restoreBackupFull:Ba}}var Yo={protocol:210,init:Vo};try{if(typeof window<"u"){let q=window;q.__LV_KIT_CHUNKS__||(q.__LV_KIT_CHUNKS__={}),q.__LV_KIT_CHUNKS__["lv-kit-compass"]=Yo}}catch{}var tr=Yo;return Ja(nr);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-compass"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
