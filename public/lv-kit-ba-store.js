/* lv-kit-ba-store v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var on=Object.defineProperty;var zr=Object.getOwnPropertyDescriptor;var Or=Object.getOwnPropertyNames;var Nr=Object.prototype.hasOwnProperty;var qr=(x,c)=>{for(var i in c)on(x,i,{get:c[i],enumerable:!0})},Rr=(x,c,i,ie)=>{if(c&&typeof c=="object"||typeof c=="function")for(let Be of Or(c))!Nr.call(x,Be)&&Be!==i&&on(x,Be,{get:()=>c[Be],enumerable:!(ie=zr(c,Be))||ie.enumerable});return x};var Kr=x=>Rr(on({},"__esModule",{value:!0}),x);var jr={};qr(jr,{createBaStoreChunk:()=>$n,default:()=>Vr});var Fr=`:is(#lv-block-action-store-mask,#lv-block-ai-result-card,.lv-bam){--lv-ba-warn-text:#b45309;--lv-ba-ok-text:#047857;--lv-ba-info-text:#0284c7}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark) :is(#lv-block-action-store-mask,#lv-block-ai-result-card,.lv-bam){--lv-ba-warn-text:#fbbf24;--lv-ba-ok-text:#34d399;--lv-ba-info-text:#38bdf8}
.lv-bam-mobile-mask {
    position: fixed;
    inset: 0;
    z-index: 99996;
    background: rgba(15, 23, 42, 0.28);
    touch-action: none;
}
.lv-bam-group-header {
    padding: 6px 10px 3px;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.02em;
    color: var(--lv-safe-text-muted, #64748b);
    user-select: none;
    flex-shrink: 0;
}
.lv-bam-group-header--danger {
    color: var(--b3-theme-error, #ef4444);
}
.lv-bam-divider {
    height: 1px;
    margin: 5px 6px;
    background: var(--lv-safe-border, rgba(15, 23, 42, 0.12));
    flex-shrink: 0;
}
.lv-bam-badge--pinned {
    font-size: 10px;
    font-weight: 700;
    padding: 1px 6px;
    border-radius: 999px;
    background: rgba(245, 158, 11, 0.16);
    color: var(--lv-ba-warn-text, #d97706);
    flex-shrink: 0;
}
.lv-bam .lv-bam-item:hover,
.lv-bam .lv-bam-item:focus-visible {
    background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 10%, transparent);
    outline: none;
}
.lv-bam .lv-bam-item--danger:hover,
.lv-bam .lv-bam-item--danger:focus-visible {
    background: rgba(239, 68, 68, 0.1);
}
#lv-block-action-store-mask .lv-store-search-clear::after {
    content: "";
    position: absolute;
    inset: -8px;
}
#lv-block-ai-result-card .lv-bai-close-btn,
#lv-block-action-store-mask .lv-custom-close-btn {
    min-width: 36px;
    min-height: 36px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}
#lv-shared-block-capsule.lv-shared-ba-capsule {
    width: 26px;
    height: 26px;
    background: transparent;
    border: none;
    box-shadow: none;
    padding: 0;
    opacity: 0.82;
    transition: opacity 0.15s ease;
}
#lv-shared-block-capsule.lv-shared-ba-capsule::before {
    content: "";
    position: absolute;
    left: -16px;
    top: -6px;
    bottom: -6px;
    width: 16px;
    background: transparent;
    pointer-events: auto;
}
#lv-shared-block-capsule .lv-shared-ba-capsule__trigger {
    position: relative;
    width: 26px;
    height: 26px;
    padding: 0;
    box-sizing: border-box;
    background: var(--b3-theme-surface, #ffffff);
    color: var(--b3-theme-on-surface, #334155);
    border: 1px solid var(--b3-border-color, rgba(15, 23, 42, 0.12));
    border-radius: var(--b3-border-radius, 6px);
    box-shadow: var(--b3-point-shadow, 0 1px 4px rgba(15, 23, 42, 0.12));
    transition: background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease, color 0.15s ease;
}
#lv-shared-block-capsule .lv-shared-ba-capsule__trigger::after {
    content: "";
    position: absolute;
    inset: -6px;
    background: transparent;
    pointer-events: auto;
}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark) #lv-shared-block-capsule .lv-shared-ba-capsule__trigger {
    background: var(--b3-theme-surface, #1e222b);
    color: var(--b3-theme-on-surface, #e2e8f0);
    border-color: var(--b3-border-color, rgba(255, 255, 255, 0.16));
    box-shadow: var(--b3-point-shadow, 0 1px 6px rgba(0, 0, 0, 0.42));
}
#lv-shared-block-capsule .lv-shared-ba-capsule__label,
#lv-shared-block-capsule .lv-shared-ba-capsule__quick-btn {
    display: none;
}
#lv-shared-block-capsule.lv-shared-ba-capsule:hover,
#lv-shared-block-capsule.lv-shared-ba-capsule:focus-within {
    opacity: 1;
    padding: 0;
    background: transparent;
    border-color: transparent;
    box-shadow: none;
}
#lv-shared-block-capsule.lv-shared-ba-capsule:hover .lv-shared-ba-capsule__trigger,
#lv-shared-block-capsule.lv-shared-ba-capsule:focus-within .lv-shared-ba-capsule__trigger {
    background: var(--b3-menu-background, var(--b3-theme-surface, #ffffff));
    border-color: var(--b3-theme-primary, rgba(53, 117, 240, 0.45));
    box-shadow: var(--b3-dialog-shadow, 0 2px 8px rgba(15, 23, 42, 0.16));
}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark) #lv-shared-block-capsule.lv-shared-ba-capsule:hover .lv-shared-ba-capsule__trigger,
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark) #lv-shared-block-capsule.lv-shared-ba-capsule:focus-within .lv-shared-ba-capsule__trigger {
    background: var(--b3-menu-background, var(--b3-theme-surface, #272c37));
}
#lv-shared-block-capsule.lv-shared-ba-capsule:hover .lv-shared-ba-capsule__label,
#lv-shared-block-capsule.lv-shared-ba-capsule:focus-within .lv-shared-ba-capsule__label {
    display: inline;
}
#lv-shared-block-capsule.lv-shared-ba-capsule:hover .lv-shared-ba-capsule__quick-btn,
#lv-shared-block-capsule.lv-shared-ba-capsule:focus-within .lv-shared-ba-capsule__quick-btn {
    display: inline-flex;
}
@media (max-width: 640px), (pointer: coarse) {
    .lv-bam {
        max-width: calc(100vw - 24px) !important;
        max-height: 70dvh !important;
    }
    .lv-bam .lv-bam-item,
    .lv-bam .lv-bam-store-btn {
        min-height: 44px !important;
        padding: 8px 12px !important;
        font-size: 13px !important;
    }
    #lv-shared-block-capsule.lv-shared-ba-capsule {
        padding: 3px 6px;
        gap: 4px;
        opacity: 0.92;
        background: var(--b3-menu-background, var(--b3-theme-surface, #fff));
        border-color: var(--b3-border-color, rgba(128, 128, 128, 0.22));
        box-shadow: var(--b3-dialog-shadow, 0 4px 14px rgba(0, 0, 0, 0.12));
    }
    #lv-shared-block-capsule .lv-shared-ba-capsule__label {
        display: inline;
    }
    #lv-shared-block-capsule .lv-shared-ba-capsule__trigger,
    #lv-shared-block-capsule .lv-shared-ba-capsule__quick-btn {
        display: inline-flex;
        min-height: 44px;
        min-width: 44px;
        justify-content: center;
        padding: 6px 10px;
        font-size: 12.5px;
    }
}
@media (max-width: 640px) {
    #lv-block-ai-result-card {
        left: 12px !important;
        right: 12px !important;
        width: auto !important;
        bottom: max(76px, calc(16px + env(safe-area-inset-bottom, 0px))) !important;
        max-height: 72dvh !important;
    }
    #lv-block-action-store-mask .lv-action-store-modal {
        width: calc(100vw - 12px) !important;
        max-width: calc(100vw - 12px) !important;
        max-height: 94dvh !important;
        border-radius: 14px !important;
        overflow-y: auto !important;
        overflow-x: hidden !important;
    }
    #lv-block-action-store-mask .lv-store-header,
    #lv-block-action-store-mask .lv-store-dblclick-bar,
    #lv-block-action-store-mask .lv-store-pinned-dock,
    #lv-block-action-store-mask .lv-store-filter-bar,
    #lv-block-action-store-mask .lv-store-footer {
        flex-shrink: 0 !important;
    }
    #lv-block-action-store-mask .lv-store-header,
    #lv-block-action-store-mask .lv-store-dblclick-bar,
    #lv-block-action-store-mask .lv-store-pinned-dock,
    #lv-block-action-store-mask .lv-store-filter-bar,
    #lv-block-action-store-mask .lv-store-content,
    #lv-block-action-store-mask .lv-store-footer {
        padding-left: 14px !important;
        padding-right: 14px !important;
        box-sizing: border-box !important;
        max-width: 100% !important;
    }
    #lv-block-action-store-mask .lv-store-header {
        flex-wrap: wrap !important;
        gap: 8px !important;
        padding-top: 12px !important;
        padding-bottom: 10px !important;
    }
    #lv-block-action-store-mask .lv-store-close-btn {
        min-width: 44px !important;
        min-height: 44px !important;
    }
    #lv-block-action-store-mask .lv-store-dblclick-select {
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        min-height: 40px !important;
    }
    #lv-block-action-store-mask .lv-store-dock-slots {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    }
    #lv-block-action-store-mask .lv-store-search-row {
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 8px !important;
    }
    #lv-block-action-store-mask .lv-store-search-input {
        min-height: 40px !important;
        font-size: 16px !important;
        box-sizing: border-box !important;
    }
    #lv-block-action-store-mask .lv-store-status-pills {
        width: 100% !important;
        flex-wrap: wrap !important;
    }
    #lv-block-action-store-mask .lv-store-status-btn {
        flex: 1 1 auto !important;
        min-height: 36px !important;
        text-align: center !important;
    }
    #lv-block-action-store-mask .lv-store-custom-row-main,
    #lv-block-action-store-mask .lv-store-custom-row-type {
        grid-template-columns: 1fr !important;
    }
    #lv-block-action-store-mask .lv-custom-param-box {
        flex-direction: column !important;
    }
    #lv-block-action-store-mask .lv-store-custom-drawer input,
    #lv-block-action-store-mask .lv-store-custom-drawer select {
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        box-sizing: border-box !important;
        min-height: 40px !important;
        font-size: 16px !important;
    }
    #lv-block-action-store-mask .lv-store-content {
        grid-template-columns: 1fr !important;
        padding-top: 12px !important;
        padding-bottom: 12px !important;
        min-height: 240px !important;
        flex: 1 0 auto !important;
        overflow-y: visible !important;
    }
    #lv-block-action-store-mask .lv-action-store-card {
        min-width: 0 !important;
        max-width: 100% !important;
        box-sizing: border-box !important;
    }
    #lv-block-action-store-mask .lv-store-footer {
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 8px !important;
    }
    #lv-block-action-store-mask .lv-store-footer > div {
        flex-wrap: wrap !important;
        justify-content: space-between !important;
    }
    #lv-block-action-store-mask .lv-store-scan-btn,
    #lv-block-action-store-mask .lv-store-reset-btn {
        flex: 1 1 auto !important;
        min-height: 40px !important;
    }
    #lv-block-action-store-mask .lv-store-save-btn {
        width: 100% !important;
        min-height: 44px !important;
    }
}

.lv-bam {
    position: fixed;
    z-index: 99997;
    min-width: 240px;
    max-width: 340px;
    max-height: 68vh;
    overflow-y: auto;
    padding: 6px;
    border-radius: var(--b3-border-radius, 6px);
    background: var(--b3-menu-background, var(--b3-theme-surface, #ffffff));
    color: var(--b3-theme-on-surface, var(--b3-theme-on-background, #222222));
    border: 1px solid var(--b3-border-color, var(--b3-theme-surface-lighter, rgba(128, 128, 128, 0.22)));
    box-shadow: var(--b3-dialog-shadow, 0 4px 14px rgba(0, 0, 0, 0.12));
    font-family: var(--b3-font-family, inherit);
    display: flex;
    flex-direction: column;
    gap: 4px;
    box-sizing: border-box;
}
.lv-bam--dense {
    min-width: 440px;
    max-width: 500px;
}
.lv-bam__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 5px 8px 7px;
    border-bottom: 1px solid var(--b3-border-color, rgba(128, 128, 128, 0.18));
    font-size: 12px;
    font-weight: 600;
    color: var(--b3-theme-on-surface, var(--b3-theme-on-background, #222222));
    flex-shrink: 0;
}
.lv-bam__meta-tag {
    font-size: 11px;
    font-weight: 500;
    color: var(--b3-theme-on-surface-light, var(--b3-theme-on-surface, #6c6c6c));
}
.lv-bam__readonly-tag {
    font-size: 11px;
    color: var(--b3-card-warning-color, #d97706);
    font-weight: 600;
}
.lv-bam__quick-bar {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 10px 8px;
    border-bottom: 1px solid var(--b3-border-color, rgba(128, 128, 128, 0.14));
    overflow-x: auto;
    flex-shrink: 0;
}
.lv-bam__quick-btn {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    border-radius: var(--b3-border-radius, 6px);
    border: 1px solid var(--b3-border-color, rgba(128, 128, 128, 0.22));
    background: transparent;
    color: var(--b3-theme-on-surface, var(--b3-theme-on-background, #222222));
    cursor: pointer;
    font-size: 11.5px;
    line-height: 1.35;
    white-space: nowrap;
    flex-shrink: 0;
}
.lv-bam__quick-btn:hover,
.lv-bam__quick-btn:focus-visible {
    background: var(--b3-list-hover, rgba(128, 128, 128, 0.1));
    outline: none;
}
.lv-bam__kbd-num {
    font-size: 10px;
    color: var(--b3-theme-on-surface-light, var(--b3-theme-on-surface, #6c6c6c));
    opacity: 0.8;
}
.lv-bam__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2px;
    flex-shrink: 0;
}
.lv-bam--dense .lv-bam__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 3px;
}
.lv-bam .lv-bam-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border: none;
    background: transparent;
    color: var(--b3-theme-on-surface, var(--b3-theme-on-background, #222222));
    border-radius: var(--b3-border-radius, 6px);
    cursor: pointer;
    text-align: left;
    font-size: 12.5px;
    font-family: var(--b3-font-family, inherit);
    width: 100%;
    box-sizing: border-box;
}
.lv-bam .lv-bam-item--danger {
    color: var(--b3-theme-error, #d23f31);
}
.lv-bam .lv-bam-item:hover,
.lv-bam .lv-bam-item:focus-visible {
    background: var(--b3-list-hover, rgba(128, 128, 128, 0.1));
    outline: none;
}
.lv-bam .lv-bam-item--danger:hover,
.lv-bam .lv-bam-item--danger:focus-visible {
    background: color-mix(in srgb, var(--b3-theme-error, #d23f31) 10%, transparent);
}
.lv-bam__item-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
}
.lv-bam__item-title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.lv-bam__item-sub {
    font-size: 11px;
    color: var(--b3-theme-on-surface-light, var(--b3-theme-on-surface, #6c6c6c));
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.lv-bam__section-count {
    margin-left: 6px;
    font-size: 10.5px;
    font-weight: 500;
    color: var(--b3-theme-on-surface-light, var(--b3-theme-on-surface, #6c6c6c));
}
.lv-bam__footer {
    padding: 5px 8px 2px;
    border-top: 1px solid var(--b3-border-color, rgba(128, 128, 128, 0.14));
    font-size: 11px;
    color: var(--b3-theme-on-surface-light, var(--b3-theme-on-surface, #6c6c6c));
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-shrink: 0;
}
@media (max-width: 640px), (pointer: coarse) {
    .lv-bam,
    .lv-bam--dense {
        min-width: 240px !important;
        max-width: calc(100vw - 24px) !important;
    }
    .lv-bam--dense .lv-bam__grid {
        grid-template-columns: 1fr !important;
    }
}
`;function $n(x){let c=x.window,i=x.document,ie=x.localStorage,Be=x.navigator||(typeof globalThis<"u"?globalThis.navigator:void 0),ve=x.Date||globalThis.Date,Et=x.fetch,et=x.CustomEvent,He=x.setTimeout,tt=x.clearTimeout,Ke=x.requestAnimationFrame,nt=x.cancelAnimationFrame,In=x.PROTOCOL_VERSION??210,Ie=x.safeNodeContains||((n,e)=>{if(!n||!e||typeof n!="object"||typeof e!="object")return!1;let t=n;if(typeof t.contains!="function")return!1;try{if(typeof Node=="function"){let r=n instanceof Node,o=e instanceof Node;if(r&&!o||!o&&typeof e.nodeType!="number")return!1}else if(typeof e.nodeType!="number")return!1;return!!t.contains(e)}catch{return!1}}),j=x.escapeHtml,Fe=x.lvSurfaceStack,Pn=x.getSharedLaunchpadRegistry,Ve=x.isMobileFrontend,d=x.showMessage,F=x.lvKernelPost,zn=x.mountLvAiThinkingCard,je=x.queryActiveProtyle,an=x.lvConfirm,On=x.lvPrompt,Nn=x.openQuickWorkspaceConfig,be=x.readBlockAssistantEnabled,qn=x.setBlockAssistantEnabledInternal,Ot="lv_block_assistant_custom_actions_v1",At="lv_block_assistant_store_v1",Nt="lv_block_action_store_v1",Pe=x.DEFAULT_DOUBLE_CLICK_ACTION_ID||"morph-block-type",Te=x.DOUBLE_CLICK_ACTION_DISABLED||"none",rt=["morph-block-type","focus-block","copy-block-ref","toggle-block-fold","duplicate-block"],ot=["morph-block-type","focus-block","copy-embed-ref","toggle-block-fold","duplicate-block","native-move-up","native-move-down","insert-block-above","insert-block-below","cut-block","delete-block","copy-block-content","copy-block-ref","copy-plain-text","copy-block-id","edit-card-qa","make-cloze","make-occlusion","make-superblock-card","add-to-deck","to-exam-question","exam-ai-generate","to-glean-library","ghostreader-explain","capture-quote-common","contacts-interaction","bind-checkin-item","add-memo","copy-code-for-snippet","community-mindmap","plugin-pangu-spacing","plugin-convert-punctuation","plugin-database-attr","plugin-wordcount","plugin-table-format","plugin-toc-locate","plugin-mermaid-zoom"],sn=new Set(["plugin-code-run","plugin-calendar-event","plugin-kanban-card","plugin-card-toolbox-qa","plugin-dailynote-append","plugin-image-tools","custom-actions-script"]),qt=n=>{let e=String(n??"").trim();return e==="speedswitch-workbench"?"copy-code-for-snippet":e==="add-checkin-item"?"bind-checkin-item":e},Ne=n=>{let e=String(n??"").trim();if(!e)return Pe;if(e===Te||e==="off"||e==="disabled")return Te;let t=qt(e);return!t||sn.has(t)||t==="delete-block"||t==="cut-block"?Pe:t},Tt=n=>{let e=[];for(let t of n){let r=qt(t);!r||sn.has(r)||e.includes(r)||e.push(r)}return e},ze=null,at=n=>({...n,enabledActionIds:[...n.enabledActionIds],pinnedActionIds:[...n.pinnedActionIds]}),Ue=()=>{if(ze!==null)return at(ze);let n=()=>({version:1,enabledActionIds:[...ot],pinnedActionIds:[...rt],doubleClickActionId:Pe});try{if(typeof ie>"u")return n();let t=ie.getItem(At)||ie.getItem(Nt);if(!t){let o=n();return ze=at(o),o}let r=JSON.parse(t);if(r&&Array.isArray(r.enabledActionIds)&&Array.isArray(r.pinnedActionIds)){let o={...r,enabledActionIds:Tt(r.enabledActionIds),pinnedActionIds:Tt(r.pinnedActionIds),doubleClickActionId:Ne(r.doubleClickActionId)};return ze=at(o),o}}catch{}let e=n();return typeof ie<"u"&&(ze=at(e)),e},Ct=n=>{try{let e=Ue(),t={...n,version:typeof n.version=="number"?n.version:1,enabledActionIds:Tt(Array.isArray(n.enabledActionIds)?n.enabledActionIds:e.enabledActionIds),pinnedActionIds:Tt(Array.isArray(n.pinnedActionIds)?n.pinnedActionIds:e.pinnedActionIds),doubleClickActionId:n.doubleClickActionId!==void 0?Ne(n.doubleClickActionId):e.doubleClickActionId||Pe,updatedAt:ve.now()};ze=at(t),typeof ie<"u"&&(ie.setItem(At,JSON.stringify(t)),typeof c<"u"&&c.dispatchEvent(new et("lv-block-action-store-updated",{detail:t})))}catch{}},Rn=()=>{let n={version:1,enabledActionIds:[...ot],pinnedActionIds:[...rt],doubleClickActionId:Pe};return Ct(n),n},Kn=n=>{try{let e=JSON.parse(n.getItem(Ot)||"null");if(Array.isArray(e)&&e.length>0)return!0}catch{}for(let e of[At,Nt])try{let t=JSON.parse(n.getItem(e)||"null");if(!t||typeof t!="object")continue;if(typeof t.updatedAt=="number"&&t.updatedAt>0||Array.isArray(t.pinnedActionIds)&&JSON.stringify(t.pinnedActionIds)!==JSON.stringify(rt)||Array.isArray(t.enabledActionIds)&&JSON.stringify(t.enabledActionIds)!==JSON.stringify(ot)||typeof t.doubleClickActionId=="string"&&t.doubleClickActionId&&t.doubleClickActionId!==Pe)return!0}catch{}try{let e=JSON.parse(n.getItem("lv_cards_block_action_usage")||"null");if(e&&typeof e=="object"&&!Array.isArray(e)&&Object.keys(e).length>0)return!0}catch{}return!1},it=()=>{try{if(typeof ie>"u")return[];let n=ie.getItem(Ot);if(!n)return[];let e=JSON.parse(n);return Array.isArray(e)?e.filter(t=>t&&(t.actionType==="prefix-suffix"||t.actionType==="attr")):[]}catch{return[]}},Rt=n=>{try{typeof ie<"u"&&ie.setItem(Ot,JSON.stringify(n))}catch{}},st=n=>{(!n||n===At||n===Nt)&&(ze=null),x.invalidateBlockAssistantConfigCache?.(n)},xe=x.sharedBlockActions,Lt=x.blockAssistantOwners,Fn=x.ensureNoticeKitAiHubMounted,oe=x.getCleanBlockText,qe=x.isInsidePluginReviewOrPreviewSubtree,Oe=x.isExcludedBlockAssistElement,Vn=x.isInsideEditorZeroTouchSubtree||(()=>!1),ln=x.cleanupLegacyBlockAssistantDomResidues||(()=>{}),lt=x.promoteListItemPrimaryAnchor||(n=>n||null),_t=x.getLvEcosystemToggles||(()=>({})),cn=x.isIsolatedSettingsOrChildWindow||(()=>!1),ct=x.blockAssistantOpenFns||new Map,jn=x.blockAssistantBadgeProviders||new Map,dn=x.getBlockAssistantLeader||(()=>null),un=x.isReadOnlySafeBlockAction,P=x.queryBlockElementById,ee=(n,e)=>{try{let t=typeof c<"u"?c:null;if(t?.siyuan?.isReadOnly===!0||t?.isReadOnly===!0||t?.siyuan?.config?.readonly===!0||t?.siyuan?.isPublish===!0)return!0;let r=e||(n?P(n):null),o=r?.closest?.(".protyle")||je();if(o&&(o.disabled===!0||o?.model?.editor?.protyle?.disabled===!0||o.getAttribute?.("data-readonly")==="true"||o.classList?.contains?.("protyle--readonly"))||r?.closest?.(".protyle-preview"))return!0;let a=L=>{if(!L)return!1;for(let T of["custom-sy-readonly","custom-siyuan-readonly"]){let z=L.getAttribute?.(T);if(z==="true"||z==="1")return!0}return!1},s=r?.closest?.(".protyle-wysiwyg")||o?.querySelector?.(".protyle-wysiwyg"),l=o?.querySelector?.(".protyle-title");for(let L of[r,s,o,l])if(a(L))return!0;if(Ve())return t?.siyuan?.mobile?.editor?.protyle?.disabled===!0;let f=typeof i<"u"?i.activeElement:null,u=!!(r?.getAttribute?.("contenteditable")==="true"||r?.isContentEditable===!0||r?.querySelector?.('[contenteditable="true"]')),p=!!(f&&Ie(s,f)&&(f.getAttribute?.("contenteditable")==="true"||f.isContentEditable===!0));if(s?.getAttribute?.("contenteditable")==="false"&&!u&&!p||r?.getAttribute?.("contenteditable")==="false"&&!u&&!p)return!0}catch{}return!1},Un=["custom-riff-decks","custom-riff-title","custom-lv-question","custom-lv-answer","custom-card-answer","custom-riff-answer"],pn=n=>{if(!n||typeof n.hasAttribute!="function")return!1;if(n.getAttribute?.("data-flashcard-source")==="true")return!0;for(let e of Un)if(n.hasAttribute(e)){let t=n.getAttribute?.(e);if(t!=null&&String(t).trim()!=="")return!0}return!1},dt=(n,e)=>{let t=lt(e||P(n)),r=t?.getAttribute?.("data-node-id")||n,o=t?.getAttribute?.("data-type")||"",a=t?.getAttribute?.("data-subtype")||"",s=o==="NodeHeading"?"heading":o==="NodeCodeBlock"?"code":o==="NodeMathBlock"?"math":o==="NodeTable"?"table":o==="NodeAttributeView"?"av":o==="NodeList"||o==="NodeListItem"?a==="t"?"task":a==="o"?"ordered-list":"list":o==="NodeBlockquote"?"quote":o==="NodeSuperBlock"?"superblock":o==="NodeDocument"?"document":"paragraph",l=oe(t),f=!!t?.querySelector?.("img"),u=!!t?.querySelector?.("svg"),p=!!(/^(mermaid|echarts|graphviz|plantuml)$/i.test(a)||t?.querySelector?.('[data-subtype="mermaid"], .language-mermaid')),L=pn(t),T=!!(t?.getAttribute?.("fold")==="1"||t?.getAttribute?.("data-fold")==="1"||t?.classList?.contains?.("protyle-wysiwyg--fold")),I=(t?.closest?.(".protyle")||je())?.querySelector?.(".protyle-wysiwyg")?.getAttribute?.("data-doc-id")||void 0;return{blockId:r,docId:I,blockKind:s,rawType:o,subtype:a,cleanText:l,hasText:l.length>0,hasImage:f,hasSvg:u,hasMermaid:p,isDocument:o==="NodeDocument",isCard:L,isAv:s==="av",isFolded:T,isReadOnly:ee(r,t)}},ut=(n,e)=>ir(n,e),Kt=(n,e)=>sr(n,e),Ft=n=>lr(n),Vt=(n,e)=>cr(n,e),ae=x.getBlockAssistantHub,pt=x.removeDetachedBodyPortalById,ft=x.removeDetachedBodyPortalsBySelector,gt=()=>ct.has("siyuan-lv-cards")||!!(typeof i<"u"&&i.getElementById?.("lv-cards-floating-pill")),St="lv-shared-block-capsule",fn=120,Dn=260,Wn=280,Gn=650,Jn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><path d="M17.5 14v7M14 17.5h7" fill="none"/></svg>',bt=()=>{if(Ve()||(typeof c<"u"&&c.innerWidth||1200)<=768)return!0;try{return typeof c<"u"&&typeof c.matchMedia=="function"&&!!c.matchMedia("(pointer: coarse)")?.matches}catch{return!1}},le=null,mt=null,De="",Me=null,U=null,yt=!1,ht=null,vt=null,We=null,we=null,Ce=!1,jt=0,Bt=NaN,gn=NaN,Mt=0,$t=null,Ge=0,xt=()=>{ht!==null&&(tt(ht),ht=null)},Le=()=>{if(vt!==null&&(tt(vt),vt=null),We!==null){try{typeof nt=="function"?nt(We):tt(We)}catch{}We=null}Ce=!1,we=null},me=(n=!1)=>{if(xt(),le){try{Vn(le)||le.remove()}catch{}n&&(le=null,mt=null,De="")}n&&typeof i<"u"&&pt(St),Me=null,U=null},Ht=()=>{if(Le(),me(!0),Bt=NaN,gn=NaN,Mt=0,$t){try{$t()}catch{}$t=null}yt=!1},Qn=n=>{if(!n||n.isConnected===!1||typeof n.closest=="function"&&n.closest(".fn__none"))return!1;if(typeof i<"u"&&i.body){let e=n,t=0;for(;e&&t<64;){if(e.isConnected===!1||e.classList?.contains?.("fn__none"))return!1;if(e===i.body)return!0;e=e.parentElement,t++}if(e!==i.body)return!1}return!0},Je=n=>{if(!n)return null;let e=typeof n.width=="number"?n.width:typeof n.right=="number"&&typeof n.left=="number"?n.right-n.left:0,t=typeof n.height=="number"?n.height:typeof n.bottom=="number"&&typeof n.top=="number"?n.bottom-n.top:0,r=typeof n.top=="number"?n.top:0,o=typeof n.bottom=="number"?n.bottom:r+t,a=typeof n.left=="number"?n.left:0,s=typeof n.right=="number"?n.right:a+e;return{width:e,height:t,top:r,bottom:o,left:a,right:s}},bn=n=>{let e=Je(n);if(!e)return!1;let t=typeof c<"u"&&c.innerHeight||900;return e.width>0&&e.height>0&&e.bottom>24&&e.top<t-24},$e=(n,e)=>{if(!n||typeof n.getAttribute!="function"||!Qn(n)||!n.getAttribute("data-node-id")||n.getAttribute("data-type")==="NodeDocument"||n.id===St||n.classList?.contains?.("lv-shared-ba-capsule")||Oe(n)||qe(n)||n.classList?.contains?.("protyle-title")||n.querySelector?.(":scope > .protyle-title__input"))return!1;if(e?.checkRect&&typeof n.getBoundingClientRect=="function")try{if(!bn(n.getBoundingClientRect()))return!1}catch{return!1}return!0},mn=()=>Ne(Ue().doubleClickActionId),Yn=()=>{if(le)return le;typeof i<"u"&&pt(St);let n=i.createElement("div");n.id=St,n.className="lv-shared-ba-capsule",n.setAttribute("data-lv-shared-capsule","true");let e=i.createElement("button");e.type="button",e.className="lv-shared-ba-capsule__trigger",e.setAttribute("data-role","capsule-trigger"),e.setAttribute("aria-label","小驴块助手"),e.innerHTML=Jn;let t=()=>{if(!be()||gt())return;let r=Me,o=U;if(!r||!o||!$e(o,{checkRect:!0})){me(!1);return}ae().openMenu(r,mt||o)};return e.addEventListener("mousedown",r=>{r.preventDefault(),r.stopPropagation()}),e.addEventListener("click",r=>{if(r.stopPropagation(),xt(),typeof i<"u"&&i.querySelector?.(".lv-bam")){ft(".lv-bam, .lv-bam-mobile-mask"),Ge=0;return}if(Ge>0&&ve.now()-Ge<400){Ge=0;return}if(mn()===Te){t();return}r.detail&&r.detail>=2||(ht=He(()=>{ht=null,t()},180))}),e.addEventListener("dblclick",r=>{r.preventDefault(),r.stopPropagation(),xt(),Ge=0,ft(".lv-bam");let o=Me,a=U;if(!o||!a||!$e(a,{checkRect:!0})){me(!1);return}let s=dt(o,a);Ln(o,s)}),n.appendChild(e),le=n,mt=e,De="",n},Ut=()=>{if(typeof i>"u"||typeof i.querySelectorAll!="function")return!1;try{let n=i.querySelectorAll("dialog[open]");for(let e=0;e<n.length;e++){let t=n[e];if(!(!t||t.hidden===!0||t.style?.display==="none"||t.classList?.contains?.("fn__none")))return!0}}catch{}return!1},Dt=n=>{let e=dn();if(typeof i>"u"||!i.body||!be()||_t().blockAssistantAltBOnly===!0||cn()||gt()||bt()||Ut()||Lt.size===0&&!e||!$e(n)){me(!1);return}let t=n.getAttribute("data-node-id")||"";if(!t){me(!1);return}let r=ee(t,n)?"true":"false";if(Me===t&&U===n&&le?.isConnected&&le.parentElement===i.body&&le.getAttribute?.("data-readonly")===r)return;let o=null;try{if(typeof n.getBoundingClientRect=="function"&&(o=Je(n.getBoundingClientRect()),!bn(o))){me(!1);return}}catch{me(!1);return}let a=typeof c<"u"&&c.innerWidth||1200,s=typeof c<"u"&&c.innerHeight||900;if(o){let w=n.closest?.(".protyle-content")||n.closest?.(".protyle")||n.closest?.(".protyle-wysiwyg"),S=a;if(w&&typeof w.getBoundingClientRect=="function")try{let B=Je(w.getBoundingClientRect());B&&B.width>o.width+16&&(S=Math.min(a,B.right))}catch{}if(S-(o.right+8)<56){me(!1);return}}It(),xt();let l=dt(t,n),f=null;for(let w of jn.values())try{let S=w(t,n);if(S&&(S.isCard||S.dotColor||S.tooltipHint)){f=S,S.isCard&&(l.isCard=!0);break}}catch{}let u=mn(),p=u!==Te?xe.get(u):null,L=p&&p.installed!==!1?`双击：${p.label}`:"双击已关闭",T=Yn();Me=t,U=n,T.setAttribute("data-block-id",t),T.setAttribute("data-readonly",l.isReadOnly?"true":"false"),T.setAttribute("data-is-card",l.isCard?"true":"false");let z=`${l.isReadOnly?"1":"0"}|${l.isCard?"1":"0"}|${f?.tooltipHint||""}|${L}`;De!==z&&(De=z,mt&&mt.setAttribute("title",`${l.isReadOnly?"只读":""}块助手 · ${f?.tooltipHint||(l.isCard?"已制卡":"点击展开菜单")} · ${L}`)),(!T.isConnected||T.parentElement!==i.body)&&i.body.appendChild(T);let I=w=>{let S=Math.max(26,Number(T.offsetWidth)||26),B=Math.max(26,Number(T.offsetHeight)||26),_=Math.max(8,a-S-8),k=Math.max(8,s-B-8),E=(H,ne,R)=>Math.max(ne,Math.min(R,H)),$=E(w?w.right+8:240,8,_),C=E(w?w.top:72,8,k);T.style.transform=`translate3d(${Math.round($)}px, ${Math.round(C)}px, 0)`};if(I(o),!T.__lvHoverPosBound){T.__lvHoverPosBound=!0;let w=()=>{if(!(!U||typeof U.getBoundingClientRect!="function"))try{I(Je(U.getBoundingClientRect()))}catch{}};T.addEventListener("mouseenter",w),T.addEventListener("focusin",w)}},Wt=n=>{if(typeof c>"u"||!n)return;let e=c;if(e.__LV_BA_NATIVE_ACTIVE__?.host===n)return;try{n.addIcons?.('<symbol id="iconLvBa" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M17.5 14v7M14 17.5h7" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>')}catch{}let t=l=>{if(!be())return;let f=l?.protyle||l,u=null,p=z=>{let I=z&&(z.nodeType===1?z:z.parentElement),w=lt(I?.closest?.(".protyle-wysiwyg [data-node-id]"));w&&!Oe(w)&&w.getAttribute("data-type")!=="NodeDocument"&&(u=w)};if(p(f?.toolbar?.range?.startContainer),!u&&typeof i<"u")try{p(i.getSelection?.()?.anchorNode)}catch{}let L=f?.wysiwyg?.element||je()?.querySelector?.(".protyle-wysiwyg");!u&&L?.querySelector&&(u=L.querySelector(".protyle-wysiwyg--select[data-node-id], [data-node-id]:focus-within")||L.querySelector('[data-node-id]:not([data-type="NodeDocument"])')),u=lt(u);let T=u?.getAttribute?.("data-node-id")||"";if(!T||!u){d("请先轻触或选中正文块",1800,"info","块助手");return}ae().openMenu(T,u)},r=typeof n.updateProtyleToolbar=="function"?n.updateProtyleToolbar:null;n.updateProtyleToolbar=function(l){let f=r?r.call(this,l):l,u=Array.isArray(f)?f:Array.isArray(l)?l:[];return be()&&Ve()&&!ct.has("siyuan-lv-cards")&&!u.some(p=>p?.name==="lv-block-assistant")?[...u,{name:"lv-block-assistant",icon:"iconLvBa",tip:"小驴块助手",tipPosition:"n",click:p=>t(p)}]:u};let o=l=>{let f=l?.detail;if(!be()||ct.has("siyuan-lv-cards")||!f?.blockElements?.length)return;let u=f.blockElements[0],p=u?.getAttribute?.("data-node-id");if(!p||!u)return;let L={icon:"iconLvBa",label:"小驴块助手",click:()=>ae().openMenu(p,u)};typeof f.menu?.addItem=="function"?f.menu.addItem(L):Array.isArray(f.menu)&&f.menu.push(L)};try{n.eventBus?.on?.("click-blockicon",o)}catch{}let a=!1,s=()=>{let l=be()&&Ve()&&!ct.has("siyuan-lv-cards");if(l&&!a&&typeof n.addBreadcrumbButton=="function")try{n.addBreadcrumbButton({id:"lv-block-assistant",icon:"iconLvBa",title:"小驴块助手",callback:(f,u)=>t(u)}),a=!0}catch{}else if(!l&&a){try{n.removeBreadcrumbButton?.("lv-block-assistant")}catch{}a=!1}};s(),typeof c?.addEventListener=="function"&&c.addEventListener("lv-block-assistant-toggle",s),e.__LV_BA_NATIVE_ACTIVE__={host:n,cleanup:()=>{if(typeof c?.removeEventListener=="function"&&c.removeEventListener("lv-block-assistant-toggle",s),a){try{n.removeBreadcrumbButton?.("lv-block-assistant")}catch{}a=!1}try{n.eventBus?.off?.("click-blockicon",o)}catch{}if(r)n.updateProtyleToolbar=r;else try{delete n.updateProtyleToolbar}catch{}}}},Xn=n=>{if(typeof c>"u"||!n||typeof n!="object")return;let e=c;Array.isArray(e.__LV_BA_NATIVE_HOSTS__)||(e.__LV_BA_NATIVE_HOSTS__=[]),e.__LV_BA_NATIVE_HOSTS__.includes(n)||e.__LV_BA_NATIVE_HOSTS__.push(n),!e.__LV_BA_NATIVE_ACTIVE__&&(n.eventBus||n.addBreadcrumbButton||n.updateProtyleToolbar||n.app)&&Wt(n)},Zn=n=>{if(typeof c>"u"||!n)return;let e=c,t=Array.isArray(e.__LV_BA_NATIVE_HOSTS__)?e.__LV_BA_NATIVE_HOSTS__:[];if(e.__LV_BA_NATIVE_ACTIVE__?.host===n){try{e.__LV_BA_NATIVE_ACTIVE__.cleanup()}catch{}e.__LV_BA_NATIVE_ACTIVE__=null;for(let r of t)if(r&&r!==n&&(r.eventBus||r.addBreadcrumbButton||r.updateProtyleToolbar||r.app)){Wt(r);break}}},er=()=>{if(typeof c>"u")return;let n=c;if(!(n.__LV_BA_NATIVE_ACTIVE__||!Array.isArray(n.__LV_BA_NATIVE_HOSTS__))){for(let e of n.__LV_BA_NATIVE_HOSTS__)if(e&&(e.eventBus||e.addBreadcrumbButton||e.updateProtyleToolbar||e.app)){Wt(e);break}}},yn=()=>{!yt&&typeof i<"u"&&i.body&&ln({keepStoreDialog:!0});let n=dn();if(typeof i>"u"||!be()||cn()||gt()||Lt.size===0&&!n){Ht();return}if(er(),yt||typeof i.addEventListener!="function")return;ln({keepStoreDialog:!0});let e=()=>jt>0&&ve.now()-jt<Gn,t="#lv-shared-block-capsule, .lv-bam, #lv-block-action-store-mask, #lv-block-type-picker-root",r=_=>{if(!_||typeof _.closest!="function")return null;if(_.closest(t))return U&&$e(U)?U:null;if(Oe(_)||qe(_))return null;let k=lt(_.closest(".protyle-wysiwyg [data-node-id]"));return $e(k)?k:null},o=()=>!!(le?.isConnected&&le.parentElement===i.body),a=()=>{Le(),(o()||U||Me)&&me(!1)},s=()=>{jt=ve.now(),a()},l=(_,k=fn)=>{if(_t().blockAssistantAltBOnly===!0||bt()||Ut()){a();return}if(e())return;if(_){if(_===U&&o()){Ce&&we!==_&&Le();return}}else if(!U&&!o()){Ce&&we!==null&&Le();return}if(Ce&&we===_)return;Le(),Ce=!0,we=_,vt=(typeof c<"u"&&typeof c.setTimeout=="function"?c.setTimeout:He)(()=>{if(vt=null,!Ce||e()||bt()){Ce=!1,we=null,a();return}if(we&&!$e(we)){Ce=!1,we=null,me(!1);return}let $=()=>{if(We=null,!Ce||e()||bt()){Ce=!1,we=null,a();return}let C=we;Ce=!1,we=null,!C||!$e(C)?me(!1):(C!==U||!o())&&Dt(C)};typeof Ke=="function"?We=Ke($):$()},k)},f=_=>{_.target?.closest?.(t)||Le()},u=(_,k)=>{if(!o()||!U||!le||k===U||!$e(U))return!1;let E=_.clientX,$=_.clientY;if(typeof E!="number"||typeof $!="number"||!Number.isFinite(E)||!Number.isFinite($)||typeof U.getBoundingClientRect!="function")return!1;try{let C=Je(U.getBoundingClientRect());if(!C)return!1;let H=typeof le.getBoundingClientRect=="function"?Je(le.getBoundingClientRect()):null,R=!!(H&&H.width>0&&H.width<=60&&H.height>0&&H.height<=60)?H:{left:C.right+8,top:C.top,right:C.right+34,bottom:C.top+26,width:26,height:26},G=Math.min(C.top,R.top),te=Math.max(C.bottom,R.bottom),ye=Math.max(C.right,R.right);if(k&&Ie(k,U)&&$>=G-12&&$<=te+12&&E>=C.left)return!0;let X=E<R.left?R.left-E:E>R.right?E-R.right:0,A=$<R.top?R.top-$:$>R.bottom?$-R.bottom:0;if(X<=24&&A<=24)return!0;if($>=G-14&&$<=te+14&&E>=C.left&&E<=ye+16){if(!k)return!0;let h=ve.now();if(Number.isFinite(Bt)&&Mt>0&&h-Mt<=1500&&E>=Bt-2&&E<=R.right+16)return!0}return!1}catch{return!1}},p=_=>{if(bt()||Ut()){a();return}if(e())return;let k=_;if(k.pointerType&&k.pointerType!=="mouse")return;let E=k.clientX,$=k.clientY,C=typeof E=="number"&&typeof $=="number"&&Number.isFinite(E)&&Number.isFinite($),H=()=>{C&&(Bt=E,gn=$,Mt=ve.now())},ne=k.target;if(ne?.closest?.(t)){Le(),H();return}let R=r(ne);if(o()&&U&&R!==U&&u(k,R)){Le(),H();return}H();let G=!!(R&&o()&&U&&R!==U);l(R,R?G?Dn:fn:Wn)},L=_=>{let k=_,E=k.key||"";if(E==="Escape"){s();return}let $=E==="Shift"||E==="Control"||E==="Alt"||E==="Meta"||E==="CapsLock",C=E==="Backspace"||E==="Delete"||E==="Enter"||E==="ArrowUp"||E==="ArrowDown"||E==="ArrowLeft"||E==="ArrowRight",H=(k.ctrlKey||k.metaKey)&&!$&&/^(x|v|z|y|backspace|delete|enter)$/i.test(E);(C||H||!$&&!k.ctrlKey&&!k.metaKey&&!k.altKey)&&s()},T=()=>{s()},z=_=>{_.target?.closest?.(".lv-bam, #lv-block-action-store-mask, #lv-block-type-picker-root")||a()},I=()=>{a()},w=()=>{De="";let _=U;_?.isConnected&&(Me=null,Dt(_))},S=_=>{if(st(_?.key),!be()){Ht();return}w()},B=[["keydown",L],["beforeinput",T],["input",T],["compositionstart",T],["cut",T],["paste",T],["scroll",z],["touchmove",z],["wheel",z]];i.addEventListener("pointerdown",f,{capture:!0,passive:!0}),i.addEventListener("pointermove",p,{passive:!0});for(let[_,k]of B)i.addEventListener(_,k,{capture:!0,passive:!0});typeof c<"u"&&typeof c.addEventListener=="function"&&(c.addEventListener("scroll",z,{passive:!0}),c.addEventListener("resize",I,{passive:!0}),c.visualViewport?.addEventListener?.("resize",I,{passive:!0}),c.addEventListener("lv-block-action-store-updated",w),c.addEventListener("lv-block-action-config-changed",w),c.addEventListener("storage",S)),$t=()=>{i.removeEventListener("pointerdown",f,!0),i.removeEventListener("pointermove",p);for(let[_,k]of B)i.removeEventListener(_,k,!0);typeof c<"u"&&typeof c.removeEventListener=="function"&&(c.removeEventListener("scroll",z),c.removeEventListener("resize",I),c.visualViewport?.removeEventListener?.("resize",I),c.removeEventListener("lv-block-action-store-updated",w),c.removeEventListener("lv-block-action-config-changed",w),c.removeEventListener("storage",S))},yt=!0},tr=n=>{if(!be()||gt()){me(!1);return}let e=n?P(n):U;e&&$e(e)&&(De="",Me=null,Dt(e))},nr=()=>({wired:yt,mounted:!!(le?.isConnected&&le.parentElement===i.body&&U),activeBlockId:Me,cardsLeaderActive:gt()}),rr=n=>{if(!n||n.defaultPrevented||typeof i>"u"||!be())return;let e=ae();if(!e.leaderPlugin&&Lt.size===0||ct.has("siyuan-lv-cards")||i.getElementById("lv-cards-floating-pill"))return;try{let f=c?.siyuan?.config?.keymap?.editor?.general?.backlinks;if(f&&(typeof f.custom=="string"?f.custom:f.default)==="⌥B")return}catch{}let t=n.target;if(t&&(Oe(t)||qe(t)))return;let r=null,o=je();if(o&&typeof o.querySelector=="function"){let l=typeof o.querySelectorAll=="function"?Array.from(o.querySelectorAll(".protyle-wysiwyg [data-node-id]:focus-within")):[];r=(l.length>0?l[l.length-1]:null)||o.querySelector(".protyle-wysiwyg [data-node-id]:focus-within")||o.querySelector(".protyle-wysiwyg--select[data-node-id]")}if(!r&&typeof c?.getSelection=="function")try{let l=c.getSelection()?.anchorNode,u=(l&&(l.nodeType===1?l:l.parentElement))?.closest?.(".protyle-wysiwyg [data-node-id]");u&&!Oe(u)&&(r=u)}catch{}if(!r&&t&&typeof t.closest=="function"){let l=t.closest(".protyle-wysiwyg [data-node-id]");l&&!Oe(l)&&(r=l)}r=lt(r),r&&Oe(r)&&(r=null);let a=r?.getAttribute?.("data-node-id")||"";if(!a||!r)return;try{n.preventDefault?.()}catch{}let s=i.querySelector(`#lv-shared-block-capsule[data-block-id="${a}"] .lv-shared-ba-capsule__trigger`);e.openMenu(a,s&&s.isConnected!==!1?s:r)},Qe=null,or=()=>{if(Qe){let n=Qe;Qe=null;try{n()}catch{}}pt("lv-block-focus-highlight-overlay")},ar=n=>{if(or(),!n||typeof i>"u"||!i.body||typeof n.getBoundingClientRect!="function")return;let e=n.getBoundingClientRect();if(!e||e.width<=0||e.height<=0)return;let t=i.createElement("div");t.id="lv-block-focus-highlight-overlay",t.style.cssText=`position:fixed;left:${Math.round(e.left)}px;top:${Math.round(e.top)}px;width:${Math.round(e.width)}px;height:${Math.round(e.height)}px;border:2px solid var(--b3-theme-primary,#3575f0);border-radius:6px;pointer-events:none;z-index:99980;`,i.body.appendChild(t);let r=null,o=()=>{r!==null&&(tt(r),r=null),Qe===o&&(Qe=null);try{i.removeEventListener("scroll",o,!0)}catch{}try{c?.removeEventListener?.("scroll",o),c?.removeEventListener?.("resize",o)}catch{}try{t.remove()}catch{}};Qe=o,r=He(o,1200);try{i.addEventListener("scroll",o,{capture:!0,passive:!0}),c?.addEventListener?.("scroll",o,{passive:!0}),c?.addEventListener?.("resize",o,{passive:!0})}catch{}},_e=async n=>{try{if(typeof Be<"u"&&Be?.clipboard?.writeText)return await Be.clipboard.writeText(n),!0}catch{}try{if(typeof i<"u"){let e=i.createElement("textarea");e.value=n,e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none",i.body.appendChild(e),e.select();let t=i.execCommand("copy");return e.remove(),t}}catch{}return!1},Gt=x.sanitizeLvUserError||((n,e="操作未完成，请稍后重试")=>String(n?.msg||n?.message||e)),It=()=>{x.ensureStyles?.(),x.injectChunkStyles?.("lv-kit-ba-store",Fr)};It();async function ir(n,e){try{let o=(await F("/api/block/getBlockKramdown",{id:n}))?.data?.kramdown;if(typeof o=="string"&&o.trim())return o.replace(/\{:[^}]*\}\s*$/g,"").trim()}catch{}if(e)return oe(e);let t=P(n);return oe(t)}function sr(n,e){if(!n||typeof n!="string")return"";let t=[],r=s=>(t.push(s),`@@LV_TOKEN_${t.length-1}@@`),o=n.replace(/(`[^`]+`|\$[^\$]+\$)/g,r);o=o.replace(/(!?\[[^\]]*\]\([^)]+\))/g,r),o=o.replace(/(\(\([0-9a-z\-]+(?:\s+["'][^"']*["'])?\)\))/g,r);let a=e(o);for(let s=t.length-1;s>=0;s--)a=a.replace(`@@LV_TOKEN_${s}@@`,t[s]??"");return a}let Ye=[{id:"paragraph",name:"普通正文",glyph:"¶",shortcut:"0",category:"basic",description:"常规段落文本，清除标题与列表符号",formatMarkdown:n=>n},{id:"task",name:"待办任务",glyph:"☑",shortcut:"T",category:"basic",description:"带复选框的任务清单项 (* [ ])",formatMarkdown:n=>`* [ ] ${n}`},{id:"list",name:"无序列表",glyph:"•",shortcut:"U",category:"basic",description:"圆点项目符号无序列表 (*)",formatMarkdown:n=>`* ${n}`},{id:"ordered-list",name:"有序列表",glyph:"1.",shortcut:"O",category:"basic",description:"递增数字顺序列表 (1.)",formatMarkdown:n=>`1. ${n}`},{id:"h1",name:"一级标题",glyph:"H1",shortcut:"1",category:"heading",description:"最高级别大纲章节标题 (#)",formatMarkdown:n=>`# ${n}`},{id:"h2",name:"二级标题",glyph:"H2",shortcut:"2",category:"heading",description:"核心分区次级标题 (##)",formatMarkdown:n=>`## ${n}`},{id:"h3",name:"三级标题",glyph:"H3",shortcut:"3",category:"heading",description:"小节与知识点标题 (###)",formatMarkdown:n=>`### ${n}`},{id:"h4",name:"四级标题",glyph:"H4",shortcut:"4",category:"heading",description:"细分小标题 (####)",formatMarkdown:n=>`#### ${n}`},{id:"h5",name:"五级标题",glyph:"H5",shortcut:"5",category:"heading",description:"五级辅助段标 (#####)",formatMarkdown:n=>`##### ${n}`},{id:"h6",name:"六级标题",glyph:"H6",shortcut:"6",category:"heading",description:"六级末级段标 (######)",formatMarkdown:n=>`###### ${n}`},{id:"quote",name:"引述高亮",glyph:"❝",shortcut:"Q",category:"container",description:"带侧边线的引文/重点批注块 (>)",formatMarkdown:n=>n.split(/\r?\n/).map(e=>e.trim()?`> ${e}`:">").join(`
`)},{id:"callout",name:"提示块",glyph:"💡",shortcut:"N",category:"container",description:"带高亮背景与图标的提示容器 (> [!NOTE])",formatMarkdown:n=>`> [!NOTE]
> ${n}`},{id:"code",name:"代码块",glyph:"</>",shortcut:"C",category:"container",description:"等宽代码高亮容器 (```)",formatMarkdown:n=>"```\n"+n+"\n```"},{id:"math",name:"数学公式",glyph:"∑",shortcut:"M",category:"container",description:"LaTeX 块级居中数学公式 ($$)",formatMarkdown:n=>`$$
`+n+`
$$`},{id:"superblock",name:"超级块",glyph:"⊞",shortcut:"S",category:"container",description:"将块包装为超级块布局容器 ({{{ ... }}})",formatMarkdown:n=>`{{{
${n}
}}}`}];function lr(n){if(!n||typeof n!="string")return"";let e=n.replace(/\{:[^}]*\}\s*$/g,"").trim(),t=e.match(/^\{\{\{(?:row|col)?\s*\r?\n([\s\S]*?)\r?\n\}\}\}$/);if(t)return Ft((t[1]??"").trim());let r=e.match(/^```[^\r\n]*\r?\n([\s\S]*?)\r?\n?```$/);if(r)return(r[1]??"").trim();let o=e.match(/^\$\$[\s\r\n]*([\s\S]*?)[\s\r\n]*\$\$$/);return o?(o[1]??"").trim():(/^>\s*/m.test(e)&&(e=e.replace(/^>\s*\[![^\]]+\]\s*\r?\n?/i,""),e=e.split(/\r?\n/).map(a=>a.replace(/^>\s?/,"")).join(`
`).trim()),e=e.replace(/^([-*+]\s*\[[ xX]\]\s*)/,""),e=e.replace(/^([-*+]\s+)/,""),e=e.replace(/^(\d+\.\s+)/,""),e=e.replace(/^(#{1,6}\s+)/,""),e.trim())}function cr(n,e){if(n){let t=n.getAttribute("data-type"),r=n.getAttribute("data-subtype");if(t==="NodeSuperBlock")return"superblock";if(t==="NodeHeading")return r&&/^h[1-6]$/i.test(r)?r.toLowerCase():"h1";if(t==="NodeCallout")return"callout";if(t==="NodeBlockquote")return"quote";if(t==="NodeCodeBlock")return"code";if(t==="NodeMathBlock")return"math";let o=n.closest('[data-type="NodeListItem"]');if(o){let a=o.getAttribute("data-subtype");if(o.classList.contains("protyle-action--task")||!!o.querySelector(".protyle-action--task")||a==="t"||n.classList.contains("protyle-action--task"))return"task";if(a==="o")return"ordered-list";if(a==="u")return"list"}}if(e){let t=e.replace(/\{:[^}]*\}\s*$/g,"").trim();if(/^\{\{\{(?:row|col)?\s*\r?\n/.test(t))return"superblock";if(/^```/.test(t))return"code";if(/^\$\$/.test(t))return"math";if(/^>\s*\[!/i.test(t))return"callout";if(/^>\s*/.test(t))return"quote";if(/^#{1,6}\s+/.test(t)){let r=t.match(/^(#{1,6})/);return`h${r&&r[1]?r[1].length:1}`}if(/^[-*+]\s*\[[ xX]\]/.test(t))return"task";if(/^\d+\.\s+/.test(t))return"ordered-list";if(/^[-*+]\s+/.test(t))return"list"}return"paragraph"}async function Jt(n,e,t){let r=Ye.find(a=>a.id===e);if(!r)return!1;let o=t?.showMessageFn||((a,s,l)=>{try{c.siyuan?.showMessage?.(a,s,l)}catch{}});try{let a=P(n);if(ee(n,a))return o("当前文档处于只读状态，已拦截块类型转换",2e3,"info"),!1;let s=a?.closest?.('[data-type="NodeListItem"]'),l=a?.closest?.('[data-type="NodeList"]'),f=["task","list","ordered-list"].includes(e),u=n,p=!1;if(s){let C=l?Array.from(l.querySelectorAll(':scope > [data-type="NodeListItem"]')):[];f?u=s.getAttribute("data-node-id")||n:C.length<=1&&l?u=l.getAttribute("data-node-id")||n:(u=s.getAttribute("data-node-id")||n,p=!0)}let L="";if(t?.readMarkdownFn?L=await t.readMarkdownFn(u):L=await ut(u,a),Vt(a,L)===e)return o(`当前块已经是【${r.name}】`,1800,"info"),!0;let z=Ft(L);!z&&a&&(z=oe(a));let I=r.formatMarkdown(z),w={},S=async C=>{if(!C)return{};if(t?.getBlockAttrsFn)try{return await t.getBlockAttrsFn(C)||{}}catch{return{}}try{let H=await F("/api/attr/getBlockAttrs",{id:C});if(H&&H.code===0&&H.data)return{...H.data}}catch{}return{}},B=s?.getAttribute?.("data-node-id")||"",_=new Set;u&&u!==n&&u!==B&&(_.add(u),Object.assign(w,await S(u))),B&&!_.has(B)&&(_.add(B),Object.assign(w,await S(B))),n&&!_.has(n)&&(_.add(n),Object.assign(w,await S(n)));let k=C=>{if(!(!C||!C.attributes))for(let H of Array.from(C.attributes))(H.name.startsWith("custom-")||["bookmark","name","alias","memo","style"].includes(H.name))&&!w[H.name]&&H.value&&(w[H.name]=H.value)};if(k(s),a!==s&&k(a),s&&a===s&&s.children)for(let C=0;C<s.children.length;C++){let H=s.children[C];if(H?.getAttribute?.("data-type")==="NodeParagraph"){k(H);break}}let E={};for(let[C,H]of Object.entries(w))C!=="id"&&C!=="updated"&&H!=null&&H!==""&&(E[C]=String(H));let $=u;if(p&&l){let C=l.getAttribute("data-node-id")||"",ne=(await F("/api/block/insertBlock",{previousID:C,dataType:"markdown",data:I}))?.data?.[0]?.doOperations?.[0]?.id;if(ne)$=ne,await F("/api/block/deleteBlock",{id:u});else throw new Error("抽离列表项插入新块失败")}else t?.updateBlockFn?await t.updateBlockFn("markdown",I,u):await F("/api/block/updateBlock",{id:u,dataType:"markdown",data:I}),$=u;if(Object.keys(E).length>0)if(t?.setBlockAttrsFn)try{await t.setBlockAttrsFn($,E)}catch{}else try{await F("/api/attr/setBlockAttrs",{id:$,attrs:E})}catch{}return o(`已将块转换为【${r.name}】`,1800,"info"),!0}catch(a){return o(`转换块类型失败: ${Gt(a,"未知原因")}`,2200,"error"),!1}}let Xe=null;function hn(n,e,t,r){if(typeof i>"u")return()=>{};if(Xe){try{Xe()}catch{}Xe=null}let o=i.getElementById("lv-block-type-picker-root");if(o)try{typeof o.__lvClose=="function"?o.__lvClose():o.remove()}catch{}let a=P(n)||(e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:null),s=e&&typeof e.getBoundingClientRect=="function"?e:a,l=Vt(a),f=typeof c<"u"&&(c.innerWidth<=640||Ve()),u=i.createElement("div");u.id="lv-block-type-picker-root",u.style.cssText=`
        position: fixed;
        inset: 0;
        z-index: 99998;
        pointer-events: none;
    `;let p=i.createElement("div");p.className="lv-block-type-picker b3-menu",p.setAttribute("role","dialog"),p.setAttribute("aria-label","转换块类型"),p.style.cssText=`
        position: fixed;
        z-index: 99999;
        pointer-events: auto;
        width: ${f?"min(92vw, 360px)":"340px"};
        max-height: min(85vh, 520px);
        background: var(--b3-theme-surface, #ffffff);
        border: 1px solid var(--b3-theme-surface-lighter, rgba(140, 140, 140, 0.22));
        border-radius: 10px;
        box-shadow: 0 12px 30px -6px rgba(24, 24, 27, 0.16), 0 2px 8px rgba(24, 24, 27, 0.06);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        color: var(--b3-theme-on-surface, #1e293b);
        font-family: var(--b3-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
        animation: lvNoticeFadeIn 0.14s ease-out both;
    `,u.appendChild(p);let L=i.createElement("div");L.style.cssText=`
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px 8px;
        border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
        background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 4%, var(--b3-theme-surface, #fff));
    `;let T=i.createElement("div");T.style.cssText="display: flex; align-items: center; gap: 6px; font-weight: 600; font-size: 13px;",T.innerHTML='<span style="font-size: 14px;">🔄</span><span>转换块类型</span>';let z=i.createElement("button");z.type="button",z.style.cssText=`
        border: none;
        background: transparent;
        cursor: pointer;
        padding: 4px;
        border-radius: 4px;
        color: var(--b3-theme-on-surface-light, #94a3b8);
        font-size: 13px;
        display: flex;
        align-items: center;
        justify-content: center;
    `,z.innerHTML="✕",z.addEventListener("click",()=>$()),L.appendChild(T),L.appendChild(z),p.appendChild(L);let I=i.createElement("div");I.style.cssText="padding: 8px 12px 6px;";let w=i.createElement("input");w.type="text",w.placeholder=f?"过滤块类型…":"过滤类型或按快捷键 (0~6, T, U, Q, C...)",w.style.cssText=`
        width: 100%;
        box-sizing: border-box;
        border: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.15));
        border-radius: 6px;
        padding: 6px 10px;
        font-size: 12px;
        background: var(--b3-theme-background, #f8fafc);
        color: var(--b3-theme-on-surface, #1e293b);
        outline: none;
        transition: border-color 0.15s ease;
    `,w.addEventListener("focus",()=>{w.style.borderColor="var(--b3-theme-primary, #6366f1)"}),w.addEventListener("blur",()=>{w.style.borderColor="var(--b3-theme-surface-lighter, rgba(0,0,0,0.15))"}),I.appendChild(w),p.appendChild(I);let S=i.createElement("div");S.style.cssText=`
        flex: 1;
        overflow-y: auto;
        padding: 4px 8px 8px;
        display: flex;
        flex-direction: column;
        gap: 2px;
    `,p.appendChild(S);let B=A=>{let h=A.target;Ie(p,h)||$()},_=null,k=null,E=!1,$=()=>{if(!E){if(E=!0,Xe===$&&(Xe=null),k!==null){try{tt(k)}catch{}k=null}if(_!==null){try{nt(_)}catch{}_=null}try{u.remove()}catch{}c.removeEventListener("keydown",X,!0),c.removeEventListener("scroll",H,!0),c.removeEventListener("resize",H,!0),c.visualViewport?.removeEventListener?.("resize",H),i.removeEventListener("pointerdown",B,!0)}};u.__lvClose=$,Xe=$;let C=()=>{if(f){let he=c.visualViewport,Ee=c.innerHeight||800,W=he?Math.max(0,Math.round(Ee-(he.height+(he.offsetTop||0)))):0;p.style.top="auto",p.style.bottom=`calc(max(16px, env(safe-area-inset-bottom, 16px)) + ${W}px)`,p.style.maxHeight=he?`${Math.max(200,Math.round(he.height*.72))}px`:"72dvh",p.style.left="50%",p.style.transform="translateX(-50%)";return}if(!s){p.style.top="50%",p.style.left="50%",p.style.transform="translate(-50%, -50%)";return}let A=s.getBoundingClientRect(),h=c.innerWidth||1200,N=c.innerHeight||800,re=Math.max(240,Math.min(360,Number(p.offsetWidth)||340)),D=Math.max(180,Math.min(Math.round(N*.85),Number(p.offsetHeight)||360)),Z=A.bottom+6;Z+D>N-12&&(A.top-D-6>=12?Z=A.top-D-6:Z=Math.max(12,N-D-12));let Q=A.left+re>h-12?A.right-re:A.left,ue=Math.max(12,Math.min(h-re-12,Q));p.style.transform="",p.style.top=`${Math.round(Z)}px`,p.style.left=`${Math.round(ue)}px`},H=A=>{if(!(A&&A.type==="scroll"&&A.target&&Ie(p,A.target))){if(A?.type==="resize"){if(f){C();return}$();return}if(!s||s.isConnected===!1||typeof Ke!="function"){$();return}_===null&&(_=Ke(()=>{if(_=null,!!p.isConnected){try{let h=s.getBoundingClientRect(),N=c.innerHeight||800;if(!h||h.width<=0||h.height<=0||h.bottom<0||h.top>N){$();return}}catch{$();return}C()}}))}};i.addEventListener("pointerdown",B,!0);let ne=async A=>{$(),t?await t(A):await Jt(n,A,r)},R=[...Ye],G=0,te=()=>{S.innerHTML="";let A=w.value.trim().toLowerCase();if(A?R=Ye.filter(N=>N.name.toLowerCase().includes(A)||N.description.toLowerCase().includes(A)||N.shortcut.toLowerCase()===A||N.id.toLowerCase().includes(A)):R=[...Ye],R.length===0){let N=i.createElement("div");N.style.cssText="text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 12px; padding: 24px 0;",N.textContent="未找到匹配的块类型",S.appendChild(N);return}let h="";R.forEach((N,re)=>{if(!A&&N.category!==h){h=N.category;let W=i.createElement("div");W.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #64748b);
                    padding: 6px 6px 2px;
                    letter-spacing: 0.5px;
                `,W.textContent=N.category==="basic"?"基础正文与列表":N.category==="heading"?"大纲层级标题":"结构容器与公式",S.appendChild(W)}let D=i.createElement("button");D.type="button",D.className="lv-morph-item",D.setAttribute("data-morph-type",N.id);let Z=N.id===l,q=re===G;D.style.cssText=`
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 6px 10px;
                border-radius: 6px;
                border: 1px solid ${q?"var(--b3-theme-primary, #6366f1)":"transparent"};
                background: ${q?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 8%, var(--b3-theme-surface))":"transparent"};
                color: var(--b3-theme-on-surface, #1e293b);
                cursor: pointer;
                text-align: left;
                width: 100%;
                box-sizing: border-box;
                transition: all 0.12s ease;
            `,D.addEventListener("mouseenter",()=>{G=re,ye()}),D.addEventListener("click",W=>{W.preventDefault(),W.stopPropagation(),ne(N.id)});let Q=i.createElement("span");Q.style.cssText=`
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 24px;
                height: 24px;
                border-radius: 5px;
                font-size: 12px;
                font-weight: 700;
                background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 12%, var(--b3-theme-surface));
                color: var(--b3-theme-primary, #6366f1);
                flex-shrink: 0;
            `,Q.textContent=N.glyph,D.appendChild(Q);let ue=i.createElement("div");ue.style.cssText="display: flex; flex-direction: column; flex: 1; min-width: 0; gap: 1px;";let he=i.createElement("span");he.style.cssText="font-size: 12px; font-weight: 600; line-height: 1.2;",he.textContent=N.name;let Ee=i.createElement("span");if(Ee.style.cssText="font-size: 11px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;",Ee.textContent=N.description,ue.appendChild(he),ue.appendChild(Ee),D.appendChild(ue),Z){let W=i.createElement("span");W.style.cssText=`
                    font-size: 10px;
                    padding: 1px 5px;
                    border-radius: 4px;
                    background: color-mix(in srgb, #10b981 16%, transparent);
                    color: #059669;
                    font-weight: 600;
                `,W.textContent="当前",D.appendChild(W)}else if(!f&&N.shortcut){let W=i.createElement("span");W.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #94a3b8);
                    border: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.12));
                    border-radius: 4px;
                    padding: 0 4px;
                    line-height: 1.4;
                    background: var(--b3-theme-background, #f1f5f9);
                `,W.textContent=N.shortcut,D.appendChild(W)}S.appendChild(D)})},ye=()=>{S.querySelectorAll(".lv-morph-item").forEach((h,N)=>{let re=N===G;h.style.borderColor=re?"var(--b3-theme-primary, #6366f1)":"transparent",h.style.background=re?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 8%, var(--b3-theme-surface))":"transparent",re&&h.scrollIntoView({block:"nearest"})})};w.addEventListener("input",()=>{G=0,te()});let X=A=>{if(!(A.isComposing||A.keyCode===229)){if(A.key==="Escape"){A.preventDefault(),A.stopPropagation(),$();return}if(!A.ctrlKey&&!A.altKey&&!A.metaKey&&i.activeElement!==w){let h=A.key.toUpperCase(),N=Ye.find(re=>re.shortcut===h);if(N){A.preventDefault(),A.stopPropagation(),ne(N.id);return}}if(A.key==="ArrowDown"){A.preventDefault(),R.length>0&&(G=(G+1)%R.length,ye());return}if(A.key==="ArrowUp"){A.preventDefault(),R.length>0&&(G=(G-1+R.length)%R.length,ye());return}if(A.key==="Enter"){A.preventDefault();let h=R[G];h&&ne(h.id);return}}};return c.addEventListener("keydown",X,!0),c.addEventListener("scroll",H,!0),c.addEventListener("resize",H,!0),c.visualViewport?.addEventListener?.("resize",H,{passive:!0}),i.body.appendChild(u),te(),C(),k=He(()=>{if(k=null,!E)try{w.focus()}catch{}},30),$}let vn=["custom-task-horizon-attr-host-owner","custom-task-horizon-attr-host-updated-at","custom-task-horizon-lifecycle","custom-task-complete-at","custom-completion-time","custom-lv-occasion-id","custom-lv-event-id","custom-lv-checkin","custom-checkin-id"].join("|"),dr=new RegExp(`\\s+(?:data-node-id|${vn})=(?:"[^"]*"|'[^']*')`,"gi"),ur=new RegExp(`\\b(?:id|${vn})=(?:"[^"]*"|'[^']*')`,"gi"),pr=n=>n.replace(/<[^>]+>/g,e=>e.replace(dr,"")),xn=(n,e=!1)=>{let t=n.replace(/\{:[^}]*\}\s*$/g,"").trim(),r=e?ur:/\bid="[^"]*"/g;return t=t.replace(/\{:([^}]*)\}/g,(o,a)=>{let s=String(a||"").replace(r,"").replace(/\s{2,}/g," ").trim();return s?`{: ${s}}`:""}).trim(),t},Qt=async(n,e,t=!1,r=!1)=>{try{let s=(await F("/api/block/getBlockKramdown",{id:n}))?.data?.kramdown;if(typeof s=="string"&&s.trim()){let l=s.replace(/\{:[^}]*\}\s*$/g,"").trim();if(t&&(l=xn(s,r)),l)return l}}catch{}if(e&&typeof e.cleanText=="string"&&e.cleanText.trim())return e.cleanText.trim();let o=P(n);return oe(o)},kn=()=>{[{id:"focus-block",group:"native",label:"聚焦当前块（沉浸专注）",subtitle:"作为临时根文档展开，沉浸编辑当前分支",glyph:"🔍",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","paragraph","quote","code"],execute:async e=>{try{let t=c;t.siyuan?.ws?.send&&t.siyuan.ws.send("openFileById",{id:e,mode:0});let r=P(e);r&&(typeof r.scrollIntoView=="function"&&r.scrollIntoView({behavior:"smooth",block:"center"}),ar(r)),d("已聚焦定位当前块",1800,"info","块助手")}catch{d("聚焦失败",2e3,"error","块助手")}}},{id:"copy-embed-ref",group:"native",label:"复制为嵌入块",subtitle:"生成 {{blockID}} 动态嵌入块语法",glyph:"📦",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["paragraph","heading","table"],execute:async(e,t,r)=>{let o=r&&r.length>1?r:[e],a=o.map(l=>`{{${l}}}`).join(`
`);await _e(a)?d(o.length>1?`已批量复制 ${o.length} 个嵌入块语法`:"已复制嵌入块语法 {{id}}",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"toggle-fold-block",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题与列表块可用，严禁向引述/段落写入脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","list"],excludedBlockKinds:["quote","paragraph","code","table","math"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&(e?.blockKind==="heading"||e?.blockKind==="list"||e?.blockKind==="task"||e?.blockKind==="ordered-list"),execute:async e=>{try{let t=P(e);if(ee(e,t)){d("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let o=t?.getAttribute("data-fold")==="1"||t?.getAttribute("fold")==="1"?"0":"1";await F("/api/attr/setBlockAttrs",{id:e,attrs:{fold:o}}),d(o==="1"?"已收起当前分支":"已展开当前分支",1800,"info","块助手")}catch(t){d(`折叠切换失败: ${t?.message||"未知原因"}`,2e3,"error","块助手")}}},{id:"morph-block-type",group:"native",label:"转换块类型",subtitle:"一键在段落/标题 H1–H6/无序·有序·待办列表/引述/代码块/超级块间切换",glyph:"🔄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["paragraph","task","heading","list","quote","math","superblock"],excludedBlockKinds:["table","code"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&e?.blockKind!=="table"&&e?.blockKind!=="code",execute:async e=>{let t=P(e);if(ee(e,t)){d("当前文档处于只读状态，已拦截块类型转换",1800,"info","块助手");return}let r=typeof i<"u"?i.querySelector(`#lv-shared-block-capsule[data-block-id="${e}"] .lv-shared-ba-capsule__trigger`):null,o=r&&r.isConnected!==!1?r:t;hn(e,o,async a=>{await Jt(e,a)})}},{id:"native-move-up",group:"organization",label:"上移一块（同级排序）",subtitle:"将当前块向上移动一行，重新编排顺序",glyph:"⬆️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let t=P(e);if(ee(e,t)){d("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let r=t?.previousElementSibling,o=r?.getAttribute("data-node-id");if(t&&r&&o){let a=r.previousElementSibling?.getAttribute("data-node-id")||"",s=t.parentElement?.closest("[data-node-id]"),l=t.closest(".protyle")?.querySelector(".protyle-title"),f=t.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",u=s?.getAttribute("data-node-id")||l?.getAttribute("data-node-id")||f,p=await F("/api/block/moveBlock",{id:e,previousID:a,parentID:u});if(p?.code!==0){d(`上移失败: ${p?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已上移当前块",1500,"info","块助手")}else d("已处于同级最上方",1500,"info","块助手")}catch(t){d(`上移失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-move-down",group:"organization",label:"下移一块（同级排序）",subtitle:"将当前块向下移动一行，重新编排顺序",glyph:"⬇️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let t=P(e);if(ee(e,t)){d("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let r=t?.nextElementSibling,o=r?.getAttribute("data-node-id");if(t&&r&&o){let a=t.parentElement?.closest("[data-node-id]"),s=t.closest(".protyle")?.querySelector(".protyle-title"),l=t.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",f=a?.getAttribute("data-node-id")||s?.getAttribute("data-node-id")||l,u=await F("/api/block/moveBlock",{id:e,previousID:o,parentID:f});if(u?.code!==0){d(`下移失败: ${u?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已下移当前块",1500,"info","块助手")}else d("已处于同级最下方",1500,"info","块助手")}catch(t){d(`下移失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-clone-block",group:"organization",label:"原地克隆副本",subtitle:"紧随当前块下方通过 dom 路径复制插入相同副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{if(ee(e)){d("当前文档处于只读状态，已拦截克隆写入",1800,"info","块助手");return}let t="";try{let a=(await F("/api/block/getBlockDOM",{id:e}))?.data?.dom;typeof a=="string"&&a.trim()&&(t=pr(a))}catch{}if(t&&(await F("/api/block/insertBlock",{dataType:"dom",data:t,previousID:e})).code===0){d("已原地克隆副本 (dom)",1800,"info","块助手");return}let r="";try{let a=(await F("/api/block/getBlockKramdown",{id:e}))?.data?.kramdown;typeof a=="string"&&a.trim()&&(r=xn(a,!0))}catch{}if(!r){let o=P(e);r=oe(o)}if(r){let o=await F("/api/block/insertBlock",{dataType:"markdown",data:r,previousID:e});if(o?.code!==0){d(`克隆失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已原地克隆副本",1800,"info","块助手")}else d("未能提取块内容进行克隆",2e3,"error","块助手")}catch(t){d(`克隆失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"copy-block-ref",group:"clipboard",label:"复制块引用",subtitle:"生成 ((id '锚文本')) 语法，多选时输出多行引用",glyph:"🔗",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["heading","paragraph","table"],execute:async(e,t,r)=>{let o=r&&r.length>1?r:[e],a=[];for(let l of o){let f=P(l),u=(oe(f).split(`
`)[0]||"").trim().slice(0,24).replace(/'/g,"’").replace(/\)\)/g,") )");a.push(u?`((${l} '${u}'))`:`((${l}))`)}await _e(a.join(`
`))?d(o.length>1?`已批量复制 ${o.length} 个块引用`:"已复制块引用",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-plain-text",group:"clipboard",label:"复制纯文本",subtitle:"剥离 Markdown 语法标记，提取干净文本至剪贴板",glyph:"📋",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["code","paragraph"],execute:async(e,t,r)=>{let o=r&&r.length>1?r:[e],a=[];for(let l of o){let f=P(l),u=oe(f);u&&a.push(u)}if(a.length===0){d("当前块无纯文本内容可复制（图片块请使用块引用或遮挡制卡）",2200,"info","块助手");return}await _e(a.join(`

`))?d(o.length>1?`已批量复制 ${a.length} 个块的纯文本`:"已复制纯文本",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-block-id",group:"clipboard",label:"复制纯块 ID",subtitle:"提取思源标准 22 位唯一块标识符至剪贴板",glyph:"🆔",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,execute:async(e,t,r)=>{let o=r&&r.length>1?r:[e];await _e(o.join(`
`))?d(o.length>1?`已复制 ${o.length} 个块 ID`:`已复制块 ID: ${e}`,1800,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-block-content",group:"clipboard",label:"复制 Markdown",subtitle:"获取干净 Markdown（剥离尾行 IAL）写入剪贴板，只读文档安全可用",glyph:"📄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!0,installed:!0,isAvailable:e=>!e?.isDocument,execute:async(e,t)=>{try{let r=await Qt(e,t);if(!r){d("当前块无内容可复制",1800,"info","块助手");return}await _e(r)?d("已复制 Markdown",1800,"info","块助手"):d("复制失败",2e3,"error","块助手")}catch(r){d(`复制 Markdown 失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"cut-block",group:"organization",label:"剪切块",subtitle:"先安全复制干净 Markdown 至剪贴板，确认成功后才移除当前块",glyph:"✂️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,t)=>{try{let r=P(e);if(ee(e,r)){d("当前文档处于只读状态，已拦截剪切操作",1800,"info","块助手");return}let o=await Qt(e,t,!0);if(!o){d("未能提取块内容，已保留原块",2e3,"info","块助手");return}if(!await _e(o)){d("剪切失败：剪贴板写入未成功，已保留原块",2200,"error","块助手");return}Le(),me(!1),ft(".lv-bam");let s=await F("/api/block/deleteBlock",{id:e});if(s?.code!==0){d(`剪切失败: ${s?.msg||"内核拒绝删除"}`,2e3,"error","块助手");return}d("已剪切当前块",1800,"info","块助手")}catch(r){d(`剪切失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"duplicate-block",group:"organization",label:"制作副本",subtitle:"剥离旧块 ID 属性并在下方插入干净 Markdown 副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,t)=>{try{let r=P(e);if(ee(e,r)){d("当前文档处于只读状态，已拦截制作副本",1800,"info","块助手");return}let o=await Qt(e,t,!0,!0);if(!o){d("未能提取块内容进行复制",2e3,"error","块助手");return}let a=await F("/api/block/insertBlock",{dataType:"markdown",data:o,previousID:e});if(a?.code!==0){d(`制作副本失败: ${a?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已制作块副本",1800,"info","块助手")}catch(r){d(`制作副本失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-above",group:"native",label:"上方插入块",subtitle:"在当前块正上方插入一个空白段落块",glyph:"⤴️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let t=P(e);if(ee(e,t)){d("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let r=await F("/api/block/insertBlock",{dataType:"markdown",data:"",nextID:e});if(r?.code!==0){d(`上方插入失败: ${r?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已在上方插入新块",1600,"info","块助手")}catch(t){d(`上方插入失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-below",group:"native",label:"下方插入块",subtitle:"在当前块正下方插入一个空白段落块",glyph:"⤵️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let t=P(e);if(ee(e,t)){d("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let r=await F("/api/block/insertBlock",{dataType:"markdown",data:"",previousID:e});if(r?.code!==0){d(`下方插入失败: ${r?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已在下方插入新块",1600,"info","块助手")}catch(t){d(`下方插入失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"toggle-block-fold",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题、列表与超级块可用，排除引述/段落避免写脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,preferredBlockKinds:["heading","list","task","ordered-list","superblock"],excludedBlockKinds:["quote","paragraph","code","table","math"],getDynamicLabel:e=>e?.isFolded?"展开子分支":"折叠子分支",isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&["heading","list","task","ordered-list","superblock"].includes(e?.blockKind||"paragraph"),execute:async e=>{try{let t=P(e);if(ee(e,t)){d("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let r=t?.getAttribute("fold")==="1"||t?.getAttribute("data-fold")==="1";try{let o=await F("/api/attr/getBlockAttrs",{id:e});o?.data&&typeof o.data.fold=="string"&&(r=o.data.fold==="1")}catch{}if(r){let o=await F("/api/block/unfoldBlock",{id:e});if(o?.code!==0){d(`展开失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已展开当前块",1600,"info","块助手")}else{let o=await F("/api/block/foldBlock",{id:e});if(o?.code!==0){d(`折叠失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已折叠当前块",1600,"info","块助手")}}catch(t){d(`折叠切换失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"delete-block",group:"native",label:"删除块",subtitle:"安全隐藏悬浮胶囊并调用内核接口删除当前块（只读文档拦截）",glyph:"🗑️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let t=P(e);if(ee(e,t)){d("当前文档处于只读状态，已拦截删除块",1800,"info","块助手");return}Le(),me(!1),ft(".lv-bam");let r=await F("/api/block/deleteBlock",{id:e});if(r?.code!==0){d(`删除块失败: ${r?.msg||"内核拒绝删除"}`,2e3,"error","块助手");return}d("已删除当前块",1600,"info","块助手")}catch(t){d(`删除块失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"edit-card-qa",group:"study",label:"闪卡制卡 / 属性问答",subtitle:"过 card-entry-gate 校验；属性问答专归闪卡 Alt+Q",glyph:"✏️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",featured:!0,badgeText:"闪卡 · Alt+Q",singleOnly:!0,preferredBlockKinds:["paragraph","quote"],execute:async e=>{let t=c,r=t.xiaolvCards||t.lvCards||t.siyuanCards;if(r&&typeof r.validateCardEntry=="function"){let a=await r.validateCardEntry({blockId:e,type:"edit-card-qa"});if(a&&a.ok===!1){d(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(r&&typeof r.openCardQuestionDialog=="function"){r.openCardQuestionDialog(e);return}ae().openMenu(e,P(e)||i.body)}},{id:"make-cloze",group:"study",label:"挖空制卡",subtitle:"仅存在选区文本时显出，过 card-entry-gate",glyph:"🎯",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",singleOnly:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isDocument&&!!e?.hasSelection&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table",execute:async e=>{let t=c,r=t.xiaolvCards||t.lvCards||t.siyuanCards;if(r&&typeof r.validateCardEntry=="function"){let a=await r.validateCardEntry({blockId:e,type:"make-cloze"});if(a&&a.ok===!1){d(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(r&&typeof r.makeClozeCard=="function"){r.makeClozeCard(e);return}ae().openMenu(e,P(e)||i.body)}},{id:"make-occlusion",group:"study",label:"制作遮挡卡",subtitle:"仅含图片块显出，过 card-entry-gate",glyph:"🖼️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",singleOnly:!0,isAvailable:e=>!!e?.hasImage,execute:async e=>{let t=c,r=t.xiaolvCards||t.lvCards||t.siyuanCards;if(r&&typeof r.validateCardEntry=="function"){let a=await r.validateCardEntry({blockId:e,type:"make-occlusion"});if(a&&a.ok===!1){d(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(r&&typeof r.openOcclusionFlow=="function"){r.openOcclusionFlow(e);return}ae().openMenu(e,P(e)||i.body)}},{id:"make-superblock-card",group:"study",label:"超级块制卡",subtitle:"选中多块一键合并为超级块闪卡并加入卡组（支持已有超级块直入）",glyph:"🧱",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,t,r)=>{if(t?.isReadOnly||ee(e)){d("当前文档处于只读状态，已拦截制卡操作",1800,"info","块助手");return}let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards;if(a&&typeof a.makeSuperblockCard=="function"){await a.makeSuperblockCard(e,r);return}ae().openMenu(e,P(e)||i.body)}},{id:"add-to-deck",group:"study",label:"加入卡组",subtitle:"收录入指定卡组并开启间隔重复复习",glyph:"📚",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!!(e?.isCard||e?.hasCloze||e?.hasQaPattern),execute:async(e,t,r)=>{let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards,s=r&&r.length>1?r:[e];if(a&&typeof a.validateCardEntry=="function"){let f=await a.validateCardEntry({blockId:e,type:"add-to-deck"});if(f&&f.ok===!1){d(f.reason||"已由 card-entry-gate 拦截废卡入组",2200,"info","块助手");return}}if(a&&typeof a.openDeckPicker=="function"){a.openDeckPicker(s);return}ae().openMenu(e,P(e)||i.body)}},{id:"remove-from-deck",group:"study",label:"移出卡组",subtitle:"将当前闪卡从复习卡组中移除（保留正文块）",glyph:"📤",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&!!e?.isCard,execute:async(e,t,r)=>{let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards,s=r&&r.length>1?r:[e];if(a&&typeof a.removeCardsFromDeck=="function"){await a.removeCardsFromDeck(s);try{x.lvBlockAssistant?.refreshCapsule?.(e)}catch{}d(s.length>1?`已将 ${s.length} 张卡片移出卡组`:"已将当前闪卡移出卡组",2e3,"info","块助手");return}ae().openMenu(e,P(e)||i.body)}},{id:"to-exam-question",group:"study",label:"转为小驴试题",subtitle:"提取至小驴考试制卡与出题工坊",glyph:"📝",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",supportsBatch:!0,preferredBlockKinds:["table","paragraph","code"],execute:async(e,t,r)=>{let o=c,a=o.siyuanExam||o.xiaolvExam||o.lvExam,s=r&&r.length>1?r:[e];if(a&&typeof a.extractToQuiz=="function"){let f=0;for(let u of s){let p=P(u),L=oe(p);if(!L)continue;await a.extractToQuiz({text:L,sourceBlockId:u,type:"cloze"})!==!1&&f++}if(f>0){d(s.length>1?`已批量将 ${f} 个块提取至小驴考试制题`:"已提取至小驴考试制题工坊",2200,"info","块助手");return}}ae().openMenu(e,P(e)||i.body)}},{id:"exam-ai-generate",group:"study",label:"AI 智能拟题",subtitle:"苏格拉底导学 AI 深度提炼知识点生成测试",glyph:"🧠",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",singleOnly:!0,execute:async e=>{let t=c,r=t.siyuanExam||t.xiaolvExam||t.lvExam;if(r&&typeof r.extractToQuiz=="function"){let a=P(e),s=oe(a);if(s&&await r.extractToQuiz({text:s,sourceBlockId:e,type:"qa"})!==!1){d("已交给小驴考试 AI 智能拟题",2200,"info","块助手");return}}ae().openMenu(e,P(e)||i.body)}},{id:"to-glean-library",group:"reading",label:"加入拾遗读库",subtitle:"作为精选文献素材存入小驴拾遗剪藏知识库",glyph:"📖",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,preferredBlockKinds:["quote","paragraph"],execute:async e=>{let t=c,r=t.siyuanGlean||t.xiaolvGlean||t.lvGlean,o=P(e),a=oe(o);if(r&&typeof r.ingestClip=="function"&&a)try{let l=(a.split(`
`)[0]||"").trim().slice(0,40)||"精选笔记剪藏",f=await r.ingestClip({blockId:e,title:l,summary:a.slice(0,160)});if(f&&f.ok!==!1){d("已成功加入小驴拾遗读库",2200,"info","块助手");return}}catch{}ae().openMenu(e,o||i.body)}},{id:"ghostreader-explain",group:"reading",label:"AI 伴读解读",subtitle:"消费 Wave 1B lv-ai-hub.runBlockSkill 深度拆解当前段落",glyph:"✨",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,readOnlySafe:!0,execute:async(e,t)=>{let r=c,o=P(e),a=!o&&typeof i<"u"&&typeof i.querySelectorAll=="function"&&Array.from(i.querySelectorAll(`[data-node-id="${e}"]`)).find(B=>!Oe(B)&&!qe(B))||null,s=t?.cleanText&&t.cleanText.trim()||oe(o||a),l=!1,f=null,u=()=>{if(f){try{f.destroy()}catch{}f=null}},p=B=>{if(typeof i>"u"||!i.body)return null;u();try{Fe?.pop?.("lv-block-ai-result-card")}catch{}pt("lv-block-ai-result-card");let _=typeof c<"u"&&(c.innerWidth||1200)<=640,k=i.createElement("div");k.id="lv-block-ai-result-card",k.className="lv-block-ai-result-card",k.setAttribute("role","dialog"),k.style.cssText=`position:fixed;${_?"left:12px;right:12px;width:auto;bottom:max(76px,calc(16px + env(safe-area-inset-bottom,0px)));":"right:24px;bottom:72px;width:min(92vw,420px);"}z-index:99998;max-height:70vh;display:flex;flex-direction:column;background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#0f172a);border:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.16));border-radius:14px;box-shadow:0 20px 50px rgba(15,23,42,0.28);overflow:hidden;font-family:var(--b3-font-family,sans-serif);`,k.innerHTML=`
	                          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-bottom:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));background:color-mix(in srgb,var(--b3-theme-primary,#2563eb) 8%,var(--b3-theme-surface));">
	                            <div style="display:flex;align-items:center;gap:6px;min-width:0;">
	                              <span style="font-size:14px;">✨</span>
	                              <strong style="font-size:13.5px;white-space:nowrap;">${j(B.title)}</strong>
	                              <span class="lv-bai-status" style="font-size:10.5px;padding:1px 7px;border-radius:999px;background:${B.isFallbackOrEmpty?"rgba(245,158,11,0.14)":"rgba(16,185,129,0.14)"};color:${B.isFallbackOrEmpty?"var(--lv-ba-warn-text,#b45309)":"var(--lv-ba-ok-text,#047857)"};font-weight:600;white-space:nowrap;">${j(B.statusText)}</span>
	                            </div>
	                            <button type="button" class="lv-bai-close-btn" aria-label="关闭" style="border:none;background:transparent;cursor:pointer;font-size:15px;color:var(--b3-theme-on-surface-light,#64748b);width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;">✕</button>
	                          </div>
	                          <div class="lv-bai-body" style="padding:12px 14px;overflow-y:auto;font-size:12.5px;line-height:1.65;white-space:pre-wrap;word-break:break-word;">${j(B.bodyText)}</div>
	                          <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:10px 14px;border-top:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));">
	                            ${B.onCancel?'<button type="button" class="lv-bai-cancel-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⏹ 取消生成</button>':""}
	                            ${B.isFallbackOrEmpty?'<button type="button" class="lv-bai-settings-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⚙ 配置 AI 模型</button>':""}
	                            ${B.bodyText&&!B.onCancel?'<button type="button" class="lv-bai-copy-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">📋 复制内容</button>':""}
	                            <button type="button" class="lv-bai-done-btn b3-button" style="padding:4px 12px;font-size:11.5px;border-radius:7px;cursor:pointer;background:var(--b3-theme-primary,#2563eb);color:#fff;border:none;">关闭</button>
	                          </div>
	                        `;let E=null,$=()=>{l=!0;try{E?.()}catch{}E=null;try{Fe?.pop?.("lv-block-ai-result-card")}catch{}u();try{B.onCancel?.()}catch{}try{k.remove()}catch{}};return typeof Fe?.push=="function"&&(E=Fe.push({id:"lv-block-ai-result-card",type:"dialog",layer:"modal",dismiss:()=>($(),!0)})),k.querySelector(".lv-bai-close-btn")?.addEventListener("click",$),k.querySelector(".lv-bai-done-btn")?.addEventListener("click",$),k.querySelector(".lv-bai-cancel-btn")?.addEventListener("click",()=>{try{B.onCancel?.()}catch{}}),k.querySelector(".lv-bai-copy-btn")?.addEventListener("click",()=>{_e(B.bodyText).then(C=>{C&&d("已复制 AI 伴读内容",1600,"info","块助手")})}),k.querySelector(".lv-bai-settings-btn")?.addEventListener("click",()=>{$(),Nn("ai")}),i.body.appendChild(k),{card:k,bodyEl:k.querySelector(".lv-bai-body"),statusEl:k.querySelector(".lv-bai-status")}};if(!s){p({title:"AI 伴读解读",statusText:"无正文内容",bodyText:"当前选中的块暂未提取到可解读的正文文本（如纯图片或空块），请在包含文字的段落或标题块中使用「AI 伴读解读」。",isFallbackOrEmpty:!0});return}let L=r.__LV_AI_HUB__||(typeof globalThis<"u"?globalThis.__LV_AI_HUB__:null)||Fn();if(!L||typeof L.runBlockSkill!="function"){p({title:"AI 伴读解读",statusText:"未配置中枢",bodyText:"尚未检测到可用的在线 AI 模型配置。请前往「小驴罗盘 → ⚙ 设置 → 🤖 AI 调度中枢」配置思源智能体、自填密钥或本地 Ollama。",isFallbackOrEmpty:!0});return}let T=typeof AbortController<"u"?new AbortController:null,z=!1,I="",w=()=>{z=!0,u();try{T?.abort(new DOMException("User cancelled","AbortError"))}catch{T?.abort()}l||p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0})},S=p({title:"AI 伴读解读",statusText:"伴读分析中",bodyText:"",isFallbackOrEmpty:!1,onCancel:w});S?.bodyEl&&(f=zn(S.bodyEl,{scenario:"socratic",compact:!0,title:"✨ 正在通过全生态 AI 调度中枢拆解当前段落",cancelLabel:!1,signal:T?T.signal:void 0,onCancel:w}));try{let B=await L.runBlockSkill({blockId:e,blockType:o?.getAttribute("data-type")||"NodeParagraph",skillId:"ghostreader-explain",focusBlockContent:s,sourcePlugin:"siyuan-glean",signal:T?T.signal:void 0,onChunk:E=>{!E||l||z||T?.signal?.aborted||(u(),I+=E,S?.statusEl&&(S.statusEl.textContent="流式生成中"),S?.bodyEl&&(S.bodyEl.textContent=I))}});if(u(),l||z||T?.signal?.aborted||B?.outcome?.cancelReason||B?.meta?.errorReason==="aborted"){!l&&!z&&p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}let k=((Array.isArray(B?.blocks)?B.blocks.find(E=>E&&typeof E.text=="string"&&E.text.trim()):null)?.text||I||B?.headline||"").trim();if(B?.state==="done"&&k){let E=B?.meta?.model||B?.meta?.provider||"AI 已完成";p({title:"AI 伴读解读",statusText:String(E),bodyText:k,isFallbackOrEmpty:!1})}else{let E=`当前未配置可用在线 AI 模型（或处于离线状态），以下为未落盘的本地启发式参考提要：

`+(k||"暂未生成解读内容，请在「AI 调度中枢」完成模型配置后重试。");p({title:"AI 伴读解读",statusText:"未配置/离线",bodyText:E,isFallbackOrEmpty:!0})}}catch(B){if(u(),l)return;if(z||T?.signal?.aborted){p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}p({title:"AI 伴读解读",statusText:"调用失败",bodyText:`AI 伴读未能完成（${Gt(B,"请检查模型配置或网络连接")}）。可点击下方「⚙ 配置 AI 模型」检查渠道设置。`,isFallbackOrEmpty:!0})}}},{id:"capture-quote-common",group:"reading",label:"存为金句资产",subtitle:"调用 common.captureQuote 沉淀为常用模块台账",glyph:"💡",sourceType:"ecosystem",sourcePlugin:"小驴常用",sourcePluginId:"xiaolv-common",requiresPlugin:"xiaolv-common",preferredBlockKinds:["quote","paragraph"],execute:async e=>{let t=c,r=t.xiaolvCommon||t.lvCommon,o=P(e),a=oe(o);if(r&&typeof r.captureQuote=="function"&&a)try{await r.captureQuote({quote:a,sourceBlockId:e}),d("已通过 captureQuote 将金句存入小驴常用语资产库",2200,"info","块助手");return}catch{}ae().openMenu(e,o||i.body)}},{id:"contacts-interaction",group:"reading",label:"记一笔人脉互动",subtitle:"搜索联系人并经用户显式确认后记入互动记录",glyph:"👤",sourceType:"ecosystem",sourcePlugin:"小驴人脉",sourcePluginId:"siyuan-contacts",requiresPlugin:"siyuan-contacts",execute:async e=>{let t=c,r=t.siyuanContacts||t.xiaolvContacts||t.lvContacts,o=P(e),a=oe(o);if(r&&typeof r.searchPeople=="function"&&a)try{let l=a.slice(0,24).replace(/[\r\n\t]/g," ").trim(),f=await r.searchPeople(l);if(f&&f.length>0&&typeof r.recordInteraction=="function"){let u=f[0];if(!await an("确认记入人脉互动",`是否为「${u.name}」记入一条关联互动记录？（严禁未经确认静默写入）`)){d("已取消写入人脉互动",1600,"info","块助手");return}let L=I=>String(I).padStart(2,"0"),T=new ve,z=`${T.getFullYear()}-${L(T.getMonth()+1)}-${L(T.getDate())}`;await r.recordInteraction([u.docId],{ref:`((${e}))`,note:a.slice(0,120),date:z}),d(`小驴人脉：已为「${u.name}」记入一笔互动记录`,2400,"info","块助手");return}}catch{}ae().openMenu(e,o||i.body)}},{id:"bind-checkin-item",group:"time",label:"设为打卡项",subtitle:"双向绑定笔记锚点，纳入每日打卡习惯追踪",glyph:"⏱️",sourceType:"ecosystem",sourcePlugin:"小驴打卡",sourcePluginId:"siyuan-checkin",requiresPlugin:"siyuan-checkin",supportsBatch:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let t=c,r=t.siyuanCheckin||t.xiaolvCheckin||t.lvCheckin,o=P(e),a=oe(o);if(r&&typeof r.createItemFromBlock=="function"&&a)try{let l=(a.split(`
`)[0]||"").trim().slice(0,40)||"笔记打卡",f=!!(o?.closest('[data-type="NodeListItem"][data-subtype="t"]')||o?.classList.contains("protyle-action--task"));await r.createItemFromBlock({blockId:e,name:l,icon:"⏱️",priority:f?"pinned":"normal"}),d(`已成功绑定打卡项「${l}」`,2200,"info","块助手");return}catch{}ae().openMenu(e,o||i.body)}},{id:"add-memo",group:"time",label:"记为日常备忘",subtitle:"沉淀为小驴管家日程（单写，首行 <= 60 字）",glyph:"⏰",sourceType:"ecosystem",sourcePlugin:"小驴管家",sourcePluginId:"siyuan-home",requiresPlugin:"siyuan-home",singleOnly:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let t=c,r=t.siyuanHome||t.xiaolvHome||t.lvHome,o=P(e),a=oe(o);if(r&&typeof r.addMemo=="function"&&a)try{let l=(a.split(`
`)[0]||"").trim().slice(0,60),f=L=>String(L).padStart(2,"0"),u=new ve,p=`${u.getFullYear()}-${f(u.getMonth()+1)}-${f(u.getDate())}`;await r.addMemo(l,p),d("已记入小驴管家今日备忘",2200,"info","块助手");return}catch{}ae().openMenu(e,o||i.body)}},{id:"copy-code-for-snippet",group:"native",label:"复制代码供雷切",subtitle:"仅对代码块显隐，本地复制代码片段（不触碰 /api/snippet/*）",glyph:"⚡",sourceType:"ecosystem",sourcePlugin:"小驴雷切",sourcePluginId:"siyuan-speed-switch",requiresPlugin:"siyuan-speed-switch",preferredBlockKinds:["code"],isAvailable:e=>e?.blockKind==="code",execute:async e=>{let t=P(e),r=oe(t);if(!r){d("当前代码块内容为空",1800,"info","块助手");return}await _e(r)&&d("已本地复制代码块正文，可在雷切中按需粘贴",2400,"info","块助手")}},{id:"community-mindmap",group:"community",label:"切换思维导图模式",subtitle:"为当前列表/大纲块注入导图属性，以脑图模式展开",glyph:"🧠",sourceType:"community",sourcePlugin:"思维导图",sourcePluginId:"sy-mindmap",requiresPlugin:"mindmap",singleOnly:!0,preferredBlockKinds:["list","heading"],isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="list"||e?.blockKind==="heading"),execute:async e=>{try{if(ee(e)){d("当前文档处于只读状态，已拦截导图切换",1800,"info","块助手");return}let o=(await F("/api/attr/getBlockAttrs",{id:e}))?.data?.["custom-sy-list-mindmap"]==="true"?"false":"true";await F("/api/attr/setBlockAttrs",{id:e,attrs:{"custom-sy-list-mindmap":o}}),d(o==="true"?"已开启当前块思维导图视图":"已恢复常规大纲排版",1800,"info","块助手")}catch(t){d(`导图切换失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-pangu-spacing",group:"organization",label:"中英文加空格（盘古排版）",subtitle:"规范段落排版，中西文混排自动补齐空格",glyph:"␣",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,t,r)=>{if(ee(e)){d("当前文档处于只读状态，已拦截排版改写",1800,"info","块助手");return}let o=r&&r.length>1?r:[e],a=0;try{for(let s of o){let l=P(s),f=l?.getAttribute("data-type");if(f==="NodeCodeBlock"||f==="NodeMathBlock"||f==="NodeHTMLBlock"||f==="NodeTable")continue;let u=await ut(s,l);if(!u)continue;let p=Kt(u,L=>L.replace(/([\u4e00-\u9fa5])([a-zA-Z0-9])/g,"$1 $2").replace(/([a-zA-Z0-9])([\u4e00-\u9fa5])/g,"$1 $2"));p!==u&&(await F("/api/block/updateBlock",{id:s,dataType:"markdown",data:p}),a++)}o.length>1?d(`批量排版完成：已优化 ${a}/${o.length} 个块的中英文空格`,2200,"info","块助手"):a>0?d("排版优化：已补充中英文空格",1800,"info","块助手"):d("当前文本排版已非常规范，无需加空格",1500,"info","块助手")}catch(s){d(`排版失败: ${s?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-convert-punctuation",group:"organization",label:"标点符号全半角纠错",subtitle:"将中文语境中的半角逗号句号自动修正为全角",glyph:"，",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,t,r)=>{if(ee(e)){d("当前文档处于只读状态，已拦截标点改写",1800,"info","块助手");return}let o=r&&r.length>1?r:[e],a=0;try{for(let s of o){let l=P(s),f=l?.getAttribute("data-type");if(f==="NodeCodeBlock"||f==="NodeMathBlock"||f==="NodeHTMLBlock"||f==="NodeTable")continue;let u=await ut(s,l);if(!u)continue;let p=Kt(u,L=>L.replace(/([\u4e00-\u9fa5]),/g,"$1，").replace(/([\u4e00-\u9fa5])\./g,"$1。").replace(/([\u4e00-\u9fa5]);/g,"$1；").replace(/([\u4e00-\u9fa5]):/g,"$1："));p!==u&&(await F("/api/block/updateBlock",{id:s,dataType:"markdown",data:p}),a++)}o.length>1?d(`批量纠错完成：已规范化 ${a}/${o.length} 个块的标点符号`,2200,"info","块助手"):a>0?d("已完成标点符号全角规范化",1800,"info","块助手"):d("当前段落标点符号已符合中文规范",1500,"info","块助手")}catch(s){d(`标点纠错失败: ${s?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-database-attr",group:"organization",label:"编辑结构化属性",subtitle:"查看并快速调整当前块的原生自定义属性与标签",glyph:"🏷️",sourceType:"community",sourcePlugin:"属性增强",sourcePluginId:"siyuan-database",requiresPlugin:"database",isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="av"||!!(e?.isAv||e?.hasAv)),execute:async e=>{try{let t=P(e),r=await F("/api/attr/getBlockAttrs",{id:e}),o=Object.keys(r?.data||{}),a=t?.querySelector?.(".protyle-attr");a&&a.click(),d(`当前块包含 ${o.length} 项属性（已聚焦属性栏）`,2200,"info","块助手")}catch{d("查询属性失败",2e3,"error","块助手")}}},{id:"plugin-wordcount",group:"organization",label:"统计当前块与子块字数",subtitle:"计算当前块及所属下级的所有中英文字数与字符数",glyph:"🔢",sourceType:"community",sourcePlugin:"字数统计",sourcePluginId:"siyuan-wordcount",requiresPlugin:"wordcount",supportsBatch:!0,execute:(e,t,r)=>{let o=r&&r.length>1?r:[e],a=0,s=0;for(let l of o){let f=P(l),u=oe(f);a+=u.replace(/\s+/g,"").length,s+=(u.match(/[\u4e00-\u9fa5]|[a-zA-Z0-9]+/g)||[]).length}o.length>1?d(`多选字数统计（${o.length} 块）：共 ${a} 字符 · 约 ${s} 词`,2800,"info","块助手"):d(`字数统计：共 ${a} 字符 · 约 ${s} 词`,2400,"info","块助手")}},{id:"plugin-table-format",group:"organization",label:"格式化表格排版",subtitle:"自动规范 Markdown 表格各列对齐与管道符间距",glyph:"▦",sourceType:"community",sourcePlugin:"表格排版",sourcePluginId:"siyuan-plugin-markdown-table",requiresPlugin:"table",preferredBlockKinds:["table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind==="table",execute:async e=>{try{let t=P(e);if(ee(e,t)){d("当前文档处于只读状态，已拦截表格修改",1800,"info","块助手");return}let r=t?.querySelector("table");if(!r){d("当前块不是表格",1800,"info","块助手");return}let o=Array.from(r.rows);if(o.length===0)return;let a=[];o.forEach(f=>{Array.from(f.cells).forEach((u,p)=>{a[p]=Math.max(a[p]||0,(u.textContent||"").trim().length)})});let s=[];o.forEach(f=>{Array.from(f.cells).forEach((u,p)=>{let L=Math.max(64,(a[p]||4)*14);s.length<=p&&s.push(L)})});let l=await F("/api/attr/setBlockAttrs",{id:e,attrs:{"custom-table-col-widths":s.join(",")}});if(l?.code!==0){d(`表格优化失败: ${l?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已规范化表格列宽并持久化排版",1800,"info","块助手")}catch{d("表格优化处理失败",2e3,"error","块助手")}}},{id:"plugin-toc-locate",group:"native",label:"在大纲树中高亮定位",subtitle:"在大纲面板中迅速平滑滚动并高亮当前标题项",glyph:"📑",sourceType:"community",sourcePlugin:"浮动大纲",sourcePluginId:"siyuan-plugin-toc",requiresPlugin:"toc",preferredBlockKinds:["heading"],isAvailable:e=>e?.blockKind==="heading",execute:async e=>{let t=typeof e=="string"?e.trim():String(e??"").trim(),r=s=>typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(s):String(s).replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n\f\0]/g,""),a=(s=>{if(!s||typeof i>"u"||typeof i.querySelectorAll!="function")return null;let l=r(s),f=[`.sy__outline [data-node-id="${l}"]`,`.sy__outline [data-id="${l}"]`,`.protyle-outline [data-node-id="${l}"]`,`.protyle-outline [data-id="${l}"]`,`.b3-list--outline [data-node-id="${l}"]`,`.b3-list--outline [data-id="${l}"]`,`[data-node-id="${l}"].protyle-outline__item`].join(", "),u=[];try{u=Array.from(i.querySelectorAll(f))}catch{return null}return u.find(p=>{if(!p)return!1;let L=p.getAttribute?.("data-node-id"),T=p.getAttribute?.("data-id");if(L!==s&&T!==s||p.closest?.('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"], [contenteditable=""]')||qe(p))return!1;let z=p.closest?.(".sy__outline, .protyle-outline, .b3-list--outline")||null,I=!!p.classList?.contains?.("protyle-outline__item");if(!z&&!I||z&&z.closest?.("[data-node-id]"))return!1;let w=p.parentElement?.closest?.("[data-node-id]")||null;if(w){if(!z)return!1;let S=I||!!p.classList?.contains?.("b3-list-item"),B=!!(w.classList?.contains?.("protyle-outline__item")||w.classList?.contains?.("b3-list-item"));if(!S||!B||!Ie(z,w))return!1}return!0})||null})(t);a?(typeof a.scrollIntoView=="function"&&a.scrollIntoView({behavior:"smooth",block:"center"}),a.classList.add("b3-list-item--focus"),He(()=>a.classList.remove("b3-list-item--focus"),1500),d("已在大纲树中高亮定位",1600,"info","块助手")):d(`已锁定大纲节点 ((${e}))`,1800,"info","块助手")}},{id:"plugin-mermaid-zoom",group:"organization",label:"查看与导出图表",subtitle:"以高清矢量模式浏览并导出当前 Mermaid / 图表代码块",glyph:"📊",sourceType:"community",sourcePlugin:"图表增强",sourcePluginId:"siyuan-mermaid",requiresPlugin:"mermaid",isAvailable:e=>{if(e?.blockKind==="math")return!1;if(e?.hasMermaid)return!0;let t=e?.blockId||e?.id;if(t&&typeof i<"u"){let r=P(String(t));if(r){let o=r.getAttribute("data-type");if(o==="NodeMathBlock")return!1;let a=(r.getAttribute("data-subtype")||"").toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)$/i.test(a))return!0;if(o==="NodeCodeBlock"){let s=(r.querySelector(".protyle-action__language")?.textContent||r.textContent||"").trim().toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)\b/.test(s))return!0}if(r.querySelector('[data-subtype="mermaid"], [data-subtype="echarts"], [data-subtype="graphviz"], [data-subtype="plantuml"], .language-mermaid, .language-echarts, .language-graphviz, .language-plantuml'))return!0}}return!!(e?.hasSvg&&e?.blockKind==="code")},execute:async e=>{let r=P(e)?.querySelector("svg");if(r){let o=new XMLSerializer().serializeToString(r),a=new Blob([o],{type:"image/svg+xml;charset=utf-8"}),s=URL.createObjectURL(a);c.open(s,"_blank"),He(()=>URL.revokeObjectURL(s),1e4),d("已在新窗口放大查看 Mermaid 矢量图",2e3,"info","块助手")}else d("当前块未渲染出图表",1800,"info","块助手")}}].forEach(e=>{x.customRegisteredActionIds?.has?.(e.id)||xe.set(e.id,e)})};kn();let Yt=n=>{if(n.actionType==="script")throw new Error("Wave 1C 已清退自定义 JS 脚本动作，仅支持声明式前后缀与属性写");let e={id:n.id,group:n.group||"community",label:n.label,subtitle:n.subtitle||"用户自定义块动作",glyph:n.glyph||"⚡",sourceType:"custom",sourcePlugin:"自定义动作",installed:!0,isAvailable:t=>!t?.isReadOnly,execute:async t=>{try{if(ee(t)){d("当前文档处于只读状态，已拦截自定义写入",1800,"info","块助手");return}if(n.actionType==="prefix-suffix"){let r=P(t),o=await ut(t,r),a=o.match(/^(\#{1,6}\s+|\>\s+|[-*+]\s*\[[ xX]\]\s+|[-*+]\s+)/),s=a?a[1]:"",l=s?o.slice(s.length):o,f=`${s}${n.prefix||""}${l}${n.suffix||""}`;await F("/api/block/updateBlock",{id:t,dataType:"markdown",data:f}),d("已执行自定义前后缀排版",1800,"info","块助手")}else if(n.actionType==="attr"&&n.attrKey){let r=n.attrKey.trim(),o=/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(r)?r:`custom-${r.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`;await F("/api/attr/setBlockAttrs",{id:t,attrs:{[o]:n.attrValue||"1"}}),d(`已写入自定义块属性 ${o}`,1800,"info","块助手")}}catch(r){d(`执行自定义动作失败: ${r?.message||"未知"}`,2200,"error","块助手")}}};return xe.set(e.id,e),e};it().forEach(e=>Yt(e));let wn=5e3,Pt=0,Xt="",En="",An=0,fr=new Set(["plugin-pangu-spacing","plugin-convert-punctuation","plugin-wordcount","plugin-table-format","plugin-toc-locate","plugin-mermaid-zoom","plugin-database-attr"]),gr=()=>{let n=typeof c<"u"?c:null,e=n?.siyuan?.ws?.app?.plugins,t=new Set;if(Array.isArray(e))for(let s of e){if(s?.isUnloaded||s?.unloaded||s?.disposing)continue;let l=String(s?.name||s?.id||"").trim();l&&t.add(l)}for(let s of Lt){let l=String(s||"").trim();l&&t.add(l)}if(n){try{let s=Pn();for(let l of s.keys()){let f=String(l||"").trim().toLowerCase();f&&f!=="siyuan-exoskeleton"&&f!=="exoskeleton"&&f!=="siyuan-quickgate"&&f!=="quickgate"&&t.add(String(l).trim())}}catch{}(n.xiaolvCards||n.lvCards||n.siyuanCards)&&t.add("siyuan-lv-cards"),(n.siyuanExam||n.xiaolvExam||n.lvExam)&&t.add("siyuan-exam"),(n.siyuanGlean||n.xiaolvGlean||n.lvGlean)&&t.add("siyuan-glean"),(n.xiaolvCommon||n.lvCommon)&&t.add("xiaolv-common"),(n.siyuanContacts||n.xiaolvContacts||n.lvContacts)&&t.add("siyuan-contacts"),(n.siyuanCheckin||n.xiaolvCheckin||n.lvCheckin)&&t.add("siyuan-checkin"),(n.siyuanHome||n.xiaolvHome||n.lvHome)&&t.add("siyuan-home"),(n.siyuanSpeedSwitch||n.xiaolvSpeedSwitch||n.lvSpeedSwitch)&&t.add("siyuan-speed-switch")}let r=Array.isArray(e)||t.size>0,o=Array.isArray(e)?e.map(s=>String(s?.name||s?.id||"")).join("|"):"",a=Array.from(t).sort().join(",");return{w:n,plugins:e,installedPluginIds:t,hasKnownPluginEnv:r,appFingerprint:o,ownersFingerprint:a}},kt=(n=!1)=>{try{let{plugins:e,installedPluginIds:t,hasKnownPluginEnv:r,appFingerprint:o,ownersFingerprint:a}=gr(),s=ve.now();if(!n&&Pt>0&&s-Pt<wn&&o===Xt&&a===En)return Array.from(xe.values());for(let l of xe.values())if(l.sourceType==="native"||l.sourceType==="custom"||fr.has(l.id))l.installed=!0;else if(l.sourceType==="ecosystem"){let f=l.requiresPlugin||l.sourcePluginId;l.installed=r&&f?t.has(f):!0}else if(l.sourceType==="community"){let f=l.requiresPlugin||l.sourcePluginId||"";if(f&&Array.isArray(e)){let u=new RegExp(f.replace(/siyuan-plugin-|sy-/g,""),"i");l.installed=Array.from(t).some(p=>u.test(p))}else l.installed=!0}if(Array.isArray(e))for(let l of e){let f=String(l.name||l.id||""),u=String(l.displayName||l.name||f);if(!/^(siyuan-(lv-cards|exam|glean|checkin|home|contacts|speed-switch)|xiaolv-common)$/.test(f)&&Array.isArray(l.commands))for(let p of l.commands){if(!p||!p.langKey)continue;let L=String(p.langKey).toLowerCase(),T=String(p.langText||"").toLowerCase();if(/setting|config|reload|about|version|theme|window|dock|toggle|help|update|market|sidebar|workspace|tab|layout|fullscreen|export-all|sync|backup/i.test(L)||/设置|配置|关于|主题|重载|窗口|侧栏|全屏|帮助|更新|集市|备份|同步/i.test(T)||!(/块|段落|选择|选区|文字|列表|表格|代码|公式|引用|行|block|select|format|trans|pangu|table|code|math|attr|cloze|card|quiz|qa/i.test(`${L} ${T}`)||/doAction|do-action/i.test(L)))continue;let I=`plugin-cmd:${f}:${p.langKey}`,w=async S=>{try{typeof p.callback=="function"?p.callback(S):d(`已触发插件【${u}】命令: ${p.langText||p.langKey}`,2e3,"info","块助手")}catch(B){d(`执行插件命令失败: ${B?.message||"未知"}`,2e3,"error","块助手")}};if(xe.has(I)){let S=xe.get(I);S&&(S.installed=!0,S.label=p.langText||p.langKey,S.execute=w)}else{let S={id:I,group:"community",label:p.langText||p.langKey,subtitle:`[${u}] 快捷命令`,glyph:"🔌",sourcePlugin:u,sourcePluginId:f,sourceType:"plugin-discovery",installed:!0,enabledByDefault:!1,isPinnedByDefault:!1,execute:w};xe.set(I,S)}}}Pt=s,Xt=o,En=a,An++}catch{}return Array.from(xe.values())};kt();let br=n=>{if(typeof i>"u")return;It(),pt("lv-block-action-store-mask"),kt(!0);let e=Ue(),t=new Set(e.enabledActionIds),r=[...e.pinnedActionIds],o=Ne(e.doubleClickActionId),a="ready",s="all",l="",f="",u=Array.from(xe.values()),p=typeof c<"u"&&c.innerWidth<=640,L=[{id:"ready",label:"全部已就绪",glyph:"🌟",desc:"所有可立即调用的块级能力"},{id:"pinned",label:"优先常驻",glyph:"⭐",desc:"装配进块菜单顶栏的 1~5 项极速直达动作"},{id:"layout",label:"结构与排版",glyph:"🏛️",desc:"聚焦专注、折叠展开、类型转换、同级排序、克隆与排版",matchGroups:["native","organization"]},{id:"reference",label:"引用与复用",glyph:"🔗",desc:"块引用、嵌入块、纯文本与块 ID 快速复用",matchGroups:["clipboard"]},{id:"study",label:"记忆与备考",glyph:"🧠",desc:"小驴闪卡与考试专属能力：问答卡、填空制卡与题库",matchGroups:["study","flashcard"]},{id:"reading",label:"读库与剪藏",glyph:"📖",desc:"小驴拾遗专属能力：加入读库、伴读解读与文献引用",matchGroups:["reading","knowledge"]},{id:"lifestyle",label:"打卡与日常",glyph:"⏱️",desc:"小驴打卡与管家专属能力：习惯绑定、便签待办与日记",matchGroups:["time"]},{id:"community",label:"扩展与工具",glyph:"🔌",desc:"思维导图、Mermaid、看板与用户自定义动作",matchGroups:["community","plugin","custom"]},{id:"uninstalled",label:"集市推荐",glyph:"🛒",desc:"思源官方集市第三方优质插件推荐扩展"}],T=(m,y)=>{if(y==="ready")return m.installed!==!1;if(y==="uninstalled")return m.installed===!1;if(y==="pinned")return r.includes(m.id);let b=L.find(v=>v.id===y);return!b?.matchGroups||m.sourceType==="custom"&&y==="community"?!0:b.matchGroups.includes(m.group||"")},z=m=>{if(m.sourceType==="custom")return{color:"#ec4899",bg:"rgba(236, 72, 153, 0.12)",border:"rgba(236, 72, 153, 0.3)"};switch(m.group){case"native":case"organization":return{color:"#3b82f6",bg:"rgba(59, 130, 246, 0.12)",border:"rgba(59, 130, 246, 0.25)"};case"clipboard":return{color:"#06b6d4",bg:"rgba(6, 182, 212, 0.12)",border:"rgba(6, 182, 212, 0.25)"};case"study":case"flashcard":return{color:"#8b5cf6",bg:"rgba(139, 92, 246, 0.12)",border:"rgba(139, 92, 246, 0.25)"};case"reading":case"knowledge":return{color:"#10b981",bg:"rgba(16, 185, 129, 0.12)",border:"rgba(16, 185, 129, 0.25)"};case"time":return{color:"#f97316",bg:"rgba(249, 115, 22, 0.12)",border:"rgba(249, 115, 22, 0.25)"};default:return{color:"#6366f1",bg:"rgba(99, 102, 241, 0.12)",border:"rgba(99, 102, 241, 0.25)"}}},I=i.createElement("div");I.id="lv-block-action-store-mask",I.style.cssText=`
            position: fixed;
            inset: 0;
            z-index: 99999;
            background: rgba(24, 24, 27, 0.34);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: ${p?"6px":"16px"};
            box-sizing: border-box;
            animation: lvNoticeFadeIn 0.16s ease-out both;
        `;let w=i.createElement("div");w.className="lv-action-store-modal",w.style.cssText=`
            position: relative;
            background: var(--b3-theme-surface, #ffffff);
            border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.24));
            border-radius: ${p?"14px":"18px"};
            box-shadow: 0 32px 80px -16px rgba(15, 23, 42, 0.42), 0 0 0 1px rgba(255, 255, 255, 0.1) inset;
            width: min(${p?"98vw":"94vw"}, 980px);
            max-height: min(${p?"94vh":"90vh"}, 880px);
            display: flex;
            flex-direction: column;
            overflow-y: ${p?"auto":"hidden"};
            overflow-x: hidden;
            color: var(--b3-theme-on-surface, #1e293b);
            font-family: var(--b3-font-family, sans-serif);
        `;let S=i.createElement("div");S.className="lv-store-header",S.style.cssText=`
            padding: 16px 24px 14px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
            background: linear-gradient(135deg, color-mix(in srgb, var(--b3-theme-primary, #6366f1) 9%, var(--b3-theme-surface)) 0%, var(--b3-theme-surface) 100%);
        `;let B=be();S.innerHTML=`
            <div style="min-width:0;">
                <div style="font-size: 18px; font-weight: 700; display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                    <span>📦 块助手资产库</span>
                    <span style="font-size: 11px; padding: 2px 9px; border-radius: 9999px; background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 15%, transparent); color: var(--b3-theme-primary, #6366f1); font-weight: 600; letter-spacing: 0.3px;">Block Action Store</span>
                </div>
                <div style="font-size: 12px; color: var(--b3-theme-on-surface-light, #64748b); margin-top: 4px;">
                    精选块级专属能力 · 自由装配 1~5 项优先常驻槽 · 一键剔除无关杂项
                </div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;flex-shrink:0;">
                <label class="lv-store-master-toggle" style="display:inline-flex;align-items:center;gap:7px;padding:5px 12px;border-radius:9999px;border:1px solid var(--b3-theme-surface-lighter, rgba(148,163,184,0.32));background:var(--b3-theme-surface,#fff);cursor:pointer;font-size:12px;font-weight:600;color:var(--b3-theme-on-surface,#1e293b);user-select:none;" title="开启或彻底停用编辑器块助手胶囊与 Alt+B 菜单">
                    <input type="checkbox" class="lv-store-master-checkbox" ${B?"checked":""} />
                    <span>启用块助手</span>
                    <span class="lv-store-master-state" style="font-size:11px;opacity:0.75;">(${B?"已启用":"已停用"})</span>
                </label>
                <button class="lv-store-close-btn" style="border: none; background: transparent; cursor: pointer; font-size: 18px; line-height: 1; color: var(--b3-theme-on-surface-light, #94a3b8); width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: all 0.15s ease;" title="关闭 (Esc)">✕</button>
            </div>
        `;let _=S.querySelector(".lv-store-master-checkbox"),k=S.querySelector(".lv-store-master-state"),E=m=>{_&&(_.checked=m),k&&(k.textContent=m?"(已启用)":"(已停用)")};_?.addEventListener("change",()=>{let m=!!_.checked;qn(m,{keepStoreDialog:!0}),E(m),d(m?"已启用全生态块助手":"已停用全生态块助手（Alt+B 与右缘胶囊已关闭）",2e3,"info","块助手")});let $=m=>{if(!I.isConnected){typeof c<"u"&&c.removeEventListener("lv-block-assistant-toggle",$);return}let y=m?.detail?.enabled;E(typeof y=="boolean"?y:be())};typeof c<"u"&&c.addEventListener("lv-block-assistant-toggle",$);let C=i.createElement("div");C.className="lv-store-dblclick-bar",C.style.cssText=`
            padding: 9px 24px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 4%, var(--b3-theme-surface));
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
        `,C.innerHTML=`
            <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span style="font-size:14px;">⚡</span>
                <span style="font-size:12.5px;font-weight:600;color:var(--b3-theme-on-surface);">双击胶囊/快捷入口触发动作</span>
                <span style="font-size:11px;color:var(--b3-theme-on-surface-light,#64748b);">单击展开菜单，双击直达此高频动作（仅含当前可用动作）</span>
            </div>
            <label style="display:inline-flex;align-items:center;gap:5px;font-size:11.5px;color:var(--b3-theme-on-surface-light,#6c6c6c);cursor:pointer;user-select:none;" title="隐藏正文悬浮入口，仅按 Alt+B 或点击块标展开菜单">
                <input type="checkbox" class="lv-store-altb-only-checkbox" ${x.getLvEcosystemToggles?.()?.blockAssistantAltBOnly?"checked":""} />
                <span>仅快捷键 Alt+B 唤醒</span>
            </label>
            <select class="lv-store-dblclick-select" style="padding:5px 10px;border-radius:7px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.34));background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#1e293b);font-size:12px;cursor:pointer;min-width:210px;max-width:280px;"></select>
        `;let H=C.querySelector(".lv-store-altb-only-checkbox");H?.addEventListener("change",()=>{let m=!!H.checked;x.setLvEcosystemToggles?.({blockAssistantAltBOnly:m}),d(m?"已开启：仅快捷键 Alt+B 唤醒（隐藏悬浮入口）":"已恢复静止点选悬浮入口",1800,"info","块助手")});let ne=C.querySelector(".lv-store-dblclick-select"),R=()=>{if(!ne)return;let m=u.filter(b=>b.installed!==!1&&t.has(b.id)&&!b.destructive&&b.id!=="delete-block");if(o!==Te&&!m.some(b=>b.id===o)){let b=m.find(v=>v.id===Pe)||m[0];o=b?b.id:Te}let y=[`<option value="${Te}" ${o===Te?"selected":""}>🚫 关闭双击（仅单击展开菜单）</option>`,...m.map(b=>`<option value="${j(b.id)}" ${b.id===o?"selected":""}>${j(b.glyph||"⚡")} ${j(b.label)}</option>`)];ne.innerHTML=y.join(""),ne.value=o};ne?.addEventListener("change",()=>{o=Ne(ne.value);let m=Ue();Ct({...m,doubleClickActionId:o}),d(o===Te?"已关闭块助手双击触发":"已更新块助手双击触发动作",1800,"info","块助手")});let G=i.createElement("div");G.className="lv-store-pinned-dock",G.style.cssText=`
            padding: 12px 24px 14px;
            background: color-mix(in srgb, #f59e0b 5%, var(--b3-theme-surface));
            border-bottom: 1px solid color-mix(in srgb, #f59e0b 22%, transparent);
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;let te=()=>{G.innerHTML=`
                <div style="font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px;">
                    <span style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap; min-width: 0;">
                        <span style="color: #f59e0b; font-size: 14px;">⭐</span>
                        <span>块助手优先常驻功能 (${r.length}/5 槽位)</span>
                        <span style="font-size: 11px; font-weight: normal; opacity: 0.72;">· 在块菜单顶端优先展示，支持点击 ← → 调序</span>
                    </span>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        ${r.length>0?'<button type="button" class="lv-dock-clear-all" style="border:none;background:transparent;cursor:pointer;font-size:11.5px;color:var(--b3-theme-on-surface-light,#64748b);padding:2px 8px;border-radius:4px;transition:all .12s;" title="清空全部常驻槽位">清空全部</button>':""}
                    </div>
                </div>
                <div class="lv-store-dock-slots" style="display: grid; grid-template-columns: repeat(${p?2:5}, minmax(0, 1fr)); gap: 8px;"></div>
            `;let m=G.querySelector(".lv-store-dock-slots");if(m){for(let y=0;y<5;y++){let b=r[y],v=b?xe.get(b):null,M=i.createElement("div");M.className="lv-dock-bento-slot",v?(M.style.cssText=`
                        position: relative;
                        display: flex;
                        flex-direction: column;
                        justify-content: space-between;
                        padding: 8px 10px;
                        border-radius: 10px;
                        background: color-mix(in srgb, #f59e0b 12%, var(--b3-theme-surface));
                        border: 1px solid rgba(245, 158, 11, 0.45);
                        font-size: 12px;
                        color: var(--b3-theme-on-surface);
                        box-shadow: 0 2px 6px rgba(245, 158, 11, 0.08);
                        min-width: 0;
                        transition: all 0.15s ease;
                    `,M.innerHTML=`
                        <div style="display: flex; align-items: center; justify-content: space-between; gap: 4px;">
                            <span style="font-size: 10px; font-weight: 700; color: #b45309; background: rgba(245, 158, 11, 0.22); border-radius: 4px; padding: 1px 5px; flex-shrink: 0;">#${y+1}</span>
                            <div style="display: flex; align-items: center; gap: 2px;">
                                <button type="button" class="lv-dock-move-left" data-id="${v.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;opacity:${y===0?"0.25":"0.85"};border-radius:3px;" ${y===0?"disabled":""} title="前移一位">←</button>
                                <button type="button" class="lv-dock-move-right" data-id="${v.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;opacity:${y===r.length-1?"0.25":"0.85"};border-radius:3px;" ${y===r.length-1?"disabled":""} title="后移一位">→</button>
                                <button type="button" class="lv-dock-remove" data-id="${v.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;color:#ef4444;opacity:0.85;border-radius:3px;" title="从常驻槽移除">✕</button>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 6px; margin-top: 5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                            <span style="font-size: 14px; flex-shrink: 0;">${j(v.glyph||"⚡")}</span>
                            <span style="font-weight: 600; font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${j(v.label)}">${j(v.label)}</span>
                        </div>
                    `):(M.style.cssText=`
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        gap: 2px;
                        padding: 8px 6px;
                        border-radius: 10px;
                        border: 1px dashed var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.38));
                        color: var(--b3-theme-on-surface-light, #94a3b8);
                        font-size: 11px;
                        background: rgba(0,0,0,0.012);
                    `,M.innerHTML=`
                        <span style="font-size: 10px; opacity: 0.65; font-weight: 600;">#${y+1} 空闲槽位</span>
                        <span style="font-size: 10.5px; opacity: 0.85; margin-top: 2px;">+ 点击卡片 ⭐ 填入</span>
                    `),m.appendChild(M)}G.querySelectorAll(".lv-dock-move-left").forEach(y=>{y.addEventListener("click",()=>{let b=y.getAttribute("data-id");if(!b)return;let v=r.indexOf(b);if(v>0&&r[v]!==void 0&&r[v-1]!==void 0){let M=r[v];r[v]=r[v-1],r[v-1]=M,te(),Q(),q()}})}),G.querySelectorAll(".lv-dock-move-right").forEach(y=>{y.addEventListener("click",()=>{let b=y.getAttribute("data-id");if(!b)return;let v=r.indexOf(b);if(v<r.length-1&&v!==-1&&r[v]!==void 0&&r[v+1]!==void 0){let M=r[v];r[v]=r[v+1],r[v+1]=M,te(),Q(),q()}})}),G.querySelectorAll(".lv-dock-remove").forEach(y=>{y.addEventListener("click",()=>{let b=y.getAttribute("data-id");if(!b)return;let v=r.indexOf(b);v!==-1&&(r.splice(v,1),te(),Q(),q())})}),G.querySelector(".lv-dock-clear-all")?.addEventListener("click",async()=>{r=[],te(),Q(),q()})}},ye=i.createElement("div");ye.className="lv-store-filter-bar",ye.style.cssText=`
            padding: 12px 24px 10px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            flex-direction: column;
            gap: 10px;
            background: var(--b3-theme-surface);
        `;let X=i.createElement("div");X.className="lv-store-search-row",X.style.cssText="display: flex; align-items: center; flex-wrap: wrap; gap: 10px;",X.innerHTML=`
            <div style="position: relative; flex: 1; display: flex; align-items: center;">
                <span style="position: absolute; left: 12px; font-size: 14px; opacity: 0.6; pointer-events: none;">🔍</span>
                <input type="text" class="lv-store-search-input" placeholder="快速搜索动作名称、拼音缩写、介绍或插件... (支持 Esc 清空)" style="
                    width: 100%;
                    padding: 8px 36px 8px 36px;
                    border-radius: 8px;
                    border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.28));
                    background: var(--b3-theme-background);
                    color: var(--b3-theme-on-background);
                    font-size: 13px;
                    outline: none;
                    transition: all 0.15s ease;
                " />
                <button type="button" class="lv-store-search-clear" style="
                    position: absolute;
                    right: 8px;
                    display: none;
                    align-items: center;
                    justify-content: center;
                    width: 20px;
                    height: 20px;
                    border-radius: 50%;
                    border: none;
                    background: rgba(148, 163, 184, 0.2);
                    color: var(--b3-theme-on-surface-light, #64748b);
                    cursor: pointer;
                    font-size: 11px;
                    line-height: 1;
                " title="清空搜索词 (Esc)">✕</button>
            </div>
            <div class="lv-store-status-pills" style="display: flex; align-items: center; gap: 4px; flex-shrink: 0;">
                <button type="button" class="lv-store-status-btn" data-status="all" style="padding: 5px 10px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 12%, transparent); color: var(--b3-theme-primary, #6366f1); font-size: 11.5px; font-weight: 600; cursor: pointer;">全部</button>
                <button type="button" class="lv-store-status-btn" data-status="enabled" style="padding: 5px 10px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; font-size: 11.5px; cursor: pointer;">仅已启用</button>
                <button type="button" class="lv-store-status-btn" data-status="pinned" style="padding: 5px 10px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; font-size: 11.5px; cursor: pointer;">仅优先 ⭐</button>
            </div>
        `;let A=i.createElement("div");A.style.cssText=`
            display: flex;
            align-items: center;
            gap: 6px;
            flex-wrap: wrap;
            font-size: 11.5px;
        `,A.innerHTML=`
            <span style="opacity: 0.72; font-weight: 500;">场景预设：</span>
            <button type="button" class="lv-store-preset-btn" data-preset="all-star" style="padding: 2px 8px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; cursor: pointer; font-size: 11px;">🌟 黄金全能</button>
            <button type="button" class="lv-store-preset-btn" data-preset="exam" style="padding: 2px 8px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; cursor: pointer; font-size: 11px;">🎓 考研备考</button>
            <button type="button" class="lv-store-preset-btn" data-preset="writing" style="padding: 2px 8px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; cursor: pointer; font-size: 11px;">✍️ 写作研读</button>
            <button type="button" class="lv-store-preset-btn" data-preset="org" style="padding: 2px 8px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; cursor: pointer; font-size: 11px;">⚡ 结构排版</button>
            <button type="button" class="lv-store-preset-btn" data-preset="minimal" style="padding: 2px 8px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; cursor: pointer; font-size: 11px;">🎯 极简原生</button>
            <span style="width: 1px; height: 16px; background: var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); margin: 0 4px;"></span>
            <button type="button" class="lv-store-select-all-btn" style="padding: 2px 8px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; cursor: pointer; font-size: 11px;" title="一键启用当前分类下的所有可用动作">☑️ 全选本类</button>
            <button type="button" class="lv-store-unselect-all-btn" style="padding: 2px 8px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; cursor: pointer; font-size: 11px;" title="一键停用当前分类下的所有动作">⬜ 全关本类</button>
            <span style="flex: 1 1 auto;"></span>
            <button type="button" class="lv-store-custom-toggle-btn" style="padding: 2px 9px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 12%, transparent); color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 11px; font-weight: 600;">+ 自定义动作</button>
            <button type="button" class="lv-store-export-btn" style="padding: 2px 7px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; cursor: pointer; font-size: 11px;" title="导出当前配置为 JSON 格式">📋 导出</button>
            <button type="button" class="lv-store-import-btn" style="padding: 2px 7px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; cursor: pointer; font-size: 11px;" title="从 JSON 格式导入配置">📥 导入</button>
        `;let h=i.createElement("div");h.className="lv-store-custom-drawer",h.style.cssText=`
            display: none;
            padding: 12px 16px;
            background: color-mix(in srgb, var(--b3-theme-surface) 92%, var(--b3-theme-primary) 8%);
            border: 1px solid color-mix(in srgb, var(--b3-theme-primary, #6366f1) 28%, transparent);
            border-radius: 10px;
            flex-direction: column;
            gap: 9px;
            font-size: 12px;
        `,h.innerHTML=`
            <div style="font-weight: 600; display: flex; align-items: center; justify-content: space-between;">
                <span>🛠️ 新建自定义块级动作</span>
                <button type="button" class="lv-custom-close-btn" style="border:none;background:transparent;cursor:pointer;font-size:14px;opacity:0.6;">✕</button>
            </div>
            <div class="lv-store-custom-row-main" style="display: grid; grid-template-columns: ${p?"1fr":"1fr 60px 140px"}; gap: 8px;">
                <input type="text" class="lv-custom-name" placeholder="动作名称 (如: 设为待办)" style="min-width: 0; padding: 6px 9px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; font-size: 12px;" />
                <input type="text" class="lv-custom-glyph" placeholder="图标" value="⚡" style="min-width: 0; padding: 6px 9px; text-align: center; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; font-size: 12px;" />
                <select class="lv-custom-group" style="min-width: 0; padding: 6px 9px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; font-size: 12px;">
                    <option value="organization">⚡ 结构排版</option>
                    <option value="native">🏛️ 思源原生</option>
                    <option value="study">🧠 学习记忆</option>
                    <option value="reading">📖 阅读研读</option>
                    <option value="time">⏱️ 时间打卡</option>
                    <option value="clipboard">🔗 复制引用</option>
                    <option value="community">🔌 扩展工具</option>
                </select>
            </div>
            <input type="text" class="lv-custom-subtitle" placeholder="动作副标题说明 (如: 在段落首尾快速添加标记)" style="min-width: 0; padding: 6px 9px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; font-size: 12px;" />
            <div class="lv-store-custom-row-type" style="display: grid; grid-template-columns: ${p?"1fr":"120px 1fr"}; gap: 8px;">
                <select class="lv-custom-type" style="min-width: 0; padding: 6px 9px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; font-size: 12px;">
                    <option value="prefix-suffix">前后缀拼接</option>
                    <option value="attr">写入块属性</option>
                </select>
                <div class="lv-custom-param-box" style="display: flex; gap: 6px; min-width: 0; flex-wrap: wrap;">
                    <input type="text" class="lv-custom-prefix" placeholder="前缀 (如: * [ ] )" style="flex: 1 1 120px; min-width: 0; padding: 6px 9px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; font-size: 12px;" />
                    <input type="text" class="lv-custom-suffix" placeholder="后缀" style="flex: 1 1 120px; min-width: 0; padding: 6px 9px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; font-size: 12px;" />
                </div>
            </div>
            <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 4px;">
                <button type="button" class="lv-custom-test-btn" style="padding: 5px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); color: inherit; cursor: pointer; font-size: 12px;">🧪 试运行测试</button>
                <button type="button" class="lv-custom-save-btn" style="padding: 5px 14px; border-radius: 6px; border: none; background: var(--b3-theme-primary, #6366f1); color: var(--b3-theme-on-primary, #ffffff); font-weight: 600; cursor: pointer; font-size: 12px;">保存并加入库</button>
            </div>
        `;let N=i.createElement("div");N.style.cssText=`
            position: relative;
            width: 100%;
            overflow: hidden;
            mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
            -webkit-mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
        `;let re=i.createElement("div");re.className="lv-store-tabs",re.style.cssText=`
            display: flex;
            align-items: center;
            gap: 6px;
            overflow-x: auto;
            padding: 2px 2px 4px;
            scrollbar-width: none;
        `,N.appendChild(re);let D=i.createElement("div");D.className="lv-store-content",D.style.cssText=`
            flex: ${p?"1 0 auto":"1"};
            min-height: ${p?"240px":"0"};
            overflow-y: ${p?"visible":"auto"};
            padding: 16px 24px;
            display: grid;
            grid-template-columns: ${p?"1fr":"repeat(auto-fill, minmax(270px, 1fr))"};
            gap: 12px;
            align-content: start;
        `;let Z=i.createElement("div");Z.className="lv-store-footer",Z.style.cssText=`
            padding: 12px 24px;
            border-top: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
            background: color-mix(in srgb, var(--b3-theme-surface) 95%, var(--b3-theme-primary) 5%);
        `,Z.innerHTML=`
            <div style="display: flex; align-items: center; gap: 8px;">
                <button class="lv-store-scan-btn" style="padding: 6px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); cursor: pointer; font-size: 12px; color: var(--b3-theme-on-surface); transition: all 0.15s ease;">🔍 重新扫描插件</button>
                <button class="lv-store-reset-btn" style="padding: 6px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); cursor: pointer; font-size: 12px; color: var(--b3-theme-on-surface); transition: all 0.15s ease;">♻️ 恢复推荐预设</button>
            </div>
            <div class="lv-store-summary-text" style="font-size: 12px; color: var(--b3-theme-on-surface-light, #64748b);">
                已启用 ${t.size} 项 · 常驻 ${r.length}/5 项
            </div>
            <button class="lv-store-save-btn" style="padding: 7px 20px; border-radius: 8px; border: none; background: var(--b3-theme-primary, #6366f1); color: var(--b3-theme-on-primary, #ffffff); cursor: pointer; font-weight: 600; font-size: 13px; box-shadow: 0 2px 8px rgba(99, 102, 241, 0.35); transition: all 0.15s ease;">完成并生效</button>
        `;let q=()=>{if(D.innerHTML="",a==="uninstalled"){let b=i.createElement("div");b.style.cssText=`
                    grid-column: 1 / -1;
                    padding: 10px 14px;
                    background: rgba(245, 158, 11, 0.08);
                    border: 1px solid rgba(245, 158, 11, 0.25);
                    border-radius: 9px;
                    font-size: 12px;
                    color: var(--lv-ba-warn-text, #b45309);
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-bottom: 2px;
                `,b.innerHTML="<span>💡</span><span>以下为思源官方集市第三方优质插件专属能力（当前尚未安装）。在思源集市安装对应插件后，动作将自动点亮并移入上方【已就绪】供您随时调用。</span>",D.appendChild(b)}let m=l.trim().toLowerCase(),y=u.filter(b=>{let v=b.installed!==!1;if(a==="uninstalled"){if(v)return!1}else if(!v)return!1;if(!T(b,a))return!1;let M=t.has(b.id),ce=r.includes(b.id);return!(s==="enabled"&&!M||s==="disabled"&&M||s==="pinned"&&!ce||m&&!`${b.label} ${b.subtitle||""} ${b.sourcePlugin||""} ${b.id} ${(b.tags||[]).join(" ")}`.toLowerCase().includes(m))});if(y.length===0){let b=i.createElement("div");b.style.cssText="grid-column: 1 / -1; padding: 48px 16px; text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 13px; display: flex; flex-direction: column; align-items: center; gap: 10px;";let v=a==="uninstalled"?"太棒了！已安装全部推荐插件能力":m?`未找到与「${j(l)}」匹配的块动作`:a==="pinned"?"暂无优先常驻动作 · 点击卡片上的【⭐ 设为优先】放入顶端槽位":s!=="all"?"当前筛选状态下暂无符合条件的动作":"当前分类暂无可启用的动作";if(b.innerHTML=`<div>${v}</div>`,m){let M=i.createElement("button");M.type="button",M.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",M.textContent="清空搜索词",M.addEventListener("click",()=>{l="",pe.value="",g.style.display="none",q()}),b.appendChild(M)}else if(a==="pinned"){let M=i.createElement("button");M.type="button",M.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",M.textContent="前往【全部已就绪】挑选",M.addEventListener("click",()=>{a="ready",ue(),q()}),b.appendChild(M)}D.appendChild(b);return}y.forEach(b=>{let v=t.has(b.id),M=r.includes(b.id),ce=b.installed!==!1,ke=M?r.indexOf(b.id)+1:0,se=z(b),de=i.createElement("div");de.className="lv-action-store-card",de.style.cssText=`
                    position: relative;
                    background: ${M?"color-mix(in srgb, #f59e0b 6%, var(--b3-theme-surface))":v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 3%, var(--b3-theme-surface))":"var(--b3-theme-surface)"};
                    border: 1.5px solid ${M?"rgba(245, 158, 11, 0.55)":v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 35%, transparent)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.2))"};
                    border-radius: 12px;
                    padding: 13px 15px;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    box-shadow: ${M?"0 6px 18px -4px rgba(245, 158, 11, 0.16)":v?"0 4px 12px -2px rgba(99, 102, 241, 0.06)":"0 1px 3px rgba(0, 0, 0, 0.03)"};
                    opacity: ${ce?v?"1":"0.72":"0.85"};
                    cursor: ${ce?"pointer":"default"};
                    transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
                `;let zt=j(b.sourcePlugin||"小驴生态"),en=j(b.id),tn=j(b.label),Ar=j(b.subtitle||"精选块级动作"),Tr=j(b.glyph||"⚡"),nn=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 10%, transparent); color: var(--b3-theme-primary, #6366f1); font-weight: 500;">${zt}</span>`;b.sourceType==="native"?nn='<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(14, 165, 233, 0.12); color: var(--lv-ba-info-text, #0284c7); font-weight: 500;">思源原生</span>':(b.sourceType==="community"||b.sourceType==="plugin-discovery")&&(nn=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(245, 158, 11, 0.14); color: var(--lv-ba-warn-text, #b45309); font-weight: 500;">${j(b.sourcePlugin||"第三方插件")}</span>`);let Cr=ce?'<span style="font-size: 10.5px; color: var(--lv-ba-ok-text, #10b981); display: flex; align-items: center; gap: 3px; font-weight: 500;">● 已就绪</span>':'<span style="font-size: 10.5px; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.14); padding: 1px 6px; border-radius: 4px; display: flex; align-items: center; gap: 3px; font-weight: 500;">○ 待安装插件</span>',Lr=M?`<span style="font-size: 10px; font-weight: 700; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.22); border-radius: 4px; padding: 1px 6px;">#${ke} 优先常驻</span>`:"",_r=M?"#f59e0b":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.28))",Sr=M?"rgba(245, 158, 11, 0.16)":"transparent",Br=M?"var(--lv-ba-warn-text, #d97706)":"var(--b3-theme-on-surface-light, #64748b)",Mr=M?"已设为优先常驻项，点击取消常驻":r.length>=5?"常驻槽位已满 (5/5)，点击将自动替换第 5 槽位":"设为优先常驻项（排在顶端快捷栏，最多 5 项）",$r=ce?`<label class="lv-store-enable-label" style="display: flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer; user-select: none; font-weight: 500;">
                            <input type="checkbox" class="lv-store-enable-chk" data-action-id="${en}" ${v?"checked":""} style="cursor: pointer; width: 15px; height: 15px;" />
                            <span>${v?"已启用":"已停用"}</span>
                        </label>
                        <button type="button" class="lv-store-pin-btn" data-action-id="${en}" style="
                            border: 1px solid ${_r};
                            background: ${Sr};
                            color: ${Br};
                            padding: 3px 9px;
                            border-radius: 7px;
                            cursor: pointer;
                            font-size: 11.5px;
                            display: flex;
                            align-items: center;
                            gap: 4px;
                            font-weight: ${M?"600":"500"};
                            transition: all 0.15s ease;
                        " title="${j(Mr)}">
                            <span>⭐</span>
                            <span>${M?"已优先":"设为优先"}</span>
                        </button>`:`<div style="display: flex; align-items: center; justify-content: space-between; width: 100%; gap: 6px;">
                            <span style="font-size: 11px; color: var(--lv-ba-warn-text, #b45309); display: inline-flex; align-items: center; gap: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                <span>📦</span>
                                <span>需安装【${j(b.sourcePlugin||"对应插件")}】</span>
                            </span>
                            <button type="button" class="lv-store-goto-market-btn" data-plugin-name="${j(b.sourcePlugin||"")}" data-plugin-id="${j(b.sourcePluginId||"")}" style="
                                border: 1px solid rgba(245, 158, 11, 0.35);
                                background: rgba(245, 158, 11, 0.14);
                                color: var(--lv-ba-warn-text, #b45309);
                                font-size: 10.5px;
                                padding: 2px 8px;
                                border-radius: 6px;
                                cursor: pointer;
                                flex-shrink: 0;
                                font-weight: 600;
                                transition: all 0.15s ease;
                            " title="复制插件名称并前往思源集市安装">🛒 复制去集市</button>
                        </div>`,Hr=b.sourceType==="custom"?`<button type="button" class="lv-store-custom-del-btn" data-action-id="${en}" data-action-label="${tn}" style="border: none; background: transparent; cursor: pointer; color: #ef4444; font-size: 13px; padding: 2px 5px; opacity: 0.65; border-radius: 4px; transition: all 0.15s ease;" title="彻底删除此自定义动作">🗑️</button>`:"";de.innerHTML=`
                    <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;">
                        <div style="display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1;">
                            <div style="width: 38px; height: 38px; border-radius: 10px; background: ${se.bg}; color: ${se.color}; border: 1px solid ${se.border}; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; box-shadow: 0 1px 3px rgba(0,0,0,0.04);">
                                ${Tr}
                            </div>
                            <div style="min-width: 0; flex: 1;">
                                <div style="font-size: 13.5px; font-weight: 600; line-height: 1.35; color: var(--b3-theme-on-surface); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${tn}">${tn}</div>
                                <div style="display: flex; align-items: center; gap: 6px; margin-top: 4px; flex-wrap: wrap;">
                                    ${nn}
                                    ${Cr}
                                    ${Lr}
                                </div>
                            </div>
                        </div>
                        ${Hr}
                    </div>
                    <div style="font-size: 11.5px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.45; min-height: 32px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;" title="${j(b.subtitle||"")}">
                        ${Ar}
                    </div>
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 9px; border-top: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));">
                        ${$r}
                    </div>
                `,de.addEventListener("click",Ae=>{let ge=Ae.target;if(!(ge?.closest("button")||ge?.closest("input")||ge?.closest(".lv-store-enable-label"))&&ce){if(v){t.delete(b.id);let Ze=r.indexOf(b.id);Ze!==-1&&r.splice(Ze,1)}else t.add(b.id);Q(),q()}});let Sn=de.querySelector(".lv-store-enable-chk");Sn?.addEventListener("change",()=>{if(Sn.checked)t.add(b.id);else{t.delete(b.id);let Ae=r.indexOf(b.id);Ae!==-1&&r.splice(Ae,1)}Q(),q()}),de.querySelector(".lv-store-pin-btn")?.addEventListener("click",Ae=>{Ae.stopPropagation();let ge=r.indexOf(b.id);ge!==-1?r.splice(ge,1):r.length>=5?(r[4]=b.id,t.add(b.id),d(`常驻槽位已满，已将【${b.label}】替换至第 5 项`,1800,"info","块助手")):(r.push(b.id),t.add(b.id)),Q(),q()});let Bn=de.querySelector(".lv-store-goto-market-btn");Bn?.addEventListener("click",async Ae=>{Ae.preventDefault(),Ae.stopPropagation();let ge=Bn.getAttribute("data-plugin-name")||"第三方插件";await _e(ge)?d(`已复制【${ge}】至剪贴板，请在「设置 → 集市 → 插件」中粘贴搜索安装`,3e3,"info","块助手"):d(`请在集市中搜索安装【${ge}】`,2500,"info","块助手")});let rn=de.querySelector(".lv-store-custom-del-btn");rn?.addEventListener("click",async Ae=>{Ae.preventDefault(),Ae.stopPropagation();let ge=rn.getAttribute("data-action-id"),Ze=rn.getAttribute("data-action-label")||"自定义动作";if(ge&&await an("删除自定义动作",`确定要彻底删除自定义动作【${Ze}】吗？`)){let Ir=it().filter(Pr=>Pr.id!==ge);Rt(Ir),xe.delete(ge),t.delete(ge);let Mn=r.indexOf(ge);Mn!==-1&&r.splice(Mn,1),Q(),q(),d(`已彻底删除自定义动作【${Ze}】`,2e3,"info","块助手")}}),D.appendChild(de)})},Q=()=>{let m=Z.querySelector(".lv-store-summary-text");if(m){let y=r.length>=5?'<span style="font-size: 10px; padding: 1px 6px; border-radius: 4px; background: rgba(245, 158, 11, 0.15); color: #d97706; font-weight: 600; margin-left: 4px;">满额 5/5</span>':"";m.innerHTML=`已启用 ${t.size} 项 · 常驻优先 ${r.length}/5 槽${y}`}te(),R(),ue()},ue=()=>{re.innerHTML="",L.forEach(m=>{let y=0;m.id==="ready"?y=u.filter(M=>M.installed!==!1).length:m.id==="uninstalled"?y=u.filter(M=>M.installed===!1).length:m.id==="pinned"?y=r.filter(M=>u.find(ce=>ce.id===M)?.installed!==!1).length:y=u.filter(M=>M.installed!==!1&&T(M,m.id)).length;let b=i.createElement("button");b.type="button";let v=a===m.id;b.style.cssText=`
                    padding: 5px 12px;
                    border-radius: 9999px;
                    border: 1px solid ${v?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.22))"};
                    background: ${v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 14%, var(--b3-theme-surface))":"var(--b3-theme-surface)"};
                    color: ${v?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-on-surface)"};
                    cursor: pointer;
                    font-size: 12px;
                    display: inline-flex;
                    align-items: center;
                    gap: 5px;
                    white-space: nowrap;
                    font-weight: ${v?"600":"500"};
                    transition: all 0.15s ease-out;
                    flex-shrink: 0;
                    box-shadow: ${v?"0 2px 6px rgba(99, 102, 241, 0.12)":"none"};
                `,b.innerHTML=`<span>${j(m.glyph)}</span><span>${j(m.label)}</span><span style="font-size: 10.5px; opacity: 0.72; padding: 1px 5px; border-radius: 999px; background: rgba(0,0,0,0.06);">${y}</span>`,b.addEventListener("click",()=>{a=m.id,ue(),q()}),re.appendChild(b)})};w.appendChild(S),w.appendChild(C),w.appendChild(G),ye.appendChild(X),ye.appendChild(A),ye.appendChild(h),ye.appendChild(N),w.appendChild(ye),w.appendChild(D),w.appendChild(Z),I.appendChild(w);let he=()=>{if(typeof c<"u"&&c.visualViewport){let m=c.visualViewport.height;w.style.maxHeight=`${Math.min(m-20,860)}px`}};typeof c<"u"&&c.visualViewport&&c.visualViewport.addEventListener("resize",he);let Ee=null,W=()=>{try{Ee?.()}catch{}Ee=null,typeof c<"u"&&(c.visualViewport&&c.visualViewport.removeEventListener("resize",he),c.removeEventListener("lv-block-assistant-toggle",$)),typeof i<"u"&&i.removeEventListener("keydown",Re,!0);try{I.remove()}catch{}};Ee=Fe.push({id:"lv-block-action-store-mask",type:"dialog",dismiss:()=>l?(l="",pe.value="",g.style.display="none",q(),"keep"):(W(),!0)});let Re=m=>{if(m.altKey&&(m.key==="ArrowLeft"||m.key==="ArrowRight")){m.preventDefault(),m.stopPropagation();let y=L.map(v=>v.id),b=y.indexOf(a);if(b!==-1){let v=m.key==="ArrowRight"?(b+1)%y.length:(b-1+y.length)%y.length;a=y[v]||"ready",ue(),q()}}};typeof i<"u"&&i.addEventListener("keydown",Re,!0),S.querySelector(".lv-store-close-btn")?.addEventListener("click",W);let Se=!1;I.addEventListener("pointerdown",m=>{Se=m.target!==I}),I.addEventListener("pointercancel",()=>{Se=!1}),I.addEventListener("pointerup",()=>{He(()=>{Se=!1},0)}),I.addEventListener("click",m=>{let y=Se;Se=!1,!y&&m.target===I&&W()});let pe=X.querySelector(".lv-store-search-input"),g=X.querySelector(".lv-store-search-clear"),V=!1;pe.addEventListener("compositionstart",()=>{V=!0}),pe.addEventListener("compositionend",()=>{V=!1,l=pe.value,g.style.display=l?"inline-flex":"none",q()}),pe.addEventListener("input",()=>{V||(l=pe.value,g.style.display=l?"inline-flex":"none",q())}),g?.addEventListener("click",()=>{l="",pe.value="",g.style.display="none",pe.focus(),q()}),X.querySelectorAll(".lv-store-status-btn").forEach(m=>{m.addEventListener("click",()=>{let y=m.getAttribute("data-status");y&&(s=y,X.querySelectorAll(".lv-store-status-btn").forEach(b=>{let v=b.getAttribute("data-status")===y;b.style.border=v?"1px solid var(--b3-theme-primary, #6366f1)":"1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",b.style.background=v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 12%, transparent)":"var(--b3-theme-surface)",b.style.color=v?"var(--b3-theme-primary, #6366f1)":"inherit",b.style.fontWeight=v?"600":"normal"}),q())})});let fe={"all-star":{label:"黄金全能",enabled:[...ot],pinned:[...rt]},exam:{label:"考研备考",enabled:["edit-card-qa","make-cloze","make-occlusion","make-superblock-card","add-to-deck","to-exam-question","exam-ai-generate","bind-checkin-item","copy-block-ref"],pinned:["edit-card-qa","make-cloze","to-exam-question"]},writing:{label:"写作研读",enabled:["focus-block","copy-embed-ref","toggle-block-fold","morph-block-type","copy-block-ref","copy-plain-text","to-glean-library","capture-quote-common","plugin-pangu-spacing","plugin-convert-punctuation"],pinned:["focus-block","capture-quote-common","copy-plain-text"]},org:{label:"结构排版",enabled:["copy-embed-ref","toggle-block-fold","native-move-up","native-move-down","duplicate-block","community-mindmap","plugin-table-format"],pinned:["copy-embed-ref","native-move-up","native-move-down"]},minimal:{label:"极简原生",enabled:["focus-block","copy-block-ref","copy-plain-text"],pinned:["focus-block","copy-plain-text"]}},O=m=>{A.querySelectorAll(".lv-store-preset-btn").forEach(y=>{let v=y.getAttribute("data-preset")===m;y.style.borderColor=v?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",y.style.background=v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 14%, transparent)":"var(--b3-theme-surface)",y.style.color=v?"var(--b3-theme-primary, #6366f1)":"inherit",y.style.fontWeight=v?"600":"normal"})};A.querySelectorAll(".lv-store-preset-btn").forEach(m=>{m.addEventListener("click",()=>{let y=m.getAttribute("data-preset"),b=y?fe[y]:null;b&&(t=new Set(b.enabled),r=[...b.pinned],f=y||"",O(f),Q(),q(),d(`已应用【${b.label}】场景预设`,1800,"info","块助手"))})}),A.querySelector(".lv-store-select-all-btn")?.addEventListener("click",()=>{let m=u.filter(y=>y.installed!==!1&&T(y,a));m.forEach(y=>t.add(y.id)),Q(),q(),d(`已启用当前分类下的【${m.length}】项动作`,1600,"info","块助手")}),A.querySelector(".lv-store-unselect-all-btn")?.addEventListener("click",()=>{let m=u.filter(y=>y.installed!==!1&&T(y,a));m.forEach(y=>{t.delete(y.id);let b=r.indexOf(y.id);b!==-1&&r.splice(b,1)}),Q(),q(),d(`已停用当前分类下的【${m.length}】项动作`,1600,"info","块助手")}),A.querySelector(".lv-store-export-btn")?.addEventListener("click",async()=>{let m={version:1,enabledActionIds:Array.from(t),pinnedActionIds:r,customActions:it(),exportedAt:new ve().toISOString()};await _e(JSON.stringify(m,null,2))?d("已复制块助手装配配置至剪贴板",2e3,"info","块助手"):d("复制失败，请检查剪贴板权限",2e3,"error","块助手")}),A.querySelector(".lv-store-import-btn")?.addEventListener("click",async()=>{let m=await On("导入块助手装配配置","请粘贴导出的块助手装配配置 (JSON)：");if(m)try{let y=JSON.parse(m.trim());if(y&&typeof y=="object"&&(Array.isArray(y.enabledActionIds)||Array.isArray(y.pinnedActionIds))){let b=Array.isArray(y.enabledActionIds)?y.enabledActionIds:Array.from(t),v=Array.isArray(y.pinnedActionIds)?y.pinnedActionIds:r;if(t=new Set(b),r=[...v].slice(0,5),Array.isArray(y.customActions)&&y.customActions.length>0){let M=it(),ce=new Set(M.map(se=>se.id)),ke=0;for(let se of y.customActions)if(!(!se||!se.id||!se.label)){if(se.actionType==="script"){ke++;continue}(se.actionType==="prefix-suffix"||se.actionType==="attr")&&!ce.has(se.id)&&(M.push(se),Yt(se))}Rt(M),ke>0&&d(`已自动过滤 ${ke} 个高危 JS 脚本动作（Wave 1C 已清退）`,2400,"info","块助手")}Q(),q(),d("已成功导入块助手装配配置",2e3,"info","块助手")}else d("配置格式不符合规范",2e3,"error","块助手")}catch{d("JSON 解析失败，请检查输入",2e3,"error","块助手")}});let Y=A.querySelector(".lv-store-custom-toggle-btn"),K=h.querySelector(".lv-custom-type"),J=h.querySelector(".lv-custom-param-box");Y?.addEventListener("click",()=>{let m=h.style.display==="none";h.style.display=m?"flex":"none"}),h.querySelector(".lv-custom-close-btn")?.addEventListener("click",()=>{h.style.display="none"}),K?.addEventListener("change",()=>{let m=K.value;m==="prefix-suffix"?J.innerHTML=`
                    <input type="text" class="lv-custom-prefix" placeholder="前缀 (如: * [ ] )" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-suffix" placeholder="后缀" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `:m==="attr"&&(J.innerHTML=`
                    <input type="text" class="lv-custom-attr-key" placeholder="属性名 (如: custom-tag)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-attr-val" placeholder="属性值 (如: 重要)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `)}),h.querySelector(".lv-custom-test-btn")?.addEventListener("click",async()=>{let m=K.value,y=h.querySelector(".lv-custom-prefix")?.value||"",b=h.querySelector(".lv-custom-suffix")?.value||"",v=h.querySelector(".lv-custom-attr-key")?.value||"",M=h.querySelector(".lv-custom-attr-val")?.value||"",ce=je(),ke=ce?.querySelector(".protyle-wysiwyg [data-node-id]:focus-within")||ce?.querySelector(".protyle-wysiwyg--select[data-node-id]")||ce?.querySelector(".protyle-wysiwyg > [data-node-id]")||i.querySelector(".protyle-wysiwyg [data-node-id]:focus-within, .protyle-wysiwyg--select[data-node-id], .protyle-wysiwyg > [data-node-id]");if(!(ke?.getAttribute("data-node-id")||"")){d("未在当前编辑器中找到活动块供试运行",2e3,"info","块助手");return}try{if(m==="prefix-suffix"){let de=oe(ke);d(`[试运行模拟] 结果: "${y}${de.slice(0,24)}${b}" (预演成功)`,2600,"info","块助手")}else if(m==="attr"){if(!v){d("请输入要写入的属性名",2e3,"info","块助手");return}d(`[试运行模拟] 将在块上写入属性 ${v}="${M||"1"}"`,2600,"info","块助手")}}catch(de){d(`试运行报错: ${Gt(de,"试运行未通过")}`,2600,"error","块助手")}}),h.querySelector(".lv-custom-save-btn")?.addEventListener("click",()=>{let m=h.querySelector(".lv-custom-name")?.value?.trim(),y=h.querySelector(".lv-custom-glyph")?.value?.trim()||"⚡",b=h.querySelector(".lv-custom-subtitle")?.value?.trim()||"自定义块动作",v=h.querySelector(".lv-custom-group")?.value||"organization",ce=K.value==="attr"?"attr":"prefix-suffix";if(!m){d("请输入自定义动作名称",2e3,"info","块助手");return}let ke=(h.querySelector(".lv-custom-attr-key")?.value||"").trim(),se=ke?/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(ke)?ke:`custom-${ke.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`:"",de={id:`custom-act-${ve.now()}`,label:m,glyph:y,subtitle:b,group:v,actionType:ce,prefix:h.querySelector(".lv-custom-prefix")?.value,suffix:h.querySelector(".lv-custom-suffix")?.value,attrKey:se,attrValue:h.querySelector(".lv-custom-attr-val")?.value,createdAt:ve.now()},zt=it();zt.push(de),Rt(zt),Yt(de),t.add(de.id),h.style.display="none",Q(),q(),d(`已成功创建自定义动作【${m}】并加入资产库`,2200,"info","块助手")}),Z.querySelector(".lv-store-scan-btn")?.addEventListener("click",()=>{kt(!0),d(`已重新探测运行环境，当前可用动作总数: ${xe.size}`,2e3,"info","块助手"),ue(),q()}),Z.querySelector(".lv-store-reset-btn")?.addEventListener("click",()=>{t=new Set(ot),r=[...rt],o=Pe,f="all-star",O("all-star");try{typeof ie<"u"&&ie.removeItem("lv_cards_block_action_usage")}catch{}Q(),q(),d("已恢复推荐默认预设，并重置动作使用频次学习",2e3,"info","块助手")}),Z.querySelector(".lv-store-save-btn")?.addEventListener("click",()=>{let m={version:1,enabledActionIds:Array.from(t),pinnedActionIds:r,doubleClickActionId:o};Ct(m),n?.onConfigChange?.(m);try{typeof c<"u"&&c.dispatchEvent(new et("lv-block-action-config-changed",{detail:m}))}catch{}W(),d(`块助手资产库配置已保存（已启用 ${t.size} 项，常驻 ${r.length} 项）`,2200,"info","块助手")}),i.body.appendChild(I),te(),R(),ue(),q()},Tn="lv_ba_action_usage_v1",mr=10,Cn=()=>{try{let n=ie?.getItem(Tn),e=n?JSON.parse(n):null;return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}catch{return{}}},yr=n=>{try{let e=Cn();e[n]=(Number(e[n])||0)+1,ie?.setItem(Tn,JSON.stringify(e))}catch{}},hr=(n,e)=>{if(!i||typeof i.querySelectorAll!="function")return[n];try{let r=e?.closest?.(".protyle")||je()||i,a=Array.from(r.querySelectorAll(".protyle-wysiwyg--select[data-node-id]")).map(s=>s.getAttribute("data-node-id")||"").filter(Boolean);if(a.length>1)return a.includes(n)?a:[n,...a]}catch{}return[n]},vr=(n,e,t)=>{if(!be()||typeof i>"u"||!i.body||e&&qe(e))return;let r=e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:P(n)||e;if(r&&qe(r))return;It(),ft(".lv-bam, .lv-bam-mobile-mask");let o=ae(),a=dt(n,r),s=a.blockId||n,l=hr(s,r),f=l.length>1,u=o.getPinnedActions(!1,a).filter(g=>g.installed!==!1),p=new Set(u.map(g=>g.id)),L=o.getEnabledActions(!1,a).filter(g=>g.installed!==!1&&!p.has(g.id)),T=[...u,...L],z=T.some(g=>g.id==="toggle-block-fold"),I=T.some(g=>g.id==="duplicate-block"),w=T.filter(g=>!(z&&g.id==="toggle-fold-block"||I&&g.id==="native-clone-block"||f&&g.singleOnly)),S=Cn(),B=g=>[...g].sort((V,fe)=>(Number(S[fe.id])||0)-(Number(S[V.id])||0)),_=new Set(w.filter(g=>p.has(g.id)&&!g.destructive).map(g=>g.id)),k=w.filter(g=>_.has(g.id)),E=w.filter(g=>g.destructive===!0),$=w.filter(g=>!_.has(g.id)&&!g.destructive),C=B($.filter(g=>g.sourceType==="native"||g.group==="native"||g.group==="organization"||g.group==="clipboard")),H=B($.filter(g=>!(g.sourceType==="native"||g.group==="native"||g.group==="organization"||g.group==="clipboard"))),ne=typeof c<"u"&&c.innerWidth||1200,R=typeof c<"u"&&c.innerHeight||800,G=!1;try{G=typeof c<"u"&&typeof c.matchMedia=="function"?!!c.matchMedia("(pointer: coarse)")?.matches:!1}catch{}let te=ne<=640||G||Ve(),ye=k.length+C.length+H.length+E.length,X=!te&&ye>mr,A=null,h=i.createElement("div");h.className=te?"lv-bam lv-bam--mobile-sheet":X?"lv-bam lv-bam--dense":"lv-bam",h.setAttribute("role","menu"),h.setAttribute("data-block-id",n),h.setAttribute("data-readonly",a.isReadOnly?"true":"false"),h.setAttribute("data-density",X?"command":"focus"),f&&h.setAttribute("data-batch-count",String(l.length));let N=i.createElement("div");N.className="lv-bam__header";let re=f?`批量操作 (${l.length} 块)`:a.isCard?"块助手 · 已制卡":"块助手";N.innerHTML=`<span>${j(re)}</span>${a.isReadOnly?'<span class="lv-bam__readonly-tag">只读</span>':""}`,h.appendChild(N);let D=null,Z=null,q=()=>{if(Z!==null&&typeof nt=="function"){try{nt(Z)}catch{}Z=null}try{D?.()}catch{}D=null;try{h.remove()}catch{}try{A?.remove()}catch{}typeof i<"u"&&(i.removeEventListener("keydown",he,!0),i.removeEventListener("mousedown",Ee,!0),i.removeEventListener("scroll",W,!0)),typeof c<"u"&&typeof c.removeEventListener=="function"&&(c.removeEventListener("scroll",W,!0),c.removeEventListener("resize",W))},Q=()=>{if(te){h.style.left="0px",h.style.right="0px",h.style.bottom="0px",h.style.top="auto";return}let g=typeof c<"u"&&c.innerWidth||1200,V=typeof c<"u"&&c.innerHeight||800,fe=Math.max(240,Math.min(X?500:340,Number(h.offsetWidth)||(X?460:280))),O=Math.max(180,Math.min(Math.round(V*.68),Number(h.offsetHeight)||320)),Y=80,K=80;try{let J=e&&typeof e.getBoundingClientRect=="function"?e:r;if(J&&typeof J.getBoundingClientRect=="function"){let m=J.getBoundingClientRect(),v=!!(J?.closest?.("#lv-shared-block-capsule")||J?.id==="lv-shared-block-capsule")||m.left+fe>g-12?m.right-fe:m.left;K=Math.max(12,Math.min(g-fe-12,v)),m.bottom+6+O<=V-12?Y=Math.max(12,m.bottom+6):m.top-O-6>=12?Y=m.top-O-6:Y=Math.max(12,Math.min(V-O-12,m.bottom+6))}}catch{}h.style.top=`${Math.round(Y)}px`,h.style.left=`${Math.round(K)}px`},ue=g=>{if(q(),a.isReadOnly&&!un(g)){d("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手");return}yr(g.id),Promise.resolve(g.execute(s,a,f?l:void 0)).catch(()=>{})},he=g=>{if(g.isComposing||g.keyCode===229)return;if(g.key==="Escape"){g.preventDefault(),q();return}if(!g.ctrlKey&&!g.altKey&&!g.metaKey&&/^[1-9]$/.test(g.key)){let O=Number(g.key)-1,Y=Array.from(h.querySelectorAll(".lv-bam__quick-btn")),K=Y.length>0?Y:Array.from(h.querySelectorAll(".lv-bam-item"));if(K[O]){g.preventDefault(),g.stopPropagation(),K[O].click();return}}let V=g.key==="ArrowDown"||g.key==="ArrowUp",fe=X&&(g.key==="ArrowRight"||g.key==="ArrowLeft");if(V||fe){g.preventDefault();let O=Array.from(h.querySelectorAll(".lv-bam-item"));if(O.length===0)return;let Y=i.activeElement,K=O.indexOf(Y),J=0;g.key==="ArrowRight"?J=Math.min(O.length-1,K<0?0:K+1):g.key==="ArrowLeft"?J=Math.max(0,K<=0?0:K-1):g.key==="ArrowDown"?J=K<0?0:(K+1)%O.length:J=K<=0?O.length-1:(K-1+O.length)%O.length,O[J]?.focus?.({preventScroll:!0});return}if(g.key==="Enter"){let O=i.activeElement;O&&Ie(h,O)&&O.classList?.contains?.("lv-bam-item")&&(g.preventDefault(),O.click())}},Ee=g=>{g.target&&!Ie(h,g.target)&&(g.target?.closest?.('#lv-shared-block-capsule [data-role="capsule-trigger"]')&&t?.onClosedByTrigger?.(),q())},W=g=>{if(g&&g.type==="scroll"&&g.target&&Ie(h,g.target))return;if(g?.type==="resize"&&te){Q();return}let V=e&&typeof e.getBoundingClientRect=="function"?e:r;if(!(g?.type!=="resize"&&V&&V.isConnected!==!1&&typeof V.getBoundingClientRect=="function"&&typeof Ke=="function")){q();return}Z===null&&(Z=Ke(()=>{if(Z=null,!!h.isConnected){try{let O=V.getBoundingClientRect(),Y=typeof c<"u"&&c.innerHeight||800;if(!O||O.width<=0||O.height<=0||O.bottom<0||O.top>Y){q();return}}catch{q();return}Q()}}))};if(D=Fe.push({id:"lv-builtin-bam-menu",type:"menu",dismiss:()=>(q(),!0)}),te){A=i.createElement("div"),A.className="lv-bam-mobile-mask",A.setAttribute("aria-hidden","true");let g=V=>{V.preventDefault(),V.stopPropagation(),q()};A.addEventListener("mousedown",g),A.addEventListener("touchend",g),A.addEventListener("click",g)}let Re=(g,V,fe,O=!1)=>{let Y=i.createElement("div");Y.className=O?"lv-bam-group-header lv-bam-group-header--danger":"lv-bam-group-header",Y.setAttribute("data-group",V),Y.textContent=X?`${g} (${fe})`:g,h.appendChild(Y)},Se=(g,V,fe=!1)=>{let O=X&&!fe,Y=O?i.createElement("div"):h;O&&(Y.className="lv-bam__grid");for(let K of g){let J=i.createElement("button");J.type="button",J.className=K.destructive?"lv-bam-item lv-bam-item--danger":"lv-bam-item",J.setAttribute("role","menuitem"),J.setAttribute("data-action-id",K.id),K.destructive&&J.setAttribute("data-danger","true"),V&&J.setAttribute("data-pinned","true");let m=typeof K.getDynamicLabel=="function"?K.getDynamicLabel(a):K.label;O&&K.subtitle&&(J.title=K.subtitle);let y=V?'<span class="lv-bam-badge lv-bam-badge--pinned">⭐ 优先</span>':K.badgeText?`<span class="lv-bam-badge" style="font-size:10px;color:var(--b3-theme-on-surface-light,#6c6c6c);flex-shrink:0;">${j(K.badgeText)}</span>`:"",b=!O&&K.subtitle?`<span class="lv-bam__item-sub">${j(K.subtitle)}</span>`:"";J.innerHTML=`<span>${j(K.glyph||"⚡")}</span><span class="lv-bam__item-main"><span class="lv-bam__item-title">${j(m)}</span>${b}</span>${y}`,J.addEventListener("click",v=>{v.stopPropagation(),ue(K)}),Y.appendChild(J)}O&&h.appendChild(Y)};if(k.length>0){let g=i.createElement("div");g.className="lv-bam__quick-bar",k.slice(0,9).forEach((V,fe)=>{let O=i.createElement("button");O.type="button",O.className="lv-bam__quick-btn",O.setAttribute("data-action-id",V.id);let Y=typeof V.getDynamicLabel=="function"?V.getDynamicLabel(a):V.label;O.innerHTML=`${te?"":`<span class="lv-bam__kbd-num">${fe+1}</span>`}<span>${j(V.glyph||"⚡")}</span><span>${j(Y)}</span>`,O.addEventListener("click",K=>{K.stopPropagation(),ue(V)}),g.appendChild(O)}),h.appendChild(g),Re("⭐ 优先常驻","pinned",k.length),Se(k,!0)}if(C.length>0){if(k.length>0){let g=i.createElement("div");g.className="lv-bam-divider",g.setAttribute("role","separator"),h.appendChild(g)}Re("原生块操作","native",C.length),Se(C,!1)}if(H.length>0){if(k.length>0||C.length>0){let g=i.createElement("div");g.className="lv-bam-divider",g.setAttribute("role","separator"),h.appendChild(g)}Re("生态增强","ecosystem",H.length),Se(H,!1)}if(E.length>0){let g=i.createElement("div");g.className="lv-bam-divider lv-bam-divider--danger",g.setAttribute("role","separator"),h.appendChild(g),Re("⚠️ 危险操作","danger",E.length,!0),Se(E,!1,!0)}let pe=i.createElement("button");if(pe.type="button",pe.className="lv-bam-store-btn",pe.style.cssText="margin-top:4px;padding:6px 8px;border:none;border-top:1px solid var(--b3-border-color,rgba(128,128,128,0.16));background:transparent;color:var(--b3-theme-on-surface-light,#6c6c6c);cursor:pointer;text-align:left;font-size:11px;width:100%;box-sizing:border-box;display:flex;align-items:center;gap:6px;flex-shrink:0;",pe.textContent="📦 资产库 · 定制动作与双击快捷操作…",pe.addEventListener("click",g=>{g.stopPropagation(),q(),o.openStoreDialog()}),h.appendChild(pe),!te){let g=i.createElement("div");g.className="lv-bam__footer",g.innerHTML=`<span>↑↓${X?"←→":""} 选择 · 1~9 直达 · Enter 确认 · Esc 关闭</span>`,h.appendChild(g)}typeof i<"u"&&typeof i.addEventListener=="function"&&(i.addEventListener("keydown",he,!0),i.addEventListener("mousedown",Ee,!0),i.addEventListener("scroll",W,!0)),typeof c<"u"&&typeof c.addEventListener=="function"&&(c.addEventListener("scroll",W,!0),c.addEventListener("resize",W)),A&&i.body.appendChild(A),i.body.appendChild(h),Q()},Ln=async(n,e)=>{let t=Ne(Ue().doubleClickActionId);if(!be())return{ok:!1,status:"master_switch_disabled",actionId:t};if(!t||t===Te)return{ok:!1,status:"double_click_disabled",actionId:Te};let r=e&&typeof e.blockId=="string"?e:dt(n,e||void 0);kt();let o=xe.get(t);return!o||o.installed===!1?{ok:!1,status:"action_unavailable_or_uninstalled",actionId:t}:o.destructive||o.id==="delete-block"||o.id==="cut-block"?{ok:!1,status:"destructive_blocked",actionId:t}:r.isReadOnly&&!un(o)?(d("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手"),{ok:!1,status:"readonly_blocked",actionId:t}):x.isActionAllowedForSnapshot(o,r)?(await o.execute(r.blockId||n,r),{ok:!0,status:"executed",actionId:t}):(d(`当前块不支持「${o.label}」`,1800,"info","块助手"),{ok:!1,status:"context_filtered_unavailable",actionId:t})},wt="/data/storage/petal/lv-kit-prefs.json",Zt=()=>(typeof x.getBaSharedState=="function"?x.getBaSharedState():null)||{},xr=async()=>{try{let n=null;if(typeof Et=="function")try{let e=await Et("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:wt})});if(e&&(e.status===200||e.status===void 0&&e.ok!==!1)){let t=null;if(typeof e.text=="function"){let r=await e.text();if(r)try{t=JSON.parse(r)}catch{}}else if(typeof e.json=="function")try{t=await e.json()}catch{}if(t&&typeof t=="object"&&!Array.isArray(t))if(typeof t.code=="number")if(t.code===0&&t.data){let r=typeof t.data=="string"?JSON.parse(t.data):t.data;r&&typeof r=="object"&&(n=r)}else t.version===1&&(n=t);else n=t}}catch{}if(!n&&typeof F=="function")try{let e=await F("/api/file/getFile",{path:wt});if(e&&e.code===0&&e.data){let t=typeof e.data=="string"?JSON.parse(e.data):e.data;t&&typeof t=="object"&&!Array.isArray(t)&&(n=t)}}catch{}return!n||typeof n!="object"||Array.isArray(n)||n.version!==1&&typeof n.blockAssistantEnabled!="boolean"&&!n.ecosystemToggles?null:n}catch{return null}},kr=async n=>{try{let e=JSON.stringify(n,null,2);if(typeof FormData<"u"&&typeof Blob<"u"&&typeof Et=="function"){let t=new FormData;t.append("path",wt),t.append("isDir","false"),t.append("file",new Blob([e],{type:"application/json"}),"lv-kit-prefs.json");let r=await Et("/api/file/putFile",{method:"POST",body:t});return!(r&&r.ok===!1)}if(typeof F=="function")return(await F("/api/file/putFile",{path:wt,file:e,isDir:!1}))?.code===0}catch{}return!1},wr=async()=>{let n=Zt();if(n.prefsWriteInFlight){n.prefsWriteNeedsResync=!0;return}n.prefsWriteInFlight=!0;try{do{n.prefsWriteNeedsResync=!1;let e=be(),t={..._t(),blockAssistant:e};await kr({version:1,blockAssistantEnabled:e,ecosystemToggles:t,updatedAt:ve.now()})}while(n.prefsWriteNeedsResync)}catch{}finally{n.prefsWriteInFlight=!1}},Er=n=>{if(typeof c>"u")return;let e=Zt();e.prefsWriteTimer!==null&&e.prefsWriteTimer!==void 0||(e.prefsWriteTimer=He(()=>{e.prefsWriteTimer=null,wr()},0))},_n=async()=>{if(typeof c>"u")return;let n=Zt();if(n.prefsSynced)return;if(n.prefsSyncPromise)return await n.prefsSyncPromise;let e=(async()=>{let t=Number(n.writeEpoch||0);if(t>0){n.prefsSynced=!0;return}let r=await xr();n.prefsSynced=!0;let o=Number(n.writeEpoch||0);if(o!==t||o>0||!r)return;let a=ie||x.getSafeLocalStorage?.()||null,s=typeof r.blockAssistantEnabled=="boolean"?r.blockAssistantEnabled:typeof r.ecosystemToggles?.blockAssistant=="boolean"?r.ecosystemToggles.blockAssistant:null,l=!1;if(r.ecosystemToggles&&typeof r.ecosystemToggles=="object"&&!Array.isArray(r.ecosystemToggles)&&!!!a?.getItem("lv_ecosystem_toggles_v1")){let u=_t(),p={...u,...r.ecosystemToggles,aiSharedKeyAllowedPlugins:{...u.aiSharedKeyAllowedPlugins||{},...r.ecosystemToggles.aiSharedKeyAllowedPlugins&&typeof r.ecosystemToggles.aiSharedKeyAllowedPlugins=="object"?r.ecosystemToggles.aiSharedKeyAllowedPlugins:{}}};typeof s=="boolean"&&(p.blockAssistant=s);try{a?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(p))}catch{}st("lv_ecosystem_toggles_v1");try{x.applyEcosystemToggleSideEffects?.(p)}catch{}try{c.dispatchEvent?.(new et("lv-ecosystem-toggles-changed",{detail:p}))}catch{}l=!0}if(s===!1){try{a?.setItem("lv_block_assistant_enabled_v1","false")}catch{}n.cachedEnabled=!1,n.noExplicitLs=!1;try{let f=a?.getItem("lv_ecosystem_toggles_v1");if(f){let u=JSON.parse(f);u&&typeof u=="object"&&u.blockAssistant!==!1&&(u.blockAssistant=!1,a?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(u)))}}catch{}st("lv_ecosystem_toggles_v1"),n.cachedEnabled=!1;try{ae().dispose()}catch{}Ht();try{c.dispatchEvent?.(new et("lv-block-assistant-toggle",{detail:{enabled:!1}}))}catch{}}else if(s===!0){if(!!n.noExplicitLs||(a?a.getItem("lv_block_assistant_enabled_v1")===null:!1)){try{a?.setItem("lv_block_assistant_enabled_v1","true")}catch{}n.cachedEnabled=!0,n.noExplicitLs=!1;try{let u=a?.getItem("lv_ecosystem_toggles_v1");if(u){let p=JSON.parse(u);p&&typeof p=="object"&&p.blockAssistant!==!0&&(p.blockAssistant=!0,a?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(p)))}}catch{}st("lv_ecosystem_toggles_v1"),n.cachedEnabled=!0,yn();try{c.dispatchEvent?.(new et("lv-block-assistant-toggle",{detail:{enabled:!0}}))}catch{}}}else l&&st("lv_ecosystem_toggles_v1")})();n.prefsSyncPromise=e;try{await e}finally{n.prefsSyncPromise===e&&(n.prefsSyncPromise=null)}};if(typeof c<"u")try{_n()}catch{}return{version:In,LV_KIT_PREFS_FILE_PATH:wt,syncPrefsFromDisk:_n,savePrefsToDisk:Er,BLOCK_MORPH_TARGETS:Ye,extractCoreMarkdown:Ft,detectCurrentBlockType:Vt,isBlockOrProtyleReadOnly:ee,isFlashcardBlockElement:pn,buildBlockSnapshot:dt,safeTransformBlockMarkdown:Kt,getPureBlockMarkdown:ut,morphBlockTypeTo:Jt,openBlockTypeMorphPicker:hn,initCuratedActions:kn,scanPlugins:kt,openStoreDialog:br,openUniqueBamMenu:vr,executeDoubleClickActionInternal:Ln,readStoreConfigFromStorage:Ue,writeStoreConfigToStorage:Ct,resetStoreConfigToDefault:Rn,hasLegacyBlockAssistantCustomization:Kn,normalizeBlockActionId:qt,normalizeDoubleClickActionId:Ne,invalidateStoreConfigCache:()=>{ze=null},syncSharedCapsuleState:yn,teardownSharedCapsuleController:Ht,unmountSharedCapsule:me,cancelPendingCapsuleSchedule:Le,refreshCapsuleInternal:tr,getSharedCapsuleStatus:nr,handleAltBKeyDown:rr,registerBaNativeSlotsHost:Xn,unregisterBaNativeSlotsHost:Zn,notifyMenuClosedByTrigger:()=>{xt(),Ge=ve.now()},getScanCacheStatus:()=>({lastScanTime:Pt,scanCount:An,fingerprint:Xt,ttlMs:wn})}}var Hn={protocol:210,init:$n};try{if(typeof window<"u"){let x=window;x.__LV_KIT_CHUNKS__||(x.__LV_KIT_CHUNKS__={}),x.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=Hn}}catch{}var Vr=Hn;return Kr(jr);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
