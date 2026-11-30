/* lv-kit-ba-store v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var en=Object.defineProperty;var Br=Object.getOwnPropertyDescriptor;var Mr=Object.getOwnPropertyNames;var $r=Object.prototype.hasOwnProperty;var Hr=(x,c)=>{for(var s in c)en(x,s,{get:c[s],enumerable:!0})},Ir=(x,c,s,ne)=>{if(c&&typeof c=="object"||typeof c=="function")for(let _e of Mr(c))!$r.call(x,_e)&&_e!==s&&en(x,_e,{get:()=>c[_e],enumerable:!(ne=Br(c,_e))||ne.enumerable});return x};var Pr=x=>Ir(en({},"__esModule",{value:!0}),x);var Nr={};Hr(Nr,{createBaStoreChunk:()=>Ln,default:()=>Or});var zr=`:is(#lv-block-action-store-mask,#lv-block-ai-result-card,.lv-bam){--lv-ba-warn-text:#b45309;--lv-ba-ok-text:#047857;--lv-ba-info-text:#0284c7}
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
    background: transparent;
    border-color: transparent;
    box-shadow: none;
    padding: 2px;
    opacity: 0.32;
    transition: opacity 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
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
#lv-shared-block-capsule .lv-shared-ba-capsule__label,
#lv-shared-block-capsule .lv-shared-ba-capsule__quick-btn {
    display: none;
}
#lv-shared-block-capsule.lv-shared-ba-capsule:hover,
#lv-shared-block-capsule.lv-shared-ba-capsule:focus-within {
    opacity: 1;
    padding: 2px 6px;
    background: var(--b3-menu-background, var(--b3-theme-surface, #ffffff));
    border-color: var(--b3-border-color, rgba(128, 128, 128, 0.22));
    box-shadow: var(--b3-dialog-shadow, 0 4px 14px rgba(0, 0, 0, 0.12));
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
`;function Ln(x){let c=x.window,s=x.document,ne=x.localStorage,_e=x.navigator||(typeof globalThis<"u"?globalThis.navigator:void 0),ve=x.Date||globalThis.Date,kt=x.fetch,Ze=x.CustomEvent,$e=x.setTimeout,wt=x.clearTimeout,Re=x.requestAnimationFrame,et=x.cancelAnimationFrame,_n=x.PROTOCOL_VERSION??210,ze=x.safeNodeContains||((t,e)=>{if(!t||!e||typeof t!="object"||typeof e!="object")return!1;let r=t;if(typeof r.contains!="function")return!1;try{if(typeof Node=="function"){let n=t instanceof Node,o=e instanceof Node;if(n&&!o||!o&&typeof e.nodeType!="number")return!1}else if(typeof e.nodeType!="number")return!1;return!!r.contains(e)}catch{return!1}}),j=x.escapeHtml,Ke=x.lvSurfaceStack,Bn=x.getSharedLaunchpadRegistry,Fe=x.isMobileFrontend,d=x.showMessage,F=x.lvKernelPost,Mn=x.mountLvAiThinkingCard,Ve=x.queryActiveProtyle,tn=x.lvConfirm,$n=x.lvPrompt,Hn=x.openQuickWorkspaceConfig,pe=x.readBlockAssistantEnabled,In=x.setBlockAssistantEnabledInternal,It="lv_block_assistant_custom_actions_v1",Et="lv_block_assistant_store_v1",Pt="lv_block_action_store_v1",He=x.DEFAULT_DOUBLE_CLICK_ACTION_ID||"morph-block-type",we=x.DOUBLE_CLICK_ACTION_DISABLED||"none",tt=["morph-block-type","focus-block","copy-block-ref","toggle-block-fold","duplicate-block"],nt=["morph-block-type","focus-block","copy-embed-ref","toggle-block-fold","duplicate-block","native-move-up","native-move-down","insert-block-above","insert-block-below","cut-block","delete-block","copy-block-content","copy-block-ref","copy-plain-text","copy-block-id","edit-card-qa","make-cloze","make-occlusion","make-superblock-card","add-to-deck","to-exam-question","exam-ai-generate","to-glean-library","ghostreader-explain","capture-quote-common","contacts-interaction","bind-checkin-item","add-memo","copy-code-for-snippet","community-mindmap","plugin-pangu-spacing","plugin-convert-punctuation","plugin-database-attr","plugin-wordcount","plugin-table-format","plugin-toc-locate","plugin-mermaid-zoom"],nn=new Set(["plugin-code-run","plugin-calendar-event","plugin-kanban-card","plugin-card-toolbox-qa","plugin-dailynote-append","plugin-image-tools","custom-actions-script"]),zt=t=>{let e=String(t??"").trim();return e==="speedswitch-workbench"?"copy-code-for-snippet":e==="add-checkin-item"?"bind-checkin-item":e},Oe=t=>{let e=String(t??"").trim();if(!e)return He;if(e===we||e==="off"||e==="disabled")return we;let r=zt(e);return!r||nn.has(r)||r==="delete-block"||r==="cut-block"?He:r},At=t=>{let e=[];for(let r of t){let n=zt(r);!n||nn.has(n)||e.includes(n)||e.push(n)}return e},Ie=null,rt=t=>({...t,enabledActionIds:[...t.enabledActionIds],pinnedActionIds:[...t.pinnedActionIds]}),je=()=>{if(Ie!==null)return rt(Ie);let t=()=>({version:1,enabledActionIds:[...nt],pinnedActionIds:[...tt],doubleClickActionId:He});try{if(typeof ne>"u")return t();let r=ne.getItem(Et)||ne.getItem(Pt);if(!r){let o=t();return Ie=rt(o),o}let n=JSON.parse(r);if(n&&Array.isArray(n.enabledActionIds)&&Array.isArray(n.pinnedActionIds)){let o={...n,enabledActionIds:At(n.enabledActionIds),pinnedActionIds:At(n.pinnedActionIds),doubleClickActionId:Oe(n.doubleClickActionId)};return Ie=rt(o),o}}catch{}let e=t();return typeof ne<"u"&&(Ie=rt(e)),e},Tt=t=>{try{let e=je(),r={...t,version:typeof t.version=="number"?t.version:1,enabledActionIds:At(Array.isArray(t.enabledActionIds)?t.enabledActionIds:e.enabledActionIds),pinnedActionIds:At(Array.isArray(t.pinnedActionIds)?t.pinnedActionIds:e.pinnedActionIds),doubleClickActionId:t.doubleClickActionId!==void 0?Oe(t.doubleClickActionId):e.doubleClickActionId||He,updatedAt:ve.now()};Ie=rt(r),typeof ne<"u"&&(ne.setItem(Et,JSON.stringify(r)),typeof c<"u"&&c.dispatchEvent(new Ze("lv-block-action-store-updated",{detail:r})))}catch{}},Pn=()=>{let t={version:1,enabledActionIds:[...nt],pinnedActionIds:[...tt],doubleClickActionId:He};return Tt(t),t},zn=t=>{try{let e=JSON.parse(t.getItem(It)||"null");if(Array.isArray(e)&&e.length>0)return!0}catch{}for(let e of[Et,Pt])try{let r=JSON.parse(t.getItem(e)||"null");if(!r||typeof r!="object")continue;if(typeof r.updatedAt=="number"&&r.updatedAt>0||Array.isArray(r.pinnedActionIds)&&JSON.stringify(r.pinnedActionIds)!==JSON.stringify(tt)||Array.isArray(r.enabledActionIds)&&JSON.stringify(r.enabledActionIds)!==JSON.stringify(nt)||typeof r.doubleClickActionId=="string"&&r.doubleClickActionId&&r.doubleClickActionId!==He)return!0}catch{}try{let e=JSON.parse(t.getItem("lv_cards_block_action_usage")||"null");if(e&&typeof e=="object"&&!Array.isArray(e)&&Object.keys(e).length>0)return!0}catch{}return!1},ot=()=>{try{if(typeof ne>"u")return[];let t=ne.getItem(It);if(!t)return[];let e=JSON.parse(t);return Array.isArray(e)?e.filter(r=>r&&(r.actionType==="prefix-suffix"||r.actionType==="attr")):[]}catch{return[]}},Ot=t=>{try{typeof ne<"u"&&ne.setItem(It,JSON.stringify(t))}catch{}},at=t=>{(!t||t===Et||t===Pt)&&(Ie=null),x.invalidateBlockAssistantConfigCache?.(t)},be=x.sharedBlockActions,Ct=x.blockAssistantOwners,On=x.ensureNoticeKitAiHubMounted,ee=x.getCleanBlockText,Ne=x.isInsidePluginReviewOrPreviewSubtree,Pe=x.isExcludedBlockAssistElement,Nn=x.isInsideEditorZeroTouchSubtree||(()=>!1),rn=x.cleanupLegacyBlockAssistantDomResidues||(()=>{}),it=x.promoteListItemPrimaryAnchor||(t=>t||null),Lt=x.getLvEcosystemToggles||(()=>({})),on=x.isIsolatedSettingsOrChildWindow||(()=>!1),st=x.blockAssistantOpenFns||new Map,qn=x.blockAssistantBadgeProviders||new Map,an=x.getBlockAssistantLeader||(()=>null),sn=x.isReadOnlySafeBlockAction,I=x.queryBlockElementById,X=(t,e)=>{try{let r=typeof c<"u"?c:null;if(r?.siyuan?.isReadOnly===!0||r?.isReadOnly===!0||r?.siyuan?.config?.readonly===!0||r?.siyuan?.isPublish===!0)return!0;let n=e||(t?I(t):null),o=n?.closest?.(".protyle")||Ve();if(o&&(o.disabled===!0||o?.model?.editor?.protyle?.disabled===!0||o.getAttribute?.("data-readonly")==="true"||o.classList?.contains?.("protyle--readonly"))||n?.closest?.(".protyle-preview"))return!0;let a=A=>{if(!A)return!1;for(let E of["custom-sy-readonly","custom-siyuan-readonly"]){let P=A.getAttribute?.(E);if(P==="true"||P==="1")return!0}return!1},i=n?.closest?.(".protyle-wysiwyg")||o?.querySelector?.(".protyle-wysiwyg"),l=o?.querySelector?.(".protyle-title");for(let A of[n,i,o,l])if(a(A))return!0;if(Fe())return r?.siyuan?.mobile?.editor?.protyle?.disabled===!0;let f=typeof s<"u"?s.activeElement:null,u=!!(n?.getAttribute?.("contenteditable")==="true"||n?.isContentEditable===!0||n?.querySelector?.('[contenteditable="true"]')),p=!!(f&&ze(i,f)&&(f.getAttribute?.("contenteditable")==="true"||f.isContentEditable===!0));if(i?.getAttribute?.("contenteditable")==="false"&&!u&&!p||n?.getAttribute?.("contenteditable")==="false"&&!u&&!p)return!0}catch{}return!1},Rn=["custom-riff-decks","custom-riff-title","custom-lv-question","custom-lv-answer","custom-card-answer","custom-riff-answer"],ln=t=>{if(!t||typeof t.hasAttribute!="function")return!1;if(t.getAttribute?.("data-flashcard-source")==="true")return!0;for(let e of Rn)if(t.hasAttribute(e)){let r=t.getAttribute?.(e);if(r!=null&&String(r).trim()!=="")return!0}return!1},lt=(t,e)=>{let r=it(e||I(t)),n=r?.getAttribute?.("data-node-id")||t,o=r?.getAttribute?.("data-type")||"",a=r?.getAttribute?.("data-subtype")||"",i=o==="NodeHeading"?"heading":o==="NodeCodeBlock"?"code":o==="NodeMathBlock"?"math":o==="NodeTable"?"table":o==="NodeAttributeView"?"av":o==="NodeList"||o==="NodeListItem"?a==="t"?"task":a==="o"?"ordered-list":"list":o==="NodeBlockquote"?"quote":o==="NodeSuperBlock"?"superblock":o==="NodeDocument"?"document":"paragraph",l=ee(r),f=!!r?.querySelector?.("img"),u=!!r?.querySelector?.("svg"),p=!!(/^(mermaid|echarts|graphviz|plantuml)$/i.test(a)||r?.querySelector?.('[data-subtype="mermaid"], .language-mermaid')),A=ln(r),E=!!(r?.getAttribute?.("fold")==="1"||r?.getAttribute?.("data-fold")==="1"||r?.classList?.contains?.("protyle-wysiwyg--fold")),H=(r?.closest?.(".protyle")||Ve())?.querySelector?.(".protyle-wysiwyg")?.getAttribute?.("data-doc-id")||void 0;return{blockId:n,docId:H,blockKind:i,rawType:o,subtype:a,cleanText:l,hasText:l.length>0,hasImage:f,hasSvg:u,hasMermaid:p,isDocument:o==="NodeDocument",isCard:A,isAv:i==="av",isFolded:E,isReadOnly:X(n,r)}},ct=(t,e)=>er(t,e),Nt=(t,e)=>tr(t,e),qt=t=>nr(t),Rt=(t,e)=>rr(t,e),te=x.getBlockAssistantHub,dt=x.removeDetachedBodyPortalById,ut=x.removeDetachedBodyPortalsBySelector,pt=()=>st.has("siyuan-lv-cards")||!!(typeof s<"u"&&s.getElementById?.("lv-cards-floating-pill")),St="lv-shared-block-capsule",cn=120,Kn=280,Fn=650,Vn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><path d="M17.5 14v7M14 17.5h7" fill="none"/></svg>',ft=()=>{if(Fe()||(typeof c<"u"&&c.innerWidth||1200)<=768)return!0;try{return typeof c<"u"&&typeof c.matchMedia=="function"&&!!c.matchMedia("(pointer: coarse)")?.matches}catch{return!1}},ae=null,gt=null,Ue="",Be=null,Q=null,mt=!1,bt=null,yt=null,De=null,xe=null,Ee=!1,Kt=0,_t=null,We=0,ht=()=>{bt!==null&&(wt(bt),bt=null)},Ae=()=>{if(yt!==null&&(wt(yt),yt=null),De!==null){try{typeof et=="function"?et(De):wt(De)}catch{}De=null}Ee=!1,xe=null},fe=(t=!1)=>{if(ht(),ae){try{Nn(ae)||ae.remove()}catch{}t&&(ae=null,gt=null,Ue="")}t&&typeof s<"u"&&dt(St),Be=null,Q=null},Bt=()=>{if(Ae(),fe(!0),_t){try{_t()}catch{}_t=null}mt=!1},jn=t=>{if(!t||t.isConnected===!1||typeof t.closest=="function"&&t.closest(".fn__none"))return!1;if(typeof s<"u"&&s.body){let e=t,r=0;for(;e&&r<64;){if(e.isConnected===!1||e.classList?.contains?.("fn__none"))return!1;if(e===s.body)return!0;e=e.parentElement,r++}if(e!==s.body)return!1}return!0},Ge=t=>{if(!t)return null;let e=typeof t.width=="number"?t.width:typeof t.right=="number"&&typeof t.left=="number"?t.right-t.left:0,r=typeof t.height=="number"?t.height:typeof t.bottom=="number"&&typeof t.top=="number"?t.bottom-t.top:0,n=typeof t.top=="number"?t.top:0,o=typeof t.bottom=="number"?t.bottom:n+r,a=typeof t.left=="number"?t.left:0,i=typeof t.right=="number"?t.right:a+e;return{width:e,height:r,top:n,bottom:o,left:a,right:i}},dn=t=>{let e=Ge(t);if(!e)return!1;let r=typeof c<"u"&&c.innerHeight||900;return e.width>0&&e.height>0&&e.bottom>24&&e.top<r-24},Me=(t,e)=>{if(!t||typeof t.getAttribute!="function"||!jn(t)||!t.getAttribute("data-node-id")||t.getAttribute("data-type")==="NodeDocument"||t.id===St||t.classList?.contains?.("lv-shared-ba-capsule")||Pe(t)||Ne(t)||t.classList?.contains?.("protyle-title")||t.querySelector?.(":scope > .protyle-title__input"))return!1;if(e?.checkRect&&typeof t.getBoundingClientRect=="function")try{if(!dn(t.getBoundingClientRect()))return!1}catch{return!1}return!0},un=()=>Oe(je().doubleClickActionId),Un=()=>{if(ae)return ae;typeof s<"u"&&dt(St);let t=s.createElement("div");t.id=St,t.className="lv-shared-ba-capsule",t.setAttribute("data-lv-shared-capsule","true");let e=s.createElement("button");e.type="button",e.className="lv-shared-ba-capsule__trigger",e.setAttribute("data-role","capsule-trigger"),e.setAttribute("aria-label","小驴块助手"),e.innerHTML=Vn;let r=()=>{if(!pe()||pt())return;let n=Be,o=Q;if(!n||!o||!Me(o,{checkRect:!0})){fe(!1);return}te().openMenu(n,gt||o)};return e.addEventListener("mousedown",n=>{n.preventDefault(),n.stopPropagation()}),e.addEventListener("click",n=>{if(n.stopPropagation(),ht(),typeof s<"u"&&s.querySelector?.(".lv-bam")){ut(".lv-bam, .lv-bam-mobile-mask"),We=0;return}if(We>0&&ve.now()-We<400){We=0;return}if(un()===we){r();return}n.detail&&n.detail>=2||(bt=$e(()=>{bt=null,r()},180))}),e.addEventListener("dblclick",n=>{n.preventDefault(),n.stopPropagation(),ht(),We=0,ut(".lv-bam");let o=Be,a=Q;if(!o||!a||!Me(a,{checkRect:!0})){fe(!1);return}let i=lt(o,a);wn(o,i)}),t.appendChild(e),ae=t,gt=e,Ue="",t},Ft=t=>{let e=an();if(typeof s>"u"||!s.body||!pe()||Lt().blockAssistantAltBOnly===!0||on()||pt()||ft()||Ct.size===0&&!e||!Me(t)){fe(!1);return}let r=t.getAttribute("data-node-id")||"";if(!r){fe(!1);return}let n=X(r,t)?"true":"false";if(Be===r&&Q===t&&ae?.isConnected&&ae.parentElement===s.body&&ae.getAttribute?.("data-readonly")===n)return;let o=null;try{if(typeof t.getBoundingClientRect=="function"&&(o=Ge(t.getBoundingClientRect()),!dn(o))){fe(!1);return}}catch{fe(!1);return}let a=typeof c<"u"&&c.innerWidth||1200,i=typeof c<"u"&&c.innerHeight||900;if(o){let k=t.closest?.(".protyle-content")||t.closest?.(".protyle")||t.closest?.(".protyle-wysiwyg"),L=a;if(k&&typeof k.getBoundingClientRect=="function")try{let S=Ge(k.getBoundingClientRect());S&&S.width>o.width+16&&(L=Math.min(a,S.right))}catch{}if(L-(o.right+8)<56){fe(!1);return}}Mt(),ht();let l=lt(r,t),f=null;for(let k of qn.values())try{let L=k(r,t);if(L&&(L.isCard||L.dotColor||L.tooltipHint)){f=L,L.isCard&&(l.isCard=!0);break}}catch{}let u=un(),p=u!==we?be.get(u):null,A=p&&p.installed!==!1?`双击：${p.label}`:"双击已关闭",E=Un();Be=r,Q=t,E.setAttribute("data-block-id",r),E.setAttribute("data-readonly",l.isReadOnly?"true":"false"),E.setAttribute("data-is-card",l.isCard?"true":"false");let P=`${l.isReadOnly?"1":"0"}|${l.isCard?"1":"0"}|${f?.tooltipHint||""}|${A}`;Ue!==P&&(Ue=P,gt&&gt.setAttribute("title",`${l.isReadOnly?"只读":""}块助手 · ${f?.tooltipHint||(l.isCard?"已制卡":"点击展开菜单")} · ${A}`)),(!E.isConnected||E.parentElement!==s.body)&&s.body.appendChild(E);let H=k=>{let L=Math.max(26,Number(E.offsetWidth)||26),S=Math.max(26,Number(E.offsetHeight)||26),T=Math.max(8,a-L-8),v=Math.max(8,i-S-8),C=(z,W,Le)=>Math.max(W,Math.min(Le,z)),N=C(k?k.right+8:240,8,T),_=C(k?k.top:72,8,v);E.style.transform=`translate3d(${Math.round(N)}px, ${Math.round(_)}px, 0)`};if(H(o),!E.__lvHoverPosBound){E.__lvHoverPosBound=!0;let k=()=>{if(!(!Q||typeof Q.getBoundingClientRect!="function"))try{H(Ge(Q.getBoundingClientRect()))}catch{}};E.addEventListener("mouseenter",k),E.addEventListener("focusin",k)}},Vt=t=>{if(typeof c>"u"||!t)return;let e=c;if(e.__LV_BA_NATIVE_ACTIVE__?.host===t)return;try{t.addIcons?.('<symbol id="iconLvBa" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M17.5 14v7M14 17.5h7" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>')}catch{}let r=l=>{if(!pe())return;let f=l?.protyle||l,u=null,p=P=>{let H=P&&(P.nodeType===1?P:P.parentElement),k=it(H?.closest?.(".protyle-wysiwyg [data-node-id]"));k&&!Pe(k)&&k.getAttribute("data-type")!=="NodeDocument"&&(u=k)};if(p(f?.toolbar?.range?.startContainer),!u&&typeof s<"u")try{p(s.getSelection?.()?.anchorNode)}catch{}let A=f?.wysiwyg?.element||Ve()?.querySelector?.(".protyle-wysiwyg");!u&&A?.querySelector&&(u=A.querySelector(".protyle-wysiwyg--select[data-node-id], [data-node-id]:focus-within")||A.querySelector('[data-node-id]:not([data-type="NodeDocument"])')),u=it(u);let E=u?.getAttribute?.("data-node-id")||"";if(!E||!u){d("请先轻触或选中正文块",1800,"info","块助手");return}te().openMenu(E,u)},n=typeof t.updateProtyleToolbar=="function"?t.updateProtyleToolbar:null;t.updateProtyleToolbar=function(l){let f=n?n.call(this,l):l,u=Array.isArray(f)?f:Array.isArray(l)?l:[];return pe()&&Fe()&&!st.has("siyuan-lv-cards")&&!u.some(p=>p?.name==="lv-block-assistant")?[...u,{name:"lv-block-assistant",icon:"iconLvBa",tip:"小驴块助手",tipPosition:"n",click:p=>r(p)}]:u};let o=l=>{let f=l?.detail;if(!pe()||st.has("siyuan-lv-cards")||!f?.blockElements?.length)return;let u=f.blockElements[0],p=u?.getAttribute?.("data-node-id");if(!p||!u)return;let A={icon:"iconLvBa",label:"小驴块助手",click:()=>te().openMenu(p,u)};typeof f.menu?.addItem=="function"?f.menu.addItem(A):Array.isArray(f.menu)&&f.menu.push(A)};try{t.eventBus?.on?.("click-blockicon",o)}catch{}let a=!1,i=()=>{let l=pe()&&Fe()&&!st.has("siyuan-lv-cards");if(l&&!a&&typeof t.addBreadcrumbButton=="function")try{t.addBreadcrumbButton({id:"lv-block-assistant",icon:"iconLvBa",title:"小驴块助手",callback:(f,u)=>r(u)}),a=!0}catch{}else if(!l&&a){try{t.removeBreadcrumbButton?.("lv-block-assistant")}catch{}a=!1}};i(),typeof c?.addEventListener=="function"&&c.addEventListener("lv-block-assistant-toggle",i),e.__LV_BA_NATIVE_ACTIVE__={host:t,cleanup:()=>{if(typeof c?.removeEventListener=="function"&&c.removeEventListener("lv-block-assistant-toggle",i),a){try{t.removeBreadcrumbButton?.("lv-block-assistant")}catch{}a=!1}try{t.eventBus?.off?.("click-blockicon",o)}catch{}if(n)t.updateProtyleToolbar=n;else try{delete t.updateProtyleToolbar}catch{}}}},Dn=t=>{if(typeof c>"u"||!t||typeof t!="object")return;let e=c;Array.isArray(e.__LV_BA_NATIVE_HOSTS__)||(e.__LV_BA_NATIVE_HOSTS__=[]),e.__LV_BA_NATIVE_HOSTS__.includes(t)||e.__LV_BA_NATIVE_HOSTS__.push(t),!e.__LV_BA_NATIVE_ACTIVE__&&(t.eventBus||t.addBreadcrumbButton||t.updateProtyleToolbar||t.app)&&Vt(t)},Wn=t=>{if(typeof c>"u"||!t)return;let e=c,r=Array.isArray(e.__LV_BA_NATIVE_HOSTS__)?e.__LV_BA_NATIVE_HOSTS__:[];if(e.__LV_BA_NATIVE_ACTIVE__?.host===t){try{e.__LV_BA_NATIVE_ACTIVE__.cleanup()}catch{}e.__LV_BA_NATIVE_ACTIVE__=null;for(let n of r)if(n&&n!==t&&(n.eventBus||n.addBreadcrumbButton||n.updateProtyleToolbar||n.app)){Vt(n);break}}},Gn=()=>{if(typeof c>"u")return;let t=c;if(!(t.__LV_BA_NATIVE_ACTIVE__||!Array.isArray(t.__LV_BA_NATIVE_HOSTS__))){for(let e of t.__LV_BA_NATIVE_HOSTS__)if(e&&(e.eventBus||e.addBreadcrumbButton||e.updateProtyleToolbar||e.app)){Vt(e);break}}},pn=()=>{!mt&&typeof s<"u"&&s.body&&rn({keepStoreDialog:!0});let t=an();if(typeof s>"u"||!pe()||on()||pt()||Ct.size===0&&!t){Bt();return}if(Gn(),mt||typeof s.addEventListener!="function")return;rn({keepStoreDialog:!0});let e=()=>Kt>0&&ve.now()-Kt<Fn,r="#lv-shared-block-capsule, .lv-bam, #lv-block-action-store-mask, #lv-block-type-picker-root",n=T=>{if(!T||typeof T.closest!="function")return null;if(T.closest(r))return Q&&Me(Q)?Q:null;if(Pe(T)||Ne(T))return null;let v=it(T.closest(".protyle-wysiwyg [data-node-id]"));return Me(v)?v:null},o=()=>!!(ae?.isConnected&&ae.parentElement===s.body),a=()=>{Ae(),(o()||Q||Be)&&fe(!1)},i=()=>{Kt=ve.now(),a()},l=(T,v=cn)=>{if(Lt().blockAssistantAltBOnly===!0||ft()){a();return}if(e())return;if(T){if(T===Q&&o()){Ee&&xe!==T&&Ae();return}}else if(!Q&&!o()){Ee&&xe!==null&&Ae();return}if(Ee&&xe===T)return;Ae(),Ee=!0,xe=T,yt=(typeof c<"u"&&typeof c.setTimeout=="function"?c.setTimeout:$e)(()=>{if(yt=null,!Ee||e()||ft()){Ee=!1,xe=null,a();return}if(xe&&!Me(xe)){Ee=!1,xe=null,fe(!1);return}let N=()=>{if(De=null,!Ee||e()||ft()){Ee=!1,xe=null,a();return}let _=xe;Ee=!1,xe=null,!_||!Me(_)?fe(!1):(_!==Q||!o())&&Ft(_)};typeof Re=="function"?De=Re(N):N()},v)},f=T=>{T.target?.closest?.(r)||Ae()},u=T=>{if(!o()||!Q||!ae||!Me(Q))return!1;let v=T.clientX,C=T.clientY;if(typeof v!="number"||typeof C!="number"||!Number.isFinite(v)||!Number.isFinite(C)||typeof Q.getBoundingClientRect!="function"||typeof ae.getBoundingClientRect!="function")return!1;try{let N=Ge(Q.getBoundingClientRect()),_=Ge(ae.getBoundingClientRect());if(!N)return!1;let z=!!(_&&_.width>0&&_.height>0),W=z?Math.min(N.top,_.top):N.top,Le=z?Math.max(N.bottom,_.bottom):N.bottom,re=z?Math.max(N.right,_.right):N.right+34;return v>=N.left&&v<=re+12&&C>=W-10&&C<=Le+10}catch{return!1}},p=T=>{if(ft()){a();return}if(e())return;let v=T;if(v.pointerType&&v.pointerType!=="mouse")return;let C=v.target;if(C?.closest?.(r)){Ae();return}let N=n(C);if(!N&&u(v)){Ae();return}l(N,N?cn:Kn)},A=T=>{let v=T,C=v.key||"";if(C==="Escape"){i();return}let N=C==="Shift"||C==="Control"||C==="Alt"||C==="Meta"||C==="CapsLock",_=C==="Backspace"||C==="Delete"||C==="Enter"||C==="ArrowUp"||C==="ArrowDown"||C==="ArrowLeft"||C==="ArrowRight",z=(v.ctrlKey||v.metaKey)&&!N&&/^(x|v|z|y|backspace|delete|enter)$/i.test(C);(_||z||!N&&!v.ctrlKey&&!v.metaKey&&!v.altKey)&&i()},E=()=>{i()},P=T=>{T.target?.closest?.(".lv-bam, #lv-block-action-store-mask, #lv-block-type-picker-root")||a()},H=()=>{a()},k=()=>{Ue="";let T=Q;T?.isConnected&&(Be=null,Ft(T))},L=T=>{if(at(T?.key),!pe()){Bt();return}k()},S=[["keydown",A],["beforeinput",E],["input",E],["compositionstart",E],["cut",E],["paste",E],["scroll",P],["touchmove",P],["wheel",P]];s.addEventListener("pointerdown",f,{capture:!0,passive:!0}),s.addEventListener("pointermove",p,{passive:!0});for(let[T,v]of S)s.addEventListener(T,v,{capture:!0,passive:!0});typeof c<"u"&&typeof c.addEventListener=="function"&&(c.addEventListener("scroll",P,{passive:!0}),c.addEventListener("resize",H,{passive:!0}),c.visualViewport?.addEventListener?.("resize",H,{passive:!0}),c.addEventListener("lv-block-action-store-updated",k),c.addEventListener("lv-block-action-config-changed",k),c.addEventListener("storage",L)),_t=()=>{s.removeEventListener("pointerdown",f,!0),s.removeEventListener("pointermove",p);for(let[T,v]of S)s.removeEventListener(T,v,!0);typeof c<"u"&&typeof c.removeEventListener=="function"&&(c.removeEventListener("scroll",P),c.removeEventListener("resize",H),c.visualViewport?.removeEventListener?.("resize",H),c.removeEventListener("lv-block-action-store-updated",k),c.removeEventListener("lv-block-action-config-changed",k),c.removeEventListener("storage",L))},mt=!0},Jn=t=>{if(!pe()||pt()){fe(!1);return}let e=t?I(t):Q;e&&Me(e)&&(Ue="",Be=null,Ft(e))},Qn=()=>({wired:mt,mounted:!!(ae?.isConnected&&ae.parentElement===s.body&&Q),activeBlockId:Be,cardsLeaderActive:pt()}),Yn=t=>{if(!t||t.defaultPrevented||typeof s>"u"||!pe())return;let e=te();if(!e.leaderPlugin&&Ct.size===0||st.has("siyuan-lv-cards")||s.getElementById("lv-cards-floating-pill"))return;try{let f=c?.siyuan?.config?.keymap?.editor?.general?.backlinks;if(f&&(typeof f.custom=="string"?f.custom:f.default)==="⌥B")return}catch{}let r=t.target;if(r&&(Pe(r)||Ne(r)))return;let n=null,o=Ve();if(o&&typeof o.querySelector=="function"){let l=typeof o.querySelectorAll=="function"?Array.from(o.querySelectorAll(".protyle-wysiwyg [data-node-id]:focus-within")):[];n=(l.length>0?l[l.length-1]:null)||o.querySelector(".protyle-wysiwyg [data-node-id]:focus-within")||o.querySelector(".protyle-wysiwyg--select[data-node-id]")}if(!n&&typeof c?.getSelection=="function")try{let l=c.getSelection()?.anchorNode,u=(l&&(l.nodeType===1?l:l.parentElement))?.closest?.(".protyle-wysiwyg [data-node-id]");u&&!Pe(u)&&(n=u)}catch{}if(!n&&r&&typeof r.closest=="function"){let l=r.closest(".protyle-wysiwyg [data-node-id]");l&&!Pe(l)&&(n=l)}n=it(n),n&&Pe(n)&&(n=null);let a=n?.getAttribute?.("data-node-id")||"";if(!a||!n)return;try{t.preventDefault?.()}catch{}let i=s.querySelector(`#lv-shared-block-capsule[data-block-id="${a}"] .lv-shared-ba-capsule__trigger`);e.openMenu(a,i&&i.isConnected!==!1?i:n)},Je=null,Xn=()=>{if(Je){let t=Je;Je=null;try{t()}catch{}}dt("lv-block-focus-highlight-overlay")},Zn=t=>{if(Xn(),!t||typeof s>"u"||!s.body||typeof t.getBoundingClientRect!="function")return;let e=t.getBoundingClientRect();if(!e||e.width<=0||e.height<=0)return;let r=s.createElement("div");r.id="lv-block-focus-highlight-overlay",r.style.cssText=`position:fixed;left:${Math.round(e.left)}px;top:${Math.round(e.top)}px;width:${Math.round(e.width)}px;height:${Math.round(e.height)}px;border:2px solid var(--b3-theme-primary,#3575f0);border-radius:6px;pointer-events:none;z-index:99980;`,s.body.appendChild(r);let n=null,o=()=>{n!==null&&(wt(n),n=null),Je===o&&(Je=null);try{s.removeEventListener("scroll",o,!0)}catch{}try{c?.removeEventListener?.("scroll",o),c?.removeEventListener?.("resize",o)}catch{}try{r.remove()}catch{}};Je=o,n=$e(o,1200);try{s.addEventListener("scroll",o,{capture:!0,passive:!0}),c?.addEventListener?.("scroll",o,{passive:!0}),c?.addEventListener?.("resize",o,{passive:!0})}catch{}},Ce=async t=>{try{if(typeof _e<"u"&&_e?.clipboard?.writeText)return await _e.clipboard.writeText(t),!0}catch{}try{if(typeof s<"u"){let e=s.createElement("textarea");e.value=t,e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none",s.body.appendChild(e),e.select();let r=s.execCommand("copy");return e.remove(),r}}catch{}return!1},jt=x.sanitizeLvUserError||((t,e="操作未完成，请稍后重试")=>String(t?.msg||t?.message||e)),Mt=()=>{x.ensureStyles?.(),x.injectChunkStyles?.("lv-kit-ba-store",zr)};Mt();async function er(t,e){try{let o=(await F("/api/block/getBlockKramdown",{id:t}))?.data?.kramdown;if(typeof o=="string"&&o.trim())return o.replace(/\{:[^}]*\}\s*$/g,"").trim()}catch{}if(e)return ee(e);let r=I(t);return ee(r)}function tr(t,e){if(!t||typeof t!="string")return"";let r=[],n=i=>(r.push(i),`@@LV_TOKEN_${r.length-1}@@`),o=t.replace(/(`[^`]+`|\$[^\$]+\$)/g,n);o=o.replace(/(!?\[[^\]]*\]\([^)]+\))/g,n),o=o.replace(/(\(\([0-9a-z\-]+(?:\s+["'][^"']*["'])?\)\))/g,n);let a=e(o);for(let i=r.length-1;i>=0;i--)a=a.replace(`@@LV_TOKEN_${i}@@`,r[i]??"");return a}let Qe=[{id:"paragraph",name:"普通正文",glyph:"¶",shortcut:"0",category:"basic",description:"常规段落文本，清除标题与列表符号",formatMarkdown:t=>t},{id:"task",name:"待办任务",glyph:"☑",shortcut:"T",category:"basic",description:"带复选框的任务清单项 (* [ ])",formatMarkdown:t=>`* [ ] ${t}`},{id:"list",name:"无序列表",glyph:"•",shortcut:"U",category:"basic",description:"圆点项目符号无序列表 (*)",formatMarkdown:t=>`* ${t}`},{id:"ordered-list",name:"有序列表",glyph:"1.",shortcut:"O",category:"basic",description:"递增数字顺序列表 (1.)",formatMarkdown:t=>`1. ${t}`},{id:"h1",name:"一级标题",glyph:"H1",shortcut:"1",category:"heading",description:"最高级别大纲章节标题 (#)",formatMarkdown:t=>`# ${t}`},{id:"h2",name:"二级标题",glyph:"H2",shortcut:"2",category:"heading",description:"核心分区次级标题 (##)",formatMarkdown:t=>`## ${t}`},{id:"h3",name:"三级标题",glyph:"H3",shortcut:"3",category:"heading",description:"小节与知识点标题 (###)",formatMarkdown:t=>`### ${t}`},{id:"h4",name:"四级标题",glyph:"H4",shortcut:"4",category:"heading",description:"细分小标题 (####)",formatMarkdown:t=>`#### ${t}`},{id:"h5",name:"五级标题",glyph:"H5",shortcut:"5",category:"heading",description:"五级辅助段标 (#####)",formatMarkdown:t=>`##### ${t}`},{id:"h6",name:"六级标题",glyph:"H6",shortcut:"6",category:"heading",description:"六级末级段标 (######)",formatMarkdown:t=>`###### ${t}`},{id:"quote",name:"引述高亮",glyph:"❝",shortcut:"Q",category:"container",description:"带侧边线的引文/重点批注块 (>)",formatMarkdown:t=>t.split(/\r?\n/).map(e=>e.trim()?`> ${e}`:">").join(`
`)},{id:"callout",name:"提示块",glyph:"💡",shortcut:"N",category:"container",description:"带高亮背景与图标的提示容器 (> [!NOTE])",formatMarkdown:t=>`> [!NOTE]
> ${t}`},{id:"code",name:"代码块",glyph:"</>",shortcut:"C",category:"container",description:"等宽代码高亮容器 (```)",formatMarkdown:t=>"```\n"+t+"\n```"},{id:"math",name:"数学公式",glyph:"∑",shortcut:"M",category:"container",description:"LaTeX 块级居中数学公式 ($$)",formatMarkdown:t=>`$$
`+t+`
$$`},{id:"superblock",name:"超级块",glyph:"⊞",shortcut:"S",category:"container",description:"将块包装为超级块布局容器 ({{{ ... }}})",formatMarkdown:t=>`{{{
${t}
}}}`}];function nr(t){if(!t||typeof t!="string")return"";let e=t.replace(/\{:[^}]*\}\s*$/g,"").trim(),r=e.match(/^\{\{\{(?:row|col)?\s*\r?\n([\s\S]*?)\r?\n\}\}\}$/);if(r)return qt((r[1]??"").trim());let n=e.match(/^```[^\r\n]*\r?\n([\s\S]*?)\r?\n?```$/);if(n)return(n[1]??"").trim();let o=e.match(/^\$\$[\s\r\n]*([\s\S]*?)[\s\r\n]*\$\$$/);return o?(o[1]??"").trim():(/^>\s*/m.test(e)&&(e=e.replace(/^>\s*\[![^\]]+\]\s*\r?\n?/i,""),e=e.split(/\r?\n/).map(a=>a.replace(/^>\s?/,"")).join(`
`).trim()),e=e.replace(/^([-*+]\s*\[[ xX]\]\s*)/,""),e=e.replace(/^([-*+]\s+)/,""),e=e.replace(/^(\d+\.\s+)/,""),e=e.replace(/^(#{1,6}\s+)/,""),e.trim())}function rr(t,e){if(t){let r=t.getAttribute("data-type"),n=t.getAttribute("data-subtype");if(r==="NodeSuperBlock")return"superblock";if(r==="NodeHeading")return n&&/^h[1-6]$/i.test(n)?n.toLowerCase():"h1";if(r==="NodeCallout")return"callout";if(r==="NodeBlockquote")return"quote";if(r==="NodeCodeBlock")return"code";if(r==="NodeMathBlock")return"math";let o=t.closest('[data-type="NodeListItem"]');if(o){let a=o.getAttribute("data-subtype");if(o.classList.contains("protyle-action--task")||!!o.querySelector(".protyle-action--task")||a==="t"||t.classList.contains("protyle-action--task"))return"task";if(a==="o")return"ordered-list";if(a==="u")return"list"}}if(e){let r=e.replace(/\{:[^}]*\}\s*$/g,"").trim();if(/^\{\{\{(?:row|col)?\s*\r?\n/.test(r))return"superblock";if(/^```/.test(r))return"code";if(/^\$\$/.test(r))return"math";if(/^>\s*\[!/i.test(r))return"callout";if(/^>\s*/.test(r))return"quote";if(/^#{1,6}\s+/.test(r)){let n=r.match(/^(#{1,6})/);return`h${n&&n[1]?n[1].length:1}`}if(/^[-*+]\s*\[[ xX]\]/.test(r))return"task";if(/^\d+\.\s+/.test(r))return"ordered-list";if(/^[-*+]\s+/.test(r))return"list"}return"paragraph"}async function Ut(t,e,r){let n=Qe.find(a=>a.id===e);if(!n)return!1;let o=r?.showMessageFn||((a,i,l)=>{try{c.siyuan?.showMessage?.(a,i,l)}catch{}});try{let a=I(t);if(X(t,a))return o("当前文档处于只读状态，已拦截块类型转换",2e3,"info"),!1;let i=a?.closest?.('[data-type="NodeListItem"]'),l=a?.closest?.('[data-type="NodeList"]'),f=["task","list","ordered-list"].includes(e),u=t,p=!1;if(i){let _=l?Array.from(l.querySelectorAll(':scope > [data-type="NodeListItem"]')):[];f?u=i.getAttribute("data-node-id")||t:_.length<=1&&l?u=l.getAttribute("data-node-id")||t:(u=i.getAttribute("data-node-id")||t,p=!0)}let A="";if(r?.readMarkdownFn?A=await r.readMarkdownFn(u):A=await ct(u,a),Rt(a,A)===e)return o(`当前块已经是【${n.name}】`,1800,"info"),!0;let P=qt(A);!P&&a&&(P=ee(a));let H=n.formatMarkdown(P),k={},L=async _=>{if(!_)return{};if(r?.getBlockAttrsFn)try{return await r.getBlockAttrsFn(_)||{}}catch{return{}}try{let z=await F("/api/attr/getBlockAttrs",{id:_});if(z&&z.code===0&&z.data)return{...z.data}}catch{}return{}},S=i?.getAttribute?.("data-node-id")||"",T=new Set;u&&u!==t&&u!==S&&(T.add(u),Object.assign(k,await L(u))),S&&!T.has(S)&&(T.add(S),Object.assign(k,await L(S))),t&&!T.has(t)&&(T.add(t),Object.assign(k,await L(t)));let v=_=>{if(!(!_||!_.attributes))for(let z of Array.from(_.attributes))(z.name.startsWith("custom-")||["bookmark","name","alias","memo","style"].includes(z.name))&&!k[z.name]&&z.value&&(k[z.name]=z.value)};if(v(i),a!==i&&v(a),i&&a===i&&i.children)for(let _=0;_<i.children.length;_++){let z=i.children[_];if(z?.getAttribute?.("data-type")==="NodeParagraph"){v(z);break}}let C={};for(let[_,z]of Object.entries(k))_!=="id"&&_!=="updated"&&z!=null&&z!==""&&(C[_]=String(z));let N=u;if(p&&l){let _=l.getAttribute("data-node-id")||"",W=(await F("/api/block/insertBlock",{previousID:_,dataType:"markdown",data:H}))?.data?.[0]?.doOperations?.[0]?.id;if(W)N=W,await F("/api/block/deleteBlock",{id:u});else throw new Error("抽离列表项插入新块失败")}else r?.updateBlockFn?await r.updateBlockFn("markdown",H,u):await F("/api/block/updateBlock",{id:u,dataType:"markdown",data:H}),N=u;if(Object.keys(C).length>0)if(r?.setBlockAttrsFn)try{await r.setBlockAttrsFn(N,C)}catch{}else try{await F("/api/attr/setBlockAttrs",{id:N,attrs:C})}catch{}return o(`已将块转换为【${n.name}】`,1800,"info"),!0}catch(a){return o(`转换块类型失败: ${jt(a,"未知原因")}`,2200,"error"),!1}}function fn(t,e,r,n){if(typeof s>"u")return()=>{};let o=s.getElementById("lv-block-type-picker-root");if(o)try{o.remove()}catch{}let a=I(t)||(e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:null),i=e&&typeof e.getBoundingClientRect=="function"?e:a,l=Rt(a),f=typeof c<"u"&&(c.innerWidth<=640||Fe()),u=s.createElement("div");u.id="lv-block-type-picker-root",u.style.cssText=`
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
    `,u.appendChild(p);let A=s.createElement("div");A.style.cssText=`
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px 8px;
        border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
        background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 4%, var(--b3-theme-surface, #fff));
    `;let E=s.createElement("div");E.style.cssText="display: flex; align-items: center; gap: 6px; font-weight: 600; font-size: 13px;",E.innerHTML='<span style="font-size: 14px;">🔄</span><span>转换块类型</span>';let P=s.createElement("button");P.type="button",P.style.cssText=`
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
    `,P.innerHTML="✕",P.addEventListener("click",()=>v()),A.appendChild(E),A.appendChild(P),p.appendChild(A);let H=s.createElement("div");H.style.cssText="padding: 8px 12px 6px;";let k=s.createElement("input");k.type="text",k.placeholder=f?"过滤块类型…":"过滤类型或按快捷键 (0~6, T, U, Q, C...)",k.style.cssText=`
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
    `,k.addEventListener("focus",()=>{k.style.borderColor="var(--b3-theme-primary, #6366f1)"}),k.addEventListener("blur",()=>{k.style.borderColor="var(--b3-theme-surface-lighter, rgba(0,0,0,0.15))"}),H.appendChild(k),p.appendChild(H);let L=s.createElement("div");L.style.cssText=`
        flex: 1;
        overflow-y: auto;
        padding: 4px 8px 8px;
        display: flex;
        flex-direction: column;
        gap: 2px;
    `,p.appendChild(L);let S=B=>{let R=B.target;ze(p,R)||v()},T=null,v=()=>{if(T!==null){try{et(T)}catch{}T=null}try{u.remove()}catch{}c.removeEventListener("keydown",ie,!0),c.removeEventListener("scroll",N,!0),c.removeEventListener("resize",N,!0),c.visualViewport?.removeEventListener?.("resize",N),s.removeEventListener("pointerdown",S,!0)},C=()=>{if(f){let U=c.visualViewport,me=c.innerHeight||800,Y=U?Math.max(0,Math.round(me-(U.height+(U.offsetTop||0)))):0;p.style.top="auto",p.style.bottom=`calc(max(16px, env(safe-area-inset-bottom, 16px)) + ${Y}px)`,p.style.maxHeight=U?`${Math.max(200,Math.round(U.height*.72))}px`:"72dvh",p.style.left="50%",p.style.transform="translateX(-50%)";return}if(!i){p.style.top="50%",p.style.left="50%",p.style.transform="translate(-50%, -50%)";return}let B=i.getBoundingClientRect(),R=c.innerWidth||1200,M=c.innerHeight||800,w=Math.max(240,Math.min(360,Number(p.offsetWidth)||340)),G=Math.max(180,Math.min(Math.round(M*.85),Number(p.offsetHeight)||360)),ye=B.bottom+6;ye+G>M-12&&(B.top-G-6>=12?ye=B.top-G-6:ye=Math.max(12,M-G-12));let Z=B.left+w>R-12?B.right-w:B.left,q=Math.max(12,Math.min(R-w-12,Z));p.style.transform="",p.style.top=`${Math.round(ye)}px`,p.style.left=`${Math.round(q)}px`},N=B=>{if(!(B&&B.type==="scroll"&&B.target&&ze(p,B.target))){if(B?.type==="resize"){if(f){C();return}v();return}if(!i||i.isConnected===!1||typeof Re!="function"){v();return}T===null&&(T=Re(()=>{if(T=null,!!p.isConnected){try{let R=i.getBoundingClientRect(),M=c.innerHeight||800;if(!R||R.width<=0||R.height<=0||R.bottom<0||R.top>M){v();return}}catch{v();return}C()}}))}};s.addEventListener("pointerdown",S,!0);let _=async B=>{v(),r?await r(B):await Ut(t,B,n)},z=[...Qe],W=0,Le=()=>{L.innerHTML="";let B=k.value.trim().toLowerCase();if(B?z=Qe.filter(M=>M.name.toLowerCase().includes(B)||M.description.toLowerCase().includes(B)||M.shortcut.toLowerCase()===B||M.id.toLowerCase().includes(B)):z=[...Qe],z.length===0){let M=s.createElement("div");M.style.cssText="text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 12px; padding: 24px 0;",M.textContent="未找到匹配的块类型",L.appendChild(M);return}let R="";z.forEach((M,w)=>{if(!B&&M.category!==R){R=M.category;let Y=s.createElement("div");Y.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #64748b);
                    padding: 6px 6px 2px;
                    letter-spacing: 0.5px;
                `,Y.textContent=M.category==="basic"?"基础正文与列表":M.category==="heading"?"大纲层级标题":"结构容器与公式",L.appendChild(Y)}let G=s.createElement("button");G.type="button",G.className="lv-morph-item",G.setAttribute("data-morph-type",M.id);let ye=M.id===l,ge=w===W;G.style.cssText=`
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
            `,G.addEventListener("mouseenter",()=>{W=w,re()}),G.addEventListener("click",Y=>{Y.preventDefault(),Y.stopPropagation(),_(M.id)});let Z=s.createElement("span");Z.style.cssText=`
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
            `,Z.textContent=M.glyph,G.appendChild(Z);let q=s.createElement("div");q.style.cssText="display: flex; flex-direction: column; flex: 1; min-width: 0; gap: 1px;";let U=s.createElement("span");U.style.cssText="font-size: 12px; font-weight: 600; line-height: 1.2;",U.textContent=M.name;let me=s.createElement("span");if(me.style.cssText="font-size: 11px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;",me.textContent=M.description,q.appendChild(U),q.appendChild(me),G.appendChild(q),ye){let Y=s.createElement("span");Y.style.cssText=`
                    font-size: 10px;
                    padding: 1px 5px;
                    border-radius: 4px;
                    background: color-mix(in srgb, #10b981 16%, transparent);
                    color: #059669;
                    font-weight: 600;
                `,Y.textContent="当前",G.appendChild(Y)}else if(!f&&M.shortcut){let Y=s.createElement("span");Y.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #94a3b8);
                    border: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.12));
                    border-radius: 4px;
                    padding: 0 4px;
                    line-height: 1.4;
                    background: var(--b3-theme-background, #f1f5f9);
                `,Y.textContent=M.shortcut,G.appendChild(Y)}L.appendChild(G)})},re=()=>{L.querySelectorAll(".lv-morph-item").forEach((R,M)=>{let w=M===W;R.style.borderColor=w?"var(--b3-theme-primary, #6366f1)":"transparent",R.style.background=w?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 8%, var(--b3-theme-surface))":"transparent",w&&R.scrollIntoView({block:"nearest"})})};k.addEventListener("input",()=>{W=0,Le()});let ie=B=>{if(!(B.isComposing||B.keyCode===229)){if(B.key==="Escape"){B.preventDefault(),B.stopPropagation(),v();return}if(!B.ctrlKey&&!B.altKey&&!B.metaKey&&(!k.value.trim()||s.activeElement!==k)){let R=B.key.toUpperCase(),M=Qe.find(w=>w.shortcut===R);if(M){B.preventDefault(),B.stopPropagation(),_(M.id);return}}if(B.key==="ArrowDown"){B.preventDefault(),z.length>0&&(W=(W+1)%z.length,re());return}if(B.key==="ArrowUp"){B.preventDefault(),z.length>0&&(W=(W-1+z.length)%z.length,re());return}if(B.key==="Enter"){B.preventDefault();let R=z[W];R&&_(R.id);return}}};return c.addEventListener("keydown",ie,!0),c.addEventListener("scroll",N,!0),c.addEventListener("resize",N,!0),c.visualViewport?.addEventListener?.("resize",N,{passive:!0}),s.body.appendChild(u),Le(),C(),$e(()=>{try{k.focus()}catch{}},30),v}let gn=["custom-task-horizon-attr-host-owner","custom-task-horizon-attr-host-updated-at","custom-task-horizon-lifecycle","custom-task-complete-at","custom-completion-time","custom-lv-occasion-id","custom-lv-event-id","custom-lv-checkin","custom-checkin-id"].join("|"),or=new RegExp(`\\s+(?:data-node-id|${gn})=(?:"[^"]*"|'[^']*')`,"gi"),ar=new RegExp(`\\b(?:id|${gn})=(?:"[^"]*"|'[^']*')`,"gi"),ir=t=>t.replace(/<[^>]+>/g,e=>e.replace(or,"")),mn=(t,e=!1)=>{let r=t.replace(/\{:[^}]*\}\s*$/g,"").trim(),n=e?ar:/\bid="[^"]*"/g;return r=r.replace(/\{:([^}]*)\}/g,(o,a)=>{let i=String(a||"").replace(n,"").replace(/\s{2,}/g," ").trim();return i?`{: ${i}}`:""}).trim(),r},Dt=async(t,e,r=!1,n=!1)=>{try{let i=(await F("/api/block/getBlockKramdown",{id:t}))?.data?.kramdown;if(typeof i=="string"&&i.trim()){let l=i.replace(/\{:[^}]*\}\s*$/g,"").trim();if(r&&(l=mn(i,n)),l)return l}}catch{}if(e&&typeof e.cleanText=="string"&&e.cleanText.trim())return e.cleanText.trim();let o=I(t);return ee(o)},bn=()=>{[{id:"focus-block",group:"native",label:"聚焦当前块（沉浸专注）",subtitle:"作为临时根文档展开，沉浸编辑当前分支",glyph:"🔍",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","paragraph","quote","code"],execute:async e=>{try{let r=c;r.siyuan?.ws?.send&&r.siyuan.ws.send("openFileById",{id:e,mode:0});let n=I(e);n&&(typeof n.scrollIntoView=="function"&&n.scrollIntoView({behavior:"smooth",block:"center"}),Zn(n)),d("已聚焦定位当前块",1800,"info","块助手")}catch{d("聚焦失败",2e3,"error","块助手")}}},{id:"copy-embed-ref",group:"native",label:"复制为嵌入块",subtitle:"生成 {{blockID}} 动态嵌入块语法",glyph:"📦",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["paragraph","heading","table"],execute:async(e,r,n)=>{let o=n&&n.length>1?n:[e],a=o.map(l=>`{{${l}}}`).join(`
`);await Ce(a)?d(o.length>1?`已批量复制 ${o.length} 个嵌入块语法`:"已复制嵌入块语法 {{id}}",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"toggle-fold-block",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题与列表块可用，严禁向引述/段落写入脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","list"],excludedBlockKinds:["quote","paragraph","code","table","math"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&(e?.blockKind==="heading"||e?.blockKind==="list"||e?.blockKind==="task"||e?.blockKind==="ordered-list"),execute:async e=>{try{let r=I(e);if(X(e,r)){d("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let o=r?.getAttribute("data-fold")==="1"||r?.getAttribute("fold")==="1"?"0":"1";await F("/api/attr/setBlockAttrs",{id:e,attrs:{fold:o}}),d(o==="1"?"已收起当前分支":"已展开当前分支",1800,"info","块助手")}catch(r){d(`折叠切换失败: ${r?.message||"未知原因"}`,2e3,"error","块助手")}}},{id:"morph-block-type",group:"native",label:"转换块类型",subtitle:"一键在段落/标题 H1–H6/无序·有序·待办列表/引述/代码块/超级块间切换",glyph:"🔄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["paragraph","task","heading","list","quote","math","superblock"],excludedBlockKinds:["table","code"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&e?.blockKind!=="table"&&e?.blockKind!=="code",execute:async e=>{let r=I(e);if(X(e,r)){d("当前文档处于只读状态，已拦截块类型转换",1800,"info","块助手");return}let n=typeof s<"u"?s.querySelector(`#lv-shared-block-capsule[data-block-id="${e}"] .lv-shared-ba-capsule__trigger`):null,o=n&&n.isConnected!==!1?n:r;fn(e,o,async a=>{await Ut(e,a)})}},{id:"native-move-up",group:"organization",label:"上移一块（同级排序）",subtitle:"将当前块向上移动一行，重新编排顺序",glyph:"⬆️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let r=I(e);if(X(e,r)){d("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let n=r?.previousElementSibling,o=n?.getAttribute("data-node-id");if(r&&n&&o){let a=n.previousElementSibling?.getAttribute("data-node-id")||"",i=r.parentElement?.closest("[data-node-id]"),l=r.closest(".protyle")?.querySelector(".protyle-title"),f=r.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",u=i?.getAttribute("data-node-id")||l?.getAttribute("data-node-id")||f,p=await F("/api/block/moveBlock",{id:e,previousID:a,parentID:u});if(p?.code!==0){d(`上移失败: ${p?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已上移当前块",1500,"info","块助手")}else d("已处于同级最上方",1500,"info","块助手")}catch(r){d(`上移失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-move-down",group:"organization",label:"下移一块（同级排序）",subtitle:"将当前块向下移动一行，重新编排顺序",glyph:"⬇️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let r=I(e);if(X(e,r)){d("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let n=r?.nextElementSibling,o=n?.getAttribute("data-node-id");if(r&&n&&o){let a=r.parentElement?.closest("[data-node-id]"),i=r.closest(".protyle")?.querySelector(".protyle-title"),l=r.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",f=a?.getAttribute("data-node-id")||i?.getAttribute("data-node-id")||l,u=await F("/api/block/moveBlock",{id:e,previousID:o,parentID:f});if(u?.code!==0){d(`下移失败: ${u?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已下移当前块",1500,"info","块助手")}else d("已处于同级最下方",1500,"info","块助手")}catch(r){d(`下移失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-clone-block",group:"organization",label:"原地克隆副本",subtitle:"紧随当前块下方通过 dom 路径复制插入相同副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{if(X(e)){d("当前文档处于只读状态，已拦截克隆写入",1800,"info","块助手");return}let r="";try{let a=(await F("/api/block/getBlockDOM",{id:e}))?.data?.dom;typeof a=="string"&&a.trim()&&(r=ir(a))}catch{}if(r&&(await F("/api/block/insertBlock",{dataType:"dom",data:r,previousID:e})).code===0){d("已原地克隆副本 (dom)",1800,"info","块助手");return}let n="";try{let a=(await F("/api/block/getBlockKramdown",{id:e}))?.data?.kramdown;typeof a=="string"&&a.trim()&&(n=mn(a,!0))}catch{}if(!n){let o=I(e);n=ee(o)}if(n){let o=await F("/api/block/insertBlock",{dataType:"markdown",data:n,previousID:e});if(o?.code!==0){d(`克隆失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已原地克隆副本",1800,"info","块助手")}else d("未能提取块内容进行克隆",2e3,"error","块助手")}catch(r){d(`克隆失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"copy-block-ref",group:"clipboard",label:"复制块引用",subtitle:"生成 ((id '锚文本')) 语法，多选时输出多行引用",glyph:"🔗",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["heading","paragraph","table"],execute:async(e,r,n)=>{let o=n&&n.length>1?n:[e],a=[];for(let l of o){let f=I(l),u=(ee(f).split(`
`)[0]||"").trim().slice(0,24).replace(/'/g,"’").replace(/\)\)/g,") )");a.push(u?`((${l} '${u}'))`:`((${l}))`)}await Ce(a.join(`
`))?d(o.length>1?`已批量复制 ${o.length} 个块引用`:"已复制块引用",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-plain-text",group:"clipboard",label:"复制纯文本",subtitle:"剥离 Markdown 语法标记，提取干净文本至剪贴板",glyph:"📋",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["code","paragraph"],execute:async(e,r,n)=>{let o=n&&n.length>1?n:[e],a=[];for(let l of o){let f=I(l),u=ee(f);u&&a.push(u)}if(a.length===0){d("当前块无纯文本内容可复制（图片块请使用块引用或遮挡制卡）",2200,"info","块助手");return}await Ce(a.join(`

`))?d(o.length>1?`已批量复制 ${a.length} 个块的纯文本`:"已复制纯文本",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-block-id",group:"clipboard",label:"复制纯块 ID",subtitle:"提取思源标准 22 位唯一块标识符至剪贴板",glyph:"🆔",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,execute:async(e,r,n)=>{let o=n&&n.length>1?n:[e];await Ce(o.join(`
`))?d(o.length>1?`已复制 ${o.length} 个块 ID`:`已复制块 ID: ${e}`,1800,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-block-content",group:"clipboard",label:"复制 Markdown",subtitle:"获取干净 Markdown（剥离尾行 IAL）写入剪贴板，只读文档安全可用",glyph:"📄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!0,installed:!0,isAvailable:e=>!e?.isDocument,execute:async(e,r)=>{try{let n=await Dt(e,r);if(!n){d("当前块无内容可复制",1800,"info","块助手");return}await Ce(n)?d("已复制 Markdown",1800,"info","块助手"):d("复制失败",2e3,"error","块助手")}catch(n){d(`复制 Markdown 失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"cut-block",group:"organization",label:"剪切块",subtitle:"先安全复制干净 Markdown 至剪贴板，确认成功后才移除当前块",glyph:"✂️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,r)=>{try{let n=I(e);if(X(e,n)){d("当前文档处于只读状态，已拦截剪切操作",1800,"info","块助手");return}let o=await Dt(e,r,!0);if(!o){d("未能提取块内容，已保留原块",2e3,"info","块助手");return}if(!await Ce(o)){d("剪切失败：剪贴板写入未成功，已保留原块",2200,"error","块助手");return}Ae(),fe(!1),ut(".lv-bam");let i=await F("/api/block/deleteBlock",{id:e});if(i?.code!==0){d(`剪切失败: ${i?.msg||"内核拒绝删除"}`,2e3,"error","块助手");return}d("已剪切当前块",1800,"info","块助手")}catch(n){d(`剪切失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"duplicate-block",group:"organization",label:"制作副本",subtitle:"剥离旧块 ID 属性并在下方插入干净 Markdown 副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,r)=>{try{let n=I(e);if(X(e,n)){d("当前文档处于只读状态，已拦截制作副本",1800,"info","块助手");return}let o=await Dt(e,r,!0,!0);if(!o){d("未能提取块内容进行复制",2e3,"error","块助手");return}let a=await F("/api/block/insertBlock",{dataType:"markdown",data:o,previousID:e});if(a?.code!==0){d(`制作副本失败: ${a?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已制作块副本",1800,"info","块助手")}catch(n){d(`制作副本失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-above",group:"native",label:"上方插入块",subtitle:"在当前块正上方插入一个空白段落块",glyph:"⤴️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let r=I(e);if(X(e,r)){d("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let n=await F("/api/block/insertBlock",{dataType:"markdown",data:"",nextID:e});if(n?.code!==0){d(`上方插入失败: ${n?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已在上方插入新块",1600,"info","块助手")}catch(r){d(`上方插入失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-below",group:"native",label:"下方插入块",subtitle:"在当前块正下方插入一个空白段落块",glyph:"⤵️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let r=I(e);if(X(e,r)){d("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let n=await F("/api/block/insertBlock",{dataType:"markdown",data:"",previousID:e});if(n?.code!==0){d(`下方插入失败: ${n?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已在下方插入新块",1600,"info","块助手")}catch(r){d(`下方插入失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"toggle-block-fold",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题、列表与超级块可用，排除引述/段落避免写脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,preferredBlockKinds:["heading","list","task","ordered-list","superblock"],excludedBlockKinds:["quote","paragraph","code","table","math"],getDynamicLabel:e=>e?.isFolded?"展开子分支":"折叠子分支",isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&["heading","list","task","ordered-list","superblock"].includes(e?.blockKind||"paragraph"),execute:async e=>{try{let r=I(e);if(X(e,r)){d("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let n=r?.getAttribute("fold")==="1"||r?.getAttribute("data-fold")==="1";try{let o=await F("/api/attr/getBlockAttrs",{id:e});o?.data&&typeof o.data.fold=="string"&&(n=o.data.fold==="1")}catch{}if(n){let o=await F("/api/block/unfoldBlock",{id:e});if(o?.code!==0){d(`展开失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已展开当前块",1600,"info","块助手")}else{let o=await F("/api/block/foldBlock",{id:e});if(o?.code!==0){d(`折叠失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已折叠当前块",1600,"info","块助手")}}catch(r){d(`折叠切换失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"delete-block",group:"native",label:"删除块",subtitle:"安全隐藏悬浮胶囊并调用内核接口删除当前块（只读文档拦截）",glyph:"🗑️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let r=I(e);if(X(e,r)){d("当前文档处于只读状态，已拦截删除块",1800,"info","块助手");return}Ae(),fe(!1),ut(".lv-bam");let n=await F("/api/block/deleteBlock",{id:e});if(n?.code!==0){d(`删除块失败: ${n?.msg||"内核拒绝删除"}`,2e3,"error","块助手");return}d("已删除当前块",1600,"info","块助手")}catch(r){d(`删除块失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"edit-card-qa",group:"study",label:"闪卡制卡 / 属性问答",subtitle:"过 card-entry-gate 校验；属性问答专归闪卡 Alt+Q",glyph:"✏️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",featured:!0,badgeText:"闪卡 · Alt+Q",singleOnly:!0,preferredBlockKinds:["paragraph","quote"],execute:async e=>{let r=c,n=r.xiaolvCards||r.lvCards||r.siyuanCards;if(n&&typeof n.validateCardEntry=="function"){let a=await n.validateCardEntry({blockId:e,type:"edit-card-qa"});if(a&&a.ok===!1){d(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(n&&typeof n.openCardQuestionDialog=="function"){n.openCardQuestionDialog(e);return}te().openMenu(e,I(e)||s.body)}},{id:"make-cloze",group:"study",label:"挖空制卡",subtitle:"仅存在选区文本时显出，过 card-entry-gate",glyph:"🎯",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",singleOnly:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isDocument&&!!e?.hasSelection&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table",execute:async e=>{let r=c,n=r.xiaolvCards||r.lvCards||r.siyuanCards;if(n&&typeof n.validateCardEntry=="function"){let a=await n.validateCardEntry({blockId:e,type:"make-cloze"});if(a&&a.ok===!1){d(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(n&&typeof n.makeClozeCard=="function"){n.makeClozeCard(e);return}te().openMenu(e,I(e)||s.body)}},{id:"make-occlusion",group:"study",label:"制作遮挡卡",subtitle:"仅含图片块显出，过 card-entry-gate",glyph:"🖼️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",singleOnly:!0,isAvailable:e=>!!e?.hasImage,execute:async e=>{let r=c,n=r.xiaolvCards||r.lvCards||r.siyuanCards;if(n&&typeof n.validateCardEntry=="function"){let a=await n.validateCardEntry({blockId:e,type:"make-occlusion"});if(a&&a.ok===!1){d(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(n&&typeof n.openOcclusionFlow=="function"){n.openOcclusionFlow(e);return}te().openMenu(e,I(e)||s.body)}},{id:"make-superblock-card",group:"study",label:"超级块制卡",subtitle:"选中多块一键合并为超级块闪卡并加入卡组（支持已有超级块直入）",glyph:"🧱",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,r,n)=>{if(r?.isReadOnly||X(e)){d("当前文档处于只读状态，已拦截制卡操作",1800,"info","块助手");return}let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards;if(a&&typeof a.makeSuperblockCard=="function"){await a.makeSuperblockCard(e,n);return}te().openMenu(e,I(e)||s.body)}},{id:"add-to-deck",group:"study",label:"加入卡组",subtitle:"收录入指定卡组并开启间隔重复复习",glyph:"📚",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!!(e?.isCard||e?.hasCloze||e?.hasQaPattern),execute:async(e,r,n)=>{let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards,i=n&&n.length>1?n:[e];if(a&&typeof a.validateCardEntry=="function"){let f=await a.validateCardEntry({blockId:e,type:"add-to-deck"});if(f&&f.ok===!1){d(f.reason||"已由 card-entry-gate 拦截废卡入组",2200,"info","块助手");return}}if(a&&typeof a.openDeckPicker=="function"){a.openDeckPicker(i);return}te().openMenu(e,I(e)||s.body)}},{id:"remove-from-deck",group:"study",label:"移出卡组",subtitle:"将当前闪卡从复习卡组中移除（保留正文块）",glyph:"📤",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&!!e?.isCard,execute:async(e,r,n)=>{let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards,i=n&&n.length>1?n:[e];if(a&&typeof a.removeCardsFromDeck=="function"){await a.removeCardsFromDeck(i);try{x.lvBlockAssistant?.refreshCapsule?.(e)}catch{}d(i.length>1?`已将 ${i.length} 张卡片移出卡组`:"已将当前闪卡移出卡组",2e3,"info","块助手");return}te().openMenu(e,I(e)||s.body)}},{id:"to-exam-question",group:"study",label:"转为小驴试题",subtitle:"提取至小驴考试制卡与出题工坊",glyph:"📝",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",supportsBatch:!0,preferredBlockKinds:["table","paragraph","code"],execute:async(e,r,n)=>{let o=c,a=o.siyuanExam||o.xiaolvExam||o.lvExam,i=n&&n.length>1?n:[e];if(a&&typeof a.extractToQuiz=="function"){let f=0;for(let u of i){let p=I(u),A=ee(p);if(!A)continue;await a.extractToQuiz({text:A,sourceBlockId:u,type:"cloze"})!==!1&&f++}if(f>0){d(i.length>1?`已批量将 ${f} 个块提取至小驴考试制题`:"已提取至小驴考试制题工坊",2200,"info","块助手");return}}te().openMenu(e,I(e)||s.body)}},{id:"exam-ai-generate",group:"study",label:"AI 智能拟题",subtitle:"苏格拉底导学 AI 深度提炼知识点生成测试",glyph:"🧠",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",singleOnly:!0,execute:async e=>{let r=c,n=r.siyuanExam||r.xiaolvExam||r.lvExam;if(n&&typeof n.extractToQuiz=="function"){let a=I(e),i=ee(a);if(i&&await n.extractToQuiz({text:i,sourceBlockId:e,type:"qa"})!==!1){d("已交给小驴考试 AI 智能拟题",2200,"info","块助手");return}}te().openMenu(e,I(e)||s.body)}},{id:"to-glean-library",group:"reading",label:"加入拾遗读库",subtitle:"作为精选文献素材存入小驴拾遗剪藏知识库",glyph:"📖",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,preferredBlockKinds:["quote","paragraph"],execute:async e=>{let r=c,n=r.siyuanGlean||r.xiaolvGlean||r.lvGlean,o=I(e),a=ee(o);if(n&&typeof n.ingestClip=="function"&&a)try{let l=(a.split(`
`)[0]||"").trim().slice(0,40)||"精选笔记剪藏",f=await n.ingestClip({blockId:e,title:l,summary:a.slice(0,160)});if(f&&f.ok!==!1){d("已成功加入小驴拾遗读库",2200,"info","块助手");return}}catch{}te().openMenu(e,o||s.body)}},{id:"ghostreader-explain",group:"reading",label:"AI 伴读解读",subtitle:"消费 Wave 1B lv-ai-hub.runBlockSkill 深度拆解当前段落",glyph:"✨",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,readOnlySafe:!0,execute:async(e,r)=>{let n=c,o=I(e),a=!o&&typeof s<"u"&&typeof s.querySelectorAll=="function"&&Array.from(s.querySelectorAll(`[data-node-id="${e}"]`)).find(S=>!Pe(S)&&!Ne(S))||null,i=r?.cleanText&&r.cleanText.trim()||ee(o||a),l=!1,f=null,u=()=>{if(f){try{f.destroy()}catch{}f=null}},p=S=>{if(typeof s>"u"||!s.body)return null;u();try{Ke?.pop?.("lv-block-ai-result-card")}catch{}dt("lv-block-ai-result-card");let T=typeof c<"u"&&(c.innerWidth||1200)<=640,v=s.createElement("div");v.id="lv-block-ai-result-card",v.className="lv-block-ai-result-card",v.setAttribute("role","dialog"),v.style.cssText=`position:fixed;${T?"left:12px;right:12px;width:auto;bottom:max(76px,calc(16px + env(safe-area-inset-bottom,0px)));":"right:24px;bottom:72px;width:min(92vw,420px);"}z-index:99998;max-height:70vh;display:flex;flex-direction:column;background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#0f172a);border:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.16));border-radius:14px;box-shadow:0 20px 50px rgba(15,23,42,0.28);overflow:hidden;font-family:var(--b3-font-family,sans-serif);`,v.innerHTML=`
	                          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-bottom:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));background:color-mix(in srgb,var(--b3-theme-primary,#2563eb) 8%,var(--b3-theme-surface));">
	                            <div style="display:flex;align-items:center;gap:6px;min-width:0;">
	                              <span style="font-size:14px;">✨</span>
	                              <strong style="font-size:13.5px;white-space:nowrap;">${j(S.title)}</strong>
	                              <span class="lv-bai-status" style="font-size:10.5px;padding:1px 7px;border-radius:999px;background:${S.isFallbackOrEmpty?"rgba(245,158,11,0.14)":"rgba(16,185,129,0.14)"};color:${S.isFallbackOrEmpty?"var(--lv-ba-warn-text,#b45309)":"var(--lv-ba-ok-text,#047857)"};font-weight:600;white-space:nowrap;">${j(S.statusText)}</span>
	                            </div>
	                            <button type="button" class="lv-bai-close-btn" aria-label="关闭" style="border:none;background:transparent;cursor:pointer;font-size:15px;color:var(--b3-theme-on-surface-light,#64748b);width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;">✕</button>
	                          </div>
	                          <div class="lv-bai-body" style="padding:12px 14px;overflow-y:auto;font-size:12.5px;line-height:1.65;white-space:pre-wrap;word-break:break-word;">${j(S.bodyText)}</div>
	                          <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:10px 14px;border-top:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));">
	                            ${S.onCancel?'<button type="button" class="lv-bai-cancel-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⏹ 取消生成</button>':""}
	                            ${S.isFallbackOrEmpty?'<button type="button" class="lv-bai-settings-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⚙ 配置 AI 模型</button>':""}
	                            ${S.bodyText&&!S.onCancel?'<button type="button" class="lv-bai-copy-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">📋 复制内容</button>':""}
	                            <button type="button" class="lv-bai-done-btn b3-button" style="padding:4px 12px;font-size:11.5px;border-radius:7px;cursor:pointer;background:var(--b3-theme-primary,#2563eb);color:#fff;border:none;">关闭</button>
	                          </div>
	                        `;let C=null,N=()=>{l=!0;try{C?.()}catch{}C=null;try{Ke?.pop?.("lv-block-ai-result-card")}catch{}u();try{S.onCancel?.()}catch{}try{v.remove()}catch{}};return typeof Ke?.push=="function"&&(C=Ke.push({id:"lv-block-ai-result-card",type:"dialog",layer:"modal",dismiss:()=>(N(),!0)})),v.querySelector(".lv-bai-close-btn")?.addEventListener("click",N),v.querySelector(".lv-bai-done-btn")?.addEventListener("click",N),v.querySelector(".lv-bai-cancel-btn")?.addEventListener("click",()=>{try{S.onCancel?.()}catch{}}),v.querySelector(".lv-bai-copy-btn")?.addEventListener("click",()=>{Ce(S.bodyText).then(_=>{_&&d("已复制 AI 伴读内容",1600,"info","块助手")})}),v.querySelector(".lv-bai-settings-btn")?.addEventListener("click",()=>{N(),Hn("ai")}),s.body.appendChild(v),{card:v,bodyEl:v.querySelector(".lv-bai-body"),statusEl:v.querySelector(".lv-bai-status")}};if(!i){p({title:"AI 伴读解读",statusText:"无正文内容",bodyText:"当前选中的块暂未提取到可解读的正文文本（如纯图片或空块），请在包含文字的段落或标题块中使用「AI 伴读解读」。",isFallbackOrEmpty:!0});return}let A=n.__LV_AI_HUB__||(typeof globalThis<"u"?globalThis.__LV_AI_HUB__:null)||On();if(!A||typeof A.runBlockSkill!="function"){p({title:"AI 伴读解读",statusText:"未配置中枢",bodyText:"尚未检测到可用的在线 AI 模型配置。请前往「小驴罗盘 → ⚙ 设置 → 🤖 AI 调度中枢」配置思源智能体、自填密钥或本地 Ollama。",isFallbackOrEmpty:!0});return}let E=typeof AbortController<"u"?new AbortController:null,P=!1,H="",k=()=>{P=!0,u();try{E?.abort(new DOMException("User cancelled","AbortError"))}catch{E?.abort()}l||p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0})},L=p({title:"AI 伴读解读",statusText:"伴读分析中",bodyText:"",isFallbackOrEmpty:!1,onCancel:k});L?.bodyEl&&(f=Mn(L.bodyEl,{scenario:"socratic",compact:!0,title:"✨ 正在通过全生态 AI 调度中枢拆解当前段落",cancelLabel:!1,signal:E?E.signal:void 0,onCancel:k}));try{let S=await A.runBlockSkill({blockId:e,blockType:o?.getAttribute("data-type")||"NodeParagraph",skillId:"ghostreader-explain",focusBlockContent:i,sourcePlugin:"siyuan-glean",signal:E?E.signal:void 0,onChunk:C=>{!C||l||P||E?.signal?.aborted||(u(),H+=C,L?.statusEl&&(L.statusEl.textContent="流式生成中"),L?.bodyEl&&(L.bodyEl.textContent=H))}});if(u(),l||P||E?.signal?.aborted||S?.outcome?.cancelReason||S?.meta?.errorReason==="aborted"){!l&&!P&&p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}let v=((Array.isArray(S?.blocks)?S.blocks.find(C=>C&&typeof C.text=="string"&&C.text.trim()):null)?.text||H||S?.headline||"").trim();if(S?.state==="done"&&v){let C=S?.meta?.model||S?.meta?.provider||"AI 已完成";p({title:"AI 伴读解读",statusText:String(C),bodyText:v,isFallbackOrEmpty:!1})}else{let C=`当前未配置可用在线 AI 模型（或处于离线状态），以下为未落盘的本地启发式参考提要：

`+(v||"暂未生成解读内容，请在「AI 调度中枢」完成模型配置后重试。");p({title:"AI 伴读解读",statusText:"未配置/离线",bodyText:C,isFallbackOrEmpty:!0})}}catch(S){if(u(),l)return;if(P||E?.signal?.aborted){p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}p({title:"AI 伴读解读",statusText:"调用失败",bodyText:`AI 伴读未能完成（${jt(S,"请检查模型配置或网络连接")}）。可点击下方「⚙ 配置 AI 模型」检查渠道设置。`,isFallbackOrEmpty:!0})}}},{id:"capture-quote-common",group:"reading",label:"存为金句资产",subtitle:"调用 common.captureQuote 沉淀为常用模块台账",glyph:"💡",sourceType:"ecosystem",sourcePlugin:"小驴常用",sourcePluginId:"xiaolv-common",requiresPlugin:"xiaolv-common",preferredBlockKinds:["quote","paragraph"],execute:async e=>{let r=c,n=r.xiaolvCommon||r.lvCommon,o=I(e),a=ee(o);if(n&&typeof n.captureQuote=="function"&&a)try{await n.captureQuote({quote:a,sourceBlockId:e}),d("已通过 captureQuote 将金句存入小驴常用语资产库",2200,"info","块助手");return}catch{}te().openMenu(e,o||s.body)}},{id:"contacts-interaction",group:"reading",label:"记一笔人脉互动",subtitle:"搜索联系人并经用户显式确认后记入互动记录",glyph:"👤",sourceType:"ecosystem",sourcePlugin:"小驴人脉",sourcePluginId:"siyuan-contacts",requiresPlugin:"siyuan-contacts",execute:async e=>{let r=c,n=r.siyuanContacts||r.xiaolvContacts||r.lvContacts,o=I(e),a=ee(o);if(n&&typeof n.searchPeople=="function"&&a)try{let l=a.slice(0,24).replace(/[\r\n\t]/g," ").trim(),f=await n.searchPeople(l);if(f&&f.length>0&&typeof n.recordInteraction=="function"){let u=f[0];if(!await tn("确认记入人脉互动",`是否为「${u.name}」记入一条关联互动记录？（严禁未经确认静默写入）`)){d("已取消写入人脉互动",1600,"info","块助手");return}let A=H=>String(H).padStart(2,"0"),E=new ve,P=`${E.getFullYear()}-${A(E.getMonth()+1)}-${A(E.getDate())}`;await n.recordInteraction([u.docId],{ref:`((${e}))`,note:a.slice(0,120),date:P}),d(`小驴人脉：已为「${u.name}」记入一笔互动记录`,2400,"info","块助手");return}}catch{}te().openMenu(e,o||s.body)}},{id:"bind-checkin-item",group:"time",label:"设为打卡项",subtitle:"双向绑定笔记锚点，纳入每日打卡习惯追踪",glyph:"⏱️",sourceType:"ecosystem",sourcePlugin:"小驴打卡",sourcePluginId:"siyuan-checkin",requiresPlugin:"siyuan-checkin",supportsBatch:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let r=c,n=r.siyuanCheckin||r.xiaolvCheckin||r.lvCheckin,o=I(e),a=ee(o);if(n&&typeof n.createItemFromBlock=="function"&&a)try{let l=(a.split(`
`)[0]||"").trim().slice(0,40)||"笔记打卡",f=!!(o?.closest('[data-type="NodeListItem"][data-subtype="t"]')||o?.classList.contains("protyle-action--task"));await n.createItemFromBlock({blockId:e,name:l,icon:"⏱️",priority:f?"pinned":"normal"}),d(`已成功绑定打卡项「${l}」`,2200,"info","块助手");return}catch{}te().openMenu(e,o||s.body)}},{id:"add-memo",group:"time",label:"记为日常备忘",subtitle:"沉淀为小驴管家日程（单写，首行 <= 60 字）",glyph:"⏰",sourceType:"ecosystem",sourcePlugin:"小驴管家",sourcePluginId:"siyuan-home",requiresPlugin:"siyuan-home",singleOnly:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let r=c,n=r.siyuanHome||r.xiaolvHome||r.lvHome,o=I(e),a=ee(o);if(n&&typeof n.addMemo=="function"&&a)try{let l=(a.split(`
`)[0]||"").trim().slice(0,60),f=A=>String(A).padStart(2,"0"),u=new ve,p=`${u.getFullYear()}-${f(u.getMonth()+1)}-${f(u.getDate())}`;await n.addMemo(l,p),d("已记入小驴管家今日备忘",2200,"info","块助手");return}catch{}te().openMenu(e,o||s.body)}},{id:"copy-code-for-snippet",group:"native",label:"复制代码供雷切",subtitle:"仅对代码块显隐，本地复制代码片段（不触碰 /api/snippet/*）",glyph:"⚡",sourceType:"ecosystem",sourcePlugin:"小驴雷切",sourcePluginId:"siyuan-speed-switch",requiresPlugin:"siyuan-speed-switch",preferredBlockKinds:["code"],isAvailable:e=>e?.blockKind==="code",execute:async e=>{let r=I(e),n=ee(r);if(!n){d("当前代码块内容为空",1800,"info","块助手");return}await Ce(n)&&d("已本地复制代码块正文，可在雷切中按需粘贴",2400,"info","块助手")}},{id:"community-mindmap",group:"community",label:"切换思维导图模式",subtitle:"为当前列表/大纲块注入导图属性，以脑图模式展开",glyph:"🧠",sourceType:"community",sourcePlugin:"思维导图",sourcePluginId:"sy-mindmap",requiresPlugin:"mindmap",singleOnly:!0,preferredBlockKinds:["list","heading"],isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="list"||e?.blockKind==="heading"),execute:async e=>{try{if(X(e)){d("当前文档处于只读状态，已拦截导图切换",1800,"info","块助手");return}let o=(await F("/api/attr/getBlockAttrs",{id:e}))?.data?.["custom-sy-list-mindmap"]==="true"?"false":"true";await F("/api/attr/setBlockAttrs",{id:e,attrs:{"custom-sy-list-mindmap":o}}),d(o==="true"?"已开启当前块思维导图视图":"已恢复常规大纲排版",1800,"info","块助手")}catch(r){d(`导图切换失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-pangu-spacing",group:"organization",label:"中英文加空格（盘古排版）",subtitle:"规范段落排版，中西文混排自动补齐空格",glyph:"␣",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,r,n)=>{if(X(e)){d("当前文档处于只读状态，已拦截排版改写",1800,"info","块助手");return}let o=n&&n.length>1?n:[e],a=0;try{for(let i of o){let l=I(i),f=l?.getAttribute("data-type");if(f==="NodeCodeBlock"||f==="NodeMathBlock"||f==="NodeHTMLBlock"||f==="NodeTable")continue;let u=await ct(i,l);if(!u)continue;let p=Nt(u,A=>A.replace(/([\u4e00-\u9fa5])([a-zA-Z0-9])/g,"$1 $2").replace(/([a-zA-Z0-9])([\u4e00-\u9fa5])/g,"$1 $2"));p!==u&&(await F("/api/block/updateBlock",{id:i,dataType:"markdown",data:p}),a++)}o.length>1?d(`批量排版完成：已优化 ${a}/${o.length} 个块的中英文空格`,2200,"info","块助手"):a>0?d("排版优化：已补充中英文空格",1800,"info","块助手"):d("当前文本排版已非常规范，无需加空格",1500,"info","块助手")}catch(i){d(`排版失败: ${i?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-convert-punctuation",group:"organization",label:"标点符号全半角纠错",subtitle:"将中文语境中的半角逗号句号自动修正为全角",glyph:"，",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,r,n)=>{if(X(e)){d("当前文档处于只读状态，已拦截标点改写",1800,"info","块助手");return}let o=n&&n.length>1?n:[e],a=0;try{for(let i of o){let l=I(i),f=l?.getAttribute("data-type");if(f==="NodeCodeBlock"||f==="NodeMathBlock"||f==="NodeHTMLBlock"||f==="NodeTable")continue;let u=await ct(i,l);if(!u)continue;let p=Nt(u,A=>A.replace(/([\u4e00-\u9fa5]),/g,"$1，").replace(/([\u4e00-\u9fa5])\./g,"$1。").replace(/([\u4e00-\u9fa5]);/g,"$1；").replace(/([\u4e00-\u9fa5]):/g,"$1："));p!==u&&(await F("/api/block/updateBlock",{id:i,dataType:"markdown",data:p}),a++)}o.length>1?d(`批量纠错完成：已规范化 ${a}/${o.length} 个块的标点符号`,2200,"info","块助手"):a>0?d("已完成标点符号全角规范化",1800,"info","块助手"):d("当前段落标点符号已符合中文规范",1500,"info","块助手")}catch(i){d(`标点纠错失败: ${i?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-database-attr",group:"organization",label:"编辑结构化属性",subtitle:"查看并快速调整当前块的原生自定义属性与标签",glyph:"🏷️",sourceType:"community",sourcePlugin:"属性增强",sourcePluginId:"siyuan-database",requiresPlugin:"database",isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="av"||!!(e?.isAv||e?.hasAv)),execute:async e=>{try{let r=I(e),n=await F("/api/attr/getBlockAttrs",{id:e}),o=Object.keys(n?.data||{}),a=r?.querySelector?.(".protyle-attr");a&&a.click(),d(`当前块包含 ${o.length} 项属性（已聚焦属性栏）`,2200,"info","块助手")}catch{d("查询属性失败",2e3,"error","块助手")}}},{id:"plugin-wordcount",group:"organization",label:"统计当前块与子块字数",subtitle:"计算当前块及所属下级的所有中英文字数与字符数",glyph:"🔢",sourceType:"community",sourcePlugin:"字数统计",sourcePluginId:"siyuan-wordcount",requiresPlugin:"wordcount",supportsBatch:!0,execute:(e,r,n)=>{let o=n&&n.length>1?n:[e],a=0,i=0;for(let l of o){let f=I(l),u=ee(f);a+=u.replace(/\s+/g,"").length,i+=(u.match(/[\u4e00-\u9fa5]|[a-zA-Z0-9]+/g)||[]).length}o.length>1?d(`多选字数统计（${o.length} 块）：共 ${a} 字符 · 约 ${i} 词`,2800,"info","块助手"):d(`字数统计：共 ${a} 字符 · 约 ${i} 词`,2400,"info","块助手")}},{id:"plugin-table-format",group:"organization",label:"格式化表格排版",subtitle:"自动规范 Markdown 表格各列对齐与管道符间距",glyph:"▦",sourceType:"community",sourcePlugin:"表格排版",sourcePluginId:"siyuan-plugin-markdown-table",requiresPlugin:"table",preferredBlockKinds:["table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind==="table",execute:async e=>{try{let r=I(e);if(X(e,r)){d("当前文档处于只读状态，已拦截表格修改",1800,"info","块助手");return}let n=r?.querySelector("table");if(!n){d("当前块不是表格",1800,"info","块助手");return}let o=Array.from(n.rows);if(o.length===0)return;let a=[];o.forEach(f=>{Array.from(f.cells).forEach((u,p)=>{a[p]=Math.max(a[p]||0,(u.textContent||"").trim().length)})});let i=[];o.forEach(f=>{Array.from(f.cells).forEach((u,p)=>{let A=Math.max(64,(a[p]||4)*14);i.length<=p&&i.push(A)})});let l=await F("/api/attr/setBlockAttrs",{id:e,attrs:{"custom-table-col-widths":i.join(",")}});if(l?.code!==0){d(`表格优化失败: ${l?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已规范化表格列宽并持久化排版",1800,"info","块助手")}catch{d("表格优化处理失败",2e3,"error","块助手")}}},{id:"plugin-toc-locate",group:"native",label:"在大纲树中高亮定位",subtitle:"在大纲面板中迅速平滑滚动并高亮当前标题项",glyph:"📑",sourceType:"community",sourcePlugin:"浮动大纲",sourcePluginId:"siyuan-plugin-toc",requiresPlugin:"toc",preferredBlockKinds:["heading"],isAvailable:e=>e?.blockKind==="heading",execute:async e=>{let r=typeof e=="string"?e.trim():String(e??"").trim(),n=i=>typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(i):String(i).replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n\f\0]/g,""),a=(i=>{if(!i||typeof s>"u"||typeof s.querySelectorAll!="function")return null;let l=n(i),f=[`.sy__outline [data-node-id="${l}"]`,`.sy__outline [data-id="${l}"]`,`.protyle-outline [data-node-id="${l}"]`,`.protyle-outline [data-id="${l}"]`,`.b3-list--outline [data-node-id="${l}"]`,`.b3-list--outline [data-id="${l}"]`,`[data-node-id="${l}"].protyle-outline__item`].join(", "),u=[];try{u=Array.from(s.querySelectorAll(f))}catch{return null}return u.find(p=>{if(!p)return!1;let A=p.getAttribute?.("data-node-id"),E=p.getAttribute?.("data-id");if(A!==i&&E!==i||p.closest?.('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"], [contenteditable=""]')||Ne(p))return!1;let P=p.closest?.(".sy__outline, .protyle-outline, .b3-list--outline")||null,H=!!p.classList?.contains?.("protyle-outline__item");if(!P&&!H||P&&P.closest?.("[data-node-id]"))return!1;let k=p.parentElement?.closest?.("[data-node-id]")||null;if(k){if(!P)return!1;let L=H||!!p.classList?.contains?.("b3-list-item"),S=!!(k.classList?.contains?.("protyle-outline__item")||k.classList?.contains?.("b3-list-item"));if(!L||!S||!ze(P,k))return!1}return!0})||null})(r);a?(typeof a.scrollIntoView=="function"&&a.scrollIntoView({behavior:"smooth",block:"center"}),a.classList.add("b3-list-item--focus"),$e(()=>a.classList.remove("b3-list-item--focus"),1500),d("已在大纲树中高亮定位",1600,"info","块助手")):d(`已锁定大纲节点 ((${e}))`,1800,"info","块助手")}},{id:"plugin-mermaid-zoom",group:"organization",label:"查看与导出图表",subtitle:"以高清矢量模式浏览并导出当前 Mermaid / 图表代码块",glyph:"📊",sourceType:"community",sourcePlugin:"图表增强",sourcePluginId:"siyuan-mermaid",requiresPlugin:"mermaid",isAvailable:e=>{if(e?.blockKind==="math")return!1;if(e?.hasMermaid)return!0;let r=e?.blockId||e?.id;if(r&&typeof s<"u"){let n=I(String(r));if(n){let o=n.getAttribute("data-type");if(o==="NodeMathBlock")return!1;let a=(n.getAttribute("data-subtype")||"").toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)$/i.test(a))return!0;if(o==="NodeCodeBlock"){let i=(n.querySelector(".protyle-action__language")?.textContent||n.textContent||"").trim().toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)\b/.test(i))return!0}if(n.querySelector('[data-subtype="mermaid"], [data-subtype="echarts"], [data-subtype="graphviz"], [data-subtype="plantuml"], .language-mermaid, .language-echarts, .language-graphviz, .language-plantuml'))return!0}}return!!(e?.hasSvg&&e?.blockKind==="code")},execute:async e=>{let n=I(e)?.querySelector("svg");if(n){let o=new XMLSerializer().serializeToString(n),a=new Blob([o],{type:"image/svg+xml;charset=utf-8"}),i=URL.createObjectURL(a);c.open(i,"_blank"),$e(()=>URL.revokeObjectURL(i),1e4),d("已在新窗口放大查看 Mermaid 矢量图",2e3,"info","块助手")}else d("当前块未渲染出图表",1800,"info","块助手")}}].forEach(e=>{x.customRegisteredActionIds?.has?.(e.id)||be.set(e.id,e)})};bn();let Wt=t=>{if(t.actionType==="script")throw new Error("Wave 1C 已清退自定义 JS 脚本动作，仅支持声明式前后缀与属性写");let e={id:t.id,group:t.group||"community",label:t.label,subtitle:t.subtitle||"用户自定义块动作",glyph:t.glyph||"⚡",sourceType:"custom",sourcePlugin:"自定义动作",installed:!0,isAvailable:r=>!r?.isReadOnly,execute:async r=>{try{if(X(r)){d("当前文档处于只读状态，已拦截自定义写入",1800,"info","块助手");return}if(t.actionType==="prefix-suffix"){let n=I(r),o=await ct(r,n),a=o.match(/^(\#{1,6}\s+|\>\s+|[-*+]\s*\[[ xX]\]\s+|[-*+]\s+)/),i=a?a[1]:"",l=i?o.slice(i.length):o,f=`${i}${t.prefix||""}${l}${t.suffix||""}`;await F("/api/block/updateBlock",{id:r,dataType:"markdown",data:f}),d("已执行自定义前后缀排版",1800,"info","块助手")}else if(t.actionType==="attr"&&t.attrKey){let n=t.attrKey.trim(),o=/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(n)?n:`custom-${n.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`;await F("/api/attr/setBlockAttrs",{id:r,attrs:{[o]:t.attrValue||"1"}}),d(`已写入自定义块属性 ${o}`,1800,"info","块助手")}}catch(n){d(`执行自定义动作失败: ${n?.message||"未知"}`,2200,"error","块助手")}}};return be.set(e.id,e),e};ot().forEach(e=>Wt(e));let yn=5e3,$t=0,Gt="",hn="",vn=0,sr=new Set(["plugin-pangu-spacing","plugin-convert-punctuation","plugin-wordcount","plugin-table-format","plugin-toc-locate","plugin-mermaid-zoom","plugin-database-attr"]),lr=()=>{let t=typeof c<"u"?c:null,e=t?.siyuan?.ws?.app?.plugins,r=new Set;if(Array.isArray(e))for(let i of e){if(i?.isUnloaded||i?.unloaded||i?.disposing)continue;let l=String(i?.name||i?.id||"").trim();l&&r.add(l)}for(let i of Ct){let l=String(i||"").trim();l&&r.add(l)}if(t){try{let i=Bn();for(let l of i.keys()){let f=String(l||"").trim().toLowerCase();f&&f!=="siyuan-exoskeleton"&&f!=="exoskeleton"&&f!=="siyuan-quickgate"&&f!=="quickgate"&&r.add(String(l).trim())}}catch{}(t.xiaolvCards||t.lvCards||t.siyuanCards)&&r.add("siyuan-lv-cards"),(t.siyuanExam||t.xiaolvExam||t.lvExam)&&r.add("siyuan-exam"),(t.siyuanGlean||t.xiaolvGlean||t.lvGlean)&&r.add("siyuan-glean"),(t.xiaolvCommon||t.lvCommon)&&r.add("xiaolv-common"),(t.siyuanContacts||t.xiaolvContacts||t.lvContacts)&&r.add("siyuan-contacts"),(t.siyuanCheckin||t.xiaolvCheckin||t.lvCheckin)&&r.add("siyuan-checkin"),(t.siyuanHome||t.xiaolvHome||t.lvHome)&&r.add("siyuan-home"),(t.siyuanSpeedSwitch||t.xiaolvSpeedSwitch||t.lvSpeedSwitch)&&r.add("siyuan-speed-switch")}let n=Array.isArray(e)||r.size>0,o=Array.isArray(e)?e.map(i=>String(i?.name||i?.id||"")).join("|"):"",a=Array.from(r).sort().join(",");return{w:t,plugins:e,installedPluginIds:r,hasKnownPluginEnv:n,appFingerprint:o,ownersFingerprint:a}},vt=(t=!1)=>{try{let{plugins:e,installedPluginIds:r,hasKnownPluginEnv:n,appFingerprint:o,ownersFingerprint:a}=lr(),i=ve.now();if(!t&&$t>0&&i-$t<yn&&o===Gt&&a===hn)return Array.from(be.values());for(let l of be.values())if(l.sourceType==="native"||l.sourceType==="custom"||sr.has(l.id))l.installed=!0;else if(l.sourceType==="ecosystem"){let f=l.requiresPlugin||l.sourcePluginId;l.installed=n&&f?r.has(f):!0}else if(l.sourceType==="community"){let f=l.requiresPlugin||l.sourcePluginId||"";if(f&&Array.isArray(e)){let u=new RegExp(f.replace(/siyuan-plugin-|sy-/g,""),"i");l.installed=Array.from(r).some(p=>u.test(p))}else l.installed=!0}if(Array.isArray(e))for(let l of e){let f=String(l.name||l.id||""),u=String(l.displayName||l.name||f);if(!/^(siyuan-(lv-cards|exam|glean|checkin|home|contacts|speed-switch)|xiaolv-common)$/.test(f)&&Array.isArray(l.commands))for(let p of l.commands){if(!p||!p.langKey)continue;let A=String(p.langKey).toLowerCase(),E=String(p.langText||"").toLowerCase();if(/setting|config|reload|about|version|theme|window|dock|toggle|help|update|market|sidebar|workspace|tab|layout|fullscreen|export-all|sync|backup/i.test(A)||/设置|配置|关于|主题|重载|窗口|侧栏|全屏|帮助|更新|集市|备份|同步/i.test(E)||!(/块|段落|选择|选区|文字|列表|表格|代码|公式|引用|行|block|select|format|trans|pangu|table|code|math|attr|cloze|card|quiz|qa/i.test(`${A} ${E}`)||/doAction|do-action/i.test(A)))continue;let H=`plugin-cmd:${f}:${p.langKey}`,k=async L=>{try{typeof p.callback=="function"?p.callback(L):d(`已触发插件【${u}】命令: ${p.langText||p.langKey}`,2e3,"info","块助手")}catch(S){d(`执行插件命令失败: ${S?.message||"未知"}`,2e3,"error","块助手")}};if(be.has(H)){let L=be.get(H);L&&(L.installed=!0,L.label=p.langText||p.langKey,L.execute=k)}else{let L={id:H,group:"community",label:p.langText||p.langKey,subtitle:`[${u}] 快捷命令`,glyph:"🔌",sourcePlugin:u,sourcePluginId:f,sourceType:"plugin-discovery",installed:!0,enabledByDefault:!1,isPinnedByDefault:!1,execute:k};be.set(H,L)}}}$t=i,Gt=o,hn=a,vn++}catch{}return Array.from(be.values())};vt();let cr=t=>{if(typeof s>"u")return;Mt(),dt("lv-block-action-store-mask"),vt(!0);let e=je(),r=new Set(e.enabledActionIds),n=[...e.pinnedActionIds],o=Oe(e.doubleClickActionId),a="ready",i="all",l="",f="",u=Array.from(be.values()),p=typeof c<"u"&&c.innerWidth<=640,A=[{id:"ready",label:"全部已就绪",glyph:"🌟",desc:"所有可立即调用的块级能力"},{id:"pinned",label:"优先常驻",glyph:"⭐",desc:"装配进块菜单顶栏的 1~5 项极速直达动作"},{id:"layout",label:"结构与排版",glyph:"🏛️",desc:"聚焦专注、折叠展开、类型转换、同级排序、克隆与排版",matchGroups:["native","organization"]},{id:"reference",label:"引用与复用",glyph:"🔗",desc:"块引用、嵌入块、纯文本与块 ID 快速复用",matchGroups:["clipboard"]},{id:"study",label:"记忆与备考",glyph:"🧠",desc:"小驴闪卡与考试专属能力：问答卡、填空制卡与题库",matchGroups:["study","flashcard"]},{id:"reading",label:"读库与剪藏",glyph:"📖",desc:"小驴拾遗专属能力：加入读库、伴读解读与文献引用",matchGroups:["reading","knowledge"]},{id:"lifestyle",label:"打卡与日常",glyph:"⏱️",desc:"小驴打卡与管家专属能力：习惯绑定、便签待办与日记",matchGroups:["time"]},{id:"community",label:"扩展与工具",glyph:"🔌",desc:"思维导图、Mermaid、看板与用户自定义动作",matchGroups:["community","plugin","custom"]},{id:"uninstalled",label:"集市推荐",glyph:"🛒",desc:"思源官方集市第三方优质插件推荐扩展"}],E=(b,y)=>{if(y==="ready")return b.installed!==!1;if(y==="uninstalled")return b.installed===!1;if(y==="pinned")return n.includes(b.id);let m=A.find(h=>h.id===y);return!m?.matchGroups||b.sourceType==="custom"&&y==="community"?!0:m.matchGroups.includes(b.group||"")},P=b=>{if(b.sourceType==="custom")return{color:"#ec4899",bg:"rgba(236, 72, 153, 0.12)",border:"rgba(236, 72, 153, 0.3)"};switch(b.group){case"native":case"organization":return{color:"#3b82f6",bg:"rgba(59, 130, 246, 0.12)",border:"rgba(59, 130, 246, 0.25)"};case"clipboard":return{color:"#06b6d4",bg:"rgba(6, 182, 212, 0.12)",border:"rgba(6, 182, 212, 0.25)"};case"study":case"flashcard":return{color:"#8b5cf6",bg:"rgba(139, 92, 246, 0.12)",border:"rgba(139, 92, 246, 0.25)"};case"reading":case"knowledge":return{color:"#10b981",bg:"rgba(16, 185, 129, 0.12)",border:"rgba(16, 185, 129, 0.25)"};case"time":return{color:"#f97316",bg:"rgba(249, 115, 22, 0.12)",border:"rgba(249, 115, 22, 0.25)"};default:return{color:"#6366f1",bg:"rgba(99, 102, 241, 0.12)",border:"rgba(99, 102, 241, 0.25)"}}},H=s.createElement("div");H.id="lv-block-action-store-mask",H.style.cssText=`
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
        `;let k=s.createElement("div");k.className="lv-action-store-modal",k.style.cssText=`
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
        `;let L=s.createElement("div");L.className="lv-store-header",L.style.cssText=`
            padding: 16px 24px 14px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
            background: linear-gradient(135deg, color-mix(in srgb, var(--b3-theme-primary, #6366f1) 9%, var(--b3-theme-surface)) 0%, var(--b3-theme-surface) 100%);
        `;let S=pe();L.innerHTML=`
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
                    <input type="checkbox" class="lv-store-master-checkbox" ${S?"checked":""} />
                    <span>启用块助手</span>
                    <span class="lv-store-master-state" style="font-size:11px;opacity:0.75;">(${S?"已启用":"已停用"})</span>
                </label>
                <button class="lv-store-close-btn" style="border: none; background: transparent; cursor: pointer; font-size: 18px; line-height: 1; color: var(--b3-theme-on-surface-light, #94a3b8); width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: all 0.15s ease;" title="关闭 (Esc)">✕</button>
            </div>
        `;let T=L.querySelector(".lv-store-master-checkbox"),v=L.querySelector(".lv-store-master-state"),C=b=>{T&&(T.checked=b),v&&(v.textContent=b?"(已启用)":"(已停用)")};T?.addEventListener("change",()=>{let b=!!T.checked;In(b,{keepStoreDialog:!0}),C(b),d(b?"已启用全生态块助手":"已停用全生态块助手（Alt+B 与右缘胶囊已关闭）",2e3,"info","块助手")});let N=b=>{if(!H.isConnected){typeof c<"u"&&c.removeEventListener("lv-block-assistant-toggle",N);return}let y=b?.detail?.enabled;C(typeof y=="boolean"?y:pe())};typeof c<"u"&&c.addEventListener("lv-block-assistant-toggle",N);let _=s.createElement("div");_.className="lv-store-dblclick-bar",_.style.cssText=`
            padding: 9px 24px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 4%, var(--b3-theme-surface));
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
        `,_.innerHTML=`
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
        `;let z=_.querySelector(".lv-store-altb-only-checkbox");z?.addEventListener("change",()=>{let b=!!z.checked;x.setLvEcosystemToggles?.({blockAssistantAltBOnly:b}),d(b?"已开启：仅快捷键 Alt+B 唤醒（隐藏悬浮入口）":"已恢复静止点选悬浮入口",1800,"info","块助手")});let W=_.querySelector(".lv-store-dblclick-select"),Le=()=>{if(!W)return;let b=u.filter(m=>m.installed!==!1&&r.has(m.id)&&!m.destructive&&m.id!=="delete-block");if(o!==we&&!b.some(m=>m.id===o)){let m=b.find(h=>h.id===He)||b[0];o=m?m.id:we}let y=[`<option value="${we}" ${o===we?"selected":""}>🚫 关闭双击（仅单击展开菜单）</option>`,...b.map(m=>`<option value="${j(m.id)}" ${m.id===o?"selected":""}>${j(m.glyph||"⚡")} ${j(m.label)}</option>`)];W.innerHTML=y.join(""),W.value=o};W?.addEventListener("change",()=>{o=Oe(W.value);let b=je();Tt({...b,doubleClickActionId:o}),d(o===we?"已关闭块助手双击触发":"已更新块助手双击触发动作",1800,"info","块助手")});let re=s.createElement("div");re.className="lv-store-pinned-dock",re.style.cssText=`
            padding: 12px 24px 14px;
            background: color-mix(in srgb, #f59e0b 5%, var(--b3-theme-surface));
            border-bottom: 1px solid color-mix(in srgb, #f59e0b 22%, transparent);
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;let ie=()=>{re.innerHTML=`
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
            `;let b=re.querySelector(".lv-store-dock-slots");if(b){for(let y=0;y<5;y++){let m=n[y],h=m?be.get(m):null,$=s.createElement("div");$.className="lv-dock-bento-slot",h?($.style.cssText=`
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
                    `,$.innerHTML=`
                        <div style="display: flex; align-items: center; justify-content: space-between; gap: 4px;">
                            <span style="font-size: 10px; font-weight: 700; color: #b45309; background: rgba(245, 158, 11, 0.22); border-radius: 4px; padding: 1px 5px; flex-shrink: 0;">#${y+1}</span>
                            <div style="display: flex; align-items: center; gap: 2px;">
                                <button type="button" class="lv-dock-move-left" data-id="${h.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;opacity:${y===0?"0.25":"0.85"};border-radius:3px;" ${y===0?"disabled":""} title="前移一位">←</button>
                                <button type="button" class="lv-dock-move-right" data-id="${h.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;opacity:${y===n.length-1?"0.25":"0.85"};border-radius:3px;" ${y===n.length-1?"disabled":""} title="后移一位">→</button>
                                <button type="button" class="lv-dock-remove" data-id="${h.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;color:#ef4444;opacity:0.85;border-radius:3px;" title="从常驻槽移除">✕</button>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 6px; margin-top: 5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                            <span style="font-size: 14px; flex-shrink: 0;">${j(h.glyph||"⚡")}</span>
                            <span style="font-weight: 600; font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${j(h.label)}">${j(h.label)}</span>
                        </div>
                    `):($.style.cssText=`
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
                    `,$.innerHTML=`
                        <span style="font-size: 10px; opacity: 0.65; font-weight: 600;">#${y+1} 空闲槽位</span>
                        <span style="font-size: 10.5px; opacity: 0.85; margin-top: 2px;">+ 点击卡片 ⭐ 填入</span>
                    `),b.appendChild($)}re.querySelectorAll(".lv-dock-move-left").forEach(y=>{y.addEventListener("click",()=>{let m=y.getAttribute("data-id");if(!m)return;let h=n.indexOf(m);if(h>0&&n[h]!==void 0&&n[h-1]!==void 0){let $=n[h];n[h]=n[h-1],n[h-1]=$,ie(),U(),q()}})}),re.querySelectorAll(".lv-dock-move-right").forEach(y=>{y.addEventListener("click",()=>{let m=y.getAttribute("data-id");if(!m)return;let h=n.indexOf(m);if(h<n.length-1&&h!==-1&&n[h]!==void 0&&n[h+1]!==void 0){let $=n[h];n[h]=n[h+1],n[h+1]=$,ie(),U(),q()}})}),re.querySelectorAll(".lv-dock-remove").forEach(y=>{y.addEventListener("click",()=>{let m=y.getAttribute("data-id");if(!m)return;let h=n.indexOf(m);h!==-1&&(n.splice(h,1),ie(),U(),q())})}),re.querySelector(".lv-dock-clear-all")?.addEventListener("click",async()=>{n=[],ie(),U(),q()})}},B=s.createElement("div");B.className="lv-store-filter-bar",B.style.cssText=`
            padding: 12px 24px 10px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            flex-direction: column;
            gap: 10px;
            background: var(--b3-theme-surface);
        `;let R=s.createElement("div");R.className="lv-store-search-row",R.style.cssText="display: flex; align-items: center; flex-wrap: wrap; gap: 10px;",R.innerHTML=`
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
        `;let M=s.createElement("div");M.style.cssText=`
            display: flex;
            align-items: center;
            gap: 6px;
            flex-wrap: wrap;
            font-size: 11.5px;
        `,M.innerHTML=`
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
        `;let w=s.createElement("div");w.className="lv-store-custom-drawer",w.style.cssText=`
            display: none;
            padding: 12px 16px;
            background: color-mix(in srgb, var(--b3-theme-surface) 92%, var(--b3-theme-primary) 8%);
            border: 1px solid color-mix(in srgb, var(--b3-theme-primary, #6366f1) 28%, transparent);
            border-radius: 10px;
            flex-direction: column;
            gap: 9px;
            font-size: 12px;
        `,w.innerHTML=`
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
        `;let G=s.createElement("div");G.style.cssText=`
            position: relative;
            width: 100%;
            overflow: hidden;
            mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
            -webkit-mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
        `;let ye=s.createElement("div");ye.className="lv-store-tabs",ye.style.cssText=`
            display: flex;
            align-items: center;
            gap: 6px;
            overflow-x: auto;
            padding: 2px 2px 4px;
            scrollbar-width: none;
        `,G.appendChild(ye);let ge=s.createElement("div");ge.className="lv-store-content",ge.style.cssText=`
            flex: ${p?"1 0 auto":"1"};
            min-height: ${p?"240px":"0"};
            overflow-y: ${p?"visible":"auto"};
            padding: 16px 24px;
            display: grid;
            grid-template-columns: ${p?"1fr":"repeat(auto-fill, minmax(270px, 1fr))"};
            gap: 12px;
            align-content: start;
        `;let Z=s.createElement("div");Z.className="lv-store-footer",Z.style.cssText=`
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
                已启用 ${r.size} 项 · 常驻 ${n.length}/5 项
            </div>
            <button class="lv-store-save-btn" style="padding: 7px 20px; border-radius: 8px; border: none; background: var(--b3-theme-primary, #6366f1); color: var(--b3-theme-on-primary, #ffffff); cursor: pointer; font-weight: 600; font-size: 13px; box-shadow: 0 2px 8px rgba(99, 102, 241, 0.35); transition: all 0.15s ease;">完成并生效</button>
        `;let q=()=>{if(ge.innerHTML="",a==="uninstalled"){let m=s.createElement("div");m.style.cssText=`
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
                `,m.innerHTML="<span>💡</span><span>以下为思源官方集市第三方优质插件专属能力（当前尚未安装）。在思源集市安装对应插件后，动作将自动点亮并移入上方【已就绪】供您随时调用。</span>",ge.appendChild(m)}let b=l.trim().toLowerCase(),y=u.filter(m=>{let h=m.installed!==!1;if(a==="uninstalled"){if(h)return!1}else if(!h)return!1;if(!E(m,a))return!1;let $=r.has(m.id),se=n.includes(m.id);return!(i==="enabled"&&!$||i==="disabled"&&$||i==="pinned"&&!se||b&&!`${m.label} ${m.subtitle||""} ${m.sourcePlugin||""} ${m.id} ${(m.tags||[]).join(" ")}`.toLowerCase().includes(b))});if(y.length===0){let m=s.createElement("div");m.style.cssText="grid-column: 1 / -1; padding: 48px 16px; text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 13px; display: flex; flex-direction: column; align-items: center; gap: 10px;";let h=a==="uninstalled"?"太棒了！已安装全部推荐插件能力":b?`未找到与「${j(l)}」匹配的块动作`:a==="pinned"?"暂无优先常驻动作 · 点击卡片上的【⭐ 设为优先】放入顶端槽位":i!=="all"?"当前筛选状态下暂无符合条件的动作":"当前分类暂无可启用的动作";if(m.innerHTML=`<div>${h}</div>`,b){let $=s.createElement("button");$.type="button",$.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",$.textContent="清空搜索词",$.addEventListener("click",()=>{l="",ce.value="",g.style.display="none",q()}),m.appendChild($)}else if(a==="pinned"){let $=s.createElement("button");$.type="button",$.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",$.textContent="前往【全部已就绪】挑选",$.addEventListener("click",()=>{a="ready",me(),q()}),m.appendChild($)}ge.appendChild(m);return}y.forEach(m=>{let h=r.has(m.id),$=n.includes(m.id),se=m.installed!==!1,he=$?n.indexOf(m.id)+1:0,oe=P(m),le=s.createElement("div");le.className="lv-action-store-card",le.style.cssText=`
                    position: relative;
                    background: ${$?"color-mix(in srgb, #f59e0b 6%, var(--b3-theme-surface))":h?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 3%, var(--b3-theme-surface))":"var(--b3-theme-surface)"};
                    border: 1.5px solid ${$?"rgba(245, 158, 11, 0.55)":h?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 35%, transparent)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.2))"};
                    border-radius: 12px;
                    padding: 13px 15px;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    box-shadow: ${$?"0 6px 18px -4px rgba(245, 158, 11, 0.16)":h?"0 4px 12px -2px rgba(99, 102, 241, 0.06)":"0 1px 3px rgba(0, 0, 0, 0.03)"};
                    opacity: ${se?h?"1":"0.72":"0.85"};
                    cursor: ${se?"pointer":"default"};
                    transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
                `;let Ht=j(m.sourcePlugin||"小驴生态"),Qt=j(m.id),Yt=j(m.label),hr=j(m.subtitle||"精选块级动作"),vr=j(m.glyph||"⚡"),Xt=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 10%, transparent); color: var(--b3-theme-primary, #6366f1); font-weight: 500;">${Ht}</span>`;m.sourceType==="native"?Xt='<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(14, 165, 233, 0.12); color: var(--lv-ba-info-text, #0284c7); font-weight: 500;">思源原生</span>':(m.sourceType==="community"||m.sourceType==="plugin-discovery")&&(Xt=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(245, 158, 11, 0.14); color: var(--lv-ba-warn-text, #b45309); font-weight: 500;">${j(m.sourcePlugin||"第三方插件")}</span>`);let xr=se?'<span style="font-size: 10.5px; color: var(--lv-ba-ok-text, #10b981); display: flex; align-items: center; gap: 3px; font-weight: 500;">● 已就绪</span>':'<span style="font-size: 10.5px; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.14); padding: 1px 6px; border-radius: 4px; display: flex; align-items: center; gap: 3px; font-weight: 500;">○ 待安装插件</span>',kr=$?`<span style="font-size: 10px; font-weight: 700; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.22); border-radius: 4px; padding: 1px 6px;">#${he} 优先常驻</span>`:"",wr=$?"#f59e0b":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.28))",Er=$?"rgba(245, 158, 11, 0.16)":"transparent",Ar=$?"var(--lv-ba-warn-text, #d97706)":"var(--b3-theme-on-surface-light, #64748b)",Tr=$?"已设为优先常驻项，点击取消常驻":n.length>=5?"常驻槽位已满 (5/5)，点击将自动替换第 5 槽位":"设为优先常驻项（排在顶端快捷栏，最多 5 项）",Cr=se?`<label class="lv-store-enable-label" style="display: flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer; user-select: none; font-weight: 500;">
                            <input type="checkbox" class="lv-store-enable-chk" data-action-id="${Qt}" ${h?"checked":""} style="cursor: pointer; width: 15px; height: 15px;" />
                            <span>${h?"已启用":"已停用"}</span>
                        </label>
                        <button type="button" class="lv-store-pin-btn" data-action-id="${Qt}" style="
                            border: 1px solid ${wr};
                            background: ${Er};
                            color: ${Ar};
                            padding: 3px 9px;
                            border-radius: 7px;
                            cursor: pointer;
                            font-size: 11.5px;
                            display: flex;
                            align-items: center;
                            gap: 4px;
                            font-weight: ${$?"600":"500"};
                            transition: all 0.15s ease;
                        " title="${j(Tr)}">
                            <span>⭐</span>
                            <span>${$?"已优先":"设为优先"}</span>
                        </button>`:`<div style="display: flex; align-items: center; justify-content: space-between; width: 100%; gap: 6px;">
                            <span style="font-size: 11px; color: var(--lv-ba-warn-text, #b45309); display: inline-flex; align-items: center; gap: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                <span>📦</span>
                                <span>需安装【${j(m.sourcePlugin||"对应插件")}】</span>
                            </span>
                            <button type="button" class="lv-store-goto-market-btn" data-plugin-name="${j(m.sourcePlugin||"")}" data-plugin-id="${j(m.sourcePluginId||"")}" style="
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
                        </div>`,Lr=m.sourceType==="custom"?`<button type="button" class="lv-store-custom-del-btn" data-action-id="${Qt}" data-action-label="${Yt}" style="border: none; background: transparent; cursor: pointer; color: #ef4444; font-size: 13px; padding: 2px 5px; opacity: 0.65; border-radius: 4px; transition: all 0.15s ease;" title="彻底删除此自定义动作">🗑️</button>`:"";le.innerHTML=`
                    <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;">
                        <div style="display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1;">
                            <div style="width: 38px; height: 38px; border-radius: 10px; background: ${oe.bg}; color: ${oe.color}; border: 1px solid ${oe.border}; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; box-shadow: 0 1px 3px rgba(0,0,0,0.04);">
                                ${vr}
                            </div>
                            <div style="min-width: 0; flex: 1;">
                                <div style="font-size: 13.5px; font-weight: 600; line-height: 1.35; color: var(--b3-theme-on-surface); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${Yt}">${Yt}</div>
                                <div style="display: flex; align-items: center; gap: 6px; margin-top: 4px; flex-wrap: wrap;">
                                    ${Xt}
                                    ${xr}
                                    ${kr}
                                </div>
                            </div>
                        </div>
                        ${Lr}
                    </div>
                    <div style="font-size: 11.5px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.45; min-height: 32px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;" title="${j(m.subtitle||"")}">
                        ${hr}
                    </div>
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 9px; border-top: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));">
                        ${Cr}
                    </div>
                `,le.addEventListener("click",ke=>{let ue=ke.target;if(!(ue?.closest("button")||ue?.closest("input")||ue?.closest(".lv-store-enable-label"))&&se){if(h){r.delete(m.id);let Xe=n.indexOf(m.id);Xe!==-1&&n.splice(Xe,1)}else r.add(m.id);U(),q()}});let An=le.querySelector(".lv-store-enable-chk");An?.addEventListener("change",()=>{if(An.checked)r.add(m.id);else{r.delete(m.id);let ke=n.indexOf(m.id);ke!==-1&&n.splice(ke,1)}U(),q()}),le.querySelector(".lv-store-pin-btn")?.addEventListener("click",ke=>{ke.stopPropagation();let ue=n.indexOf(m.id);ue!==-1?n.splice(ue,1):n.length>=5?(n[4]=m.id,r.add(m.id),d(`常驻槽位已满，已将【${m.label}】替换至第 5 项`,1800,"info","块助手")):(n.push(m.id),r.add(m.id)),U(),q()});let Tn=le.querySelector(".lv-store-goto-market-btn");Tn?.addEventListener("click",async ke=>{ke.preventDefault(),ke.stopPropagation();let ue=Tn.getAttribute("data-plugin-name")||"第三方插件";await Ce(ue)?d(`已复制【${ue}】至剪贴板，请在「设置 → 集市 → 插件」中粘贴搜索安装`,3e3,"info","块助手"):d(`请在集市中搜索安装【${ue}】`,2500,"info","块助手")});let Zt=le.querySelector(".lv-store-custom-del-btn");Zt?.addEventListener("click",async ke=>{ke.preventDefault(),ke.stopPropagation();let ue=Zt.getAttribute("data-action-id"),Xe=Zt.getAttribute("data-action-label")||"自定义动作";if(ue&&await tn("删除自定义动作",`确定要彻底删除自定义动作【${Xe}】吗？`)){let Sr=ot().filter(_r=>_r.id!==ue);Ot(Sr),be.delete(ue),r.delete(ue);let Cn=n.indexOf(ue);Cn!==-1&&n.splice(Cn,1),U(),q(),d(`已彻底删除自定义动作【${Xe}】`,2e3,"info","块助手")}}),ge.appendChild(le)})},U=()=>{let b=Z.querySelector(".lv-store-summary-text");if(b){let y=n.length>=5?'<span style="font-size: 10px; padding: 1px 6px; border-radius: 4px; background: rgba(245, 158, 11, 0.15); color: #d97706; font-weight: 600; margin-left: 4px;">满额 5/5</span>':"";b.innerHTML=`已启用 ${r.size} 项 · 常驻优先 ${n.length}/5 槽${y}`}ie(),Le(),me()},me=()=>{ye.innerHTML="",A.forEach(b=>{let y=0;b.id==="ready"?y=u.filter($=>$.installed!==!1).length:b.id==="uninstalled"?y=u.filter($=>$.installed===!1).length:b.id==="pinned"?y=n.filter($=>u.find(se=>se.id===$)?.installed!==!1).length:y=u.filter($=>$.installed!==!1&&E($,b.id)).length;let m=s.createElement("button");m.type="button";let h=a===b.id;m.style.cssText=`
                    padding: 5px 12px;
                    border-radius: 9999px;
                    border: 1px solid ${h?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.22))"};
                    background: ${h?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 14%, var(--b3-theme-surface))":"var(--b3-theme-surface)"};
                    color: ${h?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-on-surface)"};
                    cursor: pointer;
                    font-size: 12px;
                    display: inline-flex;
                    align-items: center;
                    gap: 5px;
                    white-space: nowrap;
                    font-weight: ${h?"600":"500"};
                    transition: all 0.15s ease-out;
                    flex-shrink: 0;
                    box-shadow: ${h?"0 2px 6px rgba(99, 102, 241, 0.12)":"none"};
                `,m.innerHTML=`<span>${j(b.glyph)}</span><span>${j(b.label)}</span><span style="font-size: 10.5px; opacity: 0.72; padding: 1px 5px; border-radius: 999px; background: rgba(0,0,0,0.06);">${y}</span>`,m.addEventListener("click",()=>{a=b.id,me(),q()}),ye.appendChild(m)})};k.appendChild(L),k.appendChild(_),k.appendChild(re),B.appendChild(R),B.appendChild(M),B.appendChild(w),B.appendChild(G),k.appendChild(B),k.appendChild(ge),k.appendChild(Z),H.appendChild(k);let Y=()=>{if(typeof c<"u"&&c.visualViewport){let b=c.visualViewport.height;k.style.maxHeight=`${Math.min(b-20,860)}px`}};typeof c<"u"&&c.visualViewport&&c.visualViewport.addEventListener("resize",Y);let Ye=null,Te=()=>{try{Ye?.()}catch{}Ye=null,typeof c<"u"&&(c.visualViewport&&c.visualViewport.removeEventListener("resize",Y),c.removeEventListener("lv-block-assistant-toggle",N)),typeof s<"u"&&s.removeEventListener("keydown",qe,!0);try{H.remove()}catch{}};Ye=Ke.push({id:"lv-block-action-store-mask",type:"dialog",dismiss:()=>l?(l="",ce.value="",g.style.display="none",q(),"keep"):(Te(),!0)});let qe=b=>{if(b.altKey&&(b.key==="ArrowLeft"||b.key==="ArrowRight")){b.preventDefault(),b.stopPropagation();let y=A.map(h=>h.id),m=y.indexOf(a);if(m!==-1){let h=b.key==="ArrowRight"?(m+1)%y.length:(m-1+y.length)%y.length;a=y[h]||"ready",me(),q()}}};typeof s<"u"&&s.addEventListener("keydown",qe,!0),L.querySelector(".lv-store-close-btn")?.addEventListener("click",Te);let Se=!1;H.addEventListener("pointerdown",b=>{Se=b.target!==H}),H.addEventListener("pointercancel",()=>{Se=!1}),H.addEventListener("pointerup",()=>{$e(()=>{Se=!1},0)}),H.addEventListener("click",b=>{let y=Se;Se=!1,!y&&b.target===H&&Te()});let ce=R.querySelector(".lv-store-search-input"),g=R.querySelector(".lv-store-search-clear"),V=!1;ce.addEventListener("compositionstart",()=>{V=!0}),ce.addEventListener("compositionend",()=>{V=!1,l=ce.value,g.style.display=l?"inline-flex":"none",q()}),ce.addEventListener("input",()=>{V||(l=ce.value,g.style.display=l?"inline-flex":"none",q())}),g?.addEventListener("click",()=>{l="",ce.value="",g.style.display="none",ce.focus(),q()}),R.querySelectorAll(".lv-store-status-btn").forEach(b=>{b.addEventListener("click",()=>{let y=b.getAttribute("data-status");y&&(i=y,R.querySelectorAll(".lv-store-status-btn").forEach(m=>{let h=m.getAttribute("data-status")===y;m.style.border=h?"1px solid var(--b3-theme-primary, #6366f1)":"1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",m.style.background=h?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 12%, transparent)":"var(--b3-theme-surface)",m.style.color=h?"var(--b3-theme-primary, #6366f1)":"inherit",m.style.fontWeight=h?"600":"normal"}),q())})});let de={"all-star":{label:"黄金全能",enabled:[...nt],pinned:[...tt]},exam:{label:"考研备考",enabled:["edit-card-qa","make-cloze","make-occlusion","make-superblock-card","add-to-deck","to-exam-question","exam-ai-generate","bind-checkin-item","copy-block-ref"],pinned:["edit-card-qa","make-cloze","to-exam-question"]},writing:{label:"写作研读",enabled:["focus-block","copy-embed-ref","toggle-block-fold","morph-block-type","copy-block-ref","copy-plain-text","to-glean-library","capture-quote-common","plugin-pangu-spacing","plugin-convert-punctuation"],pinned:["focus-block","capture-quote-common","copy-plain-text"]},org:{label:"结构排版",enabled:["copy-embed-ref","toggle-block-fold","native-move-up","native-move-down","duplicate-block","community-mindmap","plugin-table-format"],pinned:["copy-embed-ref","native-move-up","native-move-down"]},minimal:{label:"极简原生",enabled:["focus-block","copy-block-ref","copy-plain-text"],pinned:["focus-block","copy-plain-text"]}},O=b=>{M.querySelectorAll(".lv-store-preset-btn").forEach(y=>{let h=y.getAttribute("data-preset")===b;y.style.borderColor=h?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",y.style.background=h?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 14%, transparent)":"var(--b3-theme-surface)",y.style.color=h?"var(--b3-theme-primary, #6366f1)":"inherit",y.style.fontWeight=h?"600":"normal"})};M.querySelectorAll(".lv-store-preset-btn").forEach(b=>{b.addEventListener("click",()=>{let y=b.getAttribute("data-preset"),m=y?de[y]:null;m&&(r=new Set(m.enabled),n=[...m.pinned],f=y||"",O(f),U(),q(),d(`已应用【${m.label}】场景预设`,1800,"info","块助手"))})}),M.querySelector(".lv-store-select-all-btn")?.addEventListener("click",()=>{let b=u.filter(y=>y.installed!==!1&&E(y,a));b.forEach(y=>r.add(y.id)),U(),q(),d(`已启用当前分类下的【${b.length}】项动作`,1600,"info","块助手")}),M.querySelector(".lv-store-unselect-all-btn")?.addEventListener("click",()=>{let b=u.filter(y=>y.installed!==!1&&E(y,a));b.forEach(y=>{r.delete(y.id);let m=n.indexOf(y.id);m!==-1&&n.splice(m,1)}),U(),q(),d(`已停用当前分类下的【${b.length}】项动作`,1600,"info","块助手")}),M.querySelector(".lv-store-export-btn")?.addEventListener("click",async()=>{let b={version:1,enabledActionIds:Array.from(r),pinnedActionIds:n,customActions:ot(),exportedAt:new ve().toISOString()};await Ce(JSON.stringify(b,null,2))?d("已复制块助手装配配置至剪贴板",2e3,"info","块助手"):d("复制失败，请检查剪贴板权限",2e3,"error","块助手")}),M.querySelector(".lv-store-import-btn")?.addEventListener("click",async()=>{let b=await $n("导入块助手装配配置","请粘贴导出的块助手装配配置 (JSON)：");if(b)try{let y=JSON.parse(b.trim());if(y&&typeof y=="object"&&(Array.isArray(y.enabledActionIds)||Array.isArray(y.pinnedActionIds))){let m=Array.isArray(y.enabledActionIds)?y.enabledActionIds:Array.from(r),h=Array.isArray(y.pinnedActionIds)?y.pinnedActionIds:n;if(r=new Set(m),n=[...h].slice(0,5),Array.isArray(y.customActions)&&y.customActions.length>0){let $=ot(),se=new Set($.map(oe=>oe.id)),he=0;for(let oe of y.customActions)if(!(!oe||!oe.id||!oe.label)){if(oe.actionType==="script"){he++;continue}(oe.actionType==="prefix-suffix"||oe.actionType==="attr")&&!se.has(oe.id)&&($.push(oe),Wt(oe))}Ot($),he>0&&d(`已自动过滤 ${he} 个高危 JS 脚本动作（Wave 1C 已清退）`,2400,"info","块助手")}U(),q(),d("已成功导入块助手装配配置",2e3,"info","块助手")}else d("配置格式不符合规范",2e3,"error","块助手")}catch{d("JSON 解析失败，请检查输入",2e3,"error","块助手")}});let J=M.querySelector(".lv-store-custom-toggle-btn"),K=w.querySelector(".lv-custom-type"),D=w.querySelector(".lv-custom-param-box");J?.addEventListener("click",()=>{let b=w.style.display==="none";w.style.display=b?"flex":"none"}),w.querySelector(".lv-custom-close-btn")?.addEventListener("click",()=>{w.style.display="none"}),K?.addEventListener("change",()=>{let b=K.value;b==="prefix-suffix"?D.innerHTML=`
                    <input type="text" class="lv-custom-prefix" placeholder="前缀 (如: * [ ] )" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-suffix" placeholder="后缀" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `:b==="attr"&&(D.innerHTML=`
                    <input type="text" class="lv-custom-attr-key" placeholder="属性名 (如: custom-tag)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-attr-val" placeholder="属性值 (如: 重要)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `)}),w.querySelector(".lv-custom-test-btn")?.addEventListener("click",async()=>{let b=K.value,y=w.querySelector(".lv-custom-prefix")?.value||"",m=w.querySelector(".lv-custom-suffix")?.value||"",h=w.querySelector(".lv-custom-attr-key")?.value||"",$=w.querySelector(".lv-custom-attr-val")?.value||"",se=Ve(),he=se?.querySelector(".protyle-wysiwyg [data-node-id]:focus-within")||se?.querySelector(".protyle-wysiwyg--select[data-node-id]")||se?.querySelector(".protyle-wysiwyg > [data-node-id]")||s.querySelector(".protyle-wysiwyg [data-node-id]:focus-within, .protyle-wysiwyg--select[data-node-id], .protyle-wysiwyg > [data-node-id]");if(!(he?.getAttribute("data-node-id")||"")){d("未在当前编辑器中找到活动块供试运行",2e3,"info","块助手");return}try{if(b==="prefix-suffix"){let le=ee(he);d(`[试运行模拟] 结果: "${y}${le.slice(0,24)}${m}" (预演成功)`,2600,"info","块助手")}else if(b==="attr"){if(!h){d("请输入要写入的属性名",2e3,"info","块助手");return}d(`[试运行模拟] 将在块上写入属性 ${h}="${$||"1"}"`,2600,"info","块助手")}}catch(le){d(`试运行报错: ${jt(le,"试运行未通过")}`,2600,"error","块助手")}}),w.querySelector(".lv-custom-save-btn")?.addEventListener("click",()=>{let b=w.querySelector(".lv-custom-name")?.value?.trim(),y=w.querySelector(".lv-custom-glyph")?.value?.trim()||"⚡",m=w.querySelector(".lv-custom-subtitle")?.value?.trim()||"自定义块动作",h=w.querySelector(".lv-custom-group")?.value||"organization",se=K.value==="attr"?"attr":"prefix-suffix";if(!b){d("请输入自定义动作名称",2e3,"info","块助手");return}let he=(w.querySelector(".lv-custom-attr-key")?.value||"").trim(),oe=he?/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(he)?he:`custom-${he.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`:"",le={id:`custom-act-${ve.now()}`,label:b,glyph:y,subtitle:m,group:h,actionType:se,prefix:w.querySelector(".lv-custom-prefix")?.value,suffix:w.querySelector(".lv-custom-suffix")?.value,attrKey:oe,attrValue:w.querySelector(".lv-custom-attr-val")?.value,createdAt:ve.now()},Ht=ot();Ht.push(le),Ot(Ht),Wt(le),r.add(le.id),w.style.display="none",U(),q(),d(`已成功创建自定义动作【${b}】并加入资产库`,2200,"info","块助手")}),Z.querySelector(".lv-store-scan-btn")?.addEventListener("click",()=>{vt(!0),d(`已重新探测运行环境，当前可用动作总数: ${be.size}`,2e3,"info","块助手"),me(),q()}),Z.querySelector(".lv-store-reset-btn")?.addEventListener("click",()=>{r=new Set(nt),n=[...tt],o=He,f="all-star",O("all-star");try{typeof ne<"u"&&ne.removeItem("lv_cards_block_action_usage")}catch{}U(),q(),d("已恢复推荐默认预设，并重置动作使用频次学习",2e3,"info","块助手")}),Z.querySelector(".lv-store-save-btn")?.addEventListener("click",()=>{let b={version:1,enabledActionIds:Array.from(r),pinnedActionIds:n,doubleClickActionId:o};Tt(b),t?.onConfigChange?.(b);try{typeof c<"u"&&c.dispatchEvent(new Ze("lv-block-action-config-changed",{detail:b}))}catch{}Te(),d(`块助手资产库配置已保存（已启用 ${r.size} 项，常驻 ${n.length} 项）`,2200,"info","块助手")}),s.body.appendChild(H),ie(),Le(),me(),q()},xn="lv_ba_action_usage_v1",dr=10,kn=()=>{try{let t=ne?.getItem(xn),e=t?JSON.parse(t):null;return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}catch{return{}}},ur=t=>{try{let e=kn();e[t]=(Number(e[t])||0)+1,ne?.setItem(xn,JSON.stringify(e))}catch{}},pr=(t,e)=>{if(!s||typeof s.querySelectorAll!="function")return[t];try{let n=e?.closest?.(".protyle")||Ve()||s,a=Array.from(n.querySelectorAll(".protyle-wysiwyg--select[data-node-id]")).map(i=>i.getAttribute("data-node-id")||"").filter(Boolean);if(a.length>1)return a.includes(t)?a:[t,...a]}catch{}return[t]},fr=(t,e,r)=>{if(!pe()||typeof s>"u"||!s.body||e&&Ne(e))return;let n=e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:I(t)||e;if(n&&Ne(n))return;Mt(),ut(".lv-bam, .lv-bam-mobile-mask");let o=te(),a=lt(t,n),i=a.blockId||t,l=pr(i,n),f=l.length>1,u=o.getPinnedActions(!1,a).filter(g=>g.installed!==!1),p=new Set(u.map(g=>g.id)),A=o.getEnabledActions(!1,a).filter(g=>g.installed!==!1&&!p.has(g.id)),E=[...u,...A],P=E.some(g=>g.id==="toggle-block-fold"),H=E.some(g=>g.id==="duplicate-block"),k=E.filter(g=>!(P&&g.id==="toggle-fold-block"||H&&g.id==="native-clone-block"||f&&g.singleOnly)),L=kn(),S=g=>[...g].sort((V,de)=>(Number(L[de.id])||0)-(Number(L[V.id])||0)),T=new Set(k.filter(g=>p.has(g.id)&&!g.destructive).map(g=>g.id)),v=k.filter(g=>T.has(g.id)),C=k.filter(g=>g.destructive===!0),N=k.filter(g=>!T.has(g.id)&&!g.destructive),_=S(N.filter(g=>g.sourceType==="native"||g.group==="native"||g.group==="organization"||g.group==="clipboard")),z=S(N.filter(g=>!(g.sourceType==="native"||g.group==="native"||g.group==="organization"||g.group==="clipboard"))),W=typeof c<"u"&&c.innerWidth||1200,Le=typeof c<"u"&&c.innerHeight||800,re=!1;try{re=typeof c<"u"&&typeof c.matchMedia=="function"?!!c.matchMedia("(pointer: coarse)")?.matches:!1}catch{}let ie=W<=640||re||Fe(),B=v.length+_.length+z.length+C.length,R=!ie&&B>dr,M=null,w=s.createElement("div");w.className=ie?"lv-bam lv-bam--mobile-sheet":R?"lv-bam lv-bam--dense":"lv-bam",w.setAttribute("role","menu"),w.setAttribute("data-block-id",t),w.setAttribute("data-readonly",a.isReadOnly?"true":"false"),w.setAttribute("data-density",R?"command":"focus"),f&&w.setAttribute("data-batch-count",String(l.length));let G=s.createElement("div");G.className="lv-bam__header";let ye=f?`批量操作 (${l.length} 块)`:a.isCard?"块助手 · 已制卡":"块助手";G.innerHTML=`<span>${j(ye)}</span>${a.isReadOnly?'<span class="lv-bam__readonly-tag">只读</span>':""}`,w.appendChild(G);let ge=null,Z=null,q=()=>{if(Z!==null&&typeof et=="function"){try{et(Z)}catch{}Z=null}try{ge?.()}catch{}ge=null;try{w.remove()}catch{}try{M?.remove()}catch{}typeof s<"u"&&(s.removeEventListener("keydown",Y,!0),s.removeEventListener("mousedown",Ye,!0),s.removeEventListener("scroll",Te,!0)),typeof c<"u"&&typeof c.removeEventListener=="function"&&(c.removeEventListener("scroll",Te,!0),c.removeEventListener("resize",Te))},U=()=>{if(ie){w.style.left="0px",w.style.right="0px",w.style.bottom="0px",w.style.top="auto";return}let g=typeof c<"u"&&c.innerWidth||1200,V=typeof c<"u"&&c.innerHeight||800,de=Math.max(240,Math.min(R?500:340,Number(w.offsetWidth)||(R?460:280))),O=Math.max(180,Math.min(Math.round(V*.68),Number(w.offsetHeight)||320)),J=80,K=80;try{let D=e&&typeof e.getBoundingClientRect=="function"?e:n;if(D&&typeof D.getBoundingClientRect=="function"){let b=D.getBoundingClientRect(),h=!!(D?.closest?.("#lv-shared-block-capsule")||D?.id==="lv-shared-block-capsule")||b.left+de>g-12?b.right-de:b.left;K=Math.max(12,Math.min(g-de-12,h)),b.bottom+6+O<=V-12?J=Math.max(12,b.bottom+6):b.top-O-6>=12?J=b.top-O-6:J=Math.max(12,Math.min(V-O-12,b.bottom+6))}}catch{}w.style.top=`${Math.round(J)}px`,w.style.left=`${Math.round(K)}px`},me=g=>{if(q(),a.isReadOnly&&!sn(g)){d("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手");return}ur(g.id),Promise.resolve(g.execute(i,a,f?l:void 0)).catch(()=>{})},Y=g=>{if(g.isComposing||g.keyCode===229)return;if(g.key==="Escape"){g.preventDefault(),q();return}if(!g.ctrlKey&&!g.altKey&&!g.metaKey&&/^[1-9]$/.test(g.key)){let O=Number(g.key)-1,J=Array.from(w.querySelectorAll(".lv-bam__quick-btn")),K=J.length>0?J:Array.from(w.querySelectorAll(".lv-bam-item"));if(K[O]){g.preventDefault(),g.stopPropagation(),K[O].click();return}}let V=g.key==="ArrowDown"||g.key==="ArrowUp",de=R&&(g.key==="ArrowRight"||g.key==="ArrowLeft");if(V||de){g.preventDefault();let O=Array.from(w.querySelectorAll(".lv-bam-item"));if(O.length===0)return;let J=s.activeElement,K=O.indexOf(J),D=0;g.key==="ArrowRight"?D=Math.min(O.length-1,K<0?0:K+1):g.key==="ArrowLeft"?D=Math.max(0,K<=0?0:K-1):g.key==="ArrowDown"?D=K<0?0:(K+1)%O.length:D=K<=0?O.length-1:(K-1+O.length)%O.length,O[D]?.focus?.({preventScroll:!0});return}if(g.key==="Enter"){let O=s.activeElement;O&&ze(w,O)&&O.classList?.contains?.("lv-bam-item")&&(g.preventDefault(),O.click())}},Ye=g=>{g.target&&!ze(w,g.target)&&(g.target?.closest?.('#lv-shared-block-capsule [data-role="capsule-trigger"]')&&r?.onClosedByTrigger?.(),q())},Te=g=>{if(g&&g.type==="scroll"&&g.target&&ze(w,g.target))return;if(g?.type==="resize"&&ie){U();return}let V=e&&typeof e.getBoundingClientRect=="function"?e:n;if(!(g?.type!=="resize"&&V&&V.isConnected!==!1&&typeof V.getBoundingClientRect=="function"&&typeof Re=="function")){q();return}Z===null&&(Z=Re(()=>{if(Z=null,!!w.isConnected){try{let O=V.getBoundingClientRect(),J=typeof c<"u"&&c.innerHeight||800;if(!O||O.width<=0||O.height<=0||O.bottom<0||O.top>J){q();return}}catch{q();return}U()}}))};if(ge=Ke.push({id:"lv-builtin-bam-menu",type:"menu",dismiss:()=>(q(),!0)}),ie){M=s.createElement("div"),M.className="lv-bam-mobile-mask",M.setAttribute("aria-hidden","true");let g=V=>{V.preventDefault(),V.stopPropagation(),q()};M.addEventListener("mousedown",g),M.addEventListener("touchend",g),M.addEventListener("click",g)}let qe=(g,V,de,O=!1)=>{let J=s.createElement("div");J.className=O?"lv-bam-group-header lv-bam-group-header--danger":"lv-bam-group-header",J.setAttribute("data-group",V),J.textContent=R?`${g} (${de})`:g,w.appendChild(J)},Se=(g,V,de=!1)=>{let O=R&&!de,J=O?s.createElement("div"):w;O&&(J.className="lv-bam__grid");for(let K of g){let D=s.createElement("button");D.type="button",D.className=K.destructive?"lv-bam-item lv-bam-item--danger":"lv-bam-item",D.setAttribute("role","menuitem"),D.setAttribute("data-action-id",K.id),K.destructive&&D.setAttribute("data-danger","true"),V&&D.setAttribute("data-pinned","true");let b=typeof K.getDynamicLabel=="function"?K.getDynamicLabel(a):K.label;O&&K.subtitle&&(D.title=K.subtitle);let y=V?'<span class="lv-bam-badge lv-bam-badge--pinned">⭐ 优先</span>':K.badgeText?`<span class="lv-bam-badge" style="font-size:10px;color:var(--b3-theme-on-surface-light,#6c6c6c);flex-shrink:0;">${j(K.badgeText)}</span>`:"",m=!O&&K.subtitle?`<span class="lv-bam__item-sub">${j(K.subtitle)}</span>`:"";D.innerHTML=`<span>${j(K.glyph||"⚡")}</span><span class="lv-bam__item-main"><span class="lv-bam__item-title">${j(b)}</span>${m}</span>${y}`,D.addEventListener("click",h=>{h.stopPropagation(),me(K)}),J.appendChild(D)}O&&w.appendChild(J)};if(v.length>0){let g=s.createElement("div");g.className="lv-bam__quick-bar",v.slice(0,9).forEach((V,de)=>{let O=s.createElement("button");O.type="button",O.className="lv-bam__quick-btn",O.setAttribute("data-action-id",V.id);let J=typeof V.getDynamicLabel=="function"?V.getDynamicLabel(a):V.label;O.innerHTML=`${ie?"":`<span class="lv-bam__kbd-num">${de+1}</span>`}<span>${j(V.glyph||"⚡")}</span><span>${j(J)}</span>`,O.addEventListener("click",K=>{K.stopPropagation(),me(V)}),g.appendChild(O)}),w.appendChild(g),qe("⭐ 优先常驻","pinned",v.length),Se(v,!0)}if(_.length>0){if(v.length>0){let g=s.createElement("div");g.className="lv-bam-divider",g.setAttribute("role","separator"),w.appendChild(g)}qe("原生块操作","native",_.length),Se(_,!1)}if(z.length>0){if(v.length>0||_.length>0){let g=s.createElement("div");g.className="lv-bam-divider",g.setAttribute("role","separator"),w.appendChild(g)}qe("生态增强","ecosystem",z.length),Se(z,!1)}if(C.length>0){let g=s.createElement("div");g.className="lv-bam-divider lv-bam-divider--danger",g.setAttribute("role","separator"),w.appendChild(g),qe("⚠️ 危险操作","danger",C.length,!0),Se(C,!1,!0)}let ce=s.createElement("button");if(ce.type="button",ce.className="lv-bam-store-btn",ce.style.cssText="margin-top:4px;padding:6px 8px;border:none;border-top:1px solid var(--b3-border-color,rgba(128,128,128,0.16));background:transparent;color:var(--b3-theme-on-surface-light,#6c6c6c);cursor:pointer;text-align:left;font-size:11px;width:100%;box-sizing:border-box;display:flex;align-items:center;gap:6px;flex-shrink:0;",ce.textContent="📦 资产库 · 定制动作与双击快捷操作…",ce.addEventListener("click",g=>{g.stopPropagation(),q(),o.openStoreDialog()}),w.appendChild(ce),!ie){let g=s.createElement("div");g.className="lv-bam__footer",g.innerHTML=`<span>↑↓${R?"←→":""} 选择 · 1~9 直达 · Enter 确认 · Esc 关闭</span>`,w.appendChild(g)}typeof s<"u"&&typeof s.addEventListener=="function"&&(s.addEventListener("keydown",Y,!0),s.addEventListener("mousedown",Ye,!0),s.addEventListener("scroll",Te,!0)),typeof c<"u"&&typeof c.addEventListener=="function"&&(c.addEventListener("scroll",Te,!0),c.addEventListener("resize",Te)),M&&s.body.appendChild(M),s.body.appendChild(w),U()},wn=async(t,e)=>{let r=Oe(je().doubleClickActionId);if(!pe())return{ok:!1,status:"master_switch_disabled",actionId:r};if(!r||r===we)return{ok:!1,status:"double_click_disabled",actionId:we};let n=e&&typeof e.blockId=="string"?e:lt(t,e||void 0);vt();let o=be.get(r);return!o||o.installed===!1?{ok:!1,status:"action_unavailable_or_uninstalled",actionId:r}:o.destructive||o.id==="delete-block"||o.id==="cut-block"?{ok:!1,status:"destructive_blocked",actionId:r}:n.isReadOnly&&!sn(o)?(d("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手"),{ok:!1,status:"readonly_blocked",actionId:r}):x.isActionAllowedForSnapshot(o,n)?(await o.execute(n.blockId||t,n),{ok:!0,status:"executed",actionId:r}):(d(`当前块不支持「${o.label}」`,1800,"info","块助手"),{ok:!1,status:"context_filtered_unavailable",actionId:r})},xt="/data/storage/petal/lv-kit-prefs.json",Jt=()=>(typeof x.getBaSharedState=="function"?x.getBaSharedState():null)||{},gr=async()=>{try{let t=null;if(typeof kt=="function")try{let e=await kt("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:xt})});if(e&&(e.status===200||e.status===void 0&&e.ok!==!1)){let r=null;if(typeof e.text=="function"){let n=await e.text();if(n)try{r=JSON.parse(n)}catch{}}else if(typeof e.json=="function")try{r=await e.json()}catch{}if(r&&typeof r=="object"&&!Array.isArray(r))if(typeof r.code=="number")if(r.code===0&&r.data){let n=typeof r.data=="string"?JSON.parse(r.data):r.data;n&&typeof n=="object"&&(t=n)}else r.version===1&&(t=r);else t=r}}catch{}if(!t&&typeof F=="function")try{let e=await F("/api/file/getFile",{path:xt});if(e&&e.code===0&&e.data){let r=typeof e.data=="string"?JSON.parse(e.data):e.data;r&&typeof r=="object"&&!Array.isArray(r)&&(t=r)}}catch{}return!t||typeof t!="object"||Array.isArray(t)||t.version!==1&&typeof t.blockAssistantEnabled!="boolean"&&!t.ecosystemToggles?null:t}catch{return null}},mr=async t=>{try{let e=JSON.stringify(t,null,2);if(typeof FormData<"u"&&typeof Blob<"u"&&typeof kt=="function"){let r=new FormData;r.append("path",xt),r.append("isDir","false"),r.append("file",new Blob([e],{type:"application/json"}),"lv-kit-prefs.json");let n=await kt("/api/file/putFile",{method:"POST",body:r});return!(n&&n.ok===!1)}if(typeof F=="function")return(await F("/api/file/putFile",{path:xt,file:e,isDir:!1}))?.code===0}catch{}return!1},br=async()=>{let t=Jt();if(t.prefsWriteInFlight){t.prefsWriteNeedsResync=!0;return}t.prefsWriteInFlight=!0;try{do{t.prefsWriteNeedsResync=!1;let e=pe(),r={...Lt(),blockAssistant:e};await mr({version:1,blockAssistantEnabled:e,ecosystemToggles:r,updatedAt:ve.now()})}while(t.prefsWriteNeedsResync)}catch{}finally{t.prefsWriteInFlight=!1}},yr=t=>{if(typeof c>"u")return;let e=Jt();e.prefsWriteTimer!==null&&e.prefsWriteTimer!==void 0||(e.prefsWriteTimer=$e(()=>{e.prefsWriteTimer=null,br()},0))},En=async()=>{if(typeof c>"u")return;let t=Jt();if(t.prefsSynced)return;if(t.prefsSyncPromise)return await t.prefsSyncPromise;let e=(async()=>{let r=Number(t.writeEpoch||0);if(r>0){t.prefsSynced=!0;return}let n=await gr();t.prefsSynced=!0;let o=Number(t.writeEpoch||0);if(o!==r||o>0||!n)return;let a=ne||x.getSafeLocalStorage?.()||null,i=typeof n.blockAssistantEnabled=="boolean"?n.blockAssistantEnabled:typeof n.ecosystemToggles?.blockAssistant=="boolean"?n.ecosystemToggles.blockAssistant:null,l=!1;if(n.ecosystemToggles&&typeof n.ecosystemToggles=="object"&&!Array.isArray(n.ecosystemToggles)&&!!!a?.getItem("lv_ecosystem_toggles_v1")){let u=Lt(),p={...u,...n.ecosystemToggles,aiSharedKeyAllowedPlugins:{...u.aiSharedKeyAllowedPlugins||{},...n.ecosystemToggles.aiSharedKeyAllowedPlugins&&typeof n.ecosystemToggles.aiSharedKeyAllowedPlugins=="object"?n.ecosystemToggles.aiSharedKeyAllowedPlugins:{}}};typeof i=="boolean"&&(p.blockAssistant=i);try{a?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(p))}catch{}at("lv_ecosystem_toggles_v1");try{x.applyEcosystemToggleSideEffects?.(p)}catch{}try{c.dispatchEvent?.(new Ze("lv-ecosystem-toggles-changed",{detail:p}))}catch{}l=!0}if(i===!1){try{a?.setItem("lv_block_assistant_enabled_v1","false")}catch{}t.cachedEnabled=!1,t.noExplicitLs=!1;try{let f=a?.getItem("lv_ecosystem_toggles_v1");if(f){let u=JSON.parse(f);u&&typeof u=="object"&&u.blockAssistant!==!1&&(u.blockAssistant=!1,a?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(u)))}}catch{}at("lv_ecosystem_toggles_v1"),t.cachedEnabled=!1;try{te().dispose()}catch{}Bt();try{c.dispatchEvent?.(new Ze("lv-block-assistant-toggle",{detail:{enabled:!1}}))}catch{}}else if(i===!0){if(!!t.noExplicitLs||(a?a.getItem("lv_block_assistant_enabled_v1")===null:!1)){try{a?.setItem("lv_block_assistant_enabled_v1","true")}catch{}t.cachedEnabled=!0,t.noExplicitLs=!1;try{let u=a?.getItem("lv_ecosystem_toggles_v1");if(u){let p=JSON.parse(u);p&&typeof p=="object"&&p.blockAssistant!==!0&&(p.blockAssistant=!0,a?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(p)))}}catch{}at("lv_ecosystem_toggles_v1"),t.cachedEnabled=!0,pn();try{c.dispatchEvent?.(new Ze("lv-block-assistant-toggle",{detail:{enabled:!0}}))}catch{}}}else l&&at("lv_ecosystem_toggles_v1")})();t.prefsSyncPromise=e;try{await e}finally{t.prefsSyncPromise===e&&(t.prefsSyncPromise=null)}};if(typeof c<"u")try{En()}catch{}return{version:_n,LV_KIT_PREFS_FILE_PATH:xt,syncPrefsFromDisk:En,savePrefsToDisk:yr,BLOCK_MORPH_TARGETS:Qe,extractCoreMarkdown:qt,detectCurrentBlockType:Rt,isBlockOrProtyleReadOnly:X,isFlashcardBlockElement:ln,buildBlockSnapshot:lt,safeTransformBlockMarkdown:Nt,getPureBlockMarkdown:ct,morphBlockTypeTo:Ut,openBlockTypeMorphPicker:fn,initCuratedActions:bn,scanPlugins:vt,openStoreDialog:cr,openUniqueBamMenu:fr,executeDoubleClickActionInternal:wn,readStoreConfigFromStorage:je,writeStoreConfigToStorage:Tt,resetStoreConfigToDefault:Pn,hasLegacyBlockAssistantCustomization:zn,normalizeBlockActionId:zt,normalizeDoubleClickActionId:Oe,invalidateStoreConfigCache:()=>{Ie=null},syncSharedCapsuleState:pn,teardownSharedCapsuleController:Bt,unmountSharedCapsule:fe,cancelPendingCapsuleSchedule:Ae,refreshCapsuleInternal:Jn,getSharedCapsuleStatus:Qn,handleAltBKeyDown:Yn,registerBaNativeSlotsHost:Dn,unregisterBaNativeSlotsHost:Wn,notifyMenuClosedByTrigger:()=>{ht(),We=ve.now()},getScanCacheStatus:()=>({lastScanTime:$t,scanCount:vn,fingerprint:Gt,ttlMs:yn})}}var Sn={protocol:210,init:Ln};try{if(typeof window<"u"){let x=window;x.__LV_KIT_CHUNKS__||(x.__LV_KIT_CHUNKS__={}),x.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=Sn}}catch{}var Or=Sn;return Pr(Nr);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
