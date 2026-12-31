/* lv-kit-ai-hub v210 */
;(function(){
var lvKitChunkExport=(()=>{var we=Object.defineProperty;var Et=Object.getOwnPropertyDescriptor;var At=Object.getOwnPropertyNames;var Ct=Object.prototype.hasOwnProperty;var Rt=(r,s)=>{for(var l in s)we(r,l,{get:s[l],enumerable:!0})},Mt=(r,s,l,b)=>{if(s&&typeof s=="object"||typeof s=="function")for(let h of At(s))!Ct.call(r,h)&&h!==l&&we(r,h,{get:()=>s[h],enumerable:!(b=Et(s,h))||b.enumerable});return r};var Ot=r=>Mt(we({},"__esModule",{value:!0}),r);var en={};Rt(en,{createAiHubChunk:()=>st,default:()=>Zt});var Ze="xiaolv.runtime.v2";function Pt(r){return r.sharedSlots instanceof Map||(r.sharedSlots=new Map),typeof r.sharedSlotLegacyMirrorWrites!="number"&&(r.sharedSlotLegacyMirrorWrites=0),typeof r.sharedSlotLegacyMirrorSkips!="number"&&(r.sharedSlotLegacyMirrorSkips=0),typeof r.sharedSlotLegacyFallbackReads!="number"&&(r.sharedSlotLegacyFallbackReads=0),typeof r.sharedSlotConflictRejections!="number"&&(r.sharedSlotConflictRejections=0),r}function de(r){try{let s=r[Symbol.for(Ze)];if(s&&s.protocol===200&&s.abiMajor===2)return Pt(s)}catch{}}function _e(r){return It(r)}function It(r){let s=de(r);if(s)return s;let l=Symbol.for(Ze),b={protocol:200,abiMajor:2,coreSemver:null,epoch:0,seq:0,hostMounted:!1,hostUnmountHook:null,leases:new Map,providers:new Map,sharedSlots:new Map,sharedSlotLegacyMirrorWrites:0,sharedSlotLegacyMirrorSkips:0,sharedSlotLegacyFallbackReads:0,sharedSlotConflictRejections:0,lateWriteRejectedCount:0,retireCount:0,lightShellFallbackCount:0,activeCore:null};return r[l]=b,b}var et=1,Ht=["runtime","plugin","ecosystem"];var $t=/^__LV_[A-Z0-9_]+__$/,Dt=/^[a-z0-9][a-z0-9_-]*$/,D=Object.freeze({noticeHub:"runtime.notice.hub",ticker:"runtime.ticker",surfaceStack:"runtime.surface.stack",aiHub:"runtime.ai.hub",aiGate:"runtime.ai.gate",aiRouter:"runtime.ai.router",aiGateway:"runtime.ai.gateway",aiConfigRevision:"runtime.ai.config-revision",blockAssistantHub:"runtime.block-assistant.hub",launchpad:"runtime.launchpad",launchpadRegistry:"runtime.launchpad.registry",launchpadLeaderEpoch:"runtime.launchpad.leader-epoch",launchpadLeaderProxy:"runtime.launchpad.leader-proxy",activityStream:"runtime.activity.stream",omnisearch:"runtime.omnisearch",automation:"runtime.automation",snapshotVault:"runtime.vault.snapshot",kitVersion:"runtime.kit.version",kitAssetOwnerPlugin:"runtime.kit.asset-owner-plugin",kitAiHubSource:"runtime.kit.ai-hub-source",backupHub:"runtime.backup.hub",uiPrefsCache:"runtime.ui.prefs.cache",themeSingleton:"runtime.theme.singleton",bridgeDiagnostics:"runtime.bridge.diagnostics",bridgeInFlight:"runtime.bridge.inflight",bridgeActiveFrames:"runtime.bridge.active-frames",secretHostDiagnostics:"runtime.secret-host.diagnostics",secretHostWriteQueue:"runtime.secret-host.write-queue",aiRouterProtocolConflict:"runtime.ai.router-protocol-conflict",aiPublicFreeExpectedOrigin:"runtime.ai.public-free-expected-origin",safeMode:"runtime.safe-mode",safeModeRecovery:"runtime.safe-mode.recovery",focusTrapStack:"runtime.ui.focus-trap-stack",portalClosers:"runtime.ui.portal-closers",ecosystemToggles:"runtime.config.ecosystem-toggles",muteSyncBag:"runtime.ui.mute-sync-bag",topbarConvergenceTimer:"runtime.launchpad.topbar-convergence-timer",desktopThemeObserver:"runtime.launchpad.desktop-theme-observer",desktopToolbarObserver:"runtime.launchpad.desktop-toolbar-observer",mobileTopbarObserver:"runtime.launchpad.mobile-topbar-observer",mobileEntryHealTimer:"runtime.launchpad.mobile-entry-heal-timer",desktopEntryCreating:"runtime.launchpad.desktop-entry-creating",baCustomHotkeyWired:"runtime.ba.custom-hotkey-wired",bedlineTicker:"runtime.launchpad.bedline-ticker",bedlineTickerOff:"runtime.launchpad.bedline-ticker-off",activityTickerOff:"runtime.launchpad.activity-ticker-off",launchpadOnboardingDone:"runtime.launchpad.onboarding-done",mobileTopbarUnfit:"runtime.launchpad.mobile-topbar-unfit",muteUntilCache:"runtime.notice.mute-until-cache",snoozeUntilCache:"runtime.notice.snooze-until-cache",doctorChecks:"runtime.doctor.checks",doctorBudgets:"runtime.doctor.budgets",aiProgressSuppressor:"runtime.ai.progress-suppressor",compassDesktopOwners:"runtime.launchpad.desktop-owners",baNativeActive:"runtime.ba.native-active",baNativeHosts:"runtime.ba.native-hosts",kitChunkStyles:"runtime.kit.chunk-styles",firstRunState:"runtime.notice.first-run-state",firstRunStateNode:"runtime.notice.first-run-state-node",compassDockState:"runtime.compass.dock-state",compassDockNodeBag:"runtime.compass.dock-node-bag",docLocks:"runtime.daily.doc-locks",activeLockTokens:"runtime.daily.active-lock-tokens",launchpadCmdRegistered:"runtime.launchpad.cmd-registered",launchpadCmdOwner:"runtime.launchpad.cmd-owner",launchpadCmdCandidates:"runtime.launchpad.cmd-candidates",searchProviders:"runtime.omnisearch.providers",automationRules:"runtime.automation.rules",mobileEntryOwners:"runtime.launchpad.mobile-entry-owners",mobileEntryReconcilers:"runtime.launchpad.mobile-entry-reconcilers",desktopEntryOwners:"runtime.launchpad.desktop-entry-owners",customConfigSections:"runtime.launchpad.custom-config-sections"});function Nt(){return Date.now()}function tt(r){if(typeof r!="string")return null;let s=r.trim();return s||null}function Ft(r){return r===void 0?1:typeof r!="number"||!Number.isInteger(r)||r<1?null:r}function zt(r){if(typeof r!="string"||!r||r.length>160||r.startsWith("__LV_")||r.includes("__"))return!1;let s=r.split(".");return s.length<2||!Ht.includes(s[0])||s[0]==="plugin"&&s.length<3?!1:s.every(l=>Dt.test(l))}function ue(r){if(!zt(r))throw new Error(`[lv-shared-slots] invalid shared slot name ${JSON.stringify(r)} (expected runtime.* / ecosystem.* / plugin.<pluginId>.* with lowercase segments)`);return r}function Ut(r){return typeof r=="string"&&$t.test(r)}function Le(r){if(!Ut(r))throw new Error(`[lv-shared-slots] invalid legacy global key ${JSON.stringify(r)} (expected __LV_*__)`);return r}function pe(r){return r.sharedSlots instanceof Map||(r.sharedSlots=new Map),r.sharedSlots}function Te(r){return r.activeCore?"shared":"light-shell"}function Wt(r,s){let l={name:r.name,value:r.value,version:r.version,protocol:r.protocol,ownerId:r.ownerId,owners:[...new Set(r.owners.values())],createdAt:r.createdAt,updatedAt:r.updatedAt,revision:r.revision,mode:Te(s)};return r.legacyKey&&(l.legacyKey=r.legacyKey),l}function ne(r,s){let l=ue(s),b=de(r);if(!b)return;let h=pe(b).get(l);return h?h.value:void 0}function J(r,s,l,b={}){let h=ue(s);b.legacyKey!==void 0&&Le(b.legacyKey);let k=Ft(b.version);if(k===null)throw new RangeError("[lv-shared-slots] version must be a positive integer");let w=_e(r),H=pe(w),M=H.get(h),F=tt(b.ownerId)??M?.ownerId??null,O=b.conflictPolicy??"reject",R=q=>(w.sharedSlotConflictRejections+=1,{ok:!1,reason:q,mirrored:!1});if(M){if(b.expectedVersion!==void 0&&M.version!==b.expectedVersion||k<M.version)return R("stale_version");if(M.ownerId&&F&&M.ownerId!==F&&(O==="reject"||O==="highest-version"&&k<=M.version))return R("owner_conflict")}let A=Nt(),L=M||{name:h,value:void 0,version:k,protocol:et,ownerId:F,owners:new Map,createdAt:A,updatedAt:A,revision:0,mode:Te(w)};L.value=l,L.version=k,L.protocol=et,L.ownerId=F,L.updatedAt=A,L.revision+=1,L.mode=Te(w);let y=b.legacyKey??L.legacyKey;y&&(L.legacyKey=y),H.set(h,L);let C=!1,E;if(y)if(b.mirror===!1)w.sharedSlotLegacyMirrorSkips+=1,E="mirror_disabled";else try{r[y]=l,C=!0,w.sharedSlotLegacyMirrorWrites+=1}catch{w.sharedSlotLegacyMirrorSkips+=1,E="frozen_host"}let $={ok:!0,reason:"ok",slot:Wt(L,w),mirrored:C};return E&&($.mirrorSkippedReason=E),$}function j(r,s,l){let b=ue(s);if(Le(l),!r)return;let h=_e(r),k=pe(h).get(b);if(k&&k.value!==void 0)return k.value;h.sharedSlotLegacyFallbackReads+=1;try{return r[l]}catch{return}}function Ee(r,s,l={}){let b=ue(s);l.legacyKey!==void 0&&Le(l.legacyKey);let h=de(r);if(!h)return{ok:!0,deleted:!1,reason:"not_found",remainingOwners:0,legacyDeleted:!1};let k=pe(h),w=k.get(b);if(!w)return{ok:!0,deleted:!1,reason:"not_found",remainingOwners:0,legacyDeleted:!1};let H=w.owners.size;if(!l.force&&H>0){let O=tt(l.ownerId),R=O!==null&&[...w.owners.values()].includes(O);return{ok:!1,deleted:!1,reason:O!==null&&!R?"not_owner":"owners_remaining",remainingOwners:H,legacyDeleted:!1}}k.delete(b);let M=!1,F=l.legacyKey??w.legacyKey;if(F&&l.mirrorDelete===!0)try{let O=r;O[F]===w.value&&(delete O[F],M=!0)}catch{}return{ok:!0,deleted:!0,reason:"deleted",remainingOwners:H,legacyDeleted:M}}var Vt='button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';function jt(r){if(!r||typeof r.hasAttribute!="function"||r.hasAttribute("disabled")||r.disabled===!0||String(r.tagName||"").toUpperCase()==="INPUT"&&typeof r.getAttribute=="function"&&String(r.getAttribute("type")||"").toLowerCase()==="hidden")return!1;let l=typeof r.getAttribute=="function"?r.getAttribute("tabindex"):null;if(l!==null&&Number(l)<0)return!1;let b=typeof window<"u"?window:null,h=b&&typeof b.getComputedStyle=="function"?b.getComputedStyle.bind(b):null;if(h)try{let k=h(r);if(k&&(k.visibility==="hidden"||k.visibility==="collapse"))return!1}catch{}else if(r.style&&(r.style.visibility==="hidden"||r.style.visibility==="collapse"))return!1;for(let k=r;k;k=k.parentElement){if(k.hidden===!0||typeof k.hasAttribute=="function"&&(k.hasAttribute("hidden")||k.hasAttribute("inert"))||typeof k.getAttribute=="function"&&k.getAttribute("aria-hidden")==="true"||k.style&&k.style.display==="none")return!1;if(h)try{let w=h(k);if(w&&w.display==="none")return!1}catch{}}return!0}var nt="__LV_FOCUS_TRAP_STACK__",qt=[];function rt(){if(typeof window<"u"||typeof globalThis<"u"){let r=typeof window<"u"?window:globalThis,s=j(r,D.focusTrapStack,nt),l=Array.isArray(s)?s:[];return ne(r,D.focusTrapStack)===void 0&&J(r,D.focusTrapStack,l,{ownerId:"lv-focus-trap",version:1,legacyKey:nt,mirror:!0}),l}return qt}function it(r){return!r||typeof r.querySelectorAll!="function"?[]:Array.from(r.querySelectorAll(Vt)).filter(jt)}var Bt='.b3-menu, #commonMenu, .protyle-hint, [role="menu"]';function Kt(r){if(!r||typeof r.closest!="function")return!1;try{return!!r.closest(Bt)}catch{return!1}}function fe(r,s){if(!r||!s||typeof r!="object"||typeof s!="object")return!1;let l=r;if(typeof l.contains!="function")return!1;try{if(typeof Node=="function"){let b=r instanceof Node,h=s instanceof Node;if(b&&!h||!h&&typeof s.nodeType!="number")return!1}else if(typeof s.nodeType!="number")return!1;return!!l.contains(s)}catch{return!1}}function Gt(r,s,l){if(!s||typeof s.querySelectorAll!="function")return!0;let b;try{b=Array.from(s.querySelectorAll(".b3-dialog__container")).filter(w=>!(!w||w.isConnected===!1||w.classList?.contains?.("fn__none")||w.style?.display==="none"))}catch{return!0}if(b.length===0)return!0;let h=b[b.length-1],k=typeof r.closest=="function"?r.closest(".b3-dialog__container"):null;return k?h===k||fe(h,r)||fe(r,h):!(l&&fe(h,l))}function at(r){let s=r;return s.keyCode===229||!!s.isComposing}function Jt(r,s={}){let{initialFocus:l=null,restoreFocus:b=!0,capture:h,fallbackToContainer:k=!1}=s,w=!1,H=!1,M=null,F=null,O=A=>{if(!w||H||at(A)||A.key!=="Tab")return;let L=r.ownerDocument||(typeof document<"u"?document:null),y=L?L.activeElement:null;if(Kt(y)||!Gt(r,L,y))return;let C=it(r);if(C.length===0){k&&typeof r.focus=="function"&&(r.focus(),A.preventDefault());return}let E=C[0],$=C[C.length-1];if(!y||!fe(r,y)){A.preventDefault(),E&&typeof E.focus=="function"&&E.focus();return}A.shiftKey?y===E&&(A.preventDefault(),$&&typeof $.focus=="function"&&$.focus()):y===$&&(A.preventDefault(),E&&typeof E.focus=="function"&&E.focus())},R={get isActive(){return w},get container(){return r},activate(){if(w)return;let A=r.ownerDocument||(typeof document<"u"?document:null);A&&A.activeElement&&(M=A.activeElement);let L=rt(),y=L[L.length-1];if(y&&y!==R&&y.pause(),L.push(R),w=!0,H=!1,r&&typeof r.addEventListener=="function"&&(typeof h=="boolean"?r.addEventListener("keydown",O,h):r.addEventListener("keydown",O)),typeof MutationObserver<"u"&&r.parentNode){let E=new MutationObserver(()=>{r.isConnected||R.release()});try{E.observe(r.parentNode,{childList:!0,subtree:!1}),F=()=>E.disconnect()}catch{}}let C=null;typeof l=="string"&&typeof r.querySelector=="function"?C=r.querySelector(l):l&&typeof l.focus=="function"?C=l:C=it(r)[0]||(k?r:null),C&&typeof C.focus=="function"&&setTimeout(()=>{w&&!H&&C&&typeof C.focus=="function"&&C.focus()},16)},release(){if(!w)return;w=!1,H=!1,F&&(F(),F=null),r&&typeof r.removeEventListener=="function"&&(typeof h=="boolean"?r.removeEventListener("keydown",O,h):r.removeEventListener("keydown",O));let A=rt(),L=A.indexOf(R);L!==-1&&A.splice(L,1);let y=A[A.length-1];if(y&&y.unpause(),b&&M&&typeof M.focus=="function")try{M.focus()}catch{}M=null},pause(){H=!0},unpause(){H=!1}};return R}var Qt=new Map;function Yt(){if(typeof window<"u"){let r=window,s="__LV_PORTAL_CLOSERS__",l=j(r,D.portalClosers,s),b=l&&typeof l.get=="function"&&typeof l.set=="function"?l:new Map;return ne(r,D.portalClosers)===void 0&&J(r,D.portalClosers,b,{ownerId:"lv-focus-trap",version:1,legacyKey:s,mirror:!0}),b}return Qt}function Ae(r){let{id:s,element:l,mountParent:b,surfaceStack:h,surfaceId:k,surfaceType:w="dialog",surfaceLayer:H="modal",priority:M,initialFocus:F=null,restoreFocus:O=!0,fallbackToContainer:R=!0,closeOnEscape:A=!0,onDismiss:L}=r,y=Yt(),C=y.get(s);if(C){try{C()}catch{}y.delete(s)}if(typeof document<"u"&&typeof document.getElementById=="function"){let P=document.getElementById(s);if(P&&P!==l)try{typeof P.__lvPortalClose=="function"?P.__lvPortalClose():P.remove()}catch{}}l.id||(l.id=s),typeof l.getAttribute=="function"&&typeof l.setAttribute=="function"&&(l.getAttribute("role")||l.setAttribute("role","dialog"),l.getAttribute("aria-modal")||l.setAttribute("aria-modal","true"));let E=b||(typeof document<"u"?document.body:null);E&&l.parentNode!==E&&typeof E.appendChild=="function"&&E.appendChild(l);let $=Jt(l,{initialFocus:F,restoreFocus:O,fallbackToContainer:R}),q=k||s,W=!1,Q=null,Y=P=>{if(!(W||!A)&&!at(P)&&!(P.key!=="Escape"||P.defaultPrevented)){if(h&&typeof h.top=="function"){let K=h.top();if(K&&K.id!==q)return}if(L){let K=L();if(K===!1||K==="keep"){P.preventDefault(),P.stopPropagation();return}}P.preventDefault(),P.stopPropagation(),B()}},B=()=>{if(!W){if(W=!0,y.get(s)===B&&y.delete(s),typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("keydown",Y,!0)}catch{}if(Q){try{Q()}catch{}Q=null}else if(h&&typeof h.pop=="function")try{h.pop(q)}catch{}try{$.release()}catch{}try{l.remove()}catch{}}};if(l.__lvPortalClose=B,y.set(s,B),h&&typeof h.push=="function")try{Q=h.push({id:q,type:w,layer:H,priority:M,dismiss:()=>{if(!A)return!1;if(L){let P=L();if(P===!1||P==="keep")return P}return B(),!0}})}catch{}else A&&typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("keydown",Y,!0);return $.activate(),{close:B,get isClosed(){return W}}}var Xt=`/* ===== 全生态通用苏格拉底式 AI 思考感知卡片 (LvAiProgress) ===== */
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
}`,ot=/^(Requesting(?:\.{0,3}|…)|请求中(?:\.{0,3}|…)|AI\s*Requesting(?:\.{0,3}|…))$/i;function st(r){let s=r.window,l=r.document,b=r.localStorage,h=r.Date||globalThis.Date,k=r.fetch,w=r.setTimeout,H=r.clearTimeout,M=r.setInterval,F=r.clearInterval,O=r.AbortController,R=r.MutationObserver,A=r.CustomEvent,L=r.PROTOCOL_VERSION??210,y=r.escapeHtml,C=r.lvSurfaceStack,E=r.lvNotify,$=r.formatSyTimestamp,q=r.lvKernelPost,W=r.resolveLvAiDestinationLabel,Q=r.bumpLvAiConfigEpoch||(()=>0),Y="lv_ai_secret_tier2_apikey",B=Promise.resolve(),P=null;function K(e){let t=String(e??"").trim(),a=(typeof globalThis<"u"&&globalThis.window||(typeof globalThis<"u"?globalThis:null))?.__LV_SECRET_HOST_SERVICE__;if(!a||typeof a.installSession!="function")return Promise.resolve({ok:!1,reason:"secret_host_unavailable"});let o=P;return(!o||o.owner!=="lv-kit-ai-hub"||typeof o.saveSlots!="function")&&(o=a.installSession("lv-kit-ai-hub",[Y]),P=o),o.saveSlots({[Y]:t},{source:"lv-kit-ai-hub",reason:"ai-hub-persist",timeoutMs:1e4}).then(d=>(d&&d.ok===!0&&Q("secret_updated",{slot:Y}),{ok:!!d&&d.ok===!0,reason:d?.reason,readOnlyFallback:d?.readOnlyFallback,verified:d?.verified})).catch(d=>({ok:!1,reason:d?.message||"setSecrets_failed"}))}let Ce=(e,t)=>{let n=!1;e.addEventListener("pointerdown",a=>{n=a.target!==e}),e.addEventListener("pointercancel",()=>{n=!1}),e.addEventListener("pointerup",()=>{w(()=>{n=!1},0)}),e.addEventListener("click",a=>{let o=n;n=!1,!o&&a.target===e&&t()})};function Re(e){switch(e){case"socratic":return[{afterSec:0,text:"🔍 正在深入解析本题考点与题干脉络…",icon:"🔍"},{afterSec:3,text:"💡 正在审视思维推导路径，构思启发引导切入点…",icon:"💡"},{afterSec:8,text:"✍️ 正在组织单步启发式提问（引导自主推导，绝不剧透）…",icon:"✍️"},{afterSec:16,text:"✨ 正在润色语言与排版格式，马上就来…",icon:"✨"}];case"question-gen":return[{afterSec:0,text:"📖 正在阅读与理解笔记核心内容…",icon:"📖"},{afterSec:4,text:"🧩 正在提炼关键知识点与高频易错点…",icon:"🧩"},{afterSec:10,text:"📝 正在生成结构化题目与详细解析…",icon:"📝"},{afterSec:20,text:"✨ 正在校验格式完整性与严谨度…",icon:"✨"}];case"extract-contacts":return[{afterSec:0,text:"🔎 正在检索关系网络与近期互动上下文…",icon:"🔎"},{afterSec:4,text:"🤝 正在识别人脉实体、往来细节与待跟进事项…",icon:"🤝"},{afterSec:10,text:"📋 正在结构化整理人脉档案与提醒草稿…",icon:"📋"}];case"transform":return[{afterSec:0,text:"🧠 正在理解当前段落语义与风格要求…",icon:"🧠"},{afterSec:4,text:"✍️ 正在精修措辞并重构逻辑层次…",icon:"✍️"},{afterSec:12,text:"✨ 正在进行最终润色与 Markdown 校验…",icon:"✨"}];case"doc-judge":return[{afterSec:0,text:"📑 正在提取对比两篇文档的骨架与差异特征…",icon:"📑"},{afterSec:4,text:"⚖️ 正在深度比对语义重叠度与增量内容…",icon:"⚖️"},{afterSec:10,text:"🎯 正在生成稳健合并与去重处置建议…",icon:"🎯"}];default:return[{afterSec:0,text:"🧠 正在连接 AI 引擎并读取上下文…",icon:"🧠"},{afterSec:4,text:"💡 正在深度分析与推理中…",icon:"💡"},{afterSec:12,text:"✍️ 正在组织高质量回复内容…",icon:"✍️"},{afterSec:22,text:"⏳ 任务内容较丰富，仍在全力生成，可随时点击取消…",icon:"⏳"}]}}let ct=2,re=0,X=[];function Me(){if(re>=ct||X.length===0)return;X.sort((t,n)=>t.priority==="high"?-1:n.priority==="high"?1:0);let e=X.shift();e&&(re++,e.execute().finally(()=>{re=Math.max(0,re-1),Me()}))}function dt(e){return e.signal?.aborted?Promise.reject(new DOMException("The operation was aborted","AbortError")):new Promise((t,n)=>{let a=!1,o=()=>{e.signal?.removeEventListener("abort",d)},d=()=>{if(a)return;a=!0;let c=X.findIndex(f=>f.task===i);c>=0&&X.splice(c,1),n(new DOMException("The operation was aborted","AbortError"))};e.signal&&e.signal.addEventListener("abort",d,{once:!0});let i=async()=>{if(a||e.signal?.aborted){a||(a=!0,o(),n(new DOMException("The operation was aborted","AbortError")));return}let c=null;try{let f=e.signal?new Promise((S,v)=>{if(e.signal.aborted){v(new DOMException("The operation was aborted","AbortError"));return}c=()=>v(new DOMException("The operation was aborted","AbortError")),e.signal.addEventListener("abort",c,{once:!0})}):null,u=Oe(e),x=f?await Promise.race([u,f]):await u;a||(a=!0,o(),t(x))}catch(f){a||(a=!0,o(),n(f))}finally{e.signal&&c&&e.signal.removeEventListener("abort",c)}};X.push({execute:i,task:i,priority:e.priority??"high"}),Me()})}async function Oe(e){let t=(o,d)=>d?.aborted?Promise.reject(new DOMException("The operation was aborted","AbortError")):o<=0?Promise.resolve():new Promise((i,c)=>{let f=()=>{H(u),c(new DOMException("The operation was aborted","AbortError"))},u=w(()=>{d?.removeEventListener("abort",f),i()},o);d?.addEventListener("abort",f,{once:!0})}),n=0,a=e.maxRetries??0;for(;;)try{let o=await k(e.targetUrl,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.apiKey}`},body:JSON.stringify({model:e.model,messages:e.messages,temperature:e.temperature,max_tokens:e.maxTokens}),signal:e.signal});if(o.status===429&&n<(e.maxRetries??2)){n++,await t(Math.pow(2,n)*1e3,e.signal);continue}if(!o.ok){let i=await o.text().catch(()=>"");throw new Error(`[LvAiGateway] HTTP ${o.status}: ${i}`)}let d=await o.json();return{content:d.choices?.[0]?.message?.content??"",model:d.model||e.model,totalTokens:d.usage?.total_tokens}}catch(o){if(o instanceof Error&&(o.name.includes("Abort")||e.signal?.aborted))throw o;if(n<a&&o instanceof Error){n++,await t(Math.pow(2,n)*1e3,e.signal);continue}throw o}}let ie=()=>{r.ensureStyles?.(),r.injectChunkStyles?.("lv-kit-ai-hub",Xt)};ie();async function Pe(e,t,n=!1){if(t?.aborted)return"";if(!n)try{let a=typeof s<"u"?s.__LV_AI_HUB__:null;if(a&&typeof a.runTask=="function"){let o=await a.runTask({requestId:`nk-${h.now()}`,generationNonce:1,sourcePlugin:"lv-notice-kit",capability:"L3",taskType:"summary",promptId:"notice-advisor",promptVersion:1,context:{focusBlockContent:e},piiPolicy:"standard",allowFreePool:!1,signal:t||new O().signal}),d=Array.isArray(o?.blocks)?o.blocks.find(i=>i.type==="markdown"):null;if(d?.text)return String(d.text).trim()}}catch{}if(t?.aborted||typeof k!="function")return"";try{let a=await k("/api/ai/editor/chat",{method:"POST",headers:{"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify({taskID:`lv-nk-${h.now()}`,ids:[],history:[],input:e,action:"chat"}),signal:t});if(t?.aborted)return"";if(a.status===404||a.status===405){let i=await q("/api/ai/chat",{prompt:e});return i.code===0&&typeof i.data=="string"?i.data.trim():i.code===0&&i.data?.content?String(i.data.content).trim():""}if(!a.ok)return"";if((a.headers?.get?.("Content-Type")||"").includes("text/event-stream")&&a.body&&typeof a.body.getReader=="function"){let i=a.body.getReader(),c=new TextDecoder("utf-8"),f="",u="",x="",S=v=>{let p=v.trim();if(!p){u="";return}if(p.startsWith("event:"))u=p.slice(6).trim();else if(p.startsWith("data:"))try{let m=JSON.parse(p.slice(5).trim());(!u||u==="content")&&m?.token&&(x+=String(m.token))}catch{}};for(;;){let{done:v,value:p}=await i.read();if(v)break;f+=c.decode(p,{stream:!0});let m=f.split(/\r?\n/);f=m.pop()||"";for(let g of m)S(g)}return f.trim()&&S(f),x.trim()}let d=typeof a.text=="function"?await a.text():"";if(!d)return"";try{let i=JSON.parse(d);if(i?.code===0&&typeof i.data=="string")return i.data.trim();if(i?.code===0&&i.data?.content)return String(i.data.content).trim()}catch{}return d.trim()}catch{return""}}function Ie(e,t){let n=String(e??""),a=String(t??"").trim();return a&&n===a?"":a&&n.endsWith(`/${a}`)?n.slice(0,n.length-a.length-1):n.split("/").slice(0,-1).join("/")}let ut={heuristicJudge(e,t){let n=Ie(e.hpath,e.title),a=Ie(t.hpath,t.title),o=n===a&&e.box===t.box;if(e.length===0&&t.length>0)return{channel:"heuristic",similarityPercent:0,category:"shell-and-content",categoryLabel:"⚪ 空壳与实质内容",categoryBadgeColor:"var(--b3-theme-warning,#d97706)",keyDifferences:[`文档 A（${e.hpath}）为 0 字空占位文档`,`文档 B（${t.hpath}）包含 ${t.length} 字实体正文`],recommendation:"检测到文档 A 为误建的空壳占位文档，文档 B 含有完整正文。建议点击【采纳建议：清理空壳】。",suggestedAction:"keep-second",rawMarkdown:`### 1. 关系定性与相似度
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
- 建议保留文档 A 并清理文档 B。`};if(!o){let d=Math.abs(e.length-t.length),i=Math.max(e.length,t.length,1),c=d/i,f=a.split("/").filter(Boolean),u=f[f.length-1],x=u?u.replace(/^\d+[-_.]\s*/,""):"副本",S=`${t.title} (${x})`;return{channel:"heuristic",similarityPercent:Math.max(5,Math.round((1-c)*45)),category:"independent-topic",categoryLabel:"🟢 独立主题文档 (偶然同名)",categoryBadgeColor:"var(--b3-theme-success,#059669)",keyDifferences:[`文档 A 位于分类路径「${n||"/"}」，字数 ${e.length}`,`文档 B 位于分类路径「${a||"/"}」，字数 ${t.length}`],recommendation:"两篇文档位于完全不同的分类路径下，属于独立业务主题。强烈建议【保留两者】；若担心混淆，可点击【采纳建议：区分改名】。",suggestedAction:"keep-both",suggestedRenameTitle:S,rawMarkdown:`### 1. 关系定性与相似度
- 定性：独立主题文档
- 相似度评估：低于 30%

### 2. 核心信息差异
- 位于不同知识库分支，业务范畴互不重叠。

### 3. 专家处置建议
- 建议：保留两者（请勿合并或删除），或点击区分改名。`}}return{channel:"heuristic",similarityPercent:85,category:"version-fork",categoryLabel:"⚠️ 疑似同目录分叉副本",categoryBadgeColor:"var(--b3-theme-error,#ef4444)",keyDifferences:[`两篇文档处于完全相同的父目录「${n||"/"}」`,`文档 A 更新于 ${$(e.updated)} (${e.length} 字)`,`文档 B 更新于 ${$(t.updated)} (${t.length} 字)`],recommendation:"两篇文档位于同一目录下，疑似多设备同步分叉或重复创建。建议点击【采纳建议：智能合并增量】，自动将副本新增段落追加至真身并归档副本。",suggestedAction:"merge-incremental",rawMarkdown:`### 1. 关系定性与相似度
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
- 更新时间：${$(e.updated)}
- 字数：${e.length} 字
- 正文摘录：
${e.snippet||"(无正文/空文档)"}

【文档 B】
- 标题：《${t.title}》
- 笔记本：${t.boxName||t.box}
- 存储路径：${t.hpath}
- 更新时间：${$(t.updated)}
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
`,o="",d="siyuan-ai",i=0,c,f=typeof s<"u"&&s.getSharedAiRouter?s.getSharedAiRouter():null;if(f){let u=await f.chat({messages:[{role:"user",content:a}],taskType:"chat",signal:n?.signal});if(n?.signal?.aborted)throw new Error("AI request aborted");u.ok&&u.content&&(o=u.content.trim(),d=u.provider,i=u.latencyMs,u.fallbackHistory&&u.fallbackHistory.length>0&&(c=u.fallbackHistory.map(x=>`${x.provider}: ${x.error}`).join(" ➔ ")))}else o=await Pe(a,n?.signal);if(n?.signal?.aborted)throw new Error("AI request aborted");if(o&&o.length>20){let u="independent-topic",x="🟢 独立主题文档 (保留两者)",S="var(--b3-theme-success,#059669)",v="keep-both";/空壳|占位/i.test(o)?(u="shell-and-content",x="⚪ 空壳与实质内容",S="var(--b3-theme-warning,#d97706)",v=e.length===0?"keep-second":"keep-first"):/纯冗余|完全重复|多端重复/i.test(o)?(u="identical-duplicate",x="🔴 纯冗余副本",S="var(--b3-theme-error,#ef4444)",v="manual-review"):/分叉|版本/i.test(o)&&(u="version-fork",x="⚠️ 版本演进分叉",S="var(--b3-theme-warning,#d97706)",v="merge-incremental");let p=30,m=o.match(/(\d{1,3})%/);m&&m[1]&&(p=Number(m[1]));let g,T=o.match(/推荐新标题[：:]\s*([^\r\n]+)/);return T&&T[1]&&!/无|不改|原名/i.test(T[1])&&(g=T[1].replace(/[《》]/g,"").trim()),{channel:d,latencyMs:i,fallbackTrace:c,similarityPercent:p,category:u,categoryLabel:x,categoryBadgeColor:S,keyDifferences:[],recommendation:"AI 智能参谋已生成专业研判建议。请查看下方详情并选择一键采纳或手动处置。",suggestedAction:v,suggestedRenameTitle:g,rawMarkdown:o}}}catch(a){if(n?.signal?.aborted)throw a}if(n?.signal?.aborted)throw new Error("AI request aborted");return this.heuristicJudge(e,t)},judgeConflictPair(e){let t=e.title.replace(/\s*[\(_（](?:冲突|conflict)[^\)）]*[\)）]/gi,"").replace(/_conflict_\w+/gi,"").trim(),n=e.baseDocId?{id:e.baseDocId,title:e.baseDocTitle||t,length:e.baseDocLength||0,updated:e.baseDocUpdated||""}:null,a=`${t} (离线分叉-${(e.updated||"").slice(0,8)||"副本"})`;if(!n)return{recommendation:"全库未检索到对应的原件文档，可能原件已被重命名或移除。建议先点击【打开对比】查阅内容，或重命名为独立文档保留。",suggestedAction:"rename-conflict",suggestedTitle:a,details:["未匹配到同名基础文档","建议保留或人工排查"]};let o=(e.length||0)-n.length;return o>0?{recommendation:`冲突版本 (${e.length}字) 比原件 (${n.length}字) 多 ${o} 字！疑似移动端离线新增了实质内容。强烈建议点击【🔄 增量合并进原件】，将离线增量无损追加回原件！`,suggestedAction:"merge-incremental",suggestedTitle:a,details:[`冲突版字数：${e.length||0} 字`,`原件字数：${n.length} 字`,`更新时间：冲突版 ${$(e.updated)} vs 原件 ${$(n.updated)}`]}:e.length===0?{recommendation:"冲突版为 0 字空文档，原件保留有实质正文。可安全点击【🗑️ 清理冲突版】将其移入回收站。",suggestedAction:"keep-base",suggestedTitle:a,details:["冲突版为 0 字空文档","原件数据完整健康"]}:{recommendation:`冲突版与原件内容量接近 (差额 ${Math.abs(o)} 字)。建议点击【🔄 增量合并】自动保留双方新内容，或【✏️ 规范改名】消除冲突红标。`,suggestedAction:"merge-incremental",suggestedTitle:a,details:[`冲突版：${e.length||0} 字 · ${$(e.updated)}`,`原件：${n.length} 字 · ${$(n.updated)}`]}},judgeOrphanDailyNote(e){return e.isEmpty||(e.pendingBlocksCount||0)===0?{safeToMerge:!0,recommendation:"此日记为 0 字空占位壳文档，无任何实质记事流水。点击【🧹 清理空占位】可安全移入回收站，不会对您的主日记产生任何影响。",details:["孤立日记内无有效段落流水","主日记数据保持原样"]}:{safeToMerge:!0,recommendation:`此孤立日记中包含 ${e.pendingBlocksCount||1} 处记事流水（共 ${e.length} 字）。点击【🔄 一键合并】将采用增量幂等模式安全迁入主日记文末，主日记中已有记录将 100% 保留，绝不覆盖！`,details:[`待迁流水摘要：${e.snippet.slice(0,80)}…`,e.mainDocId?`对应主日记已存在 (${e.mainDocLength||0} 字)，合并后将追加于文末`:"对应主日记未初始化，合并时将自动创建","合并完成后孤立文档移入回收站，随时可撤销还原"]}}},pt=[{id:"siliconflow",name:"硅基流动 (SiliconFlow)",shortName:"硅基流动",tagline:"国产高可用云端中转 · 极低门槛与丰富前沿模型",freeQuotaHint:"🎁 注册即送 2000 万 Token (¥14 额度)",costHint:"免费额度极充裕 · 赠额耗尽后极低成本 (约 ¥0.001/千字)",badgeText:"重点推荐",badgeColor:"#10b981",baseUrl:"https://api.siliconflow.cn/v1",defaultModel:"deepseek-ai/DeepSeek-V3",recommendedModels:["deepseek-ai/DeepSeek-V3","deepseek-ai/DeepSeek-R1","Qwen/Qwen2.5-7B-Instruct","THUDM/glm-4-9b-chat"],referralUrl:"https://cloud.siliconflow.cn/i/eFm443fW",officialUrl:"https://siliconflow.cn/",features:["注册即送 ¥14 / 2000万 Token 体验金","DeepSeek-V3 / R1 满血版极速直连","标准 OpenAI 协议无缝兼容","千兆骨干专线，平均延迟仅两三百毫秒"]},{id:"deepseek",name:"DeepSeek 官方开放平台",shortName:"DeepSeek",tagline:"开源之光 · 业界顶尖推理模型与极致性价比",freeQuotaHint:"新用户注册绑定即送 500 万 Token 体验包",costHint:"价格极度亲民 (输入仅 ¥1/M · 输出 ¥2/M)",badgeText:"旗舰推理",badgeColor:"#3b82f6",baseUrl:"https://api.deepseek.com/v1",defaultModel:"deepseek-chat",recommendedModels:["deepseek-chat","deepseek-reasoner"],referralUrl:"",officialUrl:"https://platform.deepseek.com/",features:["DeepSeek-V3 全能大模型","DeepSeek-R1 深度长思维链","命中上下文缓存享 1 折优惠","官方原生直连 API 端点"]},{id:"bailian",name:"阿里云百炼 (通义千问)",shortName:"阿里百炼",tagline:"企业级安全合规 · 阿里通义主力大模型集群",freeQuotaHint:"新开通百炼赠送千问主力模型 100~400 万免费 Token",costHint:"按量计费 · 阿里云基础设施稳定不丢包",badgeText:"企业级稳定",badgeColor:"#ff6a00",baseUrl:"https://dashscope.aliyuncs.com/compatible-mode/v1",defaultModel:"qwen-plus",recommendedModels:["qwen-plus","qwen-turbo","qwen-max"],referralUrl:"",officialUrl:"https://bailian.console.aliyun.com/",features:["阿里通义千问 2.5 旗舰集群","OpenAI 兼容模式一键接入","金融级安全合规与高可用保障","大厂 SLA 服务保证不掉线"]},{id:"zhipu",name:"智谱清言 (BigModel GLM)",shortName:"智谱清言",tagline:"清华自研基座 · 中文常识与语义结构化特化",freeQuotaHint:"新注册赠送 2500 万 Token 资源包",costHint:"GLM-4-Flash 个人开发者永久免费调用",badgeText:"中文特化",badgeColor:"#6366f1",baseUrl:"https://open.bigmodel.cn/api/paas/v4",defaultModel:"glm-4-flash",recommendedModels:["glm-4-flash","glm-4","glm-4-air"],referralUrl:"",officialUrl:"https://open.bigmodel.cn/",features:["GLM-4-Flash 个人永久免费","中文语境与知识结构化出色","支持 Function Calling / 深度拟题"]},{id:"moonshot",name:"月之暗面 Kimi (Moonshot)",shortName:"Kimi",tagline:"长文本理解先驱 · 超强长文摘要与考题拆解",freeQuotaHint:"新注册赠送 ¥15 开发者体验金",costHint:"长文本无损保持 · 阶梯式定价",badgeText:"长文专家",badgeColor:"#0ea5e9",baseUrl:"https://api.moonshot.cn/v1",defaultModel:"moonshot-v1-8k",recommendedModels:["moonshot-v1-8k","moonshot-v1-32k","moonshot-v1-128k"],referralUrl:"",officialUrl:"https://platform.moonshot.cn/",features:["长达 128k/200k 超长上下文窗口","复杂笔记与大纲无损保持记忆","语义细节检索极其精准"]},{id:"openrouter",name:"OpenRouter (全球模型聚合)",shortName:"OpenRouter",tagline:"一处配置 · 随心调用全球主流开源与商业大模型",freeQuotaHint:"内置数十款带有 :free 标签的永久 0 元开源模型",costHint:"按 Token 实际成本扣费 · 支持单 Key 路由多模型",badgeText:"全球聚合",badgeColor:"#8b5cf6",baseUrl:"https://openrouter.ai/api/v1",defaultModel:"meta-llama/llama-3.1-70b-instruct",recommendedModels:["meta-llama/llama-3.1-70b-instruct","google/gemini-flash-1.5","mistralai/mistral-7b-instruct:free"],referralUrl:"",officialUrl:"https://openrouter.ai/",features:["聚合 Claude/GPT-4o/Llama/Gemini 全球模型","数十款 :free 社区开源模型 0 元免充值","统一 OpenAI 标准格式请求"]},{id:"groq",name:"Groq (极速推理引擎)",shortName:"Groq",tagline:"专用 LPU 硬件芯片 · 体验每秒 500+ 字闪电响应",freeQuotaHint:"免费版提供充足的每分钟请求限制 (RPM/RPD)",costHint:"超高吞吐 · 拟题与打卡闪念几乎 0 延迟秒出",badgeText:"毫秒极速",badgeColor:"#f43f5e",baseUrl:"https://api.groq.com/openai/v1",defaultModel:"llama-3.3-70b-versatile",recommendedModels:["llama-3.3-70b-versatile","llama-3.1-8b-instant","mixtral-8x7b-32768"],referralUrl:"",officialUrl:"https://console.groq.com/",features:["专用 LPU 芯片架构，500+ Token/s","流式输出几近无感知延迟","免费配额充裕，适合高速高频拟题"]}];function ft(){return typeof s<"u"&&Array.isArray(s.AI_PROVIDER_REFERRALS)?s.AI_PROVIDER_REFERRALS:pt}let ge="lv_ai_public_free_expected_origin_v1",be="lv_ai_router_config_v1";function He(e){let t=typeof e=="string"?e.trim():"";if(!t)return"";try{let n=new URL(t);return n.protocol==="https:"||n.protocol==="http:"?t:""}catch{return""}}function U(e){let t=typeof e=="string"?e.trim():"";if(!t)return"";try{let n=new URL(t);return n.protocol==="https:"||n.protocol==="http:"?n.origin:""}catch{return""}}function me(){try{let e=typeof b<"u"&&b?b.getItem(ge):"",t=U(e);if(t)return t}catch{}try{let e=typeof s<"u"?s:null,t=e?j(e,D.aiPublicFreeExpectedOrigin,"__LV_AI_PUBLIC_FREE_EXPECTED_ORIGIN__"):void 0,n=U(t);if(n)return n}catch{}try{let e=typeof b<"u"&&b?b.getItem(be):"";if(e){let t=JSON.parse(e),n=U(t?.publicFree?.expectedOrigin);if(n)return n}}catch{}return""}function Z(e){let t=U(e);try{typeof b<"u"&&b&&(t?b.setItem(ge,t):b.removeItem(ge))}catch{}try{let n=typeof s<"u"?s:null;n&&(t?J(n,D.aiPublicFreeExpectedOrigin,t,{ownerId:"lv-ai-router",version:1,legacyKey:"__LV_AI_PUBLIC_FREE_EXPECTED_ORIGIN__",mirror:!0}):Ee(n,D.aiPublicFreeExpectedOrigin,{force:!0,legacyKey:"__LV_AI_PUBLIC_FREE_EXPECTED_ORIGIN__",mirrorDelete:!0}))}catch{}return t}function ae(e){let t=U(e);try{let n=typeof b<"u"&&b?b.getItem(be):"";if(!n)return;let a=JSON.parse(n);if(!a||typeof a!="object")return;let o=a.publicFree&&typeof a.publicFree=="object"?{...a.publicFree}:{enabled:!1};t?o.expectedOrigin=t:delete o.expectedOrigin,a.publicFree=o,typeof b<"u"&&b&&b.setItem(be,JSON.stringify(a))}catch{return}try{let n=typeof s<"u"&&typeof s.getSharedAiRouter=="function"?s.getSharedAiRouter():null;n&&typeof n.updateConfig=="function"&&n.updateConfig({publicFree:t?{expectedOrigin:t}:{expectedOrigin:void 0}})}catch{}}function $e(){try{if(typeof s<"u"&&typeof s.loadAiRouterConfig=="function"){let e=s.loadAiRouterConfig(),t=typeof e?.publicFree?.endpoint=="string"?e.publicFree.endpoint.trim():"";if(t)return t}}catch{}try{let e=typeof s<"u"&&typeof s.getSharedAiRouter=="function"?s.getSharedAiRouter():null,t=e&&typeof e.getConfig=="function"?e.getConfig():null,n=typeof t?.publicFree?.endpoint=="string"?t.publicFree.endpoint.trim():"";if(n)return n}catch{}return""}function gt(){let e=$e();if(e)return U(e);try{if(typeof W=="function"){let t=W({channel:"public_free"});return U(t?.origin)}}catch{}return""}function bt(e,t){let n=e.querySelector(".lv-cfg-ai-public-free-toggle, .lv-ai-public-free-toggle"),a=!!n?.checked,o=U(t?.expectedOrigin)||me();a&&o?(Z(o),ae(o),n?.setAttribute("data-expected-origin",o)):a||(Z(""),ae(""),n?.removeAttribute("data-expected-origin"))}let De={siyuan:{icon:"🟢",name:"思源内置智能体"},user_custom:{icon:"🔵",name:"自配商用 Key"},ollama:{icon:"🟣",name:"本地 Ollama"},public_free:{icon:"🌐",name:"免费公用池"},rule_fallback:{icon:"⚡",name:"离线规则草稿"}};function Ne(e,t){try{let a=(typeof s<"u"?j(s,D.kitAssetOwnerPlugin,"__LV_KIT_ASSET_OWNER_PLUGIN__"):void 0)||"xiaolv-common",o={...e&&e!=="auto"?{preferredProvider:e}:{},source:String(a)};if(typeof s.describeSharedAiRoute=="function")return s.describeSharedAiRoute(o);if(typeof s.describeAiRoute=="function"){let d=t||(typeof s.loadAiRouterConfig=="function"?s.loadAiRouterConfig():{});return s.describeAiRoute(d,o)}}catch{}return null}function Fe(e){let t=typeof e=="number"&&Number.isFinite(e)?e:0;return t<=0?"0":t<1e3?`${Math.round(t)} 毫秒`:`${(t/1e3).toFixed(t%1e3===0?0:1)}`}function mt(e){switch(e?.egress){case"local":return{text:"🏠 本机",color:"#10b981"};case"lan":return{text:"🏠 局域网",color:"#10b981"};case"provider_dependent":return{text:"❓ 取决于思源供应商",color:"#f59e0b"};default:return{text:"🌐 出机",color:"#ef4444"}}}function ze(e,t){return(Array.isArray(e?.hops)?e.hops:[]).map((a,o)=>{let d=String(a?.provider||""),i=De[d]||{icon:"•",name:String(a?.tierName||"通道")},c=mt(a),f=d==="rule_fallback"?"始终可用（非 AI 生成）":a?.configured===!1?"未配置（会快速失败）":"未检测",u=[a?.endpoint,a?.model,a?.note].filter(Boolean).join(" · "),x=t===d;return`<div class="lv-ai-wf-node lv-ai-node-${y(d)} ${x?"preferred":""}" data-provider="${y(d)}" title="${y(u)}"><div style="display:flex;align-items:center;justify-content:space-between;gap:4px;"><span class="lv-ai-wf-order" style="font-size:10px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">第 ${o+1} 站</span><span style="font-size:9px;font-weight:600;color:${c.color};white-space:nowrap;">${c.text}</span></div><div style="font-size:11.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);display:flex;align-items:center;gap:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><span>${i.icon}</span><span>${y(i.name)}</span></div><span class="lv-ai-status-badge lv-ai-probe-${y(d)}" style="font-size:9.5px;">${y(f)}</span></div>`}).join('<div class="lv-ai-wf-arrow">➔</div>')}function Ue(e){let t=Array.isArray(e?.blocked)?e.blocked:[];return t.length?`<div class="lv-ai-wf-blocked"><span style="font-weight:600;">未参与本次链路：</span>${t.map(a=>{let o=De[String(a?.provider||"")]||{icon:"•",name:String(a?.tierName||"通道")},d=String(a?.blockedReason||"不参与本次链路");return`<span class="lv-ai-wf-blocked-item" title="${y(d)}">⛔ ${o.icon} ${y(o.name)}：${y(d)}</span>`}).join("")}</div>`:'<div class="lv-ai-wf-blocked"><span class="lv-ai-wf-blocked-item">✅ 无被阻断通道</span></div>'}function We(e){if(!e)return"";if(e.forcedOffline)return"强制纯离线：只产出本地规则草稿，不发起任何网络请求";let t=Array.isArray(e.hops)?e.hops:[];if(!t.length)return`当前配置下不会尝试任何通道${e.summary?`（${String(e.summary)}）`:""}`;let n=[`实际尝试 ${t.length} 站`,`最坏约 ${Fe(e.worstCaseMs)} 秒（总预算 ${Fe(e.totalBudgetMs)} 秒）`,e.leavesDevice?"含数据出机":"纯本机/局域网"];return e.aiSiyuanOnly&&n.push("仅允许思源本体 AI"),n.join(" · ")}function yt(e="auto",t){let n=Ne(e,t),a=!!(n&&Array.isArray(n.hops)),o="",d="",i="🌊 五级自适应降级链路（参考）",c="静态五级参考（共享路由预检不可用）",f="";if(a)i="🧭 当前生效链路（按实际尝试顺序）",c=We(n),o=ze(n,e),d=Ue(n),f=`<span class="lv-ai-chip ${n.leavesDevice?"":"success"}" title="按当前配置，整条链路是否会离开本机">${n.leavesDevice?"🌐 含出机":"🏠 不出机"}</span>`;else{let S=[{key:"siyuan",tier:"第 1 级",name:"思源智能体",icon:"🟢",initial:"未检测"},{key:"user_custom",tier:"第 2 级",name:"自配商用Key",icon:"🔵",initial:"未配置"},{key:"ollama",tier:"第 3 级",name:"本地Ollama",icon:"🟣",initial:"未检测"},{key:"public_free",tier:"第 4 级",name:"免密公用池",icon:"🌐",initial:"默认关闭"},{key:"rule_fallback",tier:"第 5 级",name:"离线规则",icon:"⚡",initial:"始终就绪"}];S.forEach((v,p)=>{let m=e===v.key;o+=`<div class="lv-ai-wf-node lv-ai-node-${v.key} ${m?"preferred":""}" data-provider="${v.key}"><div style="display:flex;align-items:center;justify-content:space-between;gap:4px;"><span style="font-size:10px;font-weight:700;color:var(--lv-lp-accent,#2563eb);">${v.tier}</span>${m?'<span style="font-size:9.5px;color:var(--lv-lp-accent,#2563eb);font-weight:600;">★首选</span>':""}</div><div style="font-size:11.5px;font-weight:600;color:var(--lv-lp-text,#0f172a);display:flex;align-items:center;gap:3px;white-space:nowrap;"><span>${v.icon}</span><span>${v.name}</span></div><span class="lv-ai-status-badge lv-ai-probe-${v.key}" style="font-size:9.5px;">${v.initial}</span></div>`,p<S.length-1&&(o+='<div class="lv-ai-wf-arrow">➔</div>')})}let u=a&&Array.isArray(n.hops)&&n.hops.length===0?`<div style="padding:8px 10px;border-radius:8px;border:1px dashed rgba(245,158,11,0.4);background:rgba(245,158,11,0.06);font-size:11px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">⚠️ ${y(String(n.summary||"本次调用不会尝试任何通道"))}</div>`:"",x=a&&n.aiSiyuanOnly?'<div style="margin-top:6px;padding:6px 9px;border-radius:6px;background:rgba(245,158,11,0.08);border:1px dashed rgba(245,158,11,0.35);font-size:10.5px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">⚠️ 已开启「仅允许思源本体 AI」：外部通道不参与。思源自身也可能指向云端供应商，是否出机以第 1 站的标记为准。</div>':"";return`
      <div class="lv-ai-waterfall-card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;">
            <span style="font-size:13px;">🧭</span>
            <strong style="font-size:12px;color:var(--lv-lp-text,#0f172a);">${y(i)}</strong>
            ${f}
            <span class="lv-ai-wf-subtitle" style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);line-height:1.45;">${y(c)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            <span class="lv-ai-global-test-summary" style="font-size:10.5px;font-weight:600;color:var(--lv-lp-text-sub);"></span>
            <button type="button" class="lv-pop-sub-btn lv-ai-test-all-btn" style="padding:2px 8px;font-size:10.5px;font-weight:600;border-radius:6px;background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));color:var(--lv-lp-accent,#2563eb);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));cursor:pointer;">🧪 一键全级测速</button>
          </div>
        </div>
        ${u}
        <div class="lv-ai-waterfall-track">
          ${o}
        </div>
        ${d}
        ${x}
      </div>
    `}function vt(){let e=ft(),t="";return e.forEach(n=>{let a=n.id==="siliconflow",o=He(n.referralUrl),d=!!o;t+=`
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
              ${d?`
                <button type="button" class="lv-pop-sub-btn lv-ai-open-referral-btn" data-url="${y(o)}" style="padding:2.5px 8px;font-size:10.5px;font-weight:600;color:#10b981;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:5px;cursor:pointer;">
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
    `}function ht(e,t=!1){let n=e.userCustom||{},a=e.ollama||{},o=e?.publicFree?.enabled===!0,d=me(),i=!!(n.hasSecret||n.apiKey||typeof s<"u"&&s.hasTier2SecretConfigured?.()),c=i?"•••••••• (已安全存入思源密钥库，留空保持不变)":"sk-...";return`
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
              <span class="lv-ai-status-badge lv-ai-tier-badge-user_custom lv-ai-probe-user_custom">${i?"密钥已配置":"未配置"}</span>
              <button type="button" class="lv-pop-sub-btn lv-ai-test-tier-btn" data-provider="user_custom" style="padding:1.5px 7px;font-size:10px;">🧪 测速</button>
            </div>
          </div>
          <div style="font-size:11.5px;line-height:1.5;color:var(--lv-lp-text-sub,#64748b);">
            💡 <strong>说明</strong>：直连云端大模型（支持 DeepSeek-V3/R1、Qwen2.5 等通用模型）。密钥优先保存到本机思源密钥库（slot <code>lv_ai_secret_tier2_apikey</code>）；旧版本或在只读/受限环境保存失败时，可能以明文保存在本机浏览器存储（localStorage），体检 Doctor 会标出存储位置，可在设置中心「清除已存 Key」移除。<strong>该通道直连你填写的服务商，不做本地脱敏（自配通道不做统一脱敏，不包含人名识别），请勿发送身份证号、手机号等敏感内容。</strong>
          </div>
          ${vt()}
          <div style="display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-radius:8px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);font-weight:600;">API 基础地址</span>
              <input type="text" class="lv-cfg-ai-custom-url lv-ai-custom-url-input b3-text-field" placeholder="https://api.siliconflow.cn/v1" value="${y(n.baseUrl||"")}" style="font-size:11px;padding:4px 8px;border-radius:6px;width:min(240px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span style="font-size:11.5px;color:var(--lv-lp-text,#0f172a);font-weight:600;">API Key</span>
              <input type="password" class="lv-cfg-ai-custom-key lv-ai-custom-key-input b3-text-field" autocomplete="new-password" data-has-secret="${i?"true":"false"}" placeholder="${y(c)}" value="" style="font-size:11px;padding:4px 8px;border-radius:6px;width:min(240px,100%);min-width:0;max-width:100%;box-sizing:border-box;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.14));color:var(--lv-lp-text,#0f172a);" />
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
              <span class="lv-ai-status-badge lv-ai-tier-badge-public_free lv-ai-probe-public_free">${o?"已开启":"默认关闭"}</span>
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
              <input type="checkbox" class="lv-cfg-ai-public-free-toggle lv-ai-public-free-toggle" data-expected-origin="${y(d)}" ${o?"checked":""} />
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
    `}function oe(e,t,n){e.querySelectorAll(`.lv-ai-probe-${t}, .lv-ai-tier-badge-${t}`).forEach(o=>{if(n.ok){let d=typeof n.latencyMs=="number"?n.latencyMs:0,i=n.statusText||`${d}ms`;o.textContent=`✓ ${i}`,o.style.color="#10b981",o.style.borderColor="rgba(16, 185, 129, 0.35)",o.style.background="rgba(16, 185, 129, 0.08)"}else{let d=n.statusText||n.error||"未配置/不可用";o.textContent=`○ ${d}`;let i=d.includes("未")||d.includes("已停用");o.style.color=i?"var(--lv-lp-text-sub,#64748b)":"#ef4444",o.style.borderColor=i?"var(--lv-lp-border,rgba(15,23,42,0.12))":"rgba(239, 68, 68, 0.35)",o.style.background=i?"var(--lv-lp-panel-bg,#f8fafc)":"rgba(239, 68, 68, 0.06)"}})}function Ve(e,t,n){if(typeof l>"u"||!l.body){t();return}let a=typeof W=="function"?W(n||{channel:"public_free"}):{kind:"public_free",label:"免密公用池",hostname:"",origin:""},o=String(a?.label||"免密公用池"),d=U(a?.origin),i=l.createElement("div");i.id="lv-ai-tier4-confirm-mask",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","确认开启公开免密免费通道"),i.setAttribute("data-expected-origin",d),i.style.cssText="position:fixed;inset:0;z-index:var(--lv-z-confirm,1350);background:rgba(15,23,42,0.45);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;",i.innerHTML=`
      <div style="width:min(92vw,420px);background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#0f172a);border:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.14));border-radius:14px;padding:18px 20px;box-shadow:0 24px 60px rgba(15,23,42,0.3);display:flex;flex-direction:column;gap:12px;">
        <div style="font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px;">
          <span>🌐</span><span>确认开启公开免密免费通道？</span>
        </div>
        <div style="font-size:12px;padding:6px 10px;border-radius:8px;background:var(--b3-theme-background,#f8fafc);border:1px solid var(--b3-border-color,rgba(128,128,128,0.2));color:var(--b3-theme-on-surface,#222);">
          <strong>真实目标去向：</strong><span class="lv-ai-dest-label">${y(o)}</span>${d?` <span style="opacity:0.7;">(${y(d)})</span>`:""}
        </div>
        <div style="font-size:12.5px;line-height:1.6;color:var(--b3-theme-on-surface-light,#475569);">
          开启后，当思源智能体、自填密钥与本地 Ollama 均不可用时，请求内容将在本地掩码身份证号、手机号、邮箱、银行卡号与 API Key（不包含人名识别）后，外发至上述锁定目标接口（已绑定来源域名防止临时漂移）。该通道约 45 秒/次、100 次/天，超限返回 402 会直接降级。请勿在涉密或敏感文档场景下开启。
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px;">
          <button type="button" class="lv-tier4-cancel-btn b3-button b3-button--outline" style="padding:6px 14px;border-radius:8px;cursor:pointer;">取消（保持关闭）</button>
          <button type="button" class="lv-tier4-confirm-btn b3-button" style="padding:6px 14px;border-radius:8px;background:var(--b3-theme-primary,#2563eb);color:#fff;border:none;cursor:pointer;font-weight:600;">确认外发并开启</button>
        </div>
      </div>
    `;let c=!1,f=null,u=x=>{if(!c){c=!0;try{f?.close()}catch{try{i.remove()}catch{}}x?e({destinationLabel:o,expectedOrigin:d}):t()}};i.querySelector(".lv-tier4-cancel-btn")?.addEventListener("click",()=>u(!1)),i.querySelector(".lv-tier4-confirm-btn")?.addEventListener("click",()=>u(!0)),Ce(i,()=>u(!1)),f=Ae({id:"lv-ai-tier4-confirm-mask",element:i,surfaceStack:C,surfaceType:"dialog",surfaceLayer:"modal",priority:300,initialFocus:".lv-tier4-cancel-btn",restoreFocus:!0,closeOnEscape:!0,onDismiss:()=>(u(!1),!0)})}function xt(e,t,n){let a=o=>{t?.(o),bt(e,o);let d=e.querySelector(".lv-cfg-ai-pref-provider, .lv-ai-pref-provider-select")?.value||"auto",i=typeof s.loadAiRouterConfig=="function"?s.loadAiRouterConfig():void 0,c=Ne(d,i);if(c&&Array.isArray(c.hops)){let f=e.querySelector(".lv-ai-waterfall-track");f&&(f.innerHTML=ze(c,d));let u=e.querySelector(".lv-ai-wf-blocked");u&&(u.outerHTML=Ue(c));let x=e.querySelector(".lv-ai-wf-subtitle");x&&(x.textContent=We(c));let v=e.querySelector(".lv-ai-waterfall-card")?.querySelector(".lv-ai-chip");v&&(v.classList.toggle("success",!c.leavesDevice),v.textContent=c.leavesDevice?"🌐 含出机":"🏠 不出机")}e.querySelectorAll(".lv-ai-wf-node").forEach(f=>{let u=f.getAttribute("data-provider");f.classList.toggle("preferred",u===d)}),n?.("✓ AI 调度配置已更新（新请求生效）")};e.querySelectorAll("input, select").forEach(o=>{if(o.classList?.contains("lv-cfg-ai-public-free-toggle")||o.classList?.contains("lv-ai-public-free-toggle")){o.addEventListener("change",()=>{let d=o,i=e.querySelector(".lv-ai-tier-badge-public_free, .lv-ai-probe-public_free");if(d.checked){d.checked=!1;let c=$e();Ve(u=>{let x=U(u?.expectedOrigin),S=gt();if(!x||S&&S!==x){d.checked=!1,d.removeAttribute("data-expected-origin"),Z(""),ae(""),i&&(i.textContent="默认关闭",i.style.color=""),n?.("外发目标域名未确认或已变化，已保持关闭");return}let v=Z(x);d.checked=!0,d.setAttribute("data-expected-origin",v),i&&(i.textContent="已开启",i.style.color="#10b981"),a({destinationLabel:String(u?.destinationLabel||""),expectedOrigin:v})},()=>{d.checked=!1,d.removeAttribute("data-expected-origin"),Z(""),ae(""),i&&(i.textContent="默认关闭",i.style.color="")},c?{channel:"public_free",endpoint:c}:{channel:"public_free"})}else d.removeAttribute("data-expected-origin"),Z(""),i&&(i.textContent="默认关闭",i.style.color=""),a()});return}o.addEventListener("change",a)}),e.querySelectorAll(".lv-ai-fill-vendor-btn").forEach(o=>{o.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation();let i=o.getAttribute("data-base-url")||"",c=o.getAttribute("data-model")||"",f=o.getAttribute("data-vendor-name")||"推荐厂商",u=e.querySelector(".lv-cfg-ai-custom-url, .lv-ai-custom-url-input"),x=e.querySelector(".lv-cfg-ai-custom-model, .lv-ai-custom-model-input"),S=e.querySelector(".lv-cfg-ai-custom-key, .lv-ai-custom-key-input");u&&(u.value=i),x&&(x.value=c),S&&S.focus(),a();let v=`✓ 已填入 ${f} 接口与模型配置，请填入您的 API Key`;n?n(v):typeof E<"u"&&typeof E.capsule=="function"&&E.capsule({source:"AI 调度中枢",message:v,duration:3e3,level:"success",archive:!1})})}),e.querySelectorAll(".lv-ai-open-referral-btn, .lv-ai-open-link-btn").forEach(o=>{o.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation();let i=He(o.getAttribute("data-url"));if(!i)return;let c=!1;try{let f=null;if(typeof s<"u"&&s.require)try{f=s.require("electron")}catch{}let u=f?.shell||(s?.require?s.require("electron")?.shell:null);u&&typeof u.openExternal=="function"&&(u.openExternal(i).catch(()=>{typeof s<"u"&&s.open(i,"_blank","noopener,noreferrer")}),c=!0)}catch{}if(!c&&typeof s<"u")try{s.open(i,"_blank","noopener,noreferrer")}catch{}typeof E<"u"&&typeof E.capsule=="function"&&E.capsule({source:"AI 调度中枢",message:"✓ 正在呼起默认浏览器直达平台…",duration:3e3,level:"info",archive:!1})})}),e.querySelectorAll(".lv-ai-test-all-btn").forEach(o=>{o.addEventListener("click",async d=>{d.preventDefault(),d.stopPropagation(),o.disabled=!0,o.textContent="⏳ 测速中...";let i=e.querySelector(".lv-ai-global-test-summary");i&&(i.textContent="并发测速 5 级通道...");let c=typeof s<"u"&&s.getSharedAiRouter?s.getSharedAiRouter():null;if(!c){o.disabled=!1,o.textContent="🧪 一键全级测速",i&&(i.textContent="未检测到调度中枢");return}try{let f=typeof c.testAllTiers=="function"?await c.testAllTiers():{siyuan:await c.testChannel("siyuan"),user_custom:await c.testChannel("user_custom"),ollama:await c.testChannel("ollama"),public_free:await c.testChannel("public_free"),rule_fallback:await c.testChannel("rule_fallback")};o.disabled=!1,o.textContent="🧪 重新全级测速";let u=0;for(let[x,S]of Object.entries(f))S&&S.ok&&u++,oe(e,x,S);i&&(i.textContent=`✓ 5 级探测完毕：${u} 级就绪`,i.style.color=u>=2?"#10b981":"#f59e0b")}catch(f){o.disabled=!1,o.textContent="🧪 重新全级测速",i&&(i.textContent=`✗ 探测异常: ${f?.message||String(f)}`,i.style.color="#ef4444")}})}),e.querySelectorAll(".lv-ai-test-tier-btn").forEach(o=>{o.addEventListener("click",async d=>{d.preventDefault(),d.stopPropagation();let i=o.getAttribute("data-provider");if(!i)return;o.disabled=!0,o.textContent="⏳ 测速...";let c=typeof s<"u"&&s.getSharedAiRouter?s.getSharedAiRouter():null;if(!c){o.disabled=!1,o.textContent="🧪 测速";return}try{let f;i==="siyuan"&&typeof c.probeTier1=="function"?f=await c.probeTier1():i==="user_custom"&&typeof c.probeTier2=="function"?f=await c.probeTier2():i==="ollama"&&typeof c.probeTier3=="function"?f=await c.probeTier3():i==="public_free"&&typeof c.probeTier4=="function"?f=await c.probeTier4():i==="rule_fallback"&&typeof c.probeTier5=="function"?f=c.probeTier5():f=await c.testChannel(i),o.disabled=!1,o.textContent="🧪 测速",oe(e,i,f)}catch(f){o.disabled=!1,o.textContent="🧪 测速",oe(e,i,{ok:!1,error:f?.message||String(f),statusText:"异常"})}})})}function ye(e){if(!e||e.isConnected===!1)return!1;if(typeof l<"u"&&l.body){let t=e;for(let n=0;t&&n<64;n++){if(t===l.body||t===l.documentElement)return!0;t=t.parentElement}return!1}return e.isConnected===!0}function G(e,t=!1){if(!e||e.isConnected===!1)return!0;try{let n=t&&e.getAttribute?.("data-lv-suppressed-progress")==="1",a=e,o=0;for(;a&&o<64;){if(a.classList?.contains?.("fn__none")||typeof a.hasAttribute=="function"&&a.hasAttribute("hidden")||!(n&&a===e)&&(a.style?.display==="none"||a.style?.visibility==="hidden"))return!0;if(a===l.body||a===l.documentElement)break;a=a.parentElement,o++}return!1}catch{return!0}}let se=null;function je(e){if(!e)return!1;try{if(e.classList?.contains?.("protyle-wysiwyg")||e.classList?.contains?.("protyle-attr")||e.getAttribute?.("contenteditable")==="true"||typeof e.closest=="function"&&e.closest('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"]'))return!0;let t=e.parentElement,n=0;for(;t&&n<64;){if(t.classList?.contains?.("protyle-wysiwyg")||t.classList?.contains?.("protyle-attr")||t.getAttribute?.("contenteditable")==="true")return!0;t=t.parentElement,n++}}catch{}return!1}function qe(e){if(!e||e.isConnected===!1)return!1;try{if(typeof l<"u"&&l.body){let t=e,n=0,a=!1;for(;t&&n<64;){if(t.isConnected===!1||t.classList?.contains?.("fn__none")||typeof t.hasAttribute=="function"&&t.hasAttribute("hidden")||t.style?.display==="none"||t.style?.visibility==="hidden"||t.classList?.contains?.("protyle-wysiwyg")||t.classList?.contains?.("protyle-attr")||t.getAttribute?.("contenteditable")==="true")return!1;if(t===l.body){a=!0;break}t=t.parentElement,n++}if(!a)return!1}if(typeof s<"u"&&typeof s.getComputedStyle=="function"){let t=s.getComputedStyle(e);if(t&&(t.display==="none"||t.visibility==="hidden"))return!1}return!0}catch{return!1}}function St(){if(typeof l>"u")return[];let e=[];try{if(typeof l.querySelectorAll=="function"){let t=l.querySelectorAll(".lv-ai-thinking");for(let n=0;n<t.length;n++){let a=t[n];a&&qe(a)&&e.push(a)}}else if(typeof l.querySelector=="function"){let t=l.querySelector(".lv-ai-thinking");qe(t)&&e.push(t)}}catch{}return e}function Be(e){if(!e||e.nodeType!==1)return!1;try{if(typeof l<"u"&&l.body&&e.parentElement!==l.body&&e.parentNode!==l.body||e.id&&e.id.startsWith("lv-")||typeof e.hasAttribute=="function"&&e.hasAttribute("data-lv-ui")||e.classList?.contains?.("lv-ai-wait-mask")||e.classList?.contains?.("lv-qw-mask"))return!1;let t=e.id==="progress",n=!!e.classList?.contains?.("b3-dialog");return!t&&!n||je(e)||typeof e.querySelector=="function"&&e.querySelector('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"]')?!1:t?n||!!(typeof e.querySelector=="function"&&(e.querySelector(".b3-dialog__loading")||e.querySelector('[data-type="message"]'))):!!(typeof e.querySelector=="function"&&e.querySelector(".b3-dialog__loading")&&e.querySelector(".b3-dialog__scrim--progress"))}catch{return!1}}function kt(e){if(!Be(e))return!1;try{if(typeof e.hasAttribute=="function"&&e.hasAttribute("data-reindex-progress")||e.classList?.contains?.("sync-checkout__panel"))return!1;if(typeof e.querySelector=="function"){if(e.querySelector("[data-reindex-progress]")||e.querySelector(".sync-checkout__panel"))return!1;let t=e.querySelector('[data-type="message"]'),n=String(t?.textContent||"").trim();if(n)return ot.test(n);let a=e.querySelector(".b3-dialog__loading"),o=String(a?.textContent||"").trim();return ot.test(o)}}catch{}return!1}function le(e){let t=typeof s<"u"?s:null,n=t?j(t,D.aiProgressSuppressor,"__LV_AI_PROGRESS_SUPPRESSOR__"):se;if(t&&n&&ne(t,D.aiProgressSuppressor)===void 0&&J(t,D.aiProgressSuppressor,n,{ownerId:"lv-kit-ai-hub",version:1,legacyKey:"__LV_AI_PROGRESS_SUPPRESSOR__",mirror:!0}),n&&(!e||typeof n.version=="number"&&n.version>=L))return n;if(!e)return null;let a=0,o=0,d;if(n&&(typeof n.version!="number"||n.version<L)){n._supportsDelegation&&(a=n.refCount,o=n.activeAiCount,d=n.mountedCardReclaimers);try{n.teardown()}catch{}}let i={version:L,_supportsDelegation:!0,refCount:a,activeAiCount:o,bodyObs:null,progressObsMap:new WeakMap,observedProgressEls:new Set,thinkingParentObsMap:new Map,suppressedEls:new Set,savedStyles:new WeakMap,mountedCardReclaimers:d||new Map,sync:()=>{},teardown:()=>{}};n&&n._supportsDelegation&&(n._supersededBy=i);let c=!1,f=p=>{try{if(p.getAttribute?.("data-lv-suppressed-progress")!=="1"){let m=p.style,g={display:typeof m?.getPropertyValue=="function"?String(m.getPropertyValue("display")||""):String(m?.display||""),displayPriority:typeof m?.getPropertyPriority=="function"?String(m.getPropertyPriority("display")||""):"",pointerEvents:typeof m?.getPropertyValue=="function"?String(m.getPropertyValue("pointer-events")||""):String(m?.pointerEvents||""),pointerEventsPriority:typeof m?.getPropertyPriority=="function"?String(m.getPropertyPriority("pointer-events")||""):""};i.savedStyles.set(p,g),p.setAttribute?.("data-lv-suppressed-progress","1"),i.suppressedEls.add(p)}p.style&&(typeof p.style.setProperty=="function"?(p.style.setProperty("display","none","important"),p.style.setProperty("pointer-events","none","important")):(p.style.display="none",p.style.pointerEvents="none"))}catch{}},u=p=>{try{if(!(p.getAttribute?.("data-lv-suppressed-progress")==="1"||i.suppressedEls.has(p)))return;p.removeAttribute?.("data-lv-suppressed-progress");let g=i.savedStyles.get(p);p.style&&(typeof p.style.setProperty=="function"?(g?.display?p.style.setProperty("display",g.display,g.displayPriority||""):p.style.removeProperty?.("display"),g?.pointerEvents?p.style.setProperty("pointer-events",g.pointerEvents,g.pointerEventsPriority||""):p.style.removeProperty?.("pointer-events")):(p.style.display=g?.display||"",p.style.pointerEvents=g?.pointerEvents||"")),i.savedStyles.delete(p),i.suppressedEls.delete(p)}catch{}},x=p=>{if(!(i.observedProgressEls.has(p)||typeof R!="function")&&!G(p,!0))try{let m=new R(()=>{if(!c){if(G(p,!0)){S(p),u(p);return}i.sync()}});m.observe(p,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["data-reindex-progress","class"]}),i.progressObsMap.set(p,m),i.observedProgressEls.add(p)}catch{}},S=p=>{try{let m=i.progressObsMap.get(p);if(m){try{m.disconnect()}catch{}i.progressObsMap.delete(p)}i.observedProgressEls.delete(p)}catch{}},v=p=>{let m=new Map;if(i.suppressedEls.size>0&&typeof R=="function"&&typeof l<"u"&&l.body)for(let g of p){let T=g,_=0;for(;T&&T!==l.body&&_<32;)je(T)||m.set(T,{childList:!0}),T=T.parentElement,_++}for(let[g,T]of i.thinkingParentObsMap.entries())if(!m.has(g)){try{T.disconnect()}catch{}i.thinkingParentObsMap.delete(g)}for(let[g,T]of m.entries())if(!i.thinkingParentObsMap.has(g)&&!G(g))try{let _=new R(()=>{if(!c){if(G(g)){try{_.disconnect()}catch{}i.thinkingParentObsMap.delete(g),i.sync();return}i.sync()}});_.observe(g,{childList:T.childList,subtree:!1,attributes:!0,attributeFilter:["style","class","hidden"]}),i.thinkingParentObsMap.set(g,_)}catch{}};return i.sync=()=>{if(!c)try{if(i.mountedCardReclaimers&&i.mountedCardReclaimers.size>0){let _=h.now();for(let[N,z]of Array.from(i.mountedCardReclaimers.entries()))if(ye(N)){z.wasConnected=!0;let V=z.onConnect;V&&(z.onConnect=void 0,V())}else if(z.wasConnected||z.mountedAt!==void 0&&_-z.mountedAt>3e4){i.mountedCardReclaimers.delete(N);try{z.reclaim()}catch{}}if(c)return}if(typeof l>"u"||!l.body){for(let _ of Array.from(i.suppressedEls))u(_);v([]);return}for(let _ of Array.from(i.observedProgressEls))(_.isConnected===!1||_.parentElement!==l.body&&_.parentNode!==l.body||G(_,!0))&&(S(_),u(_));let p=St(),m=i.activeAiCount>0||p.length>0;if(!m)for(let _ of Array.from(i.observedProgressEls))S(_),u(_);let g=new Set,T=l.body.children;if(T&&typeof T.length=="number")for(let _=0;_<T.length;_++){let N=T[_];!N||!Be(N)||(g.add(N),m&&!G(N,!0)?(x(N),kt(N)?f(N):u(N)):u(N))}for(let _ of Array.from(i.suppressedEls))g.has(_)||u(_);v(p)}catch{}},i.teardown=()=>{c=!0,i._tornDown=!0;for(let p of Array.from(i.suppressedEls))u(p);if(i.bodyObs){try{i.bodyObs.disconnect()}catch{}i.bodyObs=null}for(let p of Array.from(i.observedProgressEls))S(p);for(let p of i.thinkingParentObsMap.values())try{p.disconnect()}catch{}if(i.thinkingParentObsMap.clear(),t&&j(t,D.aiProgressSuppressor,"__LV_AI_PROGRESS_SUPPRESSOR__")===i){try{delete t.__LV_AI_PROGRESS_SUPPRESSOR__}catch{}try{Ee(t,D.aiProgressSuppressor,{legacyKey:"__LV_AI_PROGRESS_SUPPRESSOR__",mirrorDelete:!0})}catch{}}se===i&&(se=null)},t?J(t,D.aiProgressSuppressor,i,{ownerId:"lv-kit-ai-hub",version:1,legacyKey:"__LV_AI_PROGRESS_SUPPRESSOR__",mirror:!0}):se=i,i}function ee(){le(!1)?.sync()}function ve(){if(typeof l>"u"||!l.body)return()=>{};let e=le(!0);if(!e)return()=>{};if(e.refCount+=1,!e.bodyObs&&typeof R=="function")try{e.bodyObs=new R(()=>{e._tornDown||typeof l<"u"&&(l.visibilityState==="hidden"||G(l.body))||e.sync()}),e.bodyObs.observe(l.body,{childList:!0,subtree:!1})}catch{e.bodyObs=null}e.sync();let t=!1;return()=>{if(t)return;t=!0;let n=e;for(;n._supersededBy;)n=n._supersededBy;n.refCount=Math.max(0,n.refCount-1),n.refCount<=0&&n.activeAiCount<=0?n.teardown():n.sync()}}function Ke(){let e=ve(),t=le(!1);t&&(t.activeAiCount+=1,t.sync());let n=!1;return()=>{if(!n){if(n=!0,t){let a=t;for(;a._supersededBy;)a=a._supersededBy;a.activeAiCount=Math.max(0,a.activeAiCount-1)}e()}}}function Ge(e={}){ie();let t=e.skipSuppressor?null:ve(),n=!1,a=()=>{if(!n){n=!0;try{t?.()}catch{}}},o=e.stages&&e.stages.length>0?e.stages.slice().sort((v,p)=>v.afterSec-p.afterSec):Re(e.scenario||"general"),d=0,i=null,c=!1,f=v=>{let p=o[0]||{afterSec:0,text:"正在思考…",icon:e.defaultIcon||"✨"};for(let m of o)if(v>=m.afterSec)p=m;else break;return{text:p.text,icon:p.icon||e.defaultIcon||"✨"}},u=f(0),x=()=>{c||(d+=1,u=f(d),e.onUpdate?.({elapsedSec:d,stageText:u.text,stageIcon:u.icon,busy:!0}),c||(i=w(x,1e3)))};return i=w(x,1e3),{getElapsedSec:()=>d,getStageText:()=>u.text,getStageIcon:()=>u.icon,getState:()=>({elapsedSec:d,stageText:u.text,stageIcon:u.icon,busy:!c}),stop:()=>{c=!0,i&&H(i),i=null,a()},dispose:()=>{c=!0,i&&H(i),i=null,a()},renderThinkingCardHtml:v=>{let p=v?.title?`<div class="lv-ai-thinking__title">${y(v.title)}</div>`:"",m=v?.cancelBtnId||"lv-ai-thinking-cancel-btn",g=v?.cancelLabel?`<button type="button" class="b3-button b3-button--cancel lv-ai-thinking__cancel" id="${m}">${y(v.cancelLabel)}</button>`:"";return[`<div class="lv-ai-thinking ${v?.extraClass||""}" role="status" aria-live="polite">`,p,'  <div class="lv-ai-thinking__glow">',`    <span class="lv-ai-thinking__icon">${u.icon}</span>`,"  </div>",`  <div class="lv-ai-thinking__stage">${y(u.text)}</div>`,`  <div class="lv-ai-thinking__timer">已思考 <b>${d}</b> 秒</div>`,'  <div class="lv-ai-thinking__progress"><div class="lv-ai-thinking__bar"></div></div>',g,"</div>"].join(`
`)}}}let Je=0;function wt(){if(typeof O<"u")return new O;let e=new Set,t={aborted:!1,reason:void 0,addEventListener(n,a){typeof a=="function"&&e.add(a)},removeEventListener(n,a){e.delete(a)},dispatchEvent(){return!0},onabort:null,throwIfAborted(){if(t.aborted)throw t.reason??new Error("Aborted")}};return{signal:t,abort(n){if(!t.aborted&&(t.aborted=!0,t.reason=n,e.forEach(a=>{try{a()}catch{}}),typeof t.onabort=="function"))try{t.onabort()}catch{}}}}function he(e){if(e)try{typeof e.remove=="function"?e.remove():e.parentNode&&typeof e.parentNode.removeChild=="function"&&e.parentNode.removeChild(e)}catch{}}function te(e,t={}){ie();let n=wt(),a=!1,o=!1,d=null,i=null,c=null,f=null,u=null,x=null,S=null,v=null,p=null,m=()=>{if(t.signal)try{t.signal.removeEventListener("abort",T)}catch{}},g=Ge({scenario:t.scenario,stages:t.stages,defaultIcon:t.defaultIcon,skipSuppressor:!0,onUpdate:I=>{o||a||(x&&(x.textContent=i??I.stageIcon),S&&(S.textContent=d??I.stageText),v&&(v.innerHTML=`已思考 <b>${I.elapsedSec}</b> 秒`))},onCancel:t.onCancel}),T=()=>{if(!(a||o)){a=!0,g.stop();try{n.abort(t.signal?.reason??new DOMException("Aborted","AbortError"))}catch{n.abort()}V()}},_=null,N=!1,z=()=>{o||a||N||_||t.signal?.aborted||!c||!ye(c)||(N=!0,_=Ke())},V=()=>{if(_){let I=_;_=null,I()}else ee()};if(t.signal)if(t.signal.aborted){a=!0,g.stop();try{n.abort(t.signal.reason??new DOMException("Aborted","AbortError"))}catch{n.abort()}}else try{t.signal.addEventListener("abort",T,{once:!0})}catch{}let xe=()=>{if(!(a||o)){a=!0,g.stop(),m();try{n.abort(new DOMException("User cancelled","AbortError"))}catch{n.abort()}try{t.onCancel?.()}catch{}V()}};if(!e||typeof l>"u"||typeof l.createElement!="function")return g.dispose(),{update(){},done(){o=!0,m(),g.dispose()},destroy(){o=!0,m(),g.dispose()},cancel:xe,get signal(){return n.signal},get aborted(){return n.signal.aborted},get element(){return null},tracker:g};c=l.createElement("div"),c.className=["lv-ai-thinking",t.compact?"lv-ai-thinking--compact":"",t.extraClass||""].filter(Boolean).join(" "),c.setAttribute("role","status"),c.setAttribute("aria-live","polite"),t.title&&(f=l.createElement("div"),f.className="lv-ai-thinking__title",f.textContent=t.title,c.appendChild(f)),t.subtitle&&(u=l.createElement("div"),u.className="lv-ai-thinking__subtitle",u.textContent=t.subtitle,c.appendChild(u));let Se=l.createElement("div");Se.className="lv-ai-thinking__glow",x=l.createElement("span"),x.className="lv-ai-thinking__icon",x.textContent=g.getStageIcon(),Se.appendChild(x),c.appendChild(Se),S=l.createElement("div"),S.className="lv-ai-thinking__stage",S.textContent=g.getStageText(),c.appendChild(S),v=l.createElement("div"),v.className="lv-ai-thinking__timer",v.innerHTML=`已思考 <b>${g.getElapsedSec()}</b> 秒`,c.appendChild(v);let ke=l.createElement("div");ke.className="lv-ai-thinking__progress";let Ye=l.createElement("div");if(Ye.className="lv-ai-thinking__bar",ke.appendChild(Ye),c.appendChild(ke),t.cancelLabel!==!1&&(p=l.createElement("button"),p.type="button",p.id=`lv-ai-thinking-cancel-${++Je}`,p.className="b3-button b3-button--cancel lv-ai-thinking__cancel",p.textContent=t.cancelLabel||"⏹ 取消生成",p.addEventListener("click",I=>{try{I.stopPropagation?.()}catch{}xe()}),c.appendChild(p)),t.replaceContent!==!1)try{e.innerHTML=""}catch{}e.appendChild(c),z();let ce=le(!1),Xe=()=>{c&&ce?.mountedCardReclaimers&&ce.mountedCardReclaimers.delete(c)},Tt=()=>{o||(o=!0,Xe(),m(),g.dispose(),he(c),c=null,V())},Lt=I=>{o||(o=!0,Xe(),m(),g.dispose(),I?.keepDom||(he(c),c=null),V())};return ce?.mountedCardReclaimers&&c&&ce.mountedCardReclaimers.set(c,{wasConnected:ye(c),mountedAt:h.now(),onConnect:z,reclaim:()=>{o||(o=!0,m(),g.dispose(),c=null,V())}}),ee(),{update:I=>{if(!(o||!c)){if(I.title!==void 0){if(!f)if(f=l.createElement("div"),f.className="lv-ai-thinking__title",c.children[0])try{c.insertBefore?.(f,c.children[0])}catch{c.appendChild(f)}else c.appendChild(f);f.textContent=I.title}I.subtitle!==void 0&&(u||(u=l.createElement("div"),u.className="lv-ai-thinking__subtitle",c.appendChild(u)),u.textContent=I.subtitle),I.stageText!==void 0&&(d=I.stageText||null,S&&(S.textContent=d??g.getStageText())),I.stageIcon!==void 0&&(i=I.stageIcon||null,x&&(x.textContent=i??g.getStageIcon())),I.cancelLabel!==void 0&&p&&(p.textContent=I.cancelLabel)}},done:Lt,destroy:Tt,cancel:xe,get signal(){return n.signal},get aborted(){return n.signal.aborted},get element(){return c},tracker:g}}function Qe(e={}){if(ie(),typeof l>"u"||!l.body||typeof l.createElement!="function")return{...te(null,e),get mask(){return null}};if(e.signal?.aborted)return{...te(null,e),get mask(){return null}};let t=String(e.id||"").trim(),n=t;for(;!n||l.getElementById?.(n);)n=`${t||"lv-ai-wait-overlay-mask"}-${++Je}`;let a=l.createElement("div");a.id=n,a.className="lv-ai-wait-mask",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label",e.title||"AI 正在处理"),a.tabIndex=-1;let o=l.createElement("div");o.className="lv-ai-wait-card";let d=l.createElement("div");d.className="lv-ai-wait-card__body",o.appendChild(d),a.appendChild(o);let i=!1,c=!1,f=e.signal,u=null,x=null,S=()=>{if(!c){c=!0;try{e.onCancel?.()}catch{}}},v=()=>{m(),u?.destroy(),S()},p=()=>{if(f){try{f.removeEventListener("abort",v)}catch{}f=void 0}},m=()=>{if(!i){i=!0,p();try{x?.close()}catch{}he(a),ee()}};l.body.appendChild(a);let g=te(d,{scenario:e.scenario,stages:e.stages,defaultIcon:e.defaultIcon,title:e.title,subtitle:e.subtitle,cancelLabel:e.cancelLabel===!1?!1:e.cancelLabel||"⏹ 取消生成",extraClass:e.extraClass,signal:e.signal,onCancel:()=>{m(),S()},replaceContent:!0});u=g;let T=null;e.showCloseButton!==!1&&(T=l.createElement("button"),T.type="button",T.className="lv-ai-wait-card__close",T.setAttribute("aria-label","取消并关闭"),T.setAttribute("title","取消 (Esc)"),T.textContent="✕",T.addEventListener("click",z=>{try{z.stopPropagation?.()}catch{}g.cancel(),m()}),o.appendChild(T)),e.closeOnMaskClick===!0&&Ce(a,()=>{g.cancel(),m()});let N=d.querySelector?.(".lv-ai-thinking__cancel")||T||a;try{x=Ae({id:n,element:a,surfaceStack:C,onDismiss:()=>e.closeOnEsc===!1?"keep":(g.cancel(),m(),!0)});try{N.focus()}catch{}}catch{}if(ee(),f)if(f.aborted)v();else try{f.addEventListener("abort",v,{once:!0})}catch{}return g.aborted&&(m(),g.destroy()),{update:g.update,done:z=>{g.done(z),m()},destroy:()=>{g.destroy(),m()},cancel:()=>{g.cancel(),m()},get signal(){return g.signal},get aborted(){return g.aborted},get element(){return g.element},get mask(){return i?null:a},tracker:g.tracker}}async function _t(e,t){let n=e?.container?te(e.container,e):Qe(e);try{return await t(n.signal,n)}finally{n.done()}}return{version:L,lvEditorChatFallback:Pe,executeAiChatRequest:Oe,queueAiChatRequest:dt,persistSecretToSiyuanSlot:K,getLvAiPresetStages:Re,lvAiJudge:ut,buildAiWaterfallFlowchartHtml:yt,buildAiTierCardsHtml:ht,attachAiHubEventListeners:xt,updateTierStatusBadge:oe,openTier4OutboundConfirmModal:Ve,getPublicFreeExpectedOrigin:me,installLvAiProgressSuppressor:ve,syncLvAiProgressSuppression:ee,beginLvAiWaitSession:Ke,createLvAiProgressTracker:Ge,mountLvAiThinkingCard:te,openLvAiWaitOverlay:Qe,withLvAiWait:_t}}var lt={protocol:210,init:st};try{if(typeof window<"u"){let r=window;r.__LV_KIT_CHUNKS__||(r.__LV_KIT_CHUNKS__={}),r.__LV_KIT_CHUNKS__["lv-kit-ai-hub"]=lt}}catch{}var Zt=lt;return Ot(en);})();
;var __d=lvKitChunkExport&&lvKitChunkExport.default?lvKitChunkExport.default:lvKitChunkExport;if(__d){var __g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(__g){__g.__LV_KIT_CHUNKS__=__g.__LV_KIT_CHUNKS__||{};__g.__LV_KIT_CHUNKS__["lv-kit-ai-hub"]=__d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=__d;}}})();
