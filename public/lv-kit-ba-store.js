/* lv-kit-ba-store v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var nn=Object.defineProperty;var Ir=Object.getOwnPropertyDescriptor;var Pr=Object.getOwnPropertyNames;var zr=Object.prototype.hasOwnProperty;var Or=(k,c)=>{for(var s in c)nn(k,s,{get:c[s],enumerable:!0})},Nr=(k,c,s,ae)=>{if(c&&typeof c=="object"||typeof c=="function")for(let Se of Pr(c))!zr.call(k,Se)&&Se!==s&&nn(k,Se,{get:()=>c[Se],enumerable:!(ae=Ir(c,Se))||ae.enumerable});return k};var qr=k=>Nr(nn({},"__esModule",{value:!0}),k);var Fr={};Or(Fr,{createBaStoreChunk:()=>Bn,default:()=>Kr});var Rr=`:is(#lv-block-action-store-mask,#lv-block-ai-result-card,.lv-bam){--lv-ba-warn-text:#b45309;--lv-ba-ok-text:#047857;--lv-ba-info-text:#0284c7}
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
`;function Bn(k){let c=k.window,s=k.document,ae=k.localStorage,Se=k.navigator||(typeof globalThis<"u"?globalThis.navigator:void 0),ye=k.Date||globalThis.Date,kt=k.fetch,Ze=k.CustomEvent,$e=k.setTimeout,wt=k.clearTimeout,Re=k.requestAnimationFrame,et=k.cancelAnimationFrame,$n=k.PROTOCOL_VERSION??210,He=k.safeNodeContains||((t,e)=>{if(!t||!e||typeof t!="object"||typeof e!="object")return!1;let r=t;if(typeof r.contains!="function")return!1;try{if(typeof Node=="function"){let n=t instanceof Node,o=e instanceof Node;if(n&&!o||!o&&typeof e.nodeType!="number")return!1}else if(typeof e.nodeType!="number")return!1;return!!r.contains(e)}catch{return!1}}),j=k.escapeHtml,Ke=k.lvSurfaceStack,Hn=k.getSharedLaunchpadRegistry,Fe=k.isMobileFrontend,d=k.showMessage,F=k.lvKernelPost,In=k.mountLvAiThinkingCard,Ve=k.queryActiveProtyle,rn=k.lvConfirm,Pn=k.lvPrompt,zn=k.openQuickWorkspaceConfig,fe=k.readBlockAssistantEnabled,On=k.setBlockAssistantEnabledInternal,zt="lv_block_assistant_custom_actions_v1",Et="lv_block_assistant_store_v1",Ot="lv_block_action_store_v1",Ie=k.DEFAULT_DOUBLE_CLICK_ACTION_ID||"morph-block-type",Ee=k.DOUBLE_CLICK_ACTION_DISABLED||"none",tt=["morph-block-type","focus-block","copy-block-ref","toggle-block-fold","duplicate-block"],nt=["morph-block-type","focus-block","copy-embed-ref","toggle-block-fold","duplicate-block","native-move-up","native-move-down","insert-block-above","insert-block-below","cut-block","delete-block","copy-block-content","copy-block-ref","copy-plain-text","copy-block-id","edit-card-qa","make-cloze","make-occlusion","make-superblock-card","add-to-deck","to-exam-question","exam-ai-generate","to-glean-library","ghostreader-explain","capture-quote-common","contacts-interaction","bind-checkin-item","add-memo","copy-code-for-snippet","community-mindmap","plugin-pangu-spacing","plugin-convert-punctuation","plugin-database-attr","plugin-wordcount","plugin-table-format","plugin-toc-locate","plugin-mermaid-zoom"],on=new Set(["plugin-code-run","plugin-calendar-event","plugin-kanban-card","plugin-card-toolbox-qa","plugin-dailynote-append","plugin-image-tools","custom-actions-script"]),Nt=t=>{let e=String(t??"").trim();return e==="speedswitch-workbench"?"copy-code-for-snippet":e==="add-checkin-item"?"bind-checkin-item":e},Oe=t=>{let e=String(t??"").trim();if(!e)return Ie;if(e===Ee||e==="off"||e==="disabled")return Ee;let r=Nt(e);return!r||on.has(r)||r==="delete-block"||r==="cut-block"?Ie:r},At=t=>{let e=[];for(let r of t){let n=Nt(r);!n||on.has(n)||e.includes(n)||e.push(n)}return e},Pe=null,rt=t=>({...t,enabledActionIds:[...t.enabledActionIds],pinnedActionIds:[...t.pinnedActionIds]}),je=()=>{if(Pe!==null)return rt(Pe);let t=()=>({version:1,enabledActionIds:[...nt],pinnedActionIds:[...tt],doubleClickActionId:Ie});try{if(typeof ae>"u")return t();let r=ae.getItem(Et)||ae.getItem(Ot);if(!r){let o=t();return Pe=rt(o),o}let n=JSON.parse(r);if(n&&Array.isArray(n.enabledActionIds)&&Array.isArray(n.pinnedActionIds)){let o={...n,enabledActionIds:At(n.enabledActionIds),pinnedActionIds:At(n.pinnedActionIds),doubleClickActionId:Oe(n.doubleClickActionId)};return Pe=rt(o),o}}catch{}let e=t();return typeof ae<"u"&&(Pe=rt(e)),e},Tt=t=>{try{let e=je(),r={...t,version:typeof t.version=="number"?t.version:1,enabledActionIds:At(Array.isArray(t.enabledActionIds)?t.enabledActionIds:e.enabledActionIds),pinnedActionIds:At(Array.isArray(t.pinnedActionIds)?t.pinnedActionIds:e.pinnedActionIds),doubleClickActionId:t.doubleClickActionId!==void 0?Oe(t.doubleClickActionId):e.doubleClickActionId||Ie,updatedAt:ye.now()};Pe=rt(r),typeof ae<"u"&&(ae.setItem(Et,JSON.stringify(r)),typeof c<"u"&&c.dispatchEvent(new Ze("lv-block-action-store-updated",{detail:r})))}catch{}},Nn=()=>{let t={version:1,enabledActionIds:[...nt],pinnedActionIds:[...tt],doubleClickActionId:Ie};return Tt(t),t},qn=t=>{try{let e=JSON.parse(t.getItem(zt)||"null");if(Array.isArray(e)&&e.length>0)return!0}catch{}for(let e of[Et,Ot])try{let r=JSON.parse(t.getItem(e)||"null");if(!r||typeof r!="object")continue;if(typeof r.updatedAt=="number"&&r.updatedAt>0||Array.isArray(r.pinnedActionIds)&&JSON.stringify(r.pinnedActionIds)!==JSON.stringify(tt)||Array.isArray(r.enabledActionIds)&&JSON.stringify(r.enabledActionIds)!==JSON.stringify(nt)||typeof r.doubleClickActionId=="string"&&r.doubleClickActionId&&r.doubleClickActionId!==Ie)return!0}catch{}try{let e=JSON.parse(t.getItem("lv_cards_block_action_usage")||"null");if(e&&typeof e=="object"&&!Array.isArray(e)&&Object.keys(e).length>0)return!0}catch{}return!1},ot=()=>{try{if(typeof ae>"u")return[];let t=ae.getItem(zt);if(!t)return[];let e=JSON.parse(t);return Array.isArray(e)?e.filter(r=>r&&(r.actionType==="prefix-suffix"||r.actionType==="attr")):[]}catch{return[]}},qt=t=>{try{typeof ae<"u"&&ae.setItem(zt,JSON.stringify(t))}catch{}},at=t=>{(!t||t===Et||t===Ot)&&(Pe=null),k.invalidateBlockAssistantConfigCache?.(t)},he=k.sharedBlockActions,Ct=k.blockAssistantOwners,Rn=k.ensureNoticeKitAiHubMounted,re=k.getCleanBlockText,Ne=k.isInsidePluginReviewOrPreviewSubtree,ze=k.isExcludedBlockAssistElement,Kn=k.isInsideEditorZeroTouchSubtree||(()=>!1),an=k.cleanupLegacyBlockAssistantDomResidues||(()=>{}),it=k.promoteListItemPrimaryAnchor||(t=>t||null),Lt=k.getLvEcosystemToggles||(()=>({})),sn=k.isIsolatedSettingsOrChildWindow||(()=>!1),st=k.blockAssistantOpenFns||new Map,Fn=k.blockAssistantBadgeProviders||new Map,ln=k.getBlockAssistantLeader||(()=>null),cn=k.isReadOnlySafeBlockAction,P=k.queryBlockElementById,Z=(t,e)=>{try{let r=typeof c<"u"?c:null;if(r?.siyuan?.isReadOnly===!0||r?.isReadOnly===!0||r?.siyuan?.config?.readonly===!0||r?.siyuan?.isPublish===!0)return!0;let n=e||(t?P(t):null),o=n?.closest?.(".protyle")||Ve();if(o&&(o.disabled===!0||o?.model?.editor?.protyle?.disabled===!0||o.getAttribute?.("data-readonly")==="true"||o.classList?.contains?.("protyle--readonly"))||n?.closest?.(".protyle-preview"))return!0;let a=C=>{if(!C)return!1;for(let A of["custom-sy-readonly","custom-siyuan-readonly"]){let z=C.getAttribute?.(A);if(z==="true"||z==="1")return!0}return!1},i=n?.closest?.(".protyle-wysiwyg")||o?.querySelector?.(".protyle-wysiwyg"),l=o?.querySelector?.(".protyle-title");for(let C of[n,i,o,l])if(a(C))return!0;if(Fe())return r?.siyuan?.mobile?.editor?.protyle?.disabled===!0;let f=typeof s<"u"?s.activeElement:null,u=!!(n?.getAttribute?.("contenteditable")==="true"||n?.isContentEditable===!0||n?.querySelector?.('[contenteditable="true"]')),p=!!(f&&He(i,f)&&(f.getAttribute?.("contenteditable")==="true"||f.isContentEditable===!0));if(i?.getAttribute?.("contenteditable")==="false"&&!u&&!p||n?.getAttribute?.("contenteditable")==="false"&&!u&&!p)return!0}catch{}return!1},Vn=["custom-riff-decks","custom-riff-title","custom-lv-question","custom-lv-answer","custom-card-answer","custom-riff-answer"],dn=t=>{if(!t||typeof t.hasAttribute!="function")return!1;if(t.getAttribute?.("data-flashcard-source")==="true")return!0;for(let e of Vn)if(t.hasAttribute(e)){let r=t.getAttribute?.(e);if(r!=null&&String(r).trim()!=="")return!0}return!1},lt=(t,e)=>{let r=it(e||P(t)),n=r?.getAttribute?.("data-node-id")||t,o=r?.getAttribute?.("data-type")||"",a=r?.getAttribute?.("data-subtype")||"",i=o==="NodeHeading"?"heading":o==="NodeCodeBlock"?"code":o==="NodeMathBlock"?"math":o==="NodeTable"?"table":o==="NodeAttributeView"?"av":o==="NodeList"||o==="NodeListItem"?a==="t"?"task":a==="o"?"ordered-list":"list":o==="NodeBlockquote"?"quote":o==="NodeSuperBlock"?"superblock":o==="NodeDocument"?"document":"paragraph",l=re(r),f=!!r?.querySelector?.("img"),u=!!r?.querySelector?.("svg"),p=!!(/^(mermaid|echarts|graphviz|plantuml)$/i.test(a)||r?.querySelector?.('[data-subtype="mermaid"], .language-mermaid')),C=dn(r),A=!!(r?.getAttribute?.("fold")==="1"||r?.getAttribute?.("data-fold")==="1"||r?.classList?.contains?.("protyle-wysiwyg--fold")),I=(r?.closest?.(".protyle")||Ve())?.querySelector?.(".protyle-wysiwyg")?.getAttribute?.("data-doc-id")||void 0;return{blockId:n,docId:I,blockKind:i,rawType:o,subtype:a,cleanText:l,hasText:l.length>0,hasImage:f,hasSvg:u,hasMermaid:p,isDocument:o==="NodeDocument",isCard:C,isAv:i==="av",isFolded:A,isReadOnly:Z(n,r)}},ct=(t,e)=>or(t,e),Rt=(t,e)=>ar(t,e),Kt=t=>ir(t),Ft=(t,e)=>sr(t,e),oe=k.getBlockAssistantHub,dt=k.removeDetachedBodyPortalById,ut=k.removeDetachedBodyPortalsBySelector,pt=()=>st.has("siyuan-lv-cards")||!!(typeof s<"u"&&s.getElementById?.("lv-cards-floating-pill")),_t="lv-shared-block-capsule",un=120,jn=260,Un=280,Dn=650,Wn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><path d="M17.5 14v7M14 17.5h7" fill="none"/></svg>',ft=()=>{if(Fe()||(typeof c<"u"&&c.innerWidth||1200)<=768)return!0;try{return typeof c<"u"&&typeof c.matchMedia=="function"&&!!c.matchMedia("(pointer: coarse)")?.matches}catch{return!1}},se=null,bt=null,Ue="",Be=null,U=null,gt=!1,mt=null,yt=null,De=null,ke=null,Ae=!1,Vt=0,St=NaN,pn=NaN,Bt=0,Mt=null,We=0,ht=()=>{mt!==null&&(wt(mt),mt=null)},Te=()=>{if(yt!==null&&(wt(yt),yt=null),De!==null){try{typeof et=="function"?et(De):wt(De)}catch{}De=null}Ae=!1,ke=null},be=(t=!1)=>{if(ht(),se){try{Kn(se)||se.remove()}catch{}t&&(se=null,bt=null,Ue="")}t&&typeof s<"u"&&dt(_t),Be=null,U=null},$t=()=>{if(Te(),be(!0),St=NaN,pn=NaN,Bt=0,Mt){try{Mt()}catch{}Mt=null}gt=!1},Gn=t=>{if(!t||t.isConnected===!1||typeof t.closest=="function"&&t.closest(".fn__none"))return!1;if(typeof s<"u"&&s.body){let e=t,r=0;for(;e&&r<64;){if(e.isConnected===!1||e.classList?.contains?.("fn__none"))return!1;if(e===s.body)return!0;e=e.parentElement,r++}if(e!==s.body)return!1}return!0},Ge=t=>{if(!t)return null;let e=typeof t.width=="number"?t.width:typeof t.right=="number"&&typeof t.left=="number"?t.right-t.left:0,r=typeof t.height=="number"?t.height:typeof t.bottom=="number"&&typeof t.top=="number"?t.bottom-t.top:0,n=typeof t.top=="number"?t.top:0,o=typeof t.bottom=="number"?t.bottom:n+r,a=typeof t.left=="number"?t.left:0,i=typeof t.right=="number"?t.right:a+e;return{width:e,height:r,top:n,bottom:o,left:a,right:i}},fn=t=>{let e=Ge(t);if(!e)return!1;let r=typeof c<"u"&&c.innerHeight||900;return e.width>0&&e.height>0&&e.bottom>24&&e.top<r-24},Me=(t,e)=>{if(!t||typeof t.getAttribute!="function"||!Gn(t)||!t.getAttribute("data-node-id")||t.getAttribute("data-type")==="NodeDocument"||t.id===_t||t.classList?.contains?.("lv-shared-ba-capsule")||ze(t)||Ne(t)||t.classList?.contains?.("protyle-title")||t.querySelector?.(":scope > .protyle-title__input"))return!1;if(e?.checkRect&&typeof t.getBoundingClientRect=="function")try{if(!fn(t.getBoundingClientRect()))return!1}catch{return!1}return!0},bn=()=>Oe(je().doubleClickActionId),Jn=()=>{if(se)return se;typeof s<"u"&&dt(_t);let t=s.createElement("div");t.id=_t,t.className="lv-shared-ba-capsule",t.setAttribute("data-lv-shared-capsule","true");let e=s.createElement("button");e.type="button",e.className="lv-shared-ba-capsule__trigger",e.setAttribute("data-role","capsule-trigger"),e.setAttribute("aria-label","小驴块助手"),e.innerHTML=Wn;let r=()=>{if(!fe()||pt())return;let n=Be,o=U;if(!n||!o||!Me(o,{checkRect:!0})){be(!1);return}oe().openMenu(n,bt||o)};return e.addEventListener("mousedown",n=>{n.preventDefault(),n.stopPropagation()}),e.addEventListener("click",n=>{if(n.stopPropagation(),ht(),typeof s<"u"&&s.querySelector?.(".lv-bam")){ut(".lv-bam, .lv-bam-mobile-mask"),We=0;return}if(We>0&&ye.now()-We<400){We=0;return}if(bn()===Ee){r();return}n.detail&&n.detail>=2||(mt=$e(()=>{mt=null,r()},180))}),e.addEventListener("dblclick",n=>{n.preventDefault(),n.stopPropagation(),ht(),We=0,ut(".lv-bam");let o=Be,a=U;if(!o||!a||!Me(a,{checkRect:!0})){be(!1);return}let i=lt(o,a);Tn(o,i)}),t.appendChild(e),se=t,bt=e,Ue="",t},jt=t=>{let e=ln();if(typeof s>"u"||!s.body||!fe()||Lt().blockAssistantAltBOnly===!0||sn()||pt()||ft()||Ct.size===0&&!e||!Me(t)){be(!1);return}let r=t.getAttribute("data-node-id")||"";if(!r){be(!1);return}let n=Z(r,t)?"true":"false";if(Be===r&&U===t&&se?.isConnected&&se.parentElement===s.body&&se.getAttribute?.("data-readonly")===n)return;let o=null;try{if(typeof t.getBoundingClientRect=="function"&&(o=Ge(t.getBoundingClientRect()),!fn(o))){be(!1);return}}catch{be(!1);return}let a=typeof c<"u"&&c.innerWidth||1200,i=typeof c<"u"&&c.innerHeight||900;if(o){let w=t.closest?.(".protyle-content")||t.closest?.(".protyle")||t.closest?.(".protyle-wysiwyg"),_=a;if(w&&typeof w.getBoundingClientRect=="function")try{let M=Ge(w.getBoundingClientRect());M&&M.width>o.width+16&&(_=Math.min(a,M.right))}catch{}if(_-(o.right+8)<56){be(!1);return}}Ht(),ht();let l=lt(r,t),f=null;for(let w of Fn.values())try{let _=w(r,t);if(_&&(_.isCard||_.dotColor||_.tooltipHint)){f=_,_.isCard&&(l.isCard=!0);break}}catch{}let u=bn(),p=u!==Ee?he.get(u):null,C=p&&p.installed!==!1?`双击：${p.label}`:"双击已关闭",A=Jn();Be=r,U=t,A.setAttribute("data-block-id",r),A.setAttribute("data-readonly",l.isReadOnly?"true":"false"),A.setAttribute("data-is-card",l.isCard?"true":"false");let z=`${l.isReadOnly?"1":"0"}|${l.isCard?"1":"0"}|${f?.tooltipHint||""}|${C}`;Ue!==z&&(Ue=z,bt&&bt.setAttribute("title",`${l.isReadOnly?"只读":""}块助手 · ${f?.tooltipHint||(l.isCard?"已制卡":"点击展开菜单")} · ${C}`)),(!A.isConnected||A.parentElement!==s.body)&&s.body.appendChild(A);let I=w=>{let _=Math.max(26,Number(A.offsetWidth)||26),M=Math.max(26,Number(A.offsetHeight)||26),L=Math.max(8,a-_-8),h=Math.max(8,i-M-8),E=($,G,D)=>Math.max(G,Math.min(D,$)),O=E(w?w.right+8:240,8,L),T=E(w?w.top:72,8,h);A.style.transform=`translate3d(${Math.round(O)}px, ${Math.round(T)}px, 0)`};if(I(o),!A.__lvHoverPosBound){A.__lvHoverPosBound=!0;let w=()=>{if(!(!U||typeof U.getBoundingClientRect!="function"))try{I(Ge(U.getBoundingClientRect()))}catch{}};A.addEventListener("mouseenter",w),A.addEventListener("focusin",w)}},Ut=t=>{if(typeof c>"u"||!t)return;let e=c;if(e.__LV_BA_NATIVE_ACTIVE__?.host===t)return;try{t.addIcons?.('<symbol id="iconLvBa" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M17.5 14v7M14 17.5h7" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>')}catch{}let r=l=>{if(!fe())return;let f=l?.protyle||l,u=null,p=z=>{let I=z&&(z.nodeType===1?z:z.parentElement),w=it(I?.closest?.(".protyle-wysiwyg [data-node-id]"));w&&!ze(w)&&w.getAttribute("data-type")!=="NodeDocument"&&(u=w)};if(p(f?.toolbar?.range?.startContainer),!u&&typeof s<"u")try{p(s.getSelection?.()?.anchorNode)}catch{}let C=f?.wysiwyg?.element||Ve()?.querySelector?.(".protyle-wysiwyg");!u&&C?.querySelector&&(u=C.querySelector(".protyle-wysiwyg--select[data-node-id], [data-node-id]:focus-within")||C.querySelector('[data-node-id]:not([data-type="NodeDocument"])')),u=it(u);let A=u?.getAttribute?.("data-node-id")||"";if(!A||!u){d("请先轻触或选中正文块",1800,"info","块助手");return}oe().openMenu(A,u)},n=typeof t.updateProtyleToolbar=="function"?t.updateProtyleToolbar:null;t.updateProtyleToolbar=function(l){let f=n?n.call(this,l):l,u=Array.isArray(f)?f:Array.isArray(l)?l:[];return fe()&&Fe()&&!st.has("siyuan-lv-cards")&&!u.some(p=>p?.name==="lv-block-assistant")?[...u,{name:"lv-block-assistant",icon:"iconLvBa",tip:"小驴块助手",tipPosition:"n",click:p=>r(p)}]:u};let o=l=>{let f=l?.detail;if(!fe()||st.has("siyuan-lv-cards")||!f?.blockElements?.length)return;let u=f.blockElements[0],p=u?.getAttribute?.("data-node-id");if(!p||!u)return;let C={icon:"iconLvBa",label:"小驴块助手",click:()=>oe().openMenu(p,u)};typeof f.menu?.addItem=="function"?f.menu.addItem(C):Array.isArray(f.menu)&&f.menu.push(C)};try{t.eventBus?.on?.("click-blockicon",o)}catch{}let a=!1,i=()=>{let l=fe()&&Fe()&&!st.has("siyuan-lv-cards");if(l&&!a&&typeof t.addBreadcrumbButton=="function")try{t.addBreadcrumbButton({id:"lv-block-assistant",icon:"iconLvBa",title:"小驴块助手",callback:(f,u)=>r(u)}),a=!0}catch{}else if(!l&&a){try{t.removeBreadcrumbButton?.("lv-block-assistant")}catch{}a=!1}};i(),typeof c?.addEventListener=="function"&&c.addEventListener("lv-block-assistant-toggle",i),e.__LV_BA_NATIVE_ACTIVE__={host:t,cleanup:()=>{if(typeof c?.removeEventListener=="function"&&c.removeEventListener("lv-block-assistant-toggle",i),a){try{t.removeBreadcrumbButton?.("lv-block-assistant")}catch{}a=!1}try{t.eventBus?.off?.("click-blockicon",o)}catch{}if(n)t.updateProtyleToolbar=n;else try{delete t.updateProtyleToolbar}catch{}}}},Qn=t=>{if(typeof c>"u"||!t||typeof t!="object")return;let e=c;Array.isArray(e.__LV_BA_NATIVE_HOSTS__)||(e.__LV_BA_NATIVE_HOSTS__=[]),e.__LV_BA_NATIVE_HOSTS__.includes(t)||e.__LV_BA_NATIVE_HOSTS__.push(t),!e.__LV_BA_NATIVE_ACTIVE__&&(t.eventBus||t.addBreadcrumbButton||t.updateProtyleToolbar||t.app)&&Ut(t)},Yn=t=>{if(typeof c>"u"||!t)return;let e=c,r=Array.isArray(e.__LV_BA_NATIVE_HOSTS__)?e.__LV_BA_NATIVE_HOSTS__:[];if(e.__LV_BA_NATIVE_ACTIVE__?.host===t){try{e.__LV_BA_NATIVE_ACTIVE__.cleanup()}catch{}e.__LV_BA_NATIVE_ACTIVE__=null;for(let n of r)if(n&&n!==t&&(n.eventBus||n.addBreadcrumbButton||n.updateProtyleToolbar||n.app)){Ut(n);break}}},Xn=()=>{if(typeof c>"u")return;let t=c;if(!(t.__LV_BA_NATIVE_ACTIVE__||!Array.isArray(t.__LV_BA_NATIVE_HOSTS__))){for(let e of t.__LV_BA_NATIVE_HOSTS__)if(e&&(e.eventBus||e.addBreadcrumbButton||e.updateProtyleToolbar||e.app)){Ut(e);break}}},gn=()=>{!gt&&typeof s<"u"&&s.body&&an({keepStoreDialog:!0});let t=ln();if(typeof s>"u"||!fe()||sn()||pt()||Ct.size===0&&!t){$t();return}if(Xn(),gt||typeof s.addEventListener!="function")return;an({keepStoreDialog:!0});let e=()=>Vt>0&&ye.now()-Vt<Dn,r="#lv-shared-block-capsule, .lv-bam, #lv-block-action-store-mask, #lv-block-type-picker-root",n=L=>{if(!L||typeof L.closest!="function")return null;if(L.closest(r))return U&&Me(U)?U:null;if(ze(L)||Ne(L))return null;let h=it(L.closest(".protyle-wysiwyg [data-node-id]"));return Me(h)?h:null},o=()=>!!(se?.isConnected&&se.parentElement===s.body),a=()=>{Te(),(o()||U||Be)&&be(!1)},i=()=>{Vt=ye.now(),a()},l=(L,h=un)=>{if(Lt().blockAssistantAltBOnly===!0||ft()){a();return}if(e())return;if(L){if(L===U&&o()){Ae&&ke!==L&&Te();return}}else if(!U&&!o()){Ae&&ke!==null&&Te();return}if(Ae&&ke===L)return;Te(),Ae=!0,ke=L,yt=(typeof c<"u"&&typeof c.setTimeout=="function"?c.setTimeout:$e)(()=>{if(yt=null,!Ae||e()||ft()){Ae=!1,ke=null,a();return}if(ke&&!Me(ke)){Ae=!1,ke=null,be(!1);return}let O=()=>{if(De=null,!Ae||e()||ft()){Ae=!1,ke=null,a();return}let T=ke;Ae=!1,ke=null,!T||!Me(T)?be(!1):(T!==U||!o())&&jt(T)};typeof Re=="function"?De=Re(O):O()},h)},f=L=>{L.target?.closest?.(r)||Te()},u=(L,h)=>{if(!o()||!U||!se||h===U||!Me(U))return!1;let E=L.clientX,O=L.clientY;if(typeof E!="number"||typeof O!="number"||!Number.isFinite(E)||!Number.isFinite(O)||typeof U.getBoundingClientRect!="function")return!1;try{let T=Ge(U.getBoundingClientRect());if(!T)return!1;let $=typeof se.getBoundingClientRect=="function"?Ge(se.getBoundingClientRect()):null,D=!!($&&$.width>0&&$.width<=60&&$.height>0&&$.height<=60)?$:{left:T.right+8,top:T.top,right:T.right+34,bottom:T.top+26,width:26,height:26},ee=Math.min(T.top,D.top),te=Math.max(T.bottom,D.bottom),S=Math.max(T.right,D.right);if(h&&He(h,U)&&O>=ee-12&&O<=te+12&&E>=T.left)return!0;let q=E<D.left?D.left-E:E>D.right?E-D.right:0,B=O<D.top?D.top-O:O>D.bottom?O-D.bottom:0;if(q<=24&&B<=24)return!0;if(O>=ee-14&&O<=te+14&&E>=T.left&&E<=S+16){if(!h)return!0;let x=ye.now();if(Number.isFinite(St)&&Bt>0&&x-Bt<=1500&&E>=St-2&&E<=D.right+16)return!0}return!1}catch{return!1}},p=L=>{if(ft()){a();return}if(e())return;let h=L;if(h.pointerType&&h.pointerType!=="mouse")return;let E=h.clientX,O=h.clientY,T=typeof E=="number"&&typeof O=="number"&&Number.isFinite(E)&&Number.isFinite(O),$=()=>{T&&(St=E,pn=O,Bt=ye.now())},G=h.target;if(G?.closest?.(r)){Te(),$();return}let D=n(G);if(o()&&U&&D!==U&&u(h,D)){Te(),$();return}$();let ee=!!(D&&o()&&U&&D!==U);l(D,D?ee?jn:un:Un)},C=L=>{let h=L,E=h.key||"";if(E==="Escape"){i();return}let O=E==="Shift"||E==="Control"||E==="Alt"||E==="Meta"||E==="CapsLock",T=E==="Backspace"||E==="Delete"||E==="Enter"||E==="ArrowUp"||E==="ArrowDown"||E==="ArrowLeft"||E==="ArrowRight",$=(h.ctrlKey||h.metaKey)&&!O&&/^(x|v|z|y|backspace|delete|enter)$/i.test(E);(T||$||!O&&!h.ctrlKey&&!h.metaKey&&!h.altKey)&&i()},A=()=>{i()},z=L=>{L.target?.closest?.(".lv-bam, #lv-block-action-store-mask, #lv-block-type-picker-root")||a()},I=()=>{a()},w=()=>{Ue="";let L=U;L?.isConnected&&(Be=null,jt(L))},_=L=>{if(at(L?.key),!fe()){$t();return}w()},M=[["keydown",C],["beforeinput",A],["input",A],["compositionstart",A],["cut",A],["paste",A],["scroll",z],["touchmove",z],["wheel",z]];s.addEventListener("pointerdown",f,{capture:!0,passive:!0}),s.addEventListener("pointermove",p,{passive:!0});for(let[L,h]of M)s.addEventListener(L,h,{capture:!0,passive:!0});typeof c<"u"&&typeof c.addEventListener=="function"&&(c.addEventListener("scroll",z,{passive:!0}),c.addEventListener("resize",I,{passive:!0}),c.visualViewport?.addEventListener?.("resize",I,{passive:!0}),c.addEventListener("lv-block-action-store-updated",w),c.addEventListener("lv-block-action-config-changed",w),c.addEventListener("storage",_)),Mt=()=>{s.removeEventListener("pointerdown",f,!0),s.removeEventListener("pointermove",p);for(let[L,h]of M)s.removeEventListener(L,h,!0);typeof c<"u"&&typeof c.removeEventListener=="function"&&(c.removeEventListener("scroll",z),c.removeEventListener("resize",I),c.visualViewport?.removeEventListener?.("resize",I),c.removeEventListener("lv-block-action-store-updated",w),c.removeEventListener("lv-block-action-config-changed",w),c.removeEventListener("storage",_))},gt=!0},Zn=t=>{if(!fe()||pt()){be(!1);return}let e=t?P(t):U;e&&Me(e)&&(Ue="",Be=null,jt(e))},er=()=>({wired:gt,mounted:!!(se?.isConnected&&se.parentElement===s.body&&U),activeBlockId:Be,cardsLeaderActive:pt()}),tr=t=>{if(!t||t.defaultPrevented||typeof s>"u"||!fe())return;let e=oe();if(!e.leaderPlugin&&Ct.size===0||st.has("siyuan-lv-cards")||s.getElementById("lv-cards-floating-pill"))return;try{let f=c?.siyuan?.config?.keymap?.editor?.general?.backlinks;if(f&&(typeof f.custom=="string"?f.custom:f.default)==="⌥B")return}catch{}let r=t.target;if(r&&(ze(r)||Ne(r)))return;let n=null,o=Ve();if(o&&typeof o.querySelector=="function"){let l=typeof o.querySelectorAll=="function"?Array.from(o.querySelectorAll(".protyle-wysiwyg [data-node-id]:focus-within")):[];n=(l.length>0?l[l.length-1]:null)||o.querySelector(".protyle-wysiwyg [data-node-id]:focus-within")||o.querySelector(".protyle-wysiwyg--select[data-node-id]")}if(!n&&typeof c?.getSelection=="function")try{let l=c.getSelection()?.anchorNode,u=(l&&(l.nodeType===1?l:l.parentElement))?.closest?.(".protyle-wysiwyg [data-node-id]");u&&!ze(u)&&(n=u)}catch{}if(!n&&r&&typeof r.closest=="function"){let l=r.closest(".protyle-wysiwyg [data-node-id]");l&&!ze(l)&&(n=l)}n=it(n),n&&ze(n)&&(n=null);let a=n?.getAttribute?.("data-node-id")||"";if(!a||!n)return;try{t.preventDefault?.()}catch{}let i=s.querySelector(`#lv-shared-block-capsule[data-block-id="${a}"] .lv-shared-ba-capsule__trigger`);e.openMenu(a,i&&i.isConnected!==!1?i:n)},Je=null,nr=()=>{if(Je){let t=Je;Je=null;try{t()}catch{}}dt("lv-block-focus-highlight-overlay")},rr=t=>{if(nr(),!t||typeof s>"u"||!s.body||typeof t.getBoundingClientRect!="function")return;let e=t.getBoundingClientRect();if(!e||e.width<=0||e.height<=0)return;let r=s.createElement("div");r.id="lv-block-focus-highlight-overlay",r.style.cssText=`position:fixed;left:${Math.round(e.left)}px;top:${Math.round(e.top)}px;width:${Math.round(e.width)}px;height:${Math.round(e.height)}px;border:2px solid var(--b3-theme-primary,#3575f0);border-radius:6px;pointer-events:none;z-index:99980;`,s.body.appendChild(r);let n=null,o=()=>{n!==null&&(wt(n),n=null),Je===o&&(Je=null);try{s.removeEventListener("scroll",o,!0)}catch{}try{c?.removeEventListener?.("scroll",o),c?.removeEventListener?.("resize",o)}catch{}try{r.remove()}catch{}};Je=o,n=$e(o,1200);try{s.addEventListener("scroll",o,{capture:!0,passive:!0}),c?.addEventListener?.("scroll",o,{passive:!0}),c?.addEventListener?.("resize",o,{passive:!0})}catch{}},Le=async t=>{try{if(typeof Se<"u"&&Se?.clipboard?.writeText)return await Se.clipboard.writeText(t),!0}catch{}try{if(typeof s<"u"){let e=s.createElement("textarea");e.value=t,e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none",s.body.appendChild(e),e.select();let r=s.execCommand("copy");return e.remove(),r}}catch{}return!1},Dt=k.sanitizeLvUserError||((t,e="操作未完成，请稍后重试")=>String(t?.msg||t?.message||e)),Ht=()=>{k.ensureStyles?.(),k.injectChunkStyles?.("lv-kit-ba-store",Rr)};Ht();async function or(t,e){try{let o=(await F("/api/block/getBlockKramdown",{id:t}))?.data?.kramdown;if(typeof o=="string"&&o.trim())return o.replace(/\{:[^}]*\}\s*$/g,"").trim()}catch{}if(e)return re(e);let r=P(t);return re(r)}function ar(t,e){if(!t||typeof t!="string")return"";let r=[],n=i=>(r.push(i),`@@LV_TOKEN_${r.length-1}@@`),o=t.replace(/(`[^`]+`|\$[^\$]+\$)/g,n);o=o.replace(/(!?\[[^\]]*\]\([^)]+\))/g,n),o=o.replace(/(\(\([0-9a-z\-]+(?:\s+["'][^"']*["'])?\)\))/g,n);let a=e(o);for(let i=r.length-1;i>=0;i--)a=a.replace(`@@LV_TOKEN_${i}@@`,r[i]??"");return a}let Qe=[{id:"paragraph",name:"普通正文",glyph:"¶",shortcut:"0",category:"basic",description:"常规段落文本，清除标题与列表符号",formatMarkdown:t=>t},{id:"task",name:"待办任务",glyph:"☑",shortcut:"T",category:"basic",description:"带复选框的任务清单项 (* [ ])",formatMarkdown:t=>`* [ ] ${t}`},{id:"list",name:"无序列表",glyph:"•",shortcut:"U",category:"basic",description:"圆点项目符号无序列表 (*)",formatMarkdown:t=>`* ${t}`},{id:"ordered-list",name:"有序列表",glyph:"1.",shortcut:"O",category:"basic",description:"递增数字顺序列表 (1.)",formatMarkdown:t=>`1. ${t}`},{id:"h1",name:"一级标题",glyph:"H1",shortcut:"1",category:"heading",description:"最高级别大纲章节标题 (#)",formatMarkdown:t=>`# ${t}`},{id:"h2",name:"二级标题",glyph:"H2",shortcut:"2",category:"heading",description:"核心分区次级标题 (##)",formatMarkdown:t=>`## ${t}`},{id:"h3",name:"三级标题",glyph:"H3",shortcut:"3",category:"heading",description:"小节与知识点标题 (###)",formatMarkdown:t=>`### ${t}`},{id:"h4",name:"四级标题",glyph:"H4",shortcut:"4",category:"heading",description:"细分小标题 (####)",formatMarkdown:t=>`#### ${t}`},{id:"h5",name:"五级标题",glyph:"H5",shortcut:"5",category:"heading",description:"五级辅助段标 (#####)",formatMarkdown:t=>`##### ${t}`},{id:"h6",name:"六级标题",glyph:"H6",shortcut:"6",category:"heading",description:"六级末级段标 (######)",formatMarkdown:t=>`###### ${t}`},{id:"quote",name:"引述高亮",glyph:"❝",shortcut:"Q",category:"container",description:"带侧边线的引文/重点批注块 (>)",formatMarkdown:t=>t.split(/\r?\n/).map(e=>e.trim()?`> ${e}`:">").join(`
`)},{id:"callout",name:"提示块",glyph:"💡",shortcut:"N",category:"container",description:"带高亮背景与图标的提示容器 (> [!NOTE])",formatMarkdown:t=>`> [!NOTE]
> ${t}`},{id:"code",name:"代码块",glyph:"</>",shortcut:"C",category:"container",description:"等宽代码高亮容器 (```)",formatMarkdown:t=>"```\n"+t+"\n```"},{id:"math",name:"数学公式",glyph:"∑",shortcut:"M",category:"container",description:"LaTeX 块级居中数学公式 ($$)",formatMarkdown:t=>`$$
`+t+`
$$`},{id:"superblock",name:"超级块",glyph:"⊞",shortcut:"S",category:"container",description:"将块包装为超级块布局容器 ({{{ ... }}})",formatMarkdown:t=>`{{{
${t}
}}}`}];function ir(t){if(!t||typeof t!="string")return"";let e=t.replace(/\{:[^}]*\}\s*$/g,"").trim(),r=e.match(/^\{\{\{(?:row|col)?\s*\r?\n([\s\S]*?)\r?\n\}\}\}$/);if(r)return Kt((r[1]??"").trim());let n=e.match(/^```[^\r\n]*\r?\n([\s\S]*?)\r?\n?```$/);if(n)return(n[1]??"").trim();let o=e.match(/^\$\$[\s\r\n]*([\s\S]*?)[\s\r\n]*\$\$$/);return o?(o[1]??"").trim():(/^>\s*/m.test(e)&&(e=e.replace(/^>\s*\[![^\]]+\]\s*\r?\n?/i,""),e=e.split(/\r?\n/).map(a=>a.replace(/^>\s?/,"")).join(`
`).trim()),e=e.replace(/^([-*+]\s*\[[ xX]\]\s*)/,""),e=e.replace(/^([-*+]\s+)/,""),e=e.replace(/^(\d+\.\s+)/,""),e=e.replace(/^(#{1,6}\s+)/,""),e.trim())}function sr(t,e){if(t){let r=t.getAttribute("data-type"),n=t.getAttribute("data-subtype");if(r==="NodeSuperBlock")return"superblock";if(r==="NodeHeading")return n&&/^h[1-6]$/i.test(n)?n.toLowerCase():"h1";if(r==="NodeCallout")return"callout";if(r==="NodeBlockquote")return"quote";if(r==="NodeCodeBlock")return"code";if(r==="NodeMathBlock")return"math";let o=t.closest('[data-type="NodeListItem"]');if(o){let a=o.getAttribute("data-subtype");if(o.classList.contains("protyle-action--task")||!!o.querySelector(".protyle-action--task")||a==="t"||t.classList.contains("protyle-action--task"))return"task";if(a==="o")return"ordered-list";if(a==="u")return"list"}}if(e){let r=e.replace(/\{:[^}]*\}\s*$/g,"").trim();if(/^\{\{\{(?:row|col)?\s*\r?\n/.test(r))return"superblock";if(/^```/.test(r))return"code";if(/^\$\$/.test(r))return"math";if(/^>\s*\[!/i.test(r))return"callout";if(/^>\s*/.test(r))return"quote";if(/^#{1,6}\s+/.test(r)){let n=r.match(/^(#{1,6})/);return`h${n&&n[1]?n[1].length:1}`}if(/^[-*+]\s*\[[ xX]\]/.test(r))return"task";if(/^\d+\.\s+/.test(r))return"ordered-list";if(/^[-*+]\s+/.test(r))return"list"}return"paragraph"}async function Wt(t,e,r){let n=Qe.find(a=>a.id===e);if(!n)return!1;let o=r?.showMessageFn||((a,i,l)=>{try{c.siyuan?.showMessage?.(a,i,l)}catch{}});try{let a=P(t);if(Z(t,a))return o("当前文档处于只读状态，已拦截块类型转换",2e3,"info"),!1;let i=a?.closest?.('[data-type="NodeListItem"]'),l=a?.closest?.('[data-type="NodeList"]'),f=["task","list","ordered-list"].includes(e),u=t,p=!1;if(i){let T=l?Array.from(l.querySelectorAll(':scope > [data-type="NodeListItem"]')):[];f?u=i.getAttribute("data-node-id")||t:T.length<=1&&l?u=l.getAttribute("data-node-id")||t:(u=i.getAttribute("data-node-id")||t,p=!0)}let C="";if(r?.readMarkdownFn?C=await r.readMarkdownFn(u):C=await ct(u,a),Ft(a,C)===e)return o(`当前块已经是【${n.name}】`,1800,"info"),!0;let z=Kt(C);!z&&a&&(z=re(a));let I=n.formatMarkdown(z),w={},_=async T=>{if(!T)return{};if(r?.getBlockAttrsFn)try{return await r.getBlockAttrsFn(T)||{}}catch{return{}}try{let $=await F("/api/attr/getBlockAttrs",{id:T});if($&&$.code===0&&$.data)return{...$.data}}catch{}return{}},M=i?.getAttribute?.("data-node-id")||"",L=new Set;u&&u!==t&&u!==M&&(L.add(u),Object.assign(w,await _(u))),M&&!L.has(M)&&(L.add(M),Object.assign(w,await _(M))),t&&!L.has(t)&&(L.add(t),Object.assign(w,await _(t)));let h=T=>{if(!(!T||!T.attributes))for(let $ of Array.from(T.attributes))($.name.startsWith("custom-")||["bookmark","name","alias","memo","style"].includes($.name))&&!w[$.name]&&$.value&&(w[$.name]=$.value)};if(h(i),a!==i&&h(a),i&&a===i&&i.children)for(let T=0;T<i.children.length;T++){let $=i.children[T];if($?.getAttribute?.("data-type")==="NodeParagraph"){h($);break}}let E={};for(let[T,$]of Object.entries(w))T!=="id"&&T!=="updated"&&$!=null&&$!==""&&(E[T]=String($));let O=u;if(p&&l){let T=l.getAttribute("data-node-id")||"",G=(await F("/api/block/insertBlock",{previousID:T,dataType:"markdown",data:I}))?.data?.[0]?.doOperations?.[0]?.id;if(G)O=G,await F("/api/block/deleteBlock",{id:u});else throw new Error("抽离列表项插入新块失败")}else r?.updateBlockFn?await r.updateBlockFn("markdown",I,u):await F("/api/block/updateBlock",{id:u,dataType:"markdown",data:I}),O=u;if(Object.keys(E).length>0)if(r?.setBlockAttrsFn)try{await r.setBlockAttrsFn(O,E)}catch{}else try{await F("/api/attr/setBlockAttrs",{id:O,attrs:E})}catch{}return o(`已将块转换为【${n.name}】`,1800,"info"),!0}catch(a){return o(`转换块类型失败: ${Dt(a,"未知原因")}`,2200,"error"),!1}}function mn(t,e,r,n){if(typeof s>"u")return()=>{};let o=s.getElementById("lv-block-type-picker-root");if(o)try{o.remove()}catch{}let a=P(t)||(e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:null),i=e&&typeof e.getBoundingClientRect=="function"?e:a,l=Ft(a),f=typeof c<"u"&&(c.innerWidth<=640||Fe()),u=s.createElement("div");u.id="lv-block-type-picker-root",u.style.cssText=`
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
    `,u.appendChild(p);let C=s.createElement("div");C.style.cssText=`
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px 8px;
        border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
        background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 4%, var(--b3-theme-surface, #fff));
    `;let A=s.createElement("div");A.style.cssText="display: flex; align-items: center; gap: 6px; font-weight: 600; font-size: 13px;",A.innerHTML='<span style="font-size: 14px;">🔄</span><span>转换块类型</span>';let z=s.createElement("button");z.type="button",z.style.cssText=`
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
    `,z.innerHTML="✕",z.addEventListener("click",()=>h()),C.appendChild(A),C.appendChild(z),p.appendChild(C);let I=s.createElement("div");I.style.cssText="padding: 8px 12px 6px;";let w=s.createElement("input");w.type="text",w.placeholder=f?"过滤块类型…":"过滤类型或按快捷键 (0~6, T, U, Q, C...)",w.style.cssText=`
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
    `,w.addEventListener("focus",()=>{w.style.borderColor="var(--b3-theme-primary, #6366f1)"}),w.addEventListener("blur",()=>{w.style.borderColor="var(--b3-theme-surface-lighter, rgba(0,0,0,0.15))"}),I.appendChild(w),p.appendChild(I);let _=s.createElement("div");_.style.cssText=`
        flex: 1;
        overflow-y: auto;
        padding: 4px 8px 8px;
        display: flex;
        flex-direction: column;
        gap: 2px;
    `,p.appendChild(_);let M=S=>{let q=S.target;He(p,q)||h()},L=null,h=()=>{if(L!==null){try{et(L)}catch{}L=null}try{u.remove()}catch{}c.removeEventListener("keydown",te,!0),c.removeEventListener("scroll",O,!0),c.removeEventListener("resize",O,!0),c.visualViewport?.removeEventListener?.("resize",O),s.removeEventListener("pointerdown",M,!0)},E=()=>{if(f){let W=c.visualViewport,me=c.innerHeight||800,X=W?Math.max(0,Math.round(me-(W.height+(W.offsetTop||0)))):0;p.style.top="auto",p.style.bottom=`calc(max(16px, env(safe-area-inset-bottom, 16px)) + ${X}px)`,p.style.maxHeight=W?`${Math.max(200,Math.round(W.height*.72))}px`:"72dvh",p.style.left="50%",p.style.transform="translateX(-50%)";return}if(!i){p.style.top="50%",p.style.left="50%",p.style.transform="translate(-50%, -50%)";return}let S=i.getBoundingClientRect(),q=c.innerWidth||1200,B=c.innerHeight||800,x=Math.max(240,Math.min(360,Number(p.offsetWidth)||340)),J=Math.max(180,Math.min(Math.round(B*.85),Number(p.offsetHeight)||360)),ve=S.bottom+6;ve+J>B-12&&(S.top-J-6>=12?ve=S.top-J-6:ve=Math.max(12,B-J-12));let ne=S.left+x>q-12?S.right-x:S.left,R=Math.max(12,Math.min(q-x-12,ne));p.style.transform="",p.style.top=`${Math.round(ve)}px`,p.style.left=`${Math.round(R)}px`},O=S=>{if(!(S&&S.type==="scroll"&&S.target&&He(p,S.target))){if(S?.type==="resize"){if(f){E();return}h();return}if(!i||i.isConnected===!1||typeof Re!="function"){h();return}L===null&&(L=Re(()=>{if(L=null,!!p.isConnected){try{let q=i.getBoundingClientRect(),B=c.innerHeight||800;if(!q||q.width<=0||q.height<=0||q.bottom<0||q.top>B){h();return}}catch{h();return}E()}}))}};s.addEventListener("pointerdown",M,!0);let T=async S=>{h(),r?await r(S):await Wt(t,S,n)},$=[...Qe],G=0,D=()=>{_.innerHTML="";let S=w.value.trim().toLowerCase();if(S?$=Qe.filter(B=>B.name.toLowerCase().includes(S)||B.description.toLowerCase().includes(S)||B.shortcut.toLowerCase()===S||B.id.toLowerCase().includes(S)):$=[...Qe],$.length===0){let B=s.createElement("div");B.style.cssText="text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 12px; padding: 24px 0;",B.textContent="未找到匹配的块类型",_.appendChild(B);return}let q="";$.forEach((B,x)=>{if(!S&&B.category!==q){q=B.category;let X=s.createElement("div");X.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #64748b);
                    padding: 6px 6px 2px;
                    letter-spacing: 0.5px;
                `,X.textContent=B.category==="basic"?"基础正文与列表":B.category==="heading"?"大纲层级标题":"结构容器与公式",_.appendChild(X)}let J=s.createElement("button");J.type="button",J.className="lv-morph-item",J.setAttribute("data-morph-type",B.id);let ve=B.id===l,ge=x===G;J.style.cssText=`
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 6px 10px;
                border-radius: 6px;
                border: 1px solid ${ge?"var(--b3-theme-primary, #6366f1)":"transparent"};
                background: ${ge?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 8%, var(--b3-theme-surface))":"transparent"};
                color: var(--b3-theme-on-surface, #1e293b);
                cursor: pointer;
                text-align: left;
                width: 100%;
                box-sizing: border-box;
                transition: all 0.12s ease;
            `,J.addEventListener("mouseenter",()=>{G=x,ee()}),J.addEventListener("click",X=>{X.preventDefault(),X.stopPropagation(),T(B.id)});let ne=s.createElement("span");ne.style.cssText=`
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
            `,ne.textContent=B.glyph,J.appendChild(ne);let R=s.createElement("div");R.style.cssText="display: flex; flex-direction: column; flex: 1; min-width: 0; gap: 1px;";let W=s.createElement("span");W.style.cssText="font-size: 12px; font-weight: 600; line-height: 1.2;",W.textContent=B.name;let me=s.createElement("span");if(me.style.cssText="font-size: 11px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;",me.textContent=B.description,R.appendChild(W),R.appendChild(me),J.appendChild(R),ve){let X=s.createElement("span");X.style.cssText=`
                    font-size: 10px;
                    padding: 1px 5px;
                    border-radius: 4px;
                    background: color-mix(in srgb, #10b981 16%, transparent);
                    color: #059669;
                    font-weight: 600;
                `,X.textContent="当前",J.appendChild(X)}else if(!f&&B.shortcut){let X=s.createElement("span");X.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #94a3b8);
                    border: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.12));
                    border-radius: 4px;
                    padding: 0 4px;
                    line-height: 1.4;
                    background: var(--b3-theme-background, #f1f5f9);
                `,X.textContent=B.shortcut,J.appendChild(X)}_.appendChild(J)})},ee=()=>{_.querySelectorAll(".lv-morph-item").forEach((q,B)=>{let x=B===G;q.style.borderColor=x?"var(--b3-theme-primary, #6366f1)":"transparent",q.style.background=x?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 8%, var(--b3-theme-surface))":"transparent",x&&q.scrollIntoView({block:"nearest"})})};w.addEventListener("input",()=>{G=0,D()});let te=S=>{if(!(S.isComposing||S.keyCode===229)){if(S.key==="Escape"){S.preventDefault(),S.stopPropagation(),h();return}if(!S.ctrlKey&&!S.altKey&&!S.metaKey&&(!w.value.trim()||s.activeElement!==w)){let q=S.key.toUpperCase(),B=Qe.find(x=>x.shortcut===q);if(B){S.preventDefault(),S.stopPropagation(),T(B.id);return}}if(S.key==="ArrowDown"){S.preventDefault(),$.length>0&&(G=(G+1)%$.length,ee());return}if(S.key==="ArrowUp"){S.preventDefault(),$.length>0&&(G=(G-1+$.length)%$.length,ee());return}if(S.key==="Enter"){S.preventDefault();let q=$[G];q&&T(q.id);return}}};return c.addEventListener("keydown",te,!0),c.addEventListener("scroll",O,!0),c.addEventListener("resize",O,!0),c.visualViewport?.addEventListener?.("resize",O,{passive:!0}),s.body.appendChild(u),D(),E(),$e(()=>{try{w.focus()}catch{}},30),h}let yn=["custom-task-horizon-attr-host-owner","custom-task-horizon-attr-host-updated-at","custom-task-horizon-lifecycle","custom-task-complete-at","custom-completion-time","custom-lv-occasion-id","custom-lv-event-id","custom-lv-checkin","custom-checkin-id"].join("|"),lr=new RegExp(`\\s+(?:data-node-id|${yn})=(?:"[^"]*"|'[^']*')`,"gi"),cr=new RegExp(`\\b(?:id|${yn})=(?:"[^"]*"|'[^']*')`,"gi"),dr=t=>t.replace(/<[^>]+>/g,e=>e.replace(lr,"")),hn=(t,e=!1)=>{let r=t.replace(/\{:[^}]*\}\s*$/g,"").trim(),n=e?cr:/\bid="[^"]*"/g;return r=r.replace(/\{:([^}]*)\}/g,(o,a)=>{let i=String(a||"").replace(n,"").replace(/\s{2,}/g," ").trim();return i?`{: ${i}}`:""}).trim(),r},Gt=async(t,e,r=!1,n=!1)=>{try{let i=(await F("/api/block/getBlockKramdown",{id:t}))?.data?.kramdown;if(typeof i=="string"&&i.trim()){let l=i.replace(/\{:[^}]*\}\s*$/g,"").trim();if(r&&(l=hn(i,n)),l)return l}}catch{}if(e&&typeof e.cleanText=="string"&&e.cleanText.trim())return e.cleanText.trim();let o=P(t);return re(o)},vn=()=>{[{id:"focus-block",group:"native",label:"聚焦当前块（沉浸专注）",subtitle:"作为临时根文档展开，沉浸编辑当前分支",glyph:"🔍",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","paragraph","quote","code"],execute:async e=>{try{let r=c;r.siyuan?.ws?.send&&r.siyuan.ws.send("openFileById",{id:e,mode:0});let n=P(e);n&&(typeof n.scrollIntoView=="function"&&n.scrollIntoView({behavior:"smooth",block:"center"}),rr(n)),d("已聚焦定位当前块",1800,"info","块助手")}catch{d("聚焦失败",2e3,"error","块助手")}}},{id:"copy-embed-ref",group:"native",label:"复制为嵌入块",subtitle:"生成 {{blockID}} 动态嵌入块语法",glyph:"📦",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["paragraph","heading","table"],execute:async(e,r,n)=>{let o=n&&n.length>1?n:[e],a=o.map(l=>`{{${l}}}`).join(`
`);await Le(a)?d(o.length>1?`已批量复制 ${o.length} 个嵌入块语法`:"已复制嵌入块语法 {{id}}",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"toggle-fold-block",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题与列表块可用，严禁向引述/段落写入脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","list"],excludedBlockKinds:["quote","paragraph","code","table","math"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&(e?.blockKind==="heading"||e?.blockKind==="list"||e?.blockKind==="task"||e?.blockKind==="ordered-list"),execute:async e=>{try{let r=P(e);if(Z(e,r)){d("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let o=r?.getAttribute("data-fold")==="1"||r?.getAttribute("fold")==="1"?"0":"1";await F("/api/attr/setBlockAttrs",{id:e,attrs:{fold:o}}),d(o==="1"?"已收起当前分支":"已展开当前分支",1800,"info","块助手")}catch(r){d(`折叠切换失败: ${r?.message||"未知原因"}`,2e3,"error","块助手")}}},{id:"morph-block-type",group:"native",label:"转换块类型",subtitle:"一键在段落/标题 H1–H6/无序·有序·待办列表/引述/代码块/超级块间切换",glyph:"🔄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["paragraph","task","heading","list","quote","math","superblock"],excludedBlockKinds:["table","code"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&e?.blockKind!=="table"&&e?.blockKind!=="code",execute:async e=>{let r=P(e);if(Z(e,r)){d("当前文档处于只读状态，已拦截块类型转换",1800,"info","块助手");return}let n=typeof s<"u"?s.querySelector(`#lv-shared-block-capsule[data-block-id="${e}"] .lv-shared-ba-capsule__trigger`):null,o=n&&n.isConnected!==!1?n:r;mn(e,o,async a=>{await Wt(e,a)})}},{id:"native-move-up",group:"organization",label:"上移一块（同级排序）",subtitle:"将当前块向上移动一行，重新编排顺序",glyph:"⬆️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let r=P(e);if(Z(e,r)){d("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let n=r?.previousElementSibling,o=n?.getAttribute("data-node-id");if(r&&n&&o){let a=n.previousElementSibling?.getAttribute("data-node-id")||"",i=r.parentElement?.closest("[data-node-id]"),l=r.closest(".protyle")?.querySelector(".protyle-title"),f=r.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",u=i?.getAttribute("data-node-id")||l?.getAttribute("data-node-id")||f,p=await F("/api/block/moveBlock",{id:e,previousID:a,parentID:u});if(p?.code!==0){d(`上移失败: ${p?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已上移当前块",1500,"info","块助手")}else d("已处于同级最上方",1500,"info","块助手")}catch(r){d(`上移失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-move-down",group:"organization",label:"下移一块（同级排序）",subtitle:"将当前块向下移动一行，重新编排顺序",glyph:"⬇️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let r=P(e);if(Z(e,r)){d("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let n=r?.nextElementSibling,o=n?.getAttribute("data-node-id");if(r&&n&&o){let a=r.parentElement?.closest("[data-node-id]"),i=r.closest(".protyle")?.querySelector(".protyle-title"),l=r.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",f=a?.getAttribute("data-node-id")||i?.getAttribute("data-node-id")||l,u=await F("/api/block/moveBlock",{id:e,previousID:o,parentID:f});if(u?.code!==0){d(`下移失败: ${u?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已下移当前块",1500,"info","块助手")}else d("已处于同级最下方",1500,"info","块助手")}catch(r){d(`下移失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-clone-block",group:"organization",label:"原地克隆副本",subtitle:"紧随当前块下方通过 dom 路径复制插入相同副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{if(Z(e)){d("当前文档处于只读状态，已拦截克隆写入",1800,"info","块助手");return}let r="";try{let a=(await F("/api/block/getBlockDOM",{id:e}))?.data?.dom;typeof a=="string"&&a.trim()&&(r=dr(a))}catch{}if(r&&(await F("/api/block/insertBlock",{dataType:"dom",data:r,previousID:e})).code===0){d("已原地克隆副本 (dom)",1800,"info","块助手");return}let n="";try{let a=(await F("/api/block/getBlockKramdown",{id:e}))?.data?.kramdown;typeof a=="string"&&a.trim()&&(n=hn(a,!0))}catch{}if(!n){let o=P(e);n=re(o)}if(n){let o=await F("/api/block/insertBlock",{dataType:"markdown",data:n,previousID:e});if(o?.code!==0){d(`克隆失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已原地克隆副本",1800,"info","块助手")}else d("未能提取块内容进行克隆",2e3,"error","块助手")}catch(r){d(`克隆失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"copy-block-ref",group:"clipboard",label:"复制块引用",subtitle:"生成 ((id '锚文本')) 语法，多选时输出多行引用",glyph:"🔗",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["heading","paragraph","table"],execute:async(e,r,n)=>{let o=n&&n.length>1?n:[e],a=[];for(let l of o){let f=P(l),u=(re(f).split(`
`)[0]||"").trim().slice(0,24).replace(/'/g,"’").replace(/\)\)/g,") )");a.push(u?`((${l} '${u}'))`:`((${l}))`)}await Le(a.join(`
`))?d(o.length>1?`已批量复制 ${o.length} 个块引用`:"已复制块引用",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-plain-text",group:"clipboard",label:"复制纯文本",subtitle:"剥离 Markdown 语法标记，提取干净文本至剪贴板",glyph:"📋",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["code","paragraph"],execute:async(e,r,n)=>{let o=n&&n.length>1?n:[e],a=[];for(let l of o){let f=P(l),u=re(f);u&&a.push(u)}if(a.length===0){d("当前块无纯文本内容可复制（图片块请使用块引用或遮挡制卡）",2200,"info","块助手");return}await Le(a.join(`

`))?d(o.length>1?`已批量复制 ${a.length} 个块的纯文本`:"已复制纯文本",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-block-id",group:"clipboard",label:"复制纯块 ID",subtitle:"提取思源标准 22 位唯一块标识符至剪贴板",glyph:"🆔",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,execute:async(e,r,n)=>{let o=n&&n.length>1?n:[e];await Le(o.join(`
`))?d(o.length>1?`已复制 ${o.length} 个块 ID`:`已复制块 ID: ${e}`,1800,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-block-content",group:"clipboard",label:"复制 Markdown",subtitle:"获取干净 Markdown（剥离尾行 IAL）写入剪贴板，只读文档安全可用",glyph:"📄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!0,installed:!0,isAvailable:e=>!e?.isDocument,execute:async(e,r)=>{try{let n=await Gt(e,r);if(!n){d("当前块无内容可复制",1800,"info","块助手");return}await Le(n)?d("已复制 Markdown",1800,"info","块助手"):d("复制失败",2e3,"error","块助手")}catch(n){d(`复制 Markdown 失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"cut-block",group:"organization",label:"剪切块",subtitle:"先安全复制干净 Markdown 至剪贴板，确认成功后才移除当前块",glyph:"✂️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,r)=>{try{let n=P(e);if(Z(e,n)){d("当前文档处于只读状态，已拦截剪切操作",1800,"info","块助手");return}let o=await Gt(e,r,!0);if(!o){d("未能提取块内容，已保留原块",2e3,"info","块助手");return}if(!await Le(o)){d("剪切失败：剪贴板写入未成功，已保留原块",2200,"error","块助手");return}Te(),be(!1),ut(".lv-bam");let i=await F("/api/block/deleteBlock",{id:e});if(i?.code!==0){d(`剪切失败: ${i?.msg||"内核拒绝删除"}`,2e3,"error","块助手");return}d("已剪切当前块",1800,"info","块助手")}catch(n){d(`剪切失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"duplicate-block",group:"organization",label:"制作副本",subtitle:"剥离旧块 ID 属性并在下方插入干净 Markdown 副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,r)=>{try{let n=P(e);if(Z(e,n)){d("当前文档处于只读状态，已拦截制作副本",1800,"info","块助手");return}let o=await Gt(e,r,!0,!0);if(!o){d("未能提取块内容进行复制",2e3,"error","块助手");return}let a=await F("/api/block/insertBlock",{dataType:"markdown",data:o,previousID:e});if(a?.code!==0){d(`制作副本失败: ${a?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已制作块副本",1800,"info","块助手")}catch(n){d(`制作副本失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-above",group:"native",label:"上方插入块",subtitle:"在当前块正上方插入一个空白段落块",glyph:"⤴️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let r=P(e);if(Z(e,r)){d("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let n=await F("/api/block/insertBlock",{dataType:"markdown",data:"",nextID:e});if(n?.code!==0){d(`上方插入失败: ${n?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已在上方插入新块",1600,"info","块助手")}catch(r){d(`上方插入失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-below",group:"native",label:"下方插入块",subtitle:"在当前块正下方插入一个空白段落块",glyph:"⤵️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let r=P(e);if(Z(e,r)){d("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let n=await F("/api/block/insertBlock",{dataType:"markdown",data:"",previousID:e});if(n?.code!==0){d(`下方插入失败: ${n?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已在下方插入新块",1600,"info","块助手")}catch(r){d(`下方插入失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"toggle-block-fold",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题、列表与超级块可用，排除引述/段落避免写脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,preferredBlockKinds:["heading","list","task","ordered-list","superblock"],excludedBlockKinds:["quote","paragraph","code","table","math"],getDynamicLabel:e=>e?.isFolded?"展开子分支":"折叠子分支",isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&["heading","list","task","ordered-list","superblock"].includes(e?.blockKind||"paragraph"),execute:async e=>{try{let r=P(e);if(Z(e,r)){d("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let n=r?.getAttribute("fold")==="1"||r?.getAttribute("data-fold")==="1";try{let o=await F("/api/attr/getBlockAttrs",{id:e});o?.data&&typeof o.data.fold=="string"&&(n=o.data.fold==="1")}catch{}if(n){let o=await F("/api/block/unfoldBlock",{id:e});if(o?.code!==0){d(`展开失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已展开当前块",1600,"info","块助手")}else{let o=await F("/api/block/foldBlock",{id:e});if(o?.code!==0){d(`折叠失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已折叠当前块",1600,"info","块助手")}}catch(r){d(`折叠切换失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"delete-block",group:"native",label:"删除块",subtitle:"安全隐藏悬浮胶囊并调用内核接口删除当前块（只读文档拦截）",glyph:"🗑️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let r=P(e);if(Z(e,r)){d("当前文档处于只读状态，已拦截删除块",1800,"info","块助手");return}Te(),be(!1),ut(".lv-bam");let n=await F("/api/block/deleteBlock",{id:e});if(n?.code!==0){d(`删除块失败: ${n?.msg||"内核拒绝删除"}`,2e3,"error","块助手");return}d("已删除当前块",1600,"info","块助手")}catch(r){d(`删除块失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"edit-card-qa",group:"study",label:"闪卡制卡 / 属性问答",subtitle:"过 card-entry-gate 校验；属性问答专归闪卡 Alt+Q",glyph:"✏️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",featured:!0,badgeText:"闪卡 · Alt+Q",singleOnly:!0,preferredBlockKinds:["paragraph","quote"],execute:async e=>{let r=c,n=r.xiaolvCards||r.lvCards||r.siyuanCards;if(n&&typeof n.validateCardEntry=="function"){let a=await n.validateCardEntry({blockId:e,type:"edit-card-qa"});if(a&&a.ok===!1){d(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(n&&typeof n.openCardQuestionDialog=="function"){n.openCardQuestionDialog(e);return}oe().openMenu(e,P(e)||s.body)}},{id:"make-cloze",group:"study",label:"挖空制卡",subtitle:"仅存在选区文本时显出，过 card-entry-gate",glyph:"🎯",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",singleOnly:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isDocument&&!!e?.hasSelection&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table",execute:async e=>{let r=c,n=r.xiaolvCards||r.lvCards||r.siyuanCards;if(n&&typeof n.validateCardEntry=="function"){let a=await n.validateCardEntry({blockId:e,type:"make-cloze"});if(a&&a.ok===!1){d(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(n&&typeof n.makeClozeCard=="function"){n.makeClozeCard(e);return}oe().openMenu(e,P(e)||s.body)}},{id:"make-occlusion",group:"study",label:"制作遮挡卡",subtitle:"仅含图片块显出，过 card-entry-gate",glyph:"🖼️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",singleOnly:!0,isAvailable:e=>!!e?.hasImage,execute:async e=>{let r=c,n=r.xiaolvCards||r.lvCards||r.siyuanCards;if(n&&typeof n.validateCardEntry=="function"){let a=await n.validateCardEntry({blockId:e,type:"make-occlusion"});if(a&&a.ok===!1){d(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(n&&typeof n.openOcclusionFlow=="function"){n.openOcclusionFlow(e);return}oe().openMenu(e,P(e)||s.body)}},{id:"make-superblock-card",group:"study",label:"超级块制卡",subtitle:"选中多块一键合并为超级块闪卡并加入卡组（支持已有超级块直入）",glyph:"🧱",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,r,n)=>{if(r?.isReadOnly||Z(e)){d("当前文档处于只读状态，已拦截制卡操作",1800,"info","块助手");return}let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards;if(a&&typeof a.makeSuperblockCard=="function"){await a.makeSuperblockCard(e,n);return}oe().openMenu(e,P(e)||s.body)}},{id:"add-to-deck",group:"study",label:"加入卡组",subtitle:"收录入指定卡组并开启间隔重复复习",glyph:"📚",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!!(e?.isCard||e?.hasCloze||e?.hasQaPattern),execute:async(e,r,n)=>{let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards,i=n&&n.length>1?n:[e];if(a&&typeof a.validateCardEntry=="function"){let f=await a.validateCardEntry({blockId:e,type:"add-to-deck"});if(f&&f.ok===!1){d(f.reason||"已由 card-entry-gate 拦截废卡入组",2200,"info","块助手");return}}if(a&&typeof a.openDeckPicker=="function"){a.openDeckPicker(i);return}oe().openMenu(e,P(e)||s.body)}},{id:"remove-from-deck",group:"study",label:"移出卡组",subtitle:"将当前闪卡从复习卡组中移除（保留正文块）",glyph:"📤",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&!!e?.isCard,execute:async(e,r,n)=>{let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards,i=n&&n.length>1?n:[e];if(a&&typeof a.removeCardsFromDeck=="function"){await a.removeCardsFromDeck(i);try{k.lvBlockAssistant?.refreshCapsule?.(e)}catch{}d(i.length>1?`已将 ${i.length} 张卡片移出卡组`:"已将当前闪卡移出卡组",2e3,"info","块助手");return}oe().openMenu(e,P(e)||s.body)}},{id:"to-exam-question",group:"study",label:"转为小驴试题",subtitle:"提取至小驴考试制卡与出题工坊",glyph:"📝",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",supportsBatch:!0,preferredBlockKinds:["table","paragraph","code"],execute:async(e,r,n)=>{let o=c,a=o.siyuanExam||o.xiaolvExam||o.lvExam,i=n&&n.length>1?n:[e];if(a&&typeof a.extractToQuiz=="function"){let f=0;for(let u of i){let p=P(u),C=re(p);if(!C)continue;await a.extractToQuiz({text:C,sourceBlockId:u,type:"cloze"})!==!1&&f++}if(f>0){d(i.length>1?`已批量将 ${f} 个块提取至小驴考试制题`:"已提取至小驴考试制题工坊",2200,"info","块助手");return}}oe().openMenu(e,P(e)||s.body)}},{id:"exam-ai-generate",group:"study",label:"AI 智能拟题",subtitle:"苏格拉底导学 AI 深度提炼知识点生成测试",glyph:"🧠",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",singleOnly:!0,execute:async e=>{let r=c,n=r.siyuanExam||r.xiaolvExam||r.lvExam;if(n&&typeof n.extractToQuiz=="function"){let a=P(e),i=re(a);if(i&&await n.extractToQuiz({text:i,sourceBlockId:e,type:"qa"})!==!1){d("已交给小驴考试 AI 智能拟题",2200,"info","块助手");return}}oe().openMenu(e,P(e)||s.body)}},{id:"to-glean-library",group:"reading",label:"加入拾遗读库",subtitle:"作为精选文献素材存入小驴拾遗剪藏知识库",glyph:"📖",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,preferredBlockKinds:["quote","paragraph"],execute:async e=>{let r=c,n=r.siyuanGlean||r.xiaolvGlean||r.lvGlean,o=P(e),a=re(o);if(n&&typeof n.ingestClip=="function"&&a)try{let l=(a.split(`
`)[0]||"").trim().slice(0,40)||"精选笔记剪藏",f=await n.ingestClip({blockId:e,title:l,summary:a.slice(0,160)});if(f&&f.ok!==!1){d("已成功加入小驴拾遗读库",2200,"info","块助手");return}}catch{}oe().openMenu(e,o||s.body)}},{id:"ghostreader-explain",group:"reading",label:"AI 伴读解读",subtitle:"消费 Wave 1B lv-ai-hub.runBlockSkill 深度拆解当前段落",glyph:"✨",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,readOnlySafe:!0,execute:async(e,r)=>{let n=c,o=P(e),a=!o&&typeof s<"u"&&typeof s.querySelectorAll=="function"&&Array.from(s.querySelectorAll(`[data-node-id="${e}"]`)).find(M=>!ze(M)&&!Ne(M))||null,i=r?.cleanText&&r.cleanText.trim()||re(o||a),l=!1,f=null,u=()=>{if(f){try{f.destroy()}catch{}f=null}},p=M=>{if(typeof s>"u"||!s.body)return null;u();try{Ke?.pop?.("lv-block-ai-result-card")}catch{}dt("lv-block-ai-result-card");let L=typeof c<"u"&&(c.innerWidth||1200)<=640,h=s.createElement("div");h.id="lv-block-ai-result-card",h.className="lv-block-ai-result-card",h.setAttribute("role","dialog"),h.style.cssText=`position:fixed;${L?"left:12px;right:12px;width:auto;bottom:max(76px,calc(16px + env(safe-area-inset-bottom,0px)));":"right:24px;bottom:72px;width:min(92vw,420px);"}z-index:99998;max-height:70vh;display:flex;flex-direction:column;background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#0f172a);border:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.16));border-radius:14px;box-shadow:0 20px 50px rgba(15,23,42,0.28);overflow:hidden;font-family:var(--b3-font-family,sans-serif);`,h.innerHTML=`
	                          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-bottom:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));background:color-mix(in srgb,var(--b3-theme-primary,#2563eb) 8%,var(--b3-theme-surface));">
	                            <div style="display:flex;align-items:center;gap:6px;min-width:0;">
	                              <span style="font-size:14px;">✨</span>
	                              <strong style="font-size:13.5px;white-space:nowrap;">${j(M.title)}</strong>
	                              <span class="lv-bai-status" style="font-size:10.5px;padding:1px 7px;border-radius:999px;background:${M.isFallbackOrEmpty?"rgba(245,158,11,0.14)":"rgba(16,185,129,0.14)"};color:${M.isFallbackOrEmpty?"var(--lv-ba-warn-text,#b45309)":"var(--lv-ba-ok-text,#047857)"};font-weight:600;white-space:nowrap;">${j(M.statusText)}</span>
	                            </div>
	                            <button type="button" class="lv-bai-close-btn" aria-label="关闭" style="border:none;background:transparent;cursor:pointer;font-size:15px;color:var(--b3-theme-on-surface-light,#64748b);width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;">✕</button>
	                          </div>
	                          <div class="lv-bai-body" style="padding:12px 14px;overflow-y:auto;font-size:12.5px;line-height:1.65;white-space:pre-wrap;word-break:break-word;">${j(M.bodyText)}</div>
	                          <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:10px 14px;border-top:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));">
	                            ${M.onCancel?'<button type="button" class="lv-bai-cancel-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⏹ 取消生成</button>':""}
	                            ${M.isFallbackOrEmpty?'<button type="button" class="lv-bai-settings-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⚙ 配置 AI 模型</button>':""}
	                            ${M.bodyText&&!M.onCancel?'<button type="button" class="lv-bai-copy-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">📋 复制内容</button>':""}
	                            <button type="button" class="lv-bai-done-btn b3-button" style="padding:4px 12px;font-size:11.5px;border-radius:7px;cursor:pointer;background:var(--b3-theme-primary,#2563eb);color:#fff;border:none;">关闭</button>
	                          </div>
	                        `;let E=null,O=()=>{l=!0;try{E?.()}catch{}E=null;try{Ke?.pop?.("lv-block-ai-result-card")}catch{}u();try{M.onCancel?.()}catch{}try{h.remove()}catch{}};return typeof Ke?.push=="function"&&(E=Ke.push({id:"lv-block-ai-result-card",type:"dialog",layer:"modal",dismiss:()=>(O(),!0)})),h.querySelector(".lv-bai-close-btn")?.addEventListener("click",O),h.querySelector(".lv-bai-done-btn")?.addEventListener("click",O),h.querySelector(".lv-bai-cancel-btn")?.addEventListener("click",()=>{try{M.onCancel?.()}catch{}}),h.querySelector(".lv-bai-copy-btn")?.addEventListener("click",()=>{Le(M.bodyText).then(T=>{T&&d("已复制 AI 伴读内容",1600,"info","块助手")})}),h.querySelector(".lv-bai-settings-btn")?.addEventListener("click",()=>{O(),zn("ai")}),s.body.appendChild(h),{card:h,bodyEl:h.querySelector(".lv-bai-body"),statusEl:h.querySelector(".lv-bai-status")}};if(!i){p({title:"AI 伴读解读",statusText:"无正文内容",bodyText:"当前选中的块暂未提取到可解读的正文文本（如纯图片或空块），请在包含文字的段落或标题块中使用「AI 伴读解读」。",isFallbackOrEmpty:!0});return}let C=n.__LV_AI_HUB__||(typeof globalThis<"u"?globalThis.__LV_AI_HUB__:null)||Rn();if(!C||typeof C.runBlockSkill!="function"){p({title:"AI 伴读解读",statusText:"未配置中枢",bodyText:"尚未检测到可用的在线 AI 模型配置。请前往「小驴罗盘 → ⚙ 设置 → 🤖 AI 调度中枢」配置思源智能体、自填密钥或本地 Ollama。",isFallbackOrEmpty:!0});return}let A=typeof AbortController<"u"?new AbortController:null,z=!1,I="",w=()=>{z=!0,u();try{A?.abort(new DOMException("User cancelled","AbortError"))}catch{A?.abort()}l||p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0})},_=p({title:"AI 伴读解读",statusText:"伴读分析中",bodyText:"",isFallbackOrEmpty:!1,onCancel:w});_?.bodyEl&&(f=In(_.bodyEl,{scenario:"socratic",compact:!0,title:"✨ 正在通过全生态 AI 调度中枢拆解当前段落",cancelLabel:!1,signal:A?A.signal:void 0,onCancel:w}));try{let M=await C.runBlockSkill({blockId:e,blockType:o?.getAttribute("data-type")||"NodeParagraph",skillId:"ghostreader-explain",focusBlockContent:i,sourcePlugin:"siyuan-glean",signal:A?A.signal:void 0,onChunk:E=>{!E||l||z||A?.signal?.aborted||(u(),I+=E,_?.statusEl&&(_.statusEl.textContent="流式生成中"),_?.bodyEl&&(_.bodyEl.textContent=I))}});if(u(),l||z||A?.signal?.aborted||M?.outcome?.cancelReason||M?.meta?.errorReason==="aborted"){!l&&!z&&p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}let h=((Array.isArray(M?.blocks)?M.blocks.find(E=>E&&typeof E.text=="string"&&E.text.trim()):null)?.text||I||M?.headline||"").trim();if(M?.state==="done"&&h){let E=M?.meta?.model||M?.meta?.provider||"AI 已完成";p({title:"AI 伴读解读",statusText:String(E),bodyText:h,isFallbackOrEmpty:!1})}else{let E=`当前未配置可用在线 AI 模型（或处于离线状态），以下为未落盘的本地启发式参考提要：

`+(h||"暂未生成解读内容，请在「AI 调度中枢」完成模型配置后重试。");p({title:"AI 伴读解读",statusText:"未配置/离线",bodyText:E,isFallbackOrEmpty:!0})}}catch(M){if(u(),l)return;if(z||A?.signal?.aborted){p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}p({title:"AI 伴读解读",statusText:"调用失败",bodyText:`AI 伴读未能完成（${Dt(M,"请检查模型配置或网络连接")}）。可点击下方「⚙ 配置 AI 模型」检查渠道设置。`,isFallbackOrEmpty:!0})}}},{id:"capture-quote-common",group:"reading",label:"存为金句资产",subtitle:"调用 common.captureQuote 沉淀为常用模块台账",glyph:"💡",sourceType:"ecosystem",sourcePlugin:"小驴常用",sourcePluginId:"xiaolv-common",requiresPlugin:"xiaolv-common",preferredBlockKinds:["quote","paragraph"],execute:async e=>{let r=c,n=r.xiaolvCommon||r.lvCommon,o=P(e),a=re(o);if(n&&typeof n.captureQuote=="function"&&a)try{await n.captureQuote({quote:a,sourceBlockId:e}),d("已通过 captureQuote 将金句存入小驴常用语资产库",2200,"info","块助手");return}catch{}oe().openMenu(e,o||s.body)}},{id:"contacts-interaction",group:"reading",label:"记一笔人脉互动",subtitle:"搜索联系人并经用户显式确认后记入互动记录",glyph:"👤",sourceType:"ecosystem",sourcePlugin:"小驴人脉",sourcePluginId:"siyuan-contacts",requiresPlugin:"siyuan-contacts",execute:async e=>{let r=c,n=r.siyuanContacts||r.xiaolvContacts||r.lvContacts,o=P(e),a=re(o);if(n&&typeof n.searchPeople=="function"&&a)try{let l=a.slice(0,24).replace(/[\r\n\t]/g," ").trim(),f=await n.searchPeople(l);if(f&&f.length>0&&typeof n.recordInteraction=="function"){let u=f[0];if(!await rn("确认记入人脉互动",`是否为「${u.name}」记入一条关联互动记录？（严禁未经确认静默写入）`)){d("已取消写入人脉互动",1600,"info","块助手");return}let C=I=>String(I).padStart(2,"0"),A=new ye,z=`${A.getFullYear()}-${C(A.getMonth()+1)}-${C(A.getDate())}`;await n.recordInteraction([u.docId],{ref:`((${e}))`,note:a.slice(0,120),date:z}),d(`小驴人脉：已为「${u.name}」记入一笔互动记录`,2400,"info","块助手");return}}catch{}oe().openMenu(e,o||s.body)}},{id:"bind-checkin-item",group:"time",label:"设为打卡项",subtitle:"双向绑定笔记锚点，纳入每日打卡习惯追踪",glyph:"⏱️",sourceType:"ecosystem",sourcePlugin:"小驴打卡",sourcePluginId:"siyuan-checkin",requiresPlugin:"siyuan-checkin",supportsBatch:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let r=c,n=r.siyuanCheckin||r.xiaolvCheckin||r.lvCheckin,o=P(e),a=re(o);if(n&&typeof n.createItemFromBlock=="function"&&a)try{let l=(a.split(`
`)[0]||"").trim().slice(0,40)||"笔记打卡",f=!!(o?.closest('[data-type="NodeListItem"][data-subtype="t"]')||o?.classList.contains("protyle-action--task"));await n.createItemFromBlock({blockId:e,name:l,icon:"⏱️",priority:f?"pinned":"normal"}),d(`已成功绑定打卡项「${l}」`,2200,"info","块助手");return}catch{}oe().openMenu(e,o||s.body)}},{id:"add-memo",group:"time",label:"记为日常备忘",subtitle:"沉淀为小驴管家日程（单写，首行 <= 60 字）",glyph:"⏰",sourceType:"ecosystem",sourcePlugin:"小驴管家",sourcePluginId:"siyuan-home",requiresPlugin:"siyuan-home",singleOnly:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let r=c,n=r.siyuanHome||r.xiaolvHome||r.lvHome,o=P(e),a=re(o);if(n&&typeof n.addMemo=="function"&&a)try{let l=(a.split(`
`)[0]||"").trim().slice(0,60),f=C=>String(C).padStart(2,"0"),u=new ye,p=`${u.getFullYear()}-${f(u.getMonth()+1)}-${f(u.getDate())}`;await n.addMemo(l,p),d("已记入小驴管家今日备忘",2200,"info","块助手");return}catch{}oe().openMenu(e,o||s.body)}},{id:"copy-code-for-snippet",group:"native",label:"复制代码供雷切",subtitle:"仅对代码块显隐，本地复制代码片段（不触碰 /api/snippet/*）",glyph:"⚡",sourceType:"ecosystem",sourcePlugin:"小驴雷切",sourcePluginId:"siyuan-speed-switch",requiresPlugin:"siyuan-speed-switch",preferredBlockKinds:["code"],isAvailable:e=>e?.blockKind==="code",execute:async e=>{let r=P(e),n=re(r);if(!n){d("当前代码块内容为空",1800,"info","块助手");return}await Le(n)&&d("已本地复制代码块正文，可在雷切中按需粘贴",2400,"info","块助手")}},{id:"community-mindmap",group:"community",label:"切换思维导图模式",subtitle:"为当前列表/大纲块注入导图属性，以脑图模式展开",glyph:"🧠",sourceType:"community",sourcePlugin:"思维导图",sourcePluginId:"sy-mindmap",requiresPlugin:"mindmap",singleOnly:!0,preferredBlockKinds:["list","heading"],isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="list"||e?.blockKind==="heading"),execute:async e=>{try{if(Z(e)){d("当前文档处于只读状态，已拦截导图切换",1800,"info","块助手");return}let o=(await F("/api/attr/getBlockAttrs",{id:e}))?.data?.["custom-sy-list-mindmap"]==="true"?"false":"true";await F("/api/attr/setBlockAttrs",{id:e,attrs:{"custom-sy-list-mindmap":o}}),d(o==="true"?"已开启当前块思维导图视图":"已恢复常规大纲排版",1800,"info","块助手")}catch(r){d(`导图切换失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-pangu-spacing",group:"organization",label:"中英文加空格（盘古排版）",subtitle:"规范段落排版，中西文混排自动补齐空格",glyph:"␣",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,r,n)=>{if(Z(e)){d("当前文档处于只读状态，已拦截排版改写",1800,"info","块助手");return}let o=n&&n.length>1?n:[e],a=0;try{for(let i of o){let l=P(i),f=l?.getAttribute("data-type");if(f==="NodeCodeBlock"||f==="NodeMathBlock"||f==="NodeHTMLBlock"||f==="NodeTable")continue;let u=await ct(i,l);if(!u)continue;let p=Rt(u,C=>C.replace(/([\u4e00-\u9fa5])([a-zA-Z0-9])/g,"$1 $2").replace(/([a-zA-Z0-9])([\u4e00-\u9fa5])/g,"$1 $2"));p!==u&&(await F("/api/block/updateBlock",{id:i,dataType:"markdown",data:p}),a++)}o.length>1?d(`批量排版完成：已优化 ${a}/${o.length} 个块的中英文空格`,2200,"info","块助手"):a>0?d("排版优化：已补充中英文空格",1800,"info","块助手"):d("当前文本排版已非常规范，无需加空格",1500,"info","块助手")}catch(i){d(`排版失败: ${i?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-convert-punctuation",group:"organization",label:"标点符号全半角纠错",subtitle:"将中文语境中的半角逗号句号自动修正为全角",glyph:"，",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,r,n)=>{if(Z(e)){d("当前文档处于只读状态，已拦截标点改写",1800,"info","块助手");return}let o=n&&n.length>1?n:[e],a=0;try{for(let i of o){let l=P(i),f=l?.getAttribute("data-type");if(f==="NodeCodeBlock"||f==="NodeMathBlock"||f==="NodeHTMLBlock"||f==="NodeTable")continue;let u=await ct(i,l);if(!u)continue;let p=Rt(u,C=>C.replace(/([\u4e00-\u9fa5]),/g,"$1，").replace(/([\u4e00-\u9fa5])\./g,"$1。").replace(/([\u4e00-\u9fa5]);/g,"$1；").replace(/([\u4e00-\u9fa5]):/g,"$1："));p!==u&&(await F("/api/block/updateBlock",{id:i,dataType:"markdown",data:p}),a++)}o.length>1?d(`批量纠错完成：已规范化 ${a}/${o.length} 个块的标点符号`,2200,"info","块助手"):a>0?d("已完成标点符号全角规范化",1800,"info","块助手"):d("当前段落标点符号已符合中文规范",1500,"info","块助手")}catch(i){d(`标点纠错失败: ${i?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-database-attr",group:"organization",label:"编辑结构化属性",subtitle:"查看并快速调整当前块的原生自定义属性与标签",glyph:"🏷️",sourceType:"community",sourcePlugin:"属性增强",sourcePluginId:"siyuan-database",requiresPlugin:"database",isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="av"||!!(e?.isAv||e?.hasAv)),execute:async e=>{try{let r=P(e),n=await F("/api/attr/getBlockAttrs",{id:e}),o=Object.keys(n?.data||{}),a=r?.querySelector?.(".protyle-attr");a&&a.click(),d(`当前块包含 ${o.length} 项属性（已聚焦属性栏）`,2200,"info","块助手")}catch{d("查询属性失败",2e3,"error","块助手")}}},{id:"plugin-wordcount",group:"organization",label:"统计当前块与子块字数",subtitle:"计算当前块及所属下级的所有中英文字数与字符数",glyph:"🔢",sourceType:"community",sourcePlugin:"字数统计",sourcePluginId:"siyuan-wordcount",requiresPlugin:"wordcount",supportsBatch:!0,execute:(e,r,n)=>{let o=n&&n.length>1?n:[e],a=0,i=0;for(let l of o){let f=P(l),u=re(f);a+=u.replace(/\s+/g,"").length,i+=(u.match(/[\u4e00-\u9fa5]|[a-zA-Z0-9]+/g)||[]).length}o.length>1?d(`多选字数统计（${o.length} 块）：共 ${a} 字符 · 约 ${i} 词`,2800,"info","块助手"):d(`字数统计：共 ${a} 字符 · 约 ${i} 词`,2400,"info","块助手")}},{id:"plugin-table-format",group:"organization",label:"格式化表格排版",subtitle:"自动规范 Markdown 表格各列对齐与管道符间距",glyph:"▦",sourceType:"community",sourcePlugin:"表格排版",sourcePluginId:"siyuan-plugin-markdown-table",requiresPlugin:"table",preferredBlockKinds:["table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind==="table",execute:async e=>{try{let r=P(e);if(Z(e,r)){d("当前文档处于只读状态，已拦截表格修改",1800,"info","块助手");return}let n=r?.querySelector("table");if(!n){d("当前块不是表格",1800,"info","块助手");return}let o=Array.from(n.rows);if(o.length===0)return;let a=[];o.forEach(f=>{Array.from(f.cells).forEach((u,p)=>{a[p]=Math.max(a[p]||0,(u.textContent||"").trim().length)})});let i=[];o.forEach(f=>{Array.from(f.cells).forEach((u,p)=>{let C=Math.max(64,(a[p]||4)*14);i.length<=p&&i.push(C)})});let l=await F("/api/attr/setBlockAttrs",{id:e,attrs:{"custom-table-col-widths":i.join(",")}});if(l?.code!==0){d(`表格优化失败: ${l?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已规范化表格列宽并持久化排版",1800,"info","块助手")}catch{d("表格优化处理失败",2e3,"error","块助手")}}},{id:"plugin-toc-locate",group:"native",label:"在大纲树中高亮定位",subtitle:"在大纲面板中迅速平滑滚动并高亮当前标题项",glyph:"📑",sourceType:"community",sourcePlugin:"浮动大纲",sourcePluginId:"siyuan-plugin-toc",requiresPlugin:"toc",preferredBlockKinds:["heading"],isAvailable:e=>e?.blockKind==="heading",execute:async e=>{let r=typeof e=="string"?e.trim():String(e??"").trim(),n=i=>typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(i):String(i).replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n\f\0]/g,""),a=(i=>{if(!i||typeof s>"u"||typeof s.querySelectorAll!="function")return null;let l=n(i),f=[`.sy__outline [data-node-id="${l}"]`,`.sy__outline [data-id="${l}"]`,`.protyle-outline [data-node-id="${l}"]`,`.protyle-outline [data-id="${l}"]`,`.b3-list--outline [data-node-id="${l}"]`,`.b3-list--outline [data-id="${l}"]`,`[data-node-id="${l}"].protyle-outline__item`].join(", "),u=[];try{u=Array.from(s.querySelectorAll(f))}catch{return null}return u.find(p=>{if(!p)return!1;let C=p.getAttribute?.("data-node-id"),A=p.getAttribute?.("data-id");if(C!==i&&A!==i||p.closest?.('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"], [contenteditable=""]')||Ne(p))return!1;let z=p.closest?.(".sy__outline, .protyle-outline, .b3-list--outline")||null,I=!!p.classList?.contains?.("protyle-outline__item");if(!z&&!I||z&&z.closest?.("[data-node-id]"))return!1;let w=p.parentElement?.closest?.("[data-node-id]")||null;if(w){if(!z)return!1;let _=I||!!p.classList?.contains?.("b3-list-item"),M=!!(w.classList?.contains?.("protyle-outline__item")||w.classList?.contains?.("b3-list-item"));if(!_||!M||!He(z,w))return!1}return!0})||null})(r);a?(typeof a.scrollIntoView=="function"&&a.scrollIntoView({behavior:"smooth",block:"center"}),a.classList.add("b3-list-item--focus"),$e(()=>a.classList.remove("b3-list-item--focus"),1500),d("已在大纲树中高亮定位",1600,"info","块助手")):d(`已锁定大纲节点 ((${e}))`,1800,"info","块助手")}},{id:"plugin-mermaid-zoom",group:"organization",label:"查看与导出图表",subtitle:"以高清矢量模式浏览并导出当前 Mermaid / 图表代码块",glyph:"📊",sourceType:"community",sourcePlugin:"图表增强",sourcePluginId:"siyuan-mermaid",requiresPlugin:"mermaid",isAvailable:e=>{if(e?.blockKind==="math")return!1;if(e?.hasMermaid)return!0;let r=e?.blockId||e?.id;if(r&&typeof s<"u"){let n=P(String(r));if(n){let o=n.getAttribute("data-type");if(o==="NodeMathBlock")return!1;let a=(n.getAttribute("data-subtype")||"").toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)$/i.test(a))return!0;if(o==="NodeCodeBlock"){let i=(n.querySelector(".protyle-action__language")?.textContent||n.textContent||"").trim().toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)\b/.test(i))return!0}if(n.querySelector('[data-subtype="mermaid"], [data-subtype="echarts"], [data-subtype="graphviz"], [data-subtype="plantuml"], .language-mermaid, .language-echarts, .language-graphviz, .language-plantuml'))return!0}}return!!(e?.hasSvg&&e?.blockKind==="code")},execute:async e=>{let n=P(e)?.querySelector("svg");if(n){let o=new XMLSerializer().serializeToString(n),a=new Blob([o],{type:"image/svg+xml;charset=utf-8"}),i=URL.createObjectURL(a);c.open(i,"_blank"),$e(()=>URL.revokeObjectURL(i),1e4),d("已在新窗口放大查看 Mermaid 矢量图",2e3,"info","块助手")}else d("当前块未渲染出图表",1800,"info","块助手")}}].forEach(e=>{k.customRegisteredActionIds?.has?.(e.id)||he.set(e.id,e)})};vn();let Jt=t=>{if(t.actionType==="script")throw new Error("Wave 1C 已清退自定义 JS 脚本动作，仅支持声明式前后缀与属性写");let e={id:t.id,group:t.group||"community",label:t.label,subtitle:t.subtitle||"用户自定义块动作",glyph:t.glyph||"⚡",sourceType:"custom",sourcePlugin:"自定义动作",installed:!0,isAvailable:r=>!r?.isReadOnly,execute:async r=>{try{if(Z(r)){d("当前文档处于只读状态，已拦截自定义写入",1800,"info","块助手");return}if(t.actionType==="prefix-suffix"){let n=P(r),o=await ct(r,n),a=o.match(/^(\#{1,6}\s+|\>\s+|[-*+]\s*\[[ xX]\]\s+|[-*+]\s+)/),i=a?a[1]:"",l=i?o.slice(i.length):o,f=`${i}${t.prefix||""}${l}${t.suffix||""}`;await F("/api/block/updateBlock",{id:r,dataType:"markdown",data:f}),d("已执行自定义前后缀排版",1800,"info","块助手")}else if(t.actionType==="attr"&&t.attrKey){let n=t.attrKey.trim(),o=/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(n)?n:`custom-${n.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`;await F("/api/attr/setBlockAttrs",{id:r,attrs:{[o]:t.attrValue||"1"}}),d(`已写入自定义块属性 ${o}`,1800,"info","块助手")}}catch(n){d(`执行自定义动作失败: ${n?.message||"未知"}`,2200,"error","块助手")}}};return he.set(e.id,e),e};ot().forEach(e=>Jt(e));let xn=5e3,It=0,Qt="",kn="",wn=0,ur=new Set(["plugin-pangu-spacing","plugin-convert-punctuation","plugin-wordcount","plugin-table-format","plugin-toc-locate","plugin-mermaid-zoom","plugin-database-attr"]),pr=()=>{let t=typeof c<"u"?c:null,e=t?.siyuan?.ws?.app?.plugins,r=new Set;if(Array.isArray(e))for(let i of e){if(i?.isUnloaded||i?.unloaded||i?.disposing)continue;let l=String(i?.name||i?.id||"").trim();l&&r.add(l)}for(let i of Ct){let l=String(i||"").trim();l&&r.add(l)}if(t){try{let i=Hn();for(let l of i.keys()){let f=String(l||"").trim().toLowerCase();f&&f!=="siyuan-exoskeleton"&&f!=="exoskeleton"&&f!=="siyuan-quickgate"&&f!=="quickgate"&&r.add(String(l).trim())}}catch{}(t.xiaolvCards||t.lvCards||t.siyuanCards)&&r.add("siyuan-lv-cards"),(t.siyuanExam||t.xiaolvExam||t.lvExam)&&r.add("siyuan-exam"),(t.siyuanGlean||t.xiaolvGlean||t.lvGlean)&&r.add("siyuan-glean"),(t.xiaolvCommon||t.lvCommon)&&r.add("xiaolv-common"),(t.siyuanContacts||t.xiaolvContacts||t.lvContacts)&&r.add("siyuan-contacts"),(t.siyuanCheckin||t.xiaolvCheckin||t.lvCheckin)&&r.add("siyuan-checkin"),(t.siyuanHome||t.xiaolvHome||t.lvHome)&&r.add("siyuan-home"),(t.siyuanSpeedSwitch||t.xiaolvSpeedSwitch||t.lvSpeedSwitch)&&r.add("siyuan-speed-switch")}let n=Array.isArray(e)||r.size>0,o=Array.isArray(e)?e.map(i=>String(i?.name||i?.id||"")).join("|"):"",a=Array.from(r).sort().join(",");return{w:t,plugins:e,installedPluginIds:r,hasKnownPluginEnv:n,appFingerprint:o,ownersFingerprint:a}},vt=(t=!1)=>{try{let{plugins:e,installedPluginIds:r,hasKnownPluginEnv:n,appFingerprint:o,ownersFingerprint:a}=pr(),i=ye.now();if(!t&&It>0&&i-It<xn&&o===Qt&&a===kn)return Array.from(he.values());for(let l of he.values())if(l.sourceType==="native"||l.sourceType==="custom"||ur.has(l.id))l.installed=!0;else if(l.sourceType==="ecosystem"){let f=l.requiresPlugin||l.sourcePluginId;l.installed=n&&f?r.has(f):!0}else if(l.sourceType==="community"){let f=l.requiresPlugin||l.sourcePluginId||"";if(f&&Array.isArray(e)){let u=new RegExp(f.replace(/siyuan-plugin-|sy-/g,""),"i");l.installed=Array.from(r).some(p=>u.test(p))}else l.installed=!0}if(Array.isArray(e))for(let l of e){let f=String(l.name||l.id||""),u=String(l.displayName||l.name||f);if(!/^(siyuan-(lv-cards|exam|glean|checkin|home|contacts|speed-switch)|xiaolv-common)$/.test(f)&&Array.isArray(l.commands))for(let p of l.commands){if(!p||!p.langKey)continue;let C=String(p.langKey).toLowerCase(),A=String(p.langText||"").toLowerCase();if(/setting|config|reload|about|version|theme|window|dock|toggle|help|update|market|sidebar|workspace|tab|layout|fullscreen|export-all|sync|backup/i.test(C)||/设置|配置|关于|主题|重载|窗口|侧栏|全屏|帮助|更新|集市|备份|同步/i.test(A)||!(/块|段落|选择|选区|文字|列表|表格|代码|公式|引用|行|block|select|format|trans|pangu|table|code|math|attr|cloze|card|quiz|qa/i.test(`${C} ${A}`)||/doAction|do-action/i.test(C)))continue;let I=`plugin-cmd:${f}:${p.langKey}`,w=async _=>{try{typeof p.callback=="function"?p.callback(_):d(`已触发插件【${u}】命令: ${p.langText||p.langKey}`,2e3,"info","块助手")}catch(M){d(`执行插件命令失败: ${M?.message||"未知"}`,2e3,"error","块助手")}};if(he.has(I)){let _=he.get(I);_&&(_.installed=!0,_.label=p.langText||p.langKey,_.execute=w)}else{let _={id:I,group:"community",label:p.langText||p.langKey,subtitle:`[${u}] 快捷命令`,glyph:"🔌",sourcePlugin:u,sourcePluginId:f,sourceType:"plugin-discovery",installed:!0,enabledByDefault:!1,isPinnedByDefault:!1,execute:w};he.set(I,_)}}}It=i,Qt=o,kn=a,wn++}catch{}return Array.from(he.values())};vt();let fr=t=>{if(typeof s>"u")return;Ht(),dt("lv-block-action-store-mask"),vt(!0);let e=je(),r=new Set(e.enabledActionIds),n=[...e.pinnedActionIds],o=Oe(e.doubleClickActionId),a="ready",i="all",l="",f="",u=Array.from(he.values()),p=typeof c<"u"&&c.innerWidth<=640,C=[{id:"ready",label:"全部已就绪",glyph:"🌟",desc:"所有可立即调用的块级能力"},{id:"pinned",label:"优先常驻",glyph:"⭐",desc:"装配进块菜单顶栏的 1~5 项极速直达动作"},{id:"layout",label:"结构与排版",glyph:"🏛️",desc:"聚焦专注、折叠展开、类型转换、同级排序、克隆与排版",matchGroups:["native","organization"]},{id:"reference",label:"引用与复用",glyph:"🔗",desc:"块引用、嵌入块、纯文本与块 ID 快速复用",matchGroups:["clipboard"]},{id:"study",label:"记忆与备考",glyph:"🧠",desc:"小驴闪卡与考试专属能力：问答卡、填空制卡与题库",matchGroups:["study","flashcard"]},{id:"reading",label:"读库与剪藏",glyph:"📖",desc:"小驴拾遗专属能力：加入读库、伴读解读与文献引用",matchGroups:["reading","knowledge"]},{id:"lifestyle",label:"打卡与日常",glyph:"⏱️",desc:"小驴打卡与管家专属能力：习惯绑定、便签待办与日记",matchGroups:["time"]},{id:"community",label:"扩展与工具",glyph:"🔌",desc:"思维导图、Mermaid、看板与用户自定义动作",matchGroups:["community","plugin","custom"]},{id:"uninstalled",label:"集市推荐",glyph:"🛒",desc:"思源官方集市第三方优质插件推荐扩展"}],A=(m,y)=>{if(y==="ready")return m.installed!==!1;if(y==="uninstalled")return m.installed===!1;if(y==="pinned")return n.includes(m.id);let g=C.find(v=>v.id===y);return!g?.matchGroups||m.sourceType==="custom"&&y==="community"?!0:g.matchGroups.includes(m.group||"")},z=m=>{if(m.sourceType==="custom")return{color:"#ec4899",bg:"rgba(236, 72, 153, 0.12)",border:"rgba(236, 72, 153, 0.3)"};switch(m.group){case"native":case"organization":return{color:"#3b82f6",bg:"rgba(59, 130, 246, 0.12)",border:"rgba(59, 130, 246, 0.25)"};case"clipboard":return{color:"#06b6d4",bg:"rgba(6, 182, 212, 0.12)",border:"rgba(6, 182, 212, 0.25)"};case"study":case"flashcard":return{color:"#8b5cf6",bg:"rgba(139, 92, 246, 0.12)",border:"rgba(139, 92, 246, 0.25)"};case"reading":case"knowledge":return{color:"#10b981",bg:"rgba(16, 185, 129, 0.12)",border:"rgba(16, 185, 129, 0.25)"};case"time":return{color:"#f97316",bg:"rgba(249, 115, 22, 0.12)",border:"rgba(249, 115, 22, 0.25)"};default:return{color:"#6366f1",bg:"rgba(99, 102, 241, 0.12)",border:"rgba(99, 102, 241, 0.25)"}}},I=s.createElement("div");I.id="lv-block-action-store-mask",I.style.cssText=`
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
        `;let w=s.createElement("div");w.className="lv-action-store-modal",w.style.cssText=`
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
        `;let _=s.createElement("div");_.className="lv-store-header",_.style.cssText=`
            padding: 16px 24px 14px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
            background: linear-gradient(135deg, color-mix(in srgb, var(--b3-theme-primary, #6366f1) 9%, var(--b3-theme-surface)) 0%, var(--b3-theme-surface) 100%);
        `;let M=fe();_.innerHTML=`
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
        `;let L=_.querySelector(".lv-store-master-checkbox"),h=_.querySelector(".lv-store-master-state"),E=m=>{L&&(L.checked=m),h&&(h.textContent=m?"(已启用)":"(已停用)")};L?.addEventListener("change",()=>{let m=!!L.checked;On(m,{keepStoreDialog:!0}),E(m),d(m?"已启用全生态块助手":"已停用全生态块助手（Alt+B 与右缘胶囊已关闭）",2e3,"info","块助手")});let O=m=>{if(!I.isConnected){typeof c<"u"&&c.removeEventListener("lv-block-assistant-toggle",O);return}let y=m?.detail?.enabled;E(typeof y=="boolean"?y:fe())};typeof c<"u"&&c.addEventListener("lv-block-assistant-toggle",O);let T=s.createElement("div");T.className="lv-store-dblclick-bar",T.style.cssText=`
            padding: 9px 24px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 4%, var(--b3-theme-surface));
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
        `,T.innerHTML=`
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
        `;let $=T.querySelector(".lv-store-altb-only-checkbox");$?.addEventListener("change",()=>{let m=!!$.checked;k.setLvEcosystemToggles?.({blockAssistantAltBOnly:m}),d(m?"已开启：仅快捷键 Alt+B 唤醒（隐藏悬浮入口）":"已恢复静止点选悬浮入口",1800,"info","块助手")});let G=T.querySelector(".lv-store-dblclick-select"),D=()=>{if(!G)return;let m=u.filter(g=>g.installed!==!1&&r.has(g.id)&&!g.destructive&&g.id!=="delete-block");if(o!==Ee&&!m.some(g=>g.id===o)){let g=m.find(v=>v.id===Ie)||m[0];o=g?g.id:Ee}let y=[`<option value="${Ee}" ${o===Ee?"selected":""}>🚫 关闭双击（仅单击展开菜单）</option>`,...m.map(g=>`<option value="${j(g.id)}" ${g.id===o?"selected":""}>${j(g.glyph||"⚡")} ${j(g.label)}</option>`)];G.innerHTML=y.join(""),G.value=o};G?.addEventListener("change",()=>{o=Oe(G.value);let m=je();Tt({...m,doubleClickActionId:o}),d(o===Ee?"已关闭块助手双击触发":"已更新块助手双击触发动作",1800,"info","块助手")});let ee=s.createElement("div");ee.className="lv-store-pinned-dock",ee.style.cssText=`
            padding: 12px 24px 14px;
            background: color-mix(in srgb, #f59e0b 5%, var(--b3-theme-surface));
            border-bottom: 1px solid color-mix(in srgb, #f59e0b 22%, transparent);
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;let te=()=>{ee.innerHTML=`
                <div style="font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px;">
                    <span style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap; min-width: 0;">
                        <span style="color: #f59e0b; font-size: 14px;">⭐</span>
                        <span>块助手优先常驻功能 (${n.length}/5 槽位)</span>
                        <span style="font-size: 11px; font-weight: normal; opacity: 0.72;">· 在块菜单顶端优先展示，支持点击 ← → 调序</span>
                    </span>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        ${n.length>0?'<button type="button" class="lv-dock-clear-all" style="border:none;background:transparent;cursor:pointer;font-size:11.5px;color:var(--b3-theme-on-surface-light,#64748b);padding:2px 8px;border-radius:4px;transition:all .12s;" title="清空全部常驻槽位">清空全部</button>':""}
                    </div>
                </div>
                <div class="lv-store-dock-slots" style="display: grid; grid-template-columns: repeat(${p?2:5}, minmax(0, 1fr)); gap: 8px;"></div>
            `;let m=ee.querySelector(".lv-store-dock-slots");if(m){for(let y=0;y<5;y++){let g=n[y],v=g?he.get(g):null,H=s.createElement("div");H.className="lv-dock-bento-slot",v?(H.style.cssText=`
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
                    `,H.innerHTML=`
                        <div style="display: flex; align-items: center; justify-content: space-between; gap: 4px;">
                            <span style="font-size: 10px; font-weight: 700; color: #b45309; background: rgba(245, 158, 11, 0.22); border-radius: 4px; padding: 1px 5px; flex-shrink: 0;">#${y+1}</span>
                            <div style="display: flex; align-items: center; gap: 2px;">
                                <button type="button" class="lv-dock-move-left" data-id="${v.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;opacity:${y===0?"0.25":"0.85"};border-radius:3px;" ${y===0?"disabled":""} title="前移一位">←</button>
                                <button type="button" class="lv-dock-move-right" data-id="${v.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;opacity:${y===n.length-1?"0.25":"0.85"};border-radius:3px;" ${y===n.length-1?"disabled":""} title="后移一位">→</button>
                                <button type="button" class="lv-dock-remove" data-id="${v.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;color:#ef4444;opacity:0.85;border-radius:3px;" title="从常驻槽移除">✕</button>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 6px; margin-top: 5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                            <span style="font-size: 14px; flex-shrink: 0;">${j(v.glyph||"⚡")}</span>
                            <span style="font-weight: 600; font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${j(v.label)}">${j(v.label)}</span>
                        </div>
                    `):(H.style.cssText=`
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
                    `,H.innerHTML=`
                        <span style="font-size: 10px; opacity: 0.65; font-weight: 600;">#${y+1} 空闲槽位</span>
                        <span style="font-size: 10.5px; opacity: 0.85; margin-top: 2px;">+ 点击卡片 ⭐ 填入</span>
                    `),m.appendChild(H)}ee.querySelectorAll(".lv-dock-move-left").forEach(y=>{y.addEventListener("click",()=>{let g=y.getAttribute("data-id");if(!g)return;let v=n.indexOf(g);if(v>0&&n[v]!==void 0&&n[v-1]!==void 0){let H=n[v];n[v]=n[v-1],n[v-1]=H,te(),W(),R()}})}),ee.querySelectorAll(".lv-dock-move-right").forEach(y=>{y.addEventListener("click",()=>{let g=y.getAttribute("data-id");if(!g)return;let v=n.indexOf(g);if(v<n.length-1&&v!==-1&&n[v]!==void 0&&n[v+1]!==void 0){let H=n[v];n[v]=n[v+1],n[v+1]=H,te(),W(),R()}})}),ee.querySelectorAll(".lv-dock-remove").forEach(y=>{y.addEventListener("click",()=>{let g=y.getAttribute("data-id");if(!g)return;let v=n.indexOf(g);v!==-1&&(n.splice(v,1),te(),W(),R())})}),ee.querySelector(".lv-dock-clear-all")?.addEventListener("click",async()=>{n=[],te(),W(),R()})}},S=s.createElement("div");S.className="lv-store-filter-bar",S.style.cssText=`
            padding: 12px 24px 10px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            flex-direction: column;
            gap: 10px;
            background: var(--b3-theme-surface);
        `;let q=s.createElement("div");q.className="lv-store-search-row",q.style.cssText="display: flex; align-items: center; flex-wrap: wrap; gap: 10px;",q.innerHTML=`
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
        `;let B=s.createElement("div");B.style.cssText=`
            display: flex;
            align-items: center;
            gap: 6px;
            flex-wrap: wrap;
            font-size: 11.5px;
        `,B.innerHTML=`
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
        `;let x=s.createElement("div");x.className="lv-store-custom-drawer",x.style.cssText=`
            display: none;
            padding: 12px 16px;
            background: color-mix(in srgb, var(--b3-theme-surface) 92%, var(--b3-theme-primary) 8%);
            border: 1px solid color-mix(in srgb, var(--b3-theme-primary, #6366f1) 28%, transparent);
            border-radius: 10px;
            flex-direction: column;
            gap: 9px;
            font-size: 12px;
        `,x.innerHTML=`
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
        `;let J=s.createElement("div");J.style.cssText=`
            position: relative;
            width: 100%;
            overflow: hidden;
            mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
            -webkit-mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
        `;let ve=s.createElement("div");ve.className="lv-store-tabs",ve.style.cssText=`
            display: flex;
            align-items: center;
            gap: 6px;
            overflow-x: auto;
            padding: 2px 2px 4px;
            scrollbar-width: none;
        `,J.appendChild(ve);let ge=s.createElement("div");ge.className="lv-store-content",ge.style.cssText=`
            flex: ${p?"1 0 auto":"1"};
            min-height: ${p?"240px":"0"};
            overflow-y: ${p?"visible":"auto"};
            padding: 16px 24px;
            display: grid;
            grid-template-columns: ${p?"1fr":"repeat(auto-fill, minmax(270px, 1fr))"};
            gap: 12px;
            align-content: start;
        `;let ne=s.createElement("div");ne.className="lv-store-footer",ne.style.cssText=`
            padding: 12px 24px;
            border-top: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
            background: color-mix(in srgb, var(--b3-theme-surface) 95%, var(--b3-theme-primary) 5%);
        `,ne.innerHTML=`
            <div style="display: flex; align-items: center; gap: 8px;">
                <button class="lv-store-scan-btn" style="padding: 6px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); cursor: pointer; font-size: 12px; color: var(--b3-theme-on-surface); transition: all 0.15s ease;">🔍 重新扫描插件</button>
                <button class="lv-store-reset-btn" style="padding: 6px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); cursor: pointer; font-size: 12px; color: var(--b3-theme-on-surface); transition: all 0.15s ease;">♻️ 恢复推荐预设</button>
            </div>
            <div class="lv-store-summary-text" style="font-size: 12px; color: var(--b3-theme-on-surface-light, #64748b);">
                已启用 ${r.size} 项 · 常驻 ${n.length}/5 项
            </div>
            <button class="lv-store-save-btn" style="padding: 7px 20px; border-radius: 8px; border: none; background: var(--b3-theme-primary, #6366f1); color: var(--b3-theme-on-primary, #ffffff); cursor: pointer; font-weight: 600; font-size: 13px; box-shadow: 0 2px 8px rgba(99, 102, 241, 0.35); transition: all 0.15s ease;">完成并生效</button>
        `;let R=()=>{if(ge.innerHTML="",a==="uninstalled"){let g=s.createElement("div");g.style.cssText=`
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
                `,g.innerHTML="<span>💡</span><span>以下为思源官方集市第三方优质插件专属能力（当前尚未安装）。在思源集市安装对应插件后，动作将自动点亮并移入上方【已就绪】供您随时调用。</span>",ge.appendChild(g)}let m=l.trim().toLowerCase(),y=u.filter(g=>{let v=g.installed!==!1;if(a==="uninstalled"){if(v)return!1}else if(!v)return!1;if(!A(g,a))return!1;let H=r.has(g.id),le=n.includes(g.id);return!(i==="enabled"&&!H||i==="disabled"&&H||i==="pinned"&&!le||m&&!`${g.label} ${g.subtitle||""} ${g.sourcePlugin||""} ${g.id} ${(g.tags||[]).join(" ")}`.toLowerCase().includes(m))});if(y.length===0){let g=s.createElement("div");g.style.cssText="grid-column: 1 / -1; padding: 48px 16px; text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 13px; display: flex; flex-direction: column; align-items: center; gap: 10px;";let v=a==="uninstalled"?"太棒了！已安装全部推荐插件能力":m?`未找到与「${j(l)}」匹配的块动作`:a==="pinned"?"暂无优先常驻动作 · 点击卡片上的【⭐ 设为优先】放入顶端槽位":i!=="all"?"当前筛选状态下暂无符合条件的动作":"当前分类暂无可启用的动作";if(g.innerHTML=`<div>${v}</div>`,m){let H=s.createElement("button");H.type="button",H.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",H.textContent="清空搜索词",H.addEventListener("click",()=>{l="",de.value="",b.style.display="none",R()}),g.appendChild(H)}else if(a==="pinned"){let H=s.createElement("button");H.type="button",H.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",H.textContent="前往【全部已就绪】挑选",H.addEventListener("click",()=>{a="ready",me(),R()}),g.appendChild(H)}ge.appendChild(g);return}y.forEach(g=>{let v=r.has(g.id),H=n.includes(g.id),le=g.installed!==!1,xe=H?n.indexOf(g.id)+1:0,ie=z(g),ce=s.createElement("div");ce.className="lv-action-store-card",ce.style.cssText=`
                    position: relative;
                    background: ${H?"color-mix(in srgb, #f59e0b 6%, var(--b3-theme-surface))":v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 3%, var(--b3-theme-surface))":"var(--b3-theme-surface)"};
                    border: 1.5px solid ${H?"rgba(245, 158, 11, 0.55)":v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 35%, transparent)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.2))"};
                    border-radius: 12px;
                    padding: 13px 15px;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    box-shadow: ${H?"0 6px 18px -4px rgba(245, 158, 11, 0.16)":v?"0 4px 12px -2px rgba(99, 102, 241, 0.06)":"0 1px 3px rgba(0, 0, 0, 0.03)"};
                    opacity: ${le?v?"1":"0.72":"0.85"};
                    cursor: ${le?"pointer":"default"};
                    transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
                `;let Pt=j(g.sourcePlugin||"小驴生态"),Xt=j(g.id),Zt=j(g.label),wr=j(g.subtitle||"精选块级动作"),Er=j(g.glyph||"⚡"),en=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 10%, transparent); color: var(--b3-theme-primary, #6366f1); font-weight: 500;">${Pt}</span>`;g.sourceType==="native"?en='<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(14, 165, 233, 0.12); color: var(--lv-ba-info-text, #0284c7); font-weight: 500;">思源原生</span>':(g.sourceType==="community"||g.sourceType==="plugin-discovery")&&(en=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(245, 158, 11, 0.14); color: var(--lv-ba-warn-text, #b45309); font-weight: 500;">${j(g.sourcePlugin||"第三方插件")}</span>`);let Ar=le?'<span style="font-size: 10.5px; color: var(--lv-ba-ok-text, #10b981); display: flex; align-items: center; gap: 3px; font-weight: 500;">● 已就绪</span>':'<span style="font-size: 10.5px; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.14); padding: 1px 6px; border-radius: 4px; display: flex; align-items: center; gap: 3px; font-weight: 500;">○ 待安装插件</span>',Tr=H?`<span style="font-size: 10px; font-weight: 700; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.22); border-radius: 4px; padding: 1px 6px;">#${xe} 优先常驻</span>`:"",Cr=H?"#f59e0b":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.28))",Lr=H?"rgba(245, 158, 11, 0.16)":"transparent",_r=H?"var(--lv-ba-warn-text, #d97706)":"var(--b3-theme-on-surface-light, #64748b)",Sr=H?"已设为优先常驻项，点击取消常驻":n.length>=5?"常驻槽位已满 (5/5)，点击将自动替换第 5 槽位":"设为优先常驻项（排在顶端快捷栏，最多 5 项）",Br=le?`<label class="lv-store-enable-label" style="display: flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer; user-select: none; font-weight: 500;">
                            <input type="checkbox" class="lv-store-enable-chk" data-action-id="${Xt}" ${v?"checked":""} style="cursor: pointer; width: 15px; height: 15px;" />
                            <span>${v?"已启用":"已停用"}</span>
                        </label>
                        <button type="button" class="lv-store-pin-btn" data-action-id="${Xt}" style="
                            border: 1px solid ${Cr};
                            background: ${Lr};
                            color: ${_r};
                            padding: 3px 9px;
                            border-radius: 7px;
                            cursor: pointer;
                            font-size: 11.5px;
                            display: flex;
                            align-items: center;
                            gap: 4px;
                            font-weight: ${H?"600":"500"};
                            transition: all 0.15s ease;
                        " title="${j(Sr)}">
                            <span>⭐</span>
                            <span>${H?"已优先":"设为优先"}</span>
                        </button>`:`<div style="display: flex; align-items: center; justify-content: space-between; width: 100%; gap: 6px;">
                            <span style="font-size: 11px; color: var(--lv-ba-warn-text, #b45309); display: inline-flex; align-items: center; gap: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                <span>📦</span>
                                <span>需安装【${j(g.sourcePlugin||"对应插件")}】</span>
                            </span>
                            <button type="button" class="lv-store-goto-market-btn" data-plugin-name="${j(g.sourcePlugin||"")}" data-plugin-id="${j(g.sourcePluginId||"")}" style="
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
                        </div>`,Mr=g.sourceType==="custom"?`<button type="button" class="lv-store-custom-del-btn" data-action-id="${Xt}" data-action-label="${Zt}" style="border: none; background: transparent; cursor: pointer; color: #ef4444; font-size: 13px; padding: 2px 5px; opacity: 0.65; border-radius: 4px; transition: all 0.15s ease;" title="彻底删除此自定义动作">🗑️</button>`:"";ce.innerHTML=`
                    <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;">
                        <div style="display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1;">
                            <div style="width: 38px; height: 38px; border-radius: 10px; background: ${ie.bg}; color: ${ie.color}; border: 1px solid ${ie.border}; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; box-shadow: 0 1px 3px rgba(0,0,0,0.04);">
                                ${Er}
                            </div>
                            <div style="min-width: 0; flex: 1;">
                                <div style="font-size: 13.5px; font-weight: 600; line-height: 1.35; color: var(--b3-theme-on-surface); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${Zt}">${Zt}</div>
                                <div style="display: flex; align-items: center; gap: 6px; margin-top: 4px; flex-wrap: wrap;">
                                    ${en}
                                    ${Ar}
                                    ${Tr}
                                </div>
                            </div>
                        </div>
                        ${Mr}
                    </div>
                    <div style="font-size: 11.5px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.45; min-height: 32px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;" title="${j(g.subtitle||"")}">
                        ${wr}
                    </div>
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 9px; border-top: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));">
                        ${Br}
                    </div>
                `,ce.addEventListener("click",we=>{let pe=we.target;if(!(pe?.closest("button")||pe?.closest("input")||pe?.closest(".lv-store-enable-label"))&&le){if(v){r.delete(g.id);let Xe=n.indexOf(g.id);Xe!==-1&&n.splice(Xe,1)}else r.add(g.id);W(),R()}});let Ln=ce.querySelector(".lv-store-enable-chk");Ln?.addEventListener("change",()=>{if(Ln.checked)r.add(g.id);else{r.delete(g.id);let we=n.indexOf(g.id);we!==-1&&n.splice(we,1)}W(),R()}),ce.querySelector(".lv-store-pin-btn")?.addEventListener("click",we=>{we.stopPropagation();let pe=n.indexOf(g.id);pe!==-1?n.splice(pe,1):n.length>=5?(n[4]=g.id,r.add(g.id),d(`常驻槽位已满，已将【${g.label}】替换至第 5 项`,1800,"info","块助手")):(n.push(g.id),r.add(g.id)),W(),R()});let _n=ce.querySelector(".lv-store-goto-market-btn");_n?.addEventListener("click",async we=>{we.preventDefault(),we.stopPropagation();let pe=_n.getAttribute("data-plugin-name")||"第三方插件";await Le(pe)?d(`已复制【${pe}】至剪贴板，请在「设置 → 集市 → 插件」中粘贴搜索安装`,3e3,"info","块助手"):d(`请在集市中搜索安装【${pe}】`,2500,"info","块助手")});let tn=ce.querySelector(".lv-store-custom-del-btn");tn?.addEventListener("click",async we=>{we.preventDefault(),we.stopPropagation();let pe=tn.getAttribute("data-action-id"),Xe=tn.getAttribute("data-action-label")||"自定义动作";if(pe&&await rn("删除自定义动作",`确定要彻底删除自定义动作【${Xe}】吗？`)){let $r=ot().filter(Hr=>Hr.id!==pe);qt($r),he.delete(pe),r.delete(pe);let Sn=n.indexOf(pe);Sn!==-1&&n.splice(Sn,1),W(),R(),d(`已彻底删除自定义动作【${Xe}】`,2e3,"info","块助手")}}),ge.appendChild(ce)})},W=()=>{let m=ne.querySelector(".lv-store-summary-text");if(m){let y=n.length>=5?'<span style="font-size: 10px; padding: 1px 6px; border-radius: 4px; background: rgba(245, 158, 11, 0.15); color: #d97706; font-weight: 600; margin-left: 4px;">满额 5/5</span>':"";m.innerHTML=`已启用 ${r.size} 项 · 常驻优先 ${n.length}/5 槽${y}`}te(),D(),me()},me=()=>{ve.innerHTML="",C.forEach(m=>{let y=0;m.id==="ready"?y=u.filter(H=>H.installed!==!1).length:m.id==="uninstalled"?y=u.filter(H=>H.installed===!1).length:m.id==="pinned"?y=n.filter(H=>u.find(le=>le.id===H)?.installed!==!1).length:y=u.filter(H=>H.installed!==!1&&A(H,m.id)).length;let g=s.createElement("button");g.type="button";let v=a===m.id;g.style.cssText=`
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
                `,g.innerHTML=`<span>${j(m.glyph)}</span><span>${j(m.label)}</span><span style="font-size: 10.5px; opacity: 0.72; padding: 1px 5px; border-radius: 999px; background: rgba(0,0,0,0.06);">${y}</span>`,g.addEventListener("click",()=>{a=m.id,me(),R()}),ve.appendChild(g)})};w.appendChild(_),w.appendChild(T),w.appendChild(ee),S.appendChild(q),S.appendChild(B),S.appendChild(x),S.appendChild(J),w.appendChild(S),w.appendChild(ge),w.appendChild(ne),I.appendChild(w);let X=()=>{if(typeof c<"u"&&c.visualViewport){let m=c.visualViewport.height;w.style.maxHeight=`${Math.min(m-20,860)}px`}};typeof c<"u"&&c.visualViewport&&c.visualViewport.addEventListener("resize",X);let Ye=null,Ce=()=>{try{Ye?.()}catch{}Ye=null,typeof c<"u"&&(c.visualViewport&&c.visualViewport.removeEventListener("resize",X),c.removeEventListener("lv-block-assistant-toggle",O)),typeof s<"u"&&s.removeEventListener("keydown",qe,!0);try{I.remove()}catch{}};Ye=Ke.push({id:"lv-block-action-store-mask",type:"dialog",dismiss:()=>l?(l="",de.value="",b.style.display="none",R(),"keep"):(Ce(),!0)});let qe=m=>{if(m.altKey&&(m.key==="ArrowLeft"||m.key==="ArrowRight")){m.preventDefault(),m.stopPropagation();let y=C.map(v=>v.id),g=y.indexOf(a);if(g!==-1){let v=m.key==="ArrowRight"?(g+1)%y.length:(g-1+y.length)%y.length;a=y[v]||"ready",me(),R()}}};typeof s<"u"&&s.addEventListener("keydown",qe,!0),_.querySelector(".lv-store-close-btn")?.addEventListener("click",Ce);let _e=!1;I.addEventListener("pointerdown",m=>{_e=m.target!==I}),I.addEventListener("pointercancel",()=>{_e=!1}),I.addEventListener("pointerup",()=>{$e(()=>{_e=!1},0)}),I.addEventListener("click",m=>{let y=_e;_e=!1,!y&&m.target===I&&Ce()});let de=q.querySelector(".lv-store-search-input"),b=q.querySelector(".lv-store-search-clear"),V=!1;de.addEventListener("compositionstart",()=>{V=!0}),de.addEventListener("compositionend",()=>{V=!1,l=de.value,b.style.display=l?"inline-flex":"none",R()}),de.addEventListener("input",()=>{V||(l=de.value,b.style.display=l?"inline-flex":"none",R())}),b?.addEventListener("click",()=>{l="",de.value="",b.style.display="none",de.focus(),R()}),q.querySelectorAll(".lv-store-status-btn").forEach(m=>{m.addEventListener("click",()=>{let y=m.getAttribute("data-status");y&&(i=y,q.querySelectorAll(".lv-store-status-btn").forEach(g=>{let v=g.getAttribute("data-status")===y;g.style.border=v?"1px solid var(--b3-theme-primary, #6366f1)":"1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",g.style.background=v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 12%, transparent)":"var(--b3-theme-surface)",g.style.color=v?"var(--b3-theme-primary, #6366f1)":"inherit",g.style.fontWeight=v?"600":"normal"}),R())})});let ue={"all-star":{label:"黄金全能",enabled:[...nt],pinned:[...tt]},exam:{label:"考研备考",enabled:["edit-card-qa","make-cloze","make-occlusion","make-superblock-card","add-to-deck","to-exam-question","exam-ai-generate","bind-checkin-item","copy-block-ref"],pinned:["edit-card-qa","make-cloze","to-exam-question"]},writing:{label:"写作研读",enabled:["focus-block","copy-embed-ref","toggle-block-fold","morph-block-type","copy-block-ref","copy-plain-text","to-glean-library","capture-quote-common","plugin-pangu-spacing","plugin-convert-punctuation"],pinned:["focus-block","capture-quote-common","copy-plain-text"]},org:{label:"结构排版",enabled:["copy-embed-ref","toggle-block-fold","native-move-up","native-move-down","duplicate-block","community-mindmap","plugin-table-format"],pinned:["copy-embed-ref","native-move-up","native-move-down"]},minimal:{label:"极简原生",enabled:["focus-block","copy-block-ref","copy-plain-text"],pinned:["focus-block","copy-plain-text"]}},N=m=>{B.querySelectorAll(".lv-store-preset-btn").forEach(y=>{let v=y.getAttribute("data-preset")===m;y.style.borderColor=v?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",y.style.background=v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 14%, transparent)":"var(--b3-theme-surface)",y.style.color=v?"var(--b3-theme-primary, #6366f1)":"inherit",y.style.fontWeight=v?"600":"normal"})};B.querySelectorAll(".lv-store-preset-btn").forEach(m=>{m.addEventListener("click",()=>{let y=m.getAttribute("data-preset"),g=y?ue[y]:null;g&&(r=new Set(g.enabled),n=[...g.pinned],f=y||"",N(f),W(),R(),d(`已应用【${g.label}】场景预设`,1800,"info","块助手"))})}),B.querySelector(".lv-store-select-all-btn")?.addEventListener("click",()=>{let m=u.filter(y=>y.installed!==!1&&A(y,a));m.forEach(y=>r.add(y.id)),W(),R(),d(`已启用当前分类下的【${m.length}】项动作`,1600,"info","块助手")}),B.querySelector(".lv-store-unselect-all-btn")?.addEventListener("click",()=>{let m=u.filter(y=>y.installed!==!1&&A(y,a));m.forEach(y=>{r.delete(y.id);let g=n.indexOf(y.id);g!==-1&&n.splice(g,1)}),W(),R(),d(`已停用当前分类下的【${m.length}】项动作`,1600,"info","块助手")}),B.querySelector(".lv-store-export-btn")?.addEventListener("click",async()=>{let m={version:1,enabledActionIds:Array.from(r),pinnedActionIds:n,customActions:ot(),exportedAt:new ye().toISOString()};await Le(JSON.stringify(m,null,2))?d("已复制块助手装配配置至剪贴板",2e3,"info","块助手"):d("复制失败，请检查剪贴板权限",2e3,"error","块助手")}),B.querySelector(".lv-store-import-btn")?.addEventListener("click",async()=>{let m=await Pn("导入块助手装配配置","请粘贴导出的块助手装配配置 (JSON)：");if(m)try{let y=JSON.parse(m.trim());if(y&&typeof y=="object"&&(Array.isArray(y.enabledActionIds)||Array.isArray(y.pinnedActionIds))){let g=Array.isArray(y.enabledActionIds)?y.enabledActionIds:Array.from(r),v=Array.isArray(y.pinnedActionIds)?y.pinnedActionIds:n;if(r=new Set(g),n=[...v].slice(0,5),Array.isArray(y.customActions)&&y.customActions.length>0){let H=ot(),le=new Set(H.map(ie=>ie.id)),xe=0;for(let ie of y.customActions)if(!(!ie||!ie.id||!ie.label)){if(ie.actionType==="script"){xe++;continue}(ie.actionType==="prefix-suffix"||ie.actionType==="attr")&&!le.has(ie.id)&&(H.push(ie),Jt(ie))}qt(H),xe>0&&d(`已自动过滤 ${xe} 个高危 JS 脚本动作（Wave 1C 已清退）`,2400,"info","块助手")}W(),R(),d("已成功导入块助手装配配置",2e3,"info","块助手")}else d("配置格式不符合规范",2e3,"error","块助手")}catch{d("JSON 解析失败，请检查输入",2e3,"error","块助手")}});let Y=B.querySelector(".lv-store-custom-toggle-btn"),K=x.querySelector(".lv-custom-type"),Q=x.querySelector(".lv-custom-param-box");Y?.addEventListener("click",()=>{let m=x.style.display==="none";x.style.display=m?"flex":"none"}),x.querySelector(".lv-custom-close-btn")?.addEventListener("click",()=>{x.style.display="none"}),K?.addEventListener("change",()=>{let m=K.value;m==="prefix-suffix"?Q.innerHTML=`
                    <input type="text" class="lv-custom-prefix" placeholder="前缀 (如: * [ ] )" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-suffix" placeholder="后缀" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `:m==="attr"&&(Q.innerHTML=`
                    <input type="text" class="lv-custom-attr-key" placeholder="属性名 (如: custom-tag)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-attr-val" placeholder="属性值 (如: 重要)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `)}),x.querySelector(".lv-custom-test-btn")?.addEventListener("click",async()=>{let m=K.value,y=x.querySelector(".lv-custom-prefix")?.value||"",g=x.querySelector(".lv-custom-suffix")?.value||"",v=x.querySelector(".lv-custom-attr-key")?.value||"",H=x.querySelector(".lv-custom-attr-val")?.value||"",le=Ve(),xe=le?.querySelector(".protyle-wysiwyg [data-node-id]:focus-within")||le?.querySelector(".protyle-wysiwyg--select[data-node-id]")||le?.querySelector(".protyle-wysiwyg > [data-node-id]")||s.querySelector(".protyle-wysiwyg [data-node-id]:focus-within, .protyle-wysiwyg--select[data-node-id], .protyle-wysiwyg > [data-node-id]");if(!(xe?.getAttribute("data-node-id")||"")){d("未在当前编辑器中找到活动块供试运行",2e3,"info","块助手");return}try{if(m==="prefix-suffix"){let ce=re(xe);d(`[试运行模拟] 结果: "${y}${ce.slice(0,24)}${g}" (预演成功)`,2600,"info","块助手")}else if(m==="attr"){if(!v){d("请输入要写入的属性名",2e3,"info","块助手");return}d(`[试运行模拟] 将在块上写入属性 ${v}="${H||"1"}"`,2600,"info","块助手")}}catch(ce){d(`试运行报错: ${Dt(ce,"试运行未通过")}`,2600,"error","块助手")}}),x.querySelector(".lv-custom-save-btn")?.addEventListener("click",()=>{let m=x.querySelector(".lv-custom-name")?.value?.trim(),y=x.querySelector(".lv-custom-glyph")?.value?.trim()||"⚡",g=x.querySelector(".lv-custom-subtitle")?.value?.trim()||"自定义块动作",v=x.querySelector(".lv-custom-group")?.value||"organization",le=K.value==="attr"?"attr":"prefix-suffix";if(!m){d("请输入自定义动作名称",2e3,"info","块助手");return}let xe=(x.querySelector(".lv-custom-attr-key")?.value||"").trim(),ie=xe?/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(xe)?xe:`custom-${xe.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`:"",ce={id:`custom-act-${ye.now()}`,label:m,glyph:y,subtitle:g,group:v,actionType:le,prefix:x.querySelector(".lv-custom-prefix")?.value,suffix:x.querySelector(".lv-custom-suffix")?.value,attrKey:ie,attrValue:x.querySelector(".lv-custom-attr-val")?.value,createdAt:ye.now()},Pt=ot();Pt.push(ce),qt(Pt),Jt(ce),r.add(ce.id),x.style.display="none",W(),R(),d(`已成功创建自定义动作【${m}】并加入资产库`,2200,"info","块助手")}),ne.querySelector(".lv-store-scan-btn")?.addEventListener("click",()=>{vt(!0),d(`已重新探测运行环境，当前可用动作总数: ${he.size}`,2e3,"info","块助手"),me(),R()}),ne.querySelector(".lv-store-reset-btn")?.addEventListener("click",()=>{r=new Set(nt),n=[...tt],o=Ie,f="all-star",N("all-star");try{typeof ae<"u"&&ae.removeItem("lv_cards_block_action_usage")}catch{}W(),R(),d("已恢复推荐默认预设，并重置动作使用频次学习",2e3,"info","块助手")}),ne.querySelector(".lv-store-save-btn")?.addEventListener("click",()=>{let m={version:1,enabledActionIds:Array.from(r),pinnedActionIds:n,doubleClickActionId:o};Tt(m),t?.onConfigChange?.(m);try{typeof c<"u"&&c.dispatchEvent(new Ze("lv-block-action-config-changed",{detail:m}))}catch{}Ce(),d(`块助手资产库配置已保存（已启用 ${r.size} 项，常驻 ${n.length} 项）`,2200,"info","块助手")}),s.body.appendChild(I),te(),D(),me(),R()},En="lv_ba_action_usage_v1",br=10,An=()=>{try{let t=ae?.getItem(En),e=t?JSON.parse(t):null;return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}catch{return{}}},gr=t=>{try{let e=An();e[t]=(Number(e[t])||0)+1,ae?.setItem(En,JSON.stringify(e))}catch{}},mr=(t,e)=>{if(!s||typeof s.querySelectorAll!="function")return[t];try{let n=e?.closest?.(".protyle")||Ve()||s,a=Array.from(n.querySelectorAll(".protyle-wysiwyg--select[data-node-id]")).map(i=>i.getAttribute("data-node-id")||"").filter(Boolean);if(a.length>1)return a.includes(t)?a:[t,...a]}catch{}return[t]},yr=(t,e,r)=>{if(!fe()||typeof s>"u"||!s.body||e&&Ne(e))return;let n=e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:P(t)||e;if(n&&Ne(n))return;Ht(),ut(".lv-bam, .lv-bam-mobile-mask");let o=oe(),a=lt(t,n),i=a.blockId||t,l=mr(i,n),f=l.length>1,u=o.getPinnedActions(!1,a).filter(b=>b.installed!==!1),p=new Set(u.map(b=>b.id)),C=o.getEnabledActions(!1,a).filter(b=>b.installed!==!1&&!p.has(b.id)),A=[...u,...C],z=A.some(b=>b.id==="toggle-block-fold"),I=A.some(b=>b.id==="duplicate-block"),w=A.filter(b=>!(z&&b.id==="toggle-fold-block"||I&&b.id==="native-clone-block"||f&&b.singleOnly)),_=An(),M=b=>[...b].sort((V,ue)=>(Number(_[ue.id])||0)-(Number(_[V.id])||0)),L=new Set(w.filter(b=>p.has(b.id)&&!b.destructive).map(b=>b.id)),h=w.filter(b=>L.has(b.id)),E=w.filter(b=>b.destructive===!0),O=w.filter(b=>!L.has(b.id)&&!b.destructive),T=M(O.filter(b=>b.sourceType==="native"||b.group==="native"||b.group==="organization"||b.group==="clipboard")),$=M(O.filter(b=>!(b.sourceType==="native"||b.group==="native"||b.group==="organization"||b.group==="clipboard"))),G=typeof c<"u"&&c.innerWidth||1200,D=typeof c<"u"&&c.innerHeight||800,ee=!1;try{ee=typeof c<"u"&&typeof c.matchMedia=="function"?!!c.matchMedia("(pointer: coarse)")?.matches:!1}catch{}let te=G<=640||ee||Fe(),S=h.length+T.length+$.length+E.length,q=!te&&S>br,B=null,x=s.createElement("div");x.className=te?"lv-bam lv-bam--mobile-sheet":q?"lv-bam lv-bam--dense":"lv-bam",x.setAttribute("role","menu"),x.setAttribute("data-block-id",t),x.setAttribute("data-readonly",a.isReadOnly?"true":"false"),x.setAttribute("data-density",q?"command":"focus"),f&&x.setAttribute("data-batch-count",String(l.length));let J=s.createElement("div");J.className="lv-bam__header";let ve=f?`批量操作 (${l.length} 块)`:a.isCard?"块助手 · 已制卡":"块助手";J.innerHTML=`<span>${j(ve)}</span>${a.isReadOnly?'<span class="lv-bam__readonly-tag">只读</span>':""}`,x.appendChild(J);let ge=null,ne=null,R=()=>{if(ne!==null&&typeof et=="function"){try{et(ne)}catch{}ne=null}try{ge?.()}catch{}ge=null;try{x.remove()}catch{}try{B?.remove()}catch{}typeof s<"u"&&(s.removeEventListener("keydown",X,!0),s.removeEventListener("mousedown",Ye,!0),s.removeEventListener("scroll",Ce,!0)),typeof c<"u"&&typeof c.removeEventListener=="function"&&(c.removeEventListener("scroll",Ce,!0),c.removeEventListener("resize",Ce))},W=()=>{if(te){x.style.left="0px",x.style.right="0px",x.style.bottom="0px",x.style.top="auto";return}let b=typeof c<"u"&&c.innerWidth||1200,V=typeof c<"u"&&c.innerHeight||800,ue=Math.max(240,Math.min(q?500:340,Number(x.offsetWidth)||(q?460:280))),N=Math.max(180,Math.min(Math.round(V*.68),Number(x.offsetHeight)||320)),Y=80,K=80;try{let Q=e&&typeof e.getBoundingClientRect=="function"?e:n;if(Q&&typeof Q.getBoundingClientRect=="function"){let m=Q.getBoundingClientRect(),v=!!(Q?.closest?.("#lv-shared-block-capsule")||Q?.id==="lv-shared-block-capsule")||m.left+ue>b-12?m.right-ue:m.left;K=Math.max(12,Math.min(b-ue-12,v)),m.bottom+6+N<=V-12?Y=Math.max(12,m.bottom+6):m.top-N-6>=12?Y=m.top-N-6:Y=Math.max(12,Math.min(V-N-12,m.bottom+6))}}catch{}x.style.top=`${Math.round(Y)}px`,x.style.left=`${Math.round(K)}px`},me=b=>{if(R(),a.isReadOnly&&!cn(b)){d("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手");return}gr(b.id),Promise.resolve(b.execute(i,a,f?l:void 0)).catch(()=>{})},X=b=>{if(b.isComposing||b.keyCode===229)return;if(b.key==="Escape"){b.preventDefault(),R();return}if(!b.ctrlKey&&!b.altKey&&!b.metaKey&&/^[1-9]$/.test(b.key)){let N=Number(b.key)-1,Y=Array.from(x.querySelectorAll(".lv-bam__quick-btn")),K=Y.length>0?Y:Array.from(x.querySelectorAll(".lv-bam-item"));if(K[N]){b.preventDefault(),b.stopPropagation(),K[N].click();return}}let V=b.key==="ArrowDown"||b.key==="ArrowUp",ue=q&&(b.key==="ArrowRight"||b.key==="ArrowLeft");if(V||ue){b.preventDefault();let N=Array.from(x.querySelectorAll(".lv-bam-item"));if(N.length===0)return;let Y=s.activeElement,K=N.indexOf(Y),Q=0;b.key==="ArrowRight"?Q=Math.min(N.length-1,K<0?0:K+1):b.key==="ArrowLeft"?Q=Math.max(0,K<=0?0:K-1):b.key==="ArrowDown"?Q=K<0?0:(K+1)%N.length:Q=K<=0?N.length-1:(K-1+N.length)%N.length,N[Q]?.focus?.({preventScroll:!0});return}if(b.key==="Enter"){let N=s.activeElement;N&&He(x,N)&&N.classList?.contains?.("lv-bam-item")&&(b.preventDefault(),N.click())}},Ye=b=>{b.target&&!He(x,b.target)&&(b.target?.closest?.('#lv-shared-block-capsule [data-role="capsule-trigger"]')&&r?.onClosedByTrigger?.(),R())},Ce=b=>{if(b&&b.type==="scroll"&&b.target&&He(x,b.target))return;if(b?.type==="resize"&&te){W();return}let V=e&&typeof e.getBoundingClientRect=="function"?e:n;if(!(b?.type!=="resize"&&V&&V.isConnected!==!1&&typeof V.getBoundingClientRect=="function"&&typeof Re=="function")){R();return}ne===null&&(ne=Re(()=>{if(ne=null,!!x.isConnected){try{let N=V.getBoundingClientRect(),Y=typeof c<"u"&&c.innerHeight||800;if(!N||N.width<=0||N.height<=0||N.bottom<0||N.top>Y){R();return}}catch{R();return}W()}}))};if(ge=Ke.push({id:"lv-builtin-bam-menu",type:"menu",dismiss:()=>(R(),!0)}),te){B=s.createElement("div"),B.className="lv-bam-mobile-mask",B.setAttribute("aria-hidden","true");let b=V=>{V.preventDefault(),V.stopPropagation(),R()};B.addEventListener("mousedown",b),B.addEventListener("touchend",b),B.addEventListener("click",b)}let qe=(b,V,ue,N=!1)=>{let Y=s.createElement("div");Y.className=N?"lv-bam-group-header lv-bam-group-header--danger":"lv-bam-group-header",Y.setAttribute("data-group",V),Y.textContent=q?`${b} (${ue})`:b,x.appendChild(Y)},_e=(b,V,ue=!1)=>{let N=q&&!ue,Y=N?s.createElement("div"):x;N&&(Y.className="lv-bam__grid");for(let K of b){let Q=s.createElement("button");Q.type="button",Q.className=K.destructive?"lv-bam-item lv-bam-item--danger":"lv-bam-item",Q.setAttribute("role","menuitem"),Q.setAttribute("data-action-id",K.id),K.destructive&&Q.setAttribute("data-danger","true"),V&&Q.setAttribute("data-pinned","true");let m=typeof K.getDynamicLabel=="function"?K.getDynamicLabel(a):K.label;N&&K.subtitle&&(Q.title=K.subtitle);let y=V?'<span class="lv-bam-badge lv-bam-badge--pinned">⭐ 优先</span>':K.badgeText?`<span class="lv-bam-badge" style="font-size:10px;color:var(--b3-theme-on-surface-light,#6c6c6c);flex-shrink:0;">${j(K.badgeText)}</span>`:"",g=!N&&K.subtitle?`<span class="lv-bam__item-sub">${j(K.subtitle)}</span>`:"";Q.innerHTML=`<span>${j(K.glyph||"⚡")}</span><span class="lv-bam__item-main"><span class="lv-bam__item-title">${j(m)}</span>${g}</span>${y}`,Q.addEventListener("click",v=>{v.stopPropagation(),me(K)}),Y.appendChild(Q)}N&&x.appendChild(Y)};if(h.length>0){let b=s.createElement("div");b.className="lv-bam__quick-bar",h.slice(0,9).forEach((V,ue)=>{let N=s.createElement("button");N.type="button",N.className="lv-bam__quick-btn",N.setAttribute("data-action-id",V.id);let Y=typeof V.getDynamicLabel=="function"?V.getDynamicLabel(a):V.label;N.innerHTML=`${te?"":`<span class="lv-bam__kbd-num">${ue+1}</span>`}<span>${j(V.glyph||"⚡")}</span><span>${j(Y)}</span>`,N.addEventListener("click",K=>{K.stopPropagation(),me(V)}),b.appendChild(N)}),x.appendChild(b),qe("⭐ 优先常驻","pinned",h.length),_e(h,!0)}if(T.length>0){if(h.length>0){let b=s.createElement("div");b.className="lv-bam-divider",b.setAttribute("role","separator"),x.appendChild(b)}qe("原生块操作","native",T.length),_e(T,!1)}if($.length>0){if(h.length>0||T.length>0){let b=s.createElement("div");b.className="lv-bam-divider",b.setAttribute("role","separator"),x.appendChild(b)}qe("生态增强","ecosystem",$.length),_e($,!1)}if(E.length>0){let b=s.createElement("div");b.className="lv-bam-divider lv-bam-divider--danger",b.setAttribute("role","separator"),x.appendChild(b),qe("⚠️ 危险操作","danger",E.length,!0),_e(E,!1,!0)}let de=s.createElement("button");if(de.type="button",de.className="lv-bam-store-btn",de.style.cssText="margin-top:4px;padding:6px 8px;border:none;border-top:1px solid var(--b3-border-color,rgba(128,128,128,0.16));background:transparent;color:var(--b3-theme-on-surface-light,#6c6c6c);cursor:pointer;text-align:left;font-size:11px;width:100%;box-sizing:border-box;display:flex;align-items:center;gap:6px;flex-shrink:0;",de.textContent="📦 资产库 · 定制动作与双击快捷操作…",de.addEventListener("click",b=>{b.stopPropagation(),R(),o.openStoreDialog()}),x.appendChild(de),!te){let b=s.createElement("div");b.className="lv-bam__footer",b.innerHTML=`<span>↑↓${q?"←→":""} 选择 · 1~9 直达 · Enter 确认 · Esc 关闭</span>`,x.appendChild(b)}typeof s<"u"&&typeof s.addEventListener=="function"&&(s.addEventListener("keydown",X,!0),s.addEventListener("mousedown",Ye,!0),s.addEventListener("scroll",Ce,!0)),typeof c<"u"&&typeof c.addEventListener=="function"&&(c.addEventListener("scroll",Ce,!0),c.addEventListener("resize",Ce)),B&&s.body.appendChild(B),s.body.appendChild(x),W()},Tn=async(t,e)=>{let r=Oe(je().doubleClickActionId);if(!fe())return{ok:!1,status:"master_switch_disabled",actionId:r};if(!r||r===Ee)return{ok:!1,status:"double_click_disabled",actionId:Ee};let n=e&&typeof e.blockId=="string"?e:lt(t,e||void 0);vt();let o=he.get(r);return!o||o.installed===!1?{ok:!1,status:"action_unavailable_or_uninstalled",actionId:r}:o.destructive||o.id==="delete-block"||o.id==="cut-block"?{ok:!1,status:"destructive_blocked",actionId:r}:n.isReadOnly&&!cn(o)?(d("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手"),{ok:!1,status:"readonly_blocked",actionId:r}):k.isActionAllowedForSnapshot(o,n)?(await o.execute(n.blockId||t,n),{ok:!0,status:"executed",actionId:r}):(d(`当前块不支持「${o.label}」`,1800,"info","块助手"),{ok:!1,status:"context_filtered_unavailable",actionId:r})},xt="/data/storage/petal/lv-kit-prefs.json",Yt=()=>(typeof k.getBaSharedState=="function"?k.getBaSharedState():null)||{},hr=async()=>{try{let t=null;if(typeof kt=="function")try{let e=await kt("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:xt})});if(e&&(e.status===200||e.status===void 0&&e.ok!==!1)){let r=null;if(typeof e.text=="function"){let n=await e.text();if(n)try{r=JSON.parse(n)}catch{}}else if(typeof e.json=="function")try{r=await e.json()}catch{}if(r&&typeof r=="object"&&!Array.isArray(r))if(typeof r.code=="number")if(r.code===0&&r.data){let n=typeof r.data=="string"?JSON.parse(r.data):r.data;n&&typeof n=="object"&&(t=n)}else r.version===1&&(t=r);else t=r}}catch{}if(!t&&typeof F=="function")try{let e=await F("/api/file/getFile",{path:xt});if(e&&e.code===0&&e.data){let r=typeof e.data=="string"?JSON.parse(e.data):e.data;r&&typeof r=="object"&&!Array.isArray(r)&&(t=r)}}catch{}return!t||typeof t!="object"||Array.isArray(t)||t.version!==1&&typeof t.blockAssistantEnabled!="boolean"&&!t.ecosystemToggles?null:t}catch{return null}},vr=async t=>{try{let e=JSON.stringify(t,null,2);if(typeof FormData<"u"&&typeof Blob<"u"&&typeof kt=="function"){let r=new FormData;r.append("path",xt),r.append("isDir","false"),r.append("file",new Blob([e],{type:"application/json"}),"lv-kit-prefs.json");let n=await kt("/api/file/putFile",{method:"POST",body:r});return!(n&&n.ok===!1)}if(typeof F=="function")return(await F("/api/file/putFile",{path:xt,file:e,isDir:!1}))?.code===0}catch{}return!1},xr=async()=>{let t=Yt();if(t.prefsWriteInFlight){t.prefsWriteNeedsResync=!0;return}t.prefsWriteInFlight=!0;try{do{t.prefsWriteNeedsResync=!1;let e=fe(),r={...Lt(),blockAssistant:e};await vr({version:1,blockAssistantEnabled:e,ecosystemToggles:r,updatedAt:ye.now()})}while(t.prefsWriteNeedsResync)}catch{}finally{t.prefsWriteInFlight=!1}},kr=t=>{if(typeof c>"u")return;let e=Yt();e.prefsWriteTimer!==null&&e.prefsWriteTimer!==void 0||(e.prefsWriteTimer=$e(()=>{e.prefsWriteTimer=null,xr()},0))},Cn=async()=>{if(typeof c>"u")return;let t=Yt();if(t.prefsSynced)return;if(t.prefsSyncPromise)return await t.prefsSyncPromise;let e=(async()=>{let r=Number(t.writeEpoch||0);if(r>0){t.prefsSynced=!0;return}let n=await hr();t.prefsSynced=!0;let o=Number(t.writeEpoch||0);if(o!==r||o>0||!n)return;let a=ae||k.getSafeLocalStorage?.()||null,i=typeof n.blockAssistantEnabled=="boolean"?n.blockAssistantEnabled:typeof n.ecosystemToggles?.blockAssistant=="boolean"?n.ecosystemToggles.blockAssistant:null,l=!1;if(n.ecosystemToggles&&typeof n.ecosystemToggles=="object"&&!Array.isArray(n.ecosystemToggles)&&!!!a?.getItem("lv_ecosystem_toggles_v1")){let u=Lt(),p={...u,...n.ecosystemToggles,aiSharedKeyAllowedPlugins:{...u.aiSharedKeyAllowedPlugins||{},...n.ecosystemToggles.aiSharedKeyAllowedPlugins&&typeof n.ecosystemToggles.aiSharedKeyAllowedPlugins=="object"?n.ecosystemToggles.aiSharedKeyAllowedPlugins:{}}};typeof i=="boolean"&&(p.blockAssistant=i);try{a?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(p))}catch{}at("lv_ecosystem_toggles_v1");try{k.applyEcosystemToggleSideEffects?.(p)}catch{}try{c.dispatchEvent?.(new Ze("lv-ecosystem-toggles-changed",{detail:p}))}catch{}l=!0}if(i===!1){try{a?.setItem("lv_block_assistant_enabled_v1","false")}catch{}t.cachedEnabled=!1,t.noExplicitLs=!1;try{let f=a?.getItem("lv_ecosystem_toggles_v1");if(f){let u=JSON.parse(f);u&&typeof u=="object"&&u.blockAssistant!==!1&&(u.blockAssistant=!1,a?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(u)))}}catch{}at("lv_ecosystem_toggles_v1"),t.cachedEnabled=!1;try{oe().dispose()}catch{}$t();try{c.dispatchEvent?.(new Ze("lv-block-assistant-toggle",{detail:{enabled:!1}}))}catch{}}else if(i===!0){if(!!t.noExplicitLs||(a?a.getItem("lv_block_assistant_enabled_v1")===null:!1)){try{a?.setItem("lv_block_assistant_enabled_v1","true")}catch{}t.cachedEnabled=!0,t.noExplicitLs=!1;try{let u=a?.getItem("lv_ecosystem_toggles_v1");if(u){let p=JSON.parse(u);p&&typeof p=="object"&&p.blockAssistant!==!0&&(p.blockAssistant=!0,a?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(p)))}}catch{}at("lv_ecosystem_toggles_v1"),t.cachedEnabled=!0,gn();try{c.dispatchEvent?.(new Ze("lv-block-assistant-toggle",{detail:{enabled:!0}}))}catch{}}}else l&&at("lv_ecosystem_toggles_v1")})();t.prefsSyncPromise=e;try{await e}finally{t.prefsSyncPromise===e&&(t.prefsSyncPromise=null)}};if(typeof c<"u")try{Cn()}catch{}return{version:$n,LV_KIT_PREFS_FILE_PATH:xt,syncPrefsFromDisk:Cn,savePrefsToDisk:kr,BLOCK_MORPH_TARGETS:Qe,extractCoreMarkdown:Kt,detectCurrentBlockType:Ft,isBlockOrProtyleReadOnly:Z,isFlashcardBlockElement:dn,buildBlockSnapshot:lt,safeTransformBlockMarkdown:Rt,getPureBlockMarkdown:ct,morphBlockTypeTo:Wt,openBlockTypeMorphPicker:mn,initCuratedActions:vn,scanPlugins:vt,openStoreDialog:fr,openUniqueBamMenu:yr,executeDoubleClickActionInternal:Tn,readStoreConfigFromStorage:je,writeStoreConfigToStorage:Tt,resetStoreConfigToDefault:Nn,hasLegacyBlockAssistantCustomization:qn,normalizeBlockActionId:Nt,normalizeDoubleClickActionId:Oe,invalidateStoreConfigCache:()=>{Pe=null},syncSharedCapsuleState:gn,teardownSharedCapsuleController:$t,unmountSharedCapsule:be,cancelPendingCapsuleSchedule:Te,refreshCapsuleInternal:Zn,getSharedCapsuleStatus:er,handleAltBKeyDown:tr,registerBaNativeSlotsHost:Qn,unregisterBaNativeSlotsHost:Yn,notifyMenuClosedByTrigger:()=>{ht(),We=ye.now()},getScanCacheStatus:()=>({lastScanTime:It,scanCount:wn,fingerprint:Qt,ttlMs:xn})}}var Mn={protocol:210,init:Bn};try{if(typeof window<"u"){let k=window;k.__LV_KIT_CHUNKS__||(k.__LV_KIT_CHUNKS__={}),k.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=Mn}}catch{}var Kr=Mn;return qr(Fr);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
