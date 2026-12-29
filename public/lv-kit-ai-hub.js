/* lv-kit-ai-hub v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var ye=Object.defineProperty;var ft=Object.getOwnPropertyDescriptor;var gt=Object.getOwnPropertyNames;var bt=Object.prototype.hasOwnProperty;var vt=(s,d)=>{for(var c in d)ye(s,c,{get:d[c],enumerable:!0})},yt=(s,d,c,k)=>{if(d&&typeof d=="object"||typeof d=="function")for(let x of gt(d))!bt.call(s,x)&&x!==c&&ye(s,x,{get:()=>d[x],enumerable:!(k=ft(d,x))||k.enumerable});return s};var mt=s=>yt(ye({},"__esModule",{value:!0}),s);var Mt={};vt(Mt,{createAiHubChunk:()=>We,default:()=>Ct});var ht='button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';function xt(s){if(!s||typeof s.hasAttribute!="function"||s.hasAttribute("disabled")||s.disabled===!0||String(s.tagName||"").toUpperCase()==="INPUT"&&typeof s.getAttribute=="function"&&String(s.getAttribute("type")||"").toLowerCase()==="hidden")return!1;let c=typeof s.getAttribute=="function"?s.getAttribute("tabindex"):null;if(c!==null&&Number(c)<0)return!1;let k=typeof window<"u"?window:null,x=k&&typeof k.getComputedStyle=="function"?k.getComputedStyle.bind(k):null;if(x)try{let E=x(s);if(E&&(E.visibility==="hidden"||E.visibility==="collapse"))return!1}catch{}else if(s.style&&(s.style.visibility==="hidden"||s.style.visibility==="collapse"))return!1;for(let E=s;E;E=E.parentElement){if(E.hidden===!0||typeof E.hasAttribute=="function"&&(E.hasAttribute("hidden")||E.hasAttribute("inert"))||typeof E.getAttribute=="function"&&E.getAttribute("aria-hidden")==="true"||E.style&&E.style.display==="none")return!1;if(x)try{let A=x(E);if(A&&A.display==="none")return!1}catch{}}return!0}var Q="__LV_FOCUS_TRAP_STACK__",kt=[];function Be(){if(typeof window<"u"){let s=window;return Array.isArray(s[Q])||(s[Q]=[]),s[Q]}if(typeof globalThis<"u"){let s=globalThis;return Array.isArray(s[Q])||(s[Q]=[]),s[Q]}return kt}function Ve(s){return!s||typeof s.querySelectorAll!="function"?[]:Array.from(s.querySelectorAll(ht)).filter(xt)}var wt='.b3-menu, #commonMenu, .protyle-hint, [role="menu"]';function _t(s){if(!s||typeof s.closest!="function")return!1;try{return!!s.closest(wt)}catch{return!1}}function se(s,d){if(!s||!d||typeof s!="object"||typeof d!="object")return!1;let c=s;if(typeof c.contains!="function")return!1;try{if(typeof Node=="function"){let k=s instanceof Node,x=d instanceof Node;if(k&&!x||!x&&typeof d.nodeType!="number")return!1}else if(typeof d.nodeType!="number")return!1;return!!c.contains(d)}catch{return!1}}function Et(s,d,c){if(!d||typeof d.querySelectorAll!="function")return!0;let k;try{k=Array.from(d.querySelectorAll(".b3-dialog__container")).filter(A=>!(!A||A.isConnected===!1||A.classList?.contains?.("fn__none")||A.style?.display==="none"))}catch{return!0}if(k.length===0)return!0;let x=k[k.length-1],E=typeof s.closest=="function"?s.closest(".b3-dialog__container"):null;return E?x===E||se(x,s)||se(s,x):!(c&&se(x,c))}function Ke(s){let d=s;return d.keyCode===229||!!d.isComposing}function At(s,d={}){let{initialFocus:c=null,restoreFocus:k=!0,capture:x,fallbackToContainer:E=!1}=d,A=!1,$=!1,F=null,U=null,D=L=>{if(!A||$||Ke(L)||L.key!=="Tab")return;let T=s.ownerDocument||(typeof document<"u"?document:null),y=T?T.activeElement:null;if(_t(y)||!Et(s,T,y))return;let P=Ve(s);if(P.length===0){E&&typeof s.focus=="function"&&(s.focus(),L.preventDefault());return}let S=P[0],O=P[P.length-1];if(!y||!se(s,y)){L.preventDefault(),S&&typeof S.focus=="function"&&S.focus();return}L.shiftKey?y===S&&(L.preventDefault(),O&&typeof O.focus=="function"&&O.focus()):y===O&&(L.preventDefault(),S&&typeof S.focus=="function"&&S.focus())},I={get isActive(){return A},get container(){return s},activate(){if(A)return;let L=s.ownerDocument||(typeof document<"u"?document:null);L&&L.activeElement&&(F=L.activeElement);let T=Be(),y=T[T.length-1];if(y&&y!==I&&y.pause(),T.push(I),A=!0,$=!1,s&&typeof s.addEventListener=="function"&&(typeof x=="boolean"?s.addEventListener("keydown",D,x):s.addEventListener("keydown",D)),typeof MutationObserver<"u"&&s.parentNode){let S=new MutationObserver(()=>{s.isConnected||I.release()});try{S.observe(s.parentNode,{childList:!0,subtree:!1}),U=()=>S.disconnect()}catch{}}let P=null;typeof c=="string"&&typeof s.querySelector=="function"?P=s.querySelector(c):c&&typeof c.focus=="function"?P=c:P=Ve(s)[0]||(E?s:null),P&&typeof P.focus=="function"&&setTimeout(()=>{A&&!$&&P&&typeof P.focus=="function"&&P.focus()},16)},release(){if(!A)return;A=!1,$=!1,U&&(U(),U=null),s&&typeof s.removeEventListener=="function"&&(typeof x=="boolean"?s.removeEventListener("keydown",D,x):s.removeEventListener("keydown",D));let L=Be(),T=L.indexOf(I);T!==-1&&L.splice(T,1);let y=L[L.length-1];if(y&&y.unpause(),k&&F&&typeof F.focus=="function")try{F.focus()}catch{}F=null},pause(){$=!0},unpause(){$=!1}};return I}var St=new Map;function Lt(){if(typeof window<"u"){let s=window;return(!s.__LV_PORTAL_CLOSERS__||typeof s.__LV_PORTAL_CLOSERS__.get!="function")&&(s.__LV_PORTAL_CLOSERS__=new Map),s.__LV_PORTAL_CLOSERS__}return St}function me(s){let{id:d,element:c,mountParent:k,surfaceStack:x,surfaceId:E,surfaceType:A="dialog",surfaceLayer:$="modal",priority:F,initialFocus:U=null,restoreFocus:D=!0,fallbackToContainer:I=!0,closeOnEscape:L=!0,onDismiss:T}=s,y=Lt(),P=y.get(d);if(P){try{P()}catch{}y.delete(d)}if(typeof document<"u"&&typeof document.getElementById=="function"){let C=document.getElementById(d);if(C&&C!==c)try{typeof C.__lvPortalClose=="function"?C.__lvPortalClose():C.remove()}catch{}}c.id||(c.id=d),typeof c.getAttribute=="function"&&typeof c.setAttribute=="function"&&(c.getAttribute("role")||c.setAttribute("role","dialog"),c.getAttribute("aria-modal")||c.setAttribute("aria-modal","true"));let S=k||(typeof document<"u"?document.body:null);S&&c.parentNode!==S&&typeof S.appendChild=="function"&&S.appendChild(c);let O=At(c,{initialFocus:U,restoreFocus:D,fallbackToContainer:I}),X=E||d,N=!1,j=null,W=C=>{if(!(N||!L)&&!Ke(C)&&!(C.key!=="Escape"||C.defaultPrevented)){if(x&&typeof x.top=="function"){let V=x.top();if(V&&V.id!==X)return}if(T){let V=T();if(V===!1||V==="keep"){C.preventDefault(),C.stopPropagation();return}}C.preventDefault(),C.stopPropagation(),B()}},B=()=>{if(!N){if(N=!0,y.get(d)===B&&y.delete(d),typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("keydown",W,!0)}catch{}if(j){try{j()}catch{}j=null}else if(x&&typeof x.pop=="function")try{x.pop(X)}catch{}try{O.release()}catch{}try{c.remove()}catch{}}};if(c.__lvPortalClose=B,y.set(d,B),x&&typeof x.push=="function")try{j=x.push({id:X,type:A,layer:$,priority:F,dismiss:()=>{if(!L)return!1;if(T){let C=T();if(C===!1||C==="keep")return C}return B(),!0}})}catch{}else L&&typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("keydown",W,!0);return O.activate(),{close:B,get isClosed(){return N}}}var Tt=`/* ===== 全生态通用苏格拉底式 AI 思考感知卡片 (LvAiProgress) ===== */
.lv-ai-thinking{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px 16px;gap:12px;text-align:center;width:100%;box-sizing:border-box;white-space:normal}
.lv-ai-thinking--compact{padding:14px 12px;gap:8px}
.lv-ai-thinking--compact .lv-ai-thinking__glow{width:40px;height:40px}
.lv-ai-thinking--compact .lv-ai-thinking__icon{font-size:20px}
.lv-ai-thinking__title{font-size:13.5px;font-weight:700;color:var(--b3-theme-on-surface,var(--lv-safe-text,#0f172a));margin-bottom:2px;line-height:1.4}
.lv-ai-thinking__subtitle{font-size:11.5px;color:var(--b3-theme-on-surface-light,var(--lv-safe-text-muted,#64748b));margin-top:-6px;line-height:1.45;max-width:340px}
.lv-ai-thinking__glow{position:relative;width:52px;height:52px;border-radius:999px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--b3-theme-primary,#3b82f6) 12%,transparent);box-shadow:0 0 24px color-mix(in srgb,var(--b3-theme-primary,#3b82f6) 24%,transparent);animation:lvAiPulse 2s ease-in-out infinite;flex-shrink:0}
.lv-ai-thinking__icon{font-size:24px;line-height:1}
.lv-ai-thinking__stage{font-size:13px;font-weight:600;color:var(--b3-theme-primary,#2563eb);min-height:20px;line-height:1.45;transition:color .2s ease;animation:lvAiFade .3s ease both}
.lv-ai-thinking__timer{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;padding:3px 10px;border-radius:999px;background:color-mix(in srgb,var(--b3-theme-on-surface,#0f172a) 6%,transparent);color:var(--b3-theme-on-surface,var(--lv-safe-text-muted,#475569));font-variant-numeric:tabular-nums}
.lv-ai-thinking__progress{width:min(260px,84%);height:4px;border-radius:999px;background:color-mix(in srgb,var(--b3-theme-primary,#3b82f6) 15%,transparent);overflow:hidden;position:relative}
.lv-ai-thinking__bar{position:absolute;inset:0;width:40%;border-radius:999px;background:var(--b3-theme-primary,#2563eb);animation:lvAiIndeterminate 1.8s ease-in-out infinite}
.lv-ai-thinking__cancel{margin-top:4px;font-size:11.5px;padding:5px 14px;min-height:30px;border-radius:999px;border:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,.16));background:transparent;color:var(--b3-theme-on-surface-light,var(--lv-safe-text-muted,#475569));cursor:pointer;font-family:inherit;transition:background-color .15s ease,color .15s ease,border-color .15s ease}
.lv-ai-thinking__cancel:hover{background:rgba(239,68,68,.1);color:#ef4444;border-color:rgba(239,68,68,.35)}
.lv-ai-thinking__cancel:focus-visible{outline:2px solid var(--b3-theme-primary,#2563eb);outline-offset:2px}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) .lv-ai-thinking__title{color:var(--b3-theme-on-surface,#f1f5f9)}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) .lv-ai-thinking__subtitle{color:var(--b3-theme-on-surface-light,#94a3b8)}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) .lv-ai-thinking__stage{color:var(--b3-theme-primary,#60a5fa)}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) .lv-ai-thinking__timer{background:rgba(255,255,255,.08);color:var(--b3-theme-on-surface,#cbd5e1)}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) .lv-ai-thinking__cancel{border-color:rgba(255,255,255,.16);color:#cbd5e1}
@keyframes lvAiPulse{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.08);opacity:1;box-shadow:0 0 32px color-mix(in srgb,var(--b3-theme-primary,#3b82f6) 38%,transparent)}}
@keyframes lvAiIndeterminate{0%{left:-40%}100%{left:100%}}
@keyframes lvAiFade{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}

/* ===== 全生态非阻塞 AI 等待浮层 (withLvAiWait / openLvAiWaitOverlay) ===== */
.lv-ai-wait-mask{position:fixed;inset:0;z-index:var(--lv-z-ai,1120);background:rgba(15,23,42,.38);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px max(16px,env(safe-area-inset-right,0px)) max(16px,env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));box-sizing:border-box;animation:lvSheetMaskIn 180ms ease both}
.lv-ai-wait-card{position:relative;width:min(420px,calc(100vw - 24px));max-height:85dvh;overflow-y:auto;background:var(--b3-theme-surface,var(--lv-safe-surface,#fff));color:var(--b3-theme-on-surface,var(--lv-safe-text,#0f172a));border:1px solid var(--b3-theme-surface-lighter,var(--lv-safe-border,rgba(15,23,42,.12)));border-radius:16px;box-shadow:0 20px 48px -10px rgba(15,23,42,.26),0 0 0 1px rgba(255,255,255,.08) inset;padding:8px 12px 12px;box-sizing:border-box;font-family:var(--b3-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif);animation:lvSheetCenter 200ms cubic-bezier(.22,1,.36,1) both}
.lv-ai-wait-card__close{position:absolute;top:10px;right:10px;width:28px;height:28px;border-radius:8px;border:none;background:transparent;color:var(--b3-theme-on-surface-light,var(--lv-safe-text-muted,#64748b));cursor:pointer;font-size:14px;display:inline-flex;align-items:center;justify-content:center;transition:background-color .14s ease,color .14s ease}
.lv-ai-wait-card__close:hover{background:rgba(15,23,42,.06);color:var(--b3-theme-on-surface,var(--lv-safe-text,#0f172a))}
.lv-ai-wait-card__close:focus-visible{outline:2px solid var(--b3-theme-primary,#2563eb);outline-offset:2px}
.lv-ai-wait-card__body{width:100%;box-sizing:border-box}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) .lv-ai-wait-mask{background:rgba(0,0,0,.56)}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) .lv-ai-wait-card{background:var(--b3-theme-surface,#1e2433);color:var(--b3-theme-on-surface,#f1f5f9);border-color:rgba(255,255,255,.14);box-shadow:0 24px 54px -10px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.06) inset}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) .lv-ai-wait-card__close{color:#94a3b8}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) .lv-ai-wait-card__close:hover{background:rgba(255,255,255,.08);color:#f8fafc}
@media (max-width:600px){
  .lv-ai-wait-card{width:min(366px,calc(100vw - 24px));border-radius:14px;padding:8px 10px 10px}
  .lv-ai-thinking{padding:18px 12px;gap:10px}
  .lv-ai-thinking__cancel{min-height:38px;padding:7px 16px;font-size:12.5px}
  .lv-ai-wait-card__close{width:34px;height:34px}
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
.lv-ai-wf-blocked {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
  margin-top: 7px;
  padding-top: 6px;
  border-top: 1px dashed var(--lv-lp-border, rgba(15,23,42,0.1));
  font-size: 10.5px;
  line-height: 1.5;
  color: var(--lv-lp-text-sub, #64748b);
}
.lv-ai-wf-blocked-item {
  display: inline-flex;
  align-items: flex-start;
  gap: 3px;
  max-width: 100%;
  word-break: break-word;
}
.lv-ai-wf-node.blocked-node {
  opacity: 0.66;
  border-style: dashed;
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
  .lv-ai-tier-card input.b3-text-field, .lv-ai-tier-card select { width: 100% !important; font-size: 16px !important; min-height: 44px !important; }
}`,je=/^(Requesting(?:\.{0,3}|…)|请求中(?:\.{0,3}|…)|AI\s*Requesting(?:\.{0,3}|…))$/i;function We(s){let d=s.window,c=s.document,k=s.localStorage,x=s.Date||globalThis.Date,E=s.fetch,A=s.setTimeout,$=s.clearTimeout,F=s.setInterval,U=s.clearInterval,D=s.AbortController,I=s.MutationObserver,L=s.CustomEvent,T=s.PROTOCOL_VERSION??210,y=s.escapeHtml,P=s.lvSurfaceStack,S=s.lvNotify,O=s.formatSyTimestamp,X=s.lvKernelPost,N=s.resolveLvAiDestinationLabel,j=s.bumpLvAiConfigEpoch||(()=>0),W="lv_ai_secret_tier2_apikey",B=Promise.resolve(),C=null;function V(e){let t=String(e??"").trim(),a=(typeof globalThis<"u"&&globalThis.window||(typeof globalThis<"u"?globalThis:null))?.__LV_SECRET_HOST_SERVICE__;if(!a||typeof a.installSession!="function")return Promise.resolve({ok:!1,reason:"secret_host_unavailable"});let i=C;return(!i||i.owner!=="lv-kit-ai-hub"||typeof i.saveSlots!="function")&&(i=a.installSession("lv-kit-ai-hub",[W]),C=i),i.saveSlots({[W]:t},{source:"lv-kit-ai-hub",reason:"ai-hub-persist",timeoutMs:1e4}).then(l=>(l&&l.ok===!0&&j("secret_updated",{slot:W}),{ok:!!l&&l.ok===!0,reason:l?.reason,readOnlyFallback:l?.readOnlyFallback,verified:l?.verified})).catch(l=>({ok:!1,reason:l?.message||"setSecrets_failed"}))}let he=(e,t)=>{let n=!1;e.addEventListener("pointerdown",a=>{n=a.target!==e}),e.addEventListener("pointercancel",()=>{n=!1}),e.addEventListener("pointerup",()=>{A(()=>{n=!1},0)}),e.addEventListener("click",a=>{let i=n;n=!1,!i&&a.target===e&&t()})};function xe(e){switch(e){case"socratic":return[{afterSec:0,text:"🔍 正在深入解析本题考点与题干脉络…",icon:"🔍"},{afterSec:3,text:"💡 正在审视思维推导路径，构思启发引导切入点…",icon:"💡"},{afterSec:8,text:"✍️ 正在组织单步启发式提问（引导自主推导，绝不剧透）…",icon:"✍️"},{afterSec:16,text:"✨ 正在润色语言与排版格式，马上就来…",icon:"✨"}];case"question-gen":return[{afterSec:0,text:"📖 正在阅读与理解笔记核心内容…",icon:"📖"},{afterSec:4,text:"🧩 正在提炼关键知识点与高频易错点…",icon:"🧩"},{afterSec:10,text:"📝 正在生成结构化题目与详细解析…",icon:"📝"},{afterSec:20,text:"✨ 正在校验格式完整性与严谨度…",icon:"✨"}];case"extract-contacts":return[{afterSec:0,text:"🔎 正在检索关系网络与近期互动上下文…",icon:"🔎"},{afterSec:4,text:"🤝 正在识别人脉实体、往来细节与待跟进事项…",icon:"🤝"},{afterSec:10,text:"📋 正在结构化整理人脉档案与提醒草稿…",icon:"📋"}];case"transform":return[{afterSec:0,text:"🧠 正在理解当前段落语义与风格要求…",icon:"🧠"},{afterSec:4,text:"✍️ 正在精修措辞并重构逻辑层次…",icon:"✍️"},{afterSec:12,text:"✨ 正在进行最终润色与 Markdown 校验…",icon:"✨"}];case"doc-judge":return[{afterSec:0,text:"📑 正在提取对比两篇文档的骨架与差异特征…",icon:"📑"},{afterSec:4,text:"⚖️ 正在深度比对语义重叠度与增量内容…",icon:"⚖️"},{afterSec:10,text:"🎯 正在生成稳健合并与去重处置建议…",icon:"🎯"}];default:return[{afterSec:0,text:"🧠 正在连接 AI 引擎并读取上下文…",icon:"🧠"},{afterSec:4,text:"💡 正在深度分析与推理中…",icon:"💡"},{afterSec:12,text:"✍️ 正在组织高质量回复内容…",icon:"✍️"},{afterSec:22,text:"⏳ 任务内容较丰富，仍在全力生成，可随时点击取消…",icon:"⏳"}]}}let Je=2,ee=0,G=[];function ke(){if(ee>=Je||G.length===0)return;G.sort((t,n)=>t.priority==="high"?-1:n.priority==="high"?1:0);let e=G.shift();e&&(ee++,e.execute().finally(()=>{ee=Math.max(0,ee-1),ke()}))}function Qe(e){return e.signal?.aborted?Promise.reject(new DOMException("The operation was aborted","AbortError")):new Promise((t,n)=>{let a=!1,i=()=>{e.signal?.removeEventListener("abort",l)},l=()=>{if(a)return;a=!0;let o=G.findIndex(f=>f.task===r);o>=0&&G.splice(o,1),n(new DOMException("The operation was aborted","AbortError"))};e.signal&&e.signal.addEventListener("abort",l,{once:!0});let r=async()=>{if(a||e.signal?.aborted){a||(a=!0,i(),n(new DOMException("The operation was aborted","AbortError")));return}let o=null;try{let f=e.signal?new Promise((h,v)=>{if(e.signal.aborted){v(new DOMException("The operation was aborted","AbortError"));return}o=()=>v(new DOMException("The operation was aborted","AbortError")),e.signal.addEventListener("abort",o,{once:!0})}):null,u=we(e),m=f?await Promise.race([u,f]):await u;a||(a=!0,i(),t(m))}catch(f){a||(a=!0,i(),n(f))}finally{e.signal&&o&&e.signal.removeEventListener("abort",o)}};G.push({execute:r,task:r,priority:e.priority??"high"}),ke()})}async function we(e){let t=(i,l)=>l?.aborted?Promise.reject(new DOMException("The operation was aborted","AbortError")):i<=0?Promise.resolve():new Promise((r,o)=>{let f=()=>{$(u),o(new DOMException("The operation was aborted","AbortError"))},u=A(()=>{l?.removeEventListener("abort",f),r()},i);l?.addEventListener("abort",f,{once:!0})}),n=0,a=e.maxRetries??0;for(;;)try{let i=await E(e.targetUrl,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.apiKey}`},body:JSON.stringify({model:e.model,messages:e.messages,temperature:e.temperature,max_tokens:e.maxTokens}),signal:e.signal});if(i.status===429&&n<(e.maxRetries??2)){n++,await t(Math.pow(2,n)*1e3,e.signal);continue}if(!i.ok){let r=await i.text().catch(()=>"");throw new Error(`[LvAiGateway] HTTP ${i.status}: ${r}`)}let l=await i.json();return{content:l.choices?.[0]?.message?.content??"",model:l.model||e.model,totalTokens:l.usage?.total_tokens}}catch(i){if(i instanceof Error&&(i.name.includes("Abort")||e.signal?.aborted))throw i;if(n<a&&i instanceof Error){n++,await t(Math.pow(2,n)*1e3,e.signal);continue}throw i}}let te=()=>{s.ensureStyles?.(),s.injectChunkStyles?.("lv-kit-ai-hub",Tt)};te();async function _e(e,t,n=!1){if(t?.aborted)return"";if(!n)try{let a=typeof d<"u"?d.__LV_AI_HUB__:null;if(a&&typeof a.runTask=="function"){let i=await a.runTask({requestId:`nk-${x.now()}`,generationNonce:1,sourcePlugin:"lv-notice-kit",capability:"L3",taskType:"summary",promptId:"notice-advisor",promptVersion:1,context:{focusBlockContent:e},piiPolicy:"standard",allowFreePool:!1,signal:t||new D().signal}),l=Array.isArray(i?.blocks)?i.blocks.find(r=>r.type==="markdown"):null;if(l?.text)return String(l.text).trim()}}catch{}if(t?.aborted||typeof E!="function")return"";try{let a=await E("/api/ai/editor/chat",{method:"POST",headers:{"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify({taskID:`lv-nk-${x.now()}`,ids:[],history:[],input:e,action:"chat"}),signal:t});if(t?.aborted)return"";if(a.status===404||a.status===405){let r=await X("/api/ai/chat",{prompt:e});return r.code===0&&typeof r.data=="string"?r.data.trim():r.code===0&&r.data?.content?String(r.data.content).trim():""}if(!a.ok)return"";if((a.headers?.get?.("Content-Type")||"").includes("text/event-stream")&&a.body&&typeof a.body.getReader=="function"){let r=a.body.getReader(),o=new TextDecoder("utf-8"),f="",u="",m="",h=v=>{let p=v.trim();if(!p){u="";return}if(p.startsWith("event:"))u=p.slice(6).trim();else if(p.startsWith("data:"))try{let b=JSON.parse(p.slice(5).trim());(!u||u==="content")&&b?.token&&(m+=String(b.token))}catch{}};for(;;){let{done:v,value:p}=await r.read();if(v)break;f+=o.decode(p,{stream:!0});let b=f.split(/\r?\n/);f=b.pop()||"";for(let g of b)h(g)}return f.trim()&&h(f),m.trim()}let l=typeof a.text=="function"?await a.text():"";if(!l)return"";try{let r=JSON.parse(l);if(r?.code===0&&typeof r.data=="string")return r.data.trim();if(r?.code===0&&r.data?.content)return String(r.data.content).trim()}catch{}return l.trim()}catch{return""}}function Ee(e,t){let n=String(e??""),a=String(t??"").trim();return a&&n===a?"":a&&n.endsWith(`/${a}`)?n.slice(0,n.length-a.length-1):n.split("/").slice(0,-1).join("/")}let Xe={heuristicJudge(e,t){let n=Ee(e.hpath,e.title),a=Ee(t.hpath,t.title),i=n===a&&e.box===t.box;if(e.length===0&&t.length>0)return{channel:"heuristic",similarityPercent:0,category:"shell-and-content",categoryLabel:"⚪ 空壳与实质内容",categoryBadgeColor:"var(--b3-theme-warning,#d97706)",keyDifferences:[`文档 A（${e.hpath}）为 0 字空占位文档`,`文档 B（${t.hpath}）包含 ${t.length} 字实体正文`],recommendation:"检测到文档 A 为误建的空壳占位文档，文档 B 含有完整正文。建议点击【采纳建议：清理空壳】。",suggestedAction:"keep-second",rawMarkdown:`### 1. 关系定性与相似度
- 定性：空壳与实体
- 相似度：0%

### 2. 核心信息差异
- 文档 A 为 0 字空壳，文档 B 含有完整正文。

### 3. 专家处置建议
- 建议保留文档 B 并清理文档 A。`};if(t.length===0&&e.length>0)return{channel:"heuristic",similarityPercent:0,category:"shell-and-content",categoryLabel:"⚪ 空壳与实质内容",categoryBadgeColor:"var(--b3-theme-warning,#d97706)",keyDifferences:[`文档 A（${e.hpath}）包含 ${e.length} 字实体正文`,`文档 B（${t.hpath}）为 0 字空占位文档`],recommendation:"检测到文档 B 为误建的空壳占位文档，文档 A 含有完整正文。建议点击【采纳建议：清理空壳】。",suggestedAction:"keep-first",rawMarkdown:`### 1. 关系定性与相似度
- 定性：空壳与实体
- 相似度：0%

### 2. 核心信息差异
- 文档 B 为 0 字空壳，文档 A 含有完整正文。

### 3. 专家处置建议
- 建议保留文档 A 并清理文档 B。`};if(!i){let l=Math.abs(e.length-t.length),r=Math.max(e.length,t.length,1),o=l/r,f=a.split("/").filter(Boolean),u=f[f.length-1],m=u?u.replace(/^\d+[-_.]\s*/,""):"副本",h=`${t.title} (${m})`;return{channel:"heuristic",similarityPercent:Math.max(5,Math.round((1-o)*45)),category:"independent-topic",categoryLabel:"🟢 独立主题文档 (偶然同名)",categoryBadgeColor:"var(--b3-theme-success,#059669)",keyDifferences:[`文档 A 位于分类路径「${n||"/"}」，字数 ${e.length}`,`文档 B 位于分类路径「${a||"/"}」，字数 ${t.length}`],recommendation:"两篇文档位于完全不同的分类路径下，属于独立业务主题。强烈建议【保留两者】；若担心混淆，可点击【采纳建议：区分改名】。",suggestedAction:"keep-both",suggestedRenameTitle:h,rawMarkdown:`### 1. 关系定性与相似度
- 定性：独立主题文档
- 相似度评估：低于 30%

### 2. 核心信息差异
- 位于不同知识库分支，业务范畴互不重叠。

### 3. 专家处置建议
- 建议：保留两者（请勿合并或删除），或点击区分改名。`}}return{channel:"heuristic",similarityPercent:85,category:"version-fork",categoryLabel:"⚠️ 疑似同目录分叉副本",categoryBadgeColor:"var(--b3-theme-error,#ef4444)",keyDifferences:[`两篇文档处于完全相同的父目录「${n||"/"}」`,`文档 A 更新于 ${O(e.updated)} (${e.length} 字)`,`文档 B 更新于 ${O(t.updated)} (${t.length} 字)`],recommendation:"两篇文档位于同一目录下，疑似多设备同步分叉或重复创建。建议点击【采纳建议：智能合并增量】，自动将副本新增段落追加至真身并归档副本。",suggestedAction:"merge-incremental",rawMarkdown:`### 1. 关系定性与相似度
- 定性：疑似版本分叉副本
- 相似度评估：约 85%

### 2. 核心信息差异
- 处于同一目录，可能系多端并发同步分叉。

### 3. 专家处置建议
- 建议用户点击【增量合并】保留双方新增内容，或保留更新时间较新的一份。`}},async judgeDocPair(e,t,n){if(n?.signal?.aborted)throw new Error("AI request aborted");try{let a=`你是一位知识库架构与数据治理专家。用户当前在思源笔记中发现两篇同名（或疑似冲突）的文档，需要你进行客观、专业的语义对账分析。

【文档 A】
- 标题：《${e.title}》
- 笔记本：${e.boxName||e.box}
- 存储路径：${e.hpath}
- 更新时间：${O(e.updated)}
- 字数：${e.length} 字
- 正文摘录：
${e.snippet||"(无正文/空文档)"}

【文档 B】
- 标题：《${t.title}》
- 笔记本：${t.boxName||t.box}
- 存储路径：${t.hpath}
- 更新时间：${O(t.updated)}
- 字数：${t.length} 字
- 正文摘录：
${t.snippet||"(无正文/空文档)"}

【重要原则】
1. 绝对严谨：重名不代表重复！如果两篇文档在不同分类目录且正文关注点不同，必须判定为“独立主题文档”，并建议“保留两者”，严防误删！
2. 若一方为 0 字空占位而另一方有实质内容，请判定为“空壳与实体”。
3. 若两篇在同一目录且正文相似但有增量，请判定为“版本分叉”，建议“增量合并”。
4. 严禁代替用户决策！如果建议区分改名，请给出【推荐新标题：XXX】。

请直接以清晰的 Markdown 结构输出以下 3 项（请勿输出开场白或多余废话）：
### 1. 关系定性与相似度
- 定性：[独立主题 / 空壳与实体 / 版本演进分叉 / 纯冗余副本]
- 相似度评估：[约 XX%]

### 2. 核心信息差异
- 文档 A 独有特征：...
- 文档 B 独有特征：...

### 3. 专家处置建议
- 建议：[保留两者 / 建议保留文档 A 并清理空壳 B / 建议增量合并等]
- 推荐新标题：[如需改名请填新标题，否则填无]
- 理由：...
`,i="",l="siyuan-ai",r=0,o,f=typeof d<"u"&&d.getSharedAiRouter?d.getSharedAiRouter():null;if(f){let u=await f.chat({messages:[{role:"user",content:a}],taskType:"chat",signal:n?.signal});if(n?.signal?.aborted)throw new Error("AI request aborted");u.ok&&u.content&&(i=u.content.trim(),l=u.provider,r=u.latencyMs,u.fallbackHistory&&u.fallbackHistory.length>0&&(o=u.fallbackHistory.map(m=>`${m.provider}: ${m.error}`).join(" ➔ ")))}else i=await _e(a,n?.signal);if(n?.signal?.aborted)throw new Error("AI request aborted");if(i&&i.length>20){let u="independent-topic",m="🟢 独立主题文档 (保留两者)",h="var(--b3-theme-success,#059669)",v="keep-both";/空壳|占位/i.test(i)?(u="shell-and-content",m="⚪ 空壳与实质内容",h="var(--b3-theme-warning,#d97706)",v=e.length===0?"keep-second":"keep-first"):/纯冗余|完全重复|多端重复/i.test(i)?(u="identical-duplicate",m="🔴 纯冗余副本",h="var(--b3-theme-error,#ef4444)",v="manual-review"):/分叉|版本/i.test(i)&&(u="version-fork",m="⚠️ 版本演进分叉",h="var(--b3-theme-warning,#d97706)",v="merge-incremental");let p=30,b=i.match(/(\d{1,3})%/);b&&b[1]&&(p=Number(b[1]));let g,_=i.match(/推荐新标题[：:]\s*([^\r\n]+)/);return _&&_[1]&&!/无|不改|原名/i.test(_[1])&&(g=_[1].replace(/[《》]/g,"").trim()),{channel:l,latencyMs:r,fallbackTrace:o,similarityPercent:p,category:u,categoryLabel:m,categoryBadgeColor:h,keyDifferences:[],recommendation:"AI 智能参谋已生成专业研判建议。请查看下方详情并选择一键采纳或手动处置。",suggestedAction:v,suggestedRenameTitle:g,rawMarkdown:i}}}catch(a){if(n?.signal?.aborted)throw a}if(n?.signal?.aborted)throw new Error("AI request aborted");return this.heuristicJudge(e,t)},judgeConflictPair(e){let t=e.title.replace(/\s*[\(_（](?:冲突|conflict)[^\)）]*[\)）]/gi,"").replace(/_conflict_\w+/gi,"").trim(),n=e.baseDocId?{id:e.baseDocId,title:e.baseDocTitle||t,length:e.baseDocLength||0,updated:e.baseDocUpdated||""}:null,a=`${t} (离线分叉-${(e.updated||"").slice(0,8)||"副本"})`;if(!n)return{recommendation:"全库未检索到对应的原件文档，可能原件已被重命名或移除。建议先点击【打开对比】查阅内容，或重命名为独立文档保留。",suggestedAction:"rename-conflict",suggestedTitle:a,details:["未匹配到同名基础文档","建议保留或人工排查"]};let i=(e.length||0)-n.length;return i>0?{recommendation:`冲突版本 (${e.length}字) 比原件 (${n.length}字) 多 ${i} 字！疑似移动端离线新增了实质内容。强烈建议点击【🔄 增量合并进原件】，将离线增量无损追加回原件！`,suggestedAction:"merge-incremental",suggestedTitle:a,details:[`冲突版字数：${e.length||0} 字`,`原件字数：${n.length} 字`,`更新时间：冲突版 ${O(e.updated)} vs 原件 ${O(n.updated)}`]}:e.length===0?{recommendation:"冲突版为 0 字空文档，原件保留有实质正文。可安全点击【🗑️ 清理冲突版】将其移入回收站。",suggestedAction:"keep-base",suggestedTitle:a,details:["冲突版为 0 字空文档","原件数据完整健康"]}:{recommendation:`冲突版与原件内容量接近 (差额 ${Math.abs(i)} 字)。建议点击【🔄 增量合并】自动保留双方新内容，或【✏️ 规范改名】消除冲突红标。`,suggestedAction:"merge-incremental",suggestedTitle:a,details:[`冲突版：${e.length||0} 字 · ${O(e.updated)}`,`原件：${n.length} 字 · ${O(n.updated)}`]}},judgeOrphanDailyNote(e){return e.isEmpty||(e.pendingBlocksCount||0)===0?{safeToMerge:!0,recommendation:"此日记为 0 字空占位壳文档，无任何实质记事流水。点击【🧹 清理空占位】可安全移入回收站，不会对您的主日记产生任何影响。",details:["孤立日记内无有效段落流水","主日记数据保持原样"]}:{safeToMerge:!0,recommendation:`此孤立日记中包含 ${e.pendingBlocksCount||1} 处记事流水（共 ${e.length} 字）。点击【🔄 一键合并】将采用增量幂等模式安全迁入主日记文末，主日记中已有记录将 100% 保留，绝不覆盖！`,details:[`待迁流水摘要：${e.snippet.slice(0,80)}…`,e.mainDocId?`对应主日记已存在 (${e.mainDocLength||0} 字)，合并后将追加于文末`:"对应主日记未初始化，合并时将自动创建","合并完成后孤立文档移入回收站，随时可撤销还原"]}}},Ye=[{id:"siliconflow",name:"硅基流动 (SiliconFlow)",shortName:"硅基流动",tagline:"国产高可用云端中转 · 极低门槛与丰富前沿模型",freeQuotaHint:"🎁 注册即送 2000 万 Token (¥14 额度)",costHint:"免费额度极充裕 · 赠额耗尽后极低成本 (约 ¥0.001/千字)",badgeText:"重点推荐",badgeColor:"#10b981",baseUrl:"https://api.siliconflow.cn/v1",defaultModel:"deepseek-ai/DeepSeek-V3",recommendedModels:["deepseek-ai/DeepSeek-V3","deepseek-ai/DeepSeek-R1","Qwen/Qwen2.5-7B-Instruct","THUDM/glm-4-9b-chat"],referralUrl:"https://cloud.siliconflow.cn/i/eFm443fW",officialUrl:"https://siliconflow.cn/",features:["注册即送 ¥14 / 2000万 Token 体验金","DeepSeek-V3 / R1 满血版极速直连","标准 OpenAI 协议无缝兼容","千兆骨干专线，平均延迟仅两三百毫秒"]},{id:"deepseek",name:"DeepSeek 官方开放平台",shortName:"DeepSeek",tagline:"开源之光 · 业界顶尖推理模型与极致性价比",freeQuotaHint:"新用户注册绑定即送 500 万 Token 体验包",costHint:"价格极度亲民 (输入仅 ¥1/M · 输出 ¥2/M)",badgeText:"旗舰推理",badgeColor:"#3b82f6",baseUrl:"https://api.deepseek.com/v1",defaultModel:"deepseek-chat",recommendedModels:["deepseek-chat","deepseek-reasoner"],referralUrl:"",officialUrl:"https://platform.deepseek.com/",features:["DeepSeek-V3 全能大模型","DeepSeek-R1 深度长思维链","命中上下文缓存享 1 折优惠","官方原生直连 API 端点"]},{id:"bailian",name:"阿里云百炼 (通义千问)",shortName:"阿里百炼",tagline:"企业级安全合规 · 阿里通义主力大模型集群",freeQuotaHint:"新开通百炼赠送千问主力模型 100~400 万免费 Token",costHint:"按量计费 · 阿里云基础设施稳定不丢包",badgeText:"企业级稳定",badgeColor:"#ff6a00",baseUrl:"https://dashscope.aliyuncs.com/compatible-mode/v1",defaultModel:"qwen-plus",recommendedModels:["qwen-plus","qwen-turbo","qwen-max"],referralUrl:"",officialUrl:"https://bailian.console.aliyun.com/",features:["阿里通义千问 2.5 旗舰集群","OpenAI 兼容模式一键接入","金融级安全合规与高可用保障","大厂 SLA 服务保证不掉线"]},{id:"zhipu",name:"智谱清言 (BigModel GLM)",shortName:"智谱清言",tagline:"清华自研基座 · 中文常识与语义结构化特化",freeQuotaHint:"新注册赠送 2500 万 Token 资源包",costHint:"GLM-4-Flash 个人开发者永久免费调用",badgeText:"中文特化",badgeColor:"#6366f1",baseUrl:"https://open.bigmodel.cn/api/paas/v4",defaultModel:"glm-4-flash",recommendedModels:["glm-4-flash","glm-4","glm-4-air"],referralUrl:"",officialUrl:"https://open.bigmodel.cn/",features:["GLM-4-Flash 个人永久免费","中文语境与知识结构化出色","支持 Function Calling / 深度拟题"]},{id:"moonshot",name:"月之暗面 Kimi (Moonshot)",shortName:"Kimi",tagline:"长文本理解先驱 · 超强长文摘要与考题拆解",freeQuotaHint:"新注册赠送 ¥15 开发者体验金",costHint:"长文本无损保持 · 阶梯式定价",badgeText:"长文专家",badgeColor:"#0ea5e9",baseUrl:"https://api.moonshot.cn/v1",defaultModel:"moonshot-v1-8k",recommendedModels:["moonshot-v1-8k","moonshot-v1-32k","moonshot-v1-128k"],referralUrl:"",officialUrl:"https://platform.moonshot.cn/",features:["长达 128k/200k 超长上下文窗口","复杂笔记与大纲无损保持记忆","语义细节检索极其精准"]},{id:"openrouter",name:"OpenRouter (全球模型聚合)",shortName:"OpenRouter",tagline:"一处配置 · 随心调用全球主流开源与商业大模型",freeQuotaHint:"内置数十款带有 :free 标签的永久 0 元开源模型",costHint:"按 Token 实际成本扣费 · 支持单 Key 路由多模型",badgeText:"全球聚合",badgeColor:"#8b5cf6",baseUrl:"https://openrouter.ai/api/v1",defaultModel:"meta-llama/llama-3.1-70b-instruct",recommendedModels:["meta-llama/llama-3.1-70b-instruct","google/gemini-flash-1.5","mistralai/mistral-7b-instruct:free"],referralUrl:"",officialUrl:"https://openrouter.ai/",features:["聚合 Claude/GPT-4o/Llama/Gemini 全球模型","数十款 :free 社区开源模型 0 元免充值","统一 OpenAI 标准格式请求"]},{id:"groq",name:"Groq (极速推理引擎)",shortName:"Groq",tagline:"专用 LPU 硬件芯片 · 体验每秒 500+ 字闪电响应",freeQuotaHint:"免费版提供充足的每分钟请求限制 (RPM/RPD)",costHint:"超高吞吐 · 拟题与打卡闪念几乎 0 延迟秒出",badgeText:"毫秒极速",badgeColor:"#f43f5e",baseUrl:"https://api.groq.com/openai/v1",defaultModel:"llama-3.3-70b-versatile",recommendedModels:["llama-3.3-70b-versatile","llama-3.1-8b-instant","mixtral-8x7b-32768"],referralUrl:"",officialUrl:"https://console.groq.com/",features:["专用 LPU 芯片架构，500+ Token/s","流式输出几近无感知延迟","免费配额充裕，适合高速高频拟题"]}];function Ze(){return typeof d<"u"&&Array.isArray(d.AI_PROVIDER_REFERRALS)?d.AI_PROVIDER_REFERRALS:Ye}let le="lv_ai_public_free_expected_origin_v1",ce="lv_ai_router_config_v1";function Ae(e){let t=typeof e=="string"?e.trim():"";if(!t)return"";try{let n=new URL(t);return n.protocol==="https:"||n.protocol==="http:"?t:""}catch{return""}}function z(e){let t=typeof e=="string"?e.trim():"";if(!t)return"";try{let n=new URL(t);return n.protocol==="https:"||n.protocol==="http:"?n.origin:""}catch{return""}}function de(){try{let e=typeof k<"u"&&k?k.getItem(le):"",t=z(e);if(t)return t}catch{}try{let t=z((typeof d<"u"?d:null)?.__LV_AI_PUBLIC_FREE_EXPECTED_ORIGIN__);if(t)return t}catch{}try{let e=typeof k<"u"&&k?k.getItem(ce):"";if(e){let t=JSON.parse(e),n=z(t?.publicFree?.expectedOrigin);if(n)return n}}catch{}return""}function J(e){let t=z(e);try{typeof k<"u"&&k&&(t?k.setItem(le,t):k.removeItem(le))}catch{}try{let n=typeof d<"u"?d:null;n&&(t?n.__LV_AI_PUBLIC_FREE_EXPECTED_ORIGIN__=t:delete n.__LV_AI_PUBLIC_FREE_EXPECTED_ORIGIN__)}catch{}return t}function ne(e){let t=z(e);try{let n=typeof k<"u"&&k?k.getItem(ce):"";if(!n)return;let a=JSON.parse(n);if(!a||typeof a!="object")return;let i=a.publicFree&&typeof a.publicFree=="object"?{...a.publicFree}:{enabled:!1};t?i.expectedOrigin=t:delete i.expectedOrigin,a.publicFree=i,typeof k<"u"&&k&&k.setItem(ce,JSON.stringify(a))}catch{return}try{let n=typeof d<"u"&&typeof d.getSharedAiRouter=="function"?d.getSharedAiRouter():null;n&&typeof n.updateConfig=="function"&&n.updateConfig({publicFree:t?{expectedOrigin:t}:{expectedOrigin:void 0}})}catch{}}function Se(){try{if(typeof d<"u"&&typeof d.loadAiRouterConfig=="function"){let e=d.loadAiRouterConfig(),t=typeof e?.publicFree?.endpoint=="string"?e.publicFree.endpoint.trim():"";if(t)return t}}catch{}try{let e=typeof d<"u"&&typeof d.getSharedAiRouter=="function"?d.getSharedAiRouter():null,t=e&&typeof e.getConfig=="function"?e.getConfig():null,n=typeof t?.publicFree?.endpoint=="string"?t.publicFree.endpoint.trim():"";if(n)return n}catch{}return""}function et(){let e=Se();if(e)return z(e);try{if(typeof N=="function"){let t=N({channel:"public_free"});return z(t?.origin)}}catch{}return""}function tt(e,t){let n=e.querySelector(".lv-cfg-ai-public-free-toggle, .lv-ai-public-free-toggle"),a=!!n?.checked,i=z(t?.expectedOrigin)||de();a&&i?(J(i),ne(i),n?.setAttribute("data-expected-origin",i)):a||(J(""),ne(""),n?.removeAttribute("data-expected-origin"))}let Le={siyuan:{icon:"🟢",name:"思源内置智能体"},user_custom:{icon:"🔵",name:"自配商用 Key"},ollama:{icon:"🟣",name:"本地 Ollama"},public_free:{icon:"🌐",name:"免费公用池"},rule_fallback:{icon:"⚡",name:"离线规则草稿"}};function Te(e,t){try{let n=typeof d<"u"&&(d.__LV_KIT_ASSET_OWNER_PLUGIN__||d.__LV_KIT_AI_HUB_SOURCE__)||"xiaolv-common",a={...e&&e!=="auto"?{preferredProvider:e}:{},source:String(n)};if(typeof d.describeSharedAiRoute=="function")return d.describeSharedAiRoute(a);if(typeof d.describeAiRoute=="function"){let i=t||(typeof d.loadAiRouterConfig=="function"?d.loadAiRouterConfig():{});return d.describeAiRoute(i,a)}}catch{}return null}function Ce(e){let t=typeof e=="number"&&Number.isFinite(e)?e:0;return t<=0?"0":t<1e3?`${Math.round(t)} 毫秒`:`${(t/1e3).toFixed(t%1e3===0?0:1)}`}function nt(e){switch(e?.egress){case"local":return{text:"🏠 本机",color:"#10b981"};case"lan":return{text:"🏠 局域网",color:"#10b981"};case"provider_dependent":return{text:"❓ 取决于思源供应商",color:"#f59e0b"};default:return{text:"🌐 出机",color:"#ef4444"}}}function Me(e,t){return(Array.isArray(e?.hops)?e.hops:[]).map((a,i)=>{let l=String(a?.provider||""),r=Le[l]||{icon:"•",name:String(a?.tierName||"通道")},o=nt(a),f=l==="rule_fallback"?"始终可用（非 AI 生成）":a?.configured===!1?"未配置（会快速失败）":"未检测",u=[a?.endpoint,a?.model,a?.note].filter(Boolean).join(" · "),m=t===l;return`<div class="lv-ai-wf-node lv-ai-node-${y(l)} ${m?"preferred":""}" data-provider="${y(l)}" title="${y(u)}"><div style="display:flex;align-items:center;justify-content:space-between;gap:4px;"><span class="lv-ai-wf-order" style="font-size:10px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">第 ${i+1} 站</span><span style="font-size:9px;font-weight:600;color:${o.color};white-space:nowrap;">${o.text}</span></div><div style="font-size:11.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);display:flex;align-items:center;gap:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><span>${r.icon}</span><span>${y(r.name)}</span></div><span class="lv-ai-status-badge lv-ai-probe-${y(l)}" style="font-size:9.5px;">${y(f)}</span></div>`}).join('<div class="lv-ai-wf-arrow">➔</div>')}function Pe(e){let t=Array.isArray(e?.blocked)?e.blocked:[];return t.length?`<div class="lv-ai-wf-blocked"><span style="font-weight:600;">未参与本次链路：</span>${t.map(a=>{let i=Le[String(a?.provider||"")]||{icon:"•",name:String(a?.tierName||"通道")},l=String(a?.blockedReason||"不参与本次链路");return`<span class="lv-ai-wf-blocked-item" title="${y(l)}">⛔ ${i.icon} ${y(i.name)}：${y(l)}</span>`}).join("")}</div>`:'<div class="lv-ai-wf-blocked"><span class="lv-ai-wf-blocked-item">✅ 无被阻断通道</span></div>'}function He(e){if(!e)return"";if(e.forcedOffline)return"强制纯离线：只产出本地规则草稿，不发起任何网络请求";let t=Array.isArray(e.hops)?e.hops:[];if(!t.length)return`当前配置下不会尝试任何通道${e.summary?`（${String(e.summary)}）`:""}`;let n=[`实际尝试 ${t.length} 站`,`最坏约 ${Ce(e.worstCaseMs)} 秒（总预算 ${Ce(e.totalBudgetMs)} 秒）`,e.leavesDevice?"含数据出机":"纯本机/局域网"];return e.aiSiyuanOnly&&n.push("仅允许思源本体 AI"),n.join(" · ")}function rt(e="auto",t){let n=Te(e,t),a=!!(n&&Array.isArray(n.hops)),i="",l="",r="🌊 五级自适应降级链路（参考）",o="静态五级参考（共享路由预检不可用）",f="";if(a)r="🧭 当前生效链路（按实际尝试顺序）",o=He(n),i=Me(n,e),l=Pe(n),f=`<span class="lv-ai-chip ${n.leavesDevice?"":"success"}" title="按当前配置，整条链路是否会离开本机">${n.leavesDevice?"🌐 含出机":"🏠 不出机"}</span>`;else{let h=[{key:"siyuan",tier:"第 1 级",name:"思源智能体",icon:"🟢",initial:"未检测"},{key:"user_custom",tier:"第 2 级",name:"自配商用Key",icon:"🔵",initial:"未配置"},{key:"ollama",tier:"第 3 级",name:"本地Ollama",icon:"🟣",initial:"未检测"},{key:"public_free",tier:"第 4 级",name:"免密公用池",icon:"🌐",initial:"默认关闭"},{key:"rule_fallback",tier:"第 5 级",name:"离线规则",icon:"⚡",initial:"始终就绪"}];h.forEach((v,p)=>{let b=e===v.key;i+=`<div class="lv-ai-wf-node lv-ai-node-${v.key} ${b?"preferred":""}" data-provider="${v.key}"><div style="display:flex;align-items:center;justify-content:space-between;gap:4px;"><span style="font-size:10px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">${v.tier}</span>${b?'<span style="font-size:9.5px;color:var(--lv-lp-accent,#2563eb);font-weight:600;">★首选</span>':""}</div><div style="font-size:11.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);display:flex;align-items:center;gap:3px;white-space:nowrap;"><span>${v.icon}</span><span>${v.name}</span></div><span class="lv-ai-status-badge lv-ai-probe-${v.key}" style="font-size:9.5px;">${v.initial}</span></div>`,p<h.length-1&&(i+='<div class="lv-ai-wf-arrow">➔</div>')})}let u=a&&Array.isArray(n.hops)&&n.hops.length===0?`<div style="padding:8px 10px;border-radius:8px;border:1px dashed rgba(245,158,11,0.4);background:rgba(245,158,11,0.06);font-size:11px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">⚠️ ${y(String(n.summary||"本次调用不会尝试任何通道"))}</div>`:"",m=a&&n.aiSiyuanOnly?'<div style="margin-top:6px;padding:6px 9px;border-radius:6px;background:rgba(245,158,11,0.08);border:1px dashed rgba(245,158,11,0.35);font-size:10.5px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">⚠️ 已开启「仅允许思源本体 AI」：外部通道不参与。思源自身也可能指向云端供应商，是否出机以第 1 站的标记为准。</div>':"";return`
      <div class="lv-ai-waterfall-card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;">
            <span style="font-size:13px;">🧭</span>
            <strong style="font-size:12px;color:var(--lv-lp-text,#0f172a);">${y(r)}</strong>
            ${f}
            <span class="lv-ai-wf-subtitle" style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);line-height:1.45;">${y(o)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            <span class="lv-ai-global-test-summary" style="font-size:10.5px;font-weight:600;color:var(--lv-lp-text-sub);"></span>
            <button type="button" class="lv-pop-sub-btn lv-ai-test-all-btn" style="padding:2px 8px;font-size:10.5px;font-weight:600;border-radius:6px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));color:var(--lv-lp-accent,#2563eb);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));cursor:pointer;">🧪 一键全级测速</button>
          </div>
        </div>
        ${u}
        <div class="lv-ai-waterfall-track">
          ${i}
        </div>
        ${l}
        ${m}
      </div>
    `}function at(){let e=Ze(),t="";return e.forEach(n=>{let a=n.id==="siliconflow",i=Ae(n.referralUrl),l=!!i;t+=`
          <div class="lv-ai-referral-card ${a?"featured":""}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <strong style="font-size:12px;color:var(--lv-lp-text,#0f172a);">${y(n.name)}</strong>
              ${n.badgeText?`<span class="lv-ai-chip" style="font-size:9.5px;color:${n.badgeColor||"#2563eb"};border-color:color-mix(in srgb, ${n.badgeColor||"#2563eb"} 35%, transparent);">${y(n.badgeText)}</span>`:""}
            </div>
            <div style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);line-height:1.4;">${y(n.tagline)}</div>
            <div style="font-size:11px;font-weight:600;color:#10b981;line-height:1.4;background:rgba(16,185,129,0.06);padding:3px 6px;border-radius:4px;border:1px dashed rgba(16,185,129,0.25);">
              ${y(n.freeQuotaHint)}
            </div>
            <div style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">${y(n.costHint)}</div>
            <div style="display:flex;align-items:center;gap:6px;margin-top:4px;flex-wrap:wrap;">
              <button type="button" class="lv-pop-sub-btn lv-ai-fill-vendor-btn" data-base-url="${y(n.baseUrl)}" data-model="${y(n.defaultModel)}" data-vendor-name="${y(n.shortName)}" style="padding:2.5px 8px;font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid var(--lv-lp-border);border-radius:5px;cursor:pointer;">
                ⚡ 一键填入配置
              </button>
              ${l?`
                <button type="button" class="lv-pop-sub-btn lv-ai-open-referral-btn" data-url="${y(i)}" style="padding:2.5px 8px;font-size:10.5px;font-weight:600;color:#10b981;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:5px;cursor:pointer;">
                  🎁 领赠额 / 注册直达
                </button>
              `:""}
            </div>
          </div>
        `}),`
      <div style="margin-top:6px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
          <span style="font-size:11.5px;font-weight:700;color:var(--lv-lp-text,#0f172a);">🌟 推荐主流服务商与免费赠额直达</span>
          <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">点击「一键填入」即可极速配置</span>
        </div>
        <div class="lv-ai-referrals-grid">
          ${t}
        </div>
      </div>
    `}function it(e,t=!1){let n=e.userCustom||{},a=e.ollama||{},i=e?.publicFree?.enabled===!0,l=de(),r=!!(n.hasSecret||n.apiKey||typeof d<"u"&&d.hasTier2SecretConfigured?.()),o=r?"•••••••• (已安全存入思源密钥库，留空保持不变)":"sk-...";return`
      <div style="display:flex;flex-direction:column;gap:10px;">
        <!-- Card 1: 思源内置智能体 -->
        <div class="lv-ai-tier-card" data-tier="1">
          <div class="lv-ai-tier-header">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;color:var(--lv-lp-text,#0f172a);">🟢 第 1 级 · 思源内置智能体</strong>
              <span class="lv-ai-chip">思源全局设置计费</span>
              <span class="lv-ai-chip">供应商由思源决定</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="lv-ai-status-badge lv-ai-tier-badge-siyuan lv-ai-probe-siyuan">未检测</span>
              <button type="button" class="lv-pop-sub-btn lv-ai-test-tier-btn" data-provider="siyuan" style="padding:1.5px 7px;font-size:10px;">🧪 测速</button>
            </div>
          </div>
          <div style="font-size:11.5px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">
            💡 <strong>说明</strong>：复用思源笔记「设置 ➔ AI」中的官方服务商或自定义配置。若您已在思源配置好大模型，小驴全家桶自动优先调用，无需重复填写。<strong style="color:#f59e0b;">注意：思源自身也可能指向云端供应商，数据是否出机取决于你在思源里选的供应商。</strong>
          </div>
        </div>

        <!-- Card 2: 自配商用 API -->
        <div class="lv-ai-tier-card" data-tier="2">
          <div class="lv-ai-tier-header">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;color:var(--lv-lp-text,#0f172a);">🔵 第 2 级 · 自配商用 API</strong>
              <span class="lv-ai-chip success">赠海量免费额度</span>
              <span class="lv-ai-chip accent">本机密钥库保存 · 受限环境须自查</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="lv-ai-status-badge lv-ai-tier-badge-user_custom lv-ai-probe-user_custom">${r?"密钥已配置":"未配置"}</span>
              <button type="button" class="lv-pop-sub-btn lv-ai-test-tier-btn" data-provider="user_custom" style="padding:1.5px 7px;font-size:10px;">🧪 测速</button>
            </div>
          </div>
          <div style="font-size:11.5px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">
            💡 <strong>说明</strong>：直连云端大模型（支持 DeepSeek-V3/R1、Qwen2.5 等通用模型）。密钥优先保存到本机思源密钥库（slot <code>lv_ai_secret_tier2_apikey</code>）；旧版本或在只读/受限环境保存失败时，可能以明文保存在本机浏览器存储（localStorage），体检 Doctor 会标出存储位置，可在设置中心「清除已存 Key」移除。<strong>该通道直连你填写的服务商，不做本地脱敏（自配通道不做统一脱敏，不包含人名识别），请勿发送身份证号、手机号等敏感内容。</strong>
          </div>
          ${at()}
          <div style="display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);font-weight:600;">API 基础地址</span>
              <input type="text" class="lv-cfg-ai-custom-url lv-ai-custom-url-input b3-text-field" placeholder="https://api.siliconflow.cn/v1" value="${y(n.baseUrl||"")}" style="font-size:11px;padding:4px 8px;border-radius:6px;width:min(240px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);font-weight:600;">API Key</span>
              <input type="password" class="lv-cfg-ai-custom-key lv-ai-custom-key-input b3-text-field" autocomplete="new-password" data-has-secret="${r?"true":"false"}" placeholder="${y(o)}" value="" style="font-size:11px;padding:4px 8px;border-radius:6px;width:min(240px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);font-weight:600;">模型名称</span>
              <input type="text" class="lv-cfg-ai-custom-model lv-ai-custom-model-input b3-text-field" placeholder="deepseek-ai/DeepSeek-V3" value="${y(n.model||"")}" style="font-size:11px;padding:4px 8px;border-radius:6px;width:min(240px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
            </div>
          </div>
        </div>

        <!-- Card 3: 本地 Ollama 离线推理 -->
        <div class="lv-ai-tier-card" data-tier="3">
          <div class="lv-ai-tier-header">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;color:var(--lv-lp-text,#0f172a);">🟣 第 3 级 · 本地 Ollama 离线推理</strong>
              <span class="lv-ai-chip success">0 元永久免费</span>
              <span class="lv-ai-chip">100% 数据不出设备</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="lv-ai-status-badge lv-ai-tier-badge-ollama lv-ai-probe-ollama">未检测</span>
              <button type="button" class="lv-pop-sub-btn lv-ai-test-tier-btn" data-provider="ollama" style="padding:1.5px 7px;font-size:10px;">🧪 测速</button>
            </div>
          </div>
          <div style="font-size:11.5px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">
            💡 <strong>说明</strong>：自动识别本地运行的 Ollama 服务。笔记与题库 100% 在本机显卡/CPU 计算，断网环境也能顺畅使用，无外网传输风险。推荐模型：<code>qwen2.5:7b</code> / <code>deepseek-r1:7b</code>。
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);font-weight:600;">Ollama 服务地址</span>
              <button type="button" class="lv-pop-sub-btn lv-ai-open-link-btn" data-url="https://ollama.com" style="padding:1px 6px;font-size:10px;color:var(--lv-lp-accent,#2563eb);">访问 Ollama 官网 ↗</button>
            </div>
            <input type="text" class="lv-cfg-ai-ollama-url lv-ai-ollama-url-input b3-text-field" placeholder="http://127.0.0.1:11434" value="${y(a.baseUrl||"http://127.0.0.1:11434")}" style="font-size:11px;padding:4px 8px;border-radius:6px;width:min(240px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
          </div>
        </div>

        <!-- Card 4: 公开免密免费通道 -->
        <div class="lv-ai-tier-card" data-tier="4">
          <div class="lv-ai-tier-header">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;color:var(--lv-lp-text,#0f172a);">🌐 第 4 级 · 公开免密免费通道 (默认关闭)</strong>
              <span class="lv-ai-chip success">0 元免密即用</span>
              <span class="lv-ai-chip accent">仅本通道做外发前本地脱敏</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="lv-ai-status-badge lv-ai-tier-badge-public_free lv-ai-probe-public_free">${i?"已开启":"默认关闭"}</span>
              <button type="button" class="lv-pop-sub-btn lv-ai-test-tier-btn" data-provider="public_free" style="padding:1.5px 7px;font-size:10px;">🧪 测速</button>
            </div>
          </div>
          <div style="font-size:11.5px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">
            💡 <strong>隐私与安全</strong>：默认关闭以防笔记内容意外外发；仅在您手动开启并确认提示后可用。🛡️ <strong>仅本通道</strong>会在外发前于本地掩码身份证号、手机号、邮箱、银行卡号与 API Key（不包含人名识别）；涉及隐私的文档请勿开启。
          </div>
          <div style="font-size:11px;line-height:1.5;color:#b45309;background:rgba(245,158,11,0.08);border:1px dashed rgba(245,158,11,0.35);padding:5px 8px;border-radius:6px;">
            ⚠️ <strong>真实限流</strong>：公用池约 <strong>45 秒/次、100 次/天</strong>，超限会返回 402 并直接降级。它只是默认关闭的应急体验通道，<strong>不是稳定的“可用备用”</strong>。
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
            <label style="display:inline-flex;align-items:center;gap:7px;cursor:pointer;font-size:11.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);user-select:none;">
              <input type="checkbox" class="lv-cfg-ai-public-free-toggle lv-ai-public-free-toggle" data-expected-origin="${y(l)}" ${i?"checked":""} />
              <span>启用公开免密免费通道（需二次确认数据出域）</span>
            </label>
          </div>
        </div>

        <!-- Card 5: 本地轻量规则保底 -->
        <div class="lv-ai-tier-card" data-tier="5">
          <div class="lv-ai-tier-header">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;color:var(--lv-lp-text,#0f172a);">⚡ 第 5 级 · 离线规则草稿（ok:false，不是 AI 成功）</strong>
              <span class="lv-ai-chip">0 成本 · 无需网络</span>
              <span class="lv-ai-chip">100% 纯本地运行</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="lv-ai-status-badge lv-ai-tier-badge-rule_fallback lv-ai-probe-rule_fallback">始终可用（非 AI 生成）</span>
              <button type="button" class="lv-pop-sub-btn lv-ai-test-tier-btn" data-provider="rule_fallback" style="padding:1.5px 7px;font-size:10px;">🧪 测速</button>
            </div>
          </div>
          <div style="font-size:11.5px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">
            💡 <strong>说明</strong>：本地规则/模板生成的是<strong>离线草稿</strong>，接口会如实返回 <code>ok:false</code> + <code>isFallback:true</code>，<strong>不会冒充在线 AI 成功</strong>。现在各插件会把草稿带「离线草稿」标记展示，而不是直接丢弃。
          </div>
          </div>
        </div>
      </div>
    `}function re(e,t,n){e.querySelectorAll(`.lv-ai-probe-${t}, .lv-ai-tier-badge-${t}`).forEach(i=>{if(n.ok){let l=typeof n.latencyMs=="number"?n.latencyMs:0,r=n.statusText||`${l}ms`;i.textContent=`✓ ${r}`,i.style.color="#10b981",i.style.borderColor="rgba(16, 185, 129, 0.35)",i.style.background="rgba(16, 185, 129, 0.08)"}else{let l=n.statusText||n.error||"未配置/不可用";i.textContent=`○ ${l}`;let r=l.includes("未")||l.includes("已停用");i.style.color=r?"var(--lv-lp-text-sub,#64748b)":"#ef4444",i.style.borderColor=r?"var(--lv-lp-border,rgba(15,23,42,0.12))":"rgba(239, 68, 68, 0.35)",i.style.background=r?"var(--lv-lp-panel-bg,#f8fafc)":"rgba(239, 68, 68, 0.06)"}})}function Oe(e,t,n){if(typeof c>"u"||!c.body){t();return}let a=typeof N=="function"?N(n||{channel:"public_free"}):{kind:"public_free",label:"免密公用池",hostname:"",origin:""},i=String(a?.label||"免密公用池"),l=z(a?.origin),r=c.createElement("div");r.id="lv-ai-tier4-confirm-mask",r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","确认开启公开免密免费通道"),r.setAttribute("data-expected-origin",l),r.style.cssText="position:fixed;inset:0;z-index:var(--lv-z-confirm,1350);background:rgba(15,23,42,0.45);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;",r.innerHTML=`
      <div style="width:min(92vw,420px);background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#0f172a);border:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.14));border-radius:14px;padding:18px 20px;box-shadow:0 24px 60px rgba(15,23,42,0.3);display:flex;flex-direction:column;gap:12px;">
        <div style="font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px;">
          <span>🌐</span><span>确认开启公开免密免费通道？</span>
        </div>
        <div style="font-size:12px;padding:6px 10px;border-radius:8px;background:var(--b3-theme-background,#f8fafc);border:1px solid var(--b3-border-color,rgba(128,128,128,0.2));color:var(--b3-theme-on-surface,#222);">
          <strong>真实目标去向：</strong><span class="lv-ai-dest-label">${y(i)}</span>${l?` <span style="opacity:0.7;">(${y(l)})</span>`:""}
        </div>
        <div style="font-size:12.5px;line-height:1.6;color:var(--b3-theme-on-surface-light,#475569);">
          开启后，当思源智能体、自填密钥与本地 Ollama 均不可用时，请求内容将在本地掩码身份证号、手机号、邮箱、银行卡号与 API Key（不包含人名识别）后，外发至上述锁定目标接口（已绑定来源域名防止临时漂移）。该通道约 45 秒/次、100 次/天，超限返回 402 会直接降级。请勿在涉密或敏感文档场景下开启。
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px;">
          <button type="button" class="lv-tier4-cancel-btn b3-button b3-button--outline" style="padding:6px 14px;border-radius:8px;cursor:pointer;">取消（保持关闭）</button>
          <button type="button" class="lv-tier4-confirm-btn b3-button" style="padding:6px 14px;border-radius:8px;background:var(--b3-theme-primary,#2563eb);color:#fff;border:none;cursor:pointer;font-weight:600;">确认外发并开启</button>
        </div>
      </div>
    `;let o=!1,f=null,u=m=>{if(!o){o=!0;try{f?.close()}catch{try{r.remove()}catch{}}m?e({destinationLabel:i,expectedOrigin:l}):t()}};r.querySelector(".lv-tier4-cancel-btn")?.addEventListener("click",()=>u(!1)),r.querySelector(".lv-tier4-confirm-btn")?.addEventListener("click",()=>u(!0)),he(r,()=>u(!1)),f=me({id:"lv-ai-tier4-confirm-mask",element:r,surfaceStack:P,surfaceType:"dialog",surfaceLayer:"modal",priority:300,initialFocus:".lv-tier4-cancel-btn",restoreFocus:!0,closeOnEscape:!0,onDismiss:()=>(u(!1),!0)})}function ot(e,t,n){let a=i=>{t?.(i),tt(e,i);let l=e.querySelector(".lv-cfg-ai-pref-provider, .lv-ai-pref-provider-select")?.value||"auto",r=typeof d.loadAiRouterConfig=="function"?d.loadAiRouterConfig():void 0,o=Te(l,r);if(o&&Array.isArray(o.hops)){let f=e.querySelector(".lv-ai-waterfall-track");f&&(f.innerHTML=Me(o,l));let u=e.querySelector(".lv-ai-wf-blocked");u&&(u.outerHTML=Pe(o));let m=e.querySelector(".lv-ai-wf-subtitle");m&&(m.textContent=He(o));let v=e.querySelector(".lv-ai-waterfall-card")?.querySelector(".lv-ai-chip");v&&(v.classList.toggle("success",!o.leavesDevice),v.textContent=o.leavesDevice?"🌐 含出机":"🏠 不出机")}e.querySelectorAll(".lv-ai-wf-node").forEach(f=>{let u=f.getAttribute("data-provider");f.classList.toggle("preferred",u===l)}),n?.("✓ AI 调度配置已更新（新请求生效）")};e.querySelectorAll("input, select").forEach(i=>{if(i.classList?.contains("lv-cfg-ai-public-free-toggle")||i.classList?.contains("lv-ai-public-free-toggle")){i.addEventListener("change",()=>{let l=i,r=e.querySelector(".lv-ai-tier-badge-public_free, .lv-ai-probe-public_free");if(l.checked){l.checked=!1;let o=Se();Oe(u=>{let m=z(u?.expectedOrigin),h=et();if(!m||h&&h!==m){l.checked=!1,l.removeAttribute("data-expected-origin"),J(""),ne(""),r&&(r.textContent="默认关闭",r.style.color=""),n?.("外发目标域名未确认或已变化，已保持关闭");return}let v=J(m);l.checked=!0,l.setAttribute("data-expected-origin",v),r&&(r.textContent="已开启",r.style.color="#10b981"),a({destinationLabel:String(u?.destinationLabel||""),expectedOrigin:v})},()=>{l.checked=!1,l.removeAttribute("data-expected-origin"),J(""),ne(""),r&&(r.textContent="默认关闭",r.style.color="")},o?{channel:"public_free",endpoint:o}:{channel:"public_free"})}else l.removeAttribute("data-expected-origin"),J(""),r&&(r.textContent="默认关闭",r.style.color=""),a()});return}i.addEventListener("change",a)}),e.querySelectorAll(".lv-ai-fill-vendor-btn").forEach(i=>{i.addEventListener("click",l=>{l.preventDefault(),l.stopPropagation();let r=i.getAttribute("data-base-url")||"",o=i.getAttribute("data-model")||"",f=i.getAttribute("data-vendor-name")||"推荐厂商",u=e.querySelector(".lv-cfg-ai-custom-url, .lv-ai-custom-url-input"),m=e.querySelector(".lv-cfg-ai-custom-model, .lv-ai-custom-model-input"),h=e.querySelector(".lv-cfg-ai-custom-key, .lv-ai-custom-key-input");u&&(u.value=r),m&&(m.value=o),h&&h.focus(),a();let v=`✓ 已填入 ${f} 接口与模型配置，请填入您的 API Key`;n?n(v):typeof S<"u"&&typeof S.capsule=="function"&&S.capsule({source:"AI 调度中枢",message:v,duration:3e3,level:"success",archive:!1})})}),e.querySelectorAll(".lv-ai-open-referral-btn, .lv-ai-open-link-btn").forEach(i=>{i.addEventListener("click",l=>{l.preventDefault(),l.stopPropagation();let r=Ae(i.getAttribute("data-url"));if(!r)return;let o=!1;try{let f=null;if(typeof d<"u"&&d.require)try{f=d.require("electron")}catch{}let u=f?.shell||(d?.require?d.require("electron")?.shell:null);u&&typeof u.openExternal=="function"&&(u.openExternal(r).catch(()=>{typeof d<"u"&&d.open(r,"_blank","noopener,noreferrer")}),o=!0)}catch{}if(!o&&typeof d<"u")try{d.open(r,"_blank","noopener,noreferrer")}catch{}typeof S<"u"&&typeof S.capsule=="function"&&S.capsule({source:"AI 调度中枢",message:"✓ 正在呼起默认浏览器直达平台…",duration:3e3,level:"info",archive:!1})})}),e.querySelectorAll(".lv-ai-test-all-btn").forEach(i=>{i.addEventListener("click",async l=>{l.preventDefault(),l.stopPropagation(),i.disabled=!0,i.textContent="⏳ 测速中...";let r=e.querySelector(".lv-ai-global-test-summary");r&&(r.textContent="并发测速 5 级通道...");let o=typeof d<"u"&&d.getSharedAiRouter?d.getSharedAiRouter():null;if(!o){i.disabled=!1,i.textContent="🧪 一键全级测速",r&&(r.textContent="未检测到调度中枢");return}try{let f=typeof o.testAllTiers=="function"?await o.testAllTiers():{siyuan:await o.testChannel("siyuan"),user_custom:await o.testChannel("user_custom"),ollama:await o.testChannel("ollama"),public_free:await o.testChannel("public_free"),rule_fallback:await o.testChannel("rule_fallback")};i.disabled=!1,i.textContent="🧪 重新全级测速";let u=0;for(let[m,h]of Object.entries(f))h&&h.ok&&u++,re(e,m,h);r&&(r.textContent=`✓ 5 级探测完毕：${u} 级就绪`,r.style.color=u>=2?"#10b981":"#f59e0b")}catch(f){i.disabled=!1,i.textContent="🧪 重新全级测速",r&&(r.textContent=`✗ 探测异常: ${f?.message||String(f)}`,r.style.color="#ef4444")}})}),e.querySelectorAll(".lv-ai-test-tier-btn").forEach(i=>{i.addEventListener("click",async l=>{l.preventDefault(),l.stopPropagation();let r=i.getAttribute("data-provider");if(!r)return;i.disabled=!0,i.textContent="⏳ 测速...";let o=typeof d<"u"&&d.getSharedAiRouter?d.getSharedAiRouter():null;if(!o){i.disabled=!1,i.textContent="🧪 测速";return}try{let f;r==="siyuan"&&typeof o.probeTier1=="function"?f=await o.probeTier1():r==="user_custom"&&typeof o.probeTier2=="function"?f=await o.probeTier2():r==="ollama"&&typeof o.probeTier3=="function"?f=await o.probeTier3():r==="public_free"&&typeof o.probeTier4=="function"?f=await o.probeTier4():r==="rule_fallback"&&typeof o.probeTier5=="function"?f=o.probeTier5():f=await o.testChannel(r),i.disabled=!1,i.textContent="🧪 测速",re(e,r,f)}catch(f){i.disabled=!1,i.textContent="🧪 测速",re(e,r,{ok:!1,error:f?.message||String(f),statusText:"异常"})}})})}function ue(e){if(!e||e.isConnected===!1)return!1;if(typeof c<"u"&&c.body){let t=e;for(let n=0;t&&n<64;n++){if(t===c.body||t===c.documentElement)return!0;t=t.parentElement}return!1}return e.isConnected===!0}function K(e,t=!1){if(!e||e.isConnected===!1)return!0;try{let n=t&&e.getAttribute?.("data-lv-suppressed-progress")==="1",a=e,i=0;for(;a&&i<64;){if(a.classList?.contains?.("fn__none")||typeof a.hasAttribute=="function"&&a.hasAttribute("hidden")||!(n&&a===e)&&(a.style?.display==="none"||a.style?.visibility==="hidden"))return!0;if(a===c.body||a===c.documentElement)break;a=a.parentElement,i++}return!1}catch{return!0}}let ae=null;function Re(e){if(!e)return!1;try{if(e.classList?.contains?.("protyle-wysiwyg")||e.classList?.contains?.("protyle-attr")||e.getAttribute?.("contenteditable")==="true"||typeof e.closest=="function"&&e.closest('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"]'))return!0;let t=e.parentElement,n=0;for(;t&&n<64;){if(t.classList?.contains?.("protyle-wysiwyg")||t.classList?.contains?.("protyle-attr")||t.getAttribute?.("contenteditable")==="true")return!0;t=t.parentElement,n++}}catch{}return!1}function Ie(e){if(!e||e.isConnected===!1)return!1;try{if(typeof c<"u"&&c.body){let t=e,n=0,a=!1;for(;t&&n<64;){if(t.isConnected===!1||t.classList?.contains?.("fn__none")||typeof t.hasAttribute=="function"&&t.hasAttribute("hidden")||t.style?.display==="none"||t.style?.visibility==="hidden"||t.classList?.contains?.("protyle-wysiwyg")||t.classList?.contains?.("protyle-attr")||t.getAttribute?.("contenteditable")==="true")return!1;if(t===c.body){a=!0;break}t=t.parentElement,n++}if(!a)return!1}if(typeof d<"u"&&typeof d.getComputedStyle=="function"){let t=d.getComputedStyle(e);if(t&&(t.display==="none"||t.visibility==="hidden"))return!1}return!0}catch{return!1}}function st(){if(typeof c>"u")return[];let e=[];try{if(typeof c.querySelectorAll=="function"){let t=c.querySelectorAll(".lv-ai-thinking");for(let n=0;n<t.length;n++){let a=t[n];a&&Ie(a)&&e.push(a)}}else if(typeof c.querySelector=="function"){let t=c.querySelector(".lv-ai-thinking");Ie(t)&&e.push(t)}}catch{}return e}function $e(e){if(!e||e.nodeType!==1)return!1;try{if(typeof c<"u"&&c.body&&e.parentElement!==c.body&&e.parentNode!==c.body||e.id&&e.id.startsWith("lv-")||typeof e.hasAttribute=="function"&&e.hasAttribute("data-lv-ui")||e.classList?.contains?.("lv-ai-wait-mask")||e.classList?.contains?.("lv-qw-mask"))return!1;let t=e.id==="progress",n=!!e.classList?.contains?.("b3-dialog");return!t&&!n||Re(e)||typeof e.querySelector=="function"&&e.querySelector('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"]')?!1:t?n||!!(typeof e.querySelector=="function"&&(e.querySelector(".b3-dialog__loading")||e.querySelector('[data-type="message"]'))):!!(typeof e.querySelector=="function"&&e.querySelector(".b3-dialog__loading")&&e.querySelector(".b3-dialog__scrim--progress"))}catch{return!1}}function lt(e){if(!$e(e))return!1;try{if(typeof e.hasAttribute=="function"&&e.hasAttribute("data-reindex-progress")||e.classList?.contains?.("sync-checkout__panel"))return!1;if(typeof e.querySelector=="function"){if(e.querySelector("[data-reindex-progress]")||e.querySelector(".sync-checkout__panel"))return!1;let t=e.querySelector('[data-type="message"]'),n=String(t?.textContent||"").trim();if(n)return je.test(n);let a=e.querySelector(".b3-dialog__loading"),i=String(a?.textContent||"").trim();return je.test(i)}}catch{}return!1}function ie(e){let t=typeof d<"u"?d:null,n=t?t.__LV_AI_PROGRESS_SUPPRESSOR__:ae;if(n&&(!e||typeof n.version=="number"&&n.version>=T))return n;if(!e)return null;let a=0,i=0,l;if(n&&(typeof n.version!="number"||n.version<T)){n._supportsDelegation&&(a=n.refCount,i=n.activeAiCount,l=n.mountedCardReclaimers);try{n.teardown()}catch{}}let r={version:T,_supportsDelegation:!0,refCount:a,activeAiCount:i,bodyObs:null,progressObsMap:new WeakMap,observedProgressEls:new Set,thinkingParentObsMap:new Map,suppressedEls:new Set,savedStyles:new WeakMap,mountedCardReclaimers:l||new Map,sync:()=>{},teardown:()=>{}};n&&n._supportsDelegation&&(n._supersededBy=r);let o=!1,f=p=>{try{if(p.getAttribute?.("data-lv-suppressed-progress")!=="1"){let b=p.style,g={display:typeof b?.getPropertyValue=="function"?String(b.getPropertyValue("display")||""):String(b?.display||""),displayPriority:typeof b?.getPropertyPriority=="function"?String(b.getPropertyPriority("display")||""):"",pointerEvents:typeof b?.getPropertyValue=="function"?String(b.getPropertyValue("pointer-events")||""):String(b?.pointerEvents||""),pointerEventsPriority:typeof b?.getPropertyPriority=="function"?String(b.getPropertyPriority("pointer-events")||""):""};r.savedStyles.set(p,g),p.setAttribute?.("data-lv-suppressed-progress","1"),r.suppressedEls.add(p)}p.style&&(typeof p.style.setProperty=="function"?(p.style.setProperty("display","none","important"),p.style.setProperty("pointer-events","none","important")):(p.style.display="none",p.style.pointerEvents="none"))}catch{}},u=p=>{try{if(!(p.getAttribute?.("data-lv-suppressed-progress")==="1"||r.suppressedEls.has(p)))return;p.removeAttribute?.("data-lv-suppressed-progress");let g=r.savedStyles.get(p);p.style&&(typeof p.style.setProperty=="function"?(g?.display?p.style.setProperty("display",g.display,g.displayPriority||""):p.style.removeProperty?.("display"),g?.pointerEvents?p.style.setProperty("pointer-events",g.pointerEvents,g.pointerEventsPriority||""):p.style.removeProperty?.("pointer-events")):(p.style.display=g?.display||"",p.style.pointerEvents=g?.pointerEvents||"")),r.savedStyles.delete(p),r.suppressedEls.delete(p)}catch{}},m=p=>{if(!(r.observedProgressEls.has(p)||typeof I!="function")&&!K(p,!0))try{let b=new I(()=>{if(!o){if(K(p,!0)){h(p),u(p);return}r.sync()}});b.observe(p,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["data-reindex-progress","class"]}),r.progressObsMap.set(p,b),r.observedProgressEls.add(p)}catch{}},h=p=>{try{let b=r.progressObsMap.get(p);if(b){try{b.disconnect()}catch{}r.progressObsMap.delete(p)}r.observedProgressEls.delete(p)}catch{}},v=p=>{let b=new Map;if(r.suppressedEls.size>0&&typeof I=="function"&&typeof c<"u"&&c.body)for(let g of p){let _=g,w=0;for(;_&&_!==c.body&&w<32;)Re(_)||b.set(_,{childList:!0}),_=_.parentElement,w++}for(let[g,_]of r.thinkingParentObsMap.entries())if(!b.has(g)){try{_.disconnect()}catch{}r.thinkingParentObsMap.delete(g)}for(let[g,_]of b.entries())if(!r.thinkingParentObsMap.has(g)&&!K(g))try{let w=new I(()=>{if(!o){if(K(g)){try{w.disconnect()}catch{}r.thinkingParentObsMap.delete(g),r.sync();return}r.sync()}});w.observe(g,{childList:_.childList,subtree:!1,attributes:!0,attributeFilter:["style","class","hidden"]}),r.thinkingParentObsMap.set(g,w)}catch{}};return r.sync=()=>{if(!o)try{if(r.mountedCardReclaimers&&r.mountedCardReclaimers.size>0){let w=x.now();for(let[H,R]of Array.from(r.mountedCardReclaimers.entries()))if(ue(H)){R.wasConnected=!0;let q=R.onConnect;q&&(R.onConnect=void 0,q())}else if(R.wasConnected||R.mountedAt!==void 0&&w-R.mountedAt>3e4){r.mountedCardReclaimers.delete(H);try{R.reclaim()}catch{}}if(o)return}if(typeof c>"u"||!c.body){for(let w of Array.from(r.suppressedEls))u(w);v([]);return}for(let w of Array.from(r.observedProgressEls))(w.isConnected===!1||w.parentElement!==c.body&&w.parentNode!==c.body||K(w,!0))&&(h(w),u(w));let p=st(),b=r.activeAiCount>0||p.length>0;if(!b)for(let w of Array.from(r.observedProgressEls))h(w),u(w);let g=new Set,_=c.body.children;if(_&&typeof _.length=="number")for(let w=0;w<_.length;w++){let H=_[w];!H||!$e(H)||(g.add(H),b&&!K(H,!0)?(m(H),lt(H)?f(H):u(H)):u(H))}for(let w of Array.from(r.suppressedEls))g.has(w)||u(w);v(p)}catch{}},r.teardown=()=>{o=!0,r._tornDown=!0;for(let p of Array.from(r.suppressedEls))u(p);if(r.bodyObs){try{r.bodyObs.disconnect()}catch{}r.bodyObs=null}for(let p of Array.from(r.observedProgressEls))h(p);for(let p of r.thinkingParentObsMap.values())try{p.disconnect()}catch{}r.thinkingParentObsMap.clear(),t&&t.__LV_AI_PROGRESS_SUPPRESSOR__===r&&delete t.__LV_AI_PROGRESS_SUPPRESSOR__,ae===r&&(ae=null)},t?t.__LV_AI_PROGRESS_SUPPRESSOR__=r:ae=r,r}function Y(){ie(!1)?.sync()}function pe(){if(typeof c>"u"||!c.body)return()=>{};let e=ie(!0);if(!e)return()=>{};if(e.refCount+=1,!e.bodyObs&&typeof I=="function")try{e.bodyObs=new I(()=>{e._tornDown||typeof c<"u"&&(c.visibilityState==="hidden"||K(c.body))||e.sync()}),e.bodyObs.observe(c.body,{childList:!0,subtree:!1})}catch{e.bodyObs=null}e.sync();let t=!1;return()=>{if(t)return;t=!0;let n=e;for(;n._supersededBy;)n=n._supersededBy;n.refCount=Math.max(0,n.refCount-1),n.refCount<=0&&n.activeAiCount<=0?n.teardown():n.sync()}}function De(){let e=pe(),t=ie(!1);t&&(t.activeAiCount+=1,t.sync());let n=!1;return()=>{if(!n){if(n=!0,t){let a=t;for(;a._supersededBy;)a=a._supersededBy;a.activeAiCount=Math.max(0,a.activeAiCount-1)}e()}}}function ze(e={}){te();let t=e.skipSuppressor?null:pe(),n=!1,a=()=>{if(!n){n=!0;try{t?.()}catch{}}},i=e.stages&&e.stages.length>0?e.stages.slice().sort((v,p)=>v.afterSec-p.afterSec):xe(e.scenario||"general"),l=0,r=null,o=!1,f=v=>{let p=i[0]||{afterSec:0,text:"正在思考…",icon:e.defaultIcon||"✨"};for(let b of i)if(v>=b.afterSec)p=b;else break;return{text:p.text,icon:p.icon||e.defaultIcon||"✨"}},u=f(0),m=()=>{o||(l+=1,u=f(l),e.onUpdate?.({elapsedSec:l,stageText:u.text,stageIcon:u.icon,busy:!0}),o||(r=A(m,1e3)))};return r=A(m,1e3),{getElapsedSec:()=>l,getStageText:()=>u.text,getStageIcon:()=>u.icon,getState:()=>({elapsedSec:l,stageText:u.text,stageIcon:u.icon,busy:!o}),stop:()=>{o=!0,r&&$(r),r=null,a()},dispose:()=>{o=!0,r&&$(r),r=null,a()},renderThinkingCardHtml:v=>{let p=v?.title?`<div class="lv-ai-thinking__title">${y(v.title)}</div>`:"",b=v?.cancelBtnId||"lv-ai-thinking-cancel-btn",g=v?.cancelLabel?`<button type="button" class="b3-button b3-button--cancel lv-ai-thinking__cancel" id="${b}">${y(v.cancelLabel)}</button>`:"";return[`<div class="lv-ai-thinking ${v?.extraClass||""}" role="status" aria-live="polite">`,p,'  <div class="lv-ai-thinking__glow">',`    <span class="lv-ai-thinking__icon">${u.icon}</span>`,"  </div>",`  <div class="lv-ai-thinking__stage">${y(u.text)}</div>`,`  <div class="lv-ai-thinking__timer">已思考 <b>${l}</b> 秒</div>`,'  <div class="lv-ai-thinking__progress"><div class="lv-ai-thinking__bar"></div></div>',g,"</div>"].join(`
`)}}}let Ne=0;function ct(){if(typeof D<"u")return new D;let e=new Set,t={aborted:!1,reason:void 0,addEventListener(n,a){typeof a=="function"&&e.add(a)},removeEventListener(n,a){e.delete(a)},dispatchEvent(){return!0},onabort:null,throwIfAborted(){if(t.aborted)throw t.reason??new Error("Aborted")}};return{signal:t,abort(n){if(!t.aborted&&(t.aborted=!0,t.reason=n,e.forEach(a=>{try{a()}catch{}}),typeof t.onabort=="function"))try{t.onabort()}catch{}}}}function fe(e){if(e)try{typeof e.remove=="function"?e.remove():e.parentNode&&typeof e.parentNode.removeChild=="function"&&e.parentNode.removeChild(e)}catch{}}function Z(e,t={}){te();let n=ct(),a=!1,i=!1,l=null,r=null,o=null,f=null,u=null,m=null,h=null,v=null,p=null,b=()=>{if(t.signal)try{t.signal.removeEventListener("abort",_)}catch{}},g=ze({scenario:t.scenario,stages:t.stages,defaultIcon:t.defaultIcon,skipSuppressor:!0,onUpdate:M=>{i||a||(m&&(m.textContent=r??M.stageIcon),h&&(h.textContent=l??M.stageText),v&&(v.innerHTML=`已思考 <b>${M.elapsedSec}</b> 秒`))},onCancel:t.onCancel}),_=()=>{if(!(a||i)){a=!0,g.stop();try{n.abort(t.signal?.reason??new DOMException("Aborted","AbortError"))}catch{n.abort()}q()}},w=null,H=!1,R=()=>{i||a||H||w||t.signal?.aborted||!o||!ue(o)||(H=!0,w=De())},q=()=>{if(w){let M=w;w=null,M()}else Y()};if(t.signal)if(t.signal.aborted){a=!0,g.stop();try{n.abort(t.signal.reason??new DOMException("Aborted","AbortError"))}catch{n.abort()}}else try{t.signal.addEventListener("abort",_,{once:!0})}catch{}let ge=()=>{if(!(a||i)){a=!0,g.stop(),b();try{n.abort(new DOMException("User cancelled","AbortError"))}catch{n.abort()}try{t.onCancel?.()}catch{}q()}};if(!e||typeof c>"u"||typeof c.createElement!="function")return g.dispose(),{update(){},done(){i=!0,b(),g.dispose()},destroy(){i=!0,b(),g.dispose()},cancel:ge,get signal(){return n.signal},get aborted(){return n.signal.aborted},get element(){return null},tracker:g};o=c.createElement("div"),o.className=["lv-ai-thinking",t.compact?"lv-ai-thinking--compact":"",t.extraClass||""].filter(Boolean).join(" "),o.setAttribute("role","status"),o.setAttribute("aria-live","polite"),t.title&&(f=c.createElement("div"),f.className="lv-ai-thinking__title",f.textContent=t.title,o.appendChild(f)),t.subtitle&&(u=c.createElement("div"),u.className="lv-ai-thinking__subtitle",u.textContent=t.subtitle,o.appendChild(u));let be=c.createElement("div");be.className="lv-ai-thinking__glow",m=c.createElement("span"),m.className="lv-ai-thinking__icon",m.textContent=g.getStageIcon(),be.appendChild(m),o.appendChild(be),h=c.createElement("div"),h.className="lv-ai-thinking__stage",h.textContent=g.getStageText(),o.appendChild(h),v=c.createElement("div"),v.className="lv-ai-thinking__timer",v.innerHTML=`已思考 <b>${g.getElapsedSec()}</b> 秒`,o.appendChild(v);let ve=c.createElement("div");ve.className="lv-ai-thinking__progress";let qe=c.createElement("div");if(qe.className="lv-ai-thinking__bar",ve.appendChild(qe),o.appendChild(ve),t.cancelLabel!==!1&&(p=c.createElement("button"),p.type="button",p.id=`lv-ai-thinking-cancel-${++Ne}`,p.className="b3-button b3-button--cancel lv-ai-thinking__cancel",p.textContent=t.cancelLabel||"⏹ 取消生成",p.addEventListener("click",M=>{try{M.stopPropagation?.()}catch{}ge()}),o.appendChild(p)),t.replaceContent!==!1)try{e.innerHTML=""}catch{}e.appendChild(o),R();let oe=ie(!1),Ue=()=>{o&&oe?.mountedCardReclaimers&&oe.mountedCardReclaimers.delete(o)},ut=()=>{i||(i=!0,Ue(),b(),g.dispose(),fe(o),o=null,q())},pt=M=>{i||(i=!0,Ue(),b(),g.dispose(),M?.keepDom||(fe(o),o=null),q())};return oe?.mountedCardReclaimers&&o&&oe.mountedCardReclaimers.set(o,{wasConnected:ue(o),mountedAt:x.now(),onConnect:R,reclaim:()=>{i||(i=!0,b(),g.dispose(),o=null,q())}}),Y(),{update:M=>{if(!(i||!o)){if(M.title!==void 0){if(!f)if(f=c.createElement("div"),f.className="lv-ai-thinking__title",o.children[0])try{o.insertBefore?.(f,o.children[0])}catch{o.appendChild(f)}else o.appendChild(f);f.textContent=M.title}M.subtitle!==void 0&&(u||(u=c.createElement("div"),u.className="lv-ai-thinking__subtitle",o.appendChild(u)),u.textContent=M.subtitle),M.stageText!==void 0&&(l=M.stageText||null,h&&(h.textContent=l??g.getStageText())),M.stageIcon!==void 0&&(r=M.stageIcon||null,m&&(m.textContent=r??g.getStageIcon())),M.cancelLabel!==void 0&&p&&(p.textContent=M.cancelLabel)}},done:pt,destroy:ut,cancel:ge,get signal(){return n.signal},get aborted(){return n.signal.aborted},get element(){return o},tracker:g}}function Fe(e={}){if(te(),typeof c>"u"||!c.body||typeof c.createElement!="function")return{...Z(null,e),get mask(){return null}};if(e.signal?.aborted)return{...Z(null,e),get mask(){return null}};let t=String(e.id||"").trim(),n=t;for(;!n||c.getElementById?.(n);)n=`${t||"lv-ai-wait-overlay-mask"}-${++Ne}`;let a=c.createElement("div");a.id=n,a.className="lv-ai-wait-mask",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label",e.title||"AI 正在处理"),a.tabIndex=-1;let i=c.createElement("div");i.className="lv-ai-wait-card";let l=c.createElement("div");l.className="lv-ai-wait-card__body",i.appendChild(l),a.appendChild(i);let r=!1,o=!1,f=e.signal,u=null,m=null,h=()=>{if(!o){o=!0;try{e.onCancel?.()}catch{}}},v=()=>{b(),u?.destroy(),h()},p=()=>{if(f){try{f.removeEventListener("abort",v)}catch{}f=void 0}},b=()=>{if(!r){r=!0,p();try{m?.close()}catch{}fe(a),Y()}};c.body.appendChild(a);let g=Z(l,{scenario:e.scenario,stages:e.stages,defaultIcon:e.defaultIcon,title:e.title,subtitle:e.subtitle,cancelLabel:e.cancelLabel===!1?!1:e.cancelLabel||"⏹ 取消生成",extraClass:e.extraClass,signal:e.signal,onCancel:()=>{b(),h()},replaceContent:!0});u=g;let _=null;e.showCloseButton!==!1&&(_=c.createElement("button"),_.type="button",_.className="lv-ai-wait-card__close",_.setAttribute("aria-label","取消并关闭"),_.setAttribute("title","取消 (Esc)"),_.textContent="✕",_.addEventListener("click",R=>{try{R.stopPropagation?.()}catch{}g.cancel(),b()}),i.appendChild(_)),e.closeOnMaskClick===!0&&he(a,()=>{g.cancel(),b()});let H=l.querySelector?.(".lv-ai-thinking__cancel")||_||a;try{m=me({id:n,element:a,surfaceStack:P,onDismiss:()=>e.closeOnEsc===!1?"keep":(g.cancel(),b(),!0)});try{H.focus()}catch{}}catch{}if(Y(),f)if(f.aborted)v();else try{f.addEventListener("abort",v,{once:!0})}catch{}return g.aborted&&(b(),g.destroy()),{update:g.update,done:R=>{g.done(R),b()},destroy:()=>{g.destroy(),b()},cancel:()=>{g.cancel(),b()},get signal(){return g.signal},get aborted(){return g.aborted},get element(){return g.element},get mask(){return r?null:a},tracker:g.tracker}}async function dt(e,t){let n=e?.container?Z(e.container,e):Fe(e);try{return await t(n.signal,n)}finally{n.done()}}return{version:T,lvEditorChatFallback:_e,executeAiChatRequest:we,queueAiChatRequest:Qe,persistSecretToSiyuanSlot:V,getLvAiPresetStages:xe,lvAiJudge:Xe,buildAiWaterfallFlowchartHtml:rt,buildAiTierCardsHtml:it,attachAiHubEventListeners:ot,updateTierStatusBadge:re,openTier4OutboundConfirmModal:Oe,getPublicFreeExpectedOrigin:de,installLvAiProgressSuppressor:pe,syncLvAiProgressSuppression:Y,beginLvAiWaitSession:De,createLvAiProgressTracker:ze,mountLvAiThinkingCard:Z,openLvAiWaitOverlay:Fe,withLvAiWait:dt}}var Ge={protocol:210,init:We};try{if(typeof window<"u"){let s=window;s.__LV_KIT_CHUNKS__||(s.__LV_KIT_CHUNKS__={}),s.__LV_KIT_CHUNKS__["lv-kit-ai-hub"]=Ge}}catch{}var Ct=Ge;return mt(Mt);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-ai-hub"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
