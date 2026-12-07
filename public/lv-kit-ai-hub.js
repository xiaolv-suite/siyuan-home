/* lv-kit-ai-hub v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var de=Object.defineProperty;var Ke=Object.getOwnPropertyDescriptor;var We=Object.getOwnPropertyNames;var Ge=Object.prototype.hasOwnProperty;var Je=(o,p)=>{for(var l in p)de(o,l,{get:p[l],enumerable:!0})},Qe=(o,p,l,A)=>{if(p&&typeof p=="object"||typeof p=="function")for(let y of We(p))!Ge.call(o,y)&&y!==l&&de(o,y,{get:()=>p[y],enumerable:!(A=Ke(p,y))||A.enumerable});return o};var Xe=o=>Qe(de({},"__esModule",{value:!0}),o);var lt={};Je(lt,{createAiHubChunk:()=>Te,default:()=>st});var Ye='button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';function Ze(o){if(!o||typeof o.hasAttribute!="function"||o.hasAttribute("disabled")||o.disabled===!0||String(o.tagName||"").toUpperCase()==="INPUT"&&typeof o.getAttribute=="function"&&String(o.getAttribute("type")||"").toLowerCase()==="hidden")return!1;let l=typeof o.getAttribute=="function"?o.getAttribute("tabindex"):null;if(l!==null&&Number(l)<0)return!1;let A=typeof window<"u"?window:null,y=A&&typeof A.getComputedStyle=="function"?A.getComputedStyle.bind(A):null;if(y)try{let k=y(o);if(k&&(k.visibility==="hidden"||k.visibility==="collapse"))return!1}catch{}else if(o.style&&(o.style.visibility==="hidden"||o.style.visibility==="collapse"))return!1;for(let k=o;k;k=k.parentElement){if(k.hidden===!0||typeof k.hasAttribute=="function"&&(k.hasAttribute("hidden")||k.hasAttribute("inert"))||typeof k.getAttribute=="function"&&k.getAttribute("aria-hidden")==="true"||k.style&&k.style.display==="none")return!1;if(y)try{let L=y(k);if(L&&L.display==="none")return!1}catch{}}return!0}var j=[];function Le(o){return!o||typeof o.querySelectorAll!="function"?[]:Array.from(o.querySelectorAll(Ye)).filter(Ze)}var et='.b3-menu, #commonMenu, .protyle-hint, [role="menu"]';function tt(o){if(!o||typeof o.closest!="function")return!1;try{return!!o.closest(et)}catch{return!1}}function ae(o,p){if(!o||!p||typeof o!="object"||typeof p!="object")return!1;let l=o;if(typeof l.contains!="function")return!1;try{if(typeof Node=="function"){let A=o instanceof Node,y=p instanceof Node;if(A&&!y||!y&&typeof p.nodeType!="number")return!1}else if(typeof p.nodeType!="number")return!1;return!!l.contains(p)}catch{return!1}}function nt(o,p,l){if(!p||typeof p.querySelectorAll!="function")return!0;let A=[];try{A=Array.from(p.querySelectorAll(".b3-dialog__container")).filter(L=>!(!L||L.isConnected===!1||L.classList?.contains?.("fn__none")||L.style?.display==="none"))}catch{return!0}if(A.length===0)return!0;let y=A[A.length-1],k=typeof o.closest=="function"?o.closest(".b3-dialog__container"):null;return k?y===k||ae(y,o)||ae(o,y):!(l&&ae(y,l))}function Se(o){let p=o;return p.keyCode===229||!!p.isComposing}function rt(o,p={}){let{initialFocus:l=null,restoreFocus:A=!0,capture:y,fallbackToContainer:k=!1}=p,L=!1,I=!1,N=null,B=null,$=T=>{if(!L||I||Se(T)||T.key!=="Tab")return;let S=o.ownerDocument||(typeof document<"u"?document:null),v=S?S.activeElement:null;if(tt(v)||!nt(o,S,v))return;let H=Le(o);if(H.length===0){k&&typeof o.focus=="function"&&(o.focus(),T.preventDefault());return}let C=H[0],P=H[H.length-1];if(!v||!ae(o,v)){T.preventDefault(),C&&typeof C.focus=="function"&&C.focus();return}T.shiftKey?v===C&&(T.preventDefault(),P&&typeof P.focus=="function"&&P.focus()):v===P&&(T.preventDefault(),C&&typeof C.focus=="function"&&C.focus())},O={get isActive(){return L},get container(){return o},activate(){if(L)return;let T=o.ownerDocument||(typeof document<"u"?document:null);T&&T.activeElement&&(N=T.activeElement);let S=j[j.length-1];if(S&&S!==O&&S.pause(),j.push(O),L=!0,I=!1,o&&typeof o.addEventListener=="function"&&(typeof y=="boolean"?o.addEventListener("keydown",$,y):o.addEventListener("keydown",$)),typeof MutationObserver<"u"&&o.parentNode){let H=new MutationObserver(()=>{o.isConnected||O.release()});try{H.observe(o.parentNode,{childList:!0,subtree:!1}),B=()=>H.disconnect()}catch{}}let v=null;typeof l=="string"&&typeof o.querySelector=="function"?v=o.querySelector(l):l&&typeof l.focus=="function"?v=l:v=Le(o)[0]||(k?o:null),v&&typeof v.focus=="function"&&setTimeout(()=>{L&&!I&&v&&typeof v.focus=="function"&&v.focus()},16)},release(){if(!L)return;L=!1,I=!1,B&&(B(),B=null),o&&typeof o.removeEventListener=="function"&&(typeof y=="boolean"?o.removeEventListener("keydown",$,y):o.removeEventListener("keydown",$));let T=j.indexOf(O);T!==-1&&j.splice(T,1);let S=j[j.length-1];if(S&&S.unpause(),A&&N&&typeof N.focus=="function")try{N.focus()}catch{}N=null},pause(){I=!0},unpause(){I=!1}};return O}var at=new Map;function it(){if(typeof window<"u"){let o=window;return(!o.__LV_PORTAL_CLOSERS__||typeof o.__LV_PORTAL_CLOSERS__.get!="function")&&(o.__LV_PORTAL_CLOSERS__=new Map),o.__LV_PORTAL_CLOSERS__}return at}function _e(o){let{id:p,element:l,mountParent:A,surfaceStack:y,surfaceId:k,surfaceType:L="dialog",surfaceLayer:I="modal",priority:N,initialFocus:B=null,restoreFocus:$=!0,fallbackToContainer:O=!0,closeOnEscape:T=!0,onDismiss:S}=o,v=it(),H=v.get(p);if(H){try{H()}catch{}v.delete(p)}if(typeof document<"u"&&typeof document.getElementById=="function"){let M=document.getElementById(p);if(M&&M!==l)try{typeof M.__lvPortalClose=="function"?M.__lvPortalClose():M.remove()}catch{}}l.id||(l.id=p),typeof l.getAttribute=="function"&&typeof l.setAttribute=="function"&&(l.getAttribute("role")||l.setAttribute("role","dialog"),l.getAttribute("aria-modal")||l.setAttribute("aria-modal","true"));let C=A||(typeof document<"u"?document.body:null);C&&l.parentElement!==C&&typeof C.appendChild=="function"&&C.appendChild(l);let P=rt(l,{initialFocus:B,restoreFocus:$,fallbackToContainer:O}),G=k||p,F=!1,V=null,K=M=>{if(!(F||!T)&&!Se(M)&&!(M.key!=="Escape"||M.defaultPrevented)){if(y&&typeof y.top=="function"){let q=y.top();if(q&&q.id!==G)return}if(S){let q=S();if(q===!1||q==="keep"){M.preventDefault(),M.stopPropagation();return}}M.preventDefault(),M.stopPropagation(),z()}},z=()=>{if(!F){if(F=!0,v.get(p)===z&&v.delete(p),typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("keydown",K,!0)}catch{}if(V){try{V()}catch{}V=null}else if(y&&typeof y.pop=="function")try{y.pop(G)}catch{}try{P.release()}catch{}try{l.remove()}catch{}}};if(l.__lvPortalClose=z,v.set(p,z),y&&typeof y.push=="function")try{V=y.push({id:G,type:L,layer:I,priority:N,dismiss:()=>{if(!T)return!1;if(S){let M=S();if(M===!1||M==="keep")return M}return z(),!0}})}catch{}else T&&typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("keydown",K,!0);return P.activate(),{close:z,get isClosed(){return F}}}var ot=`/* ===== 全生态通用苏格拉底式 AI 思考感知卡片 (LvAiProgress) ===== */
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
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark,body.dark) .lv-ai-thinking__title{color:var(--b3-theme-on-surface,#f1f5f9)}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark,body.dark) .lv-ai-thinking__subtitle{color:var(--b3-theme-on-surface-light,#94a3b8)}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark,body.dark) .lv-ai-thinking__stage{color:var(--b3-theme-primary,#60a5fa)}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark,body.dark) .lv-ai-thinking__timer{background:rgba(255,255,255,.08);color:var(--b3-theme-on-surface,#cbd5e1)}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark,body.dark) .lv-ai-thinking__cancel{border-color:rgba(255,255,255,.16);color:#cbd5e1}
@keyframes lvAiPulse{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.08);opacity:1;box-shadow:0 0 32px color-mix(in srgb,var(--b3-theme-primary,#3b82f6) 38%,transparent)}}
@keyframes lvAiIndeterminate{0%{left:-40%}100%{left:100%}}
@keyframes lvAiFade{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}

/* ===== 全生态非阻塞 AI 等待浮层 (withLvAiWait / openLvAiWaitOverlay) ===== */
.lv-ai-wait-mask{position:fixed;inset:0;z-index:1120;background:rgba(15,23,42,.38);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px max(16px,env(safe-area-inset-right,0px)) max(16px,env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));box-sizing:border-box;animation:lvSheetMaskIn 180ms ease both}
.lv-ai-wait-card{position:relative;width:min(420px,calc(100vw - 24px));max-height:85dvh;overflow-y:auto;background:var(--b3-theme-surface,var(--lv-safe-surface,#fff));color:var(--b3-theme-on-surface,var(--lv-safe-text,#0f172a));border:1px solid var(--b3-theme-surface-lighter,var(--lv-safe-border,rgba(15,23,42,.12)));border-radius:16px;box-shadow:0 20px 48px -10px rgba(15,23,42,.26),0 0 0 1px rgba(255,255,255,.08) inset;padding:8px 12px 12px;box-sizing:border-box;font-family:var(--b3-font-family,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif);animation:lvSheetCenter 200ms cubic-bezier(.22,1,.36,1) both}
.lv-ai-wait-card__close{position:absolute;top:10px;right:10px;width:28px;height:28px;border-radius:8px;border:none;background:transparent;color:var(--b3-theme-on-surface-light,var(--lv-safe-text-muted,#64748b));cursor:pointer;font-size:14px;display:inline-flex;align-items:center;justify-content:center;transition:background-color .14s ease,color .14s ease}
.lv-ai-wait-card__close:hover{background:rgba(15,23,42,.06);color:var(--b3-theme-on-surface,var(--lv-safe-text,#0f172a))}
.lv-ai-wait-card__close:focus-visible{outline:2px solid var(--b3-theme-primary,#2563eb);outline-offset:2px}
.lv-ai-wait-card__body{width:100%;box-sizing:border-box}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark,body.dark) .lv-ai-wait-mask{background:rgba(0,0,0,.56)}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark,body.dark) .lv-ai-wait-card{background:var(--b3-theme-surface,#1e2433);color:var(--b3-theme-on-surface,#f1f5f9);border-color:rgba(255,255,255,.14);box-shadow:0 24px 54px -10px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.06) inset}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark,body.dark) .lv-ai-wait-card__close{color:#94a3b8}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark,body.dark) .lv-ai-wait-card__close:hover{background:rgba(255,255,255,.08);color:#f8fafc}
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
  .lv-ai-tier-card input.b3-text-field { width: 100% !important; font-size: 16px !important; min-height: 40px; }
}`,Ae=/^(Requesting(?:\.{0,3}|…)|请求中(?:\.{0,3}|…)|AI\s*Requesting(?:\.{0,3}|…))$/i;function Te(o){let p=o.window,l=o.document,A=o.localStorage,y=o.Date||globalThis.Date,k=o.fetch,L=o.setTimeout,I=o.clearTimeout,N=o.setInterval,B=o.clearInterval,$=o.AbortController,O=o.MutationObserver,T=o.CustomEvent,S=o.PROTOCOL_VERSION??210,v=o.escapeHtml,H=o.lvSurfaceStack,C=o.lvNotify,P=o.formatSyTimestamp,G=o.lvKernelPost,F=o.resolveLvAiDestinationLabel,V=o.bumpLvAiConfigEpoch||(()=>0),K="lv_ai_secret_tier2_apikey",z=Promise.resolve();function M(e){let n=e.trim(),t=typeof p<"u"?p:null;if(t&&typeof t.saveTier2SecretToHost=="function")return t.saveTier2SecretToHost(n);if(typeof k!="function"||t?.siyuan?.isReadOnly===!0||t?.isReadOnly===!0||t?.isAdmin===!1)return Promise.resolve({ok:!1,reason:"readonly_or_no_fetch"});let i=z.catch(()=>{}).then(async()=>{try{let a=Array.isArray(t?.siyuan?.config?.secrets?.items)?t.siyuan.config.secrets.items.filter(Boolean).map(f=>({name:f.name||f.key||"",value:String(f.value??""),allowedHosts:f.allowedHosts??null})):[],d=a.findIndex(f=>f.name===K),r={name:K,value:n,allowedHosts:d>=0?a[d]?.allowedHosts??null:null};d>=0?a[d]=r:a.push(r);let s=await k("/api/setting/setSecrets",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({items:a})});if(!s.ok)return{ok:!1,reason:`http_${s.status}`};let u=await s.json().catch(()=>null);return u&&typeof u.code=="number"&&u.code!==0?{ok:!1,reason:u.msg||`code_${u.code}`}:(t?.siyuan?.config&&(t.siyuan.config.secrets||(t.siyuan.config.secrets={items:[]}),t.siyuan.config.secrets.items=Array.isArray(u?.data?.items)?u.data.items:a),V("secret_updated",{slot:K}),{ok:!0})}catch(a){return{ok:!1,reason:a?.message||"setSecrets_failed"}}});return z=i,i}let q=(e,n)=>{let t=!1;e.addEventListener("pointerdown",i=>{t=i.target!==e}),e.addEventListener("pointercancel",()=>{t=!1}),e.addEventListener("pointerup",()=>{L(()=>{t=!1},0)}),e.addEventListener("click",i=>{let a=t;t=!1,!a&&i.target===e&&n()})};function ue(e){switch(e){case"socratic":return[{afterSec:0,text:"🔍 正在深入解析本题考点与题干脉络…",icon:"🔍"},{afterSec:3,text:"💡 正在审视思维推导路径，构思启发引导切入点…",icon:"💡"},{afterSec:8,text:"✍️ 正在组织单步启发式提问（引导自主推导，绝不剧透）…",icon:"✍️"},{afterSec:16,text:"✨ 正在润色语言与排版格式，马上就来…",icon:"✨"}];case"question-gen":return[{afterSec:0,text:"📖 正在阅读与理解笔记核心内容…",icon:"📖"},{afterSec:4,text:"🧩 正在提炼关键知识点与高频易错点…",icon:"🧩"},{afterSec:10,text:"📝 正在生成结构化题目与详细解析…",icon:"📝"},{afterSec:20,text:"✨ 正在校验格式完整性与严谨度…",icon:"✨"}];case"extract-contacts":return[{afterSec:0,text:"🔎 正在检索关系网络与近期互动上下文…",icon:"🔎"},{afterSec:4,text:"🤝 正在识别人脉实体、往来细节与待跟进事项…",icon:"🤝"},{afterSec:10,text:"📋 正在结构化整理人脉档案与提醒草稿…",icon:"📋"}];case"transform":return[{afterSec:0,text:"🧠 正在理解当前段落语义与风格要求…",icon:"🧠"},{afterSec:4,text:"✍️ 正在精修措辞并重构逻辑层次…",icon:"✍️"},{afterSec:12,text:"✨ 正在进行最终润色与 Markdown 校验…",icon:"✨"}];case"doc-judge":return[{afterSec:0,text:"📑 正在提取对比两篇文档的骨架与差异特征…",icon:"📑"},{afterSec:4,text:"⚖️ 正在深度比对语义重叠度与增量内容…",icon:"⚖️"},{afterSec:10,text:"🎯 正在生成稳健合并与去重处置建议…",icon:"🎯"}];default:return[{afterSec:0,text:"🧠 正在连接 AI 引擎并读取上下文…",icon:"🧠"},{afterSec:4,text:"💡 正在深度分析与推理中…",icon:"💡"},{afterSec:12,text:"✍️ 正在组织高质量回复内容…",icon:"✍️"},{afterSec:22,text:"⏳ 任务内容较丰富，仍在全力生成，可随时点击取消…",icon:"⏳"}]}}let Me=2,X=0,W=[];function pe(){if(X>=Me||W.length===0)return;W.sort((n,t)=>n.priority==="high"?-1:t.priority==="high"?1:0);let e=W.shift();e&&(X++,e.execute().finally(()=>{X=Math.max(0,X-1),pe()}))}function Pe(e){return e.signal?.aborted?Promise.reject(new DOMException("The operation was aborted","AbortError")):new Promise((n,t)=>{let i=!1,a=()=>{e.signal?.removeEventListener("abort",d)},d=()=>{if(i)return;i=!0;let s=W.findIndex(u=>u.task===r);s>=0&&W.splice(s,1),t(new DOMException("The operation was aborted","AbortError"))};e.signal&&e.signal.addEventListener("abort",d,{once:!0});let r=async()=>{if(i||e.signal?.aborted){i||(i=!0,a(),t(new DOMException("The operation was aborted","AbortError")));return}let s=null;try{let u=e.signal?new Promise((x,m)=>{if(e.signal.aborted){m(new DOMException("The operation was aborted","AbortError"));return}s=()=>m(new DOMException("The operation was aborted","AbortError")),e.signal.addEventListener("abort",s,{once:!0})}):null,f=fe(e),h=u?await Promise.race([f,u]):await f;i||(i=!0,a(),n(h))}catch(u){i||(i=!0,a(),t(u))}finally{e.signal&&s&&e.signal.removeEventListener("abort",s)}};W.push({execute:r,task:r,priority:e.priority??"high"}),pe()})}async function fe(e){let n=(a,d)=>d?.aborted?Promise.reject(new DOMException("The operation was aborted","AbortError")):a<=0?Promise.resolve():new Promise((r,s)=>{let u=()=>{I(f),s(new DOMException("The operation was aborted","AbortError"))},f=L(()=>{d?.removeEventListener("abort",u),r()},a);d?.addEventListener("abort",u,{once:!0})}),t=0,i=e.maxRetries??0;for(;;)try{let a=await k(e.targetUrl,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.apiKey}`},body:JSON.stringify({model:e.model,messages:e.messages,temperature:e.temperature,max_tokens:e.maxTokens}),signal:e.signal});if(a.status===429&&t<(e.maxRetries??2)){t++,await n(Math.pow(2,t)*1e3,e.signal);continue}if(!a.ok){let r=await a.text().catch(()=>"");throw new Error(`[LvAiGateway] HTTP ${a.status}: ${r}`)}let d=await a.json();return{content:d.choices?.[0]?.message?.content??"",model:d.model||e.model,totalTokens:d.usage?.total_tokens}}catch(a){if(a instanceof Error&&(a.name.includes("Abort")||e.signal?.aborted))throw a;if(t<i&&a instanceof Error){t++,await n(Math.pow(2,t)*1e3,e.signal);continue}throw a}}let Y=()=>{o.ensureStyles?.(),o.injectChunkStyles?.("lv-kit-ai-hub",ot)};Y();async function ge(e,n,t=!1){if(n?.aborted)return"";if(!t)try{let i=typeof p<"u"?p.__LV_AI_HUB__:null;if(i&&typeof i.runTask=="function"){let a=await i.runTask({requestId:`nk-${y.now()}`,generationNonce:1,sourcePlugin:"lv-notice-kit",capability:"L3",taskType:"summary",promptId:"notice-advisor",promptVersion:1,context:{focusBlockContent:e},piiPolicy:"standard",allowFreePool:!1,signal:n||new $().signal}),d=Array.isArray(a?.blocks)?a.blocks.find(r=>r.type==="markdown"):null;if(d?.text)return String(d.text).trim()}}catch{}if(n?.aborted||typeof k!="function")return"";try{let i=await k("/api/ai/editor/chat",{method:"POST",headers:{"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify({taskID:`lv-nk-${y.now()}`,ids:[],history:[],input:e,action:"chat"}),signal:n});if(n?.aborted)return"";if(i.status===404||i.status===405){let r=await G("/api/ai/chat",{prompt:e});return r.code===0&&typeof r.data=="string"?r.data.trim():r.code===0&&r.data?.content?String(r.data.content).trim():""}if(!i.ok)return"";if((i.headers?.get?.("Content-Type")||"").includes("text/event-stream")&&i.body&&typeof i.body.getReader=="function"){let r=i.body.getReader(),s=new TextDecoder("utf-8"),u="",f="",h="",x=m=>{let c=m.trim();if(!c){f="";return}if(c.startsWith("event:"))f=c.slice(6).trim();else if(c.startsWith("data:"))try{let g=JSON.parse(c.slice(5).trim());(!f||f==="content")&&g?.token&&(h+=String(g.token))}catch{}};for(;;){let{done:m,value:c}=await r.read();if(m)break;u+=s.decode(c,{stream:!0});let g=u.split(/\r?\n/);u=g.pop()||"";for(let b of g)x(b)}return u.trim()&&x(u),h.trim()}let d=typeof i.text=="function"?await i.text():"";if(!d)return"";try{let r=JSON.parse(d);if(r?.code===0&&typeof r.data=="string")return r.data.trim();if(r?.code===0&&r.data?.content)return String(r.data.content).trim()}catch{}return d.trim()}catch{return""}}let He={heuristicJudge(e,n){let t=e.hpath.split("/").slice(0,-1).join("/"),i=n.hpath.split("/").slice(0,-1).join("/"),a=t===i&&e.box===n.box;if(e.length===0&&n.length>0)return{channel:"heuristic",similarityPercent:0,category:"shell-and-content",categoryLabel:"⚪ 空壳与实质内容",categoryBadgeColor:"var(--b3-theme-warning,#d97706)",keyDifferences:[`文档 A（${e.hpath}）为 0 字空占位文档`,`文档 B（${n.hpath}）包含 ${n.length} 字实体正文`],recommendation:"检测到文档 A 为误建的空壳占位文档，文档 B 含有完整正文。建议点击【采纳建议：清理空壳】。",suggestedAction:"keep-second",rawMarkdown:`### 1. 关系定性与相似度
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
- 建议保留文档 A 并清理文档 B。`};if(!a){let d=Math.abs(e.length-n.length),r=Math.max(e.length,n.length,1),s=d/r,u=i.split("/").filter(Boolean),f=u[u.length-1],h=f?f.replace(/^\d+[-_.]\s*/,""):"副本",x=`${n.title} (${h})`;return{channel:"heuristic",similarityPercent:Math.max(5,Math.round((1-s)*45)),category:"independent-topic",categoryLabel:"🟢 独立主题文档 (偶然同名)",categoryBadgeColor:"var(--b3-theme-success,#059669)",keyDifferences:[`文档 A 位于分类路径「${t||"/"}」，字数 ${e.length}`,`文档 B 位于分类路径「${i||"/"}」，字数 ${n.length}`],recommendation:"两篇文档位于完全不同的分类路径下，属于独立业务主题。强烈建议【保留两者】；若担心混淆，可点击【采纳建议：区分改名】。",suggestedAction:"keep-both",suggestedRenameTitle:x,rawMarkdown:`### 1. 关系定性与相似度
- 定性：独立主题文档
- 相似度评估：低于 30%

### 2. 核心信息差异
- 位于不同知识库分支，业务范畴互不重叠。

### 3. 专家处置建议
- 建议：保留两者（请勿合并或删除），或点击区分改名。`}}return{channel:"heuristic",similarityPercent:85,category:"version-fork",categoryLabel:"⚠️ 疑似同目录分叉副本",categoryBadgeColor:"var(--b3-theme-error,#ef4444)",keyDifferences:[`两篇文档处于完全相同的父目录「${t||"/"}」`,`文档 A 更新于 ${P(e.updated)} (${e.length} 字)`,`文档 B 更新于 ${P(n.updated)} (${n.length} 字)`],recommendation:"两篇文档位于同一目录下，疑似多设备同步分叉或重复创建。建议点击【采纳建议：智能合并增量】，自动将副本新增段落追加至真身并归档副本。",suggestedAction:"merge-incremental",rawMarkdown:`### 1. 关系定性与相似度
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
- 更新时间：${P(e.updated)}
- 字数：${e.length} 字
- 正文摘录：
${e.snippet||"(无正文/空文档)"}

【文档 B】
- 标题：《${n.title}》
- 笔记本：${n.boxName||n.box}
- 存储路径：${n.hpath}
- 更新时间：${P(n.updated)}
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
`,a="",d="siyuan-ai",r=0,s,u=typeof p<"u"&&p.getSharedAiRouter?p.getSharedAiRouter():null;if(u){let f=await u.chat({messages:[{role:"user",content:i}],taskType:"chat",signal:t?.signal});if(t?.signal?.aborted)throw new Error("AI request aborted");f.ok&&f.content&&(a=f.content.trim(),d=f.provider,r=f.latencyMs,f.fallbackHistory&&f.fallbackHistory.length>0&&(s=f.fallbackHistory.map(h=>`${h.provider}: ${h.error}`).join(" ➔ ")))}else a=await ge(i,t?.signal);if(t?.signal?.aborted)throw new Error("AI request aborted");if(a&&a.length>20){let f="independent-topic",h="🟢 独立主题文档 (保留两者)",x="var(--b3-theme-success,#059669)",m="keep-both";/空壳|占位/i.test(a)?(f="shell-and-content",h="⚪ 空壳与实质内容",x="var(--b3-theme-warning,#d97706)",m=e.length===0?"keep-second":"keep-first"):/纯冗余|完全重复|多端重复/i.test(a)?(f="identical-duplicate",h="🔴 纯冗余副本",x="var(--b3-theme-error,#ef4444)",m="manual-review"):/分叉|版本/i.test(a)&&(f="version-fork",h="⚠️ 版本演进分叉",x="var(--b3-theme-warning,#d97706)",m="merge-incremental");let c=30,g=a.match(/(\d{1,3})%/);g&&g[1]&&(c=Number(g[1]));let b,E=a.match(/推荐新标题[：:]\s*([^\r\n]+)/);return E&&E[1]&&!/无|不改|原名/i.test(E[1])&&(b=E[1].replace(/[《》]/g,"").trim()),{channel:d,latencyMs:r,fallbackTrace:s,similarityPercent:c,category:f,categoryLabel:h,categoryBadgeColor:x,keyDifferences:[],recommendation:"AI 智能参谋已生成专业研判建议。请查看下方详情并选择一键采纳或手动处置。",suggestedAction:m,suggestedRenameTitle:b,rawMarkdown:a}}}catch(i){if(t?.signal?.aborted)throw i}if(t?.signal?.aborted)throw new Error("AI request aborted");return this.heuristicJudge(e,n)},judgeConflictPair(e){let n=e.title.replace(/\s*[\(_（](?:冲突|conflict)[^\)）]*[\)）]/gi,"").replace(/_conflict_\w+/gi,"").trim(),t=e.baseDocId?{id:e.baseDocId,title:e.baseDocTitle||n,length:e.baseDocLength||0,updated:e.baseDocUpdated||""}:null,i=`${n} (离线分叉-${(e.updated||"").slice(0,8)||"副本"})`;if(!t)return{recommendation:"全库未检索到对应的原件文档，可能原件已被重命名或移除。建议先点击【打开对比】查阅内容，或重命名为独立文档保留。",suggestedAction:"rename-conflict",suggestedTitle:i,details:["未匹配到同名基础文档","建议保留或人工排查"]};let a=(e.length||0)-t.length;return a>0?{recommendation:`冲突版本 (${e.length}字) 比原件 (${t.length}字) 多 ${a} 字！疑似移动端离线新增了实质内容。强烈建议点击【🔄 增量合并进原件】，将离线增量无损追加回原件！`,suggestedAction:"merge-incremental",suggestedTitle:i,details:[`冲突版字数：${e.length||0} 字`,`原件字数：${t.length} 字`,`更新时间：冲突版 ${P(e.updated)} vs 原件 ${P(t.updated)}`]}:e.length===0?{recommendation:"冲突版为 0 字空文档，原件保留有实质正文。可安全点击【🗑️ 清理冲突版】将其移入回收站。",suggestedAction:"keep-base",suggestedTitle:i,details:["冲突版为 0 字空文档","原件数据完整健康"]}:{recommendation:`冲突版与原件内容量接近 (差额 ${Math.abs(a)} 字)。建议点击【🔄 增量合并】自动保留双方新内容，或【✏️ 规范改名】消除冲突红标。`,suggestedAction:"merge-incremental",suggestedTitle:i,details:[`冲突版：${e.length||0} 字 · ${P(e.updated)}`,`原件：${t.length} 字 · ${P(t.updated)}`]}},judgeOrphanDailyNote(e){return e.isEmpty||(e.pendingBlocksCount||0)===0?{safeToMerge:!0,recommendation:"此日记为 0 字空占位壳文档，无任何实质记事流水。点击【🧹 清理空占位】可安全移入回收站，不会对您的主日记产生任何影响。",details:["孤立日记内无有效段落流水","主日记数据保持原样"]}:{safeToMerge:!0,recommendation:`此孤立日记中包含 ${e.pendingBlocksCount||1} 处记事流水（共 ${e.length} 字）。点击【🔄 一键合并】将采用增量幂等模式安全迁入主日记文末，主日记中已有记录将 100% 保留，绝不覆盖！`,details:[`待迁流水摘要：${e.snippet.slice(0,80)}…`,e.mainDocId?`对应主日记已存在 (${e.mainDocLength||0} 字)，合并后将追加于文末`:"对应主日记未初始化，合并时将自动创建","合并完成后孤立文档移入回收站，随时可撤销还原"]}}},Oe=[{id:"siliconflow",name:"硅基流动 (SiliconFlow)",shortName:"硅基流动",tagline:"国产高可用云端中转 · 极低门槛与丰富前沿模型",freeQuotaHint:"🎁 注册即送 2000 万 Token (¥14 额度)",costHint:"免费额度极充裕 · 赠额耗尽后极低成本 (约 ¥0.001/千字)",badgeText:"重点推荐",badgeColor:"#10b981",baseUrl:"https://api.siliconflow.cn/v1",defaultModel:"deepseek-ai/DeepSeek-V3",recommendedModels:["deepseek-ai/DeepSeek-V3","deepseek-ai/DeepSeek-R1","Qwen/Qwen2.5-7B-Instruct","THUDM/glm-4-9b-chat"],referralUrl:"https://cloud.siliconflow.cn/i/eFm443fW",officialUrl:"https://siliconflow.cn/",features:["注册即送 ¥14 / 2000万 Token 体验金","DeepSeek-V3 / R1 满血版极速直连","标准 OpenAI 协议无缝兼容","千兆骨干专线，平均延迟仅两三百毫秒"]},{id:"deepseek",name:"DeepSeek 官方开放平台",shortName:"DeepSeek",tagline:"开源之光 · 业界顶尖推理模型与极致性价比",freeQuotaHint:"新用户注册绑定即送 500 万 Token 体验包",costHint:"价格极度亲民 (输入仅 ¥1/M · 输出 ¥2/M)",badgeText:"旗舰推理",badgeColor:"#3b82f6",baseUrl:"https://api.deepseek.com/v1",defaultModel:"deepseek-chat",recommendedModels:["deepseek-chat","deepseek-reasoner"],referralUrl:"",officialUrl:"https://platform.deepseek.com/",features:["DeepSeek-V3 全能大模型","DeepSeek-R1 深度长思维链","命中上下文缓存享 1 折优惠","官方原生直连 API 端点"]},{id:"bailian",name:"阿里云百炼 (通义千问)",shortName:"阿里百炼",tagline:"企业级安全合规 · 阿里通义主力大模型集群",freeQuotaHint:"新开通百炼赠送千问主力模型 100~400 万免费 Token",costHint:"按量计费 · 阿里云基础设施稳定不丢包",badgeText:"企业级稳定",badgeColor:"#ff6a00",baseUrl:"https://dashscope.aliyuncs.com/compatible-mode/v1",defaultModel:"qwen-plus",recommendedModels:["qwen-plus","qwen-turbo","qwen-max"],referralUrl:"",officialUrl:"https://bailian.console.aliyun.com/",features:["阿里通义千问 2.5 旗舰集群","OpenAI 兼容模式一键接入","金融级安全合规与高可用保障","大厂 SLA 服务保证不掉线"]},{id:"zhipu",name:"智谱清言 (BigModel GLM)",shortName:"智谱清言",tagline:"清华自研基座 · 中文常识与语义结构化特化",freeQuotaHint:"新注册赠送 2500 万 Token 资源包",costHint:"GLM-4-Flash 个人开发者永久免费调用",badgeText:"中文特化",badgeColor:"#6366f1",baseUrl:"https://open.bigmodel.cn/api/paas/v4",defaultModel:"glm-4-flash",recommendedModels:["glm-4-flash","glm-4","glm-4-air"],referralUrl:"",officialUrl:"https://open.bigmodel.cn/",features:["GLM-4-Flash 个人永久免费","中文语境与知识结构化出色","支持 Function Calling / 深度拟题"]},{id:"moonshot",name:"月之暗面 Kimi (Moonshot)",shortName:"Kimi",tagline:"长文本理解先驱 · 超强长文摘要与考题拆解",freeQuotaHint:"新注册赠送 ¥15 开发者体验金",costHint:"长文本无损保持 · 阶梯式定价",badgeText:"长文专家",badgeColor:"#0ea5e9",baseUrl:"https://api.moonshot.cn/v1",defaultModel:"moonshot-v1-8k",recommendedModels:["moonshot-v1-8k","moonshot-v1-32k","moonshot-v1-128k"],referralUrl:"",officialUrl:"https://platform.moonshot.cn/",features:["长达 128k/200k 超长上下文窗口","复杂笔记与大纲无损保持记忆","语义细节检索极其精准"]},{id:"openrouter",name:"OpenRouter (全球模型聚合)",shortName:"OpenRouter",tagline:"一处配置 · 随心调用全球主流开源与商业大模型",freeQuotaHint:"内置数十款带有 :free 标签的永久 0 元开源模型",costHint:"按 Token 实际成本扣费 · 支持单 Key 路由多模型",badgeText:"全球聚合",badgeColor:"#8b5cf6",baseUrl:"https://openrouter.ai/api/v1",defaultModel:"meta-llama/llama-3.1-70b-instruct",recommendedModels:["meta-llama/llama-3.1-70b-instruct","google/gemini-flash-1.5","mistralai/mistral-7b-instruct:free"],referralUrl:"",officialUrl:"https://openrouter.ai/",features:["聚合 Claude/GPT-4o/Llama/Gemini 全球模型","数十款 :free 社区开源模型 0 元免充值","统一 OpenAI 标准格式请求"]},{id:"groq",name:"Groq (极速推理引擎)",shortName:"Groq",tagline:"专用 LPU 硬件芯片 · 体验每秒 500+ 字闪电响应",freeQuotaHint:"免费版提供充足的每分钟请求限制 (RPM/RPD)",costHint:"超高吞吐 · 拟题与打卡闪念几乎 0 延迟秒出",badgeText:"毫秒极速",badgeColor:"#f43f5e",baseUrl:"https://api.groq.com/openai/v1",defaultModel:"llama-3.3-70b-versatile",recommendedModels:["llama-3.3-70b-versatile","llama-3.1-8b-instant","mixtral-8x7b-32768"],referralUrl:"",officialUrl:"https://console.groq.com/",features:["专用 LPU 芯片架构，500+ Token/s","流式输出几近无感知延迟","免费配额充裕，适合高速高频拟题"]}];function Re(){return typeof p<"u"&&Array.isArray(p.AI_PROVIDER_REFERRALS)?p.AI_PROVIDER_REFERRALS:Oe}function Ie(e="auto"){let n=[{key:"siyuan",tier:"第 1 级",name:"思源智能体",icon:"🟢",initial:"未检测"},{key:"user_custom",tier:"第 2 级",name:"自配商用Key",icon:"🔵",initial:"未配置"},{key:"ollama",tier:"第 3 级",name:"本地Ollama",icon:"🟣",initial:"未检测"},{key:"public_free",tier:"第 4 级",name:"免密公用池",icon:"🌐",initial:"默认关闭"},{key:"rule_fallback",tier:"第 5 级",name:"离线规则",icon:"⚡",initial:"始终就绪"}],t="";return n.forEach((i,a)=>{let d=e===i.key;t+=`
          <div class="lv-ai-wf-node lv-ai-node-${i.key} ${d?"preferred":""}" data-provider="${i.key}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
              <span style="font-size:10px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">${i.tier}</span>
              ${d?'<span style="font-size:9.5px;color:var(--lv-lp-accent,#2563eb);font-weight:600;">★首选</span>':""}
            </div>
            <div style="font-size:11.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);display:flex;align-items:center;gap:3px;white-space:nowrap;">
              <span>${i.icon}</span>
              <span>${i.name}</span>
            </div>
            <span class="lv-ai-status-badge lv-ai-probe-${i.key}" style="font-size:9.5px;">${i.initial}</span>
          </div>
        `,a<n.length-1&&(t+='<div class="lv-ai-wf-arrow">➔</div>')}),`
      <div class="lv-ai-waterfall-card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="font-size:13px;">🌊</span>
            <strong style="font-size:12px;color:var(--lv-lp-text,#0f172a);">五级自适应降级链路</strong>
            <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">自动级联 · 0 秒等待 · 毫秒兜底</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="lv-ai-global-test-summary" style="font-size:10.5px;font-weight:600;color:var(--lv-lp-text-sub);"></span>
            <button type="button" class="lv-pop-sub-btn lv-ai-test-all-btn" style="padding:2px 8px;font-size:10.5px;font-weight:600;border-radius:6px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));color:var(--lv-lp-accent,#2563eb);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));cursor:pointer;">🧪 一键全级测速</button>
          </div>
        </div>
        <div class="lv-ai-waterfall-track">
          ${t}
        </div>
      </div>
    `}function $e(){let e=Re(),n="";return e.forEach(t=>{let i=t.id==="siliconflow",a=!!(t.referralUrl&&t.referralUrl.trim().length>0);n+=`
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
                <button type="button" class="lv-pop-sub-btn lv-ai-open-referral-btn" data-url="${v(t.referralUrl||"")}" style="padding:2.5px 8px;font-size:10.5px;font-weight:600;color:#10b981;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:5px;cursor:pointer;">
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
    `}function De(e,n=!1){let t=e.userCustom||{},i=e.ollama||{},a=e?.publicFree?.enabled===!0,d=!!(t.hasSecret||t.apiKey||typeof p<"u"&&p.hasTier2SecretConfigured?.()),r=d?"•••••••• (已安全存入思源密钥库，留空保持不变)":"sk-...";return`
      <div style="display:flex;flex-direction:column;gap:10px;">
        <!-- Card 1: 思源内置智能体 -->
        <div class="lv-ai-tier-card" data-tier="1">
          <div class="lv-ai-tier-header">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;color:var(--lv-lp-text,#0f172a);">🟢 第 1 级 · 思源内置智能体</strong>
              <span class="lv-ai-chip">思源全局设置计费</span>
              <span class="lv-ai-chip">思源本地通道</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="lv-ai-status-badge lv-ai-tier-badge-siyuan lv-ai-probe-siyuan">未检测</span>
              <button type="button" class="lv-pop-sub-btn lv-ai-test-tier-btn" data-provider="siyuan" style="padding:1.5px 7px;font-size:10px;">🧪 测速</button>
            </div>
          </div>
          <div style="font-size:11.5px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">
            💡 <strong>说明</strong>：复用思源笔记「设置 ➔ AI」中的官方服务商或自定义配置。若您已在思源配置好大模型，小驴全家桶自动优先调用，无需重复填写。
          </div>
        </div>

        <!-- Card 2: 自配商用 API -->
        <div class="lv-ai-tier-card" data-tier="2">
          <div class="lv-ai-tier-header">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;color:var(--lv-lp-text,#0f172a);">🔵 第 2 级 · 自配商用 API</strong>
              <span class="lv-ai-chip success">赠海量免费额度</span>
              <span class="lv-ai-chip accent">官方直连 · 安全加密保存</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="lv-ai-status-badge lv-ai-tier-badge-user_custom lv-ai-probe-user_custom">${d?"密钥已配置":"未配置"}</span>
              <button type="button" class="lv-pop-sub-btn lv-ai-test-tier-btn" data-provider="user_custom" style="padding:1.5px 7px;font-size:10px;">🧪 测速</button>
            </div>
          </div>
          <div style="font-size:11.5px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">
            💡 <strong>说明</strong>：直连云端大模型（支持 DeepSeek-V3/R1、Qwen2.5 等通用模型）。密钥通过思源官方加密凭据库保存，绝不以明文存入本地或页面。
          </div>
          ${$e()}
          <div style="display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);font-weight:600;">API 基础地址</span>
              <input type="text" class="lv-cfg-ai-custom-url lv-ai-custom-url-input b3-text-field" placeholder="https://api.siliconflow.cn/v1" value="${v(t.baseUrl||"")}" style="font-size:11px;padding:4px 8px;border-radius:6px;width:min(240px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);font-weight:600;">API Key</span>
              <input type="password" class="lv-cfg-ai-custom-key lv-ai-custom-key-input b3-text-field" autocomplete="new-password" data-has-secret="${d?"true":"false"}" placeholder="${v(r)}" value="" style="font-size:11px;padding:4px 8px;border-radius:6px;width:min(240px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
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
              <span class="lv-ai-chip accent">强制本地隐私脱敏</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="lv-ai-status-badge lv-ai-tier-badge-public_free lv-ai-probe-public_free">${a?"已开启":"默认关闭"}</span>
              <button type="button" class="lv-pop-sub-btn lv-ai-test-tier-btn" data-provider="public_free" style="padding:1.5px 7px;font-size:10px;">🧪 测速</button>
            </div>
          </div>
          <div style="font-size:11.5px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">
            💡 <strong>隐私与安全</strong>：默认处于关闭状态以防笔记内容意外外发；仅在您手动开启并确认提示后可用。🛡️ <strong>本地隐私保护自动生效</strong>：外发前在本地自动屏蔽人名、电话、邮箱、身份证与银行卡号。
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
            <label style="display:inline-flex;align-items:center;gap:7px;cursor:pointer;font-size:11.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);user-select:none;">
              <input type="checkbox" class="lv-cfg-ai-public-free-toggle lv-ai-public-free-toggle" ${a?"checked":""} />
              <span>启用公开免密免费通道（需二次确认数据出域）</span>
            </label>
          </div>
        </div>

        <!-- Card 5: 本地轻量规则保底 -->
        <div class="lv-ai-tier-card" data-tier="5">
          <div class="lv-ai-tier-header">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;color:var(--lv-lp-text,#0f172a);">⚡ 第 5 级 · 本地轻量规则离线保底</strong>
              <span class="lv-ai-chip">0 成本 · 0 延迟</span>
              <span class="lv-ai-chip">100% 纯本地运行</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="lv-ai-status-badge lv-ai-tier-badge-rule_fallback lv-ai-probe-rule_fallback">始终就绪 (1ms)</span>
              <button type="button" class="lv-pop-sub-btn lv-ai-test-tier-btn" data-provider="rule_fallback" style="padding:1.5px 7px;font-size:10px;">🧪 测速</button>
            </div>
          </div>
          <div style="font-size:11.5px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">
            💡 <strong>说明</strong>：内置纯本地规则分词与思考模板。当所有在线模型离线或未配置时仅提供离线参考初稿（不会冒充在线大模型结果）。
          </div>
        </div>
      </div>
    `}function Z(e,n,t){e.querySelectorAll(`.lv-ai-probe-${n}, .lv-ai-tier-badge-${n}`).forEach(a=>{if(t.ok){let d=typeof t.latencyMs=="number"?t.latencyMs:0,r=t.statusText||`${d}ms`;a.textContent=`✓ ${r}`,a.style.color="#10b981",a.style.borderColor="rgba(16, 185, 129, 0.35)",a.style.background="rgba(16, 185, 129, 0.08)"}else{let d=t.statusText||t.error||"未配置/不可用";a.textContent=`○ ${d}`;let r=d.includes("未")||d.includes("已停用");a.style.color=r?"var(--lv-lp-text-sub,#64748b)":"#ef4444",a.style.borderColor=r?"var(--lv-lp-border,rgba(15,23,42,0.12))":"rgba(239, 68, 68, 0.35)",a.style.background=r?"var(--lv-lp-panel-bg,#f8fafc)":"rgba(239, 68, 68, 0.06)"}})}function be(e,n,t){if(typeof l>"u"||!l.body){n();return}let i=typeof F=="function"?F(t||{channel:"public_free",endpoint:"https://text.pollinations.ai"}):{kind:"public_free",label:"免密公用池",hostname:"text.pollinations.ai",origin:"https://text.pollinations.ai"},a=l.createElement("div");a.id="lv-ai-tier4-confirm-mask",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","确认开启公开免密免费通道"),a.setAttribute("data-expected-origin",i.origin||""),a.style.cssText="position:fixed;inset:0;z-index:100020;background:rgba(15,23,42,0.45);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;",a.innerHTML=`
      <div style="width:min(92vw,420px);background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#0f172a);border:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.14));border-radius:14px;padding:18px 20px;box-shadow:0 24px 60px rgba(15,23,42,0.3);display:flex;flex-direction:column;gap:12px;">
        <div style="font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px;">
          <span>🌐</span><span>确认开启公开免密免费通道？</span>
        </div>
        <div style="font-size:12px;padding:6px 10px;border-radius:8px;background:var(--b3-theme-background,#f8fafc);border:1px solid var(--b3-border-color,rgba(128,128,128,0.2));color:var(--b3-theme-on-surface,#222);">
          <strong>真实目标去向：</strong><span class="lv-ai-dest-label">${v(i.label)}</span>${i.origin?` <span style="opacity:0.7;">(${v(i.origin)})</span>`:""}
        </div>
        <div style="font-size:12.5px;line-height:1.6;color:var(--b3-theme-on-surface-light,#475569);">
          开启后，当思源智能体、自填密钥与本地 Ollama 均不可用时，请求内容将在本地自动屏蔽敏感隐私信息后外发至上述锁定目标接口（已绑定来源域名防止临时漂移）。请勿在涉密或敏感文档场景下开启。
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px;">
          <button type="button" class="lv-tier4-cancel-btn b3-button b3-button--outline" style="padding:6px 14px;border-radius:8px;cursor:pointer;">取消（保持关闭）</button>
          <button type="button" class="lv-tier4-confirm-btn b3-button" style="padding:6px 14px;border-radius:8px;background:var(--b3-theme-primary,#2563eb);color:#fff;border:none;cursor:pointer;font-weight:600;">确认外发并开启</button>
        </div>
      </div>
    `;let d=!1,r=null,s=u=>{if(!d){d=!0;try{r?.close()}catch{try{a.remove()}catch{}}u?e({destinationLabel:i.label,expectedOrigin:i.origin||""}):n()}};a.querySelector(".lv-tier4-cancel-btn")?.addEventListener("click",()=>s(!1)),a.querySelector(".lv-tier4-confirm-btn")?.addEventListener("click",()=>s(!0)),q(a,()=>s(!1)),r=_e({id:"lv-ai-tier4-confirm-mask",element:a,surfaceStack:H,surfaceType:"dialog",surfaceLayer:"modal",priority:300,initialFocus:".lv-tier4-cancel-btn",restoreFocus:!0,closeOnEscape:!0,onDismiss:()=>(s(!1),!0)})}function ze(e,n,t){let i=()=>{n?.();let a=e.querySelector(".lv-cfg-ai-pref-provider, .lv-ai-pref-provider-select")?.value||"auto";e.querySelectorAll(".lv-ai-wf-node").forEach(d=>{let r=d.getAttribute("data-provider");d.classList.toggle("preferred",r===a)}),t?.("✓ AI 调度配置已更新")};e.querySelectorAll("input, select").forEach(a=>{if(a.classList?.contains("lv-cfg-ai-public-free-toggle")||a.classList?.contains("lv-ai-public-free-toggle")){a.addEventListener("change",()=>{let d=a,r=e.querySelector(".lv-ai-tier-badge-public_free, .lv-ai-probe-public_free");d.checked?(d.checked=!1,be(()=>{d.checked=!0,r&&(r.textContent="已开启",r.style.color="#10b981"),i()},()=>{d.checked=!1,r&&(r.textContent="默认关闭",r.style.color="")})):(r&&(r.textContent="默认关闭",r.style.color=""),i())});return}a.addEventListener("change",i)}),e.querySelectorAll(".lv-ai-fill-vendor-btn").forEach(a=>{a.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation();let r=a.getAttribute("data-base-url")||"",s=a.getAttribute("data-model")||"",u=a.getAttribute("data-vendor-name")||"推荐厂商",f=e.querySelector(".lv-cfg-ai-custom-url, .lv-ai-custom-url-input"),h=e.querySelector(".lv-cfg-ai-custom-model, .lv-ai-custom-model-input"),x=e.querySelector(".lv-cfg-ai-custom-key, .lv-ai-custom-key-input");f&&(f.value=r),h&&(h.value=s),x&&x.focus(),i();let m=`✓ 已填入 ${u} 接口与模型配置，请填入您的 API Key`;t?t(m):typeof C<"u"&&typeof C.capsule=="function"&&C.capsule({source:"AI 调度中枢",message:m,duration:3e3,level:"success",archive:!1})})}),e.querySelectorAll(".lv-ai-open-referral-btn, .lv-ai-open-link-btn").forEach(a=>{a.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation();let r=a.getAttribute("data-url");if(!r)return;let s=!1;try{let u=null;if(typeof p<"u"&&p.require)try{u=p.require("electron")}catch{}let f=u?.shell||(p?.require?p.require("electron")?.shell:null);f&&typeof f.openExternal=="function"&&(f.openExternal(r).catch(()=>{typeof p<"u"&&p.open(r,"_blank","noopener,noreferrer")}),s=!0)}catch{}if(!s&&typeof p<"u")try{p.open(r,"_blank","noopener,noreferrer")}catch{}typeof C<"u"&&typeof C.capsule=="function"&&C.capsule({source:"AI 调度中枢",message:"✓ 正在呼起默认浏览器直达平台…",duration:3e3,level:"info",archive:!1})})}),e.querySelectorAll(".lv-ai-test-all-btn").forEach(a=>{a.addEventListener("click",async d=>{d.preventDefault(),d.stopPropagation(),a.disabled=!0,a.textContent="⏳ 测速中...";let r=e.querySelector(".lv-ai-global-test-summary");r&&(r.textContent="并发测速 5 级通道...");let s=typeof p<"u"&&p.getSharedAiRouter?p.getSharedAiRouter():null;if(!s){a.disabled=!1,a.textContent="🧪 一键全级测速",r&&(r.textContent="未检测到调度中枢");return}try{let u=typeof s.testAllTiers=="function"?await s.testAllTiers():{siyuan:await s.testChannel("siyuan"),user_custom:await s.testChannel("user_custom"),ollama:await s.testChannel("ollama"),public_free:await s.testChannel("public_free"),rule_fallback:await s.testChannel("rule_fallback")};a.disabled=!1,a.textContent="🧪 重新全级测速";let f=0;for(let[h,x]of Object.entries(u))x&&x.ok&&f++,Z(e,h,x);r&&(r.textContent=`✓ 5 级探测完毕：${f} 级就绪`,r.style.color=f>=2?"#10b981":"#f59e0b")}catch(u){a.disabled=!1,a.textContent="🧪 重新全级测速",r&&(r.textContent=`✗ 探测异常: ${u?.message||String(u)}`,r.style.color="#ef4444")}})}),e.querySelectorAll(".lv-ai-test-tier-btn").forEach(a=>{a.addEventListener("click",async d=>{d.preventDefault(),d.stopPropagation();let r=a.getAttribute("data-provider");if(!r)return;a.disabled=!0,a.textContent="⏳ 测速...";let s=typeof p<"u"&&p.getSharedAiRouter?p.getSharedAiRouter():null;if(!s){a.disabled=!1,a.textContent="🧪 测速";return}try{let u;r==="siyuan"&&typeof s.probeTier1=="function"?u=await s.probeTier1():r==="user_custom"&&typeof s.probeTier2=="function"?u=await s.probeTier2():r==="ollama"&&typeof s.probeTier3=="function"?u=await s.probeTier3():r==="public_free"&&typeof s.probeTier4=="function"?u=await s.probeTier4():r==="rule_fallback"&&typeof s.probeTier5=="function"?u=s.probeTier5():u=await s.testChannel(r),a.disabled=!1,a.textContent="🧪 测速",Z(e,r,u)}catch(u){a.disabled=!1,a.textContent="🧪 测速",Z(e,r,{ok:!1,error:u?.message||String(u),statusText:"异常"})}})})}function ie(e){if(!e||e.isConnected===!1)return!1;if(typeof l<"u"&&l.body){let n=e;for(let t=0;n&&t<64;t++){if(n===l.body||n===l.documentElement)return!0;n=n.parentElement}return!1}return e.isConnected===!0}let ee=null;function ve(e){if(!e)return!1;try{if(e.classList?.contains?.("protyle-wysiwyg")||e.classList?.contains?.("protyle-attr")||e.getAttribute?.("contenteditable")==="true"||typeof e.closest=="function"&&e.closest('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"]'))return!0;let n=e.parentElement,t=0;for(;n&&t<64;){if(n.classList?.contains?.("protyle-wysiwyg")||n.classList?.contains?.("protyle-attr")||n.getAttribute?.("contenteditable")==="true")return!0;n=n.parentElement,t++}}catch{}return!1}function ye(e){if(!e||e.isConnected===!1)return!1;try{if(typeof l<"u"&&l.body){let n=e,t=0,i=!1;for(;n&&t<64;){if(n.isConnected===!1||n.classList?.contains?.("fn__none")||typeof n.hasAttribute=="function"&&n.hasAttribute("hidden")||n.style?.display==="none"||n.style?.visibility==="hidden"||n.classList?.contains?.("protyle-wysiwyg")||n.classList?.contains?.("protyle-attr")||n.getAttribute?.("contenteditable")==="true")return!1;if(n===l.body){i=!0;break}n=n.parentElement,t++}if(!i)return!1}if(typeof p<"u"&&typeof p.getComputedStyle=="function"){let n=p.getComputedStyle(e);if(n&&(n.display==="none"||n.visibility==="hidden"))return!1}return!0}catch{return!1}}function Ne(){if(typeof l>"u")return[];let e=[];try{if(typeof l.querySelectorAll=="function"){let n=l.querySelectorAll(".lv-ai-thinking");for(let t=0;t<n.length;t++){let i=n[t];i&&ye(i)&&e.push(i)}}else if(typeof l.querySelector=="function"){let n=l.querySelector(".lv-ai-thinking");ye(n)&&e.push(n)}}catch{}return e}function me(e){if(!e||e.nodeType!==1)return!1;try{if(typeof l<"u"&&l.body&&e.parentElement!==l.body&&e.parentNode!==l.body||e.id&&e.id.startsWith("lv-")||typeof e.hasAttribute=="function"&&e.hasAttribute("data-lv-ui")||e.classList?.contains?.("lv-ai-wait-mask")||e.classList?.contains?.("lv-qw-mask"))return!1;let n=e.id==="progress",t=!!e.classList?.contains?.("b3-dialog");return!n&&!t||ve(e)||typeof e.querySelector=="function"&&e.querySelector('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"]')?!1:n?t||!!(typeof e.querySelector=="function"&&(e.querySelector(".b3-dialog__loading")||e.querySelector('[data-type="message"]'))):!!(typeof e.querySelector=="function"&&e.querySelector(".b3-dialog__loading")&&e.querySelector(".b3-dialog__scrim--progress"))}catch{return!1}}function qe(e){if(!me(e))return!1;try{if(typeof e.hasAttribute=="function"&&e.hasAttribute("data-reindex-progress")||e.classList?.contains?.("sync-checkout__panel"))return!1;if(typeof e.querySelector=="function"){if(e.querySelector("[data-reindex-progress]")||e.querySelector(".sync-checkout__panel"))return!1;let n=e.querySelector('[data-type="message"]'),t=String(n?.textContent||"").trim();if(t)return Ae.test(t);let i=e.querySelector(".b3-dialog__loading"),a=String(i?.textContent||"").trim();return Ae.test(a)}}catch{}return!1}function te(e){let n=typeof p<"u"?p:null,t=n?n.__LV_AI_PROGRESS_SUPPRESSOR__:ee;if(t&&(!e||typeof t.version=="number"&&t.version>=S))return t;if(!e)return null;let i=0,a=0,d;if(t&&(typeof t.version!="number"||t.version<S)){t._supportsDelegation&&(i=t.refCount,a=t.activeAiCount,d=t.mountedCardReclaimers);try{t.teardown()}catch{}}let r={version:S,_supportsDelegation:!0,refCount:i,activeAiCount:a,bodyObs:null,progressObsMap:new WeakMap,observedProgressEls:new Set,thinkingParentObsMap:new Map,suppressedEls:new Set,savedStyles:new WeakMap,mountedCardReclaimers:d||new Map,sync:()=>{},teardown:()=>{}};t&&t._supportsDelegation&&(t._supersededBy=r);let s=c=>{try{if(c.getAttribute?.("data-lv-suppressed-progress")!=="1"){let g=c.style,b={display:typeof g?.getPropertyValue=="function"?String(g.getPropertyValue("display")||""):String(g?.display||""),displayPriority:typeof g?.getPropertyPriority=="function"?String(g.getPropertyPriority("display")||""):"",pointerEvents:typeof g?.getPropertyValue=="function"?String(g.getPropertyValue("pointer-events")||""):String(g?.pointerEvents||""),pointerEventsPriority:typeof g?.getPropertyPriority=="function"?String(g.getPropertyPriority("pointer-events")||""):""};r.savedStyles.set(c,b),c.setAttribute?.("data-lv-suppressed-progress","1"),r.suppressedEls.add(c)}c.style&&(typeof c.style.setProperty=="function"?(c.style.setProperty("display","none","important"),c.style.setProperty("pointer-events","none","important")):(c.style.display="none",c.style.pointerEvents="none"))}catch{}},u=c=>{try{if(!(c.getAttribute?.("data-lv-suppressed-progress")==="1"||r.suppressedEls.has(c)))return;c.removeAttribute?.("data-lv-suppressed-progress");let b=r.savedStyles.get(c);c.style&&(typeof c.style.setProperty=="function"?(b?.display?c.style.setProperty("display",b.display,b.displayPriority||""):c.style.removeProperty?.("display"),b?.pointerEvents?c.style.setProperty("pointer-events",b.pointerEvents,b.pointerEventsPriority||""):c.style.removeProperty?.("pointer-events")):(c.style.display=b?.display||"",c.style.pointerEvents=b?.pointerEvents||"")),r.savedStyles.delete(c),r.suppressedEls.delete(c)}catch{}},f=c=>{if(!(r.observedProgressEls.has(c)||typeof O!="function"))try{let g=new O(()=>{r.sync()});g.observe(c,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["data-reindex-progress","class"]}),r.progressObsMap.set(c,g),r.observedProgressEls.add(c)}catch{}},h=c=>{try{let g=r.progressObsMap.get(c);if(g){try{g.disconnect()}catch{}r.progressObsMap.delete(c)}r.observedProgressEls.delete(c)}catch{}},x=c=>{let g=new Map;if(r.suppressedEls.size>0&&typeof O=="function"&&typeof l<"u"&&l.body)for(let b of c){let E=b,w=0;for(;E&&E!==l.body&&w<32;)ve(E)||g.set(E,{childList:!0}),E=E.parentElement,w++}for(let[b,E]of r.thinkingParentObsMap.entries())if(!g.has(b)){try{E.disconnect()}catch{}r.thinkingParentObsMap.delete(b)}for(let[b,E]of g.entries())if(!r.thinkingParentObsMap.has(b))try{let w=new O(()=>{r.sync()});w.observe(b,{childList:E.childList,subtree:!1,attributes:!0,attributeFilter:["style","class","hidden"]}),r.thinkingParentObsMap.set(b,w)}catch{}},m=!1;return r.sync=()=>{if(!m)try{if(r.mountedCardReclaimers&&r.mountedCardReclaimers.size>0){let w=y.now();for(let[R,D]of Array.from(r.mountedCardReclaimers.entries()))if(ie(R)){D.wasConnected=!0;let U=D.onConnect;U&&(D.onConnect=void 0,U())}else if(D.wasConnected||D.mountedAt!==void 0&&w-D.mountedAt>3e4){r.mountedCardReclaimers.delete(R);try{D.reclaim()}catch{}}if(m)return}if(typeof l>"u"||!l.body){for(let w of Array.from(r.suppressedEls))u(w);x([]);return}for(let w of Array.from(r.observedProgressEls))(w.isConnected===!1||w.parentElement!==l.body&&w.parentNode!==l.body)&&(h(w),u(w));let c=Ne(),g=r.activeAiCount>0||c.length>0,b=new Set,E=l.body.children;if(E&&typeof E.length=="number")for(let w=0;w<E.length;w++){let R=E[w];!R||!me(R)||(b.add(R),f(R),g&&qe(R)?s(R):u(R))}for(let w of Array.from(r.suppressedEls))b.has(w)||u(w);x(c)}catch{}},r.teardown=()=>{m=!0;for(let c of Array.from(r.suppressedEls))u(c);if(r.bodyObs){try{r.bodyObs.disconnect()}catch{}r.bodyObs=null}for(let c of Array.from(r.observedProgressEls))h(c);for(let c of r.thinkingParentObsMap.values())try{c.disconnect()}catch{}r.thinkingParentObsMap.clear(),n&&n.__LV_AI_PROGRESS_SUPPRESSOR__===r&&delete n.__LV_AI_PROGRESS_SUPPRESSOR__,ee===r&&(ee=null)},n?n.__LV_AI_PROGRESS_SUPPRESSOR__=r:ee=r,r}function J(){te(!1)?.sync()}function oe(){if(typeof l>"u"||!l.body)return()=>{};let e=te(!0);if(!e)return()=>{};if(e.refCount+=1,!e.bodyObs&&typeof O=="function")try{e.bodyObs=new O(()=>{e.sync()}),e.bodyObs.observe(l.body,{childList:!0,subtree:!1})}catch{e.bodyObs=null}e.sync();let n=!1;return()=>{if(n)return;n=!0;let t=e;for(;t._supersededBy;)t=t._supersededBy;t.refCount=Math.max(0,t.refCount-1),t.refCount<=0&&t.activeAiCount<=0?t.teardown():t.sync()}}function he(){let e=oe(),n=te(!1);n&&(n.activeAiCount+=1,n.sync());let t=!1;return()=>{if(!t){if(t=!0,n){let i=n;for(;i._supersededBy;)i=i._supersededBy;i.activeAiCount=Math.max(0,i.activeAiCount-1)}e()}}}function xe(e={}){Y();let n=e.skipSuppressor?null:oe(),t=!1,i=()=>{if(!t){t=!0;try{n?.()}catch{}}},a=e.stages&&e.stages.length>0?e.stages.slice().sort((m,c)=>m.afterSec-c.afterSec):ue(e.scenario||"general"),d=0,r=null,s=!1,u=m=>{let c=a[0]||{afterSec:0,text:"正在思考…",icon:e.defaultIcon||"✨"};for(let g of a)if(m>=g.afterSec)c=g;else break;return{text:c.text,icon:c.icon||e.defaultIcon||"✨"}},f=u(0),h=()=>{s||(d+=1,f=u(d),e.onUpdate?.({elapsedSec:d,stageText:f.text,stageIcon:f.icon,busy:!0}),s||(r=L(h,1e3)))};return r=L(h,1e3),{getElapsedSec:()=>d,getStageText:()=>f.text,getStageIcon:()=>f.icon,getState:()=>({elapsedSec:d,stageText:f.text,stageIcon:f.icon,busy:!s}),stop:()=>{s=!0,r&&I(r),r=null,i()},dispose:()=>{s=!0,r&&I(r),r=null,i()},renderThinkingCardHtml:m=>{let c=m?.title?`<div class="lv-ai-thinking__title">${v(m.title)}</div>`:"",g=m?.cancelBtnId||"lv-ai-thinking-cancel-btn",b=m?.cancelLabel?`<button type="button" class="b3-button b3-button--cancel lv-ai-thinking__cancel" id="${g}">${v(m.cancelLabel)}</button>`:"";return[`<div class="lv-ai-thinking ${m?.extraClass||""}" role="status" aria-live="polite">`,c,'  <div class="lv-ai-thinking__glow">',`    <span class="lv-ai-thinking__icon">${f.icon}</span>`,"  </div>",`  <div class="lv-ai-thinking__stage">${v(f.text)}</div>`,`  <div class="lv-ai-thinking__timer">已思考 <b>${d}</b> 秒</div>`,'  <div class="lv-ai-thinking__progress"><div class="lv-ai-thinking__bar"></div></div>',b,"</div>"].join(`
`)}}}let Ue=0;function Be(){if(typeof $<"u")return new $;let e=new Set,n={aborted:!1,reason:void 0,addEventListener(t,i){typeof i=="function"&&e.add(i)},removeEventListener(t,i){e.delete(i)},dispatchEvent(){return!0},onabort:null,throwIfAborted(){if(n.aborted)throw n.reason??new Error("Aborted")}};return{signal:n,abort(t){if(!n.aborted&&(n.aborted=!0,n.reason=t,e.forEach(i=>{try{i()}catch{}}),typeof n.onabort=="function"))try{n.onabort()}catch{}}}}function ne(e){if(e)try{typeof e.remove=="function"?e.remove():e.parentNode&&typeof e.parentNode.removeChild=="function"&&e.parentNode.removeChild(e)}catch{}}function Q(e,n={}){Y();let t=Be(),i=!1,a=!1,d=null,r=null,s=null,u=null,f=null,h=null,x=null,m=null,c=null,g=()=>{if(n.signal)try{n.signal.removeEventListener("abort",E)}catch{}},b=xe({scenario:n.scenario,stages:n.stages,defaultIcon:n.defaultIcon,skipSuppressor:!0,onUpdate:_=>{a||i||(h&&(h.textContent=r??_.stageIcon),x&&(x.textContent=d??_.stageText),m&&(m.innerHTML=`已思考 <b>${_.elapsedSec}</b> 秒`))},onCancel:n.onCancel}),E=()=>{if(!(i||a)){i=!0,b.stop();try{t.abort(n.signal?.reason??new DOMException("Aborted","AbortError"))}catch{t.abort()}U()}},w=null,R=!1,D=()=>{a||i||R||w||n.signal?.aborted||!s||!ie(s)||(R=!0,w=he())},U=()=>{if(w){let _=w;w=null,_()}else J()};if(n.signal)if(n.signal.aborted){i=!0,b.stop();try{t.abort(n.signal.reason??new DOMException("Aborted","AbortError"))}catch{t.abort()}}else try{n.signal.addEventListener("abort",E,{once:!0})}catch{}let se=()=>{if(!(i||a)){i=!0,b.stop(),g();try{t.abort(new DOMException("User cancelled","AbortError"))}catch{t.abort()}try{n.onCancel?.()}catch{}U()}};if(!e||typeof l>"u"||typeof l.createElement!="function")return b.dispose(),{update(){},done(){a=!0,g(),b.dispose()},destroy(){a=!0,g(),b.dispose()},cancel:se,get signal(){return t.signal},get aborted(){return t.signal.aborted},get element(){return null},tracker:b};s=l.createElement("div"),s.className=["lv-ai-thinking",n.compact?"lv-ai-thinking--compact":"",n.extraClass||""].filter(Boolean).join(" "),s.setAttribute("role","status"),s.setAttribute("aria-live","polite"),n.title&&(u=l.createElement("div"),u.className="lv-ai-thinking__title",u.textContent=n.title,s.appendChild(u)),n.subtitle&&(f=l.createElement("div"),f.className="lv-ai-thinking__subtitle",f.textContent=n.subtitle,s.appendChild(f));let le=l.createElement("div");le.className="lv-ai-thinking__glow",h=l.createElement("span"),h.className="lv-ai-thinking__icon",h.textContent=b.getStageIcon(),le.appendChild(h),s.appendChild(le),x=l.createElement("div"),x.className="lv-ai-thinking__stage",x.textContent=b.getStageText(),s.appendChild(x),m=l.createElement("div"),m.className="lv-ai-thinking__timer",m.innerHTML=`已思考 <b>${b.getElapsedSec()}</b> 秒`,s.appendChild(m);let ce=l.createElement("div");ce.className="lv-ai-thinking__progress";let we=l.createElement("div");if(we.className="lv-ai-thinking__bar",ce.appendChild(we),s.appendChild(ce),n.cancelLabel!==!1&&(c=l.createElement("button"),c.type="button",c.id=`lv-ai-thinking-cancel-${++Ue}`,c.className="b3-button b3-button--cancel lv-ai-thinking__cancel",c.textContent=n.cancelLabel||"⏹ 取消生成",c.addEventListener("click",_=>{try{_.stopPropagation?.()}catch{}se()}),s.appendChild(c)),n.replaceContent!==!1)try{e.innerHTML=""}catch{}e.appendChild(s),D();let re=te(!1),Ee=()=>{s&&re?.mountedCardReclaimers&&re.mountedCardReclaimers.delete(s)},je=()=>{a||(a=!0,Ee(),g(),b.dispose(),ne(s),s=null,U())},Ve=_=>{a||(a=!0,Ee(),g(),b.dispose(),_?.keepDom||(ne(s),s=null),U())};return re?.mountedCardReclaimers&&s&&re.mountedCardReclaimers.set(s,{wasConnected:ie(s),mountedAt:y.now(),onConnect:D,reclaim:()=>{a||(a=!0,g(),b.dispose(),s=null,U())}}),J(),{update:_=>{if(!(a||!s)){if(_.title!==void 0){if(!u)if(u=l.createElement("div"),u.className="lv-ai-thinking__title",s.children[0])try{s.insertBefore?.(u,s.children[0])}catch{s.appendChild(u)}else s.appendChild(u);u.textContent=_.title}_.subtitle!==void 0&&(f||(f=l.createElement("div"),f.className="lv-ai-thinking__subtitle",s.appendChild(f)),f.textContent=_.subtitle),_.stageText!==void 0&&(d=_.stageText||null,x&&(x.textContent=d??b.getStageText())),_.stageIcon!==void 0&&(r=_.stageIcon||null,h&&(h.textContent=r??b.getStageIcon())),_.cancelLabel!==void 0&&c&&(c.textContent=_.cancelLabel)}},done:Ve,destroy:je,cancel:se,get signal(){return t.signal},get aborted(){return t.signal.aborted},get element(){return s},tracker:b}}function ke(e={}){Y();let n=e.id||"lv-ai-wait-overlay-mask";if(typeof l>"u"||!l.body||typeof l.createElement!="function")return{...Q(null,e),get mask(){return null}};try{let b=typeof l.getElementById=="function"?l.getElementById(n):null;ne(b),H.pop(n)}catch{}if(e.signal?.aborted)return{...Q(null,e),get mask(){return null}};let t=l.createElement("div");t.id=n,t.className="lv-ai-wait-mask",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label",e.title||"AI 正在处理");let i=l.createElement("div");i.className="lv-ai-wait-card";let a=l.createElement("div");a.className="lv-ai-wait-card__body",i.appendChild(a),t.appendChild(i);let d=!1,r=!1,s=null,u=e.signal,f=null,h=()=>{if(!r){r=!0;try{e.onCancel?.()}catch{}}},x=()=>{c(),f?.destroy(),h()},m=()=>{if(u){try{u.removeEventListener("abort",x)}catch{}u=void 0}},c=()=>{if(!d){if(d=!0,m(),s){try{s()}catch{}s=null}try{H.pop(n)}catch{}ne(t),J()}};l.body.appendChild(t);let g=Q(a,{scenario:e.scenario,stages:e.stages,defaultIcon:e.defaultIcon,title:e.title,subtitle:e.subtitle,cancelLabel:e.cancelLabel===!1?!1:e.cancelLabel||"⏹ 取消生成",extraClass:e.extraClass,signal:e.signal,onCancel:()=>{c(),h()},replaceContent:!0});if(f=g,e.showCloseButton!==!1){let b=l.createElement("button");b.type="button",b.className="lv-ai-wait-card__close",b.setAttribute("aria-label","取消并关闭"),b.setAttribute("title","取消 (Esc)"),b.textContent="✕",b.addEventListener("click",E=>{try{E.stopPropagation?.()}catch{}g.cancel(),c()}),i.appendChild(b)}e.closeOnMaskClick===!0&&q(t,()=>{g.cancel(),c()});try{s=H.push({id:n,type:"dialog",layer:"modal",dismiss:()=>e.closeOnEsc===!1?"keep":(g.cancel(),c(),!0)})}catch{}if(J(),u)if(u.aborted)x();else try{u.addEventListener("abort",x,{once:!0})}catch{}return g.aborted&&(c(),g.destroy()),{update:g.update,done:b=>{g.done(b),c()},destroy:()=>{g.destroy(),c()},cancel:()=>{g.cancel(),c()},get signal(){return g.signal},get aborted(){return g.aborted},get element(){return g.element},get mask(){return d?null:t},tracker:g.tracker}}async function Fe(e,n){let t=e?.container?Q(e.container,e):ke(e);try{return await n(t.signal,t)}finally{t.done()}}return{version:S,lvEditorChatFallback:ge,executeAiChatRequest:fe,queueAiChatRequest:Pe,persistSecretToSiyuanSlot:M,getLvAiPresetStages:ue,lvAiJudge:He,buildAiWaterfallFlowchartHtml:Ie,buildAiTierCardsHtml:De,attachAiHubEventListeners:ze,updateTierStatusBadge:Z,openTier4OutboundConfirmModal:be,installLvAiProgressSuppressor:oe,syncLvAiProgressSuppression:J,beginLvAiWaitSession:he,createLvAiProgressTracker:xe,mountLvAiThinkingCard:Q,openLvAiWaitOverlay:ke,withLvAiWait:Fe}}var Ce={protocol:210,init:Te};try{if(typeof window<"u"){let o=window;o.__LV_KIT_CHUNKS__||(o.__LV_KIT_CHUNKS__={}),o.__LV_KIT_CHUNKS__["lv-kit-ai-hub"]=Ce}}catch{}var st=Ce;return Xe(lt);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-ai-hub"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
