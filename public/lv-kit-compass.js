/* lv-kit-compass v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var Vn=Object.defineProperty;var lr=Object.getOwnPropertyDescriptor;var ir=Object.getOwnPropertyNames;var sr=Object.prototype.hasOwnProperty;var cr=(q,f)=>{for(var g in f)Vn(q,g,{get:f[g],enumerable:!0})},dr=(q,f,g,Ie)=>{if(f&&typeof f=="object"||typeof f=="function")for(let Q of ir(f))!sr.call(q,Q)&&Q!==g&&Vn(q,Q,{get:()=>f[Q],enumerable:!(Ie=lr(f,Q))||Ie.enumerable});return q};var pr=q=>dr(Vn({},"__esModule",{value:!0}),q);var vr={};cr(vr,{createCompassChunk:()=>Xo,default:()=>fr});var ur=`#lv-launchpad-sheet-mask {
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
.lv-sheet-result-group { font-size: 11px; font-weight: 700; color: var(--lv-lp-accent); padding: 6px 2px 2px; }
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
#lv-notice-host .lv-notice-card,
#lv-notice-host .lv-notice-capsule,
.lv-desktop-launchpad-popover {
animation: none !important;
transition: none !important;
}
}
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
@media (orientation: landscape) and (max-height: 500px) {
#lv-launchpad-sheet-mask .lv-sheet { max-height: 92dvh; padding-top: 8px; }
.lv-sheet-grid { gap: 8px; }
.lv-sheet-hint { display: none; }
}
.lv-sheet-tile, .lv-sheet-action-chip, .lv-sheet-result, .lv-sheet-close, .lv-sheet-moon, .lv-sheet-today-chip { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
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
}`;function Xo(q){let f=q.window,g=q.document,Ie=q.localStorage,Q=q.Date||globalThis.Date,gr=q.location,_e=q.navigator,Ve=q.fetch,we=q.setTimeout,Ce=q.clearTimeout,br=q.setInterval,yr=q.clearInterval,mr=q.requestAnimationFrame,hr=q.cancelAnimationFrame,xr=q.CustomEvent,Ae=q.Event,Yn=q.MutationObserver||(typeof globalThis.MutationObserver=="function"?globalThis.MutationObserver:void 0),ea=q.PROTOCOL_VERSION??210,sn=q.safeNodeContains||((n,t)=>{if(!n||!t||typeof n!="object"||typeof t!="object")return!1;let e=n;if(typeof e.contains!="function")return!1;try{if(typeof Node=="function"){let o=n instanceof Node,l=t instanceof Node;if(o&&!l||!l&&typeof t.nodeType!="number")return!1}else if(typeof t.nodeType!="number")return!1;return!!e.contains(t)}catch{return!1}}),at=q.getTodayKey,Me=q.getSafeLocalStorage,H=q.escapeHtml,De=q.lvSurfaceStack,wr=q.withDocLock,cn=q.getNotifyFocusUntil,rt=q.isNotifyFocusActive,dn=q.setNotifyFocusUntil,pn=q.clearNotifyFocus,D=q.lvNotify,Qn=q.persistSecretToSiyuanSlot,ta=q.getAiHub,pt=q.getActivityHub,mt=q.lvActivity,_t=q.lvBackup,Oe=q.LV_FEEDBACK_QQ_GROUP,Bt=q.LV_FEEDBACK_EMAIL,Rt=q.sanitizeLvUserError||((n,t="未知原因")=>String(n?.msg||n?.message||t)),ht=()=>{try{q.openConflictResolverDialog?.()}catch{}},Ot=q.lvEcosystem,kr=q.getReconciliationWhitelist,Er=q.saveReconciliationWhitelist,Lr=q.addReconciliationWhitelist,Sr=q.removeReconciliationWhitelist,Tr=q.isReconciliationWhitelisted,qr=q.formatSyTimestamp,$r=q.formatBlockType,Ir=q.isBenignHomonymTitle,na=()=>q.getLvAiJudge(),Mr=new Proxy({},{get(n,t){let e=na(),o=e?.[t];return typeof o=="function"?o.bind(e):o}}),Gn=q.getLaunchpadStates,Zn=q.restoreAllHiddenPlugins,Se=q.getLaunchpadHub,Cr=q.MOBILE_ENTRY_ID,oa=q.DESKTOP_ENTRY_ID,Ye=q.MOBILE_SHEET_ID,Ne=q.isMobileFrontend,ce=q.hapticFeedback,ut=q.getMobileEntryMode,un=q.setMobileEntryMode,Pe=q.refreshEntryBadgeDot,Ke=q.getLaunchpadRuntimeBag,Xe=q.syncTopBarConvergence,Xn=q.DESKTOP_POPOVER_ID,Jn=q.iconIdCandidates||(n=>n?[n]:[]),aa=q.bedlineDue||(()=>!1),ra=q.isDesktopPopoverOpen,Ft=q.syncEntryOpenState;function eo(){let n=Ke();if(n.lvPopoverPressDepth=0,n.lvPopoverDeferredSwap=null,n.lvPopoverPressCleanups.length>0){let t=n.lvPopoverPressCleanups.splice(0,n.lvPopoverPressCleanups.length);for(let e of t)try{e()}catch{}}}function to(n){let t=Ke();if(t.lvPopoverPressDepth>0){t.lvPopoverDeferredSwap=n;return}n()}let no="lv_launchpad_view_mode",oo="lv_launchpad_action_limit";function la(){let n=Me();if(!n)return"grid";try{return n.getItem(no)==="list"?"list":"grid"}catch{return"grid"}}function ia(n){let t=Me();if(t)try{t.setItem(no,n)}catch{}}function sa(){let n=Me();if(!n)return 3;try{return n.getItem(oo)==="all"?"all":3}catch{return 3}}function ca(n){let t=Me();if(t)try{t.setItem(oo,String(n))}catch{}}function ge(n=!1){if(typeof g>"u")return;try{De.pop("lv-desktop-launchpad-popover")}catch{}eo(),Ft(!1);try{Pe()}catch{}let t=g.getElementById(Xn);if(!t)return;let e=Ke();if(e.desktopPopoverOutsideBindTimer!==null){try{typeof f<"u"?f.clearTimeout(e.desktopPopoverOutsideBindTimer):Ce(e.desktopPopoverOutsideBindTimer)}catch{}e.desktopPopoverOutsideBindTimer=null}if(e.desktopPopoverKeyDownHandler&&typeof f<"u"&&(f.removeEventListener("keydown",e.desktopPopoverKeyDownHandler,!0),e.desktopPopoverKeyDownHandler=null),e.desktopPopoverOutsideClickHandler&&typeof f<"u"&&(f.removeEventListener("mousedown",e.desktopPopoverOutsideClickHandler,!0),e.desktopPopoverOutsideClickHandler=null),e.desktopPopoverResizeHandler&&typeof f<"u"&&(f.removeEventListener("resize",e.desktopPopoverResizeHandler),e.desktopPopoverResizeHandler=null),n){try{t.remove()}catch{}try{typeof f<"u"&&f.__LV_SYNC_NOTICE_AVOIDANCE__?.()}catch{}return}t.classList&&typeof t.classList.add=="function"&&t.classList.add("lv-popover-closing");try{typeof f<"u"&&f.__LV_SYNC_NOTICE_AVOIDANCE__?.()}catch{}we(()=>{try{t.remove()}catch{}try{typeof f<"u"&&f.__LV_SYNC_NOTICE_AVOIDANCE__?.()}catch{}},150)}let da=(...n)=>q.getAiHubUi?.()?.buildAiWaterfallFlowchartHtml?.(...n)??"",pa=(...n)=>q.getAiHubUi?.()?.buildAiTierCardsHtml?.(...n)??"",ao=q.recomputeBallSuppression,Ar=q.wireMobileSuppression;function ua(){let n=Ke();if(!(n.sheetHistoryArmed||typeof f>"u"))try{let t=f.history;if(!t||typeof t.pushState!="function")return;t.pushState({lvSheet:!0},""),n.sheetHistoryArmed=!0;let e=()=>{if(typeof f.removeEventListener=="function")try{f.removeEventListener("popstate",e)}catch{}n.sheetHistoryArmed=!1,n.sheetPopHandler===e&&(n.sheetPopHandler=void 0),ue()};n.sheetPopHandler=e,typeof f.addEventListener=="function"&&f.addEventListener("popstate",e)}catch{}}function fa(){let n=Ke();if(!!n.sheetPopHandler&&typeof f<"u"&&typeof f.removeEventListener=="function"&&n.sheetPopHandler)try{f.removeEventListener("popstate",n.sheetPopHandler)}catch{}if(n.sheetPopHandler=void 0,n.sheetHistoryArmed&&typeof f<"u"){n.sheetHistoryArmed=!1;try{let e=f.history;e?.state?.lvSheet&&typeof e.back=="function"&&e.back()}catch{}}}function ue(n=!1){if(typeof g>"u")return;let t=Ke();if(Ft(!1),t.sheetViewportCleanup){try{t.sheetViewportCleanup()}catch{}t.sheetViewportCleanup=void 0}fa();let e=g.getElementById(Ye);if(!e||!n&&e.classList.contains("lv-sheet-closing"))return;try{De.pop("lv-launchpad-mobile-sheet")}catch{}Pe(),ao();let o=typeof globalThis.matchMedia=="function"&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;if(n||o){if(t.sheetCloseTimer!==void 0){try{f.clearTimeout(t.sheetCloseTimer)}catch{}t.sheetCloseTimer=void 0}try{e.remove()}catch{}return}if(e.classList.add("lv-sheet-closing"),t.sheetCloseTimer!==void 0)try{f.clearTimeout(t.sheetCloseTimer)}catch{}t.sheetCloseTimer=f.setTimeout(()=>{if(t.sheetCloseTimer=void 0,g.getElementById(Ye)===e)try{e.remove()}catch{}},190)}let ro="lv_launchpad_recent_tiles",va=6,lo="lv_launchpad_search_history",ga=6;function fn(){let n=Me();if(!n)return[];try{let t=JSON.parse(n.getItem(lo)??"[]");return Array.isArray(t)?t.filter(e=>typeof e=="string"&&e.trim()!==""):[]}catch{return[]}}function vn(n){let t=n.trim(),e=Me();if(!(!e||!t))try{let o=[t,...fn().filter(l=>l!==t)].slice(0,ga);e.setItem(lo,JSON.stringify(o))}catch{}}function gn(){let n=Me();if(!n)return[];try{let t=n.getItem(ro),e=t?JSON.parse(t):[];return Array.isArray(e)?e.filter(o=>typeof o=="string"):[]}catch{return[]}}function Fe(n){let t=Me();if(!(!t||!n))try{let e=[n,...gn().filter(o=>o!==n)].slice(0,va);t.setItem(ro,JSON.stringify(e))}catch{}}function io(n){if(!n||typeof g>"u")return null;for(let t of Jn(n))try{if(g.getElementById(t))return`#${t}`}catch{}try{let t=l=>l.toLowerCase().replace(/[^a-z0-9]/g,""),e=new Set(Jn(n).map(t)),o=g.querySelectorAll("symbol[id]");for(let l of Array.from(o))if(e.has(t(l.id)))return`#${l.id}`}catch{}return null}function jt(){if(!(typeof g>"u"||!Ne()))try{let n=[".b3-dialog__container.lc-checkin-dialog",".b3-dialog__container.lvct-mobile-dialog",".b3-dialog__container.glean-dialog--fullscreen",".lv-hub-mobile-dialog",".lv-review-mobile-dialog",".b3-dialog__container.lv-exam-dialog",".b3-dialog__container.sw-mobile-switcher-dialog",".b3-dialog__container.xlc-sheet"],t=new Set;g.querySelectorAll(n.join(", ")).forEach(e=>t.add(e)),g.querySelectorAll(".lv-mobile-host").forEach(e=>{let o=e.closest?.(".b3-dialog__container");o&&t.add(o)}),t.forEach(e=>{let o=e.querySelector(".b3-dialog__close")||e.closest(".b3-dialog--open")?.querySelector(".b3-dialog__close");o&&o.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0}))})}catch{}}let ba="lv_launchpad_bedline_reminder",so="lv_launchpad_bedline_last";function ya(){try{return(typeof Ie<"u"?Ie.getItem(ba):null)!=="off"}catch{return!0}}function ma(n=new Q){if(!ya()||!aa(n)||rt()||n.getHours()<20)return!1;let t=mt.getDailyStats(),e=Number(t?.total??0);if(e<=0)return!1;let o=n.toDateString();try{if(typeof Ie<"u"){if(Ie.getItem(so)===o)return!1;Ie.setItem(so,o)}}catch{}return D.card({source:"罗盘",title:"🌙 今日回顾",message:`今天共 ${e} 项生态活动，花一分钟写进日记吧——明天翻开就是完整的自己。`,level:"info",duration:0,category:"bedline",actions:[{label:"立即写入",primary:!0,onClick:async()=>{try{let l=mt.formatAsMarkdown();if(!l||!l.trim()){D.capsule({source:"罗盘",message:"今日暂无生态活动记录",duration:2500});return}try{await _e.clipboard.writeText(l),D.capsule({source:"罗盘",message:"已复制今日回顾，可直接粘贴进日记",duration:3e3})}catch{D.capsule({source:"罗盘",message:"今日回顾已就绪",duration:2500})}}catch{}}},{label:"明天再说"}]}),!0}let ha=q.showMessage,bn=q.DEFAULT_LIFELOG_CATEGORIES||["生活","工作","运动","阅读","饮食","心情","学习","出行"],je=q.getQuickWorkspaceConfig,qe=q.saveQuickWorkspaceConfig,fe=q.lvKernelPost,Hr=q.createSafeAbortController,Dr=(...n)=>q.mountLvAiThinkingCard(...n),xa={生活:"🏡",工作:"💼",运动:"🏃",阅读:"📖",饮食:"🍜",心情:"🌤️",学习:"🎓",出行:"🚗",打卡:"⏱️",理财:"💰",健康:"❤️",人脉:"🤝",灵感:"💡"},wa=n=>xa[n]||"🏷️",xt=q.getCurrentOpenDocInfo,lt=q.getLvEcosystemToggles,Nr=q.isXiaoLvHubNotebook,co=q.getSharedDailyNoteFlightMap,po=q.withDailyNoteLock,uo=q.getXiaolvDiaryZoneConfig,fo=q.setXiaolvDiaryZoneConfig,ka=q.escapeKitIalValue,vo=q.buildXiaolvLifeLogAttrs,Kt=q.getDailyNoteBucket,go=q.invalidateTodayDailyNoteCache,Wt=q.escapeSql,Ut=n=>{if(!n)return{};if(typeof n=="object"&&!Array.isArray(n)){let o={};for(let[l,r]of Object.entries(n))r!=null&&(o[l]=String(r));return o}let t=String(n),e={};for(let o of t.matchAll(/([a-zA-Z0-9-]+)="([^"]*)"/g)){let l=o[1];l&&(e[l]=(o[2]??"").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&"))}return e},bo=n=>{if(!n||typeof n!="object")return null;let t={...Ut(n.ial),...n.attrs||{}};if(n.dom){let $=n.dom.match(/<div[^>]*data-node-id="[^"]*"[^>]*>/i)?.[0]||n.dom;for(let _ of $.matchAll(/(custom-[a-z][a-z0-9-]*)="([^"]*)"/g)){let S=_[1];!S||t[S]||(t[S]=(_[2]??"").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&"))}}if(n.markdown){let $=n.markdown.match(/\{:([^}]*)\}\s*$/);if($&&$[1])for(let[_,S]of Object.entries(Ut($[1])))t[_]||(t[_]=S)}let e="";if(typeof n.markdown=="string"&&n.markdown.trim()?e=n.markdown.replace(/\{:[^}]*\}\s*$/g,"").trim():typeof n.content=="string"&&n.content.trim()?e=n.content.trim():typeof n.dom=="string"&&n.dom.trim()&&(e=[...n.dom.matchAll(/<div[^>]*contenteditable="true"[^>]*>([\s\S]*?)<\/div>/gi)].map(_=>(_[1]??"").replace(/<[^>]+>/g,"")).join(`
`).replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/\u200b/g,"").trim()),e=e.replace(/^[-*+]\s+/,"").trim(),!e)return null;let o=t["custom-lv-lifelog"]==="1",l=!!t["custom-lifelog-type"],r=t["custom-lv-type"]==="event-log",s=e.match(/^(\d{2}:\d{2})\s+([^：:]+)[：:]\s*([\s\S]+)$/);if(!o&&!l&&!r&&!s)return null;let i=s?.[1]||"",a=s?.[2]?.trim()||t["custom-lifelog-type"]||t["custom-lv-action"]||"日常记录",u=s?.[3]?.trim()||e,c,w,b=u.match(/\s*\(\(([a-zA-Z0-9-]+)(?:\s+["']([^"']*)["'])?\)\)\s*$/);b&&(c=b[1],w=b[2]||void 0,u=u.slice(0,b.index).trim());let m=[],M=u.replace(/(?:^|\s)#([^\s#]+)/g,($,_)=>{let S=_.replace(/#$/,"").trim();return S&&!m.includes(S)&&m.push(S),""}).replace(/\s+/g," ").trim(),I=t["custom-lv-date"]||t["custom-lv-biz-date"]||"";if(!I&&n.created){let $=String(n.created).replace(/\D/g,"");$.length>=8&&(I=`${$.slice(0,4)}-${$.slice(4,6)}-${$.slice(6,8)}`)}return{blockId:String(n.blockId||n.id||""),docId:n.root_id||n.rootID,time:i,date:I,type:t["custom-lifelog-type"]||a,body:M||u,tags:m,refDocId:c,refDocTitle:w,source:t["custom-lv-source"]||"legacy",module:t["custom-lv-module"]||"lifelog",eventId:t["custom-lv-event-id"],target:t["custom-lv-target"],amount:t["custom-lv-amount"],quantity:t["custom-lv-quantity"],odometer:t["custom-lv-odometer"],rawContent:e,attrs:t,isLegacy:!o}},wt=(n,t)=>{let e=!1;n.addEventListener("pointerdown",o=>{e=o.target!==n}),n.addEventListener("pointercancel",()=>{e=!1}),n.addEventListener("pointerup",()=>{we(()=>{e=!1},0)}),n.addEventListener("click",o=>{let l=e;e=!1,!l&&o.target===n&&t(o)})},Qe=(n,t)=>{let e=Rt(t,"未知原因");console.warn(`[LvLaunchpad] ${n}:`,t);try{if(typeof D?.capsule=="function"){D.capsule({source:"小驴罗盘",message:`${n}：${e}`,level:"error",duration:2800});return}}catch{}try{ha(`${n}：${e}`,2800,"error","小驴罗盘")}catch{}},Ea=()=>{if(typeof g>"u"||q.isLaunchpadOnboardingDone?.())return;let n=Se().getItems();n.length<3||(q.markLaunchpadOnboardingDonePermanently?.(),D.card({source:"罗盘",category:"launchpad-onboarding",title:"👋 欢迎使用小驴罗盘",message:`已为你收敛 ${n.length} 个插件的入口：点磁贴直达主界面、长按磁贴展开快捷行动、顶部搜索穿透全家桶、🌙 一键专注静音。可在各插件设置中自定义。`,level:"info",duration:0,firstRun:!0,actions:[{label:"我知道了",primary:!0,onClick:()=>{q.markLaunchpadOnboardingDonePermanently?.()}}],onDismiss:()=>{q.markLaunchpadOnboardingDonePermanently?.()}}))},La=n=>{typeof g>"u"||q.isLaunchpadOnboardingDone?.()||(q.markLaunchpadOnboardingDonePermanently?.(),D.card({source:"小驴罗盘",category:"launchpad-convergence",title:"🧭 顶栏已升级为小驴罗盘中枢",message:`已为您将 ${n} 个插件自动收敛至顶栏罗盘图标，告别顶栏拥挤。点击罗盘可直达所有插件与 LifeLog 随手记；若习惯老版独立图标，可一键恢复平铺顶栏！`,level:"info",duration:12e3,firstRun:!0,actions:[{label:"我知道了",primary:!0,onClick:()=>{q.markLaunchpadOnboardingDonePermanently?.()}},{label:"打开罗盘看看",onClick:()=>{q.markLaunchpadOnboardingDonePermanently?.(),Do()}},{label:"一键恢复平铺顶栏",onClick:()=>{q.markLaunchpadOnboardingDonePermanently?.();let t=Se();for(let e of t.getItems())t.setPluginState(e.id,"pinned");Xe()}}],onDismiss:()=>{q.markLaunchpadOnboardingDonePermanently?.()}}))},Sa=q.formatXiaolvLifeLogText,Ta=q.formatXiaolvLifeLogMarkdown,yo=q.lvOmnisearch,Vt=q.lvAutomation,qa=q.customConfigSections,Pr=q.showDocTreeNativeMenu,zr=q.sanitizeFileNameSegment,ze=q.lvBlockAssistant,_r=q.getDoubleClickActionId,Br=q.setDoubleClickActionId;function Yt(n){let t=s=>`<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true">${s}</svg>`,o=[{id:"checkin",pluginId:"siyuan-checkin",name:"习惯打卡",shortName:"打卡",color:"#10b981",iconSvg:t('<circle cx="12" cy="12" r="10" fill="none"/><path d="m9 12 2 2 4-4" fill="none"/>')},{id:"cards",pluginId:"siyuan-lv-cards",name:"卡片复习",shortName:"闪卡",color:"#f59e0b",iconSvg:t('<rect width="18" height="14" x="3" y="5" rx="2" fill="none"/><path d="M7 15h4M7 9h10" fill="none"/>')},{id:"home",pluginId:"siyuan-home",name:"生活到期",shortName:"管家",color:"#3b82f6",iconSvg:t('<rect width="18" height="18" x="3" y="4" rx="2" fill="none"/><line x1="16" x2="16" y1="2" y2="6" fill="none"/><line x1="8" x2="8" y1="2" y2="6" fill="none"/><line x1="3" x2="21" y1="10" y2="10" fill="none"/>')},{id:"glean",pluginId:"siyuan-glean",name:"稍后阅读",shortName:"拾遗",color:"#8b5cf6",iconSvg:t('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="none"/><path d="M6 6h10M6 10h10" fill="none"/>')}].map(s=>{let i=n.find(m=>m.id===s.pluginId);if(!i)return{...s,count:0,badgeText:"",label:"未开启",status:"uninstalled"};let a=String(i.badge??"").trim(),u=0,c,w="empty",b="暂无待办";if(s.id==="checkin"){let m=/(\d+)\s*\/\s*(\d+)/.exec(a);if(m)u=Number(m[1]),c=Number(m[2]),c>0&&u>=c?(w="done",b=`${u}/${c} 全部达成 ✓`):(w=u>0?"pending":"empty",b=`${u}/${c} 项打卡`);else{let M=/(\d+)/.exec(a);M?(u=Number(M[1]),a.includes("✓")||u===0?(w="done",b="今日全达成 ✓"):(w="pending",b=`${u} 项待完成`)):(!a||a.includes("✓"))&&(w="done",b="今日全达成 ✓")}}else{let m={cards:"复习完成 ✓",home:"无临期事务 ✓",glean:"阅读已清空 ✓"},M={cards:"张待复习",home:"项临期待办",glean:"篇稍后读"},I=/(\d+)/.exec(a);I?(u=Number(I[1]),u===0||a.includes("✓")?(w="done",b=m[s.id]||"已完成 ✓"):(w="pending",b=`${u} ${M[s.id]||"项待办"}`)):(!a||a.includes("✓"))&&(w="done",b=m[s.id]||"已完成 ✓")}return{...s,count:u,total:c,badgeText:a,label:b,status:w}}),l=o.filter(s=>s.status!=="uninstalled"),r=l.length>0&&l.every(s=>s.status==="done");return{date:at(),metrics:o,allDone:r}}let kt=q.safeRequire||(()=>null),$a=q.queryActiveProtyle||(()=>null),Qt=()=>{q.ensureStyles?.(),q.injectChunkStyles?.("lv-kit-compass",ur)};if(Qt(),typeof f<"u")try{jo()}catch{}function mo(){if(typeof g>"u"||!g.head||typeof g.createElement!="function")return;let n=`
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
}`,t=g.getElementById("lv-launchpad-desktop-styles");try{let e=String(t?.getAttribute?.("data-lv-ver")||"").split(".");if(t&&((+e[0]||0)>3||(+e[0]||0)==3&&(+e[1]||0)>=4)&&t.textContent)return;let o=t??g.createElement("style");o.id="lv-launchpad-desktop-styles",o.setAttribute?.("data-lv-ver","3.4"),o.textContent=n+`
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
`,t||g.head.appendChild(o)}catch{}}let Ia='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><path d="M17.5 2.5 21.5 6.5 17.5 10.5 13.5 6.5Z" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none"/></svg>',ho={"siyuan-checkin":'<path d="M8 2v4" fill="none"/><path d="M16 2v4" fill="none"/><rect width="18" height="18" x="3" y="4" rx="2" fill="none"/><path d="M3 10h18" fill="none"/><path d="m9 16 2 2 4-4" fill="none"/>',checkin:'<path d="M8 2v4" fill="none"/><path d="M16 2v4" fill="none"/><rect width="18" height="18" x="3" y="4" rx="2" fill="none"/><path d="M3 10h18" fill="none"/><path d="m9 16 2 2 4-4" fill="none"/>',"siyuan-speed-switch":'<rect x="3" y="3" width="18" height="18" rx="2" fill="none"/><path d="M9 3v18" fill="none"/><path d="m15.5 8-3 4.5h3l-2.5 4.5" fill="none"/>',raikiri:'<rect x="3" y="3" width="18" height="18" rx="2" fill="none"/><path d="M9 3v18" fill="none"/><path d="m15.5 8-3 4.5h3l-2.5 4.5" fill="none"/>',"siyuan-home":'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" fill="none"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" fill="none"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none"/>',"siyuan-glean":'<path d="M12 7v14" fill="none"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" fill="none"/>',glean:'<path d="M12 7v14" fill="none"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" fill="none"/>',"siyuan-exam":'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="none"/><path d="m9 12 2 2 4-4" fill="none"/>',exam:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" fill="none"/><path d="m9 12 2 2 4-4" fill="none"/>',"siyuan-lv-cards":'<rect x="6" y="6" width="14" height="16" rx="2.5" fill="none"/><path d="M4 18V5a2.5 2.5 0 0 1 2.5-2.5H17" fill="none"/><path d="m10 14 2.2 2.2 4.3-4.4" fill="none"/>',cards:'<rect x="6" y="6" width="14" height="16" rx="2.5" fill="none"/><path d="M4 18V5a2.5 2.5 0 0 1 2.5-2.5H17" fill="none"/><path d="m10 14 2.2 2.2 4.3-4.4" fill="none"/>',"siyuan-contacts":'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" fill="none"/><circle cx="9" cy="7" r="4" fill="none"/><path d="M22 21v-2a4 4 0 0 0-3-3.87" fill="none"/><path d="M16 3.13a4 4 0 0 1 0 7.75" fill="none"/>',contacts:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" fill="none"/><circle cx="9" cy="7" r="4" fill="none"/><path d="M22 21v-2a4 4 0 0 0-3-3.87" fill="none"/><path d="M16 3.13a4 4 0 0 1 0 7.75" fill="none"/>',"xiaolv-common":'<rect x="4" y="3" width="16" height="18" rx="2" fill="none"/><path d="m10 10-2 2 2 2" fill="none"/><path d="m14 10 2 2-2 2" fill="none"/><path d="M9 17h6" fill="none"/>',common:'<rect x="4" y="3" width="16" height="18" rx="2" fill="none"/><path d="m10 10-2 2 2 2" fill="none"/><path d="m14 10 2 2-2 2" fill="none"/><path d="M9 17h6" fill="none"/>',"siyuan-quickgate":'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" fill="none"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2s-.7 6.13-6.05 11a22 22 0 0 1-3.95 2z" fill="none"/>',quickgate:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" fill="none"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2s-.7 6.13-6.05 11a22 22 0 0 1-3.95 2z" fill="none"/>'},yn={"siyuan-checkin":"#f59e0b",checkin:"#f59e0b","siyuan-speed-switch":"#38bdf8",raikiri:"#38bdf8","siyuan-home":"#10b981",home:"#10b981","siyuan-glean":"#a855f7",glean:"#a855f7","siyuan-exam":"#3b82f6",exam:"#3b82f6","siyuan-lv-cards":"#f43f5e",cards:"#f43f5e","siyuan-contacts":"#f97316",contacts:"#f97316","xiaolv-common":"#14b8a6",common:"#14b8a6","siyuan-quickgate":"#06b6d4",quickgate:"#06b6d4"};function Ge(n,t){return t&&/^#[0-9a-fA-F]{3,8}$/.test(t)?t:(!t||t.startsWith("var(--lv-brand"))&&yn[n]?yn[n]:"var(--b3-theme-primary)"}function Gt(n,t=16){let e=ho[n]||'<rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none"/>';return`<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:${t}px;height:${t}px;fill:none!important;stroke:currentColor!important;" aria-hidden="true">${e}</svg>`}function xo(n,t=16){let e=io(n.svgIcon);return e?`<svg viewBox="0 0 24 24" width="${t}" height="${t}" style="width:${t}px;height:${t}px;stroke:currentColor!important;" aria-hidden="true"><use xlink:href="${e}" href="${e}"></use></svg>`:Gt(n.id,t)}async function ft(n){if(!n)return!1;try{if(typeof _e<"u"&&_e.clipboard&&typeof _e.clipboard.writeText=="function")return await _e.clipboard.writeText(n),!0}catch{}try{let t=kt("electron");if(t?.clipboard&&typeof t.clipboard.writeText=="function")return t.clipboard.writeText(n),!0}catch{}try{if(typeof g<"u"&&g.body){let t=g.createElement("textarea");t.value=n,t.style.position="fixed",t.style.opacity="0",g.body.appendChild(t),t.select();let e=g.execCommand("copy");return t.remove(),e}}catch{}return!1}function Et(n,t){typeof g>"u"||!g.body||(nt({icon:"📋",title:n,badgeHtml:'<span class="lv-qw-badge">手动复制</span>',bodyHtml:`<div style="font-size:12px;color:var(--lv-lp-text-sub);margin-bottom:6px;">系统剪贴板受限，请全选下方内容手动复制：</div><textarea readonly class="lv-qw-textarea lv-manual-copy-ta" style="min-height:170px;font-family:monospace;font-size:11.5px;">${H(t)}</textarea>`,primaryLabel:"再试复制",secondaryLabel:"全选文本",onSave:async(e,o,l)=>{let r=g.querySelector("#lv-quick-workspace-mask .lv-manual-copy-ta");if(r&&(r.focus(),r.select(),r.setSelectionRange?.(0,r.value.length)),l)return;await ft(t)?(o(),D.capsule({source:"剪贴板",message:"✓ 已复制",duration:1800,archive:!1})):e&&(e.textContent="请长按上方文本复制")}}),we(()=>{let e=g.querySelector("#lv-quick-workspace-mask .lv-manual-copy-ta");e&&(e.focus(),e.select())},40))}function mn(n,t){n&&Pt().then(e=>{let o=e.filter(l=>!It(l.name));!n.isConnected||!o.length||(n.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+o.map(l=>`<option value="${H(l.id)}" ${l.id===t?"selected":""}>📔 ${H(l.name)}</option>`).join(""))}).catch(()=>{})}function wo(n){let t=new Q(n),e=new Q,o=t.toDateString()===e.toDateString(),l=String(t.getHours()).padStart(2,"0"),r=String(t.getMinutes()).padStart(2,"0");return o?`${l}:${r}`:`${t.getMonth()+1}/${t.getDate()} ${l}:${r}`}function Ma(n){let t=new Q(n),e=new Q,o=(r,s)=>r.getFullYear()===s.getFullYear()&&r.getMonth()===s.getMonth()&&r.getDate()===s.getDate();if(o(t,e))return"今天";let l=new Q(e.getTime()-864e5);return o(t,l)?"昨天":`${t.getMonth()+1}/${t.getDate()}`}let Je="lv_quick_note_draft",Lt="lv_quick_note_draft_at",Zt="lv_quick_note_target_mode",et="lv_lifelog_draft",St="lv_lifelog_draft_at";function Tt(n){let t=Me();if(!t)return[];try{let e=t.getItem(n),o=e?JSON.parse(e):[];return Array.isArray(o)?o.map(l=>{if(typeof l=="string")return{l};if(l&&typeof l=="object"&&typeof l.l=="string"){let r=l;return{l:r.l,b:typeof r.b=="string"?r.b:void 0,bs:Array.isArray(r.bs)?r.bs.filter(s=>typeof s=="string"):void 0}}return null}).filter(l=>l!==null):[]}catch{return[]}}function ko(n,t,e,o){let l=Me(),r=[{l:t,b:e,bs:o&&o.length>0?o:void 0},...Tt(n)].slice(0,8);try{l?.setItem(n,JSON.stringify(r))}catch{}return r}function Eo(n){let t=Me(),e=Tt(n),o=e.shift()||null;try{t?.setItem(n,JSON.stringify(e))}catch{}return o}function hn(){return`lv_lifelog_today_${at()}`}function xn(){return`lv_quicknote_today_${at()}`}function Ca(){return Tt(hn())}function Aa(n,t,e){return ko(hn(),n,t,e)}function Lo(n,t){let e=n[0];if(!e)return'<div class="lv-qw-recent-strip" style="display:none;"></div>';let o="";if(t?.catCounts){let r=new Map;for(let s of n){let i=s.l.match(/^\d{2}:\d{2}\s+(.+?)：/);i&&i[1]&&r.set(i[1],(r.get(i[1])||0)+1)}r.size>0&&(o=` · <span class="lv-qw-cat-count">${[...r.entries()].sort((s,i)=>i[1]-s[1]).slice(0,3).map(([s,i])=>`${H(s)} ${i}`).join(" · ")}</span>`)}let l=e.b?'<button type="button" class="lv-qw-undo-btn" aria-label="撤销最近一条写入" title="从日记中删除刚写入的这条记录">↩ 撤销</button>':"";return`<div class="lv-qw-recent-strip" title="${H(n.map(r=>r.l).join(" | "))}"><span class="lv-qw-strip-text">🕒 今日已记 ${n.length} 条${o} · 最近: ${H(e.l)}</span>${l}</div>`}let wn=!1;async function So(n,t,e){if(wn)return;let o=Tt(n)[0];if(!o)return;let l=Array.from(new Set([o.b,...o.bs||[]].filter(r=>!!r)));if(l.length===0){D.capsule({source:t,message:"该条记录缺少块定位，无法撤销",duration:2200,level:"warn",archive:!1});return}wn=!0;try{let r=0;for(let s of l)try{(await fe("/api/block/deleteBlock",{id:s})).code!==0&&(r+=1)}catch{r+=1}r===0?(Eo(n),ce(8),D.capsule({source:t,message:`↩ 已撤销：${o.l.slice(0,26)}`,duration:2400,level:"success",archive:!1})):(D.capsule({source:t,message:"撤销失败: 部分块可能已被手动删除",duration:2600,level:"warn",archive:!1}),Eo(n)),e?.()}finally{wn=!1}}let kn=!1;async function En(){if(!q.getLvEcosystemToggles?.()?.activityLog){D.capsule({source:"罗盘",message:"请先在罗盘设置中开启「全生态活动流」",duration:2400,archive:!1});return}if(!kn){kn=!0;try{if(mt.getTodayRecords().length===0){D.capsule({source:"罗盘",message:"今日暂无生态活动记录",duration:2400,archive:!1});return}let n=mt.formatAsMarkdown();if(!n||!n.trim()){D.capsule({source:"罗盘",message:"今日暂无生态活动记录",duration:2400,archive:!1});return}let t=!1,e="",o="",l=at(),r="custom-lv-activity-review-date";try{let s=await fe("/api/query/sql",{stmt:`SELECT id, root_id FROM blocks WHERE ial LIKE '%${r}="${l}"%' ORDER BY updated DESC LIMIT 1`}),i=s.code===0&&Array.isArray(s.data)?s.data[0]:null;i?.id&&(await fe("/api/block/updateBlock",{id:String(i.id),dataType:"markdown",data:n})).code===0&&(t=!0,e=String(i.root_id||""))}catch{}if(!t){let s=await tt(n,void 0,{attrs:{[r]:l}});s.ok?(t=!0,e=s.docId||"",s.blockId&&await fe("/api/attr/setBlockAttrs",{id:s.blockId,attrs:{[r]:l}}).catch(()=>{})):s.msg&&(o=s.msg)}t?D.capsule({source:"罗盘",message:"📝 已将今日全生态活动写入日记",duration:2800,level:"success",archive:!1,action:e?{label:"看日记",onClick:()=>{Ue(e)}}:{label:"看日记",onClick:()=>{Ze()}}}):await ft(n)?D.capsule({source:"罗盘",message:o?`写入日记失败（${o}），已复制 Markdown`:"已复制今日回顾 Markdown，可直接粘贴至日记",duration:3200,level:"warn",archive:!1}):(Et("📝 今日回顾（写入日记受阻，请手动复制）",n),D.capsule({source:"罗盘",message:o||"写入日记与剪贴板复制均失败，已展示手动复制框",duration:3200,level:"error",archive:!1}))}finally{kn=!1}}}function To(n){if(typeof n.onClick=="function"){try{Promise.resolve(n.onClick()).catch(t=>{console.warn("[LvLaunchpad] 穿透结果打开失败:",t);try{D.capsule({source:"穿透搜索",message:"结果打开异常，请重试",duration:2200,level:"warn",archive:!1})}catch{}})}catch(t){console.warn("[LvLaunchpad] 穿透结果打开失败:",t);try{D.capsule({source:"穿透搜索",message:"结果打开异常，请重试",duration:2200,level:"warn",archive:!1})}catch{}}return}if(n.linkBlockId){Ue(n.linkBlockId);return}try{D.capsule({source:"穿透搜索",message:"该结果暂不支持直达",duration:2e3,archive:!1})}catch{}}let Ln=!1;async function Ze(){if(Ln)return;Ln=!0;let n=je();ge(),ue();try{let t=n.diaryNotebookId?.trim()||n.lifeLogNotebookId?.trim()||n.quickNoteNotebookId?.trim()||"",e=await en(t||void 0),o=e.docId||"";if(!o){if(!Ne()&&!e.isAmbiguousAncestor)try{let a=new KeyboardEvent("keydown",{key:"5",code:"Digit5",altKey:!0,bubbles:!0});g.body.dispatchEvent(a)}catch{}D.capsule({source:"日记",message:e.errorMsg||"未能定位或创建今日日记文档",duration:3600,level:e.isAmbiguousAncestor?"error":"warn",archive:!1,action:e.isAmbiguousAncestor?{label:"🧹 打开对账",onClick:()=>{try{q.openConflictResolverDialog?.()}catch{}}}:{label:"⚡ 一键记事",onClick:()=>We()}});return}let l=xt()?.id===o;if(!l&&!await Ue(o)){D.capsule({source:"日记",message:"打开今日日记文档失败，请重试",duration:2600,level:"error",archive:!1});return}let r=!1,s=()=>{if(r||typeof g>"u")return!0;let u=(g.querySelector(`.layout__wnd--active .protyle:not(.fn__none) .protyle-wysiwyg[data-doc-id="${o}"]`)||g.querySelector(`.protyle:not(.fn__none) .protyle-wysiwyg[data-doc-id="${o}"]`)||g.querySelector(`.protyle-background[data-node-id="${o}"], .protyle-title[data-node-id="${o}"]`)?.closest(".protyle")?.querySelector(".protyle-wysiwyg"))?.closest(".protyle")||$a()||g.querySelector(".protyle:not(.fn__none) .protyle-content, #editor .protyle-content")?.closest(".protyle");if(!u)return!1;let c=u.querySelector(".protyle-scroll__down");c&&c.click();let w=u.querySelector(".protyle-content");w&&(w.scrollTop=w.scrollHeight);try{let b=u.querySelector(".protyle-wysiwyg"),m=b?.lastElementChild,M=m?Array.from(m.querySelectorAll('[contenteditable="true"]')):[],I=(M.length?M[M.length-1]:null)||(m?.getAttribute?.("contenteditable")==="true"?m:null)||m,$=b?.getAttribute("data-doc-id")===o||!!u.querySelector?.(`.protyle-background[data-node-id="${o}"], .protyle-title[data-node-id="${o}"]`);if(I&&typeof I.focus=="function"&&$){I.focus();let _=f.getSelection?.();if(_){let S=g.createRange();S.selectNodeContents(I),S.collapse(!1),_.removeAllRanges(),_.addRange(S)}r=!0}}catch{}return r},i=l?[40,220]:[160,420,820,1300];for(let a of i)f.setTimeout(()=>{r||s()},a);D.capsule({source:"日记",message:"⬇️ 已直达今日日记底部",duration:2200,archive:!1,action:{label:"⚡ 记一笔",onClick:()=>We()}})}finally{Ln=!1}}async function Ha(){let n=Ot.getDiagnostics(),t=i=>String(i).padStart(2,"0"),e=new Q,l=["🐴 小驴生态诊断报告","──────────────────────────────",`⏱ 生成时间：${`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())} ${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}`}`,`🧭 运行环境：${Ne()?"移动端":"桌面端"}`];try{let i=typeof _e<"u"?String(_e.userAgent):"unknown";l.push(`🌐 UA：${i.length>140?`${i.slice(0,140)}…`:i}`)}catch{}let r="❌ 思源内核不可达（/api/system/version 探测失败，请确认思源已启动）";try{if(typeof Ve=="function"){let i=new AbortController,a=we(()=>{try{i.abort()}catch{}},3e3),u=await Ve("/api/system/version",{method:"POST",body:"{}",signal:i.signal});Ce(a);let c=await u.json().catch(()=>null),w=c?.data,b=typeof w=="string"?w:String(w?.version??"");c&&c.code===0?r=`✅ 正常（内核 ${b||"未知版本"}）`:r=`⚠ 内核响应异常（code=${String(c?.code??"?")}）`}}catch{}l.push(`🔗 内核连通：${r}`),l.push(`🧩 协同宿主：${n.coordinatorHost}`),l.push(`🧩 已联结插件（${n.registeredPlugins.length}）：${n.registeredPlugins.join("、")||"无"}`),l.push(`📡 今日活动：${n.todayActivitiesCount} 项`),l.push(`🤖 AI 网关：${n.hasSharedAiConfig?`已配置（${n.sharedAiModel??"未知模型"}）`:"未配置"}`),l.push(`🩺 协议版本：lv-kit v${n.version}`);try{if(Ie){let i=0,a=0;for(let u=0;u<Ie.length;u++){let c=Ie.key(u);c&&c.startsWith("lv_")&&(i+=(Ie.getItem(c)||"").length,a+=1)}l.push(`💾 本地状态：${a} 个 lv_* 键，约 ${(i/1024).toFixed(1)} KB`)}}catch{}let s=Ot.getRecentErrors().filter(i=>!/逾期\s*\d+\s*件待处理|请打开管家面板查看|重点事项逾期警报|重要证照与保单药品到期提醒/.test(String(i?.message||"")));if(l.push("",`🩺 最近错误（${s.length} 条 / 环形上限 50）：`),s.length===0)l.push("  ✅ 无错误记录");else{let i=b=>{if(b?.originLayer==="xiaolv"||b?.originLayer==="siyuan"||b?.originLayer==="third-party")return b.originLayer;let m=`${b?.source||""} ${b?.message||""} ${b?.stack||""}`;return/plugin:(?!siyuan-(?:checkin|home|contacts|glean|lv-cards|exam|speed-switch)|xiaolv-common)[a-z0-9_-]+/i.test(m)||/sy-plugin-enhance|task-horizon/i.test(m)?"third-party":/思源原生|思源官方|思源异常|block not found|正在应用同步改动/i.test(m)&&!/小驴|lv-kit|lv-notice-kit|siyuan-(?:checkin|home|contacts|glean|lv-cards|exam|speed-switch)|xiaolv-common/i.test(m)?"siyuan":"xiaolv"},a=[],u=[],c=[];for(let b of[...s].reverse()){let m=i(b);m==="third-party"?c.push(b):m==="siyuan"?u.push(b):a.push(b)}let w=b=>{let m=new Q(b.ts),M=b?.isSyncTransient||/正在应用同步改动|处理或取消恢复结束后可继续编辑/i.test(String(b?.message||""))?" [同步瞬态]":"";l.push(`  - [${t(m.getMonth()+1)}-${t(m.getDate())} ${t(m.getHours())}:${t(m.getMinutes())}:${t(m.getSeconds())}] [${b.source}]${M}${b.count>1?` ×${b.count}`:""} ${b.message}`),b.stack&&l.push(`      ${String(b.stack).split(`
`).slice(0,2).join(`
      `)}`)};a.length>0&&(l.push(`  [🐴 小驴生态 · ${a.length} 条]`),a.slice(0,10).forEach(w)),u.length>0&&(l.push(`  [🧩 思源内核 · ${u.length} 条]`),u.slice(0,6).forEach(w)),c.length>0&&(l.push(`  [🔌 第三方插件 · ${c.length} 条]`),c.slice(0,5).forEach(w))}return l.push("──────────────────────────────"),l.push(`📮 反馈渠道：QQ 群 ${Oe} ｜ 邮箱 ${Bt}`),l.push("请将本报告整段一起发送给开发者，即可快速定位问题。"),l.join(`
`)}function Sn(n){try{let t=Array.isArray(n)?n[0]?.doOperations?.[0]:n?.doOperations?.[0];if(t&&typeof t=="object")return{blockId:typeof t.id=="string"?t.id:void 0,docId:typeof t.rootID=="string"?t.rootID:typeof t.parentID=="string"?t.parentID:void 0}}catch{}return{}}function Xt(n){try{let t=Array.isArray(n)?n[0]?.doOperations:n?.doOperations;if(Array.isArray(t)){let e=t.map(s=>s&&typeof s.id=="string"?s.id:"").filter(Boolean),o=t.find(s=>s&&typeof s.rootID=="string")?.rootID,l=t.find(s=>s&&typeof s.parentID=="string")?.parentID;return{ids:e,docId:typeof o=="string"?o:typeof l=="string"?l:void 0,blockId:e[0]}}}catch{}return{ids:[]}}function Be(n=new Q){return $t(n).ymd}function qt(n,t){let e=String(n||"").trim();if(!e)return!1;let o=e.match(/^(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])(?:\d{6})?(?:[-_]|$)/);return o?`${o[1]}-${o[2]}-${o[3]}`===t:!0}function vt(n,t,e){let o=Kt(e?.cacheScope);if(!o.docId&&!o.ymd)return;let l=Be(e?.now);(o.ymd!==l||o.ymd===n||t&&o.docId?.docId===t)&&go(e?.cacheScope)}function Tn(n,t,e){let o=Kt(e);if(!o.docId||!o.docId.docId||o.ymd!==n||o.docId.ymd!==n||!qt(o.docId.docId,n))return null;let l=String(t||"").trim(),r=l||Jt(),s=o.notebookId||o.docId.notebookId;return r&&s&&r!==s||l&&!s?null:o.docId.docId}function it(n,t,e,o){let l=String(n||"").trim(),r=String(t||"").trim(),s=String(e||"").trim();if(!l||!r)return!1;if(Be(o?.now)!==r||!qt(l,r))return vt(r,l,o),!1;let a=Kt(o?.cacheScope);return a.ymd=r,a.notebookId=s,a.docId={date:r.replace(/-/g,""),ymd:r,notebookId:s,docId:l},!0}function $t(n=new Q){let t=String(n.getFullYear()),e=String(n.getMonth()+1).padStart(2,"0"),o=String(n.getDate()).padStart(2,"0");return{yyyy:t,mm:e,dd:o,yyyymmdd:`${t}${e}${o}`,ymd:`${t}-${e}-${o}`}}function st(n){let t=String(n||"").trim().replace(/\\+/g,"/");if(!t||t.endsWith("/"))return!0;let e=t.replace(/\/+/g,"/");if(e==="/"||e.endsWith("/"))return!0;let o=e.split("/").slice(e.startsWith("/")?1:0);if(o.length===0)return!0;let l=o[o.length-1];return!l||!l.trim()}function qo(n){if(st(n))return"";let t=String(n||"").trim().replace(/\\+/g,"/").replace(/\/+/g,"/");if(!t)return"";let e=t.startsWith("/")?t:`/${t}`;return e==="/"?"":e}let Da=/^(?:2006|01|02|[-_./ \u4e00-\u9fff])+$/,Na=/^now\s*\|\s*date\s*(?:"([^"]*)"|'([^']*)')$/;function Pa(n,t){let e=String(n||"").trim();if(!e||st(e))return null;let{yyyy:o,mm:l,dd:r}=$t(t),s=!1,i=e.replace(/\{\{([\s\S]*?)\}\}/g,(u,c)=>{let b=c.trim().match(Na),m=b?b[1]??b[2]??"":"";return!b||!m||!Da.test(m)||!/(?:2006|01|02)/.test(m)||/_2/.test(m)?(s=!0,""):m.replace(/2006|01|02/g,M=>M==="2006"?o:M==="01"?l:M==="02"?r:M)});return s||i.includes("{")||i.includes("}")||st(i)?null:qo(i)||null}function Jt(){let n=je(),t=n.lifeLogNotebookId?.trim()||n.diaryNotebookId?.trim()||n.quickNoteNotebookId?.trim();if(t)return t;try{if(typeof f<"u"){let e=f,o=e.siyuan?.storage?.["local-dailynoteid"]||e.siyuan?.config?.note?.dailyNote?.notebook||e.siyuan?.config?.general?.dailyNote?.notebook;if(o&&typeof o=="string"&&o.trim())return o.trim();let r=Me()?.getItem("local-dailynoteid");if(r&&typeof r=="string"&&r.trim())return r.trim()}}catch{}return""}function za(n){if(!Array.isArray(n)||n.length===0)return"";let t=n.filter(l=>typeof l=="string"&&l.trim().length>0).map(l=>l.trim());if(t.length===0)return"";if(t.length===1)return t[0];let e=/^(\d{14})-[a-z0-9]+$/i,o=t.map((l,r)=>{let s=l.match(e);return{id:l,ts:s&&s[1]?s[1]:null,index:r}});return o.sort((l,r)=>{if(l.ts&&r.ts){if(l.ts!==r.ts)return l.ts<r.ts?-1:1}else{if(l.ts&&!r.ts)return-1;if(!l.ts&&r.ts)return 1}return l.index-r.index}),o[0].id}let _a=new Set(["管家","人脉","题库","闪卡","拾遗","打卡","常用","雷切","小驴","小驴管家","小驴人脉","小驴题库","小驴闪卡","小驴拾遗","小驴打卡","小驴常用","小驴雷切","小驴生态","小驴空间","小驴笔记本","siyuan-home","siyuan-contacts","siyuan-glean","siyuan-exam","siyuan-checkin","siyuan-cards","siyuan-lv-cards","siyuan-speed-switch","xiaolv-common","lv-cards","lvcommon","lv-common","speed-switch","xiaolv"]),Ba=/^小驴(?:管家|人脉|题库|闪卡|拾遗|打卡|常用|雷切|生态|空间|笔记本)(?:专属本|专用本|笔记本|空间)?$/,Ra=/(?:^|[\s._/-])(?:xiaolv|lv-cards|lvcommon|lv-common|speed-switch|siyuan-home|siyuan-contacts|siyuan-glean|siyuan-exam|siyuan-checkin|siyuan-cards|siyuan-lv-cards|siyuan-speed-switch)(?:$|[\s._/-])/i;function It(n){let t=String(n||"").trim();if(!t)return!1;let e=t.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s·•\-_:：]+|[\p{Extended_Pictographic}\uFE0F\u200D\s·•\-_:：]+$/gu,"").trim();if(!e)return!1;let o=e.toLowerCase();return!!(_a.has(o)||Ba.test(e)||Ra.test(e))}async function qn(n,t){let e=n?.trim()||"";if(!e)return"";try{let o=await Nt(!1,t);if(!o||o.length===0)return console.warn("[LvKit HardGuard] 无法读取已打开笔记本清单，fail-closed 拒绝目标笔记本:",e),"";let l=o.find(r=>r.id===e);return l?It(l.name)?(console.warn("[LvKit HardGuard] 拦截到向插件专属笔记本创建日记的非法调用:",l.name),""):e:(console.warn("[LvKit HardGuard] 目标笔记本未打开或不存在，fail-closed 拒绝:",e),"")}catch{return""}}async function $o(n,t=new Q,e){let o=String(n||"").trim();if(!o)return{status:"unknown",reason:"missing-notebook-id"};let l=e?.postFn??fe,r="";try{let c=await l("/api/notebook/getNotebookConf",{notebook:o});if(!c||c.code!==0||!c.data||typeof c.data!="object")return{status:"unknown",reason:`getNotebookConf-failed(code=${String(c?.code??"unknown")})`};let w=c.data,b=w.conf?.dailyNoteSavePath??w.dailyNoteSavePath;typeof b=="string"&&b.trim()&&(r=b.trim())}catch{return{status:"unknown",reason:"getNotebookConf-error"}}if(!r)return{status:"unknown",reason:"empty-dailyNoteSavePath"};if(st(r))return{status:"unknown",reason:"trailing-slash-dailyNoteSavePath"};let s="",i=!1,a=!1;try{let c=await l("/api/template/renderSprig",{template:r});if(c&&c.code===0&&typeof c.data=="string"){let w=c.data.trim();w.startsWith("/")&&!w.includes("{{")&&!w.includes("}}")&&(st(w)?a=!0:s=qo(w))}else e?.strictSprig&&c&&typeof c.code=="number"&&c.code!==0&&(i=!0)}catch{}if(a)return{status:"unknown",reason:"trailing-slash-dailyNoteSavePath"};if(i)return{status:"unknown",reason:"renderSprig-failed"};if(!s){let c=Pa(r,t);if(c===null)return{status:"unknown",reason:st(r)?"trailing-slash-dailyNoteSavePath":"unsupported-template"};s=c}if(!s||st(s))return{status:"unknown",reason:"unresolved-dailyNoteSavePath"};let{ymd:u}=$t(t);try{let c=await l("/api/filetree/getIDsByHPath",{notebook:o,path:s});if(!c||c.code!==0||!Array.isArray(c.data))return{status:"unknown",reason:`getIDsByHPath-failed(code=${String(c?.code??"unknown")})`};if(c.data.length===0)return{status:"confirmed-missing",notebookId:o,ymd:u,renderedHPath:s};let w=za(c.data);return w?{status:"found",docId:w}:{status:"unknown",reason:"invalid-hpath-data"}}catch{return{status:"unknown",reason:"getIDsByHPath-error"}}}async function ct(n,t){try{let e=t?.getNow??(()=>new Q),o=t?.date?new Q(t.date.getTime()):new Q(e().getTime()),{yyyy:l,mm:r,dd:s,yyyymmdd:i,ymd:a}=$t(o),u=n?.trim()||"",c=t?.postFn??fe,w=u;if(u&&(w=await qn(u,c),!w))return{status:"unknown",reason:"unverified-or-ecosystem-notebook"};let b={cacheScope:t?.cacheScope,now:e()};if(a===Be(e())){let v=Tn(a,w,t?.cacheScope);if(v)return{status:"found",docId:v}}let m="AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' AND content NOT LIKE '%(Conflicted%' AND hpath NOT LIKE '%(冲突%' AND hpath NOT LIKE '%conflict%' AND hpath NOT LIKE '%(Conflicted%'",M=`(ial LIKE '%custom-dailynote-${i}%' OR ial LIKE '%custom-dailynote-${a}%' OR ial LIKE '%custom-dailynote="${i}"%' OR ial LIKE '%custom-dailynote="${a}"%' OR hpath LIKE '%/${a}%' OR hpath LIKE '%/${i}%' OR hpath LIKE '%/${l}/${r}/${s}%' OR hpath LIKE '%/${l}/${r}/${a}%' OR hpath LIKE '%/${l}年${r}月${s}日%')`,I=!0,$="";if(w)try{let v=`SELECT id FROM blocks WHERE type='d' AND box='${w.replace(/'/g,"''")}' AND ${M} ${m} ORDER BY created ASC LIMIT 1`,y=await c("/api/query/sql",{stmt:v});if(!y||y.code!==0||!Array.isArray(y.data))I=!1,$=`sql-nb-failed(code=${String(y?.code??"unknown")})`;else if(y.data[0]?.id){let E=String(y.data[0].id).trim();if(E)return it(E,a,w,b),{status:"found",docId:E};I=!1,$="sql-nb-empty-id"}else y.data.length>0&&(I=!1,$="sql-nb-invalid-row")}catch{I=!1,$="sql-nb-error"}if(!(t?.strictNotebook&&w))try{let v=`SELECT id, box FROM blocks WHERE type='d' AND ${M} ${m} ORDER BY created ASC LIMIT 1`,y=await c("/api/query/sql",{stmt:v});if(!y||y.code!==0||!Array.isArray(y.data))I=!1,$||($=`sql-global-failed(code=${String(y?.code??"unknown")})`);else if(y.data[0]?.id){let E=String(y.data[0].id).trim();if(E){let P=String(y.data[0]?.box||"").trim()||w||Jt();return it(E,a,P,b),{status:"found",docId:E}}I=!1,$||($="sql-global-empty-id")}else y.data.length>0&&(I=!1,$||($="sql-global-invalid-row"))}catch{I=!1,$||($="sql-global-error")}let _=w||await jn(c);if(!_)return{status:"unknown",reason:$||"missing-target-notebook"};let S=await $o(_,o,{postFn:c,strictSprig:t?.strictSprig});return S.status==="found"?(it(S.docId,a,_,{cacheScope:t?.cacheScope,now:e()}),S):I?S.status==="unknown"?S:{status:"confirmed-missing",notebookId:S.notebookId,ymd:S.ymd,...S.renderedHPath?{renderedHPath:S.renderedHPath}:{}}:{status:"unknown",reason:$||"sql-not-confirmed-empty"}}catch{return{status:"unknown",reason:"probe-exception"}}}async function Oa(n,t){let e=n?.trim()||"",o=t?.getNow??(()=>new Q),l=Be(o()),r=Tn(l,e,t?.cacheScope);if(r)return r;let s=await ct(e,t);return s.status==="found"?s.docId:null}function $n(n,t){let e=t?`（${t}）`:"",o=n?`（${n}）`:"";return`目标笔记本存在同名重复年/月目录${e}，请打开罗盘「🧹 对账」清理，或切换目标文档${o}`}async function en(n,t){let e=t?.getNow??(()=>new Q),o=t?.postFn??fe,l=Kt(t?.cacheScope),r=Be(e()),s=n?.trim()||"",i=t?.skipNormalize?s:await qn(s,o);if(s&&!t?.skipNormalize&&!i)return console.warn("[LvKit] 显式目标笔记本未通过核验或属于生态专属本，拒绝盲建:",s),{docId:null,errorCode:-1,errorMsg:"目标笔记本未打开或属于插件专属本"};let a=Be(e()),u=t?.expectedNotebookId?.trim()||"",c=t?.expectedYmd?.trim()||"";if(a!==r||c&&c!==a)return console.warn("[LvKit] 建档准备期间日期已跨午夜，拒绝盲建:",c||r,"->",a),{docId:null,errorCode:-1,errorMsg:"日期已跨午夜，请重试"};let w=Tn(a,i,t?.cacheScope);if(w)return{docId:w,notebookId:i||void 0};if(!t?.skipPreLockProbe){let P=await ct(i,t);if(P.status==="found")return{docId:P.docId,notebookId:i||void 0};if(P.status==="unknown")return console.warn("[LvKit] 今日日记探查状态未知，拒绝盲建:",P.reason),{docId:null,errorCode:-1,errorMsg:`无法确认今日日记状态（${P.reason}）`};u||(u=P.notebookId),c||(c=P.ymd)}let m=i||u||Jt()||await jn(o),M=new Q(e().getTime()),{ymd:I}=$t(M);if(!m)return console.warn("[LvKit] 单飞锁前未解析到目标笔记本，拒绝盲建"),{docId:null,errorCode:-1,errorMsg:"未解析到可用日记笔记本"};if(I!==a||c&&c!==I)return console.warn("[LvKit] 单飞锁前日期已跨日，拒绝向未核验日期建档:",c||a,"->",I),{docId:null,errorCode:-1,errorMsg:"日期已跨日，请重试"};if(u&&u!==m)return console.warn("[LvKit] 单飞锁前目标笔记本已切换，拒绝向未核验目标建档:",u,"->",m),{docId:null,errorCode:-1,errorMsg:"目标笔记本已切换，请重试"};let $=m,_=`${I}::${$}`,S=!t?.cacheScope&&typeof co=="function"?co():l.flightMap,v=null,y=S.get(_);if(!y){let P=async()=>{try{if(u&&u!==$)return console.warn("[LvKit] 单飞锁内目标笔记本已切换，拒绝向未核验目标建档:",u,"->",$),null;if(c&&c!==I)return console.warn("[LvKit] 单飞锁内日期已跨日，拒绝向未核验日期建档:",c,"->",I),null;let te=await ct($,{...t,date:M});if(te.status==="found")return Be(e())!==I||!qt(te.docId,I)?(vt(I,te.docId,{cacheScope:t?.cacheScope,now:e()}),null):(it(te.docId,I,$,{cacheScope:t?.cacheScope,now:e()}),{docId:te.docId,ymd:I,notebookId:$});if(te.status!=="confirmed-missing")return console.warn("[LvKit] 单飞锁内今日日记核验状态未知，拒绝盲建:",te.reason),v={docId:null,errorCode:-1,errorMsg:`无法确认今日日记状态（${te.reason}）`,notebookId:$},null;let G=Be(e());if(!te.notebookId||te.notebookId!==$||te.ymd!==I||te.ymd!==G)return console.warn("[LvKit] 今日日记探查绑定目标不一致或已跨日，拒绝盲建:",te,{lockYmd:I,curYmd:G}),null;if(!i&&!t?.strictNotebook){let me=Jt();if(me&&me!==te.notebookId)return console.warn("[LvKit] 探测期间默认日记本设置发生漂移，拒绝向未核验目标建档:",te.notebookId,"->",me),null}if(Be(e())!==I)return console.warn("[LvKit] 发起 createDailyNote 前检测到已跨午夜，中止建档:",I,"->",Be(e())),null;let R=te.notebookId,oe=String(te.renderedHPath||"");if(oe){let me=oe.split("/").filter(Boolean);for(let z=1;z<me.length;z++){let U=`/${me.slice(0,z).join("/")}`;try{let V=await o("/api/filetree/getIDsByHPath",{notebook:R,path:U});if(!V||V.code!==0||!Array.isArray(V.data))return v={docId:null,errorCode:typeof V?.code=="number"?V.code:-1,errorMsg:`校验日记祖先路径(${U})失败，已中止创建`,notebookId:R},null;if(V.data.length>1)return v={docId:null,errorCode:-1,errorMsg:$n(void 0,U),isAmbiguousAncestor:!0,conflictAncestorPath:U,notebookId:R},null}catch(V){return v={docId:null,errorCode:-1,errorMsg:`校验日记祖先路径(${U})异常：${String(V?.message||"请求失败")}`,notebookId:R},null}}}let F={app:(typeof f<"u"?f?.siyuan?.app?.id:"")||"siyuan",notebook:R},ne=await o("/api/filetree/createDailyNote",F),W=ne&&ne.code===0&&ne.data?.id?String(ne.data.id).trim():"";if(W)return qt(W,I)?(it(W,I,R,{cacheScope:t?.cacheScope,now:e()}),{docId:W,ymd:I,notebookId:R}):(vt(I,W,{cacheScope:t?.cacheScope,now:e()}),null);let ee=typeof ne?.code=="number"?ne.code:-1,le=typeof ne?.msg=="string"?ne.msg.trim():"",ve=/ambiguous/i.test(le);if((ee!==0||le)&&(v={docId:null,errorCode:ee,errorMsg:ve?$n(le):le||`创建今日日记失败(code=${ee})`,isAmbiguousAncestor:ve,notebookId:R}),Be(e())!==I)return vt(I,void 0,{cacheScope:t?.cacheScope,now:e()}),null;let he=await ct(R,{...t,date:M});if(he.status==="found"&&Be(e())===I&&qt(he.docId,I))return it(he.docId,I,R,{cacheScope:t?.cacheScope,now:e()}),{docId:he.docId,ymd:I,notebookId:R}}catch(te){console.warn("[LvKit] createDailyNote 异常:",te);let G=String(te?.msg||te?.message||""),R=/ambiguous/i.test(G);v={docId:null,errorCode:-1,errorMsg:R?$n(G):G||"创建今日日记异常",isAmbiguousAncestor:R,notebookId:$}}return null},ae=(!t?.cacheScope&&typeof po=="function"?po(_,P):P()).finally(()=>{S.get(_)===ae&&S.delete(_)});S.set(_,ae),y=ae}let E=await y;return!E||!E.docId?v||{docId:null,errorCode:-1,errorMsg:"无法定位或创建今日日记文档",notebookId:$}:Be(e())!==E.ymd?(vt(E.ymd,E.docId,{cacheScope:t?.cacheScope,now:e()}),{docId:E.ymd===a?E.docId:null,notebookId:E.notebookId}):(it(E.docId,E.ymd,E.notebookId,{cacheScope:t?.cacheScope,now:e()}),{docId:E.docId,notebookId:E.notebookId})}async function Fa(n,t){return(await en(n,t)).docId}let gt="custom-lv-diary-zone",Rr="#### 🐴 小驴记录",Io="🐴 小驴记录",Or="lv_diary_zone_config_v1",tn=new Map;function ja(n,t){let e=String(n||"__default__"),o=tn.get(e)||Promise.resolve(),l,r=new Promise(i=>{l=i}),s=o.catch(()=>{}).then(()=>r);return tn.set(e,s),o.catch(()=>{}).then(async()=>{try{return await t()}finally{l(),tn.get(e)===s&&tn.delete(e)}})}function Mo(n,t=4){let o=String(n?.subType||n?.subtype||"").trim().toLowerCase().match(/^h([1-6])$/);if(o&&o[1])return Number(o[1]);let r=String(n?.markdown||n?.content||"").trim().match(/^(#{1,6})\s+/);return r&&r[1]?r[1].length:t}function Ka(n){return String(n||"").replace(/\{:[^}]*\}\s*$/g,"").replace(/<[^>]+>/g,"").replace(/^#{1,6}\s+/,"").replace(/\u200b/g,"").replace(/\s+/g," ").trim()}async function In(n,t){if(!n||typeof n!="string"||!n.trim())throw new Error("[DIARY-ZONE-INVALID-DOC] docId is required");let e=n.trim(),o=t?.postFn||fe,l=uo(),r=t?.headingLevel===3?3:t?.headingLevel===4?4:l.headingLevel,s=t?.defaultFolded!==void 0?!!t.defaultFolded:l.defaultFolded;return ja(e,async()=>{let i=[];try{let $=await o("/api/block/getChildBlocks",{id:e});$?.code===0&&Array.isArray($.data)&&(i=$.data.filter(_=>_&&typeof _.id=="string"&&_.id.trim().length>0))}catch{i=[]}let a=null,u=!1;for(let $ of i){if(Ut($.ial)[gt]==="1"){a=$;break}if($.type==="h"||/^h[1-6]$/i.test(String($.subType||$.subtype||"")))try{let S=await o("/api/attr/getBlockAttrs",{id:$.id});if(S?.code===0&&S.data?.[gt]==="1"){a=$;break}}catch{}}if(!a)for(let $ of i){if(!($.type==="h"||/^h[1-6]$/i.test(String($.subType||$.subtype||""))))continue;let S=Ka($.content||$.markdown||"");if(S===Io||S==="小驴记录"){a=$,u=!0;break}}if(!a)try{let $=Wt(e),_=await o("/api/query/sql",{stmt:`SELECT b.id, b.type, b.subtype, b.content FROM attributes a JOIN blocks b ON a.block_id=b.id WHERE b.root_id='${$}' AND a.name='${gt}' AND a.value='1' ORDER BY b.sort ASC LIMIT 5`});if(_?.code===0&&Array.isArray(_.data))for(let S of _.data){let v=String(S.id||"");if(!v)continue;let y=await o("/api/block/getBlockDOM",{id:v}).catch(()=>null);if(!y||y.code===0&&y.data?.id===v){a={id:v,type:S.type?String(S.type):"h",subtype:S.subtype?String(S.subtype):`h${r}`,content:S.content?String(S.content):""};break}}if(!a){let S=await o("/api/query/sql",{stmt:`SELECT id, type, subtype, content FROM blocks WHERE root_id='${$}' AND type='h' AND content LIKE '%🐴 小驴记录%' ORDER BY sort ASC LIMIT 5`});if(S?.code===0&&Array.isArray(S.data))for(let v of S.data){let y=String(v.id||"");if(!y)continue;let E=await o("/api/block/getBlockDOM",{id:y}).catch(()=>null);if(!E||E.code===0&&E.data?.id===y){a={id:y,type:"h",subtype:v.subtype?String(v.subtype):`h${r}`,content:v.content?String(v.content):""},u=!0;break}}}}catch{}if(a){if(u){let E=await o("/api/attr/setBlockAttrs",{id:a.id,attrs:{[gt]:"1"}});if(E&&typeof E.code=="number"&&E.code!==0)throw new Error(`[DIARY-ZONE-API] setBlockAttrs failed on ${a.id}: ${E.msg||E.code}`)}let $=!1;try{$=(await o("/api/attr/getBlockAttrs",{id:a.id}))?.data?.fold==="1"}catch{$=!1}let _=Mo(a,r),S=_===3?3:4,v=a.id,y=i.findIndex(E=>E.id===a.id);if(y>=0){let E=null;for(let P=y+1;P<i.length;P++){let J=i[P];if(J&&(J.type==="h"||/^h[1-6]$/i.test(String(J.subType||J.subtype||"")))&&Mo(J,6)<=_)break;J?.id&&(E=J.id)}E&&(v=E)}return{ok:!0,docId:e,zoneHeadingId:a.id,anchorBlockId:v,insertPosition:"after",created:!1,folded:$,headingLevel:S}}let w=`${"#".repeat(r)} ${Io}
{: ${gt}="1" }`,b=await o("/api/block/appendBlock",{parentID:e,dataType:"markdown",data:w});if(!b||b.code!==0)throw new Error(`[DIARY-ZONE-CREATE-FAILED] appendBlock failed on ${e}: ${b?.msg||b?.code||"unknown"}`);let m=Sn(b.data).blockId;if(!m)throw new Error(`[DIARY-ZONE-CREATE-FAILED] appendBlock returned no zoneHeadingId for ${e}`);let M={[gt]:"1"};s&&(M.fold="1");let I=await o("/api/attr/setBlockAttrs",{id:m,attrs:M});if(I&&typeof I.code=="number"&&I.code!==0)throw new Error(`[DIARY-ZONE-API] setBlockAttrs failed on ${m}: ${I.msg||I.code}`);return{ok:!0,docId:e,zoneHeadingId:m,anchorBlockId:m,insertPosition:"after",created:!0,folded:s,headingLevel:r}})}async function tt(n,t,e){let o=await qn(t),l=async a=>{if(e?.useDiaryZone!==!1){let c=await In(a),w=await fe("/api/block/insertBlock",{previousID:c.anchorBlockId,parentID:a,dataType:"markdown",data:n});if(w.code===0){let b=Xt(w.data);if(b.blockId&&e?.attrs&&Object.keys(e.attrs).length>0){let m=await fe("/api/attr/setBlockAttrs",{id:b.blockId,attrs:e.attrs});if(m&&typeof m.code=="number"&&m.code!==0)return{ok:!1,msg:Rt(m,"写入块属性失败"),docId:a,zoneHeadingId:c.zoneHeadingId}}return{ok:!0,docId:b.docId||a,blockId:b.blockId,ids:b.ids,zoneHeadingId:c.zoneHeadingId}}return{ok:!1,msg:Rt(w,"插入日记分区块失败"),docId:a,zoneHeadingId:c.zoneHeadingId}}let u=await fe("/api/block/appendBlock",{data:n,dataType:"markdown",parentID:a});if(u.code===0){let c=Xt(u.data);return c.blockId&&e?.attrs&&Object.keys(e.attrs).length>0&&await fe("/api/attr/setBlockAttrs",{id:c.blockId,attrs:e.attrs}),{ok:!0,docId:c.docId||a,blockId:c.blockId,ids:c.ids}}return{ok:!1,msg:Rt(u,"追加块失败")}},r=await ct(o),s=r.status==="found"?r.docId:null,i=r.status==="confirmed-missing"?{notebookId:r.notebookId,ymd:r.ymd}:null;if(s){try{let u=await l(s);if(u.ok)return u}catch{}go();let a=await ct(o);if(a.status==="found")s=a.docId;else{if(a.status==="unknown")return{ok:!1,msg:`无法确认今日日记状态（${a.reason}），已中止自动创建以防重复`};s=null,i={notebookId:a.notebookId,ymd:a.ymd}}}else if(r.status==="unknown")return{ok:!1,msg:`无法确认今日日记状态（${r.reason}），已中止自动创建以防重复`};if(!s){let a=await en(o,{skipPreLockProbe:!0,expectedNotebookId:i?.notebookId,expectedYmd:i?.ymd});if(a.docId)s=a.docId;else return{ok:!1,msg:a.errorMsg||"无法定位或创建今日日记文档",...a.isAmbiguousAncestor?{isAmbiguousAncestor:!0,conflictAncestorPath:a.conflictAncestorPath}:{}}}return s?await l(s):{ok:!1,msg:"无法定位或创建今日日记文档"}}async function Wa(n,t){let e=vo(n),o=Sa(n),l=Ta({...n,eventId:e["custom-lv-event-id"],date:e["custom-lv-date"]}),r=t?.postFn||fe;if(n.eventId)try{let i=n.docId?`b.root_id='${Wt(n.docId)}' AND `:"",a=await r("/api/query/sql",{stmt:`SELECT b.id, b.root_id FROM attributes a JOIN blocks b ON a.block_id=b.id WHERE ${i}a.name='custom-lv-event-id' AND a.value='${Wt(n.eventId)}' LIMIT 3`});if(a?.code===0&&Array.isArray(a.data))for(let u of a.data){let c=String(u.id||"");if(!c)continue;let w=await r("/api/block/getBlockDOM",{id:c}).catch(()=>null);if(!w||w.code===0&&w.data?.id===c)return{ok:!0,docId:u.root_id?String(u.root_id):n.docId,blockId:c,attrs:e,text:o,deduplicated:!0}}}catch{}if(n.docId?.trim()){let i=n.docId.trim(),a,u;if(n.useDiaryZone!==!1){let c=await In(i,{postFn:t?.postFn});a=c.zoneHeadingId,u=await r("/api/block/insertBlock",{previousID:c.anchorBlockId,parentID:i,dataType:"markdown",data:l})}else u=await r("/api/block/appendBlock",{parentID:i,dataType:"markdown",data:l});if(u?.code===0){let c=Xt(u.data);if(c.blockId){let w=await r("/api/attr/setBlockAttrs",{id:c.blockId,attrs:e});if(w&&typeof w.code=="number"&&w.code!==0)return{ok:!1,docId:i,zoneHeadingId:a,attrs:e,text:o,msg:w.msg||"写入块属性失败"}}return{ok:!0,docId:c.docId||i,blockId:c.blockId,ids:c.ids,zoneHeadingId:a,attrs:e,text:o}}return{ok:!1,docId:i,zoneHeadingId:a,attrs:e,text:o,msg:u?.msg||"写入 LifeLog 失败"}}return{...await tt(l,n.notebook,{useDiaryZone:n.useDiaryZone,attrs:e}),attrs:e,text:o}}async function Ua(n){let t=n?.postFn||fe,e=Math.max(1,Math.min(2e3,Number(n?.limit||100))),o=["(a.name = 'custom-lv-lifelog' OR a.name = 'custom-lifelog-type' OR (a.name = 'custom-lv-type' AND a.value = 'event-log'))"];n?.docId&&o.push(`b.root_id = '${Wt(n.docId)}'`);let l=`SELECT DISTINCT b.id, b.root_id, b.content, b.markdown, b.ial, b.created, b.updated
FROM attributes a
JOIN blocks b ON a.block_id = b.id
WHERE ${o.join(" AND ")}
ORDER BY b.created DESC, b.id DESC
LIMIT ${Math.min(2e3,e*4)}`,r=await t("/api/query/sql",{stmt:l});if(r?.code!==0||!Array.isArray(r.data))return[];let s=n?.date?String(n.date).replace(/\D/g,"").slice(0,8):"",i=s.length===8?`${s.slice(0,4)}-${s.slice(4,6)}-${s.slice(6,8)}`:n?.date||"",a=new Set,u=[];for(let c of r.data){let w=String(c.id||"");if(!w||a.has(w))continue;a.add(w);let b=Ut(c.ial);if(Object.keys(b).length===0)try{let M=await t("/api/attr/getBlockAttrs",{id:w});M?.code===0&&M.data&&(b=M.data)}catch{}let m=bo({id:w,root_id:c.root_id?String(c.root_id):void 0,content:c.content?String(c.content):void 0,markdown:c.markdown?String(c.markdown):void 0,ial:c.ial?String(c.ial):void 0,created:c.created?String(c.created):void 0,updated:c.updated?String(c.updated):void 0,attrs:b});if(m&&!(i&&(m.date||"").replace(/\D/g,"").slice(0,8)!==s&&m.date!==i)&&!(n?.source&&m.source!==n.source)&&!(n?.module&&m.module!==n.module)&&!(n?.type&&m.type!==n.type)&&!(n?.target&&m.target!==n.target)&&(u.push(m),u.length>=e))break}return u}async function Va(n,t){let e={v:1,ecosystem:"xiaolv",exportedAt:new Q().toISOString(),plugins:{},expectedPlugins:Array.from(n.keys()),failed:[],partial:!1};return await Promise.all(Array.from(n.entries()).map(async([o,l])=>{let r;try{let s=await Promise.race([Promise.resolve().then(()=>l.backup()),new Promise((i,a)=>{r=we(()=>a(new Error("backup-timeout")),t?.timeoutMs??1e4)})]);e.plugins[o]={plugin:o,version:"latest",exportedAt:new Q().toISOString(),data:s}}catch{e.failed.push(o),e.partial=!0}finally{r!==void 0&&Ce(r)}})),e}async function Ya(n,t){if(!t||t.v!==1||t.ecosystem!=="xiaolv"||!t.plugins||typeof t.plugins!="object"||Array.isArray(t.plugins))throw new Error("[LvBackup] 非合法的小驴全生态灾备包格式");let e=[],o=Array.isArray(t.failed)?[...t.failed]:[];for(let l of t.expectedPlugins??[])!Object.prototype.hasOwnProperty.call(t.plugins,l)&&!o.includes(l)&&o.push(l);for(let[l,r]of Object.entries(t.plugins)){if(!r||r.plugin!==l||!r.data||typeof r.data!="object"||Array.isArray(r.data)){o.push(`${l}(备份数据格式无效)`);continue}let s=n.get(l);if(!s){o.push(`${l}(未安装或未注册恢复切面)`);continue}try{await s.restore(r.data)?e.push(l):o.push(l)}catch{o.push(l)}}return{success:e,failed:o}}function Co(n,t,e="all"){let o=n.filter(i=>i.level==="warn"||i.level==="error").length,l=n.filter(i=>i.category==="siyuan-native"||i.source==="思源原生").length,r=n.filter(i=>e==="unread"?!i.read:e==="alert"?i.level==="warn"||i.level==="error":e==="siyuan"?i.category==="siyuan-native"||i.source==="思源原生":!0),s="";if(r.length===0)s=`
          <div class="lv-inbox-empty" style="text-align:center;padding:22px 12px;color:var(--lv-lp-text-sub,#64748b);font-size:12px;">
            ${e==="unread"?"✨ 太棒了，所有通知均已阅读":e==="alert"?"🛡️ 今日暂无告警或异常消息":e==="siyuan"?"📋 暂无思源原生消息记录（出现同步/报错/插件提示时自动归档）":"🌱 今日通知中心暂无消息，工作区静悄悄"}
          </div>
        `;else{let i="";r.slice(0,40).forEach(a=>{let u=!a.read,c=a.category==="siyuan-native"||a.source==="思源原生",w=H(a.source||"小驴"),b=a.title?H(a.title):"",m=H(a.message||""),M=wo(a.createdAt||Q.now()),I=Ma(a.createdAt||Q.now());I!==i&&(i=I,s+=`<div class="lv-inbox-day-sep" aria-hidden="true">— ${H(I)} —</div>`);let $=a.level==="error"?"🛑":a.level==="warn"?"⚠️":a.level==="success"?"✅":"ℹ️",_=(a.repeatCount||1)>1?`<span class="lv-inbox-repeat" style="font-size:10px;font-weight:700;padding:0.5px 5px;border-radius:999px;background:rgba(245,158,11,0.14);color:var(--b3-theme-warning,#d97706);">×${a.repeatCount}</span>`:"",S=c?"font-size:10px;font-weight:600;padding:1px 5px;border-radius:4px;background:rgba(100,116,139,0.14);color:var(--lv-lp-text-sub,#475569);":"font-size:10px;font-weight:600;padding:1px 5px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);",v="";if(a.action&&a.action.label){let y=H(a.action.label);v=`
                  <button type="button" class="lv-pop-sub-btn lv-inbox-action-btn" data-inbox-id="${H(a.id)}" style="padding:2px 7px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);border-color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">
                    ${y}
                  </button>
                `}s+=`
              <div class="lv-inbox-item ${u?"unread":""}" data-inbox-id="${H(a.id)}" ${u?'title="点击标为已读"':""} style="display:flex;align-items:flex-start;gap:8px;padding:8px 10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));position:relative;margin-bottom:5px;${u?"cursor:pointer;":""}">
                ${u?'<span style="width:6px;height:6px;border-radius:50%;background:var(--lv-lp-accent,#2563eb);position:absolute;top:8px;left:4px;" title="未读"></span>':""}
                <span style="font-size:13px;line-height:1;margin-top:2px;" aria-hidden="true">${$}</span>
                <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
                      <span class="lv-inbox-source-tag" style="${S}">${w}</span>
                      ${b?`<strong style="font-size:12px;color:var(--lv-lp-text,#0f172a);">${b}</strong>`:""}
                      ${_}
                    </div>
                    <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                      <button type="button" class="lv-pop-sub-btn lv-inbox-copy-btn" data-inbox-id="${H(a.id)}" title="复制通知文本" style="padding:1px 5px;font-size:10px;opacity:0.8;">复制</button>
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
              <button type="button" role="tab" aria-selected="${e==="all"}" class="lv-pop-view-tab lv-inbox-filter-btn ${e==="all"?"active":""}" data-inbox-filter="all">全部 ${n.length}</button>
              <button type="button" role="tab" aria-selected="${e==="unread"}" class="lv-pop-view-tab lv-inbox-filter-btn ${e==="unread"?"active":""}" data-inbox-filter="unread">未读 ${t}</button>
              <button type="button" role="tab" aria-selected="${e==="alert"}" class="lv-pop-view-tab lv-inbox-filter-btn ${e==="alert"?"active":""}" data-inbox-filter="alert">告警 ${o}</button>
              <button type="button" role="tab" aria-selected="${e==="siyuan"}" class="lv-pop-view-tab lv-inbox-filter-btn ${e==="siyuan"?"active":""}" data-inbox-filter="siyuan">思源 ${l}</button>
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
    `}function Ao(n){let t="";n.metrics.forEach(o=>{let l=o.status==="done",r=o.status==="uninstalled",s=l?"done":o.status==="pending"?"pending":r?"uninstalled":"empty",i=r?`${H(o.name)} (未安装/未加载)`:`${H(o.name)}：${H(o.label)} · 点击直达`,a=Ge(o.pluginId,o.color),u=l?"✓":o.count>0?String(o.count):o.status==="empty"?"–":"0";t+=`
          <button type="button" class="lv-pop-ticker-pill ${s}" data-recent-id="${H(o.pluginId)}" title="${i}">
            <span class="lv-pop-ticker-dot" style="background:${a};"></span>
            <span class="lv-pop-ticker-name">${H(o.shortName)}</span>
            <strong class="lv-pop-ticker-val">${u}</strong>
          </button>
        `});let e=n.allDone?'<span class="lv-pop-ticker-all-done" title="今日全生态任务全部达成">✓ 全达成</span>':"";return`
      <div class="lv-pop-today-ticker" role="region" aria-label="今日状态微报">
        <span class="lv-pop-ticker-label">📊 今日</span>
        <div class="lv-pop-ticker-pills">
          ${t}
        </div>
        ${e}
      </div>
    `}function Ho(n,t){if(!n)return"";let e=Array.isArray(n.actions)&&n.actions.length>0?n.actions:[`打开${n.fullName||n.name}主界面`],o=e.length,l=t==="all"?e:e.slice(0,Number(t)||3),r=H(n.fullName&&!n.fullName.includes("<")?n.fullName:n.name||""),s=H(n.id),i=t==="all"?`收起至前 3 项 (共 ${o} 项)`:o>l.length?`精选前 ${l.length} 项 · 展开全部 (${o})`:`共 ${o} 项快捷行动`,a="",u=t!=="all"&&l.length>=2;l.forEach(w=>{let b=H(String(w));a+=`
          <button type="button" class="lv-pop-action-row" data-action-plugin="${s}" data-action-name="${b}" title="${b}">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">⚡ ${b}</span>
            ${u?"":'<span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);flex-shrink:0;margin-left:8px;">↵ 执行</span>'}
          </button>
        `});let c=u?`display:grid;grid-template-columns:repeat(${Math.min(3,l.length)},minmax(0,1fr));gap:6px;`:l.length>=4?"display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;":"display:flex;flex-direction:column;gap:4px;";return`
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:2px;">
        <span class="lv-pop-actions-title" style="font-size:11px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">⚡ ${r} · 极速二级行动直达</span>
        <button type="button" class="lv-pop-actions-limit-btn" style="border:none;background:transparent;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);cursor:pointer;padding:1px 4px;font-family:inherit;">${H(i)}</button>
      </div>
      <div class="lv-pop-actions-list" style="${c}">
        ${a}
      </div>
    `}function Mn(n,t,e){let o=e?.view||"grid",l=Math.max(0,Math.min(e?.focusedIndex??0,Math.max(0,n.length-1))),r=!!e?.showPrefDrawer,s=!!e?.showInboxDrawer,i=e?.inboxFilter||"all",a=e?.actionLimit??3,u=e?.recentIds??gn(),c=e?.allItems??n,w=rt(),b=cn(),m=D.getUnreadCount(),M=t?"收敛全部到小驴罗盘 (新版极简模式)":"平铺全部独立图标到顶栏 (恢复老版布局)",I=t?"收敛":"平铺",$='<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:12px;height:12px;fill:none!important;stroke:currentColor!important;vertical-align:-1px;" aria-hidden="true"><path d="M12 17v5" fill="none"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" fill="none"/></svg>',_='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;fill:none!important;stroke:currentColor!important;flex-shrink:0;color:var(--lv-lp-text-sub,#64748b);" aria-hidden="true"><circle cx="11" cy="11" r="8" fill="none"/><line x1="21" y1="21" x2="16.65" y2="16.65" fill="none"/></svg>',S=w?`🌙 至${new Q(b).toTimeString().slice(0,5)}`:"🌙 专注",v=`
      <div class="lv-pop-header">
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:7px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">${Ia}</span>
          <span style="font-weight:700;font-size:13.5px;color:var(--lv-lp-text,#0f172a);white-space:nowrap;letter-spacing:-0.01em;">小驴罗盘</span>
          <span style="font-size:10.5px;font-weight:600;padding:1.5px 6.5px;border-radius:999px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);white-space:nowrap;flex-shrink:0;" title="当前接入小驴罗盘的插件数量（数字键 1-8 可瞬发对应磁贴）">${n.length} 联结</span>
        </div>
        <div style="display:flex;align-items:center;gap:3px;flex-shrink:0;">
          <div class="lv-pop-view-tabs" role="tablist" aria-label="视图切换">
            <button type="button" role="tab" aria-selected="${o==="grid"}" class="lv-pop-view-tab ${o==="grid"?"active":""}" data-view="grid">九宫格</button>
            <button type="button" role="tab" aria-selected="${o==="list"}" class="lv-pop-view-tab ${o==="list"?"active":""}" data-view="list">列表</button>
          </div>
          <button type="button" class="lv-pop-sub-btn lv-pop-focus-btn ${w?"active":""}" title="${w?"点击退出全局专注模式":"开启全局专注模式（静音通知至今晚）"}">${H(S)}</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-inbox-btn ${s?"active":""}" aria-label="通知中心" title="全生态通知中心历史（${m} 未读）">🔔${m>0?`<span class="lv-pop-inbox-badge">${m}</span>`:""}</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-pref-btn ${r?"active":""}" aria-label="设置" title="顶栏与罗盘坞内显隐及跨插件联动设置">⚙ 设置</button>
          <button type="button" class="lv-pop-sub-btn lv-pop-toggle-all-btn" title="${M}">${$}<span>${I}</span></button>
          <button type="button" class="lv-pop-sub-btn lv-pop-close-btn" aria-label="关闭" title="关闭 (Esc)" style="padding:3px 6px;">✕</button>
        </div>
      </div>
    `,y="";if(r){let d="";c.forEach((L,C)=>{let Z=H(L.id),Y=H(L.fullName&&!L.fullName.includes("<")?L.fullName:L.name||L.id),h=Ge(L.id,L.color),p=Gt(L.id,15),k=C===0,x=C===c.length-1;d+=`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 0;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                <div style="display:flex;align-items:center;gap:7px;min-width:0;flex:1;">
                  <span style="color:${h};display:inline-flex;align-items:center;flex-shrink:0;">${p}</span>
                  <strong style="font-size:12.5px;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Y}</strong>
                </div>
                <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                  <button type="button" class="lv-pop-sub-btn lv-pop-order-up-btn" data-order-id="${Z}" title="上移磁贴" aria-label="上移" ${k?"disabled":""} style="padding:2px 6px;font-size:11px;min-width:24px;opacity:${k?"0.4":"1"};">↑</button>
                  <button type="button" class="lv-pop-sub-btn lv-pop-order-down-btn" data-order-id="${Z}" title="下移磁贴" aria-label="下移" ${x?"disabled":""} style="padding:2px 6px;font-size:11px;min-width:24px;opacity:${x?"0.4":"1"};">↓</button>
                  <select class="lv-pop-state-select" data-state-id="${Z}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 6px;border-radius:6px;font-size:11.5px;font-family:inherit;cursor:pointer;max-width:142px;">
                    <option value="docked" ${L.state==="docked"?"selected":""}>📥 仅在罗盘坞内</option>
                    <option value="pinned" ${L.state==="pinned"?"selected":""}>📌 置顶在外</option>
                    <option value="hidden" ${L.state==="hidden"?"selected":""}>👁️ 彻底隐藏</option>
                  </select>
                </div>
              </div>
            `});let A=Vt.getRules(),B="";A.length>0?A.forEach(L=>{B+=`
                  <label style="padding:7px 10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:pointer;">
                    <div style="display:flex;flex-direction:column;gap:2px;min-width:0;">
                      <span style="font-size:12px;font-weight:600;color:var(--lv-lp-text,#0f172a);">${H(L.name)}</span>
                      <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">${H(L.desc||`${L.triggerSource} → ${L.actionPlugin}`)}</span>
                    </div>
                    <input type="checkbox" class="lv-pop-rule-toggle" data-rule-id="${H(L.id)}" ${L.enabled?"checked":""} style="cursor:pointer;flex-shrink:0;" />
                  </label>
                `}):B='<div style="font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);padding:6px 2px;">各插件启动后注册的跨插件 IFTTT 规则将在此统一管控</div>',y=`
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
                <input type="text" class="lv-pop-lifelog-cats-input b3-text-field" value="${H(je().lifeLogCategories.join(", "))}" style="font-size:11.5px;padding:3px 8px;border-radius:6px;width:min(196px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">日记目标笔记本</span>
                <select class="lv-pop-notebook-select" data-selected-nb="${H(je().lifeLogNotebookId||"")}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 8px;border-radius:6px;font-size:11.5px;width:min(196px,100%);min-width:0;max-width:100%;box-sizing:border-box;cursor:pointer;">
                  <option value="">✨ 自动识别默认日记本</option>
                  ${je().lifeLogNotebookId?`<option value="${H(je().lifeLogNotebookId||"")}" selected>📔 已选: 当前日记本</option>`:""}
                </select>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                <span style="font-size:12px;color:var(--lv-lp-text,#0f172a);">手机端罗盘入口形态</span>
                <select class="lv-pop-mobile-mode-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:3px 8px;border-radius:6px;font-size:11.5px;width:min(196px,100%);min-width:0;max-width:100%;box-sizing:border-box;cursor:pointer;">
                  <option value="both" ${ut()==="both"?"selected":""}>🔘 悬浮球 + 顶栏按钮 (推荐)</option>
                  <option value="ball" ${ut()==="ball"?"selected":""}>🎯 仅悬浮球</option>
                  <option value="topbar" ${ut()==="topbar"?"selected":""}>📌 仅顶栏按钮</option>
                  <option value="none" ${ut()==="none"?"selected":""}>🙈 隐藏手机端入口</option>
                </select>
              </div>
            </div>
            ${(()=>{let L=D.getMutedCategories?D.getMutedCategories():[];if(!L.length)return"";let C="";return L.forEach(Z=>{C+=`
                      <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 0;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11.5px;">
                        <div>
                          <strong style="color:var(--lv-lp-text,#0f172a);">${H(Z.category)}</strong>
                          <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);margin-left:6px;">至 ${H(Z.untilStr)}</span>
                        </div>
                        <button type="button" class="lv-pop-unmute-btn" data-unmute-cat="${H(Z.category)}" style="background:transparent;border:1px solid var(--lv-lp-border);border-radius:4px;padding:1px 6px;font-size:10.5px;cursor:pointer;color:var(--lv-lp-accent,#2563eb);">解除静音</button>
                      </div>
                    `}),`
                  <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:4px;">🔕 已设免打扰提醒分类 (${L.length})</div>
                  <div style="display:flex;flex-direction:column;gap:3px;">${C}</div>
                `})()}
            ${(()=>{let L=typeof f<"u"&&f.loadAiRouterConfig?f.loadAiRouterConfig():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},C=L.preferredProvider||"auto";return`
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
                    ${q.getAiHubUi?.()?`${da(C)}
${pa(L,!0)}`:'<div class="lv-pop-ai-hub-loading" style="padding:10px 12px;border-radius:8px;border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.14));font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);text-align:center;">⏳ 正在加载 AI 调度中枢…</div>'}
                  </div>
                `})()}
            <div style="font-weight:700;font-size:12px;color:var(--lv-lp-accent,#2563eb);margin-top:4px;">⚡ 跨插件智能自动化规则 (IFTTT)</div>
            <div style="display:flex;flex-direction:column;gap:5px;">${B}</div>
          </div>
        `}let E="";s&&(E=Co(D.getHistory(),m,i));let P=`
      <div class="lv-pop-search-bar">
        ${_}
        <input type="text" class="lv-pop-search-input" placeholder="搜索全家桶 (习惯 / 切片 / 闪卡 / 人脉 · 按 / 聚焦)..." aria-label="全生态穿透搜索" autocomplete="off" />
        <button type="button" class="lv-pop-search-clear" aria-label="清空搜索" title="清空搜索">✕</button>
        <span class="lv-pop-kbd">/</span>
      </div>
      <div class="lv-pop-search-history" aria-label="最近搜索"></div>
    `,J=Me(),ae=!!J?.getItem(Je)?.trim(),te=!!J?.getItem(et)?.trim(),oe=`
      <div class="lv-pop-quick-wrap">
        <div class="lv-pop-quick-strip" role="toolbar" aria-label="极速工作台快捷操作">
          <button type="button" class="lv-pop-quick-pill lv-quick-note-btn" title="一键记事：快速输入并追加至今日日记或当前文档 (快捷键 N)" aria-keyshortcuts="N">
            <span class="lv-quick-pill-left"><span class="lv-quick-pill-icon">⚡</span><span class="lv-quick-pill-text">一键记事</span>${ae?'<span style="width:5px;height:5px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;" title="有未保存草稿"></span>':""}</span><span class="lv-quick-pill-key">N</span>
          </button>
          <button type="button" class="lv-pop-quick-pill lv-quick-lifelog-btn" title="叶归 LifeLog：带时间戳与分类流写入日记 (快捷键 L)" aria-keyshortcuts="L">
            <span class="lv-quick-pill-left"><span class="lv-quick-pill-icon">📒</span><span class="lv-quick-pill-text">LifeLog</span>${te?'<span style="width:5px;height:5px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;" title="有未保存草稿"></span>':""}</span><span class="lv-quick-pill-key">L</span>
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
    `,F=e?.todaySummary??Yt(n),ne=Ao(F),W=e?.allItems?e.allItems.length:n.length,ee=n.length===0?W>0?`<div class="lv-pop-empty" style="grid-column:1/-1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px 16px;text-align:center;color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;"><div>已隐藏全部 ${W} 个已入驻插件</div><button type="button" class="lv-pop-restore-hidden-btn" style="background:var(--lv-lp-accent,#2563eb);color:#fff;border:none;border-radius:999px;padding:6px 16px;font-size:12px;font-weight:600;cursor:pointer;">恢复显示全部隐藏插件</button></div>`:'<div class="lv-pop-empty" style="grid-column:1/-1;padding:24px 16px;text-align:center;color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;">尚未有插件入驻罗盘</div>':"",le="";o==="list"?(le='<div class="lv-pop-list" style="display:flex;flex-direction:column;gap:5px;padding:8px 12px;flex:1 1 auto;min-height:0;overflow-y:auto;max-height:440px;">',ee&&(le+=ee),n.forEach((d,A)=>{let B=A+1,L=d.state==="pinned",C=A===l,Z=L?"已置顶在顶栏 (点击收敛回罗盘)":"置顶到顶栏独立显示",Y=d.badgeType?`lv-badge-${d.badgeType}`:"lv-badge-primary",h=H(d.name),p=H(d.fullName||d.name),k=d.fullName&&!d.fullName.includes("<")&&!d.name.startsWith("小驴")?p:h,x=H(d.desc||d.fullName||""),T=H(String(d.badge??"")),N=H(d.id),O=Ge(d.id,d.color),re=d.badge?`<span class="lv-pop-badge ${H(Y)}" style="margin-top:0;">${T}</span>`:"",X=xo(d,17);le+=`
              <div class="lv-pop-tile lv-pop-list-item ${C?"lv-pop-tile-focused":""}" style="--tile-brand:${O};" data-idx="${A}" data-id="${N}" data-fullname="${p}">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
                  <div class="lv-pop-icon-wrap" style="width:32px;height:32px;border-radius:9px;margin-bottom:0;color:${O};">
                    ${X}
                  </div>
                  <span style="font-weight:650;font-size:13.5px;color:var(--lv-lp-text,#0f172a);white-space:nowrap;">${k}</span>
                  ${k!==h?`<span style="display:none;">${h}</span>`:""}
                  <span style="font-size:11.5px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${x}</span>
                </div>
                <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                  ${re}
                  <span style="font-size:10px;font-weight:700;font-family:monospace;padding:1px 5px;border-radius:4px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));color:var(--lv-lp-text-sub,#64748b);">${B}</span>
                  <button type="button" class="lv-pop-pin-btn" data-pin-id="${N}" title="${Z}" style="display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;cursor:pointer;color:${L?"var(--lv-lp-accent,#2563eb)":"var(--lv-lp-text-sub,#64748b)"};opacity:${L?"1":"0.35"};padding:3px;border-radius:4px;">${$}</button>
                </div>
              </div>
            `}),le+="</div>"):(le=`<div class="lv-pop-grid" style="display:grid;grid-template-columns:${n.length>=3?"repeat(3, minmax(0, 1fr))":"repeat(2, minmax(0, 1fr))"};gap:8px;padding:8px 14px 10px;flex:1 1 auto;min-height:0;overflow-y:auto;">`,ee&&(le+=ee),n.forEach((A,B)=>{let L=B+1,C=A.state==="pinned",Z=B===l,Y=u[0]===A.id&&n.length>1,h=C?"已置顶在顶栏 (点击收敛回罗盘)":"置顶到顶栏独立显示",p=A.badgeType?`lv-badge-${A.badgeType}`:"lv-badge-primary",k=A.badgeType||"primary",x=H(A.name),T=H(A.fullName||A.name),N=A.fullName&&!A.fullName.includes("<")&&!A.name.startsWith("小驴")?T:x,O=H(A.desc||A.fullName||""),re=H(String(A.badge??"")),X=H(A.id),ie=Ge(A.id,A.color),j=A.badge?`<span class="lv-pop-badge ${H(p)}">${re}</span>`:"",be=A.badge?`<span class="lv-pop-status-dot ${H(k)}" title="${re}"></span>`:"",Le=Y?'<span style="font-size:9px;font-weight:700;padding:0.5px 4.5px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);line-height:1.4;">最近</span>':"",Re=xo(A,19);le+=`
              <div class="lv-pop-tile ${Z?"lv-pop-tile-focused":""}" style="--tile-brand:${ie};" data-idx="${B}" data-id="${X}" data-fullname="${T}">
                <span class="lv-pop-key" style="position:absolute;top:6px;left:6px;font-size:9.5px;font-weight:700;font-family:monospace;padding:0 4.5px;border-radius:5px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));color:var(--lv-lp-text-sub,#64748b);line-height:1.55;">${L}</span>
                <button type="button" class="lv-pop-pin-btn" data-pin-id="${X}" title="${h}" style="position:absolute;top:5px;right:5px;display:inline-flex;align-items:center;justify-content:center;background:transparent;border:none;cursor:pointer;color:${C?"var(--lv-lp-accent,#2563eb)":"var(--lv-lp-text-sub,#64748b)"};opacity:${C?"1":"0.28"};padding:3px;border-radius:4px;">${$}</button>
                <div class="lv-pop-icon-wrap" style="color:${ie};">
                  ${Re}
                  ${be}
                </div>
                <div style="display:flex;align-items:center;justify-content:center;gap:4px;width:100%;min-width:0;">
                  <span class="lv-pop-title" style="font-weight:650;font-size:13.5px;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${N}</span>
                  ${N!==x?`<span style="display:none;">${x}</span>`:""}
                  ${Le}
                </div>
                <span class="lv-pop-desc" style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);margin-top:2.5px;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${O}</span>
                ${j}
              </div>
            `}),le+="</div>");let ve='<div class="lv-pop-omni-results" style="display:none;flex-direction:column;gap:6px;padding:10px 14px;max-height:310px;overflow-y:auto;"></div>',he=n[l]||n[0],me=`
      <div class="lv-pop-actions-drawer">
        ${Ho(he,a)}
      </div>
    `,z=0;try{z=mt.getTodayRecords().length}catch{}let U=`
      <div class="lv-pop-footer" style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:7px 12px;border-top:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));background:var(--lv-lp-card-bg,#ffffff);flex-shrink:0;font-size:11px;color:var(--lv-lp-text-sub,#64748b);">
        <div style="display:flex;align-items:center;gap:4px;white-space:nowrap;flex-shrink:0;" title="${n.length} 插件协同 · 今日活动 ${z} 项 · P 键置顶">
          <span class="lv-pop-pulse-dot"></span>
          <span>${n.length}协同 · 活动<strong style="color:var(--lv-lp-text,#0f172a);">${z}</strong>项</span>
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
          <span>QQ 群 <strong style="color:var(--lv-lp-text,#0f172a);font-family:var(--lv-font-mono,monospace);font-weight:700;">${Oe}</strong></span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <button type="button" class="lv-pop-sub-btn lv-pop-sponsor-btn" style="background:rgba(234, 179, 8, 0.12);color:#b45309;border:1px solid rgba(234, 179, 8, 0.35);border-radius:999px;padding:2px 10px;font-size:11px;font-weight:600;display:inline-flex;align-items:center;gap:3px;cursor:pointer;transition:transform 0.12s ease, background 0.15s ease;" title="为小驴投喂 Token 算力，支持生态持续进化">
            <span>⚡ 投喂 Token</span>
          </button>
          <button type="button" class="lv-pop-sub-btn lv-pop-join-qq-btn" style="background:var(--lv-lp-accent,#2563eb);color:#ffffff;border:none;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:600;display:inline-flex;align-items:center;gap:4px;cursor:pointer;transition:transform 0.12s ease, background 0.15s ease;" title="点击一键唤起 QQ 客户端申请加群，并自动复制群号 ${Oe} 到剪贴板">
            <span>🚀 一键加群</span>
          </button>
        </div>
      </div>
    `,V=r?y:s?E:oe+P+ne+ve+le+me;return v+V+U}function Do(n,t,e=!1,o=!1,l="all"){if(typeof g>"u")return;let r=()=>No(n,t,e,o,l);try{r()}catch(s){console.error("[LvLaunchpad] 弹射坞打开异常，尝试自愈重试:",s),ge(!0);try{r()}catch(i){console.error("[LvLaunchpad] 弹射坞自愈重试仍失败:",i);try{D.capsule({source:"罗盘",message:"罗盘弹射坞打开异常，请按 Ctrl+Shift+I 查看控制台 [LvLaunchpad] 日志",duration:4e3,level:"error",archive:!1})}catch{}}}}function No(n,t,e=!1,o=!1,l="all"){if(typeof g>"u")return;ge(!0),Qt(),mo();let r=n||g.getElementById(oa),s=Se().getItems(),i=s.filter(d=>d.state!=="hidden");if(i.length===0&&s.length===0)return;Ft(!0),eo();let a=g.createElement("div");a.id=Xn,a.className="lv-desktop-launchpad-popover b3-typography",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","false"),a.setAttribute("aria-label","小驴罗盘全家桶弹射坞"),"tabIndex"in a&&(a.tabIndex=-1);let u=Ke(),c=()=>{if(u.lvPopoverPressDepth>0&&u.lvPopoverPressDepth--,u.lvPopoverPressDepth===0&&u.lvPopoverDeferredSwap){let d=u.lvPopoverDeferredSwap;u.lvPopoverDeferredSwap=null;try{d()}catch{}}};a.addEventListener("pointerdown",()=>{u.lvPopoverPressDepth++;let d=!1,A=()=>{if(d)return;d=!0,typeof f<"u"&&typeof f.removeEventListener=="function"&&(f.removeEventListener("pointerup",A,!0),f.removeEventListener("pointercancel",A,!0)),a.removeEventListener("pointerup",A,!0),a.removeEventListener("pointercancel",A,!0);let L=u.lvPopoverPressCleanups.indexOf(B);L>=0&&u.lvPopoverPressCleanups.splice(L,1),c()},B=()=>{d=!0,typeof f<"u"&&typeof f.removeEventListener=="function"&&(f.removeEventListener("pointerup",A,!0),f.removeEventListener("pointercancel",A,!0)),a.removeEventListener("pointerup",A,!0),a.removeEventListener("pointercancel",A,!0)};u.lvPopoverPressCleanups.push(B),a.addEventListener("pointerup",A,{once:!0,capture:!0}),a.addEventListener("pointercancel",A,{once:!0,capture:!0}),typeof f<"u"&&typeof f.addEventListener=="function"&&(f.addEventListener("pointerup",A,{once:!0,capture:!0}),f.addEventListener("pointercancel",A,{once:!0,capture:!0}))},!0);let w=i.length>=3?520:440,b=()=>{if(!(!a||!a.style))try{let d=typeof f<"u"&&typeof f.innerWidth=="number"&&f.innerWidth>0?f.innerWidth:1200,A=typeof f<"u"&&typeof f.innerHeight=="number"&&f.innerHeight>0?f.innerHeight:800,B=Math.min(w,Math.max(280,d-24));if(a.style.width=`${B}px`,a.style.position="fixed",r&&typeof r.getBoundingClientRect=="function"){let L=r.getBoundingClientRect();if(L&&typeof L.bottom=="number"&&L.bottom>0){a.style.top=`${Math.round(L.bottom+6)}px`;let C=Math.max(12,d-B-12),Z=Math.round(d-(L.right||0)-8),Y=Math.max(12,Math.min(Z,C));a.style.right=`${Y}px`;let h=Math.max(180,Math.min(A-L.bottom-16,A-24));a.style.maxHeight=`${h}px`}else a.style.top="42px",a.style.right="16px",a.style.maxHeight=`${Math.max(180,A-58)}px`}else a.style.top="42px",a.style.right="16px",a.style.maxHeight=`${Math.max(180,A-58)}px`;try{let L=typeof f<"u"&&f.siyuan?.zIndex;a.style.zIndex=String(typeof L=="number"?Math.max(300,L+20):300)}catch{a.style.zIndex="300"}}catch{}};b(),a.style&&(a.style.display="flex",a.style.flexDirection="column",a.style.borderRadius="18px",a.style.overflow="hidden");let m=la(),M=sa(),I=e,$=o,_=l,S=Math.max(0,Math.min(t??0,Math.max(0,i.length-1))),v=!1,y=[],E=0,P=0,J=null,ae=!1,te=null,G=[];i.forEach(d=>{if(typeof d.badgeProvider=="function")try{let A=d.badgeProvider();A instanceof Promise?G.push({item:d,promise:A}):A&&typeof A=="string"?d.badge=A:d.badge=void 0}catch{}});let R=i.length>0&&i.every(d=>d.state==="pinned"),oe=(d="✓ 已保存")=>{if(typeof a.querySelector!="function")return;let A=a.querySelector(".lv-pop-save-toast");if(A){if(A.textContent=d,A.classList?.add?.("visible"),te!==null)try{Ce(te)}catch{}te=Number((typeof f<"u"?f.setTimeout:we)(()=>{te=null;try{A.classList?.remove?.("visible")}catch{}},1600))}},F=()=>{if(!I||typeof a.querySelector!="function")return;let d=a.querySelector(".lv-pop-notebook-select");if(!d)return;let A=d.getAttribute("data-selected-nb")||"";Pt().then(B=>{if(!d.isConnected||!B.length)return;let L='<option value="">✨ 自动识别默认日记本</option>'+B.map(C=>`<option value="${H(C.id)}" ${C.id===A?"selected":""}>📔 ${H(C.name)}</option>`).join("");d.innerHTML=L}).catch(()=>{})},ne=()=>{let d=typeof f<"u"&&f.loadAiRouterConfig||null,A=typeof f<"u"&&f.saveAiRouterConfig||null,B=typeof f<"u"&&f.saveTier2SecretToHost||null;if(typeof d=="function"&&typeof A=="function"){let L=d(),C=a.querySelector(".lv-ai-pref-provider-select")?.value||"auto",Z=a.querySelector(".lv-ai-custom-url-input")?.value.trim()||void 0,Y=a.querySelector(".lv-ai-custom-key-input"),h=Y?.value.trim()||"",p=a.querySelector(".lv-ai-custom-model-input")?.value.trim()||void 0,k=a.querySelector(".lv-ai-ollama-url-input")?.value.trim()||void 0,x=!!a.querySelector(".lv-ai-public-free-toggle")?.checked;h&&(typeof B=="function"?Promise.resolve(B(h)):Qn(h)).then(O=>{if(O?.ok){try{if(typeof Ie<"u"){let X=Ie.getItem("lv_ai_router_config_v1");if(X){let ie=JSON.parse(X);ie?.userCustom&&"apiKey"in ie.userCustom&&(delete ie.userCustom.apiKey,ie.userCustom.hasSecret=!0,Ie.setItem("lv_ai_router_config_v1",JSON.stringify(ie)))}}}catch{}let re=d();re?.userCustom&&delete re.userCustom.apiKey,re.userCustom={...re.userCustom||{},hasSecret:!0,secretSlot:"lv_ai_secret_tier2_apikey"},A(re),Y&&(Y.value="",Y.placeholder="•••••••• (已安全存入思源密钥库，留空保持不变)",Y.setAttribute("data-has-secret","true"))}}).catch(()=>{});let T=!!(typeof f<"u"&&f.hasTier2SecretConfigured?.());L.preferredProvider=C==="auto"?void 0:C,L.userCustom={...L.userCustom||{},baseUrl:Z,model:p,hasSecret:T,secretSlot:"lv_ai_secret_tier2_apikey"},delete L.userCustom.apiKey,L.ollama={...L.ollama||{},baseUrl:k||"http://127.0.0.1:11434"},L.publicFree={...L.publicFree||{},enabled:x},A(L),oe("✓ AI 调度配置已更新")}},W=()=>{if(!I||typeof a.querySelector!="function")return;let d=q.getAiHubUi?.();if(d&&typeof d.attachAiHubEventListeners=="function"){d.attachAiHubEventListeners(a,ne,oe);return}typeof q.loadAiHubUi=="function"&&q.loadAiHubUi().then(A=>{if(!A||!a.isConnected||!I)return;let B=a.querySelector(".lv-pop-ai-hub-slot");if(B){let L=typeof f<"u"&&f.loadAiRouterConfig?f.loadAiRouterConfig():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},C=L.preferredProvider||"auto";B.innerHTML=`${A.buildAiWaterfallFlowchartHtml(C)}
${A.buildAiTierCardsHtml(L,!0)}`}A.attachAiHubEventListeners?.(a,ne,oe)}).catch(()=>{let A=a.querySelector(".lv-pop-ai-hub-loading");A&&(A.textContent="⚠️ 暂无法加载 AI 调度中枢，请稍后重试。")})},ee=()=>{if(typeof a.querySelector=="function")try{let d=a.querySelector(".lv-pop-today-ticker");if(d&&d.parentNode){let A=g.createElement("div");A.innerHTML=Ao(Yt(i));let B=A.firstElementChild;B&&to(()=>{try{d.isConnected&&B.isConnected===!1&&d.parentNode&&d.parentNode.replaceChild(B,d)}catch{}})}}catch{}},le=()=>{if(typeof a.querySelector=="function")try{let d=a.querySelector(".lv-pop-actions-drawer");d&&(d.innerHTML=Ho(i[S],M))}catch{}},ve=()=>{if(typeof a.querySelectorAll=="function")try{a.querySelectorAll(".lv-pop-tile").forEach((A,B)=>{if(B===S){if(A.classList&&typeof A.classList.add=="function"&&A.classList.add("lv-pop-tile-focused"),typeof A.scrollIntoView=="function")try{A.scrollIntoView({block:"nearest"})}catch{}}else A.classList&&typeof A.classList.remove=="function"&&A.classList.remove("lv-pop-tile-focused")}),le()}catch{}},he=()=>{let d=typeof a.querySelector=="function"?a.querySelector(".lv-pop-actions-drawer"):null;d?.addEventListener("mouseenter",()=>{ae=!0}),d?.addEventListener("mouseleave",()=>{ae=!1})},me=()=>{if(typeof a.querySelector!="function")return;let d=a.querySelector(".lv-pop-search-input"),A=a.querySelector(".lv-pop-search-clear"),B=a.querySelector(".lv-pop-search-bar .lv-pop-kbd"),L=a.querySelector(".lv-pop-search-history"),C=a.querySelector(".lv-pop-omni-results"),Z=a.querySelector(".lv-pop-grid, .lv-pop-list");if(!d||!C)return;let Y=()=>{if(!L)return;let h=fn();if(!h.length||d.value.trim()){L.classList?.remove?.("visible"),L.innerHTML="";return}L.innerHTML='<span class="lv-pop-strip-label">最近:</span>'+h.slice(0,5).map(p=>`<button type="button" class="lv-pop-strip-chip lv-pop-hist-chip" data-kw="${H(p)}">${H(p)}</button>`).join(""),L.classList?.add?.("visible")};d.addEventListener("focus",()=>{d.value.trim()||Y()}),d.addEventListener("blur",()=>{(typeof f<"u"?f.setTimeout:we)(()=>{try{L?.classList?.remove?.("visible")}catch{}},160)}),A?.addEventListener("click",h=>{h.stopPropagation(),d.value="",d.dispatchEvent(new Ae("input")),d.focus()}),L?.addEventListener("click",h=>{let p=h.target?.closest(".lv-pop-hist-chip");if(!p)return;h.stopPropagation();let k=p.getAttribute("data-kw")||"";k&&(d.value=k,d.dispatchEvent(new Ae("input")),d.focus())}),d.addEventListener("input",()=>{let h=d.value.trim().toLowerCase(),p=++P;if(J!==null){try{Ce(J)}catch{}J=null}if(A&&A.classList?.toggle?.("visible",!!h),B&&(B.textContent=h?"↵":"/"),!h){v=!1,y=[],C.style.display="none",Z&&(Z.style.display=m==="list"?"flex":"grid"),le(),g.activeElement===d&&Y();return}L?.classList?.remove?.("visible"),v=!0,Z&&(Z.style.display="none"),C.style.display="flex";let k=i.filter(N=>N.name.toLowerCase().includes(h)||N.fullName&&N.fullName.toLowerCase().includes(h)||N.desc&&N.desc.toLowerCase().includes(h)),x=[];i.forEach(N=>{(N.actions||[]).forEach(O=>{O.toLowerCase().includes(h)&&x.push({plugin:N,action:O})})});let T=(N,O)=>{if(p!==P||typeof a.isConnected=="boolean"&&!a.isConnected)return;y=[];let re="";if(/^(查重|对账|冲突|排重|dup|dedup)/i.test(h.trim())){let j=y.length;y.push({label:"全思源文档查重与对账治理",onSelect:()=>{vn(h),ge(),ht()}}),re+=`
                      <button type="button" class="lv-pop-hit-item ${j===E?"focused":""}" data-omni-idx="${j}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:rgba(239,68,68,0.12);color:var(--b3-theme-error,#ef4444);flex-shrink:0;">🧹 治理</span>
                          <span style="font-size:12.5px;font-weight:700;color:var(--lv-lp-accent,#2563eb);white-space:nowrap;">全思源文档查重与对账治理工作室</span>
                          <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">同名文档 · 段落去重 · 同步冲突与日记排重</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">打开 ➔</span>
                      </button>
                    `}if(k.forEach(j=>{let be=y.length,Le=Ge(j.id,j.color);y.push({label:j.fullName||j.name,onSelect:()=>{Fe(j.id),ge();try{j.onClick()}catch{}}}),re+=`
                      <button type="button" class="lv-pop-hit-item ${be===E?"focused":""}" data-omni-idx="${be}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:${Le};flex-shrink:0;">插件</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);white-space:nowrap;">${H(j.fullName||j.name)}</span>
                          <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${H(j.desc||"")}</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">启动 ➔</span>
                      </button>
                    `}),x.slice(0,5).forEach(({plugin:j,action:be})=>{let Le=y.length;y.push({label:be,onSelect:()=>{Fe(j.id),ge();try{Se().executeAction(j.id,be)}catch{}}}),re+=`
                      <button type="button" class="lv-pop-hit-item ${Le===E?"focused":""}" data-omni-idx="${Le}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                          <span style="font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.14);color:var(--b3-theme-success,#059669);flex-shrink:0;">⚡ ${H(j.name)}</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,var(--b3-theme-on-background,#0f172a));overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${H(be)}</span>
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">执行 ➔</span>
                      </button>
                    `}),N.slice(0,12).forEach(j=>{let be=y.length;y.push({label:j.title,onSelect:()=>{vn(h),ge(),To(j)}}),re+=`
                      <button type="button" class="lv-pop-hit-item ${be===E?"focused":""}" data-omni-idx="${be}">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;overflow:hidden;">
                          <span style="font-size:10px;font-weight:600;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.1));color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">${H(j.source||j.badge||"小驴")}</span>
                          <span style="font-size:12.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${H(j.title)}</span>
                          ${j.snippet?`<span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${H(j.snippet)}</span>`:""}
                        </div>
                        <span style="font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);flex-shrink:0;">直达 ➔</span>
                      </button>
                    `}),E>=y.length&&(E=Math.max(0,y.length-1)),!O.done)re+=`<div style="text-align:center;padding:6px 12px;font-size:11px;color:var(--lv-lp-text-sub,#64748b);">🔍 正在流式检索全生态知识库 (${O.pending} 项进行中)…</div>`;else if(y.length===0){let j=d.value.trim();re=`
                      <div style="text-align:center;padding:22px 16px 12px;font-size:12px;color:var(--lv-lp-text-sub,#64748b);">
                        未在小驴全家桶中穿透检索到与 “<strong style="color:var(--lv-lp-text,#0f172a);">${H(j)}</strong>” 相关的条目
                      </div>
                      <div class="lv-pop-empty-actions" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:0 14px 18px;">
                        <button type="button" class="lv-pop-sub-btn lv-omni-empty-note-btn" data-search-kw="${H(j)}" style="padding:5px 12px;font-size:11.5px;font-weight:600;">⚡ 以此内容一键记事</button>
                        <button type="button" class="lv-pop-sub-btn lv-omni-empty-task-btn" data-search-kw="${H(j)}" style="padding:5px 12px;font-size:11.5px;font-weight:600;">✅ 以此标题新建待办</button>
                      </div>
                    `}C.innerHTML=re;let ie=a.querySelector(".lv-pop-actions-title");ie&&(ie.textContent=O.done?`🔍 全生态万物穿透检索 · 命中 ${y.length} 条 (↑↓ 选择 · ↵ 直达)`:`🔍 正在流式检索… 已命中 ${y.length} 条`)};E=0,T([],{done:!1,pending:1,total:1}),J=Number((typeof f<"u"?f.setTimeout:we)(()=>{J=null,p===P&&(typeof a.isConnected=="boolean"&&!a.isConnected||yo.searchStream(h,(N,O)=>{T(N,O)}).catch(()=>{}))},85))})},z=d=>{let A=[];if(d?.preserveScroll&&typeof a.querySelector=="function")for(let B of[".lv-pop-grid",".lv-pop-list",".lv-pop-pref-drawer",".lv-pop-inbox-drawer"]){let L=a.querySelector(B);L&&L.scrollTop>0&&A.push({sel:B,top:L.scrollTop})}if(d?.refreshItems){let B=new Map(i.map(L=>[L.id,L.badge]));s=Se().getItems(),i=s.filter(L=>L.state!=="hidden"),i.forEach(L=>{let C=B.get(L.id);C&&!L.badge&&(L.badge=C)}),R=i.length>0&&i.every(L=>L.state==="pinned"),S=Math.max(0,Math.min(S,Math.max(0,i.length-1)))}if(v=!1,y=[],ae=!1,a.classList?.add?.("lv-popover-settled"),to(()=>{a.innerHTML=Mn(i,R,{view:m,focusedIndex:S,showPrefDrawer:I,showInboxDrawer:$,inboxFilter:_,actionLimit:M,allItems:s})}),ve(),me(),he(),F(),W(),A.length&&typeof a.querySelector=="function")for(let{sel:B,top:L}of A){let C=a.querySelector(B);C&&(C.scrollTop=L)}};if(a.innerHTML=Mn(i,R,{view:m,focusedIndex:S,showPrefDrawer:I,showInboxDrawer:$,inboxFilter:_,actionLimit:M,allItems:s}),ve(),me(),he(),F(),W(),G.forEach(({item:d,promise:A})=>{A.then(B=>{if(B&&typeof B=="string"){if(d.badge=B,typeof a.querySelector=="function"){let L=a.querySelector(`[data-id="${d.id}"]`);if(L){let C=L.querySelector(".lv-pop-badge");C||(C=g.createElement("span"),C.className=`lv-pop-badge ${d.badgeType?`lv-badge-${d.badgeType}`:"lv-badge-primary"}`,L.appendChild(C)),C.textContent=B}ee()}Pe()}else!B&&d.badge&&(d.badge=void 0,typeof a.querySelector=="function"&&(a.querySelector(`[data-id="${d.id}"]`)?.querySelector(".lv-pop-badge")?.remove(),ee()),Pe())}).catch(()=>{})}),typeof a.addEventListener=="function"){a.addEventListener("change",L=>{let C=L.target;if(!C||typeof C.closest!="function")return;let Z=C.closest(".lv-pop-state-select");if(Z){let X=Z.getAttribute("data-state-id"),ie=Z.value;X&&(ie==="pinned"||ie==="docked"||ie==="hidden")&&(Se().setPluginState(X,ie),Xe(),z({preserveScroll:!0,refreshItems:!0}),oe("✓ 图标状态已更新"));return}let Y=C.closest(".lv-pop-rule-toggle");if(Y){let X=Y.getAttribute("data-rule-id");X&&(Vt.toggleRule(X,!!Y.checked),oe(Y.checked?"✓ 规则已启用":"✓ 规则已停用"));return}let h=C.closest(".lv-pop-mobile-mode-select");if(h){let X=h.value;(X==="both"||X==="ball"||X==="topbar"||X==="none")&&(un(X),oe("✓ 入口形态已保存"));return}let p=C.closest(".lv-pop-lifelog-cats-input");if(p){let X=p.value.split(/[,，]/).map(ie=>ie.trim()).filter(Boolean);X.length>0&&(qe({lifeLogCategories:X}),oe("✓ 分类已保存"));return}let k=C.closest(".lv-pop-notebook-select");if(k){let X=k.value.trim();qe({lifeLogNotebookId:X||void 0,diaryNotebookId:X||void 0,quickNoteNotebookId:X||void 0}),X&&Pt().then(ie=>{let j=ie.find(Le=>Le.id===X),be=k.selectedOptions?.[0];j&&be&&(be.textContent=`📔 ${j.name}`)}).catch(()=>{}),oe("✓ 日记本已保存");return}let x=C.closest(".lv-ai-pref-provider-select"),T=C.closest(".lv-ai-custom-url-input"),N=C.closest(".lv-ai-custom-key-input"),O=C.closest(".lv-ai-custom-model-input"),re=C.closest(".lv-ai-ollama-url-input");if(x||T||N||O||re){ne();return}}),a.addEventListener("click",L=>{let C=L.target;if(!C||typeof C.closest!="function")return;if(C.closest(".lv-pop-restore-hidden-btn")){L.stopPropagation(),Zn(),z({preserveScroll:!1,refreshItems:!0}),oe("✓ 已恢复显示全部隐藏插件");return}let Y=C.closest(".lv-pop-order-up-btn");if(Y){L.stopPropagation();let K=Y.getAttribute("data-order-id");K&&Se().movePluginOrder?.(K,"up")&&(z({preserveScroll:!0,refreshItems:!0}),oe("✓ 磁贴已上移"));return}let h=C.closest(".lv-pop-order-down-btn");if(h){L.stopPropagation();let K=h.getAttribute("data-order-id");K&&Se().movePluginOrder?.(K,"down")&&(z({preserveScroll:!0,refreshItems:!0}),oe("✓ 磁贴已下移"));return}if(C.closest(".lv-pop-reset-order-btn")){L.stopPropagation(),Se().resetPluginOrder?.(),z({preserveScroll:!0,refreshItems:!0}),oe("✓ 已恢复默认顺序");return}if(C.closest(".lv-test-ai-btn")){L.stopPropagation();let K=a.querySelector(".lv-ai-test-badge");K&&(K.textContent="⏳ 测速中...",K.style.color="var(--lv-lp-accent,#2563eb)");let de=f.getSharedAiRouter?f.getSharedAiRouter():null;if(!de){K&&(K.textContent="未检测到调度中枢",K.style.color="#ef4444");return}de.chat({messages:[{role:"user",content:"ping"}],taskType:"chat",timeoutMs:6e3}).then(pe=>{if(K)if(pe.ok){let ot=pe.provider==="siyuan"?"思源智能体":pe.provider==="user_custom"?"自定义Key":pe.provider==="ollama"?"本地Ollama":pe.provider==="public_free"?"免费公用池":"离线规则";K.textContent=`✓ ${ot} (${pe.latencyMs}ms)`,K.style.color="#10b981"}else K.textContent=`✗ 测试失败: ${pe.error||"超时"}`,K.style.color="#ef4444"}).catch(pe=>{K&&(K.textContent=`✗ 异常: ${pe?.message||String(pe)}`,K.style.color="#ef4444")});return}if(C.closest(".lv-quick-note-btn")){L.stopPropagation(),We();return}if(C.closest(".lv-quick-lifelog-btn")){L.stopPropagation(),Ht();return}let N=C.closest(".lv-quick-clip-btn");if(N){L.stopPropagation(),N.setAttribute("data-busy","true"),rn().finally(()=>{try{N.removeAttribute("data-busy")}catch{}});return}let O=C.closest(".lv-quick-diary-bottom-btn");if(O){L.stopPropagation(),O.setAttribute("data-busy","true"),Ze().finally(()=>{try{O.removeAttribute("data-busy")}catch{}});return}if(C.closest(".lv-quick-task-mgr-btn")){L.stopPropagation(),nn();return}let X=C.closest(".lv-quick-new-task-btn");if(X){L.stopPropagation(),X.setAttribute("data-busy","true"),on().finally(()=>{try{X.removeAttribute("data-busy")}catch{}});return}let ie=C.closest(".lv-quick-random-walk-btn");if(ie){L.stopPropagation(),ie.setAttribute("data-busy","true"),At().finally(()=>{try{ie.removeAttribute("data-busy")}catch{}});return}let j=C.closest(".lv-quick-reload-btn");if(j){L.stopPropagation(),j.setAttribute("data-busy","true"),Hn().finally(()=>{try{j.removeAttribute("data-busy")}catch{}});return}let be=C.closest(".lv-inbox-filter-btn");if(be){L.stopPropagation();let K=be.getAttribute("data-inbox-filter");(K==="all"||K==="unread"||K==="alert"||K==="siyuan")&&(_=K,z({preserveScroll:!0}));return}let Le=C.closest(".lv-pop-view-tab[data-view]");if(Le){L.stopPropagation();let K=Le.getAttribute("data-view")==="list"?"list":"grid";K!==m&&(m=K,ia(K),z());return}if(C.closest(".lv-pop-focus-btn")){if(L.stopPropagation(),rt())pn(),D.capsule({source:"罗盘",message:"已退出全局专注模式",duration:2e3,archive:!1});else{let K=new Q,de=new Q(K);de.setHours(23,0,0,0),de.getTime()<=K.getTime()&&de.setTime(K.getTime()+2*36e5),dn(de.getTime()),D.capsule({source:"罗盘",message:`已开启专注模式至 ${de.toTimeString().slice(0,5)}`,duration:2500,archive:!1})}Pe(),z({preserveScroll:!0});return}if(C.closest(".lv-pop-inbox-btn")){L.stopPropagation(),$=!$,$&&(I=!1),z();return}if(C.closest(".lv-inbox-mark-all-btn")){L.stopPropagation(),D.markAllRead(),Pe(),z({preserveScroll:!0}),D.capsule({source:"通知中心",message:"✓ 已全部标为已读",duration:1600,archive:!1});return}if(C.closest(".lv-inbox-clear-btn")){L.stopPropagation(),D.clearHistory(),Pe(),z(),D.capsule({source:"通知中心",message:"✓ 已清空通知历史",duration:1600,archive:!1});return}let se=C.closest(".lv-inbox-diag-btn");if(se){L.stopPropagation();let K=se.textContent||"🩺 诊断";se.textContent="…收集",(async()=>{try{let de=await Ot.buildDiagnosticReport(),pe=await ft(de);se.textContent=pe?"✓ 已复制":"✗ 复制失败",pe||Et("🩺 诊断报告（手动复制）",de),D.capsule({source:"通知中心",message:pe?`🩺 诊断报告已复制，请发 QQ 群 ${Oe} 或邮箱 ${Bt}`:`🩺 复制失败，已弹出手动复制框（可发 QQ 群 ${Oe}）`,duration:3e3,level:pe?"info":"warn",archive:!1})}catch(de){se.textContent="✗ 生成失败",D.capsule({source:"通知中心",message:`🩺 诊断报告生成失败：${de instanceof Error?de.message:"未知错误"}（可截图反馈至 QQ 群 ${Oe}）`,duration:3e3,level:"error",archive:!1})}finally{we(()=>{try{se.textContent=K}catch{}},1800)}})();return}let He=C.closest(".lv-inbox-copy-btn");if(He){L.stopPropagation();let K=He.getAttribute("data-inbox-id"),de=D.getHistory().find(pe=>pe.id===K);if(de){let pe=`${de.source?`[${de.source}] `:""}${de.title?`${de.title}: `:""}${de.message||""}`.trim();ft(pe).then(ot=>{ot?He.textContent="✓ 已复制":(He.textContent="复制失败",Et("📋 复制通知内容",pe)),we(()=>{try{He.textContent="复制"}catch{}},1200)})}return}let xe=C.closest(".lv-inbox-action-btn");if(xe){L.stopPropagation();let K=xe.getAttribute("data-inbox-id");K&&D.markRead(K);let de=D.getHistory().find(pe=>pe.id===K);if(de&&de.action?.onClick){ge();try{de.action.onClick()}catch(pe){console.warn("[LvNotify] 通知行动执行失败:",pe)}}return}let ke=C.closest(".lv-inbox-item.unread");if(ke){L.stopPropagation();let K=ke.getAttribute("data-inbox-id");K&&(D.markRead(K),Pe(),z({preserveScroll:!0}));return}if(C.closest(".lv-pop-pref-btn")){L.stopPropagation(),ge(),Rn();return}let zt=C.closest(".lv-pop-unmute-btn");if(zt){L.stopPropagation();let K=zt.getAttribute("data-unmute-cat");K&&(D.clearCategoryMute(K),D.capsule({source:"免打扰",message:`已恢复「${K}」的正常通知提醒`,duration:2e3,archive:!1}),z({preserveScroll:!0}),oe("✓ 已解除静音"));return}if(C.closest(".lv-pop-actions-limit-btn")){L.stopPropagation(),M=M==="all"?3:"all",ca(M),le();return}let Kn=C.closest(".lv-pop-action-row");if(Kn){L.stopPropagation();let K=Kn.getAttribute("data-action-plugin"),de=Kn.getAttribute("data-action-name");if(K&&de){Fe(K),ge();try{Se().executeAction(K,de)}catch(pe){Qe("二级行动失败",pe)}}return}let Uo=C.closest(".lv-omni-empty-note-btn");if(Uo){L.stopPropagation();let K=Uo.getAttribute("data-search-kw")||"";ge(),We(K);return}let Vo=C.closest(".lv-omni-empty-task-btn");if(Vo){L.stopPropagation();let K=Vo.getAttribute("data-search-kw")||"";ge(),We("- [ ] "+K);return}let Yo=C.closest(".lv-pop-hit-item");if(Yo){L.stopPropagation();let K=parseInt(Yo.getAttribute("data-omni-idx")||"0",10),de=y[K];de&&de.onSelect();return}let Qo=C.closest(".lv-pop-strip-chip:not(.lv-pop-hist-chip), .lv-pop-today-card, .lv-pop-ticker-pill");if(Qo){L.stopPropagation();let K=Qo.getAttribute("data-recent-id"),de=i.find(pe=>pe.id===K);if(de){Fe(de.id),ge();try{de.onClick()}catch(pe){Qe("快捷启动失败",pe)}}return}let Wn=C.closest(".lv-pop-diary-btn");if(Wn){L.stopPropagation(),Wn.setAttribute("data-busy","true"),En().finally(()=>{try{Wn.removeAttribute("data-busy")}catch{}ge()});return}let Un=C.closest(".lv-pop-backup-btn");if(Un){L.stopPropagation(),Un.setAttribute("data-busy","true"),D.capsule({source:"罗盘",message:"💾 正在打包小驴全家桶联合备份…",duration:2200,archive:!1}),(async()=>{try{await _t.openExportDialog()}catch{D.card({source:"罗盘",level:"error",message:"无法打开联合备份确认界面",duration:5e3})}finally{try{Un.removeAttribute("data-busy")}catch{}ge()}})();return}if(C.closest(".lv-pop-restore-btn")){L.stopPropagation(),_t.openRestoreDialog();return}if(C.closest(".lv-pop-store-btn")){L.stopPropagation(),ge(),ze.openStoreDialog();return}if(C.closest(".lv-pop-dedup-btn")){L.stopPropagation(),ht();return}if(C.closest(".lv-pop-sponsor-btn")){L.stopPropagation(),ge(),On();return}if(C.closest(".lv-pop-join-qq-btn")){L.stopPropagation(),Fn();return}if(C.closest(".lv-pop-toggle-all-btn")){L.stopPropagation();let K=R?"docked":"pinned";for(let pe of i)Se().setPluginState(pe.id,K);Xe(),z({preserveScroll:!0,refreshItems:!0});let de=Math.max(0,(s?.length||0)-i.length);D.capsule({source:"罗盘",message:K==="pinned"?de>0?`📌 已将可见插件平铺至顶栏（${de} 个隐藏插件保持隐藏）`:"📌 已将全部插件平铺至顶栏":"🧭 已将插件收敛回小驴罗盘",duration:1800,archive:!1});return}let Go=C.closest(".lv-pop-pin-btn");if(Go){L.stopPropagation();let K=Go.getAttribute("data-pin-id");if(K){let pe=(Gn()[K]||"docked")==="pinned"?"docked":"pinned";Se().setPluginState(K,pe),Xe(),z({preserveScroll:!0,refreshItems:!0});let ot=i.find(rr=>rr.id===K);D.capsule({source:"罗盘",message:pe==="pinned"?`📌 已置顶「${ot?.name||K}」到顶栏`:`📥 已将「${ot?.name||K}」收敛至罗盘`,duration:1600,archive:!1})}return}if(C.closest(".lv-pop-close-btn")){L.stopPropagation(),ge();return}let Zo=C.closest(".lv-pop-tile");if(Zo){let K=Zo.getAttribute("data-idx");if(K!==null){let de=parseInt(K,10),pe=i[de];if(pe){Fe(pe.id),ge();try{pe.onClick()}catch(ot){Qe("启动失败",ot)}}}}});let d=null,A=-1,B=()=>{if(d!==null){try{Ce(d)}catch{}d=null}A=-1};a.addEventListener("mousemove",L=>{if(ae){B();return}let C=L.target;if(!C||typeof C.closest!="function")return;if(C.closest(".lv-pop-actions-drawer")){B();return}let Z=C.closest(".lv-pop-tile");if(Z){let Y=Z.getAttribute("data-idx");if(Y!==null){let h=parseInt(Y,10);if(h>=0&&h<i.length&&h!==S){if(A===h&&d!==null)return;B(),A=h;let p=typeof f<"u"&&typeof f.setTimeout=="function"?f.setTimeout.bind(f):we;d=Number(p(()=>{d=null,!ae&&a.isConnected&&h!==S&&(S=h,ve())},80))}else h===S&&B()}}else B()}),a.addEventListener("mouseleave",B),a.addEventListener("contextmenu",L=>{let Z=L.target?.closest?.(".lv-pop-tile");if(Z){L.preventDefault(),L.stopPropagation();let Y=Z.getAttribute("data-idx");Y!==null&&(S=parseInt(Y,10),ve(),ae=!0)}})}let U=Ke();U.desktopPopoverKeyDownHandler=d=>{if(!d||typeof d.key!="string"||d.isComposing||d.keyCode===229)return;if(d.key==="Escape"){let h=De?.top?.();if(d.defaultPrevented||h&&h.id!=="lv-desktop-launchpad-popover")return;try{d.preventDefault(),d.stopPropagation()}catch{}if(v&&typeof a.querySelector=="function"){let p=a.querySelector(".lv-pop-search-input");if(p&&p.value){p.value="",p.dispatchEvent(new Ae("input"));return}}if(I||$){I=!1,$=!1,z();return}ge();return}if(d.key==="Tab"){let h=Array.from(a.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')).filter(x=>x.offsetParent!==null||x===g.activeElement);if(h.length===0)return;try{d.preventDefault(),d.stopPropagation()}catch{}let p=h.indexOf(g.activeElement),k;p===-1?k=0:k=(p+(d.shiftKey?-1:1)+h.length)%h.length,h[k]?.focus();return}if(v){if(d.key==="ArrowDown"){try{d.preventDefault(),d.stopPropagation()}catch{}y.length>0&&(E=(E+1)%y.length,typeof a.querySelectorAll=="function"&&a.querySelectorAll(".lv-pop-hit-item").forEach((h,p)=>{let k=p===E;if(h.classList.toggle("focused",k),k)try{h.scrollIntoView?.({block:"nearest"})}catch{}}));return}if(d.key==="ArrowUp"){try{d.preventDefault(),d.stopPropagation()}catch{}y.length>0&&(E=(E-1+y.length)%y.length,typeof a.querySelectorAll=="function"&&a.querySelectorAll(".lv-pop-hit-item").forEach((h,p)=>{let k=p===E;if(h.classList.toggle("focused",k),k)try{h.scrollIntoView?.({block:"nearest"})}catch{}}));return}if(d.key==="Enter"){try{d.preventDefault(),d.stopPropagation()}catch{}let h=y[E];h&&h.onSelect();return}return}let A=typeof g<"u"?g.activeElement:null,B=A?.tagName?.toUpperCase(),L=!!(A&&(B==="INPUT"||B==="TEXTAREA"||B==="SELECT"||A.isContentEditable)),C=!!(A?.classList?.contains?.("lv-pop-search-input")&&A.value);if(!L&&d.key==="/"&&!I&&!$&&typeof a.querySelector=="function"){let h=a.querySelector(".lv-pop-search-input");if(h){try{d.preventDefault(),d.stopPropagation()}catch{}h.focus();return}}if(I||$)return;let Z=m==="list"?1:i.length>=3?3:2;if(d.key==="ArrowDown"){try{d.preventDefault(),d.stopPropagation()}catch{}ae=!1,S+Z<i.length?S+=Z:S+1<i.length&&(S+=1),ve();return}if(d.key==="ArrowUp"){try{d.preventDefault(),d.stopPropagation()}catch{}ae=!1,S-Z>=0?S-=Z:S-1>=0&&(S-=1),ve();return}if(d.key==="ArrowRight"&&!C){try{d.preventDefault(),d.stopPropagation()}catch{}ae=!1,i.length>0&&(S=(S+1)%i.length),ve();return}if(d.key==="ArrowLeft"&&!C){try{d.preventDefault(),d.stopPropagation()}catch{}ae=!1,i.length>0&&(S=(S-1+i.length)%i.length),ve();return}if((d.key==="Enter"||d.key===" "&&!L)&&!C){try{d.preventDefault(),d.stopPropagation()}catch{}let h=i[S];if(h){Fe(h.id),ge();try{h.onClick()}catch(p){Qe("键盘启动失败",p)}}return}if(!L&&(d.key==="p"||d.key==="P")){try{d.preventDefault(),d.stopPropagation()}catch{}let h=i[S];if(h){let k=(Gn()[h.id]||"docked")==="pinned"?"docked":"pinned";Se().setPluginState(h.id,k),Xe(),z({preserveScroll:!0,refreshItems:!0})}return}if(!L){if(d.key==="n"||d.key==="N"){try{d.preventDefault(),d.stopPropagation()}catch{}We();return}if(d.key==="l"||d.key==="L"){try{d.preventDefault(),d.stopPropagation()}catch{}Ht();return}if(d.key==="v"||d.key==="V"){try{d.preventDefault(),d.stopPropagation()}catch{}rn();return}if(d.key==="b"||d.key==="B"){try{d.preventDefault(),d.stopPropagation()}catch{}Ze();return}if(d.key==="t"||d.key==="T"){try{d.preventDefault(),d.stopPropagation()}catch{}nn();return}if(d.key==="k"||d.key==="K"){try{d.preventDefault(),d.stopPropagation()}catch{}on();return}if(d.key==="w"||d.key==="W"){try{d.preventDefault(),d.stopPropagation()}catch{}At();return}if(d.key==="r"||d.key==="R"){try{d.preventDefault(),d.stopPropagation()}catch{}Hn();return}if(d.key==="d"||d.key==="D"){try{d.preventDefault(),d.stopPropagation()}catch{}ht();return}}let Y=parseInt(d.key,10);if(!L&&!isNaN(Y)&&Y>=1&&Y<=i.length){try{d.preventDefault(),d.stopPropagation()}catch{}let h=i[Y-1];if(h){Fe(h.id),ge();try{h.onClick()}catch(p){Qe("键盘瞬发失败",p)}}return}},typeof f<"u"&&typeof f.addEventListener=="function"&&f.addEventListener("keydown",U.desktopPopoverKeyDownHandler,!0),U.desktopPopoverOutsideClickHandler=d=>{let A=d.target;!sn(a,A)&&r&&(sn(r,A)||ge())};try{De?.push?.({id:"lv-desktop-launchpad-popover",type:"menu",layer:"popover",dismiss:()=>{if(v&&typeof a.querySelector=="function"){let d=a.querySelector(".lv-pop-search-input");if(d&&d.value)return d.value="",d.dispatchEvent(new Ae("input")),"keep"}return I||$?(I=!1,$=!1,z(),"keep"):(ge(),!0)}})}catch{}if(U.desktopPopoverOutsideBindTimer!==null){try{typeof f<"u"?f.clearTimeout(U.desktopPopoverOutsideBindTimer):Ce(U.desktopPopoverOutsideBindTimer)}catch{}U.desktopPopoverOutsideBindTimer=null}let V=typeof f<"u"?f.setTimeout:we;if(U.desktopPopoverOutsideBindTimer=Number(V(()=>{U.desktopPopoverOutsideBindTimer=null,!(!U.desktopPopoverOutsideClickHandler||!ra())&&typeof f<"u"&&typeof f.addEventListener=="function"&&f.addEventListener("mousedown",U.desktopPopoverOutsideClickHandler,!0)},50)),U.desktopPopoverResizeHandler=b,typeof f<"u"&&typeof f.addEventListener=="function"&&f.addEventListener("resize",U.desktopPopoverResizeHandler),g.body&&typeof g.body.appendChild=="function"){g.body.appendChild(a);try{typeof f<"u"&&f.__LV_SYNC_NOTICE_AVOIDANCE__?.()}catch{}}}function Qa(n){if(typeof g>"u")return null;let t=g.createElement("div");t.className="lv-sheet-tile",t.setAttribute("role","button"),t.setAttribute("tabindex","0"),t.setAttribute("aria-label",n.fullName||n.name),t.setAttribute("aria-expanded","false");let e=io(n.svgIcon),o=n.color&&!n.color.startsWith("var(--lv-brand")?n.color:yn[n.id];if(o&&t.style&&typeof t.style.setProperty=="function")try{t.style.setProperty("--tile-brand",o)}catch{}if(e){let b=g.createElement("span");b.className="lv-sheet-tile-icon",o&&(b.style.color=o),b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true" style="stroke:currentColor!important;"><use xlink:href="${e}" href="${e}"></use></svg>`,t.appendChild(b)}else if(ho[n.id]){let b=g.createElement("span");b.className="lv-sheet-tile-icon",o&&(b.style.color=o),b.innerHTML=Gt(n.id,18),t.appendChild(b)}else{let b=g.createElement("span");b.className="lv-sheet-tile-dot",o&&(b.style.background=o),t.appendChild(b)}let l=g.createElement("span");l.className="lv-sheet-tile-name",l.textContent=n.fullName||n.name,t.appendChild(l);let r=g.createElement("span");if(r.className="lv-sheet-tile-desc",r.textContent=n.desc||"",t.appendChild(r),n.badge){let b=g.createElement("span");b.className="lv-sheet-tile-badge",n.badgeType==="success"?b.classList.add("lv-sheet-tile-badge--success"):(n.badgeType==="warn"||n.badgeType==="error")&&b.classList.add("lv-sheet-tile-badge--warn"),b.textContent=n.badge,t.appendChild(b)}let s=!1,i,a=()=>{i!==void 0&&(f.clearTimeout(i),i=void 0)},u=()=>{a(),i=f.setTimeout(()=>{s=!1,i=void 0},1500)};t.addEventListener("click",b=>{if(s){s=!1,a(),b.preventDefault(),b.stopPropagation();return}ce(8),Fe(n.id),ue(),jt();try{n.onClick()}catch(m){Qe("磁贴唤起失败",m)}}),t.addEventListener("keydown",b=>{let m=b;m.target===t&&(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),t.click())});let c=()=>{ce(14);let b=g.getElementById(Ye);if(!b)return;if(t.classList.contains("lv-sheet-tile--expanded")){t.classList.remove("lv-sheet-tile--expanded"),t.setAttribute("aria-expanded","false"),t.querySelectorAll(".lv-sheet-tile-actions").forEach(I=>I.remove());return}let m=Array.isArray(n.actions)?n.actions.filter(I=>typeof I=="string"&&I.trim()!==""):[];if(m.length===0)return;b.querySelectorAll(".lv-sheet-tile--expanded").forEach(I=>{I.classList.remove("lv-sheet-tile--expanded"),I.setAttribute("aria-expanded","false")}),t.classList.add("lv-sheet-tile--expanded"),t.setAttribute("aria-expanded","true"),b.querySelectorAll(".lv-sheet-tile-actions").forEach(I=>I.remove());let M=g.createElement("span");M.className="lv-sheet-tile-actions";for(let I of m){let $=g.createElement("button");$.type="button",$.className="lv-sheet-action-chip",$.textContent=I,$.addEventListener("click",_=>{_.stopPropagation(),ce(8),Fe(n.id),ue(),jt();try{Se().executeAction(n.id,I)}catch(S){Qe("行动直达失败",S)}}),M.appendChild($)}t.appendChild(M)};t.addEventListener("contextmenu",b=>{b.preventDefault(),b.stopPropagation(),c()});let w;return t.addEventListener("touchstart",()=>{s=!1,a(),w!==void 0&&f.clearTimeout(w),w=f.setTimeout(()=>{w=void 0,s=!0,c()},500)},{passive:!0}),t.addEventListener("touchend",()=>{w!==void 0&&(f.clearTimeout(w),w=void 0),s&&u()},{passive:!0}),t.addEventListener("touchmove",()=>{w!==void 0&&(f.clearTimeout(w),w=void 0)},{passive:!0}),t.addEventListener("touchcancel",()=>{w!==void 0&&(f.clearTimeout(w),w=void 0),s&&u()},{passive:!0}),t}function Po(){if(typeof g>"u")return;let n=()=>zo();try{n()}catch(t){console.error("[LvLaunchpad] 移动端弹射坞打开异常，尝试自愈重试:",t),ue(!0);try{n()}catch(e){console.error("[LvLaunchpad] 移动端弹射坞自愈重试仍失败:",e);try{D.capsule({source:"罗盘",message:"罗盘弹射坞打开异常，请查看控制台 [LvLaunchpad] 日志",duration:4e3,level:"error",archive:!1})}catch{}}}}function zo(){if(typeof g>"u")return;let n=g.getElementById(Ye);if(n)if(n.classList.contains("lv-sheet-closing")){try{n.remove()}catch{}let p=Ke();if(p.sheetCloseTimer!==void 0){try{f.clearTimeout(p.sheetCloseTimer)}catch{}p.sheetCloseTimer=void 0}}else return;Qt(),Ft(!0);let t=g.createElement("div");t.id=Ye,t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","小驴罗盘弹射坞"),t.setAttribute("data-prevent-swipe","true");let e=g.createElement("div");e.className="lv-sheet",e.setAttribute("data-prevent-swipe","true"),t.appendChild(e);let o=g.createElement("div");o.className="lv-sheet-handle",o.setAttribute("aria-hidden","true"),e.appendChild(o);let l=Se().getItems(),r=l.filter(p=>p.state!=="hidden");r.sort((p,k)=>(p.state==="pinned"?0:1)-(k.state==="pinned"?0:1));let s=g.createElement("div");s.className="lv-sheet-head";let i=g.createElement("span");i.className="lv-sheet-title",i.textContent="🧭 小驴罗盘",s.appendChild(i);let a=g.createElement("div");a.className="lv-sheet-head-actions";let u=g.createElement("button");u.type="button",u.className="lv-sheet-moon",u.setAttribute("aria-label","专注模式开关");let c=()=>{let p=rt(),k=cn();u.textContent=p?`🌙 ${new Q(k).toTimeString().slice(0,5)}`:"🌙 专注",u.setAttribute("aria-pressed",String(p)),u.title=p?"点击退出专注模式":"开启专注模式（全生态静音至今晚）"};c(),u.addEventListener("click",()=>{if(rt())pn(),ce(8),D.capsule({source:"罗盘",message:"已退出专注模式",duration:2e3,archive:!1});else{let p=new Q,k=new Q(p);k.setHours(23,0,0,0),k.getTime()<=p.getTime()&&k.setTime(p.getTime()+2*36e5),dn(k.getTime()),ce(10),D.capsule({source:"罗盘",message:`已开启专注模式至 ${k.toTimeString().slice(0,5)}，通知将静音留档`,duration:2600,archive:!1})}c(),Pe()}),a.appendChild(u);let w=g.createElement("button");w.type="button",w.className="lv-sheet-moon lv-sheet-inbox-btn";let b=D.getUnreadCount();w.textContent=`🔔${b>0?` ${b}`:""}`,w.setAttribute("aria-label","全生态通知中心"),w.title=`通知中心历史 (${b} 未读)`,a.appendChild(w);let m=g.createElement("button");m.type="button",m.className="lv-sheet-moon lv-sheet-pref-btn",m.textContent="⚙",m.setAttribute("aria-label","设置"),m.title="罗盘入口与工作台设置",a.appendChild(m);let M=g.createElement("button");M.type="button",M.className="lv-sheet-close",M.setAttribute("aria-label","关闭"),M.textContent="✕",M.addEventListener("click",()=>ue()),a.appendChild(M),s.appendChild(a),e.appendChild(s);let I=g.createElement("div");I.className="lv-sheet-inbox-panel",I.style.display="none";let $=()=>{I.innerHTML="";let p=D.getHistory(),k=D.getUnreadCount(),x=g.createElement("div");if(x.style.cssText="display:flex;align-items:center;justify-content:space-between;padding-bottom:4px;border-bottom:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));",x.innerHTML=`
          <span style="font-size:12px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">🔔 通知中心 (${k} 未读)</span>
          <div style="display:flex;gap:6px;">
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-diag" title="复制生态诊断报告" style="padding:4px 10px;font-size:11px;">🩺诊断</button>
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-mark" style="padding:4px 10px;font-size:11px;">全读</button>
            <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-clear" style="padding:4px 10px;font-size:11px;">清空</button>
          </div>
        `,x.querySelector(".lv-mobile-inbox-diag")?.addEventListener("click",()=>{let T=x.querySelector(".lv-mobile-inbox-diag");T&&(T.textContent="…收集"),(async()=>{let N="";try{N=await Ot.buildDiagnosticReport()}catch(re){let X=re instanceof Error?re.message.slice(0,40):"生成失败";T&&T.isConnected&&(T.textContent=`✗${X}`),D.capsule({source:"通知中心",message:`🩺 报告生成失败：${X}（可截图发 QQ 群 ${Oe}）`,duration:3e3,level:"error",archive:!1}),we(()=>{try{T&&T.isConnected&&(T.textContent="🩺诊断")}catch{}},2200);return}let O=await ft(N);T&&T.isConnected&&(T.textContent=O?"✓已复制":"✗ 复制失败"),O||Et("🩺 诊断报告（请长按全选复制）",N),D.capsule({source:"通知中心",message:O?`🩺 诊断报告已复制，请发 QQ 群 ${Oe} 或邮箱 ${Bt}`:`🩺 复制失败，已打开手动复制框（可发 QQ 群 ${Oe}）`,duration:3e3,level:O?"info":"warn",archive:!1}),we(()=>{try{T&&T.isConnected&&(T.textContent="🩺诊断")}catch{}},2200)})()}),x.querySelector(".lv-mobile-inbox-mark")?.addEventListener("click",()=>{D.markAllRead(),w.textContent="🔔",$()}),x.querySelector(".lv-mobile-inbox-clear")?.addEventListener("click",()=>{D.clearHistory(),w.textContent="🔔",$()}),I.appendChild(x),p.length===0){let T=g.createElement("div");T.style.cssText="text-align:center;padding:14px;color:var(--lv-lp-text-sub,#64748b);font-size:11.5px;",T.textContent="🌱 今日通知中心暂无消息",I.appendChild(T)}else p.slice(0,20).forEach(T=>{let N=g.createElement("div");N.style.cssText=`display:flex;flex-direction:column;gap:2px;padding:6px 8px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11px;${T.read?"":"border-left:3px solid var(--lv-lp-accent,#2563eb);cursor:pointer;"}`;let O=(T.repeatCount||1)>1?`<span style="font-size:10px;font-weight:700;padding:0 5px;border-radius:999px;background:rgba(245,158,11,0.16);color:#f59e0b;font-variant-numeric:tabular-nums;">×${T.repeatCount}</span>`:"",re=T.title?`<strong style="color:var(--lv-lp-text,#0f172a);">${H(T.title)}</strong>`:"";if(N.innerHTML=`
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <div style="display:flex;align-items:center;gap:4px;min-width:0;flex-wrap:wrap;">
                      <span style="font-weight:600;color:var(--lv-lp-accent,#2563eb);">${H(T.source||"小驴")}</span>
                      ${re}
                      ${O}
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                      <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-copy" style="min-height:36px;padding:6px 12px;font-size:11.5px;">复制</button>
                      <span style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);font-variant-numeric:tabular-nums;">${wo(T.createdAt||Q.now())}</span>
                    </div>
                  </div>
                  <div style="color:var(--lv-lp-text,#0f172a);word-break:break-word;">${H(T.message)}</div>
                `,N.querySelector(".lv-mobile-inbox-copy")?.addEventListener("click",X=>{X.stopPropagation();let ie=X.currentTarget,j=`${T.source?`[${T.source}] `:""}${T.title?`${T.title}: `:""}${T.message||""}`.trim();ft(j).then(be=>{be?ie.textContent="已复制":(ie.textContent="复制失败",Et("📋 复制通知内容",j)),we(()=>{try{ie.textContent="复制"}catch{}},1200)})}),T.read||N.addEventListener("click",X=>{if(X.target?.closest?.("button"))return;D.markRead(T.id);let j=D.getUnreadCount();w.textContent=`🔔${j>0?` ${j}`:""}`,$()}),T.action&&T.action.label){let X=g.createElement("button");X.type="button",X.className="lv-sheet-action-chip",X.style.cssText="margin-top:4px;align-self:flex-start;padding:4px 10px;font-size:11px;color:var(--lv-lp-accent);",X.textContent=T.action.label,X.addEventListener("click",()=>{D.markRead(T.id),ue();try{T.action?.onClick?.()}catch{}}),N.appendChild(X)}I.appendChild(N)})};w.addEventListener("click",()=>{ce(8);let p=I.style.display!=="none";I.style.display=p?"none":"flex",w.setAttribute("aria-pressed",String(!p)),p||(_.style.display="none",m.setAttribute("aria-pressed","false"),$())}),e.appendChild(I);let _=g.createElement("div");_.className="lv-sheet-inbox-panel",_.style.display="none";let S=()=>{let p=ut(),k=je();_.innerHTML=`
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
              <input type="text" class="lv-mobile-pref-cats b3-text-field" value="${H(k.lifeLogCategories.join(", "))}" style="width:min(185px,58%);min-width:0;min-height:44px;font-size:12px;padding:4px 8px;border-radius:8px;box-sizing:border-box;text-overflow:ellipsis;" />
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;">
              <span style="flex-shrink:0;">日记笔记本</span>
              <select class="lv-mobile-pref-nb-select" style="width:min(185px,58%);min-width:0;min-height:44px;padding:4px 8px;border-radius:8px;border:1px solid var(--lv-lp-border-strong);background:var(--lv-lp-card-bg);color:var(--lv-lp-text);font-size:12px;box-sizing:border-box;text-overflow:ellipsis;">
                <option value="">✨ 自动识别默认日记本</option>
                ${k.lifeLogNotebookId?`<option value="${H(k.lifeLogNotebookId)}" selected>已选: ${H(k.lifeLogNotebookId)}</option>`:""}
              </select>
            </div>
            <button type="button" class="lv-sheet-action-chip lv-mobile-open-full-cfg-btn" style="margin-top:6px;width:100%;min-height:44px;padding:6px 10px;font-size:11.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);border-radius:6px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:4px;">⚙️ 打开全功能分类设置中心 ➔</button>
          </div>
        `,_.querySelector(".lv-mobile-open-full-cfg-btn")?.addEventListener("click",()=>{ue(),Rn("workspace")});let x=(N="✓ 已保存")=>{let O=_.querySelector(".lv-mobile-pref-saved");O&&(O.textContent=N,O.style.color="#10b981",f.setTimeout(()=>{O.isConnected&&(O.textContent="双击悬浮球极速闪记",O.style.color="var(--lv-lp-text-sub,#64748b)")},1500))},T=_.querySelector(".lv-mobile-pref-nb-select");T&&Pt().then(N=>{if(!T.isConnected||!N.length)return;let O=k.lifeLogNotebookId||"";T.innerHTML='<option value="">✨ 自动识别默认日记本</option>'+N.map(re=>`<option value="${H(re.id)}" ${re.id===O?"selected":""}>📔 ${H(re.name)}</option>`).join("")}).catch(()=>{}),_.querySelector(".lv-mobile-pref-mode")?.addEventListener("change",N=>{let O=N.target.value;un(O),x("✓ 入口已切换")}),_.querySelector(".lv-mobile-pref-cats")?.addEventListener("change",N=>{let O=N.target.value.split(/[,，]/).map(re=>re.trim()).filter(Boolean);O.length>0&&(qe({lifeLogCategories:O}),x("✓ 分类已保存"))}),T?.addEventListener("change",N=>{let O=N.target.value.trim();qe({lifeLogNotebookId:O||void 0,diaryNotebookId:O||void 0,quickNoteNotebookId:O||void 0}),x("✓ 日记本已保存")})};m.addEventListener("click",()=>{ce(8);let p=_.style.display!=="none";_.style.display=p?"none":"flex",m.setAttribute("aria-pressed",String(!p)),p||(I.style.display="none",w.setAttribute("aria-pressed","false"),S())}),e.appendChild(_);let v=[];r.forEach(p=>{if(typeof p.badgeProvider=="function")try{let k=p.badgeProvider();k instanceof Promise?v.push({item:p,promise:k}):k&&typeof k=="string"?p.badge=k:p.badge=void 0}catch{}});let y=Me(),E=!!y?.getItem(Je)?.trim(),P=!!y?.getItem(et)?.trim(),J=E?'<span style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;"></span>':"",ae=P?'<span style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block;margin-left:2px;"></span>':"",te=g.createElement("div");te.className="lv-sheet-quick-grid",te.innerHTML=`
      <button type="button" class="lv-sheet-quick-card" data-action="quick-note" aria-label="一键记事">
        <span class="lv-sheet-quick-icon">⚡</span>
        <span class="lv-sheet-quick-text">一键记事${J}</span>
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
    `,te.addEventListener("click",p=>{let x=p.target?.closest(".lv-sheet-quick-card");if(!x)return;let T=x.getAttribute("data-action");ce(10),T==="quick-note"?(ue(),We()):T==="paste-clip"?(x.setAttribute("data-busy","true"),rn().finally(()=>{try{x.removeAttribute("data-busy")}catch{}ue()})):T==="lifelog"?(ue(),Ht()):T==="random-walk"?(x.setAttribute("data-busy","true"),At().finally(()=>{try{x.removeAttribute("data-busy")}catch{}ue()})):T==="diary-bottom"?(x.setAttribute("data-busy","true"),Ze().finally(()=>{try{x.removeAttribute("data-busy")}catch{}})):T==="task-mgr"?nn():T==="new-task"?(x.setAttribute("data-busy","true"),on().finally(()=>{try{x.removeAttribute("data-busy")}catch{}ue()})):T==="daily-review"&&(x.setAttribute("data-busy","true"),En().finally(()=>{try{x.removeAttribute("data-busy")}catch{}ue()}))}),e.appendChild(te);let G=g.createElement("div");G.className="lv-sheet-search-wrap";let R=g.createElement("input");R.type="text",R.className="lv-sheet-search b3-text-field",R.placeholder="🔍 搜索全家桶 (习惯 / 切片 / 资产 / 闪卡)…",R.setAttribute("aria-label","全生态穿透搜索");let oe=g.createElement("button");oe.type="button",oe.className="lv-sheet-search-clear",oe.setAttribute("aria-label","清空搜索"),oe.textContent="✕",oe.addEventListener("click",()=>{ce(6),R.value="",R.dispatchEvent(new Ae("input")),R.focus({preventScroll:!0})}),G.appendChild(R),G.appendChild(oe),e.appendChild(G);let F=g.createElement("div");F.className="lv-sheet-results",e.appendChild(F);let ne=g.createElement("div");ne.className="lv-sheet-histrow",ne.style.display="none";let W=()=>{ne.textContent="";let p=fn();if(!p.length||g.activeElement!==R){ne.style.display="none";return}ne.style.display="flex";let k=g.createElement("span");k.className="lv-sheet-histrow-label",k.textContent="最近搜索",ne.appendChild(k);for(let x of p.slice(0,5)){let T=g.createElement("button");T.type="button",T.className="lv-sheet-histrow-chip",T.textContent=x,T.addEventListener("click",()=>{ce(6),R.value=x,R.dispatchEvent(new Ae("input")),R.focus({preventScroll:!0})}),ne.appendChild(T)}};R.addEventListener("focus",()=>{R.value.trim()||W()}),R.addEventListener("blur",()=>{f.setTimeout(()=>{g.activeElement!==R&&!R.value.trim()&&(ne.style.display="none")},180)}),e.appendChild(ne);let ee=g.createElement("div");ee.className="lv-sheet-today-ticker";let le=0,ve=!1;ee.addEventListener("pointerdown",()=>{le+=1});let he=()=>{le>0&&(le-=1),le===0&&ve&&g.getElementById(Ye)&&(ve=!1,me())};ee.addEventListener("pointerup",he),ee.addEventListener("pointercancel",he);let me=()=>{if(le>0){ve=!0;return}ve=!1,ee.textContent="",Yt(r).metrics.forEach(x=>{let T=x.status==="done",N=g.createElement("button");N.type="button",N.className=`lv-sheet-ticker-pill ${x.status}`,N.setAttribute("aria-label",`${x.name}：${x.label}`);let O=Ge(x.pluginId,x.color),re=T?"✓":x.count>0?String(x.count):x.status==="empty"?"–":"0";N.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${O};"></span><span>${H(x.shortName)}</span><span class="lv-sheet-ticker-val">${re}</span>`,N.addEventListener("click",()=>{ce(8);let X=r.find(ie=>ie.id===x.pluginId);if(X){Fe(X.id),ue();try{X.onClick()}catch(ie){Qe("今日直达失败",ie)}}}),ee.appendChild(N)});let k=new Set(["siyuan-checkin","siyuan-lv-cards","siyuan-home","siyuan-glean"]);for(let x of r){if(k.has(x.id))continue;let T=/(\d+)/.exec(x.badge??"");if(T&&Number(T[1])>0){let N=g.createElement("button");N.type="button",N.className="lv-sheet-ticker-pill pending",N.setAttribute("aria-label",`今日待办直达 ${x.fullName||x.name}`);let O=Ge(x.id,x.color);N.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${O};"></span><span>${H(x.name)}</span><span class="lv-sheet-ticker-val">${H(T[1]||"")}</span>`,N.addEventListener("click",()=>{ce(8),Fe(x.id),ue();try{x.onClick()}catch(re){Qe("今日直达失败",re)}}),ee.appendChild(N)}}};me(),e.appendChild(ee),v.forEach(({item:p,promise:k})=>{k.then(x=>{x&&typeof x=="string"?(p.badge=x,g.getElementById(Ye)&&(me(),Pe())):!x&&p.badge&&(p.badge=void 0,g.getElementById(Ye)&&(me(),Pe()))}).catch(()=>{})});let z=g.createElement("div");z.className="lv-sheet-eco-row";let U=[{label:"⚡ 打开雷切切片库",action:()=>{if(!Se().executeAction("siyuan-speed-switch","打开切片库")){let k=f.siyuanSpeedSwitch;k&&typeof k.showSwitcher=="function"&&k.showSwitcher(!0)}}},{label:"💾 全家桶联合备份",action:async()=>{await _t.openExportDialog()}},{label:"♻️ 从备份恢复",action:async()=>{await _t.openRestoreDialog()}},{label:"🧹 冲突排查与对账",action:async()=>{ht()}}];for(let p of U){let k=g.createElement("button");k.type="button",k.className="lv-sheet-eco-chip",k.textContent=p.label,k.title=p.label,k.addEventListener("click",x=>{ce(8);try{p.action(x)}catch(T){console.warn("[LvLaunchpad] eco action failed",T)}ue()}),z.appendChild(k)}let V=0,d;R.addEventListener("input",()=>{let p=++V,k=R.value.trim();if(d!==void 0){try{f.clearTimeout(d)}catch{}d=void 0}if(oe.classList.toggle("visible",!!k),F.textContent="",!k){W();return}ne.style.display="none";let x=g.createElement("div");x.className="lv-sheet-result-count",x.textContent="🔍 正在流式检索全生态…",F.appendChild(x),d=f.setTimeout(()=>{d=void 0,!(p!==V||!g.getElementById(Ye))&&yo.searchStream(k,(T,N)=>{if(p!==V||!g.getElementById(Ye))return;if(F.textContent="",/^(查重|对账|冲突|排重|dup|dedup)/i.test(k.trim())){let j=g.createElement("button");j.type="button",j.className="lv-sheet-result",j.style.border="1px solid var(--lv-lp-accent, #2563eb)",j.style.background="var(--lv-lp-accent-soft, rgba(37,99,235,0.08))",j.innerHTML=`
                        <span class="lv-sheet-result-badge" style="background:rgba(239,68,68,0.12);color:#ef4444;">🧹 治理</span>
                        <span class="lv-sheet-result-body">
                            <span class="lv-sheet-result-title" style="color:var(--lv-lp-accent,#2563eb);font-weight:700;">全思源文档查重与对账治理</span>
                            <span class="lv-sheet-result-snippet">同名文档 · 段落去重 · 同步冲突与日记排重</span>
                        </span>
                    `,j.onclick=()=>{ue(),ht()},F.appendChild(j)}if(T.length>0){let j=g.createElement("div");j.className="lv-sheet-result-count";let be=N.done?"":` · ${N.pending} 项检索中`;j.textContent=(T.length>12?`共 ${T.length} 条穿透结果 · 显示前 12 条`:`${T.length} 条穿透结果`)+be,F.appendChild(j)}let re=T.slice(0,12),X=new Map;for(let j of re){let be=j.source||j.badge||"小驴",Le=X.get(be);Le?Le.push(j):X.set(be,[j])}let ie={打卡:"🏃",管家:"🏠",拾遗:"🔖",雷切:"✂️",闪卡:"🎴",考试:"📝",人脉:"👥",常用:"🔤"};for(let[j,be]of X){let Le=ie[j]||"🔹",Re=g.createElement("div");Re.className="lv-sheet-result-group",Re.textContent=`${Le} ${j} · ${be.length} 条`,F.appendChild(Re);for(let Te of be){let ye=g.createElement("button");ye.type="button",ye.className="lv-sheet-result";let Ee=g.createElement("span");Ee.className="lv-sheet-result-badge",Ee.textContent=`${Le} ${j}`,ye.appendChild(Ee);let se=g.createElement("span");se.className="lv-sheet-result-body";let He=g.createElement("span");if(He.className="lv-sheet-result-title",He.textContent=Te.title,se.appendChild(He),Te.snippet){let xe=g.createElement("span");xe.className="lv-sheet-result-snippet",xe.textContent=Te.snippet,se.appendChild(xe)}ye.appendChild(se),ye.addEventListener("click",()=>{vn(k),ue(),jt(),To(Te)}),F.appendChild(ye)}}if(!T.length){let j=g.createElement("div");j.className=N.done?"lv-sheet-empty":"lv-sheet-result-count",N.done?(j.innerHTML=`
                            <div style="margin-bottom:8px;">未找到与 “<strong>${H(k)}</strong>” 相关的条目</div>
                            <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
                                <button type="button" class="lv-sheet-action-chip lv-mobile-empty-note" style="padding:4px 10px;font-size:11px;">⚡ 一键记事</button>
                                <button type="button" class="lv-sheet-action-chip lv-mobile-empty-task" style="padding:4px 10px;font-size:11px;">✅ 新建待办</button>
                            </div>
                        `,j.querySelector(".lv-mobile-empty-note")?.addEventListener("click",()=>{ue(),We(k)}),j.querySelector(".lv-mobile-empty-task")?.addEventListener("click",()=>{ue(),We("- [ ] "+k)})):j.textContent=`🔍 正在流式检索全生态 (${N.pending} 项进行中)…`,F.appendChild(j)}}).catch(()=>{})},85)});let A=gn().map(p=>r.find(k=>k.id===p)).filter(p=>!!p);if(A.length>0){let p=g.createElement("div");p.className="lv-sheet-recent";let k=g.createElement("span");k.className="lv-sheet-recent-label",k.textContent="最近使用",p.appendChild(k);for(let x of A.slice(0,4)){let T=g.createElement("button");T.type="button",T.className="lv-sheet-recent-chip",T.setAttribute("data-recent-id",x.id),T.style.display="inline-flex",T.style.alignItems="center",T.style.gap="5px";let N=Ge(x.id,x.color);T.innerHTML=`<span class="lv-sheet-ticker-dot" style="background:${N};"></span><span>${H(x.name||x.fullName||x.id)}</span>`,T.addEventListener("click",()=>{ce(8),Fe(x.id),ue(),jt();try{x.onClick()}catch(O){Qe("最近使用唤起失败",O)}}),p.appendChild(T)}e.appendChild(p)}let B=g.createElement("div");B.className=r.length>0&&r.length<=2?"lv-sheet-grid lv-sheet-grid--sparse":"lv-sheet-grid";for(let p of r){let k=Qa(p);k&&B.appendChild(k)}if(!r.length){let p=g.createElement("div");if(p.className="lv-sheet-empty",l.length>0){let k=g.createElement("div");k.textContent=`已隐藏全部 ${l.length} 个已入驻插件`,p.appendChild(k);let x=g.createElement("button");x.type="button",x.className="lv-sheet-restore-hidden-btn",x.textContent="恢复显示全部隐藏插件",x.style.cssText="margin-top:8px;min-height:44px;padding:8px 16px;border-radius:999px;border:none;background:var(--b3-theme-primary,#2563eb);color:#fff;font-size:12.5px;font-weight:600;cursor:pointer;",x.addEventListener("click",()=>{Zn(),ue(!0),Po()}),p.appendChild(x)}else p.textContent="尚未有插件入驻罗盘";B.appendChild(p)}if(r.length>0){let p=g.createElement("div");p.className="lv-sheet-subtitle",p.textContent=`${r.length} 个插件入驻 · 长按磁贴展开快捷行动`,e.appendChild(p)}e.appendChild(B),e.appendChild(z),t.addEventListener("keydown",p=>{let k=p,x=k.target;if(x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA"||x.isContentEditable===!0))return;let T=Number(k.key);if(!Number.isInteger(T)||T<1||T>9)return;let O=B.querySelectorAll(".lv-sheet-tile")[T-1];O&&(k.preventDefault(),O.click())});let L=g.createElement("div");L.className="lv-sheet-hint",L.textContent="点击磁贴直达 · 长按展开行动 · 下滑 / 返回键 / 点空白关闭",e.appendChild(L);let C=g.createElement("div");C.className="lv-sheet-community-bar",C.style.cssText="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:8px 16px 12px;margin-top:6px;border-top:1px dashed var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));font-size:11px;color:var(--b3-theme-on-surface);opacity:0.85;",C.innerHTML=`
        <div style="display:flex;align-items:center;gap:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span>💬 反馈群：<strong style="font-family:monospace;">${Oe}</strong></span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" class="lv-sheet-store-btn" style="min-height:44px;background:rgba(99, 102, 241, 0.15);color:var(--lv-lp-store-color,#4f46e5);border:1px solid rgba(99, 102, 241, 0.35);border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:600;cursor:pointer;">📦 块助手</button>
            <button type="button" class="lv-sheet-sponsor-btn" style="min-height:44px;background:rgba(234, 179, 8, 0.15);color:var(--lv-lp-sponsor-color,#b45309);border:1px solid rgba(234, 179, 8, 0.35);border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:600;cursor:pointer;">⚡ 投喂 Token</button>
            <button type="button" class="lv-sheet-join-qq-btn" style="min-height:44px;background:var(--b3-theme-primary);color:#fff;border:none;border-radius:999px;padding:6px 14px;font-size:11.5px;font-weight:600;cursor:pointer;">🚀 加群</button>
        </div>
    `,C.querySelector(".lv-sheet-store-btn")?.addEventListener("click",p=>{p.stopPropagation(),ue(),ze.openStoreDialog()}),C.querySelector(".lv-sheet-sponsor-btn")?.addEventListener("click",p=>{p.stopPropagation(),On()}),C.querySelector(".lv-sheet-join-qq-btn")?.addEventListener("click",p=>{p.stopPropagation(),Fn()}),e.appendChild(C),wt(t,p=>{let k=Q.now(),x=p.clientX||0,T=p.clientY||0;if(k-q.getLastMobileTopbarTap().ts<360&&Math.hypot(x-q.getLastMobileTopbarTap().x,T-q.getLastMobileTopbarTap().y)<36){q.setLastMobileTopbarTap({ts:0,x:0,y:0}),ce(14),ue(!0),Ht();return}ue()});let Z=0,Y=!1,h=()=>{if(Y){Y=!1;try{e.classList.remove("lv-sheet-dragging"),e.style.transform="",e.style.animation=""}catch{}}};e.addEventListener("touchstart",p=>{Z=p.touches[0]?.clientY??0},{passive:!0}),e.addEventListener("touchmove",p=>{let x=(p.touches[0]?.clientY??0)-Z;if(!Y)if(x>24&&e.scrollTop<=2){Y=!0,e.classList.add("lv-sheet-dragging");try{e.style.animation="none"}catch{}}else return;let T=Math.max(0,x)*.5;try{e.style.transform=`translateY(${T.toFixed(1)}px)`}catch{}},{passive:!0}),e.addEventListener("touchend",p=>{let k=(p.changedTouches[0]?.clientY??0)-Z,x=Y;h(),k>60?ue():x&&ce(6)},{passive:!0}),e.addEventListener("touchcancel",h,{passive:!0});try{De.push({id:"lv-launchpad-mobile-sheet",type:"drawer",layer:"sheet",dismiss:()=>(ue(),!0)})}catch{}try{let p=typeof f<"u"&&f.siyuan?.zIndex;t.style.zIndex=String(typeof p=="number"?Math.max(1080,p+30):1080)}catch{}if(g.body.appendChild(t),ao(),typeof f<"u"&&f.visualViewport){let p=()=>{let k=f.visualViewport;if(!k||!t.isConnected)return;let x=Math.max(0,f.innerHeight-(k.offsetTop+k.height));x>100?(t.style.top="auto",t.style.bottom=`${x}px`,t.style.height=`${k.height}px`):(t.style.top="",t.style.bottom="",t.style.height="")};f.visualViewport.addEventListener("resize",p),f.visualViewport.addEventListener("scroll",p,{passive:!0}),Ke().sheetViewportCleanup=()=>{f.visualViewport?.removeEventListener("resize",p),f.visualViewport?.removeEventListener("scroll",p),Ke().sheetViewportCleanup=void 0}}if(t.addEventListener("keydown",p=>{let k=p;if(k.key!=="Tab")return;let x=Array.from(t.querySelectorAll("button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])")).filter(O=>!O.hasAttribute("disabled")&&O.offsetParent!==null);if(x.length===0)return;let T=x[0],N=x[x.length-1];!T||!N||(k.shiftKey&&g.activeElement===T?(k.preventDefault(),N.focus({preventScroll:!0})):!k.shiftKey&&g.activeElement===N&&(k.preventDefault(),T.focus({preventScroll:!0})))}),!Ne())try{R.focus({preventScroll:!0})}catch{}ua(),ce(8)}function _o(n){try{let t=f,e=[t?.siyuan?.ws?.app?.plugins,t?.siyuan?.plugins,t?.app?.plugins];for(let o of e)if(Array.isArray(o)){let l=o.find(r=>r?.name===n);if(l)return l}}catch{}return null}function Bo(){if(!(typeof g>"u")){try{let n=g.querySelector("#barSetting");if(n){n.click(),f.setTimeout(()=>{try{let t=g.querySelector('.config__tab-item[data-name="bazaar"], .config__tabs .config__tab-item[data-name="bazaar"]');t&&t.click()}catch{}},260);return}}catch{}if(Ne()){try{let n=g.querySelector("#toolbarSetting, #menuAbout, [data-type='settings']");if(n){n.click();return}}catch{}D.capsule({source:"罗盘",message:"请在思源右上角「⋮ → 设置 → 集市」中启用插件",duration:3e3,archive:!1});return}try{let n=g.createElement("a");n.href="siyuan://settings/bazaar",n.style.display="none",g.body.appendChild(n),n.click(),n.remove()}catch{}}}let Mt=-1;function nn(){ge(),ue();let n=[()=>typeof globalThis.__taskHorizonOpenManagerFromTopbarEntry=="function"?globalThis.__taskHorizonOpenManagerFromTopbarEntry()!==!1:!1,()=>{let e=globalThis.__taskHorizonPluginInstance||_o("siyuan-plugin-task-horizon");if(e&&typeof e.openTaskManager=="function")return e.openTaskManager()!==!1;let o=Array.isArray(e?.commands)?e.commands.find(l=>l?.langKey==="openTaskHorizon"):null;return o&&typeof o.callback=="function"?(o.callback(),!0):!1},()=>{let e=g.querySelector('[data-task-horizon-window-topbar="1"], [aria-label*="任务管理器"], [title*="任务管理器"], [id*="siyuan-plugin-task-horizon_task-manager"]');return e?(e.click(),!0):!1},()=>{let e=f.TaskHorizon||f.taskHorizon||f.siyuanTaskHorizon;if(e&&typeof e.openView=="function"){let o=e.openView("calendar");return o&&typeof o.catch=="function"&&o.catch(()=>{}),!0}return!1}],t=Mt>=0&&Mt<n.length?[Mt,...n.map((e,o)=>o).filter(e=>e!==Mt)]:n.map((e,o)=>o);for(let e of t){let o=n[e];if(o)try{if(o()){Mt=e;return}}catch{}}try{if(Se().executeAction("siyuan-checkin","查看今日待办")){D.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开今日待办",duration:2200,archive:!1});return}if(Se().executeAction("siyuan-home","打开管家面板")){D.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开小驴管家",duration:2200,archive:!1});return}}catch{}D.capsule({source:"罗盘",message:"请在集市启用「任务管理器 (Task Horizon)」插件",duration:3200,archive:!1,action:{label:"打开集市",onClick:Bo}})}let Cn=!1,Ct=-1;async function on(){if(Cn)return;Cn=!0,ge(),ue();let n=[async()=>{let t=globalThis;return typeof t.tmQuickAddOpen=="function"?(await t.tmQuickAddOpen(),!0):typeof t.tmAdd=="function"?(await t.tmAdd(),!0):!1},async()=>{let t=globalThis.__taskHorizonPluginInstance||_o("siyuan-plugin-task-horizon");if(t&&typeof t.openQuickAddTaskWindow=="function")return await t.openQuickAddTaskWindow()!==!1;let e=Array.isArray(t?.commands)?t.commands.find(o=>o?.langKey==="openQuickAddTaskWindow"):null;return e&&typeof e.callback=="function"?(await e.callback(),!0):!1},async()=>{let t=g.querySelector(".tm-topbar-add-btn, .tm-quick-add-btn, [data-action='quick-add'], [onclick*='tmAdd'], [onclick*='tmQuickAddOpen'], [data-tm-floating-tooltip-label='新建任务'], [aria-label*='新建任务'], [title*='新建任务']");return t?(t.click(),!0):!1}];try{let t=Ct>=0&&Ct<n.length?[Ct,...n.map((e,o)=>o).filter(e=>e!==Ct)]:n.map((e,o)=>o);for(let e of t){let o=n[e];if(o)try{if(await o()){Ct=e;return}}catch{}}try{if(Se().executeAction("siyuan-checkin","快速记事")){D.capsule({source:"罗盘",message:"未检测到任务管理器，已为您打开快速记事",duration:2200,archive:!1});return}}catch{}D.capsule({source:"罗盘",message:"未检测到任务管理器",duration:3200,archive:!1,action:{label:"记一条待办",onClick:()=>We("- [ ] ")}})}finally{Cn=!1}}let An=!1;async function Hn(){if(!An){An=!0,ge(!0),ue(),D.capsule({source:"罗盘",message:"🔄 正在重载思源界面…",duration:1500,archive:!1}),await new Promise(n=>we(n,60));try{let n=await fe("/api/ui/reloadUI",{});if(n&&n.code===0)return;D.capsule({source:"罗盘",message:"内核重载接口异常，已降级为浏览器刷新",duration:2e3,level:"warn",archive:!1})}catch{}finally{An=!1}try{typeof f<"u"&&f.location&&typeof f.location.reload=="function"&&f.location.reload()}catch{}}}let an=[],Dn=!1;async function At(){if(Dn)return;Dn=!0,ge(),ue();let n=xt()?.id||"",t=new Set(an);n&&t.add(n);let e=l=>{let r=l.filter(m=>m&&m.id);if(!r.length)return null;let s=r.filter(m=>!t.has(String(m.id))),i=s.length>0?s:r,a=i[Math.floor(Math.random()*i.length)]||i[0],u=a.content||a.hpath||"未命名笔记",c=String(u).split("/").pop()||"笔记",w=String(a.hpath||"").split("/").filter(Boolean),b=w.length>1?w.slice(0,-1).join("/"):void 0;return{id:String(a.id),title:c,folder:b}},o=async(l,r,s="漫步",i,a="")=>{if(!await Ue(l))return!1;an.push(l),an.length>12&&an.shift();let c=i?` · ${i.slice(0,18)}`:"";D.capsule({source:s,message:`🎲 ${a}《${r.slice(0,18)}》${c}`,duration:3800,archive:!1,action:{label:"换一篇",onClick:()=>{At()}}});try{pt().record({category:"note",source:"罗盘",title:`漫步至《${r.slice(0,20)}》`,linkBlockId:l})}catch{}return!0};try{try{let m=await fe("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' AND length(trim(content)) > 0 AND updated > strftime('%Y%m%d%H%M%S','now','-90 days') AND hpath NOT LIKE '%/templates%' AND hpath NOT LIKE '%/模板%' ORDER BY random() LIMIT 12"}),M=Array.isArray(m?.data)?e(m.data):null;if(M&&await o(M.id,M.title,"漫步",M.folder,"近期 · "))return}catch{}let r=await fe("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' AND length(trim(content)) > 0 AND hpath NOT LIKE '%/templates%' AND hpath NOT LIKE '%/模板%' ORDER BY random() LIMIT 12"}),s=Array.isArray(r?.data)?e(r.data):null;if(s&&await o(s.id,s.title,"漫步",s.folder))return;let a=await fe("/api/query/sql",{stmt:"SELECT id, content, hpath FROM blocks WHERE type = 'd' ORDER BY random() LIMIT 12"}),u=Array.isArray(a?.data)?e(a.data):null;if(u&&await o(u.id,u.title,"漫步",u.folder))return;let c=typeof f<"u"?f.siyuanContacts:null;if(c&&typeof c.searchPeople=="function")try{let b=await c.searchPeople("");if(Array.isArray(b)&&b.length>0){let m=b.filter($=>$?.docId),M=m.filter($=>!t.has(String($.docId))),I=M.length>0?M:m;if(I.length>0){let $=I[Math.floor(Math.random()*I.length)],_=$.name?`人脉·${$.name}`:"人脉档案";if(await o(String($.docId),_,"人脉漫步"))return}}}catch{}let w=await fe("/api/filetree/searchDocs",{k:""});if(Array.isArray(w?.data)&&w.data.length>0){let b=w.data.filter(M=>M?.path&&!/\/(templates|模板)\//i.test(String(M.hPath||M.path))).map(M=>({id:String(M.path).replace(/^.*\//,"").replace(/\.sy$/i,""),content:String(M.hPath||M.path).split("/").pop()||"笔记",hpath:M.hPath})),m=e(b);if(m&&await o(m.id,m.title,"漫步",m.folder))return}D.capsule({source:"漫步",message:"当前知识库与人脉库暂无可漫游的文档",duration:2400,level:"warn",archive:!1})}catch(l){console.warn("[LvLaunchpad] 随机漫步查询失败:",l),D.capsule({source:"漫步",message:"随机漫步查询异常，请稍后重试",duration:2400,level:"warn",archive:!1})}finally{Dn=!1}}let Nn=!1,Pn="",zn=0;function _n(n,t){let e=n.split(/\r?\n/).map(o=>o.trim()).filter(Boolean);if(e.length>1&&e.every(o=>/^https?:\/\/\S+$/i.test(o)))return e.map(o=>`- **${t}** 🔗 [${o}](${o})`).join(`
`);if(/^https?:\/\/\S+$/i.test(n))return`- **${t}** 🔗 [${n}](${n})`;if(n.includes(`
`)){let o=n.split(/\r?\n/);return`- **${t}** 📋 剪贴速记：
`+o.map(l=>`  ${l.trim()?"> "+l:">"}`).join(`
`)}return`- **${t}** 📋 ${n}`}async function Ga(){try{let t=(typeof f<"u"?f.require?.("electron"):null)?.clipboard?.readImage?.();if(!t||typeof t.isEmpty=="function"&&t.isEmpty())return null;let e=typeof t.toPNG=="function"?t.toPNG():null,o=globalThis.Buffer;if(!e||!o?.from)return null;let l=String(o.from(e).toString("base64")||"");if(!l)return null;let r=new Q,i=`lv-clip-${`${r.getFullYear()}${String(r.getMonth()+1).padStart(2,"0")}${String(r.getDate()).padStart(2,"0")}-${String(r.getHours()).padStart(2,"0")}${String(r.getMinutes()).padStart(2,"0")}${String(r.getSeconds()).padStart(2,"0")}`}.png`;return(await fe("/api/file/putFile",{path:`/assets/${i}`,file:l,isDir:!1})).code!==0?null:`![剪贴图片](assets/${i})`}catch{return null}}async function Ro(n,t,e){try{if(typeof g>"u")return null;let o=await new Promise((I,$)=>{let _=new FileReader;_.onload=()=>I(String(_.result||"")),_.onerror=()=>$(new Error("read failed")),_.readAsDataURL(n)});if(!o)return null;let l=await new Promise(I=>{let $=new Image;$.onload=()=>I($),$.onerror=()=>I(null),$.src=o});if(!l||!(l.naturalWidth>0))return null;let s=Math.min(1,1600/Math.max(l.naturalWidth,l.naturalHeight)),i=Math.max(1,Math.round(l.naturalWidth*s)),a=Math.max(1,Math.round(l.naturalHeight*s)),u=g.createElement("canvas");u.width=i,u.height=a;let c=u.getContext("2d");if(!c)return null;c.fillStyle="#ffffff",c.fillRect(0,0,i,a),c.drawImage(l,0,0,i,a);let w=u.toDataURL("image/jpeg",.85),b=w.slice(w.indexOf(",")+1);if(!b)return null;let m=`lv-lifelog-${t}-${String(e).padStart(2,"0")}.jpg`;return(await fe("/api/file/putFile",{path:`/assets/${m}`,file:b,isDir:!1})).code!==0?null:{path:`assets/${m}`,thumb:w}}catch{return null}}function Za(n,t){nt({icon:"💾",title:"联合备份 · 导出",badgeHtml:'<span class="lv-qw-badge">将读取各插件灾备快照</span>',bodyHtml:'<div class="lv-restore-warn">将生成全生态联合备份文件。备份只在本次罗盘确认按钮点击后执行。</div>',primaryLabel:"确认导出",onSave:async(e,o,l,r)=>{try{let s=n(r),i=await t(s),a=JSON.stringify(i,null,2),u=i.failed?.length??0;if(Ne()){let m=`/temp/xiaolv-backup-${at()}.json`,M=new TextEncoder().encode(a),I="",$=32768;for(let S=0;S<M.length;S+=$){let v=M.subarray(S,S+$);for(let y=0;y<v.length;y++)I+=String.fromCharCode(v[y])}let _=btoa(I);if(!_)throw new Error("backup encode failed");if(typeof FormData<"u"&&typeof Blob<"u"&&typeof Ve=="function"){let S=new FormData;S.append("path",m),S.append("isDir","false"),S.append("file",new Blob([a],{type:"application/json;charset=utf-8"}),`xiaolv-backup-${at()}.json`),await yt(S)}else{let S=await fe("/api/file/putFile",{path:m,file:_,isDir:!1});if(S.code!==0)throw new Error(S.msg||"putFile failed")}o(),D.capsule({source:"联合备份",message:`备份已写入工作空间 ${m}${u?`（${u} 项失败）`:""}`,duration:4200,level:u?"warn":"success",archive:!1});return}let c=new Blob([a],{type:"application/json;charset=utf-8"}),w=URL.createObjectURL(c),b=g.createElement("a");b.href=w,b.download=`xiaolv-ecosystem-backup-${at()}.json`,g.body.appendChild(b),b.click(),b.remove(),we(()=>URL.revokeObjectURL(w),1e3),o(),D.capsule({source:"联合备份",message:u>0?`联合备份已导出（${u} 项失败，请核对清单）`:"联合备份已导出",duration:3600,level:u>0?"warn":"success",archive:!1})}catch{D.capsule({source:"联合备份",message:"导出失败：请重新点击罗盘确认按钮",duration:3200,level:"error",archive:!1})}}})}function Xa(n,t,e){nt({icon:"♻️",title:"联合备份 · 恢复",badgeHtml:'<span class="lv-qw-badge">将覆盖当前各插件数据</span>',bodyHtml:'<div class="lv-restore-warn">⚠️ 恢复会用备份包中的数据<strong>覆盖</strong>各插件当前数据，请确认已了解影响。</div><div class="lv-restore-pick"><button type="button" class="lv-qw-tag-chip lv-restore-pick-btn">📂 选择备份文件 (.json)</button><input type="file" class="lv-restore-input" accept=".json,application/json,text/plain,application/octet-stream" style="display:none;" /></div><div class="lv-restore-summary" style="display:none;"></div>',primaryLabel:"确认恢复并覆盖",onSave:async(u,c,w,b)=>{let m=typeof g<"u"?g.querySelector("#lv-quick-workspace-mask .lv-restore-input"):null,M=e||m?.files?.[0];if(!M){D.capsule({source:"联合备份",message:"请先选择备份文件（.json）",duration:2200,level:"warn",archive:!1});return}let I=u?.textContent||"确认恢复并覆盖";u&&(u.textContent="恢复中…");try{let $=await M.text(),_=JSON.parse($),S=await t(_,n(b));c();let v=S.success.length,y=S.failed||[];D.capsule({source:"联合备份",message:y.length>0?`♻️ 恢复完成：${v} 个插件成功，${y.length} 项失败（${y.slice(0,3).join("、")}${y.length>3?"…":""}）`:`♻️ 恢复完成：${v} 个插件数据已回灌`,duration:4200,level:y.length>0?"warn":"success",archive:!1})}catch{u&&(u.textContent=I),D.capsule({source:"联合备份",message:"恢复失败：文件解析或写入异常，请确认是本生态导出的备份包",duration:3200,level:"error",archive:!1})}}});let o=typeof g<"u"?g.getElementById("lv-quick-workspace-mask"):null,l=o?.querySelector(".lv-restore-pick-btn"),r=o?.querySelector(".lv-restore-input"),s=o?.querySelector(".lv-restore-summary"),i=o?.querySelector(".lv-qw-btn-primary");i&&(i.disabled=!0),l?.addEventListener("click",()=>{ce(6),r?.click()});let a=u=>{!u||!s||u.text().then(c=>{let w=JSON.parse(c),b=Object.keys(w?.plugins||{}),m=Array.isArray(w?.failed)?w.failed.length:0,M=String(w?.exportedAt||"").replace("T"," ").slice(0,19);s.style.display="flex",s.innerHTML=`📦 ${H(String(w?.ecosystem||"?"))} 备份 · 导出于 ${H(M||"未知时间")} · 含 <strong>${b.length}</strong> 个插件数据${m>0?` · 导出时 ${m} 项失败`:""}${b.length?`<br><span style="opacity:.75;">${H(b.slice(0,6).join(" · "))}${b.length>6?" …":""}</span>`:""}`,i&&(i.disabled=!1)}).catch(()=>{s.style.display="flex",s.textContent="⚠️ 无法解析该文件：不是合法的小驴灾备包（.json）",i&&(i.disabled=!0)})};r?.addEventListener("change",()=>a(r.files?.[0])),e&&a(e)}function Ja(n,t){return typeof g>"u"?Promise.resolve(!1):new Promise(e=>{let o=!1,l=`lv-confirm-${Q.now()}-${Math.random().toString(36).slice(2,6)}`,r=g.createElement("div");r.className="b3-dialog__container lv-dialog",r.style.zIndex="100001",r.innerHTML=`
            <div class="b3-dialog" style="max-width: 420px; width: 90vw;">
                <div class="b3-dialog__header">
                    <div class="b3-dialog__title">${H(n)}</div>
                    <button class="b3-dialog__close" type="button" aria-label="关闭"><svg><use xlink:href="#iconClose"></use></svg></button>
                </div>
                <div class="b3-dialog__content" style="padding: 16px 20px; line-height: 1.6; font-size: 13px; color: var(--b3-theme-on-surface); white-space: pre-wrap;">${H(t)}</div>
                <div class="b3-dialog__action">
                    <button class="b3-button b3-button--cancel" type="button">取消</button>
                    <button class="b3-button b3-button--text" type="button">确认</button>
                </div>
            </div>
        `;let s=null,i=u=>{if(!o){o=!0;try{s?.()}catch{}s=null,g.removeEventListener("keydown",a,!0),r.remove(),e(u)}},a=u=>{u.isComposing||u.keyCode===229||(u.key==="Escape"?(u.preventDefault(),u.stopPropagation(),i(!1)):u.key==="Enter"&&(u.preventDefault(),i(!0)))};s=De.push({id:l,type:"dialog",layer:"modal",dismiss:()=>(i(!1),!0)}),g.addEventListener("keydown",a,!0),r.querySelector(".b3-dialog__close")?.addEventListener("click",()=>i(!1)),r.querySelector(".b3-button--cancel")?.addEventListener("click",()=>i(!1)),r.querySelector(".b3-button--text")?.addEventListener("click",()=>i(!0)),wt(r,()=>i(!1)),g.body.appendChild(r)})}function er(n,t,e=""){return typeof g>"u"?Promise.resolve(null):new Promise(o=>{let l=!1,r=`lv-prompt-${Q.now()}-${Math.random().toString(36).slice(2,6)}`,s=g.createElement("div");s.className="b3-dialog__container lv-dialog",s.style.zIndex="100001",s.innerHTML=`
            <div class="b3-dialog" style="max-width: 440px; width: 90vw;">
                <div class="b3-dialog__header">
                    <div class="b3-dialog__title">${H(n)}</div>
                    <button class="b3-dialog__close" type="button" aria-label="关闭"><svg><use xlink:href="#iconClose"></use></svg></button>
                </div>
                <div class="b3-dialog__content" style="padding: 16px 20px; line-height: 1.5; font-size: 12.5px; color: var(--b3-theme-on-surface);">
                    <div style="margin-bottom: 8px;">${H(t)}</div>
                    <input type="text" class="b3-text-field fn__block" value="${H(e)}" style="width: 100%; box-sizing: border-box; padding: 6px 10px; font-size: 13px;" />
                </div>
                <div class="b3-dialog__action">
                    <button class="b3-button b3-button--cancel" type="button">取消</button>
                    <button class="b3-button b3-button--text" type="button">确定</button>
                </div>
            </div>
        `;let i=s.querySelector("input"),a=null,u=w=>{if(!l){l=!0;try{a?.()}catch{}a=null,g.removeEventListener("keydown",c,!0),s.remove(),o(w)}},c=w=>{w.isComposing||w.keyCode===229||(w.key==="Escape"?(w.preventDefault(),w.stopPropagation(),u(null)):w.key==="Enter"&&(w.preventDefault(),u(i?.value.trim()??null)))};a=De.push({id:r,type:"dialog",layer:"modal",dismiss:()=>(u(null),!0)}),g.addEventListener("keydown",c,!0),s.querySelector(".b3-dialog__close")?.addEventListener("click",()=>u(null)),s.querySelector(".b3-button--cancel")?.addEventListener("click",()=>u(null)),s.querySelector(".b3-button--text")?.addEventListener("click",()=>u(i?.value.trim()??null)),wt(s,()=>u(null)),g.body.appendChild(s),we(()=>{i?.focus(),i?.select()},50)})}function Bn(n,t,e){let o=!!e?.manual,l=je(),r=xt(),s=Me(),i=s?.getItem(Zt),a=i==="current"&&r?"current":i==="custom"&&l.quickNoteDocumentId?.trim()?"custom":"daily",u=()=>a==="current"&&r?`目标: ${r.title.slice(0,14)} ↻`:a==="custom"?"目标: 指定文档 ↻":"目标: 今日日记 ↻",c=()=>`入库格式：时间戳 + 引用块，追加至${a==="daily"?"今日日记":a==="current"&&r?`《${r.title.slice(0,14)}》`:"指定文档"}`;nt({icon:"📋",title:o?"剪贴入库 · 手动粘贴":"剪贴入库 · 长内容预览",badgeHtml:`${o?"":`${n.length} 字 · `}<button type="button" class="lv-qw-badge lv-qw-badge-btn lv-qw-clip-target-btn" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${H(u())}</button>`,bodyHtml:`<textarea class="lv-qw-textarea b3-text-field" placeholder="${o?Ne()?"当前环境无法自动读取剪贴板，请长按屏幕粘贴内容到这里...":"当前环境无法自动读取剪贴板，请长按 / Ctrl+V 粘贴内容到这里...":"确认或编辑剪贴内容后入库..."}" rows="8"></textarea><div class="lv-qw-preview-tag lv-qw-clip-hint" style="margin-top:6px;">${H(c())}</div>`,primaryLabel:"保存入库",showCharCount:!0,onSave:async(b,m)=>{let I=((typeof g<"u"?g.querySelector("#lv-quick-workspace-mask textarea"):null)?.value||"").trim();if(!I){D.capsule({source:"剪贴板",message:"内容为空，已取消入库",duration:1800,archive:!1});return}let $=b?.textContent||"保存入库";b&&(b.textContent="入库中…");try{let _=a==="current"&&r?r.id:a==="custom"&&l.quickNoteDocumentId?l.quickNoteDocumentId.trim():"",S;if(_){let v=await fe("/api/block/appendBlock",{data:`${_n(I,t)}
`,dataType:"markdown",parentID:_}),y=Sn(v.data);S={ok:v.code===0,msg:v.msg,docId:y.docId||_,blockId:y.blockId}}else S=await tt(_n(I,t));if(S.ok){Pn=n,zn=Q.now(),m();let v=I.replace(/[\r\n\t]+/g," ").slice(0,22),y=S.blockId||S.docId,E=a==="daily"?"日记":a==="current"&&r?`《${r.title.slice(0,14)}》`:"指定文档";D.capsule({source:"剪贴板",message:`📋 已存入${E}: ${v}${I.length>22?"…":""}`,duration:3200,level:"success",archive:!1,action:{label:"定位",onClick:()=>{y?Ue(y):Ze()}}});try{pt().record({category:"clip",source:"罗盘",title:`剪贴入库: ${v}`,detail:I.slice(0,120),linkBlockId:y})}catch{}}else b&&(b.textContent="重试保存"),D.capsule({source:"剪贴板",message:`记录失败: ${S.msg||"无法写入今日日记"}`,duration:3e3,level:"error"})}catch{b&&(b.textContent=$),D.capsule({source:"剪贴板",message:"入库异常，请稍后重试",duration:2800,level:"warn"})}}});let w=typeof g<"u"?g.getElementById("lv-quick-workspace-mask"):null;w?.querySelector(".lv-qw-clip-target-btn")?.addEventListener("click",()=>{ce(6),a==="daily"?a=r?"current":l.quickNoteDocumentId?.trim()?"custom":"daily":a==="current"?a=l.quickNoteDocumentId?.trim()?"custom":"daily":a="daily";try{s?.setItem(Zt,a)}catch{}let b=w?.querySelector(".lv-qw-clip-target-btn");b&&(b.textContent=u());let m=w?.querySelector(".lv-qw-clip-hint");m&&(m.textContent=c())}),!o&&n&&f.setTimeout(()=>{try{let b=g.querySelector("#lv-quick-workspace-mask textarea");b&&(b.value=n,b.dispatchEvent(new Ae("input")))}catch{}},70)}async function rn(){if(!Nn){Nn=!0,ge(),ue();try{let n="",t=typeof _e>"u"||!_e.clipboard||typeof _e.clipboard.readText!="function";try{t||(n=await _e.clipboard.readText())}catch{t=!0}let e=typeof f<"u"?f.require?.("electron"):null;if(!n&&e?.clipboard?.readText)try{n=e.clipboard.readText()}catch{}n=n?n.trim():"";let o=new Q,l=`${String(o.getHours()).padStart(2,"0")}:${String(o.getMinutes()).padStart(2,"0")}`;if(!n){let i=await Ga();if(i){let a=await tt(`- **${l}** 🖼️ ${i}`);if(a.ok){let u=a.blockId||a.docId;D.capsule({source:"剪贴板",message:"🖼️ 剪贴板图片已存入 assets 并写入日记",duration:3200,level:"success",archive:!1,action:{label:"看日记",onClick:()=>{u?Ue(u):Ze()}}});try{pt().record({category:"clip",source:"罗盘",title:"剪贴图片入库",linkBlockId:u})}catch{}return}D.capsule({source:"剪贴板",message:"图片已存入 assets，但写入日记失败，请手动插入",duration:3e3,level:"warn",archive:!1});return}try{if(e?.clipboard?.readImage&&!e.clipboard.readImage().isEmpty?.()){D.capsule({source:"剪贴板",message:"🖼️ 检测到剪贴板图片，但当前环境不支持自动存图",duration:2400,level:"warn",archive:!1});return}}catch{}if(t||Ne()){Bn("",l,{manual:!0});return}D.capsule({source:"剪贴板",message:"📋 剪贴板为空或未授权读取",duration:2200,level:"warn",archive:!1});return}let r=Q.now();if(n===Pn&&r-zn<5e3){D.capsule({source:"剪贴板",message:"📋 刚刚已存入相同剪贴内容，避免重复写入",duration:1800,archive:!1});return}if(n.length>300){Bn(n,l);return}let s=await tt(_n(n,l));if(s.ok){Pn=n,zn=r;let i=n.replace(/[\r\n\t]+/g," ").slice(0,22),a=s.blockId||s.docId;D.capsule({source:"剪贴板",message:`📋 已存入日记: ${i}${n.length>22?"…":""}`,duration:3200,level:"success",archive:!1,action:{label:"看日记",onClick:()=>{a?Ue(a):Ze()}}});try{pt().record({category:"clip",source:"罗盘",title:`剪贴入库: ${i}`,detail:n.slice(0,120),linkBlockId:a})}catch{}}else D.capsule({source:"剪贴板",message:`记录失败: ${s.msg||"无法写入今日日记"}`,duration:3e3,level:"error"})}finally{Nn=!1}}}let bt=null;function nt(n){if(typeof g>"u")return null;if(ge(),ue(),bt){try{bt()}catch{}bt=null}let t=g.getElementById("lv-quick-workspace-mask");if(t)try{typeof t.__lvCleanup=="function"?t.__lvCleanup():t.remove()}catch{}Qt();let e=g.createElement("div");e.id="lv-quick-workspace-mask",e.className="lv-qw-mask",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true");let o=n.secondaryLabel?`<button type="button" class="lv-qw-btn lv-qw-btn-secondary" title="Ctrl+Shift+Enter">${H(n.secondaryLabel)}</button>`:"",l=n.showCharCount?'<span class="lv-qw-char-count">0 字</span>':"";e.innerHTML=`<div class="lv-qw-card"><div class="lv-qw-head"><div class="lv-qw-title-wrap"><span class="lv-qw-icon">${n.icon}</span><span class="lv-qw-title">${H(n.title)}</span>${n.badgeHtml}</div><button type="button" class="lv-qw-close" aria-label="关闭">✕</button></div><div class="lv-qw-body">${n.bodyHtml}</div><div class="lv-qw-foot"><div class="lv-qw-tip-wrap"><span class="lv-qw-tip">${n.secondaryLabel?Ne()?`点「${H(n.secondaryLabel)}」可连续记录`:"Ctrl+Enter/S 保存 · Ctrl+Shift+Enter 续记 · Esc":Ne()?"点「保存」入库 · 点 ✕ 关闭":"Ctrl+Enter/S 保存 · Esc 取消"}</span>${l}</div><div class="lv-qw-actions"><button type="button" class="lv-qw-btn lv-qw-btn-cancel">取消</button>${o}<button type="button" class="lv-qw-btn lv-qw-btn-primary">${H(n.primaryLabel)}</button></div></div></div>`;let r=!1,s=!1,i,a=()=>{if(!s){s=!0,bt===a&&(bt=null);try{n.onBeforeClose?.()}catch{}if(i){try{i()}catch{}i=void 0}try{De.pop("lv-quick-workspace-modal")}catch{}try{e.querySelectorAll(".lv-qw-doc-picker-modal").forEach(S=>S.remove())}catch{}try{e.remove()}catch{}try{g.querySelectorAll(".lv-qw-lightbox").forEach(S=>S.remove())}catch{}f.removeEventListener("keydown",m,!0)}};e.__lvCleanup=a,bt=a;let u=()=>{let S=typeof g<"u"?g.querySelector(".lv-qw-lightbox"):null;if(S){try{S.remove()}catch{}return!0}let v=e.querySelector(".lv-qw-doc-picker-modal");if(v){try{v.remove()}catch{}return!0}let y=e.querySelector(".lv-qw-add-cat-row");if(y){let E=y.querySelector(".lv-qw-add-cat-cancel");if(E&&typeof E.click=="function")try{E.click()}catch{}else try{y.remove()}catch{}return!0}return!1};try{De.push({id:"lv-quick-workspace-modal",type:"dialog",layer:"modal",dismiss:()=>u()?"keep":(a(),!0)})}catch{}let c=e.querySelector(".lv-qw-btn-primary"),w=e.querySelector(".lv-qw-btn-secondary"),b=async(S,v)=>{if(!r){r=!0,c&&(c.disabled=!0),w&&(w.disabled=!0);try{await n.onSave(S?w:c,a,S,v)}finally{r=!1,e.isConnected&&(c&&(c.disabled=!1),w&&(w.disabled=!1))}}};e.querySelector(".lv-qw-close")?.addEventListener("click",a),e.querySelector(".lv-qw-btn-cancel")?.addEventListener("click",a),c?.addEventListener("click",S=>{b(!1,S)}),w?.addEventListener("click",S=>{b(!0,S)}),wt(e,a);let m=S=>{if(!(S.isComposing||S.keyCode===229)){if(S.key==="Escape"){if(S.defaultPrevented)return;let v=De?.top?.();if(v&&v.id!=="lv-quick-workspace-modal")return;let y=g.querySelector(".lv-qw-lightbox");if(y){S.preventDefault(),S.stopPropagation();try{y.remove()}catch{}return}let E=e.querySelector(".lv-qw-doc-picker-modal");if(E){S.preventDefault(),S.stopPropagation();try{E.remove()}catch{}return}if(e.querySelector(".lv-qw-add-cat-row"))return;S.preventDefault(),S.stopPropagation(),a()}else if((S.ctrlKey||S.metaKey)&&(S.key==="Enter"||S.key==="s"||S.key==="S")){if(S.isComposing||S.keyCode===229)return;S.preventDefault(),S.stopPropagation(),b(!!(S.shiftKey&&n.secondaryLabel),S)}}};if(f.addEventListener("keydown",m,!0),g.body.appendChild(e),typeof f<"u"&&f.visualViewport){let S=()=>{let v=f.visualViewport;if(!v||!e.isConnected)return;let y=Math.max(0,f.innerHeight-(v.offsetTop+v.height));e.style.paddingBottom=y>80?`${y+12}px`:""};f.visualViewport.addEventListener("resize",S),i=()=>f.visualViewport?.removeEventListener("resize",S)}let M=e.querySelector("textarea"),I=e.querySelector(".lv-qw-char-count"),$=()=>{I&&M&&(I.textContent=`${M.value.length} 字`)},_=()=>{if(M)try{M.style.height="auto";let S=280;M.style.overflowY=M.scrollHeight>S?"auto":"hidden",M.style.height=`${Math.min(M.scrollHeight,S)}px`}catch{}};return M?.addEventListener("input",()=>{$(),_()}),f.setTimeout(()=>{M&&(M.focus(),$(),_())},60),e}async function yt(n){let t=await Ve("/api/file/putFile",{method:"POST",body:n}),e=await t.json().catch(()=>null);if(!t.ok||!e||e.code!==0)throw new Error(`putFile failed (HTTP ${t.status}${e&&e.code!==0?`, code ${e.code}`:""})`)}function We(n=""){let t=je(),e=xt(),o=Me(),l=o?.getItem(Zt),r=l==="current"&&e?"current":l==="custom"&&t.quickNoteDocumentId?.trim()||t.quickNoteDocumentId?.trim()&&l!=="daily"?"custom":"daily",s=t.quickNoteNotebookId||t.lifeLogNotebookId||"",i=t.quickNoteDocumentId?.trim()||"",a=t.quickNoteDocumentTitle?.trim()||"",u=()=>r==="current"&&e?`目标: ${e.title.slice(0,12)} ↻`:r==="custom"?`目标: ${(a||"指定文档").slice(0,12)} ↻`:"目标: 今日日记 ↻",c=null,w=0,b=null,m=!1,M=()=>{if(b!==null){try{Ce(b)}catch{}b=null}m=!1},I=()=>{if(b!==null){try{Ce(b)}catch{}b=null}if(!(!m||!c)){m=!1;try{c.value?(o?.setItem(Je,c.value),o?.setItem(Lt,String(Q.now()))):(o?.removeItem(Je),o?.removeItem(Lt))}catch{}}},$=()=>{if(m=!0,b!==null)try{Ce(b)}catch{}let z=typeof f<"u"&&typeof f.setTimeout=="function"?f.setTimeout:we;b=Number(z(()=>{b=null,I()},300))},_=()=>Lo(Tt(xn())),S=_(),v=e?'<button type="button" class="lv-qw-tag-chip" data-insert="doclink" title="插入当前文档双链">📎 当前文档</button>':"",y=[],E=t.quickNoteAttachMode==="local-link"?"local-link":"assets",P=nt({icon:"⚡",title:"一键记事",showCharCount:!0,badgeHtml:`<button type="button" class="lv-qw-badge lv-qw-badge-btn" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${H(u())}</button>`,bodyHtml:`
            <div class="lv-qw-nb-row" style="${r==="daily"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📔 日记本</span>
                <select class="lv-qw-nb-select"><option value="">✨ 自动识别默认日记本</option></select>
            </div>
            <div class="lv-qw-custom-doc-row" style="${r==="custom"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📄 指定文档</span>
                <span class="lv-qw-custom-doc-name" title="${a||""}">${H(a||(i?"已选文档":"尚未设定指定文档"))}</span>
                <div class="lv-qw-custom-doc-btns">
                    ${e?`<button type="button" class="lv-qw-tag-chip lv-qw-bind-cur-btn" title="将当前打开的《${H(e.title)}》设为指定文档">📎 设为当前</button>`:""}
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
            <textarea class="lv-qw-textarea b3-text-field" placeholder="${Ne()?"记录想法或待办...":"记录想法或待办... (Ctrl+Enter 保存，Tab 缩进，支持列表续行/拖拽/粘贴)"}" rows="5"></textarea>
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
        `,primaryLabel:"保存入库",secondaryLabel:"保存并继续",onBeforeClose:I,onSave:async(z,U,V)=>{I();let d=c?.value?.trim()||"";if(!d&&y.length===0){D.capsule({source:"一键记事",message:"请输入记事内容或添加附件",duration:1800,archive:!1}),c?.focus();return}if(r==="custom"&&!i){D.capsule({source:"一键记事",message:"请先指定目标文档",duration:2400,level:"warn",archive:!1}),ne(B=>{i=B.id,a=B.content,qe({quickNoteDocumentId:i,quickNoteDocumentTitle:a}),F()});return}let A=z?.textContent||"保存入库";z&&(z.textContent=y.length>0?"处理附件中…":"保存中…");try{let B=[];if(y.length>0){let Y=new Q,h=k=>String(k).padStart(2,"0"),p=`${Y.getFullYear()}${h(Y.getMonth()+1)}${h(Y.getDate())}-${h(Y.getHours())}${h(Y.getMinutes())}${h(Y.getSeconds())}`;for(let k=0;k<y.length;k++){let x=y[k];if(x)if(x.mode==="assets"){let T=x.name.includes(".")?x.name.split(".").pop():x.type==="image"?"png":x.type==="video"?"mp4":"bin",N=`lv-qn-${p}-${k}-${Math.random().toString(36).slice(2,6)}.${T}`;try{let O=new FormData;O.append("path",`/data/assets/${N}`),O.append("file",x.file,N),O.append("isDir","false"),await yt(O),x.type==="image"?B.push(`![${x.name}](assets/${N})`):x.type==="video"?B.push(`<video controls src="assets/${N}" style="max-width:100%; border-radius:8px;"></video>`):B.push(`[📎 ${x.name}](assets/${N})`)}catch(O){console.warn("[LvQuickNote] 附件写入 assets 失败:",O)}}else{let T=x.localPath||x.file.path||"";if(T){let N=T.replace(/\\/g,"/"),O=N.startsWith("/")?`file://${N}`:`file:///${N}`;x.type==="image"?B.push(`![${x.name}](${O})`):x.type==="video"?B.push(`<video controls src="${O}" style="max-width:100%; border-radius:8px;"></video>
[📹 本地视频: ${x.name}](${O})`):B.push(`[📎 本地文件: ${x.name}](${O})`)}else{let N=x.name.includes(".")?x.name.split(".").pop():"bin",O=`lv-qn-${p}-${k}-${Math.random().toString(36).slice(2,6)}.${N}`;try{let re=new FormData;re.append("path",`/data/assets/${O}`),re.append("file",x.file,O),re.append("isDir","false"),await yt(re),B.push(x.type==="image"?`![${x.name}](assets/${O})`:`[📎 ${x.name}](assets/${O})`)}catch{}}}}}let L=[d,...B].filter(Boolean).join(`

`),C=r==="current"&&e?e.id:r==="custom"&&i?i:"",Z;if(C){let Y=await fe("/api/block/appendBlock",{data:`${L}
`,dataType:"markdown",parentID:C}),h=Sn(Y.data);Z={ok:Y.code===0,msg:Y.msg,docId:h.docId||C,blockId:h.blockId}}else Z=await tt(`${L}
`,s||t.quickNoteNotebookId);if(Z.ok){M();try{o?.removeItem(Je),o?.removeItem(Lt)}catch{}let Y=(d.split(/\r?\n/)[0]||(y[0]?.name?`[附件] ${y[0].name}`:"记事")).replace(/[\r\n\t]+/g," ").trim().slice(0,30);ko(xn(),Y,Z.blockId);let h=Z.blockId||Z.docId;try{pt().record({category:"note",source:"一键记事",title:Y,linkBlockId:h})}catch{}if(y.forEach(p=>{if(p.previewUrl)try{URL.revokeObjectURL(p.previewUrl)}catch{}}),y.length=0,ve(),V){w+=1,c&&(c.value="",c.dispatchEvent(new Ae("input")),c.focus()),M();let p=P?.querySelector(".lv-qw-draft-hint");p&&(p.style.display="none");let k=P?.querySelector(".lv-qw-recent-strip");k&&(k.outerHTML=_()),z&&(z.textContent=w>1?`✓ 已存 ${w} 条，继续`:"✓ 已存，继续记"),f.setTimeout(()=>{z&&z.isConnected&&(z.textContent=A)},1200),D.capsule({source:"一键记事",message:"⚡ 已入库，可继续记录下一条",duration:1800,archive:!1})}else{U();let p=r==="current"&&e?e.title:r==="custom"?a||"指定文档":"今日日记";D.capsule({source:"一键记事",message:r==="daily"?"⚡ 已成功记入今日日记":`⚡ 已成功存入《${p}》`,duration:2600,level:"success",archive:!1,action:h?{label:"定位",onClick:()=>{Ue(h)}}:void 0})}}else{z&&(z.textContent="重试保存");let Y=!!(Z.isAmbiguousAncestor||/同名重复|ambiguous/i.test(Z.msg||""));D.capsule({source:"一键记事",message:`保存失败: ${Z.msg||"请检查内核状态"}`,duration:3600,level:"error",action:Y?{label:"🧹 打开对账",onClick:()=>{U();try{q.openConflictResolverDialog?.()}catch{}}}:void 0})}}catch{z&&(z.textContent="重试保存"),D.capsule({source:"一键记事",message:"保存异常",duration:2800,level:"error"})}}});if(!P)return;c=P.querySelector(".lv-qw-textarea");let J=P.querySelector(".lv-qw-badge-btn"),ae=P.querySelector(".lv-qw-nb-row"),te=P.querySelector(".lv-qw-nb-select"),G=P.querySelector(".lv-qw-custom-doc-row"),R=P.querySelector(".lv-qw-custom-doc-name"),oe=P.querySelector(".lv-qw-draft-hint"),F=()=>{R&&(R.textContent=a||(i?"已选文档":"尚未设定指定文档"),R.title=a||""),J&&(J.textContent=u())};i&&!a&&fe("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE id = '${i.replace(/'/g,"''")}' AND type='d' LIMIT 1`}).then(z=>{z.code===0&&Array.isArray(z.data)&&z.data[0]?.content&&(a=String(z.data[0].content).trim(),F())}),P.querySelector(".lv-qw-bind-cur-btn")?.addEventListener("click",()=>{e&&(i=e.id,a=e.title,qe({quickNoteDocumentId:i,quickNoteDocumentTitle:a}),F(),ce(8),D.capsule({source:"一键记事",message:`已设定指定文档为《${e.title}》`,duration:2200,archive:!1}))});let ne=z=>{let U=P.querySelector(".lv-qw-card");if(!U)return;let V=U.querySelector(".lv-qw-doc-picker-modal");if(V){V.remove();return}let d=g.createElement("div");d.className="lv-qw-doc-picker-modal",d.innerHTML=`
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <strong style="font-size:12px;color:var(--lv-lp-text);">🔍 选取指定目标文档</strong>
                <button type="button" class="lv-qw-doc-picker-close" aria-label="关闭选取" title="关闭 (Esc)" style="border:none;background:transparent;cursor:pointer;color:var(--lv-lp-text-sub);font-size:14px;padding:4px 8px;min-width:32px;min-height:32px;border-radius:5px;">✕</button>
            </div>
            <input type="text" class="lv-qw-doc-search-input" placeholder="输入关键词搜索文档..." autofocus />
            <div class="lv-qw-doc-results"></div>
        `;let A=d.querySelector(".lv-qw-doc-search-input"),B=d.querySelector(".lv-qw-doc-results"),L=()=>{d.remove()};d.querySelector(".lv-qw-doc-picker-close")?.addEventListener("click",L);let C=async Y=>{if(!B)return;let h=Y.replace(/['\\%_]/g,"").trim(),k=`SELECT id, content, hpath FROM blocks WHERE type='d' ${h?`AND content LIKE '%${h}%'`:""} AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' ORDER BY updated DESC LIMIT 8`;try{let x=await fe("/api/query/sql",{stmt:k});if(!d.isConnected)return;x.code===0&&Array.isArray(x.data)&&x.data.length>0?(B.innerHTML=x.data.map(T=>`
                        <button type="button" class="lv-qw-doc-item" data-id="${H(T.id)}" data-title="${H(T.content||"未命名")}">
                            <span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">📄 ${H(T.content||"未命名")}</span>
                            <small style="color:var(--lv-lp-text-sub);margin-left:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px;">${H(T.hpath||"")}</small>
                        </button>
                    `).join(""),B.querySelectorAll(".lv-qw-doc-item").forEach(T=>{T.addEventListener("click",()=>{let N=T.getAttribute("data-id")||"",O=T.getAttribute("data-title")||"";z({id:N,content:O}),L()})})):B.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">未找到相关文档</div>'}catch{B&&(B.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索失败</div>')}},Z=null;A?.addEventListener("input",()=>{Z&&Ce(Z),Z=f.setTimeout(()=>{C(A.value)},120)}),U.appendChild(d),C(""),f.setTimeout(()=>A?.focus(),40)};P.querySelector(".lv-qw-pick-doc-btn")?.addEventListener("click",()=>{ce(6),ne(z=>{i=z.id,a=z.content,qe({quickNoteDocumentId:i,quickNoteDocumentTitle:a}),F(),D.capsule({source:"一键记事",message:`已设定指定文档为《${z.content}》`,duration:2200,archive:!1})})});let W=P.querySelector(".lv-qw-hidden-file-input"),ee=P.querySelector(".lv-qw-attach-list"),le=P.querySelectorAll(".lv-qw-mode-pill");le.forEach(z=>{z.addEventListener("click",()=>{let U=z.getAttribute("data-attach-mode");U&&U!==E&&(E=U,le.forEach(V=>V.classList.toggle("is-active",V.getAttribute("data-attach-mode")===U)),qe({quickNoteAttachMode:U}),y.forEach(V=>{V.mode=U}),ve(),ce(6),D.capsule({source:"一键记事",message:U==="assets"?"已切换：存入知识库 (assets 跨端漫游)":"已切换：插入对应链接 (file:// 本地直链)",duration:1800,archive:!1}))})});let ve=()=>{if(ee){if(y.length===0){ee.style.display="none",ee.innerHTML="";return}ee.style.display="flex",ee.innerHTML=y.map(z=>`
            <div class="lv-qw-attach-chip" data-att-id="${z.id}">
                ${z.previewUrl?`<img class="lv-qw-attach-thumb" src="${z.previewUrl}" alt="${H(z.name)}" />`:`<span style="font-size:14px;">${z.type==="video"?"📹":"📎"}</span>`}
                <span class="lv-qw-attach-name" title="${H(z.name)}">${H(z.name)}</span>
                <small class="lv-qw-attach-size">${z.sizeStr}</small>
                <button type="button" class="lv-qw-item-mode-btn" data-toggle="${z.id}" title="点击切换此文件的插入模式">${z.mode==="assets"?"💾 知识库":"🔗 本地链"}</button>
                <button type="button" class="lv-qw-attach-remove" data-del="${z.id}" title="移除附件">✕</button>
            </div>
        `).join(""),ee.querySelectorAll("[data-toggle]").forEach(z=>{z.addEventListener("click",U=>{U.stopPropagation();let V=z.getAttribute("data-toggle"),d=y.find(A=>A.id===V);d&&(d.mode=d.mode==="assets"?"local-link":"assets",ve())})}),ee.querySelectorAll("[data-del]").forEach(z=>{z.addEventListener("click",U=>{U.stopPropagation();let V=z.getAttribute("data-del"),d=y.findIndex(A=>A.id===V);if(d>=0){let A=y[d];if(A&&A.previewUrl)try{URL.revokeObjectURL(A.previewUrl)}catch{}y.splice(d,1),ve()}})})}},he=z=>{for(let U of z){let V=U.type.startsWith("image/")?"image":U.type.startsWith("video/")?"video":"file",d=String(U.path||""),A=U.size>1024*1024?`${(U.size/(1024*1024)).toFixed(1)}MB`:`${Math.round(U.size/1024)}KB`,B=V==="image"?URL.createObjectURL(U):void 0;y.push({id:`att-${Q.now()}-${Math.random().toString(36).slice(2,6)}`,file:U,name:U.name,sizeStr:A,type:V,mode:E,localPath:d,previewUrl:B})}ve(),ce(8)};P.querySelector(".lv-qw-btn-img")?.addEventListener("click",()=>{W&&(W.accept="image/*",W.click())}),P.querySelector(".lv-qw-btn-video")?.addEventListener("click",()=>{W&&(W.accept="video/*",W.click())}),P.querySelector(".lv-qw-btn-file")?.addEventListener("click",()=>{W&&(W.accept="*/*",W.click())}),W?.addEventListener("change",()=>{W.files?.length&&(he(Array.from(W.files)),W.value="")}),c?.addEventListener("dragover",z=>{z.preventDefault(),c.classList.add("is-dragover")}),c?.addEventListener("dragleave",()=>{c.classList.remove("is-dragover")}),c?.addEventListener("drop",z=>{z.preventDefault(),c.classList.remove("is-dragover"),z.dataTransfer?.files?.length&&(he(Array.from(z.dataTransfer.files)),D.capsule({source:"一键记事",message:`📎 已拖入 ${z.dataTransfer.files.length} 个文件`,duration:1800,archive:!1}))}),c?.addEventListener("paste",z=>{z.clipboardData?.files?.length&&(he(Array.from(z.clipboardData.files)),D.capsule({source:"一键记事",message:"📎 已添加剪贴板文件",duration:1800,archive:!1}))});let me=o?.getItem(Je);if(me&&c){if(c.value=me,oe){let z=Number(o?.getItem(Lt)||0),U=oe.querySelector(".lv-qw-draft-hint-text")||oe.querySelector("span");if(U&&z>0){let V=new Q(z);U.textContent=`🌱 已恢复未保存草稿 · 存于 ${String(V.getHours()).padStart(2,"0")}:${String(V.getMinutes()).padStart(2,"0")}`}oe.style.display="flex"}}else n&&c&&(c.value=n);te&&(mn(te,s),te.addEventListener("change",()=>{s=te.value.trim(),qe({quickNoteNotebookId:s||void 0})})),P.querySelector(".lv-qw-draft-clear")?.addEventListener("click",()=>{M();try{o?.removeItem(Je),o?.removeItem(Lt)}catch{}c&&(c.value="",c.dispatchEvent(new Ae("input"))),M(),oe&&(oe.style.display="none"),c?.focus()}),P.addEventListener("click",z=>{z.target?.closest(".lv-qw-undo-btn")&&(z.stopPropagation(),So(xn(),"一键记事",()=>{let V=P?.querySelector(".lv-qw-recent-strip");V&&(V.outerHTML=_())}))}),J?.addEventListener("click",()=>{ce(6),r==="daily"?r=e?"current":"custom":r==="current"?r="custom":r="daily";try{o?.setItem(Zt,r)}catch{}J.textContent=u(),ae&&(ae.style.display=r==="daily"?"flex":"none"),G&&(G.style.display=r==="custom"?"flex":"none")}),P.querySelector(".lv-qw-tags-row")?.addEventListener("click",z=>{let U=z.target?.closest(".lv-qw-tag-chip");if(!U||!c)return;let V=U.getAttribute("data-insert")||"";ce(6);let d=V;if(V==="time")d=`${String(new Q().getHours()).padStart(2,"0")}:${String(new Q().getMinutes()).padStart(2,"0")} `;else if(V==="date"){let L=new Q;d=`${L.getFullYear()}-${String(L.getMonth()+1).padStart(2,"0")}-${String(L.getDate()).padStart(2,"0")} `}else V==="doclink"&&e&&(d=`[《${e.title}》](siyuan://blocks/${e.id}) `);let A=c.selectionStart??c.value.length,B=c.selectionEnd??c.value.length;c.value=c.value.slice(0,A)+d+c.value.slice(B),c.selectionStart=c.selectionEnd=A+d.length,c.dispatchEvent(new Ae("input")),c.focus();try{o?.setItem(Je,c.value)}catch{}}),c?.addEventListener("keydown",z=>{if(!(z.isComposing||z.keyCode===229)){if(z.key==="Tab"&&!z.shiftKey){z.preventDefault();let U=c.selectionStart??c.value.length,V=c.selectionEnd??c.value.length;c.value=c.value.slice(0,U)+"  "+c.value.slice(V),c.selectionStart=c.selectionEnd=U+2,c.dispatchEvent(new Ae("input"));return}if(z.key==="Enter"&&!z.ctrlKey&&!z.metaKey&&!z.shiftKey){let U=c.selectionStart,V=c.value,d=V.lastIndexOf(`
`,U-1)+1,A=V.slice(d,U),B=A.match(/^(\s*)(- \[[ x]\] |- |\* |\d+\. )/);if(B){if(z.preventDefault(),A.trim()===B[0].trim()){c.value=V.slice(0,d)+V.slice(U),c.selectionStart=c.selectionEnd=d,c.dispatchEvent(new Ae("input"));return}let L=`
`+(B[0].includes("[ ]")||B[0].includes("[x]")?`${B[1]}- [ ] `:B[0]);c.value=V.slice(0,U)+L+V.slice(c.selectionEnd),c.selectionStart=c.selectionEnd=U+L.length,c.dispatchEvent(new Ae("input"))}}}}),c?.addEventListener("input",$)}function Ht(){let n=je(),t=xt(),e=Me(),o=n.lifeLogCategories?.length?[...n.lifeLogCategories]:[...bn],l=new Set(bn),r=o[0]||"日记",s=n.lifeLogNotebookId||"",i=0,a=!1,u=e?.getItem("lv-lifelog-target-mode"),c=u==="current"&&t?"current":u==="custom"&&n.lifeLogDocumentId?.trim()?"custom":"daily",w=n.lifeLogDocumentId?.trim()||"",b=n.lifeLogDocumentTitle?.trim()||"",m=()=>c==="current"&&t?`目标: ${t.title.slice(0,12)} ↻`:c==="custom"?`目标: ${(b||"指定文档").slice(0,12)} ↻`:"目标: 今日日记 ↻",M=[],I=n.quickNoteAttachMode==="local-link"?"local-link":"assets",$=()=>{let h=new Q(Q.now()-i*6e4);return`${String(h.getHours()).padStart(2,"0")}:${String(h.getMinutes()).padStart(2,"0")}`},_=()=>o.map(k=>{let x=!l.has(k)&&o.length>1?`<button type="button" class="lv-qw-cat-del" data-del-cat="${H(k)}" title="删除自定义分类">×</button>`:"";return`<span class="lv-qw-cat-pill"><button type="button" class="lv-qw-cat-chip ${k===r?"active":""}" data-cat="${H(k)}">${wa(k)} ${H(k)}</button>${x}</span>`}).join("")+(a?'<div class="lv-qw-add-cat-row" style="width:100%;"><input type="text" class="lv-qw-add-cat-input" placeholder="输入新分类名（如：运动、阅读）…" maxlength="12" /><button type="button" class="lv-qw-btn lv-qw-btn-primary lv-qw-add-cat-confirm" style="padding:4px 10px;font-size:11px;">添加</button><button type="button" class="lv-qw-btn lv-qw-add-cat-cancel" style="padding:4px 9px;font-size:11px;">取消</button></div>':'<button type="button" class="lv-qw-add-cat-btn" title="添加自定义分类">+ 自定义</button>'),S=()=>Lo(Ca(),{catCounts:!0}),v=S(),y=t?'<button type="button" class="lv-qw-tag-chip" data-insert="doclink" title="插入当前文档双链">📎 当前文档</button>':"",E=null,P=null,J=!1,ae=()=>{if(P!==null){try{Ce(P)}catch{}P=null}J=!1},te=()=>{if(P!==null){try{Ce(P)}catch{}P=null}if(!(!J||!E)){J=!1;try{E.value?(e?.setItem(et,E.value),e?.setItem(St,String(Q.now()))):(e?.removeItem(et),e?.removeItem(St))}catch{}}},G=()=>{if(J=!0,P!==null)try{Ce(P)}catch{}let h=typeof f<"u"&&typeof f.setTimeout=="function"?f.setTimeout:we;P=Number(h(()=>{P=null,te()},300))},R=nt({icon:"📒",title:"LifeLog 流",showCharCount:!0,badgeHtml:`<button type="button" class="lv-qw-badge lv-qw-badge-btn lv-qw-ll-badge-target" title="点击切换存储目标（今日日记 / 当前文档 / 指定文档）">${H(m())}</button>`,bodyHtml:`
            <div class="lv-qw-nb-row" style="${c==="daily"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📔 日记本</span>
                <select class="lv-qw-nb-select lv-qw-ll-nb-select"><option value="">✨ 自动识别默认日记本</option></select>
            </div>
            <div class="lv-qw-custom-doc-row" style="${c==="custom"?"":"display:none;"}">
                <span class="lv-qw-tags-label">📄 指定文档</span>
                <span class="lv-qw-custom-doc-name" title="${b||""}">${H(b||(w?"已选文档":"尚未设定指定文档"))}</span>
                <div class="lv-qw-custom-doc-btns">
                    ${t?`<button type="button" class="lv-qw-tag-chip lv-qw-bind-cur-btn" title="将当前打开的《${H(t.title)}》设为指定文档">📎 设为当前</button>`:""}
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
                ${y}
            </div>
            <textarea class="lv-qw-textarea b3-text-field" placeholder="${Ne()?"记录进展、状态或思考（点下方 📷 可添加照片）...":"记录进展、状态或思考... (Ctrl+Enter 记录，Tab 缩进，支持列表续行/拖拽/粘贴)"}" rows="5"></textarea>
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
                <div class="lv-qw-preview-tag" style="flex:1;min-width:170px;">预览：<span class="lv-qw-preview-text">${$()} ${H(r)}：...</span></div>
                <div class="lv-qw-time-offsets">
                    <button type="button" class="lv-qw-time-chip active" data-offset="0">现在</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="5">-5分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="15">-15分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="30">-30分</button>
                    <button type="button" class="lv-qw-time-chip" data-offset="60">-1时</button>
                </div>
            </div>
            ${v}
        `,primaryLabel:"记录到日记",secondaryLabel:"记完继续",onBeforeClose:te,onSave:async(h,p,k)=>{te();let x=E?.value?.trim()||"";if(!x&&M.length===0){D.capsule({source:"LifeLog",message:"请输入日志内容或添加附件",duration:1800,archive:!1}),E?.focus();return}if(c==="custom"&&!w){D.capsule({source:"LifeLog",message:"请先指定目标文档",duration:2400,level:"warn",archive:!1}),U(N=>{w=N.id,b=N.content,qe({lifeLogDocumentId:w,lifeLogDocumentTitle:b}),z()});return}let T=h?.textContent||"记录到日记";h&&(h.textContent=M.length>0?"处理附件中…":"记录中…");try{let N=[];if(M.length>0){let ye=Q.now();for(let Ee=0;Ee<M.length;Ee++){let se=M[Ee];if(se)if(se.mode==="assets"){let He=se.name.includes(".")?se.name.split(".").pop():"bin",xe=`lv-lifelog-${ye}-${Ee}-${Math.random().toString(36).slice(2,6)}.${He}`;try{if(se.type==="image"){let ke=await Ro(se.file,`${ye}`,Ee+1);if(ke?.path)N.push(`![${se.name}](${ke.path})`);else{let $e=new FormData;$e.append("path",`/data/assets/${xe}`),$e.append("file",se.file,xe),$e.append("isDir","false"),await yt($e),N.push(`![${se.name}](assets/${xe})`)}}else{let ke=new FormData;ke.append("path",`/data/assets/${xe}`),ke.append("file",se.file,xe),ke.append("isDir","false"),await yt(ke),se.type==="video"?N.push(`<video controls src="assets/${xe}" style="max-width:100%; border-radius:8px;"></video>`):N.push(`[📎 ${se.name}](assets/${xe})`)}}catch(ke){console.warn("[LvLifeLog] 附件写入 assets 失败:",ke)}}else{let He=se.localPath||se.file.path||"";if(He){let xe=He.replace(/\\/g,"/"),ke=xe.startsWith("/")?`file://${xe}`:`file:///${xe}`;se.type==="image"?N.push(`![${se.name}](${ke})`):se.type==="video"?N.push(`<video controls src="${ke}" style="max-width:100%; border-radius:8px;"></video>
[📹 本地视频: ${se.name}](${ke})`):N.push(`[📎 本地文件: ${se.name}](${ke})`)}else{let xe=se.name.includes(".")?se.name.split(".").pop():"bin",ke=`lv-lifelog-${ye}-${Ee}-${Math.random().toString(36).slice(2,6)}.${xe}`;try{let $e=new FormData;$e.append("path",`/data/assets/${ke}`),$e.append("file",se.file,ke),$e.append("isDir","false"),await yt($e),N.push(se.type==="image"?`![${se.name}](assets/${ke})`:`[📎 ${se.name}](assets/${ke})`)}catch{}}}}}let O=$(),re={time:O,type:r,body:x||"附件记录",source:"lv-launchpad",module:"lifelog",notebook:s||n.lifeLogNotebookId},X=vo(re),ie=`${O} ${r}：${x}`,j=Object.entries(X).map(([ye,Ee])=>`${ye}="${ka(Ee)}"`).join(" "),be=N.length?N.join(`

`):"",Le=be?`${ie}
{: ${j} }

${be}
`:`${ie}
{: ${j} }
`,Re=c==="current"&&t?t.id:c==="custom"&&w?w:"",Te;if(Re){let ye=await fe("/api/block/appendBlock",{data:Le,dataType:"markdown",parentID:Re}),Ee=Xt(ye.data);Ee.blockId&&await fe("/api/attr/setBlockAttrs",{id:Ee.blockId,attrs:X}),Te={ok:ye.code===0,msg:ye.msg,docId:Ee.docId||Re,blockId:Ee.blockId,ids:Ee.ids}}else Te=await tt(Le,s||n.lifeLogNotebookId,{attrs:X});if(Te.ok){ae();try{e?.removeItem(et),e?.removeItem(St)}catch{}let ye=Te.blockId||Te.docId,Ee=(Te.ids||[]).filter($e=>$e!==Te.blockId),se=M.filter($e=>$e.type==="image").length,He=M.filter($e=>$e.type!=="image").length,xe=[];se&&xe.push(`📷×${se}`),He&&xe.push(`📎×${He}`);let ke=xe.length?`${ie} ${xe.join(" ")}`:ie;Aa(ke,Te.blockId,Ee),M.length=0,B();try{pt().record({category:"note",source:"LifeLog",title:`${r}：${x.replace(/[\r\n]+/g," ").slice(0,24)}`,linkBlockId:ye})}catch{}if(k){E&&(E.value="",E.dispatchEvent(new Ae("input")),E.focus()),ae();let $e=R?.querySelector(".lv-qw-draft-hint");$e&&($e.style.display="none");let zt=R?.querySelector(".lv-qw-recent-strip");zt&&(zt.outerHTML=S());let Wo=xe.length?` · ${xe.join(" ")}`:"";h&&(h.textContent="✓ 已记，继续"),f.setTimeout(()=>{h&&h.isConnected&&(h.textContent=T)},1200),D.capsule({source:"LifeLog",message:`📒 已记录（${r}${Wo}），继续下一条`,duration:1800,archive:!1})}else p(),D.capsule({source:"LifeLog",message:`📒 已记录至${c==="current"?"当前文档":c==="custom"?"指定文档":"今日日记"}（${r}${M.length?` · 📎×${M.length}`:""}）`,duration:2600,level:"success",archive:!1,action:{label:"查看",onClick:()=>{ye?Ue(ye):Ze()}}})}else{h&&(h.textContent="重试记录");let ye=!!(Te.isAmbiguousAncestor||/同名重复|ambiguous/i.test(Te.msg||""));D.capsule({source:"LifeLog",message:`记录失败: ${Te.msg||"异常"}`,duration:3600,level:"error",action:ye?{label:"🧹 打开对账",onClick:()=>{p();try{q.openConflictResolverDialog?.()}catch{}}}:void 0})}}catch{h&&(h.textContent="重试记录"),D.capsule({source:"LifeLog",message:"记录异常",duration:3e3,level:"error"})}}});if(!R)return;E=R.querySelector("textarea");let oe=R.querySelector(".lv-qw-preview-text"),F=R.querySelector(".lv-qw-categories"),ne=R.querySelector(".lv-qw-time-offsets"),W=R.querySelector(".lv-qw-draft-hint"),ee=R.querySelector(".lv-qw-ll-nb-select"),le=R.querySelector(".lv-qw-ll-badge-target"),ve=R.querySelector(".lv-qw-nb-row"),he=R.querySelector(".lv-qw-custom-doc-row"),me=R.querySelector(".lv-qw-custom-doc-name"),z=()=>{me&&(me.textContent=b||(w?"已选文档":"尚未设定指定文档"),me.title=b||""),le&&(le.textContent=m())};le&&le.addEventListener("click",()=>{c==="daily"?c=t?"current":"custom":c==="current"?c="custom":c="daily";try{e?.setItem("lv-lifelog-target-mode",c)}catch{}ve&&(ve.style.display=c==="daily"?"flex":"none"),he&&(he.style.display=c==="custom"?"flex":"none"),le.textContent=m(),ce(6)}),ee&&(mn(ee,s),ee.addEventListener("change",()=>{s=ee.value.trim(),qe({lifeLogNotebookId:s||void 0})})),R.querySelector(".lv-qw-bind-cur-btn")?.addEventListener("click",()=>{t&&(w=t.id,b=t.title,qe({lifeLogDocumentId:w,lifeLogDocumentTitle:b}),z(),ce(8),D.capsule({source:"LifeLog",message:`已设定指定文档为《${t.title}》`,duration:2200,archive:!1}))});let U=h=>{let p=R.querySelector(".lv-qw-card");if(!p)return;let k=p.querySelector(".lv-qw-doc-picker-modal");if(k){k.remove();return}let x=g.createElement("div");x.className="lv-qw-doc-picker-modal",x.innerHTML=`
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <strong style="font-size:12px;color:var(--lv-lp-text);">🔍 选取 LifeLog 指定目标文档</strong>
                <button type="button" class="lv-qw-doc-picker-close" aria-label="关闭选取" title="关闭 (Esc)" style="border:none;background:transparent;cursor:pointer;color:var(--lv-lp-text-sub);font-size:14px;padding:4px 8px;min-width:32px;min-height:32px;border-radius:5px;">✕</button>
            </div>
            <input type="text" class="lv-qw-doc-search-input" placeholder="输入关键词搜索文档..." autofocus />
            <div class="lv-qw-doc-results"></div>
        `;let T=x.querySelector(".lv-qw-doc-search-input"),N=x.querySelector(".lv-qw-doc-results"),O=()=>x.remove();x.querySelector(".lv-qw-doc-picker-close")?.addEventListener("click",O);let re=async ie=>{if(N){N.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索中…</div>';try{let j=ie.trim(),be=j.replace(/'/g,"''").replace(/([%_\\])/g,"\\$1"),Le=j?`SELECT id, content FROM blocks WHERE type='d' AND content LIKE '%${be}%' ESCAPE '\\' ORDER BY updated DESC LIMIT 15`:"SELECT id, content FROM blocks WHERE type='d' ORDER BY updated DESC LIMIT 15",Re=await fe("/api/query/sql",{stmt:Le}),Te=Array.isArray(Re.data)?Re.data:[];Te.length>0?(N.innerHTML=Te.map(ye=>`
                        <button type="button" class="lv-qw-doc-item" data-doc-id="${ye.id}" data-doc-title="${H(ye.content||"未命名文档")}">
                            <span>📄 ${H(ye.content||"未命名文档")}</span>
                            <small style="color:var(--lv-lp-text-sub);font-size:10px;">${ye.id.slice(0,15)}</small>
                        </button>
                    `).join(""),N.querySelectorAll(".lv-qw-doc-item").forEach(ye=>{ye.addEventListener("click",()=>{let Ee=ye.getAttribute("data-doc-id")||"",se=ye.getAttribute("data-doc-title")||"";h({id:Ee,content:se}),O()})})):N.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">未找到相关文档</div>'}catch{N&&(N.innerHTML='<div style="text-align:center;padding:12px;font-size:11.5px;color:var(--lv-lp-text-sub);">搜索失败</div>')}}},X=null;T?.addEventListener("input",()=>{X&&Ce(X),X=f.setTimeout(()=>{re(T.value)},120)}),p.appendChild(x),re(""),f.setTimeout(()=>T?.focus(),40)};R.querySelector(".lv-qw-pick-doc-btn")?.addEventListener("click",()=>{ce(6),U(h=>{w=h.id,b=h.content,qe({lifeLogDocumentId:w,lifeLogDocumentTitle:b}),z(),D.capsule({source:"LifeLog",message:`已设定指定文档为《${h.content}》`,duration:2200,archive:!1})})});let V=R.querySelector(".lv-qw-hidden-file-input"),d=R.querySelector(".lv-qw-attach-list"),A=R.querySelectorAll(".lv-qw-mode-pill");A.forEach(h=>{h.addEventListener("click",()=>{let p=h.getAttribute("data-attach-mode");p&&p!==I&&(I=p,A.forEach(k=>k.classList.toggle("is-active",k.getAttribute("data-attach-mode")===p)),qe({quickNoteAttachMode:p}),M.forEach(k=>{k.mode=p}),B(),ce(6),D.capsule({source:"LifeLog",message:p==="assets"?"已切换：存入知识库 (assets 跨端漫游)":"已切换：插入对应链接 (file:// 本地直链)",duration:1800,archive:!1}))})});let B=()=>{if(d){if(M.length===0){d.style.display="none",d.innerHTML="",Z();return}d.style.display="flex",d.innerHTML=M.map(h=>`
            <div class="lv-qw-attach-chip" data-att-id="${h.id}">
                ${h.previewUrl?`<img class="lv-qw-attach-thumb" src="${h.previewUrl}" alt="${H(h.name)}" />`:`<span style="font-size:14px;">${h.type==="video"?"📹":"📎"}</span>`}
                <span class="lv-qw-attach-name" title="${H(h.name)}">${H(h.name)}</span>
                <small class="lv-qw-attach-size">${h.sizeStr}</small>
                <button type="button" class="lv-qw-item-mode-btn" data-toggle="${h.id}" title="点击切换此文件的插入模式">${h.mode==="assets"?"💾 知识库":"🔗 本地链"}</button>
                <button type="button" class="lv-qw-attach-remove" data-del="${h.id}" title="移除附件">✕</button>
            </div>
        `).join(""),d.querySelectorAll("[data-toggle]").forEach(h=>{h.addEventListener("click",p=>{p.stopPropagation();let k=h.getAttribute("data-toggle"),x=M.find(T=>T.id===k);x&&(x.mode=x.mode==="assets"?"local-link":"assets",B())})}),d.querySelectorAll("[data-del]").forEach(h=>{h.addEventListener("click",p=>{p.stopPropagation();let k=h.getAttribute("data-del"),x=M.findIndex(T=>T.id===k);if(x>=0){let T=M[x];if(T){if(T.previewUrl)try{URL.revokeObjectURL(T.previewUrl)}catch{}typeof T.uploadedAssetPath=="string"&&T.uploadedAssetPath.startsWith("/data/assets/lv-lifelog-")&&fe("/api/file/removeFile",{path:T.uploadedAssetPath}).catch(()=>{})}M.splice(x,1),B()}})}),Z()}},L=h=>{for(let p of h){let k=p.type.startsWith("image/")?"image":p.type.startsWith("video/")?"video":"file",x=String(p.path||""),T=p.size>1024*1024?`${(p.size/(1024*1024)).toFixed(1)}MB`:`${Math.round(p.size/1024)}KB`,N=k==="image"?URL.createObjectURL(p):void 0;M.push({id:`att-${Q.now()}-${Math.random().toString(36).slice(2,6)}`,file:p,name:p.name,sizeStr:T,type:k,mode:I,localPath:x,previewUrl:N})}B(),ce(8)};R.querySelector(".lv-qw-btn-img")?.addEventListener("click",()=>{V&&(V.accept="image/*",V.click())}),R.querySelector(".lv-qw-btn-video")?.addEventListener("click",()=>{V&&(V.accept="video/*",V.click())}),R.querySelector(".lv-qw-btn-file")?.addEventListener("click",()=>{V&&(V.accept="*/*",V.click())}),V?.addEventListener("change",()=>{V.files?.length&&(L(Array.from(V.files)),V.value="")}),E?.addEventListener("dragover",h=>{h.preventDefault(),E.classList.add("is-dragover")}),E?.addEventListener("dragleave",()=>{E.classList.remove("is-dragover")}),E?.addEventListener("drop",h=>{h.preventDefault(),E.classList.remove("is-dragover"),h.dataTransfer?.files?.length&&(L(Array.from(h.dataTransfer.files)),D.capsule({source:"LifeLog",message:`📎 已拖入 ${h.dataTransfer.files.length} 个文件`,duration:1800,archive:!1}))}),E?.addEventListener("paste",h=>{let p=h;p.clipboardData?.files?.length&&(L(Array.from(p.clipboardData.files)),D.capsule({source:"LifeLog",message:"📎 已添加剪贴板文件",duration:1800,archive:!1}))}),R.querySelector(".lv-qw-tags-row")?.addEventListener("click",h=>{let p=h.target?.closest(".lv-qw-tag-chip");if(!p||!E)return;let k=p.getAttribute("data-insert")||"";ce(6);let x=k;if(k==="time")x=`${String(new Q().getHours()).padStart(2,"0")}:${String(new Q().getMinutes()).padStart(2,"0")} `;else if(k==="date"){let O=new Q;x=`${O.getFullYear()}-${String(O.getMonth()+1).padStart(2,"0")}-${String(O.getDate()).padStart(2,"0")} `}else k==="doclink"&&t&&(x=`[《${t.title}》](siyuan://blocks/${t.id}) `);let T=E.selectionStart??E.value.length,N=E.selectionEnd??E.value.length;E.value=E.value.slice(0,T)+x+E.value.slice(N),E.selectionStart=E.selectionEnd=T+x.length,E.dispatchEvent(new Ae("input")),E.focus();try{e?.setItem(et,E.value)}catch{}});let C=e?.getItem(et);if(C&&E&&(E.value=C,W)){let h=Number(e?.getItem(St)||0),p=W.querySelector(".lv-qw-draft-hint-text")||W.querySelector("span");if(p&&h>0){let k=new Q(h);p.textContent=`🌱 已恢复未保存草稿 · 存于 ${String(k.getHours()).padStart(2,"0")}:${String(k.getMinutes()).padStart(2,"0")}`}W.style.display="flex"}R.addEventListener("click",h=>{h.target?.closest(".lv-qw-undo-btn")&&(h.stopPropagation(),So(hn(),"LifeLog",()=>{let k=R?.querySelector(".lv-qw-recent-strip");k&&(k.outerHTML=S())}))}),R.querySelector(".lv-qw-draft-clear")?.addEventListener("click",()=>{ae();try{e?.removeItem(et),e?.removeItem(St)}catch{}E&&(E.value="",E.dispatchEvent(new Ae("input"))),ae(),W&&(W.style.display="none"),E?.focus()}),R.addEventListener("click",h=>{let p=h.target?.closest("img.lv-qw-attach-thumb");if(p?.src){h.stopPropagation(),ce(6);let k=g.createElement("div");k.className="lv-qw-lightbox",k.style.cssText="position:fixed;inset:0;z-index:1150;background:rgba(0,0,0,0.85);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;cursor:zoom-out;animation:lvNoticeFadeIn .15s ease-out;",k.innerHTML=`<img src="${H(p.src)}" style="max-width:92vw;max-height:88vh;object-fit:contain;border-radius:8px;box-shadow:0 12px 36px rgba(0,0,0,0.5);" /><button type="button" class="lv-qw-lightbox-close" aria-label="关闭图片" title="关闭 (Esc)" style="position:absolute;top:16px;right:20px;font-size:24px;color:#fff;background:transparent;border:none;cursor:pointer;padding:8px;min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;">✕</button>`;let x=()=>{k.remove()};k.addEventListener("click",x),g.body.appendChild(k)}});let Z=()=>{if(!oe)return;let h=M.filter(T=>T.type==="image").length,p=M.filter(T=>T.type!=="image").length,k=[];h&&k.push(`📷×${h}`),p&&k.push(`📎×${p}`);let x=k.length?` ${k.join(" ")}`:"";oe.textContent=`${$()} ${r}：${E?.value?.trim()||"..."}${x}`};Z();let Y=()=>{let p=F?.querySelector(".lv-qw-add-cat-input")?.value?.trim();a=!1,p&&(o.includes(p)||(o.push(p),qe({lifeLogCategories:o})),r=p,ce(8)),F&&(F.innerHTML=_()),Z(),E?.focus()};F?.addEventListener("keydown",h=>{let p=h;p.isComposing||p.keyCode===229||F.querySelector(".lv-qw-add-cat-input")&&(p.key==="Enter"?(p.preventDefault(),p.stopPropagation(),Y()):p.key==="Escape"&&(p.preventDefault(),p.stopPropagation(),a=!1,F.innerHTML=_(),E?.focus()))}),F?.addEventListener("click",h=>{let p=h.target;if(p?.closest(".lv-qw-add-cat-btn")){ce(8),a=!0,F.innerHTML=_(),f.setTimeout(()=>F.querySelector(".lv-qw-add-cat-input")?.focus(),20);return}if(p?.closest(".lv-qw-add-cat-confirm")){Y();return}if(p?.closest(".lv-qw-add-cat-cancel")){a=!1,F.innerHTML=_(),E?.focus();return}let k=p?.closest(".lv-qw-cat-del");if(k){h.stopPropagation();let T=k.getAttribute("data-del-cat"),N=T?o.indexOf(T):-1;N!==-1&&o.length>1&&(o.splice(N,1),r===T&&(r=o[0]||"日记"),qe({lifeLogCategories:o}),F.innerHTML=_(),Z(),ce(6));return}let x=p?.closest(".lv-qw-cat-chip");x&&(F.querySelectorAll(".lv-qw-cat-chip").forEach(T=>T.classList.remove("active")),x.classList.add("active"),r=x.getAttribute("data-cat")||"日记",ce(6),Z())}),ne?.addEventListener("click",h=>{let p=h.target?.closest(".lv-qw-time-chip");p&&(ne.querySelectorAll(".lv-qw-time-chip").forEach(k=>k.classList.remove("active")),p.classList.add("active"),i=parseInt(p.getAttribute("data-offset")||"0",10),ce(6),Z())}),E?.addEventListener("keydown",h=>{if(!(h.isComposing||h.keyCode===229)&&h.key==="Tab"&&!h.shiftKey){h.preventDefault();let p=E.selectionStart??E.value.length,k=E.selectionEnd??E.value.length;E.value=E.value.slice(0,p)+"  "+E.value.slice(k),E.selectionStart=E.selectionEnd=p+2,E.dispatchEvent(new Ae("input"))}}),E?.addEventListener("input",()=>{G(),Z()})}function Rn(n="topbar"){if(typeof g>"u")return;ge(),ue();let t=n,e=nt({icon:"⚙️",title:"小驴罗盘与全生态统一设置",badgeHtml:'<span class="lv-qw-badge">通用调度中枢</span>',bodyHtml:`
            <div class="lv-cfg-container" style="display:flex;width:100%;height:100%;min-height:0;flex:1 1 auto;">
                <div class="lv-cfg-sidebar"></div>
                <div class="lv-cfg-panel"></div>
            </div>
        `,primaryLabel:"保存并关闭",onSave:async(v,y)=>{y(),D.capsule({source:"罗盘设置",message:"✓ 设置已全部保存生效",duration:2200,level:"success",archive:!1})}});if(!e)return;let o=e.querySelector(".lv-qw-card");o&&(o.style.width="min(760px, 94vw)",o.style.maxWidth="760px",o.style.height="min(560px, 86vh)",o.style.maxHeight="560px",o.style.display="flex",o.style.flexDirection="column");let l=e.querySelector(".lv-qw-body");l&&(l.style.flex="1 1 auto",l.style.minHeight="0",l.style.padding="0",l.style.display="flex",l.style.overflow="hidden");let r=e.querySelector(".lv-qw-tip"),s=v=>{r&&(r.textContent=v||"✓ 已实时自动保存",r.style.color="var(--lv-lp-accent, #2563eb)",r.style.fontWeight="600",f.setTimeout(()=>{r&&(r.textContent=Ne()?"点「保存并关闭」退出 · 修改已实时生效":"修改实时生效 · Esc 或点「保存并关闭」退出",r.style.color="",r.style.fontWeight="")},2200))},i=(v,y,E)=>{let P=b.find(J=>J.id===v);P&&P.render(y,E)},a=v=>{let y=ze.getEnabledActions(!0).filter(P=>P.installed!==!1&&!P.destructive&&P.id!=="delete-block");return[`<option value="none" ${v==="none"?"selected":""}>🚫 关闭双击（仅单击展开菜单）</option>`,...y.map(P=>`<option value="${H(P.id)}" ${P.id===v?"selected":""}>${H(P.glyph||"⚡")} ${H(P.label)}</option>`)].join("")},u={"siyuan-checkin":"小驴打卡","siyuan-home":"小驴管家","siyuan-contacts":"小驴人脉","siyuan-glean":"小驴拾遗","siyuan-lv-cards":"小驴闪卡","siyuan-exam":"小驴考试","xiaolv-common":"小驴常用","siyuan-speed-switch":"小驴雷切"},c=()=>{let v=q.getLvEcosystemToggles(),y=Object.entries(u).map(([E,P])=>{let J=v.aiSharedKeyAllowedPlugins?.[E]!==!1;return`<label style="display:inline-flex;align-items:center;gap:4px;font-size:11px;padding:2px 7px;border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));background:var(--lv-lp-card-bg,#fff);cursor:pointer;">
                <input type="checkbox" class="lv-eco-ai-plugin-allow" data-plugin-id="${H(E)}" ${J?"checked":""} />
                <span>${H(P)}</span>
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
                    <div style="display:flex;flex-wrap:wrap;gap:5px;">${y}</div>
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
        `},w=(v,y)=>{v.querySelectorAll(".lv-eco-toggle").forEach(E=>{E.addEventListener("change",()=>{let P=E.getAttribute("data-key");if(!P)return;let J=!!E.checked;if(q.setLvEcosystemToggles({[P]:J}),P==="blockAssistant")try{ze.setEnabled(J)}catch{}y("✓ 生态总控开关已更新")})}),v.querySelectorAll(".lv-eco-ai-plugin-allow").forEach(E=>{E.addEventListener("change",()=>{let P=E.getAttribute("data-plugin-id");if(!P)return;let ae={...q.getLvEcosystemToggles().aiSharedKeyAllowedPlugins||{},[P]:!!E.checked};q.setLvEcosystemToggles({aiSharedKeyAllowedPlugins:ae}),y("✓ 共享 AI Key 插件授权已更新")})}),v.querySelector(".lv-eco-open-vault-wizard-btn")?.addEventListener("click",()=>{q.openVaultRestoreWizard?.()})},b=[{id:"topbar",title:"顶栏与罗盘",icon:"📌",render:(v,y)=>{let E=Se(),P=E.getItems(),J=ze.isEnabled(),ae=ze.getDoubleClickActionId();v.innerHTML=c()+`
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
                                <input type="checkbox" class="lv-cfg-block-assistant-toggle" ${J?"checked":""} />
                                <span class="lv-cfg-block-assistant-state">${J?"已启用":"已停用"}</span>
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
                        ${P.map((F,ne)=>{let W=H(F.id),ee=H(F.fullName&&!F.fullName.includes("<")?F.fullName:F.name||F.id),le=Ge(F.id,F.color),ve=Gt(F.id,16),he=ne===0,me=ne===P.length-1;return`
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));flex-wrap:wrap;">
                                    <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 160px;">
                                        <span style="color:${le};display:inline-flex;align-items:center;flex-shrink:0;">${ve}</span>
                                        <div style="display:flex;flex-direction:column;gap:1px;min-width:0;">
                                            <strong style="font-size:13px;color:var(--lv-lp-text);">${ee}</strong>
                                            <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${H(F.desc||"")}</span>
                                        </div>
                                    </div>
                                    <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                                        <button type="button" class="lv-qw-tag-chip lv-cfg-order-up-btn" data-order-id="${W}" title="上移磁贴" aria-label="上移" ${he?"disabled":""} style="padding:3px 7px;font-size:11px;min-width:26px;opacity:${he?"0.4":"1"};">↑</button>
                                        <button type="button" class="lv-qw-tag-chip lv-cfg-order-down-btn" data-order-id="${W}" title="下移磁贴" aria-label="下移" ${me?"disabled":""} style="padding:3px 7px;font-size:11px;min-width:26px;opacity:${me?"0.4":"1"};">↓</button>
                                        <select class="lv-cfg-state-select" data-plugin-id="${W}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);padding:4px 8px;border-radius:6px;font-size:12px;cursor:pointer;flex-shrink:0;max-width:155px;">
                                            <option value="docked" ${F.state==="docked"?"selected":""}>📥 仅在罗盘坞内 (顶栏隐藏)</option>
                                            <option value="pinned" ${F.state==="pinned"?"selected":""}>📌 置顶在外 (顶栏+坞内同时显示)</option>
                                            <option value="hidden" ${F.state==="hidden"?"selected":""}>👁️ 彻底隐藏 (仅快捷键唤醒)</option>
                                        </select>
                                    </div>
                                </div>
                            `}).join("")}
                    </div>
                `,w(v,y);let te=v.querySelector(".lv-cfg-block-assistant-toggle"),G=v.querySelector(".lv-cfg-block-assistant-state"),R=F=>{te&&(te.checked=F),G&&(G.textContent=F?"已启用":"已停用")};if(te?.addEventListener("change",()=>{let F=!!te.checked;ze.setEnabled(F),R(F),y(F?"✓ 已启用块助手":"✓ 已停用并清理块助手")}),typeof f<"u"){let F=ne=>{if(!v.isConnected){f.removeEventListener("lv-block-assistant-toggle",F);return}let W=ne?.detail?.enabled;R(typeof W=="boolean"?W:ze.isEnabled())};f.addEventListener("lv-block-assistant-toggle",F)}let oe=v.querySelector(".lv-cfg-ba-dblclick-select");oe?.addEventListener("change",()=>{let F=ze.setDoubleClickActionId(oe.value);oe.value=F,y(F==="none"?"✓ 已关闭胶囊双击触发":"✓ 双击触发动作已保存")}),v.querySelectorAll(".lv-cfg-state-select").forEach(F=>{F.addEventListener("change",()=>{let ne=F.getAttribute("data-plugin-id"),W=F.value;ne&&(W==="pinned"||W==="docked"||W==="hidden")&&(E.setPluginState(ne,W),Xe(),y("✓ 图标状态已更新"))})}),v.querySelectorAll(".lv-cfg-order-up-btn").forEach(F=>{F.addEventListener("click",()=>{let ne=F.getAttribute("data-order-id");ne&&E.movePluginOrder?.(ne,"up")&&(i("topbar",v,y),y("✓ 磁贴已上移"))})}),v.querySelectorAll(".lv-cfg-order-down-btn").forEach(F=>{F.addEventListener("click",()=>{let ne=F.getAttribute("data-order-id");ne&&E.movePluginOrder?.(ne,"down")&&(i("topbar",v,y),y("✓ 磁贴已下移"))})}),v.querySelector(".lv-cfg-reset-order-btn")?.addEventListener("click",()=>{E.resetPluginOrder?.(),i("topbar",v,y),y("✓ 已恢复默认顺序")}),v.querySelector(".lv-cfg-all-pinned-btn")?.addEventListener("click",()=>{E.getItems().forEach(F=>E.setPluginState(F.id,"pinned")),Xe(),i("topbar",v,y),y("✓ 已全部平铺至顶栏")}),v.querySelector(".lv-cfg-all-docked-btn")?.addEventListener("click",()=>{E.getItems().forEach(F=>E.setPluginState(F.id,"docked")),Xe(),i("topbar",v,y),y("✓ 已全部收敛至罗盘")})}},{id:"block-assistant",title:"块助手",icon:"🧩",render:(v,y)=>{let E=ze.isEnabled(),P=ze.getDoubleClickActionId();v.innerHTML=`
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
                                ${a(P)}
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
                `;let J=v.querySelector(".lv-cfg-block-assistant-toggle"),ae=v.querySelector(".lv-cfg-block-assistant-state");J?.addEventListener("change",()=>{let G=!!J.checked;ze.setEnabled(G),ae&&(ae.textContent=G?"已启用":"已停用"),y(G?"✓ 已启用块助手":"✓ 已停用并清理块助手")});let te=v.querySelector(".lv-cfg-ba-dblclick-select");te?.addEventListener("change",()=>{let G=ze.setDoubleClickActionId(te.value);te.value=G,y(G==="none"?"✓ 已关闭胶囊双击触发":"✓ 双击触发动作已保存")}),v.querySelector(".lv-cfg-open-ba-store-btn")?.addEventListener("click",()=>{ze.openStoreDialog({onConfigChange:()=>{v.isConnected&&i("block-assistant",v,y)}})})}},{id:"workspace",title:"极速工作台",icon:"⚡",render:(v,y)=>{let E=je(),P=uo(),J=ut(),ae=E.lifeLogCategories||bn,te=["日记","工作","家庭","思考","记录","读书","复盘","灵感","健康"];v.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);">
                        ⚡ <strong>极速工作台与随手记</strong>：全局快捷键 N (一键记事)、L (叶归 LifeLog)、V (剪贴入库) 以及手机端悬浮球的核心配置。
                    </div>
                    <div style="display:flex;flex-direction:column;gap:12px;">
                        <div style="display:flex;flex-direction:column;gap:6px;">
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);">LifeLog 分类流（逗号分隔）</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">点击下方常用标签可直接追加</span>
                            </div>
                            <input type="text" class="lv-cfg-lifelog-cats b3-text-field" value="${H(ae.join(", "))}" style="font-size:12px;padding:6px 10px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);" />
                            <div class="lv-cfg-cat-chips" style="display:flex;gap:5px;flex-wrap:wrap;margin-top:2px;">
                                ${te.map(W=>`<button type="button" class="lv-qw-tag-chip lv-cfg-add-cat-btn" data-cat="${H(W)}" style="padding:2px 7px;font-size:11px;${ae.includes(W)?"background:var(--lv-lp-accent-soft);color:var(--lv-lp-accent);font-weight:600;":""}">${H(W)}</button>`).join("")}
                            </div>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">日记目标笔记本</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">新写日记或追加 LifeLog 时默认定位的笔记本</span>
                            </div>
                            <select class="lv-cfg-nb-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                <option value="">✨ 自动识别默认日记本</option>
                                ${E.lifeLogNotebookId?`<option value="${H(E.lifeLogNotebookId)}" selected>📔 已选笔记本</option>`:""}
                            </select>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">📔 日记小驴记录区默认折叠</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">默认展开；开启后各插件新写入当日日记的「🐴 小驴记录」分区自动默认折叠</span>
                            </div>
                            <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;flex-shrink:0;font-size:12px;font-weight:600;color:var(--lv-lp-text);">
                                <input type="checkbox" class="lv-cfg-diary-zone-fold-toggle" ${P.defaultFolded?"checked":""} />
                                <span class="lv-cfg-diary-zone-fold-state">${P.defaultFolded?"默认折叠":"默认展开"}</span>
                            </label>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">标题级别：四级(默认)/三级</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">当日日记「🐴 小驴记录」分区的标题层级（已移动位置或既有分区保持原位置不重复创建）</span>
                            </div>
                            <select class="lv-cfg-diary-zone-level-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                <option value="4" ${P.headingLevel===4?"selected":""}>四级标题 #### 🐴 小驴记录（默认）</option>
                                <option value="3" ${P.headingLevel===3?"selected":""}>三级标题 ### 🐴 小驴记录</option>
                            </select>
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">手机端罗盘入口形态</strong>
                                <span style="font-size:11px;color:var(--lv-lp-text-sub);">移动端思源上的入口呈现（双击悬浮球可瞬发闪记）</span>
                            </div>
                            <select class="lv-cfg-mobile-mode-select" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text);padding:5px 10px;border-radius:6px;font-size:12px;cursor:pointer;max-width:240px;">
                                <option value="both" ${J==="both"?"selected":""}>🔘 悬浮球 + 顶栏按钮 (推荐)</option>
                                <option value="ball" ${J==="ball"?"selected":""}>🎯 仅悬浮球</option>
                                <option value="topbar" ${J==="topbar"?"selected":""}>📌 仅顶栏按钮</option>
                                <option value="none" ${J==="none"?"selected":""}>🙈 隐藏手机端入口</option>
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
                `;let G=v.querySelector(".lv-cfg-lifelog-cats"),R=()=>{if(!G)return;let W=G.value.split(/[,，]/).map(ee=>ee.trim()).filter(Boolean);W.length>0&&(qe({lifeLogCategories:W}),y("✓ 分类已保存"))};G?.addEventListener("change",R),v.querySelectorAll(".lv-cfg-add-cat-btn").forEach(W=>{W.addEventListener("click",()=>{let ee=W.getAttribute("data-cat");if(!ee||!G)return;let le=G.value.split(/[,，]/).map(ve=>ve.trim()).filter(Boolean);le.includes(ee)||(le.push(ee),G.value=le.join(", "),R(),i("workspace",v,y))})});let oe=v.querySelector(".lv-cfg-diary-zone-fold-toggle"),F=v.querySelector(".lv-cfg-diary-zone-fold-state");oe?.addEventListener("change",()=>{let W=!!oe.checked;fo({defaultFolded:W}),F&&(F.textContent=W?"默认折叠":"默认展开"),y(W?"✓ 日记小驴记录区已设为默认折叠":"✓ 日记小驴记录区已设为默认展开")}),v.querySelector(".lv-cfg-diary-zone-level-select")?.addEventListener("change",W=>{let ee=Number(W.target.value)===3?3:4;fo({headingLevel:ee}),y(`✓ 小驴记录区标题级别已设为${ee===3?"三级":"四级"}`)});let ne=v.querySelector(".lv-cfg-nb-select");ne&&(mn(ne,E.lifeLogNotebookId),ne.addEventListener("change",()=>{let W=ne.value.trim();qe({lifeLogNotebookId:W||void 0,diaryNotebookId:W||void 0,quickNoteNotebookId:W||void 0}),y("✓ 目标日记本已更新")})),v.querySelector(".lv-cfg-mobile-mode-select")?.addEventListener("change",W=>{let ee=W.target.value;(ee==="both"||ee==="ball"||ee==="topbar"||ee==="none")&&(un(ee),y("✓ 手机端入口已保存"))}),v.querySelector(".lv-cfg-attach-mode-select")?.addEventListener("change",W=>{let ee=W.target.value;qe({quickNoteAttachMode:ee}),y("✓ 附件存储策略已保存")})}},{id:"appearance",title:"动态与庆祝",icon:"🎨",render:v=>{v.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);margin-bottom:8px;">
                        🎨 <strong>全生态动态与庆祝效果</strong>：集中管理减弱动态效果与关闭庆祝撒花，对本机全部小驴插件生效，各单插件不再重复设置。
                    </div>
                    <div class="lv-cfg-uiprefs-mount"></div>
                `;let y=v.querySelector(".lv-cfg-uiprefs-mount"),E=typeof f<"u"&&f.LvUiPrefs||null;y&&E&&typeof E.createLvUiPrefsSection=="function"?y.appendChild(E.createLvUiPrefsSection({scope:"ecosystem"})):y&&(y.innerHTML=`
                        <div style="padding:16px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:12px;color:var(--lv-lp-text-sub);">
                            已接入全生态统一偏好键（lv_ui_prefs_v1），支持动效总档（完整/精简/关闭）与庆祝效果自主配置。
                        </div>
                    `)}},{id:"ai",title:"AI 调度中枢",icon:"🤖",render:(v,y)=>{try{ta().getConfig()}catch{}let E=typeof f<"u"&&f.loadAiRouterConfig||null,P=typeof f<"u"&&f.saveAiRouterConfig||null,J=()=>typeof E=="function"?E():{enableSiyuan:!0,enableRuleFallback:!0,publicFree:{enabled:!1},ollama:{enabled:!0,baseUrl:"http://127.0.0.1:11434"}},ae=G=>{let R=J(),oe=R.preferredProvider||"auto",F=typeof G?.buildAiWaterfallFlowchartHtml=="function"?G.buildAiWaterfallFlowchartHtml(oe):"",ne=typeof G?.buildAiTierCardsHtml=="function"?G.buildAiTierCardsHtml(R,!1):"";v.innerHTML=`
                        <div class="lv-ai-hub-container">
                            <div style="background:rgba(124,58,237,0.06);border:1px solid rgba(124,58,237,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text);">
                                🤖 <strong>全生态统一 AI 调度中枢</strong>：在此配置一次，闪卡拟题、考试分析、打卡解析、罗盘对账等 8 大官方插件<strong>全域即刻生效</strong>。默认五级智能阶梯切换（思源智能体 ➔ 自配密钥 ➔ 本地 Ollama ➔ 免费通道 ➔ 离线规则）。
                            </div>
                            ${F}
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
                            ${ne}
                        </div>
                    `;let W=()=>{if(typeof E!="function"||typeof P!="function")return;let ee=E(),le=v.querySelector(".lv-cfg-ai-pref-provider")?.value||"auto",ve=v.querySelector(".lv-cfg-ai-custom-url")?.value.trim()||void 0,he=v.querySelector(".lv-cfg-ai-custom-key"),me=he?.value.trim()||"",z=v.querySelector(".lv-cfg-ai-custom-model")?.value.trim()||void 0,U=v.querySelector(".lv-cfg-ai-ollama-url")?.value.trim()||void 0,V=!!v.querySelector(".lv-cfg-ai-public-free-toggle")?.checked;if(me){let A=typeof f<"u"&&f.saveTier2SecretToHost||null;(typeof A=="function"?Promise.resolve(A(me)):Qn(me)).then(L=>{if(L?.ok){try{if(typeof Ie<"u"){let Z=Ie.getItem("lv_ai_router_config_v1");if(Z){let Y=JSON.parse(Z);Y?.userCustom&&"apiKey"in Y.userCustom&&(delete Y.userCustom.apiKey,Y.userCustom.hasSecret=!0,Ie.setItem("lv_ai_router_config_v1",JSON.stringify(Y)))}}}catch{}let C=E();C?.userCustom&&delete C.userCustom.apiKey,C.userCustom={...C.userCustom||{},hasSecret:!0,secretSlot:"lv_ai_secret_tier2_apikey"},P(C),he&&(he.value="",he.placeholder="•••••••• (已安全存入思源密钥库，留空保持不变)",he.setAttribute("data-has-secret","true"))}}).catch(()=>{})}let d=!!(typeof f<"u"&&f.hasTier2SecretConfigured?.());ee.preferredProvider=le==="auto"?void 0:le,ee.userCustom={...ee.userCustom||{},baseUrl:ve,model:z,hasSecret:d,secretSlot:"lv_ai_secret_tier2_apikey"},delete ee.userCustom.apiKey,ee.ollama={...ee.ollama||{},baseUrl:U},ee.publicFree={...ee.publicFree||{},enabled:V},P(ee)};G?.attachAiHubEventListeners?.(v,W,y)},te=q.getAiHubUi?.();if(te&&typeof te.buildAiWaterfallFlowchartHtml=="function"){ae(te);return}if(v.innerHTML=`
                    <div class="lv-ai-hub-container">
                        <div style="background:rgba(124,58,237,0.06);border:1px solid rgba(124,58,237,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text);">
                            🤖 <strong>全生态统一 AI 调度中枢</strong>：在此配置一次，闪卡拟题、考试分析、打卡解析、罗盘对账等 8 大官方插件<strong>全域即刻生效</strong>。默认五级智能阶梯切换（思源智能体 ➔ 自配密钥 ➔ 本地 Ollama ➔ 免费通道 ➔ 离线规则）。
                        </div>
                        <div class="lv-ai-hub-loading" style="padding:28px 16px;text-align:center;border-radius:10px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.12));color:var(--lv-lp-text-sub,#64748b);font-size:12.5px;">
                            ⏳ 正在加载 AI 调度中枢…
                        </div>
                    </div>
                `,typeof q.loadAiHubUi=="function")q.loadAiHubUi().then(G=>{if(!(!v.isConnected||t!=="ai"))if(G&&typeof G.buildAiWaterfallFlowchartHtml=="function")ae(G);else{let R=v.querySelector(".lv-ai-hub-loading");R&&(R.textContent="⚠️ AI 调度中枢分包暂不可用，请检查插件资源目录后重试。")}}).catch(()=>{if(!v.isConnected||t!=="ai")return;let G=v.querySelector(".lv-ai-hub-loading");G&&(G.textContent="⚠️ 暂无法加载 AI 调度中枢（离线或分包加载失败），请稍后重试。")});else{let G=v.querySelector(".lv-ai-hub-loading");G&&(G.textContent="⚠️ AI 调度中枢分包加载接口未就绪，请更新底座后重试。")}}},{id:"notice",title:"通知与免打扰",icon:"🔕",render:(v,y)=>{let E=rt(),P=cn(),J=D.getMutedCategories?D.getMutedCategories():[],ae=D.getHistory(),te=D.getUnreadCount();v.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);">
                        🔕 <strong>四级渐进降噪与长效免打扰</strong>：微动效 ➔ 瞬时微胶囊 ➔ 交互卡片 ➔ 静默留档。支持按分类长效静音或开启全局专注。
                    </div>
                    <div style="display:flex;flex-direction:column;gap:12px;">
                        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:13px;color:var(--lv-lp-text);display:block;">🌙 全局专注模式</strong>
                                <span style="font-size:11.5px;color:var(--lv-lp-text-sub);">${E?`当前处于专注模式（静音至 ${new Q(P).toTimeString().slice(0,5)}）`:"开启后全生态交互卡片与微胶囊将静音留存至历史，不打扰沉浸思考"}</span>
                            </div>
                            <button type="button" class="lv-qw-tag-chip lv-cfg-toggle-focus-btn" style="padding:4px 12px;font-size:12px;font-weight:600;${E?"color:#ef4444;background:rgba(239,68,68,0.08);":"color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);"}">
                                ${E?"退出专注模式":"开启专注模式"}
                            </button>
                        </div>
                        <div style="display:flex;flex-direction:column;gap:6px;">
                            <div style="display:flex;align-items:center;justify-content:space-between;">
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);">🔕 已设免打扰提醒分类 (${J.length})</strong>
                                ${J.length>0?'<button type="button" class="lv-qw-tag-chip lv-cfg-clear-all-mute-btn" style="padding:2px 8px;font-size:11px;color:#ef4444;">清空全部免打扰</button>':""}
                            </div>
                            ${J.length===0?`
                                <div style="padding:14px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));font-size:12px;color:var(--lv-lp-text-sub);text-align:center;">当前无任何被静音的分类，所有生态提醒均正常送达。</div>
                            `:`
                                <div style="display:flex;flex-direction:column;gap:4px;">
                                    ${J.map(G=>`
                                        <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));font-size:12px;">
                                            <div>
                                                <strong style="color:var(--lv-lp-text);">${H(G.category)}</strong>
                                                <span style="font-size:11px;color:var(--lv-lp-text-sub);margin-left:8px;">静音至 ${H(G.untilStr)}</span>
                                            </div>
                                            <button type="button" class="lv-qw-tag-chip lv-cfg-unmute-cat-btn" data-cat="${H(G.category)}" style="padding:2px 8px;font-size:11px;color:var(--lv-lp-accent);">解除静音</button>
                                        </div>
                                    `).join("")}
                                </div>
                            `}
                        </div>
                        <div style="display:flex;align-items:center;justify-content:space-between;padding-top:8px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));">
                            <div>
                                <strong style="font-size:12.5px;color:var(--lv-lp-text);display:block;">通知中心收件箱历史</strong>
                                <span style="font-size:11.5px;color:var(--lv-lp-text-sub);">已留存 ${ae.length} 条通知记录 · 其中 ${te} 条未读</span>
                            </div>
                            <div style="display:flex;gap:6px;">
                                <button type="button" class="lv-qw-tag-chip lv-cfg-mark-all-read-btn" style="padding:3px 9px;font-size:11.5px;color:var(--lv-lp-accent);">全部标记已读</button>
                                <button type="button" class="lv-qw-tag-chip lv-cfg-clear-history-btn" style="padding:3px 9px;font-size:11.5px;color:#ef4444;">清空历史记录</button>
                            </div>
                        </div>
                    </div>
                `,v.querySelector(".lv-cfg-toggle-focus-btn")?.addEventListener("click",()=>{if(rt())pn(),ce(8),y("已退出专注模式");else{let G=new Q,R=new Q(G);R.setHours(23,0,0,0),R.getTime()<=G.getTime()&&R.setTime(G.getTime()+2*36e5),dn(R.getTime()),ce(10),y(`已开启专注模式至 ${R.toTimeString().slice(0,5)}`)}i("notice",v,y),Pe()}),v.querySelectorAll(".lv-cfg-unmute-cat-btn").forEach(G=>{G.addEventListener("click",()=>{let R=G.getAttribute("data-cat");R&&(D.clearCategoryMute(R),y(`已恢复「${R}」正常提醒`),i("notice",v,y))})}),v.querySelector(".lv-cfg-clear-all-mute-btn")?.addEventListener("click",()=>{J.forEach(G=>D.clearCategoryMute(G.category)),y("已清空全部免打扰设置"),i("notice",v,y)}),v.querySelector(".lv-cfg-mark-all-read-btn")?.addEventListener("click",()=>{D.markAllRead(),y("已全部标为已读"),i("notice",v,y),Pe()}),v.querySelector(".lv-cfg-clear-history-btn")?.addEventListener("click",()=>{D.clearHistory(),y("已清空通知历史记录"),i("notice",v,y),Pe()})}},{id:"automation",title:"自动化联动",icon:"🔄",render:(v,y)=>{let E=Vt.getRules();v.innerHTML=`
                    <div style="background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.2);padding:10px 14px;border-radius:8px;font-size:12px;line-height:1.6;color:var(--lv-lp-text,#0f172a);">
                        🔄 <strong>跨插件智能自动化规则 (IFTTT)</strong>：罗盘统一纳管各插件注册的跨插件联动事件。
                    </div>
                    <div style="display:flex;flex-direction:column;gap:8px;">
                        ${E.length===0?`
                            <div style="padding:20px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px dashed var(--lv-lp-border,rgba(15,23,42,0.1));font-size:12px;color:var(--lv-lp-text-sub);text-align:center;">
                                暂无活跃的跨插件自动化规则。<br><span style="font-size:11px;opacity:0.8;">打卡、闪卡、拾遗等插件在启动并开启对应联动时，规则将在此自动聚合管控。</span>
                            </div>
                        `:E.map(P=>`
                            <label style="padding:9px 12px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;">
                                <div style="display:flex;flex-direction:column;gap:2px;min-width:0;">
                                    <strong style="font-size:13px;color:var(--lv-lp-text);">${H(P.name)}</strong>
                                    <span style="font-size:11px;color:var(--lv-lp-text-sub);">${H(P.desc||`${P.triggerSource} ➔ ${P.actionPlugin}`)}</span>
                                </div>
                                <input type="checkbox" class="lv-cfg-rule-toggle" data-rule-id="${H(P.id)}" ${P.enabled?"checked":""} style="cursor:pointer;flex-shrink:0;width:18px;height:18px;" />
                            </label>
                        `).join("")}
                    </div>
                `,v.querySelectorAll(".lv-cfg-rule-toggle").forEach(P=>{P.addEventListener("change",()=>{let J=P.getAttribute("data-rule-id");J&&(Vt.toggleRule(J,!!P.checked),y(P.checked?"✓ 规则已启用":"✓ 规则已停用"))})})}}],m=[...b,...qa],M=m.find(v=>v.id===t)||m[0];M&&(t=M.id);let I=e.querySelector(".lv-cfg-sidebar"),$=e.querySelector(".lv-cfg-panel"),_=()=>{I&&(I.innerHTML=m.map(v=>`
            <button type="button" class="lv-cfg-tab-btn ${v.id===t?"active":""}" data-cfg-tab="${v.id}">
                <span>${v.icon}</span>
                <span>${H(v.title)}</span>
                ${v.badge?`<span style="font-size:10px;padding:1px 5px;border-radius:10px;background:rgba(37,99,235,0.1);color:#2563eb;margin-left:auto;">${H(v.badge)}</span>`:""}
            </button>
        `).join(""),I.querySelectorAll(".lv-cfg-tab-btn").forEach(v=>{v.addEventListener("click",()=>{let y=v.getAttribute("data-cfg-tab");y&&y!==t&&(ce(6),t=y,_(),S())})}))},S=()=>{if(!$)return;$.innerHTML="";let v=m.find(y=>y.id===t)||m[0];v&&v.render($,s)};_(),S()}function On(){if(typeof g>"u")return;try{De?.pop?.("lv-sponsor-modal")}catch{}let n=g.getElementById("lv-sponsor-modal-mask");if(n)try{n.remove()}catch{}let e=`${q.resolveLvAssetBase?q.resolveLvAssetBase():"./"}lv-sponsor-card.png`,o=g.createElement("div");o.id="lv-sponsor-modal-mask",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-label","为小飞驴投喂 Token 算力"),o.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.58);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;animation:lvNoticeFadeIn 0.16s ease-out both;";let l=g.createElement("div");l.style.cssText="position:relative;background:var(--lv-lp-card-bg,#ffffff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));border-radius:18px;box-shadow:0 20px 48px -12px rgba(15,23,42,0.28);max-width:min(92vw,680px);max-height:min(92vh,840px);overflow-y:auto;padding:20px 22px;display:flex;flex-direction:column;align-items:center;gap:14px;box-sizing:border-box;",l.innerHTML=`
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
            <img class="lv-sponsor-img" src="${H(e)}" alt="小飞驴生态投喂 Token 赞助码" style="width:100%;max-width:620px;height:auto;display:block;border-radius:12px;" />
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;padding-top:2px;flex-wrap:wrap;gap:8px;">
            <span style="font-size:11px;color:var(--lv-lp-text-sub,#94a3b8);">📱 打开微信 / 支付宝 [扫一扫] 直接投喂 · 点击空白处或 Esc 键关闭</span>
            <button type="button" class="lv-pop-sub-btn lv-sponsor-done-btn" style="padding:5px 16px;font-size:12px;font-weight:600;border-radius:8px;background:var(--lv-lp-panel-bg,#f1f5f9);color:var(--lv-lp-text,#0f172a);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));cursor:pointer;">✕ 关闭</button>
        </div>
    `;let r=l.querySelector(".lv-sponsor-img"),s=l.querySelector(".lv-sponsor-img-box");r&&s&&r.addEventListener("error",()=>{s.innerHTML=`<div style="padding:20px;text-align:center;font-size:13px;line-height:1.7;color:var(--lv-lp-text,#0f172a);">感谢支持小飞驴生态！暂未加载赞助二维码，欢迎加入官方交流反馈群 <strong>${H(Oe)}</strong> 或联系邮箱 <strong>${H(Bt)}</strong>。</div>`}),o.appendChild(l),g.body.appendChild(o);let i=null,a=!1,u=w=>{if(!(w.isComposing||w.keyCode===229)&&w.key==="Escape"){if(w.defaultPrevented)return;let b=De?.top?.();if(b&&b.id!=="lv-sponsor-modal")return;w.preventDefault?.(),w.stopPropagation?.(),w.stopImmediatePropagation?.(),c()}},c=()=>{try{i?.()}catch{}i=null;try{De?.pop?.("lv-sponsor-modal")}catch{}if(a){a=!1;try{g.removeEventListener("keydown",u,!0)}catch{}}try{o.remove()}catch{}};typeof De?.push=="function"?i=De.push({id:"lv-sponsor-modal",type:"dialog",layer:"modal",dismiss:()=>(c(),!0)}):(a=!0,g.addEventListener("keydown",u,!0)),wt(o,c),l.querySelector(".lv-sponsor-close-btn")?.addEventListener("click",c),l.querySelector(".lv-sponsor-done-btn")?.addEventListener("click",c)}function Oo(){try{let n=typeof globalThis<"u"?globalThis:null,t=typeof f<"u"?f:null,e=typeof n?.require=="function"?n.require:typeof t?.require=="function"?t.require:null;if(typeof e=="function")try{let l=e("siyuan");if(l)return l}catch{}let o=kt("siyuan");if(o)return o;if(n?.siyuan)return n.siyuan;if(t?.siyuan)return t.siyuan}catch{}return null}async function tr(n){if(!n||!n.notebookId)return!1;try{let e=Oo()?.openDocTreeMenu;if(typeof e=="function")return!!await e({items:[{notebookId:n.notebookId,id:n.docId}],position:n.position})}catch(t){console.warn("[lvKit] showDocTreeNativeMenu 调用失败:",t)}return!1}async function nr(n){try{let e=Oo()?.openAssetPicker;if(typeof e=="function"){let o=await e(n||{});return o&&typeof o.path=="string"?{path:o.path}:null}}catch(t){console.warn("[lvKit] openNativeAssetPicker 调用失败:",t)}return null}function Fn(){let n=Oe;try{let l=(typeof _e<"u"?_e:null)||(typeof f<"u"?f.navigator:null);l&&l.clipboard&&typeof l.clipboard.writeText=="function"&&l.clipboard.writeText(n).catch(()=>{})}catch{}let t="tencent://groupwpa/?subcmd=all&param=7B2267726F757055696E223A3837313730373733352C2274696D655374616D70223A313533353435333830307D",e=`https://qm.qq.com/cgi-bin/qm/qr?k=1&jump_from=webapi&authKey=1&group_code=${n}`,o=!1;try{let l=kt("electron");if(!l&&typeof f<"u"&&f.require)try{l=f.require("electron")}catch{}let r=l?.shell||(f?.require?f.require("electron")?.shell:null);r&&typeof r.openExternal=="function"&&(r.openExternal(t).catch(()=>{r.openExternal(e).catch(()=>{})}),o=!0)}catch{}if(!o&&typeof f<"u")try{let l=g.createElement("iframe");l.style.display="none",l.src=t,g.body.appendChild(l),we(()=>{try{l.remove()}catch{}},2e3)}catch{try{f.open(t,"_blank")}catch{}}D.capsule({source:"小驴罗盘",message:`✓ 已复制 QQ 群号 ${n}，正在呼起 QQ 客户端申请加群…`,duration:3500,level:"success",archive:!1})}let dt="",Dt=0,ln=[],Fo=0;async function Nt(n=!1,t){let e=Q.now();if(!n&&!t&&ln.length>0&&e-Fo<3e4)return ln;let o=t??fe;try{let l=await o("/api/notebook/lsNotebooks",{}),r=l?.data?.notebooks;if(l&&l.code===0&&Array.isArray(r)){let s=r.filter(i=>i&&i.id&&!i.closed).map(i=>({id:String(i.id).trim(),name:String(i.name||i.id)}));return!t&&s.length>0&&(ln=s,Fo=e),s}}catch{}return null}async function Pt(n=!1,t){let e=await Nt(n,t);return e!==null?e:t?[]:ln}async function jn(n){let t=je(),e=t.lifeLogNotebookId?.trim()||t.diaryNotebookId?.trim()||t.quickNoteNotebookId?.trim(),o=n??fe,l=Q.now(),r=async s=>{if(!s)return!1;try{let i=await Nt(!1,n);if(!i||i.length===0)return!1;let a=i.find(u=>u.id===s);return!(!a||It(a.name))}catch{return!1}};if(e&&await r(e))return e;try{if(typeof f<"u"){let s=f,i=s.siyuan?.storage?.["local-dailynoteid"]||s.siyuan?.config?.note?.dailyNote?.notebook||s.siyuan?.config?.general?.dailyNote?.notebook;if(i&&typeof i=="string"&&i.trim()&&await r(i.trim()))return n||(dt=i.trim(),Dt=l),i.trim();let u=Me()?.getItem("local-dailynoteid");if(u&&typeof u=="string"&&u.trim()&&await r(u.trim()))return n||(dt=u.trim(),Dt=l),u.trim()}}catch{}if(!n&&dt&&l-Dt<6e4&&await r(dt))return dt;try{let s=await o("/api/query/sql",{stmt:"SELECT box FROM blocks WHERE type='d' AND (ial LIKE '%custom-dailynote-%' OR hpath LIKE '%/daily note/%' OR hpath LIKE '%/日记/%') AND box != '' AND content NOT LIKE '%(冲突%' AND content NOT LIKE '%conflict%' AND content NOT LIKE '%(Conflicted%' AND hpath NOT LIKE '%(冲突%' AND hpath NOT LIKE '%conflict%' AND hpath NOT LIKE '%(Conflicted%' ORDER BY updated DESC LIMIT 1"});if(s.code===0&&Array.isArray(s.data)&&s.data[0]?.box){let i=String(s.data[0].box).trim(),u=(await Nt(!1,n))?.find(c=>c.id===i&&!It(c.name));if(u&&u.id)return n||(dt=u.id,Dt=l),u.id}}catch{}try{let s=await Nt(!1,n);if(!s||s.length===0)return"";let i=s.filter(a=>!It(a.name));if(i.length>0){let a=i.find(u=>/^(日记|Daily|Journal|我的笔记|默认)/i.test(u.name))||i.find(u=>/日记|daily\s*note|journal/i.test(u.name))||i[0];if(a&&a.id)return n||(dt=a.id,Dt=l),a.id}}catch{}return""}async function Ue(n){if(!n)return!1;let t=Ne();try{let e=f.siyuan,o=f.__LV_HOST_API__,l=o?.app||e?.app||f.siyuanApp;if(t){if(typeof o?.openMobileFileById=="function")return await o.openMobileFileById(l,n),!0;if(typeof e?.mobile?.tabs?.open=="function")return await e.mobile.tabs.open({id:n}),!0;if(typeof f.openMobileFileById=="function")return await f.openMobileFileById(l,n),!0;{let s=kt("siyuan");if(s&&typeof s.openMobileFileById=="function")return await s.openMobileFileById(l,n),!0}}else{if(typeof o?.openTab=="function")return await o.openTab({app:l,doc:{id:n}}),!0;if(typeof f.openTab=="function")return await f.openTab({app:l,doc:{id:n}}),!0;{let s=kt("siyuan");if(s&&typeof s.openTab=="function")return await s.openTab({app:l,doc:{id:n}}),!0}}let r=f.siyuanContacts;if(r&&typeof r.openPerson=="function"&&await r.openPerson(n))return!0;if(typeof g<"u"&&g.body&&typeof g.createElement=="function"){let s=g.createElement("a");return s.href=`siyuan://blocks/${n}`,s.style.display="none",g.body.appendChild(s),s.click(),s.remove(),!0}}catch(e){console.warn("[LvLaunchpad] openDocumentById failed:",e)}return!1}async function or(n,t){if(!n)return!1;let e=Ne();try{let o=f.siyuan,l=f.__LV_HOST_API__,r=l?.app||o?.app||f.siyuanApp;if(!e){let s=l?.openTab||f.openTab;if(typeof s=="function")return await s({app:r,doc:{id:t||n,action:["cb-get-hl","cb-get-focus"]},blockId:n!==t?n:void 0}),!0}}catch{}return Ue(n)}async function jo(){let n=q.getMuteSyncBag?.(),t=q.NOTICE_MUTE_FILE_PATH||"/data/storage/petal/xiaolv-suite/notice-mute.json";if(!n||typeof f>"u"||n.hasSyncedMuteFromDisk)return;let e=globalThis;if(!(typeof e.process<"u"&&(e.process.env?.NODE_ENV==="test"||e.process.env?.VITEST))){n.hasSyncedMuteFromDisk=!0;try{let o=null;if(typeof Ve=="function")try{let i=await Ve("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:t})});if(i.status===200){let a=await i.text();try{o=JSON.parse(a)}catch{}}}catch{}if(!o)try{let i=await fe("/api/file/getFile",{path:t});if(i)if(i.code===0&&i.data){let a=typeof i.data=="string"?i.data:JSON.stringify(i.data);try{o=JSON.parse(a)}catch{}}else typeof i.code>"u"&&typeof i=="object"&&(o=i)}catch{}if(!o||typeof o!="object"||Array.isArray(o))return;let l=Q.now(),r=q.loadMuteUntilMap?.()||{},s=!1;for(let[i,a]of Object.entries(o))n.pendingDeletedMuteKeys.has(i)||typeof a=="number"&&Number.isFinite(a)&&a>l&&(!r[i]||a>r[i])&&(r[i]=a,s=!0);s&&q.saveMuteUntilMap?.(r,!1)}catch{n.hasSyncedMuteFromDisk=!1}}}function Ko(n){let t=q.getMuteSyncBag?.(),e=q.NOTICE_MUTE_FILE_PATH||"/data/storage/petal/xiaolv-suite/notice-mute.json";if(!t||typeof f>"u")return;let o=globalThis;typeof o.process<"u"&&(o.process.env?.NODE_ENV==="test"||o.process.env?.VITEST)||(t.diskMuteSyncTimer&&Ce(t.diskMuteSyncTimer),t.diskMuteSyncTimer=we(async()=>{if(t.diskMuteSyncTimer=null,t.isDiskMuteSyncInFlight){t.pendingResyncMap={...n};return}t.isDiskMuteSyncInFlight=!0;let l=new Set(t.pendingDeletedMuteKeys);try{let r={};if(typeof Ve=="function")try{let u=await Ve("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:e})});if(u.status===200){let c=await u.text();try{let w=JSON.parse(c);w&&typeof w=="object"&&!Array.isArray(w)&&(r=w)}catch{}}}catch{}let s=Q.now(),i={};for(let[u,c]of Object.entries(r))t.pendingDeletedMuteKeys.has(u)||typeof c=="number"&&Number.isFinite(c)&&c>s&&(i[u]=c);for(let[u,c]of Object.entries(n))typeof c=="number"&&Number.isFinite(c)&&c>s&&(i[u]=Math.max(i[u]??0,c));let a=JSON.stringify(i,null,2);if(typeof FormData<"u"&&typeof Blob<"u"&&typeof Ve=="function"){let u=new FormData;u.append("path",e),u.append("file",new Blob([a],{type:"application/json"}),"notice-mute.json"),await Ve("/api/file/putFile",{method:"POST",body:u});for(let c of l)t.pendingDeletedMuteKeys.delete(c)}}catch{}finally{if(t.isDiskMuteSyncInFlight=!1,t.pendingResyncMap){let r=t.pendingResyncMap;t.pendingResyncMap=null,Ko(r)}}},400))}function ar(n){if(typeof f>"u"||typeof g>"u"||!g.body||typeof Yn>"u")return()=>{};let t=f,e=t.__LV_MODAL_HARMONIZER__||(t.__LV_MODAL_HARMONIZER__={obs:null,refCount:0,sweepStopped:!1,sweepTimer:null,processedEls:null,recentSigs:null,hiddenEls:new Map});e.refCount++;let o="#lv-notice-host, #lv-launchpad-sheet-mask, #lv-launchpad-mobile-ball, #lv-launchpad-mobile-entry, #lvLaunchpadDesktopEntry, #lv-desktop-launchpad-popover";e.processedEls||(e.processedEls=new WeakSet),e.recentSigs||(e.recentSigs=new Map),e.hiddenEls||(e.hiddenEls=new Map);let l=e.processedEls,r=e.recentSigs,s=e.hiddenEls,i=m=>{try{return!!m.closest?.(o)}catch{return!1}},a=m=>{try{let M=typeof g<"u"?g.activeElement:null;if(M&&sn(m,M)||typeof m.querySelector=="function"&&m.querySelector("textarea, input[type=text], input[type=search], [contenteditable=true], .protyle-wysiwyg")||typeof m.matches=="function"&&m.matches(":hover"))return!0}catch{}return!1},u=()=>{if(e.sweepStopped=!0,e.sweepTimer!==null){try{Ce(e.sweepTimer)}catch{}e.sweepTimer=null}for(let[m,M]of s.entries())try{m.classList?.remove?.("lv-ext-modal-hidden"),m.style&&(M.display?m.style.display=M.display:(m.style.removeProperty?.("display"),m.style.display==="none"&&(m.style.display="")),M.pointerEvents?m.style.pointerEvents=M.pointerEvents:(m.style.removeProperty?.("pointer-events"),m.style.pointerEvents==="none"&&(m.style.pointerEvents="")))}catch{}s.clear(),e.processedEls=new WeakSet};e.restoreHidden=u;let c=m=>{if(lt().externalModalHarmonizer!==!1)try{e.processedEls?.add(m);let M=(m.textContent||"").replace(/\s+/g," ").trim();if(M&&!M.includes("小驴全家桶")&&!M.includes("小驴罗盘")){let _=M.replace(/\d+\s*个提醒/g," ").replace(/稍后处理/g," ").replace(/\s+/g," ").trim()||M,S=_.length>70?_.slice(0,70)+"…":_,v=S.slice(0,40),y=Q.now();try{for(let[E,P]of r)y-P>6e4&&r.delete(E)}catch{}r.has(v)||(r.set(v,y),n.post({id:`sy_ext_${Q.now()}_${Math.random().toString(36).slice(2,6)}`,mode:"card",source:"日程与任务",category:"external-reminder",title:"日程提醒已由罗盘统一收拢",message:S,level:"info",createdAt:Q.now(),repeatCount:1,read:!1,actions:[{label:"查看罗盘",primary:!0,onClick:()=>Se().open(),dismissAfterClick:!0}]}))}let I=m.querySelector('.tm-calendar-reminder-close, [data-tm-penalty-action="close"]');I&&typeof I.click=="function"?we(()=>{try{I.click()}catch{}},60):(s.has(m)||s.set(m,{display:m.style?.display||"",pointerEvents:m.style?.pointerEvents||""}),m.classList?.add?.("lv-ext-modal-hidden"),m.style?.setProperty?.("display","none","important"),m.style?.setProperty?.("pointer-events","none","important"))}catch{}},w=()=>{try{if(lt().externalModalHarmonizer===!1||typeof g>"u"||g.hidden)return;let m=g.body;if(!m||typeof m.querySelectorAll!="function"||!(typeof m.querySelector=="function"?!!m.querySelector(".b3-dialog--open, .tm-remind-modal, .tm-calendar-reminder-toast, .tm-prompt-modal"):!0))return;m.querySelectorAll(".tm-remind-modal, .tm-calendar-reminder-toast, .tm-prompt-modal").forEach(v=>{if(!(e.processedEls?.has(v)||i(v)||a(v))){if(v.classList?.contains?.("tm-prompt-modal")){let y=v.textContent||"";if(!(y.includes("个提醒")&&y.includes("稍后处理")))return}c(v)}});let $=v=>v.includes("tm-")||v.includes("task-horizon")||/remind|notif|alert|popup|dialog|modal/i.test(v),_=[],S=m.children;for(let v=0;v<S.length;v++){let y=S[v];if(!y||y.nodeType!==1)continue;let E=`${y.className||""} ${y.id||""}`;if(!$(E))continue;_.push(y);let P=y.children;for(let J=0;J<P.length;J++){let ae=P[J];if(!ae||ae.nodeType!==1)continue;let te=`${ae.className||""} ${ae.id||""}`;$(te)&&_.push(ae)}}for(let v of _){if(e.processedEls?.has(v)||i(v)||a(v))continue;let y=v.textContent||"";y.includes("个提醒")&&y.includes("稍后处理")&&(y.includes("小驴全家桶")||y.includes("小驴罗盘")||y.includes("小驴通知中心")||c(v))}}catch{}},b=m=>{if(!(e.sweepStopped||lt().externalModalHarmonizer===!1))try{e.sweepTimer=we(()=>{e.sweepTimer=null,!(e.sweepStopped||lt().externalModalHarmonizer===!1)&&((typeof g>"u"||!g.hidden)&&w(),b(1e4))},m)}catch{}};if(e.resume=()=>{lt().externalModalHarmonizer!==!1&&(e.sweepStopped=!1,b(200))},!e.obs){lt().externalModalHarmonizer!==!1&&b(1200),e.obs=new Yn(m=>{if(lt().externalModalHarmonizer!==!1&&!(typeof g<"u"&&g.hidden))for(let M of m)M.addedNodes?.forEach?.(I=>{let $=I;if(!$||typeof $.querySelector!="function"||e.processedEls?.has($)||i($)||a($))return;let _=`${$.className||""} ${$.id||""}`;if(!($.classList?.contains?.("b3-dialog--open")||$.classList?.contains?.("tm-remind-modal")||$.classList?.contains?.("tm-calendar-reminder-toast")||_.includes("tm-")||_.includes("task-horizon")||/remind|notif|alert|popup|dialog|modal/i.test(_)))return;let v=$.textContent||"";if(v.includes("小驴全家桶")||v.includes("小驴罗盘")||v.includes("小驴通知中心"))return;($.classList?.contains?.("tm-remind-modal")||$.classList?.contains?.("tm-calendar-reminder-toast")||v.includes("个提醒")&&v.includes("稍后处理"))&&c($)})});try{e.obs.observe(g.body,{childList:!0,subtree:!1})}catch{}}return()=>{if(e.refCount--,e.refCount<=0&&e.obs){try{e.obs.disconnect()}catch{}e.obs=null,u(),delete t.__LV_MODAL_HARMONIZER__}}}return{version:ea,ensureDesktopStyles:mo,openJoinQqGroup:Fn,showDocTreeNativeMenu:tr,openNativeAssetPicker:nr,listOpenNotebooks:Pt,resolveDailyNotebookId:jn,openDocumentById:Ue,openBlockById:or,wireExternalModalHarmonizer:ar,syncMuteUntilFromDisk:jo,scheduleSaveMuteUntilToDisk:Ko,buildInboxDrawerHtml:Co,buildLaunchpadPopoverHtml:Mn,getTodaySummary:Yt,openDesktopLaunchpadPopover:Do,openDesktopLaunchpadPopoverImpl:No,closeDesktopLaunchpadPopover:ge,openMobileSheet:Po,openMobileSheetImpl:zo,closeMobileSheet:ue,checkAndTriggerBedline:ma,openPluginBazaarSettings:Bo,openTaskManager:nn,openNewTask:on,reloadUI:Hn,randomWalk:At,compressAndPutImageFile:Ro,openEcosystemBackupExportDialog:Za,openEcosystemRestoreDialog:Xa,lvConfirm:Ja,lvPrompt:er,openClipPreviewModal:Bn,pasteToDailyNote:rn,mountQuickModal:nt,openQuickNoteDialog:We,openLifeLogDialog:Ht,openQuickWorkspaceConfig:Rn,openSponsorModal:On,openDiaryBottom:Ze,writeTodayActivityReview:En,buildDiagnosticReport:Ha,findTodayDailyNoteDocIdByFileTree:$o,findTodayDailyNoteProbe:ct,findTodayDailyNoteDocId:Oa,findOrCreateTodayDailyNoteDocId:Fa,resolveOrCreateTodayDailyNoteResult:en,ensureXiaolvDiaryZone:In,appendMarkdownToDailyNote:tt,appendXiaolvLifeLogToDailyNote:Wa,queryXiaolvLifeLogs:Ua,parseXiaolvLifeLogBlock:bo,maybeShowOnboardingCard:Ea,maybeShowDesktopConvergenceOnboarding:La,exportBackupFull:Va,restoreBackupFull:Ya}}var Jo={protocol:210,init:Xo};try{if(typeof window<"u"){let q=window;q.__LV_KIT_CHUNKS__||(q.__LV_KIT_CHUNKS__={}),q.__LV_KIT_CHUNKS__["lv-kit-compass"]=Jo}}catch{}var fr=Jo;return pr(vr);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-compass"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
