/* lv-kit-ba-store v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var Gt=Object.defineProperty;var wr=Object.getOwnPropertyDescriptor;var Er=Object.getOwnPropertyNames;var Ar=Object.prototype.hasOwnProperty;var Tr=(w,d)=>{for(var i in d)Gt(w,i,{get:d[i],enumerable:!0})},Cr=(w,d,i,re)=>{if(d&&typeof d=="object"||typeof d=="function")for(let Se of Er(d))!Ar.call(w,Se)&&Se!==i&&Gt(w,Se,{get:()=>d[Se],enumerable:!(re=wr(d,Se))||re.enumerable});return w};var Lr=w=>Cr(Gt({},"__esModule",{value:!0}),w);var _r={};Tr(_r,{createBaStoreChunk:()=>kn,default:()=>Sr});var Br=`:is(#lv-block-action-store-mask,#lv-block-ai-result-card,.lv-bam){--lv-ba-warn-text:#b45309;--lv-ba-ok-text:#047857;--lv-ba-info-text:#0284c7}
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
`;function kn(w){let d=w.window,i=w.document,re=w.localStorage,Se=w.navigator||(typeof globalThis<"u"?globalThis.navigator:void 0),ke=w.Date||globalThis.Date,Mr=w.fetch,Jt=w.CustomEvent,Pe=w.setTimeout,ht=w.clearTimeout,Re=w.requestAnimationFrame,Ze=w.cancelAnimationFrame,En=w.PROTOCOL_VERSION??210,ze=w.safeNodeContains||((r,e)=>{if(!r||!e||typeof r!="object"||typeof e!="object")return!1;let n=r;if(typeof n.contains!="function")return!1;try{if(typeof Node=="function"){let t=r instanceof Node,o=e instanceof Node;if(t&&!o||!o&&typeof e.nodeType!="number")return!1}else if(typeof e.nodeType!="number")return!1;return!!n.contains(e)}catch{return!1}}),V=w.escapeHtml,Ke=w.lvSurfaceStack,An=w.getSharedLaunchpadRegistry,Fe=w.isMobileFrontend,c=w.showMessage,U=w.lvKernelPost,Tn=w.mountLvAiThinkingCard,Ve=w.queryActiveProtyle,Qt=w.lvConfirm,Cn=w.lvPrompt,Ln=w.openQuickWorkspaceConfig,ge=w.readBlockAssistantEnabled,Bn=w.setBlockAssistantEnabledInternal,Bt="lv_block_assistant_custom_actions_v1",vt="lv_block_assistant_store_v1",St="lv_block_action_store_v1",$e=w.DEFAULT_DOUBLE_CLICK_ACTION_ID||"morph-block-type",we=w.DOUBLE_CLICK_ACTION_DISABLED||"none",et=["morph-block-type","focus-block","copy-block-ref","toggle-block-fold","duplicate-block"],tt=["morph-block-type","focus-block","copy-embed-ref","toggle-block-fold","duplicate-block","native-move-up","native-move-down","insert-block-above","insert-block-below","cut-block","delete-block","copy-block-content","copy-block-ref","copy-plain-text","copy-block-id","edit-card-qa","make-cloze","make-occlusion","add-to-deck","to-exam-question","exam-ai-generate","to-glean-library","ghostreader-explain","capture-quote-common","contacts-interaction","bind-checkin-item","add-memo","copy-code-for-snippet","community-mindmap","plugin-pangu-spacing","plugin-convert-punctuation","plugin-database-attr","plugin-wordcount","plugin-table-format","plugin-toc-locate","plugin-mermaid-zoom"],Yt=new Set(["plugin-code-run","plugin-calendar-event","plugin-kanban-card","plugin-card-toolbox-qa","plugin-dailynote-append","plugin-image-tools","custom-actions-script"]),_t=r=>{let e=String(r??"").trim();return e==="speedswitch-workbench"?"copy-code-for-snippet":e==="add-checkin-item"?"bind-checkin-item":e},Oe=r=>{let e=String(r??"").trim();if(!e)return $e;if(e===we||e==="off"||e==="disabled")return we;let n=_t(e);return!n||Yt.has(n)||n==="delete-block"||n==="cut-block"?$e:n},xt=r=>{let e=[];for(let n of r){let t=_t(n);!t||Yt.has(t)||e.includes(t)||e.push(t)}return e},He=null,nt=r=>({...r,enabledActionIds:[...r.enabledActionIds],pinnedActionIds:[...r.pinnedActionIds]}),Ue=()=>{if(He!==null)return nt(He);let r=()=>({version:1,enabledActionIds:[...tt],pinnedActionIds:[...et],doubleClickActionId:$e});try{if(typeof re>"u")return r();let n=re.getItem(vt)||re.getItem(St);if(!n){let o=r();return He=nt(o),o}let t=JSON.parse(n);if(t&&Array.isArray(t.enabledActionIds)&&Array.isArray(t.pinnedActionIds)){let o={...t,enabledActionIds:xt(t.enabledActionIds),pinnedActionIds:xt(t.pinnedActionIds),doubleClickActionId:Oe(t.doubleClickActionId)};return He=nt(o),o}}catch{}let e=r();return typeof re<"u"&&(He=nt(e)),e},kt=r=>{try{let e=Ue(),n={...r,version:typeof r.version=="number"?r.version:1,enabledActionIds:xt(Array.isArray(r.enabledActionIds)?r.enabledActionIds:e.enabledActionIds),pinnedActionIds:xt(Array.isArray(r.pinnedActionIds)?r.pinnedActionIds:e.pinnedActionIds),doubleClickActionId:r.doubleClickActionId!==void 0?Oe(r.doubleClickActionId):e.doubleClickActionId||$e,updatedAt:ke.now()};He=nt(n),typeof re<"u"&&(re.setItem(vt,JSON.stringify(n)),typeof d<"u"&&d.dispatchEvent(new Jt("lv-block-action-store-updated",{detail:n})))}catch{}},Sn=()=>{let r={version:1,enabledActionIds:[...tt],pinnedActionIds:[...et],doubleClickActionId:$e};return kt(r),r},_n=r=>{try{let e=JSON.parse(r.getItem(Bt)||"null");if(Array.isArray(e)&&e.length>0)return!0}catch{}for(let e of[vt,St])try{let n=JSON.parse(r.getItem(e)||"null");if(!n||typeof n!="object")continue;if(typeof n.updatedAt=="number"&&n.updatedAt>0||Array.isArray(n.pinnedActionIds)&&JSON.stringify(n.pinnedActionIds)!==JSON.stringify(et)||Array.isArray(n.enabledActionIds)&&JSON.stringify(n.enabledActionIds)!==JSON.stringify(tt)||typeof n.doubleClickActionId=="string"&&n.doubleClickActionId&&n.doubleClickActionId!==$e)return!0}catch{}try{let e=JSON.parse(r.getItem("lv_cards_block_action_usage")||"null");if(e&&typeof e=="object"&&!Array.isArray(e)&&Object.keys(e).length>0)return!0}catch{}return!1},rt=()=>{try{if(typeof re>"u")return[];let r=re.getItem(Bt);if(!r)return[];let e=JSON.parse(r);return Array.isArray(e)?e.filter(n=>n&&(n.actionType==="prefix-suffix"||n.actionType==="attr")):[]}catch{return[]}},Mt=r=>{try{typeof re<"u"&&re.setItem(Bt,JSON.stringify(r))}catch{}},Mn=r=>{(!r||r===vt||r===St)&&(He=null),w.invalidateBlockAssistantConfigCache?.(r)},be=w.sharedBlockActions,wt=w.blockAssistantOwners,$n=w.ensureNoticeKitAiHubMounted,ee=w.getCleanBlockText,Ne=w.isInsidePluginReviewOrPreviewSubtree,Ie=w.isExcludedBlockAssistElement,Hn=w.isInsideEditorZeroTouchSubtree||(()=>!1),Xt=w.cleanupLegacyBlockAssistantDomResidues||(()=>{}),ot=w.promoteListItemPrimaryAnchor||(r=>r||null),Zt=w.getLvEcosystemToggles||(()=>({})),en=w.isIsolatedSettingsOrChildWindow||(()=>!1),at=w.blockAssistantOpenFns||new Map,In=w.blockAssistantBadgeProviders||new Map,tn=w.getBlockAssistantLeader||(()=>null),nn=w.isReadOnlySafeBlockAction,I=w.queryBlockElementById,Z=(r,e)=>{try{let n=typeof d<"u"?d:null;if(n?.siyuan?.isReadOnly===!0||n?.isReadOnly===!0||n?.siyuan?.config?.readonly===!0||n?.siyuan?.isPublish===!0)return!0;let t=e||(r?I(r):null),o=t?.closest?.(".protyle")||Ve();if(o&&(o.disabled===!0||o?.model?.editor?.protyle?.disabled===!0||o.getAttribute?.("data-readonly")==="true"||o.classList?.contains?.("protyle--readonly"))||t?.closest?.(".protyle-preview"))return!0;let a=A=>{if(!A)return!1;for(let E of["custom-sy-readonly","custom-siyuan-readonly"]){let P=A.getAttribute?.(E);if(P==="true"||P==="1")return!0}return!1},l=t?.closest?.(".protyle-wysiwyg")||o?.querySelector?.(".protyle-wysiwyg"),s=o?.querySelector?.(".protyle-title");for(let A of[t,l,o,s])if(a(A))return!0;if(Fe())return n?.siyuan?.mobile?.editor?.protyle?.disabled===!0;let u=typeof i<"u"?i.activeElement:null,f=!!(t?.getAttribute?.("contenteditable")==="true"||t?.isContentEditable===!0||t?.querySelector?.('[contenteditable="true"]')),p=!!(u&&ze(l,u)&&(u.getAttribute?.("contenteditable")==="true"||u.isContentEditable===!0));if(l?.getAttribute?.("contenteditable")==="false"&&!f&&!p||t?.getAttribute?.("contenteditable")==="false"&&!f&&!p)return!0}catch{}return!1},Pn=["custom-riff-decks","custom-riff-title","custom-lv-question","custom-lv-answer","custom-card-answer","custom-riff-answer"],rn=r=>{if(!r||typeof r.hasAttribute!="function")return!1;if(r.getAttribute?.("data-flashcard-source")==="true")return!0;for(let e of Pn)if(r.hasAttribute(e)){let n=r.getAttribute?.(e);if(n!=null&&String(n).trim()!=="")return!0}return!1},it=(r,e)=>{let n=ot(e||I(r)),t=n?.getAttribute?.("data-node-id")||r,o=n?.getAttribute?.("data-type")||"",a=n?.getAttribute?.("data-subtype")||"",l=o==="NodeHeading"?"heading":o==="NodeCodeBlock"?"code":o==="NodeMathBlock"?"math":o==="NodeTable"?"table":o==="NodeAttributeView"?"av":o==="NodeList"||o==="NodeListItem"?a==="t"?"task":a==="o"?"ordered-list":"list":o==="NodeBlockquote"?"quote":o==="NodeSuperBlock"?"superblock":o==="NodeDocument"?"document":"paragraph",s=ee(n),u=!!n?.querySelector?.("img"),f=!!n?.querySelector?.("svg"),p=!!(/^(mermaid|echarts|graphviz|plantuml)$/i.test(a)||n?.querySelector?.('[data-subtype="mermaid"], .language-mermaid')),A=rn(n),E=!!(n?.getAttribute?.("fold")==="1"||n?.getAttribute?.("data-fold")==="1"||n?.classList?.contains?.("protyle-wysiwyg--fold")),H=(n?.closest?.(".protyle")||Ve())?.querySelector?.(".protyle-wysiwyg")?.getAttribute?.("data-doc-id")||void 0;return{blockId:t,docId:H,blockKind:l,rawType:o,subtype:a,cleanText:s,hasText:s.length>0,hasImage:u,hasSvg:f,hasMermaid:p,isDocument:o==="NodeDocument",isCard:A,isAv:l==="av",isFolded:E,isReadOnly:Z(t,n)}},st=(r,e)=>Qn(r,e),$t=(r,e)=>Yn(r,e),Ht=r=>Xn(r),It=(r,e)=>Zn(r,e),oe=w.getBlockAssistantHub,lt=w.removeDetachedBodyPortalById,ct=w.removeDetachedBodyPortalsBySelector,dt=()=>at.has("siyuan-lv-cards")||!!(typeof i<"u"&&i.getElementById?.("lv-cards-floating-pill")),Et="lv-shared-block-capsule",on=120,zn=280,On=650,Nn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><path d="M17.5 14v7M14 17.5h7" fill="none"/></svg>',ut=()=>{if(Fe()||(typeof d<"u"&&d.innerWidth||1200)<=768)return!0;try{return typeof d<"u"&&typeof d.matchMedia=="function"&&!!d.matchMedia("(pointer: coarse)")?.matches}catch{return!1}},ae=null,pt=null,je="",_e=null,Q=null,ft=!1,mt=null,gt=null,De=null,ve=null,Ee=!1,Pt=0,At=null,We=0,bt=()=>{mt!==null&&(ht(mt),mt=null)},Ae=()=>{if(gt!==null&&(ht(gt),gt=null),De!==null){try{typeof Ze=="function"?Ze(De):ht(De)}catch{}De=null}Ee=!1,ve=null},pe=(r=!1)=>{if(bt(),ae){try{Hn(ae)||ae.remove()}catch{}r&&(ae=null,pt=null,je="")}r&&typeof i<"u"&&lt(Et),_e=null,Q=null},zt=()=>{if(Ae(),pe(!0),At){try{At()}catch{}At=null}ft=!1},qn=r=>{if(!r||r.isConnected===!1||typeof r.closest=="function"&&r.closest(".fn__none"))return!1;if(typeof i<"u"&&i.body){let e=r,n=0;for(;e&&n<64;){if(e.isConnected===!1||e.classList?.contains?.("fn__none"))return!1;if(e===i.body)return!0;e=e.parentElement,n++}if(e!==i.body)return!1}return!0},Ge=r=>{if(!r)return null;let e=typeof r.width=="number"?r.width:typeof r.right=="number"&&typeof r.left=="number"?r.right-r.left:0,n=typeof r.height=="number"?r.height:typeof r.bottom=="number"&&typeof r.top=="number"?r.bottom-r.top:0,t=typeof r.top=="number"?r.top:0,o=typeof r.bottom=="number"?r.bottom:t+n,a=typeof r.left=="number"?r.left:0,l=typeof r.right=="number"?r.right:a+e;return{width:e,height:n,top:t,bottom:o,left:a,right:l}},an=r=>{let e=Ge(r);if(!e)return!1;let n=typeof d<"u"&&d.innerHeight||900;return e.width>0&&e.height>0&&e.bottom>24&&e.top<n-24},Me=(r,e)=>{if(!r||typeof r.getAttribute!="function"||!qn(r)||!r.getAttribute("data-node-id")||r.getAttribute("data-type")==="NodeDocument"||r.id===Et||r.classList?.contains?.("lv-shared-ba-capsule")||Ie(r)||Ne(r)||r.classList?.contains?.("protyle-title")||r.querySelector?.(":scope > .protyle-title__input"))return!1;if(e?.checkRect&&typeof r.getBoundingClientRect=="function")try{if(!an(r.getBoundingClientRect()))return!1}catch{return!1}return!0},sn=()=>Oe(Ue().doubleClickActionId),Rn=()=>{if(ae)return ae;typeof i<"u"&&lt(Et);let r=i.createElement("div");r.id=Et,r.className="lv-shared-ba-capsule",r.setAttribute("data-lv-shared-capsule","true");let e=i.createElement("button");e.type="button",e.className="lv-shared-ba-capsule__trigger",e.setAttribute("data-role","capsule-trigger"),e.setAttribute("aria-label","小驴块助手"),e.innerHTML=Nn;let n=()=>{if(!ge()||dt())return;let t=_e,o=Q;if(!t||!o||!Me(o,{checkRect:!0})){pe(!1);return}oe().openMenu(t,pt||o)};return e.addEventListener("mousedown",t=>{t.preventDefault(),t.stopPropagation()}),e.addEventListener("click",t=>{if(t.stopPropagation(),bt(),typeof i<"u"&&i.querySelector?.(".lv-bam")){ct(".lv-bam, .lv-bam-mobile-mask"),We=0;return}if(We>0&&ke.now()-We<400){We=0;return}if(sn()===we){n();return}t.detail&&t.detail>=2||(mt=Pe(()=>{mt=null,n()},180))}),e.addEventListener("dblclick",t=>{t.preventDefault(),t.stopPropagation(),bt(),We=0,ct(".lv-bam");let o=_e,a=Q;if(!o||!a||!Me(a,{checkRect:!0})){pe(!1);return}let l=it(o,a);yn(o,l)}),r.appendChild(e),ae=r,pt=e,je="",r},Ot=r=>{let e=tn();if(typeof i>"u"||!i.body||!ge()||Zt().blockAssistantAltBOnly===!0||en()||dt()||ut()||wt.size===0&&!e||!Me(r)){pe(!1);return}let n=r.getAttribute("data-node-id")||"";if(!n){pe(!1);return}let t=Z(n,r)?"true":"false";if(_e===n&&Q===r&&ae?.isConnected&&ae.parentElement===i.body&&ae.getAttribute?.("data-readonly")===t)return;let o=null;try{if(typeof r.getBoundingClientRect=="function"&&(o=Ge(r.getBoundingClientRect()),!an(o))){pe(!1);return}}catch{pe(!1);return}let a=typeof d<"u"&&d.innerWidth||1200,l=typeof d<"u"&&d.innerHeight||900;if(o){let x=r.closest?.(".protyle-content")||r.closest?.(".protyle")||r.closest?.(".protyle-wysiwyg"),L=a;if(x&&typeof x.getBoundingClientRect=="function")try{let B=Ge(x.getBoundingClientRect());B&&B.width>o.width+16&&(L=Math.min(a,B.right))}catch{}if(L-(o.right+8)<56){pe(!1);return}}Tt(),bt();let s=it(n,r),u=null;for(let x of In.values())try{let L=x(n,r);if(L&&(L.isCard||L.dotColor||L.tooltipHint)){u=L,L.isCard&&(s.isCard=!0);break}}catch{}let f=sn(),p=f!==we?be.get(f):null,A=p&&p.installed!==!1?`双击：${p.label}`:"双击已关闭",E=Rn();_e=n,Q=r,E.setAttribute("data-block-id",n),E.setAttribute("data-readonly",s.isReadOnly?"true":"false"),E.setAttribute("data-is-card",s.isCard?"true":"false");let P=`${s.isReadOnly?"1":"0"}|${s.isCard?"1":"0"}|${u?.tooltipHint||""}|${A}`;je!==P&&(je=P,pt&&pt.setAttribute("title",`${s.isReadOnly?"只读":""}块助手 · ${u?.tooltipHint||(s.isCard?"已制卡":"点击展开菜单")} · ${A}`)),(!E.isConnected||E.parentElement!==i.body)&&i.body.appendChild(E);let H=x=>{let L=Math.max(26,Number(E.offsetWidth)||26),B=Math.max(26,Number(E.offsetHeight)||26),T=Math.max(8,a-L-8),v=Math.max(8,l-B-8),C=(z,W,Le)=>Math.max(W,Math.min(Le,z)),N=C(x?x.right+8:240,8,T),S=C(x?x.top:72,8,v);E.style.transform=`translate3d(${Math.round(N)}px, ${Math.round(S)}px, 0)`};if(H(o),!E.__lvHoverPosBound){E.__lvHoverPosBound=!0;let x=()=>{if(!(!Q||typeof Q.getBoundingClientRect!="function"))try{H(Ge(Q.getBoundingClientRect()))}catch{}};E.addEventListener("mouseenter",x),E.addEventListener("focusin",x)}},Nt=r=>{if(typeof d>"u"||!r)return;let e=d;if(e.__LV_BA_NATIVE_ACTIVE__?.host===r)return;try{r.addIcons?.('<symbol id="iconLvBa" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M17.5 14v7M14 17.5h7" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>')}catch{}let n=s=>{if(!ge())return;let u=s?.protyle||s,f=null,p=P=>{let H=P&&(P.nodeType===1?P:P.parentElement),x=ot(H?.closest?.(".protyle-wysiwyg [data-node-id]"));x&&!Ie(x)&&x.getAttribute("data-type")!=="NodeDocument"&&(f=x)};if(p(u?.toolbar?.range?.startContainer),!f&&typeof i<"u")try{p(i.getSelection?.()?.anchorNode)}catch{}let A=u?.wysiwyg?.element||Ve()?.querySelector?.(".protyle-wysiwyg");!f&&A?.querySelector&&(f=A.querySelector(".protyle-wysiwyg--select[data-node-id], [data-node-id]:focus-within")||A.querySelector('[data-node-id]:not([data-type="NodeDocument"])')),f=ot(f);let E=f?.getAttribute?.("data-node-id")||"";if(!E||!f){c("请先轻触或选中正文块",1800,"info","块助手");return}oe().openMenu(E,f)},t=typeof r.updateProtyleToolbar=="function"?r.updateProtyleToolbar:null;r.updateProtyleToolbar=function(s){let u=t?t.call(this,s):s,f=Array.isArray(u)?u:Array.isArray(s)?s:[];return ge()&&Fe()&&!at.has("siyuan-lv-cards")&&!f.some(p=>p?.name==="lv-block-assistant")?[...f,{name:"lv-block-assistant",icon:"iconLvBa",tip:"小驴块助手",tipPosition:"n",click:p=>n(p)}]:f};let o=s=>{let u=s?.detail;if(!ge()||at.has("siyuan-lv-cards")||!u?.blockElements?.length)return;let f=u.blockElements[0],p=f?.getAttribute?.("data-node-id");if(!p||!f)return;let A={icon:"iconLvBa",label:"小驴块助手",click:()=>oe().openMenu(p,f)};typeof u.menu?.addItem=="function"?u.menu.addItem(A):Array.isArray(u.menu)&&u.menu.push(A)};try{r.eventBus?.on?.("click-blockicon",o)}catch{}let a=!1,l=()=>{let s=ge()&&Fe()&&!at.has("siyuan-lv-cards");if(s&&!a&&typeof r.addBreadcrumbButton=="function")try{r.addBreadcrumbButton({id:"lv-block-assistant",icon:"iconLvBa",title:"小驴块助手",callback:(u,f)=>n(f)}),a=!0}catch{}else if(!s&&a){try{r.removeBreadcrumbButton?.("lv-block-assistant")}catch{}a=!1}};l(),typeof d?.addEventListener=="function"&&d.addEventListener("lv-block-assistant-toggle",l),e.__LV_BA_NATIVE_ACTIVE__={host:r,cleanup:()=>{if(typeof d?.removeEventListener=="function"&&d.removeEventListener("lv-block-assistant-toggle",l),a){try{r.removeBreadcrumbButton?.("lv-block-assistant")}catch{}a=!1}try{r.eventBus?.off?.("click-blockicon",o)}catch{}if(t)r.updateProtyleToolbar=t;else try{delete r.updateProtyleToolbar}catch{}}}},Kn=r=>{if(typeof d>"u"||!r||typeof r!="object")return;let e=d;Array.isArray(e.__LV_BA_NATIVE_HOSTS__)||(e.__LV_BA_NATIVE_HOSTS__=[]),e.__LV_BA_NATIVE_HOSTS__.includes(r)||e.__LV_BA_NATIVE_HOSTS__.push(r),!e.__LV_BA_NATIVE_ACTIVE__&&(r.eventBus||r.addBreadcrumbButton||r.updateProtyleToolbar||r.app)&&Nt(r)},Fn=r=>{if(typeof d>"u"||!r)return;let e=d,n=Array.isArray(e.__LV_BA_NATIVE_HOSTS__)?e.__LV_BA_NATIVE_HOSTS__:[];if(e.__LV_BA_NATIVE_ACTIVE__?.host===r){try{e.__LV_BA_NATIVE_ACTIVE__.cleanup()}catch{}e.__LV_BA_NATIVE_ACTIVE__=null;for(let t of n)if(t&&t!==r&&(t.eventBus||t.addBreadcrumbButton||t.updateProtyleToolbar||t.app)){Nt(t);break}}},Vn=()=>{if(typeof d>"u")return;let r=d;if(!(r.__LV_BA_NATIVE_ACTIVE__||!Array.isArray(r.__LV_BA_NATIVE_HOSTS__))){for(let e of r.__LV_BA_NATIVE_HOSTS__)if(e&&(e.eventBus||e.addBreadcrumbButton||e.updateProtyleToolbar||e.app)){Nt(e);break}}},Un=()=>{!ft&&typeof i<"u"&&i.body&&Xt({keepStoreDialog:!0});let r=tn();if(typeof i>"u"||!ge()||en()||dt()||wt.size===0&&!r){zt();return}if(Vn(),ft||typeof i.addEventListener!="function")return;Xt({keepStoreDialog:!0});let e=()=>Pt>0&&ke.now()-Pt<On,n="#lv-shared-block-capsule, .lv-bam, #lv-block-action-store-mask, #lv-block-type-picker-root",t=T=>{if(!T||typeof T.closest!="function")return null;if(T.closest(n))return Q&&Me(Q)?Q:null;if(Ie(T)||Ne(T))return null;let v=ot(T.closest(".protyle-wysiwyg [data-node-id]"));return Me(v)?v:null},o=()=>!!(ae?.isConnected&&ae.parentElement===i.body),a=()=>{Ae(),(o()||Q||_e)&&pe(!1)},l=()=>{Pt=ke.now(),a()},s=(T,v=on)=>{if(Zt().blockAssistantAltBOnly===!0||ut()){a();return}if(e())return;if(T){if(T===Q&&o()){Ee&&ve!==T&&Ae();return}}else if(!Q&&!o()){Ee&&ve!==null&&Ae();return}if(Ee&&ve===T)return;Ae(),Ee=!0,ve=T,gt=(typeof d<"u"&&typeof d.setTimeout=="function"?d.setTimeout:Pe)(()=>{if(gt=null,!Ee||e()||ut()){Ee=!1,ve=null,a();return}if(ve&&!Me(ve)){Ee=!1,ve=null,pe(!1);return}let N=()=>{if(De=null,!Ee||e()||ut()){Ee=!1,ve=null,a();return}let S=ve;Ee=!1,ve=null,!S||!Me(S)?pe(!1):(S!==Q||!o())&&Ot(S)};typeof Re=="function"?De=Re(N):N()},v)},u=T=>{T.target?.closest?.(n)||Ae()},f=T=>{if(!o()||!Q||!ae||!Me(Q))return!1;let v=T.clientX,C=T.clientY;if(typeof v!="number"||typeof C!="number"||!Number.isFinite(v)||!Number.isFinite(C)||typeof Q.getBoundingClientRect!="function"||typeof ae.getBoundingClientRect!="function")return!1;try{let N=Ge(Q.getBoundingClientRect()),S=Ge(ae.getBoundingClientRect());if(!N)return!1;let z=!!(S&&S.width>0&&S.height>0),W=z?Math.min(N.top,S.top):N.top,Le=z?Math.max(N.bottom,S.bottom):N.bottom,te=z?Math.max(N.right,S.right):N.right+34;return v>=N.left&&v<=te+12&&C>=W-10&&C<=Le+10}catch{return!1}},p=T=>{if(ut()){a();return}if(e())return;let v=T;if(v.pointerType&&v.pointerType!=="mouse")return;let C=v.target;if(C?.closest?.(n)){Ae();return}let N=t(C);if(!N&&f(v)){Ae();return}s(N,N?on:zn)},A=T=>{let v=T,C=v.key||"";if(C==="Escape"){l();return}let N=C==="Shift"||C==="Control"||C==="Alt"||C==="Meta"||C==="CapsLock",S=C==="Backspace"||C==="Delete"||C==="Enter"||C==="ArrowUp"||C==="ArrowDown"||C==="ArrowLeft"||C==="ArrowRight",z=(v.ctrlKey||v.metaKey)&&!N&&/^(x|v|z|y|backspace|delete|enter)$/i.test(C);(S||z||!N&&!v.ctrlKey&&!v.metaKey&&!v.altKey)&&l()},E=()=>{l()},P=T=>{T.target?.closest?.(".lv-bam, #lv-block-action-store-mask, #lv-block-type-picker-root")||a()},H=()=>{a()},x=()=>{je="";let T=Q;T?.isConnected&&(_e=null,Ot(T))},L=T=>{if(Mn(T?.key),!ge()){zt();return}x()},B=[["keydown",A],["beforeinput",E],["input",E],["compositionstart",E],["cut",E],["paste",E],["scroll",P],["touchmove",P],["wheel",P]];i.addEventListener("pointerdown",u,{capture:!0,passive:!0}),i.addEventListener("pointermove",p,{passive:!0});for(let[T,v]of B)i.addEventListener(T,v,{capture:!0,passive:!0});typeof d<"u"&&typeof d.addEventListener=="function"&&(d.addEventListener("scroll",P,{passive:!0}),d.addEventListener("resize",H,{passive:!0}),d.visualViewport?.addEventListener?.("resize",H,{passive:!0}),d.addEventListener("lv-block-action-store-updated",x),d.addEventListener("lv-block-action-config-changed",x),d.addEventListener("storage",L)),At=()=>{i.removeEventListener("pointerdown",u,!0),i.removeEventListener("pointermove",p);for(let[T,v]of B)i.removeEventListener(T,v,!0);typeof d<"u"&&typeof d.removeEventListener=="function"&&(d.removeEventListener("scroll",P),d.removeEventListener("resize",H),d.visualViewport?.removeEventListener?.("resize",H),d.removeEventListener("lv-block-action-store-updated",x),d.removeEventListener("lv-block-action-config-changed",x),d.removeEventListener("storage",L))},ft=!0},jn=r=>{if(!ge()||dt()){pe(!1);return}let e=r?I(r):Q;e&&Me(e)&&(je="",_e=null,Ot(e))},Dn=()=>({wired:ft,mounted:!!(ae?.isConnected&&ae.parentElement===i.body&&Q),activeBlockId:_e,cardsLeaderActive:dt()}),Wn=r=>{if(!r||r.defaultPrevented||typeof i>"u"||!ge())return;let e=oe();if(!e.leaderPlugin&&wt.size===0||at.has("siyuan-lv-cards")||i.getElementById("lv-cards-floating-pill"))return;try{let u=d?.siyuan?.config?.keymap?.editor?.general?.backlinks;if(u&&(typeof u.custom=="string"?u.custom:u.default)==="⌥B")return}catch{}let n=r.target;if(n&&(Ie(n)||Ne(n)))return;let t=null,o=Ve();if(o&&typeof o.querySelector=="function"){let s=typeof o.querySelectorAll=="function"?Array.from(o.querySelectorAll(".protyle-wysiwyg [data-node-id]:focus-within")):[];t=(s.length>0?s[s.length-1]:null)||o.querySelector(".protyle-wysiwyg [data-node-id]:focus-within")||o.querySelector(".protyle-wysiwyg--select[data-node-id]")}if(!t&&typeof d?.getSelection=="function")try{let s=d.getSelection()?.anchorNode,f=(s&&(s.nodeType===1?s:s.parentElement))?.closest?.(".protyle-wysiwyg [data-node-id]");f&&!Ie(f)&&(t=f)}catch{}if(!t&&n&&typeof n.closest=="function"){let s=n.closest(".protyle-wysiwyg [data-node-id]");s&&!Ie(s)&&(t=s)}t=ot(t),t&&Ie(t)&&(t=null);let a=t?.getAttribute?.("data-node-id")||"";if(!a||!t)return;try{r.preventDefault?.()}catch{}let l=i.querySelector(`#lv-shared-block-capsule[data-block-id="${a}"] .lv-shared-ba-capsule__trigger`);e.openMenu(a,l&&l.isConnected!==!1?l:t)},Je=null,Gn=()=>{if(Je){let r=Je;Je=null;try{r()}catch{}}lt("lv-block-focus-highlight-overlay")},Jn=r=>{if(Gn(),!r||typeof i>"u"||!i.body||typeof r.getBoundingClientRect!="function")return;let e=r.getBoundingClientRect();if(!e||e.width<=0||e.height<=0)return;let n=i.createElement("div");n.id="lv-block-focus-highlight-overlay",n.style.cssText=`position:fixed;left:${Math.round(e.left)}px;top:${Math.round(e.top)}px;width:${Math.round(e.width)}px;height:${Math.round(e.height)}px;border:2px solid var(--b3-theme-primary,#3575f0);border-radius:6px;pointer-events:none;z-index:99980;`,i.body.appendChild(n);let t=null,o=()=>{t!==null&&(ht(t),t=null),Je===o&&(Je=null);try{i.removeEventListener("scroll",o,!0)}catch{}try{d?.removeEventListener?.("scroll",o),d?.removeEventListener?.("resize",o)}catch{}try{n.remove()}catch{}};Je=o,t=Pe(o,1200);try{i.addEventListener("scroll",o,{capture:!0,passive:!0}),d?.addEventListener?.("scroll",o,{passive:!0}),d?.addEventListener?.("resize",o,{passive:!0})}catch{}},Ce=async r=>{try{if(typeof Se<"u"&&Se?.clipboard?.writeText)return await Se.clipboard.writeText(r),!0}catch{}try{if(typeof i<"u"){let e=i.createElement("textarea");e.value=r,e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none",i.body.appendChild(e),e.select();let n=i.execCommand("copy");return e.remove(),n}}catch{}return!1},qt=w.sanitizeLvUserError||((r,e="操作未完成，请稍后重试")=>String(r?.msg||r?.message||e)),Tt=()=>{w.ensureStyles?.(),w.injectChunkStyles?.("lv-kit-ba-store",Br)};Tt();async function Qn(r,e){try{let o=(await U("/api/block/getBlockKramdown",{id:r}))?.data?.kramdown;if(typeof o=="string"&&o.trim())return o.replace(/\{:[^}]*\}\s*$/g,"").trim()}catch{}if(e)return ee(e);let n=I(r);return ee(n)}function Yn(r,e){if(!r||typeof r!="string")return"";let n=[],t=l=>(n.push(l),`@@LV_TOKEN_${n.length-1}@@`),o=r.replace(/(`[^`]+`|\$[^\$]+\$)/g,t);o=o.replace(/(!?\[[^\]]*\]\([^)]+\))/g,t),o=o.replace(/(\(\([0-9a-z\-]+(?:\s+["'][^"']*["'])?\)\))/g,t);let a=e(o);for(let l=n.length-1;l>=0;l--)a=a.replace(`@@LV_TOKEN_${l}@@`,n[l]??"");return a}let Qe=[{id:"paragraph",name:"普通正文",glyph:"¶",shortcut:"0",category:"basic",description:"常规段落文本，清除标题与列表符号",formatMarkdown:r=>r},{id:"task",name:"待办任务",glyph:"☑",shortcut:"T",category:"basic",description:"带复选框的任务清单项 (* [ ])",formatMarkdown:r=>`* [ ] ${r}`},{id:"list",name:"无序列表",glyph:"•",shortcut:"U",category:"basic",description:"圆点项目符号无序列表 (*)",formatMarkdown:r=>`* ${r}`},{id:"ordered-list",name:"有序列表",glyph:"1.",shortcut:"O",category:"basic",description:"递增数字顺序列表 (1.)",formatMarkdown:r=>`1. ${r}`},{id:"h1",name:"一级标题",glyph:"H1",shortcut:"1",category:"heading",description:"最高级别大纲章节标题 (#)",formatMarkdown:r=>`# ${r}`},{id:"h2",name:"二级标题",glyph:"H2",shortcut:"2",category:"heading",description:"核心分区次级标题 (##)",formatMarkdown:r=>`## ${r}`},{id:"h3",name:"三级标题",glyph:"H3",shortcut:"3",category:"heading",description:"小节与知识点标题 (###)",formatMarkdown:r=>`### ${r}`},{id:"h4",name:"四级标题",glyph:"H4",shortcut:"4",category:"heading",description:"细分小标题 (####)",formatMarkdown:r=>`#### ${r}`},{id:"h5",name:"五级标题",glyph:"H5",shortcut:"5",category:"heading",description:"五级辅助段标 (#####)",formatMarkdown:r=>`##### ${r}`},{id:"h6",name:"六级标题",glyph:"H6",shortcut:"6",category:"heading",description:"六级末级段标 (######)",formatMarkdown:r=>`###### ${r}`},{id:"quote",name:"引述高亮",glyph:"❝",shortcut:"Q",category:"container",description:"带侧边线的引文/重点批注块 (>)",formatMarkdown:r=>r.split(/\r?\n/).map(e=>e.trim()?`> ${e}`:">").join(`
`)},{id:"callout",name:"提示块",glyph:"💡",shortcut:"N",category:"container",description:"带高亮背景与图标的提示容器 (> [!NOTE])",formatMarkdown:r=>`> [!NOTE]
> ${r}`},{id:"code",name:"代码块",glyph:"</>",shortcut:"C",category:"container",description:"等宽代码高亮容器 (```)",formatMarkdown:r=>"```\n"+r+"\n```"},{id:"math",name:"数学公式",glyph:"∑",shortcut:"M",category:"container",description:"LaTeX 块级居中数学公式 ($$)",formatMarkdown:r=>`$$
`+r+`
$$`},{id:"superblock",name:"超级块",glyph:"⊞",shortcut:"S",category:"container",description:"将块包装为超级块布局容器 ({{{ ... }}})",formatMarkdown:r=>`{{{
${r}
}}}`}];function Xn(r){if(!r||typeof r!="string")return"";let e=r.replace(/\{:[^}]*\}\s*$/g,"").trim(),n=e.match(/^\{\{\{(?:row|col)?\s*\r?\n([\s\S]*?)\r?\n\}\}\}$/);if(n)return Ht((n[1]??"").trim());let t=e.match(/^```[^\r\n]*\r?\n([\s\S]*?)\r?\n?```$/);if(t)return(t[1]??"").trim();let o=e.match(/^\$\$[\s\r\n]*([\s\S]*?)[\s\r\n]*\$\$$/);return o?(o[1]??"").trim():(/^>\s*/m.test(e)&&(e=e.replace(/^>\s*\[![^\]]+\]\s*\r?\n?/i,""),e=e.split(/\r?\n/).map(a=>a.replace(/^>\s?/,"")).join(`
`).trim()),e=e.replace(/^([-*+]\s*\[[ xX]\]\s*)/,""),e=e.replace(/^([-*+]\s+)/,""),e=e.replace(/^(\d+\.\s+)/,""),e=e.replace(/^(#{1,6}\s+)/,""),e.trim())}function Zn(r,e){if(r){let n=r.getAttribute("data-type"),t=r.getAttribute("data-subtype");if(n==="NodeSuperBlock")return"superblock";if(n==="NodeHeading")return t&&/^h[1-6]$/i.test(t)?t.toLowerCase():"h1";if(n==="NodeCallout")return"callout";if(n==="NodeBlockquote")return"quote";if(n==="NodeCodeBlock")return"code";if(n==="NodeMathBlock")return"math";let o=r.closest('[data-type="NodeListItem"]');if(o){let a=o.getAttribute("data-subtype");if(o.classList.contains("protyle-action--task")||!!o.querySelector(".protyle-action--task")||a==="t"||r.classList.contains("protyle-action--task"))return"task";if(a==="o")return"ordered-list";if(a==="u")return"list"}}if(e){let n=e.replace(/\{:[^}]*\}\s*$/g,"").trim();if(/^\{\{\{(?:row|col)?\s*\r?\n/.test(n))return"superblock";if(/^```/.test(n))return"code";if(/^\$\$/.test(n))return"math";if(/^>\s*\[!/i.test(n))return"callout";if(/^>\s*/.test(n))return"quote";if(/^#{1,6}\s+/.test(n)){let t=n.match(/^(#{1,6})/);return`h${t&&t[1]?t[1].length:1}`}if(/^[-*+]\s*\[[ xX]\]/.test(n))return"task";if(/^\d+\.\s+/.test(n))return"ordered-list";if(/^[-*+]\s+/.test(n))return"list"}return"paragraph"}async function Rt(r,e,n){let t=Qe.find(a=>a.id===e);if(!t)return!1;let o=n?.showMessageFn||((a,l,s)=>{try{d.siyuan?.showMessage?.(a,l,s)}catch{}});try{let a=I(r);if(Z(r,a))return o("当前文档处于只读状态，已拦截块类型转换",2e3,"info"),!1;let l=a?.closest?.('[data-type="NodeListItem"]'),s=a?.closest?.('[data-type="NodeList"]'),u=["task","list","ordered-list"].includes(e),f=r,p=!1;if(l){let S=s?Array.from(s.querySelectorAll(':scope > [data-type="NodeListItem"]')):[];u?f=l.getAttribute("data-node-id")||r:S.length<=1&&s?f=s.getAttribute("data-node-id")||r:(f=l.getAttribute("data-node-id")||r,p=!0)}let A="";if(n?.readMarkdownFn?A=await n.readMarkdownFn(f):A=await st(f,a),It(a,A)===e)return o(`当前块已经是【${t.name}】`,1800,"info"),!0;let P=Ht(A);!P&&a&&(P=ee(a));let H=t.formatMarkdown(P),x={},L=async S=>{if(!S)return{};if(n?.getBlockAttrsFn)try{return await n.getBlockAttrsFn(S)||{}}catch{return{}}try{let z=await U("/api/attr/getBlockAttrs",{id:S});if(z&&z.code===0&&z.data)return{...z.data}}catch{}return{}},B=l?.getAttribute?.("data-node-id")||"",T=new Set;f&&f!==r&&f!==B&&(T.add(f),Object.assign(x,await L(f))),B&&!T.has(B)&&(T.add(B),Object.assign(x,await L(B))),r&&!T.has(r)&&(T.add(r),Object.assign(x,await L(r)));let v=S=>{if(!(!S||!S.attributes))for(let z of Array.from(S.attributes))(z.name.startsWith("custom-")||["bookmark","name","alias","memo","style"].includes(z.name))&&!x[z.name]&&z.value&&(x[z.name]=z.value)};if(v(l),a!==l&&v(a),l&&a===l&&l.children)for(let S=0;S<l.children.length;S++){let z=l.children[S];if(z?.getAttribute?.("data-type")==="NodeParagraph"){v(z);break}}let C={};for(let[S,z]of Object.entries(x))S!=="id"&&S!=="updated"&&z!=null&&z!==""&&(C[S]=String(z));let N=f;if(p&&s){let S=s.getAttribute("data-node-id")||"",W=(await U("/api/block/insertBlock",{previousID:S,dataType:"markdown",data:H}))?.data?.[0]?.doOperations?.[0]?.id;if(W)N=W,await U("/api/block/deleteBlock",{id:f});else throw new Error("抽离列表项插入新块失败")}else n?.updateBlockFn?await n.updateBlockFn("markdown",H,f):await U("/api/block/updateBlock",{id:f,dataType:"markdown",data:H}),N=f;if(Object.keys(C).length>0)if(n?.setBlockAttrsFn)try{await n.setBlockAttrsFn(N,C)}catch{}else try{await U("/api/attr/setBlockAttrs",{id:N,attrs:C})}catch{}return o(`已将块转换为【${t.name}】`,1800,"info"),!0}catch(a){return o(`转换块类型失败: ${qt(a,"未知原因")}`,2200,"error"),!1}}function ln(r,e,n,t){if(typeof i>"u")return()=>{};let o=i.getElementById("lv-block-type-picker-root");if(o)try{o.remove()}catch{}let a=I(r)||(e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:null),l=e&&typeof e.getBoundingClientRect=="function"?e:a,s=It(a),u=typeof d<"u"&&(d.innerWidth<=640||Fe()),f=i.createElement("div");f.id="lv-block-type-picker-root",f.style.cssText=`
        position: fixed;
        inset: 0;
        z-index: 99998;
        pointer-events: none;
    `;let p=i.createElement("div");p.className="lv-block-type-picker b3-menu",p.setAttribute("role","dialog"),p.setAttribute("aria-label","转换块类型"),p.style.cssText=`
        position: fixed;
        z-index: 99999;
        pointer-events: auto;
        width: ${u?"min(92vw, 360px)":"340px"};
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
    `,f.appendChild(p);let A=i.createElement("div");A.style.cssText=`
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px 8px;
        border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
        background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 4%, var(--b3-theme-surface, #fff));
    `;let E=i.createElement("div");E.style.cssText="display: flex; align-items: center; gap: 6px; font-weight: 600; font-size: 13px;",E.innerHTML='<span style="font-size: 14px;">🔄</span><span>转换块类型</span>';let P=i.createElement("button");P.type="button",P.style.cssText=`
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
    `,P.innerHTML="✕",P.addEventListener("click",()=>v()),A.appendChild(E),A.appendChild(P),p.appendChild(A);let H=i.createElement("div");H.style.cssText="padding: 8px 12px 6px;";let x=i.createElement("input");x.type="text",x.placeholder=u?"过滤块类型…":"过滤类型或按快捷键 (0~6, T, U, Q, C...)",x.style.cssText=`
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
    `,x.addEventListener("focus",()=>{x.style.borderColor="var(--b3-theme-primary, #6366f1)"}),x.addEventListener("blur",()=>{x.style.borderColor="var(--b3-theme-surface-lighter, rgba(0,0,0,0.15))"}),H.appendChild(x),p.appendChild(H);let L=i.createElement("div");L.style.cssText=`
        flex: 1;
        overflow-y: auto;
        padding: 4px 8px 8px;
        display: flex;
        flex-direction: column;
        gap: 2px;
    `,p.appendChild(L);let B=_=>{let R=_.target;ze(p,R)||v()},T=null,v=()=>{if(T!==null){try{Ze(T)}catch{}T=null}try{f.remove()}catch{}d.removeEventListener("keydown",ie,!0),d.removeEventListener("scroll",N,!0),d.removeEventListener("resize",N,!0),d.visualViewport?.removeEventListener?.("resize",N),i.removeEventListener("pointerdown",B,!0)},C=()=>{if(u){let j=d.visualViewport,me=d.innerHeight||800,Y=j?Math.max(0,Math.round(me-(j.height+(j.offsetTop||0)))):0;p.style.top="auto",p.style.bottom=`calc(max(16px, env(safe-area-inset-bottom, 16px)) + ${Y}px)`,p.style.maxHeight=j?`${Math.max(200,Math.round(j.height*.72))}px`:"72dvh",p.style.left="50%",p.style.transform="translateX(-50%)";return}if(!l){p.style.top="50%",p.style.left="50%",p.style.transform="translate(-50%, -50%)";return}let _=l.getBoundingClientRect(),R=d.innerWidth||1200,M=d.innerHeight||800,k=Math.max(240,Math.min(360,Number(p.offsetWidth)||340)),G=Math.max(180,Math.min(Math.round(M*.85),Number(p.offsetHeight)||360)),ye=_.bottom+6;ye+G>M-12&&(_.top-G-6>=12?ye=_.top-G-6:ye=Math.max(12,M-G-12));let X=_.left+k>R-12?_.right-k:_.left,q=Math.max(12,Math.min(R-k-12,X));p.style.transform="",p.style.top=`${Math.round(ye)}px`,p.style.left=`${Math.round(q)}px`},N=_=>{if(!(_&&_.type==="scroll"&&_.target&&ze(p,_.target))){if(_?.type==="resize"){if(u){C();return}v();return}if(!l||l.isConnected===!1||typeof Re!="function"){v();return}T===null&&(T=Re(()=>{if(T=null,!!p.isConnected){try{let R=l.getBoundingClientRect(),M=d.innerHeight||800;if(!R||R.width<=0||R.height<=0||R.bottom<0||R.top>M){v();return}}catch{v();return}C()}}))}};i.addEventListener("pointerdown",B,!0);let S=async _=>{v(),n?await n(_):await Rt(r,_,t)},z=[...Qe],W=0,Le=()=>{L.innerHTML="";let _=x.value.trim().toLowerCase();if(_?z=Qe.filter(M=>M.name.toLowerCase().includes(_)||M.description.toLowerCase().includes(_)||M.shortcut.toLowerCase()===_||M.id.toLowerCase().includes(_)):z=[...Qe],z.length===0){let M=i.createElement("div");M.style.cssText="text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 12px; padding: 24px 0;",M.textContent="未找到匹配的块类型",L.appendChild(M);return}let R="";z.forEach((M,k)=>{if(!_&&M.category!==R){R=M.category;let Y=i.createElement("div");Y.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #64748b);
                    padding: 6px 6px 2px;
                    letter-spacing: 0.5px;
                `,Y.textContent=M.category==="basic"?"基础正文与列表":M.category==="heading"?"大纲层级标题":"结构容器与公式",L.appendChild(Y)}let G=i.createElement("button");G.type="button",G.className="lv-morph-item",G.setAttribute("data-morph-type",M.id);let ye=M.id===s,fe=k===W;G.style.cssText=`
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 6px 10px;
                border-radius: 6px;
                border: 1px solid ${fe?"var(--b3-theme-primary, #6366f1)":"transparent"};
                background: ${fe?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 8%, var(--b3-theme-surface))":"transparent"};
                color: var(--b3-theme-on-surface, #1e293b);
                cursor: pointer;
                text-align: left;
                width: 100%;
                box-sizing: border-box;
                transition: all 0.12s ease;
            `,G.addEventListener("mouseenter",()=>{W=k,te()}),G.addEventListener("click",Y=>{Y.preventDefault(),Y.stopPropagation(),S(M.id)});let X=i.createElement("span");X.style.cssText=`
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
            `,X.textContent=M.glyph,G.appendChild(X);let q=i.createElement("div");q.style.cssText="display: flex; flex-direction: column; flex: 1; min-width: 0; gap: 1px;";let j=i.createElement("span");j.style.cssText="font-size: 12px; font-weight: 600; line-height: 1.2;",j.textContent=M.name;let me=i.createElement("span");if(me.style.cssText="font-size: 11px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;",me.textContent=M.description,q.appendChild(j),q.appendChild(me),G.appendChild(q),ye){let Y=i.createElement("span");Y.style.cssText=`
                    font-size: 10px;
                    padding: 1px 5px;
                    border-radius: 4px;
                    background: color-mix(in srgb, #10b981 16%, transparent);
                    color: #059669;
                    font-weight: 600;
                `,Y.textContent="当前",G.appendChild(Y)}else if(!u&&M.shortcut){let Y=i.createElement("span");Y.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #94a3b8);
                    border: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.12));
                    border-radius: 4px;
                    padding: 0 4px;
                    line-height: 1.4;
                    background: var(--b3-theme-background, #f1f5f9);
                `,Y.textContent=M.shortcut,G.appendChild(Y)}L.appendChild(G)})},te=()=>{L.querySelectorAll(".lv-morph-item").forEach((R,M)=>{let k=M===W;R.style.borderColor=k?"var(--b3-theme-primary, #6366f1)":"transparent",R.style.background=k?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 8%, var(--b3-theme-surface))":"transparent",k&&R.scrollIntoView({block:"nearest"})})};x.addEventListener("input",()=>{W=0,Le()});let ie=_=>{if(!(_.isComposing||_.keyCode===229)){if(_.key==="Escape"){_.preventDefault(),_.stopPropagation(),v();return}if(!_.ctrlKey&&!_.altKey&&!_.metaKey&&(!x.value.trim()||i.activeElement!==x)){let R=_.key.toUpperCase(),M=Qe.find(k=>k.shortcut===R);if(M){_.preventDefault(),_.stopPropagation(),S(M.id);return}}if(_.key==="ArrowDown"){_.preventDefault(),z.length>0&&(W=(W+1)%z.length,te());return}if(_.key==="ArrowUp"){_.preventDefault(),z.length>0&&(W=(W-1+z.length)%z.length,te());return}if(_.key==="Enter"){_.preventDefault();let R=z[W];R&&S(R.id);return}}};return d.addEventListener("keydown",ie,!0),d.addEventListener("scroll",N,!0),d.addEventListener("resize",N,!0),d.visualViewport?.addEventListener?.("resize",N,{passive:!0}),i.body.appendChild(f),Le(),C(),Pe(()=>{try{x.focus()}catch{}},30),v}let cn=["custom-task-horizon-attr-host-owner","custom-task-horizon-attr-host-updated-at","custom-task-horizon-lifecycle","custom-task-complete-at","custom-completion-time","custom-lv-occasion-id","custom-lv-event-id","custom-lv-checkin","custom-checkin-id"].join("|"),er=new RegExp(`\\s+(?:data-node-id|${cn})=(?:"[^"]*"|'[^']*')`,"gi"),tr=new RegExp(`\\b(?:id|${cn})=(?:"[^"]*"|'[^']*')`,"gi"),nr=r=>r.replace(/<[^>]+>/g,e=>e.replace(er,"")),dn=(r,e=!1)=>{let n=r.replace(/\{:[^}]*\}\s*$/g,"").trim(),t=e?tr:/\bid="[^"]*"/g;return n=n.replace(/\{:([^}]*)\}/g,(o,a)=>{let l=String(a||"").replace(t,"").replace(/\s{2,}/g," ").trim();return l?`{: ${l}}`:""}).trim(),n},Kt=async(r,e,n=!1,t=!1)=>{try{let l=(await U("/api/block/getBlockKramdown",{id:r}))?.data?.kramdown;if(typeof l=="string"&&l.trim()){let s=l.replace(/\{:[^}]*\}\s*$/g,"").trim();if(n&&(s=dn(l,t)),s)return s}}catch{}if(e&&typeof e.cleanText=="string"&&e.cleanText.trim())return e.cleanText.trim();let o=I(r);return ee(o)},un=()=>{[{id:"focus-block",group:"native",label:"聚焦当前块（沉浸专注）",subtitle:"作为临时根文档展开，沉浸编辑当前分支",glyph:"🔍",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","paragraph","quote","code"],execute:async e=>{try{let n=d;n.siyuan?.ws?.send&&n.siyuan.ws.send("openFileById",{id:e,mode:0});let t=I(e);t&&(typeof t.scrollIntoView=="function"&&t.scrollIntoView({behavior:"smooth",block:"center"}),Jn(t)),c("已聚焦定位当前块",1800,"info","块助手")}catch{c("聚焦失败",2e3,"error","块助手")}}},{id:"copy-embed-ref",group:"native",label:"复制为嵌入块",subtitle:"生成 {{blockID}} 动态嵌入块语法",glyph:"📦",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["paragraph","heading","table"],execute:async(e,n,t)=>{let o=t&&t.length>1?t:[e],a=o.map(s=>`{{${s}}}`).join(`
`);await Ce(a)?c(o.length>1?`已批量复制 ${o.length} 个嵌入块语法`:"已复制嵌入块语法 {{id}}",2e3,"info","块助手"):c("复制失败",2e3,"error","块助手")}},{id:"toggle-fold-block",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题与列表块可用，严禁向引述/段落写入脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","list"],excludedBlockKinds:["quote","paragraph","code","table","math"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&(e?.blockKind==="heading"||e?.blockKind==="list"||e?.blockKind==="task"||e?.blockKind==="ordered-list"),execute:async e=>{try{let n=I(e);if(Z(e,n)){c("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let o=n?.getAttribute("data-fold")==="1"||n?.getAttribute("fold")==="1"?"0":"1";await U("/api/attr/setBlockAttrs",{id:e,attrs:{fold:o}}),c(o==="1"?"已收起当前分支":"已展开当前分支",1800,"info","块助手")}catch(n){c(`折叠切换失败: ${n?.message||"未知原因"}`,2e3,"error","块助手")}}},{id:"morph-block-type",group:"native",label:"转换块类型",subtitle:"一键在段落/标题 H1–H6/无序·有序·待办列表/引述/代码块/超级块间切换",glyph:"🔄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["paragraph","task","heading","list","quote","math","superblock"],excludedBlockKinds:["table","code"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&e?.blockKind!=="table"&&e?.blockKind!=="code",execute:async e=>{let n=I(e);if(Z(e,n)){c("当前文档处于只读状态，已拦截块类型转换",1800,"info","块助手");return}let t=typeof i<"u"?i.querySelector(`#lv-shared-block-capsule[data-block-id="${e}"] .lv-shared-ba-capsule__trigger`):null,o=t&&t.isConnected!==!1?t:n;ln(e,o,async a=>{await Rt(e,a)})}},{id:"native-move-up",group:"organization",label:"上移一块（同级排序）",subtitle:"将当前块向上移动一行，重新编排顺序",glyph:"⬆️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let n=I(e);if(Z(e,n)){c("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let t=n?.previousElementSibling,o=t?.getAttribute("data-node-id");if(n&&t&&o){let a=t.previousElementSibling?.getAttribute("data-node-id")||"",l=n.parentElement?.closest("[data-node-id]"),s=n.closest(".protyle")?.querySelector(".protyle-title"),u=n.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",f=l?.getAttribute("data-node-id")||s?.getAttribute("data-node-id")||u,p=await U("/api/block/moveBlock",{id:e,previousID:a,parentID:f});if(p?.code!==0){c(`上移失败: ${p?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}c("已上移当前块",1500,"info","块助手")}else c("已处于同级最上方",1500,"info","块助手")}catch(n){c(`上移失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-move-down",group:"organization",label:"下移一块（同级排序）",subtitle:"将当前块向下移动一行，重新编排顺序",glyph:"⬇️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let n=I(e);if(Z(e,n)){c("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let t=n?.nextElementSibling,o=t?.getAttribute("data-node-id");if(n&&t&&o){let a=n.parentElement?.closest("[data-node-id]"),l=n.closest(".protyle")?.querySelector(".protyle-title"),s=n.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",u=a?.getAttribute("data-node-id")||l?.getAttribute("data-node-id")||s,f=await U("/api/block/moveBlock",{id:e,previousID:o,parentID:u});if(f?.code!==0){c(`下移失败: ${f?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}c("已下移当前块",1500,"info","块助手")}else c("已处于同级最下方",1500,"info","块助手")}catch(n){c(`下移失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-clone-block",group:"organization",label:"原地克隆副本",subtitle:"紧随当前块下方通过 dom 路径复制插入相同副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{if(Z(e)){c("当前文档处于只读状态，已拦截克隆写入",1800,"info","块助手");return}let n="";try{let a=(await U("/api/block/getBlockDOM",{id:e}))?.data?.dom;typeof a=="string"&&a.trim()&&(n=nr(a))}catch{}if(n&&(await U("/api/block/insertBlock",{dataType:"dom",data:n,previousID:e})).code===0){c("已原地克隆副本 (dom)",1800,"info","块助手");return}let t="";try{let a=(await U("/api/block/getBlockKramdown",{id:e}))?.data?.kramdown;typeof a=="string"&&a.trim()&&(t=dn(a,!0))}catch{}if(!t){let o=I(e);t=ee(o)}if(t){let o=await U("/api/block/insertBlock",{dataType:"markdown",data:t,previousID:e});if(o?.code!==0){c(`克隆失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}c("已原地克隆副本",1800,"info","块助手")}else c("未能提取块内容进行克隆",2e3,"error","块助手")}catch(n){c(`克隆失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"copy-block-ref",group:"clipboard",label:"复制块引用",subtitle:"生成 ((id '锚文本')) 语法，多选时输出多行引用",glyph:"🔗",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["heading","paragraph","table"],execute:async(e,n,t)=>{let o=t&&t.length>1?t:[e],a=[];for(let s of o){let u=I(s),f=(ee(u).split(`
`)[0]||"").trim().slice(0,24).replace(/'/g,"’").replace(/\)\)/g,") )");a.push(f?`((${s} '${f}'))`:`((${s}))`)}await Ce(a.join(`
`))?c(o.length>1?`已批量复制 ${o.length} 个块引用`:"已复制块引用",2e3,"info","块助手"):c("复制失败",2e3,"error","块助手")}},{id:"copy-plain-text",group:"clipboard",label:"复制纯文本",subtitle:"剥离 Markdown 语法标记，提取干净文本至剪贴板",glyph:"📋",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["code","paragraph"],execute:async(e,n,t)=>{let o=t&&t.length>1?t:[e],a=[];for(let s of o){let u=I(s),f=ee(u);f&&a.push(f)}if(a.length===0){c("当前块无纯文本内容可复制（图片块请使用块引用或遮挡制卡）",2200,"info","块助手");return}await Ce(a.join(`

`))?c(o.length>1?`已批量复制 ${a.length} 个块的纯文本`:"已复制纯文本",2e3,"info","块助手"):c("复制失败",2e3,"error","块助手")}},{id:"copy-block-id",group:"clipboard",label:"复制纯块 ID",subtitle:"提取思源标准 22 位唯一块标识符至剪贴板",glyph:"🆔",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,execute:async(e,n,t)=>{let o=t&&t.length>1?t:[e];await Ce(o.join(`
`))?c(o.length>1?`已复制 ${o.length} 个块 ID`:`已复制块 ID: ${e}`,1800,"info","块助手"):c("复制失败",2e3,"error","块助手")}},{id:"copy-block-content",group:"clipboard",label:"复制 Markdown",subtitle:"获取干净 Markdown（剥离尾行 IAL）写入剪贴板，只读文档安全可用",glyph:"📄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!0,installed:!0,isAvailable:e=>!e?.isDocument,execute:async(e,n)=>{try{let t=await Kt(e,n);if(!t){c("当前块无内容可复制",1800,"info","块助手");return}await Ce(t)?c("已复制 Markdown",1800,"info","块助手"):c("复制失败",2e3,"error","块助手")}catch(t){c(`复制 Markdown 失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"cut-block",group:"organization",label:"剪切块",subtitle:"先安全复制干净 Markdown 至剪贴板，确认成功后才移除当前块",glyph:"✂️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,n)=>{try{let t=I(e);if(Z(e,t)){c("当前文档处于只读状态，已拦截剪切操作",1800,"info","块助手");return}let o=await Kt(e,n,!0);if(!o){c("未能提取块内容，已保留原块",2e3,"info","块助手");return}if(!await Ce(o)){c("剪切失败：剪贴板写入未成功，已保留原块",2200,"error","块助手");return}Ae(),pe(!1),ct(".lv-bam");let l=await U("/api/block/deleteBlock",{id:e});if(l?.code!==0){c(`剪切失败: ${l?.msg||"内核拒绝删除"}`,2e3,"error","块助手");return}c("已剪切当前块",1800,"info","块助手")}catch(t){c(`剪切失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"duplicate-block",group:"organization",label:"制作副本",subtitle:"剥离旧块 ID 属性并在下方插入干净 Markdown 副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,n)=>{try{let t=I(e);if(Z(e,t)){c("当前文档处于只读状态，已拦截制作副本",1800,"info","块助手");return}let o=await Kt(e,n,!0,!0);if(!o){c("未能提取块内容进行复制",2e3,"error","块助手");return}let a=await U("/api/block/insertBlock",{dataType:"markdown",data:o,previousID:e});if(a?.code!==0){c(`制作副本失败: ${a?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}c("已制作块副本",1800,"info","块助手")}catch(t){c(`制作副本失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-above",group:"native",label:"上方插入块",subtitle:"在当前块正上方插入一个空白段落块",glyph:"⤴️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let n=I(e);if(Z(e,n)){c("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let t=await U("/api/block/insertBlock",{dataType:"markdown",data:"",nextID:e});if(t?.code!==0){c(`上方插入失败: ${t?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}c("已在上方插入新块",1600,"info","块助手")}catch(n){c(`上方插入失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-below",group:"native",label:"下方插入块",subtitle:"在当前块正下方插入一个空白段落块",glyph:"⤵️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let n=I(e);if(Z(e,n)){c("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let t=await U("/api/block/insertBlock",{dataType:"markdown",data:"",previousID:e});if(t?.code!==0){c(`下方插入失败: ${t?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}c("已在下方插入新块",1600,"info","块助手")}catch(n){c(`下方插入失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"toggle-block-fold",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题、列表与超级块可用，排除引述/段落避免写脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,preferredBlockKinds:["heading","list","task","ordered-list","superblock"],excludedBlockKinds:["quote","paragraph","code","table","math"],getDynamicLabel:e=>e?.isFolded?"展开子分支":"折叠子分支",isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&["heading","list","task","ordered-list","superblock"].includes(e?.blockKind||"paragraph"),execute:async e=>{try{let n=I(e);if(Z(e,n)){c("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let t=n?.getAttribute("fold")==="1"||n?.getAttribute("data-fold")==="1";try{let o=await U("/api/attr/getBlockAttrs",{id:e});o?.data&&typeof o.data.fold=="string"&&(t=o.data.fold==="1")}catch{}if(t){let o=await U("/api/block/unfoldBlock",{id:e});if(o?.code!==0){c(`展开失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}c("已展开当前块",1600,"info","块助手")}else{let o=await U("/api/block/foldBlock",{id:e});if(o?.code!==0){c(`折叠失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}c("已折叠当前块",1600,"info","块助手")}}catch(n){c(`折叠切换失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"delete-block",group:"native",label:"删除块",subtitle:"安全隐藏悬浮胶囊并调用内核接口删除当前块（只读文档拦截）",glyph:"🗑️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let n=I(e);if(Z(e,n)){c("当前文档处于只读状态，已拦截删除块",1800,"info","块助手");return}Ae(),pe(!1),ct(".lv-bam");let t=await U("/api/block/deleteBlock",{id:e});if(t?.code!==0){c(`删除块失败: ${t?.msg||"内核拒绝删除"}`,2e3,"error","块助手");return}c("已删除当前块",1600,"info","块助手")}catch(n){c(`删除块失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"edit-card-qa",group:"study",label:"闪卡制卡 / 属性问答",subtitle:"过 card-entry-gate 校验；属性问答专归闪卡 Alt+Q",glyph:"✏️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",featured:!0,badgeText:"闪卡 · Alt+Q",singleOnly:!0,preferredBlockKinds:["paragraph","quote"],execute:async e=>{let n=d,t=n.xiaolvCards||n.lvCards||n.siyuanCards;if(t&&typeof t.validateCardEntry=="function"){let a=await t.validateCardEntry({blockId:e,type:"edit-card-qa"});if(a&&a.ok===!1){c(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(t&&typeof t.openCardQuestionDialog=="function"){t.openCardQuestionDialog(e);return}oe().openMenu(e,I(e)||i.body)}},{id:"make-cloze",group:"study",label:"挖空制卡",subtitle:"仅存在选区文本时显出，过 card-entry-gate",glyph:"🎯",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",singleOnly:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isDocument&&!!e?.hasSelection&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table",execute:async e=>{let n=d,t=n.xiaolvCards||n.lvCards||n.siyuanCards;if(t&&typeof t.validateCardEntry=="function"){let a=await t.validateCardEntry({blockId:e,type:"make-cloze"});if(a&&a.ok===!1){c(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(t&&typeof t.makeClozeCard=="function"){t.makeClozeCard(e);return}oe().openMenu(e,I(e)||i.body)}},{id:"make-occlusion",group:"study",label:"制作遮挡卡",subtitle:"仅含图片块显出，过 card-entry-gate",glyph:"🖼️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",singleOnly:!0,isAvailable:e=>!!e?.hasImage,execute:async e=>{let n=d,t=n.xiaolvCards||n.lvCards||n.siyuanCards;if(t&&typeof t.validateCardEntry=="function"){let a=await t.validateCardEntry({blockId:e,type:"make-occlusion"});if(a&&a.ok===!1){c(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(t&&typeof t.openOcclusionFlow=="function"){t.openOcclusionFlow(e);return}oe().openMenu(e,I(e)||i.body)}},{id:"add-to-deck",group:"study",label:"加入卡组",subtitle:"收录入指定卡组并开启间隔重复复习",glyph:"📚",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!!(e?.isCard||e?.hasCloze||e?.hasQaPattern),execute:async(e,n,t)=>{let o=d,a=o.xiaolvCards||o.lvCards||o.siyuanCards,l=t&&t.length>1?t:[e];if(a&&typeof a.validateCardEntry=="function"){let u=await a.validateCardEntry({blockId:e,type:"add-to-deck"});if(u&&u.ok===!1){c(u.reason||"已由 card-entry-gate 拦截废卡入组",2200,"info","块助手");return}}if(a&&typeof a.openDeckPicker=="function"){a.openDeckPicker(l);return}oe().openMenu(e,I(e)||i.body)}},{id:"remove-from-deck",group:"study",label:"移出卡组",subtitle:"将当前闪卡从复习卡组中移除（保留正文块）",glyph:"📤",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&!!e?.isCard,execute:async(e,n,t)=>{let o=d,a=o.xiaolvCards||o.lvCards||o.siyuanCards,l=t&&t.length>1?t:[e];if(a&&typeof a.removeCardsFromDeck=="function"){await a.removeCardsFromDeck(l);try{w.lvBlockAssistant?.refreshCapsule?.(e)}catch{}c(l.length>1?`已将 ${l.length} 张卡片移出卡组`:"已将当前闪卡移出卡组",2e3,"info","块助手");return}oe().openMenu(e,I(e)||i.body)}},{id:"to-exam-question",group:"study",label:"转为小驴试题",subtitle:"提取至小驴考试制卡与出题工坊",glyph:"📝",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",supportsBatch:!0,preferredBlockKinds:["table","paragraph","code"],execute:async(e,n,t)=>{let o=d,a=o.siyuanExam||o.xiaolvExam||o.lvExam,l=t&&t.length>1?t:[e];if(a&&typeof a.extractToQuiz=="function"){let u=0;for(let f of l){let p=I(f),A=ee(p);if(!A)continue;await a.extractToQuiz({text:A,sourceBlockId:f,type:"cloze"})!==!1&&u++}if(u>0){c(l.length>1?`已批量将 ${u} 个块提取至小驴考试制题`:"已提取至小驴考试制题工坊",2200,"info","块助手");return}}oe().openMenu(e,I(e)||i.body)}},{id:"exam-ai-generate",group:"study",label:"AI 智能拟题",subtitle:"苏格拉底导学 AI 深度提炼知识点生成测试",glyph:"🧠",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",singleOnly:!0,execute:async e=>{let n=d,t=n.siyuanExam||n.xiaolvExam||n.lvExam;if(t&&typeof t.extractToQuiz=="function"){let a=I(e),l=ee(a);if(l&&await t.extractToQuiz({text:l,sourceBlockId:e,type:"qa"})!==!1){c("已交给小驴考试 AI 智能拟题",2200,"info","块助手");return}}oe().openMenu(e,I(e)||i.body)}},{id:"to-glean-library",group:"reading",label:"加入拾遗读库",subtitle:"作为精选文献素材存入小驴拾遗剪藏知识库",glyph:"📖",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,preferredBlockKinds:["quote","paragraph"],execute:async e=>{let n=d,t=n.siyuanGlean||n.xiaolvGlean||n.lvGlean,o=I(e),a=ee(o);if(t&&typeof t.ingestClip=="function"&&a)try{let s=(a.split(`
`)[0]||"").trim().slice(0,40)||"精选笔记剪藏",u=await t.ingestClip({blockId:e,title:s,summary:a.slice(0,160)});if(u&&u.ok!==!1){c("已成功加入小驴拾遗读库",2200,"info","块助手");return}}catch{}oe().openMenu(e,o||i.body)}},{id:"ghostreader-explain",group:"reading",label:"AI 伴读解读",subtitle:"消费 Wave 1B lv-ai-hub.runBlockSkill 深度拆解当前段落",glyph:"✨",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,readOnlySafe:!0,execute:async(e,n)=>{let t=d,o=I(e),a=!o&&typeof i<"u"&&typeof i.querySelectorAll=="function"&&Array.from(i.querySelectorAll(`[data-node-id="${e}"]`)).find(B=>!Ie(B)&&!Ne(B))||null,l=n?.cleanText&&n.cleanText.trim()||ee(o||a),s=!1,u=null,f=()=>{if(u){try{u.destroy()}catch{}u=null}},p=B=>{if(typeof i>"u"||!i.body)return null;f();try{Ke?.pop?.("lv-block-ai-result-card")}catch{}lt("lv-block-ai-result-card");let T=typeof d<"u"&&(d.innerWidth||1200)<=640,v=i.createElement("div");v.id="lv-block-ai-result-card",v.className="lv-block-ai-result-card",v.setAttribute("role","dialog"),v.style.cssText=`position:fixed;${T?"left:12px;right:12px;width:auto;bottom:max(76px,calc(16px + env(safe-area-inset-bottom,0px)));":"right:24px;bottom:72px;width:min(92vw,420px);"}z-index:99998;max-height:70vh;display:flex;flex-direction:column;background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#0f172a);border:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.16));border-radius:14px;box-shadow:0 20px 50px rgba(15,23,42,0.28);overflow:hidden;font-family:var(--b3-font-family,sans-serif);`,v.innerHTML=`
	                          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-bottom:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));background:color-mix(in srgb,var(--b3-theme-primary,#2563eb) 8%,var(--b3-theme-surface));">
	                            <div style="display:flex;align-items:center;gap:6px;min-width:0;">
	                              <span style="font-size:14px;">✨</span>
	                              <strong style="font-size:13.5px;white-space:nowrap;">${V(B.title)}</strong>
	                              <span class="lv-bai-status" style="font-size:10.5px;padding:1px 7px;border-radius:999px;background:${B.isFallbackOrEmpty?"rgba(245,158,11,0.14)":"rgba(16,185,129,0.14)"};color:${B.isFallbackOrEmpty?"var(--lv-ba-warn-text,#b45309)":"var(--lv-ba-ok-text,#047857)"};font-weight:600;white-space:nowrap;">${V(B.statusText)}</span>
	                            </div>
	                            <button type="button" class="lv-bai-close-btn" aria-label="关闭" style="border:none;background:transparent;cursor:pointer;font-size:15px;color:var(--b3-theme-on-surface-light,#64748b);width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;">✕</button>
	                          </div>
	                          <div class="lv-bai-body" style="padding:12px 14px;overflow-y:auto;font-size:12.5px;line-height:1.65;white-space:pre-wrap;word-break:break-word;">${V(B.bodyText)}</div>
	                          <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:10px 14px;border-top:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));">
	                            ${B.onCancel?'<button type="button" class="lv-bai-cancel-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⏹ 取消生成</button>':""}
	                            ${B.isFallbackOrEmpty?'<button type="button" class="lv-bai-settings-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⚙ 配置 AI 模型</button>':""}
	                            ${B.bodyText&&!B.onCancel?'<button type="button" class="lv-bai-copy-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">📋 复制内容</button>':""}
	                            <button type="button" class="lv-bai-done-btn b3-button" style="padding:4px 12px;font-size:11.5px;border-radius:7px;cursor:pointer;background:var(--b3-theme-primary,#2563eb);color:#fff;border:none;">关闭</button>
	                          </div>
	                        `;let C=null,N=()=>{s=!0;try{C?.()}catch{}C=null;try{Ke?.pop?.("lv-block-ai-result-card")}catch{}f();try{B.onCancel?.()}catch{}try{v.remove()}catch{}};return typeof Ke?.push=="function"&&(C=Ke.push({id:"lv-block-ai-result-card",type:"dialog",layer:"modal",dismiss:()=>(N(),!0)})),v.querySelector(".lv-bai-close-btn")?.addEventListener("click",N),v.querySelector(".lv-bai-done-btn")?.addEventListener("click",N),v.querySelector(".lv-bai-cancel-btn")?.addEventListener("click",()=>{try{B.onCancel?.()}catch{}}),v.querySelector(".lv-bai-copy-btn")?.addEventListener("click",()=>{Ce(B.bodyText).then(S=>{S&&c("已复制 AI 伴读内容",1600,"info","块助手")})}),v.querySelector(".lv-bai-settings-btn")?.addEventListener("click",()=>{N(),Ln("ai")}),i.body.appendChild(v),{card:v,bodyEl:v.querySelector(".lv-bai-body"),statusEl:v.querySelector(".lv-bai-status")}};if(!l){p({title:"AI 伴读解读",statusText:"无正文内容",bodyText:"当前选中的块暂未提取到可解读的正文文本（如纯图片或空块），请在包含文字的段落或标题块中使用「AI 伴读解读」。",isFallbackOrEmpty:!0});return}let A=t.__LV_AI_HUB__||(typeof globalThis<"u"?globalThis.__LV_AI_HUB__:null)||$n();if(!A||typeof A.runBlockSkill!="function"){p({title:"AI 伴读解读",statusText:"未配置中枢",bodyText:"尚未检测到可用的在线 AI 模型配置。请前往「小驴罗盘 → ⚙ 设置 → 🤖 AI 调度中枢」配置思源智能体、自填密钥或本地 Ollama。",isFallbackOrEmpty:!0});return}let E=typeof AbortController<"u"?new AbortController:null,P=!1,H="",x=()=>{P=!0,f();try{E?.abort(new DOMException("User cancelled","AbortError"))}catch{E?.abort()}s||p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0})},L=p({title:"AI 伴读解读",statusText:"伴读分析中",bodyText:"",isFallbackOrEmpty:!1,onCancel:x});L?.bodyEl&&(u=Tn(L.bodyEl,{scenario:"socratic",compact:!0,title:"✨ 正在通过全生态 AI 调度中枢拆解当前段落",cancelLabel:!1,signal:E?E.signal:void 0,onCancel:x}));try{let B=await A.runBlockSkill({blockId:e,blockType:o?.getAttribute("data-type")||"NodeParagraph",skillId:"ghostreader-explain",focusBlockContent:l,sourcePlugin:"siyuan-glean",signal:E?E.signal:void 0,onChunk:C=>{!C||s||P||E?.signal?.aborted||(f(),H+=C,L?.statusEl&&(L.statusEl.textContent="流式生成中"),L?.bodyEl&&(L.bodyEl.textContent=H))}});if(f(),s||P||E?.signal?.aborted||B?.outcome?.cancelReason||B?.meta?.errorReason==="aborted"){!s&&!P&&p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}let v=((Array.isArray(B?.blocks)?B.blocks.find(C=>C&&typeof C.text=="string"&&C.text.trim()):null)?.text||H||B?.headline||"").trim();if(B?.state==="done"&&v){let C=B?.meta?.model||B?.meta?.provider||"AI 已完成";p({title:"AI 伴读解读",statusText:String(C),bodyText:v,isFallbackOrEmpty:!1})}else{let C=`当前未配置可用在线 AI 模型（或处于离线状态），以下为未落盘的本地启发式参考提要：

`+(v||"暂未生成解读内容，请在「AI 调度中枢」完成模型配置后重试。");p({title:"AI 伴读解读",statusText:"未配置/离线",bodyText:C,isFallbackOrEmpty:!0})}}catch(B){if(f(),s)return;if(P||E?.signal?.aborted){p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}p({title:"AI 伴读解读",statusText:"调用失败",bodyText:`AI 伴读未能完成（${qt(B,"请检查模型配置或网络连接")}）。可点击下方「⚙ 配置 AI 模型」检查渠道设置。`,isFallbackOrEmpty:!0})}}},{id:"capture-quote-common",group:"reading",label:"存为金句资产",subtitle:"调用 common.captureQuote 沉淀为常用模块台账",glyph:"💡",sourceType:"ecosystem",sourcePlugin:"小驴常用",sourcePluginId:"xiaolv-common",requiresPlugin:"xiaolv-common",preferredBlockKinds:["quote","paragraph"],execute:async e=>{let n=d,t=n.xiaolvCommon||n.lvCommon,o=I(e),a=ee(o);if(t&&typeof t.captureQuote=="function"&&a)try{await t.captureQuote({quote:a,sourceBlockId:e}),c("已通过 captureQuote 将金句存入小驴常用语资产库",2200,"info","块助手");return}catch{}oe().openMenu(e,o||i.body)}},{id:"contacts-interaction",group:"reading",label:"记一笔人脉互动",subtitle:"搜索联系人并经用户显式确认后记入互动记录",glyph:"👤",sourceType:"ecosystem",sourcePlugin:"小驴人脉",sourcePluginId:"siyuan-contacts",requiresPlugin:"siyuan-contacts",execute:async e=>{let n=d,t=n.siyuanContacts||n.xiaolvContacts||n.lvContacts,o=I(e),a=ee(o);if(t&&typeof t.searchPeople=="function"&&a)try{let s=a.slice(0,24).replace(/[\r\n\t]/g," ").trim(),u=await t.searchPeople(s);if(u&&u.length>0&&typeof t.recordInteraction=="function"){let f=u[0];if(!await Qt("确认记入人脉互动",`是否为「${f.name}」记入一条关联互动记录？（严禁未经确认静默写入）`)){c("已取消写入人脉互动",1600,"info","块助手");return}let A=H=>String(H).padStart(2,"0"),E=new ke,P=`${E.getFullYear()}-${A(E.getMonth()+1)}-${A(E.getDate())}`;await t.recordInteraction([f.docId],{ref:`((${e}))`,note:a.slice(0,120),date:P}),c(`小驴人脉：已为「${f.name}」记入一笔互动记录`,2400,"info","块助手");return}}catch{}oe().openMenu(e,o||i.body)}},{id:"bind-checkin-item",group:"time",label:"设为打卡项",subtitle:"双向绑定笔记锚点，纳入每日打卡习惯追踪",glyph:"⏱️",sourceType:"ecosystem",sourcePlugin:"小驴打卡",sourcePluginId:"siyuan-checkin",requiresPlugin:"siyuan-checkin",supportsBatch:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let n=d,t=n.siyuanCheckin||n.xiaolvCheckin||n.lvCheckin,o=I(e),a=ee(o);if(t&&typeof t.createItemFromBlock=="function"&&a)try{let s=(a.split(`
`)[0]||"").trim().slice(0,40)||"笔记打卡",u=!!(o?.closest('[data-type="NodeListItem"][data-subtype="t"]')||o?.classList.contains("protyle-action--task"));await t.createItemFromBlock({blockId:e,name:s,icon:"⏱️",priority:u?"pinned":"normal"}),c(`已成功绑定打卡项「${s}」`,2200,"info","块助手");return}catch{}oe().openMenu(e,o||i.body)}},{id:"add-memo",group:"time",label:"记为日常备忘",subtitle:"沉淀为小驴管家日程（单写，首行 <= 60 字）",glyph:"⏰",sourceType:"ecosystem",sourcePlugin:"小驴管家",sourcePluginId:"siyuan-home",requiresPlugin:"siyuan-home",singleOnly:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let n=d,t=n.siyuanHome||n.xiaolvHome||n.lvHome,o=I(e),a=ee(o);if(t&&typeof t.addMemo=="function"&&a)try{let s=(a.split(`
`)[0]||"").trim().slice(0,60),u=A=>String(A).padStart(2,"0"),f=new ke,p=`${f.getFullYear()}-${u(f.getMonth()+1)}-${u(f.getDate())}`;await t.addMemo(s,p),c("已记入小驴管家今日备忘",2200,"info","块助手");return}catch{}oe().openMenu(e,o||i.body)}},{id:"copy-code-for-snippet",group:"native",label:"复制代码供雷切",subtitle:"仅对代码块显隐，本地复制代码片段（不触碰 /api/snippet/*）",glyph:"⚡",sourceType:"ecosystem",sourcePlugin:"小驴雷切",sourcePluginId:"siyuan-speed-switch",requiresPlugin:"siyuan-speed-switch",preferredBlockKinds:["code"],isAvailable:e=>e?.blockKind==="code",execute:async e=>{let n=I(e),t=ee(n);if(!t){c("当前代码块内容为空",1800,"info","块助手");return}await Ce(t)&&c("已本地复制代码块正文，可在雷切中按需粘贴",2400,"info","块助手")}},{id:"community-mindmap",group:"community",label:"切换思维导图模式",subtitle:"为当前列表/大纲块注入导图属性，以脑图模式展开",glyph:"🧠",sourceType:"community",sourcePlugin:"思维导图",sourcePluginId:"sy-mindmap",requiresPlugin:"mindmap",singleOnly:!0,preferredBlockKinds:["list","heading"],isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="list"||e?.blockKind==="heading"),execute:async e=>{try{if(Z(e)){c("当前文档处于只读状态，已拦截导图切换",1800,"info","块助手");return}let o=(await U("/api/attr/getBlockAttrs",{id:e}))?.data?.["custom-sy-list-mindmap"]==="true"?"false":"true";await U("/api/attr/setBlockAttrs",{id:e,attrs:{"custom-sy-list-mindmap":o}}),c(o==="true"?"已开启当前块思维导图视图":"已恢复常规大纲排版",1800,"info","块助手")}catch(n){c(`导图切换失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-pangu-spacing",group:"organization",label:"中英文加空格（盘古排版）",subtitle:"规范段落排版，中西文混排自动补齐空格",glyph:"␣",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,n,t)=>{if(Z(e)){c("当前文档处于只读状态，已拦截排版改写",1800,"info","块助手");return}let o=t&&t.length>1?t:[e],a=0;try{for(let l of o){let s=I(l),u=s?.getAttribute("data-type");if(u==="NodeCodeBlock"||u==="NodeMathBlock"||u==="NodeHTMLBlock"||u==="NodeTable")continue;let f=await st(l,s);if(!f)continue;let p=$t(f,A=>A.replace(/([\u4e00-\u9fa5])([a-zA-Z0-9])/g,"$1 $2").replace(/([a-zA-Z0-9])([\u4e00-\u9fa5])/g,"$1 $2"));p!==f&&(await U("/api/block/updateBlock",{id:l,dataType:"markdown",data:p}),a++)}o.length>1?c(`批量排版完成：已优化 ${a}/${o.length} 个块的中英文空格`,2200,"info","块助手"):a>0?c("排版优化：已补充中英文空格",1800,"info","块助手"):c("当前文本排版已非常规范，无需加空格",1500,"info","块助手")}catch(l){c(`排版失败: ${l?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-convert-punctuation",group:"organization",label:"标点符号全半角纠错",subtitle:"将中文语境中的半角逗号句号自动修正为全角",glyph:"，",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,n,t)=>{if(Z(e)){c("当前文档处于只读状态，已拦截标点改写",1800,"info","块助手");return}let o=t&&t.length>1?t:[e],a=0;try{for(let l of o){let s=I(l),u=s?.getAttribute("data-type");if(u==="NodeCodeBlock"||u==="NodeMathBlock"||u==="NodeHTMLBlock"||u==="NodeTable")continue;let f=await st(l,s);if(!f)continue;let p=$t(f,A=>A.replace(/([\u4e00-\u9fa5]),/g,"$1，").replace(/([\u4e00-\u9fa5])\./g,"$1。").replace(/([\u4e00-\u9fa5]);/g,"$1；").replace(/([\u4e00-\u9fa5]):/g,"$1："));p!==f&&(await U("/api/block/updateBlock",{id:l,dataType:"markdown",data:p}),a++)}o.length>1?c(`批量纠错完成：已规范化 ${a}/${o.length} 个块的标点符号`,2200,"info","块助手"):a>0?c("已完成标点符号全角规范化",1800,"info","块助手"):c("当前段落标点符号已符合中文规范",1500,"info","块助手")}catch(l){c(`标点纠错失败: ${l?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-database-attr",group:"organization",label:"编辑结构化属性",subtitle:"查看并快速调整当前块的原生自定义属性与标签",glyph:"🏷️",sourceType:"community",sourcePlugin:"属性增强",sourcePluginId:"siyuan-database",requiresPlugin:"database",isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="av"||!!(e?.isAv||e?.hasAv)),execute:async e=>{try{let n=I(e),t=await U("/api/attr/getBlockAttrs",{id:e}),o=Object.keys(t?.data||{}),a=n?.querySelector?.(".protyle-attr");a&&a.click(),c(`当前块包含 ${o.length} 项属性（已聚焦属性栏）`,2200,"info","块助手")}catch{c("查询属性失败",2e3,"error","块助手")}}},{id:"plugin-wordcount",group:"organization",label:"统计当前块与子块字数",subtitle:"计算当前块及所属下级的所有中英文字数与字符数",glyph:"🔢",sourceType:"community",sourcePlugin:"字数统计",sourcePluginId:"siyuan-wordcount",requiresPlugin:"wordcount",supportsBatch:!0,execute:(e,n,t)=>{let o=t&&t.length>1?t:[e],a=0,l=0;for(let s of o){let u=I(s),f=ee(u);a+=f.replace(/\s+/g,"").length,l+=(f.match(/[\u4e00-\u9fa5]|[a-zA-Z0-9]+/g)||[]).length}o.length>1?c(`多选字数统计（${o.length} 块）：共 ${a} 字符 · 约 ${l} 词`,2800,"info","块助手"):c(`字数统计：共 ${a} 字符 · 约 ${l} 词`,2400,"info","块助手")}},{id:"plugin-table-format",group:"organization",label:"格式化表格排版",subtitle:"自动规范 Markdown 表格各列对齐与管道符间距",glyph:"▦",sourceType:"community",sourcePlugin:"表格排版",sourcePluginId:"siyuan-plugin-markdown-table",requiresPlugin:"table",preferredBlockKinds:["table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind==="table",execute:async e=>{try{let n=I(e);if(Z(e,n)){c("当前文档处于只读状态，已拦截表格修改",1800,"info","块助手");return}let t=n?.querySelector("table");if(!t){c("当前块不是表格",1800,"info","块助手");return}let o=Array.from(t.rows);if(o.length===0)return;let a=[];o.forEach(u=>{Array.from(u.cells).forEach((f,p)=>{a[p]=Math.max(a[p]||0,(f.textContent||"").trim().length)})});let l=[];o.forEach(u=>{Array.from(u.cells).forEach((f,p)=>{let A=Math.max(64,(a[p]||4)*14);l.length<=p&&l.push(A)})});let s=await U("/api/attr/setBlockAttrs",{id:e,attrs:{"custom-table-col-widths":l.join(",")}});if(s?.code!==0){c(`表格优化失败: ${s?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}c("已规范化表格列宽并持久化排版",1800,"info","块助手")}catch{c("表格优化处理失败",2e3,"error","块助手")}}},{id:"plugin-toc-locate",group:"native",label:"在大纲树中高亮定位",subtitle:"在大纲面板中迅速平滑滚动并高亮当前标题项",glyph:"📑",sourceType:"community",sourcePlugin:"浮动大纲",sourcePluginId:"siyuan-plugin-toc",requiresPlugin:"toc",preferredBlockKinds:["heading"],isAvailable:e=>e?.blockKind==="heading",execute:async e=>{let n=typeof e=="string"?e.trim():String(e??"").trim(),t=l=>typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(l):String(l).replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n\f\0]/g,""),a=(l=>{if(!l||typeof i>"u"||typeof i.querySelectorAll!="function")return null;let s=t(l),u=[`.sy__outline [data-node-id="${s}"]`,`.sy__outline [data-id="${s}"]`,`.protyle-outline [data-node-id="${s}"]`,`.protyle-outline [data-id="${s}"]`,`.b3-list--outline [data-node-id="${s}"]`,`.b3-list--outline [data-id="${s}"]`,`[data-node-id="${s}"].protyle-outline__item`].join(", "),f=[];try{f=Array.from(i.querySelectorAll(u))}catch{return null}return f.find(p=>{if(!p)return!1;let A=p.getAttribute?.("data-node-id"),E=p.getAttribute?.("data-id");if(A!==l&&E!==l||p.closest?.('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"], [contenteditable=""]')||Ne(p))return!1;let P=p.closest?.(".sy__outline, .protyle-outline, .b3-list--outline")||null,H=!!p.classList?.contains?.("protyle-outline__item");if(!P&&!H||P&&P.closest?.("[data-node-id]"))return!1;let x=p.parentElement?.closest?.("[data-node-id]")||null;if(x){if(!P)return!1;let L=H||!!p.classList?.contains?.("b3-list-item"),B=!!(x.classList?.contains?.("protyle-outline__item")||x.classList?.contains?.("b3-list-item"));if(!L||!B||!ze(P,x))return!1}return!0})||null})(n);a?(typeof a.scrollIntoView=="function"&&a.scrollIntoView({behavior:"smooth",block:"center"}),a.classList.add("b3-list-item--focus"),Pe(()=>a.classList.remove("b3-list-item--focus"),1500),c("已在大纲树中高亮定位",1600,"info","块助手")):c(`已锁定大纲节点 ((${e}))`,1800,"info","块助手")}},{id:"plugin-mermaid-zoom",group:"organization",label:"查看与导出图表",subtitle:"以高清矢量模式浏览并导出当前 Mermaid / 图表代码块",glyph:"📊",sourceType:"community",sourcePlugin:"图表增强",sourcePluginId:"siyuan-mermaid",requiresPlugin:"mermaid",isAvailable:e=>{if(e?.blockKind==="math")return!1;if(e?.hasMermaid)return!0;let n=e?.blockId||e?.id;if(n&&typeof i<"u"){let t=I(String(n));if(t){let o=t.getAttribute("data-type");if(o==="NodeMathBlock")return!1;let a=(t.getAttribute("data-subtype")||"").toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)$/i.test(a))return!0;if(o==="NodeCodeBlock"){let l=(t.querySelector(".protyle-action__language")?.textContent||t.textContent||"").trim().toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)\b/.test(l))return!0}if(t.querySelector('[data-subtype="mermaid"], [data-subtype="echarts"], [data-subtype="graphviz"], [data-subtype="plantuml"], .language-mermaid, .language-echarts, .language-graphviz, .language-plantuml'))return!0}}return!!(e?.hasSvg&&e?.blockKind==="code")},execute:async e=>{let t=I(e)?.querySelector("svg");if(t){let o=new XMLSerializer().serializeToString(t),a=new Blob([o],{type:"image/svg+xml;charset=utf-8"}),l=URL.createObjectURL(a);d.open(l,"_blank"),Pe(()=>URL.revokeObjectURL(l),1e4),c("已在新窗口放大查看 Mermaid 矢量图",2e3,"info","块助手")}else c("当前块未渲染出图表",1800,"info","块助手")}}].forEach(e=>{w.customRegisteredActionIds?.has?.(e.id)||be.set(e.id,e)})};un();let Ft=r=>{if(r.actionType==="script")throw new Error("Wave 1C 已清退自定义 JS 脚本动作，仅支持声明式前后缀与属性写");let e={id:r.id,group:r.group||"community",label:r.label,subtitle:r.subtitle||"用户自定义块动作",glyph:r.glyph||"⚡",sourceType:"custom",sourcePlugin:"自定义动作",installed:!0,isAvailable:n=>!n?.isReadOnly,execute:async n=>{try{if(Z(n)){c("当前文档处于只读状态，已拦截自定义写入",1800,"info","块助手");return}if(r.actionType==="prefix-suffix"){let t=I(n),o=await st(n,t),a=o.match(/^(\#{1,6}\s+|\>\s+|[-*+]\s*\[[ xX]\]\s+|[-*+]\s+)/),l=a?a[1]:"",s=l?o.slice(l.length):o,u=`${l}${r.prefix||""}${s}${r.suffix||""}`;await U("/api/block/updateBlock",{id:n,dataType:"markdown",data:u}),c("已执行自定义前后缀排版",1800,"info","块助手")}else if(r.actionType==="attr"&&r.attrKey){let t=r.attrKey.trim(),o=/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(t)?t:`custom-${t.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`;await U("/api/attr/setBlockAttrs",{id:n,attrs:{[o]:r.attrValue||"1"}}),c(`已写入自定义块属性 ${o}`,1800,"info","块助手")}}catch(t){c(`执行自定义动作失败: ${t?.message||"未知"}`,2200,"error","块助手")}}};return be.set(e.id,e),e};rt().forEach(e=>Ft(e));let pn=5e3,Ct=0,Vt="",fn="",mn=0,rr=new Set(["plugin-pangu-spacing","plugin-convert-punctuation","plugin-wordcount","plugin-table-format","plugin-toc-locate","plugin-mermaid-zoom","plugin-database-attr"]),or=()=>{let r=typeof d<"u"?d:null,e=r?.siyuan?.ws?.app?.plugins,n=new Set;if(Array.isArray(e))for(let l of e){if(l?.isUnloaded||l?.unloaded||l?.disposing)continue;let s=String(l?.name||l?.id||"").trim();s&&n.add(s)}for(let l of wt){let s=String(l||"").trim();s&&n.add(s)}if(r){try{let l=An();for(let s of l.keys()){let u=String(s||"").trim().toLowerCase();u&&u!=="siyuan-exoskeleton"&&u!=="exoskeleton"&&u!=="siyuan-quickgate"&&u!=="quickgate"&&n.add(String(s).trim())}}catch{}(r.xiaolvCards||r.lvCards||r.siyuanCards)&&n.add("siyuan-lv-cards"),(r.siyuanExam||r.xiaolvExam||r.lvExam)&&n.add("siyuan-exam"),(r.siyuanGlean||r.xiaolvGlean||r.lvGlean)&&n.add("siyuan-glean"),(r.xiaolvCommon||r.lvCommon)&&n.add("xiaolv-common"),(r.siyuanContacts||r.xiaolvContacts||r.lvContacts)&&n.add("siyuan-contacts"),(r.siyuanCheckin||r.xiaolvCheckin||r.lvCheckin)&&n.add("siyuan-checkin"),(r.siyuanHome||r.xiaolvHome||r.lvHome)&&n.add("siyuan-home"),(r.siyuanSpeedSwitch||r.xiaolvSpeedSwitch||r.lvSpeedSwitch)&&n.add("siyuan-speed-switch")}let t=Array.isArray(e)||n.size>0,o=Array.isArray(e)?e.map(l=>String(l?.name||l?.id||"")).join("|"):"",a=Array.from(n).sort().join(",");return{w:r,plugins:e,installedPluginIds:n,hasKnownPluginEnv:t,appFingerprint:o,ownersFingerprint:a}},yt=(r=!1)=>{try{let{plugins:e,installedPluginIds:n,hasKnownPluginEnv:t,appFingerprint:o,ownersFingerprint:a}=or(),l=ke.now();if(!r&&Ct>0&&l-Ct<pn&&o===Vt&&a===fn)return Array.from(be.values());for(let s of be.values())if(s.sourceType==="native"||s.sourceType==="custom"||rr.has(s.id))s.installed=!0;else if(s.sourceType==="ecosystem"){let u=s.requiresPlugin||s.sourcePluginId;s.installed=t&&u?n.has(u):!0}else if(s.sourceType==="community"){let u=s.requiresPlugin||s.sourcePluginId||"";if(u&&Array.isArray(e)){let f=new RegExp(u.replace(/siyuan-plugin-|sy-/g,""),"i");s.installed=Array.from(n).some(p=>f.test(p))}else s.installed=!0}if(Array.isArray(e))for(let s of e){let u=String(s.name||s.id||""),f=String(s.displayName||s.name||u);if(!/^(siyuan-(lv-cards|exam|glean|checkin|home|contacts|speed-switch)|xiaolv-common)$/.test(u)&&Array.isArray(s.commands))for(let p of s.commands){if(!p||!p.langKey)continue;let A=String(p.langKey).toLowerCase(),E=String(p.langText||"").toLowerCase();if(/setting|config|reload|about|version|theme|window|dock|toggle|help|update|market|sidebar|workspace|tab|layout|fullscreen|export-all|sync|backup/i.test(A)||/设置|配置|关于|主题|重载|窗口|侧栏|全屏|帮助|更新|集市|备份|同步/i.test(E)||!(/块|段落|选择|选区|文字|列表|表格|代码|公式|引用|行|block|select|format|trans|pangu|table|code|math|attr|cloze|card|quiz|qa/i.test(`${A} ${E}`)||/doAction|do-action/i.test(A)))continue;let H=`plugin-cmd:${u}:${p.langKey}`,x=async L=>{try{typeof p.callback=="function"?p.callback(L):c(`已触发插件【${f}】命令: ${p.langText||p.langKey}`,2e3,"info","块助手")}catch(B){c(`执行插件命令失败: ${B?.message||"未知"}`,2e3,"error","块助手")}};if(be.has(H)){let L=be.get(H);L&&(L.installed=!0,L.label=p.langText||p.langKey,L.execute=x)}else{let L={id:H,group:"community",label:p.langText||p.langKey,subtitle:`[${f}] 快捷命令`,glyph:"🔌",sourcePlugin:f,sourcePluginId:u,sourceType:"plugin-discovery",installed:!0,enabledByDefault:!1,isPinnedByDefault:!1,execute:x};be.set(H,L)}}}Ct=l,Vt=o,fn=a,mn++}catch{}return Array.from(be.values())};yt();let ar=r=>{if(typeof i>"u")return;Tt(),lt("lv-block-action-store-mask"),yt(!0);let e=Ue(),n=new Set(e.enabledActionIds),t=[...e.pinnedActionIds],o=Oe(e.doubleClickActionId),a="ready",l="all",s="",u="",f=Array.from(be.values()),p=typeof d<"u"&&d.innerWidth<=640,A=[{id:"ready",label:"全部已就绪",glyph:"🌟",desc:"所有可立即调用的块级能力"},{id:"pinned",label:"优先常驻",glyph:"⭐",desc:"装配进块菜单顶栏的 1~5 项极速直达动作"},{id:"layout",label:"结构与排版",glyph:"🏛️",desc:"聚焦专注、折叠展开、类型转换、同级排序、克隆与排版",matchGroups:["native","organization"]},{id:"reference",label:"引用与复用",glyph:"🔗",desc:"块引用、嵌入块、纯文本与块 ID 快速复用",matchGroups:["clipboard"]},{id:"study",label:"记忆与备考",glyph:"🧠",desc:"小驴闪卡与考试专属能力：问答卡、填空制卡与题库",matchGroups:["study","flashcard"]},{id:"reading",label:"读库与剪藏",glyph:"📖",desc:"小驴拾遗专属能力：加入读库、伴读解读与文献引用",matchGroups:["reading","knowledge"]},{id:"lifestyle",label:"打卡与日常",glyph:"⏱️",desc:"小驴打卡与管家专属能力：习惯绑定、便签待办与日记",matchGroups:["time"]},{id:"community",label:"扩展与工具",glyph:"🔌",desc:"思维导图、Mermaid、看板与用户自定义动作",matchGroups:["community","plugin","custom"]},{id:"uninstalled",label:"集市推荐",glyph:"🛒",desc:"思源官方集市第三方优质插件推荐扩展"}],E=(b,y)=>{if(y==="ready")return b.installed!==!1;if(y==="uninstalled")return b.installed===!1;if(y==="pinned")return t.includes(b.id);let g=A.find(h=>h.id===y);return!g?.matchGroups||b.sourceType==="custom"&&y==="community"?!0:g.matchGroups.includes(b.group||"")},P=b=>{if(b.sourceType==="custom")return{color:"#ec4899",bg:"rgba(236, 72, 153, 0.12)",border:"rgba(236, 72, 153, 0.3)"};switch(b.group){case"native":case"organization":return{color:"#3b82f6",bg:"rgba(59, 130, 246, 0.12)",border:"rgba(59, 130, 246, 0.25)"};case"clipboard":return{color:"#06b6d4",bg:"rgba(6, 182, 212, 0.12)",border:"rgba(6, 182, 212, 0.25)"};case"study":case"flashcard":return{color:"#8b5cf6",bg:"rgba(139, 92, 246, 0.12)",border:"rgba(139, 92, 246, 0.25)"};case"reading":case"knowledge":return{color:"#10b981",bg:"rgba(16, 185, 129, 0.12)",border:"rgba(16, 185, 129, 0.25)"};case"time":return{color:"#f97316",bg:"rgba(249, 115, 22, 0.12)",border:"rgba(249, 115, 22, 0.25)"};default:return{color:"#6366f1",bg:"rgba(99, 102, 241, 0.12)",border:"rgba(99, 102, 241, 0.25)"}}},H=i.createElement("div");H.id="lv-block-action-store-mask",H.style.cssText=`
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
        `;let x=i.createElement("div");x.className="lv-action-store-modal",x.style.cssText=`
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
        `;let L=i.createElement("div");L.className="lv-store-header",L.style.cssText=`
            padding: 16px 24px 14px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
            background: linear-gradient(135deg, color-mix(in srgb, var(--b3-theme-primary, #6366f1) 9%, var(--b3-theme-surface)) 0%, var(--b3-theme-surface) 100%);
        `;let B=ge();L.innerHTML=`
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
        `;let T=L.querySelector(".lv-store-master-checkbox"),v=L.querySelector(".lv-store-master-state"),C=b=>{T&&(T.checked=b),v&&(v.textContent=b?"(已启用)":"(已停用)")};T?.addEventListener("change",()=>{let b=!!T.checked;Bn(b,{keepStoreDialog:!0}),C(b),c(b?"已启用全生态块助手":"已停用全生态块助手（Alt+B 与右缘胶囊已关闭）",2e3,"info","块助手")});let N=b=>{if(!H.isConnected){typeof d<"u"&&d.removeEventListener("lv-block-assistant-toggle",N);return}let y=b?.detail?.enabled;C(typeof y=="boolean"?y:ge())};typeof d<"u"&&d.addEventListener("lv-block-assistant-toggle",N);let S=i.createElement("div");S.className="lv-store-dblclick-bar",S.style.cssText=`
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
                <input type="checkbox" class="lv-store-altb-only-checkbox" ${w.getLvEcosystemToggles?.()?.blockAssistantAltBOnly?"checked":""} />
                <span>仅快捷键 Alt+B 唤醒</span>
            </label>
            <select class="lv-store-dblclick-select" style="padding:5px 10px;border-radius:7px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.34));background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#1e293b);font-size:12px;cursor:pointer;min-width:210px;max-width:280px;"></select>
        `;let z=S.querySelector(".lv-store-altb-only-checkbox");z?.addEventListener("change",()=>{let b=!!z.checked;w.setLvEcosystemToggles?.({blockAssistantAltBOnly:b}),c(b?"已开启：仅快捷键 Alt+B 唤醒（隐藏悬浮入口）":"已恢复静止点选悬浮入口",1800,"info","块助手")});let W=S.querySelector(".lv-store-dblclick-select"),Le=()=>{if(!W)return;let b=f.filter(g=>g.installed!==!1&&n.has(g.id)&&!g.destructive&&g.id!=="delete-block");if(o!==we&&!b.some(g=>g.id===o)){let g=b.find(h=>h.id===$e)||b[0];o=g?g.id:we}let y=[`<option value="${we}" ${o===we?"selected":""}>🚫 关闭双击（仅单击展开菜单）</option>`,...b.map(g=>`<option value="${V(g.id)}" ${g.id===o?"selected":""}>${V(g.glyph||"⚡")} ${V(g.label)}</option>`)];W.innerHTML=y.join(""),W.value=o};W?.addEventListener("change",()=>{o=Oe(W.value);let b=Ue();kt({...b,doubleClickActionId:o}),c(o===we?"已关闭块助手双击触发":"已更新块助手双击触发动作",1800,"info","块助手")});let te=i.createElement("div");te.className="lv-store-pinned-dock",te.style.cssText=`
            padding: 12px 24px 14px;
            background: color-mix(in srgb, #f59e0b 5%, var(--b3-theme-surface));
            border-bottom: 1px solid color-mix(in srgb, #f59e0b 22%, transparent);
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;let ie=()=>{te.innerHTML=`
                <div style="font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px;">
                    <span style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap; min-width: 0;">
                        <span style="color: #f59e0b; font-size: 14px;">⭐</span>
                        <span>块助手优先常驻功能 (${t.length}/5 槽位)</span>
                        <span style="font-size: 11px; font-weight: normal; opacity: 0.72;">· 在块菜单顶端优先展示，支持点击 ← → 调序</span>
                    </span>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        ${t.length>0?'<button type="button" class="lv-dock-clear-all" style="border:none;background:transparent;cursor:pointer;font-size:11.5px;color:var(--b3-theme-on-surface-light,#64748b);padding:2px 8px;border-radius:4px;transition:all .12s;" title="清空全部常驻槽位">清空全部</button>':""}
                    </div>
                </div>
                <div class="lv-store-dock-slots" style="display: grid; grid-template-columns: repeat(${p?2:5}, minmax(0, 1fr)); gap: 8px;"></div>
            `;let b=te.querySelector(".lv-store-dock-slots");if(b){for(let y=0;y<5;y++){let g=t[y],h=g?be.get(g):null,$=i.createElement("div");$.className="lv-dock-bento-slot",h?($.style.cssText=`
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
                                <button type="button" class="lv-dock-move-right" data-id="${h.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;opacity:${y===t.length-1?"0.25":"0.85"};border-radius:3px;" ${y===t.length-1?"disabled":""} title="后移一位">→</button>
                                <button type="button" class="lv-dock-remove" data-id="${h.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;color:#ef4444;opacity:0.85;border-radius:3px;" title="从常驻槽移除">✕</button>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 6px; margin-top: 5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                            <span style="font-size: 14px; flex-shrink: 0;">${V(h.glyph||"⚡")}</span>
                            <span style="font-weight: 600; font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${V(h.label)}">${V(h.label)}</span>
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
                    `),b.appendChild($)}te.querySelectorAll(".lv-dock-move-left").forEach(y=>{y.addEventListener("click",()=>{let g=y.getAttribute("data-id");if(!g)return;let h=t.indexOf(g);if(h>0&&t[h]!==void 0&&t[h-1]!==void 0){let $=t[h];t[h]=t[h-1],t[h-1]=$,ie(),j(),q()}})}),te.querySelectorAll(".lv-dock-move-right").forEach(y=>{y.addEventListener("click",()=>{let g=y.getAttribute("data-id");if(!g)return;let h=t.indexOf(g);if(h<t.length-1&&h!==-1&&t[h]!==void 0&&t[h+1]!==void 0){let $=t[h];t[h]=t[h+1],t[h+1]=$,ie(),j(),q()}})}),te.querySelectorAll(".lv-dock-remove").forEach(y=>{y.addEventListener("click",()=>{let g=y.getAttribute("data-id");if(!g)return;let h=t.indexOf(g);h!==-1&&(t.splice(h,1),ie(),j(),q())})}),te.querySelector(".lv-dock-clear-all")?.addEventListener("click",async()=>{t=[],ie(),j(),q()})}},_=i.createElement("div");_.className="lv-store-filter-bar",_.style.cssText=`
            padding: 12px 24px 10px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            flex-direction: column;
            gap: 10px;
            background: var(--b3-theme-surface);
        `;let R=i.createElement("div");R.className="lv-store-search-row",R.style.cssText="display: flex; align-items: center; flex-wrap: wrap; gap: 10px;",R.innerHTML=`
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
        `;let M=i.createElement("div");M.style.cssText=`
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
        `;let k=i.createElement("div");k.className="lv-store-custom-drawer",k.style.cssText=`
            display: none;
            padding: 12px 16px;
            background: color-mix(in srgb, var(--b3-theme-surface) 92%, var(--b3-theme-primary) 8%);
            border: 1px solid color-mix(in srgb, var(--b3-theme-primary, #6366f1) 28%, transparent);
            border-radius: 10px;
            flex-direction: column;
            gap: 9px;
            font-size: 12px;
        `,k.innerHTML=`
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
        `;let G=i.createElement("div");G.style.cssText=`
            position: relative;
            width: 100%;
            overflow: hidden;
            mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
            -webkit-mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
        `;let ye=i.createElement("div");ye.className="lv-store-tabs",ye.style.cssText=`
            display: flex;
            align-items: center;
            gap: 6px;
            overflow-x: auto;
            padding: 2px 2px 4px;
            scrollbar-width: none;
        `,G.appendChild(ye);let fe=i.createElement("div");fe.className="lv-store-content",fe.style.cssText=`
            flex: ${p?"1 0 auto":"1"};
            min-height: ${p?"240px":"0"};
            overflow-y: ${p?"visible":"auto"};
            padding: 16px 24px;
            display: grid;
            grid-template-columns: ${p?"1fr":"repeat(auto-fill, minmax(270px, 1fr))"};
            gap: 12px;
            align-content: start;
        `;let X=i.createElement("div");X.className="lv-store-footer",X.style.cssText=`
            padding: 12px 24px;
            border-top: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
            background: color-mix(in srgb, var(--b3-theme-surface) 95%, var(--b3-theme-primary) 5%);
        `,X.innerHTML=`
            <div style="display: flex; align-items: center; gap: 8px;">
                <button class="lv-store-scan-btn" style="padding: 6px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); cursor: pointer; font-size: 12px; color: var(--b3-theme-on-surface); transition: all 0.15s ease;">🔍 重新扫描插件</button>
                <button class="lv-store-reset-btn" style="padding: 6px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); cursor: pointer; font-size: 12px; color: var(--b3-theme-on-surface); transition: all 0.15s ease;">♻️ 恢复推荐预设</button>
            </div>
            <div class="lv-store-summary-text" style="font-size: 12px; color: var(--b3-theme-on-surface-light, #64748b);">
                已启用 ${n.size} 项 · 常驻 ${t.length}/5 项
            </div>
            <button class="lv-store-save-btn" style="padding: 7px 20px; border-radius: 8px; border: none; background: var(--b3-theme-primary, #6366f1); color: var(--b3-theme-on-primary, #ffffff); cursor: pointer; font-weight: 600; font-size: 13px; box-shadow: 0 2px 8px rgba(99, 102, 241, 0.35); transition: all 0.15s ease;">完成并生效</button>
        `;let q=()=>{if(fe.innerHTML="",a==="uninstalled"){let g=i.createElement("div");g.style.cssText=`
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
                `,g.innerHTML="<span>💡</span><span>以下为思源官方集市第三方优质插件专属能力（当前尚未安装）。在思源集市安装对应插件后，动作将自动点亮并移入上方【已就绪】供您随时调用。</span>",fe.appendChild(g)}let b=s.trim().toLowerCase(),y=f.filter(g=>{let h=g.installed!==!1;if(a==="uninstalled"){if(h)return!1}else if(!h)return!1;if(!E(g,a))return!1;let $=n.has(g.id),se=t.includes(g.id);return!(l==="enabled"&&!$||l==="disabled"&&$||l==="pinned"&&!se||b&&!`${g.label} ${g.subtitle||""} ${g.sourcePlugin||""} ${g.id} ${(g.tags||[]).join(" ")}`.toLowerCase().includes(b))});if(y.length===0){let g=i.createElement("div");g.style.cssText="grid-column: 1 / -1; padding: 48px 16px; text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 13px; display: flex; flex-direction: column; align-items: center; gap: 10px;";let h=a==="uninstalled"?"太棒了！已安装全部推荐插件能力":b?`未找到与「${V(s)}」匹配的块动作`:a==="pinned"?"暂无优先常驻动作 · 点击卡片上的【⭐ 设为优先】放入顶端槽位":l!=="all"?"当前筛选状态下暂无符合条件的动作":"当前分类暂无可启用的动作";if(g.innerHTML=`<div>${h}</div>`,b){let $=i.createElement("button");$.type="button",$.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",$.textContent="清空搜索词",$.addEventListener("click",()=>{s="",ce.value="",m.style.display="none",q()}),g.appendChild($)}else if(a==="pinned"){let $=i.createElement("button");$.type="button",$.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",$.textContent="前往【全部已就绪】挑选",$.addEventListener("click",()=>{a="ready",me(),q()}),g.appendChild($)}fe.appendChild(g);return}y.forEach(g=>{let h=n.has(g.id),$=t.includes(g.id),se=g.installed!==!1,he=$?t.indexOf(g.id)+1:0,ne=P(g),le=i.createElement("div");le.className="lv-action-store-card",le.style.cssText=`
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
                `;let Lt=V(g.sourcePlugin||"小驴生态"),Ut=V(g.id),jt=V(g.label),dr=V(g.subtitle||"精选块级动作"),ur=V(g.glyph||"⚡"),Dt=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 10%, transparent); color: var(--b3-theme-primary, #6366f1); font-weight: 500;">${Lt}</span>`;g.sourceType==="native"?Dt='<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(14, 165, 233, 0.12); color: var(--lv-ba-info-text, #0284c7); font-weight: 500;">思源原生</span>':(g.sourceType==="community"||g.sourceType==="plugin-discovery")&&(Dt=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(245, 158, 11, 0.14); color: var(--lv-ba-warn-text, #b45309); font-weight: 500;">${V(g.sourcePlugin||"第三方插件")}</span>`);let pr=se?'<span style="font-size: 10.5px; color: var(--lv-ba-ok-text, #10b981); display: flex; align-items: center; gap: 3px; font-weight: 500;">● 已就绪</span>':'<span style="font-size: 10.5px; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.14); padding: 1px 6px; border-radius: 4px; display: flex; align-items: center; gap: 3px; font-weight: 500;">○ 待安装插件</span>',fr=$?`<span style="font-size: 10px; font-weight: 700; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.22); border-radius: 4px; padding: 1px 6px;">#${he} 优先常驻</span>`:"",mr=$?"#f59e0b":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.28))",gr=$?"rgba(245, 158, 11, 0.16)":"transparent",br=$?"var(--lv-ba-warn-text, #d97706)":"var(--b3-theme-on-surface-light, #64748b)",yr=$?"已设为优先常驻项，点击取消常驻":t.length>=5?"常驻槽位已满 (5/5)，点击将自动替换第 5 槽位":"设为优先常驻项（排在顶端快捷栏，最多 5 项）",hr=se?`<label class="lv-store-enable-label" style="display: flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer; user-select: none; font-weight: 500;">
                            <input type="checkbox" class="lv-store-enable-chk" data-action-id="${Ut}" ${h?"checked":""} style="cursor: pointer; width: 15px; height: 15px;" />
                            <span>${h?"已启用":"已停用"}</span>
                        </label>
                        <button type="button" class="lv-store-pin-btn" data-action-id="${Ut}" style="
                            border: 1px solid ${mr};
                            background: ${gr};
                            color: ${br};
                            padding: 3px 9px;
                            border-radius: 7px;
                            cursor: pointer;
                            font-size: 11.5px;
                            display: flex;
                            align-items: center;
                            gap: 4px;
                            font-weight: ${$?"600":"500"};
                            transition: all 0.15s ease;
                        " title="${V(yr)}">
                            <span>⭐</span>
                            <span>${$?"已优先":"设为优先"}</span>
                        </button>`:`<div style="display: flex; align-items: center; justify-content: space-between; width: 100%; gap: 6px;">
                            <span style="font-size: 11px; color: var(--lv-ba-warn-text, #b45309); display: inline-flex; align-items: center; gap: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                <span>📦</span>
                                <span>需安装【${V(g.sourcePlugin||"对应插件")}】</span>
                            </span>
                            <button type="button" class="lv-store-goto-market-btn" data-plugin-name="${V(g.sourcePlugin||"")}" data-plugin-id="${V(g.sourcePluginId||"")}" style="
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
                        </div>`,vr=g.sourceType==="custom"?`<button type="button" class="lv-store-custom-del-btn" data-action-id="${Ut}" data-action-label="${jt}" style="border: none; background: transparent; cursor: pointer; color: #ef4444; font-size: 13px; padding: 2px 5px; opacity: 0.65; border-radius: 4px; transition: all 0.15s ease;" title="彻底删除此自定义动作">🗑️</button>`:"";le.innerHTML=`
                    <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;">
                        <div style="display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1;">
                            <div style="width: 38px; height: 38px; border-radius: 10px; background: ${ne.bg}; color: ${ne.color}; border: 1px solid ${ne.border}; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; box-shadow: 0 1px 3px rgba(0,0,0,0.04);">
                                ${ur}
                            </div>
                            <div style="min-width: 0; flex: 1;">
                                <div style="font-size: 13.5px; font-weight: 600; line-height: 1.35; color: var(--b3-theme-on-surface); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${jt}">${jt}</div>
                                <div style="display: flex; align-items: center; gap: 6px; margin-top: 4px; flex-wrap: wrap;">
                                    ${Dt}
                                    ${pr}
                                    ${fr}
                                </div>
                            </div>
                        </div>
                        ${vr}
                    </div>
                    <div style="font-size: 11.5px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.45; min-height: 32px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;" title="${V(g.subtitle||"")}">
                        ${dr}
                    </div>
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 9px; border-top: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));">
                        ${hr}
                    </div>
                `,le.addEventListener("click",xe=>{let ue=xe.target;if(!(ue?.closest("button")||ue?.closest("input")||ue?.closest(".lv-store-enable-label"))&&se){if(h){n.delete(g.id);let Xe=t.indexOf(g.id);Xe!==-1&&t.splice(Xe,1)}else n.add(g.id);j(),q()}});let hn=le.querySelector(".lv-store-enable-chk");hn?.addEventListener("change",()=>{if(hn.checked)n.add(g.id);else{n.delete(g.id);let xe=t.indexOf(g.id);xe!==-1&&t.splice(xe,1)}j(),q()}),le.querySelector(".lv-store-pin-btn")?.addEventListener("click",xe=>{xe.stopPropagation();let ue=t.indexOf(g.id);ue!==-1?t.splice(ue,1):t.length>=5?(t[4]=g.id,n.add(g.id),c(`常驻槽位已满，已将【${g.label}】替换至第 5 项`,1800,"info","块助手")):(t.push(g.id),n.add(g.id)),j(),q()});let vn=le.querySelector(".lv-store-goto-market-btn");vn?.addEventListener("click",async xe=>{xe.preventDefault(),xe.stopPropagation();let ue=vn.getAttribute("data-plugin-name")||"第三方插件";await Ce(ue)?c(`已复制【${ue}】至剪贴板，请在「设置 → 集市 → 插件」中粘贴搜索安装`,3e3,"info","块助手"):c(`请在集市中搜索安装【${ue}】`,2500,"info","块助手")});let Wt=le.querySelector(".lv-store-custom-del-btn");Wt?.addEventListener("click",async xe=>{xe.preventDefault(),xe.stopPropagation();let ue=Wt.getAttribute("data-action-id"),Xe=Wt.getAttribute("data-action-label")||"自定义动作";if(ue&&await Qt("删除自定义动作",`确定要彻底删除自定义动作【${Xe}】吗？`)){let xr=rt().filter(kr=>kr.id!==ue);Mt(xr),be.delete(ue),n.delete(ue);let xn=t.indexOf(ue);xn!==-1&&t.splice(xn,1),j(),q(),c(`已彻底删除自定义动作【${Xe}】`,2e3,"info","块助手")}}),fe.appendChild(le)})},j=()=>{let b=X.querySelector(".lv-store-summary-text");if(b){let y=t.length>=5?'<span style="font-size: 10px; padding: 1px 6px; border-radius: 4px; background: rgba(245, 158, 11, 0.15); color: #d97706; font-weight: 600; margin-left: 4px;">满额 5/5</span>':"";b.innerHTML=`已启用 ${n.size} 项 · 常驻优先 ${t.length}/5 槽${y}`}ie(),Le(),me()},me=()=>{ye.innerHTML="",A.forEach(b=>{let y=0;b.id==="ready"?y=f.filter($=>$.installed!==!1).length:b.id==="uninstalled"?y=f.filter($=>$.installed===!1).length:b.id==="pinned"?y=t.filter($=>f.find(se=>se.id===$)?.installed!==!1).length:y=f.filter($=>$.installed!==!1&&E($,b.id)).length;let g=i.createElement("button");g.type="button";let h=a===b.id;g.style.cssText=`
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
                `,g.innerHTML=`<span>${V(b.glyph)}</span><span>${V(b.label)}</span><span style="font-size: 10.5px; opacity: 0.72; padding: 1px 5px; border-radius: 999px; background: rgba(0,0,0,0.06);">${y}</span>`,g.addEventListener("click",()=>{a=b.id,me(),q()}),ye.appendChild(g)})};x.appendChild(L),x.appendChild(S),x.appendChild(te),_.appendChild(R),_.appendChild(M),_.appendChild(k),_.appendChild(G),x.appendChild(_),x.appendChild(fe),x.appendChild(X),H.appendChild(x);let Y=()=>{if(typeof d<"u"&&d.visualViewport){let b=d.visualViewport.height;x.style.maxHeight=`${Math.min(b-20,860)}px`}};typeof d<"u"&&d.visualViewport&&d.visualViewport.addEventListener("resize",Y);let Ye=null,Te=()=>{try{Ye?.()}catch{}Ye=null,typeof d<"u"&&(d.visualViewport&&d.visualViewport.removeEventListener("resize",Y),d.removeEventListener("lv-block-assistant-toggle",N)),typeof i<"u"&&i.removeEventListener("keydown",qe,!0);try{H.remove()}catch{}};Ye=Ke.push({id:"lv-block-action-store-mask",type:"dialog",dismiss:()=>s?(s="",ce.value="",m.style.display="none",q(),"keep"):(Te(),!0)});let qe=b=>{if(b.altKey&&(b.key==="ArrowLeft"||b.key==="ArrowRight")){b.preventDefault(),b.stopPropagation();let y=A.map(h=>h.id),g=y.indexOf(a);if(g!==-1){let h=b.key==="ArrowRight"?(g+1)%y.length:(g-1+y.length)%y.length;a=y[h]||"ready",me(),q()}}};typeof i<"u"&&i.addEventListener("keydown",qe,!0),L.querySelector(".lv-store-close-btn")?.addEventListener("click",Te);let Be=!1;H.addEventListener("pointerdown",b=>{Be=b.target!==H}),H.addEventListener("pointercancel",()=>{Be=!1}),H.addEventListener("pointerup",()=>{Pe(()=>{Be=!1},0)}),H.addEventListener("click",b=>{let y=Be;Be=!1,!y&&b.target===H&&Te()});let ce=R.querySelector(".lv-store-search-input"),m=R.querySelector(".lv-store-search-clear"),F=!1;ce.addEventListener("compositionstart",()=>{F=!0}),ce.addEventListener("compositionend",()=>{F=!1,s=ce.value,m.style.display=s?"inline-flex":"none",q()}),ce.addEventListener("input",()=>{F||(s=ce.value,m.style.display=s?"inline-flex":"none",q())}),m?.addEventListener("click",()=>{s="",ce.value="",m.style.display="none",ce.focus(),q()}),R.querySelectorAll(".lv-store-status-btn").forEach(b=>{b.addEventListener("click",()=>{let y=b.getAttribute("data-status");y&&(l=y,R.querySelectorAll(".lv-store-status-btn").forEach(g=>{let h=g.getAttribute("data-status")===y;g.style.border=h?"1px solid var(--b3-theme-primary, #6366f1)":"1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",g.style.background=h?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 12%, transparent)":"var(--b3-theme-surface)",g.style.color=h?"var(--b3-theme-primary, #6366f1)":"inherit",g.style.fontWeight=h?"600":"normal"}),q())})});let de={"all-star":{label:"黄金全能",enabled:[...tt],pinned:[...et]},exam:{label:"考研备考",enabled:["edit-card-qa","make-cloze","make-occlusion","add-to-deck","to-exam-question","exam-ai-generate","bind-checkin-item","copy-block-ref"],pinned:["edit-card-qa","make-cloze","to-exam-question"]},writing:{label:"写作研读",enabled:["focus-block","copy-embed-ref","toggle-block-fold","morph-block-type","copy-block-ref","copy-plain-text","to-glean-library","capture-quote-common","plugin-pangu-spacing","plugin-convert-punctuation"],pinned:["focus-block","capture-quote-common","copy-plain-text"]},org:{label:"结构排版",enabled:["copy-embed-ref","toggle-block-fold","native-move-up","native-move-down","duplicate-block","community-mindmap","plugin-table-format"],pinned:["copy-embed-ref","native-move-up","native-move-down"]},minimal:{label:"极简原生",enabled:["focus-block","copy-block-ref","copy-plain-text"],pinned:["focus-block","copy-plain-text"]}},O=b=>{M.querySelectorAll(".lv-store-preset-btn").forEach(y=>{let h=y.getAttribute("data-preset")===b;y.style.borderColor=h?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",y.style.background=h?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 14%, transparent)":"var(--b3-theme-surface)",y.style.color=h?"var(--b3-theme-primary, #6366f1)":"inherit",y.style.fontWeight=h?"600":"normal"})};M.querySelectorAll(".lv-store-preset-btn").forEach(b=>{b.addEventListener("click",()=>{let y=b.getAttribute("data-preset"),g=y?de[y]:null;g&&(n=new Set(g.enabled),t=[...g.pinned],u=y||"",O(u),j(),q(),c(`已应用【${g.label}】场景预设`,1800,"info","块助手"))})}),M.querySelector(".lv-store-select-all-btn")?.addEventListener("click",()=>{let b=f.filter(y=>y.installed!==!1&&E(y,a));b.forEach(y=>n.add(y.id)),j(),q(),c(`已启用当前分类下的【${b.length}】项动作`,1600,"info","块助手")}),M.querySelector(".lv-store-unselect-all-btn")?.addEventListener("click",()=>{let b=f.filter(y=>y.installed!==!1&&E(y,a));b.forEach(y=>{n.delete(y.id);let g=t.indexOf(y.id);g!==-1&&t.splice(g,1)}),j(),q(),c(`已停用当前分类下的【${b.length}】项动作`,1600,"info","块助手")}),M.querySelector(".lv-store-export-btn")?.addEventListener("click",async()=>{let b={version:1,enabledActionIds:Array.from(n),pinnedActionIds:t,customActions:rt(),exportedAt:new ke().toISOString()};await Ce(JSON.stringify(b,null,2))?c("已复制块助手装配配置至剪贴板",2e3,"info","块助手"):c("复制失败，请检查剪贴板权限",2e3,"error","块助手")}),M.querySelector(".lv-store-import-btn")?.addEventListener("click",async()=>{let b=await Cn("导入块助手装配配置","请粘贴导出的块助手装配配置 (JSON)：");if(b)try{let y=JSON.parse(b.trim());if(y&&typeof y=="object"&&(Array.isArray(y.enabledActionIds)||Array.isArray(y.pinnedActionIds))){let g=Array.isArray(y.enabledActionIds)?y.enabledActionIds:Array.from(n),h=Array.isArray(y.pinnedActionIds)?y.pinnedActionIds:t;if(n=new Set(g),t=[...h].slice(0,5),Array.isArray(y.customActions)&&y.customActions.length>0){let $=rt(),se=new Set($.map(ne=>ne.id)),he=0;for(let ne of y.customActions)if(!(!ne||!ne.id||!ne.label)){if(ne.actionType==="script"){he++;continue}(ne.actionType==="prefix-suffix"||ne.actionType==="attr")&&!se.has(ne.id)&&($.push(ne),Ft(ne))}Mt($),he>0&&c(`已自动过滤 ${he} 个高危 JS 脚本动作（Wave 1C 已清退）`,2400,"info","块助手")}j(),q(),c("已成功导入块助手装配配置",2e3,"info","块助手")}else c("配置格式不符合规范",2e3,"error","块助手")}catch{c("JSON 解析失败，请检查输入",2e3,"error","块助手")}});let J=M.querySelector(".lv-store-custom-toggle-btn"),K=k.querySelector(".lv-custom-type"),D=k.querySelector(".lv-custom-param-box");J?.addEventListener("click",()=>{let b=k.style.display==="none";k.style.display=b?"flex":"none"}),k.querySelector(".lv-custom-close-btn")?.addEventListener("click",()=>{k.style.display="none"}),K?.addEventListener("change",()=>{let b=K.value;b==="prefix-suffix"?D.innerHTML=`
                    <input type="text" class="lv-custom-prefix" placeholder="前缀 (如: * [ ] )" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-suffix" placeholder="后缀" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `:b==="attr"&&(D.innerHTML=`
                    <input type="text" class="lv-custom-attr-key" placeholder="属性名 (如: custom-tag)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-attr-val" placeholder="属性值 (如: 重要)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `)}),k.querySelector(".lv-custom-test-btn")?.addEventListener("click",async()=>{let b=K.value,y=k.querySelector(".lv-custom-prefix")?.value||"",g=k.querySelector(".lv-custom-suffix")?.value||"",h=k.querySelector(".lv-custom-attr-key")?.value||"",$=k.querySelector(".lv-custom-attr-val")?.value||"",se=Ve(),he=se?.querySelector(".protyle-wysiwyg [data-node-id]:focus-within")||se?.querySelector(".protyle-wysiwyg--select[data-node-id]")||se?.querySelector(".protyle-wysiwyg > [data-node-id]")||i.querySelector(".protyle-wysiwyg [data-node-id]:focus-within, .protyle-wysiwyg--select[data-node-id], .protyle-wysiwyg > [data-node-id]");if(!(he?.getAttribute("data-node-id")||"")){c("未在当前编辑器中找到活动块供试运行",2e3,"info","块助手");return}try{if(b==="prefix-suffix"){let le=ee(he);c(`[试运行模拟] 结果: "${y}${le.slice(0,24)}${g}" (预演成功)`,2600,"info","块助手")}else if(b==="attr"){if(!h){c("请输入要写入的属性名",2e3,"info","块助手");return}c(`[试运行模拟] 将在块上写入属性 ${h}="${$||"1"}"`,2600,"info","块助手")}}catch(le){c(`试运行报错: ${qt(le,"试运行未通过")}`,2600,"error","块助手")}}),k.querySelector(".lv-custom-save-btn")?.addEventListener("click",()=>{let b=k.querySelector(".lv-custom-name")?.value?.trim(),y=k.querySelector(".lv-custom-glyph")?.value?.trim()||"⚡",g=k.querySelector(".lv-custom-subtitle")?.value?.trim()||"自定义块动作",h=k.querySelector(".lv-custom-group")?.value||"organization",se=K.value==="attr"?"attr":"prefix-suffix";if(!b){c("请输入自定义动作名称",2e3,"info","块助手");return}let he=(k.querySelector(".lv-custom-attr-key")?.value||"").trim(),ne=he?/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(he)?he:`custom-${he.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`:"",le={id:`custom-act-${ke.now()}`,label:b,glyph:y,subtitle:g,group:h,actionType:se,prefix:k.querySelector(".lv-custom-prefix")?.value,suffix:k.querySelector(".lv-custom-suffix")?.value,attrKey:ne,attrValue:k.querySelector(".lv-custom-attr-val")?.value,createdAt:ke.now()},Lt=rt();Lt.push(le),Mt(Lt),Ft(le),n.add(le.id),k.style.display="none",j(),q(),c(`已成功创建自定义动作【${b}】并加入资产库`,2200,"info","块助手")}),X.querySelector(".lv-store-scan-btn")?.addEventListener("click",()=>{yt(!0),c(`已重新探测运行环境，当前可用动作总数: ${be.size}`,2e3,"info","块助手"),me(),q()}),X.querySelector(".lv-store-reset-btn")?.addEventListener("click",()=>{n=new Set(tt),t=[...et],o=$e,u="all-star",O("all-star");try{typeof re<"u"&&re.removeItem("lv_cards_block_action_usage")}catch{}j(),q(),c("已恢复推荐默认预设，并重置动作使用频次学习",2e3,"info","块助手")}),X.querySelector(".lv-store-save-btn")?.addEventListener("click",()=>{let b={version:1,enabledActionIds:Array.from(n),pinnedActionIds:t,doubleClickActionId:o};kt(b),r?.onConfigChange?.(b);try{typeof d<"u"&&d.dispatchEvent(new Jt("lv-block-action-config-changed",{detail:b}))}catch{}Te(),c(`块助手资产库配置已保存（已启用 ${n.size} 项，常驻 ${t.length} 项）`,2200,"info","块助手")}),i.body.appendChild(H),ie(),Le(),me(),q()},gn="lv_ba_action_usage_v1",ir=10,bn=()=>{try{let r=re?.getItem(gn),e=r?JSON.parse(r):null;return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}catch{return{}}},sr=r=>{try{let e=bn();e[r]=(Number(e[r])||0)+1,re?.setItem(gn,JSON.stringify(e))}catch{}},lr=(r,e)=>{if(!i||typeof i.querySelectorAll!="function")return[r];try{let t=e?.closest?.(".protyle")||Ve()||i,a=Array.from(t.querySelectorAll(".protyle-wysiwyg--select[data-node-id]")).map(l=>l.getAttribute("data-node-id")||"").filter(Boolean);if(a.length>1)return a.includes(r)?a:[r,...a]}catch{}return[r]},cr=(r,e,n)=>{if(!ge()||typeof i>"u"||!i.body||e&&Ne(e))return;let t=e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:I(r)||e;if(t&&Ne(t))return;Tt(),ct(".lv-bam, .lv-bam-mobile-mask");let o=oe(),a=it(r,t),l=a.blockId||r,s=lr(l,t),u=s.length>1,f=o.getPinnedActions(!1,a).filter(m=>m.installed!==!1),p=new Set(f.map(m=>m.id)),A=o.getEnabledActions(!1,a).filter(m=>m.installed!==!1&&!p.has(m.id)),E=[...f,...A],P=E.some(m=>m.id==="toggle-block-fold"),H=E.some(m=>m.id==="duplicate-block"),x=E.filter(m=>!(P&&m.id==="toggle-fold-block"||H&&m.id==="native-clone-block"||u&&m.singleOnly)),L=bn(),B=m=>[...m].sort((F,de)=>(Number(L[de.id])||0)-(Number(L[F.id])||0)),T=new Set(x.filter(m=>p.has(m.id)&&!m.destructive).map(m=>m.id)),v=x.filter(m=>T.has(m.id)),C=x.filter(m=>m.destructive===!0),N=x.filter(m=>!T.has(m.id)&&!m.destructive),S=B(N.filter(m=>m.sourceType==="native"||m.group==="native"||m.group==="organization"||m.group==="clipboard")),z=B(N.filter(m=>!(m.sourceType==="native"||m.group==="native"||m.group==="organization"||m.group==="clipboard"))),W=typeof d<"u"&&d.innerWidth||1200,Le=typeof d<"u"&&d.innerHeight||800,te=!1;try{te=typeof d<"u"&&typeof d.matchMedia=="function"?!!d.matchMedia("(pointer: coarse)")?.matches:!1}catch{}let ie=W<=640||te||Fe(),_=v.length+S.length+z.length+C.length,R=!ie&&_>ir,M=null,k=i.createElement("div");k.className=ie?"lv-bam lv-bam--mobile-sheet":R?"lv-bam lv-bam--dense":"lv-bam",k.setAttribute("role","menu"),k.setAttribute("data-block-id",r),k.setAttribute("data-readonly",a.isReadOnly?"true":"false"),k.setAttribute("data-density",R?"command":"focus"),u&&k.setAttribute("data-batch-count",String(s.length));let G=i.createElement("div");G.className="lv-bam__header";let ye=u?`批量操作 (${s.length} 块)`:a.isCard?"块助手 · 已制卡":"块助手";G.innerHTML=`<span>${V(ye)}</span>${a.isReadOnly?'<span class="lv-bam__readonly-tag">只读</span>':""}`,k.appendChild(G);let fe=null,X=null,q=()=>{if(X!==null&&typeof Ze=="function"){try{Ze(X)}catch{}X=null}try{fe?.()}catch{}fe=null;try{k.remove()}catch{}try{M?.remove()}catch{}typeof i<"u"&&(i.removeEventListener("keydown",Y,!0),i.removeEventListener("mousedown",Ye,!0),i.removeEventListener("scroll",Te,!0)),typeof d<"u"&&typeof d.removeEventListener=="function"&&(d.removeEventListener("scroll",Te,!0),d.removeEventListener("resize",Te))},j=()=>{if(ie){k.style.left="0px",k.style.right="0px",k.style.bottom="0px",k.style.top="auto";return}let m=typeof d<"u"&&d.innerWidth||1200,F=typeof d<"u"&&d.innerHeight||800,de=Math.max(240,Math.min(R?500:340,Number(k.offsetWidth)||(R?460:280))),O=Math.max(180,Math.min(Math.round(F*.68),Number(k.offsetHeight)||320)),J=80,K=80;try{let D=e&&typeof e.getBoundingClientRect=="function"?e:t;if(D&&typeof D.getBoundingClientRect=="function"){let b=D.getBoundingClientRect(),h=!!(D?.closest?.("#lv-shared-block-capsule")||D?.id==="lv-shared-block-capsule")||b.left+de>m-12?b.right-de:b.left;K=Math.max(12,Math.min(m-de-12,h)),b.bottom+6+O<=F-12?J=Math.max(12,b.bottom+6):b.top-O-6>=12?J=b.top-O-6:J=Math.max(12,Math.min(F-O-12,b.bottom+6))}}catch{}k.style.top=`${Math.round(J)}px`,k.style.left=`${Math.round(K)}px`},me=m=>{if(q(),a.isReadOnly&&!nn(m)){c("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手");return}sr(m.id),Promise.resolve(m.execute(l,a,u?s:void 0)).catch(()=>{})},Y=m=>{if(m.isComposing||m.keyCode===229)return;if(m.key==="Escape"){m.preventDefault(),q();return}if(!m.ctrlKey&&!m.altKey&&!m.metaKey&&/^[1-9]$/.test(m.key)){let O=Number(m.key)-1,J=Array.from(k.querySelectorAll(".lv-bam__quick-btn")),K=J.length>0?J:Array.from(k.querySelectorAll(".lv-bam-item"));if(K[O]){m.preventDefault(),m.stopPropagation(),K[O].click();return}}let F=m.key==="ArrowDown"||m.key==="ArrowUp",de=R&&(m.key==="ArrowRight"||m.key==="ArrowLeft");if(F||de){m.preventDefault();let O=Array.from(k.querySelectorAll(".lv-bam-item"));if(O.length===0)return;let J=i.activeElement,K=O.indexOf(J),D=0;m.key==="ArrowRight"?D=Math.min(O.length-1,K<0?0:K+1):m.key==="ArrowLeft"?D=Math.max(0,K<=0?0:K-1):m.key==="ArrowDown"?D=K<0?0:(K+1)%O.length:D=K<=0?O.length-1:(K-1+O.length)%O.length,O[D]?.focus?.({preventScroll:!0});return}if(m.key==="Enter"){let O=i.activeElement;O&&ze(k,O)&&O.classList?.contains?.("lv-bam-item")&&(m.preventDefault(),O.click())}},Ye=m=>{m.target&&!ze(k,m.target)&&(m.target?.closest?.('#lv-shared-block-capsule [data-role="capsule-trigger"]')&&n?.onClosedByTrigger?.(),q())},Te=m=>{if(m&&m.type==="scroll"&&m.target&&ze(k,m.target))return;if(m?.type==="resize"&&ie){j();return}let F=e&&typeof e.getBoundingClientRect=="function"?e:t;if(!(m?.type!=="resize"&&F&&F.isConnected!==!1&&typeof F.getBoundingClientRect=="function"&&typeof Re=="function")){q();return}X===null&&(X=Re(()=>{if(X=null,!!k.isConnected){try{let O=F.getBoundingClientRect(),J=typeof d<"u"&&d.innerHeight||800;if(!O||O.width<=0||O.height<=0||O.bottom<0||O.top>J){q();return}}catch{q();return}j()}}))};if(fe=Ke.push({id:"lv-builtin-bam-menu",type:"menu",dismiss:()=>(q(),!0)}),ie){M=i.createElement("div"),M.className="lv-bam-mobile-mask",M.setAttribute("aria-hidden","true");let m=F=>{F.preventDefault(),F.stopPropagation(),q()};M.addEventListener("mousedown",m),M.addEventListener("touchend",m),M.addEventListener("click",m)}let qe=(m,F,de,O=!1)=>{let J=i.createElement("div");J.className=O?"lv-bam-group-header lv-bam-group-header--danger":"lv-bam-group-header",J.setAttribute("data-group",F),J.textContent=R?`${m} (${de})`:m,k.appendChild(J)},Be=(m,F,de=!1)=>{let O=R&&!de,J=O?i.createElement("div"):k;O&&(J.className="lv-bam__grid");for(let K of m){let D=i.createElement("button");D.type="button",D.className=K.destructive?"lv-bam-item lv-bam-item--danger":"lv-bam-item",D.setAttribute("role","menuitem"),D.setAttribute("data-action-id",K.id),K.destructive&&D.setAttribute("data-danger","true"),F&&D.setAttribute("data-pinned","true");let b=typeof K.getDynamicLabel=="function"?K.getDynamicLabel(a):K.label;O&&K.subtitle&&(D.title=K.subtitle);let y=F?'<span class="lv-bam-badge lv-bam-badge--pinned">⭐ 优先</span>':K.badgeText?`<span class="lv-bam-badge" style="font-size:10px;color:var(--b3-theme-on-surface-light,#6c6c6c);flex-shrink:0;">${V(K.badgeText)}</span>`:"",g=!O&&K.subtitle?`<span class="lv-bam__item-sub">${V(K.subtitle)}</span>`:"";D.innerHTML=`<span>${V(K.glyph||"⚡")}</span><span class="lv-bam__item-main"><span class="lv-bam__item-title">${V(b)}</span>${g}</span>${y}`,D.addEventListener("click",h=>{h.stopPropagation(),me(K)}),J.appendChild(D)}O&&k.appendChild(J)};if(v.length>0){let m=i.createElement("div");m.className="lv-bam__quick-bar",v.slice(0,9).forEach((F,de)=>{let O=i.createElement("button");O.type="button",O.className="lv-bam__quick-btn",O.setAttribute("data-action-id",F.id);let J=typeof F.getDynamicLabel=="function"?F.getDynamicLabel(a):F.label;O.innerHTML=`${ie?"":`<span class="lv-bam__kbd-num">${de+1}</span>`}<span>${V(F.glyph||"⚡")}</span><span>${V(J)}</span>`,O.addEventListener("click",K=>{K.stopPropagation(),me(F)}),m.appendChild(O)}),k.appendChild(m),qe("⭐ 优先常驻","pinned",v.length),Be(v,!0)}if(S.length>0){if(v.length>0){let m=i.createElement("div");m.className="lv-bam-divider",m.setAttribute("role","separator"),k.appendChild(m)}qe("原生块操作","native",S.length),Be(S,!1)}if(z.length>0){if(v.length>0||S.length>0){let m=i.createElement("div");m.className="lv-bam-divider",m.setAttribute("role","separator"),k.appendChild(m)}qe("生态增强","ecosystem",z.length),Be(z,!1)}if(C.length>0){let m=i.createElement("div");m.className="lv-bam-divider lv-bam-divider--danger",m.setAttribute("role","separator"),k.appendChild(m),qe("⚠️ 危险操作","danger",C.length,!0),Be(C,!1,!0)}let ce=i.createElement("button");if(ce.type="button",ce.className="lv-bam-store-btn",ce.style.cssText="margin-top:4px;padding:6px 8px;border:none;border-top:1px solid var(--b3-border-color,rgba(128,128,128,0.16));background:transparent;color:var(--b3-theme-on-surface-light,#6c6c6c);cursor:pointer;text-align:left;font-size:11px;width:100%;box-sizing:border-box;display:flex;align-items:center;gap:6px;flex-shrink:0;",ce.textContent="📦 资产库 · 定制动作与双击快捷操作…",ce.addEventListener("click",m=>{m.stopPropagation(),q(),o.openStoreDialog()}),k.appendChild(ce),!ie){let m=i.createElement("div");m.className="lv-bam__footer",m.innerHTML=`<span>↑↓${R?"←→":""} 选择 · 1~9 直达 · Enter 确认 · Esc 关闭</span>`,k.appendChild(m)}typeof i<"u"&&typeof i.addEventListener=="function"&&(i.addEventListener("keydown",Y,!0),i.addEventListener("mousedown",Ye,!0),i.addEventListener("scroll",Te,!0)),typeof d<"u"&&typeof d.addEventListener=="function"&&(d.addEventListener("scroll",Te,!0),d.addEventListener("resize",Te)),M&&i.body.appendChild(M),i.body.appendChild(k),j()},yn=async(r,e)=>{let n=Oe(Ue().doubleClickActionId);if(!ge())return{ok:!1,status:"master_switch_disabled",actionId:n};if(!n||n===we)return{ok:!1,status:"double_click_disabled",actionId:we};let t=e&&typeof e.blockId=="string"?e:it(r,e||void 0);yt();let o=be.get(n);return!o||o.installed===!1?{ok:!1,status:"action_unavailable_or_uninstalled",actionId:n}:o.destructive||o.id==="delete-block"||o.id==="cut-block"?{ok:!1,status:"destructive_blocked",actionId:n}:t.isReadOnly&&!nn(o)?(c("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手"),{ok:!1,status:"readonly_blocked",actionId:n}):w.isActionAllowedForSnapshot(o,t)?(await o.execute(t.blockId||r,t),{ok:!0,status:"executed",actionId:n}):(c(`当前块不支持「${o.label}」`,1800,"info","块助手"),{ok:!1,status:"context_filtered_unavailable",actionId:n})};return{version:En,BLOCK_MORPH_TARGETS:Qe,extractCoreMarkdown:Ht,detectCurrentBlockType:It,isBlockOrProtyleReadOnly:Z,isFlashcardBlockElement:rn,buildBlockSnapshot:it,safeTransformBlockMarkdown:$t,getPureBlockMarkdown:st,morphBlockTypeTo:Rt,openBlockTypeMorphPicker:ln,initCuratedActions:un,scanPlugins:yt,openStoreDialog:ar,openUniqueBamMenu:cr,executeDoubleClickActionInternal:yn,readStoreConfigFromStorage:Ue,writeStoreConfigToStorage:kt,resetStoreConfigToDefault:Sn,hasLegacyBlockAssistantCustomization:_n,normalizeBlockActionId:_t,normalizeDoubleClickActionId:Oe,invalidateStoreConfigCache:()=>{He=null},syncSharedCapsuleState:Un,teardownSharedCapsuleController:zt,unmountSharedCapsule:pe,cancelPendingCapsuleSchedule:Ae,refreshCapsuleInternal:jn,getSharedCapsuleStatus:Dn,handleAltBKeyDown:Wn,registerBaNativeSlotsHost:Kn,unregisterBaNativeSlotsHost:Fn,notifyMenuClosedByTrigger:()=>{bt(),We=ke.now()},getScanCacheStatus:()=>({lastScanTime:Ct,scanCount:mn,fingerprint:Vt,ttlMs:pn})}}var wn={protocol:210,init:kn};try{if(typeof window<"u"){let w=window;w.__LV_KIT_CHUNKS__||(w.__LV_KIT_CHUNKS__={}),w.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=wn}}catch{}var Sr=wn;return Lr(_r);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
