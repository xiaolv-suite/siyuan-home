/* lv-kit-ba-store v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var sn=Object.defineProperty;var Or=Object.getOwnPropertyDescriptor;var Nr=Object.getOwnPropertyNames;var qr=Object.prototype.hasOwnProperty;var Rr=(k,c)=>{for(var s in c)sn(k,s,{get:c[s],enumerable:!0})},Kr=(k,c,s,ie)=>{if(c&&typeof c=="object"||typeof c=="function")for(let Be of Nr(c))!qr.call(k,Be)&&Be!==s&&sn(k,Be,{get:()=>c[Be],enumerable:!(ie=Or(c,Be))||ie.enumerable});return k};var Fr=k=>Kr(sn({},"__esModule",{value:!0}),k);var Ur={};Rr(Ur,{createBaStoreChunk:()=>zn,default:()=>jr});var Vr=`:is(#lv-block-action-store-mask,#lv-block-ai-result-card,.lv-bam){--lv-ba-warn-text:#b45309;--lv-ba-ok-text:#047857;--lv-ba-info-text:#0284c7}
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
    left: -8px;
    top: 0;
    bottom: 0;
    width: 8px;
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
    inset: -4px;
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
`;function zn(k){let c=k.window,s=k.document,ie=k.localStorage,Be=k.navigator||(typeof globalThis<"u"?globalThis.navigator:void 0),be=k.Date||globalThis.Date,Et=k.fetch,et=k.CustomEvent,Ie=k.setTimeout,tt=k.clearTimeout,Ve=k.requestAnimationFrame,nt=k.cancelAnimationFrame,Nn=k.PROTOCOL_VERSION??210,Pe=k.safeNodeContains||((t,e)=>{if(!t||!e||typeof t!="object"||typeof e!="object")return!1;let n=t;if(typeof n.contains!="function")return!1;try{if(typeof Node=="function"){let r=t instanceof Node,o=e instanceof Node;if(r&&!o||!o&&typeof e.nodeType!="number")return!1}else if(typeof e.nodeType!="number")return!1;return!!n.contains(e)}catch{return!1}}),D=k.escapeHtml,je=k.lvSurfaceStack,qn=k.getSharedLaunchpadRegistry,Ue=k.isMobileFrontend,d=k.showMessage,V=k.lvKernelPost,Rn=k.mountLvAiThinkingCard,De=k.queryActiveProtyle,Ot=k.lvConfirm,Kn=k.lvPrompt,Fn=k.openQuickWorkspaceConfig,me=k.readBlockAssistantEnabled,Vn=k.setBlockAssistantEnabledInternal,Nt="lv_block_assistant_custom_actions_v1",At="lv_block_assistant_store_v1",qt="lv_block_action_store_v1",ze=k.DEFAULT_DOUBLE_CLICK_ACTION_ID||"morph-block-type",Te=k.DOUBLE_CLICK_ACTION_DISABLED||"none",rt=["morph-block-type","focus-block","copy-block-ref","toggle-block-fold","duplicate-block"],ot=["morph-block-type","focus-block","copy-embed-ref","toggle-block-fold","duplicate-block","native-move-up","native-move-down","insert-block-above","insert-block-below","cut-block","delete-block","copy-block-content","copy-block-ref","copy-plain-text","copy-block-id","edit-card-qa","make-cloze","make-occlusion","make-superblock-card","add-to-deck","to-exam-question","exam-ai-generate","to-glean-library","ghostreader-explain","capture-quote-common","contacts-interaction","bind-checkin-item","add-memo","copy-code-for-snippet","community-mindmap","plugin-pangu-spacing","plugin-convert-punctuation","plugin-database-attr","plugin-wordcount","plugin-table-format","plugin-toc-locate","plugin-mermaid-zoom"],ln=new Set(["plugin-code-run","plugin-calendar-event","plugin-kanban-card","plugin-card-toolbox-qa","plugin-dailynote-append","plugin-image-tools","custom-actions-script"]),Rt=t=>{let e=String(t??"").trim();return e==="speedswitch-workbench"?"copy-code-for-snippet":e==="add-checkin-item"?"bind-checkin-item":e==="toggle-fold-block"?"toggle-block-fold":e==="native-clone-block"?"duplicate-block":e},qe=t=>{let e=String(t??"").trim();if(!e)return ze;if(e===Te||e==="off"||e==="disabled")return Te;let n=Rt(e);return!n||ln.has(n)||n==="delete-block"||n==="cut-block"?ze:n},Tt=t=>{let e=[];for(let n of t){let r=Rt(n);!r||ln.has(r)||e.includes(r)||e.push(r)}return e},Oe=null,at=t=>({...t,enabledActionIds:[...t.enabledActionIds],pinnedActionIds:[...t.pinnedActionIds]}),We=()=>{if(Oe!==null)return at(Oe);let t=()=>({version:1,enabledActionIds:[...ot],pinnedActionIds:[...rt],doubleClickActionId:ze});try{if(typeof ie>"u")return t();let n=ie.getItem(At)||ie.getItem(qt);if(!n){let o=t();return Oe=at(o),o}let r=JSON.parse(n);if(r&&Array.isArray(r.enabledActionIds)&&Array.isArray(r.pinnedActionIds)){let o={...r,enabledActionIds:Tt(r.enabledActionIds),pinnedActionIds:Tt(r.pinnedActionIds),doubleClickActionId:qe(r.doubleClickActionId)};return Oe=at(o),o}}catch{}let e=t();return typeof ie<"u"&&(Oe=at(e)),e},Ct=t=>{try{let e=We(),n={...t,version:typeof t.version=="number"?t.version:1,enabledActionIds:Tt(Array.isArray(t.enabledActionIds)?t.enabledActionIds:e.enabledActionIds),pinnedActionIds:Tt(Array.isArray(t.pinnedActionIds)?t.pinnedActionIds:e.pinnedActionIds),doubleClickActionId:t.doubleClickActionId!==void 0?qe(t.doubleClickActionId):e.doubleClickActionId||ze,updatedAt:be.now()};Oe=at(n),typeof ie<"u"&&(ie.setItem(At,JSON.stringify(n)),typeof c<"u"&&c.dispatchEvent(new et("lv-block-action-store-updated",{detail:n})))}catch{}},jn=()=>{let t={version:1,enabledActionIds:[...ot],pinnedActionIds:[...rt],doubleClickActionId:ze};return Ct(t),t},cn=t=>{try{let e=JSON.parse(t.getItem(Nt)||"null");if(Array.isArray(e)&&e.length>0)return!0}catch{}for(let e of[At,qt])try{let n=JSON.parse(t.getItem(e)||"null");if(!n||typeof n!="object")continue;if(typeof n.updatedAt=="number"&&n.updatedAt>0||Array.isArray(n.pinnedActionIds)&&JSON.stringify(n.pinnedActionIds)!==JSON.stringify(rt)||Array.isArray(n.enabledActionIds)&&JSON.stringify(n.enabledActionIds)!==JSON.stringify(ot)||typeof n.doubleClickActionId=="string"&&n.doubleClickActionId&&n.doubleClickActionId!==ze)return!0}catch{}try{let e=JSON.parse(t.getItem("lv_cards_block_action_usage")||"null");if(e&&typeof e=="object"&&!Array.isArray(e)&&Object.keys(e).length>0)return!0}catch{}return!1},it=()=>{try{if(typeof ie>"u")return[];let t=ie.getItem(Nt);if(!t)return[];let e=JSON.parse(t);return Array.isArray(e)?e.filter(n=>n&&(n.actionType==="prefix-suffix"||n.actionType==="attr")):[]}catch{return[]}},Kt=t=>{try{typeof ie<"u"&&ie.setItem(Nt,JSON.stringify(t))}catch{}},st=t=>{(!t||t===At||t===qt)&&(Oe=null),k.invalidateBlockAssistantConfigCache?.(t)},xe=k.sharedBlockActions,Lt=k.blockAssistantOwners,Un=k.ensureNoticeKitAiHubMounted,oe=k.getCleanBlockText,Re=k.isInsidePluginReviewOrPreviewSubtree,Ne=k.isExcludedBlockAssistElement,Dn=k.isInsideEditorZeroTouchSubtree||(()=>!1),dn=k.cleanupLegacyBlockAssistantDomResidues||(()=>{}),lt=k.promoteListItemPrimaryAnchor||(t=>t||null),_t=k.getLvEcosystemToggles||(()=>({})),un=k.isIsolatedSettingsOrChildWindow||(()=>!1),ct=k.blockAssistantOpenFns||new Map,Wn=k.blockAssistantBadgeProviders||new Map,pn=k.getBlockAssistantLeader||(()=>null),fn=k.isReadOnlySafeBlockAction,z=k.queryBlockElementById,Z=(t,e)=>{try{let n=typeof c<"u"?c:null;if(n?.siyuan?.isReadOnly===!0||n?.isReadOnly===!0||n?.siyuan?.config?.readonly===!0||n?.siyuan?.isPublish===!0)return!0;let r=e||(t?z(t):null),o=r?.closest?.(".protyle")||De();if(o&&(o.disabled===!0||o?.model?.editor?.protyle?.disabled===!0||o.getAttribute?.("data-readonly")==="true"||o.classList?.contains?.("protyle--readonly"))||r?.closest?.(".protyle-preview"))return!0;let a=L=>{if(!L)return!1;for(let E of["custom-sy-readonly","custom-siyuan-readonly"]){let C=L.getAttribute?.(E);if(C==="true"||C==="1")return!0}return!1},l=r?.closest?.(".protyle-wysiwyg")||o?.querySelector?.(".protyle-wysiwyg"),i=o?.querySelector?.(".protyle-title");for(let L of[r,l,o,i])if(a(L))return!0;if(Ue())return n?.siyuan?.mobile?.editor?.protyle?.disabled===!0;let f=typeof s<"u"?s.activeElement:null,u=!!(r?.getAttribute?.("contenteditable")==="true"||r?.isContentEditable===!0||r?.querySelector?.('[contenteditable="true"]')),p=!!(f&&Pe(l,f)&&(f.getAttribute?.("contenteditable")==="true"||f.isContentEditable===!0));if(l?.getAttribute?.("contenteditable")==="false"&&!u&&!p||r?.getAttribute?.("contenteditable")==="false"&&!u&&!p)return!0}catch{}return!1},Gn=["custom-riff-decks","custom-riff-title","custom-lv-question","custom-lv-answer","custom-card-answer","custom-riff-answer"],gn=t=>{if(!t||typeof t.hasAttribute!="function"||t.getAttribute?.("data-flashcard-source")==="false")return!1;if(t.getAttribute?.("data-flashcard-source")==="true")return!0;for(let e of Gn)if(t.hasAttribute(e)){let n=t.getAttribute?.(e);if(n!=null&&String(n).trim()!=="")return!0}return!1},dt=(t,e)=>{let n=lt(e||z(t)),r=n?.getAttribute?.("data-node-id")||t,o=n?.getAttribute?.("data-type")||"",a=n?.getAttribute?.("data-subtype")||"",l=o==="NodeHeading"?"heading":o==="NodeCodeBlock"?"code":o==="NodeMathBlock"?"math":o==="NodeTable"?"table":o==="NodeAttributeView"?"av":o==="NodeList"||o==="NodeListItem"?a==="t"?"task":a==="o"?"ordered-list":"list":o==="NodeBlockquote"?"quote":o==="NodeSuperBlock"?"superblock":o==="NodeDocument"?"document":"paragraph",i=oe(n),f=!!n?.querySelector?.("img"),u=!!n?.querySelector?.("svg"),p=!!(/^(mermaid|echarts|graphviz|plantuml)$/i.test(a)||n?.querySelector?.('[data-subtype="mermaid"], .language-mermaid')),L=gn(n),E=!!(n?.getAttribute?.("fold")==="1"||n?.getAttribute?.("data-fold")==="1"||n?.classList?.contains?.("protyle-wysiwyg--fold")),$=(n?.closest?.(".protyle")||De())?.querySelector?.(".protyle-wysiwyg")?.getAttribute?.("data-doc-id")||void 0;return{blockId:r,docId:$,blockKind:l,rawType:o,subtype:a,cleanText:i,hasText:i.length>0,hasImage:f,hasSvg:u,hasMermaid:p,isDocument:o==="NodeDocument",isCard:L,isAv:l==="av",isFolded:E,isReadOnly:Z(r,n)}},ut=(t,e)=>cr(t,e),Ft=(t,e)=>dr(t,e),Vt=t=>ur(t),jt=(t,e)=>pr(t,e),ae=k.getBlockAssistantHub,pt=k.removeDetachedBodyPortalById,ft=k.removeDetachedBodyPortalsBySelector,gt=()=>ct.has("siyuan-lv-cards")||!!(typeof s<"u"&&s.getElementById?.("lv-cards-floating-pill")),St="lv-shared-block-capsule",bn=60,Jn=110,Qn=280,Yn=650,Xn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><path d="M17.5 14v7M14 17.5h7" fill="none"/></svg>',bt=()=>{if(Ue()||(typeof c<"u"&&c.innerWidth||1200)<=768)return!0;try{return typeof c<"u"&&typeof c.matchMedia=="function"&&!!c.matchMedia("(pointer: coarse)")?.matches}catch{return!1}},le=null,mt=null,Ge="",Me=null,j=null,yt=!1,ht=null,vt=null,Je=null,we=null,Ce=!1,Ut=0,Bt=NaN,mn=NaN,Mt=0,$t=null,Qe=0,xt=()=>{ht!==null&&(tt(ht),ht=null)},Le=()=>{if(vt!==null&&(tt(vt),vt=null),Je!==null){try{typeof nt=="function"?nt(Je):tt(Je)}catch{}Je=null}Ce=!1,we=null},ye=(t=!1)=>{if(xt(),le){try{Dn(le)||le.remove()}catch{}t&&(le=null,mt=null,Ge="")}t&&typeof s<"u"&&pt(St),Me=null,j=null},Ht=()=>{if(Le(),ye(!0),Bt=NaN,mn=NaN,Mt=0,$t){try{$t()}catch{}$t=null}yt=!1},Zn=t=>{if(!t||t.isConnected===!1||typeof t.closest=="function"&&t.closest(".fn__none"))return!1;if(typeof s<"u"&&s.body){let e=t,n=0;for(;e&&n<64;){if(e.isConnected===!1||e.classList?.contains?.("fn__none"))return!1;if(e===s.body)return!0;e=e.parentElement,n++}if(e!==s.body)return!1}return!0},Ke=t=>{if(!t)return null;let e=typeof t.width=="number"?t.width:typeof t.right=="number"&&typeof t.left=="number"?t.right-t.left:0,n=typeof t.height=="number"?t.height:typeof t.bottom=="number"&&typeof t.top=="number"?t.bottom-t.top:0,r=typeof t.top=="number"?t.top:0,o=typeof t.bottom=="number"?t.bottom:r+n,a=typeof t.left=="number"?t.left:0,l=typeof t.right=="number"?t.right:a+e;return{width:e,height:n,top:r,bottom:o,left:a,right:l}},yn=t=>{let e=Ke(t);if(!e)return!1;let n=typeof c<"u"&&c.innerHeight||900;return e.width>0&&e.height>0&&e.bottom>24&&e.top<n-24},$e=(t,e)=>{if(!t||typeof t.getAttribute!="function"||!Zn(t)||!t.getAttribute("data-node-id")||t.getAttribute("data-type")==="NodeDocument"||t.id===St||t.classList?.contains?.("lv-shared-ba-capsule")||Ne(t)||Re(t)||t.classList?.contains?.("protyle-title")||t.querySelector?.(":scope > .protyle-title__input"))return!1;if(e?.checkRect&&typeof t.getBoundingClientRect=="function")try{if(!yn(t.getBoundingClientRect()))return!1}catch{return!1}return!0},hn=()=>qe(We().doubleClickActionId),er=()=>{if(le)return le;typeof s<"u"&&pt(St);let t=s.createElement("div");t.id=St,t.className="lv-shared-ba-capsule",t.setAttribute("data-lv-shared-capsule","true");let e=s.createElement("button");e.type="button",e.className="lv-shared-ba-capsule__trigger",e.setAttribute("data-role","capsule-trigger"),e.setAttribute("aria-label","小驴块助手"),e.innerHTML=Xn;let n=()=>{if(!me()||gt())return;let r=Me,o=j;if(!r||!o||!$e(o,{checkRect:!0})){ye(!1);return}ae().openMenu(r,mt||o)};return e.addEventListener("mousedown",r=>{r.preventDefault(),r.stopPropagation()}),e.addEventListener("click",r=>{if(r.stopPropagation(),xt(),typeof s<"u"&&s.querySelector?.(".lv-bam")){ft(".lv-bam, .lv-bam-mobile-mask"),Qe=0;return}if(Qe>0&&be.now()-Qe<400){Qe=0;return}if(hn()===Te){n();return}r.detail&&r.detail>=2||(ht=Ie(()=>{ht=null,n()},180))}),e.addEventListener("dblclick",r=>{r.preventDefault(),r.stopPropagation(),xt(),Qe=0,ft(".lv-bam");let o=Me,a=j;if(!o||!a||!$e(a,{checkRect:!0})){ye(!1);return}let l=dt(o,a);Sn(o,l)}),t.appendChild(e),le=t,mt=e,Ge="",t},Dt=()=>{if(typeof s>"u"||typeof s.querySelectorAll!="function")return!1;try{let t=s.querySelectorAll("dialog[open]");for(let e=0;e<t.length;e++){let n=t[e];if(!(!n||n.hidden===!0||n.style?.display==="none"||n.classList?.contains?.("fn__none")))return!0}}catch{}return!1},Wt=t=>{let e=pn();if(typeof s>"u"||!s.body||!me()||_t().blockAssistantAltBOnly===!0||un()||gt()||bt()||Dt()||Lt.size===0&&!e||!$e(t)){ye(!1);return}let n=t.getAttribute("data-node-id")||"";if(!n){ye(!1);return}let r=Z(n,t)?"true":"false";if(Me===n&&j===t&&le?.isConnected&&le.parentElement===s.body&&le.getAttribute?.("data-readonly")===r)return;let o=null;try{if(typeof t.getBoundingClientRect=="function"&&(o=Ke(t.getBoundingClientRect()),!yn(o))){ye(!1);return}}catch{ye(!1);return}let a=typeof c<"u"&&c.innerWidth||1200,l=typeof c<"u"&&c.innerHeight||900;if(o){let x=t.closest?.(".protyle-content")||t.closest?.(".protyle")||t.closest?.(".protyle-wysiwyg"),B=a;if(x&&typeof x.getBoundingClientRect=="function")try{let M=Ke(x.getBoundingClientRect());M&&M.width>o.width+16&&(B=Math.min(a,M.right))}catch{}if(B-(o.right+8)<56){ye(!1);return}}It(),xt();let i=dt(n,t),f=null;for(let x of Wn.values())try{let B=x(n,t);if(B&&(B.isCard||B.dotColor||B.tooltipHint)){f=B,B.isCard&&(i.isCard=!0);break}}catch{}let u=hn(),p=u!==Te?xe.get(u):null,L=p&&p.installed!==!1?`双击：${p.label}`:"双击已关闭",E=er();Me=n,j=t,E.setAttribute("data-block-id",n),E.setAttribute("data-readonly",i.isReadOnly?"true":"false"),E.setAttribute("data-is-card",i.isCard?"true":"false");let C=`${i.isReadOnly?"1":"0"}|${i.isCard?"1":"0"}|${f?.tooltipHint||""}|${L}`;Ge!==C&&(Ge=C,mt&&mt.setAttribute("title",`${i.isReadOnly?"只读":""}块助手 · ${f?.tooltipHint||(i.isCard?"已制卡":"点击展开菜单")} · ${L}`)),(!E.isConnected||E.parentElement!==s.body)&&s.body.appendChild(E);let $=x=>{let B=Math.max(26,Number(E.offsetWidth)||26),M=Math.max(26,Number(E.offsetHeight)||26),_=Math.max(8,a-B-8),w=Math.max(8,l-M-8),A=(J,O,F)=>Math.max(O,Math.min(F,J)),H=x?x.right+8:240;if(x&&j)try{let J=null;if(typeof j.querySelector=="function")try{J=j.querySelector(":scope > .protyle-attr > .protyle-attr--refcount")}catch{}if(!J&&j.children)for(let O=0;O<j.children.length;O++){let F=j.children[O];if(F?.classList?.contains?.("protyle-attr")){J=F.querySelector?.(".protyle-attr--refcount");break}}if(J&&typeof J.getBoundingClientRect=="function"){let O=Ke(J.getBoundingClientRect());if(O&&O.width>0&&O.right>x.right){let F=Math.max(x.right+8,O.right+6);F<=_&&(H=F)}}}catch{}let S=A(H,8,_),P=A(x?x.top:72,8,w);E.style.transform=`translate3d(${Math.round(S)}px, ${Math.round(P)}px, 0)`};if($(o),!E.__lvHoverPosBound){E.__lvHoverPosBound=!0;let x=()=>{if(!(!j||typeof j.getBoundingClientRect!="function"))try{$(Ke(j.getBoundingClientRect()))}catch{}};E.addEventListener("mouseenter",x),E.addEventListener("focusin",x)}},Gt=t=>{if(typeof c>"u"||!t)return;let e=c;if(e.__LV_BA_NATIVE_ACTIVE__?.host===t)return;try{t.addIcons?.('<symbol id="iconLvBa" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M17.5 14v7M14 17.5h7" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>')}catch{}let n=i=>{if(!me())return;let f=i?.protyle||i,u=null,p=C=>{let $=C&&(C.nodeType===1?C:C.parentElement),x=lt($?.closest?.(".protyle-wysiwyg [data-node-id]"));x&&!Ne(x)&&x.getAttribute("data-type")!=="NodeDocument"&&(u=x)};if(p(f?.toolbar?.range?.startContainer),!u&&typeof s<"u")try{p(s.getSelection?.()?.anchorNode)}catch{}let L=f?.wysiwyg?.element||De()?.querySelector?.(".protyle-wysiwyg");!u&&L?.querySelector&&(u=L.querySelector(".protyle-wysiwyg--select[data-node-id], [data-node-id]:focus-within")||L.querySelector('[data-node-id]:not([data-type="NodeDocument"])')),u=lt(u);let E=u?.getAttribute?.("data-node-id")||"";if(!E||!u){d("请先轻触或选中正文块",1800,"info","块助手");return}ae().openMenu(E,u)},r=typeof t.updateProtyleToolbar=="function"?t.updateProtyleToolbar:null;t.updateProtyleToolbar=function(i){let f=r?r.call(this,i):i,u=Array.isArray(f)?f:Array.isArray(i)?i:[];return me()&&Ue()&&!ct.has("siyuan-lv-cards")&&!u.some(p=>p?.name==="lv-block-assistant")?[...u,{name:"lv-block-assistant",icon:"iconLvBa",tip:"小驴块助手",tipPosition:"n",click:p=>n(p)}]:u};let o=i=>{let f=i?.detail;if(!me()||ct.has("siyuan-lv-cards")||!f?.blockElements?.length)return;let u=f.blockElements[0],p=u?.getAttribute?.("data-node-id");if(!p||!u)return;let L={icon:"iconLvBa",label:"小驴块助手",click:()=>ae().openMenu(p,u)};typeof f.menu?.addItem=="function"?f.menu.addItem(L):Array.isArray(f.menu)&&f.menu.push(L)};try{t.eventBus?.on?.("click-blockicon",o)}catch{}let a=!1,l=()=>{let i=me()&&Ue()&&!ct.has("siyuan-lv-cards");if(i&&!a&&typeof t.addBreadcrumbButton=="function")try{t.addBreadcrumbButton({id:"lv-block-assistant",icon:"iconLvBa",title:"小驴块助手",callback:(f,u)=>n(u)}),a=!0}catch{}else if(!i&&a){try{t.removeBreadcrumbButton?.("lv-block-assistant")}catch{}a=!1}};l(),typeof c?.addEventListener=="function"&&c.addEventListener("lv-block-assistant-toggle",l),e.__LV_BA_NATIVE_ACTIVE__={host:t,cleanup:()=>{if(typeof c?.removeEventListener=="function"&&c.removeEventListener("lv-block-assistant-toggle",l),a){try{t.removeBreadcrumbButton?.("lv-block-assistant")}catch{}a=!1}try{t.eventBus?.off?.("click-blockicon",o)}catch{}if(r)t.updateProtyleToolbar=r;else try{delete t.updateProtyleToolbar}catch{}}}},tr=t=>{if(typeof c>"u"||!t||typeof t!="object")return;let e=c;Array.isArray(e.__LV_BA_NATIVE_HOSTS__)||(e.__LV_BA_NATIVE_HOSTS__=[]),e.__LV_BA_NATIVE_HOSTS__.includes(t)||e.__LV_BA_NATIVE_HOSTS__.push(t),!e.__LV_BA_NATIVE_ACTIVE__&&(t.eventBus||t.addBreadcrumbButton||t.updateProtyleToolbar||t.app)&&Gt(t)},nr=t=>{if(typeof c>"u"||!t)return;let e=c,n=Array.isArray(e.__LV_BA_NATIVE_HOSTS__)?e.__LV_BA_NATIVE_HOSTS__:[];if(e.__LV_BA_NATIVE_ACTIVE__?.host===t){try{e.__LV_BA_NATIVE_ACTIVE__.cleanup()}catch{}e.__LV_BA_NATIVE_ACTIVE__=null;for(let r of n)if(r&&r!==t&&(r.eventBus||r.addBreadcrumbButton||r.updateProtyleToolbar||r.app)){Gt(r);break}}},rr=()=>{if(typeof c>"u")return;let t=c;if(!(t.__LV_BA_NATIVE_ACTIVE__||!Array.isArray(t.__LV_BA_NATIVE_HOSTS__))){for(let e of t.__LV_BA_NATIVE_HOSTS__)if(e&&(e.eventBus||e.addBreadcrumbButton||e.updateProtyleToolbar||e.app)){Gt(e);break}}},vn=()=>{!yt&&typeof s<"u"&&s.body&&dn({keepStoreDialog:!0});let t=pn();if(typeof s>"u"||!me()||un()||gt()||Lt.size===0&&!t){Ht();return}if(rr(),yt||typeof s.addEventListener!="function")return;dn({keepStoreDialog:!0});let e=()=>Ut>0&&be.now()-Ut<Yn,n="#lv-shared-block-capsule, .lv-bam, #lv-block-action-store-mask, #lv-block-type-picker-root",r=_=>{if(!_||typeof _.closest!="function")return null;if(_.closest(n))return j&&$e(j)?j:null;if(_.closest(".protyle-attr, .protyle-icons, [data-flashcard-badge]")||Ne(_)||Re(_))return null;let w=lt(_.closest(".protyle-wysiwyg [data-node-id]"));return $e(w)?w:null},o=()=>!!(le?.isConnected&&le.parentElement===s.body),a=()=>{Le(),(o()||j||Me)&&ye(!1)},l=()=>{Ut=be.now(),a()},i=(_,w=bn)=>{if(_t().blockAssistantAltBOnly===!0||bt()||Dt()){a();return}if(e())return;if(_){if(_===j&&o()){Ce&&we!==_&&Le();return}}else if(!j&&!o()){Ce&&we!==null&&Le();return}if(Ce&&we===_)return;Le(),Ce=!0,we=_,vt=(typeof c<"u"&&typeof c.setTimeout=="function"?c.setTimeout:Ie)(()=>{if(vt=null,!Ce||e()||bt()){Ce=!1,we=null,a();return}if(we&&!$e(we)){Ce=!1,we=null,ye(!1);return}let H=()=>{if(Je=null,!Ce||e()||bt()){Ce=!1,we=null,a();return}let S=we;Ce=!1,we=null,!S||!$e(S)?ye(!1):(S!==j||!o())&&Wt(S)};typeof Ve=="function"?Je=Ve(H):H()},w)},f=_=>{_.target?.closest?.(n)||Le()},u=(_,w)=>{if(!o()||!j||!le||w===j||!$e(j))return!1;let A=_.clientX,H=_.clientY;if(typeof A!="number"||typeof H!="number"||!Number.isFinite(A)||!Number.isFinite(H)||typeof j.getBoundingClientRect!="function")return!1;try{let S=Ke(j.getBoundingClientRect());if(!S)return!1;let P=typeof le.getBoundingClientRect=="function"?Ke(le.getBoundingClientRect()):null,O=!!(P&&P.width>0&&P.width<=60&&P.height>0&&P.height<=60)?P:{left:S.right+8,top:S.top,right:S.right+34,bottom:S.top+26,width:26,height:26},F=Math.min(S.top,O.top),ne=Math.max(S.bottom,O.bottom),he=Math.max(S.right,O.right);if(w&&Pe(w,j)&&H>=F-12&&H<=ne+12&&A>=S.left)return!0;let ee=A<O.left?O.left-A:A>O.right?A-O.right:0,T=H<O.top?O.top-H:H>O.bottom?H-O.bottom:0;if(ee<=24&&T<=24)return!0;if(H>=F-14&&H<=ne+14&&A>=S.left&&A<=he+16){if(!w)return!0;let h=be.now();if(Number.isFinite(Bt)&&Mt>0&&h-Mt<=1500&&A>=Bt-2&&A<=O.right+16)return!0}return!1}catch{return!1}},p=_=>{if(bt()||Dt()){a();return}if(e())return;let w=_;if(w.pointerType&&w.pointerType!=="mouse")return;let A=w.clientX,H=w.clientY,S=typeof A=="number"&&typeof H=="number"&&Number.isFinite(A)&&Number.isFinite(H),P=()=>{S&&(Bt=A,mn=H,Mt=be.now())},J=w.target;if(J?.closest?.(n)){Le(),P();return}let O=r(J);if(o()&&j&&O!==j&&u(w,O)){Le(),P();return}P();let F=!!(O&&o()&&j&&O!==j);i(O,O?F?Jn:bn:Qn)},L=_=>{let w=_,A=w.key||"";if(A==="Escape"){l();return}let H=A==="Shift"||A==="Control"||A==="Alt"||A==="Meta"||A==="CapsLock",S=A==="Backspace"||A==="Delete"||A==="Enter"||A==="ArrowUp"||A==="ArrowDown"||A==="ArrowLeft"||A==="ArrowRight",P=(w.ctrlKey||w.metaKey)&&!H&&/^(x|v|z|y|backspace|delete|enter)$/i.test(A);(S||P||!H&&!w.ctrlKey&&!w.metaKey&&!w.altKey)&&l()},E=()=>{l()},C=_=>{_.target?.closest?.(".lv-bam, #lv-block-action-store-mask, #lv-block-type-picker-root")||a()},$=()=>{a()},x=()=>{Ge="";let _=j;_?.isConnected&&(Me=null,Wt(_))},B=_=>{if(st(_?.key),!me()){Ht();return}x()},M=[["keydown",L],["beforeinput",E],["input",E],["compositionstart",E],["cut",E],["paste",E],["scroll",C],["touchmove",C],["wheel",C]];s.addEventListener("pointerdown",f,{capture:!0,passive:!0}),s.addEventListener("pointermove",p,{passive:!0});for(let[_,w]of M)s.addEventListener(_,w,{capture:!0,passive:!0});typeof c<"u"&&typeof c.addEventListener=="function"&&(c.addEventListener("scroll",C,{passive:!0}),c.addEventListener("resize",$,{passive:!0}),c.visualViewport?.addEventListener?.("resize",$,{passive:!0}),c.addEventListener("lv-block-action-store-updated",x),c.addEventListener("lv-block-action-config-changed",x),c.addEventListener("storage",B)),$t=()=>{s.removeEventListener("pointerdown",f,!0),s.removeEventListener("pointermove",p);for(let[_,w]of M)s.removeEventListener(_,w,!0);typeof c<"u"&&typeof c.removeEventListener=="function"&&(c.removeEventListener("scroll",C),c.removeEventListener("resize",$),c.visualViewport?.removeEventListener?.("resize",$),c.removeEventListener("lv-block-action-store-updated",x),c.removeEventListener("lv-block-action-config-changed",x),c.removeEventListener("storage",B))},yt=!0},or=t=>{if(!me()||gt()){ye(!1);return}let e=t?z(t):j;e&&$e(e)&&(Ge="",Me=null,Wt(e))},ar=()=>({wired:yt,mounted:!!(le?.isConnected&&le.parentElement===s.body&&j),activeBlockId:Me,cardsLeaderActive:gt()}),ir=t=>{if(!t||t.defaultPrevented||typeof s>"u"||!me())return;let e=ae();if(!e.leaderPlugin&&Lt.size===0||ct.has("siyuan-lv-cards")||s.getElementById("lv-cards-floating-pill"))return;try{let f=c?.siyuan?.config?.keymap?.editor?.general?.backlinks;if(f&&(typeof f.custom=="string"?f.custom:f.default)==="⌥B")return}catch{}let n=t.target;if(n&&(Ne(n)||Re(n)))return;let r=null,o=De();if(o&&typeof o.querySelector=="function"){let i=typeof o.querySelectorAll=="function"?Array.from(o.querySelectorAll(".protyle-wysiwyg [data-node-id]:focus-within")):[];r=(i.length>0?i[i.length-1]:null)||o.querySelector(".protyle-wysiwyg [data-node-id]:focus-within")||o.querySelector(".protyle-wysiwyg--select[data-node-id]")}if(!r&&typeof c?.getSelection=="function")try{let i=c.getSelection()?.anchorNode,u=(i&&(i.nodeType===1?i:i.parentElement))?.closest?.(".protyle-wysiwyg [data-node-id]");u&&!Ne(u)&&(r=u)}catch{}if(!r&&n&&typeof n.closest=="function"){let i=n.closest(".protyle-wysiwyg [data-node-id]");i&&!Ne(i)&&(r=i)}r=lt(r),r&&Ne(r)&&(r=null);let a=r?.getAttribute?.("data-node-id")||"";if(!a||!r)return;try{t.preventDefault?.()}catch{}let l=s.querySelector(`#lv-shared-block-capsule[data-block-id="${a}"] .lv-shared-ba-capsule__trigger`);e.openMenu(a,l&&l.isConnected!==!1?l:r)},Ye=null,sr=()=>{if(Ye){let t=Ye;Ye=null;try{t()}catch{}}pt("lv-block-focus-highlight-overlay")},lr=t=>{if(sr(),!t||typeof s>"u"||!s.body||typeof t.getBoundingClientRect!="function")return;let e=t.getBoundingClientRect();if(!e||e.width<=0||e.height<=0)return;let n=s.createElement("div");n.id="lv-block-focus-highlight-overlay",n.style.cssText=`position:fixed;left:${Math.round(e.left)}px;top:${Math.round(e.top)}px;width:${Math.round(e.width)}px;height:${Math.round(e.height)}px;border:2px solid var(--b3-theme-primary,#3575f0);border-radius:6px;pointer-events:none;z-index:99980;`,s.body.appendChild(n);let r=null,o=()=>{r!==null&&(tt(r),r=null),Ye===o&&(Ye=null);try{s.removeEventListener("scroll",o,!0)}catch{}try{c?.removeEventListener?.("scroll",o),c?.removeEventListener?.("resize",o)}catch{}try{n.remove()}catch{}};Ye=o,r=Ie(o,1200);try{s.addEventListener("scroll",o,{capture:!0,passive:!0}),c?.addEventListener?.("scroll",o,{passive:!0}),c?.addEventListener?.("resize",o,{passive:!0})}catch{}},_e=async t=>{try{if(typeof Be<"u"&&Be?.clipboard?.writeText)return await Be.clipboard.writeText(t),!0}catch{}try{if(typeof s<"u"){let e=s.createElement("textarea");e.value=t,e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none",s.body.appendChild(e),e.select();let n=s.execCommand("copy");return e.remove(),n}}catch{}return!1},Jt=k.sanitizeLvUserError||((t,e="操作未完成，请稍后重试")=>String(t?.msg||t?.message||e)),It=()=>{k.ensureStyles?.(),k.injectChunkStyles?.("lv-kit-ba-store",Vr)};It();async function cr(t,e){try{let o=(await V("/api/block/getBlockKramdown",{id:t}))?.data?.kramdown;if(typeof o=="string"&&o.trim())return o.replace(/\{:[^}]*\}\s*$/g,"").trim()}catch{}if(e)return oe(e);let n=z(t);return oe(n)}function dr(t,e){if(!t||typeof t!="string")return"";let n=[],r=l=>(n.push(l),`@@LV_TOKEN_${n.length-1}@@`),o=t.replace(/(`[^`]+`|\$[^\$]+\$)/g,r);o=o.replace(/(!?\[[^\]]*\]\([^)]+\))/g,r),o=o.replace(/(\(\([0-9a-z\-]+(?:\s+["'][^"']*["'])?\)\))/g,r);let a=e(o);for(let l=n.length-1;l>=0;l--)a=a.replace(`@@LV_TOKEN_${l}@@`,n[l]??"");return a}let Xe=[{id:"paragraph",name:"普通正文",glyph:"¶",shortcut:"0",category:"basic",description:"常规段落文本，清除标题与列表符号",formatMarkdown:t=>t},{id:"task",name:"待办任务",glyph:"☑",shortcut:"T",category:"basic",description:"带复选框的任务清单项 (* [ ])",formatMarkdown:t=>`* [ ] ${t}`},{id:"list",name:"无序列表",glyph:"•",shortcut:"U",category:"basic",description:"圆点项目符号无序列表 (*)",formatMarkdown:t=>`* ${t}`},{id:"ordered-list",name:"有序列表",glyph:"1.",shortcut:"O",category:"basic",description:"递增数字顺序列表 (1.)",formatMarkdown:t=>`1. ${t}`},{id:"h1",name:"一级标题",glyph:"H1",shortcut:"1",category:"heading",description:"最高级别大纲章节标题 (#)",formatMarkdown:t=>`# ${t}`},{id:"h2",name:"二级标题",glyph:"H2",shortcut:"2",category:"heading",description:"核心分区次级标题 (##)",formatMarkdown:t=>`## ${t}`},{id:"h3",name:"三级标题",glyph:"H3",shortcut:"3",category:"heading",description:"小节与知识点标题 (###)",formatMarkdown:t=>`### ${t}`},{id:"h4",name:"四级标题",glyph:"H4",shortcut:"4",category:"heading",description:"细分小标题 (####)",formatMarkdown:t=>`#### ${t}`},{id:"h5",name:"五级标题",glyph:"H5",shortcut:"5",category:"heading",description:"五级辅助段标 (#####)",formatMarkdown:t=>`##### ${t}`},{id:"h6",name:"六级标题",glyph:"H6",shortcut:"6",category:"heading",description:"六级末级段标 (######)",formatMarkdown:t=>`###### ${t}`},{id:"quote",name:"引述高亮",glyph:"❝",shortcut:"Q",category:"container",description:"带侧边线的引文/重点批注块 (>)",formatMarkdown:t=>t.split(/\r?\n/).map(e=>e.trim()?`> ${e}`:">").join(`
`)},{id:"callout",name:"提示块",glyph:"💡",shortcut:"N",category:"container",description:"带高亮背景与图标的提示容器 (> [!NOTE])",formatMarkdown:t=>`> [!NOTE]
> ${t}`},{id:"code",name:"代码块",glyph:"</>",shortcut:"C",category:"container",description:"等宽代码高亮容器 (```)",formatMarkdown:t=>"```\n"+t+"\n```"},{id:"math",name:"数学公式",glyph:"∑",shortcut:"M",category:"container",description:"LaTeX 块级居中数学公式 ($$)",formatMarkdown:t=>`$$
`+t+`
$$`},{id:"superblock",name:"超级块",glyph:"⊞",shortcut:"S",category:"container",description:"将块包装为超级块布局容器 ({{{ ... }}})",formatMarkdown:t=>`{{{
${t}
}}}`}];function ur(t){if(!t||typeof t!="string")return"";let e=t.replace(/\{:[^}]*\}\s*$/g,"").trim(),n=e.match(/^\{\{\{(?:row|col)?\s*\r?\n([\s\S]*?)\r?\n\}\}\}$/);if(n)return Vt((n[1]??"").trim());let r=e.match(/^```[^\r\n]*\r?\n([\s\S]*?)\r?\n?```$/);if(r)return(r[1]??"").trim();let o=e.match(/^\$\$[\s\r\n]*([\s\S]*?)[\s\r\n]*\$\$$/);return o?(o[1]??"").trim():(/^>\s*/m.test(e)&&(e=e.replace(/^>\s*\[![^\]]+\]\s*\r?\n?/i,""),e=e.split(/\r?\n/).map(a=>a.replace(/^>\s?/,"")).join(`
`).trim()),e=e.replace(/^([-*+]\s*\[[ xX]\]\s*)/,""),e=e.replace(/^([-*+]\s+)/,""),e=e.replace(/^(\d+\.\s+)/,""),e=e.replace(/^(#{1,6}\s+)/,""),e.trim())}function pr(t,e){if(t){let n=t.getAttribute("data-type"),r=t.getAttribute("data-subtype");if(n==="NodeSuperBlock")return"superblock";if(n==="NodeHeading")return r&&/^h[1-6]$/i.test(r)?r.toLowerCase():"h1";if(n==="NodeCallout")return"callout";if(n==="NodeBlockquote")return"quote";if(n==="NodeCodeBlock")return"code";if(n==="NodeMathBlock")return"math";let o=t.closest('[data-type="NodeListItem"]');if(o){let a=o.getAttribute("data-subtype");if(o.classList.contains("protyle-action--task")||!!o.querySelector(".protyle-action--task")||a==="t"||t.classList.contains("protyle-action--task"))return"task";if(a==="o")return"ordered-list";if(a==="u")return"list"}}if(e){let n=e.replace(/\{:[^}]*\}\s*$/g,"").trim();if(/^\{\{\{(?:row|col)?\s*\r?\n/.test(n))return"superblock";if(/^```/.test(n))return"code";if(/^\$\$/.test(n))return"math";if(/^>\s*\[!/i.test(n))return"callout";if(/^>\s*/.test(n))return"quote";if(/^#{1,6}\s+/.test(n)){let r=n.match(/^(#{1,6})/);return`h${r&&r[1]?r[1].length:1}`}if(/^[-*+]\s*\[[ xX]\]/.test(n))return"task";if(/^\d+\.\s+/.test(n))return"ordered-list";if(/^[-*+]\s+/.test(n))return"list"}return"paragraph"}async function Qt(t,e,n){let r=Xe.find(a=>a.id===e);if(!r)return!1;let o=n?.showMessageFn||((a,l,i)=>{try{c.siyuan?.showMessage?.(a,l,i)}catch{}});try{let a=z(t);if(Z(t,a))return o("当前文档处于只读状态，已拦截块类型转换",2e3,"info"),!1;let l=a?.closest?.('[data-type="NodeListItem"]'),i=a?.closest?.('[data-type="NodeList"]'),f=["task","list","ordered-list"].includes(e),u=t,p=!1;if(l){let S=i?Array.from(i.querySelectorAll(':scope > [data-type="NodeListItem"]')):[];f?u=l.getAttribute("data-node-id")||t:S.length<=1&&i?u=i.getAttribute("data-node-id")||t:(u=l.getAttribute("data-node-id")||t,p=!0)}let L="";if(n?.readMarkdownFn?L=await n.readMarkdownFn(u):L=await ut(u,a),jt(a,L)===e)return o(`当前块已经是【${r.name}】`,1800,"info"),!0;let C=Vt(L);!C&&a&&(C=oe(a));let $=r.formatMarkdown(C),x={},B=async S=>{if(!S)return{};if(n?.getBlockAttrsFn)try{return await n.getBlockAttrsFn(S)||{}}catch{return{}}try{let P=await V("/api/attr/getBlockAttrs",{id:S});if(P&&P.code===0&&P.data)return{...P.data}}catch{}return{}},M=l?.getAttribute?.("data-node-id")||"",_=new Set;u&&u!==t&&u!==M&&(_.add(u),Object.assign(x,await B(u))),M&&!_.has(M)&&(_.add(M),Object.assign(x,await B(M))),t&&!_.has(t)&&(_.add(t),Object.assign(x,await B(t)));let w=S=>{if(!(!S||!S.attributes))for(let P of Array.from(S.attributes))(P.name.startsWith("custom-")||["bookmark","name","alias","memo","style"].includes(P.name))&&!x[P.name]&&P.value&&(x[P.name]=P.value)};if(w(l),a!==l&&w(a),l&&a===l&&l.children)for(let S=0;S<l.children.length;S++){let P=l.children[S];if(P?.getAttribute?.("data-type")==="NodeParagraph"){w(P);break}}let A={};for(let[S,P]of Object.entries(x))S!=="id"&&S!=="updated"&&P!=null&&P!==""&&(A[S]=String(P));let H=u;if(p&&i){let S=i.getAttribute("data-node-id")||"",J=(await V("/api/block/insertBlock",{previousID:S,dataType:"markdown",data:$}))?.data?.[0]?.doOperations?.[0]?.id;if(J)H=J,await V("/api/block/deleteBlock",{id:u});else throw new Error("抽离列表项插入新块失败")}else n?.updateBlockFn?await n.updateBlockFn("markdown",$,u):await V("/api/block/updateBlock",{id:u,dataType:"markdown",data:$}),H=u;if(Object.keys(A).length>0)if(n?.setBlockAttrsFn)try{await n.setBlockAttrsFn(H,A)}catch{}else try{await V("/api/attr/setBlockAttrs",{id:H,attrs:A})}catch{}return o(`已将块转换为【${r.name}】`,1800,"info"),!0}catch(a){return o(`转换块类型失败: ${Jt(a,"未知原因")}`,2200,"error"),!1}}let Ze=null;function xn(t,e,n,r){if(typeof s>"u")return()=>{};if(Ze){try{Ze()}catch{}Ze=null}let o=s.getElementById("lv-block-type-picker-root");if(o)try{typeof o.__lvClose=="function"?o.__lvClose():o.remove()}catch{}let a=z(t)||(e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:null),l=e&&typeof e.getBoundingClientRect=="function"?e:a,i=jt(a),f=typeof c<"u"&&(c.innerWidth<=640||Ue()),u=s.createElement("div");u.id="lv-block-type-picker-root",u.style.cssText=`
        position: fixed;
        inset: 0;
        z-index: 99998;
        pointer-events: none;
    `;let p=s.createElement("div");p.className="lv-block-type-picker b3-menu",p.setAttribute("role","dialog"),p.setAttribute("aria-label","转换块类型"),p.style.cssText=`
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
    `,u.appendChild(p);let L=s.createElement("div");L.style.cssText=`
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px 8px;
        border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
        background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 4%, var(--b3-theme-surface, #fff));
    `;let E=s.createElement("div");E.style.cssText="display: flex; align-items: center; gap: 6px; font-weight: 600; font-size: 13px;",E.innerHTML='<span style="font-size: 14px;">🔄</span><span>转换块类型</span>';let C=s.createElement("button");C.type="button",C.style.cssText=`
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
    `,C.innerHTML="✕",C.addEventListener("click",()=>H()),L.appendChild(E),L.appendChild(C),p.appendChild(L);let $=s.createElement("div");$.style.cssText="padding: 8px 12px 6px;";let x=s.createElement("input");x.type="text",x.placeholder=f?"过滤块类型…":"过滤类型或按快捷键 (0~6, T, U, Q, C...)",x.style.cssText=`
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
    `,x.addEventListener("focus",()=>{x.style.borderColor="var(--b3-theme-primary, #6366f1)"}),x.addEventListener("blur",()=>{x.style.borderColor="var(--b3-theme-surface-lighter, rgba(0,0,0,0.15))"}),$.appendChild(x),p.appendChild($);let B=s.createElement("div");B.style.cssText=`
        flex: 1;
        overflow-y: auto;
        padding: 4px 8px 8px;
        display: flex;
        flex-direction: column;
        gap: 2px;
    `,p.appendChild(B);let M=T=>{let h=T.target;Pe(p,h)||H()},_=null,w=null,A=!1,H=()=>{if(!A){if(A=!0,Ze===H&&(Ze=null),w!==null){try{tt(w)}catch{}w=null}if(_!==null){try{nt(_)}catch{}_=null}try{u.remove()}catch{}c.removeEventListener("keydown",ee,!0),c.removeEventListener("scroll",P,!0),c.removeEventListener("resize",P,!0),c.visualViewport?.removeEventListener?.("resize",P),s.removeEventListener("pointerdown",M,!0)}};u.__lvClose=H,Ze=H;let S=()=>{if(f){let ve=c.visualViewport,Ee=c.innerHeight||800,G=ve?Math.max(0,Math.round(Ee-(ve.height+(ve.offsetTop||0)))):0;p.style.top="auto",p.style.bottom=`calc(max(16px, env(safe-area-inset-bottom, 16px)) + ${G}px)`,p.style.maxHeight=ve?`${Math.max(200,Math.round(ve.height*.72))}px`:"72dvh",p.style.left="50%",p.style.transform="translateX(-50%)";return}if(!l){p.style.top="50%",p.style.left="50%",p.style.transform="translate(-50%, -50%)";return}let T=l.getBoundingClientRect(),h=c.innerWidth||1200,q=c.innerHeight||800,re=Math.max(240,Math.min(360,Number(p.offsetWidth)||340)),W=Math.max(180,Math.min(Math.round(q*.85),Number(p.offsetHeight)||360)),te=T.bottom+6;te+W>q-12&&(T.top-W-6>=12?te=T.top-W-6:te=Math.max(12,q-W-12));let Y=T.left+re>h-12?T.right-re:T.left,ue=Math.max(12,Math.min(h-re-12,Y));p.style.transform="",p.style.top=`${Math.round(te)}px`,p.style.left=`${Math.round(ue)}px`},P=T=>{if(!(T&&T.type==="scroll"&&T.target&&Pe(p,T.target))){if(T?.type==="resize"){if(f){S();return}H();return}if(!l||l.isConnected===!1||typeof Ve!="function"){H();return}_===null&&(_=Ve(()=>{if(_=null,!!p.isConnected){try{let h=l.getBoundingClientRect(),q=c.innerHeight||800;if(!h||h.width<=0||h.height<=0||h.bottom<0||h.top>q){H();return}}catch{H();return}S()}}))}};s.addEventListener("pointerdown",M,!0);let J=async T=>{H(),n?await n(T):await Qt(t,T,r)},O=[...Xe],F=0,ne=()=>{B.innerHTML="";let T=x.value.trim().toLowerCase();if(T?O=Xe.filter(q=>q.name.toLowerCase().includes(T)||q.description.toLowerCase().includes(T)||q.shortcut.toLowerCase()===T||q.id.toLowerCase().includes(T)):O=[...Xe],O.length===0){let q=s.createElement("div");q.style.cssText="text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 12px; padding: 24px 0;",q.textContent="未找到匹配的块类型",B.appendChild(q);return}let h="";O.forEach((q,re)=>{if(!T&&q.category!==h){h=q.category;let G=s.createElement("div");G.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #64748b);
                    padding: 6px 6px 2px;
                    letter-spacing: 0.5px;
                `,G.textContent=q.category==="basic"?"基础正文与列表":q.category==="heading"?"大纲层级标题":"结构容器与公式",B.appendChild(G)}let W=s.createElement("button");W.type="button",W.className="lv-morph-item",W.setAttribute("data-morph-type",q.id);let te=q.id===i,R=re===F;W.style.cssText=`
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 6px 10px;
                border-radius: 6px;
                border: 1px solid ${R?"var(--b3-theme-primary, #6366f1)":"transparent"};
                background: ${R?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 8%, var(--b3-theme-surface))":"transparent"};
                color: var(--b3-theme-on-surface, #1e293b);
                cursor: pointer;
                text-align: left;
                width: 100%;
                box-sizing: border-box;
                transition: all 0.12s ease;
            `,W.addEventListener("mouseenter",()=>{F=re,he()}),W.addEventListener("click",G=>{G.preventDefault(),G.stopPropagation(),J(q.id)});let Y=s.createElement("span");Y.style.cssText=`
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
            `,Y.textContent=q.glyph,W.appendChild(Y);let ue=s.createElement("div");ue.style.cssText="display: flex; flex-direction: column; flex: 1; min-width: 0; gap: 1px;";let ve=s.createElement("span");ve.style.cssText="font-size: 12px; font-weight: 600; line-height: 1.2;",ve.textContent=q.name;let Ee=s.createElement("span");if(Ee.style.cssText="font-size: 11px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;",Ee.textContent=q.description,ue.appendChild(ve),ue.appendChild(Ee),W.appendChild(ue),te){let G=s.createElement("span");G.style.cssText=`
                    font-size: 10px;
                    padding: 1px 5px;
                    border-radius: 4px;
                    background: color-mix(in srgb, #10b981 16%, transparent);
                    color: #059669;
                    font-weight: 600;
                `,G.textContent="当前",W.appendChild(G)}else if(!f&&q.shortcut){let G=s.createElement("span");G.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #94a3b8);
                    border: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.12));
                    border-radius: 4px;
                    padding: 0 4px;
                    line-height: 1.4;
                    background: var(--b3-theme-background, #f1f5f9);
                `,G.textContent=q.shortcut,W.appendChild(G)}B.appendChild(W)})},he=()=>{B.querySelectorAll(".lv-morph-item").forEach((h,q)=>{let re=q===F;h.style.borderColor=re?"var(--b3-theme-primary, #6366f1)":"transparent",h.style.background=re?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 8%, var(--b3-theme-surface))":"transparent",re&&h.scrollIntoView({block:"nearest"})})};x.addEventListener("input",()=>{F=0,ne()});let ee=T=>{if(!(T.isComposing||T.keyCode===229)){if(T.key==="Escape"){T.preventDefault(),T.stopPropagation(),H();return}if(!T.ctrlKey&&!T.altKey&&!T.metaKey&&s.activeElement!==x){let h=T.key.toUpperCase(),q=Xe.find(re=>re.shortcut===h);if(q){T.preventDefault(),T.stopPropagation(),J(q.id);return}}if(T.key==="ArrowDown"){T.preventDefault(),O.length>0&&(F=(F+1)%O.length,he());return}if(T.key==="ArrowUp"){T.preventDefault(),O.length>0&&(F=(F-1+O.length)%O.length,he());return}if(T.key==="Enter"){T.preventDefault();let h=O[F];h&&J(h.id);return}}};return c.addEventListener("keydown",ee,!0),c.addEventListener("scroll",P,!0),c.addEventListener("resize",P,!0),c.visualViewport?.addEventListener?.("resize",P,{passive:!0}),s.body.appendChild(u),ne(),S(),w=Ie(()=>{if(w=null,!A)try{x.focus()}catch{}},30),H}let kn=["custom-task-horizon-attr-host-owner","custom-task-horizon-attr-host-updated-at","custom-task-horizon-lifecycle","custom-task-complete-at","custom-completion-time","custom-lv-occasion-id","custom-lv-event-id","custom-lv-checkin","custom-checkin-id"].join("|"),fr=new RegExp(`\\s+(?:data-node-id|${kn})=(?:"[^"]*"|'[^']*')`,"gi"),gr=new RegExp(`\\b(?:id|${kn})=(?:"[^"]*"|'[^']*')`,"gi"),br=t=>t.replace(/<[^>]+>/g,e=>e.replace(fr,"")),wn=(t,e=!1)=>{let n=t.replace(/\{:[^}]*\}\s*$/g,"").trim(),r=e?gr:/\bid="[^"]*"/g;return n=n.replace(/\{:([^}]*)\}/g,(o,a)=>{let l=String(a||"").replace(r,"").replace(/\s{2,}/g," ").trim();return l?`{: ${l}}`:""}).trim(),n},Yt=async(t,e,n=!1,r=!1)=>{try{let l=(await V("/api/block/getBlockKramdown",{id:t}))?.data?.kramdown;if(typeof l=="string"&&l.trim()){let i=l.replace(/\{:[^}]*\}\s*$/g,"").trim();if(n&&(i=wn(l,r)),i)return i}}catch{}if(e&&typeof e.cleanText=="string"&&e.cleanText.trim())return e.cleanText.trim();let o=z(t);return oe(o)},En=()=>{[{id:"focus-block",group:"native",label:"聚焦当前块（沉浸专注）",subtitle:"作为临时根文档展开，沉浸编辑当前分支",glyph:"🔍",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","paragraph","quote","code"],execute:async e=>{try{let n=c;n.siyuan?.ws?.send&&n.siyuan.ws.send("openFileById",{id:e,mode:0});let r=z(e);r&&(typeof r.scrollIntoView=="function"&&r.scrollIntoView({behavior:"smooth",block:"center"}),lr(r)),d("已聚焦定位当前块",1800,"info","块助手")}catch{d("聚焦失败",2e3,"error","块助手")}}},{id:"copy-embed-ref",group:"native",label:"复制为嵌入块",subtitle:"生成 {{blockID}} 动态嵌入块语法",glyph:"📦",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["paragraph","heading","table"],execute:async(e,n,r)=>{let o=r&&r.length>1?r:[e],a=o.map(i=>`{{${i}}}`).join(`
`);await _e(a)?d(o.length>1?`已批量复制 ${o.length} 个嵌入块语法`:"已复制嵌入块语法 {{id}}",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"toggle-fold-block",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题与列表块可用，严禁向引述/段落写入脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","list"],excludedBlockKinds:["quote","paragraph","code","table","math"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&(e?.blockKind==="heading"||e?.blockKind==="list"||e?.blockKind==="task"||e?.blockKind==="ordered-list"),execute:async e=>{try{let n=z(e);if(Z(e,n)){d("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let o=n?.getAttribute("data-fold")==="1"||n?.getAttribute("fold")==="1"?"0":"1";await V("/api/attr/setBlockAttrs",{id:e,attrs:{fold:o}}),d(o==="1"?"已收起当前分支":"已展开当前分支",1800,"info","块助手")}catch(n){d(`折叠切换失败: ${n?.message||"未知原因"}`,2e3,"error","块助手")}}},{id:"morph-block-type",group:"native",label:"转换块类型",subtitle:"一键在段落/标题 H1–H6/无序·有序·待办列表/引述/代码块/超级块间切换",glyph:"🔄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["paragraph","task","heading","list","quote","math","superblock"],excludedBlockKinds:["table","code"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&e?.blockKind!=="table"&&e?.blockKind!=="code",execute:async e=>{let n=z(e);if(Z(e,n)){d("当前文档处于只读状态，已拦截块类型转换",1800,"info","块助手");return}let r=typeof s<"u"?s.querySelector(`#lv-shared-block-capsule[data-block-id="${e}"] .lv-shared-ba-capsule__trigger`):null,o=r&&r.isConnected!==!1?r:n;xn(e,o,async a=>{await Qt(e,a)})}},{id:"native-move-up",group:"organization",label:"上移一块（同级排序）",subtitle:"将当前块向上移动一行，重新编排顺序",glyph:"⬆️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let n=z(e);if(Z(e,n)){d("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let r=n?.previousElementSibling,o=r?.getAttribute("data-node-id");if(n&&r&&o){let a=r.previousElementSibling?.getAttribute("data-node-id")||"",l=n.parentElement?.closest("[data-node-id]"),i=n.closest(".protyle")?.querySelector(".protyle-title"),f=n.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",u=l?.getAttribute("data-node-id")||i?.getAttribute("data-node-id")||f,p=await V("/api/block/moveBlock",{id:e,previousID:a,parentID:u});if(p?.code!==0){d(`上移失败: ${p?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已上移当前块",1500,"info","块助手")}else d("已处于同级最上方",1500,"info","块助手")}catch(n){d(`上移失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-move-down",group:"organization",label:"下移一块（同级排序）",subtitle:"将当前块向下移动一行，重新编排顺序",glyph:"⬇️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let n=z(e);if(Z(e,n)){d("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let r=n?.nextElementSibling,o=r?.getAttribute("data-node-id");if(n&&r&&o){let a=n.parentElement?.closest("[data-node-id]"),l=n.closest(".protyle")?.querySelector(".protyle-title"),i=n.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",f=a?.getAttribute("data-node-id")||l?.getAttribute("data-node-id")||i,u=await V("/api/block/moveBlock",{id:e,previousID:o,parentID:f});if(u?.code!==0){d(`下移失败: ${u?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已下移当前块",1500,"info","块助手")}else d("已处于同级最下方",1500,"info","块助手")}catch(n){d(`下移失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-clone-block",group:"organization",label:"原地克隆副本",subtitle:"紧随当前块下方通过 dom 路径复制插入相同副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{if(Z(e)){d("当前文档处于只读状态，已拦截克隆写入",1800,"info","块助手");return}let n="";try{let a=(await V("/api/block/getBlockDOM",{id:e}))?.data?.dom;typeof a=="string"&&a.trim()&&(n=br(a))}catch{}if(n&&(await V("/api/block/insertBlock",{dataType:"dom",data:n,previousID:e})).code===0){d("已原地克隆副本 (dom)",1800,"info","块助手");return}let r="";try{let a=(await V("/api/block/getBlockKramdown",{id:e}))?.data?.kramdown;typeof a=="string"&&a.trim()&&(r=wn(a,!0))}catch{}if(!r){let o=z(e);r=oe(o)}if(r){let o=await V("/api/block/insertBlock",{dataType:"markdown",data:r,previousID:e});if(o?.code!==0){d(`克隆失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已原地克隆副本",1800,"info","块助手")}else d("未能提取块内容进行克隆",2e3,"error","块助手")}catch(n){d(`克隆失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"copy-block-ref",group:"clipboard",label:"复制块引用",subtitle:"生成 ((id '锚文本')) 语法，多选时输出多行引用",glyph:"🔗",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["heading","paragraph","table"],execute:async(e,n,r)=>{let o=r&&r.length>1?r:[e],a=[];for(let i of o){let f=z(i),u=(oe(f).split(`
`)[0]||"").trim().slice(0,24).replace(/'/g,"’").replace(/\)\)/g,") )");a.push(u?`((${i} '${u}'))`:`((${i}))`)}await _e(a.join(`
`))?d(o.length>1?`已批量复制 ${o.length} 个块引用`:"已复制块引用",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-plain-text",group:"clipboard",label:"复制纯文本",subtitle:"剥离 Markdown 语法标记，提取干净文本至剪贴板",glyph:"📋",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["code","paragraph"],execute:async(e,n,r)=>{let o=r&&r.length>1?r:[e],a=[];for(let i of o){let f=z(i),u=oe(f);u&&a.push(u)}if(a.length===0){d("当前块无纯文本内容可复制（图片块请使用块引用或遮挡制卡）",2200,"info","块助手");return}await _e(a.join(`

`))?d(o.length>1?`已批量复制 ${a.length} 个块的纯文本`:"已复制纯文本",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-block-id",group:"clipboard",label:"复制纯块 ID",subtitle:"提取思源标准 22 位唯一块标识符至剪贴板",glyph:"🆔",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,execute:async(e,n,r)=>{let o=r&&r.length>1?r:[e];await _e(o.join(`
`))?d(o.length>1?`已复制 ${o.length} 个块 ID`:`已复制块 ID: ${e}`,1800,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-block-content",group:"clipboard",label:"复制 Markdown",subtitle:"获取干净 Markdown（剥离尾行 IAL）写入剪贴板，只读文档安全可用",glyph:"📄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!0,installed:!0,isAvailable:e=>!e?.isDocument,execute:async(e,n)=>{try{let r=await Yt(e,n);if(!r){d("当前块无内容可复制",1800,"info","块助手");return}await _e(r)?d("已复制 Markdown",1800,"info","块助手"):d("复制失败",2e3,"error","块助手")}catch(r){d(`复制 Markdown 失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"cut-block",group:"organization",label:"剪切块",subtitle:"先安全复制干净 Markdown 至剪贴板，确认成功后才移除当前块",glyph:"✂️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,n)=>{try{let r=z(e);if(Z(e,r)){d("当前文档处于只读状态，已拦截剪切操作",1800,"info","块助手");return}let o=await Yt(e,n,!0);if(!o){d("未能提取块内容，已保留原块",2e3,"info","块助手");return}if(!await _e(o)){d("剪切失败：剪贴板写入未成功，已保留原块",2200,"error","块助手");return}Le(),ye(!1),ft(".lv-bam");let l=await V("/api/block/deleteBlock",{id:e});if(l?.code!==0){d(`剪切失败: ${l?.msg||"内核拒绝删除"}`,2e3,"error","块助手");return}d("已剪切当前块",1800,"info","块助手")}catch(r){d(`剪切失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"duplicate-block",group:"organization",label:"制作副本",subtitle:"剥离旧块 ID 属性并在下方插入干净 Markdown 副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,n)=>{try{let r=z(e);if(Z(e,r)){d("当前文档处于只读状态，已拦截制作副本",1800,"info","块助手");return}let o=await Yt(e,n,!0,!0);if(!o){d("未能提取块内容进行复制",2e3,"error","块助手");return}let a=await V("/api/block/insertBlock",{dataType:"markdown",data:o,previousID:e});if(a?.code!==0){d(`制作副本失败: ${a?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已制作块副本",1800,"info","块助手")}catch(r){d(`制作副本失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-above",group:"native",label:"上方插入块",subtitle:"在当前块正上方插入一个空白段落块",glyph:"⤴️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let n=z(e);if(Z(e,n)){d("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let r=await V("/api/block/insertBlock",{dataType:"markdown",data:"",nextID:e});if(r?.code!==0){d(`上方插入失败: ${r?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已在上方插入新块",1600,"info","块助手")}catch(n){d(`上方插入失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-below",group:"native",label:"下方插入块",subtitle:"在当前块正下方插入一个空白段落块",glyph:"⤵️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let n=z(e);if(Z(e,n)){d("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let r=await V("/api/block/insertBlock",{dataType:"markdown",data:"",previousID:e});if(r?.code!==0){d(`下方插入失败: ${r?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已在下方插入新块",1600,"info","块助手")}catch(n){d(`下方插入失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"toggle-block-fold",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题、列表与超级块可用，排除引述/段落避免写脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,preferredBlockKinds:["heading","list","task","ordered-list","superblock"],excludedBlockKinds:["quote","paragraph","code","table","math"],getDynamicLabel:e=>e?.isFolded?"展开子分支":"折叠子分支",isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&["heading","list","task","ordered-list","superblock"].includes(e?.blockKind||"paragraph"),execute:async e=>{try{let n=z(e);if(Z(e,n)){d("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let r=n?.getAttribute("fold")==="1"||n?.getAttribute("data-fold")==="1";try{let o=await V("/api/attr/getBlockAttrs",{id:e});o?.data&&typeof o.data.fold=="string"&&(r=o.data.fold==="1")}catch{}if(r){let o=await V("/api/block/unfoldBlock",{id:e});if(o?.code!==0){d(`展开失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已展开当前块",1600,"info","块助手")}else{let o=await V("/api/block/foldBlock",{id:e});if(o?.code!==0){d(`折叠失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已折叠当前块",1600,"info","块助手")}}catch(n){d(`折叠切换失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"delete-block",group:"native",label:"删除块",subtitle:"安全隐藏悬浮胶囊并调用内核接口删除当前块（只读文档拦截）",glyph:"🗑️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let n=z(e);if(Z(e,n)){d("当前文档处于只读状态，已拦截删除块",1800,"info","块助手");return}Le(),ye(!1),ft(".lv-bam");let r=await V("/api/block/deleteBlock",{id:e});if(r?.code!==0){d(`删除块失败: ${r?.msg||"内核拒绝删除"}`,2e3,"error","块助手");return}d("已删除当前块",1600,"info","块助手")}catch(n){d(`删除块失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"edit-card-qa",group:"study",label:"闪卡制卡 / 属性问答",subtitle:"过 card-entry-gate 校验；属性问答专归闪卡 Alt+Q",glyph:"✏️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",featured:!0,badgeText:"闪卡 · Alt+Q",singleOnly:!0,preferredBlockKinds:["paragraph","quote"],execute:async e=>{let n=c,r=n.xiaolvCards||n.lvCards||n.siyuanCards;if(r&&typeof r.validateCardEntry=="function"){let a=await r.validateCardEntry({blockId:e,type:"edit-card-qa"});if(a&&a.ok===!1){d(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(r&&typeof r.openCardQuestionDialog=="function"){r.openCardQuestionDialog(e);return}ae().openMenu(e,z(e)||s.body)}},{id:"make-cloze",group:"study",label:"挖空制卡",subtitle:"单块或多块框选制作挖空闪卡（支持划词挖空、已有 ==高亮== 直入与多块挖空）",glyph:"🎯",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table",execute:async(e,n,r)=>{if(n?.isReadOnly||Z(e)){d("当前文档处于只读状态，已拦截制卡操作",1800,"info","块助手");return}let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards;if(a&&typeof a.makeClozeCard=="function"){await a.makeClozeCard(e,void 0,void 0,r);return}ae().openMenu(e,z(e)||s.body)}},{id:"make-occlusion",group:"study",label:"制作遮挡卡",subtitle:"仅含图片块显出，过 card-entry-gate",glyph:"🖼️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",singleOnly:!0,isAvailable:e=>!!e?.hasImage,execute:async e=>{let n=c,r=n.xiaolvCards||n.lvCards||n.siyuanCards;if(r&&typeof r.validateCardEntry=="function"){let a=await r.validateCardEntry({blockId:e,type:"make-occlusion"});if(a&&a.ok===!1){d(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(r&&typeof r.openOcclusionFlow=="function"){r.openOcclusionFlow(e);return}ae().openMenu(e,z(e)||s.body)}},{id:"make-superblock-card",group:"study",label:"超级块制卡",subtitle:"选中多块一键合并为超级块闪卡并加入卡组（支持已有超级块直入）",glyph:"🧱",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,n,r)=>{if(n?.isReadOnly||Z(e)){d("当前文档处于只读状态，已拦截制卡操作",1800,"info","块助手");return}let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards;if(a&&typeof a.makeSuperblockCard=="function"){await a.makeSuperblockCard(e,r);return}ae().openMenu(e,z(e)||s.body)}},{id:"add-to-deck",group:"study",label:"加入卡组",subtitle:"收录入指定卡组并开启间隔重复复习",glyph:"📚",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!!(e?.isCard||e?.hasCloze||e?.hasQaPattern),execute:async(e,n,r)=>{let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards,l=r&&r.length>1?r:[e];if(a&&typeof a.validateCardEntry=="function"){let f=await a.validateCardEntry({blockId:e,type:"add-to-deck"});if(f&&f.ok===!1){d(f.reason||"已由 card-entry-gate 拦截废卡入组",2200,"info","块助手");return}}if(a&&typeof a.openDeckPicker=="function"){a.openDeckPicker(l);return}ae().openMenu(e,z(e)||s.body)}},{id:"remove-from-deck",group:"study",label:"移出卡组",subtitle:"将当前闪卡从复习卡组中移除（保留正文块）",glyph:"📤",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&!!e?.isCard,execute:async(e,n,r)=>{let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards,l=r&&r.length>1?r:[e];if(a&&typeof a.removeCardsFromDeck=="function"){await a.removeCardsFromDeck(l);try{k.lvBlockAssistant?.refreshCapsule?.(e)}catch{}d(l.length>1?`已将 ${l.length} 张卡片移出卡组`:"已将当前闪卡移出卡组",2e3,"info","块助手");return}ae().openMenu(e,z(e)||s.body)}},{id:"to-exam-question",group:"study",label:"转为小驴试题",subtitle:"提取至小驴考试制卡与出题工坊",glyph:"📝",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",supportsBatch:!0,preferredBlockKinds:["table","paragraph","code"],execute:async(e,n,r)=>{let o=c,a=o.siyuanExam||o.xiaolvExam||o.lvExam,l=r&&r.length>1?r:[e];if(a&&typeof a.extractToQuiz=="function"){let f=0;for(let u of l){let p=z(u),L=oe(p);if(!L)continue;await a.extractToQuiz({text:L,sourceBlockId:u,type:"cloze"})!==!1&&f++}if(f>0){d(l.length>1?`已批量将 ${f} 个块提取至小驴考试制题`:"已提取至小驴考试制题工坊",2200,"info","块助手");return}}ae().openMenu(e,z(e)||s.body)}},{id:"exam-ai-generate",group:"study",label:"AI 智能拟题",subtitle:"苏格拉底导学 AI 深度提炼知识点生成测试",glyph:"🧠",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",singleOnly:!0,execute:async e=>{let n=c,r=n.siyuanExam||n.xiaolvExam||n.lvExam;if(r&&typeof r.extractToQuiz=="function"){let a=z(e),l=oe(a);if(l&&await r.extractToQuiz({text:l,sourceBlockId:e,type:"qa"})!==!1){d("已交给小驴考试 AI 智能拟题",2200,"info","块助手");return}}ae().openMenu(e,z(e)||s.body)}},{id:"to-glean-library",group:"reading",label:"加入拾遗读库",subtitle:"作为精选文献素材存入小驴拾遗剪藏知识库",glyph:"📖",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,preferredBlockKinds:["quote","paragraph"],execute:async e=>{let n=c,r=n.siyuanGlean||n.xiaolvGlean||n.lvGlean,o=z(e),a=oe(o);if(r&&typeof r.ingestClip=="function"&&a)try{let i=(a.split(`
`)[0]||"").trim().slice(0,40)||"精选笔记剪藏",f=await r.ingestClip({blockId:e,title:i,summary:a.slice(0,160)});if(f&&f.ok!==!1){d("已成功加入小驴拾遗读库",2200,"info","块助手");return}}catch{}ae().openMenu(e,o||s.body)}},{id:"ghostreader-explain",group:"reading",label:"AI 伴读解读",subtitle:"消费 Wave 1B lv-ai-hub.runBlockSkill 深度拆解当前段落",glyph:"✨",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,readOnlySafe:!0,execute:async(e,n)=>{let r=c,o=z(e),a=!o&&typeof s<"u"&&typeof s.querySelectorAll=="function"&&Array.from(s.querySelectorAll(`[data-node-id="${e}"]`)).find(M=>!Ne(M)&&!Re(M))||null,l=n?.cleanText&&n.cleanText.trim()||oe(o||a),i=!1,f=null,u=()=>{if(f){try{f.destroy()}catch{}f=null}},p=M=>{if(typeof s>"u"||!s.body)return null;u();try{je?.pop?.("lv-block-ai-result-card")}catch{}pt("lv-block-ai-result-card");let _=typeof c<"u"&&(c.innerWidth||1200)<=640,w=s.createElement("div");w.id="lv-block-ai-result-card",w.className="lv-block-ai-result-card",w.setAttribute("role","dialog"),w.style.cssText=`position:fixed;${_?"left:12px;right:12px;width:auto;bottom:max(76px,calc(16px + env(safe-area-inset-bottom,0px)));":"right:24px;bottom:72px;width:min(92vw,420px);"}z-index:99998;max-height:70vh;display:flex;flex-direction:column;background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#0f172a);border:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.16));border-radius:14px;box-shadow:0 20px 50px rgba(15,23,42,0.28);overflow:hidden;font-family:var(--b3-font-family,sans-serif);`,w.innerHTML=`
	                          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-bottom:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));background:color-mix(in srgb,var(--b3-theme-primary,#2563eb) 8%,var(--b3-theme-surface));">
	                            <div style="display:flex;align-items:center;gap:6px;min-width:0;">
	                              <span style="font-size:14px;">✨</span>
	                              <strong style="font-size:13.5px;white-space:nowrap;">${D(M.title)}</strong>
	                              <span class="lv-bai-status" style="font-size:10.5px;padding:1px 7px;border-radius:999px;background:${M.isFallbackOrEmpty?"rgba(245,158,11,0.14)":"rgba(16,185,129,0.14)"};color:${M.isFallbackOrEmpty?"var(--lv-ba-warn-text,#b45309)":"var(--lv-ba-ok-text,#047857)"};font-weight:600;white-space:nowrap;">${D(M.statusText)}</span>
	                            </div>
	                            <button type="button" class="lv-bai-close-btn" aria-label="关闭" style="border:none;background:transparent;cursor:pointer;font-size:15px;color:var(--b3-theme-on-surface-light,#64748b);width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;">✕</button>
	                          </div>
	                          <div class="lv-bai-body" style="padding:12px 14px;overflow-y:auto;font-size:12.5px;line-height:1.65;white-space:pre-wrap;word-break:break-word;">${D(M.bodyText)}</div>
	                          <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:10px 14px;border-top:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));">
	                            ${M.onCancel?'<button type="button" class="lv-bai-cancel-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⏹ 取消生成</button>':""}
	                            ${M.isFallbackOrEmpty?'<button type="button" class="lv-bai-settings-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⚙ 配置 AI 模型</button>':""}
	                            ${M.bodyText&&!M.onCancel?'<button type="button" class="lv-bai-copy-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">📋 复制内容</button>':""}
	                            <button type="button" class="lv-bai-done-btn b3-button" style="padding:4px 12px;font-size:11.5px;border-radius:7px;cursor:pointer;background:var(--b3-theme-primary,#2563eb);color:#fff;border:none;">关闭</button>
	                          </div>
	                        `;let A=null,H=()=>{i=!0;try{A?.()}catch{}A=null;try{je?.pop?.("lv-block-ai-result-card")}catch{}u();try{M.onCancel?.()}catch{}try{w.remove()}catch{}};return typeof je?.push=="function"&&(A=je.push({id:"lv-block-ai-result-card",type:"dialog",layer:"modal",dismiss:()=>(H(),!0)})),w.querySelector(".lv-bai-close-btn")?.addEventListener("click",H),w.querySelector(".lv-bai-done-btn")?.addEventListener("click",H),w.querySelector(".lv-bai-cancel-btn")?.addEventListener("click",()=>{try{M.onCancel?.()}catch{}}),w.querySelector(".lv-bai-copy-btn")?.addEventListener("click",()=>{_e(M.bodyText).then(S=>{S&&d("已复制 AI 伴读内容",1600,"info","块助手")})}),w.querySelector(".lv-bai-settings-btn")?.addEventListener("click",()=>{H(),Fn("ai")}),s.body.appendChild(w),{card:w,bodyEl:w.querySelector(".lv-bai-body"),statusEl:w.querySelector(".lv-bai-status")}};if(!l){p({title:"AI 伴读解读",statusText:"无正文内容",bodyText:"当前选中的块暂未提取到可解读的正文文本（如纯图片或空块），请在包含文字的段落或标题块中使用「AI 伴读解读」。",isFallbackOrEmpty:!0});return}let L=r.__LV_AI_HUB__||(typeof globalThis<"u"?globalThis.__LV_AI_HUB__:null)||Un();if(!L||typeof L.runBlockSkill!="function"){p({title:"AI 伴读解读",statusText:"未配置中枢",bodyText:"尚未检测到可用的在线 AI 模型配置。请前往「小驴罗盘 → ⚙ 设置 → 🤖 AI 调度中枢」配置思源智能体、自填密钥或本地 Ollama。",isFallbackOrEmpty:!0});return}let E=typeof AbortController<"u"?new AbortController:null,C=!1,$="",x=()=>{C=!0,u();try{E?.abort(new DOMException("User cancelled","AbortError"))}catch{E?.abort()}i||p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0})},B=p({title:"AI 伴读解读",statusText:"伴读分析中",bodyText:"",isFallbackOrEmpty:!1,onCancel:x});B?.bodyEl&&(f=Rn(B.bodyEl,{scenario:"socratic",compact:!0,title:"✨ 正在通过全生态 AI 调度中枢拆解当前段落",cancelLabel:!1,signal:E?E.signal:void 0,onCancel:x}));try{let M=await L.runBlockSkill({blockId:e,blockType:o?.getAttribute("data-type")||"NodeParagraph",skillId:"ghostreader-explain",focusBlockContent:l,sourcePlugin:"siyuan-glean",signal:E?E.signal:void 0,onChunk:A=>{!A||i||C||E?.signal?.aborted||(u(),$+=A,B?.statusEl&&(B.statusEl.textContent="流式生成中"),B?.bodyEl&&(B.bodyEl.textContent=$))}});if(u(),i||C||E?.signal?.aborted||M?.outcome?.cancelReason||M?.meta?.errorReason==="aborted"){!i&&!C&&p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}let w=((Array.isArray(M?.blocks)?M.blocks.find(A=>A&&typeof A.text=="string"&&A.text.trim()):null)?.text||$||M?.headline||"").trim();if(M?.state==="done"&&w){let A=M?.meta?.model||M?.meta?.provider||"AI 已完成";p({title:"AI 伴读解读",statusText:String(A),bodyText:w,isFallbackOrEmpty:!1})}else{let A=`当前未配置可用在线 AI 模型（或处于离线状态），以下为未落盘的本地启发式参考提要：

`+(w||"暂未生成解读内容，请在「AI 调度中枢」完成模型配置后重试。");p({title:"AI 伴读解读",statusText:"未配置/离线",bodyText:A,isFallbackOrEmpty:!0})}}catch(M){if(u(),i)return;if(C||E?.signal?.aborted){p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}p({title:"AI 伴读解读",statusText:"调用失败",bodyText:`AI 伴读未能完成（${Jt(M,"请检查模型配置或网络连接")}）。可点击下方「⚙ 配置 AI 模型」检查渠道设置。`,isFallbackOrEmpty:!0})}}},{id:"capture-quote-common",group:"reading",label:"存为金句资产",subtitle:"调用 common.captureQuote 沉淀为常用模块台账",glyph:"💡",sourceType:"ecosystem",sourcePlugin:"小驴常用",sourcePluginId:"xiaolv-common",requiresPlugin:"xiaolv-common",preferredBlockKinds:["quote","paragraph"],execute:async e=>{let n=c,r=n.xiaolvCommon||n.lvCommon,o=z(e),a=oe(o);if(r&&typeof r.captureQuote=="function"&&a)try{await r.captureQuote({quote:a,sourceBlockId:e}),d("已通过 captureQuote 将金句存入小驴常用语资产库",2200,"info","块助手");return}catch{}ae().openMenu(e,o||s.body)}},{id:"contacts-interaction",group:"reading",label:"记一笔人脉互动",subtitle:"搜索联系人并经用户显式确认后记入互动记录",glyph:"👤",sourceType:"ecosystem",sourcePlugin:"小驴人脉",sourcePluginId:"siyuan-contacts",requiresPlugin:"siyuan-contacts",execute:async e=>{let n=c,r=n.siyuanContacts||n.xiaolvContacts||n.lvContacts,o=z(e),a=oe(o);if(r&&typeof r.searchPeople=="function"&&a)try{let i=a.slice(0,24).replace(/[\r\n\t]/g," ").trim(),f=await r.searchPeople(i);if(f&&f.length>0&&typeof r.recordInteraction=="function"){let u=f[0];if(!await Ot("确认记入人脉互动",`是否为「${u.name}」记入一条关联互动记录？（严禁未经确认静默写入）`)){d("已取消写入人脉互动",1600,"info","块助手");return}let L=$=>String($).padStart(2,"0"),E=new be,C=`${E.getFullYear()}-${L(E.getMonth()+1)}-${L(E.getDate())}`;await r.recordInteraction([u.docId],{ref:`((${e}))`,note:a.slice(0,120),date:C}),d(`小驴人脉：已为「${u.name}」记入一笔互动记录`,2400,"info","块助手");return}}catch{}ae().openMenu(e,o||s.body)}},{id:"bind-checkin-item",group:"time",label:"设为打卡项",subtitle:"双向绑定笔记锚点，纳入每日打卡习惯追踪",glyph:"⏱️",sourceType:"ecosystem",sourcePlugin:"小驴打卡",sourcePluginId:"siyuan-checkin",requiresPlugin:"siyuan-checkin",supportsBatch:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let n=c,r=n.siyuanCheckin||n.xiaolvCheckin||n.lvCheckin,o=z(e),a=oe(o);if(r&&typeof r.createItemFromBlock=="function"&&a)try{let i=(a.split(`
`)[0]||"").trim().slice(0,40)||"笔记打卡",f=!!(o?.closest('[data-type="NodeListItem"][data-subtype="t"]')||o?.classList.contains("protyle-action--task"));await r.createItemFromBlock({blockId:e,name:i,icon:"⏱️",priority:f?"pinned":"normal"}),d(`已成功绑定打卡项「${i}」`,2200,"info","块助手");return}catch{}ae().openMenu(e,o||s.body)}},{id:"add-memo",group:"time",label:"记为日常备忘",subtitle:"沉淀为小驴管家日程（单写，首行 <= 60 字）",glyph:"⏰",sourceType:"ecosystem",sourcePlugin:"小驴管家",sourcePluginId:"siyuan-home",requiresPlugin:"siyuan-home",singleOnly:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let n=c,r=n.siyuanHome||n.xiaolvHome||n.lvHome,o=z(e),a=oe(o);if(r&&typeof r.addMemo=="function"&&a)try{let i=(a.split(`
`)[0]||"").trim().slice(0,60),f=L=>String(L).padStart(2,"0"),u=new be,p=`${u.getFullYear()}-${f(u.getMonth()+1)}-${f(u.getDate())}`;await r.addMemo(i,p),d("已记入小驴管家今日备忘",2200,"info","块助手");return}catch{}ae().openMenu(e,o||s.body)}},{id:"copy-code-for-snippet",group:"native",label:"复制代码供雷切",subtitle:"仅对代码块显隐，本地复制代码片段（不触碰 /api/snippet/*）",glyph:"⚡",sourceType:"ecosystem",sourcePlugin:"小驴雷切",sourcePluginId:"siyuan-speed-switch",requiresPlugin:"siyuan-speed-switch",preferredBlockKinds:["code"],isAvailable:e=>e?.blockKind==="code",execute:async e=>{let n=z(e),r=oe(n);if(!r){d("当前代码块内容为空",1800,"info","块助手");return}await _e(r)&&d("已本地复制代码块正文，可在雷切中按需粘贴",2400,"info","块助手")}},{id:"community-mindmap",group:"community",label:"切换思维导图模式",subtitle:"为当前列表/大纲块注入导图属性，以脑图模式展开",glyph:"🧠",sourceType:"community",sourcePlugin:"思维导图",sourcePluginId:"sy-mindmap",requiresPlugin:"mindmap",singleOnly:!0,preferredBlockKinds:["list","heading"],isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="list"||e?.blockKind==="heading"),execute:async e=>{try{if(Z(e)){d("当前文档处于只读状态，已拦截导图切换",1800,"info","块助手");return}let o=(await V("/api/attr/getBlockAttrs",{id:e}))?.data?.["custom-sy-list-mindmap"]==="true"?"false":"true";await V("/api/attr/setBlockAttrs",{id:e,attrs:{"custom-sy-list-mindmap":o}}),d(o==="true"?"已开启当前块思维导图视图":"已恢复常规大纲排版",1800,"info","块助手")}catch(n){d(`导图切换失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-pangu-spacing",group:"organization",label:"中英文加空格（盘古排版）",subtitle:"规范段落排版，中西文混排自动补齐空格",glyph:"␣",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,n,r)=>{if(Z(e)){d("当前文档处于只读状态，已拦截排版改写",1800,"info","块助手");return}let o=r&&r.length>1?r:[e],a=0;try{for(let l of o){let i=z(l),f=i?.getAttribute("data-type");if(f==="NodeCodeBlock"||f==="NodeMathBlock"||f==="NodeHTMLBlock"||f==="NodeTable")continue;let u=await ut(l,i);if(!u)continue;let p=Ft(u,L=>L.replace(/([\u4e00-\u9fa5])([a-zA-Z0-9])/g,"$1 $2").replace(/([a-zA-Z0-9])([\u4e00-\u9fa5])/g,"$1 $2"));p!==u&&(await V("/api/block/updateBlock",{id:l,dataType:"markdown",data:p}),a++)}o.length>1?d(`批量排版完成：已优化 ${a}/${o.length} 个块的中英文空格`,2200,"info","块助手"):a>0?d("排版优化：已补充中英文空格",1800,"info","块助手"):d("当前文本排版已非常规范，无需加空格",1500,"info","块助手")}catch(l){d(`排版失败: ${l?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-convert-punctuation",group:"organization",label:"标点符号全半角纠错",subtitle:"将中文语境中的半角逗号句号自动修正为全角",glyph:"，",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,n,r)=>{if(Z(e)){d("当前文档处于只读状态，已拦截标点改写",1800,"info","块助手");return}let o=r&&r.length>1?r:[e],a=0;try{for(let l of o){let i=z(l),f=i?.getAttribute("data-type");if(f==="NodeCodeBlock"||f==="NodeMathBlock"||f==="NodeHTMLBlock"||f==="NodeTable")continue;let u=await ut(l,i);if(!u)continue;let p=Ft(u,L=>L.replace(/([\u4e00-\u9fa5]),/g,"$1，").replace(/([\u4e00-\u9fa5])\./g,"$1。").replace(/([\u4e00-\u9fa5]);/g,"$1；").replace(/([\u4e00-\u9fa5]):/g,"$1："));p!==u&&(await V("/api/block/updateBlock",{id:l,dataType:"markdown",data:p}),a++)}o.length>1?d(`批量纠错完成：已规范化 ${a}/${o.length} 个块的标点符号`,2200,"info","块助手"):a>0?d("已完成标点符号全角规范化",1800,"info","块助手"):d("当前段落标点符号已符合中文规范",1500,"info","块助手")}catch(l){d(`标点纠错失败: ${l?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-database-attr",group:"organization",label:"编辑结构化属性",subtitle:"查看并快速调整当前块的原生自定义属性与标签",glyph:"🏷️",sourceType:"community",sourcePlugin:"属性增强",sourcePluginId:"siyuan-database",requiresPlugin:"database",isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="av"||!!(e?.isAv||e?.hasAv)),execute:async e=>{try{let n=z(e),r=await V("/api/attr/getBlockAttrs",{id:e}),o=Object.keys(r?.data||{}),a=n?.querySelector?.(".protyle-attr");a&&a.click(),d(`当前块包含 ${o.length} 项属性（已聚焦属性栏）`,2200,"info","块助手")}catch{d("查询属性失败",2e3,"error","块助手")}}},{id:"plugin-wordcount",group:"organization",label:"统计当前块与子块字数",subtitle:"计算当前块及所属下级的所有中英文字数与字符数",glyph:"🔢",sourceType:"community",sourcePlugin:"字数统计",sourcePluginId:"siyuan-wordcount",requiresPlugin:"wordcount",supportsBatch:!0,execute:(e,n,r)=>{let o=r&&r.length>1?r:[e],a=0,l=0;for(let i of o){let f=z(i),u=oe(f);a+=u.replace(/\s+/g,"").length,l+=(u.match(/[\u4e00-\u9fa5]|[a-zA-Z0-9]+/g)||[]).length}o.length>1?d(`多选字数统计（${o.length} 块）：共 ${a} 字符 · 约 ${l} 词`,2800,"info","块助手"):d(`字数统计：共 ${a} 字符 · 约 ${l} 词`,2400,"info","块助手")}},{id:"plugin-table-format",group:"organization",label:"格式化表格排版",subtitle:"自动规范 Markdown 表格各列对齐与管道符间距",glyph:"▦",sourceType:"community",sourcePlugin:"表格排版",sourcePluginId:"siyuan-plugin-markdown-table",requiresPlugin:"table",preferredBlockKinds:["table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind==="table",execute:async e=>{try{let n=z(e);if(Z(e,n)){d("当前文档处于只读状态，已拦截表格修改",1800,"info","块助手");return}let r=n?.querySelector("table");if(!r){d("当前块不是表格",1800,"info","块助手");return}let o=Array.from(r.rows);if(o.length===0)return;let a=[];o.forEach(f=>{Array.from(f.cells).forEach((u,p)=>{a[p]=Math.max(a[p]||0,(u.textContent||"").trim().length)})});let l=[];o.forEach(f=>{Array.from(f.cells).forEach((u,p)=>{let L=Math.max(64,(a[p]||4)*14);l.length<=p&&l.push(L)})});let i=await V("/api/attr/setBlockAttrs",{id:e,attrs:{"custom-table-col-widths":l.join(",")}});if(i?.code!==0){d(`表格优化失败: ${i?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已规范化表格列宽并持久化排版",1800,"info","块助手")}catch{d("表格优化处理失败",2e3,"error","块助手")}}},{id:"plugin-toc-locate",group:"native",label:"在大纲树中高亮定位",subtitle:"在大纲面板中迅速平滑滚动并高亮当前标题项",glyph:"📑",sourceType:"community",sourcePlugin:"浮动大纲",sourcePluginId:"siyuan-plugin-toc",requiresPlugin:"toc",preferredBlockKinds:["heading"],isAvailable:e=>e?.blockKind==="heading",execute:async e=>{let n=typeof e=="string"?e.trim():String(e??"").trim(),r=l=>typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(l):String(l).replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n\f\0]/g,""),a=(l=>{if(!l||typeof s>"u"||typeof s.querySelectorAll!="function")return null;let i=r(l),f=[`.sy__outline [data-node-id="${i}"]`,`.sy__outline [data-id="${i}"]`,`.protyle-outline [data-node-id="${i}"]`,`.protyle-outline [data-id="${i}"]`,`.b3-list--outline [data-node-id="${i}"]`,`.b3-list--outline [data-id="${i}"]`,`[data-node-id="${i}"].protyle-outline__item`].join(", "),u=[];try{u=Array.from(s.querySelectorAll(f))}catch{return null}return u.find(p=>{if(!p)return!1;let L=p.getAttribute?.("data-node-id"),E=p.getAttribute?.("data-id");if(L!==l&&E!==l||p.closest?.('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"], [contenteditable=""]')||Re(p))return!1;let C=p.closest?.(".sy__outline, .protyle-outline, .b3-list--outline")||null,$=!!p.classList?.contains?.("protyle-outline__item");if(!C&&!$||C&&C.closest?.("[data-node-id]"))return!1;let x=p.parentElement?.closest?.("[data-node-id]")||null;if(x){if(!C)return!1;let B=$||!!p.classList?.contains?.("b3-list-item"),M=!!(x.classList?.contains?.("protyle-outline__item")||x.classList?.contains?.("b3-list-item"));if(!B||!M||!Pe(C,x))return!1}return!0})||null})(n);a?(typeof a.scrollIntoView=="function"&&a.scrollIntoView({behavior:"smooth",block:"center"}),a.classList.add("b3-list-item--focus"),Ie(()=>a.classList.remove("b3-list-item--focus"),1500),d("已在大纲树中高亮定位",1600,"info","块助手")):d(`已锁定大纲节点 ((${e}))`,1800,"info","块助手")}},{id:"plugin-mermaid-zoom",group:"organization",label:"查看与导出图表",subtitle:"以高清矢量模式浏览并导出当前 Mermaid / 图表代码块",glyph:"📊",sourceType:"community",sourcePlugin:"图表增强",sourcePluginId:"siyuan-mermaid",requiresPlugin:"mermaid",isAvailable:e=>{if(e?.blockKind==="math")return!1;if(e?.hasMermaid)return!0;let n=e?.blockId||e?.id;if(n&&typeof s<"u"){let r=z(String(n));if(r){let o=r.getAttribute("data-type");if(o==="NodeMathBlock")return!1;let a=(r.getAttribute("data-subtype")||"").toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)$/i.test(a))return!0;if(o==="NodeCodeBlock"){let l=(r.querySelector(".protyle-action__language")?.textContent||r.textContent||"").trim().toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)\b/.test(l))return!0}if(r.querySelector('[data-subtype="mermaid"], [data-subtype="echarts"], [data-subtype="graphviz"], [data-subtype="plantuml"], .language-mermaid, .language-echarts, .language-graphviz, .language-plantuml'))return!0}}return!!(e?.hasSvg&&e?.blockKind==="code")},execute:async e=>{let r=z(e)?.querySelector("svg");if(r){let o=new XMLSerializer().serializeToString(r),a=new Blob([o],{type:"image/svg+xml;charset=utf-8"}),l=URL.createObjectURL(a);c.open(l,"_blank"),Ie(()=>URL.revokeObjectURL(l),1e4),d("已在新窗口放大查看 Mermaid 矢量图",2e3,"info","块助手")}else d("当前块未渲染出图表",1800,"info","块助手")}}].forEach(e=>{k.customRegisteredActionIds?.has?.(e.id)||xe.set(e.id,e)})};En();let Xt=t=>{if(t.actionType==="script")throw new Error("Wave 1C 已清退自定义 JS 脚本动作，仅支持声明式前后缀与属性写");let e={id:t.id,group:t.group||"community",label:t.label,subtitle:t.subtitle||"用户自定义块动作",glyph:t.glyph||"⚡",sourceType:"custom",sourcePlugin:"自定义动作",installed:!0,isAvailable:n=>!n?.isReadOnly,execute:async n=>{try{if(Z(n)){d("当前文档处于只读状态，已拦截自定义写入",1800,"info","块助手");return}if(t.actionType==="prefix-suffix"){let r=z(n),o=await ut(n,r),a=o.match(/^(\#{1,6}\s+|\>\s+|[-*+]\s*\[[ xX]\]\s+|[-*+]\s+)/),l=a?a[1]:"",i=l?o.slice(l.length):o,f=`${l}${t.prefix||""}${i}${t.suffix||""}`;await V("/api/block/updateBlock",{id:n,dataType:"markdown",data:f}),d("已执行自定义前后缀排版",1800,"info","块助手")}else if(t.actionType==="attr"&&t.attrKey){let r=t.attrKey.trim(),o=/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(r)?r:`custom-${r.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`;await V("/api/attr/setBlockAttrs",{id:n,attrs:{[o]:t.attrValue||"1"}}),d(`已写入自定义块属性 ${o}`,1800,"info","块助手")}}catch(r){d(`执行自定义动作失败: ${r?.message||"未知"}`,2200,"error","块助手")}}};return xe.set(e.id,e),e};it().forEach(e=>Xt(e));let An=5e3,Pt=0,Zt="",Tn="",Cn=0,mr=new Set(["plugin-pangu-spacing","plugin-convert-punctuation","plugin-wordcount","plugin-table-format","plugin-toc-locate","plugin-mermaid-zoom","plugin-database-attr"]),yr=()=>{let t=typeof c<"u"?c:null,e=t?.siyuan?.ws?.app?.plugins,n=new Set;if(Array.isArray(e))for(let l of e){if(l?.isUnloaded||l?.unloaded||l?.disposing)continue;let i=String(l?.name||l?.id||"").trim();i&&n.add(i)}for(let l of Lt){let i=String(l||"").trim();i&&n.add(i)}if(t){try{let l=qn();for(let i of l.keys()){let f=String(i||"").trim().toLowerCase();f&&f!=="siyuan-exoskeleton"&&f!=="exoskeleton"&&f!=="siyuan-quickgate"&&f!=="quickgate"&&n.add(String(i).trim())}}catch{}(t.xiaolvCards||t.lvCards||t.siyuanCards)&&n.add("siyuan-lv-cards"),(t.siyuanExam||t.xiaolvExam||t.lvExam)&&n.add("siyuan-exam"),(t.siyuanGlean||t.xiaolvGlean||t.lvGlean)&&n.add("siyuan-glean"),(t.xiaolvCommon||t.lvCommon)&&n.add("xiaolv-common"),(t.siyuanContacts||t.xiaolvContacts||t.lvContacts)&&n.add("siyuan-contacts"),(t.siyuanCheckin||t.xiaolvCheckin||t.lvCheckin)&&n.add("siyuan-checkin"),(t.siyuanHome||t.xiaolvHome||t.lvHome)&&n.add("siyuan-home"),(t.siyuanSpeedSwitch||t.xiaolvSpeedSwitch||t.lvSpeedSwitch)&&n.add("siyuan-speed-switch")}let r=Array.isArray(e)||n.size>0,o=Array.isArray(e)?e.map(l=>String(l?.name||l?.id||"")).join("|"):"",a=Array.from(n).sort().join(",");return{w:t,plugins:e,installedPluginIds:n,hasKnownPluginEnv:r,appFingerprint:o,ownersFingerprint:a}},kt=(t=!1)=>{try{let{plugins:e,installedPluginIds:n,hasKnownPluginEnv:r,appFingerprint:o,ownersFingerprint:a}=yr(),l=be.now();if(!t&&Pt>0&&l-Pt<An&&o===Zt&&a===Tn)return Array.from(xe.values());for(let i of xe.values())if(i.sourceType==="native"||i.sourceType==="custom"||mr.has(i.id))i.installed=!0;else if(i.sourceType==="ecosystem"){let f=i.requiresPlugin||i.sourcePluginId;i.installed=r&&f?n.has(f):!0}else if(i.sourceType==="community"){let f=i.requiresPlugin||i.sourcePluginId||"";if(f&&Array.isArray(e)){let u=new RegExp(f.replace(/siyuan-plugin-|sy-/g,""),"i");i.installed=Array.from(n).some(p=>u.test(p))}else i.installed=!0}if(Array.isArray(e))for(let i of e){let f=String(i.name||i.id||""),u=String(i.displayName||i.name||f);if(!/^(siyuan-(lv-cards|exam|glean|checkin|home|contacts|speed-switch)|xiaolv-common)$/.test(f)&&Array.isArray(i.commands))for(let p of i.commands){if(!p||!p.langKey)continue;let L=String(p.langKey).toLowerCase(),E=String(p.langText||"").toLowerCase();if(/setting|config|reload|about|version|theme|window|dock|toggle|help|update|market|sidebar|workspace|tab|layout|fullscreen|export-all|sync|backup/i.test(L)||/设置|配置|关于|主题|重载|窗口|侧栏|全屏|帮助|更新|集市|备份|同步/i.test(E)||!(/块|段落|选择|选区|文字|列表|表格|代码|公式|引用|行|block|select|format|trans|pangu|table|code|math|attr|cloze|card|quiz|qa/i.test(`${L} ${E}`)||/doAction|do-action/i.test(L)))continue;let $=`plugin-cmd:${f}:${p.langKey}`,x=async B=>{try{typeof p.callback=="function"?p.callback(B):d(`已触发插件【${u}】命令: ${p.langText||p.langKey}`,2e3,"info","块助手")}catch(M){d(`执行插件命令失败: ${M?.message||"未知"}`,2e3,"error","块助手")}};if(xe.has($)){let B=xe.get($);B&&(B.installed=!0,B.label=p.langText||p.langKey,B.execute=x)}else{let B={id:$,group:"community",label:p.langText||p.langKey,subtitle:`[${u}] 快捷命令`,glyph:"🔌",sourcePlugin:u,sourcePluginId:f,sourceType:"plugin-discovery",installed:!0,enabledByDefault:!1,isPinnedByDefault:!1,execute:x};xe.set($,B)}}}Pt=l,Zt=o,Tn=a,Cn++}catch{}return Array.from(xe.values())};kt();let hr=t=>{if(typeof s>"u")return;It(),pt("lv-block-action-store-mask"),kt(!0);let e=We(),n=new Set(e.enabledActionIds),r=[...e.pinnedActionIds],o=qe(e.doubleClickActionId),a="ready",l="all",i="",f="",u=Array.from(xe.values()),p=typeof c<"u"&&c.innerWidth<=640,L=[{id:"ready",label:"全部已就绪",glyph:"🌟",desc:"所有可立即调用的块级能力"},{id:"pinned",label:"优先常驻",glyph:"⭐",desc:"装配进块菜单顶栏的 1~5 项极速直达动作"},{id:"layout",label:"结构与排版",glyph:"🏛️",desc:"聚焦专注、折叠展开、类型转换、同级排序、克隆与排版",matchGroups:["native","organization"]},{id:"reference",label:"引用与复用",glyph:"🔗",desc:"块引用、嵌入块、纯文本与块 ID 快速复用",matchGroups:["clipboard"]},{id:"study",label:"记忆与备考",glyph:"🧠",desc:"小驴闪卡与考试专属能力：问答卡、填空制卡与题库",matchGroups:["study","flashcard"]},{id:"reading",label:"读库与剪藏",glyph:"📖",desc:"小驴拾遗专属能力：加入读库、伴读解读与文献引用",matchGroups:["reading","knowledge"]},{id:"lifestyle",label:"打卡与日常",glyph:"⏱️",desc:"小驴打卡与管家专属能力：习惯绑定、便签待办与日记",matchGroups:["time"]},{id:"community",label:"扩展与工具",glyph:"🔌",desc:"思维导图、Mermaid、看板与用户自定义动作",matchGroups:["community","plugin","custom"]},{id:"uninstalled",label:"集市推荐",glyph:"🛒",desc:"思源官方集市第三方优质插件推荐扩展"}],E=(m,y)=>{if(y==="ready")return m.installed!==!1;if(y==="uninstalled")return m.installed===!1;if(y==="pinned")return r.includes(m.id);let b=L.find(v=>v.id===y);return!b?.matchGroups||m.sourceType==="custom"&&y==="community"?!0:b.matchGroups.includes(m.group||"")},C=m=>{if(m.sourceType==="custom")return{color:"#ec4899",bg:"rgba(236, 72, 153, 0.12)",border:"rgba(236, 72, 153, 0.3)"};switch(m.group){case"native":case"organization":return{color:"#3b82f6",bg:"rgba(59, 130, 246, 0.12)",border:"rgba(59, 130, 246, 0.25)"};case"clipboard":return{color:"#06b6d4",bg:"rgba(6, 182, 212, 0.12)",border:"rgba(6, 182, 212, 0.25)"};case"study":case"flashcard":return{color:"#8b5cf6",bg:"rgba(139, 92, 246, 0.12)",border:"rgba(139, 92, 246, 0.25)"};case"reading":case"knowledge":return{color:"#10b981",bg:"rgba(16, 185, 129, 0.12)",border:"rgba(16, 185, 129, 0.25)"};case"time":return{color:"#f97316",bg:"rgba(249, 115, 22, 0.12)",border:"rgba(249, 115, 22, 0.25)"};default:return{color:"#6366f1",bg:"rgba(99, 102, 241, 0.12)",border:"rgba(99, 102, 241, 0.25)"}}},$=s.createElement("div");$.id="lv-block-action-store-mask",$.style.cssText=`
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
        `;let x=s.createElement("div");x.className="lv-action-store-modal",x.style.cssText=`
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
        `;let B=s.createElement("div");B.className="lv-store-header",B.style.cssText=`
            padding: 16px 24px 14px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
            background: linear-gradient(135deg, color-mix(in srgb, var(--b3-theme-primary, #6366f1) 9%, var(--b3-theme-surface)) 0%, var(--b3-theme-surface) 100%);
        `;let M=me();B.innerHTML=`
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
                    <input type="checkbox" class="lv-store-master-checkbox" ${M?"checked":""} />
                    <span>启用块助手</span>
                    <span class="lv-store-master-state" style="font-size:11px;opacity:0.75;">(${M?"已启用":"已停用"})</span>
                </label>
                <button class="lv-store-close-btn" style="border: none; background: transparent; cursor: pointer; font-size: 18px; line-height: 1; color: var(--b3-theme-on-surface-light, #94a3b8); width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: all 0.15s ease;" title="关闭 (Esc)">✕</button>
            </div>
        `;let _=B.querySelector(".lv-store-master-checkbox"),w=B.querySelector(".lv-store-master-state"),A=m=>{_&&(_.checked=m),w&&(w.textContent=m?"(已启用)":"(已停用)")};_?.addEventListener("change",()=>{let m=!!_.checked;Vn(m,{keepStoreDialog:!0}),A(m),d(m?"已启用全生态块助手":"已停用全生态块助手（Alt+B 与右缘胶囊已关闭）",2e3,"info","块助手")});let H=m=>{if(!$.isConnected){typeof c<"u"&&c.removeEventListener("lv-block-assistant-toggle",H);return}let y=m?.detail?.enabled;A(typeof y=="boolean"?y:me())};typeof c<"u"&&c.addEventListener("lv-block-assistant-toggle",H);let S=s.createElement("div");S.className="lv-store-dblclick-bar",S.style.cssText=`
            padding: 9px 24px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 4%, var(--b3-theme-surface));
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
        `,S.innerHTML=`
            <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span style="font-size:14px;">⚡</span>
                <span style="font-size:12.5px;font-weight:600;color:var(--b3-theme-on-surface);">双击胶囊/快捷入口触发动作</span>
                <span style="font-size:11px;color:var(--b3-theme-on-surface-light,#64748b);">单击展开菜单，双击直达此高频动作（仅含当前可用动作）</span>
            </div>
            <label style="display:inline-flex;align-items:center;gap:5px;font-size:11.5px;color:var(--b3-theme-on-surface-light,#6c6c6c);cursor:pointer;user-select:none;" title="隐藏正文悬浮入口，仅按 Alt+B 或点击块标展开菜单">
                <input type="checkbox" class="lv-store-altb-only-checkbox" ${k.getLvEcosystemToggles?.()?.blockAssistantAltBOnly?"checked":""} />
                <span>仅快捷键 Alt+B 唤醒</span>
            </label>
            <select class="lv-store-dblclick-select" style="padding:5px 10px;border-radius:7px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.34));background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#1e293b);font-size:12px;cursor:pointer;min-width:210px;max-width:280px;"></select>
        `;let P=S.querySelector(".lv-store-altb-only-checkbox");P?.addEventListener("change",()=>{let m=!!P.checked;k.setLvEcosystemToggles?.({blockAssistantAltBOnly:m}),d(m?"已开启：仅快捷键 Alt+B 唤醒（隐藏悬浮入口）":"已恢复静止点选悬浮入口",1800,"info","块助手")});let J=S.querySelector(".lv-store-dblclick-select"),O=()=>{if(!J)return;let m=u.filter(b=>b.installed!==!1&&n.has(b.id)&&!b.destructive&&b.id!=="delete-block");if(o!==Te&&!m.some(b=>b.id===o)){let b=m.find(v=>v.id===ze)||m[0];o=b?b.id:Te}let y=[`<option value="${Te}" ${o===Te?"selected":""}>🚫 关闭双击（仅单击展开菜单）</option>`,...m.map(b=>`<option value="${D(b.id)}" ${b.id===o?"selected":""}>${D(b.glyph||"⚡")} ${D(b.label)}</option>`)];J.innerHTML=y.join(""),J.value=o};J?.addEventListener("change",()=>{o=qe(J.value);let m=We();Ct({...m,doubleClickActionId:o}),d(o===Te?"已关闭块助手双击触发":"已更新块助手双击触发动作",1800,"info","块助手")});let F=s.createElement("div");F.className="lv-store-pinned-dock",F.style.cssText=`
            padding: 12px 24px 14px;
            background: color-mix(in srgb, #f59e0b 5%, var(--b3-theme-surface));
            border-bottom: 1px solid color-mix(in srgb, #f59e0b 22%, transparent);
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;let ne=()=>{F.innerHTML=`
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
            `;let m=F.querySelector(".lv-store-dock-slots");if(m){for(let y=0;y<5;y++){let b=r[y],v=b?xe.get(b):null,I=s.createElement("div");I.className="lv-dock-bento-slot",v?(I.style.cssText=`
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
                    `,I.innerHTML=`
                        <div style="display: flex; align-items: center; justify-content: space-between; gap: 4px;">
                            <span style="font-size: 10px; font-weight: 700; color: #b45309; background: rgba(245, 158, 11, 0.22); border-radius: 4px; padding: 1px 5px; flex-shrink: 0;">#${y+1}</span>
                            <div style="display: flex; align-items: center; gap: 2px;">
                                <button type="button" class="lv-dock-move-left" data-id="${v.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;opacity:${y===0?"0.25":"0.85"};border-radius:3px;" ${y===0?"disabled":""} title="前移一位">←</button>
                                <button type="button" class="lv-dock-move-right" data-id="${v.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;opacity:${y===r.length-1?"0.25":"0.85"};border-radius:3px;" ${y===r.length-1?"disabled":""} title="后移一位">→</button>
                                <button type="button" class="lv-dock-remove" data-id="${v.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;color:#ef4444;opacity:0.85;border-radius:3px;" title="从常驻槽移除">✕</button>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 6px; margin-top: 5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                            <span style="font-size: 14px; flex-shrink: 0;">${D(v.glyph||"⚡")}</span>
                            <span style="font-weight: 600; font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${D(v.label)}">${D(v.label)}</span>
                        </div>
                    `):(I.style.cssText=`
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
                    `,I.innerHTML=`
                        <span style="font-size: 10px; opacity: 0.65; font-weight: 600;">#${y+1} 空闲槽位</span>
                        <span style="font-size: 10.5px; opacity: 0.85; margin-top: 2px;">+ 点击卡片 ⭐ 填入</span>
                    `),m.appendChild(I)}F.querySelectorAll(".lv-dock-move-left").forEach(y=>{y.addEventListener("click",()=>{let b=y.getAttribute("data-id");if(!b)return;let v=r.indexOf(b);if(v>0&&r[v]!==void 0&&r[v-1]!==void 0){let I=r[v];r[v]=r[v-1],r[v-1]=I,ne(),Y(),R()}})}),F.querySelectorAll(".lv-dock-move-right").forEach(y=>{y.addEventListener("click",()=>{let b=y.getAttribute("data-id");if(!b)return;let v=r.indexOf(b);if(v<r.length-1&&v!==-1&&r[v]!==void 0&&r[v+1]!==void 0){let I=r[v];r[v]=r[v+1],r[v+1]=I,ne(),Y(),R()}})}),F.querySelectorAll(".lv-dock-remove").forEach(y=>{y.addEventListener("click",()=>{let b=y.getAttribute("data-id");if(!b)return;let v=r.indexOf(b);v!==-1&&(r.splice(v,1),ne(),Y(),R())})}),F.querySelector(".lv-dock-clear-all")?.addEventListener("click",async()=>{r.length!==0&&await Ot("清空优先栏",`确定清空当前已置顶的 ${r.length} 项常驻优先动作吗？`)&&(r=[],ne(),Y(),R())})}},he=s.createElement("div");he.className="lv-store-filter-bar",he.style.cssText=`
            padding: 12px 24px 10px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            flex-direction: column;
            gap: 10px;
            background: var(--b3-theme-surface);
        `;let ee=s.createElement("div");ee.className="lv-store-search-row",ee.style.cssText="display: flex; align-items: center; flex-wrap: wrap; gap: 10px;",ee.innerHTML=`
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
        `;let T=s.createElement("div");T.style.cssText=`
            display: flex;
            align-items: center;
            gap: 6px;
            flex-wrap: wrap;
            font-size: 11.5px;
        `,T.innerHTML=`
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
        `;let h=s.createElement("div");h.className="lv-store-custom-drawer",h.style.cssText=`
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
        `;let q=s.createElement("div");q.style.cssText=`
            position: relative;
            width: 100%;
            overflow: hidden;
            mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
            -webkit-mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
        `;let re=s.createElement("div");re.className="lv-store-tabs",re.style.cssText=`
            display: flex;
            align-items: center;
            gap: 6px;
            overflow-x: auto;
            padding: 2px 2px 4px;
            scrollbar-width: none;
        `,q.appendChild(re);let W=s.createElement("div");W.className="lv-store-content",W.style.cssText=`
            flex: ${p?"1 0 auto":"1"};
            min-height: ${p?"240px":"0"};
            overflow-y: ${p?"visible":"auto"};
            padding: 16px 24px;
            display: grid;
            grid-template-columns: ${p?"1fr":"repeat(auto-fill, minmax(270px, 1fr))"};
            gap: 12px;
            align-content: start;
        `;let te=s.createElement("div");te.className="lv-store-footer",te.style.cssText=`
            padding: 12px 24px;
            border-top: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
            background: color-mix(in srgb, var(--b3-theme-surface) 95%, var(--b3-theme-primary) 5%);
        `,te.innerHTML=`
            <div style="display: flex; align-items: center; gap: 8px;">
                <button class="lv-store-scan-btn" style="padding: 6px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); cursor: pointer; font-size: 12px; color: var(--b3-theme-on-surface); transition: all 0.15s ease;">🔍 重新扫描插件</button>
                <button class="lv-store-reset-btn" style="padding: 6px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); cursor: pointer; font-size: 12px; color: var(--b3-theme-on-surface); transition: all 0.15s ease;">♻️ 恢复推荐预设</button>
            </div>
            <div class="lv-store-summary-text" style="font-size: 12px; color: var(--b3-theme-on-surface-light, #64748b);">
                已启用 ${n.size} 项 · 常驻 ${r.length}/5 项
            </div>
            <button class="lv-store-save-btn" style="padding: 7px 20px; border-radius: 8px; border: none; background: var(--b3-theme-primary, #6366f1); color: var(--b3-theme-on-primary, #ffffff); cursor: pointer; font-weight: 600; font-size: 13px; box-shadow: 0 2px 8px rgba(99, 102, 241, 0.35); transition: all 0.15s ease;">完成并生效</button>
        `;let R=()=>{if(W.innerHTML="",a==="uninstalled"){let b=s.createElement("div");b.style.cssText=`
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
                `,b.innerHTML="<span>💡</span><span>以下为思源官方集市第三方优质插件专属能力（当前尚未安装）。在思源集市安装对应插件后，动作将自动点亮并移入上方【已就绪】供您随时调用。</span>",W.appendChild(b)}let m=i.trim().toLowerCase(),y=u.filter(b=>{let v=b.installed!==!1;if(a==="uninstalled"){if(v)return!1}else if(!v)return!1;if(!E(b,a))return!1;let I=n.has(b.id),ce=r.includes(b.id);return!(l==="enabled"&&!I||l==="disabled"&&I||l==="pinned"&&!ce||m&&!`${b.label} ${b.subtitle||""} ${b.sourcePlugin||""} ${b.id} ${(b.tags||[]).join(" ")}`.toLowerCase().includes(m))});if(y.length===0){let b=s.createElement("div");b.style.cssText="grid-column: 1 / -1; padding: 48px 16px; text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 13px; display: flex; flex-direction: column; align-items: center; gap: 10px;";let v=a==="uninstalled"?"太棒了！已安装全部推荐插件能力":m?`未找到与「${D(i)}」匹配的块动作`:a==="pinned"?"暂无优先常驻动作 · 点击卡片上的【⭐ 设为优先】放入顶端槽位":l!=="all"?"当前筛选状态下暂无符合条件的动作":"当前分类暂无可启用的动作";if(b.innerHTML=`<div>${v}</div>`,m){let I=s.createElement("button");I.type="button",I.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",I.textContent="清空搜索词",I.addEventListener("click",()=>{i="",pe.value="",g.style.display="none",R()}),b.appendChild(I)}else if(a==="pinned"){let I=s.createElement("button");I.type="button",I.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",I.textContent="前往【全部已就绪】挑选",I.addEventListener("click",()=>{a="ready",ue(),R()}),b.appendChild(I)}W.appendChild(b);return}y.forEach(b=>{let v=n.has(b.id),I=r.includes(b.id),ce=b.installed!==!1,ke=I?r.indexOf(b.id)+1:0,se=C(b),de=s.createElement("div");de.className="lv-action-store-card",de.style.cssText=`
                    position: relative;
                    background: ${I?"color-mix(in srgb, #f59e0b 6%, var(--b3-theme-surface))":v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 3%, var(--b3-theme-surface))":"var(--b3-theme-surface)"};
                    border: 1.5px solid ${I?"rgba(245, 158, 11, 0.55)":v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 35%, transparent)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.2))"};
                    border-radius: 12px;
                    padding: 13px 15px;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    box-shadow: ${I?"0 6px 18px -4px rgba(245, 158, 11, 0.16)":v?"0 4px 12px -2px rgba(99, 102, 241, 0.06)":"0 1px 3px rgba(0, 0, 0, 0.03)"};
                    opacity: ${ce?v?"1":"0.72":"0.85"};
                    cursor: ${ce?"pointer":"default"};
                    transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
                `;let zt=D(b.sourcePlugin||"小驴生态"),tn=D(b.id),nn=D(b.label),Cr=D(b.subtitle||"精选块级动作"),Lr=D(b.glyph||"⚡"),rn=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 10%, transparent); color: var(--b3-theme-primary, #6366f1); font-weight: 500;">${zt}</span>`;b.sourceType==="native"?rn='<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(14, 165, 233, 0.12); color: var(--lv-ba-info-text, #0284c7); font-weight: 500;">思源原生</span>':(b.sourceType==="community"||b.sourceType==="plugin-discovery")&&(rn=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(245, 158, 11, 0.14); color: var(--lv-ba-warn-text, #b45309); font-weight: 500;">${D(b.sourcePlugin||"第三方插件")}</span>`);let _r=ce?'<span style="font-size: 10.5px; color: var(--lv-ba-ok-text, #10b981); display: flex; align-items: center; gap: 3px; font-weight: 500;">● 已就绪</span>':'<span style="font-size: 10.5px; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.14); padding: 1px 6px; border-radius: 4px; display: flex; align-items: center; gap: 3px; font-weight: 500;">○ 待安装插件</span>',Sr=I?`<span style="font-size: 10px; font-weight: 700; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.22); border-radius: 4px; padding: 1px 6px;">#${ke} 优先常驻</span>`:"",Br=I?"#f59e0b":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.28))",Mr=I?"rgba(245, 158, 11, 0.16)":"transparent",$r=I?"var(--lv-ba-warn-text, #d97706)":"var(--b3-theme-on-surface-light, #64748b)",Hr=I?"已设为优先常驻项，点击取消常驻":r.length>=5?"常驻槽位已满 (5/5)，点击将自动替换第 5 槽位":"设为优先常驻项（排在顶端快捷栏，最多 5 项）",Ir=ce?`<label class="lv-store-enable-label" style="display: flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer; user-select: none; font-weight: 500;">
                            <input type="checkbox" class="lv-store-enable-chk" data-action-id="${tn}" ${v?"checked":""} style="cursor: pointer; width: 15px; height: 15px;" />
                            <span>${v?"已启用":"已停用"}</span>
                        </label>
                        <button type="button" class="lv-store-pin-btn" data-action-id="${tn}" style="
                            border: 1px solid ${Br};
                            background: ${Mr};
                            color: ${$r};
                            padding: 3px 9px;
                            border-radius: 7px;
                            cursor: pointer;
                            font-size: 11.5px;
                            display: flex;
                            align-items: center;
                            gap: 4px;
                            font-weight: ${I?"600":"500"};
                            transition: all 0.15s ease;
                        " title="${D(Hr)}">
                            <span>⭐</span>
                            <span>${I?"已优先":"设为优先"}</span>
                        </button>`:`<div style="display: flex; align-items: center; justify-content: space-between; width: 100%; gap: 6px;">
                            <span style="font-size: 11px; color: var(--lv-ba-warn-text, #b45309); display: inline-flex; align-items: center; gap: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                <span>📦</span>
                                <span>需安装【${D(b.sourcePlugin||"对应插件")}】</span>
                            </span>
                            <button type="button" class="lv-store-goto-market-btn" data-plugin-name="${D(b.sourcePlugin||"")}" data-plugin-id="${D(b.sourcePluginId||"")}" style="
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
                        </div>`,Pr=b.sourceType==="custom"?`<button type="button" class="lv-store-custom-del-btn" data-action-id="${tn}" data-action-label="${nn}" style="border: none; background: transparent; cursor: pointer; color: #ef4444; font-size: 13px; padding: 2px 5px; opacity: 0.65; border-radius: 4px; transition: all 0.15s ease;" title="彻底删除此自定义动作">🗑️</button>`:"";de.innerHTML=`
                    <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;">
                        <div style="display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1;">
                            <div style="width: 38px; height: 38px; border-radius: 10px; background: ${se.bg}; color: ${se.color}; border: 1px solid ${se.border}; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; box-shadow: 0 1px 3px rgba(0,0,0,0.04);">
                                ${Lr}
                            </div>
                            <div style="min-width: 0; flex: 1;">
                                <div style="font-size: 13.5px; font-weight: 600; line-height: 1.35; color: var(--b3-theme-on-surface); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${nn}">${nn}</div>
                                <div style="display: flex; align-items: center; gap: 6px; margin-top: 4px; flex-wrap: wrap;">
                                    ${rn}
                                    ${_r}
                                    ${Sr}
                                </div>
                            </div>
                        </div>
                        ${Pr}
                    </div>
                    <div style="font-size: 11.5px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.45; min-height: 32px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;" title="${D(b.subtitle||"")}">
                        ${Cr}
                    </div>
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 9px; border-top: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));">
                        ${Ir}
                    </div>
                `,de.addEventListener("click",Ae=>{let ge=Ae.target;if(!(ge?.closest("button")||ge?.closest("input")||ge?.closest(".lv-store-enable-label"))&&ce){if(v){n.delete(b.id);let He=r.indexOf(b.id);He!==-1&&r.splice(He,1)}else n.add(b.id);Y(),R()}});let $n=de.querySelector(".lv-store-enable-chk");$n?.addEventListener("change",()=>{if($n.checked)n.add(b.id);else{n.delete(b.id);let Ae=r.indexOf(b.id);Ae!==-1&&r.splice(Ae,1)}Y(),R()}),de.querySelector(".lv-store-pin-btn")?.addEventListener("click",Ae=>{Ae.stopPropagation();let ge=r.indexOf(b.id);if(ge!==-1)r.splice(ge,1);else if(r.length>=5){let He=r[4],In=u.find(an=>an.id===He)?.label||He||"原第 5 项";r[4]=b.id,n.add(b.id),d(`常驻槽位已满，已将【${b.label}】设为第 5 项（已替换原第 5 项【${In}】）`,2200,"info","块助手")}else r.push(b.id),n.add(b.id);Y(),R()});let Hn=de.querySelector(".lv-store-goto-market-btn");Hn?.addEventListener("click",async Ae=>{Ae.preventDefault(),Ae.stopPropagation();let ge=Hn.getAttribute("data-plugin-name")||"第三方插件";await _e(ge)?d(`已复制【${ge}】至剪贴板，请在「设置 → 集市 → 插件」中粘贴搜索安装`,3e3,"info","块助手"):d(`请在集市中搜索安装【${ge}】`,2500,"info","块助手")});let on=de.querySelector(".lv-store-custom-del-btn");on?.addEventListener("click",async Ae=>{Ae.preventDefault(),Ae.stopPropagation();let ge=on.getAttribute("data-action-id"),He=on.getAttribute("data-action-label")||"自定义动作";if(ge&&await Ot("删除自定义动作",`确定要彻底删除自定义动作【${He}】吗？`)){let an=it().filter(zr=>zr.id!==ge);Kt(an),xe.delete(ge),n.delete(ge);let Pn=r.indexOf(ge);Pn!==-1&&r.splice(Pn,1),Y(),R(),d(`已彻底删除自定义动作【${He}】`,2e3,"info","块助手")}}),W.appendChild(de)})},Y=()=>{let m=te.querySelector(".lv-store-summary-text");if(m){let y=r.length>=5?'<span style="font-size: 10px; padding: 1px 6px; border-radius: 4px; background: rgba(245, 158, 11, 0.15); color: #d97706; font-weight: 600; margin-left: 4px;">满额 5/5</span>':"";m.innerHTML=`已启用 ${n.size} 项 · 常驻优先 ${r.length}/5 槽${y}`}ne(),O(),ue()},ue=()=>{re.innerHTML="",L.forEach(m=>{let y=0;m.id==="ready"?y=u.filter(I=>I.installed!==!1).length:m.id==="uninstalled"?y=u.filter(I=>I.installed===!1).length:m.id==="pinned"?y=r.filter(I=>u.find(ce=>ce.id===I)?.installed!==!1).length:y=u.filter(I=>I.installed!==!1&&E(I,m.id)).length;let b=s.createElement("button");b.type="button";let v=a===m.id;b.style.cssText=`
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
                `,b.innerHTML=`<span>${D(m.glyph)}</span><span>${D(m.label)}</span><span style="font-size: 10.5px; opacity: 0.72; padding: 1px 5px; border-radius: 999px; background: rgba(0,0,0,0.06);">${y}</span>`,b.addEventListener("click",()=>{a=m.id,ue(),R()}),re.appendChild(b)})};x.appendChild(B),x.appendChild(S),x.appendChild(F),he.appendChild(ee),he.appendChild(T),he.appendChild(h),he.appendChild(q),x.appendChild(he),x.appendChild(W),x.appendChild(te),$.appendChild(x);let ve=()=>{if(typeof c<"u"&&c.visualViewport){let m=c.visualViewport.height;x.style.maxHeight=`${Math.min(m-20,860)}px`}};typeof c<"u"&&c.visualViewport&&c.visualViewport.addEventListener("resize",ve);let Ee=null,G=()=>{try{Ee?.()}catch{}Ee=null,typeof c<"u"&&(c.visualViewport&&c.visualViewport.removeEventListener("resize",ve),c.removeEventListener("lv-block-assistant-toggle",H)),typeof s<"u"&&s.removeEventListener("keydown",Fe,!0);try{$.remove()}catch{}};Ee=je.push({id:"lv-block-action-store-mask",type:"dialog",dismiss:()=>i?(i="",pe.value="",g.style.display="none",R(),"keep"):(G(),!0)});let Fe=m=>{if(m.altKey&&(m.key==="ArrowLeft"||m.key==="ArrowRight")){m.preventDefault(),m.stopPropagation();let y=L.map(v=>v.id),b=y.indexOf(a);if(b!==-1){let v=m.key==="ArrowRight"?(b+1)%y.length:(b-1+y.length)%y.length;a=y[v]||"ready",ue(),R()}}};typeof s<"u"&&s.addEventListener("keydown",Fe,!0),B.querySelector(".lv-store-close-btn")?.addEventListener("click",G);let Se=!1;$.addEventListener("pointerdown",m=>{Se=m.target!==$}),$.addEventListener("pointercancel",()=>{Se=!1}),$.addEventListener("pointerup",()=>{Ie(()=>{Se=!1},0)}),$.addEventListener("click",m=>{let y=Se;Se=!1,!y&&m.target===$&&G()});let pe=ee.querySelector(".lv-store-search-input"),g=ee.querySelector(".lv-store-search-clear"),U=!1;pe.addEventListener("compositionstart",()=>{U=!0}),pe.addEventListener("compositionend",()=>{U=!1,i=pe.value,g.style.display=i?"inline-flex":"none",R()}),pe.addEventListener("input",()=>{U||(i=pe.value,g.style.display=i?"inline-flex":"none",R())}),g?.addEventListener("click",()=>{i="",pe.value="",g.style.display="none",pe.focus(),R()}),ee.querySelectorAll(".lv-store-status-btn").forEach(m=>{m.addEventListener("click",()=>{let y=m.getAttribute("data-status");y&&(l=y,ee.querySelectorAll(".lv-store-status-btn").forEach(b=>{let v=b.getAttribute("data-status")===y;b.style.border=v?"1px solid var(--b3-theme-primary, #6366f1)":"1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",b.style.background=v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 12%, transparent)":"var(--b3-theme-surface)",b.style.color=v?"var(--b3-theme-primary, #6366f1)":"inherit",b.style.fontWeight=v?"600":"normal"}),R())})});let fe={"all-star":{label:"黄金全能",enabled:[...ot],pinned:[...rt]},exam:{label:"考研备考",enabled:["edit-card-qa","make-cloze","make-occlusion","make-superblock-card","add-to-deck","to-exam-question","exam-ai-generate","bind-checkin-item","copy-block-ref"],pinned:["edit-card-qa","make-cloze","to-exam-question"]},writing:{label:"写作研读",enabled:["focus-block","copy-embed-ref","toggle-block-fold","morph-block-type","copy-block-ref","copy-plain-text","to-glean-library","capture-quote-common","plugin-pangu-spacing","plugin-convert-punctuation"],pinned:["focus-block","capture-quote-common","copy-plain-text"]},org:{label:"结构排版",enabled:["copy-embed-ref","toggle-block-fold","native-move-up","native-move-down","duplicate-block","community-mindmap","plugin-table-format"],pinned:["copy-embed-ref","native-move-up","native-move-down"]},minimal:{label:"极简原生",enabled:["focus-block","copy-block-ref","copy-plain-text"],pinned:["focus-block","copy-plain-text"]}},N=m=>{T.querySelectorAll(".lv-store-preset-btn").forEach(y=>{let v=y.getAttribute("data-preset")===m;y.style.borderColor=v?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",y.style.background=v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 14%, transparent)":"var(--b3-theme-surface)",y.style.color=v?"var(--b3-theme-primary, #6366f1)":"inherit",y.style.fontWeight=v?"600":"normal"})};T.querySelectorAll(".lv-store-preset-btn").forEach(m=>{m.addEventListener("click",()=>{let y=m.getAttribute("data-preset"),b=y?fe[y]:null;b&&(n=new Set(b.enabled),r=[...b.pinned],f=y||"",N(f),Y(),R(),d(`已应用【${b.label}】场景预设`,1800,"info","块助手"))})}),T.querySelector(".lv-store-select-all-btn")?.addEventListener("click",()=>{let m=u.filter(y=>y.installed!==!1&&E(y,a));m.forEach(y=>n.add(y.id)),Y(),R(),d(`已启用当前分类下的【${m.length}】项动作`,1600,"info","块助手")}),T.querySelector(".lv-store-unselect-all-btn")?.addEventListener("click",()=>{let m=u.filter(y=>y.installed!==!1&&E(y,a));m.forEach(y=>{n.delete(y.id);let b=r.indexOf(y.id);b!==-1&&r.splice(b,1)}),Y(),R(),d(`已停用当前分类下的【${m.length}】项动作`,1600,"info","块助手")}),T.querySelector(".lv-store-export-btn")?.addEventListener("click",async()=>{let m={version:1,enabledActionIds:Array.from(n),pinnedActionIds:r,customActions:it(),exportedAt:new be().toISOString()};await _e(JSON.stringify(m,null,2))?d("已复制块助手装配配置至剪贴板",2e3,"info","块助手"):d("复制失败，请检查剪贴板权限",2e3,"error","块助手")}),T.querySelector(".lv-store-import-btn")?.addEventListener("click",async()=>{let m=await Kn("导入块助手装配配置","请粘贴导出的块助手装配配置 (JSON)：");if(m)try{let y=JSON.parse(m.trim());if(y&&typeof y=="object"&&(Array.isArray(y.enabledActionIds)||Array.isArray(y.pinnedActionIds))){let b=Array.isArray(y.enabledActionIds)?y.enabledActionIds:Array.from(n),v=Array.isArray(y.pinnedActionIds)?y.pinnedActionIds:r;if(n=new Set(b),r=[...v].slice(0,5),Array.isArray(y.customActions)&&y.customActions.length>0){let I=it(),ce=new Set(I.map(se=>se.id)),ke=0;for(let se of y.customActions)if(!(!se||!se.id||!se.label)){if(se.actionType==="script"){ke++;continue}(se.actionType==="prefix-suffix"||se.actionType==="attr")&&!ce.has(se.id)&&(I.push(se),Xt(se))}Kt(I),ke>0&&d(`已自动过滤 ${ke} 个高危 JS 脚本动作（Wave 1C 已清退）`,2400,"info","块助手")}Y(),R(),d("已成功导入块助手装配配置",2e3,"info","块助手")}else d("配置格式不符合规范",2e3,"error","块助手")}catch{d("JSON 解析失败，请检查输入",2e3,"error","块助手")}});let X=T.querySelector(".lv-store-custom-toggle-btn"),K=h.querySelector(".lv-custom-type"),Q=h.querySelector(".lv-custom-param-box");X?.addEventListener("click",()=>{let m=h.style.display==="none";h.style.display=m?"flex":"none"}),h.querySelector(".lv-custom-close-btn")?.addEventListener("click",()=>{h.style.display="none"}),K?.addEventListener("change",()=>{let m=K.value;m==="prefix-suffix"?Q.innerHTML=`
                    <input type="text" class="lv-custom-prefix" placeholder="前缀 (如: * [ ] )" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-suffix" placeholder="后缀" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `:m==="attr"&&(Q.innerHTML=`
                    <input type="text" class="lv-custom-attr-key" placeholder="属性名 (如: custom-tag)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-attr-val" placeholder="属性值 (如: 重要)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `)}),h.querySelector(".lv-custom-test-btn")?.addEventListener("click",async()=>{let m=K.value,y=h.querySelector(".lv-custom-prefix")?.value||"",b=h.querySelector(".lv-custom-suffix")?.value||"",v=h.querySelector(".lv-custom-attr-key")?.value||"",I=h.querySelector(".lv-custom-attr-val")?.value||"",ce=De(),ke=ce?.querySelector(".protyle-wysiwyg [data-node-id]:focus-within")||ce?.querySelector(".protyle-wysiwyg--select[data-node-id]")||ce?.querySelector(".protyle-wysiwyg > [data-node-id]")||s.querySelector(".protyle-wysiwyg [data-node-id]:focus-within, .protyle-wysiwyg--select[data-node-id], .protyle-wysiwyg > [data-node-id]");if(!(ke?.getAttribute("data-node-id")||"")){d("未在当前编辑器中找到活动块供试运行",2e3,"info","块助手");return}try{if(m==="prefix-suffix"){let de=oe(ke);d(`[试运行模拟] 结果: "${y}${de.slice(0,24)}${b}" (预演成功)`,2600,"info","块助手")}else if(m==="attr"){if(!v){d("请输入要写入的属性名",2e3,"info","块助手");return}d(`[试运行模拟] 将在块上写入属性 ${v}="${I||"1"}"`,2600,"info","块助手")}}catch(de){d(`试运行报错: ${Jt(de,"试运行未通过")}`,2600,"error","块助手")}}),h.querySelector(".lv-custom-save-btn")?.addEventListener("click",()=>{let m=h.querySelector(".lv-custom-name")?.value?.trim(),y=h.querySelector(".lv-custom-glyph")?.value?.trim()||"⚡",b=h.querySelector(".lv-custom-subtitle")?.value?.trim()||"自定义块动作",v=h.querySelector(".lv-custom-group")?.value||"organization",ce=K.value==="attr"?"attr":"prefix-suffix";if(!m){d("请输入自定义动作名称",2e3,"info","块助手");return}let ke=(h.querySelector(".lv-custom-attr-key")?.value||"").trim(),se=ke?/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(ke)?ke:`custom-${ke.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`:"",de={id:`custom-act-${be.now()}`,label:m,glyph:y,subtitle:b,group:v,actionType:ce,prefix:h.querySelector(".lv-custom-prefix")?.value,suffix:h.querySelector(".lv-custom-suffix")?.value,attrKey:se,attrValue:h.querySelector(".lv-custom-attr-val")?.value,createdAt:be.now()},zt=it();zt.push(de),Kt(zt),Xt(de),n.add(de.id),h.style.display="none",Y(),R(),d(`已成功创建自定义动作【${m}】并加入资产库`,2200,"info","块助手")}),te.querySelector(".lv-store-scan-btn")?.addEventListener("click",()=>{kt(!0),d(`已重新探测运行环境，当前可用动作总数: ${xe.size}`,2e3,"info","块助手"),ue(),R()}),te.querySelector(".lv-store-reset-btn")?.addEventListener("click",()=>{n=new Set(ot),r=[...rt],o=ze,f="all-star",N("all-star");try{typeof ie<"u"&&ie.removeItem("lv_cards_block_action_usage")}catch{}Y(),R(),d("已恢复推荐默认预设，并重置动作使用频次学习",2e3,"info","块助手")}),te.querySelector(".lv-store-save-btn")?.addEventListener("click",()=>{let m={version:1,enabledActionIds:Array.from(n),pinnedActionIds:r,doubleClickActionId:o};Ct(m),t?.onConfigChange?.(m);try{typeof c<"u"&&c.dispatchEvent(new et("lv-block-action-config-changed",{detail:m}))}catch{}G(),d(`块助手资产库配置已保存（已启用 ${n.size} 项，常驻 ${r.length} 项）`,2200,"info","块助手")}),s.body.appendChild($),ne(),O(),ue(),R()},Ln="lv_ba_action_usage_v1",vr=10,_n=()=>{try{let t=ie?.getItem(Ln),e=t?JSON.parse(t):null;return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}catch{return{}}},xr=t=>{try{let e=_n();e[t]=(Number(e[t])||0)+1,ie?.setItem(Ln,JSON.stringify(e))}catch{}},kr=(t,e)=>{if(!s||typeof s.querySelectorAll!="function")return[t];try{let r=e?.closest?.(".protyle")||De()||s,a=Array.from(r.querySelectorAll(".protyle-wysiwyg--select[data-node-id]")).map(l=>l.getAttribute("data-node-id")||"").filter(Boolean);if(a.length>1)return a.includes(t)?a:[t,...a]}catch{}return[t]},wr=(t,e,n)=>{if(!me()||typeof s>"u"||!s.body||e&&Re(e))return;let r=e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:z(t)||e;if(r&&Re(r))return;It(),ft(".lv-bam, .lv-bam-mobile-mask");let o=ae(),a=dt(t,r),l=a.blockId||t,i=kr(l,r),f=i.length>1,u=o.getPinnedActions(!1,a).filter(g=>g.installed!==!1),p=new Set(u.map(g=>g.id)),L=o.getEnabledActions(!1,a).filter(g=>g.installed!==!1&&!p.has(g.id)),E=[...u,...L],C=E.some(g=>g.id==="toggle-block-fold"),$=E.some(g=>g.id==="duplicate-block"),x=E.filter(g=>!(C&&g.id==="toggle-fold-block"||$&&g.id==="native-clone-block"||f&&g.singleOnly)),B=_n(),M=g=>[...g].sort((U,fe)=>(Number(B[fe.id])||0)-(Number(B[U.id])||0)),_=new Set(x.filter(g=>p.has(g.id)&&!g.destructive).map(g=>g.id)),w=x.filter(g=>_.has(g.id)),A=x.filter(g=>g.destructive===!0),H=x.filter(g=>!_.has(g.id)&&!g.destructive),S=M(H.filter(g=>g.sourceType==="native"||g.group==="native"||g.group==="organization"||g.group==="clipboard")),P=M(H.filter(g=>!(g.sourceType==="native"||g.group==="native"||g.group==="organization"||g.group==="clipboard"))),J=typeof c<"u"&&c.innerWidth||1200,O=typeof c<"u"&&c.innerHeight||800,F=!1;try{F=typeof c<"u"&&typeof c.matchMedia=="function"?!!c.matchMedia("(pointer: coarse)")?.matches:!1}catch{}let ne=J<=640||F||Ue(),he=w.length+S.length+P.length+A.length,ee=!ne&&he>vr,T=null,h=s.createElement("div");h.className=ne?"lv-bam lv-bam--mobile-sheet":ee?"lv-bam lv-bam--dense":"lv-bam",h.setAttribute("role","menu"),h.setAttribute("data-block-id",t),h.setAttribute("data-readonly",a.isReadOnly?"true":"false"),h.setAttribute("data-density",ee?"command":"focus"),f&&h.setAttribute("data-batch-count",String(i.length));let q=s.createElement("div");q.className="lv-bam__header";let re=f?`批量操作 (${i.length} 块)`:a.isCard?"块助手 · 已制卡":"块助手";q.innerHTML=`<span>${D(re)}</span>${a.isReadOnly?'<span class="lv-bam__readonly-tag">只读</span>':""}`,h.appendChild(q);let W=null,te=null,R=()=>{if(te!==null&&typeof nt=="function"){try{nt(te)}catch{}te=null}try{W?.()}catch{}W=null;try{h.remove()}catch{}try{T?.remove()}catch{}typeof s<"u"&&(s.removeEventListener("keydown",ve,!0),s.removeEventListener("mousedown",Ee,!0),s.removeEventListener("scroll",G,!0)),typeof c<"u"&&typeof c.removeEventListener=="function"&&(c.removeEventListener("scroll",G,!0),c.removeEventListener("resize",G))},Y=()=>{if(ne){h.style.left="0px",h.style.right="0px",h.style.bottom="0px",h.style.top="auto";return}let g=typeof c<"u"&&c.innerWidth||1200,U=typeof c<"u"&&c.innerHeight||800,fe=Math.max(240,Math.min(ee?500:340,Number(h.offsetWidth)||(ee?460:280))),N=Math.max(180,Math.min(Math.round(U*.68),Number(h.offsetHeight)||320)),X=80,K=80;try{let Q=e&&typeof e.getBoundingClientRect=="function"?e:r;if(Q&&typeof Q.getBoundingClientRect=="function"){let m=Q.getBoundingClientRect(),v=!!(Q?.closest?.("#lv-shared-block-capsule")||Q?.id==="lv-shared-block-capsule")||m.left+fe>g-12?m.right-fe:m.left;K=Math.max(12,Math.min(g-fe-12,v)),m.bottom+6+N<=U-12?X=Math.max(12,m.bottom+6):m.top-N-6>=12?X=m.top-N-6:X=Math.max(12,Math.min(U-N-12,m.bottom+6))}}catch{}h.style.top=`${Math.round(X)}px`,h.style.left=`${Math.round(K)}px`},ue=g=>{if(R(),a.isReadOnly&&!fn(g)){d("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手");return}xr(g.id),Promise.resolve(g.execute(l,a,f?i:void 0)).catch(()=>{})},ve=g=>{if(g.isComposing||g.keyCode===229)return;if(g.key==="Escape"){g.preventDefault(),R();return}if(!g.ctrlKey&&!g.altKey&&!g.metaKey&&/^[1-9]$/.test(g.key)){let N=Number(g.key)-1,X=Array.from(h.querySelectorAll(".lv-bam__quick-btn")),K=X.length>0?X:Array.from(h.querySelectorAll(".lv-bam-item"));if(K[N]){g.preventDefault(),g.stopPropagation(),K[N].click();return}}let U=g.key==="ArrowDown"||g.key==="ArrowUp",fe=ee&&(g.key==="ArrowRight"||g.key==="ArrowLeft");if(U||fe){g.preventDefault();let N=Array.from(h.querySelectorAll(".lv-bam-item"));if(N.length===0)return;let X=s.activeElement,K=N.indexOf(X),Q=0;g.key==="ArrowRight"?Q=Math.min(N.length-1,K<0?0:K+1):g.key==="ArrowLeft"?Q=Math.max(0,K<=0?0:K-1):g.key==="ArrowDown"?Q=K<0?0:(K+1)%N.length:Q=K<=0?N.length-1:(K-1+N.length)%N.length,N[Q]?.focus?.({preventScroll:!0});return}if(g.key==="Enter"){let N=s.activeElement;N&&Pe(h,N)&&N.classList?.contains?.("lv-bam-item")&&(g.preventDefault(),N.click())}},Ee=g=>{g.target&&!Pe(h,g.target)&&(g.target?.closest?.('#lv-shared-block-capsule [data-role="capsule-trigger"]')&&n?.onClosedByTrigger?.(),R())},G=g=>{if(g&&g.type==="scroll"&&g.target&&Pe(h,g.target))return;if(g?.type==="resize"&&ne){Y();return}let U=e&&typeof e.getBoundingClientRect=="function"?e:r;if(!(g?.type!=="resize"&&U&&U.isConnected!==!1&&typeof U.getBoundingClientRect=="function"&&typeof Ve=="function")){R();return}te===null&&(te=Ve(()=>{if(te=null,!!h.isConnected){try{let N=U.getBoundingClientRect(),X=typeof c<"u"&&c.innerHeight||800;if(!N||N.width<=0||N.height<=0||N.bottom<0||N.top>X){R();return}}catch{R();return}Y()}}))};if(W=je.push({id:"lv-builtin-bam-menu",type:"menu",dismiss:()=>(R(),!0)}),ne){T=s.createElement("div"),T.className="lv-bam-mobile-mask",T.setAttribute("aria-hidden","true");let g=U=>{U.preventDefault(),U.stopPropagation(),R()};T.addEventListener("mousedown",g),T.addEventListener("touchend",g),T.addEventListener("click",g)}let Fe=(g,U,fe,N=!1)=>{let X=s.createElement("div");X.className=N?"lv-bam-group-header lv-bam-group-header--danger":"lv-bam-group-header",X.setAttribute("data-group",U),X.textContent=ee?`${g} (${fe})`:g,h.appendChild(X)},Se=(g,U,fe=!1)=>{let N=ee&&!fe,X=N?s.createElement("div"):h;N&&(X.className="lv-bam__grid");for(let K of g){let Q=s.createElement("button");Q.type="button",Q.className=K.destructive?"lv-bam-item lv-bam-item--danger":"lv-bam-item",Q.setAttribute("role","menuitem"),Q.setAttribute("data-action-id",K.id),K.destructive&&Q.setAttribute("data-danger","true"),U&&Q.setAttribute("data-pinned","true");let m=typeof K.getDynamicLabel=="function"?K.getDynamicLabel(a):K.label;N&&K.subtitle&&(Q.title=K.subtitle);let y=U?'<span class="lv-bam-badge lv-bam-badge--pinned">⭐ 优先</span>':K.badgeText?`<span class="lv-bam-badge" style="font-size:10px;color:var(--b3-theme-on-surface-light,#6c6c6c);flex-shrink:0;">${D(K.badgeText)}</span>`:"",b=!N&&K.subtitle?`<span class="lv-bam__item-sub">${D(K.subtitle)}</span>`:"";Q.innerHTML=`<span>${D(K.glyph||"⚡")}</span><span class="lv-bam__item-main"><span class="lv-bam__item-title">${D(m)}</span>${b}</span>${y}`,Q.addEventListener("click",v=>{v.stopPropagation(),ue(K)}),X.appendChild(Q)}N&&h.appendChild(X)};if(w.length>0){let g=s.createElement("div");g.className="lv-bam__quick-bar",w.slice(0,9).forEach((U,fe)=>{let N=s.createElement("button");N.type="button",N.className="lv-bam__quick-btn",N.setAttribute("data-action-id",U.id);let X=typeof U.getDynamicLabel=="function"?U.getDynamicLabel(a):U.label;N.innerHTML=`${ne?"":`<span class="lv-bam__kbd-num">${fe+1}</span>`}<span>${D(U.glyph||"⚡")}</span><span>${D(X)}</span>`,N.addEventListener("click",K=>{K.stopPropagation(),ue(U)}),g.appendChild(N)}),h.appendChild(g),Fe("⭐ 优先常驻","pinned",w.length),Se(w,!0)}if(S.length>0){if(w.length>0){let g=s.createElement("div");g.className="lv-bam-divider",g.setAttribute("role","separator"),h.appendChild(g)}Fe("原生块操作","native",S.length),Se(S,!1)}if(P.length>0){if(w.length>0||S.length>0){let g=s.createElement("div");g.className="lv-bam-divider",g.setAttribute("role","separator"),h.appendChild(g)}Fe("生态增强","ecosystem",P.length),Se(P,!1)}if(A.length>0){let g=s.createElement("div");g.className="lv-bam-divider lv-bam-divider--danger",g.setAttribute("role","separator"),h.appendChild(g),Fe("⚠️ 危险操作","danger",A.length,!0),Se(A,!1,!0)}let pe=s.createElement("button");if(pe.type="button",pe.className="lv-bam-store-btn",pe.style.cssText="margin-top:4px;padding:6px 8px;border:none;border-top:1px solid var(--b3-border-color,rgba(128,128,128,0.16));background:transparent;color:var(--b3-theme-on-surface-light,#6c6c6c);cursor:pointer;text-align:left;font-size:11px;width:100%;box-sizing:border-box;display:flex;align-items:center;gap:6px;flex-shrink:0;",pe.textContent="📦 资产库 · 定制动作与双击快捷操作…",pe.addEventListener("click",g=>{g.stopPropagation(),R(),o.openStoreDialog()}),h.appendChild(pe),!ne){let g=s.createElement("div");g.className="lv-bam__footer",g.innerHTML=`<span>↑↓${ee?"←→":""} 选择 · 1~9 直达 · Enter 确认 · Esc 关闭</span>`,h.appendChild(g)}typeof s<"u"&&typeof s.addEventListener=="function"&&(s.addEventListener("keydown",ve,!0),s.addEventListener("mousedown",Ee,!0),s.addEventListener("scroll",G,!0)),typeof c<"u"&&typeof c.addEventListener=="function"&&(c.addEventListener("scroll",G,!0),c.addEventListener("resize",G)),T&&s.body.appendChild(T),s.body.appendChild(h),Y()},Sn=async(t,e)=>{let n=qe(We().doubleClickActionId);if(!me())return{ok:!1,status:"master_switch_disabled",actionId:n};if(!n||n===Te)return{ok:!1,status:"double_click_disabled",actionId:Te};let r=e&&typeof e.blockId=="string"?e:dt(t,e||void 0);kt();let o=xe.get(n);return!o||o.installed===!1?{ok:!1,status:"action_unavailable_or_uninstalled",actionId:n}:o.destructive||o.id==="delete-block"||o.id==="cut-block"?{ok:!1,status:"destructive_blocked",actionId:n}:r.isReadOnly&&!fn(o)?(d("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手"),{ok:!1,status:"readonly_blocked",actionId:n}):k.isActionAllowedForSnapshot(o,r)?(await o.execute(r.blockId||t,r),{ok:!0,status:"executed",actionId:n}):(d(`当前块不支持「${o.label}」`,1800,"info","块助手"),{ok:!1,status:"context_filtered_unavailable",actionId:n})},wt="/data/storage/petal/lv-kit-prefs.json",en=()=>(typeof k.getBaSharedState=="function"?k.getBaSharedState():null)||{},Er=async()=>{try{let t=null;if(typeof Et=="function")try{let e=await Et("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:wt})});if(e&&(e.status===200||e.status===void 0&&e.ok!==!1)){let n=null;if(typeof e.text=="function"){let r=await e.text();if(r)try{n=JSON.parse(r)}catch{}}else if(typeof e.json=="function")try{n=await e.json()}catch{}if(n&&typeof n=="object"&&!Array.isArray(n))if(typeof n.code=="number")if(n.code===0&&n.data){let r=typeof n.data=="string"?JSON.parse(n.data):n.data;r&&typeof r=="object"&&(t=r)}else n.version===1&&(t=n);else t=n}}catch{}if(!t&&typeof V=="function")try{let e=await V("/api/file/getFile",{path:wt});if(e&&e.code===0&&e.data){let n=typeof e.data=="string"?JSON.parse(e.data):e.data;n&&typeof n=="object"&&!Array.isArray(n)&&(t=n)}}catch{}return!t||typeof t!="object"||Array.isArray(t)||t.version!==1&&typeof t.blockAssistantEnabled!="boolean"&&!t.ecosystemToggles?null:t}catch{return null}},Ar=async t=>{try{let e=JSON.stringify(t,null,2);if(typeof FormData<"u"&&typeof Blob<"u"&&typeof Et=="function"){let n=new FormData;n.append("path",wt),n.append("isDir","false"),n.append("modTime",String(Math.floor(be.now()/1e3))),n.append("file",new Blob([e],{type:"application/json"}),"lv-kit-prefs.json");let r=await Et("/api/file/putFile",{method:"POST",body:n});if(r&&r.ok!==!1){if(typeof r.json=="function")try{let o=await r.json();if(o&&typeof o.code=="number"&&o.code!==0)return!1}catch{}return!0}}if(typeof V=="function")return(await V("/api/file/putFile",{path:wt,file:e,isDir:!1}))?.code===0}catch{}return!1},Bn=async()=>{let t=en();if(t.prefsWriteInFlight){t.prefsWriteNeedsResync=!0;return}t.prefsWriteInFlight=!0;try{do{t.prefsWriteNeedsResync=!1;let e=me(),n={..._t(),blockAssistant:e};await Ar({version:1,blockAssistantEnabled:e,ecosystemToggles:n,updatedAt:be.now()})}while(t.prefsWriteNeedsResync)}catch{}finally{t.prefsWriteInFlight=!1}},Tr=t=>{if(typeof c>"u")return;let e=en();e.prefsWriteTimer!==null&&e.prefsWriteTimer!==void 0||(e.prefsWriteTimer=Ie(()=>{e.prefsWriteTimer=null,Bn()},0))},Mn=async()=>{if(typeof c>"u")return;let t=en();if(t.prefsSynced)return;if(t.prefsSyncPromise)return await t.prefsSyncPromise;let e=(async()=>{let n=Number(t.writeEpoch||0),r=Number(t.baWriteEpoch||0);if(n>0&&r>0){t.prefsSynced=!0;return}let o=await Er();t.prefsSynced=!0;let a=Number(t.writeEpoch||0),l=Number(t.baWriteEpoch||0),i=ie||k.getSafeLocalStorage?.()||null;if(!o){if(a===0&&l===0&&i){let E=i.getItem("lv_block_assistant_enabled_v1");(E==="true"||!t.noExplicitLs&&E!==null||i.getItem("lv_ecosystem_toggles_v1")!==null||cn(i))&&await Bn()}return}let f=a===n&&a===0,u=l===r&&l===0,p=typeof o.blockAssistantEnabled=="boolean"?o.blockAssistantEnabled:typeof o.ecosystemToggles?.blockAssistant=="boolean"?o.ecosystemToggles.blockAssistant:null,L=!1;if(f&&o.ecosystemToggles&&typeof o.ecosystemToggles=="object"&&!Array.isArray(o.ecosystemToggles)&&!!!i?.getItem("lv_ecosystem_toggles_v1")){let C=_t(),$={...C,...o.ecosystemToggles,aiSharedKeyAllowedPlugins:{...C.aiSharedKeyAllowedPlugins||{},...o.ecosystemToggles.aiSharedKeyAllowedPlugins&&typeof o.ecosystemToggles.aiSharedKeyAllowedPlugins=="object"?o.ecosystemToggles.aiSharedKeyAllowedPlugins:{}}};u&&typeof p=="boolean"&&($.blockAssistant=p);try{i?.setItem("lv_ecosystem_toggles_v1",JSON.stringify($))}catch{}st("lv_ecosystem_toggles_v1");try{k.applyEcosystemToggleSideEffects?.($)}catch{}try{c.dispatchEvent?.(new et("lv-ecosystem-toggles-changed",{detail:$}))}catch{}L=!0}if(u&&p===!1){try{i?.setItem("lv_block_assistant_enabled_v1","false")}catch{}t.cachedEnabled=!1,t.noExplicitLs=!1;try{let E=i?.getItem("lv_ecosystem_toggles_v1");if(E){let C=JSON.parse(E);C&&typeof C=="object"&&C.blockAssistant!==!1&&(C.blockAssistant=!1,i?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(C)))}}catch{}st("lv_ecosystem_toggles_v1"),t.cachedEnabled=!1;try{ae().dispose()}catch{}Ht();try{c.dispatchEvent?.(new et("lv-block-assistant-toggle",{detail:{enabled:!1}}))}catch{}}else if(u&&p===!0){try{i?.setItem("lv_block_assistant_enabled_v1","true")}catch{}t.cachedEnabled=!0,t.noExplicitLs=!1;try{let E=i?.getItem("lv_ecosystem_toggles_v1");if(E){let C=JSON.parse(E);C&&typeof C=="object"&&C.blockAssistant!==!0&&(C.blockAssistant=!0,i?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(C)))}}catch{}st("lv_ecosystem_toggles_v1"),t.cachedEnabled=!0,vn();try{c.dispatchEvent?.(new et("lv-block-assistant-toggle",{detail:{enabled:!0}}))}catch{}}else L&&st("lv_ecosystem_toggles_v1")})();t.prefsSyncPromise=e;try{await e}finally{t.prefsSyncPromise===e&&(t.prefsSyncPromise=null)}};if(typeof c<"u")try{Mn()}catch{}return{version:Nn,LV_KIT_PREFS_FILE_PATH:wt,syncPrefsFromDisk:Mn,savePrefsToDisk:Tr,BLOCK_MORPH_TARGETS:Xe,extractCoreMarkdown:Vt,detectCurrentBlockType:jt,isBlockOrProtyleReadOnly:Z,isFlashcardBlockElement:gn,buildBlockSnapshot:dt,safeTransformBlockMarkdown:Ft,getPureBlockMarkdown:ut,morphBlockTypeTo:Qt,openBlockTypeMorphPicker:xn,initCuratedActions:En,scanPlugins:kt,openStoreDialog:hr,openUniqueBamMenu:wr,executeDoubleClickActionInternal:Sn,readStoreConfigFromStorage:We,writeStoreConfigToStorage:Ct,resetStoreConfigToDefault:jn,hasLegacyBlockAssistantCustomization:cn,normalizeBlockActionId:Rt,normalizeDoubleClickActionId:qe,invalidateStoreConfigCache:()=>{Oe=null},syncSharedCapsuleState:vn,teardownSharedCapsuleController:Ht,unmountSharedCapsule:ye,cancelPendingCapsuleSchedule:Le,refreshCapsuleInternal:or,getSharedCapsuleStatus:ar,handleAltBKeyDown:ir,registerBaNativeSlotsHost:tr,unregisterBaNativeSlotsHost:nr,notifyMenuClosedByTrigger:()=>{xt(),Qe=be.now()},getScanCacheStatus:()=>({lastScanTime:Pt,scanCount:Cn,fingerprint:Zt,ttlMs:An})}}var On={protocol:210,init:zn};try{if(typeof window<"u"){let k=window;k.__LV_KIT_CHUNKS__||(k.__LV_KIT_CHUNKS__={}),k.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=On}}catch{}var jr=On;return Fr(Ur);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
