/* lv-kit-ai-hub v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var de=Object.defineProperty;var tt=Object.getOwnPropertyDescriptor;var nt=Object.getOwnPropertyNames;var rt=Object.prototype.hasOwnProperty;var at=(s,p)=>{for(var d in p)de(s,d,{get:p[d],enumerable:!0})},it=(s,p,d,M)=>{if(p&&typeof p=="object"||typeof p=="function")for(let x of nt(p))!rt.call(s,x)&&x!==d&&de(s,x,{get:()=>p[x],enumerable:!(M=tt(p,x))||M.enumerable});return s};var ot=s=>it(de({},"__esModule",{value:!0}),s);var mt={};at(mt,{createAiHubChunk:()=>Ie,default:()=>yt});var st='button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';function lt(s){if(!s||typeof s.hasAttribute!="function"||s.hasAttribute("disabled")||s.disabled===!0||String(s.tagName||"").toUpperCase()==="INPUT"&&typeof s.getAttribute=="function"&&String(s.getAttribute("type")||"").toLowerCase()==="hidden")return!1;let d=typeof s.getAttribute=="function"?s.getAttribute("tabindex"):null;if(d!==null&&Number(d)<0)return!1;let M=typeof window<"u"?window:null,x=M&&typeof M.getComputedStyle=="function"?M.getComputedStyle.bind(M):null;if(x)try{let k=x(s);if(k&&(k.visibility==="hidden"||k.visibility==="collapse"))return!1}catch{}else if(s.style&&(s.style.visibility==="hidden"||s.style.visibility==="collapse"))return!1;for(let k=s;k;k=k.parentElement){if(k.hidden===!0||typeof k.hasAttribute=="function"&&(k.hasAttribute("hidden")||k.hasAttribute("inert"))||typeof k.getAttribute=="function"&&k.getAttribute("aria-hidden")==="true"||k.style&&k.style.display==="none")return!1;if(x)try{let A=x(k);if(A&&A.display==="none")return!1}catch{}}return!0}var W="__LV_FOCUS_TRAP_STACK__",ct=[];function Pe(){if(typeof window<"u"){let s=window;return Array.isArray(s[W])||(s[W]=[]),s[W]}if(typeof globalThis<"u"){let s=globalThis;return Array.isArray(s[W])||(s[W]=[]),s[W]}return ct}function He(s){return!s||typeof s.querySelectorAll!="function"?[]:Array.from(s.querySelectorAll(st)).filter(lt)}var dt='.b3-menu, #commonMenu, .protyle-hint, [role="menu"]';function ut(s){if(!s||typeof s.closest!="function")return!1;try{return!!s.closest(dt)}catch{return!1}}function ae(s,p){if(!s||!p||typeof s!="object"||typeof p!="object")return!1;let d=s;if(typeof d.contains!="function")return!1;try{if(typeof Node=="function"){let M=s instanceof Node,x=p instanceof Node;if(M&&!x||!x&&typeof p.nodeType!="number")return!1}else if(typeof p.nodeType!="number")return!1;return!!d.contains(p)}catch{return!1}}function pt(s,p,d){if(!p||typeof p.querySelectorAll!="function")return!0;let M;try{M=Array.from(p.querySelectorAll(".b3-dialog__container")).filter(A=>!(!A||A.isConnected===!1||A.classList?.contains?.("fn__none")||A.style?.display==="none"))}catch{return!0}if(M.length===0)return!0;let x=M[M.length-1],k=typeof s.closest=="function"?s.closest(".b3-dialog__container"):null;return k?x===k||ae(x,s)||ae(s,x):!(d&&ae(x,d))}function Oe(s){let p=s;return p.keyCode===229||!!p.isComposing}function ft(s,p={}){let{initialFocus:d=null,restoreFocus:M=!0,capture:x,fallbackToContainer:k=!1}=p,A=!1,R=!1,N=null,B=null,I=_=>{if(!A||R||Oe(_)||_.key!=="Tab")return;let T=s.ownerDocument||(typeof document<"u"?document:null),v=T?T.activeElement:null;if(ut(v)||!pt(s,T,v))return;let L=He(s);if(L.length===0){k&&typeof s.focus=="function"&&(s.focus(),_.preventDefault());return}let S=L[0],H=L[L.length-1];if(!v||!ae(s,v)){_.preventDefault(),S&&typeof S.focus=="function"&&S.focus();return}_.shiftKey?v===S&&(_.preventDefault(),H&&typeof H.focus=="function"&&H.focus()):v===H&&(_.preventDefault(),S&&typeof S.focus=="function"&&S.focus())},O={get isActive(){return A},get container(){return s},activate(){if(A)return;let _=s.ownerDocument||(typeof document<"u"?document:null);_&&_.activeElement&&(N=_.activeElement);let T=Pe(),v=T[T.length-1];if(v&&v!==O&&v.pause(),T.push(O),A=!0,R=!1,s&&typeof s.addEventListener=="function"&&(typeof x=="boolean"?s.addEventListener("keydown",I,x):s.addEventListener("keydown",I)),typeof MutationObserver<"u"&&s.parentNode){let S=new MutationObserver(()=>{s.isConnected||O.release()});try{S.observe(s.parentNode,{childList:!0,subtree:!1}),B=()=>S.disconnect()}catch{}}let L=null;typeof d=="string"&&typeof s.querySelector=="function"?L=s.querySelector(d):d&&typeof d.focus=="function"?L=d:L=He(s)[0]||(k?s:null),L&&typeof L.focus=="function"&&setTimeout(()=>{A&&!R&&L&&typeof L.focus=="function"&&L.focus()},16)},release(){if(!A)return;A=!1,R=!1,B&&(B(),B=null),s&&typeof s.removeEventListener=="function"&&(typeof x=="boolean"?s.removeEventListener("keydown",I,x):s.removeEventListener("keydown",I));let _=Pe(),T=_.indexOf(O);T!==-1&&_.splice(T,1);let v=_[_.length-1];if(v&&v.unpause(),M&&N&&typeof N.focus=="function")try{N.focus()}catch{}N=null},pause(){R=!0},unpause(){R=!1}};return O}var gt=new Map;function bt(){if(typeof window<"u"){let s=window;return(!s.__LV_PORTAL_CLOSERS__||typeof s.__LV_PORTAL_CLOSERS__.get!="function")&&(s.__LV_PORTAL_CLOSERS__=new Map),s.__LV_PORTAL_CLOSERS__}return gt}function $e(s){let{id:p,element:d,mountParent:M,surfaceStack:x,surfaceId:k,surfaceType:A="dialog",surfaceLayer:R="modal",priority:N,initialFocus:B=null,restoreFocus:I=!0,fallbackToContainer:O=!0,closeOnEscape:_=!0,onDismiss:T}=s,v=bt(),L=v.get(p);if(L){try{L()}catch{}v.delete(p)}if(typeof document<"u"&&typeof document.getElementById=="function"){let P=document.getElementById(p);if(P&&P!==d)try{typeof P.__lvPortalClose=="function"?P.__lvPortalClose():P.remove()}catch{}}d.id||(d.id=p),typeof d.getAttribute=="function"&&typeof d.setAttribute=="function"&&(d.getAttribute("role")||d.setAttribute("role","dialog"),d.getAttribute("aria-modal")||d.setAttribute("aria-modal","true"));let S=M||(typeof document<"u"?document.body:null);S&&d.parentElement!==S&&typeof S.appendChild=="function"&&S.appendChild(d);let H=ft(d,{initialFocus:B,restoreFocus:I,fallbackToContainer:O}),G=k||p,F=!1,j=null,K=P=>{if(!(F||!_)&&!Oe(P)&&!(P.key!=="Escape"||P.defaultPrevented)){if(x&&typeof x.top=="function"){let q=x.top();if(q&&q.id!==G)return}if(T){let q=T();if(q===!1||q==="keep"){P.preventDefault(),P.stopPropagation();return}}P.preventDefault(),P.stopPropagation(),z()}},z=()=>{if(!F){if(F=!0,v.get(p)===z&&v.delete(p),typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("keydown",K,!0)}catch{}if(j){try{j()}catch{}j=null}else if(x&&typeof x.pop=="function")try{x.pop(G)}catch{}try{H.release()}catch{}try{d.remove()}catch{}}};if(d.__lvPortalClose=z,v.set(p,z),x&&typeof x.push=="function")try{j=x.push({id:G,type:A,layer:R,priority:N,dismiss:()=>{if(!_)return!1;if(T){let P=T();if(P===!1||P==="keep")return P}return z(),!0}})}catch{}else _&&typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("keydown",K,!0);return H.activate(),{close:z,get isClosed(){return F}}}var vt=`/* ===== 全生态通用苏格拉底式 AI 思考感知卡片 (LvAiProgress) ===== */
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
}`,Re=/^(Requesting(?:\.{0,3}|…)|请求中(?:\.{0,3}|…)|AI\s*Requesting(?:\.{0,3}|…))$/i;function Ie(s){let p=s.window,d=s.document,M=s.localStorage,x=s.Date||globalThis.Date,k=s.fetch,A=s.setTimeout,R=s.clearTimeout,N=s.setInterval,B=s.clearInterval,I=s.AbortController,O=s.MutationObserver,_=s.CustomEvent,T=s.PROTOCOL_VERSION??210,v=s.escapeHtml,L=s.lvSurfaceStack,S=s.lvNotify,H=s.formatSyTimestamp,G=s.lvKernelPost,F=s.resolveLvAiDestinationLabel,j=s.bumpLvAiConfigEpoch||(()=>0),K="lv_ai_secret_tier2_apikey",z=Promise.resolve(),__lvAhSecretSession=null;function P(e){let n=String(e??"").trim(),g=typeof window<"u"?window:typeof globalThis<"u"?globalThis:null,s=g?.__LV_SECRET_HOST_SERVICE__;if(!s||typeof s.installSession!="function")return Promise.resolve({ok:!1,reason:"secret_host_unavailable"});let q=__lvAhSecretSession;if(!q||q.owner!=="lv-kit-ai-hub"||typeof q.saveSlots!="function"){q=s.installSession("lv-kit-ai-hub",[K]),__lvAhSecretSession=q}return q.saveSlots({[K]:n},{source:"lv-kit-ai-hub",reason:"ai-hub-persist",timeoutMs:1e4}).then(function(r){return r&&r.ok===!0&&j("secret_updated",{slot:K}),{ok:!!r&&r.ok===!0,reason:r?.reason,readOnlyFallback:r?.readOnlyFallback,verified:r?.verified}}).catch(function(r){return{ok:!1,reason:r?.message||"setSecrets_failed"}})}let q=(e,n)=>{let t=!1;e.addEventListener("pointerdown",i=>{t=i.target!==e}),e.addEventListener("pointercancel",()=>{t=!1}),e.addEventListener("pointerup",()=>{A(()=>{t=!1},0)}),e.addEventListener("click",i=>{let a=t;t=!1,!a&&i.target===e&&n()})};function ue(e){switch(e){case"socratic":return[{afterSec:0,text:"🔍 正在深入解析本题考点与题干脉络…",icon:"🔍"},{afterSec:3,text:"💡 正在审视思维推导路径，构思启发引导切入点…",icon:"💡"},{afterSec:8,text:"✍️ 正在组织单步启发式提问（引导自主推导，绝不剧透）…",icon:"✍️"},{afterSec:16,text:"✨ 正在润色语言与排版格式，马上就来…",icon:"✨"}];case"question-gen":return[{afterSec:0,text:"📖 正在阅读与理解笔记核心内容…",icon:"📖"},{afterSec:4,text:"🧩 正在提炼关键知识点与高频易错点…",icon:"🧩"},{afterSec:10,text:"📝 正在生成结构化题目与详细解析…",icon:"📝"},{afterSec:20,text:"✨ 正在校验格式完整性与严谨度…",icon:"✨"}];case"extract-contacts":return[{afterSec:0,text:"🔎 正在检索关系网络与近期互动上下文…",icon:"🔎"},{afterSec:4,text:"🤝 正在识别人脉实体、往来细节与待跟进事项…",icon:"🤝"},{afterSec:10,text:"📋 正在结构化整理人脉档案与提醒草稿…",icon:"📋"}];case"transform":return[{afterSec:0,text:"🧠 正在理解当前段落语义与风格要求…",icon:"🧠"},{afterSec:4,text:"✍️ 正在精修措辞并重构逻辑层次…",icon:"✍️"},{afterSec:12,text:"✨ 正在进行最终润色与 Markdown 校验…",icon:"✨"}];case"doc-judge":return[{afterSec:0,text:"📑 正在提取对比两篇文档的骨架与差异特征…",icon:"📑"},{afterSec:4,text:"⚖️ 正在深度比对语义重叠度与增量内容…",icon:"⚖️"},{afterSec:10,text:"🎯 正在生成稳健合并与去重处置建议…",icon:"🎯"}];default:return[{afterSec:0,text:"🧠 正在连接 AI 引擎并读取上下文…",icon:"🧠"},{afterSec:4,text:"💡 正在深度分析与推理中…",icon:"💡"},{afterSec:12,text:"✍️ 正在组织高质量回复内容…",icon:"✍️"},{afterSec:22,text:"⏳ 任务内容较丰富，仍在全力生成，可随时点击取消…",icon:"⏳"}]}}let ze=2,X=0,V=[];function pe(){if(X>=ze||V.length===0)return;V.sort((n,t)=>n.priority==="high"?-1:t.priority==="high"?1:0);let e=V.shift();e&&(X++,e.execute().finally(()=>{X=Math.max(0,X-1),pe()}))}function Ne(e){return e.signal?.aborted?Promise.reject(new DOMException("The operation was aborted","AbortError")):new Promise((n,t)=>{let i=!1,a=()=>{e.signal?.removeEventListener("abort",l)},l=()=>{if(i)return;i=!0;let o=V.findIndex(c=>c.task===r);o>=0&&V.splice(o,1),t(new DOMException("The operation was aborted","AbortError"))};e.signal&&e.signal.addEventListener("abort",l,{once:!0});let r=async()=>{if(i||e.signal?.aborted){i||(i=!0,a(),t(new DOMException("The operation was aborted","AbortError")));return}let o=null;try{let c=e.signal?new Promise((h,y)=>{if(e.signal.aborted){y(new DOMException("The operation was aborted","AbortError"));return}o=()=>y(new DOMException("The operation was aborted","AbortError")),e.signal.addEventListener("abort",o,{once:!0})}):null,f=fe(e),m=c?await Promise.race([f,c]):await f;i||(i=!0,a(),n(m))}catch(c){i||(i=!0,a(),t(c))}finally{e.signal&&o&&e.signal.removeEventListener("abort",o)}};V.push({execute:r,task:r,priority:e.priority??"high"}),pe()})}async function fe(e){let n=(a,l)=>l?.aborted?Promise.reject(new DOMException("The operation was aborted","AbortError")):a<=0?Promise.resolve():new Promise((r,o)=>{let c=()=>{R(f),o(new DOMException("The operation was aborted","AbortError"))},f=A(()=>{l?.removeEventListener("abort",c),r()},a);l?.addEventListener("abort",c,{once:!0})}),t=0,i=e.maxRetries??0;for(;;)try{let a=await k(e.targetUrl,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.apiKey}`},body:JSON.stringify({model:e.model,messages:e.messages,temperature:e.temperature,max_tokens:e.maxTokens}),signal:e.signal});if(a.status===429&&t<(e.maxRetries??2)){t++,await n(Math.pow(2,t)*1e3,e.signal);continue}if(!a.ok){let r=await a.text().catch(()=>"");throw new Error(`[LvAiGateway] HTTP ${a.status}: ${r}`)}let l=await a.json();return{content:l.choices?.[0]?.message?.content??"",model:l.model||e.model,totalTokens:l.usage?.total_tokens}}catch(a){if(a instanceof Error&&(a.name.includes("Abort")||e.signal?.aborted))throw a;if(t<i&&a instanceof Error){t++,await n(Math.pow(2,t)*1e3,e.signal);continue}throw a}}let Y=()=>{s.ensureStyles?.(),s.injectChunkStyles?.("lv-kit-ai-hub",vt)};Y();async function ge(e,n,t=!1){if(n?.aborted)return"";if(!t)try{let i=typeof p<"u"?p.__LV_AI_HUB__:null;if(i&&typeof i.runTask=="function"){let a=await i.runTask({requestId:`nk-${x.now()}`,generationNonce:1,sourcePlugin:"lv-notice-kit",capability:"L3",taskType:"summary",promptId:"notice-advisor",promptVersion:1,context:{focusBlockContent:e},piiPolicy:"standard",allowFreePool:!1,signal:n||new I().signal}),l=Array.isArray(a?.blocks)?a.blocks.find(r=>r.type==="markdown"):null;if(l?.text)return String(l.text).trim()}}catch{}if(n?.aborted||typeof k!="function")return"";try{let i=await k("/api/ai/editor/chat",{method:"POST",headers:{"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify({taskID:`lv-nk-${x.now()}`,ids:[],history:[],input:e,action:"chat"}),signal:n});if(n?.aborted)return"";if(i.status===404||i.status===405){let r=await G("/api/ai/chat",{prompt:e});return r.code===0&&typeof r.data=="string"?r.data.trim():r.code===0&&r.data?.content?String(r.data.content).trim():""}if(!i.ok)return"";if((i.headers?.get?.("Content-Type")||"").includes("text/event-stream")&&i.body&&typeof i.body.getReader=="function"){let r=i.body.getReader(),o=new TextDecoder("utf-8"),c="",f="",m="",h=y=>{let u=y.trim();if(!u){f="";return}if(u.startsWith("event:"))f=u.slice(6).trim();else if(u.startsWith("data:"))try{let g=JSON.parse(u.slice(5).trim());(!f||f==="content")&&g?.token&&(m+=String(g.token))}catch{}};for(;;){let{done:y,value:u}=await r.read();if(y)break;c+=o.decode(u,{stream:!0});let g=c.split(/\r?\n/);c=g.pop()||"";for(let b of g)h(b)}return c.trim()&&h(c),m.trim()}let l=typeof i.text=="function"?await i.text():"";if(!l)return"";try{let r=JSON.parse(l);if(r?.code===0&&typeof r.data=="string")return r.data.trim();if(r?.code===0&&r.data?.content)return String(r.data.content).trim()}catch{}return l.trim()}catch{return""}}function be(e,n){let t=String(e??""),i=String(n??"").trim();return i&&t===i?"":i&&t.endsWith(`/${i}`)?t.slice(0,t.length-i.length-1):t.split("/").slice(0,-1).join("/")}let qe={heuristicJudge(e,n){let t=be(e.hpath,e.title),i=be(n.hpath,n.title),a=t===i&&e.box===n.box;if(e.length===0&&n.length>0)return{channel:"heuristic",similarityPercent:0,category:"shell-and-content",categoryLabel:"⚪ 空壳与实质内容",categoryBadgeColor:"var(--b3-theme-warning,#d97706)",keyDifferences:[`文档 A（${e.hpath}）为 0 字空占位文档`,`文档 B（${n.hpath}）包含 ${n.length} 字实体正文`],recommendation:"检测到文档 A 为误建的空壳占位文档，文档 B 含有完整正文。建议点击【采纳建议：清理空壳】。",suggestedAction:"keep-second",rawMarkdown:`### 1. 关系定性与相似度
- 定性：空壳与实体
- 相似度：0%

### 2. 核心信息差异
- 文档 A 为 0 字空壳，文档 B 含有完整正文。

### 3. 专家处置建议
- 建议保留文档 B 并清理文档 A。`};if(n.length===0&&e.length>0)return{channel:"heuristic",similarityPercent:0,category:"shell-and-content",categoryLabel:"⚪ 空壳与实质内容",categoryBadgeColor:"var(--b3-theme-warning,#d97706)",keyDifferences:[`文档 A（${e.hpath}）包含 ${e.length} 字实体正文`,`文档 B（${n.hpath}）为 0 字空占位文档`],recommendation:"检测到文档 B 为误建的空壳占位文档，文档 A 含有完整正文。建议点击【采纳建议：清理空壳】。",suggestedAction:"keep-first",rawMarkdown:`### 1. 关系定性与相似度
- 定性：空壳与实体
- 相似度：0%

### 2. 核心信息差异
- 文档 B 为 0 字空壳，文档 A 含有完整正文。

### 3. 专家处置建议
- 建议保留文档 A 并清理文档 B。`};if(!a){let l=Math.abs(e.length-n.length),r=Math.max(e.length,n.length,1),o=l/r,c=i.split("/").filter(Boolean),f=c[c.length-1],m=f?f.replace(/^\d+[-_.]\s*/,""):"副本",h=`${n.title} (${m})`;return{channel:"heuristic",similarityPercent:Math.max(5,Math.round((1-o)*45)),category:"independent-topic",categoryLabel:"🟢 独立主题文档 (偶然同名)",categoryBadgeColor:"var(--b3-theme-success,#059669)",keyDifferences:[`文档 A 位于分类路径「${t||"/"}」，字数 ${e.length}`,`文档 B 位于分类路径「${i||"/"}」，字数 ${n.length}`],recommendation:"两篇文档位于完全不同的分类路径下，属于独立业务主题。强烈建议【保留两者】；若担心混淆，可点击【采纳建议：区分改名】。",suggestedAction:"keep-both",suggestedRenameTitle:h,rawMarkdown:`### 1. 关系定性与相似度
- 定性：独立主题文档
- 相似度评估：低于 30%

### 2. 核心信息差异
- 位于不同知识库分支，业务范畴互不重叠。

### 3. 专家处置建议
- 建议：保留两者（请勿合并或删除），或点击区分改名。`}}return{channel:"heuristic",similarityPercent:85,category:"version-fork",categoryLabel:"⚠️ 疑似同目录分叉副本",categoryBadgeColor:"var(--b3-theme-error,#ef4444)",keyDifferences:[`两篇文档处于完全相同的父目录「${t||"/"}」`,`文档 A 更新于 ${H(e.updated)} (${e.length} 字)`,`文档 B 更新于 ${H(n.updated)} (${n.length} 字)`],recommendation:"两篇文档位于同一目录下，疑似多设备同步分叉或重复创建。建议点击【采纳建议：智能合并增量】，自动将副本新增段落追加至真身并归档副本。",suggestedAction:"merge-incremental",rawMarkdown:`### 1. 关系定性与相似度
- 定性：疑似版本分叉副本
- 相似度评估：约 85%

### 2. 核心信息差异
- 处于同一目录，可能系多端并发同步分叉。

### 3. 专家处置建议
- 建议用户点击【增量合并】保留双方新增内容，或保留更新时间较新的一份。`}},async judgeDocPair(e,n,t){if(t?.signal?.aborted)throw new Error("AI request aborted");try{let i=`你是一位知识库架构与数据治理专家。用户当前在思源笔记中发现两篇同名（或疑似冲突）的文档，需要你进行客观、专业的语义对账分析。

【文档 A】
- 标题：《${e.title}》
- 笔记本：${e.boxName||e.box}
- 存储路径：${e.hpath}
- 更新时间：${H(e.updated)}
- 字数：${e.length} 字
- 正文摘录：
${e.snippet||"(无正文/空文档)"}

【文档 B】
- 标题：《${n.title}》
- 笔记本：${n.boxName||n.box}
- 存储路径：${n.hpath}
- 更新时间：${H(n.updated)}
- 字数：${n.length} 字
- 正文摘录：
${n.snippet||"(无正文/空文档)"}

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
`,a="",l="siyuan-ai",r=0,o,c=typeof p<"u"&&p.getSharedAiRouter?p.getSharedAiRouter():null;if(c){let f=await c.chat({messages:[{role:"user",content:i}],taskType:"chat",signal:t?.signal});if(t?.signal?.aborted)throw new Error("AI request aborted");f.ok&&f.content&&(a=f.content.trim(),l=f.provider,r=f.latencyMs,f.fallbackHistory&&f.fallbackHistory.length>0&&(o=f.fallbackHistory.map(m=>`${m.provider}: ${m.error}`).join(" ➔ ")))}else a=await ge(i,t?.signal);if(t?.signal?.aborted)throw new Error("AI request aborted");if(a&&a.length>20){let f="independent-topic",m="🟢 独立主题文档 (保留两者)",h="var(--b3-theme-success,#059669)",y="keep-both";/空壳|占位/i.test(a)?(f="shell-and-content",m="⚪ 空壳与实质内容",h="var(--b3-theme-warning,#d97706)",y=e.length===0?"keep-second":"keep-first"):/纯冗余|完全重复|多端重复/i.test(a)?(f="identical-duplicate",m="🔴 纯冗余副本",h="var(--b3-theme-error,#ef4444)",y="manual-review"):/分叉|版本/i.test(a)&&(f="version-fork",m="⚠️ 版本演进分叉",h="var(--b3-theme-warning,#d97706)",y="merge-incremental");let u=30,g=a.match(/(\d{1,3})%/);g&&g[1]&&(u=Number(g[1]));let b,E=a.match(/推荐新标题[：:]\s*([^\r\n]+)/);return E&&E[1]&&!/无|不改|原名/i.test(E[1])&&(b=E[1].replace(/[《》]/g,"").trim()),{channel:l,latencyMs:r,fallbackTrace:o,similarityPercent:u,category:f,categoryLabel:m,categoryBadgeColor:h,keyDifferences:[],recommendation:"AI 智能参谋已生成专业研判建议。请查看下方详情并选择一键采纳或手动处置。",suggestedAction:y,suggestedRenameTitle:b,rawMarkdown:a}}}catch(i){if(t?.signal?.aborted)throw i}if(t?.signal?.aborted)throw new Error("AI request aborted");return this.heuristicJudge(e,n)},judgeConflictPair(e){let n=e.title.replace(/\s*[\(_（](?:冲突|conflict)[^\)）]*[\)）]/gi,"").replace(/_conflict_\w+/gi,"").trim(),t=e.baseDocId?{id:e.baseDocId,title:e.baseDocTitle||n,length:e.baseDocLength||0,updated:e.baseDocUpdated||""}:null,i=`${n} (离线分叉-${(e.updated||"").slice(0,8)||"副本"})`;if(!t)return{recommendation:"全库未检索到对应的原件文档，可能原件已被重命名或移除。建议先点击【打开对比】查阅内容，或重命名为独立文档保留。",suggestedAction:"rename-conflict",suggestedTitle:i,details:["未匹配到同名基础文档","建议保留或人工排查"]};let a=(e.length||0)-t.length;return a>0?{recommendation:`冲突版本 (${e.length}字) 比原件 (${t.length}字) 多 ${a} 字！疑似移动端离线新增了实质内容。强烈建议点击【🔄 增量合并进原件】，将离线增量无损追加回原件！`,suggestedAction:"merge-incremental",suggestedTitle:i,details:[`冲突版字数：${e.length||0} 字`,`原件字数：${t.length} 字`,`更新时间：冲突版 ${H(e.updated)} vs 原件 ${H(t.updated)}`]}:e.length===0?{recommendation:"冲突版为 0 字空文档，原件保留有实质正文。可安全点击【🗑️ 清理冲突版】将其移入回收站。",suggestedAction:"keep-base",suggestedTitle:i,details:["冲突版为 0 字空文档","原件数据完整健康"]}:{recommendation:`冲突版与原件内容量接近 (差额 ${Math.abs(a)} 字)。建议点击【🔄 增量合并】自动保留双方新内容，或【✏️ 规范改名】消除冲突红标。`,suggestedAction:"merge-incremental",suggestedTitle:i,details:[`冲突版：${e.length||0} 字 · ${H(e.updated)}`,`原件：${t.length} 字 · ${H(t.updated)}`]}},judgeOrphanDailyNote(e){return e.isEmpty||(e.pendingBlocksCount||0)===0?{safeToMerge:!0,recommendation:"此日记为 0 字空占位壳文档，无任何实质记事流水。点击【🧹 清理空占位】可安全移入回收站，不会对您的主日记产生任何影响。",details:["孤立日记内无有效段落流水","主日记数据保持原样"]}:{safeToMerge:!0,recommendation:`此孤立日记中包含 ${e.pendingBlocksCount||1} 处记事流水（共 ${e.length} 字）。点击【🔄 一键合并】将采用增量幂等模式安全迁入主日记文末，主日记中已有记录将 100% 保留，绝不覆盖！`,details:[`待迁流水摘要：${e.snippet.slice(0,80)}…`,e.mainDocId?`对应主日记已存在 (${e.mainDocLength||0} 字)，合并后将追加于文末`:"对应主日记未初始化，合并时将自动创建","合并完成后孤立文档移入回收站，随时可撤销还原"]}}},Ue=[{id:"siliconflow",name:"硅基流动 (SiliconFlow)",shortName:"硅基流动",tagline:"国产高可用云端中转 · 极低门槛与丰富前沿模型",freeQuotaHint:"🎁 注册即送 2000 万 Token (¥14 额度)",costHint:"免费额度极充裕 · 赠额耗尽后极低成本 (约 ¥0.001/千字)",badgeText:"重点推荐",badgeColor:"#10b981",baseUrl:"https://api.siliconflow.cn/v1",defaultModel:"deepseek-ai/DeepSeek-V3",recommendedModels:["deepseek-ai/DeepSeek-V3","deepseek-ai/DeepSeek-R1","Qwen/Qwen2.5-7B-Instruct","THUDM/glm-4-9b-chat"],referralUrl:"https://cloud.siliconflow.cn/i/eFm443fW",officialUrl:"https://siliconflow.cn/",features:["注册即送 ¥14 / 2000万 Token 体验金","DeepSeek-V3 / R1 满血版极速直连","标准 OpenAI 协议无缝兼容","千兆骨干专线，平均延迟仅两三百毫秒"]},{id:"deepseek",name:"DeepSeek 官方开放平台",shortName:"DeepSeek",tagline:"开源之光 · 业界顶尖推理模型与极致性价比",freeQuotaHint:"新用户注册绑定即送 500 万 Token 体验包",costHint:"价格极度亲民 (输入仅 ¥1/M · 输出 ¥2/M)",badgeText:"旗舰推理",badgeColor:"#3b82f6",baseUrl:"https://api.deepseek.com/v1",defaultModel:"deepseek-chat",recommendedModels:["deepseek-chat","deepseek-reasoner"],referralUrl:"",officialUrl:"https://platform.deepseek.com/",features:["DeepSeek-V3 全能大模型","DeepSeek-R1 深度长思维链","命中上下文缓存享 1 折优惠","官方原生直连 API 端点"]},{id:"bailian",name:"阿里云百炼 (通义千问)",shortName:"阿里百炼",tagline:"企业级安全合规 · 阿里通义主力大模型集群",freeQuotaHint:"新开通百炼赠送千问主力模型 100~400 万免费 Token",costHint:"按量计费 · 阿里云基础设施稳定不丢包",badgeText:"企业级稳定",badgeColor:"#ff6a00",baseUrl:"https://dashscope.aliyuncs.com/compatible-mode/v1",defaultModel:"qwen-plus",recommendedModels:["qwen-plus","qwen-turbo","qwen-max"],referralUrl:"",officialUrl:"https://bailian.console.aliyun.com/",features:["阿里通义千问 2.5 旗舰集群","OpenAI 兼容模式一键接入","金融级安全合规与高可用保障","大厂 SLA 服务保证不掉线"]},{id:"zhipu",name:"智谱清言 (BigModel GLM)",shortName:"智谱清言",tagline:"清华自研基座 · 中文常识与语义结构化特化",freeQuotaHint:"新注册赠送 2500 万 Token 资源包",costHint:"GLM-4-Flash 个人开发者永久免费调用",badgeText:"中文特化",badgeColor:"#6366f1",baseUrl:"https://open.bigmodel.cn/api/paas/v4",defaultModel:"glm-4-flash",recommendedModels:["glm-4-flash","glm-4","glm-4-air"],referralUrl:"",officialUrl:"https://open.bigmodel.cn/",features:["GLM-4-Flash 个人永久免费","中文语境与知识结构化出色","支持 Function Calling / 深度拟题"]},{id:"moonshot",name:"月之暗面 Kimi (Moonshot)",shortName:"Kimi",tagline:"长文本理解先驱 · 超强长文摘要与考题拆解",freeQuotaHint:"新注册赠送 ¥15 开发者体验金",costHint:"长文本无损保持 · 阶梯式定价",badgeText:"长文专家",badgeColor:"#0ea5e9",baseUrl:"https://api.moonshot.cn/v1",defaultModel:"moonshot-v1-8k",recommendedModels:["moonshot-v1-8k","moonshot-v1-32k","moonshot-v1-128k"],referralUrl:"",officialUrl:"https://platform.moonshot.cn/",features:["长达 128k/200k 超长上下文窗口","复杂笔记与大纲无损保持记忆","语义细节检索极其精准"]},{id:"openrouter",name:"OpenRouter (全球模型聚合)",shortName:"OpenRouter",tagline:"一处配置 · 随心调用全球主流开源与商业大模型",freeQuotaHint:"内置数十款带有 :free 标签的永久 0 元开源模型",costHint:"按 Token 实际成本扣费 · 支持单 Key 路由多模型",badgeText:"全球聚合",badgeColor:"#8b5cf6",baseUrl:"https://openrouter.ai/api/v1",defaultModel:"meta-llama/llama-3.1-70b-instruct",recommendedModels:["meta-llama/llama-3.1-70b-instruct","google/gemini-flash-1.5","mistralai/mistral-7b-instruct:free"],referralUrl:"",officialUrl:"https://openrouter.ai/",features:["聚合 Claude/GPT-4o/Llama/Gemini 全球模型","数十款 :free 社区开源模型 0 元免充值","统一 OpenAI 标准格式请求"]},{id:"groq",name:"Groq (极速推理引擎)",shortName:"Groq",tagline:"专用 LPU 硬件芯片 · 体验每秒 500+ 字闪电响应",freeQuotaHint:"免费版提供充足的每分钟请求限制 (RPM/RPD)",costHint:"超高吞吐 · 拟题与打卡闪念几乎 0 延迟秒出",badgeText:"毫秒极速",badgeColor:"#f43f5e",baseUrl:"https://api.groq.com/openai/v1",defaultModel:"llama-3.3-70b-versatile",recommendedModels:["llama-3.3-70b-versatile","llama-3.1-8b-instant","mixtral-8x7b-32768"],referralUrl:"",officialUrl:"https://console.groq.com/",features:["专用 LPU 芯片架构，500+ Token/s","流式输出几近无感知延迟","免费配额充裕，适合高速高频拟题"]}];function Be(){return typeof p<"u"&&Array.isArray(p.AI_PROVIDER_REFERRALS)?p.AI_PROVIDER_REFERRALS:Ue}let ve={siyuan:{icon:"🟢",name:"思源内置智能体"},user_custom:{icon:"🔵",name:"自配商用 Key"},ollama:{icon:"🟣",name:"本地 Ollama"},public_free:{icon:"🌐",name:"免费公用池"},rule_fallback:{icon:"⚡",name:"离线规则草稿"}};function ye(e,n){try{let r=(typeof p<"u"&&(p.__LV_KIT_ASSET_OWNER_PLUGIN__||p.__LV_KIT_AI_HUB_SOURCE__))||"xiaolv-common",t={...(e&&e!=="auto"?{preferredProvider:e}:{}),source:String(r)};if(typeof p.describeSharedAiRoute=="function")return p.describeSharedAiRoute(t);if(typeof p.describeAiRoute=="function"){let i=n||(typeof p.loadAiRouterConfig=="function"?p.loadAiRouterConfig():{});return p.describeAiRoute(i,t)}}catch{}return null}function me(e){let n=typeof e=="number"&&Number.isFinite(e)?e:0;return n<=0?"0":n<1e3?`${Math.round(n)} 毫秒`:`${(n/1e3).toFixed(n%1e3===0?0:1)}`}function Fe(e){switch(e?.egress){case"local":return{text:"🏠 本机",color:"#10b981"};case"lan":return{text:"🏠 局域网",color:"#10b981"};case"provider_dependent":return{text:"❓ 取决于思源供应商",color:"#f59e0b"};default:return{text:"🌐 出机",color:"#ef4444"}}}function he(e,n){return(Array.isArray(e?.hops)?e.hops:[]).map((i,a)=>{let l=String(i?.provider||""),r=ve[l]||{icon:"•",name:String(i?.tierName||"通道")},o=Fe(i),c=l==="rule_fallback"?"始终可用（非 AI 生成）":i?.configured===!1?"未配置（会快速失败）":"未检测",f=[i?.endpoint,i?.model,i?.note].filter(Boolean).join(" · "),m=n===l;return`<div class="lv-ai-wf-node lv-ai-node-${v(l)} ${m?"preferred":""}" data-provider="${v(l)}" title="${v(f)}"><div style="display:flex;align-items:center;justify-content:space-between;gap:4px;"><span class="lv-ai-wf-order" style="font-size:10px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">第 ${a+1} 站</span><span style="font-size:9px;font-weight:600;color:${o.color};white-space:nowrap;">${o.text}</span></div><div style="font-size:11.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);display:flex;align-items:center;gap:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><span>${r.icon}</span><span>${v(r.name)}</span></div><span class="lv-ai-status-badge lv-ai-probe-${v(l)}" style="font-size:9.5px;">${v(c)}</span></div>`}).join('<div class="lv-ai-wf-arrow">➔</div>')}function xe(e){let n=Array.isArray(e?.blocked)?e.blocked:[];return n.length?`<div class="lv-ai-wf-blocked"><span style="font-weight:600;">未参与本次链路：</span>${n.map(i=>{let a=ve[String(i?.provider||"")]||{icon:"•",name:String(i?.tierName||"通道")},l=String(i?.blockedReason||"不参与本次链路");return`<span class="lv-ai-wf-blocked-item" title="${v(l)}">⛔ ${a.icon} ${v(a.name)}：${v(l)}</span>`}).join("")}</div>`:'<div class="lv-ai-wf-blocked"><span class="lv-ai-wf-blocked-item">✅ 无被阻断通道</span></div>'}function ke(e){if(!e)return"";if(e.forcedOffline)return"强制纯离线：只产出本地规则草稿，不发起任何网络请求";let n=Array.isArray(e.hops)?e.hops:[];if(!n.length)return`当前配置下不会尝试任何通道${e.summary?`（${String(e.summary)}）`:""}`;let t=[`实际尝试 ${n.length} 站`,`最坏约 ${me(e.worstCaseMs)} 秒（总预算 ${me(e.totalBudgetMs)} 秒）`,e.leavesDevice?"含数据出机":"纯本机/局域网"];return e.aiSiyuanOnly&&t.push("仅允许思源本体 AI"),t.join(" · ")}function je(e="auto",n){let t=ye(e,n),i=!!(t&&Array.isArray(t.hops)),a="",l="",r="🌊 五级自适应降级链路（参考）",o="静态五级参考（共享路由预检不可用）",c="";if(i)r="🧭 当前生效链路（按实际尝试顺序）",o=ke(t),a=he(t,e),l=xe(t),c=`<span class="lv-ai-chip ${t.leavesDevice?"":"success"}" title="按当前配置，整条链路是否会离开本机">${t.leavesDevice?"🌐 含出机":"🏠 不出机"}</span>`;else{let h=[{key:"siyuan",tier:"第 1 级",name:"思源智能体",icon:"🟢",initial:"未检测"},{key:"user_custom",tier:"第 2 级",name:"自配商用Key",icon:"🔵",initial:"未配置"},{key:"ollama",tier:"第 3 级",name:"本地Ollama",icon:"🟣",initial:"未检测"},{key:"public_free",tier:"第 4 级",name:"免密公用池",icon:"🌐",initial:"默认关闭"},{key:"rule_fallback",tier:"第 5 级",name:"离线规则",icon:"⚡",initial:"始终就绪"}];h.forEach((y,u)=>{let g=e===y.key;a+=`<div class="lv-ai-wf-node lv-ai-node-${y.key} ${g?"preferred":""}" data-provider="${y.key}"><div style="display:flex;align-items:center;justify-content:space-between;gap:4px;"><span style="font-size:10px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">${y.tier}</span>${g?'<span style="font-size:9.5px;color:var(--lv-lp-accent,#2563eb);font-weight:600;">★首选</span>':""}</div><div style="font-size:11.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);display:flex;align-items:center;gap:3px;white-space:nowrap;"><span>${y.icon}</span><span>${y.name}</span></div><span class="lv-ai-status-badge lv-ai-probe-${y.key}" style="font-size:9.5px;">${y.initial}</span></div>`,u<h.length-1&&(a+='<div class="lv-ai-wf-arrow">➔</div>')})}let f=i&&Array.isArray(t.hops)&&t.hops.length===0?`<div style="padding:8px 10px;border-radius:8px;border:1px dashed rgba(245,158,11,0.4);background:rgba(245,158,11,0.06);font-size:11px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">⚠️ ${v(String(t.summary||"本次调用不会尝试任何通道"))}</div>`:"",m=i&&t.aiSiyuanOnly?'<div style="margin-top:6px;padding:6px 9px;border-radius:6px;background:rgba(245,158,11,0.08);border:1px dashed rgba(245,158,11,0.35);font-size:10.5px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">⚠️ 已开启「仅允许思源本体 AI」：外部通道不参与。思源自身也可能指向云端供应商，是否出机以第 1 站的标记为准。</div>':"";return`
      <div class="lv-ai-waterfall-card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;">
            <span style="font-size:13px;">🧭</span>
            <strong style="font-size:12px;color:var(--lv-lp-text,#0f172a);">${v(r)}</strong>
            ${c}
            <span class="lv-ai-wf-subtitle" style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);line-height:1.45;">${v(o)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            <span class="lv-ai-global-test-summary" style="font-size:10.5px;font-weight:600;color:var(--lv-lp-text-sub);"></span>
            <button type="button" class="lv-pop-sub-btn lv-ai-test-all-btn" style="padding:2px 8px;font-size:10.5px;font-weight:600;border-radius:6px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));color:var(--lv-lp-accent,#2563eb);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));cursor:pointer;">🧪 一键全级测速</button>
          </div>
        </div>
        ${f}
        <div class="lv-ai-waterfall-track">
          ${a}
        </div>
        ${l}
        ${m}
      </div>
    `}function Ke(){let e=Be(),n="";return e.forEach(t=>{let i=t.id==="siliconflow",__u=__lvH06Url(t&&t.referralUrl),a=!!__u;n+=`
          <div class="lv-ai-referral-card ${i?"featured":""}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <strong style="font-size:12px;color:var(--lv-lp-text,#0f172a);">${v(t.name)}</strong>
              ${t.badgeText?`<span class="lv-ai-chip" style="font-size:9.5px;color:${t.badgeColor||"#2563eb"};border-color:color-mix(in srgb, ${t.badgeColor||"#2563eb"} 35%, transparent);">${v(t.badgeText)}</span>`:""}
            </div>
            <div style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);line-height:1.4;">${v(t.tagline)}</div>
            <div style="font-size:11px;font-weight:600;color:#10b981;line-height:1.4;background:rgba(16,185,129,0.06);padding:3px 6px;border-radius:4px;border:1px dashed rgba(16,185,129,0.25);">
              ${v(t.freeQuotaHint)}
            </div>
            <div style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">${v(t.costHint)}</div>
            <div style="display:flex;align-items:center;gap:6px;margin-top:4px;flex-wrap:wrap;">
              <button type="button" class="lv-pop-sub-btn lv-ai-fill-vendor-btn" data-base-url="${v(t.baseUrl)}" data-model="${v(t.defaultModel)}" data-vendor-name="${v(t.shortName)}" style="padding:2.5px 8px;font-size:10.5px;font-weight:600;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid var(--lv-lp-border);border-radius:5px;cursor:pointer;">
                ⚡ 一键填入配置
              </button>
              ${a?`
                <button type="button" class="lv-pop-sub-btn lv-ai-open-referral-btn" data-url="${v(__u)}" style="padding:2.5px 8px;font-size:10.5px;font-weight:600;color:#10b981;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:5px;cursor:pointer;">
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
          ${n}
        </div>
      </div>
    `}function Ve(e,n=!1){let t=e.userCustom||{},i=e.ollama||{},a=e?.publicFree?.enabled===!0,l=!!(t.hasSecret||t.apiKey||typeof p<"u"&&p.hasTier2SecretConfigured?.()),r=l?"•••••••• (已安全存入思源密钥库，留空保持不变)":"sk-...";return`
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
              <span class="lv-ai-status-badge lv-ai-tier-badge-user_custom lv-ai-probe-user_custom">${l?"密钥已配置":"未配置"}</span>
              <button type="button" class="lv-pop-sub-btn lv-ai-test-tier-btn" data-provider="user_custom" style="padding:1.5px 7px;font-size:10px;">🧪 测速</button>
            </div>
          </div>
          <div style="font-size:11.5px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">
            💡 <strong>说明</strong>：直连云端大模型（支持 DeepSeek-V3/R1、Qwen2.5 等通用模型）。密钥优先保存到本机思源密钥库（slot <code>lv_ai_secret_tier2_apikey</code>）；旧版本或在只读/受限环境保存失败时，可能以明文保存在本机浏览器存储（localStorage），体检 Doctor 会标出存储位置，可在设置中心「清除已存 Key」移除。<strong>该通道直连你填写的服务商，不做本地脱敏（自配通道不做统一脱敏，不包含人名识别），请勿发送身份证号、手机号等敏感内容。</strong>
          </div>
          ${Ke()}
          <div style="display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);font-weight:600;">API 基础地址</span>
              <input type="text" class="lv-cfg-ai-custom-url lv-ai-custom-url-input b3-text-field" placeholder="https://api.siliconflow.cn/v1" value="${v(t.baseUrl||"")}" style="font-size:11px;padding:4px 8px;border-radius:6px;width:min(240px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);font-weight:600;">API Key</span>
              <input type="password" class="lv-cfg-ai-custom-key lv-ai-custom-key-input b3-text-field" autocomplete="new-password" data-has-secret="${l?"true":"false"}" placeholder="${v(r)}" value="" style="font-size:11px;padding:4px 8px;border-radius:6px;width:min(240px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);font-weight:600;">模型名称</span>
              <input type="text" class="lv-cfg-ai-custom-model lv-ai-custom-model-input b3-text-field" placeholder="deepseek-ai/DeepSeek-V3" value="${v(t.model||"")}" style="font-size:11px;padding:4px 8px;border-radius:6px;width:min(240px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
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
            <input type="text" class="lv-cfg-ai-ollama-url lv-ai-ollama-url-input b3-text-field" placeholder="http://127.0.0.1:11434" value="${v(i.baseUrl||"http://127.0.0.1:11434")}" style="font-size:11px;padding:4px 8px;border-radius:6px;width:min(240px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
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
              <span class="lv-ai-status-badge lv-ai-tier-badge-public_free lv-ai-probe-public_free">${a?"已开启":"默认关闭"}</span>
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
              <input type="checkbox" class="lv-cfg-ai-public-free-toggle lv-ai-public-free-toggle" data-expected-origin="${v(__lvH06ReadOrigin())}" ${a?"checked":""} />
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
    `}function Z(e,n,t){e.querySelectorAll(`.lv-ai-probe-${n}, .lv-ai-tier-badge-${n}`).forEach(a=>{if(t.ok){let l=typeof t.latencyMs=="number"?t.latencyMs:0,r=t.statusText||`${l}ms`;a.textContent=`✓ ${r}`,a.style.color="#10b981",a.style.borderColor="rgba(16, 185, 129, 0.35)",a.style.background="rgba(16, 185, 129, 0.08)"}else{let l=t.statusText||t.error||"未配置/不可用";a.textContent=`○ ${l}`;let r=l.includes("未")||l.includes("已停用");a.style.color=r?"var(--lv-lp-text-sub,#64748b)":"#ef4444",a.style.borderColor=r?"var(--lv-lp-border,rgba(15,23,42,0.12))":"rgba(239, 68, 68, 0.35)",a.style.background=r?"var(--lv-lp-panel-bg,#f8fafc)":"rgba(239, 68, 68, 0.06)"}})}function __lvH06Url(u){let s=typeof u=="string"?u.trim():"";if(!s)return"";try{let x=new URL(s);return x.protocol==="https:"||x.protocol==="http:"?s:""}catch{return""}}function __lvH06Origin(u){let s=typeof u=="string"?u.trim():"";if(!s)return"";try{let x=new URL(s);return x.protocol==="https:"||x.protocol==="http:"?x.origin:""}catch{return""}}function __lvH06ReadOrigin(){try{let s=M?.getItem?.("lv_ai_public_free_expected_origin_v1"),o=__lvH06Origin(s);if(o)return o}catch{}try{let o=__lvH06Origin(typeof p<"u"?p.__LV_AI_PUBLIC_FREE_EXPECTED_ORIGIN__:"");if(o)return o}catch{}try{let r=M?.getItem?.("lv_ai_router_config_v1");if(r){let c=JSON.parse(r),o=__lvH06Origin(c?.publicFree?.expectedOrigin);if(o)return o}}catch{}return""}function __lvH06PersistOrigin(u){let s=__lvH06Origin(u);try{s?M.setItem("lv_ai_public_free_expected_origin_v1",s):M.removeItem("lv_ai_public_free_expected_origin_v1")}catch{}try{if(typeof p<"u"){s?p.__LV_AI_PUBLIC_FREE_EXPECTED_ORIGIN__=s:delete p.__LV_AI_PUBLIC_FREE_EXPECTED_ORIGIN__}}catch{}return s}function __lvH06SyncConfig(u){let s=__lvH06Origin(u);try{let r=M?.getItem?.("lv_ai_router_config_v1");if(!r)return;let c=JSON.parse(r);if(!c||typeof c!="object")return;let f=c.publicFree&&typeof c.publicFree=="object"?{...c.publicFree}:{enabled:!1};s?f.expectedOrigin=s:delete f.expectedOrigin;c.publicFree=f;M.setItem("lv_ai_router_config_v1",JSON.stringify(c))}catch{return}try{let t=typeof p<"u"&&typeof p.getSharedAiRouter=="function"?p.getSharedAiRouter():null;t&&typeof t.updateConfig=="function"&&t.updateConfig({publicFree:s?{expectedOrigin:s}:{expectedOrigin:void 0}})}catch{}}function __lvH06LiveEndpoint(){try{if(typeof p<"u"&&typeof p.loadAiRouterConfig=="function"){let c=p.loadAiRouterConfig(),e=typeof c?.publicFree?.endpoint=="string"?c.publicFree.endpoint.trim():"";if(e)return e}}catch{}try{let t=typeof p<"u"&&typeof p.getSharedAiRouter=="function"?p.getSharedAiRouter():null,c=t&&typeof t.getConfig=="function"?t.getConfig():null,e=typeof c?.publicFree?.endpoint=="string"?c.publicFree.endpoint.trim():"";if(e)return e}catch{}return""}function __lvH06ResolveOrigin(){let e=__lvH06LiveEndpoint();if(e)return __lvH06Origin(e);try{if(typeof F=="function"){let d=F({channel:"public_free"});return __lvH06Origin(d?.origin)}}catch{}return""}function __lvH06SyncToggle(e,m){let t=e.querySelector(".lv-cfg-ai-public-free-toggle, .lv-ai-public-free-toggle"),n=!!(t&&t.checked),o=__lvH06Origin(m&&m.expectedOrigin)||__lvH06ReadOrigin();n&&o?(__lvH06PersistOrigin(o),__lvH06SyncConfig(o),t&&t.setAttribute("data-expected-origin",o)):!n&&(__lvH06PersistOrigin(""),__lvH06SyncConfig(""),t&&t.removeAttribute("data-expected-origin"))}function we(e,n,t){if(typeof d>"u"||!d.body){n();return}let i=typeof F=="function"?F(t||{channel:"public_free"}):{kind:"public_free",label:"免密公用池",hostname:"",origin:""},__l=i&&i.label?String(i.label):"免密公用池",__o=__lvH06Origin(i&&i.origin),a=d.createElement("div");a.id="lv-ai-tier4-confirm-mask",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","确认开启公开免密免费通道"),a.setAttribute("data-expected-origin",__o),a.style.cssText="position:fixed;inset:0;z-index:var(--lv-z-confirm,1350);background:rgba(15,23,42,0.45);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;",a.innerHTML=`
      <div style="width:min(92vw,420px);background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#0f172a);border:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.14));border-radius:14px;padding:18px 20px;box-shadow:0 24px 60px rgba(15,23,42,0.3);display:flex;flex-direction:column;gap:12px;">
        <div style="font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px;">
          <span>🌐</span><span>确认开启公开免密免费通道？</span>
        </div>
        <div style="font-size:12px;padding:6px 10px;border-radius:8px;background:var(--b3-theme-background,#f8fafc);border:1px solid var(--b3-border-color,rgba(128,128,128,0.2));color:var(--b3-theme-on-surface,#222);">
          <strong>真实目标去向：</strong><span class="lv-ai-dest-label">${v(__l)}</span>${__o?` <span style="opacity:0.7;">(${v(__o)})</span>`:""}
        </div>
        <div style="font-size:12.5px;line-height:1.6;color:var(--b3-theme-on-surface-light,#475569);">
          开启后，当思源智能体、自填密钥与本地 Ollama 均不可用时，请求内容将在本地掩码身份证号、手机号、邮箱、银行卡号与 API Key（不包含人名识别）后，外发至上述锁定目标接口（已绑定来源域名防止临时漂移）。该通道约 45 秒/次、100 次/天，超限返回 402 会直接降级。请勿在涉密或敏感文档场景下开启。
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px;">
          <button type="button" class="lv-tier4-cancel-btn b3-button b3-button--outline" style="padding:6px 14px;border-radius:8px;cursor:pointer;">取消（保持关闭）</button>
          <button type="button" class="lv-tier4-confirm-btn b3-button" style="padding:6px 14px;border-radius:8px;background:var(--b3-theme-primary,#2563eb);color:#fff;border:none;cursor:pointer;font-weight:600;">确认外发并开启</button>
        </div>
      </div>
    `;let l=!1,r=null,o=c=>{if(!l){l=!0;try{r?.close()}catch{try{a.remove()}catch{}}c?e({destinationLabel:__l,expectedOrigin:__o}):n()}};a.querySelector(".lv-tier4-cancel-btn")?.addEventListener("click",()=>o(!1)),a.querySelector(".lv-tier4-confirm-btn")?.addEventListener("click",()=>o(!0)),q(a,()=>o(!1)),r=$e({id:"lv-ai-tier4-confirm-mask",element:a,surfaceStack:L,surfaceType:"dialog",surfaceLayer:"modal",priority:300,initialFocus:".lv-tier4-cancel-btn",restoreFocus:!0,closeOnEscape:!0,onDismiss:()=>(o(!1),!0)})}function We(e,n,t){let i=m=>{n?.(m);__lvH06SyncToggle(e,m);let a=e.querySelector(".lv-cfg-ai-pref-provider, .lv-ai-pref-provider-select")?.value||"auto",l=typeof p.loadAiRouterConfig=="function"?p.loadAiRouterConfig():void 0,r=ye(a,l);if(r&&Array.isArray(r.hops)){let o=e.querySelector(".lv-ai-waterfall-track");o&&(o.innerHTML=he(r,a));let c=e.querySelector(".lv-ai-wf-blocked");c&&(c.outerHTML=xe(r));let f=e.querySelector(".lv-ai-wf-subtitle");f&&(f.textContent=ke(r));let h=e.querySelector(".lv-ai-waterfall-card")?.querySelector(".lv-ai-chip");h&&(h.classList.toggle("success",!r.leavesDevice),h.textContent=r.leavesDevice?"🌐 含出机":"🏠 不出机")}e.querySelectorAll(".lv-ai-wf-node").forEach(o=>{let c=o.getAttribute("data-provider");o.classList.toggle("preferred",c===a)}),t?.("✓ AI 调度配置已更新（新请求生效）")};e.querySelectorAll("input, select").forEach(a=>{if(a.classList?.contains("lv-cfg-ai-public-free-toggle")||a.classList?.contains("lv-ai-public-free-toggle")){a.addEventListener("change",()=>{let l=a,r=e.querySelector(".lv-ai-tier-badge-public_free, .lv-ai-probe-public_free");if(l.checked){l.checked=!1;let __ep=__lvH06LiveEndpoint();we(__m=>{let __or=__lvH06Origin(__m&&__m.expectedOrigin),__cur=__lvH06ResolveOrigin();if(!__or||(__cur&&__cur!==__or)){l.checked=!1,l.removeAttribute("data-expected-origin"),__lvH06PersistOrigin(""),__lvH06SyncConfig(""),r&&(r.textContent="默认关闭",r.style.color=""),t?.("外发目标域名未确认或已变化，已保持关闭");return}let __ok=__lvH06PersistOrigin(__or);l.checked=!0,l.setAttribute("data-expected-origin",__ok),r&&(r.textContent="已开启",r.style.color="#10b981"),i({destinationLabel:String(__m&&__m.destinationLabel||""),expectedOrigin:__ok})},()=>{l.checked=!1,l.removeAttribute("data-expected-origin"),__lvH06PersistOrigin(""),__lvH06SyncConfig(""),r&&(r.textContent="默认关闭",r.style.color="")},__ep?{channel:"public_free",endpoint:__ep}:{channel:"public_free"})}else{l.removeAttribute("data-expected-origin"),__lvH06PersistOrigin(""),r&&(r.textContent="默认关闭",r.style.color=""),i()}});return}a.addEventListener("change",i)}),e.querySelectorAll(".lv-ai-fill-vendor-btn").forEach(a=>{a.addEventListener("click",l=>{l.preventDefault(),l.stopPropagation();let r=a.getAttribute("data-base-url")||"",o=a.getAttribute("data-model")||"",c=a.getAttribute("data-vendor-name")||"推荐厂商",f=e.querySelector(".lv-cfg-ai-custom-url, .lv-ai-custom-url-input"),m=e.querySelector(".lv-cfg-ai-custom-model, .lv-ai-custom-model-input"),h=e.querySelector(".lv-cfg-ai-custom-key, .lv-ai-custom-key-input");f&&(f.value=r),m&&(m.value=o),h&&h.focus(),i();let y=`✓ 已填入 ${c} 接口与模型配置，请填入您的 API Key`;t?t(y):typeof S<"u"&&typeof S.capsule=="function"&&S.capsule({source:"AI 调度中枢",message:y,duration:3e3,level:"success",archive:!1})})}),e.querySelectorAll(".lv-ai-open-referral-btn, .lv-ai-open-link-btn").forEach(a=>{a.addEventListener("click",l=>{l.preventDefault(),l.stopPropagation();let r=__lvH06Url(a.getAttribute("data-url"));if(!r)return;let o=!1;try{let c=null;if(typeof p<"u"&&p.require)try{c=p.require("electron")}catch{}let f=c?.shell||(p?.require?p.require("electron")?.shell:null);f&&typeof f.openExternal=="function"&&(f.openExternal(r).catch(()=>{typeof p<"u"&&p.open(r,"_blank","noopener,noreferrer")}),o=!0)}catch{}if(!o&&typeof p<"u")try{p.open(r,"_blank","noopener,noreferrer")}catch{}typeof S<"u"&&typeof S.capsule=="function"&&S.capsule({source:"AI 调度中枢",message:"✓ 正在呼起默认浏览器直达平台…",duration:3e3,level:"info",archive:!1})})}),e.querySelectorAll(".lv-ai-test-all-btn").forEach(a=>{a.addEventListener("click",async l=>{l.preventDefault(),l.stopPropagation(),a.disabled=!0,a.textContent="⏳ 测速中...";let r=e.querySelector(".lv-ai-global-test-summary");r&&(r.textContent="并发测速 5 级通道...");let o=typeof p<"u"&&p.getSharedAiRouter?p.getSharedAiRouter():null;if(!o){a.disabled=!1,a.textContent="🧪 一键全级测速",r&&(r.textContent="未检测到调度中枢");return}try{let c=typeof o.testAllTiers=="function"?await o.testAllTiers():{siyuan:await o.testChannel("siyuan"),user_custom:await o.testChannel("user_custom"),ollama:await o.testChannel("ollama"),public_free:await o.testChannel("public_free"),rule_fallback:await o.testChannel("rule_fallback")};a.disabled=!1,a.textContent="🧪 重新全级测速";let f=0;for(let[m,h]of Object.entries(c))h&&h.ok&&f++,Z(e,m,h);r&&(r.textContent=`✓ 5 级探测完毕：${f} 级就绪`,r.style.color=f>=2?"#10b981":"#f59e0b")}catch(c){a.disabled=!1,a.textContent="🧪 重新全级测速",r&&(r.textContent=`✗ 探测异常: ${c?.message||String(c)}`,r.style.color="#ef4444")}})}),e.querySelectorAll(".lv-ai-test-tier-btn").forEach(a=>{a.addEventListener("click",async l=>{l.preventDefault(),l.stopPropagation();let r=a.getAttribute("data-provider");if(!r)return;a.disabled=!0,a.textContent="⏳ 测速...";let o=typeof p<"u"&&p.getSharedAiRouter?p.getSharedAiRouter():null;if(!o){a.disabled=!1,a.textContent="🧪 测速";return}try{let c;r==="siyuan"&&typeof o.probeTier1=="function"?c=await o.probeTier1():r==="user_custom"&&typeof o.probeTier2=="function"?c=await o.probeTier2():r==="ollama"&&typeof o.probeTier3=="function"?c=await o.probeTier3():r==="public_free"&&typeof o.probeTier4=="function"?c=await o.probeTier4():r==="rule_fallback"&&typeof o.probeTier5=="function"?c=o.probeTier5():c=await o.testChannel(r),a.disabled=!1,a.textContent="🧪 测速",Z(e,r,c)}catch(c){a.disabled=!1,a.textContent="🧪 测速",Z(e,r,{ok:!1,error:c?.message||String(c),statusText:"异常"})}})})}function ie(e){if(!e||e.isConnected===!1)return!1;if(typeof d<"u"&&d.body){let n=e;for(let t=0;n&&t<64;t++){if(n===d.body||n===d.documentElement)return!0;n=n.parentElement}return!1}return e.isConnected===!0}let ee=null;function Ee(e){if(!e)return!1;try{if(e.classList?.contains?.("protyle-wysiwyg")||e.classList?.contains?.("protyle-attr")||e.getAttribute?.("contenteditable")==="true"||typeof e.closest=="function"&&e.closest('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"]'))return!0;let n=e.parentElement,t=0;for(;n&&t<64;){if(n.classList?.contains?.("protyle-wysiwyg")||n.classList?.contains?.("protyle-attr")||n.getAttribute?.("contenteditable")==="true")return!0;n=n.parentElement,t++}}catch{}return!1}function Ae(e){if(!e||e.isConnected===!1)return!1;try{if(typeof d<"u"&&d.body){let n=e,t=0,i=!1;for(;n&&t<64;){if(n.isConnected===!1||n.classList?.contains?.("fn__none")||typeof n.hasAttribute=="function"&&n.hasAttribute("hidden")||n.style?.display==="none"||n.style?.visibility==="hidden"||n.classList?.contains?.("protyle-wysiwyg")||n.classList?.contains?.("protyle-attr")||n.getAttribute?.("contenteditable")==="true")return!1;if(n===d.body){i=!0;break}n=n.parentElement,t++}if(!i)return!1}if(typeof p<"u"&&typeof p.getComputedStyle=="function"){let n=p.getComputedStyle(e);if(n&&(n.display==="none"||n.visibility==="hidden"))return!1}return!0}catch{return!1}}function Ge(){if(typeof d>"u")return[];let e=[];try{if(typeof d.querySelectorAll=="function"){let n=d.querySelectorAll(".lv-ai-thinking");for(let t=0;t<n.length;t++){let i=n[t];i&&Ae(i)&&e.push(i)}}else if(typeof d.querySelector=="function"){let n=d.querySelector(".lv-ai-thinking");Ae(n)&&e.push(n)}}catch{}return e}function Se(e){if(!e||e.nodeType!==1)return!1;try{if(typeof d<"u"&&d.body&&e.parentElement!==d.body&&e.parentNode!==d.body||e.id&&e.id.startsWith("lv-")||typeof e.hasAttribute=="function"&&e.hasAttribute("data-lv-ui")||e.classList?.contains?.("lv-ai-wait-mask")||e.classList?.contains?.("lv-qw-mask"))return!1;let n=e.id==="progress",t=!!e.classList?.contains?.("b3-dialog");return!n&&!t||Ee(e)||typeof e.querySelector=="function"&&e.querySelector('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"]')?!1:n?t||!!(typeof e.querySelector=="function"&&(e.querySelector(".b3-dialog__loading")||e.querySelector('[data-type="message"]'))):!!(typeof e.querySelector=="function"&&e.querySelector(".b3-dialog__loading")&&e.querySelector(".b3-dialog__scrim--progress"))}catch{return!1}}function Je(e){if(!Se(e))return!1;try{if(typeof e.hasAttribute=="function"&&e.hasAttribute("data-reindex-progress")||e.classList?.contains?.("sync-checkout__panel"))return!1;if(typeof e.querySelector=="function"){if(e.querySelector("[data-reindex-progress]")||e.querySelector(".sync-checkout__panel"))return!1;let n=e.querySelector('[data-type="message"]'),t=String(n?.textContent||"").trim();if(t)return Re.test(t);let i=e.querySelector(".b3-dialog__loading"),a=String(i?.textContent||"").trim();return Re.test(a)}}catch{}return!1}function te(e){let n=typeof p<"u"?p:null,t=n?n.__LV_AI_PROGRESS_SUPPRESSOR__:ee;if(t&&(!e||typeof t.version=="number"&&t.version>=T))return t;if(!e)return null;let i=0,a=0,l;if(t&&(typeof t.version!="number"||t.version<T)){t._supportsDelegation&&(i=t.refCount,a=t.activeAiCount,l=t.mountedCardReclaimers);try{t.teardown()}catch{}}let r={version:T,_supportsDelegation:!0,refCount:i,activeAiCount:a,bodyObs:null,progressObsMap:new WeakMap,observedProgressEls:new Set,thinkingParentObsMap:new Map,suppressedEls:new Set,savedStyles:new WeakMap,mountedCardReclaimers:l||new Map,sync:()=>{},teardown:()=>{}};t&&t._supportsDelegation&&(t._supersededBy=r);let o=u=>{try{if(u.getAttribute?.("data-lv-suppressed-progress")!=="1"){let g=u.style,b={display:typeof g?.getPropertyValue=="function"?String(g.getPropertyValue("display")||""):String(g?.display||""),displayPriority:typeof g?.getPropertyPriority=="function"?String(g.getPropertyPriority("display")||""):"",pointerEvents:typeof g?.getPropertyValue=="function"?String(g.getPropertyValue("pointer-events")||""):String(g?.pointerEvents||""),pointerEventsPriority:typeof g?.getPropertyPriority=="function"?String(g.getPropertyPriority("pointer-events")||""):""};r.savedStyles.set(u,b),u.setAttribute?.("data-lv-suppressed-progress","1"),r.suppressedEls.add(u)}u.style&&(typeof u.style.setProperty=="function"?(u.style.setProperty("display","none","important"),u.style.setProperty("pointer-events","none","important")):(u.style.display="none",u.style.pointerEvents="none"))}catch{}},c=u=>{try{if(!(u.getAttribute?.("data-lv-suppressed-progress")==="1"||r.suppressedEls.has(u)))return;u.removeAttribute?.("data-lv-suppressed-progress");let b=r.savedStyles.get(u);u.style&&(typeof u.style.setProperty=="function"?(b?.display?u.style.setProperty("display",b.display,b.displayPriority||""):u.style.removeProperty?.("display"),b?.pointerEvents?u.style.setProperty("pointer-events",b.pointerEvents,b.pointerEventsPriority||""):u.style.removeProperty?.("pointer-events")):(u.style.display=b?.display||"",u.style.pointerEvents=b?.pointerEvents||"")),r.savedStyles.delete(u),r.suppressedEls.delete(u)}catch{}},f=u=>{if(!(r.observedProgressEls.has(u)||typeof O!="function"))try{let g=new O(()=>{r.sync()});g.observe(u,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["data-reindex-progress","class"]}),r.progressObsMap.set(u,g),r.observedProgressEls.add(u)}catch{}},m=u=>{try{let g=r.progressObsMap.get(u);if(g){try{g.disconnect()}catch{}r.progressObsMap.delete(u)}r.observedProgressEls.delete(u)}catch{}},h=u=>{let g=new Map;if(r.suppressedEls.size>0&&typeof O=="function"&&typeof d<"u"&&d.body)for(let b of u){let E=b,w=0;for(;E&&E!==d.body&&w<32;)Ee(E)||g.set(E,{childList:!0}),E=E.parentElement,w++}for(let[b,E]of r.thinkingParentObsMap.entries())if(!g.has(b)){try{E.disconnect()}catch{}r.thinkingParentObsMap.delete(b)}for(let[b,E]of g.entries())if(!r.thinkingParentObsMap.has(b))try{let w=new O(()=>{r.sync()});w.observe(b,{childList:E.childList,subtree:!1,attributes:!0,attributeFilter:["style","class","hidden"]}),r.thinkingParentObsMap.set(b,w)}catch{}},y=!1;return r.sync=()=>{if(!y)try{if(r.mountedCardReclaimers&&r.mountedCardReclaimers.size>0){let w=x.now();for(let[$,D]of Array.from(r.mountedCardReclaimers.entries()))if(ie($)){D.wasConnected=!0;let U=D.onConnect;U&&(D.onConnect=void 0,U())}else if(D.wasConnected||D.mountedAt!==void 0&&w-D.mountedAt>3e4){r.mountedCardReclaimers.delete($);try{D.reclaim()}catch{}}if(y)return}if(typeof d>"u"||!d.body){for(let w of Array.from(r.suppressedEls))c(w);h([]);return}for(let w of Array.from(r.observedProgressEls))(w.isConnected===!1||w.parentElement!==d.body&&w.parentNode!==d.body)&&(m(w),c(w));let u=Ge(),g=r.activeAiCount>0||u.length>0,b=new Set,E=d.body.children;if(E&&typeof E.length=="number")for(let w=0;w<E.length;w++){let $=E[w];!$||!Se($)||(b.add($),f($),g&&Je($)?o($):c($))}for(let w of Array.from(r.suppressedEls))b.has(w)||c(w);h(u)}catch{}},r.teardown=()=>{y=!0;for(let u of Array.from(r.suppressedEls))c(u);if(r.bodyObs){try{r.bodyObs.disconnect()}catch{}r.bodyObs=null}for(let u of Array.from(r.observedProgressEls))m(u);for(let u of r.thinkingParentObsMap.values())try{u.disconnect()}catch{}r.thinkingParentObsMap.clear(),n&&n.__LV_AI_PROGRESS_SUPPRESSOR__===r&&delete n.__LV_AI_PROGRESS_SUPPRESSOR__,ee===r&&(ee=null)},n?n.__LV_AI_PROGRESS_SUPPRESSOR__=r:ee=r,r}function J(){te(!1)?.sync()}function oe(){if(typeof d>"u"||!d.body)return()=>{};let e=te(!0);if(!e)return()=>{};if(e.refCount+=1,!e.bodyObs&&typeof O=="function")try{e.bodyObs=new O(()=>{e.sync()}),e.bodyObs.observe(d.body,{childList:!0,subtree:!1})}catch{e.bodyObs=null}e.sync();let n=!1;return()=>{if(n)return;n=!0;let t=e;for(;t._supersededBy;)t=t._supersededBy;t.refCount=Math.max(0,t.refCount-1),t.refCount<=0&&t.activeAiCount<=0?t.teardown():t.sync()}}function _e(){let e=oe(),n=te(!1);n&&(n.activeAiCount+=1,n.sync());let t=!1;return()=>{if(!t){if(t=!0,n){let i=n;for(;i._supersededBy;)i=i._supersededBy;i.activeAiCount=Math.max(0,i.activeAiCount-1)}e()}}}function Le(e={}){Y();let n=e.skipSuppressor?null:oe(),t=!1,i=()=>{if(!t){t=!0;try{n?.()}catch{}}},a=e.stages&&e.stages.length>0?e.stages.slice().sort((y,u)=>y.afterSec-u.afterSec):ue(e.scenario||"general"),l=0,r=null,o=!1,c=y=>{let u=a[0]||{afterSec:0,text:"正在思考…",icon:e.defaultIcon||"✨"};for(let g of a)if(y>=g.afterSec)u=g;else break;return{text:u.text,icon:u.icon||e.defaultIcon||"✨"}},f=c(0),m=()=>{o||(l+=1,f=c(l),e.onUpdate?.({elapsedSec:l,stageText:f.text,stageIcon:f.icon,busy:!0}),o||(r=A(m,1e3)))};return r=A(m,1e3),{getElapsedSec:()=>l,getStageText:()=>f.text,getStageIcon:()=>f.icon,getState:()=>({elapsedSec:l,stageText:f.text,stageIcon:f.icon,busy:!o}),stop:()=>{o=!0,r&&R(r),r=null,i()},dispose:()=>{o=!0,r&&R(r),r=null,i()},renderThinkingCardHtml:y=>{let u=y?.title?`<div class="lv-ai-thinking__title">${v(y.title)}</div>`:"",g=y?.cancelBtnId||"lv-ai-thinking-cancel-btn",b=y?.cancelLabel?`<button type="button" class="b3-button b3-button--cancel lv-ai-thinking__cancel" id="${g}">${v(y.cancelLabel)}</button>`:"";return[`<div class="lv-ai-thinking ${y?.extraClass||""}" role="status" aria-live="polite">`,u,'  <div class="lv-ai-thinking__glow">',`    <span class="lv-ai-thinking__icon">${f.icon}</span>`,"  </div>",`  <div class="lv-ai-thinking__stage">${v(f.text)}</div>`,`  <div class="lv-ai-thinking__timer">已思考 <b>${l}</b> 秒</div>`,'  <div class="lv-ai-thinking__progress"><div class="lv-ai-thinking__bar"></div></div>',b,"</div>"].join(`
`)}}}let Qe=0;function Xe(){if(typeof I<"u")return new I;let e=new Set,n={aborted:!1,reason:void 0,addEventListener(t,i){typeof i=="function"&&e.add(i)},removeEventListener(t,i){e.delete(i)},dispatchEvent(){return!0},onabort:null,throwIfAborted(){if(n.aborted)throw n.reason??new Error("Aborted")}};return{signal:n,abort(t){if(!n.aborted&&(n.aborted=!0,n.reason=t,e.forEach(i=>{try{i()}catch{}}),typeof n.onabort=="function"))try{n.onabort()}catch{}}}}function ne(e){if(e)try{typeof e.remove=="function"?e.remove():e.parentNode&&typeof e.parentNode.removeChild=="function"&&e.parentNode.removeChild(e)}catch{}}function Q(e,n={}){Y();let t=Xe(),i=!1,a=!1,l=null,r=null,o=null,c=null,f=null,m=null,h=null,y=null,u=null,g=()=>{if(n.signal)try{n.signal.removeEventListener("abort",E)}catch{}},b=Le({scenario:n.scenario,stages:n.stages,defaultIcon:n.defaultIcon,skipSuppressor:!0,onUpdate:C=>{a||i||(m&&(m.textContent=r??C.stageIcon),h&&(h.textContent=l??C.stageText),y&&(y.innerHTML=`已思考 <b>${C.elapsedSec}</b> 秒`))},onCancel:n.onCancel}),E=()=>{if(!(i||a)){i=!0,b.stop();try{t.abort(n.signal?.reason??new DOMException("Aborted","AbortError"))}catch{t.abort()}U()}},w=null,$=!1,D=()=>{a||i||$||w||n.signal?.aborted||!o||!ie(o)||($=!0,w=_e())},U=()=>{if(w){let C=w;w=null,C()}else J()};if(n.signal)if(n.signal.aborted){i=!0,b.stop();try{t.abort(n.signal.reason??new DOMException("Aborted","AbortError"))}catch{t.abort()}}else try{n.signal.addEventListener("abort",E,{once:!0})}catch{}let se=()=>{if(!(i||a)){i=!0,b.stop(),g();try{t.abort(new DOMException("User cancelled","AbortError"))}catch{t.abort()}try{n.onCancel?.()}catch{}U()}};if(!e||typeof d>"u"||typeof d.createElement!="function")return b.dispose(),{update(){},done(){a=!0,g(),b.dispose()},destroy(){a=!0,g(),b.dispose()},cancel:se,get signal(){return t.signal},get aborted(){return t.signal.aborted},get element(){return null},tracker:b};o=d.createElement("div"),o.className=["lv-ai-thinking",n.compact?"lv-ai-thinking--compact":"",n.extraClass||""].filter(Boolean).join(" "),o.setAttribute("role","status"),o.setAttribute("aria-live","polite"),n.title&&(c=d.createElement("div"),c.className="lv-ai-thinking__title",c.textContent=n.title,o.appendChild(c)),n.subtitle&&(f=d.createElement("div"),f.className="lv-ai-thinking__subtitle",f.textContent=n.subtitle,o.appendChild(f));let le=d.createElement("div");le.className="lv-ai-thinking__glow",m=d.createElement("span"),m.className="lv-ai-thinking__icon",m.textContent=b.getStageIcon(),le.appendChild(m),o.appendChild(le),h=d.createElement("div"),h.className="lv-ai-thinking__stage",h.textContent=b.getStageText(),o.appendChild(h),y=d.createElement("div"),y.className="lv-ai-thinking__timer",y.innerHTML=`已思考 <b>${b.getElapsedSec()}</b> 秒`,o.appendChild(y);let ce=d.createElement("div");ce.className="lv-ai-thinking__progress";let Ce=d.createElement("div");if(Ce.className="lv-ai-thinking__bar",ce.appendChild(Ce),o.appendChild(ce),n.cancelLabel!==!1&&(u=d.createElement("button"),u.type="button",u.id=`lv-ai-thinking-cancel-${++Qe}`,u.className="b3-button b3-button--cancel lv-ai-thinking__cancel",u.textContent=n.cancelLabel||"⏹ 取消生成",u.addEventListener("click",C=>{try{C.stopPropagation?.()}catch{}se()}),o.appendChild(u)),n.replaceContent!==!1)try{e.innerHTML=""}catch{}e.appendChild(o),D();let re=te(!1),Me=()=>{o&&re?.mountedCardReclaimers&&re.mountedCardReclaimers.delete(o)},Ze=()=>{a||(a=!0,Me(),g(),b.dispose(),ne(o),o=null,U())},et=C=>{a||(a=!0,Me(),g(),b.dispose(),C?.keepDom||(ne(o),o=null),U())};return re?.mountedCardReclaimers&&o&&re.mountedCardReclaimers.set(o,{wasConnected:ie(o),mountedAt:x.now(),onConnect:D,reclaim:()=>{a||(a=!0,g(),b.dispose(),o=null,U())}}),J(),{update:C=>{if(!(a||!o)){if(C.title!==void 0){if(!c)if(c=d.createElement("div"),c.className="lv-ai-thinking__title",o.children[0])try{o.insertBefore?.(c,o.children[0])}catch{o.appendChild(c)}else o.appendChild(c);c.textContent=C.title}C.subtitle!==void 0&&(f||(f=d.createElement("div"),f.className="lv-ai-thinking__subtitle",o.appendChild(f)),f.textContent=C.subtitle),C.stageText!==void 0&&(l=C.stageText||null,h&&(h.textContent=l??b.getStageText())),C.stageIcon!==void 0&&(r=C.stageIcon||null,m&&(m.textContent=r??b.getStageIcon())),C.cancelLabel!==void 0&&u&&(u.textContent=C.cancelLabel)}},done:et,destroy:Ze,cancel:se,get signal(){return t.signal},get aborted(){return t.signal.aborted},get element(){return o},tracker:b}}function Te(e={}){Y();let n=e.id||"lv-ai-wait-overlay-mask";if(typeof d>"u"||!d.body||typeof d.createElement!="function")return{...Q(null,e),get mask(){return null}};try{let b=typeof d.getElementById=="function"?d.getElementById(n):null;ne(b),L.pop(n)}catch{}if(e.signal?.aborted)return{...Q(null,e),get mask(){return null}};let t=d.createElement("div");t.id=n,t.className="lv-ai-wait-mask",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label",e.title||"AI 正在处理");let i=d.createElement("div");i.className="lv-ai-wait-card";let a=d.createElement("div");a.className="lv-ai-wait-card__body",i.appendChild(a),t.appendChild(i);let l=!1,r=!1,o=null,c=e.signal,f=null,m=()=>{if(!r){r=!0;try{e.onCancel?.()}catch{}}},h=()=>{u(),f?.destroy(),m()},y=()=>{if(c){try{c.removeEventListener("abort",h)}catch{}c=void 0}},u=()=>{if(!l){if(l=!0,y(),o){try{o()}catch{}o=null}try{L.pop(n)}catch{}ne(t),J()}};d.body.appendChild(t);let g=Q(a,{scenario:e.scenario,stages:e.stages,defaultIcon:e.defaultIcon,title:e.title,subtitle:e.subtitle,cancelLabel:e.cancelLabel===!1?!1:e.cancelLabel||"⏹ 取消生成",extraClass:e.extraClass,signal:e.signal,onCancel:()=>{u(),m()},replaceContent:!0});if(f=g,e.showCloseButton!==!1){let b=d.createElement("button");b.type="button",b.className="lv-ai-wait-card__close",b.setAttribute("aria-label","取消并关闭"),b.setAttribute("title","取消 (Esc)"),b.textContent="✕",b.addEventListener("click",E=>{try{E.stopPropagation?.()}catch{}g.cancel(),u()}),i.appendChild(b)}e.closeOnMaskClick===!0&&q(t,()=>{g.cancel(),u()});try{o=L.push({id:n,type:"dialog",layer:"modal",dismiss:()=>e.closeOnEsc===!1?"keep":(g.cancel(),u(),!0)})}catch{}if(J(),c)if(c.aborted)h();else try{c.addEventListener("abort",h,{once:!0})}catch{}return g.aborted&&(u(),g.destroy()),{update:g.update,done:b=>{g.done(b),u()},destroy:()=>{g.destroy(),u()},cancel:()=>{g.cancel(),u()},get signal(){return g.signal},get aborted(){return g.aborted},get element(){return g.element},get mask(){return l?null:t},tracker:g.tracker}}async function Ye(e,n){let t=e?.container?Q(e.container,e):Te(e);try{return await n(t.signal,t)}finally{t.done()}}return{version:T,lvEditorChatFallback:ge,executeAiChatRequest:fe,queueAiChatRequest:Ne,persistSecretToSiyuanSlot:P,getLvAiPresetStages:ue,lvAiJudge:qe,buildAiWaterfallFlowchartHtml:je,buildAiTierCardsHtml:Ve,attachAiHubEventListeners:We,updateTierStatusBadge:Z,openTier4OutboundConfirmModal:we,getPublicFreeExpectedOrigin:__lvH06ReadOrigin,installLvAiProgressSuppressor:oe,syncLvAiProgressSuppression:J,beginLvAiWaitSession:_e,createLvAiProgressTracker:Le,mountLvAiThinkingCard:Q,openLvAiWaitOverlay:Te,withLvAiWait:Ye}}var De={protocol:210,init:Ie};try{if(typeof window<"u"){let s=window;s.__LV_KIT_CHUNKS__||(s.__LV_KIT_CHUNKS__={}),s.__LV_KIT_CHUNKS__["lv-kit-ai-hub"]=De}}catch{}var yt=De;return ot(mt);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-ai-hub"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
