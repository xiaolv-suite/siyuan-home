/* lv-kit-compass v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var Kn=Object.defineProperty;var nr=Object.getOwnPropertyDescriptor;var or=Object.getOwnPropertyNames;var ar=Object.prototype.hasOwnProperty;var rr=(q,u)=>{for(var y in u)Kn(q,y,{get:u[y],enumerable:!0})},lr=(q,u,y,$e)=>{if(u&&typeof u=="object"||typeof u=="function")for(let V of or(u))!ar.call(q,V)&&V!==y&&Kn(q,V,{get:()=>u[V],enumerable:!($e=nr(u,V))||$e.enumerable});return q};var ir=q=>lr(Kn({},"__esModule",{value:!0}),q);var dr={};rr(dr,{createCompassChunk:()=>Qo,default:()=>cr});var sr=`/* ===== 移动端统一弹射坞（Bottom Sheet · Modern Tactile Glass 2.0）===== */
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
}`;function Qo(q){let u=q.window,y=q.document,$e=q.localStorage,V=q.Date||globalThis.Date,pr=q.location,ze=q.navigator,Ue=q.fetch,Ee=q.setTimeout,Ce=q.clearTimeout,ur=q.setInterval,fr=q.clearInterval,vr=q.requestAnimationFrame,gr=q.cancelAnimationFrame,br=q.CustomEvent,Ae=q.Event,Wn=q.MutationObserver||(typeof globalThis.MutationObserver=="function"?globalThis.MutationObserver:void 0),Zo=q.PROTOCOL_VERSION??210,an=q.safeNodeContains||((n,e)=>{if(!n||!e||typeof n!="object"||typeof e!="object")return!1;let t=n;if(typeof t.contains!="function")return!1;try{if(typeof Node=="function"){let o=n instanceof Node,l=e instanceof Node;if(o&&!l||!l&&typeof e.nodeType!="number")return!1}else if(typeof e.nodeType!="number")return!1;return!!t.contains(e)}catch{return!1}}),ot=q.getTodayKey,Ie=q.getSafeLocalStorage,A=q.escapeHtml,De=q.lvSurfaceStack,yr=q.withDocLock,rn=q.getNotifyFocusUntil,at=q.isNotifyFocusActive,ln=q.setNotifyFocusUntil,sn=q.clearNotifyFocus,N=q.lvNotify,Un=q.persistSecretToSiyuanSlot,Xo=q.getAiHub,ut=q.getActivityHub,mt=q.lvActivity,Pt=q.lvBackup,Fe=q.LV_FEEDBACK_QQ_GROUP,zt=q.LV_FEEDBACK_EMAIL,_t=q.sanitizeLvUserError||((n,e="未知原因")=>String(n?.msg||n?.message||e)),ht=()=>{try{q.openConflictResolverDialog?.()}catch{}},Bt=q.lvEcosystem,mr=q.getReconciliationWhitelist,hr=q.saveReconciliationWhitelist,xr=q.addReconciliationWhitelist,wr=q.removeReconciliationWhitelist,kr=q.isReconciliationWhitelisted,Er=q.formatSyTimestamp,Lr=q.formatBlockType,Sr=q.isBenignHomonymTitle,Jo=()=>q.getLvAiJudge(),Tr=new Proxy({},{get(n,e){let t=Jo(),o=t?.[e];return typeof o=="function"?o.bind(t):o}}),Vn=q.getLaunchpadStates,Yn=q.restoreAllHiddenPlugins,Se=q.getLaunchpadHub,qr=q.MOBILE_ENTRY_ID,ea=q.DESKTOP_ENTRY_ID,Ve=q.MOBILE_SHEET_ID,Oe=q.isMobileFrontend,ie=q.hapticFeedback,ft=q.getMobileEntryMode,cn=q.setMobileEntryMode,Ne=q.refreshEntryBadgeDot,Ke=q.getLaunchpadRuntimeBag,Xe=q.syncTopBarConvergence,Qn=q.DESKTOP_POPOVER_ID,Gn=q.iconIdCandidates||(n=>n?[n]:[]),ta=q.bedlineDue||(()=>!1),na=q.isDesktopPopoverOpen,Ot=q.syncEntryOpenState;function Zn(){let n=Ke();if(n.lvPopoverPressDepth=0,n.lvPopoverDeferredSwap=null,n.lvPopoverPressCleanups.length>0){let e=n.lvPopoverPressCleanups.splice(0,n.lvPopoverPressCleanups.length);for(let t of e)try{t()}catch{}}}function Xn(n){let e=Ke();if(e.lvPopoverPressDepth>0){e.lvPopoverDeferredSwap=n;return}n()}let Jn="lv_launchpad_view_mode",eo="lv_launchpad_action_limit";function oa(){let n=Ie();if(!n)return"grid";try{return n.getItem(Jn)==="list"?"list":"grid"}catch{return"grid"}}function aa(n){let e=Ie();if(e)try{e.setItem(Jn,n)}catch{}}function ra(){let n=Ie();if(!n)return 3;try{return n.getItem(eo)==="all"?"all":3}catch{return 3}}function la(n){let e=Ie();if(e)try{e.setItem(eo,String(n))}catch{}}function ve(n=!1){if(typeof y>"u")return;try{De.pop("lv-desktop-launchpad-popover")}catch{}Zn(),Ot(!1);try{Ne()}catch{}let e=y.getElementById(Qn);if(!e)return;let t=Ke();if(t.desktopPopoverOutsideBindTimer!==null){try{typeof u<"u"?u.clearTimeout(t.desktopPopoverOutsideBindTimer):Ce(t.desktopPopoverOutsideBindTimer)}catch{}t.desktopPopoverOutsideBindTimer=null}if(t.desktopPopoverKeyDownHandler&&typeof u<"u"&&(u.removeEventListener("keydown",t.desktopPopoverKeyDownHandler,!0),t.desktopPopoverKeyDownHandler=null),t.desktopPopoverOutsideClickHandler&&typeof u<"u"&&(u.removeEventListener("mousedown",t.desktopPopoverOutsideClickHandler,!0),t.desktopPopoverOutsideClickHandler=null),t.desktopPopoverResizeHandler&&typeof u<"u"&&(u.removeEventListener("resize",t.desktopPopoverResizeHandler),t.desktopPopoverResizeHandler=null),n){try{e.remove()}catch{}try{typeof u<"u"&&u.__LV_SYNC_NOTICE_AVOIDANCE__?.()}catch{}return}e.classList&&typeof e.classList.add=="function"&&e.classList.add("lv-popover-closing");try{typeof u<"u"&&u.__LV_SYNC_NOTICE_AVOIDANCE__?.()}catch{}Ee(()=>{try{e.remove()}catch{}try{typeof u<"u"&&u.__LV_SYNC_NOTICE_AVOIDANCE__?.()}catch{}},150)}let ia=(...n)=>q.getAiHubUi?.()?.buildAiWaterfallFlowchartHtml?.(...n)??"",sa=(...n)=>q.getAiHubUi?.()?.buildAiTierCardsHtml?.(...n)??"",to=q.recomputeBallSuppression,$r=q.wireMobileSuppression;function ca(){let n=Ke();if(!(n.sheetHistoryArmed||typeof u>"u"))try{let e=u.history;if(!e||typeof e.pushState!="function")return;e.pushState({lvSheet:!0},""),n.sheetHistoryArmed=!0;let t=()=>{if(typeof u.removeEventListener=="function")try{u.removeEventListener("popstate",t)}catch{}n.sheetHistoryArmed=!1,n.sheetPopHandler===t&&(n.sheetPopHandler=void 0),pe()};n.sheetPopHandler=t,typeof u.addEventListener=="function"&&u.addEventListener("popstate",t)}catch{}}function da(){let n=Ke();if(!!n.sheetPopHandler&&typeof u<"u"&&typeof u.removeEventListener=="function"&&n.sheetPopHandler)try{u.removeEventListener("popstate",n.sheetPopHandler)}catch{}if(n.sheetPopHandler=void 0,n.sheetHistoryArmed&&typeof u<"u"){n.sheetHistoryArmed=!1;try{let t=u.history;t?.state?.lvSheet&&typeof t.back=="function"&&t.back()}catch{}}}function pe(n=!1){if(typeof y>"u")return;let e=Ke();if(Ot(!1),e.sheetViewportCleanup){try{e.sheetViewportCleanup()}catch{}e.sheetViewportCleanup=void 0}da();let t=y.getElementById(Ve);if(!t||!n&&t.classList.contains("lv-sheet-closing"))return;try{De.pop("lv-launchpad-mobile-sheet")}catch{}Ne(),to();let o=typeof globalThis.matchMedia=="function"&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;if(n||o){if(e.sheetCloseTimer!==void 0){try{u.clearTimeout(e.sheetCloseTimer)}catch{}e.sheetCloseTimer=void 0}try{t.remove()}catch{}return}if(t.classList.add("lv-sheet-closing"),e.sheetCloseTimer!==void 0)try{u.clearTimeout(e.sheetCloseTimer)}catch{}e.sheetCloseTimer=u.setTimeout(()=>{if(e.sheetCloseTimer=void 0,y.getElementById(Ve)===t)try{t.remove()}catch{}},190)}let no="lv_launchpad_recent_tiles",pa=6,oo="lv_launchpad_search_history",ua=6;function dn(){let n=Ie();if(!n)return[];try{let e=JSON.parse(n.getItem(oo)??"[]");return Array.isArray(e)?e.filter(t=>typeof t=="string"&&t.trim()!==""):[]}catch{return[]}}function pn(n){let e=n.trim(),t=Ie();if(!(!t||!e))try{let o=[e,...dn().filter(l=>l!==e)].slice(0,ua);t.setItem(oo,JSON.stringify(o))}catch{}}function un(){let n=Ie();if(!n)return[];try{let e=n.getItem(no),t=e?JSON.parse(e):[];return Array.isArray(t)?t.filter(o=>typeof o=="string"):[]}catch{return[]}}function Re(n){let e=Ie();if(!(!e||!n))try{let t=[n,...un().filter(o=>o!==n)].slice(0,pa);e.setItem(no,JSON.stringify(t))}catch{}}function ao(n){if(!n||typeof y>"u")return null;for(let e of Gn(n))try{if(y.getElementById(e))return`#${e}`}catch{}try{let e=l=>l.toLowerCase().replace(/[^a-z0-9]/g,""),t=new Set(Gn(n).map(e)),o=y.querySelectorAll("symbol[id]");for(let l of Array.from(o))if(t.has(e(l.id)))return`#${l.id}`}catch{}return null}function Rt(){if(!(typeof y>"u"||!Oe()))try{let n=[".b3-dialog__container.lc-checkin-dialog",".b3-dialog__container.lvct-mobile-dialog",".b3-dialog__container.glean-dialog--fullscreen",".lv-hub-mobile-dialog",".lv-review-mobile-dialog",".b3-dialog__container.lv-exam-dialog",".b3-dialog__container.sw-mobile-switcher-dialog",".b3-dialog__container.xlc-sheet"],e=new Set;y.querySelectorAll(n.join(", ")).forEach(t=>e.add(t)),y.querySelectorAll(".lv-mobile-host").forEach(t=>{let o=t.closest?.(".b3-dialog__container");o&&e.add(o)}),e.forEach(t=>{let o=t.querySelector(".b3-dialog__close")||t.closest(".b3-dialog--open")?.querySelector(".b3-dialog__close");o&&o.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0}))})}catch{}}let fa="lv_launchpad_bedline_reminder",ro="lv_launchpad_bedline_last";function va(){try{return(typeof $e<"u"?$e.getItem(fa):null)!=="off"}catch{return!0}}function ga(n=new V){if(!va()||!ta(n)||at()||n.getHours()<20)return!1;let e=mt.getDailyStats(),t=Number(e?.total??0);if(t<=0)return!1;let o=n.toDateString();try{if(typeof $e<"u"){if($e.getItem(ro)===o)return!1;$e.setItem(ro,o)}}catch{}return N.card({source:"罗盘",title:"🌙 今日回顾",message:`今天共 ${t} 项生态活动，花一分钟写进日记吧——明天翻开就是完整的自己。`,level:"info",duration:0,category:"bedline",actions:[{label:"立即写入",primary:!0,onClick:async()=>{try{let l=mt.formatAsMarkdown();if(!l||!l.trim()){N.capsule({source:"罗盘",message:"今日暂无生态活动记录",duration:2500});return}try{await ze.clipboard.writeText(l),N.capsule({source:"罗盘",message:"已复制今日回顾，可直接粘贴进日记",duration:3e3})}catch{N.capsule({source:"罗盘",message:"今日回顾已就绪",duration:2500})}}catch{}}},{label:"明天再说"}]}),!0}let ba=q.showMessage,fn=q.DEFAULT_LIFELOG_CATEGORIES||["生活","工作","运动","阅读","饮食","心情","学习","出行"],je=q.getQuickWorkspaceConfig,Te=q.saveQuickWorkspaceConfig,fe=q.lvKernelPost,Ir=q.createSafeAbortController,Mr=(...n)=>q.mountLvAiThinkingCard(...n),ya={生活:"🏡",工作:"💼",运动:"🏃",阅读:"📖",饮食:"🍜",心情:"🌤️",学习:"🎓",出行:"🚗",打卡:"⏱️",理财:"💰",健康:"❤️",人脉:"🤝",灵感:"💡"},ma=n=>ya[n]||"🏷️",xt=q.getCurrentOpenDocInfo,rt=q.getLvEcosystemToggles,Cr=q.isXiaoLvHubNotebook,lo=q.getSharedDailyNoteFlightMap,io=q.withDailyNoteLock,so=q.getXiaolvDiaryZoneConfig,co=q.setXiaolvDiaryZoneConfig,ha=q.escapeKitIalValue,po=q.buildXiaolvLifeLogAttrs,jt=q.getDailyNoteBucket,uo=q.invalidateTodayDailyNoteCache,Ft=q.escapeSql,Kt=n=>{if(!n)return{};if(typeof n=="object"&&!Array.isArray(n)){let o={};for(let[l,r]of Object.entries(n))r!=null&&(o[l]=String(r));return o}let e=String(n),t={};for(let o of e.matchAll(/([a-zA-Z0-9-]+)="([^"]*)"/g)){let l=o[1];l&&(t[l]=(o[2]??"").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&"))}return t},fo=n=>{if(!n||typeof n!="object")return null;let e={...Kt(n.ial),...n.attrs||{}};if(n.dom){let $=n.dom.match(/<div[^>]*data-node-id="[^"]*"[^>]*>/i)?.[0]||n.dom;for(let _ of $.matchAll(/(custom-[a-z][a-z0-9-]*)="([^"]*)"/g)){let S=_[1];!S||e[S]||(e[S]=(_[2]??"").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&"))}}if(n.markdown){let $=n.markdown.match(/\{:([^}]*)\}\s*$/);if($&&$[1])for(let[_,S]of Object.entries(Kt($[1])))e[_]||(e[_]=S)}let t="";if(typeof n.markdown=="string"&&n.markdown.trim()?t=n.markdown.replace(/\{:[^}]*\}\s*$/g,"").trim():typeof n.content=="string"&&n.content.trim()?t=n.content.trim():typeof n.dom=="string"&&n.dom.trim()&&(t=[...n.dom.matchAll(/<div[^>]*contenteditable="true"[^>]*>([\s\S]*?)<\/div>/gi)].map(_=>(_[1]??"").replace(/<[^>]+>/g,"")).join(`
`).replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/\u200b/g,"").trim()),t=t.replace(/^[-*+]\s+/,"").trim(),!t)return null;let o=e["custom-lv-lifelog"]==="1",l=!!e["custom-lifelog-type"],r=e["custom-lv-type"]==="event-log",c=t.match(/^(\d{2}:\d{2})\s+([^：:]+)[：:]\s*([\s\S]+)$/);if(!o&&!l&&!r&&!c)return null;let i=c?.[1]||"",a=c?.[2]?.trim()||e["custom-lifelog-type"]||e["custom-lv-action"]||"日常记录",f=c?.[3]?.trim()||t,s,x,b=f.match(/\s*\(\(([a-zA-Z0-9-]+)(?:\s+["']([^"']*)["'])?\)\)\s*$/);b&&(s=b[1],x=b[2]||void 0,f=f.slice(0,b.index).trim());let m=[],M=f.replace(/(?:^|\s)#([^\s#]+)/g,($,_)=>{let S=_.replace(/#$/,"").trim();return S&&!m.includes(S)&&m.push(S),""}).replace(/\s+/g," ").trim(),I=e["custom-lv-date"]||e["custom-lv-biz-date"]||"";if(!I&&n.created){let $=String(n.created).replace(/\D/g,"");$.length>=8&&(I=`${$.slice(0,4)}-${$.slice(4,6)}-${$.slice(6,8)}`)}return{blockId:String(n.blockId||n.id||""),docId:n.root_id||n.rootID,time:i,date:I,type:e["custom-lifelog-type"]||a,body:M||f,tags:m,refDocId:s,refDocTitle:x,source:e["custom-lv-source"]||"legacy",module:e["custom-lv-module"]||"lifelog",eventId:e["custom-lv-event-id"],target:e["custom-lv-target"],amount:e["custom-lv-amount"],quantity:e["custom-lv-quantity"],odometer:e["custom-lv-odometer"],rawContent:t,attrs:e,isLegacy:!o}},wt=(n,e)=>{let t=!1;n.addEventListener("pointerdown",o=>{t=o.target!==n}),n.addEventListener("pointercancel",()=>{t=!1}),n.addEventListener("pointerup",()=>{Ee(()=>{t=!1},0)}),n.addEventListener("click",o=>{let l=t;t=!1,!l&&o.target===n&&e(o)})},Ye=(n,e)=>{let t=_t(e,"未知原因");console.warn(`[LvLaunchpad] ${n}:`,e);try{if(typeof N?.capsule=="function"){N.capsule({source:"小驴罗盘",message:`${n}：${t}`,level:"error",duration:2800});return}}catch{}try{ba(`${n}：${t}`,2800,"error","小驴罗盘")}catch{}},xa=()=>{if(typeof y>"u"||q.isLaunchpadOnboardingDone?.())return;let n=Se().getItems();n.length<3||(q.markLaunchpadOnboardingDonePermanently?.(),N.card({source:"罗盘",category:"launchpad-onboarding",title:"👋 欢迎使用小驴罗盘",message:`已为你收敛 ${n.length} 个插件的入口：点磁贴直达主界面、长按磁贴展开快捷行动、顶部搜索穿透全家桶、🌙 一键专注静音。可在各插件设置中自定义。`,level:"info",duration:0,firstRun:!0,actions:[{label:"我知道了",primary:!0,onClick:()=>{q.markLaunchpadOnboardingDonePermanently?.()}}],onDismiss:()=>{q.markLaunchpadOnboardingDonePermanently?.()}}))},wa=n=>{typeof y>"u"||q.isLaunchpadOnboardingDone?.()||(q.markLaunchpadOnboardingDonePermanently?.(),N.card({source:"小驴罗盘",category:"launchpad-convergence",title:"🧭 顶栏已升级为小驴罗盘中枢",message:`已为您将 ${n} 个插件自动收敛至顶栏罗盘图标，告别顶栏拥挤。点击罗盘可直达所有插件与 LifeLog 随手记；若习惯老版独立图标，可一键恢复平铺顶栏！`,level:"info",duration:12e3,firstRun:!0,actions:[{label:"我知道了",primary:!0,onClick:()=>{q.markLaunchpadOnboardingDonePermanently?.()}},{label:"打开罗盘看看",onClick:()=>{q.markLaunchpadOnboardingDonePermanently?.(),Co()}},{label:"一键恢复平铺顶栏",onClick:()=>{q.markLaunchpadOnboardingDonePermanently?.();let e=Se();for(let t of e.getItems())e.setPluginState(t.id,"pinned");Xe()}}],onDismiss:()=>{q.markLaunchpadOnboardingDonePermanently?.()}}))},ka=q.formatXiaolvLifeLogText,Ea=q.formatXiaolvLifeLogMarkdown,vo=q.lvOmnisearch,Wt=q.lvAutomation,La=q.customConfigSections,Ar=q.showDocTreeNativeMenu,Hr=q.sanitizeFileNameSegment,Pe=q.lvBlockAssistant,Dr=q.getDoubleClickActionId,Nr=q.setDoubleClickActionId;function Ut(n){let e=c=>`<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true">${c}</svg>`,o=[{id:"checkin",pluginId:"siyuan-checkin",name:"习惯打卡",shortName:"打卡",color:"#10b981",iconSvg:e('<circle cx="12" cy="12" r="10" fill="none"/><path d="m9 12 2 2 4-4" fill="none"/>')},{id:"cards",pluginId:"siyuan-lv-cards",name:"卡片复习",shortName:"闪卡",color:"#f59e0b",iconSvg:e('<rect width="18" height="14" x="3" y="5" rx="2" fill="none"/><path d="M7 15h4M7 9h10" fill="none"/>')},{id:"home",pluginId:"siyuan-home",name:"生活到期",shortName:"管家",color:"#3b82f6",iconSvg:e('<rect width="18" height="18" x="3" y="4" rx="2" fill="none"/><line x1="16" x2="16" y1="2" y2="6" fill="none"/><line x1="8" x2="8" y1="2" y2="6" fill="none"/><line x1="3" x2="21" y1="10" y2="10" fill="none"/>')},{id:"glean",pluginId:"siyuan-glean",name:"稍后阅读",shortName:"拾遗",color:"#8b5cf6",iconSvg:e('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="none"/><path d="M6 6h10M6 10h10" fill="none"/>')}].map(c=>{let i=n.find(m=>m.id===c.pluginId);if(!i)return{...c,count:0,badgeText:"",label:"未开启",status:"uninstalled"};let a=String(i.badge??"").trim(),f=0,s,x="empty",b="暂无待办";if(c.id==="checkin"){let m=/(\d+)\s*\/\s*(\d+)/.exec(a);if(m)f=Number(m[1]),s=Number(m[2]),s>0&&f>=s?(x="done",b=`${f}/${s} 全部达成 ✓`):(x=f>0?"pending":"empty",b=`${f}/${s} 项打卡`);else{let M=/(\d+)/.exec(a);M?(f=Number(M[1]),a.includes("✓")||f===0?(x="done",b="今日全达成 ✓"):(x="pending",b=`${f} 项待完成`)):a.includes("✓")&&(x="done",b="今日全达成 ✓")}}else{let m={cards:"复习完成 ✓",home:"无临期事务 ✓",glean:"阅读已清空 ✓"},M={cards:"张待复习",home:"项临期待办",glean:"篇稍后读"},I=/(\d+)/.exec(a);I?(f=Number(I[1]),f===0||a.includes("✓")?(x="done",b=m[c.id]||"已完成 ✓"):(x="pending",b=`${f} ${M[c.id]||"项待办"}`)):a.includes("✓")&&(x="done",b=m[c.id]||"已完成 ✓")}return{...c,count:f,total:s,badgeText:a,label:b,status:x}}),l=o.filter(c=>c.status!=="uninstalled"),r=l.length>0&&l.every(c=>c.status==="done");return{date:ot(),metrics:o,allDone:r}}let kt=q.safeRequire||(()=>null),Sa=q.queryActiveProtyle||(()=>null),vn=()=>{q.ensureStyles?.(),q.injectChunkStyles?.("lv-kit-compass",sr)};if(vn(),typeof u<"u")try{Oo()}catch{}function go(){if(typeof y>"u"||!y.head||typeof y.createElement!="function")return;let n=`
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
}`,e=y.getElementById("lv-launchpad-desktop-styles");try{let t=e??y.createElement("style");if(e&&e.getAttribute?.("data-lv-ver")==="3.4")return;t.id="lv-launchpad-desktop-styles",t.setAttribute?.("data-lv-ver","3.4"),t.textContent=n+`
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
`,e||y.head.appendChild(t)}catch{}}let Ta='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><path d="M17.5 2.5 21.5 6.5 17.5 10.5 13.5 6.5Z" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none"/></svg>',bo={"siyuan-checkin":'<path d="M8 2v4" fill="none"/><path d="M16 2v4" fill="none"/><rect width="18" height="18" x="3" y="4" rx="2" fill="none"/><path d="M3 10h18" fill="none"/><path d="m9 16 2 2 4-4" fill="none"/>',checkin:'<path d="M8 2v4" fill="none"/><path d="M16 2v4" fill="none"/><rect width="18" height="18" x="3" y="4" rx="2" fill="none"/><path d="M3 10h18" fill="none"/><path d="m9 16 2 2 4-4" fill="none"/>',"siyuan-speed-switch":'<rect x="3" y="3" width="18" height="18" rx="2" fill="none"/><path d="M9 3v18" fill="none"/><path d="m15.5 8-3 4.5h3l-2.5 4.5" fill="none"/>',raikiri:'<rect x="3" y="3" width="18" height="18" rx="2" fill="none"/><path d="M9 3v18" fill="none"/><path d="m15.5 8-3 4.5h3l-2.5 4.5" fill="none"/>',"siyuan-home":'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" fill="none"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" fill="none"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none"/>',"siyuan-glean":'<path d="M12 7v14" fill="none"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" fill="none"/>',glean:'<path d="M12 7v14" fill="none"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" fill="none"/>',"siyuan-exam":'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="none"/><path d="m9 12 2 2 4-4" fill="none"/>',exam:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="none"/><path d="m9 12 2 2 4-4" fill="none"/>',"siyuan-lv-cards":'<rect x="6" y="6" width="14" height="16" rx="2.5" fill="none"/><path d="M4 18V5a2.5 2.5 0 0 1 2.5-2.5H17" fill="none"/><path d="m10 14 2.2 2.2 4.3-4.4" fill="none"/>',cards:'<rect x="6" y="6" width="14" height="16" rx="2.5" fill="none"/><path d="M4 18V5a2.5 2.5 0 0 1 2.5-2.5H17" fill="none"/><path d="m10 14 2.2 2.2 4.3-4.4" fill="none"/>',"siyuan-contacts":'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" fill="none"/><circle cx="9" cy="7" r="4" fill="none"/><path d="M22 21v-2a4 4 0 0 0-3-3.87" fill="none"/><path d="M16 3.13a4 4 0 0 1 0 7.75" fill="none"/>',contacts:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" fill="none"/><circle cx="9" cy="7" r="4" fill="none"/><path d="M22 21v-2a4 4 0 0 0-3-3.87" fill="none"/><path d="M16 3.13a4 4 0 0 1 0 7.75" fill="none"/>',"xiaolv-common":'<rect x="4" y="3" width="16" height="18" rx="2" fill="none"/><path d="m10 10-2 2 2 2" fill="none"/><path d="m14 10 2 2-2 2" fill="none"/><path d="M9 17h6" fill="none"/>',common:'<rect x="4" y="3" width="16" height="18" rx="2" fill="none"/><path d="m10 10-2 2 2 2" fill="none"/><path d="m14 10 2 2-2 2" fill="none"/><path d="M9 17h6" fill="none"/>',"siyuan-quickgate":'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" fill="none"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2s-.7 6.13-6.05 11a22 22 0 0 1-3.95 2z" fill="none"/>',quickgate:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" fill="none"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2s-.7 6.13-6.05 11a22 22 0 0 1-3.95 2z" fill="none"/>'},gn={"siyuan-checkin":"#f59e0b",checkin:"#f59e0b","siyuan-speed-switch":"#38bdf8",raikiri:"#38bdf8","siyuan-home":"#10b981",home:"#10b981","siyuan-glean":"#a855f7",glean:"#a855f7","siyuan-exam":"#3b82f6",exam:"#3b82f6","siyuan-lv-cards":"#f43f5e",cards:"#f43f5e","siyuan-contacts":"#f97316",contacts:"#f97316","xiaolv-common":"#14b8a6",common:"#14b8a6","siyuan-quickgate":"#06b6d4",quickgate:"#06b6d4"};function Ge(n,e){return e&&/^#[0-9a-fA-F]{3,8}$/.test(e)?e:(!e||e.startsWith("var(--lv-brand"))&&gn[n]?gn[n]:"var(--b3-theme-primary)"}function Vt(n,e=16){let t=bo[n]||'<rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none"/>';return`<svg viewBox="0 0 24 24" width="${e}" height="${e}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:${e}px;height:${e}px;fill:none!important;stroke:currentColor!important;" aria-hidden="true">${t}</svg>`}function yo(n,e=16){let t=ao(n.svgIcon);return t?`<svg viewBox="0 0 24 24" width="${e}" height="${e}" style="width:${e}px;height:${e}px;stroke:currentColor!important;" aria-hidden="true"><use xlink:href="${t}" href="${t}"></use></svg>`:Vt(n.id,e)}async function Et(n){if(!n)return!1;try{if(typeof ze<"u"&&ze.clipboard&&typeof ze.clipboard.writeText=="function")return await ze.clipboard.writeText(n),!0}catch{}try{let e=kt("electron");if(e?.clipboard&&typeof e.clipboard.writeText=="function")return e.clipboard.writeText(n),!0}catch{}try{if(typeof y<"u"&&y.body){let e=y.createElement("textarea");e.value=n,e.style.position="fixed",e.style.opacity="0",y.body.appendChild(e),e.select();let t=y.execCommand("copy");return e.remove(),t}}catch{}return!1}function mo(n){let e=new V(n),t=new V,o=e.toDateString()===t.toDateString(),l=String(e.getHours()).padStart(2,"0"),r=String(e.getMinutes()).padStart(2,"0");return o?`${l}:${r}`:`${e.getMonth()+1}/${e.getDate()} ${l}:${r}`}function qa(n){let e=new V(n),t=new V,o=(r,c)=>r.getFullYear()===c.getFullYear()&&r.getMonth()===c.getMonth()&&r.getDate()===c.getDate();if(o(e,t))return"今天";let l=new V(t.getTime()-864e5);return o(e,l)?"昨天":`${e.getMonth()+1}/${e.getDate()}`}let Je="lv_quick_note_draft",Lt="lv_quick_note_draft_at",Yt="lv_quick_note_target_mode",et="lv_lifelog_draft",St="lv_lifelog_draft_at";function Tt(n){let e=Ie();if(!e)return[];try{let t=e.getItem(n),o=t?JSON.parse(t):[];return Array.isArray(o)?o.map(l=>{if(typeof l=="string")return{l};if(l&&typeof l=="object"&&typeof l.l=="string"){let r=l;return{l:r.l,b:typeof r.b=="string"?r.b:void 0,bs:Array.isArray(r.bs)?r.bs.filter(c=>typeof c=="string"):void 0}}return null}).filter(l=>l!==null):[]}catch{return[]}}function ho(n,e,t,o){let l=Ie(),r=[{l:e,b:t,bs:o&&o.length>0?o:void 0},...Tt(n)].slice(0,8);try{l?.setItem(n,JSON.stringify(r))}catch{}return r}function xo(n){let e=Ie(),t=Tt(n),o=t.shift()||null;try{e?.setItem(n,JSON.stringify(t))}catch{}return o}function bn(){return`lv_lifelog_today_${ot()}`}function yn(){return`lv_quicknote_today_${ot()}`}function $a(){return Tt(bn())}function Ia(n,e,t){return ho(bn(),n,e,t)}function wo(n,e){let t=n[0];if(!t)return'<div class="lv-qw-recent-strip" style="display:none;"></div>';let o="";if(e?.catCounts){let r=new Map;for(let c of n){let i=c.l.match(/^\d{2}:\d{2}\s+(.+?)：/);i&&i[1]&&r.set(i[1],(r.get(i[1])||0)+1)}r.size>0&&(o=` · <span class="lv-qw-cat-count">${[...r.entries()].sort((c,i)=>i[1]-c[1]).slice(0,3).map(([c,i])=>`${A(c)} ${i}`).join(" · ")}</span>`)}let l=t.b?'<button type="button" class="lv-qw-undo-btn" aria-label="撤销最近一条写入" title="从日记中删除刚写入的这条记录">↩ 撤销</button>':"";return`<div class="lv-qw-recent-strip" title="${A(n.map(r=>r.l).join(" | "))}"><span class="lv-qw-strip-text">🕒 今日已记 ${n.length} 条${o} · 最近: ${A(t.l)}</span>${l}</div>`}let mn=!1;async function ko(n,e,t){if(mn)return;let o=Tt(n)[0];if(!o)return;let l=Array.from(new Set([o.b,...o.bs||[]].filter(r=>!!r)));if(l.length===0){N.capsule({source:e,message:"该条记录缺少块定位，无法撤销",duration:2200,level:"warn",archive:!1});return}mn=!0;try{let r=0;for(let c of l)try{(await fe("/api/block/deleteBlock",{id:c})).code!==0&&(r+=1)}catch{r+=1}r===0?(xo(n),ie(8),N.capsule({source:e,message:`↩ 已撤销：${o.l.slice(0,26)}`,duration:2400,level:"success",archive:!1})):(N.capsule({source:e,message:"撤销失败: 部分块可能已被手动删除",duration:2600,level:"warn",archive:!1}),xo(n)),t?.()}finally{mn=!1}}let hn=!1;async function xn(){if(q.getLvEcosystemToggles?.()?.activityLog&&!hn){hn=!0;try{if(mt.getTodayRecords().length===0){N.capsule({source:"罗盘",message:"今日暂无生态活动记录",duration:2400,archive:!1});return}let n=mt.formatAsMarkdown();if(!n||!n.trim()){N.capsule({source:"罗盘",message:"今日暂无生态活动记录",duration:2400,archive:!1});return}let e=!1,t="",o=ot(),l="custom-lv-activity-review-date";try{let r=await fe("/api/query/sql",{stmt:`SELECT id, root_id FROM blocks WHERE ial LIKE '%${l}="${o}"%' ORDER BY updated DESC LIMIT 1`}),c=r.code===0&&Array.isArray(r.data)?r.data[0]:null;c?.id&&(await fe("/api/block/updateBlock",{id:String(c.id),dataType:"markdown",data:n})).code===0&&(e=!0,t=String(c.root_id||""))}catch{}if(!e){let r=await tt(n,void 0,{attrs:{[l]:o}});r.ok&&(e=!0,t=r.docId||"",r.blockId&&await fe("/api/attr/setBlockAttrs",{id:r.blockId,attrs:{[l]:o}}).catch(()=>{}))}if(!e)try{let r=u.siyuanCheckin||u.LvHome;r&&typeof r.appendDailyNote=="function"&&(await r.appendDailyNote(n),e=!0)}catch{}if(e)N.capsule({source:"罗盘",message:"📝 已将今日全生态活动写入日记",duration:2800,level:"success",archive:!1,action:t?{label:"看日记",onClick:()=>{We(t)}}:{label:"看日记",onClick:()=>{Ze()}}});else{let r=await Et(n);N.capsule({source:"罗盘",message:r?"已复制今日回顾 Markdown，可直接粘贴至日记":"今日回顾已就绪",duration:2800,archive:!1})}}finally{hn=!1}}}function Eo(n){if(typeof n.onClick=="function"){try{n.onClick()}catch(e){console.warn("[LvLaunchpad] 穿透结果打开失败:",e);try{N.capsule({source:"穿透搜索",message:"结果打开异常，请重试",duration:2200,level:"warn",archive:!1})}catch{}}return}if(n.linkBlockId){We(n.linkBlockId);return}try{N.capsule({source:"穿透搜索",message:"该结果暂不支持直达",duration:2e3,archive:!1})}catch{}}let wn=!1;async function Ze(){if(wn)return;wn=!0;let n=je();ve(),pe();try{let e="";try{let c=n.diaryNotebookId?.trim()||"";e=await Sn(c||void 0)||""}catch(c){console.warn("[LvLaunchpad] createDailyNote API error:",c)}let t=!!(e&&xt()?.id===e);if(e&&!t)await We(e);else if(!e)try{let c=new KeyboardEvent("keydown",{key:"5",code:"Digit5",altKey:!0,bubbles:!0});y.body.dispatchEvent(c),N.capsule({source:"日记",message:"未能直接定位日记文档，已尝试思源原生日记入口 (Alt+5)",duration:2400,level:"warn",archive:!1})}catch{}let o=!1,l=()=>{if(o||typeof y>"u")return!0;let i=(e?y.querySelector(`.layout__wnd--active .protyle:not(.fn__none) .protyle-wysiwyg[data-doc-id="${e}"]`)||y.querySelector(`.protyle:not(.fn__none) .protyle-wysiwyg[data-doc-id="${e}"]`):null)?.closest(".protyle")||Sa()||y.querySelector(".protyle:not(.fn__none) .protyle-content, #editor .protyle-content")?.closest(".protyle");if(!i)return!1;let a=i.querySelector(".protyle-scroll__down");a&&a.click();let f=i.querySelector(".protyle-content");f&&(f.scrollTop=f.scrollHeight);try{let s=i.querySelector(".protyle-wysiwyg"),x=s?.lastElementChild,b=x?Array.from(x.querySelectorAll('[contenteditable="true"]')):[],m=(b.length?b[b.length-1]:null)||(x?.getAttribute?.("contenteditable")==="true"?x:null)||x;if(m&&typeof m.focus=="function"){m.focus();let M=u.getSelection?.();if(M){let I=y.createRange();I.selectNodeContents(m),I.collapse(!1),M.removeAllRanges(),M.addRange(I)}o=!e||s?.getAttribute("data-doc-id")===e}}catch{}return o},r=t?[40,220]:[160,420,820,1300];for(let c of r)u.setTimeout(()=>{o||l()},c);N.capsule({source:"日记",message:"⬇️ 已直达今日日记底部",duration:2200,archive:!1,action:{label:"⚡ 记一笔",onClick:()=>Qe()}})}finally{wn=!1}}async function Ma(){let n=Bt.getDiagnostics(),e=i=>String(i).padStart(2,"0"),t=new V,l=["🐴 小驴生态诊断报告","──────────────────────────────",`⏱ 生成时间：${`${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())} ${e(t.getHours())}:${e(t.getMinutes())}:${e(t.getSeconds())}`}`,`🧭 运行环境：${Oe()?"移动端":"桌面端"}`];try{let i=typeof ze<"u"?String(ze.userAgent):"unknown";l.push(`🌐 UA：${i.length>140?`${i.slice(0,140)}…`:i}`)}catch{}let r="❌ 思源内核不可达（/api/system/version 探测失败，请确认思源已启动）";try{if(typeof Ue=="function"){let i=new AbortController,a=Ee(()=>{try{i.abort()}catch{}},3e3),f=await Ue("/api/system/version",{method:"POST",body:"{}",signal:i.signal});Ce(a);let s=await f.json().catch(()=>null),x=s?.data,b=typeof x=="string"?x:String(x?.version??"");s&&s.code===0?r=`✅ 正常（内核 ${b||"未知版本"}）`:r=`⚠ 内核响应异常（code=${String(s?.code??"?")}）`}}catch{}l.push(`🔗 内核连通：${r}`),l.push(`🧩 协同宿主：${n.coordinatorHost}`),l.push(`🧩 已联结插件（${n.registeredPlugins.length}）：${n.registeredPlugins.join("、")||"无"}`),l.push(`📡 今日活动：${n.todayActivitiesCount} 项`),l.push(`🤖 AI 网关：${n.hasSharedAiConfig?`已配置（${n.sharedAiModel??"未知模型"}）`:"未配置"}`),l.push(`🩺 协议版本：lv-kit v${n.version}`);try{if($e){let i=0,a=0;for(let f=0;f<$e.length;f++){let s=$e.key(f);s&&s.startsWith("lv_")&&(i+=($e.getItem(s)||"").length,a+=1)}l.push(`💾 本地状态：${a} 个 lv_* 键，约 ${(i/1024).toFixed(1)} KB`)}}catch{}let c=Bt.getRecentErrors();if(l.push("",`🩺 最近错误（${c.length} 条 / 环形上限 50）：`),c.length===0)l.push("  ✅ 无错误记录");else{let i=b=>{if(b?.originLayer==="xiaolv"||b?.originLayer==="siyuan"||b?.originLayer==="third-party")return b.originLayer;let m=`${b?.source||""} ${b?.message||""} ${b?.stack||""}`;return/plugin:(?!siyuan-(?:checkin|home|contacts|glean|lv-cards|exam|speed-switch)|xiaolv-common)[a-z0-9_-]+/i.test(m)||/sy-plugin-enhance|task-horizon/i.test(m)?"third-party":/思源原生|思源官方|思源异常|block not found|正在应用同步改动/i.test(m)&&!/小驴|lv-kit|lv-notice-kit|siyuan-(?:checkin|home|contacts|glean|lv-cards|exam|speed-switch)|xiaolv-common/i.test(m)?"siyuan":"xiaolv"},a=[],f=[],s=[];for(let b of[...c].reverse()){let m=i(b);m==="third-party"?s.push(b):m==="siyuan"?f.push(b):a.push(b)}let x=b=>{let m=new V(b.ts),M=b?.isSyncTransient||/正在应用同步改动|处理或取消恢复结束后可继续编辑/i.test(String(b?.message||""))?" [同步瞬态]":"";l.push(`  - [${e(m.getMonth()+1)}-${e(m.getDate())} ${e(m.getHours())}:${e(m.getMinutes())}:${e(m.getSeconds())}] [${b.source}]${M}${b.count>1?` ×${b.count}`:""} ${b.message}`),b.stack&&l.push(`      ${String(b.stack).split(`
`).slice(0,2).join(`
      `)}`)};a.length>0&&(l.push(`  [🐴 小驴生态 · ${a.length} 条]`),a.slice(0,10).forEach(x)),f.length>0&&(l.push(`  [🧩 思源内核 · ${f.length} 条]`),f.slice(0,6).forEach(x)),s.length>0&&(l.push(`  [🔌 第三方插件 · ${s.length} 条]`),s.slice(0,5).forEach(x))}return l.push("──────────────────────────────"),l.push(`📮 反馈渠道：QQ 群 ${Fe} ｜ 邮箱 ${zt}`),l.push("请将本报告整段一起发送给开发者，即可快速定位问题。"),l.join(`
`)}function kn(n){try{let e=Array.isArray(n)?n[0]?.doOperations?.[0]:n?.doOperations?.[0];if(e&&typeof e=="object")return{blockId:typeof e.id=="string"?e.id:void 0,docId:typeof e.rootID=="string"?e.rootID:typeof e.parentID=="string"?e.parentID:void 0}}catch{}return{}}function Qt(n){try{let e=Array.isArray(n)?n[0]?.doOperations:n?.doOperations;if(Array.isArray(e)){let t=e.map(c=>c&&typeof c.id=="string"?c.id:"").filter(Boolean),o=e.find(c=>c&&typeof c.rootID=="string")?.rootID,l=e.find(c=>c&&typeof c.parentID=="string")?.parentID;return{ids:t,docId:typeof o=="string"?o:typeof l=="string"?l:void 0,blockId:t[0]}}}catch{}return{ids:[]}}function _e(n=new V){return $t(n).ymd}function qt(n,e){let t=String(n||"").trim();if(!t)return!1;let o=t.match(/^(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])(?:\d{6})?(?:[-_]|$)/);return o?`${o[1]}-${o[2]}-${o[3]}`===e:!0}function vt(n,e,t){let o=jt(t?.cacheScope);if(!o.docId&&!o.ymd)return;let l=_e(t?.now);(o.ymd!==l||o.ymd===n||e&&o.docId?.docId===e)&&uo(t?.cacheScope)}function En(n,e,t){let o=jt(t);if(!o.docId||!o.docId.docId||o.ymd!==n||o.docId.ymd!==n||!qt(o.docId.docId,n))return null;let l=String(e||"").trim(),r=l||Gt(),c=o.notebookId||o.docId.notebookId;return r&&c&&r!==c||l&&!c?null:o.docId.docId}function lt(n,e,t,o){let l=String(n||"").trim(),r=String(e||"").trim(),c=String(t||"").trim();if(!l||!r)return!1;if(_e(o?.now)!==r||!qt(l,r))return vt(r,l,o),!1;let a=jt(o?.cacheScope);return a.ymd=r,a.notebookId=c,a.docId={date:r.replace(/-/g,""),ymd:r,notebookId:c,docId:l},!0}function $t(n=new V){let e=String(n.getFullYear()),t=String(n.getMonth()+1).padStart(2,"0"),o=String(n.getDate()).padStart(2,"0");return{yyyy:e,mm:t,dd:o,yyyymmdd:`${e}${t}${o}`,ymd:`${e}-${t}-${o}`}}function it(n){let e=String(n||"").trim().replace(/\\+/g,"/");if(!e||e.endsWith("/"))return!0;let t=e.replace(/\/+/g,"/");if(t==="/"||t.endsWith("/"))return!0;let o=t.split("/").slice(t.startsWith("/")?1:0);if(o.length===0)return!0;let l=o[o.length-1];return!l||!l.trim()}function Lo(n){if(it(n))return"";let e=String(n||"").trim().replace(/\\+/g,"/").replace(/\/+/g,"/");if(!e)return"";let t=e.startsWith("/")?e:`/${e}`;return t==="/"?"":t}let Ca=/^(?:2006|01|02|[-_./ \u4e00-\u9fff])+$/,Aa=/^now\s*\|\s*date\s*(?:"([^"]*)"|'([^']*)')$/;function Ha(n,e){let t=String(n||"").trim();if(!t||it(t))return null;let{yyyy:o,mm:l,dd:r}=$t(e),c=!1,i=t.replace(/\{\{([\s\S]*?)\}\}/g,(f,s)=>{let b=s.trim().match(Aa),m=b?b[1]??b[2]??"":"";return!b||!m||!Ca.test(m)||!/(?:2006|01|02)/.test(m)||/_2/.test(m)?(c=!0,""):m.replace(/2006|01|02/g,M=>M==="2006"?o:M==="01"?l:M==="02"?r:M)});return c||i.includes("{")||i.includes("}")||it(i)?null:Lo(i)||null}function Gt(){let n=je(),e=n.lifeLogNotebookId?.trim()||n.diaryNotebookId?.trim()||n.quickNoteNotebookId?.trim();if(e)return e;try{if(typeof u<"u"){let t=u,o=t.siyuan?.storage?.["local-dailynoteid"]||t.siyuan?.config?.note?.dailyNote?.notebook||t.siyuan?.config?.general?.dailyNote?.notebook;if(o&&typeof o=="string"&&o.trim())return o.trim();let r=Ie()?.getItem("local-dailynoteid");if(r&&typeof r=="string"&&r.trim())return r.trim()}}catch{}return""}function Da(n){if(!Array.isArray(n)||n.length===0)return"";let e=n.filter(l=>typeof l=="string"&&l.trim().length>0).map(l=>l.trim());if(e.length===0)return"";if(e.length===1)return e[0];let t=/^(\d{14})-[a-z0-9]+$/i,o=e.map((l,r)=>{let c=l.match(t);return{id:l,ts:c&&c[1]?c[1]:null,index:r}});return o.sort((l,r)=>{if(l.ts&&r.ts){if(l.ts!==r.ts)return l.ts<r.ts?-1:1}else{if(l.ts&&!r.ts)return-1;if(!l.ts&&r.ts)return 1}return l.index-r.index}),o[0].id}let Na=new Set(["管家","人脉","题库","闪卡","拾遗","打卡","常用","雷切","小驴","小驴管家","小驴人脉","小驴题库","小驴闪卡","小驴拾遗","小驴打卡","小驴常用","小驴雷切","小驴生态","小驴空间","小驴笔记本","siyuan-home","siyuan-contacts","siyuan-glean","siyuan-exam","siyuan-checkin","siyuan-cards","siyuan-lv-cards","siyuan-speed-switch","xiaolv-common","lv-cards","lvcommon","lv-common","speed-switch","xiaolv"]),Pa=/^小驴(?:管家|人脉|题库|闪卡|拾遗|打卡|常用|雷切|生态|空间|笔记本)(?:专属本|专用本|笔记本|空间)?$/,za=/(?:^|[\s._/-])(?:xiaolv|lv-cards|lvcommon|lv-common|speed-switch|siyuan-home|siyuan-contacts|siyuan-glean|siyuan-exam|siyuan-checkin|siyuan-cards|siyuan-lv-cards|siyuan-speed-switch)(?:$|[\s._/-])/i;function Zt(n){let e=String(n||"").trim();if(!e)return!1;let t=e.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s·•\-_:：]+|[\p{Extended_Pictographic}\uFE0F\u200D\s·•\-_:：]+$/gu,"").trim();if(!t)return!1;let o=t.toLowerCase();return!!(Na.has(o)||Pa.test(t)||za.test(t))}async function Ln(n,e){let t=n?.trim()||"";if(!t)return"";try{let o=await Dt(!1,e);if(!o||o.length===0)return console.warn("[LvKit HardGuard] 无法读取已打开笔记本清单，fail-closed 拒绝目标笔记本:",t),"";let l=o.find(r=>r.id===t);return l?Zt(l.name)?(console.warn("[LvKit HardGuard] 拦截到向插件专属笔记本创建日记的非法调用:",l.name),""):t:(console.warn("[LvKit HardGuard] 目标笔记本未打开或不存在，fail-closed 拒绝:",t),"")}catch{return""}}async function So(n,e=new V,t){let o=String(n||"").trim();if(!o)return{status:"unknown",reason:"missing-notebook-id"};let l=t?.postFn??fe,r="";try{let s=await l("/api/notebook/getNotebookConf",{notebook:o});if(!s||s.code!==0||!s.data||typeof s.data!="object")return{status:"unknown",reason:`getNotebookConf-failed(code=${String(s?.code??"unknown")})`};let x=s.data,b=x.conf?.dailyNoteSavePath??x.dailyNoteSavePath;typeof b=="string"&&b.trim()&&(r=b.trim())}catch{return{status:"unknown",reason:"getNotebookConf-error"}}if(!r)return{status:"unknown",reason:"empty-dailyNoteSavePath"};if(it(r))return{status:"unknown",reason:"trailing-slash-dailyNoteSavePath"};let c="",i=!1,a=!1;try{let s=await l("/api/template/renderSprig",{template:r});if(s&&s.code===0&&typeof s.data=="string"){let x=s.data.trim();x.startsWith("/")&&!x.includes("{{")&&!x.includes("}}")&&(it(x)?a=!0:c=Lo(x))}else t?.strictSprig&&s&&typeof s.code=="number"&&s.code!==0&&(i=!0)}catch{}if(a)return{status:"unknown",reason:"trailing-slash-dailyNoteSavePath"};if(i)return{status:"unknown",reason:"renderSprig-failed"};if(!c){let s=Ha(r,e);if(s===null)return{status:"unknown",reason:it(r)?"trailing-slash-dailyNoteSavePath":"unsupported-template"};c=s}if(!c||it(c))return{status:"unknown",reason:"unresolved-dailyNoteSavePath"};let{ymd:f}=$t(e);try{let s=await l("/api/filetree/getIDsByHPath",{notebook:o,path:c});if(!s||s.code!==0||!Array.isArray(s.data))return{status:"unknown",reason:`getIDsByHPath-failed(code=${String(s?.code??"unknown")})`};if(s.data.length===0)return{status:"confirmed-missing",notebookId:o,ymd:f};let x=Da(s.data);return x?{status:"found",docId:x}:{status:"unknown",reason:"invalid-hpath-data"}}catch{return{status:"unknown",reason:"getIDsByHPath-error"}}}async function st(n,e){try{let t=e?.getNow??(()=>new V),o=e?.date?new V(e.date.getTime()):new V(t().getTime()),{yyyy:l,mm:r,dd:c,yyyymmdd:i,ymd:a}=$t(o),f=n?.trim()||"",s=e?.postFn??fe,x=f;if(f&&(x=await Ln(f,s),!x))return{status:"unknown",reason:"unverified-or-ecosystem-notebook"};let b={cacheScope:e?.cacheScope,now:t()};if(a===_e(t())){let v=En(a,x,e?.cacheScope);if(v)return{status:"found",docId:v}}let m="AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' AND content NOT LIKE '%(Conflicted%' AND hpath NOT LIKE '%(冲突%' AND hpath NOT LIKE '%conflict%' AND hpath NOT LIKE '%(Conflicted%'",M=`(ial LIKE '%custom-dailynote-${i}%' OR ial LIKE '%custom-dailynote-${a}%' OR ial LIKE '%custom-dailynote="${i}"%' OR ial LIKE '%custom-dailynote="${a}"%' OR hpath LIKE '%/${a}%' OR hpath LIKE '%/${i}%' OR hpath LIKE '%/${l}/${r}/${c}%' OR hpath LIKE '%/${l}/${r}/${a}%' OR hpath LIKE '%/${l}年${r}月${c}日%')`,I=!0,$="";if(x)try{let v=`SELECT id FROM blocks WHERE type='d' AND box='${x.replace(/'/g,"''")}' AND ${M} ${m} ORDER BY created ASC LIMIT 1`,g=await s("/api/query/sql",{stmt:v});if(!g||g.code!==0||!Array.isArray(g.data))I=!1,$=`sql-nb-failed(code=${String(g?.code??"unknown")})`;else if(g.data[0]?.id){let E=String(g.data[0].id).trim();if(E)return lt(E,a,x,b),{status:"found",docId:E};I=!1,$="sql-nb-empty-id"}else g.data.length>0&&(I=!1,$="sql-nb-invalid-row")}catch{I=!1,$="sql-nb-error"}if(!(e?.strictNotebook&&x))try{let v=`SELECT id, box FROM blocks WHERE type='d' AND ${M} ${m} ORDER BY created ASC LIMIT 1`,g=await s("/api/query/sql",{stmt:v});if(!g||g.code!==0||!Array.isArray(g.data))I=!1,$||($=`sql-global-failed(code=${String(g?.code??"unknown")})`);else if(g.data[0]?.id){let E=String(g.data[0].id).trim();if(E){let z=String(g.data[0]?.box||"").trim()||x||Gt();return lt(E,a,z,b),{status:"found",docId:E}}I=!1,$||($="sql-global-empty-id")}else g.data.length>0&&(I=!1,$||($="sql-global-invalid-row"))}catch{I=!1,$||($="sql-global-error")}let _=x||await On(s);if(!_)return{status:"unknown",reason:$||"missing-target-notebook"};let S=await So(_,o,{postFn:s,strictSprig:e?.strictSprig});return S.status==="found"?(lt(S.docId,a,_,{cacheScope:e?.cacheScope,now:t()}),S):I?S.status==="unknown"?S:{status:"confirmed-missing",notebookId:S.notebookId,ymd:S.ymd}:{status:"unknown",reason:$||"sql-not-confirmed-empty"}}catch{return{status:"unknown",reason:"probe-exception"}}}async function _a(n,e){let t=n?.trim()||"",o=e?.getNow??(()=>new V),l=_e(o()),r=En(l,t,e?.cacheScope);if(r)return r;let c=await st(t,e);return c.status==="found"?c.docId:null}async function Sn(n,e){let t=e?.getNow??(()=>new V),o=e?.postFn??fe,l=jt(e?.cacheScope),r=_e(t()),c=n?.trim()||"",i=e?.skipNormalize?c:await Ln(c,o);if(c&&!e?.skipNormalize&&!i)return console.warn("[LvKit] 显式目标笔记本未通过核验或属于生态专属本，拒绝盲建:",c),null;let a=_e(t()),f=e?.expectedNotebookId?.trim()||"",s=e?.expectedYmd?.trim()||"";if(a!==r||s&&s!==a)return console.warn("[LvKit] 建档准备期间日期已跨午夜，拒绝盲建:",s||r,"->",a),null;let x=En(a,i,e?.cacheScope);if(x)return x;if(!e?.skipPreLockProbe){let E=await st(i,e);if(E.status==="found")return E.docId;if(E.status==="unknown")return console.warn("[LvKit] 今日日记探查状态未知，拒绝盲建:",E.reason),null;f||(f=E.notebookId),s||(s=E.ymd)}let m=i||f||Gt()||await On(o),M=new V(t().getTime()),{ymd:I}=$t(M);if(!m)return console.warn("[LvKit] 单飞锁前未解析到目标笔记本，拒绝盲建"),null;if(I!==a||s&&s!==I)return console.warn("[LvKit] 单飞锁前日期已跨日，拒绝向未核验日期建档:",s||a,"->",I),null;if(f&&f!==m)return console.warn("[LvKit] 单飞锁前目标笔记本已切换，拒绝向未核验目标建档:",f,"->",m),null;let $=m,_=`${I}::${$}`,S=!e?.cacheScope&&typeof lo=="function"?lo():l.flightMap,v=S.get(_);if(!v){let E=async()=>{try{if(f&&f!==$)return console.warn("[LvKit] 单飞锁内目标笔记本已切换，拒绝向未核验目标建档:",f,"->",$),null;if(s&&s!==I)return console.warn("[LvKit] 单飞锁内日期已跨日，拒绝向未核验日期建档:",s,"->",I),null;let J=await st($,{...e,date:M});if(J.status==="found")return _e(t())!==I||!qt(J.docId,I)?(vt(I,J.docId,{cacheScope:e?.cacheScope,now:t()}),null):(lt(J.docId,I,$,{cacheScope:e?.cacheScope,now:t()}),{docId:J.docId,ymd:I,notebookId:$});if(J.status!=="confirmed-missing")return console.warn("[LvKit] 单飞锁内今日日记核验状态未知，拒绝盲建:",J.reason),null;let re=_e(t());if(!J.notebookId||J.notebookId!==$||J.ymd!==I||J.ymd!==re)return console.warn("[LvKit] 今日日记探查绑定目标不一致或已跨日，拒绝盲建:",J,{lockYmd:I,curYmd:re}),null;if(!i&&!e?.strictNotebook){let K=Gt();if(K&&K!==J.notebookId)return console.warn("[LvKit] 探测期间默认日记本设置发生漂移，拒绝向未核验目标建档:",J.notebookId,"->",K),null}if(_e(t())!==I)return console.warn("[LvKit] 发起 createDailyNote 前检测到已跨午夜，中止建档:",I,"->",_e(t())),null;let Q=J.notebookId,j={app:(typeof u<"u"?u?.siyuan?.app?.id:"")||"siyuan",notebook:Q},ne=await o("/api/filetree/createDailyNote",j),R=ne&&ne.code===0&&ne.data?.id?String(ne.data.id).trim():"";if(R)return qt(R,I)?(lt(R,I,Q,{cacheScope:e?.cacheScope,now:t()}),{docId:R,ymd:I,notebookId:Q}):(vt(I,R,{cacheScope:e?.cacheScope,now:t()}),null);if(_e(t())!==I)return vt(I,void 0,{cacheScope:e?.cacheScope,now:t()}),null;let ae=await st(Q,{...e,date:M});if(ae.status==="found"&&_e(t())===I&&qt(ae.docId,I))return lt(ae.docId,I,Q,{cacheScope:e?.cacheScope,now:t()}),{docId:ae.docId,ymd:I,notebookId:Q}}catch(J){console.warn("[LvKit] createDailyNote 异常:",J)}return null},Y=(!e?.cacheScope&&typeof io=="function"?io(_,E):E()).finally(()=>{S.get(_)===Y&&S.delete(_)});S.set(_,Y),v=Y}let g=await v;return!g||!g.docId?null:_e(t())!==g.ymd?(vt(g.ymd,g.docId,{cacheScope:e?.cacheScope,now:t()}),g.ymd===a?g.docId:null):(lt(g.docId,g.ymd,g.notebookId,{cacheScope:e?.cacheScope,now:t()}),g.docId)}let gt="custom-lv-diary-zone",Pr="#### 🐴 小驴记录",To="🐴 小驴记录",zr="lv_diary_zone_config_v1",Xt=new Map;function Ba(n,e){let t=String(n||"__default__"),o=Xt.get(t)||Promise.resolve(),l,r=new Promise(i=>{l=i}),c=o.catch(()=>{}).then(()=>r);return Xt.set(t,c),o.catch(()=>{}).then(async()=>{try{return await e()}finally{l(),Xt.get(t)===c&&Xt.delete(t)}})}function qo(n,e=4){let o=String(n?.subType||n?.subtype||"").trim().toLowerCase().match(/^h([1-6])$/);if(o&&o[1])return Number(o[1]);let r=String(n?.markdown||n?.content||"").trim().match(/^(#{1,6})\s+/);return r&&r[1]?r[1].length:e}function Oa(n){return String(n||"").replace(/\{:[^}]*\}\s*$/g,"").replace(/<[^>]+>/g,"").replace(/^#{1,6}\s+/,"").replace(/\u200b/g,"").replace(/\s+/g," ").trim()}async function Tn(n,e){if(!n||typeof n!="string"||!n.trim())throw new Error("[DIARY-ZONE-INVALID-DOC] docId is required");let t=n.trim(),o=e?.postFn||fe,l=so(),r=e?.headingLevel===3?3:e?.headingLevel===4?4:l.headingLevel,c=e?.defaultFolded!==void 0?!!e.defaultFolded:l.defaultFolded;return Ba(t,async()=>{let i=[];try{let $=await o("/api/block/getChildBlocks",{id:t});$?.code===0&&Array.isArray($.data)&&(i=$.data.filter(_=>_&&typeof _.id=="string"&&_.id.trim().length>0))}catch{i=[]}let a=null,f=!1;for(let $ of i){if(Kt($.ial)[gt]==="1"){a=$;break}if($.type==="h"||/^h[1-6]$/i.test(String($.subType||$.subtype||"")))try{let S=await o("/api/attr/getBlockAttrs",{id:$.id});if(S?.code===0&&S.data?.[gt]==="1"){a=$;break}}catch{}}if(!a)for(let $ of i){if(!($.type==="h"||/^h[1-6]$/i.test(String($.subType||$.subtype||""))))continue;let S=Oa($.content||$.markdown||"");if(S===To||S==="小驴记录"){a=$,f=!0;break}}if(!a)try{let $=Ft(t),_=await o("/api/query/sql",{stmt:`SELECT b.id, b.type, b.subtype, b.content FROM attributes a JOIN blocks b ON a.block_id=b.id WHERE b.root_id='${$}' AND a.name='${gt}' AND a.value='1' ORDER BY b.sort ASC LIMIT 5`});if(_?.code===0&&Array.isArray(_.data))for(let S of _.data){let v=String(S.id||"");if(!v)continue;let g=await o("/api/block/getBlockDOM",{id:v}).catch(()=>null);if(!g||g.code===0&&g.data?.id===v){a={id:v,type:S.type?String(S.type):"h",subtype:S.subtype?String(S.subtype):`h${r}`,content:S.content?String(S.content):""};break}}if(!a){let S=await o("/api/query/sql",{stmt:`SELECT id, type, subtype, content FROM blocks WHERE root_id='${$}' AND type='h' AND content LIKE '%🐴 小驴记录%' ORDER BY sort ASC LIMIT 5`});if(S?.code===0&&Array.isArray(S.data))for(let v of S.data){let g=String(v.id||"");if(!g)continue;let E=await o("/api/block/getBlockDOM",{id:g}).catch(()=>null);if(!E||E.code===0&&E.data?.id===g){a={id:g,type:"h",subtype:v.subtype?String(v.subtype):`h${r}`,content:v.content?String(v.content):""},f=!0;break}}}}catch{}if(a){if(f){let E=await o("/api/attr/setBlockAttrs",{id:a.id,attrs:{[gt]:"1"}});if(E&&typeof E.code=="number"&&E.code!==0)throw new Error(`[DIARY-ZONE-API] setBlockAttrs failed on ${a.id}: ${E.msg||E.code}`)}let $=!1;try{$=(await o("/api/attr/getBlockAttrs",{id:a.id}))?.data?.fold==="1"}catch{$=!1}let _=qo(a,r),S=_===3?3:4,v=a.id,g=i.findIndex(E=>E.id===a.id);if(g>=0){let E=null;for(let z=g+1;z<i.length;z++){let Y=i[z];if(Y&&(Y.type==="h"||/^h[1-6]$/i.test(String(Y.subType||Y.subtype||"")))&&qo(Y,6)<=_)break;Y?.id&&(E=Y.id)}E&&(v=E)}return{ok:!0,docId:t,zoneHeadingId:a.id,anchorBlockId:v,insertPosition:"after",created:!1,folded:$,headingLevel:S}}let x=`${"#".repeat(r)} ${To}
{: ${gt}="1" }`,b=await o("/api/block/appendBlock",{parentID:t,dataType:"markdown",data:x});if(!b||b.code!==0)throw new Error(`[DIARY-ZONE-CREATE-FAILED] appendBlock failed on ${t}: ${b?.msg||b?.code||"unknown"}`);let m=kn(b.data).blockId;if(!m)throw new Error(`[DIARY-ZONE-CREATE-FAILED] appendBlock returned no zoneHeadingId for ${t}`);let M={[gt]:"1"};c&&(M.fold="1");let I=await o("/api/attr/setBlockAttrs",{id:m,attrs:M});if(I&&typeof I.code=="number"&&I.code!==0)throw new Error(`[DIARY-ZONE-API] setBlockAttrs failed on ${m}: ${I.msg||I.code}`);return{ok:!0,docId:t,zoneHeadingId:m,anchorBlockId:m,insertPosition:"after",created:!0,folded:c,headingLevel:r}})}async function tt(n,e,t){let o=await Ln(e),l=async a=>{if(t?.useDiaryZone!==!1){let s=await Tn(a),x=await fe("/api/block/insertBlock",{previousID:s.anchorBlockId,parentID:a,dataType:"markdown",data:n});if(x.code===0){let b=Qt(x.data);if(b.blockId&&t?.attrs&&Object.keys(t.attrs).length>0){let m=await fe("/api/attr/setBlockAttrs",{id:b.blockId,attrs:t.attrs});if(m&&typeof m.code=="number"&&m.code!==0)return{ok:!1,msg:_t(m,"写入块属性失败"),docId:a,zoneHeadingId:s.zoneHeadingId}}return{ok:!0,docId:b.docId||a,blockId:b.blockId,ids:b.ids,zoneHeadingId:s.zoneHeadingId}}return{ok:!1,msg:_t(x,"插入日记分区块失败"),docId:a,zoneHeadingId:s.zoneHeadingId}}let f=await fe("/api/block/appendBlock",{data:n,dataType:"markdown",parentID:a});if(f.code===0){let s=Qt(f.data);return s.blockId&&t?.attrs&&Object.keys(t.attrs).length>0&&await fe("/api/attr/setBlockAttrs",{id:s.blockId,attrs:t.attrs}),{ok:!0,docId:s.docId||a,blockId:s.blockId,ids:s.ids}}return{ok:!1,msg:_t(f,"追加块失败")}},r=await st(o),c=r.status==="found"?r.docId:null,i=r.status==="confirmed-missing"?{notebookId:r.notebookId,ymd:r.ymd}:null;if(c){try{let f=await l(c);if(f.ok)return f}catch{}uo();let a=await st(o);if(a.status==="found")c=a.docId;else{if(a.status==="unknown")return{ok:!1,msg:`无法确认今日日记状态（${a.reason}），已中止自动创建以防重复`};c=null,i={notebookId:a.notebookId,ymd:a.ymd}}}else if(r.status==="unknown")return{ok:!1,msg:`无法确认今日日记状态（${r.reason}），已中止自动创建以防重复`};return c||(c=await Sn(o,{skipPreLockProbe:!0,expectedNotebookId:i?.notebookId,expectedYmd:i?.ymd})),c?await l(c):{ok:!1,msg:"无法定位或创建今日日记文档"}}async function Ra(n,e){let t=po(n),o=ka(n),l=Ea({...n,eventId:t["custom-lv-event-id"],date:t["custom-lv-date"]}),r=e?.postFn||fe;if(n.eventId)try{let i=n.docId?`b.root_id='${Ft(n.docId)}' AND `:"",a=await r("/api/query/sql",{stmt:`SELECT b.id, b.root_id FROM attributes a JOIN blocks b ON a.block_id=b.id WHERE ${i}a.name='custom-lv-event-id' AND a.value='${Ft(n.eventId)}' LIMIT 3`});if(a?.code===0&&Array.isArray(a.data))for(let f of a.data){let s=String(f.id||"");if(!s)continue;let x=await r("/api/block/getBlockDOM",{id:s}).catch(()=>null);if(!x||x.code===0&&x.data?.id===s)return{ok:!0,docId:f.root_id?String(f.root_id):n.docId,blockId:s,attrs:t,text:o,deduplicated:!0}}}catch{}if(n.docId?.trim()){let i=n.docId.trim(),a,f;if(n.useDiaryZone!==!1){let s=await Tn(i,{postFn:e?.postFn});a=s.zoneHeadingId,f=await r("/api/block/insertBlock",{previousID:s.anchorBlockId,parentID:i,dataType:"markdown",data:l})}else f=await r("/api/block/appendBlock",{parentID:i,dataType:"markdown",data:l});if(f?.code===0){let s=Qt(f.data);if(s.blockId){let x=await r("/api/attr/setBlockAttrs",{id:s.blockId,attrs:t});if(x&&typeof x.code=="number"&&x.code!==0)return{ok:!1,docId:i,zoneHeadingId:a,attrs:t,text:o,msg:x.msg||"写入块属性失败"}}return{ok:!0,docId:s.docId||i,blockId:s.blockId,ids:s.ids,zoneHeadingId:a,attrs:t,text:o}}return{ok:!1,docId:i,zoneHeadingId:a,attrs:t,text:o,msg:f?.msg||"写入 LifeLog 失败"}}return{...await tt(l,n.notebook,{useDiaryZone:n.useDiaryZone,attrs:t}),attrs:t,text:o}}async function ja(n){let e=n?.postFn||fe,t=Math.max(1,Math.min(2e3,Number(n?.limit||100))),o=["(a.name = 'custom-lv-lifelog' OR a.name = 'custom-lifelog-type' OR (a.name = 'custom-lv-type' AND a.value = 'event-log'))"];n?.docId&&o.push(`b.root_id = '${Ft(n.docId)}'`);let l=`SELECT DISTINCT b.id, b.root_id, b.content, b.markdown, b.ial, b.created, b.updated
FROM attributes a
JOIN blocks b ON a.block_id = b.id
WHERE ${o.join(" AND ")}
ORDER BY b.created DESC, b.id DESC
LIMIT ${Math.min(2e3,t*4)}`,r=await e("/api/query/sql",{stmt:l});if(r?.code!==0||!Array.isArray(r.data))return[];let c=n?.date?String(n.date).replace(/\D/g,"").slice(0,8):"",i=c.length===8?`${c.slice(0,4)}-${c.slice(4,6)}-${c.slice(6,8)}`:n?.date||"",a=new Set,f=[];for(let s of r.data){let x=String(s.id||"");if(!x||a.has(x))continue;a.add(x);let b=Kt(s.ial);if(Object.keys(b).length===0)try{let M=await e("/api/attr/getBlockAttrs",{id:x});M?.code===0&&M.data&&(b=M.data)}catch{}let m=fo({id:x,root_id:s.root_id?String(s.root_id):void 0,content:s.content?String(s.content):void 0,markdown:s.markdown?String(s.markdown):void 0,ial:s.ial?String(s.ial):void 0,created:s.created?String(s.created):void 0,updated:s.updated?String(s.updated):void 0,attrs:b});if(m&&!(i&&(m.date||"").replace(/\D/g,"").slice(0,8)!==c&&m.date!==i)&&!(n?.source&&m.source!==n.source)&&!(n?.module&&m.module!==n.module)&&!(n?.type&&m.type!==n.type)&&!(n?.target&&m.target!==n.target)&&(f.push(m),f.length>=t))break}return f}async function Fa(n,e){let t={v:1,ecosystem:"xiaolv",exportedAt:new V().toISOString(),plugins:{},expectedPlugins:Array.from(n.keys()),failed:[],partial:!1};return await Promise.all(Array.from(n.entries()).map(async([o,l])=>{let r;try{let c=await Promise.race([Promise.resolve().then(()=>l.backup()),new Promise((i,a)=>{r=Ee(()=>a(new Error("backup-timeout")),e?.timeoutMs??1e4)})]);t.plugins[o]={plugin:o,version:"latest",exportedAt:new V().toISOString(),data:c}}catch{t.failed.push(o),t.partial=!0}finally{r!==void 0&&Ce(r)}})),t}async function Ka(n,e){if(!e||e.v!==1||e.ecosystem!=="xiaolv"||!e.plugins||typeof e.plugins!="object"||Array.isArray(e.plugins))throw new Error("[LvBackup] 非合法的小驴全生态灾备包格式");let t=[],o=Array.isArray(e.failed)?[...e.failed]:[];for(let l of e.expectedPlugins??[])!Object.prototype.hasOwnProperty.call(e.plugins,l)&&!o.includes(l)&&o.push(l);for(let[l,r]of Object.entries(e.plugins)){if(!r||r.plugin!==l||!r.data||typeof r.data!="object"||Array.isArray(r.data)){o.push(`${l}(备份数据格式无效)`);continue}let c=n.get(l);if(!c){o.push(`${l}(未安装或未注册恢复切面)`);continue}try{await c.restore(r.data)?t.push(l):o.push(l)}catch{o.push(l)}}return{success:t,failed:o}}function $o(n,e,t="all"){let o=n.filter(i=>i.level==="warn"||i.level==="error").length,l=n.filter(i=>i.category==="siyuan-native"||i.source==="思源原生").length,r=n.filter(i=>t==="unread"?!i.read:t==="alert"?i.level==="warn"||i.level==="error":t==="siyuan"?i.category==="siyuan-native"||i.source==="思源原生":!0),c="";if(r.length===0)c=`
          <div class="lv-inbox-empty" style="text-align:center;padding:22px 12px;color:var(--lv-lp-text-sub,#64748b);font-size:12px;">
            ${t==="unread"?"✨ 太棒了，所有通知均已阅读":t==="alert"?"🛡️ 今日暂无告警或异常消息":t==="siyuan"?"📋 暂无思源原生消息记录（出现同步/报错/插件提示时自动归档）":"🌱 今日通知中心暂无消息，工作区静悄悄"}
          </div>
        `;else{let i="";r.slice(0,40).forEach(a=>{let f=!a.read,s=a.category==="siyuan-native"||a.source==="思源原生",x=A(a.source||"小驴"),b=a.title?A(a.title):"",m=A(a.message||""),M=mo(a.createdAt||V.now()),I=qa(a.createdAt||V.now());I!==i&&(i=I,c+=`<div class="lv-inbox-day-sep" aria-hidden="true">— ${A(I)} —</div>`);let $=a.level==="error"?"🛑":a.level==="warn"?"⚠️":a.level==="success"?"✅":"ℹ️",_=(a.repeatCount||1)>1?`<span class="lv-inbox-repeat" style="font-size:10px;font-weight:700;padding:0.5px 5px;border-radius:999px;background:rgba(245,158,11,0.14);color:var(--b3-theme-warning,#d97706);">×${a.repeatCount}</span>`:"",S=s?"font-size:10px;font-weight:600;padding:1px 5px;border-radius:4px;background:rgba(100,116,139,0.14);color:var(--lv-lp-text-sub,#475569);":"font-size:10px;font-weight:600;padding:1px 5px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);",v="";if(a.action&&a.action.label){let g=A(a.action.label);v=`
                  <button type="button" class="lv-pop-sub-btn lv-inbox-action-btn" data-inbox-id="${A(a.id)}" style="padding:2px 7px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);border-color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">
                    ${g}
                  </button>
                `}c+=`
              <div class="lv-inbox-item ${f?"unread":""}" data-inbox-id="${A(a.id)}" ${f?'title="点击标为已读"':""} style="display:flex;align-items:flex-start;gap:8px;padding:8px 10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));position:relative;margin-bottom:5px;${f?"cursor:pointer;":""}">
                ${f?'<span style="width:6px;height:6px;border-radius:50%;background:var(--lv-lp-accent,#2563eb);position:absolute;top:8px;left:4px;" title="未读"></span>':""}
                <span style="font-size:13px;line-height:1;margin-top:2px;" aria-hidden="true">${$}</span>
                <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
                      <span class="lv-inbox-source-tag" style="${S}">${x}</span>
                      ${b?`<strong style="font-size:12px;color:var(--lv-lp-text,#0f172a);">${b}</strong>`:""}
                      ${_}
                    </div>
                    <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                      <button type="button" class="lv-pop-sub-btn lv-inbox-copy-btn" data-inbox-id="${A(a.id)}" title="复制通知文本" style="padding:1px 5px;font-size:10px;opacity:0.8;">复制</button>
                      <span style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);">${M}</span>
                    </div>
                  </div>
                  <div style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);line-height:1.4;word-break:break-word;">
                    ${m}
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
              <button type="button" role="tab" aria-selected="${t==="all"}" class="lv-pop-view-tab lv-inbox-filter-btn ${t==="all"?"active":""}" data-inbox-filter="all">全部 ${n.length}</button>
              <button type="button" role="tab" aria-selected="${t==="unread"}" class="lv-pop-view-tab lv-inbox-filter-btn ${t==="unread"?"active":""}" data-inbox-filter="unread">未读 ${e}</button>
              <button type="button" role="tab" aria-selected="${t==="alert"}" class="lv-pop-view-tab lv-inbox-filter-btn ${t==="alert"?"active":""}" data-inbox-filter="alert">告警 ${o}</button>
              <button type="button" role="tab" aria-selected="${t==="siyuan"}" class="lv-pop-view-tab lv-inbox-filter-btn ${t==="siyuan"?"active":""}" data-inbox-filter="siyuan">思源 ${l}</button>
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
    `}function Io(n){let e="";n.metrics.forEach(o=>{let l=o.status==="done",r=o.status==="uninstalled",c=l?"done":o.status==="pending"?"pending":r?"uninstalled":"empty",i=r?`${A(o.name)} (未安装/未加载)`:`${A(o.name)}：${A(o.label)} · 点击直达`,a=Ge(o.pluginId,o.color),f=l?"✓":o.count>0?String(o.count):o.status==="empty"?"–":"0";e+=`
          <button type="button" class="lv-pop-ticker-pill ${c}" data-recent-id="${A(o.pluginId)}" title="${i}">
            <span class="lv-pop-ticker-dot" style="background:${a};"></span>
            <span class="lv-pop-ticker-name">${A(o.shortName)}</span>
            <strong class="lv-pop-ticker-val">${f}</strong>
          </button>
        `});let t=n.allDone?'<span class="lv-pop-ticker-all-done" title="今日全生态任务全部达成">✓ 全达成</span>':"";return`
      <div class="lv-pop-today-ticker" role="region" aria-label="今日状态微报">
        <span class="lv-pop-ticker-label">📊 今日</span>
        <div class="lv-pop-ticker-pills">
          ${e}
        </div>
        ${t}
      </div>
    `}function Mo(n,e){if(!n)return"";let t=Array.isArray(n.actions)&&n.actions.length>0?n.actions:[`打开${n.fullName||n.name}主界面`],o=t.length,l=e==="all"?t:t.slice(0,Number(e)||3),r=A(n.fullName&&!n.fullName.includes("<")?n.fullName:n.name||""),c=A(n.id),i=e==="all"?`收起至前 3 项 (共 ${o} 项)`:o>l.length?`精选前 ${l.length} 项 · 展开全部 (${o})`:`共 ${o} 项快捷行动`,a="",f=e!=="all"&&l.length>=2;l.forEach(x=>{let b=A(String(x));a+=`
          <button type="button" class="lv-pop-action-row" data-action-plugin="${c}" data-action-name="${b}" title="${b}">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">⚡ ${b}</span>
            ${f?"":'<span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);flex-shrink:0;margin-left:8px;">↵ 执行</span>'}
          </button>
        `});let s=f?`display:grid;grid-template-columns:repeat(${Math.min(3,l.length)},minmax(0,1fr));gap:6px;`:l.length>=4?"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;":"display:flex;flex-direction:column;gap:4px;";return`
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:2px;">
        <span class="lv-pop-actions-title" style="font-size:11px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">⚡ ${r} · 极速二级行动直达</span>
        <button type="button" class="lv-pop-actions-limit-btn" style="border:none;background:transparent;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);cursor:pointer;padding:1px 4px;font-family:inherit;">${A(i)}</button>
      </div>
      <div class="lv-pop-actions-list" style="${s}">
        ${a}
      </div>
    `}function qn(n,e,t){let o=t?.view||"grid",l=Math.max(0,Math.min(t?.focusedIndex??0,Math.max(0,n.length-1))),r=!!t?.showPrefDrawer,c=!!t?.showInboxDrawer,i=t?.inboxFilter||"all",a=t?.actionLimit??3,f=t?.recentIds??un(),s=t?.allItems??n,x=at(),b=rn(),m=N.getUnreadCount(),M=e?"收敛全部到小驴罗盘 (新版极简模式)":"平铺全部独立图标到顶栏 (恢复老版布局)",I=e?"收敛":"平铺",$='<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:12px;height:12px;fill:none!important;stroke:currentColor!important;vertical-align:-1px;" aria-hidden="true"><path d="M12 17v5" fill="none"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" fill="none"/></svg>',_='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;fill:none!important;stroke:currentColor!important;flex-shrink:0;color:var(--lv-lp-text-sub,#64748b);" aria-hidden="true"><circle cx="11" cy="11" r="8" fill="none"/><line x1="21" y1="21" x2="16.65" y2="16.65" fill="none"/></svg>',S=x?`🌙 至${new V(b).toTimeString().slice(0,5)}`:"🌙 专注",v=`
      <div class="lv-pop-header">
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:7px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">${Ta}</span>
          <span style="font-weight:700;font-size:13.5px;color:var(--lv-lp-text,#0f172a);white-space:nowrap;letter-spacing:-0.01em;">小驴罗盘</span>
          <span style="font-size:10.5px;font-weight:600;padding:1.5px 6.5px;border-radius:999px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);white-space:nowrap;flex-shrink:0;" title="当前接入小驴罗盘的插件数量（数字键 1-8 可瞬发对应磁贴）">${n.length} 联结</span>
        </div>
        <div style="display:flex;align-items:center;gap:3px;flex-shrink:0;">
          <div class="lv-pop-view-tabs" role="tablist" aria-label="视图切换">
            <button type="button" role="tab" aria-selected="${o==="grid"}" class="lv-pop-view-tab ${o==="grid"?"active":""}" data-view="grid">九宫格</button>
            <button type="button" role="tab" aria-selected="${o==="list"}" class="lv-pop-view-tab ${o==="list"?"active":""}" data-view="list">列表</button>
          </div>
          <button type="button" class="lv-pop-sub-btn lv-pop-focus-btn ${x?"active":""}" title="${x?"点击退出全局专注模式":"开启全局专注模式（静音通知至今晚）"}">${A(S)}</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-inbox-btn ${c?"active":""}" aria-label="通知中心" title="全生态通知中心历史（${m} 未读）">🔔${m>0?`<span class="lv-pop-inbox-badge">${m}</span>`:""}</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-pref-btn ${r?"active":""}" aria-label="设置" title="顶栏与罗盘坞内显隐及跨插件联动设置">⚙ 设置</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-toggle-all-btn" title="${M}">${$}<span>${I}</span></button>
          <button type="button" class="lv-pop-sub-btn lv-pop-close-btn" aria-label="关闭" title="关闭 (Esc)" style="padding:3px 6px;">✕</button>
        </div>
      </div>
    `,g="";if(r){let d="";s.forEach((L,C)=>{let Z=A(L.id),G=A(L.fullName&&!L.fullName.includes("<")?L.fullName:L.name||L.id),h=Ge(L.id,L.color),p=Vt(L.id,15),k=C===0,w=C===s.length-1;d+=`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 0;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                <div style="display:flex;align-items:center;gap:7px;min-width:0;flex:1;">
                  <span style="color:${h};display:inline-flex;align-items:center;flex-shrink:0;">${p}</span>
                  <strong style="font-size:12.5px;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${G}</strong>
                </div>
                <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                  <button type="button" class="lv-pop-sub-btn lv-pop-order-up-btn" data-order-id="${Z}" title="上移磁贴" aria-label="上移" ${k?"disabled":""} style="padding:2px 6px;font-size:11px;min-width:24px;opacity:${k?"0.4":"1"};">↑</button>
                  <button type="button" class="lv-pop-sub-btn lv-pop-order-down-btn" data-order-id="${Z}" title="下移磁贴" aria-label="下移" ${w?"disabled":""} style="padding:2px 6px;font-size:11px;min-width:24px;opacity:${w?"0.4":"1"};">↓</button>
                  <select class="lv-pop-state-select" data-state-id="${Z}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 6px;border-radius:6px;font-size:11.5px;font-family:inherit;cursor:pointer;max-width:142px;">
                    <option value="docked" ${L.state==="docked"?"selected":""}>📥 仅在罗盘坞内</option>
                    <option value="pinned" ${L.state==="pinned"?"selected":""}>📌 置顶在外</option>
                    <option value="hidden" ${L.state==="hidden"?"selected":""}>👁️ 彻底隐藏</option>
                  </select>
                </div>
              </div>
            `});let H=Wt.getRules(),B="";H.length>0?H.forEach(L=>{B+=`
                  <label style="padding:7px 10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:pointer;">
                    <div style="display:flex;flex-direction:column;gap:2px;min-width:0;">
                      <span style="font-size:12px;font-weight:600;color:var(--lv-lp-text,#0f172a);">${A(L.name)}</span>
                      <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">${A(L.desc||`${L.triggerSource} → ${L.actionPlugin}`)}</span>
                    </div>
                    <input type="checkbox" class="lv-pop-rule-toggle" data-rule-id="${A(L.id)}" ${L.enabled?"checked":""} style="cursor:pointer;flex-shrink:0;" />
                  </label>
                `}):B='<div style="font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);padding:6px 2px;">各插件启动后注册的跨插件 IFTTT 规则将在此统一管控</div>',g=`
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
            <div>${d}</div>
            <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:4px;">⚡ 极速工作台与移动端入口配置</div>
            <div style="display:flex;flex-direction:column;gap:7px;padding:6px 0;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">LifeLog 分类（逗号分隔）</span>
                <input type="text" class="lv-pop-lifelog-cats-input b3-text-field" value="${A(je().lifeLogCategories.join(", "))}" style="font-size:11.5px;padding:3px 8px;border-radius:6px;width:min(196px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">日记目标笔记本</span>
                <select class="lv-pop-notebook-select" data-selected-nb="${A(je().lifeLogNotebookId||"")}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 8px;border-radius:6px;font-size:11.5px;width:min(196px,100%);min-width:0;max-width:100%;box-sizing:border-box;cursor:pointer;">
                  <option value="">✨ 自动识别默认日记本</option>
                  ${je().lifeLogNotebookId?`<option value="${A(je().lifeLogNotebookId||"")}" selected>📔 已选: 当前日记本</option>`:""}
                </select>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">手机端罗盘入口形态</span>
                <select class="lv-pop-mobile-mode-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 8px;border-radius:6px;font-size:11.5px;width:min(196px,100%);min-width:0;max-width:100%;box-sizing:border-box;cursor:pointer;">
                  <option value="both" ${ft()==="both"?"selected":""}>🔘 悬浮球 + 顶栏按钮 (推荐)</option>
                  <option value="ball" ${ft()==="ball"?"selected":""}>🎯 仅悬浮球</option>
                  <option value="topbar" ${ft()==="topbar"?"selected":""}>📌 仅顶栏按钮</option>
                  <option value="none" ${ft()==="none"?"selected":""}>🙈 隐藏手机端入口</option>
                </select>
              </div>
            </div>
            ${(()=>{let L=N.getMutedCategories?N.getMutedCategories():[];if(!L.length)return"";let C="";return L.forEach(Z=>{C+=`
                      <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 0;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11.5px;">
                        <div>
                          <strong style="color:var(--lv-lp-text,#0f172a);">${A(Z.category)}</strong>
                          <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);margin-left:6px;">至 ${A(Z.untilStr)}</span>
                        </div>
                        <button type="button" class="lv-pop-unmute-btn" data-unmute-cat="${A(Z.category)}" style="background:transparent;border:1px solid var(--lv-lp-border);border-radius:4px;padding:1px 6px;font-size:10.5px;cursor:pointer;color:var(--lv-lp-accent,#2563eb);">解除静音</button>
                      </div>
                    `}),`
                  <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:4px;">🔕 已设免打扰提醒分类 (${L.length})</div>
                  <div style="display:flex;flex-direction:column;gap:3px;">${C}</div>
                `})()}
            ${(()=>{let L=typeof u<"u"&&u.loadAiRouterConfig?u.loadAiRouterConfig():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},C=L.preferredProvider||"auto";return`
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
                      <option value="auto" ${C==="auto"?"selected":""}>🌊 五级自适应瀑布流 (推荐)</option>
                      <option value="siyuan" ${C==="siyuan"?"selected":""}>🟢 优先思源内核智能体</option>
                      <option value="user_custom" ${C==="user_custom"?"selected":""}>🔵 优先自填 Key (OpenAI)</option>
                      <option value="ollama" ${C==="ollama"?"selected":""}>🟣 优先本地 Ollama (100%离线)</option>
                      <option value="public_free" ${C==="public_free"?"selected":""}>🌐 优先免密免费通道</option>
                      <option value="rule_fallback" ${C==="rule_fallback"?"selected":""}>⚡ 强制纯离线规则 (无网络)</option>
                    </select>
                  </div>
                  <div class="lv-pop-ai-hub-slot">
                    ${q.getAiHubUi?.()?`${ia(C)}
${sa(L,!0)}`:'<div class="lv-pop-ai-hub-loading" style="padding:10px 12px;border-radius:8px;border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.14));font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);text-align:center;">⏳ 正在加载 AI 调度中枢…</div>'}
                  </div>
                `})()}
            <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:4px;">⚡ 跨插件智能自动化规则 (IFTTT)</div>
            <div style="display:flex;flex-direction:column;gap:5px;">${B}</div>
          </div>
        `}let E="";c&&(E=$o(N.getHistory(),m,i));let z=`
      <div class="lv-pop-search-bar">
        ${_}
        <input type="text" class="lv-pop-search-input" placeholder="搜索全家桶 (习惯 / 切片 / 闪卡 / 人脉 · 按 / 聚焦)..." aria-label="全生态穿透搜索" autocomplete="off" />
        <button type="button" class="lv-pop-search-clear" aria-label="清空搜索" title="清空搜索">✕</button>
        <span class="lv-pop-kbd">/</span>
      </div>
      <div class="lv-pop-search-history" aria-label="最近搜索"></div>
    `,Y=Ie(),J=!!Y?.getItem(Je)?.trim(),re=!!Y?.getItem(et)?.trim(),ne=`
      <div class="lv-pop-quick-wrap">
        <div class="lv-pop-quick-strip" role="toolbar" aria-label="极速工作台快捷操作">
          <button type="button" class="lv-pop-quick-pill lv-quick-note-btn" title="一键记事：快速输入并追加至今日日记或当前文档 (快捷键 N)" aria-keyshortcuts="N">
            <span class="lv-quick-pill-left"><span class="lv-quick-pill-icon">⚡</span><span class="lv-quick-pill-text">一键记事</span>${J?'<span style="width:5px;height:5px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;" title="有未保存草稿"></span>':""}</span><span class="lv-quick-pill-key">N</span>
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
    `,R=t?.todaySummary??Ut(n),ae=Io(R),K=t?.allItems?t.allItems.length:n.length,X=n.length===0?K>0?`<div class="lv-pop-empty" style="grid-column:1/-1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px 16px;text-align:center;color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;"><div>已隐藏全部 ${K} 个已入驻插件</div><button type="button" class="lv-pop-restore-hidden-btn" style="background:var(--lv-lp-accent,#2563eb);color:#fff;border:none;border-radius:999px;padding:6px 16px;font-size:12px;font-weight:600;cursor:pointer;">恢复显示全部隐藏插件</button></div>`:'<div class="lv-pop-empty" style="grid-column:1/-1;padding:24px 16px;text-align:center;color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;">尚未有插件入驻罗盘</div>':"",de="";o==="list"?(de='<div class="lv-pop-list" style="display:flex;flex-direction:column;gap:5px;padding:8px 12px;flex:1 1 auto;min-height:0;overflow-y:auto;max-height:440px;">',X&&(de+=X),n.forEach((d,H)=>{let B=H+1,L=d.state==="pinned",C=H===l,Z=L?"已置顶在顶栏 (点击收敛回罗盘)":"置顶到顶栏独立显示",G=d.badgeType?`lv-badge-${d.badgeType}`:"lv-badge-primary",h=A(d.name),p=A(d.fullName||d.name),k=d.fullName&&!d.fullName.includes("<")&&!d.name.startsWith("小驴")?p:h,w=A(d.desc||d.fullName||""),T=A(String(d.badge??"")),D=A(d.id),O=Ge(d.id,d.color),oe=d.badge?`<span class="lv-pop-badge ${A(G)}" style="margin-top:0;">${T}</span>`:"",ee=yo(d,17);de+=`
              <div class="lv-pop-tile lv-pop-list-item ${C?"lv-pop-tile-focused":""}" style="--tile-brand:${O};" data-idx="${H}" data-id="${D}" data-fullname="${p}">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
                  <div class="lv-pop-icon-wrap" style="width:32px;height:32px;border-radius:9px;margin-bottom:0;color:${O};">
                    ${ee}
                  </div>
                  <span style="font-weight:650;font-size:13.5px;color:var(--lv-lp-text,#0f172a);white-space:nowrap;">${k}</span>
                  ${k!==h?`<span style="display:none;">${h}</span>`:""}
                  <span style="font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${w}</span>
                </div>
                <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                  ${oe}
                  <span style="font-size:10px;font-weight:700;font-family:monospace;padding:1px 5px;border-radius:4px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));color:var(--lv-lp-text-sub,#64748b);">${B}</span>
                  <button type="button" class="lv-pop-pin-btn" data-pin-id="${D}" title="${Z}" style="display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;cursor:pointer;color:${L?"var(--lv-lp-accent,#2563eb)":"var(--lv-lp-text-sub,#64748b)"};opacity:${L?"1":"0.35"};padding:3px;border-radius:4px;">${$}</button>
                </div>
              </div>
            `}),de+="</div>"):(de=`<div class="lv-pop-grid" style="display:grid;grid-template-columns:${n.length>=3?"repeat(3, minmax(0, 1fr))":"repeat(2, minmax(0, 1fr))"};gap:8px;padding:8px 14px 10px;flex:1 1 auto;min-height:0;overflow-y:auto;">`,X&&(de+=X),n.forEach((H,B)=>{let L=B+1,C=H.state==="pinned",Z=B===l,G=f[0]===H.id&&n.length>1,h=C?"已置顶在顶栏 (点击收敛回罗盘)":"置顶到顶栏独立显示",p=H.badgeType?`lv-badge-${H.badgeType}`:"lv-badge-primary",k=H.badgeType||"primary",w=A(H.name),T=A(H.fullName||H.name),D=H.fullName&&!H.fullName.includes("<")&&!H.name.startsWith("小驴")?T:w,O=A(H.desc||H.fullName||""),oe=A(String(H.badge??"")),ee=A(H.id),se=Ge(H.id,H.color),F=H.badge?`<span class="lv-pop-badge ${A(p)}">${oe}</span>`:"",ge=H.badge?`<span class="lv-pop-status-dot ${A(k)}" title="${oe}"></span>`:"",Le=G?'<span style="font-size:9px;font-weight:700;padding:0.5px 4.5px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);line-height:1.4;">最近</span>':"",Be=yo(H,19);de+=`
              <div class="lv-pop-tile ${Z?"lv-pop-tile-focused":""}" style="--tile-brand:${se};" data-idx="${B}" data-id="${ee}" data-fullname="${T}">
                <span class="lv-pop-key" style="position:absolute;top:6px;left:6px;font-size:9.5px;font-weight:700;font-family:monospace;padding:0 4.5px;border-radius:5px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));color:var(--lv-lp-text-sub,#64748b);line-height:1.55;">${L}</span>
                <button type="button" class="lv-pop-pin-btn" data-pin-id="${ee}" title="${h}" style="position:absolute;top:5px;right:5px;display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;cursor:pointer;color:${C?"var(--lv-lp-accent,#2563eb)":"var(--lv-lp-text-sub,#64748b)"};opacity:${C?"1":"0.28"};padding:3px;border-radius:4px;">${$}</button>
                <div class="lv-pop-icon-wrap" style="color:${se};">
                  ${Be}
                  ${ge}
                </div>
                <div style="display:flex;align-items:center;justify-content:center;gap:4px;width:100%;min-width:0;">
                  <span class="lv-pop-title" style="font-weight:650;font-size:13.5px;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${D}</span>
                  ${D!==w?`<span style="display:none;">${w}</span>`:""}
                  ${Le}
                </div>
                <span class="lv-pop-desc" style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);margin-top:2.5px;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${O}</span>
                ${F}
              </div>
            `}),de+="</div>");let be='<div class="lv-pop-omni-results" style="display:none;flex-direction:column;gap:6px;padding:10px 14px;max-height:310px;overflow-y:auto;"></div>',xe=n[l]||n[0],we=`
      <div class="lv-pop-actions-drawer">
        ${Mo(xe,a)}
      </div>
    `,P=0;try{P=mt.getTodayRecords().length}catch{}let U=`
      <div class="lv-pop-footer" style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:7px 12px;border-top:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));background:var(--lv-lp-card-bg,#ffffff);flex-shrink:0;font-size:11px;color:var(--lv-lp-text-sub,#64748b);">
        <div style="display:flex;align-items:center;gap:4px;white-space:nowrap;flex-shrink:0;" title="${n.length} 插件协同 · 今日活动 ${P} 项 · P 键置顶">
          <span class="lv-pop-pulse-dot"></span>
          <span>${n.length}协同 · 活动<strong style="color:var(--lv-lp-text,#0f172a);">${P}</strong>项</span>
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
          <span>QQ 群 <strong style="color:var(--lv-lp-text,#0f172a);font-family:var(--lv-font-mono,monospace);font-weight:700;">${Fe}</strong></span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <button type="button" class="lv-pop-sub-btn lv-pop-sponsor-btn" style="background:rgba(234, 179, 8, 0.12);color:#b45309;border:1px solid rgba(234, 179, 8, 0.35);border-radius:999px;padding:2px 10px;font-size:11px;font-weight:600;display:inline-flex;align-items:center;gap:3px;cursor:pointer;transition:transform 0.12s ease, background 0.15s ease;" title="为小驴投喂 Token 算力，支持生态持续进化">
            <span>⚡ 投喂 Token</span>
          </button>
          <button type="button" class="lv-pop-sub-btn lv-pop-join-qq-btn" style="background:var(--lv-lp-accent,#2563eb);color:#ffffff;border:none;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:600;display:inline-flex;align-items:center;gap:4px;cursor:pointer;transition:transform 0.12s ease, background 0.15s ease;" title="点击一键唤起 QQ 客户端申请加群，并自动复制群号 ${Fe} 到剪贴板">
            <span>🚀 一键加群</span>
          </button>
        </div>
      </div>
    `,te=r?g:c?E:ne+z+ae+be+de+we;return v+te+U}function Co(n,e,t=!1,o=!1,l="all"){if(typeof y>"u")return;let r=()=>Ao(n,e,t,o,l);try{r()}catch(c){console.error("[LvLaunchpad] 弹射坞打开异常，尝试自愈重试:",c),ve(!0);try{r()}catch(i){console.error("[LvLaunchpad] 弹射坞自愈重试仍失败:",i);try{N.capsule({source:"罗盘",message:"罗盘弹射坞打开异常，请按 Ctrl+Shift+I 查看控制台 [LvLaunchpad] 日志",duration:4e3,level:"error",archive:!1})}catch{}}}}function Ao(n,e,t=!1,o=!1,l="all"){if(typeof y>"u")return;ve(!0),go();let r=n||y.getElementById(ea),c=Se().getItems(),i=c.filter(d=>d.state!=="hidden");if(i.length===0&&c.length===0)return;Ot(!0),Zn();let a=y.createElement("div");a.id=Qn,a.className="lv-desktop-launchpad-popover b3-typography",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","false"),a.setAttribute("aria-label","小驴罗盘全家桶弹射坞"),"tabIndex"in a&&(a.tabIndex=-1);let f=Ke(),s=()=>{if(f.lvPopoverPressDepth>0&&f.lvPopoverPressDepth--,f.lvPopoverPressDepth===0&&f.lvPopoverDeferredSwap){let d=f.lvPopoverDeferredSwap;f.lvPopoverDeferredSwap=null;try{d()}catch{}}};a.addEventListener("pointerdown",()=>{f.lvPopoverPressDepth++;let d=!1,H=()=>{if(d)return;d=!0,typeof u<"u"&&typeof u.removeEventListener=="function"&&(u.removeEventListener("pointerup",H,!0),u.removeEventListener("pointercancel",H,!0)),a.removeEventListener("pointerup",H,!0),a.removeEventListener("pointercancel",H,!0);let L=f.lvPopoverPressCleanups.indexOf(B);L>=0&&f.lvPopoverPressCleanups.splice(L,1),s()},B=()=>{d=!0,typeof u<"u"&&typeof u.removeEventListener=="function"&&(u.removeEventListener("pointerup",H,!0),u.removeEventListener("pointercancel",H,!0)),a.removeEventListener("pointerup",H,!0),a.removeEventListener("pointercancel",H,!0)};f.lvPopoverPressCleanups.push(B),a.addEventListener("pointerup",H,{once:!0,capture:!0}),a.addEventListener("pointercancel",H,{once:!0,capture:!0}),typeof u<"u"&&typeof u.addEventListener=="function"&&(u.addEventListener("pointerup",H,{once:!0,capture:!0}),u.addEventListener("pointercancel",H,{once:!0,capture:!0}))},!0);let x=i.length>=3?520:440,b=()=>{if(!(!a||!a.style))try{let d=typeof u<"u"&&typeof u.innerWidth=="number"&&u.innerWidth>0?u.innerWidth:1200,H=typeof u<"u"&&typeof u.innerHeight=="number"&&u.innerHeight>0?u.innerHeight:800,B=Math.min(x,Math.max(280,d-24));if(a.style.width=`${B}px`,a.style.position="fixed",r&&typeof r.getBoundingClientRect=="function"){let L=r.getBoundingClientRect();if(L&&typeof L.bottom=="number"&&L.bottom>0){a.style.top=`${Math.round(L.bottom+6)}px`;let C=Math.max(12,d-B-12),Z=Math.round(d-(L.right||0)-8),G=Math.max(12,Math.min(Z,C));a.style.right=`${G}px`;let h=Math.max(180,Math.min(H-L.bottom-16,H-24));a.style.maxHeight=`${h}px`}else a.style.top="42px",a.style.right="16px",a.style.maxHeight=`${Math.max(180,H-58)}px`}else a.style.top="42px",a.style.right="16px",a.style.maxHeight=`${Math.max(180,H-58)}px`;try{let L=typeof u<"u"&&u.siyuan?.zIndex;a.style.zIndex=String(typeof L=="number"?Math.max(300,L+20):300)}catch{a.style.zIndex="300"}}catch{}};b(),a.style&&(a.style.display="flex",a.style.flexDirection="column",a.style.borderRadius="18px",a.style.overflow="hidden");let m=oa(),M=ra(),I=t,$=o,_=l,S=Math.max(0,Math.min(e??0,Math.max(0,i.length-1))),v=!1,g=[],E=0,z=0,Y=null,J=!1,re=null,Q=[];i.forEach(d=>{if(typeof d.badgeProvider=="function")try{let H=d.badgeProvider();H instanceof Promise?Q.push({item:d,promise:H}):H&&typeof H=="string"?d.badge=H:d.badge=void 0}catch{}});let j=i.length>0&&i.every(d=>d.state==="pinned"),ne=(d="✓ 已保存")=>{if(typeof a.querySelector!="function")return;let H=a.querySelector(".lv-pop-save-toast");if(H){if(H.textContent=d,H.classList?.add?.("visible"),re!==null)try{Ce(re)}catch{}re=Number((typeof u<"u"?u.setTimeout:Ee)(()=>{re=null;try{H.classList?.remove?.("visible")}catch{}},1600))}},R=()=>{if(!I||typeof a.querySelector!="function")return;let d=a.querySelector(".lv-pop-notebook-select");if(!d)return;let H=d.getAttribute("data-selected-nb")||"";pt().then(B=>{if(!d.isConnected||!B.length)return;let L='<option value="">✨ 自动识别默认日记本</option>'+B.map(C=>`<option value="${A(C.id)}" ${C.id===H?"selected":""}>📔 ${A(C.name)}</option>`).join("");d.innerHTML=L}).catch(()=>{})},ae=()=>{let d=typeof u<"u"&&u.loadAiRouterConfig||null,H=typeof u<"u"&&u.saveAiRouterConfig||null,B=typeof u<"u"&&u.saveTier2SecretToHost||null;if(typeof d=="function"&&typeof H=="function"){let L=d(),C=a.querySelector(".lv-ai-pref-provider-select")?.value||"auto",Z=a.querySelector(".lv-ai-custom-url-input")?.value.trim()||void 0,G=a.querySelector(".lv-ai-custom-key-input"),h=G?.value.trim()||"",p=a.querySelector(".lv-ai-custom-model-input")?.value.trim()||void 0,k=a.querySelector(".lv-ai-ollama-url-input")?.value.trim()||void 0,w=!!a.querySelector(".lv-ai-public-free-toggle")?.checked;h&&(typeof B=="function"?Promise.resolve(B(h)):Un(h)).then(O=>{if(O?.ok){try{if(typeof $e<"u"){let ee=$e.getItem("lv_ai_router_config_v1");if(ee){let se=JSON.parse(ee);se?.userCustom&&"apiKey"in se.userCustom&&(delete se.userCustom.apiKey,se.userCustom.hasSecret=!0,$e.setItem("lv_ai_router_config_v1",JSON.stringify(se)))}}}catch{}let oe=d();oe?.userCustom&&delete oe.userCustom.apiKey,oe.userCustom={...oe.userCustom||{},hasSecret:!0,secretSlot:"lv_ai_secret_tier2_apikey"},H(oe),G&&(G.value="",G.placeholder="•••••••• (已安全存入思源密钥库，留空保持不变)",G.setAttribute("data-has-secret","true"))}}).catch(()=>{});let T=!!(typeof u<"u"&&u.hasTier2SecretConfigured?.());L.preferredProvider=C==="auto"?void 0:C,L.userCustom={...L.userCustom||{},baseUrl:Z,model:p,hasSecret:T,secretSlot:"lv_ai_secret_tier2_apikey"},delete L.userCustom.apiKey,L.ollama={...L.ollama||{},baseUrl:k||"http://127.0.0.1:11434"},L.publicFree={...L.publicFree||{},enabled:w},H(L),ne("✓ AI 调度配置已更新")}},K=()=>{if(!I||typeof a.querySelector!="function")return;let d=q.getAiHubUi?.();if(d&&typeof d.attachAiHubEventListeners=="function"){d.attachAiHubEventListeners(a,ae,ne);return}typeof q.loadAiHubUi=="function"&&q.loadAiHubUi().then(H=>{if(!H||!a.isConnected||!I)return;let B=a.querySelector(".lv-pop-ai-hub-slot");if(B){let L=typeof u<"u"&&u.loadAiRouterConfig?u.loadAiRouterConfig():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},C=L.preferredProvider||"auto";B.innerHTML=`${H.buildAiWaterfallFlowchartHtml(C)}
${H.buildAiTierCardsHtml(L,!0)}`}H.attachAiHubEventListeners?.(a,ae,ne)}).catch(()=>{let H=a.querySelector(".lv-pop-ai-hub-loading");H&&(H.textContent="⚠️ 暂无法加载 AI 调度中枢，请稍后重试。")})},X=()=>{if(typeof a.querySelector=="function")try{let d=a.querySelector(".lv-pop-today-ticker");if(d&&d.parentNode){let H=y.createElement("div");H.innerHTML=Io(Ut(i));let B=H.firstElementChild;B&&Xn(()=>{try{d.isConnected&&B.isConnected===!1&&d.parentNode&&d.parentNode.replaceChild(B,d)}catch{}})}}catch{}},de=()=>{if(typeof a.querySelector=="function")try{let d=a.querySelector(".lv-pop-actions-drawer");d&&(d.innerHTML=Mo(i[S],M))}catch{}},be=()=>{if(typeof a.querySelectorAll=="function")try{a.querySelectorAll(".lv-pop-tile").forEach((H,B)=>{if(B===S){if(H.classList&&typeof H.classList.add=="function"&&H.classList.add("lv-pop-tile-focused"),typeof H.scrollIntoView=="function")try{H.scrollIntoView({block:"nearest"})}catch{}}else H.classList&&typeof H.classList.remove=="function"&&H.classList.remove("lv-pop-tile-focused")}),de()}catch{}},xe=()=>{let d=typeof a.querySelector=="function"?a.querySelector(".lv-pop-actions-drawer"):null;d?.addEventListener("mouseenter",()=>{J=!0}),d?.addEventListener("mouseleave",()=>{J=!1})},we=()=>{if(typeof a.querySelector!="function")return;let d=a.querySelector(".lv-pop-search-input"),H=a.querySelector(".lv-pop-search-clear"),B=a.querySelector(".lv-pop-search-bar .lv-pop-kbd"),L=a.querySelector(".lv-pop-search-history"),C=a.querySelector(".lv-pop-omni-results"),Z=a.querySelector(".lv-pop-grid, .lv-pop-list");if(!d||!C)return;let G=()=>{if(!L)return;let h=dn();if(!h.length||d.value.trim()){L.classList?.remove?.("visible"),L.innerHTML="";return}L.innerHTML='<span class="lv-pop-strip-label">最近:</span>'+h.slice(0,5).map(p=>`<button type="button" class="lv-pop-strip-chip lv-pop-hist-chip" data-kw="${A(p)}">${A(p)}</button>`).join(""),L.classList?.add?.("visible")};d.addEventListener("focus",()=>{d.value.trim()||G()}),d.addEventListener("blur",()=>{(typeof u<"u"?u.setTimeout:Ee)(()=>{try{L?.classList?.remove?.("visible")}catch{}},160)}),H?.addEventListener("click",h=>{h.stopPropagation(),d.value="",d.dispatchEvent(new Ae("input")),d.focus()}),L?.addEventListener("click",h=>{let p=h.target?.closest(".lv-pop-hist-chip");if(!p)return;h.stopPropagation();let k=p.getAttribute("data-kw")||"";k&&(d.value=k,d.dispatchEvent(new Ae("input")),d.focus())}),d.addEventListener("input",()=>{let h=d.value.trim().toLowerCase(),p=++z;if(Y!==null){try{Ce(Y)}catch{}Y=null}if(H&&H.classList?.toggle?.("visible",!!h),B&&(B.textContent=h?"↵":"/"),!h){v=!1,g=[],C.style.display="none",Z&&(Z.style.display=m==="list"?"flex":"grid"),de(),y.activeElement===d&&G();return}L?.classList?.remove?.("visible"),v=!0,Z&&(Z.style.display="none"),C.style.display="flex";let k=i.filter(D=>D.name.toLowerCase().includes(h)||D.fullName&&D.fullName.toLowerCase().includes(h)||D.desc&&D.desc.toLowerCase().includes(h)),w=[];i.forEach(D=>{(D.actions||[]).forEach(O=>{O.toLowerCase().includes(h)&&w.push({plugin:D,action:O})})});let T=(D,O)=>{if(p!==z||typeof a.isConnected=="boolean"&&!a.isConnected)return;g=[];let oe="";if(/^(查重|对账|冲突|排重|dup|dedup)/i.test(h.trim())){let F=g.length;g.push({label:"全思源文档查重与对账治理",onSelect:()=>{pn(h),ve(),ht()}}),oe+=`
                      <button type="button" class="lv-pop-hit-item ${F===E?"focused":""}" data-omni-idx="${F}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:rgba(239,68,68,0.12);color:var(--b3-theme-error,#ef4444);flex-shrink:0;">🧹 治理</span>
                          <span style="font-size:12.5px;font-weight:700;color:var(--lv-lp-accent,#2563eb);white-space:nowrap;">全思源文档查重与对账治理工作室</span>
                          <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">同名文档 · 段落去重 · 同步冲突与日记排重</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">打开 ➔</span>
                      </button>
                    `}if(k.forEach(F=>{let ge=g.length,Le=Ge(F.id,F.color);g.push({label:F.fullName||F.name,onSelect:()=>{Re(F.id),ve();try{F.onClick()}catch{}}}),oe+=`
                      <button type="button" class="lv-pop-hit-item ${ge===E?"focused":""}" data-omni-idx="${ge}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:${Le};flex-shrink:0;">插件</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);white-space:nowrap;">${A(F.fullName||F.name)}</span>
                          <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${A(F.desc||"")}</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">启动 ➔</span>
                      </button>
                    `}),w.slice(0,5).forEach(({plugin:F,action:ge})=>{let Le=g.length;g.push({label:ge,onSelect:()=>{Re(F.id),ve();try{Se().executeAction(F.id,ge)}catch{}}}),oe+=`
                      <button type="button" class="lv-pop-hit-item ${Le===E?"focused":""}" data-omni-idx="${Le}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.14);color:var(--b3-theme-success,#059669);flex-shrink:0;">⚡ ${A(F.name)}</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,var(--b3-theme-on-background,#0f172a));overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${A(ge)}</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">执行 ➔</span>
                      </button>
                    `}),D.slice(0,12).forEach(F=>{let ge=g.length;g.push({label:F.title,onSelect:()=>{pn(h),ve(),Eo(F)}}),oe+=`
                      <button type="button" class="lv-pop-hit-item ${ge===E?"focused":""}" data-omni-idx="${ge}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;overflow:hidden;">
                          <span style="font-size:10px;font-weight:600;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">${A(F.source||F.badge||"小驴")}</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${A(F.title)}</span>
                          ${F.snippet?`<span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${A(F.snippet)}</span>`:""}
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">直达 ➔</span>
                      </button>
                    `}),E>=g.length&&(E=Math.max(0,g.length-1)),!O.done)oe+=`<div style="text-align:center;padding:6px 12px;font-size:11px;color:var(--lv-lp-text-sub,#64748b);">🔍 正在流式检索全生态知识库 (${O.pending} 项进行中)…</div>`;else if(g.length===0){let F=d.value.trim();oe=`
                      <div style="text-align:center;padding:22px 16px 12px;font-size:12px;color:var(--lv-lp-text-sub,#64748b);">
                        未在小驴全家桶中穿透检索到与 “<strong style="color:var(--lv-lp-text,#0f172a);">${A(F)}</strong>” 相关的条目
                      </div>
                      <div class="lv-pop-empty-actions" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:0 14px 18px;">
                        <button type="button" class="lv-pop-sub-btn lv-omni-empty-note-btn" data-search-kw="${A(F)}" style="padding:5px 12px;font-size:11.5px;font-weight:600;">⚡ 以此内容一键记事</button>
                        <button type="button" class="lv-pop-sub-btn lv-omni-empty-task-btn" data-search-kw="${A(F)}" style="padding:5px 12px;font-size:11.5px;font-weight:600;">✅ 以此标题新建待办</button>
                      </div>
                    `}C.innerHTML=oe;let se=a.querySelector(".lv-pop-actions-title");se&&(se.textContent=O.done?`🔍 全生态万物穿透检索 · 命中 ${g.length} 条 (↑↓ 选择 · ↵ 直达)`:`🔍 正在流式检索… 已命中 ${g.length} 条`)};E=0,T([],{done:!1,pending:1,total:1}),Y=Number((typeof u<"u"?u.setTimeout:Ee)(()=>{Y=null,p===z&&(typeof a.isConnected=="boolean"&&!a.isConnected||vo.searchStream(h,(D,O)=>{T(D,O)}).catch(()=>{}))},85))})},P=d=>{let H=[];if(d?.preserveScroll&&typeof a.querySelector=="function")for(let B of[".lv-pop-grid",".lv-pop-list",".lv-pop-pref-drawer",".lv-pop-inbox-drawer"]){let L=a.querySelector(B);L&&L.scrollTop>0&&H.push({sel:B,top:L.scrollTop})}if(d?.refreshItems){let B=new Map(i.map(L=>[L.id,L.badge]));c=Se().getItems(),i=c.filter(L=>L.state!=="hidden"),i.forEach(L=>{let C=B.get(L.id);C&&!L.badge&&(L.badge=C)}),j=i.length>0&&i.every(L=>L.state==="pinned"),S=Math.max(0,Math.min(S,Math.max(0,i.length-1)))}if(v=!1,g=[],J=!1,a.classList?.add?.("lv-popover-settled"),Xn(()=>{a.innerHTML=qn(i,j,{view:m,focusedIndex:S,showPrefDrawer:I,showInboxDrawer:$,inboxFilter:_,actionLimit:M,allItems:c})}),be(),we(),xe(),R(),K(),H.length&&typeof a.querySelector=="function")for(let{sel:B,top:L}of H){let C=a.querySelector(B);C&&(C.scrollTop=L)}};if(a.innerHTML=qn(i,j,{view:m,focusedIndex:S,showPrefDrawer:I,showInboxDrawer:$,inboxFilter:_,actionLimit:M,allItems:c}),be(),we(),xe(),R(),K(),Q.forEach(({item:d,promise:H})=>{H.then(B=>{if(B&&typeof B=="string"){if(d.badge=B,typeof a.querySelector=="function"){let L=a.querySelector(`[data-id="${d.id}"]`);if(L){let C=L.querySelector(".lv-pop-badge");C||(C=y.createElement("span"),C.className=`lv-pop-badge ${d.badgeType?`lv-badge-${d.badgeType}`:"lv-badge-primary"}`,L.appendChild(C)),C.textContent=B}X()}Ne()}else!B&&d.badge&&(d.badge=void 0,typeof a.querySelector=="function"&&(a.querySelector(`[data-id="${d.id}"]`)?.querySelector(".lv-pop-badge")?.remove(),X()),Ne())}).catch(()=>{})}),typeof a.addEventListener=="function"){a.addEventListener("change",L=>{let C=L.target;if(!C||typeof C.closest!="function")return;let Z=C.closest(".lv-pop-state-select");if(Z){let ee=Z.getAttribute("data-state-id"),se=Z.value;ee&&(se==="pinned"||se==="docked"||se==="hidden")&&(Se().setPluginState(ee,se),Xe(),P({preserveScroll:!0,refreshItems:!0}),ne("✓ 图标状态已更新"));return}let G=C.closest(".lv-pop-rule-toggle");if(G){let ee=G.getAttribute("data-rule-id");ee&&(Wt.toggleRule(ee,!!G.checked),ne(G.checked?"✓ 规则已启用":"✓ 规则已停用"));return}let h=C.closest(".lv-pop-mobile-mode-select");if(h){let ee=h.value;(ee==="both"||ee==="ball"||ee==="topbar"||ee==="none")&&(cn(ee),ne("✓ 入口形态已保存"));return}let p=C.closest(".lv-pop-lifelog-cats-input");if(p){let ee=p.value.split(/[,，]/).map(se=>se.trim()).filter(Boolean);ee.length>0&&(Te({lifeLogCategories:ee}),ne("✓ 分类已保存"));return}let k=C.closest(".lv-pop-notebook-select");if(k){let ee=k.value.trim();Te({lifeLogNotebookId:ee||void 0,diaryNotebookId:ee||void 0,quickNoteNotebookId:ee||void 0}),ee&&pt().then(se=>{let F=se.find(Le=>Le.id===ee),ge=k.selectedOptions?.[0];F&&ge&&(ge.textContent=`📔 ${F.name}`)}).catch(()=>{}),ne("✓ 日记本已保存");return}let w=C.closest(".lv-ai-pref-provider-select"),T=C.closest(".lv-ai-custom-url-input"),D=C.closest(".lv-ai-custom-key-input"),O=C.closest(".lv-ai-custom-model-input"),oe=C.closest(".lv-ai-ollama-url-input");if(w||T||D||O||oe){ae();return}}),a.addEventListener("click",L=>{let C=L.target;if(!C||typeof C.closest!="function")return;if(C.closest(".lv-pop-restore-hidden-btn")){L.stopPropagation(),Yn(),P({preserveScroll:!1,refreshItems:!0}),ne("✓ 已恢复显示全部隐藏插件");return}let G=C.closest(".lv-pop-order-up-btn");if(G){L.stopPropagation();let W=G.getAttribute("data-order-id");W&&Se().movePluginOrder?.(W,"up")&&(P({preserveScroll:!0,refreshItems:!0}),ne("✓ 磁贴已上移"));return}let h=C.closest(".lv-pop-order-down-btn");if(h){L.stopPropagation();let W=h.getAttribute("data-order-id");W&&Se().movePluginOrder?.(W,"down")&&(P({preserveScroll:!0,refreshItems:!0}),ne("✓ 磁贴已下移"));return}if(C.closest(".lv-pop-reset-order-btn")){L.stopPropagation(),Se().resetPluginOrder?.(),P({preserveScroll:!0,refreshItems:!0}),ne("✓ 已恢复默认顺序");return}if(C.closest(".lv-test-ai-btn")){L.stopPropagation();let W=a.querySelector(".lv-ai-test-badge");W&&(W.textContent="⏳ 测速中...",W.style.color="var(--lv-lp-accent,#2563eb)");let ce=u.getSharedAiRouter?u.getSharedAiRouter():null;if(!ce){W&&(W.textContent="未检测到调度中枢",W.style.color="#ef4444");return}ce.chat({messages:[{role:"user",content:"ping"}],taskType:"chat",timeoutMs:6e3}).then(ue=>{if(W)if(ue.ok){let nt=ue.provider==="siyuan"?"思源智能体":ue.provider==="user_custom"?"自定义Key":ue.provider==="ollama"?"本地Ollama":ue.provider==="public_free"?"免费公用池":"离线规则";W.textContent=`✓ ${nt} (${ue.latencyMs}ms)`,W.style.color="#10b981"}else W.textContent=`✗ 测试失败: ${ue.error||"超时"}`,W.style.color="#ef4444"}).catch(ue=>{W&&(W.textContent=`✗ 异常: ${ue?.message||String(ue)}`,W.style.color="#ef4444")});return}if(C.closest(".lv-quick-note-btn")){L.stopPropagation(),Qe();return}if(C.closest(".lv-quick-lifelog-btn")){L.stopPropagation(),At();return}let D=C.closest(".lv-quick-clip-btn");if(D){L.stopPropagation(),D.setAttribute("data-busy","true"),nn().finally(()=>{try{D.removeAttribute("data-busy")}catch{}});return}let O=C.closest(".lv-quick-diary-bottom-btn");if(O){L.stopPropagation(),O.setAttribute("data-busy","true"),Ze().finally(()=>{try{O.removeAttribute("data-busy")}catch{}});return}if(C.closest(".lv-quick-task-mgr-btn")){L.stopPropagation(),Jt();return}let ee=C.closest(".lv-quick-new-task-btn");if(ee){L.stopPropagation(),ee.setAttribute("data-busy","true"),en().finally(()=>{try{ee.removeAttribute("data-busy")}catch{}});return}let se=C.closest(".lv-quick-random-walk-btn");if(se){L.stopPropagation(),se.setAttribute("data-busy","true"),Ct().finally(()=>{try{se.removeAttribute("data-busy")}catch{}});return}let F=C.closest(".lv-quick-reload-btn");if(F){L.stopPropagation(),F.setAttribute("data-busy","true"),Mn().finally(()=>{try{F.removeAttribute("data-busy")}catch{}});return}let ge=C.closest(".lv-inbox-filter-btn");if(ge){L.stopPropagation();let W=ge.getAttribute("data-inbox-filter");(W==="all"||W==="unread"||W==="alert"||W==="siyuan")&&(_=W,P({preserveScroll:!0}));return}let Le=C.closest(".lv-pop-view-tab[data-view]");if(Le){L.stopPropagation();let W=Le.getAttribute("data-view")==="list"?"list":"grid";W!==m&&(m=W,aa(W),P());return}if(C.closest(".lv-pop-focus-btn")){if(L.stopPropagation(),at())sn(),N.capsule({source:"罗盘",message:"已退出全局专注模式",duration:2e3,archive:!1});else{let W=new V,ce=new V(W);ce.setHours(23,0,0,0),ce.getTime()<=W.getTime()&&ce.setTime(W.getTime()+2*36e5),ln(ce.getTime()),N.capsule({source:"罗盘",message:`已开启专注模式至 ${ce.toTimeString().slice(0,5)}`,duration:2500,archive:!1})}Ne(),P({preserveScroll:!0});return}if(C.closest(".lv-pop-inbox-btn")){L.stopPropagation(),$=!$,$&&(I=!1),P();return}if(C.closest(".lv-inbox-mark-all-btn")){L.stopPropagation(),N.markAllRead(),Ne(),P({preserveScroll:!0}),N.capsule({source:"通知中心",message:"✓ 已全部标为已读",duration:1600,archive:!1});return}if(C.closest(".lv-inbox-clear-btn")){L.stopPropagation(),N.clearHistory(),Ne(),P(),N.capsule({source:"通知中心",message:"✓ 已清空通知历史",duration:1600,archive:!1});return}let le=C.closest(".lv-inbox-diag-btn");if(le){L.stopPropagation();let W=le.textContent||"🩺 诊断";le.textContent="…收集",(async()=>{try{let ce=await Bt.buildDiagnosticReport(),ue=await Et(ce);le.textContent=ue?"✓ 已复制":"✗ 复制失败",N.capsule({source:"通知中心",message:ue?`🩺 诊断报告已复制，请发 QQ 群 ${Fe} 或邮箱 ${zt}`:`🩺 报告复制失败，请截图发 QQ 群 ${Fe}`,duration:3e3,archive:!1})}catch(ce){le.textContent="✗ 复制失败",N.capsule({source:"通知中心",message:`🩺 诊断报告生成失败：${ce instanceof Error?ce.message:"未知错误"}（可截图反馈至 QQ 群 ${Fe}）`,duration:3e3,archive:!1})}finally{Ee(()=>{try{le.textContent=W}catch{}},1800)}})();return}let He=C.closest(".lv-inbox-copy-btn");if(He){L.stopPropagation();let W=He.getAttribute("data-inbox-id"),ce=N.getHistory().find(ue=>ue.id===W);if(ce){let ue=`${ce.source?`[${ce.source}] `:""}${ce.title?`${ce.title}: `:""}${ce.message||""}`.trim();Et(ue).then(nt=>{nt&&(He.textContent="✓ 已复制",Ee(()=>{try{He.textContent="复制"}catch{}},1200))})}return}let me=C.closest(".lv-inbox-action-btn");if(me){L.stopPropagation();let W=me.getAttribute("data-inbox-id");W&&N.markRead(W);let ce=N.getHistory().find(ue=>ue.id===W);if(ce&&ce.action?.onClick){ve();try{ce.action.onClick()}catch(ue){console.warn("[LvNotify] 通知行动执行失败:",ue)}}return}let he=C.closest(".lv-inbox-item.unread");if(he){L.stopPropagation();let W=he.getAttribute("data-inbox-id");W&&(N.markRead(W),Ne(),P({preserveScroll:!0}));return}if(C.closest(".lv-pop-pref-btn")){L.stopPropagation(),ve(),zn();return}let Nt=C.closest(".lv-pop-unmute-btn");if(Nt){L.stopPropagation();let W=Nt.getAttribute("data-unmute-cat");W&&(N.clearCategoryMute(W),N.capsule({source:"免打扰",message:`已恢复「${W}」的正常通知提醒`,duration:2e3,archive:!1}),P({preserveScroll:!0}),ne("✓ 已解除静音"));return}if(C.closest(".lv-pop-actions-limit-btn")){L.stopPropagation(),M=M==="all"?3:"all",la(M),de();return}let Rn=C.closest(".lv-pop-action-row");if(Rn){L.stopPropagation();let W=Rn.getAttribute("data-action-plugin"),ce=Rn.getAttribute("data-action-name");if(W&&ce){Re(W),ve();try{Se().executeAction(W,ce)}catch(ue){Ye("二级行动失败",ue)}}return}let Fo=C.closest(".lv-omni-empty-note-btn");if(Fo){L.stopPropagation();let W=Fo.getAttribute("data-search-kw")||"";ve(),Qe(W);return}let Ko=C.closest(".lv-omni-empty-task-btn");if(Ko){L.stopPropagation();let W=Ko.getAttribute("data-search-kw")||"";ve(),Qe("- [ ] "+W);return}let Wo=C.closest(".lv-pop-hit-item");if(Wo){L.stopPropagation();let W=parseInt(Wo.getAttribute("data-omni-idx")||"0",10),ce=g[W];ce&&ce.onSelect();return}let Uo=C.closest(".lv-pop-strip-chip:not(.lv-pop-hist-chip), .lv-pop-today-card, .lv-pop-ticker-pill");if(Uo){L.stopPropagation();let W=Uo.getAttribute("data-recent-id"),ce=i.find(ue=>ue.id===W);if(ce){Re(ce.id),ve();try{ce.onClick()}catch(ue){Ye("快捷启动失败",ue)}}return}let jn=C.closest(".lv-pop-diary-btn");if(jn){L.stopPropagation(),jn.setAttribute("data-busy","true"),xn().finally(()=>{try{jn.removeAttribute("data-busy")}catch{}ve()});return}let Fn=C.closest(".lv-pop-backup-btn");if(Fn){L.stopPropagation(),Fn.setAttribute("data-busy","true"),N.capsule({source:"罗盘",message:"💾 正在打包小驴全家桶联合备份…",duration:2200,archive:!1}),(async()=>{try{await Pt.openExportDialog()}catch{N.card({source:"罗盘",level:"error",message:"无法打开联合备份确认界面",duration:5e3})}finally{try{Fn.removeAttribute("data-busy")}catch{}ve()}})();return}if(C.closest(".lv-pop-restore-btn")){L.stopPropagation(),Pt.openRestoreDialog();return}if(C.closest(".lv-pop-store-btn")){L.stopPropagation(),ve(),Pe.openStoreDialog();return}if(C.closest(".lv-pop-dedup-btn")){L.stopPropagation(),ht();return}if(C.closest(".lv-pop-sponsor-btn")){L.stopPropagation(),ve(),_n();return}if(C.closest(".lv-pop-join-qq-btn")){L.stopPropagation(),Bn();return}if(C.closest(".lv-pop-toggle-all-btn")){L.stopPropagation();let W=j?"docked":"pinned";for(let ue of i)Se().setPluginState(ue.id,W);Xe(),P({preserveScroll:!0,refreshItems:!0});let ce=Math.max(0,(c?.length||0)-i.length);N.capsule({source:"罗盘",message:W==="pinned"?ce>0?`📌 已将可见插件平铺至顶栏（${ce} 个隐藏插件保持隐藏）`:"📌 已将全部插件平铺至顶栏":"🧭 已将插件收敛回小驴罗盘",duration:1800,archive:!1});return}let Vo=C.closest(".lv-pop-pin-btn");if(Vo){L.stopPropagation();let W=Vo.getAttribute("data-pin-id");if(W){let ue=(Vn()[W]||"docked")==="pinned"?"docked":"pinned";Se().setPluginState(W,ue),Xe(),P({preserveScroll:!0,refreshItems:!0});let nt=i.find(tr=>tr.id===W);N.capsule({source:"罗盘",message:ue==="pinned"?`📌 已置顶「${nt?.name||W}」到顶栏`:`📥 已将「${nt?.name||W}」收敛至罗盘`,duration:1600,archive:!1})}return}if(C.closest(".lv-pop-close-btn")){L.stopPropagation(),ve();return}let Yo=C.closest(".lv-pop-tile");if(Yo){let W=Yo.getAttribute("data-idx");if(W!==null){let ce=parseInt(W,10),ue=i[ce];if(ue){Re(ue.id),ve();try{ue.onClick()}catch(nt){Ye("启动失败",nt)}}}}});let d=null,H=-1,B=()=>{if(d!==null){try{Ce(d)}catch{}d=null}H=-1};a.addEventListener("mousemove",L=>{if(J){B();return}let C=L.target;if(!C||typeof C.closest!="function")return;if(C.closest(".lv-pop-actions-drawer")){B();return}let Z=C.closest(".lv-pop-tile");if(Z){let G=Z.getAttribute("data-idx");if(G!==null){let h=parseInt(G,10);if(h>=0&&h<i.length&&h!==S){if(H===h&&d!==null)return;B(),H=h;let p=typeof u<"u"&&typeof u.setTimeout=="function"?u.setTimeout.bind(u):Ee;d=Number(p(()=>{d=null,!J&&a.isConnected&&h!==S&&(S=h,be())},80))}else h===S&&B()}}else B()}),a.addEventListener("mouseleave",B),a.addEventListener("contextmenu",L=>{let Z=L.target?.closest?.(".lv-pop-tile");if(Z){L.preventDefault(),L.stopPropagation();let G=Z.getAttribute("data-idx");G!==null&&(S=parseInt(G,10),be(),J=!0)}})}let U=Ke();U.desktopPopoverKeyDownHandler=d=>{if(!d||typeof d.key!="string"||d.isComposing||d.keyCode===229)return;if(d.key==="Escape"){let h=De?.top?.();if(d.defaultPrevented||h&&h.id!=="lv-desktop-launchpad-popover")return;try{d.preventDefault(),d.stopPropagation()}catch{}if(v&&typeof a.querySelector=="function"){let p=a.querySelector(".lv-pop-search-input");if(p&&p.value){p.value="",p.dispatchEvent(new Ae("input"));return}}if(I||$){I=!1,$=!1,P();return}ve();return}if(d.key==="Tab"){let h=Array.from(a.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')).filter(w=>w.offsetParent!==null||w===y.activeElement);if(h.length===0)return;try{d.preventDefault(),d.stopPropagation()}catch{}let p=h.indexOf(y.activeElement),k;p===-1?k=0:k=(p+(d.shiftKey?-1:1)+h.length)%h.length,h[k]?.focus();return}if(v){if(d.key==="ArrowDown"){try{d.preventDefault(),d.stopPropagation()}catch{}g.length>0&&(E=(E+1)%g.length,typeof a.querySelectorAll=="function"&&a.querySelectorAll(".lv-pop-hit-item").forEach((h,p)=>{let k=p===E;if(h.classList.toggle("focused",k),k)try{h.scrollIntoView?.({block:"nearest"})}catch{}}));return}if(d.key==="ArrowUp"){try{d.preventDefault(),d.stopPropagation()}catch{}g.length>0&&(E=(E-1+g.length)%g.length,typeof a.querySelectorAll=="function"&&a.querySelectorAll(".lv-pop-hit-item").forEach((h,p)=>{let k=p===E;if(h.classList.toggle("focused",k),k)try{h.scrollIntoView?.({block:"nearest"})}catch{}}));return}if(d.key==="Enter"){try{d.preventDefault(),d.stopPropagation()}catch{}let h=g[E];h&&h.onSelect();return}return}let H=typeof y<"u"?y.activeElement:null,B=H?.tagName?.toUpperCase(),L=!!(H&&(B==="INPUT"||B==="TEXTAREA"||B==="SELECT"||H.isContentEditable)),C=!!(H?.classList?.contains?.("lv-pop-search-input")&&H.value);if(!L&&d.key==="/"&&!I&&!$&&typeof a.querySelector=="function"){let h=a.querySelector(".lv-pop-search-input");if(h){try{d.preventDefault(),d.stopPropagation()}catch{}h.focus();return}}if(I||$)return;let Z=m==="list"?1:i.length>=3?3:2;if(d.key==="ArrowDown"){try{d.preventDefault(),d.stopPropagation()}catch{}J=!1,S+Z<i.length?S+=Z:S+1<i.length&&(S+=1),be();return}if(d.key==="ArrowUp"){try{d.preventDefault(),d.stopPropagation()}catch{}J=!1,S-Z>=0?S-=Z:S-1>=0&&(S-=1),be();return}if(d.key==="ArrowRight"&&!C){try{d.preventDefault(),d.stopPropagation()}catch{}J=!1,i.length>0&&(S=(S+1)%i.length),be();return}if(d.key==="ArrowLeft"&&!C){try{d.preventDefault(),d.stopPropagation()}catch{}J=!1,i.length>0&&(S=(S-1+i.length)%i.length),be();return}if((d.key==="Enter"||d.key===" "&&!L)&&!C){try{d.preventDefault(),d.stopPropagation()}catch{}let h=i[S];if(h){Re(h.id),ve();try{h.onClick()}catch(p){Ye("键盘启动失败",p)}}return}if(!L&&(d.key==="p"||d.key==="P")){try{d.preventDefault(),d.stopPropagation()}catch{}let h=i[S];if(h){let k=(Vn()[h.id]||"docked")==="pinned"?"docked":"pinned";Se().setPluginState(h.id,k),Xe(),P({preserveScroll:!0,refreshItems:!0})}return}if(!L){if(d.key==="n"||d.key==="N"){try{d.preventDefault(),d.stopPropagation()}catch{}Qe();return}if(d.key==="l"||d.key==="L"){try{d.preventDefault(),d.stopPropagation()}catch{}At();return}if(d.key==="v"||d.key==="V"){try{d.preventDefault(),d.stopPropagation()}catch{}nn();return}if(d.key==="b"||d.key==="B"){try{d.preventDefault(),d.stopPropagation()}catch{}Ze();return}if(d.key==="t"||d.key==="T"){try{d.preventDefault(),d.stopPropagation()}catch{}Jt();return}if(d.key==="k"||d.key==="K"){try{d.preventDefault(),d.stopPropagation()}catch{}en();return}if(d.key==="w"||d.key==="W"){try{d.preventDefault(),d.stopPropagation()}catch{}Ct();return}if(d.key==="r"||d.key==="R"){try{d.preventDefault(),d.stopPropagation()}catch{}Mn();return}if(d.key==="d"||d.key==="D"){try{d.preventDefault(),d.stopPropagation()}catch{}ht();return}}let G=parseInt(d.key,10);if(!L&&!isNaN(G)&&G>=1&&G<=i.length){try{d.preventDefault(),d.stopPropagation()}catch{}let h=i[G-1];if(h){Re(h.id),ve();try{h.onClick()}catch(p){Ye("键盘瞬发失败",p)}}return}},typeof u<"u"&&typeof u.addEventListener=="function"&&u.addEventListener("keydown",U.desktopPopoverKeyDownHandler,!0),U.desktopPopoverOutsideClickHandler=d=>{let H=d.target;!an(a,H)&&r&&(an(r,H)||ve())};try{De?.push?.({id:"lv-desktop-launchpad-popover",type:"menu",layer:"popover",dismiss:()=>{if(v&&typeof a.querySelector=="function"){let d=a.querySelector(".lv-pop-search-input");if(d&&d.value)return d.value="",d.dispatchEvent(new Ae("input")),"keep"}return I||$?(I=!1,$=!1,P(),"keep"):(ve(),!0)}})}catch{}if(U.desktopPopoverOutsideBindTimer!==null){try{typeof u<"u"?u.clearTimeout(U.desktopPopoverOutsideBindTimer):Ce(U.desktopPopoverOutsideBindTimer)}catch{}U.desktopPopoverOutsideBindTimer=null}let te=typeof u<"u"?u.setTimeout:Ee;if(U.desktopPopoverOutsideBindTimer=Number(te(()=>{U.desktopPopoverOutsideBindTimer=null,!(!U.desktopPopoverOutsideClickHandler||!na())&&typeof u<"u"&&typeof u.addEventListener=="function"&&u.addEventListener("mousedown",U.desktopPopoverOutsideClickHandler,!0)},50)),U.desktopPopoverResizeHandler=b,typeof u<"u"&&typeof u.addEventListener=="function"&&u.addEventListener("resize",U.desktopPopoverResizeHandler),y.body&&typeof y.body.appendChild=="function"){y.body.appendChild(a);try{typeof u<"u"&&u.__LV_SYNC_NOTICE_AVOIDANCE__?.()}catch{}}}function Wa(n){if(typeof y>"u")return null;let e=y.createElement("div");e.className="lv-sheet-tile",e.setAttribute("role","button"),e.setAttribute("tabindex","0"),e.setAttribute("aria-label",n.fullName||n.name),e.setAttribute("aria-expanded","false");let t=ao(n.svgIcon),o=n.color&&!n.color.startsWith("var(--lv-brand")?n.color:gn[n.id];if(o&&e.style&&typeof e.style.setProperty=="function")try{e.style.setProperty("--tile-brand",o)}catch{}if(t){let b=y.createElement("span");b.className="lv-sheet-tile-icon",o&&(b.style.color=o),b.innerHTML=`<svg aria-hidden="true" style="stroke:currentColor!important;"><use xlink:href="${t}" href="${t}"></use></svg>`,e.appendChild(b)}else if(bo[n.id]){let b=y.createElement("span");b.className="lv-sheet-tile-icon",o&&(b.style.color=o),b.innerHTML=Vt(n.id,18),e.appendChild(b)}else{let b=y.createElement("span");b.className="lv-sheet-tile-dot",o&&(b.style.background=o),e.appendChild(b)}let l=y.createElement("span");l.className="lv-sheet-tile-name",l.textContent=n.fullName||n.name,e.appendChild(l);let r=y.createElement("span");if(r.className="lv-sheet-tile-desc",r.textContent=n.desc||"",e.appendChild(r),n.badge){let b=y.createElement("span");b.className="lv-sheet-tile-badge",n.badgeType==="success"?b.classList.add("lv-sheet-tile-badge--success"):(n.badgeType==="warn"||n.badgeType==="error")&&b.classList.add("lv-sheet-tile-badge--warn"),b.textContent=n.badge,e.appendChild(b)}let c=!1,i,a=()=>{i!==void 0&&(u.clearTimeout(i),i=void 0)},f=()=>{a(),i=u.setTimeout(()=>{c=!1,i=void 0},1500)};e.addEventListener("click",b=>{if(c){c=!1,a(),b.preventDefault(),b.stopPropagation();return}ie(8),Re(n.id),pe(),Rt();try{n.onClick()}catch(m){Ye("磁贴唤起失败",m)}}),e.addEventListener("keydown",b=>{let m=b;m.target===e&&(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),e.click())});let s=()=>{ie(14);let b=y.getElementById(Ve);if(!b)return;if(e.classList.contains("lv-sheet-tile--expanded")){e.classList.remove("lv-sheet-tile--expanded"),e.setAttribute("aria-expanded","false"),e.querySelectorAll(".lv-sheet-tile-actions").forEach(I=>I.remove());return}let m=Array.isArray(n.actions)?n.actions.filter(I=>typeof I=="string"&&I.trim()!==""):[];if(m.length===0)return;b.querySelectorAll(".lv-sheet-tile--expanded").forEach(I=>{I.classList.remove("lv-sheet-tile--expanded"),I.setAttribute("aria-expanded","false")}),e.classList.add("lv-sheet-tile--expanded"),e.setAttribute("aria-expanded","true"),b.querySelectorAll(".lv-sheet-tile-actions").forEach(I=>I.remove());let M=y.createElement("span");M.className="lv-sheet-tile-actions";for(let I of m){let $=y.createElement("button");$.type="button",$.className="lv-sheet-action-chip",$.textContent=I,$.addEventListener("click",_=>{_.stopPropagation(),ie(8),Re(n.id),pe(),Rt();try{Se().executeAction(n.id,I)}catch(S){Ye("行动直达失败",S)}}),M.appendChild($)}e.appendChild(M)};e.addEventListener("contextmenu",b=>{b.preventDefault(),b.stopPropagation(),s()});let x;return e.addEventListener("touchstart",()=>{c=!1,a(),x!==void 0&&u.clearTimeout(x),x=u.setTimeout(()=>{x=void 0,c=!0,s()},500)},{passive:!0}),e.addEventListener("touchend",()=>{x!==void 0&&(u.clearTimeout(x),x=void 0),c&&f()},{passive:!0}),e.addEventListener("touchmove",()=>{x!==void 0&&(u.clearTimeout(x),x=void 0)},{passive:!0}),e.addEventListener("touchcancel",()=>{x!==void 0&&(u.clearTimeout(x),x=void 0),c&&f()},{passive:!0}),e}function Ho(){if(typeof y>"u")return;let n=()=>Do();try{n()}catch(e){console.error("[LvLaunchpad] 移动端弹射坞打开异常，尝试自愈重试:",e),pe(!0);try{n()}catch(t){console.error("[LvLaunchpad] 移动端弹射坞自愈重试仍失败:",t);try{N.capsule({source:"罗盘",message:"罗盘弹射坞打开异常，请查看控制台 [LvLaunchpad] 日志",duration:4e3,level:"error",archive:!1})}catch{}}}}function Do(){if(typeof y>"u")return;let n=y.getElementById(Ve);if(n)if(n.classList.contains("lv-sheet-closing")){try{n.remove()}catch{}let p=Ke();if(p.sheetCloseTimer!==void 0){try{u.clearTimeout(p.sheetCloseTimer)}catch{}p.sheetCloseTimer=void 0}}else return;vn(),Ot(!0);let e=y.createElement("div");e.id=Ve,e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","小驴罗盘弹射坞"),e.setAttribute("data-prevent-swipe","true");let t=y.createElement("div");t.className="lv-sheet",t.setAttribute("data-prevent-swipe","true"),e.appendChild(t);let o=y.createElement("div");o.className="lv-sheet-handle",o.setAttribute("aria-hidden","true"),t.appendChild(o);let l=Se().getItems(),r=l.filter(p=>p.state!=="hidden");r.sort((p,k)=>(p.state==="pinned"?0:1)-(k.state==="pinned"?0:1));let c=y.createElement("div");c.className="lv-sheet-head";let i=y.createElement("span");i.className="lv-sheet-title",i.textContent="🧭 小驴罗盘",c.appendChild(i);let a=y.createElement("div");a.className="lv-sheet-head-actions";let f=y.createElement("button");f.type="button",f.className="lv-sheet-moon",f.setAttribute("aria-label","专注模式开关");let s=()=>{let p=at(),k=rn();f.textContent=p?`🌙 ${new V(k).toTimeString().slice(0,5)}`:"🌙 专注",f.setAttribute("aria-pressed",String(p)),f.title=p?"点击退出专注模式":"开启专注模式（全生态静音至今晚）"};s(),f.addEventListener("click",()=>{if(at())sn(),ie(8),N.capsule({source:"罗盘",message:"已退出专注模式",duration:2e3,archive:!1});else{let p=new V,k=new V(p);k.setHours(23,0,0,0),k.getTime()<=p.getTime()&&k.setTime(p.getTime()+2*36e5),ln(k.getTime()),ie(10),N.capsule({source:"罗盘",message:`已开启专注模式至 ${k.toTimeString().slice(0,5)}，通知将静音留档`,duration:2600,archive:!1})}s(),Ne()}),a.appendChild(f);let x=y.createElement("button");x.type="button",x.className="lv-sheet-moon lv-sheet-inbox-btn";let b=N.getUnreadCount();x.textContent=`🔔${b>0?` ${b}`:""}`,x.setAttribute("aria-label","全生态通知中心"),x.title=`通知中心历史 (${b} 未读)`,a.appendChild(x);let m=y.createElement("button");m.type="button",m.className="lv-sheet-moon lv-sheet-pref-btn",m.textContent="⚙",m.setAttribute("aria-label","设置"),m.title="罗盘入口与工作台设置",a.appendChild(m);let M=y.createElement("button");M.type="button",M.className="lv-sheet-close",M.setAttribute("aria-label","关闭"),M.textContent="✕",M.addEventListener("click",()=>pe()),a.appendChild(M),c.appendChild(a),t.appendChild(c);let I=y.createElement("div");I.className="lv-sheet-inbox-panel",I.style.display="none";let $=()=>{I.innerHTML="";let p=N.getHistory(),k=N.getUnreadCount(),w=y.createElement("div");if(w.style.cssText="display:flex;align-items:center;justify-content:space-between;padding-bottom:4px;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));",w.innerHTML=`
          <span style="font-size:12px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">🔔 通知中心 (${k} 未读)</span>
          <div style="display:flex;gap:6px;">
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-diag" title="复制生态诊断报告" style="padding:4px 10px;font-size:11px;">🩺诊断</button>
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-mark" style="padding:4px 10px;font-size:11px;">全读</button>
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-clear" style="padding:4px 10px;font-size:11px;">清空</button>
          </div>
        `,w.querySelector(".lv-mobile-inbox-diag")?.addEventListener("click",()=>{let T=w.querySelector(".lv-mobile-inbox-diag");T&&(T.textContent="…收集"),(async()=>{let D=!1,O="生成失败";try{let oe=await Bt.buildDiagnosticReport();D=await Et(oe)}catch(oe){O=oe instanceof Error?oe.message.slice(0,40):"生成失败"}T&&T.isConnected&&(T.textContent=D?"✓已复制":`✗${O}`),N.capsule({source:"通知中心",message:D?`🩺 诊断报告已复制，请发 QQ 群 ${Fe} 或邮箱 ${zt}`:`🩺 报告导出失败，可截图发 QQ 群 ${Fe}`,duration:3e3,archive:!1}),Ee(()=>{try{T&&T.isConnected&&(T.textContent="🩺诊断")}catch{}},2200)})()}),w.querySelector(".lv-mobile-inbox-mark")?.addEventListener("click",()=>{N.markAllRead(),x.textContent="🔔",$()}),w.querySelector(".lv-mobile-inbox-clear")?.addEventListener("click",()=>{N.clearHistory(),x.textContent="🔔",$()}),I.appendChild(w),p.length===0){let T=y.createElement("div");T.style.cssText="text-align:center;padding:14px;color:var(--lv-lp-text-sub,#64748b);font-size:11.5px;",T.textContent="🌱 今日通知中心暂无消息",I.appendChild(T)}else p.slice(0,20).forEach(T=>{let D=y.createElement("div");D.style.cssText=`display:flex;flex-direction:column;gap:2px;padding:6px 8px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11px;${T.read?"":"border-left:3px solid var(--lv-lp-accent,#2563eb);cursor:pointer;"}`;let O=(T.repeatCount||1)>1?`<span style="font-size:10px;font-weight:700;padding:0 5px;border-radius:999px;background:rgba(245,158,11,0.16);color:#f59e0b;font-variant-numeric:tabular-nums;">×${T.repeatCount}</span>`:"",oe=T.title?`<strong style="color:var(--lv-lp-text,#0f172a);">${A(T.title)}</strong>`:"";if(D.innerHTML=`
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <div style="display:flex;align-items:center;gap:4px;min-width:0;flex-wrap:wrap;">
                      <span style="font-weight:600;color:var(--lv-lp-accent,#2563eb);">${A(T.source||"小驴")}</span>
                      ${oe}
                      ${O}
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                      <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-copy" style="min-height:36px;padding:6px 12px;font-size:11.5px;">复制</button>
                      <span style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);font-variant-numeric:tabular-nums;">${mo(T.createdAt||V.now())}</span>
                    </div>
                  </div>
                  <div style="color:var(--lv-lp-text,#0f172a);word-break:break-word;">${A(T.message)}</div>
                `,D.querySelector(".lv-mobile-inbox-copy")?.addEventListener("click",ee=>{ee.stopPropagation();let se=ee.currentTarget,F=`${T.source?`[${T.source}] `:""}${T.title?`${T.title}: `:""}${T.message||""}`.trim();Et(F).then(ge=>{ge&&(se.textContent="已复制",Ee(()=>{try{se.textContent="复制"}catch{}},1200))})}),T.read||D.addEventListener("click",ee=>{if(ee.target?.closest?.("button"))return;N.markRead(T.id);let F=N.getUnreadCount();x.textContent=`🔔${F>0?` ${F}`:""}`,$()}),T.action&&T.action.label){let ee=y.createElement("button");ee.type="button",ee.className="lv-sheet-action-chip",ee.style.cssText="margin-top:4px;align-self:flex-start;padding:4px 10px;font-size:11px;color:var(--lv-lp-accent);",ee.textContent=T.action.label,ee.addEventListener("click",()=>{N.markRead(T.id),pe();try{T.action?.onClick?.()}catch{}}),D.appendChild(ee)}I.appendChild(D)})};x.addEventListener("click",()=>{ie(8);let p=I.style.display!=="none";I.style.display=p?"none":"flex",x.setAttribute("aria-pressed",String(!p)),p||(_.style.display="none",m.setAttribute("aria-pressed","false"),$())}),t.appendChild(I);let _=y.createElement("div");_.className="lv-sheet-inbox-panel",_.style.display="none";let S=()=>{let p=ft(),k=je();_.innerHTML=`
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
              <input type="text" class="lv-mobile-pref-cats b3-text-field" value="${A(k.lifeLogCategories.join(", "))}" style="width:min(185px,58%);min-width:0;min-height:44px;font-size:12px;padding:4px 8px;border-radius:8px;box-sizing:border-box;text-overflow:ellipsis;" />
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;">
              <span style="flex-shrink:0;">日记笔记本</span>
              <select class="lv-mobile-pref-nb-select" style="width:min(185px,58%);min-width:0;min-height:44px;padding:4px 8px;border-radius:8px;border:1px solid var(--lv-lp-border-strong);background:var(--lv-lp-card-bg);color:var(--lv-lp-text);font-size:12px;box-sizing:border-box;text-overflow:ellipsis;">
                <option value="">✨ 自动识别默认日记本</option>
                ${k.lifeLogNotebookId?`<option value="${A(k.lifeLogNotebookId)}" selected>已选: ${A(k.lifeLogNotebookId)}</option>`:""}
              </select>
            </div>
            <button type="button" class="lv-sheet-action-chip lv-mobile-open-full-cfg-btn" style="margin-top:6px;width:100%;min-height:44px;padding:6px 10px;font-size:11.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);border-radius:6px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:4px;">⚙️ 打开全功能分类设置中心 ➔</button>
          </div>
        `,_.querySelector(".lv-mobile-open-full-cfg-btn")?.addEventListener("click",()=>{pe(),zn("workspace")});let w=(D="✓ 已保存")=>{let O=_.querySelector(".lv-mobile-pref-saved");O&&(O.textContent=D,O.style.color="#10b981",u.setTimeout(()=>{O.isConnected&&(O.textContent="双击悬浮球极速闪记",O.style.color="var(--lv-lp-text-sub,#64748b)")},1500))},T=_.querySelector(".lv-mobile-pref-nb-select");T&&pt().then(D=>{if(!T.isConnected||!D.length)return;let O=k.lifeLogNotebookId||"";T.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+D.map(oe=>`<option value="${A(oe.id)}" ${oe.id===O?"selected":""}>📔 ${A(oe.name)}</option>`).join("")}).catch(()=>{}),_.querySelector(".lv-mobile-pref-mode")?.addEventListener("change",D=>{let O=D.target.value;cn(O),w("✓ 入口已切换")}),_.querySelector(".lv-mobile-pref-cats")?.addEventListener("change",D=>{let O=D.target.value.split(/[,，]/).map(oe=>oe.trim()).filter(Boolean);O.length>0&&(Te({lifeLogCategories:O}),w("✓ 分类已保存"))}),T?.addEventListener("change",D=>{let O=D.target.value.trim();Te({lifeLogNotebookId:O||void 0,diaryNotebookId:O||void 0,quickNoteNotebookId:O||void 0}),w("✓ 日记本已保存")})};m.addEventListener("click",()=>{ie(8);let p=_.style.display!=="none";_.style.display=p?"none":"flex",m.setAttribute("aria-pressed",String(!p)),p||(I.style.display="none",x.setAttribute("aria-pressed","false"),S())}),t.appendChild(_);let v=[];r.forEach(p=>{if(typeof p.badgeProvider=="function")try{let k=p.badgeProvider();k instanceof Promise?v.push({item:p,promise:k}):k&&typeof k=="string"?p.badge=k:p.badge=void 0}catch{}});let g=Ie(),E=!!g?.getItem(Je)?.trim(),z=!!g?.getItem(et)?.trim(),Y=E?'<span style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;"></span>':"",J=z?'<span style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;"></span>':"",re=y.createElement("div");re.className="lv-sheet-quick-grid",re.innerHTML=`
      <button type="button" class="lv-sheet-quick-card" data-action="quick-note" aria-label="一键记事">
        <span class="lv-sheet-quick-icon">⚡</span>
        <span class="lv-sheet-quick-text">一键记事${Y}</span>
      </button>
      <button type="button" class="lv-sheet-quick-card" data-action="paste-clip" aria-label="剪贴入库">
        <span class="lv-sheet-quick-icon">📋</span>
        <span class="lv-sheet-quick-text">剪贴入库</span>
      </button>
      <button type="button" class="lv-sheet-quick-card" data-action="lifelog" aria-label="LifeLog 流">
        <span class="lv-sheet-quick-icon">📒</span>
        <span class="lv-sheet-quick-text">LifeLog${J}</span>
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
    `,re.addEventListener("click",p=>{let w=p.target?.closest(".lv-sheet-quick-card");if(!w)return;let T=w.getAttribute("data-action");ie(10),T==="quick-note"?(pe(),Qe()):T==="paste-clip"?(w.setAttribute("data-busy","true"),nn().finally(()=>{try{w.removeAttribute("data-busy")}catch{}pe()})):T==="lifelog"?(pe(),At()):T==="random-walk"?(w.setAttribute("data-busy","true"),Ct().finally(()=>{try{w.removeAttribute("data-busy")}catch{}pe()})):T==="diary-bottom"?(w.setAttribute("data-busy","true"),Ze().finally(()=>{try{w.removeAttribute("data-busy")}catch{}})):T==="task-mgr"?Jt():T==="new-task"?(w.setAttribute("data-busy","true"),en().finally(()=>{try{w.removeAttribute("data-busy")}catch{}pe()})):T==="daily-review"&&(w.setAttribute("data-busy","true"),xn().finally(()=>{try{w.removeAttribute("data-busy")}catch{}pe()}))}),t.appendChild(re);let Q=y.createElement("div");Q.className="lv-sheet-search-wrap";let j=y.createElement("input");j.type="text",j.className="lv-sheet-search b3-text-field",j.placeholder="🔍 搜索全家桶 (习惯 / 切片 / 资产 / 闪卡)…",j.setAttribute("aria-label","全生态穿透搜索");let ne=y.createElement("button");ne.type="button",ne.className="lv-sheet-search-clear",ne.setAttribute("aria-label","清空搜索"),ne.textContent="✕",ne.addEventListener("click",()=>{ie(6),j.value="",j.dispatchEvent(new Ae("input")),j.focus({preventScroll:!0})}),Q.appendChild(j),Q.appendChild(ne),t.appendChild(Q);let R=y.createElement("div");R.className="lv-sheet-results",t.appendChild(R);let ae=y.createElement("div");ae.className="lv-sheet-histrow",ae.style.display="none";let K=()=>{ae.textContent="";let p=dn();if(!p.length||y.activeElement!==j){ae.style.display="none";return}ae.style.display="flex";let k=y.createElement("span");k.className="lv-sheet-histrow-label",k.textContent="最近搜索",ae.appendChild(k);for(let w of p.slice(0,5)){let T=y.createElement("button");T.type="button",T.className="lv-sheet-histrow-chip",T.textContent=w,T.addEventListener("click",()=>{ie(6),j.value=w,j.dispatchEvent(new Ae("input")),j.focus({preventScroll:!0})}),ae.appendChild(T)}};j.addEventListener("focus",()=>{j.value.trim()||K()}),j.addEventListener("blur",()=>{u.setTimeout(()=>{y.activeElement!==j&&!j.value.trim()&&(ae.style.display="none")},180)}),t.appendChild(ae);let X=y.createElement("div");X.className="lv-sheet-today-ticker";let de=0,be=!1;X.addEventListener("pointerdown",()=>{de+=1});let xe=()=>{de>0&&(de-=1),de===0&&be&&y.getElementById(Ve)&&(be=!1,we())};X.addEventListener("pointerup",xe),X.addEventListener("pointercancel",xe);let we=()=>{if(de>0){be=!0;return}be=!1,X.textContent="",Ut(r).metrics.forEach(w=>{let T=w.status==="done",D=y.createElement("button");D.type="button",D.className=`lv-sheet-ticker-pill ${w.status}`,D.setAttribute("aria-label",`${w.name}：${w.label}`);let O=Ge(w.pluginId,w.color),oe=T?"✓":w.count>0?String(w.count):w.status==="empty"?"–":"0";D.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${O};"></span><span>${A(w.shortName)}</span><span class="lv-sheet-ticker-val">${oe}</span>`,D.addEventListener("click",()=>{ie(8);let ee=r.find(se=>se.id===w.pluginId);if(ee){Re(ee.id),pe();try{ee.onClick()}catch(se){Ye("今日直达失败",se)}}}),X.appendChild(D)});let k=new Set(["siyuan-checkin","siyuan-lv-cards","siyuan-home","siyuan-glean"]);for(let w of r){if(k.has(w.id))continue;let T=/(\d+)/.exec(w.badge??"");if(T&&Number(T[1])>0){let D=y.createElement("button");D.type="button",D.className="lv-sheet-ticker-pill pending",D.setAttribute("aria-label",`今日待办直达 ${w.fullName||w.name}`);let O=Ge(w.id,w.color);D.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${O};"></span><span>${A(w.name)}</span><span class="lv-sheet-ticker-val">${A(T[1]||"")}</span>`,D.addEventListener("click",()=>{ie(8),Re(w.id),pe();try{w.onClick()}catch(oe){Ye("今日直达失败",oe)}}),X.appendChild(D)}}};we(),t.appendChild(X),v.forEach(({item:p,promise:k})=>{k.then(w=>{w&&typeof w=="string"?(p.badge=w,y.getElementById(Ve)&&(we(),Ne())):!w&&p.badge&&(p.badge=void 0,y.getElementById(Ve)&&(we(),Ne()))}).catch(()=>{})});let P=y.createElement("div");P.className="lv-sheet-eco-row";let U=[{label:"⚡ 打开雷切切片库",action:()=>{if(!Se().executeAction("siyuan-speed-switch","打开切片库")){let k=u.siyuanSpeedSwitch;k&&typeof k.showSwitcher=="function"&&k.showSwitcher(!0)}}},{label:"💾 全家桶联合备份",action:async()=>{await Pt.openExportDialog()}},{label:"♻️ 从备份恢复",action:async()=>{await Pt.openRestoreDialog()}},{label:"🧹 冲突排查与对账",action:async()=>{ht()}}];for(let p of U){let k=y.createElement("button");k.type="button",k.className="lv-sheet-eco-chip",k.textContent=p.label,k.title=p.label,k.addEventListener("click",w=>{ie(8);try{p.action(w)}catch(T){console.warn("[LvLaunchpad] eco action failed",T)}pe()}),P.appendChild(k)}let te=0,d;j.addEventListener("input",()=>{let p=++te,k=j.value.trim();if(d!==void 0){try{u.clearTimeout(d)}catch{}d=void 0}if(ne.classList.toggle("visible",!!k),R.textContent="",!k){K();return}ae.style.display="none";let w=y.createElement("div");w.className="lv-sheet-result-count",w.textContent="🔍 正在流式检索全生态…",R.appendChild(w),d=u.setTimeout(()=>{d=void 0,!(p!==te||!y.getElementById(Ve))&&vo.searchStream(k,(T,D)=>{if(p!==te||!y.getElementById(Ve))return;if(R.textContent="",/^(查重|对账|冲突|排重|dup|dedup)/i.test(k.trim())){let F=y.createElement("button");F.type="button",F.className="lv-sheet-result",F.style.border="1px solid var(--lv-lp-accent, #2563eb)",F.style.background="var(--lv-lp-accent-soft, rgba(37,99,235,0.08))",F.innerHTML=`
                        <span class="lv-sheet-result-badge" style="background:rgba(239,68,68,0.12);color:#ef4444;">🧹 治理</span>
                        <span class="lv-sheet-result-body">
                            <span class="lv-sheet-result-title" style="color:var(--lv-lp-accent,#2563eb);font-weight:700;">全思源文档查重与对账治理</span>
                            <span class="lv-sheet-result-snippet">同名文档 · 段落去重 · 同步冲突与日记排重</span>
                        </span>
                    `,F.onclick=()=>{pe(),ht()},R.appendChild(F)}if(T.length>0){let F=y.createElement("div");F.className="lv-sheet-result-count";let ge=D.done?"":` · ${D.pending} 项检索中`;F.textContent=(T.length>12?`共 ${T.length} 条穿透结果 · 显示前 12 条`:`${T.length} 条穿透结果`)+ge,R.appendChild(F)}let oe=T.slice(0,12),ee=new Map;for(let F of oe){let ge=F.source||F.badge||"小驴",Le=ee.get(ge);Le?Le.push(F):ee.set(ge,[F])}let se={打卡:"🏃",管家:"🏠",拾遗:"🔖",雷切:"✂️",闪卡:"🎴",考试:"📝",人脉:"👥",常用:"🔤"};for(let[F,ge]of ee){let Le=se[F]||"🔹",Be=y.createElement("div");Be.className="lv-sheet-result-group",Be.textContent=`${Le} ${F} · ${ge.length} 条`,R.appendChild(Be);for(let Me of ge){let ye=y.createElement("button");ye.type="button",ye.className="lv-sheet-result";let ke=y.createElement("span");ke.className="lv-sheet-result-badge",ke.textContent=`${Le} ${F}`,ye.appendChild(ke);let le=y.createElement("span");le.className="lv-sheet-result-body";let He=y.createElement("span");if(He.className="lv-sheet-result-title",He.textContent=Me.title,le.appendChild(He),Me.snippet){let me=y.createElement("span");me.className="lv-sheet-result-snippet",me.textContent=Me.snippet,le.appendChild(me)}ye.appendChild(le),ye.addEventListener("click",()=>{pn(k),pe(),Rt(),Eo(Me)}),R.appendChild(ye)}}if(!T.length){let F=y.createElement("div");F.className=D.done?"lv-sheet-empty":"lv-sheet-result-count",D.done?(F.innerHTML=`
                            <div style="margin-bottom:8px;">未找到与 “<strong>${A(k)}</strong>” 相关的条目</div>
                            <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
                                <button type="button" class="lv-sheet-action-chip lv-mobile-empty-note" style="padding:4px 10px;font-size:11px;">⚡ 一键记事</button>
                                <button type="button" class="lv-sheet-action-chip lv-mobile-empty-task" style="padding:4px 10px;font-size:11px;">✅ 新建待办</button>
                            </div>
                        `,F.querySelector(".lv-mobile-empty-note")?.addEventListener("click",()=>{pe(),Qe(k)}),F.querySelector(".lv-mobile-empty-task")?.addEventListener("click",()=>{pe(),Qe("- [ ] "+k)})):F.textContent=`🔍 正在流式检索全生态 (${D.pending} 项进行中)…`,R.appendChild(F)}}).catch(()=>{})},85)});let H=un().map(p=>r.find(k=>k.id===p)).filter(p=>!!p);if(H.length>0){let p=y.createElement("div");p.className="lv-sheet-recent";let k=y.createElement("span");k.className="lv-sheet-recent-label",k.textContent="最近使用",p.appendChild(k);for(let w of H.slice(0,4)){let T=y.createElement("button");T.type="button",T.className="lv-sheet-recent-chip",T.setAttribute("data-recent-id",w.id),T.style.display="inline-flex",T.style.alignItems="center",T.style.gap="5px";let D=Ge(w.id,w.color);T.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${D};"></span><span>${A(w.name||w.fullName||w.id)}</span>`,T.addEventListener("click",()=>{ie(8),Re(w.id),pe(),Rt();try{w.onClick()}catch(O){Ye("最近使用唤起失败",O)}}),p.appendChild(T)}t.appendChild(p)}let B=y.createElement("div");B.className=r.length>0&&r.length<=2?"lv-sheet-grid lv-sheet-grid--sparse":"lv-sheet-grid";for(let p of r){let k=Wa(p);k&&B.appendChild(k)}if(!r.length){let p=y.createElement("div");if(p.className="lv-sheet-empty",l.length>0){let k=y.createElement("div");k.textContent=`已隐藏全部 ${l.length} 个已入驻插件`,p.appendChild(k);let w=y.createElement("button");w.type="button",w.className="lv-sheet-restore-hidden-btn",w.textContent="恢复显示全部隐藏插件",w.style.cssText="margin-top:8px;min-height:44px;padding:8px 16px;border-radius:999px;border:none;background:var(--b3-theme-primary,#2563eb);color:#fff;font-size:12.5px;font-weight:600;cursor:pointer;",w.addEventListener("click",()=>{Yn(),pe(!0),Ho()}),p.appendChild(w)}else p.textContent="尚未有插件入驻罗盘";B.appendChild(p)}if(r.length>0){let p=y.createElement("div");p.className="lv-sheet-subtitle",p.textContent=`${r.length} 个插件入驻 · 长按磁贴展开快捷行动`,t.appendChild(p)}t.appendChild(B),t.appendChild(P),e.addEventListener("keydown",p=>{let k=p,w=k.target;if(w&&(w.tagName==="INPUT"||w.tagName==="TEXTAREA"||w.isContentEditable===!0))return;let T=Number(k.key);if(!Number.isInteger(T)||T<1||T>9)return;let O=B.querySelectorAll(".lv-sheet-tile")[T-1];O&&(k.preventDefault(),O.click())});let L=y.createElement("div");L.className="lv-sheet-hint",L.textContent="点击磁贴直达 · 长按展开行动 · 下滑 / 返回键 / 点空白关闭",t.appendChild(L);let C=y.createElement("div");C.className="lv-sheet-community-bar",C.style.cssText="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:8px 16px 12px;margin-top:6px;border-top:1px dashed var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));font-size:11px;color:var(--b3-theme-on-surface);opacity:0.85;",C.innerHTML=`
        <div style="display:flex;align-items:center;gap:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span>💬 反馈群：<strong style="font-family:monospace;">${Fe}</strong></span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" class="lv-sheet-store-btn" style="min-height:44px;background:rgba(99, 102, 241, 0.15);color:var(--lv-lp-store-color,#4f46e5);border:1px solid rgba(99, 102, 241, 0.35);border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:600;cursor:pointer;">📦 块助手</button>
            <button type="button" class="lv-sheet-sponsor-btn" style="min-height:44px;background:rgba(234, 179, 8, 0.15);color:var(--lv-lp-sponsor-color,#b45309);border:1px solid rgba(234, 179, 8, 0.35);border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:600;cursor:pointer;">⚡ 投喂 Token</button>
            <button type="button" class="lv-sheet-join-qq-btn" style="min-height:44px;background:var(--b3-theme-primary);color:#fff;border:none;border-radius:999px;padding:6px 14px;font-size:11.5px;font-weight:600;cursor:pointer;">🚀 加群</button>
        </div>
    `,C.querySelector(".lv-sheet-store-btn")?.addEventListener("click",p=>{p.stopPropagation(),pe(),Pe.openStoreDialog()}),C.querySelector(".lv-sheet-sponsor-btn")?.addEventListener("click",p=>{p.stopPropagation(),_n()}),C.querySelector(".lv-sheet-join-qq-btn")?.addEventListener("click",p=>{p.stopPropagation(),Bn()}),t.appendChild(C),wt(e,p=>{let k=V.now(),w=p.clientX||0,T=p.clientY||0;if(k-q.getLastMobileTopbarTap().ts<360&&Math.hypot(w-q.getLastMobileTopbarTap().x,T-q.getLastMobileTopbarTap().y)<36){q.setLastMobileTopbarTap({ts:0,x:0,y:0}),ie(14),pe(!0),At();return}pe()});let Z=0,G=!1,h=()=>{if(G){G=!1;try{t.classList.remove("lv-sheet-dragging"),t.style.transform="",t.style.animation=""}catch{}}};t.addEventListener("touchstart",p=>{Z=p.touches[0]?.clientY??0},{passive:!0}),t.addEventListener("touchmove",p=>{let w=(p.touches[0]?.clientY??0)-Z;if(!G)if(w>24&&t.scrollTop<=2){G=!0,t.classList.add("lv-sheet-dragging");try{t.style.animation="none"}catch{}}else return;let T=Math.max(0,w)*.5;try{t.style.transform=`translateY(${T.toFixed(1)}px)`}catch{}},{passive:!0}),t.addEventListener("touchend",p=>{let k=(p.changedTouches[0]?.clientY??0)-Z,w=G;h(),k>60?pe():w&&ie(6)},{passive:!0}),t.addEventListener("touchcancel",h,{passive:!0});try{De.push({id:"lv-launchpad-mobile-sheet",type:"drawer",layer:"sheet",dismiss:()=>(pe(),!0)})}catch{}try{let p=typeof u<"u"&&u.siyuan?.zIndex;e.style.zIndex=String(typeof p=="number"?Math.max(1080,p+30):1080)}catch{}if(y.body.appendChild(e),to(),typeof u<"u"&&u.visualViewport){let p=()=>{let k=u.visualViewport;if(!k||!e.isConnected)return;let w=Math.max(0,u.innerHeight-(k.offsetTop+k.height));w>100?(e.style.top="auto",e.style.bottom=`${w}px`,e.style.height=`${k.height}px`):(e.style.top="",e.style.bottom="",e.style.height="")};u.visualViewport.addEventListener("resize",p),u.visualViewport.addEventListener("scroll",p,{passive:!0}),Ke().sheetViewportCleanup=()=>{u.visualViewport?.removeEventListener("resize",p),u.visualViewport?.removeEventListener("scroll",p),Ke().sheetViewportCleanup=void 0}}if(e.addEventListener("keydown",p=>{let k=p;if(k.key!=="Tab")return;let w=Array.from(e.querySelectorAll("button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])")).filter(O=>!O.hasAttribute("disabled")&&O.offsetParent!==null);if(w.length===0)return;let T=w[0],D=w[w.length-1];!T||!D||(k.shiftKey&&y.activeElement===T?(k.preventDefault(),D.focus({preventScroll:!0})):!k.shiftKey&&y.activeElement===D&&(k.preventDefault(),T.focus({preventScroll:!0})))}),!Oe())try{j.focus({preventScroll:!0})}catch{}ca(),ie(8)}function No(n){try{let e=u,t=[e?.siyuan?.ws?.app?.plugins,e?.siyuan?.plugins,e?.app?.plugins];for(let o of t)if(Array.isArray(o)){let l=o.find(r=>r?.name===n);if(l)return l}}catch{}return null}function Po(){if(!(typeof y>"u")){try{let n=y.querySelector("#barSetting");if(n){n.click(),u.setTimeout(()=>{try{let e=y.querySelector('.config__tab-item[data-name="bazaar"], .config__tabs .config__tab-item[data-name="bazaar"]');e&&e.click()}catch{}},260);return}}catch{}try{let n=y.createElement("a");n.href="siyuan://settings/bazaar",n.style.display="none",y.body.appendChild(n),n.click(),n.remove()}catch{}}}let It=-1;function Jt(){ve(),pe();let n=[()=>typeof globalThis.__taskHorizonOpenManagerFromTopbarEntry=="function"?globalThis.__taskHorizonOpenManagerFromTopbarEntry()!==!1:!1,()=>{let t=globalThis.__taskHorizonPluginInstance||No("siyuan-plugin-task-horizon");return t&&typeof t.openTaskManager=="function"?t.openTaskManager()!==!1:!1},()=>{let t=y.querySelector('[data-task-horizon-window-topbar="1"], [aria-label*="任务管理器"], [title*="任务管理器"], [id*="siyuan-plugin-task-horizon_task-manager"]');return t?(t.click(),!0):!1},()=>{let t=u.TaskHorizon||u.taskHorizon||u.siyuanTaskHorizon;return t&&typeof t.openView=="function"?(t.openView("calendar"),!0):!1}],e=It>=0&&It<n.length?[It,...n.map((t,o)=>o).filter(t=>t!==It)]:n.map((t,o)=>o);for(let t of e){let o=n[t];if(o)try{if(o()){It=t;return}}catch{}}try{if(Se().executeAction("siyuan-checkin","查看今日待办")){N.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开今日待办",duration:2200,archive:!1});return}if(Se().executeAction("siyuan-home","打开管家面板")){N.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开小驴管家",duration:2200,archive:!1});return}}catch{}N.capsule({source:"罗盘",message:"请在集市启用「任务管理器 (Task Horizon)」插件",duration:3200,archive:!1,action:{label:"打开集市",onClick:Po}})}let $n=!1,Mt=-1;async function en(){if($n)return;$n=!0,ve(),pe();let n=[async()=>{let e=globalThis;return typeof e.tmQuickAddOpen=="function"?(await e.tmQuickAddOpen(),!0):typeof e.tmAdd=="function"?(await e.tmAdd(),!0):!1},async()=>{let e=globalThis.__taskHorizonPluginInstance||No("siyuan-plugin-task-horizon");return e&&typeof e.openQuickAddTaskWindow=="function"?await e.openQuickAddTaskWindow()!==!1:!1},async()=>{let e=y.querySelector(".tm-topbar-add-btn, .tm-quick-add-btn, [data-action='quick-add'], [onclick*='tmAdd'], [onclick*='tmQuickAddOpen'], [data-tm-floating-tooltip-label='新建任务'], [aria-label*='新建任务'], [title*='新建任务']");return e?(e.click(),!0):!1}];try{let e=Mt>=0&&Mt<n.length?[Mt,...n.map((t,o)=>o).filter(t=>t!==Mt)]:n.map((t,o)=>o);for(let t of e){let o=n[t];if(o)try{if(await o()){Mt=t;return}}catch{}}try{if(Se().executeAction("siyuan-checkin","快速记事")){N.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开快速记事",duration:2200,archive:!1});return}}catch{}N.capsule({source:"罗盘",message:"未检测到任务管理器",duration:3200,archive:!1,action:{label:"记一条待办",onClick:()=>Qe("- [ ] ")}})}finally{$n=!1}}let In=!1;async function Mn(){if(!In){In=!0,ve(!0),pe(),N.capsule({source:"罗盘",message:"🔄 正在重载思源界面…",duration:1500,archive:!1}),await new Promise(n=>Ee(n,60));try{let n=await fe("/api/ui/reloadUI",{});if(n&&n.code===0)return;N.capsule({source:"罗盘",message:"内核重载接口异常，已降级为浏览器刷新",duration:2e3,level:"warn",archive:!1})}catch{}finally{In=!1}try{typeof u<"u"&&u.location&&typeof u.location.reload=="function"&&u.location.reload()}catch{}}}let tn=[],Cn=!1;async function Ct(){if(Cn)return;Cn=!0,ve(),pe();let n=xt()?.id||"",e=new Set(tn);n&&e.add(n);let t=l=>{let r=l.filter(m=>m&&m.id);if(!r.length)return null;let c=r.filter(m=>!e.has(String(m.id))),i=c.length>0?c:r,a=i[Math.floor(Math.random()*i.length)]||i[0],f=a.content||a.hpath||"未命名笔记",s=String(f).split("/").pop()||"笔记",x=String(a.hpath||"").split("/").filter(Boolean),b=x.length>1?x.slice(0,-1).join("/"):void 0;return{id:String(a.id),title:s,folder:b}},o=async(l,r,c="漫步",i,a="")=>{if(!await We(l))return!1;tn.push(l),tn.length>12&&tn.shift();let s=i?` · ${i.slice(0,18)}`:"";N.capsule({source:c,message:`🎲 ${a}《${r.slice(0,18)}》${s}`,duration:3800,archive:!1,action:{label:"换一篇",onClick:()=>{Ct()}}});try{ut().record({category:"note",source:"罗盘",title:`漫步至《${r.slice(0,20)}》`,linkBlockId:l})}catch{}return!0};try{try{let m=await fe("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' AND length(trim(content)) > 0 AND updated > strftime('%Y%m%d%H%M%S','now','-90 days') AND hpath NOT LIKE '%/templates%' AND hpath NOT LIKE '%/模板%' ORDER BY random() LIMIT 12"}),M=Array.isArray(m?.data)?t(m.data):null;if(M&&await o(M.id,M.title,"漫步",M.folder,"近期 · "))return}catch{}let r=await fe("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' AND length(trim(content)) > 0 AND hpath NOT LIKE '%/templates%' AND hpath NOT LIKE '%/模板%' ORDER BY random() LIMIT 12"}),c=Array.isArray(r?.data)?t(r.data):null;if(c&&await o(c.id,c.title,"漫步",c.folder))return;let a=await fe("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' ORDER BY random() LIMIT 12"}),f=Array.isArray(a?.data)?t(a.data):null;if(f&&await o(f.id,f.title,"漫步",f.folder))return;let s=typeof u<"u"?u.siyuanContacts:null;if(s&&typeof s.searchPeople=="function")try{let b=await s.searchPeople("");if(Array.isArray(b)&&b.length>0){let m=b.filter($=>$?.docId),M=m.filter($=>!e.has(String($.docId))),I=M.length>0?M:m;if(I.length>0){let $=I[Math.floor(Math.random()*I.length)],_=$.name?`人脉·${$.name}`:"人脉档案";if(await o(String($.docId),_,"人脉漫步"))return}}}catch{}let x=await fe("/api/filetree/searchDocs",{k:""});if(Array.isArray(x?.data)&&x.data.length>0){let b=x.data.filter(M=>M?.path&&!/\/(templates|模板)\//i.test(String(M.hPath||M.path))).map(M=>({id:String(M.path).replace(/^.*\//,"").replace(/\.sy$/i,""),content:String(M.hPath||M.path).split("/").pop()||"笔记",hpath:M.hPath})),m=t(b);if(m&&await o(m.id,m.title,"漫步",m.folder))return}N.capsule({source:"漫步",message:"当前知识库与人脉库暂无可漫游的文档",duration:2400,level:"warn",archive:!1})}catch(l){console.warn("[LvLaunchpad] 随机漫步查询失败:",l),N.capsule({source:"漫步",message:"随机漫步查询异常，请稍后重试",duration:2400,level:"warn",archive:!1})}finally{Cn=!1}}let An=!1,Hn="",Dn=0;function Nn(n,e){let t=n.split(/\r?\n/).map(o=>o.trim()).filter(Boolean);if(t.length>1&&t.every(o=>/^https?:\/\/\S+$/i.test(o)))return t.map(o=>`- **${e}** 🔗 [${o}](${o})`).join(`
`);if(/^https?:\/\/\S+$/i.test(n))return`- **${e}** 🔗 [${n}](${n})`;if(n.includes(`
`)){let o=n.split(/\r?\n/);return`- **${e}** 📋 剪贴速记：
`+o.map(l=>`  ${l.trim()?"> "+l:">"}`).join(`
`)}return`- **${e}** 📋 ${n}`}async function Ua(){try{let e=(typeof u<"u"?u.require?.("electron"):null)?.clipboard?.readImage?.();if(!e||typeof e.isEmpty=="function"&&e.isEmpty())return null;let t=typeof e.toPNG=="function"?e.toPNG():null,o=globalThis.Buffer;if(!t||!o?.from)return null;let l=String(o.from(t).toString("base64")||"");if(!l)return null;let r=new V,i=`lv-clip-${`${r.getFullYear()}${String(r.getMonth()+1).padStart(2,"0")}${String(r.getDate()).padStart(2,"0")}-${String(r.getHours()).padStart(2,"0")}${String(r.getMinutes()).padStart(2,"0")}${String(r.getSeconds()).padStart(2,"0")}`}.png`;return(await fe("/api/file/putFile",{path:`/assets/${i}`,file:l,isDir:!1})).code!==0?null:`![剪贴图片](assets/${i})`}catch{return null}}async function zo(n,e,t){try{if(typeof y>"u")return null;let o=await new Promise((I,$)=>{let _=new FileReader;_.onload=()=>I(String(_.result||"")),_.onerror=()=>$(new Error("read failed")),_.readAsDataURL(n)});if(!o)return null;let l=await new Promise(I=>{let $=new Image;$.onload=()=>I($),$.onerror=()=>I(null),$.src=o});if(!l||!(l.naturalWidth>0))return null;let c=Math.min(1,1600/Math.max(l.naturalWidth,l.naturalHeight)),i=Math.max(1,Math.round(l.naturalWidth*c)),a=Math.max(1,Math.round(l.naturalHeight*c)),f=y.createElement("canvas");f.width=i,f.height=a;let s=f.getContext("2d");if(!s)return null;s.fillStyle="#ffffff",s.fillRect(0,0,i,a),s.drawImage(l,0,0,i,a);let x=f.toDataURL("image/jpeg",.85),b=x.slice(x.indexOf(",")+1);if(!b)return null;let m=`lv-lifelog-${e}-${String(t).padStart(2,"0")}.jpg`;return(await fe("/api/file/putFile",{path:`/assets/${m}`,file:b,isDir:!1})).code!==0?null:{path:`assets/${m}`,thumb:x}}catch{return null}}function Va(n,e){ct({icon:"💾",title:"联合备份 · 导出",badgeHtml:'<span class="lv-qw-badge">将读取各插件灾备快照</span>',bodyHtml:'<div class="lv-restore-warn">将生成全生态联合备份文件。备份只在本次罗盘确认按钮点击后执行。</div>',primaryLabel:"确认导出",onSave:async(t,o,l,r)=>{try{let c=n(r),i=await e(c),a=JSON.stringify(i,null,2),f=i.failed?.length??0;if(Oe()){let m=`/temp/xiaolv-backup-${ot()}.json`,M=new TextEncoder().encode(a),I="",$=32768;for(let S=0;S<M.length;S+=$){let v=M.subarray(S,S+$);for(let g=0;g<v.length;g++)I+=String.fromCharCode(v[g])}let _=btoa(I);if(!_)throw new Error("backup encode failed");if(typeof FormData<"u"&&typeof Blob<"u"&&typeof Ue=="function"){let S=new FormData;S.append("path",m),S.append("isDir","false"),S.append("file",new Blob([a],{type:"application/json;charset=utf-8"}),`xiaolv-backup-${ot()}.json`),await yt(S)}else{let S=await fe("/api/file/putFile",{path:m,file:_,isDir:!1});if(S.code!==0)throw new Error(S.msg||"putFile failed")}o(),N.capsule({source:"联合备份",message:`备份已写入工作空间 ${m}${f?`（${f} 项失败）`:""}`,duration:4200,level:f?"warn":"success",archive:!1});return}let s=new Blob([a],{type:"application/json;charset=utf-8"}),x=URL.createObjectURL(s),b=y.createElement("a");b.href=x,b.download=`xiaolv-ecosystem-backup-${ot()}.json`,y.body.appendChild(b),b.click(),b.remove(),Ee(()=>URL.revokeObjectURL(x),1e3),o(),N.capsule({source:"联合备份",message:f>0?`联合备份已导出（${f} 项失败，请核对清单）`:"联合备份已导出",duration:3600,level:f>0?"warn":"success",archive:!1})}catch{N.capsule({source:"联合备份",message:"导出失败：请重新点击罗盘确认按钮",duration:3200,level:"error",archive:!1})}}})}function Ya(n,e,t){ct({icon:"♻️",title:"联合备份 · 恢复",badgeHtml:'<span class="lv-qw-badge">将覆盖当前各插件数据</span>',bodyHtml:'<div class="lv-restore-warn">⚠️ 恢复会用备份包中的数据<strong>覆盖</strong>各插件当前数据，请确认已了解影响。</div><div class="lv-restore-pick"><button type="button" class="lv-qw-tag-chip lv-restore-pick-btn">📂 选择备份文件 (.json)</button><input type="file" class="lv-restore-input" accept=".json,application/json,text/plain,application/octet-stream" style="display:none;" /></div><div class="lv-restore-summary" style="display:none;"></div>',primaryLabel:"确认恢复并覆盖",onSave:async(f,s,x,b)=>{let m=typeof y<"u"?y.querySelector("#lv-quick-workspace-mask .lv-restore-input"):null,M=t||m?.files?.[0];if(!M){N.capsule({source:"联合备份",message:"请先选择备份文件（.json）",duration:2200,level:"warn",archive:!1});return}let I=f?.textContent||"确认恢复并覆盖";f&&(f.textContent="恢复中…");try{let $=await M.text(),_=JSON.parse($),S=await e(_,n(b));s();let v=S.success.length,g=S.failed||[];N.capsule({source:"联合备份",message:g.length>0?`♻️ 恢复完成：${v} 个插件成功，${g.length} 项失败（${g.slice(0,3).join("、")}${g.length>3?"…":""}）`:`♻️ 恢复完成：${v} 个插件数据已回灌`,duration:4200,level:g.length>0?"warn":"success",archive:!1})}catch{f&&(f.textContent=I),N.capsule({source:"联合备份",message:"恢复失败：文件解析或写入异常，请确认是本生态导出的备份包",duration:3200,level:"error",archive:!1})}}});let o=typeof y<"u"?y.getElementById("lv-quick-workspace-mask"):null,l=o?.querySelector(".lv-restore-pick-btn"),r=o?.querySelector(".lv-restore-input"),c=o?.querySelector(".lv-restore-summary"),i=o?.querySelector(".lv-qw-btn-primary");i&&(i.disabled=!0),l?.addEventListener("click",()=>{ie(6),r?.click()});let a=f=>{!f||!c||f.text().then(s=>{let x=JSON.parse(s),b=Object.keys(x?.plugins||{}),m=Array.isArray(x?.failed)?x.failed.length:0,M=String(x?.exportedAt||"").replace("T"," ").slice(0,19);c.style.display="flex",c.innerHTML=`📦 ${A(String(x?.ecosystem||"?"))} 备份 · 导出于 ${A(M||"未知时间")} · 含 <strong>${b.length}</strong> 个插件数据${m>0?` · 导出时 ${m} 项失败`:""}${b.length?`<br><span style="opacity:.75;">${A(b.slice(0,6).join(" · "))}${b.length>6?" …":""}</span>`:""}`,i&&(i.disabled=!1)}).catch(()=>{c.style.display="flex",c.textContent="⚠️ 无法解析该文件：不是合法的小驴灾备包（.json）",i&&(i.disabled=!0)})};r?.addEventListener("change",()=>a(r.files?.[0])),t&&a(t)}function Qa(n,e){return typeof y>"u"?Promise.resolve(!1):new Promise(t=>{let o=!1,l=`lv-confirm-${V.now()}-${Math.random().toString(36).slice(2,6)}`,r=y.createElement("div");r.className="b3-dialog__container lv-dialog",r.style.zIndex="100001",r.innerHTML=`
            <div class="b3-dialog" style="max-width: 420px; width: 90vw;">
                <div class="b3-dialog__header">
                    <div class="b3-dialog__title">${A(n)}</div>
                    <button class="b3-dialog__close" type="button" aria-label="关闭"><svg><use xlink:href="#iconClose"></use></svg></button>
                </div>
                <div class="b3-dialog__content" style="padding: 16px 20px; line-height: 1.6; font-size: 13px; color: var(--b3-theme-on-surface); white-space: pre-wrap;">${A(e)}</div>
                <div class="b3-dialog__action">
                    <button class="b3-button b3-button--cancel" type="button">取消</button>
                    <button class="b3-button b3-button--text" type="button">确认</button>
                </div>
            </div>
        `;let c=null,i=f=>{if(!o){o=!0;try{c?.()}catch{}c=null,y.removeEventListener("keydown",a,!0),r.remove(),t(f)}},a=f=>{f.isComposing||f.keyCode===229||(f.key==="Escape"?(f.preventDefault(),f.stopPropagation(),i(!1)):f.key==="Enter"&&(f.preventDefault(),i(!0)))};c=De.push({id:l,type:"dialog",layer:"modal",dismiss:()=>(i(!1),!0)}),y.addEventListener("keydown",a,!0),r.querySelector(".b3-dialog__close")?.addEventListener("click",()=>i(!1)),r.querySelector(".b3-button--cancel")?.addEventListener("click",()=>i(!1)),r.querySelector(".b3-button--text")?.addEventListener("click",()=>i(!0)),wt(r,()=>i(!1)),y.body.appendChild(r)})}function Ga(n,e,t=""){return typeof y>"u"?Promise.resolve(null):new Promise(o=>{let l=!1,r=`lv-prompt-${V.now()}-${Math.random().toString(36).slice(2,6)}`,c=y.createElement("div");c.className="b3-dialog__container lv-dialog",c.style.zIndex="100001",c.innerHTML=`
            <div class="b3-dialog" style="max-width: 440px; width: 90vw;">
                <div class="b3-dialog__header">
                    <div class="b3-dialog__title">${A(n)}</div>
                    <button class="b3-dialog__close" type="button" aria-label="关闭"><svg><use xlink:href="#iconClose"></use></svg></button>
                </div>
                <div class="b3-dialog__content" style="padding: 16px 20px; line-height: 1.5; font-size: 12.5px; color: var(--b3-theme-on-surface);">
                    <div style="margin-bottom: 8px;">${A(e)}</div>
                    <input type="text" class="b3-text-field fn__block" value="${A(t)}" style="width: 100%; box-sizing: border-box; padding: 6px 10px; font-size: 13px;" />
                </div>
                <div class="b3-dialog__action">
                    <button class="b3-button b3-button--cancel" type="button">取消</button>
                    <button class="b3-button b3-button--text" type="button">确定</button>
                </div>
            </div>
        `;let i=c.querySelector("input"),a=null,f=x=>{if(!l){l=!0;try{a?.()}catch{}a=null,y.removeEventListener("keydown",s,!0),c.remove(),o(x)}},s=x=>{x.isComposing||x.keyCode===229||(x.key==="Escape"?(x.preventDefault(),x.stopPropagation(),f(null)):x.key==="Enter"&&(x.preventDefault(),f(i?.value.trim()??null)))};a=De.push({id:r,type:"dialog",layer:"modal",dismiss:()=>(f(null),!0)}),y.addEventListener("keydown",s,!0),c.querySelector(".b3-dialog__close")?.addEventListener("click",()=>f(null)),c.querySelector(".b3-button--cancel")?.addEventListener("click",()=>f(null)),c.querySelector(".b3-button--text")?.addEventListener("click",()=>f(i?.value.trim()??null)),wt(c,()=>f(null)),y.body.appendChild(c),Ee(()=>{i?.focus(),i?.select()},50)})}function Pn(n,e,t){let o=!!t?.manual,l=je(),r=xt(),c=Ie(),i=c?.getItem(Yt),a=i==="current"&&r?"current":i==="custom"&&l.quickNoteDocumentId?.trim()?"custom":"daily",f=()=>a==="current"&&r?`目标: ${r.title.slice(0,14)} ↻`:a==="custom"?"目标: 指定文档 ↻":"目标: 今日日记 ↻",s=()=>`入库格式：时间戳 + 引用块，追加至${a==="daily"?"今日日记":a==="current"&&r?`《${r.title.slice(0,14)}》`:"指定文档"}`;ct({icon:"📋",title:o?"剪贴入库 · 手动粘贴":"剪贴入库 · 长内容预览",badgeHtml:`${o?"":`${n.length} 字 · `}<button type="button" class="lv-qw-badge lv-qw-badge-btn lv-qw-clip-target-btn" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${A(f())}</button>`,bodyHtml:`<textarea class="lv-qw-textarea b3-text-field" placeholder="${o?Oe()?"当前环境无法自动读取剪贴板，请长按屏幕粘贴内容到这里...":"当前环境无法自动读取剪贴板，请长按 / Ctrl+V 粘贴内容到这里...":"确认或编辑剪贴内容后入库..."}" rows="8"></textarea><div class="lv-qw-preview-tag lv-qw-clip-hint" style="margin-top:6px;">${A(s())}</div>`,primaryLabel:"保存入库",showCharCount:!0,onSave:async(b,m)=>{let I=((typeof y<"u"?y.querySelector("#lv-quick-workspace-mask textarea"):null)?.value||"").trim();if(!I){N.capsule({source:"剪贴板",message:"内容为空，已取消入库",duration:1800,archive:!1});return}let $=b?.textContent||"保存入库";b&&(b.textContent="入库中…");try{let _=a==="current"&&r?r.id:a==="custom"&&l.quickNoteDocumentId?l.quickNoteDocumentId.trim():"",S;if(_){let v=await fe("/api/block/appendBlock",{data:`${Nn(I,e)}
`,dataType:"markdown",parentID:_}),g=kn(v.data);S={ok:v.code===0,msg:v.msg,docId:g.docId||_,blockId:g.blockId}}else S=await tt(Nn(I,e));if(S.ok){Hn=n,Dn=V.now(),m();let v=I.replace(/[\r\n\t]+/g," ").slice(0,22),g=S.blockId||S.docId,E=a==="daily"?"日记":a==="current"&&r?`《${r.title.slice(0,14)}》`:"指定文档";N.capsule({source:"剪贴板",message:`📋 已存入${E}: ${v}${I.length>22?"…":""}`,duration:3200,level:"success",archive:!1,action:{label:"定位",onClick:()=>{g?We(g):Ze()}}});try{ut().record({category:"clip",source:"罗盘",title:`剪贴入库: ${v}`,detail:I.slice(0,120),linkBlockId:g})}catch{}}else b&&(b.textContent="重试保存"),N.capsule({source:"剪贴板",message:`记录失败: ${S.msg||"无法写入今日日记"}`,duration:3e3,level:"error"})}catch{b&&(b.textContent=$),N.capsule({source:"剪贴板",message:"入库异常，请稍后重试",duration:2800,level:"warn"})}}});let x=typeof y<"u"?y.getElementById("lv-quick-workspace-mask"):null;x?.querySelector(".lv-qw-clip-target-btn")?.addEventListener("click",()=>{ie(6),a==="daily"?a=r?"current":l.quickNoteDocumentId?.trim()?"custom":"daily":a==="current"?a=l.quickNoteDocumentId?.trim()?"custom":"daily":a="daily";try{c?.setItem(Yt,a)}catch{}let b=x?.querySelector(".lv-qw-clip-target-btn");b&&(b.textContent=f());let m=x?.querySelector(".lv-qw-clip-hint");m&&(m.textContent=s())}),!o&&n&&u.setTimeout(()=>{try{let b=y.querySelector("#lv-quick-workspace-mask textarea");b&&(b.value=n,b.dispatchEvent(new Ae("input")))}catch{}},70)}async function nn(){if(!An){An=!0,ve(),pe();try{let n="",e=!1;try{typeof ze<"u"&&ze.clipboard&&typeof ze.clipboard.readText=="function"&&(n=await ze.clipboard.readText())}catch{e=!0}let t=typeof u<"u"?u.require?.("electron"):null;if(!n&&t?.clipboard?.readText)try{n=t.clipboard.readText()}catch{}n=n?n.trim():"";let o=new V,l=`${String(o.getHours()).padStart(2,"0")}:${String(o.getMinutes()).padStart(2,"0")}`;if(!n){let i=await Ua();if(i){let a=await tt(`- **${l}** 🖼️ ${i}`);if(a.ok){let f=a.blockId||a.docId;N.capsule({source:"剪贴板",message:"🖼️ 剪贴板图片已存入 assets 并写入日记",duration:3200,level:"success",archive:!1,action:{label:"看日记",onClick:()=>{f?We(f):Ze()}}});try{ut().record({category:"clip",source:"罗盘",title:"剪贴图片入库",linkBlockId:f})}catch{}return}N.capsule({source:"剪贴板",message:"图片已存入 assets，但写入日记失败，请手动插入",duration:3e3,level:"warn",archive:!1});return}try{if(t?.clipboard?.readImage&&!t.clipboard.readImage().isEmpty?.()){N.capsule({source:"剪贴板",message:"🖼️ 检测到剪贴板图片，但当前环境不支持自动存图",duration:2400,level:"warn",archive:!1});return}}catch{}if(e){Pn("",l,{manual:!0});return}N.capsule({source:"剪贴板",message:"📋 剪贴板为空或未授权读取",duration:2200,level:"warn",archive:!1});return}let r=V.now();if(n===Hn&&r-Dn<5e3){N.capsule({source:"剪贴板",message:"📋 刚刚已存入相同剪贴内容，避免重复写入",duration:1800,archive:!1});return}if(n.length>300){Pn(n,l);return}let c=await tt(Nn(n,l));if(c.ok){Hn=n,Dn=r;let i=n.replace(/[\r\n\t]+/g," ").slice(0,22),a=c.blockId||c.docId;N.capsule({source:"剪贴板",message:`📋 已存入日记: ${i}${n.length>22?"…":""}`,duration:3200,level:"success",archive:!1,action:{label:"看日记",onClick:()=>{a?We(a):Ze()}}});try{ut().record({category:"clip",source:"罗盘",title:`剪贴入库: ${i}`,detail:n.slice(0,120),linkBlockId:a})}catch{}}else N.capsule({source:"剪贴板",message:`记录失败: ${c.msg||"无法写入今日日记"}`,duration:3e3,level:"error"})}finally{An=!1}}}let bt=null;function ct(n){if(typeof y>"u")return null;if(ve(),pe(),bt){try{bt()}catch{}bt=null}let e=y.getElementById("lv-quick-workspace-mask");if(e)try{typeof e.__lvCleanup=="function"?e.__lvCleanup():e.remove()}catch{}vn();let t=y.createElement("div");t.id="lv-quick-workspace-mask",t.className="lv-qw-mask",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true");let o=n.secondaryLabel?`<button type="button" class="lv-qw-btn lv-qw-btn-secondary" title="Ctrl+Shift+Enter">${A(n.secondaryLabel)}</button>`:"",l=n.showCharCount?'<span class="lv-qw-char-count">0 字</span>':"";t.innerHTML=`<div class="lv-qw-card"><div class="lv-qw-head"><div class="lv-qw-title-wrap"><span class="lv-qw-icon">${n.icon}</span><span class="lv-qw-title">${A(n.title)}</span>${n.badgeHtml}</div><button type="button" class="lv-qw-close" aria-label="关闭">✕</button></div><div class="lv-qw-body">${n.bodyHtml}</div><div class="lv-qw-foot"><div class="lv-qw-tip-wrap"><span class="lv-qw-tip">${n.secondaryLabel?Oe()?`点「${A(n.secondaryLabel)}」可连续记录`:"Ctrl+Enter/S 保存 · Ctrl+Shift+Enter 续记 · Esc":Oe()?"点「保存」入库 · 点 ✕ 关闭":"Ctrl+Enter/S 保存 · Esc 取消"}</span>${l}</div><div class="lv-qw-actions"><button type="button" class="lv-qw-btn lv-qw-btn-cancel">取消</button>${o}<button type="button" class="lv-qw-btn lv-qw-btn-primary">${A(n.primaryLabel)}</button></div></div></div>`;let r=!1,c=!1,i,a=()=>{if(!c){c=!0,bt===a&&(bt=null);try{n.onBeforeClose?.()}catch{}if(i){try{i()}catch{}i=void 0}try{De.pop("lv-quick-workspace-modal")}catch{}try{t.querySelectorAll(".lv-qw-doc-picker-modal").forEach(S=>S.remove())}catch{}try{t.remove()}catch{}try{y.querySelectorAll(".lv-qw-lightbox").forEach(S=>S.remove())}catch{}u.removeEventListener("keydown",m,!0)}};t.__lvCleanup=a,bt=a;let f=()=>{let S=typeof y<"u"?y.querySelector(".lv-qw-lightbox"):null;if(S){try{S.remove()}catch{}return!0}let v=t.querySelector(".lv-qw-doc-picker-modal");if(v){try{v.remove()}catch{}return!0}let g=t.querySelector(".lv-qw-add-cat-row");if(g){let E=g.querySelector(".lv-qw-add-cat-cancel");if(E&&typeof E.click=="function")try{E.click()}catch{}else try{g.remove()}catch{}return!0}return!1};try{De.push({id:"lv-quick-workspace-modal",type:"dialog",layer:"modal",dismiss:()=>f()?"keep":(a(),!0)})}catch{}let s=t.querySelector(".lv-qw-btn-primary"),x=t.querySelector(".lv-qw-btn-secondary"),b=async(S,v)=>{if(!r){r=!0,s&&(s.disabled=!0),x&&(x.disabled=!0);try{await n.onSave(S?x:s,a,S,v)}finally{r=!1,t.isConnected&&(s&&(s.disabled=!1),x&&(x.disabled=!1))}}};t.querySelector(".lv-qw-close")?.addEventListener("click",a),t.querySelector(".lv-qw-btn-cancel")?.addEventListener("click",a),s?.addEventListener("click",S=>{b(!1,S)}),x?.addEventListener("click",S=>{b(!0,S)}),wt(t,a);let m=S=>{if(!(S.isComposing||S.keyCode===229)){if(S.key==="Escape"){if(S.defaultPrevented)return;let v=De?.top?.();if(v&&v.id!=="lv-quick-workspace-modal")return;let g=y.querySelector(".lv-qw-lightbox");if(g){S.preventDefault(),S.stopPropagation();try{g.remove()}catch{}return}let E=t.querySelector(".lv-qw-doc-picker-modal");if(E){S.preventDefault(),S.stopPropagation();try{E.remove()}catch{}return}if(t.querySelector(".lv-qw-add-cat-row"))return;S.preventDefault(),S.stopPropagation(),a()}else if((S.ctrlKey||S.metaKey)&&(S.key==="Enter"||S.key==="s"||S.key==="S")){if(S.isComposing||S.keyCode===229)return;S.preventDefault(),S.stopPropagation(),b(!!(S.shiftKey&&n.secondaryLabel),S)}}};if(u.addEventListener("keydown",m,!0),y.body.appendChild(t),typeof u<"u"&&u.visualViewport){let S=()=>{let v=u.visualViewport;if(!v||!t.isConnected)return;let g=Math.max(0,u.innerHeight-(v.offsetTop+v.height));t.style.paddingBottom=g>80?`${g+12}px`:""};u.visualViewport.addEventListener("resize",S),i=()=>u.visualViewport?.removeEventListener("resize",S)}let M=t.querySelector("textarea"),I=t.querySelector(".lv-qw-char-count"),$=()=>{I&&M&&(I.textContent=`${M.value.length} 字`)},_=()=>{if(M)try{M.style.height="auto";let S=280;M.style.overflowY=M.scrollHeight>S?"auto":"hidden",M.style.height=`${Math.min(M.scrollHeight,S)}px`}catch{}};return M?.addEventListener("input",()=>{$(),_()}),u.setTimeout(()=>{M&&(M.focus(),$(),_())},60),t}async function yt(n){let e=await Ue("/api/file/putFile",{method:"POST",body:n}),t=await e.json().catch(()=>null);if(!e.ok||!t||t.code!==0)throw new Error(`putFile failed (HTTP ${e.status}${t&&t.code!==0?`, code ${t.code}`:""})`)}function Qe(n=""){let e=je(),t=xt(),o=Ie(),l=o?.getItem(Yt),r=l==="current"&&t?"current":l==="custom"&&e.quickNoteDocumentId?.trim()||e.quickNoteDocumentId?.trim()&&l!=="daily"?"custom":"daily",c=e.quickNoteNotebookId||e.lifeLogNotebookId||"",i=e.quickNoteDocumentId?.trim()||"",a=e.quickNoteDocumentTitle?.trim()||"",f=()=>r==="current"&&t?`目标: ${t.title.slice(0,12)} ↻`:r==="custom"?`目标: ${(a||"指定文档").slice(0,12)} ↻`:"目标: 今日日记 ↻",s=null,x=0,b=null,m=!1,M=()=>{if(b!==null){try{Ce(b)}catch{}b=null}m=!1},I=()=>{if(b!==null){try{Ce(b)}catch{}b=null}if(!(!m||!s)){m=!1;try{s.value?(o?.setItem(Je,s.value),o?.setItem(Lt,String(V.now()))):(o?.removeItem(Je),o?.removeItem(Lt))}catch{}}},$=()=>{if(m=!0,b!==null)try{Ce(b)}catch{}let P=typeof u<"u"&&typeof u.setTimeout=="function"?u.setTimeout:Ee;b=Number(P(()=>{b=null,I()},300))},_=()=>wo(Tt(yn())),S=_(),v=t?'<button type="button" class="lv-qw-tag-chip" data-insert="doclink" title="插入当前文档双链">📎 当前文档</button>':"",g=[],E=e.quickNoteAttachMode==="local-link"?"local-link":"assets",z=ct({icon:"⚡",title:"一键记事",showCharCount:!0,badgeHtml:`<button type="button" class="lv-qw-badge lv-qw-badge-btn" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${A(f())}</button>`,bodyHtml:`
            <div class="lv-qw-nb-row" style="${r==="daily"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📔 日记本</span>
                <select class="lv-qw-nb-select"><option value="">✨ 自动识别默认日记本</option></select>
            </div>
            <div class="lv-qw-custom-doc-row" style="${r==="custom"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📄 指定文档</span>
                <span class="lv-qw-custom-doc-name" title="${a||""}">${A(a||(i?"已选文档":"尚未设定指定文档"))}</span>
                <div class="lv-qw-custom-doc-btns">
                    ${t?`<button type="button" class="lv-qw-tag-chip lv-qw-bind-cur-btn" title="将当前打开的《${A(t.title)}》设为指定文档">📎 设为当前</button>`:""}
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
            <textarea class="lv-qw-textarea b3-text-field" placeholder="${Oe()?"记录想法或待办...":"记录想法或待办... (Ctrl+Enter 保存，Tab 缩进，支持列表续行/拖拽/粘贴)"}" rows="5"></textarea>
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
            ${S}
        `,primaryLabel:"保存入库",secondaryLabel:"保存并继续",onBeforeClose:I,onSave:async(P,U,te)=>{I();let d=s?.value?.trim()||"";if(!d&&g.length===0){N.capsule({source:"一键记事",message:"请输入记事内容或添加附件",duration:1800,archive:!1}),s?.focus();return}if(r==="custom"&&!i){N.capsule({source:"一键记事",message:"请先指定目标文档",duration:2400,level:"warn",archive:!1}),ae(B=>{i=B.id,a=B.content,Te({quickNoteDocumentId:i,quickNoteDocumentTitle:a}),R()});return}let H=P?.textContent||"保存入库";P&&(P.textContent=g.length>0?"处理附件中…":"保存中…");try{let B=[];if(g.length>0){let G=new V,h=k=>String(k).padStart(2,"0"),p=`${G.getFullYear()}${h(G.getMonth()+1)}${h(G.getDate())}-${h(G.getHours())}${h(G.getMinutes())}${h(G.getSeconds())}`;for(let k=0;k<g.length;k++){let w=g[k];if(w)if(w.mode==="assets"){let T=w.name.includes(".")?w.name.split(".").pop():w.type==="image"?"png":w.type==="video"?"mp4":"bin",D=`lv-qn-${p}-${k}-${Math.random().toString(36).slice(2,6)}.${T}`;try{let O=new FormData;O.append("path",`/data/assets/${D}`),O.append("file",w.file,D),O.append("isDir","false"),await yt(O),w.type==="image"?B.push(`![${w.name}](assets/${D})`):w.type==="video"?B.push(`<video controls src="assets/${D}" style="max-width:100%; border-radius:8px;"></video>`):B.push(`[📎 ${w.name}](assets/${D})`)}catch(O){console.warn("[LvQuickNote] 附件写入 assets 失败:",O)}}else{let T=w.localPath||w.file.path||"";if(T){let D=T.replace(/\\/g,"/"),O=D.startsWith("/")?`file://${D}`:`file:///${D}`;w.type==="image"?B.push(`![${w.name}](${O})`):w.type==="video"?B.push(`<video controls src="${O}" style="max-width:100%; border-radius:8px;"></video>
[📹 本地视频: ${w.name}](${O})`):B.push(`[📎 本地文件: ${w.name}](${O})`)}else{let D=w.name.includes(".")?w.name.split(".").pop():"bin",O=`lv-qn-${p}-${k}-${Math.random().toString(36).slice(2,6)}.${D}`;try{let oe=new FormData;oe.append("path",`/data/assets/${O}`),oe.append("file",w.file,O),oe.append("isDir","false"),await yt(oe),B.push(w.type==="image"?`![${w.name}](assets/${O})`:`[📎 ${w.name}](assets/${O})`)}catch{}}}}}let L=[d,...B].filter(Boolean).join(`

`),C=r==="current"&&t?t.id:r==="custom"&&i?i:"",Z;if(C){let G=await fe("/api/block/appendBlock",{data:`${L}
`,dataType:"markdown",parentID:C}),h=kn(G.data);Z={ok:G.code===0,msg:G.msg,docId:h.docId||C,blockId:h.blockId}}else Z=await tt(`${L}
`,c||e.quickNoteNotebookId);if(Z.ok){M();try{o?.removeItem(Je),o?.removeItem(Lt)}catch{}let G=(d.split(/\r?\n/)[0]||(g[0]?.name?`[附件] ${g[0].name}`:"记事")).replace(/[\r\n\t]+/g," ").trim().slice(0,30);ho(yn(),G,Z.blockId);let h=Z.blockId||Z.docId;try{ut().record({category:"note",source:"一键记事",title:G,linkBlockId:h})}catch{}if(g.forEach(p=>{if(p.previewUrl)try{URL.revokeObjectURL(p.previewUrl)}catch{}}),g.length=0,be(),te){x+=1,s&&(s.value="",s.dispatchEvent(new Ae("input")),s.focus()),M();let p=z?.querySelector(".lv-qw-draft-hint");p&&(p.style.display="none");let k=z?.querySelector(".lv-qw-recent-strip");k&&(k.outerHTML=_()),P&&(P.textContent=x>1?`✓ 已存 ${x} 条，继续`:"✓ 已存，继续记"),u.setTimeout(()=>{P&&P.isConnected&&(P.textContent=H)},1200),N.capsule({source:"一键记事",message:"⚡ 已入库，可继续记录下一条",duration:1800,archive:!1})}else{U();let p=r==="current"&&t?t.title:r==="custom"?a||"指定文档":"今日日记";N.capsule({source:"一键记事",message:r==="daily"?"⚡ 已成功记入今日日记":`⚡ 已成功存入《${p}》`,duration:2600,level:"success",archive:!1,action:h?{label:"定位",onClick:()=>{We(h)}}:void 0})}}else P&&(P.textContent="重试保存"),N.capsule({source:"一键记事",message:`保存失败: ${Z.msg||"请检查内核状态"}`,duration:2800})}catch{P&&(P.textContent="重试保存"),N.capsule({source:"一键记事",message:"保存异常",duration:2800})}}});if(!z)return;s=z.querySelector(".lv-qw-textarea");let Y=z.querySelector(".lv-qw-badge-btn"),J=z.querySelector(".lv-qw-nb-row"),re=z.querySelector(".lv-qw-nb-select"),Q=z.querySelector(".lv-qw-custom-doc-row"),j=z.querySelector(".lv-qw-custom-doc-name"),ne=z.querySelector(".lv-qw-draft-hint"),R=()=>{j&&(j.textContent=a||(i?"已选文档":"尚未设定指定文档"),j.title=a||""),Y&&(Y.textContent=f())};i&&!a&&fe("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE id = '${i.replace(/'/g,"''")}' AND type='d' LIMIT 1`}).then(P=>{P.code===0&&Array.isArray(P.data)&&P.data[0]?.content&&(a=String(P.data[0].content).trim(),R())}),z.querySelector(".lv-qw-bind-cur-btn")?.addEventListener("click",()=>{t&&(i=t.id,a=t.title,Te({quickNoteDocumentId:i,quickNoteDocumentTitle:a}),R(),ie(8),N.capsule({source:"一键记事",message:`已设定指定文档为《${t.title}》`,duration:2200,archive:!1}))});let ae=P=>{let U=z.querySelector(".lv-qw-card");if(!U)return;let te=U.querySelector(".lv-qw-doc-picker-modal");if(te){te.remove();return}let d=y.createElement("div");d.className="lv-qw-doc-picker-modal",d.innerHTML=`
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <strong style="font-size:12px;color:var(--lv-lp-text);">🔍 选取指定目标文档</strong>
                <button type="button" class="lv-qw-doc-picker-close" aria-label="关闭选取" title="关闭 (Esc)" style="border:none;background:transparent;cursor:pointer;color:var(--lv-lp-text-sub);font-size:14px;padding:4px 8px;min-width:32px;min-height:32px;border-radius:5px;">✕</button>
            </div>
            <input type="text" class="lv-qw-doc-search-input" placeholder="输入关键词搜索文档..." autofocus />
            <div class="lv-qw-doc-results"></div>
        `;let H=d.querySelector(".lv-qw-doc-search-input"),B=d.querySelector(".lv-qw-doc-results"),L=()=>{d.remove()};d.querySelector(".lv-qw-doc-picker-close")?.addEventListener("click",L);let C=async G=>{if(!B)return;let h=G.replace(/['\\%_]/g,"").trim(),k=`SELECT id, content, hpath FROM blocks WHERE type='d' ${h?`AND content LIKE '%${h}%'`:""} AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' ORDER BY updated DESC LIMIT 8`;try{let w=await fe("/api/query/sql",{stmt:k});if(!d.isConnected)return;w.code===0&&Array.isArray(w.data)&&w.data.length>0?(B.innerHTML=w.data.map(T=>`
                        <button type="button" class="lv-qw-doc-item" data-id="${A(T.id)}" data-title="${A(T.content||"未命名")}">
                            <span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">📄 ${A(T.content||"未命名")}</span>
                            <small style="color:var(--lv-lp-text-sub);margin-left:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px;">${A(T.hpath||"")}</small>
                        </button>
                    `).join(""),B.querySelectorAll(".lv-qw-doc-item").forEach(T=>{T.addEventListener("click",()=>{let D=T.getAttribute("data-id")||"",O=T.getAttribute("data-title")||"";P({id:D,content:O}),L()})})):B.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">未找到相关文档</div>'}catch{B&&(B.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索失败</div>')}},Z=null;H?.addEventListener("input",()=>{Z&&Ce(Z),Z=u.setTimeout(()=>{C(H.value)},120)}),U.appendChild(d),C(""),u.setTimeout(()=>H?.focus(),40)};z.querySelector(".lv-qw-pick-doc-btn")?.addEventListener("click",()=>{ie(6),ae(P=>{i=P.id,a=P.content,Te({quickNoteDocumentId:i,quickNoteDocumentTitle:a}),R(),N.capsule({source:"一键记事",message:`已设定指定文档为《${P.content}》`,duration:2200,archive:!1})})});let K=z.querySelector(".lv-qw-hidden-file-input"),X=z.querySelector(".lv-qw-attach-list"),de=z.querySelectorAll(".lv-qw-mode-pill");de.forEach(P=>{P.addEventListener("click",()=>{let U=P.getAttribute("data-attach-mode");U&&U!==E&&(E=U,de.forEach(te=>te.classList.toggle("is-active",te.getAttribute("data-attach-mode")===U)),Te({quickNoteAttachMode:U}),g.forEach(te=>{te.mode=U}),be(),ie(6),N.capsule({source:"一键记事",message:U==="assets"?"已切换：存入知识库 (assets 跨端漫游)":"已切换：插入对应链接 (file:// 本地直链)",duration:1800,archive:!1}))})});let be=()=>{if(X){if(g.length===0){X.style.display="none",X.innerHTML="";return}X.style.display="flex",X.innerHTML=g.map(P=>`
            <div class="lv-qw-attach-chip" data-att-id="${P.id}">
                ${P.previewUrl?`<img class="lv-qw-attach-thumb" src="${P.previewUrl}" alt="${A(P.name)}" />`:`<span style="font-size:14px;">${P.type==="video"?"📹":"📎"}</span>`}
                <span class="lv-qw-attach-name" title="${A(P.name)}">${A(P.name)}</span>
                <small class="lv-qw-attach-size">${P.sizeStr}</small>
                <button type="button" class="lv-qw-item-mode-btn" data-toggle="${P.id}" title="点击切换此文件的插入模式">${P.mode==="assets"?"💾 知识库":"🔗 本地链"}</button>
                <button type="button" class="lv-qw-attach-remove" data-del="${P.id}" title="移除附件">✕</button>
            </div>
        `).join(""),X.querySelectorAll("[data-toggle]").forEach(P=>{P.addEventListener("click",U=>{U.stopPropagation();let te=P.getAttribute("data-toggle"),d=g.find(H=>H.id===te);d&&(d.mode=d.mode==="assets"?"local-link":"assets",be())})}),X.querySelectorAll("[data-del]").forEach(P=>{P.addEventListener("click",U=>{U.stopPropagation();let te=P.getAttribute("data-del"),d=g.findIndex(H=>H.id===te);if(d>=0){let H=g[d];if(H&&H.previewUrl)try{URL.revokeObjectURL(H.previewUrl)}catch{}g.splice(d,1),be()}})})}},xe=P=>{for(let U of P){let te=U.type.startsWith("image/")?"image":U.type.startsWith("video/")?"video":"file",d=String(U.path||""),H=U.size>1024*1024?`${(U.size/(1024*1024)).toFixed(1)}MB`:`${Math.round(U.size/1024)}KB`,B=te==="image"?URL.createObjectURL(U):void 0;g.push({id:`att-${V.now()}-${Math.random().toString(36).slice(2,6)}`,file:U,name:U.name,sizeStr:H,type:te,mode:E,localPath:d,previewUrl:B})}be(),ie(8)};z.querySelector(".lv-qw-btn-img")?.addEventListener("click",()=>{K&&(K.accept="image/*",K.click())}),z.querySelector(".lv-qw-btn-video")?.addEventListener("click",()=>{K&&(K.accept="video/*",K.click())}),z.querySelector(".lv-qw-btn-file")?.addEventListener("click",()=>{K&&(K.accept="*/*",K.click())}),K?.addEventListener("change",()=>{K.files?.length&&(xe(Array.from(K.files)),K.value="")}),s?.addEventListener("dragover",P=>{P.preventDefault(),s.classList.add("is-dragover")}),s?.addEventListener("dragleave",()=>{s.classList.remove("is-dragover")}),s?.addEventListener("drop",P=>{P.preventDefault(),s.classList.remove("is-dragover"),P.dataTransfer?.files?.length&&(xe(Array.from(P.dataTransfer.files)),N.capsule({source:"一键记事",message:`📎 已拖入 ${P.dataTransfer.files.length} 个文件`,duration:1800,archive:!1}))}),s?.addEventListener("paste",P=>{P.clipboardData?.files?.length&&(xe(Array.from(P.clipboardData.files)),N.capsule({source:"一键记事",message:"📎 已添加剪贴板文件",duration:1800,archive:!1}))});let we=o?.getItem(Je);if(we&&s){if(s.value=we,ne){let P=Number(o?.getItem(Lt)||0),U=ne.querySelector(".lv-qw-draft-hint-text")||ne.querySelector("span");if(U&&P>0){let te=new V(P);U.textContent=`🌱 已恢复未保存草稿 · 存于 ${String(te.getHours()).padStart(2,"0")}:${String(te.getMinutes()).padStart(2,"0")}`}ne.style.display="flex"}}else n&&s&&(s.value=n);re&&(pt().then(P=>{!re.isConnected||!P.length||(re.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+P.map(U=>`<option value="${A(U.id)}" ${U.id===c?"selected":""}>📔 ${A(U.name)}</option>`).join(""))}).catch(()=>{}),re.addEventListener("change",()=>{c=re.value.trim(),Te({quickNoteNotebookId:c||void 0})})),z.querySelector(".lv-qw-draft-clear")?.addEventListener("click",()=>{M();try{o?.removeItem(Je),o?.removeItem(Lt)}catch{}s&&(s.value="",s.dispatchEvent(new Ae("input"))),M(),ne&&(ne.style.display="none"),s?.focus()}),z.addEventListener("click",P=>{P.target?.closest(".lv-qw-undo-btn")&&(P.stopPropagation(),ko(yn(),"一键记事",()=>{let te=z?.querySelector(".lv-qw-recent-strip");te&&(te.outerHTML=_())}))}),Y?.addEventListener("click",()=>{ie(6),r==="daily"?r=t?"current":"custom":r==="current"?r="custom":r="daily";try{o?.setItem(Yt,r)}catch{}Y.textContent=f(),J&&(J.style.display=r==="daily"?"flex":"none"),Q&&(Q.style.display=r==="custom"?"flex":"none")}),z.querySelector(".lv-qw-tags-row")?.addEventListener("click",P=>{let U=P.target?.closest(".lv-qw-tag-chip");if(!U||!s)return;let te=U.getAttribute("data-insert")||"";ie(6);let d=te;if(te==="time")d=`${String(new V().getHours()).padStart(2,"0")}:${String(new V().getMinutes()).padStart(2,"0")} `;else if(te==="date"){let L=new V;d=`${L.getFullYear()}-${String(L.getMonth()+1).padStart(2,"0")}-${String(L.getDate()).padStart(2,"0")} `}else te==="doclink"&&t&&(d=`[《${t.title}》](siyuan://blocks/${t.id}) `);let H=s.selectionStart??s.value.length,B=s.selectionEnd??s.value.length;s.value=s.value.slice(0,H)+d+s.value.slice(B),s.selectionStart=s.selectionEnd=H+d.length,s.dispatchEvent(new Ae("input")),s.focus();try{o?.setItem(Je,s.value)}catch{}}),s?.addEventListener("keydown",P=>{if(!(P.isComposing||P.keyCode===229)){if(P.key==="Tab"&&!P.shiftKey){P.preventDefault();let U=s.selectionStart??s.value.length,te=s.selectionEnd??s.value.length;s.value=s.value.slice(0,U)+"  "+s.value.slice(te),s.selectionStart=s.selectionEnd=U+2,s.dispatchEvent(new Ae("input"));return}if(P.key==="Enter"&&!P.ctrlKey&&!P.metaKey&&!P.shiftKey){let U=s.selectionStart,te=s.value,d=te.lastIndexOf(`
`,U-1)+1,H=te.slice(d,U),B=H.match(/^(\s*)(- \[[ x]\] |- |\* |\d+\. )/);if(B){if(P.preventDefault(),H.trim()===B[0].trim()){s.value=te.slice(0,d)+te.slice(U),s.selectionStart=s.selectionEnd=d,s.dispatchEvent(new Ae("input"));return}let L=`
`+(B[0].includes("[ ]")||B[0].includes("[x]")?`${B[1]}- [ ] `:B[0]);s.value=te.slice(0,U)+L+te.slice(s.selectionEnd),s.selectionStart=s.selectionEnd=U+L.length,s.dispatchEvent(new Ae("input"))}}}}),s?.addEventListener("input",$)}function At(){let n=je(),e=xt(),t=Ie(),o=n.lifeLogCategories?.length?[...n.lifeLogCategories]:[...fn],l=new Set(fn),r=o[0]||"日记",c=n.lifeLogNotebookId||"",i=0,a=!1,f=t?.getItem("lv-lifelog-target-mode"),s=f==="current"&&e?"current":f==="custom"&&n.lifeLogDocumentId?.trim()?"custom":"daily",x=n.lifeLogDocumentId?.trim()||"",b=n.lifeLogDocumentTitle?.trim()||"",m=()=>s==="current"&&e?`目标: ${e.title.slice(0,12)} ↻`:s==="custom"?`目标: ${(b||"指定文档").slice(0,12)} ↻`:"目标: 今日日记 ↻",M=[],I=n.quickNoteAttachMode==="local-link"?"local-link":"assets",$=()=>{let h=new V(V.now()-i*6e4);return`${String(h.getHours()).padStart(2,"0")}:${String(h.getMinutes()).padStart(2,"0")}`},_=()=>o.map(k=>{let w=!l.has(k)&&o.length>1?`<button type="button" class="lv-qw-cat-del" data-del-cat="${A(k)}" title="删除自定义分类">×</button>`:"";return`<span class="lv-qw-cat-pill"><button type="button" class="lv-qw-cat-chip ${k===r?"active":""}" data-cat="${A(k)}">${ma(k)} ${A(k)}</button>${w}</span>`}).join("")+(a?'<div class="lv-qw-add-cat-row" style="width:100%;"><input type="text" class="lv-qw-add-cat-input" placeholder="输入新分类名（如：运动、阅读）…" maxlength="12" /><button type="button" class="lv-qw-btn lv-qw-btn-primary lv-qw-add-cat-confirm" style="padding:4px 10px;font-size:11px;">添加</button><button type="button" class="lv-qw-btn lv-qw-add-cat-cancel" style="padding:4px 9px;font-size:11px;">取消</button></div>':'<button type="button" class="lv-qw-add-cat-btn" title="添加自定义分类">+ 自定义</button>'),S=()=>wo($a(),{catCounts:!0}),v=S(),g=e?'<button type="button" class="lv-qw-tag-chip" data-insert="doclink" title="插入当前文档双链">📎 当前文档</button>':"",E=null,z=null,Y=!1,J=()=>{if(z!==null){try{Ce(z)}catch{}z=null}Y=!1},re=()=>{if(z!==null){try{Ce(z)}catch{}z=null}if(!(!Y||!E)){Y=!1;try{E.value?(t?.setItem(et,E.value),t?.setItem(St,String(V.now()))):(t?.removeItem(et),t?.removeItem(St))}catch{}}},Q=()=>{if(Y=!0,z!==null)try{Ce(z)}catch{}let h=typeof u<"u"&&typeof u.setTimeout=="function"?u.setTimeout:Ee;z=Number(h(()=>{z=null,re()},300))},j=ct({icon:"📒",title:"LifeLog 流",showCharCount:!0,badgeHtml:`<button type="button" class="lv-qw-badge lv-qw-badge-btn lv-qw-ll-badge-target" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${A(m())}</button>`,bodyHtml:`
            <div class="lv-qw-nb-row" style="${s==="daily"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📔 日记本</span>
                <select class="lv-qw-nb-select lv-qw-ll-nb-select"><option value="">✨ 自动识别默认日记本</option></select>
            </div>
            <div class="lv-qw-custom-doc-row" style="${s==="custom"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📄 指定文档</span>
                <span class="lv-qw-custom-doc-name" title="${b||""}">${A(b||(x?"已选文档":"尚未设定指定文档"))}</span>
                <div class="lv-qw-custom-doc-btns">
                    ${e?`<button type="button" class="lv-qw-tag-chip lv-qw-bind-cur-btn" title="将当前打开的《${A(e.title)}》设为指定文档">📎 设为当前</button>`:""}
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
                ${g}
            </div>
            <textarea class="lv-qw-textarea b3-text-field" placeholder="${Oe()?"记录进展、状态或思考（点下方 📷 可添加照片）...":"记录进展、状态或思考... (Ctrl+Enter 记录，Tab 缩进，支持列表续行/拖拽/粘贴)"}" rows="5"></textarea>
            <div class="lv-qw-attach-bar">
                <div class="lv-qw-attach-triggers">
                    <button type="button" class="lv-qw-tag-chip lv-qw-btn-img lv-qw-photo-btn" title="添加本地图片 (PNG/JPG/GIF/WebP/SVG)">🖼️ 图片</button>
                    <button type="button" class="lv-qw-tag-chip lv-qw-btn-video" title="添加本地视频 (MP4/WebM/MOV/MKV)">📹 视频</button>
                    <button type="button" class="lv-qw-tag-chip lv-qw-btn-file" title="添加任意本地文件">📎 文件</button>
                    <input type="file" class="lv-qw-hidden-file-input" multiple style="display:none;" />
                </div>
                <div class="lv-qw-link-mode-group" title="电脑端插入方式：存入知识库 assets 跨端漫游，或仅插入本地路径 file:// 直链节省存储">
                    <button type="button" class="lv-qw-mode-pill ${I==="assets"?"is-active":""}" data-attach-mode="assets" title="【存入知识库】：将文件复制上传至思源 assets 目录，支持多端同步漫游">💾 存入知识库</button>
                    <button type="button" class="lv-qw-mode-pill ${I==="local-link"?"is-active":""}" data-attach-mode="local-link" title="【对应链接】：仅插入本地文件路径直链 (file:///)，不拷贝大文件，节省磁盘与流量">🔗 对应链接</button>
                </div>
            </div>
            <div class="lv-qw-attach-strip lv-qw-attach-list" style="display:none;"></div>
            <div class="lv-qw-draft-hint" style="display:none;"><span class="lv-qw-draft-hint-text">🌱 已恢复未保存草稿</span><button type="button" class="lv-qw-draft-clear">清空</button></div>
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                <div class="lv-qw-preview-tag" style="flex:1;min-width:170px;">预览：<span class="lv-qw-preview-text">${$()} ${A(r)}：...</span></div>
                <div class="lv-qw-time-offsets">
                    <button type="button" class="lv-qw-time-chip active" data-offset="0">现在</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="5">-5分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="15">-15分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="30">-30分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="60">-1时</button>
                </div>
            </div>
            ${v}
        `,primaryLabel:"记录到日记",secondaryLabel:"记完继续",onBeforeClose:re,onSave:async(h,p,k)=>{re();let w=E?.value?.trim()||"";if(!w&&M.length===0){N.capsule({source:"LifeLog",message:"请输入日志内容或添加附件",duration:1800,archive:!1}),E?.focus();return}if(s==="custom"&&!x){N.capsule({source:"LifeLog",message:"请先指定目标文档",duration:2400,level:"warn",archive:!1}),U(D=>{x=D.id,b=D.content,Te({lifeLogDocumentId:x,lifeLogDocumentTitle:b}),P()});return}let T=h?.textContent||"记录到日记";h&&(h.textContent=M.length>0?"处理附件中…":"记录中…");try{let D=[];if(M.length>0){let ye=V.now();for(let ke=0;ke<M.length;ke++){let le=M[ke];if(le)if(le.mode==="assets"){let He=le.name.includes(".")?le.name.split(".").pop():"bin",me=`lv-lifelog-${ye}-${ke}-${Math.random().toString(36).slice(2,6)}.${He}`;try{if(le.type==="image"){let he=await zo(le.file,`${ye}`,ke+1);if(he?.path)D.push(`![${le.name}](${he.path})`);else{let qe=new FormData;qe.append("path",`/data/assets/${me}`),qe.append("file",le.file,me),qe.append("isDir","false"),await yt(qe),D.push(`![${le.name}](assets/${me})`)}}else{let he=new FormData;he.append("path",`/data/assets/${me}`),he.append("file",le.file,me),he.append("isDir","false"),await yt(he),le.type==="video"?D.push(`<video controls src="assets/${me}" style="max-width:100%; border-radius:8px;"></video>`):D.push(`[📎 ${le.name}](assets/${me})`)}}catch(he){console.warn("[LvLifeLog] 附件写入 assets 失败:",he)}}else{let He=le.localPath||le.file.path||"";if(He){let me=He.replace(/\\/g,"/"),he=me.startsWith("/")?`file://${me}`:`file:///${me}`;le.type==="image"?D.push(`![${le.name}](${he})`):le.type==="video"?D.push(`<video controls src="${he}" style="max-width:100%; border-radius:8px;"></video>
[📹 本地视频: ${le.name}](${he})`):D.push(`[📎 本地文件: ${le.name}](${he})`)}else{let me=le.name.includes(".")?le.name.split(".").pop():"bin",he=`lv-lifelog-${ye}-${ke}-${Math.random().toString(36).slice(2,6)}.${me}`;try{let qe=new FormData;qe.append("path",`/data/assets/${he}`),qe.append("file",le.file,he),qe.append("isDir","false"),await yt(qe),D.push(le.type==="image"?`![${le.name}](assets/${he})`:`[📎 ${le.name}](assets/${he})`)}catch{}}}}}let O=$(),oe={time:O,type:r,body:w||"附件记录",source:"lv-launchpad",module:"lifelog",notebook:c||n.lifeLogNotebookId},ee=po(oe),se=`${O} ${r}：${w}`,F=Object.entries(ee).map(([ye,ke])=>`${ye}="${ha(ke)}"`).join(" "),ge=D.length?D.join(`

`):"",Le=ge?`${se}
{: ${F} }

${ge}
`:`${se}
{: ${F} }
`,Be=s==="current"&&e?e.id:s==="custom"&&x?x:"",Me;if(Be){let ye=await fe("/api/block/appendBlock",{data:Le,dataType:"markdown",parentID:Be}),ke=Qt(ye.data);ke.blockId&&await fe("/api/attr/setBlockAttrs",{id:ke.blockId,attrs:ee}),Me={ok:ye.code===0,msg:ye.msg,docId:ke.docId||Be,blockId:ke.blockId,ids:ke.ids}}else Me=await tt(Le,c||n.lifeLogNotebookId,{attrs:ee});if(Me.ok){J();try{t?.removeItem(et),t?.removeItem(St)}catch{}let ye=Me.blockId||Me.docId,ke=(Me.ids||[]).filter(qe=>qe!==Me.blockId),le=M.filter(qe=>qe.type==="image").length,He=M.filter(qe=>qe.type!=="image").length,me=[];le&&me.push(`📷×${le}`),He&&me.push(`📎×${He}`);let he=me.length?`${se} ${me.join(" ")}`:se;Ia(he,Me.blockId,ke),M.length=0,B();try{ut().record({category:"note",source:"LifeLog",title:`${r}：${w.replace(/[\r\n]+/g," ").slice(0,24)}`,linkBlockId:ye})}catch{}if(k){E&&(E.value="",E.dispatchEvent(new Ae("input")),E.focus()),J();let qe=j?.querySelector(".lv-qw-draft-hint");qe&&(qe.style.display="none");let Nt=j?.querySelector(".lv-qw-recent-strip");Nt&&(Nt.outerHTML=S());let jo=me.length?` · ${me.join(" ")}`:"";h&&(h.textContent="✓ 已记，继续"),u.setTimeout(()=>{h&&h.isConnected&&(h.textContent=T)},1200),N.capsule({source:"LifeLog",message:`📒 已记录（${r}${jo}），继续下一条`,duration:1800,archive:!1})}else p(),N.capsule({source:"LifeLog",message:`📒 已记录至${s==="current"?"当前文档":s==="custom"?"指定文档":"今日日记"}（${r}${M.length?` · 📎×${M.length}`:""}）`,duration:2600,level:"success",archive:!1,action:{label:"查看",onClick:()=>{ye?We(ye):Ze()}}})}else h&&(h.textContent="重试记录"),N.capsule({source:"LifeLog",message:`记录失败: ${Me.msg||"异常"}`,duration:3e3})}catch{h&&(h.textContent="重试记录"),N.capsule({source:"LifeLog",message:"记录异常",duration:3e3})}}});if(!j)return;E=j.querySelector("textarea");let ne=j.querySelector(".lv-qw-preview-text"),R=j.querySelector(".lv-qw-categories"),ae=j.querySelector(".lv-qw-time-offsets"),K=j.querySelector(".lv-qw-draft-hint"),X=j.querySelector(".lv-qw-ll-nb-select"),de=j.querySelector(".lv-qw-ll-badge-target"),be=j.querySelector(".lv-qw-nb-row"),xe=j.querySelector(".lv-qw-custom-doc-row"),we=j.querySelector(".lv-qw-custom-doc-name"),P=()=>{we&&(we.textContent=b||(x?"已选文档":"尚未设定指定文档"),we.title=b||""),de&&(de.textContent=m())};de&&de.addEventListener("click",()=>{s==="daily"?s=e?"current":"custom":s==="current"?s="custom":s="daily";try{t?.setItem("lv-lifelog-target-mode",s)}catch{}be&&(be.style.display=s==="daily"?"flex":"none"),xe&&(xe.style.display=s==="custom"?"flex":"none"),de.textContent=m(),ie(6)}),X&&(pt().then(h=>{!X.isConnected||!h.length||(X.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+h.map(p=>`<option value="${A(p.id)}" ${p.id===c?"selected":""}>📔 ${A(p.name)}</option>`).join(""))}).catch(()=>{}),X.addEventListener("change",()=>{c=X.value.trim(),Te({lifeLogNotebookId:c||void 0})})),j.querySelector(".lv-qw-bind-cur-btn")?.addEventListener("click",()=>{e&&(x=e.id,b=e.title,Te({lifeLogDocumentId:x,lifeLogDocumentTitle:b}),P(),ie(8),N.capsule({source:"LifeLog",message:`已设定指定文档为《${e.title}》`,duration:2200,archive:!1}))});let U=h=>{let p=j.querySelector(".lv-qw-card");if(!p)return;let k=p.querySelector(".lv-qw-doc-picker-modal");if(k){k.remove();return}let w=y.createElement("div");w.className="lv-qw-doc-picker-modal",w.innerHTML=`
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <strong style="font-size:12px;color:var(--lv-lp-text);">🔍 选取 LifeLog 指定目标文档</strong>
                <button type="button" class="lv-qw-doc-picker-close" aria-label="关闭选取" title="关闭 (Esc)" style="border:none;background:transparent;cursor:pointer;color:var(--lv-lp-text-sub);font-size:14px;padding:4px 8px;min-width:32px;min-height:32px;border-radius:5px;">✕</button>
            </div>
            <input type="text" class="lv-qw-doc-search-input" placeholder="输入关键词搜索文档..." autofocus />
            <div class="lv-qw-doc-results"></div>
        `;let T=w.querySelector(".lv-qw-doc-search-input"),D=w.querySelector(".lv-qw-doc-results"),O=()=>w.remove();w.querySelector(".lv-qw-doc-picker-close")?.addEventListener("click",O);let oe=async se=>{if(D){D.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索中…</div>';try{let F=se.trim(),ge=F.replace(/'/g,"''").replace(/([%_\\])/g,"\\$1"),Le=F?`SELECT id, content FROM blocks WHERE type='d' AND content LIKE '%${ge}%' ESCAPE '\\' ORDER BY updated DESC LIMIT 15`:"SELECT id, content FROM blocks WHERE type='d' ORDER BY updated DESC LIMIT 15",Be=await fe("/api/query/sql",{stmt:Le}),Me=Array.isArray(Be.data)?Be.data:[];Me.length>0?(D.innerHTML=Me.map(ye=>`
                        <button type="button" class="lv-qw-doc-item" data-doc-id="${ye.id}" data-doc-title="${A(ye.content||"未命名文档")}">
                            <span>📄 ${A(ye.content||"未命名文档")}</span>
                            <small style="color:var(--lv-lp-text-sub);font-size:10px;">${ye.id.slice(0,15)}</small>
                        </button>
                    `).join(""),D.querySelectorAll(".lv-qw-doc-item").forEach(ye=>{ye.addEventListener("click",()=>{let ke=ye.getAttribute("data-doc-id")||"",le=ye.getAttribute("data-doc-title")||"";h({id:ke,content:le}),O()})})):D.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">未找到相关文档</div>'}catch{D&&(D.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索失败</div>')}}},ee=null;T?.addEventListener("input",()=>{ee&&Ce(ee),ee=u.setTimeout(()=>{oe(T.value)},120)}),p.appendChild(w),oe(""),u.setTimeout(()=>T?.focus(),40)};j.querySelector(".lv-qw-pick-doc-btn")?.addEventListener("click",()=>{ie(6),U(h=>{x=h.id,b=h.content,Te({lifeLogDocumentId:x,lifeLogDocumentTitle:b}),P(),N.capsule({source:"LifeLog",message:`已设定指定文档为《${h.content}》`,duration:2200,archive:!1})})});let te=j.querySelector(".lv-qw-hidden-file-input"),d=j.querySelector(".lv-qw-attach-list"),H=j.querySelectorAll(".lv-qw-mode-pill");H.forEach(h=>{h.addEventListener("click",()=>{let p=h.getAttribute("data-attach-mode");p&&p!==I&&(I=p,H.forEach(k=>k.classList.toggle("is-active",k.getAttribute("data-attach-mode")===p)),Te({quickNoteAttachMode:p}),M.forEach(k=>{k.mode=p}),B(),ie(6),N.capsule({source:"LifeLog",message:p==="assets"?"已切换：存入知识库 (assets 跨端漫游)":"已切换：插入对应链接 (file:// 本地直链)",duration:1800,archive:!1}))})});let B=()=>{if(d){if(M.length===0){d.style.display="none",d.innerHTML="",Z();return}d.style.display="flex",d.innerHTML=M.map(h=>`
            <div class="lv-qw-attach-chip" data-att-id="${h.id}">
                ${h.previewUrl?`<img class="lv-qw-attach-thumb" src="${h.previewUrl}" alt="${A(h.name)}" />`:`<span style="font-size:14px;">${h.type==="video"?"📹":"📎"}</span>`}
                <span class="lv-qw-attach-name" title="${A(h.name)}">${A(h.name)}</span>
                <small class="lv-qw-attach-size">${h.sizeStr}</small>
                <button type="button" class="lv-qw-item-mode-btn" data-toggle="${h.id}" title="点击切换此文件的插入模式">${h.mode==="assets"?"💾 知识库":"🔗 本地链"}</button>
                <button type="button" class="lv-qw-attach-remove" data-del="${h.id}" title="移除附件">✕</button>
            </div>
        `).join(""),d.querySelectorAll("[data-toggle]").forEach(h=>{h.addEventListener("click",p=>{p.stopPropagation();let k=h.getAttribute("data-toggle"),w=M.find(T=>T.id===k);w&&(w.mode=w.mode==="assets"?"local-link":"assets",B())})}),d.querySelectorAll("[data-del]").forEach(h=>{h.addEventListener("click",p=>{p.stopPropagation();let k=h.getAttribute("data-del"),w=M.findIndex(T=>T.id===k);if(w>=0){let T=M[w];if(T){if(T.previewUrl)try{URL.revokeObjectURL(T.previewUrl)}catch{}typeof T.uploadedAssetPath=="string"&&T.uploadedAssetPath.startsWith("/data/assets/lv-lifelog-")&&fe("/api/file/removeFile",{path:T.uploadedAssetPath}).catch(()=>{})}M.splice(w,1),B()}})}),Z()}},L=h=>{for(let p of h){let k=p.type.startsWith("image/")?"image":p.type.startsWith("video/")?"video":"file",w=String(p.path||""),T=p.size>1024*1024?`${(p.size/(1024*1024)).toFixed(1)}MB`:`${Math.round(p.size/1024)}KB`,D=k==="image"?URL.createObjectURL(p):void 0;M.push({id:`att-${V.now()}-${Math.random().toString(36).slice(2,6)}`,file:p,name:p.name,sizeStr:T,type:k,mode:I,localPath:w,previewUrl:D})}B(),ie(8)};j.querySelector(".lv-qw-btn-img")?.addEventListener("click",()=>{te&&(te.accept="image/*",te.click())}),j.querySelector(".lv-qw-btn-video")?.addEventListener("click",()=>{te&&(te.accept="video/*",te.click())}),j.querySelector(".lv-qw-btn-file")?.addEventListener("click",()=>{te&&(te.accept="*/*",te.click())}),te?.addEventListener("change",()=>{te.files?.length&&(L(Array.from(te.files)),te.value="")}),E?.addEventListener("dragover",h=>{h.preventDefault(),E.classList.add("is-dragover")}),E?.addEventListener("dragleave",()=>{E.classList.remove("is-dragover")}),E?.addEventListener("drop",h=>{h.preventDefault(),E.classList.remove("is-dragover"),h.dataTransfer?.files?.length&&(L(Array.from(h.dataTransfer.files)),N.capsule({source:"LifeLog",message:`📎 已拖入 ${h.dataTransfer.files.length} 个文件`,duration:1800,archive:!1}))}),E?.addEventListener("paste",h=>{let p=h;p.clipboardData?.files?.length&&(L(Array.from(p.clipboardData.files)),N.capsule({source:"LifeLog",message:"📎 已添加剪贴板文件",duration:1800,archive:!1}))}),j.querySelector(".lv-qw-tags-row")?.addEventListener("click",h=>{let p=h.target?.closest(".lv-qw-tag-chip");if(!p||!E)return;let k=p.getAttribute("data-insert")||"";ie(6);let w=k;if(k==="time")w=`${String(new V().getHours()).padStart(2,"0")}:${String(new V().getMinutes()).padStart(2,"0")} `;else if(k==="date"){let O=new V;w=`${O.getFullYear()}-${String(O.getMonth()+1).padStart(2,"0")}-${String(O.getDate()).padStart(2,"0")} `}else k==="doclink"&&e&&(w=`[《${e.title}》](siyuan://blocks/${e.id}) `);let T=E.selectionStart??E.value.length,D=E.selectionEnd??E.value.length;E.value=E.value.slice(0,T)+w+E.value.slice(D),E.selectionStart=E.selectionEnd=T+w.length,E.dispatchEvent(new Ae("input")),E.focus();try{t?.setItem(et,E.value)}catch{}});let C=t?.getItem(et);if(C&&E&&(E.value=C,K)){let h=Number(t?.getItem(St)||0),p=K.querySelector(".lv-qw-draft-hint-text")||K.querySelector("span");if(p&&h>0){let k=new V(h);p.textContent=`🌱 已恢复未保存草稿 · 存于 ${String(k.getHours()).padStart(2,"0")}:${String(k.getMinutes()).padStart(2,"0")}`}K.style.display="flex"}j.addEventListener("click",h=>{h.target?.closest(".lv-qw-undo-btn")&&(h.stopPropagation(),ko(bn(),"LifeLog",()=>{let k=j?.querySelector(".lv-qw-recent-strip");k&&(k.outerHTML=S())}))}),j.querySelector(".lv-qw-draft-clear")?.addEventListener("click",()=>{J();try{t?.removeItem(et),t?.removeItem(St)}catch{}E&&(E.value="",E.dispatchEvent(new Ae("input"))),J(),K&&(K.style.display="none"),E?.focus()}),j.addEventListener("click",h=>{let p=h.target?.closest(".lv-qw-attach-thumb img");if(p?.src){h.stopPropagation(),ie(6);let k=y.createElement("div");k.className="lv-qw-lightbox",k.style.cssText="position:fixed;inset:0;z-index:1150;background:rgba(0,0,0,0.85);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;cursor:zoom-out;animation:lvNoticeFadeIn .15s ease-out;",k.innerHTML=`<img src="${A(p.src)}" style="max-width:92vw;max-height:88vh;object-fit:contain;border-radius:8px;box-shadow:0 12px 36px rgba(0,0,0,0.5);" /><button type="button" class="lv-qw-lightbox-close" aria-label="关闭图片" title="关闭 (Esc)" style="position:absolute;top:16px;right:20px;font-size:24px;color:#fff;background:transparent;border:none;cursor:pointer;padding:8px;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;">✕</button>`;let w=()=>{k.remove()};k.addEventListener("click",w),y.body.appendChild(k)}});let Z=()=>{if(!ne)return;let h=M.filter(T=>T.type==="image").length,p=M.filter(T=>T.type!=="image").length,k=[];h&&k.push(`📷×${h}`),p&&k.push(`📎×${p}`);let w=k.length?` ${k.join(" ")}`:"";ne.textContent=`${$()} ${r}：${E?.value?.trim()||"..."}${w}`};Z();let G=()=>{let p=R?.querySelector(".lv-qw-add-cat-input")?.value?.trim();a=!1,p&&(o.includes(p)||(o.push(p),Te({lifeLogCategories:o})),r=p,ie(8)),R&&(R.innerHTML=_()),Z(),E?.focus()};R?.addEventListener("keydown",h=>{let p=h;p.isComposing||p.keyCode===229||R.querySelector(".lv-qw-add-cat-input")&&(p.key==="Enter"?(p.preventDefault(),p.stopPropagation(),G()):p.key==="Escape"&&(p.preventDefault(),p.stopPropagation(),a=!1,R.innerHTML=_(),E?.focus()))}),R?.addEventListener("click",h=>{let p=h.target;if(p?.closest(".lv-qw-add-cat-btn")){ie(8),a=!0,R.innerHTML=_(),u.setTimeout(()=>R.querySelector(".lv-qw-add-cat-input")?.focus(),20);return}if(p?.closest(".lv-qw-add-cat-confirm")){G();return}if(p?.closest(".lv-qw-add-cat-cancel")){a=!1,R.innerHTML=_(),E?.focus();return}let k=p?.closest(".lv-qw-cat-del");if(k){h.stopPropagation();let T=k.getAttribute("data-del-cat"),D=T?o.indexOf(T):-1;D!==-1&&o.length>1&&(o.splice(D,1),r===T&&(r=o[0]||"日记"),Te({lifeLogCategories:o}),R.innerHTML=_(),Z(),ie(6));return}let w=p?.closest(".lv-qw-cat-chip");w&&(R.querySelectorAll(".lv-qw-cat-chip").forEach(T=>T.classList.remove("active")),w.classList.add("active"),r=w.getAttribute("data-cat")||"日记",ie(6),Z())}),ae?.addEventListener("click",h=>{let p=h.target?.closest(".lv-qw-time-chip");p&&(ae.querySelectorAll(".lv-qw-time-chip").forEach(k=>k.classList.remove("active")),p.classList.add("active"),i=parseInt(p.getAttribute("data-offset")||"0",10),ie(6),Z())}),E?.addEventListener("keydown",h=>{if(!(h.isComposing||h.keyCode===229)&&h.key==="Tab"&&!h.shiftKey){h.preventDefault();let p=E.selectionStart??E.value.length,k=E.selectionEnd??E.value.length;E.value=E.value.slice(0,p)+"  "+E.value.slice(k),E.selectionStart=E.selectionEnd=p+2,E.dispatchEvent(new Ae("input"))}}),E?.addEventListener("input",()=>{Q(),Z()})}function zn(n="topbar"){if(typeof y>"u")return;ve(),pe();let e=n,t=ct({icon:"⚙️",title:"小驴罗盘与全生态统一设置",badgeHtml:'<span class="lv-qw-badge">通用调度中枢</span>',bodyHtml:`
            <div class="lv-cfg-container" style="display:flex;width:100%;height:100%;min-height:0;flex:1 1 auto;">
                <div class="lv-cfg-sidebar"></div>
                <div class="lv-cfg-panel"></div>
            </div>
        `,primaryLabel:"保存并关闭",onSave:async(v,g)=>{g(),N.capsule({source:"罗盘设置",message:"✓ 设置已全部保存生效",duration:2200,level:"success",archive:!1})}});if(!t)return;let o=t.querySelector(".lv-qw-card");o&&(o.style.width="min(760px, 94vw)",o.style.maxWidth="760px",o.style.height="min(560px, 86vh)",o.style.maxHeight="560px",o.style.display="flex",o.style.flexDirection="column");let l=t.querySelector(".lv-qw-body");l&&(l.style.flex="1 1 auto",l.style.minHeight="0",l.style.padding="0",l.style.display="flex",l.style.overflow="hidden");let r=t.querySelector(".lv-qw-tip"),c=v=>{r&&(r.textContent=v||"✓ 已实时自动保存",r.style.color="var(--lv-lp-accent, #2563eb)",r.style.fontWeight="600",u.setTimeout(()=>{r&&(r.textContent=Oe()?"点「保存并关闭」退出 · 修改已实时生效":"修改实时生效 · Esc 或点「保存并关闭」退出",r.style.color="",r.style.fontWeight="")},2200))},i=(v,g,E)=>{let z=b.find(Y=>Y.id===v);z&&z.render(g,E)},a=v=>{let g=Pe.getEnabledActions(!0).filter(z=>z.installed!==!1&&!z.destructive&&z.id!=="delete-block");return[`<option value="none" ${v==="none"?"selected":""}>🚫 关闭双击（仅单击展开菜单）</option>`,...g.map(z=>`<option value="${A(z.id)}" ${z.id===v?"selected":""}>${A(z.glyph||"⚡")} ${A(z.label)}</option>`)].join("")},f={"siyuan-checkin":"小驴打卡","siyuan-home":"小驴管家","siyuan-contacts":"小驴人脉","siyuan-glean":"小驴拾遗","siyuan-lv-cards":"小驴闪卡","siyuan-exam":"小驴考试","xiaolv-common":"小驴常用","siyuan-speed-switch":"小驴雷切"},s=()=>{let v=q.getLvEcosystemToggles(),g=Object.entries(f).map(([E,z])=>{let Y=v.aiSharedKeyAllowedPlugins?.[E]!==!1;return`<label style="display:inline-flex;align-items:center;gap:4px;font-size:11px;padding:2px 7px;border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));background:var(--lv-lp-card-bg,#fff);cursor:pointer;">
                <input type="checkbox" class="lv-eco-ai-plugin-allow" data-plugin-id="${A(E)}" ${Y?"checked":""} />
                <span>${A(z)}</span>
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
                    <div style="display:flex;flex-wrap:wrap;gap:5px;">${g}</div>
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
        `},x=(v,g)=>{v.querySelectorAll(".lv-eco-toggle").forEach(E=>{E.addEventListener("change",()=>{let z=E.getAttribute("data-key");if(!z)return;let Y=!!E.checked;if(q.setLvEcosystemToggles({[z]:Y}),z==="blockAssistant")try{Pe.setEnabled(Y)}catch{}g("✓ 生态总控开关已更新")})}),v.querySelectorAll(".lv-eco-ai-plugin-allow").forEach(E=>{E.addEventListener("change",()=>{let z=E.getAttribute("data-plugin-id");if(!z)return;let J={...q.getLvEcosystemToggles().aiSharedKeyAllowedPlugins||{},[z]:!!E.checked};q.setLvEcosystemToggles({aiSharedKeyAllowedPlugins:J}),g("✓ 共享 AI Key 插件授权已更新")})}),v.querySelector(".lv-eco-open-vault-wizard-btn")?.addEventListener("click",()=>{q.openVaultRestoreWizard?.()})},b=[{id:"topbar",title:"顶栏与罗盘",icon:"📌",render:(v,g)=>{let E=Se(),z=E.getItems(),Y=Pe.isEnabled(),J=Pe.getDoubleClickActionId();v.innerHTML=s()+`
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
                                <input type="checkbox" class="lv-cfg-block-assistant-toggle" ${Y?"checked":""} />
                                <span class="lv-cfg-block-assistant-state">${Y?"已启用":"已停用"}</span>
                            </label>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12px;color:var(--lv-lp-text);display:block;">双击胶囊/快捷入口触发动作</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">双击块助手胶囊时直接执行的高频动作（仅含当前已启用动作）</span>
                            </div>
                            <select class="lv-cfg-ba-dblclick-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:4px 8px;border-radius:6px;font-size:12px;cursor:pointer;flex-shrink:0;max-width:220px;">
                                ${a(J)}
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
                        ${z.map((R,ae)=>{let K=A(R.id),X=A(R.fullName&&!R.fullName.includes("<")?R.fullName:R.name||R.id),de=Ge(R.id,R.color),be=Vt(R.id,16),xe=ae===0,we=ae===z.length-1;return`
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));flex-wrap:wrap;">
                                    <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 160px;">
                                        <span style="color:${de};display:inline-flex;align-items:center;flex-shrink:0;">${be}</span>
                                        <div style="display:flex;flex-direction:column;gap:1px;min-width:0;">
                                            <strong style="font-size:13px;color:var(--lv-lp-text);">${X}</strong>
                                            <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${A(R.desc||"")}</span>
                                        </div>
                                    </div>
                                    <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                                        <button type="button" class="lv-qw-tag-chip lv-cfg-order-up-btn" data-order-id="${K}" title="上移磁贴" aria-label="上移" ${xe?"disabled":""} style="padding:3px 7px;font-size:11px;min-width:26px;opacity:${xe?"0.4":"1"};">↑</button>
                                        <button type="button" class="lv-qw-tag-chip lv-cfg-order-down-btn" data-order-id="${K}" title="下移磁贴" aria-label="下移" ${we?"disabled":""} style="padding:3px 7px;font-size:11px;min-width:26px;opacity:${we?"0.4":"1"};">↓</button>
                                        <select class="lv-cfg-state-select" data-plugin-id="${K}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:4px 8px;border-radius:6px;font-size:12px;cursor:pointer;flex-shrink:0;max-width:155px;">
                                            <option value="docked" ${R.state==="docked"?"selected":""}>📥 仅在罗盘坞内 (顶栏隐藏)</option>
                                            <option value="pinned" ${R.state==="pinned"?"selected":""}>📌 置顶在外 (顶栏+坞内同时显示)</option>
                                            <option value="hidden" ${R.state==="hidden"?"selected":""}>👁️ 彻底隐藏 (仅快捷键唤醒)</option>
                                        </select>
                                    </div>
                                </div>
                            `}).join("")}
                    </div>
                `,x(v,g);let re=v.querySelector(".lv-cfg-block-assistant-toggle"),Q=v.querySelector(".lv-cfg-block-assistant-state"),j=R=>{re&&(re.checked=R),Q&&(Q.textContent=R?"已启用":"已停用")};if(re?.addEventListener("change",()=>{let R=!!re.checked;Pe.setEnabled(R),j(R),g(R?"✓ 已启用块助手":"✓ 已停用并清理块助手")}),typeof u<"u"){let R=ae=>{if(!v.isConnected){u.removeEventListener("lv-block-assistant-toggle",R);return}let K=ae?.detail?.enabled;j(typeof K=="boolean"?K:Pe.isEnabled())};u.addEventListener("lv-block-assistant-toggle",R)}let ne=v.querySelector(".lv-cfg-ba-dblclick-select");ne?.addEventListener("change",()=>{let R=Pe.setDoubleClickActionId(ne.value);ne.value=R,g(R==="none"?"✓ 已关闭胶囊双击触发":"✓ 双击触发动作已保存")}),v.querySelectorAll(".lv-cfg-state-select").forEach(R=>{R.addEventListener("change",()=>{let ae=R.getAttribute("data-plugin-id"),K=R.value;ae&&(K==="pinned"||K==="docked"||K==="hidden")&&(E.setPluginState(ae,K),Xe(),g("✓ 图标状态已更新"))})}),v.querySelectorAll(".lv-cfg-order-up-btn").forEach(R=>{R.addEventListener("click",()=>{let ae=R.getAttribute("data-order-id");ae&&E.movePluginOrder?.(ae,"up")&&(i("topbar",v,g),g("✓ 磁贴已上移"))})}),v.querySelectorAll(".lv-cfg-order-down-btn").forEach(R=>{R.addEventListener("click",()=>{let ae=R.getAttribute("data-order-id");ae&&E.movePluginOrder?.(ae,"down")&&(i("topbar",v,g),g("✓ 磁贴已下移"))})}),v.querySelector(".lv-cfg-reset-order-btn")?.addEventListener("click",()=>{E.resetPluginOrder?.(),i("topbar",v,g),g("✓ 已恢复默认顺序")}),v.querySelector(".lv-cfg-all-pinned-btn")?.addEventListener("click",()=>{E.getItems().forEach(R=>E.setPluginState(R.id,"pinned")),Xe(),i("topbar",v,g),g("✓ 已全部平铺至顶栏")}),v.querySelector(".lv-cfg-all-docked-btn")?.addEventListener("click",()=>{E.getItems().forEach(R=>E.setPluginState(R.id,"docked")),Xe(),i("topbar",v,g),g("✓ 已全部收敛至罗盘")})}},{id:"block-assistant",title:"块助手",icon:"🧩",render:(v,g)=>{let E=Pe.isEnabled(),z=Pe.getDoubleClickActionId();v.innerHTML=`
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
                `;let Y=v.querySelector(".lv-cfg-block-assistant-toggle"),J=v.querySelector(".lv-cfg-block-assistant-state");Y?.addEventListener("change",()=>{let Q=!!Y.checked;Pe.setEnabled(Q),J&&(J.textContent=Q?"已启用":"已停用"),g(Q?"✓ 已启用块助手":"✓ 已停用并清理块助手")});let re=v.querySelector(".lv-cfg-ba-dblclick-select");re?.addEventListener("change",()=>{let Q=Pe.setDoubleClickActionId(re.value);re.value=Q,g(Q==="none"?"✓ 已关闭胶囊双击触发":"✓ 双击触发动作已保存")}),v.querySelector(".lv-cfg-open-ba-store-btn")?.addEventListener("click",()=>{Pe.openStoreDialog({onConfigChange:()=>{v.isConnected&&i("block-assistant",v,g)}})})}},{id:"workspace",title:"极速工作台",icon:"⚡",render:(v,g)=>{let E=je(),z=so(),Y=ft(),J=E.lifeLogCategories||fn,re=["日记","工作","家庭","思考","记录","读书","复盘","灵感","健康"];v.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);">
                        ⚡ <strong>极速工作台与随手记</strong>：全局快捷键 N (一键记事)、L (叶归 LifeLog)、V (剪贴入库) 以及手机端悬浮球的核心配置。
                    </div>
                    <div style="display:flex;flex-direction:column;gap:12px;">
                        <div style="display:flex;flex-direction:column;gap:6px;">
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);">LifeLog 分类流（逗号分隔）</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">点击下方常用标签可直接追加</span>
                            </div>
                            <input type="text" class="lv-cfg-lifelog-cats b3-text-field" value="${A(J.join(", "))}" style="font-size:12px;padding:6px 10px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);" />
                            <div class="lv-cfg-cat-chips" style="display:flex;gap:5px;flex-wrap:wrap;margin-top:2px;">
                                ${re.map(K=>`<button type="button" class="lv-qw-tag-chip lv-cfg-add-cat-btn" data-cat="${A(K)}" style="padding:2px 7px;font-size:11px;${J.includes(K)?"background:var(--lv-lp-accent-soft);color:var(--lv-lp-accent);font-weight:600;":""}">${A(K)}</button>`).join("")}
                            </div>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">日记目标笔记本</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">新写日记或追加 LifeLog 时默认定位的笔记本</span>
                            </div>
                            <select class="lv-cfg-nb-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                <option value="">✨ 自动识别默认日记本</option>
                                ${E.lifeLogNotebookId?`<option value="${A(E.lifeLogNotebookId)}" selected>📔 已选笔记本</option>`:""}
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
                                <option value="both" ${Y==="both"?"selected":""}>🔘 悬浮球 + 顶栏按钮 (推荐)</option>
                                <option value="ball" ${Y==="ball"?"selected":""}>🎯 仅悬浮球</option>
                                <option value="topbar" ${Y==="topbar"?"selected":""}>📌 仅顶栏按钮</option>
                                <option value="none" ${Y==="none"?"selected":""}>🙈 隐藏手机端入口</option>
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
                `;let Q=v.querySelector(".lv-cfg-lifelog-cats"),j=()=>{if(!Q)return;let K=Q.value.split(/[,，]/).map(X=>X.trim()).filter(Boolean);K.length>0&&(Te({lifeLogCategories:K}),g("✓ 分类已保存"))};Q?.addEventListener("change",j),v.querySelectorAll(".lv-cfg-add-cat-btn").forEach(K=>{K.addEventListener("click",()=>{let X=K.getAttribute("data-cat");if(!X||!Q)return;let de=Q.value.split(/[,，]/).map(be=>be.trim()).filter(Boolean);de.includes(X)||(de.push(X),Q.value=de.join(", "),j(),i("workspace",v,g))})});let ne=v.querySelector(".lv-cfg-diary-zone-fold-toggle"),R=v.querySelector(".lv-cfg-diary-zone-fold-state");ne?.addEventListener("change",()=>{let K=!!ne.checked;co({defaultFolded:K}),R&&(R.textContent=K?"默认折叠":"默认展开"),g(K?"✓ 日记小驴记录区已设为默认折叠":"✓ 日记小驴记录区已设为默认展开")}),v.querySelector(".lv-cfg-diary-zone-level-select")?.addEventListener("change",K=>{let X=Number(K.target.value)===3?3:4;co({headingLevel:X}),g(`✓ 小驴记录区标题级别已设为${X===3?"三级":"四级"}`)});let ae=v.querySelector(".lv-cfg-nb-select");ae&&(pt().then(K=>{!ae.isConnected||!K.length||(ae.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+K.map(X=>`<option value="${A(X.id)}" ${X.id===E.lifeLogNotebookId?"selected":""}>📔 ${A(X.name)}</option>`).join(""))}).catch(()=>{}),ae.addEventListener("change",()=>{let K=ae.value.trim();Te({lifeLogNotebookId:K||void 0,diaryNotebookId:K||void 0,quickNoteNotebookId:K||void 0}),g("✓ 目标日记本已更新")})),v.querySelector(".lv-cfg-mobile-mode-select")?.addEventListener("change",K=>{let X=K.target.value;(X==="both"||X==="ball"||X==="topbar"||X==="none")&&(cn(X),g("✓ 手机端入口已保存"))}),v.querySelector(".lv-cfg-attach-mode-select")?.addEventListener("change",K=>{let X=K.target.value;Te({quickNoteAttachMode:X}),g("✓ 附件存储策略已保存")})}},{id:"appearance",title:"动态与庆祝",icon:"🎨",render:v=>{v.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);margin-bottom:8px;">
                        🎨 <strong>全生态动态与庆祝效果</strong>：集中管理减弱动态效果与关闭庆祝撒花，对本机全部小驴插件生效，各单插件不再重复设置。
                    </div>
                    <div class="lv-cfg-uiprefs-mount"></div>
                `;let g=v.querySelector(".lv-cfg-uiprefs-mount"),E=typeof u<"u"&&u.LvUiPrefs||null;g&&E&&typeof E.createLvUiPrefsSection=="function"?g.appendChild(E.createLvUiPrefsSection({scope:"ecosystem"})):g&&(g.innerHTML=`
                        <div style="padding:16px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:12px;color:var(--lv-lp-text-sub);">
                            已接入全生态统一偏好键（lv_ui_prefs_v1），支持动效总档（完整/精简/关闭）与庆祝效果自主配置。
                        </div>
                    `)}},{id:"ai",title:"AI 调度中枢",icon:"🤖",render:(v,g)=>{try{Xo().getConfig()}catch{}let E=typeof u<"u"&&u.loadAiRouterConfig||null,z=typeof u<"u"&&u.saveAiRouterConfig||null,Y=()=>typeof E=="function"?E():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},J=Q=>{let j=Y(),ne=j.preferredProvider||"auto",R=typeof Q?.buildAiWaterfallFlowchartHtml=="function"?Q.buildAiWaterfallFlowchartHtml(ne):"",ae=typeof Q?.buildAiTierCardsHtml=="function"?Q.buildAiTierCardsHtml(j,!1):"";v.innerHTML=`
                        <div class="lv-ai-hub-container">
                            <div style="background:rgba(124,58,237,0.06);border:1px solid rgba(124,58,237,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text);">
                                🤖 <strong>全生态统一 AI 调度中枢</strong>：在此配置一次，闪卡拟题、考试分析、打卡解析、罗盘对账等 8 大官方插件<strong>全域即刻生效</strong>。默认五级智能阶梯切换（思源智能体 ➔ 自配密钥 ➔ 本地 Ollama ➔ 免费通道 ➔ 离线规则）。
                            </div>
                            ${R}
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
                            ${ae}
                        </div>
                    `;let K=()=>{if(typeof E!="function"||typeof z!="function")return;let X=E(),de=v.querySelector(".lv-cfg-ai-pref-provider")?.value||"auto",be=v.querySelector(".lv-cfg-ai-custom-url")?.value.trim()||void 0,xe=v.querySelector(".lv-cfg-ai-custom-key"),we=xe?.value.trim()||"",P=v.querySelector(".lv-cfg-ai-custom-model")?.value.trim()||void 0,U=v.querySelector(".lv-cfg-ai-ollama-url")?.value.trim()||void 0,te=!!v.querySelector(".lv-cfg-ai-public-free-toggle")?.checked;if(we){let H=typeof u<"u"&&u.saveTier2SecretToHost||null;(typeof H=="function"?Promise.resolve(H(we)):Un(we)).then(L=>{if(L?.ok){try{if(typeof $e<"u"){let Z=$e.getItem("lv_ai_router_config_v1");if(Z){let G=JSON.parse(Z);G?.userCustom&&"apiKey"in G.userCustom&&(delete G.userCustom.apiKey,G.userCustom.hasSecret=!0,$e.setItem("lv_ai_router_config_v1",JSON.stringify(G)))}}}catch{}let C=E();C?.userCustom&&delete C.userCustom.apiKey,C.userCustom={...C.userCustom||{},hasSecret:!0,secretSlot:"lv_ai_secret_tier2_apikey"},z(C),xe&&(xe.value="",xe.placeholder="•••••••• (已安全存入思源密钥库，留空保持不变)",xe.setAttribute("data-has-secret","true"))}}).catch(()=>{})}let d=!!(typeof u<"u"&&u.hasTier2SecretConfigured?.());X.preferredProvider=de==="auto"?void 0:de,X.userCustom={...X.userCustom||{},baseUrl:be,model:P,hasSecret:d,secretSlot:"lv_ai_secret_tier2_apikey"},delete X.userCustom.apiKey,X.ollama={...X.ollama||{},baseUrl:U},X.publicFree={...X.publicFree||{},enabled:te},z(X)};Q?.attachAiHubEventListeners?.(v,K,g)},re=q.getAiHubUi?.();if(re&&typeof re.buildAiWaterfallFlowchartHtml=="function"){J(re);return}if(v.innerHTML=`
                    <div class="lv-ai-hub-container">
                        <div style="background:rgba(124,58,237,0.06);border:1px solid rgba(124,58,237,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text);">
                            🤖 <strong>全生态统一 AI 调度中枢</strong>：在此配置一次，闪卡拟题、考试分析、打卡解析、罗盘对账等 8 大官方插件<strong>全域即刻生效</strong>。默认五级智能阶梯切换（思源智能体 ➔ 自配密钥 ➔ 本地 Ollama ➔ 免费通道 ➔ 离线规则）。
                        </div>
                        <div class="lv-ai-hub-loading" style="padding:28px 16px;text-align:center;border-radius:10px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.12));color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;">
                            ⏳ 正在加载 AI 调度中枢…
                        </div>
                    </div>
                `,typeof q.loadAiHubUi=="function")q.loadAiHubUi().then(Q=>{if(!(!v.isConnected||e!=="ai"))if(Q&&typeof Q.buildAiWaterfallFlowchartHtml=="function")J(Q);else{let j=v.querySelector(".lv-ai-hub-loading");j&&(j.textContent="⚠️ AI 调度中枢分包暂不可用，请检查插件资源目录后重试。")}}).catch(()=>{if(!v.isConnected||e!=="ai")return;let Q=v.querySelector(".lv-ai-hub-loading");Q&&(Q.textContent="⚠️ 暂无法加载 AI 调度中枢（离线或分包加载失败），请稍后重试。")});else{let Q=v.querySelector(".lv-ai-hub-loading");Q&&(Q.textContent="⚠️ AI 调度中枢分包加载接口未就绪，请更新底座后重试。")}}},{id:"notice",title:"通知与免打扰",icon:"🔕",render:(v,g)=>{let E=at(),z=rn(),Y=N.getMutedCategories?N.getMutedCategories():[],J=N.getHistory(),re=N.getUnreadCount();v.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);">
                        🔕 <strong>四级渐进降噪与长效免打扰</strong>：微动效 ➔ 瞬时微胶囊 ➔ 交互卡片 ➔ 静默留档。支持按分类长效静音或开启全局专注。
                    </div>
                    <div style="display:flex;flex-direction:column;gap:12px;">
                        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:13px;color:var(--lv-lp-text);display:block;">🌙 全局专注模式</strong>
                                <span style="font-size:11.5px;color:var(--lv-lp-text-sub);">${E?`当前处于专注模式（静音至 ${new V(z).toTimeString().slice(0,5)}）`:"开启后全生态交互卡片与微胶囊将静音留存至历史，不打扰沉浸思考"}</span>
                            </div>
                            <button type="button" class="lv-qw-tag-chip lv-cfg-toggle-focus-btn" style="padding:4px 12px;font-size:12px;font-weight:600;${E?"color:#ef4444;background:rgba(239,68,68,0.08);":"color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);"}">
                                ${E?"退出专注模式":"开启专注模式"}
                            </button>
                        </div>
                        <div style="display:flex;flex-direction:column;gap:6px;">
                            <div style="display:flex;align-items:center;justify-content:space-between;">
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);">🔕 已设免打扰提醒分类 (${Y.length})</strong>
                                ${Y.length>0?'<button type="button" class="lv-qw-tag-chip lv-cfg-clear-all-mute-btn" style="padding:2px 8px;font-size:11px;color:#ef4444;">清空全部免打扰</button>':""}
                            </div>
                            ${Y.length===0?`
                                <div style="padding:14px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));font-size:12px;color:var(--lv-lp-text-sub);text-align:center;">当前无任何被静音的分类，所有生态提醒均正常送达。</div>
                            `:`
                                <div style="display:flex;flex-direction:column;gap:4px;">
                                    ${Y.map(Q=>`
                                        <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));font-size:12px;">
                                            <div>
                                                <strong style="color:var(--lv-lp-text);">${A(Q.category)}</strong>
                                                <span style="font-size:11px;color:var(--lv-lp-text-sub);margin-left:8px;">静音至 ${A(Q.untilStr)}</span>
                                            </div>
                                            <button type="button" class="lv-qw-tag-chip lv-cfg-unmute-cat-btn" data-cat="${A(Q.category)}" style="padding:2px 8px;font-size:11px;color:var(--lv-lp-accent);">解除静音</button>
                                        </div>
                                    `).join("")}
                                </div>
                            `}
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">通知中心收件箱历史</strong>
                                <span style="font-size:11.5px;color:var(--lv-lp-text-sub);">已留存 ${J.length} 条通知记录 · 其中 ${re} 条未读</span>
                            </div>
                            <div style="display:flex;gap:6px;">
                                <button type="button" class="lv-qw-tag-chip lv-cfg-mark-all-read-btn" style="padding:3px 9px;font-size:11.5px;color:var(--lv-lp-accent);">全部标记已读</button>
                                <button type="button" class="lv-qw-tag-chip lv-cfg-clear-history-btn" style="padding:3px 9px;font-size:11.5px;color:#ef4444;">清空历史记录</button>
                            </div>
                        </div>
                    </div>
                `,v.querySelector(".lv-cfg-toggle-focus-btn")?.addEventListener("click",()=>{if(at())sn(),ie(8),g("已退出专注模式");else{let Q=new V,j=new V(Q);j.setHours(23,0,0,0),j.getTime()<=Q.getTime()&&j.setTime(Q.getTime()+2*36e5),ln(j.getTime()),ie(10),g(`已开启专注模式至 ${j.toTimeString().slice(0,5)}`)}i("notice",v,g),Ne()}),v.querySelectorAll(".lv-cfg-unmute-cat-btn").forEach(Q=>{Q.addEventListener("click",()=>{let j=Q.getAttribute("data-cat");j&&(N.clearCategoryMute(j),g(`已恢复「${j}」正常提醒`),i("notice",v,g))})}),v.querySelector(".lv-cfg-clear-all-mute-btn")?.addEventListener("click",()=>{Y.forEach(Q=>N.clearCategoryMute(Q.category)),g("已清空全部免打扰设置"),i("notice",v,g)}),v.querySelector(".lv-cfg-mark-all-read-btn")?.addEventListener("click",()=>{N.markAllRead(),g("已全部标为已读"),i("notice",v,g),Ne()}),v.querySelector(".lv-cfg-clear-history-btn")?.addEventListener("click",()=>{N.clearHistory(),g("已清空通知历史记录"),i("notice",v,g),Ne()})}},{id:"automation",title:"自动化联动",icon:"🔄",render:(v,g)=>{let E=Wt.getRules();v.innerHTML=`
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
                                    <strong style="font-size:13px;color:var(--lv-lp-text);">${A(z.name)}</strong>
                                    <span style="font-size:11px;color:var(--lv-lp-text-sub);">${A(z.desc||`${z.triggerSource} ➔ ${z.actionPlugin}`)}</span>
                                </div>
                                <input type="checkbox" class="lv-cfg-rule-toggle" data-rule-id="${A(z.id)}" ${z.enabled?"checked":""} style="cursor:pointer;flex-shrink:0;width:18px;height:18px;" />
                            </label>
                        `).join("")}
                    </div>
                `,v.querySelectorAll(".lv-cfg-rule-toggle").forEach(z=>{z.addEventListener("change",()=>{let Y=z.getAttribute("data-rule-id");Y&&(Wt.toggleRule(Y,!!z.checked),g(z.checked?"✓ 规则已启用":"✓ 规则已停用"))})})}}],m=[...b,...La],M=m.find(v=>v.id===e)||m[0];M&&(e=M.id);let I=t.querySelector(".lv-cfg-sidebar"),$=t.querySelector(".lv-cfg-panel"),_=()=>{I&&(I.innerHTML=m.map(v=>`
            <button type="button" class="lv-cfg-tab-btn ${v.id===e?"active":""}" data-cfg-tab="${v.id}">
                <span>${v.icon}</span>
                <span>${A(v.title)}</span>
                ${v.badge?`<span style="font-size:10px;padding:1px 5px;border-radius:10px;background:rgba(37,99,235,0.1);color:#2563eb;margin-left:auto;">${A(v.badge)}</span>`:""}
            </button>
        `).join(""),I.querySelectorAll(".lv-cfg-tab-btn").forEach(v=>{v.addEventListener("click",()=>{let g=v.getAttribute("data-cfg-tab");g&&g!==e&&(ie(6),e=g,_(),S())})}))},S=()=>{if(!$)return;$.innerHTML="";let v=m.find(g=>g.id===e)||m[0];v&&v.render($,c)};_(),S()}function _n(){if(typeof y>"u")return;try{De?.pop?.("lv-sponsor-modal")}catch{}let n=y.getElementById("lv-sponsor-modal-mask");if(n)try{n.remove()}catch{}let t=`${q.resolveLvAssetBase?q.resolveLvAssetBase():"./"}lv-sponsor-card.png`,o=y.createElement("div");o.id="lv-sponsor-modal-mask",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-label","为小飞驴投喂 Token 算力"),o.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.58);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;animation:lvNoticeFadeIn 0.16s ease-out both;";let l=y.createElement("div");l.style.cssText="position:relative;background:var(--lv-lp-card-bg,#ffffff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));border-radius:18px;box-shadow:0 20px 48px -12px rgba(15,23,42,0.28);max-width:min(92vw,680px);max-height:min(92vh,840px);overflow-y:auto;padding:20px 22px;display:flex;flex-direction:column;align-items:center;gap:14px;box-sizing:border-box;",l.innerHTML=`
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
            <img class="lv-sponsor-img" src="${A(t)}" alt="小飞驴生态投喂 Token 赞助码" style="width:100%;max-width:620px;height:auto;display:block;border-radius:12px;" />
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;padding-top:2px;flex-wrap:wrap;gap:8px;">
            <span style="font-size:11px;color:var(--lv-lp-text-sub,#94a3b8);">📱 打开微信 / 支付宝 [扫一扫] 直接投喂 · 点击空白处或 Esc 键关闭</span>
            <button type="button" class="lv-pop-sub-btn lv-sponsor-done-btn" style="padding:5px 16px;font-size:12px;font-weight:600;border-radius:8px;background:var(--lv-lp-panel-bg,#f1f5f9);color:var(--lv-lp-text,#0f172a);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));cursor:pointer;">✕ 关闭</button>
        </div>
    `;let r=l.querySelector(".lv-sponsor-img"),c=l.querySelector(".lv-sponsor-img-box");r&&c&&r.addEventListener("error",()=>{c.innerHTML=`<div style="padding:20px;text-align:center;font-size:13px;line-height:1.7;color:var(--lv-lp-text,#0f172a);">感谢支持小飞驴生态！暂未加载赞助二维码，欢迎加入官方交流反馈群 <strong>${A(Fe)}</strong> 或联系邮箱 <strong>${A(zt)}</strong>。</div>`}),o.appendChild(l),y.body.appendChild(o);let i=null,a=!1,f=x=>{if(!(x.isComposing||x.keyCode===229)&&x.key==="Escape"){if(x.defaultPrevented)return;let b=De?.top?.();if(b&&b.id!=="lv-sponsor-modal")return;x.preventDefault?.(),x.stopPropagation?.(),x.stopImmediatePropagation?.(),s()}},s=()=>{try{i?.()}catch{}i=null;try{De?.pop?.("lv-sponsor-modal")}catch{}if(a){a=!1;try{y.removeEventListener("keydown",f,!0)}catch{}}try{o.remove()}catch{}};typeof De?.push=="function"?i=De.push({id:"lv-sponsor-modal",type:"dialog",layer:"modal",dismiss:()=>(s(),!0)}):(a=!0,y.addEventListener("keydown",f,!0)),wt(o,s),l.querySelector(".lv-sponsor-close-btn")?.addEventListener("click",s),l.querySelector(".lv-sponsor-done-btn")?.addEventListener("click",s)}function _o(){try{let n=typeof globalThis<"u"?globalThis:null,e=typeof u<"u"?u:null,t=typeof n?.require=="function"?n.require:typeof e?.require=="function"?e.require:null;if(typeof t=="function")try{let l=t("siyuan");if(l)return l}catch{}let o=kt("siyuan");if(o)return o;if(n?.siyuan)return n.siyuan;if(e?.siyuan)return e.siyuan}catch{}return null}async function Za(n){if(!n||!n.notebookId)return!1;try{let t=_o()?.openDocTreeMenu;if(typeof t=="function")return!!await t({items:[{notebookId:n.notebookId,id:n.docId}],position:n.position})}catch(e){console.warn("[lvKit] showDocTreeNativeMenu 调用失败:",e)}return!1}async function Xa(n){try{let t=_o()?.openAssetPicker;if(typeof t=="function"){let o=await t(n||{});return o&&typeof o.path=="string"?{path:o.path}:null}}catch(e){console.warn("[lvKit] openNativeAssetPicker 调用失败:",e)}return null}function Bn(){let n=Fe;try{let l=(typeof ze<"u"?ze:null)||(typeof u<"u"?u.navigator:null);l&&l.clipboard&&typeof l.clipboard.writeText=="function"&&l.clipboard.writeText(n).catch(()=>{})}catch{}let e="tencent://groupwpa/?subcmd=all&param=7B2267726F757055696E223A3837313730373733352C2274696D655374616D70223A313533353435333830307D",t=`https://qm.qq.com/cgi-bin/qm/qr?k=1&jump_from=webapi&authKey=1&group_code=${n}`,o=!1;try{let l=kt("electron");if(!l&&typeof u<"u"&&u.require)try{l=u.require("electron")}catch{}let r=l?.shell||(u?.require?u.require("electron")?.shell:null);r&&typeof r.openExternal=="function"&&(r.openExternal(e).catch(()=>{r.openExternal(t).catch(()=>{})}),o=!0)}catch{}if(!o&&typeof u<"u")try{let l=y.createElement("iframe");l.style.display="none",l.src=e,y.body.appendChild(l),Ee(()=>{try{l.remove()}catch{}},2e3)}catch{try{u.open(e,"_blank")}catch{}}N.capsule({source:"小驴罗盘",message:`✓ 已复制 QQ 群号 ${n}，正在呼起 QQ 客户端申请加群…`,duration:3500,level:"success",archive:!1})}let dt="",Ht=0,on=[],Bo=0;async function Dt(n=!1,e){let t=V.now();if(!n&&!e&&on.length>0&&t-Bo<3e4)return on;let o=e??fe;try{let l=await o("/api/notebook/lsNotebooks",{}),r=l?.data?.notebooks;if(l&&l.code===0&&Array.isArray(r)){let c=r.filter(i=>i&&i.id&&!i.closed).map(i=>({id:String(i.id).trim(),name:String(i.name||i.id)}));return!e&&c.length>0&&(on=c,Bo=t),c}}catch{}return null}async function pt(n=!1,e){let t=await Dt(n,e);return t!==null?t:e?[]:on}async function On(n){let e=je(),t=e.lifeLogNotebookId?.trim()||e.diaryNotebookId?.trim()||e.quickNoteNotebookId?.trim(),o=n??fe,l=V.now(),r=async c=>{if(!c)return!1;try{let i=await Dt(!1,n);if(!i||i.length===0)return!1;let a=i.find(f=>f.id===c);return!(!a||Zt(a.name))}catch{return!1}};if(t&&await r(t))return t;try{if(typeof u<"u"){let c=u,i=c.siyuan?.storage?.["local-dailynoteid"]||c.siyuan?.config?.note?.dailyNote?.notebook||c.siyuan?.config?.general?.dailyNote?.notebook;if(i&&typeof i=="string"&&i.trim()&&await r(i.trim()))return n||(dt=i.trim(),Ht=l),i.trim();let f=Ie()?.getItem("local-dailynoteid");if(f&&typeof f=="string"&&f.trim()&&await r(f.trim()))return n||(dt=f.trim(),Ht=l),f.trim()}}catch{}if(!n&&dt&&l-Ht<6e4&&await r(dt))return dt;try{let c=await o("/api/query/sql",{stmt:"SELECT box FROM blocks WHERE type='d' AND (ial LIKE '%custom-dailynote-%' OR hpath LIKE '%/daily note/%' OR hpath LIKE '%/日记/%') AND box != '' AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' AND content NOT LIKE '%(Conflicted%' AND hpath NOT LIKE '%(冲突%' AND hpath NOT LIKE '%conflict%' AND hpath NOT LIKE '%(Conflicted%' ORDER BY updated DESC LIMIT 1"});if(c.code===0&&Array.isArray(c.data)&&c.data[0]?.box){let i=String(c.data[0].box).trim(),f=(await Dt(!1,n))?.find(s=>s.id===i&&!Zt(s.name));if(f&&f.id)return n||(dt=f.id,Ht=l),f.id}}catch{}try{let c=await Dt(!1,n);if(!c||c.length===0)return"";let i=c.filter(a=>!Zt(a.name));if(i.length>0){let a=i.find(f=>/^(日记|Daily|Journal|我的笔记|默认)/i.test(f.name))||i.find(f=>/日记|daily\s*note|journal/i.test(f.name))||i[0];if(a&&a.id)return n||(dt=a.id,Ht=l),a.id}}catch{}return""}async function We(n){if(!n)return!1;let e=Oe();try{let t=u.siyuan,o=u.__LV_HOST_API__,l=o?.app||t?.app||u.siyuanApp;if(e){if(typeof o?.openMobileFileById=="function")return await o.openMobileFileById(l,n),!0;if(typeof t?.mobile?.tabs?.open=="function")return await t.mobile.tabs.open({id:n}),!0;if(typeof u.openMobileFileById=="function")return await u.openMobileFileById(l,n),!0;{let c=kt("siyuan");if(c&&typeof c.openMobileFileById=="function")return await c.openMobileFileById(l,n),!0}}else{if(typeof o?.openTab=="function")return await o.openTab({app:l,doc:{id:n}}),!0;if(typeof u.openTab=="function")return await u.openTab({app:l,doc:{id:n}}),!0;{let c=kt("siyuan");if(c&&typeof c.openTab=="function")return await c.openTab({app:l,doc:{id:n}}),!0}}let r=u.siyuanContacts;if(r&&typeof r.openPerson=="function"&&await r.openPerson(n))return!0;if(typeof y<"u"&&y.body&&typeof y.createElement=="function"){let c=y.createElement("a");return c.href=`siyuan://blocks/${n}`,c.style.display="none",y.body.appendChild(c),c.click(),c.remove(),!0}}catch(t){console.warn("[LvLaunchpad] openDocumentById failed:",t)}return!1}async function Ja(n,e){if(!n)return!1;let t=Oe();try{let o=u.siyuan,l=u.__LV_HOST_API__,r=l?.app||o?.app||u.siyuanApp;if(!t){let c=l?.openTab||u.openTab;if(typeof c=="function")return await c({app:r,doc:{id:e||n,action:["cb-get-hl","cb-get-focus"]},blockId:n!==e?n:void 0}),!0}}catch{}return We(n)}async function Oo(){let n=q.getMuteSyncBag?.(),e=q.NOTICE_MUTE_FILE_PATH||"/data/storage/petal/xiaolv-suite/notice-mute.json";if(!n||typeof u>"u"||n.hasSyncedMuteFromDisk)return;let t=globalThis;if(!(typeof t.process<"u"&&(t.process.env?.NODE_ENV==="test"||t.process.env?.VITEST))){n.hasSyncedMuteFromDisk=!0;try{let o=null;if(typeof Ue=="function")try{let i=await Ue("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:e})});if(i.status===200){let a=await i.text();try{o=JSON.parse(a)}catch{}}}catch{}if(!o)try{let i=await fe("/api/file/getFile",{path:e});if(i)if(i.code===0&&i.data){let a=typeof i.data=="string"?i.data:JSON.stringify(i.data);try{o=JSON.parse(a)}catch{}}else typeof i.code>"u"&&typeof i=="object"&&(o=i)}catch{}if(!o||typeof o!="object"||Array.isArray(o))return;let l=V.now(),r=q.loadMuteUntilMap?.()||{},c=!1;for(let[i,a]of Object.entries(o))n.pendingDeletedMuteKeys.has(i)||typeof a=="number"&&Number.isFinite(a)&&a>l&&(!r[i]||a>r[i])&&(r[i]=a,c=!0);c&&q.saveMuteUntilMap?.(r,!1)}catch{n.hasSyncedMuteFromDisk=!1}}}function Ro(n){let e=q.getMuteSyncBag?.(),t=q.NOTICE_MUTE_FILE_PATH||"/data/storage/petal/xiaolv-suite/notice-mute.json";if(!e||typeof u>"u")return;let o=globalThis;typeof o.process<"u"&&(o.process.env?.NODE_ENV==="test"||o.process.env?.VITEST)||(e.diskMuteSyncTimer&&Ce(e.diskMuteSyncTimer),e.diskMuteSyncTimer=Ee(async()=>{if(e.diskMuteSyncTimer=null,e.isDiskMuteSyncInFlight){e.pendingResyncMap={...n};return}e.isDiskMuteSyncInFlight=!0;let l=new Set(e.pendingDeletedMuteKeys);try{let r={};if(typeof Ue=="function")try{let f=await Ue("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:t})});if(f.status===200){let s=await f.text();try{let x=JSON.parse(s);x&&typeof x=="object"&&!Array.isArray(x)&&(r=x)}catch{}}}catch{}let c=V.now(),i={};for(let[f,s]of Object.entries(r))e.pendingDeletedMuteKeys.has(f)||typeof s=="number"&&Number.isFinite(s)&&s>c&&(i[f]=s);for(let[f,s]of Object.entries(n))typeof s=="number"&&Number.isFinite(s)&&s>c&&(i[f]=Math.max(i[f]??0,s));let a=JSON.stringify(i,null,2);if(typeof FormData<"u"&&typeof Blob<"u"&&typeof Ue=="function"){let f=new FormData;f.append("path",t),f.append("file",new Blob([a],{type:"application/json"}),"notice-mute.json"),await Ue("/api/file/putFile",{method:"POST",body:f});for(let s of l)e.pendingDeletedMuteKeys.delete(s)}}catch{}finally{if(e.isDiskMuteSyncInFlight=!1,e.pendingResyncMap){let r=e.pendingResyncMap;e.pendingResyncMap=null,Ro(r)}}},400))}function er(n){if(typeof u>"u"||typeof y>"u"||!y.body||typeof Wn>"u")return()=>{};let e=u,t=e.__LV_MODAL_HARMONIZER__||(e.__LV_MODAL_HARMONIZER__={obs:null,refCount:0,sweepStopped:!1,sweepTimer:null,processedEls:null,recentSigs:null,hiddenEls:new Map});t.refCount++;let o="#lv-notice-host, #lv-launchpad-sheet-mask, #lv-launchpad-mobile-ball, #lv-launchpad-mobile-entry, #lvLaunchpadDesktopEntry, #lv-desktop-launchpad-popover";t.processedEls||(t.processedEls=new WeakSet),t.recentSigs||(t.recentSigs=new Map),t.hiddenEls||(t.hiddenEls=new Map);let l=t.processedEls,r=t.recentSigs,c=t.hiddenEls,i=m=>{try{return!!m.closest?.(o)}catch{return!1}},a=m=>{try{let M=typeof y<"u"?y.activeElement:null;if(M&&an(m,M)||typeof m.querySelector=="function"&&m.querySelector("textarea, input[type=text], input[type=search], [contenteditable=true], .protyle-wysiwyg")||typeof m.matches=="function"&&m.matches(":hover"))return!0}catch{}return!1},f=()=>{if(t.sweepStopped=!0,t.sweepTimer!==null){try{Ce(t.sweepTimer)}catch{}t.sweepTimer=null}for(let[m,M]of c.entries())try{m.classList?.remove?.("lv-ext-modal-hidden"),m.style&&(M.display?m.style.display=M.display:(m.style.removeProperty?.("display"),m.style.display==="none"&&(m.style.display="")),M.pointerEvents?m.style.pointerEvents=M.pointerEvents:(m.style.removeProperty?.("pointer-events"),m.style.pointerEvents==="none"&&(m.style.pointerEvents="")))}catch{}c.clear(),t.processedEls=new WeakSet};t.restoreHidden=f;let s=m=>{if(rt().externalModalHarmonizer!==!1)try{t.processedEls?.add(m);let M=(m.textContent||"").replace(/\s+/g," ").trim();if(M&&!M.includes("小驴全家桶")&&!M.includes("小驴罗盘")){let _=M.replace(/\d+\s*个提醒/g," ").replace(/稍后处理/g," ").replace(/\s+/g," ").trim()||M,S=_.length>70?_.slice(0,70)+"…":_,v=S.slice(0,40),g=V.now();try{for(let[E,z]of r)g-z>6e4&&r.delete(E)}catch{}r.has(v)||(r.set(v,g),n.post({id:`sy_ext_${V.now()}_${Math.random().toString(36).slice(2,6)}`,mode:"card",source:"日程与任务",category:"external-reminder",title:"日程提醒已由罗盘统一收拢",message:S,level:"info",createdAt:V.now(),repeatCount:1,read:!1,actions:[{label:"查看罗盘",primary:!0,onClick:()=>Se().open(),dismissAfterClick:!0}]}))}let I=m.querySelector('.tm-calendar-reminder-close, [data-tm-penalty-action="close"]');I&&typeof I.click=="function"?Ee(()=>{try{I.click()}catch{}},60):(c.has(m)||c.set(m,{display:m.style?.display||"",pointerEvents:m.style?.pointerEvents||""}),m.classList?.add?.("lv-ext-modal-hidden"),m.style?.setProperty?.("display","none","important"),m.style?.setProperty?.("pointer-events","none","important"))}catch{}},x=()=>{try{if(rt().externalModalHarmonizer===!1||typeof y>"u"||y.hidden)return;let m=y.body;if(!m||typeof m.querySelectorAll!="function"||!(typeof m.querySelector=="function"?!!m.querySelector(".b3-dialog--open, .tm-remind-modal, .tm-calendar-reminder-toast, .tm-prompt-modal"):!0))return;m.querySelectorAll(".tm-remind-modal, .tm-calendar-reminder-toast, .tm-prompt-modal").forEach(v=>{if(!(t.processedEls?.has(v)||i(v)||a(v))){if(v.classList?.contains?.("tm-prompt-modal")){let g=v.textContent||"";if(!(g.includes("个提醒")&&g.includes("稍后处理")))return}s(v)}});let $=v=>v.includes("tm-")||v.includes("task-horizon")||/remind|notif|alert|popup|dialog|modal/i.test(v),_=[],S=m.children;for(let v=0;v<S.length;v++){let g=S[v];if(!g||g.nodeType!==1)continue;let E=`${g.className||""} ${g.id||""}`;if(!$(E))continue;_.push(g);let z=g.children;for(let Y=0;Y<z.length;Y++){let J=z[Y];if(!J||J.nodeType!==1)continue;let re=`${J.className||""} ${J.id||""}`;$(re)&&_.push(J)}}for(let v of _){if(t.processedEls?.has(v)||i(v)||a(v))continue;let g=v.textContent||"";g.includes("个提醒")&&g.includes("稍后处理")&&(g.includes("小驴全家桶")||g.includes("小驴罗盘")||g.includes("小驴通知中心")||s(v))}}catch{}},b=m=>{if(!(t.sweepStopped||rt().externalModalHarmonizer===!1))try{t.sweepTimer=Ee(()=>{t.sweepTimer=null,!(t.sweepStopped||rt().externalModalHarmonizer===!1)&&((typeof y>"u"||!y.hidden)&&x(),b(1e4))},m)}catch{}};if(t.resume=()=>{rt().externalModalHarmonizer!==!1&&(t.sweepStopped=!1,b(200))},!t.obs){rt().externalModalHarmonizer!==!1&&b(1200),t.obs=new Wn(m=>{if(rt().externalModalHarmonizer!==!1&&!(typeof y<"u"&&y.hidden))for(let M of m)M.addedNodes?.forEach?.(I=>{let $=I;if(!$||typeof $.querySelector!="function"||t.processedEls?.has($)||i($)||a($))return;let _=`${$.className||""} ${$.id||""}`;if(!($.classList?.contains?.("b3-dialog--open")||$.classList?.contains?.("tm-remind-modal")||$.classList?.contains?.("tm-calendar-reminder-toast")||_.includes("tm-")||_.includes("task-horizon")||/remind|notif|alert|popup|dialog|modal/i.test(_)))return;let v=$.textContent||"";if(v.includes("小驴全家桶")||v.includes("小驴罗盘")||v.includes("小驴通知中心"))return;($.classList?.contains?.("tm-remind-modal")||$.classList?.contains?.("tm-calendar-reminder-toast")||v.includes("个提醒")&&v.includes("稍后处理"))&&s($)})});try{t.obs.observe(y.body,{childList:!0,subtree:!1})}catch{}}return()=>{if(t.refCount--,t.refCount<=0&&t.obs){try{t.obs.disconnect()}catch{}t.obs=null,f(),delete e.__LV_MODAL_HARMONIZER__}}}return{version:Zo,ensureDesktopStyles:go,openJoinQqGroup:Bn,showDocTreeNativeMenu:Za,openNativeAssetPicker:Xa,listOpenNotebooks:pt,resolveDailyNotebookId:On,openDocumentById:We,openBlockById:Ja,wireExternalModalHarmonizer:er,syncMuteUntilFromDisk:Oo,scheduleSaveMuteUntilToDisk:Ro,buildInboxDrawerHtml:$o,buildLaunchpadPopoverHtml:qn,getTodaySummary:Ut,openDesktopLaunchpadPopover:Co,openDesktopLaunchpadPopoverImpl:Ao,closeDesktopLaunchpadPopover:ve,openMobileSheet:Ho,openMobileSheetImpl:Do,closeMobileSheet:pe,checkAndTriggerBedline:ga,openPluginBazaarSettings:Po,openTaskManager:Jt,openNewTask:en,reloadUI:Mn,randomWalk:Ct,compressAndPutImageFile:zo,openEcosystemBackupExportDialog:Va,openEcosystemRestoreDialog:Ya,lvConfirm:Qa,lvPrompt:Ga,openClipPreviewModal:Pn,pasteToDailyNote:nn,mountQuickModal:ct,openQuickNoteDialog:Qe,openLifeLogDialog:At,openQuickWorkspaceConfig:zn,openSponsorModal:_n,openDiaryBottom:Ze,writeTodayActivityReview:xn,buildDiagnosticReport:Ma,findTodayDailyNoteDocIdByFileTree:So,findTodayDailyNoteProbe:st,findTodayDailyNoteDocId:_a,findOrCreateTodayDailyNoteDocId:Sn,ensureXiaolvDiaryZone:Tn,appendMarkdownToDailyNote:tt,appendXiaolvLifeLogToDailyNote:Ra,queryXiaolvLifeLogs:ja,parseXiaolvLifeLogBlock:fo,maybeShowOnboardingCard:xa,maybeShowDesktopConvergenceOnboarding:wa,exportBackupFull:Fa,restoreBackupFull:Ka}}var Go={protocol:210,init:Qo};try{if(typeof window<"u"){let q=window;q.__LV_KIT_CHUNKS__||(q.__LV_KIT_CHUNKS__={}),q.__LV_KIT_CHUNKS__["lv-kit-compass"]=Go}}catch{}var cr=Go;return ir(dr);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-compass"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
