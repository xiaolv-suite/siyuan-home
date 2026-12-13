/* lv-kit-ba-store v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var dn=Object.defineProperty;var Vr=Object.getOwnPropertyDescriptor;var jr=Object.getOwnPropertyNames;var Ur=Object.prototype.hasOwnProperty;var Wr=(y,c)=>{for(var i in c)dn(y,i,{get:c[i],enumerable:!0})},Gr=(y,c,i,oe)=>{if(c&&typeof c=="object"||typeof c=="function")for(let ue of jr(c))!Ur.call(y,ue)&&ue!==i&&dn(y,ue,{get:()=>c[ue],enumerable:!(oe=Vr(c,ue))||oe.enumerable});return y};var Jr=y=>Gr(dn({},"__esModule",{value:!0}),y);var Xr={};Wr(Xr,{buildDeleteBlockTransaction:()=>pn,buildInsertBlockTransaction:()=>un,createBaStoreChunk:()=>Fn,default:()=>Yr,getProtyleForBlockElement:()=>Kn});var Qr=`:is(#lv-block-action-store-mask,#lv-block-ai-result-card,.lv-bam){--lv-ba-warn-text:#b45309;--lv-ba-ok-text:#047857;--lv-ba-info-text:#0284c7}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) :is(#lv-block-action-store-mask,#lv-block-ai-result-card,.lv-bam){--lv-ba-warn-text:#fbbf24;--lv-ba-ok-text:#34d399;--lv-ba-info-text:#38bdf8}
.lv-bam-mobile-mask {
    position: fixed;
    inset: 0;
    z-index: calc(var(--lv-z-modal, 1300) - 2);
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
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) #lv-shared-block-capsule .lv-shared-ba-capsule__trigger {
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
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) #lv-shared-block-capsule.lv-shared-ba-capsule:hover .lv-shared-ba-capsule__trigger,
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) #lv-shared-block-capsule.lv-shared-ba-capsule:focus-within .lv-shared-ba-capsule__trigger {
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
        min-height: 44px !important;
        font-size: 16px !important;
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
        min-height: 44px !important;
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
        min-height: 44px !important;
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
        min-height: 44px !important;
    }
    #lv-block-action-store-mask .lv-store-save-btn {
        width: 100% !important;
        min-height: 44px !important;
    }
}

.lv-bam {
    position: fixed;
    z-index: calc(var(--lv-z-modal, 1300) - 1);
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
`;function Kn(y,c){if(!c)return null;let i=[],oe=G=>{G&&typeof G=="object"&&!i.includes(G)&&i.push(G)},ue=G=>{G?.transaction?oe(G):G?.protyle?.transaction&&oe(G.protyle)};ue(y?.siyuan?.mobile?.editor),ue(y?.siyuan?.mobile?.popEditor);for(let G of y?.siyuan?.blockPanels||[]){ue(G?.editor);for(let ve of G?.editors||[])ue(ve);for(let ve of Object.values(G?.refDefEditors||{}))ue(ve)}for(let G of y?.siyuan?.dialogs||[])for(let ve of Object.values(G?.editors||{}))ue(ve);let ie=G=>{let ve=G?.children;if(Array.isArray(ve))for(let Te of ve)ue(Te?.model?.editor),Te?.children&&ie(Te)};ie(y?.siyuan?.layout?.layout),ie(y?.siyuan?.layout?.centerLayout);for(let G of i)try{if((G?.protyle?.wysiwyg?.element||G?.wysiwyg?.element)?.contains?.(c)||G?.protyle?.element?.contains?.(c)||G?.element?.contains?.(c))return G}catch{}return null}function un(y){let c=`<div data-node-id="${y.newID}" data-type="NodeParagraph" class="p"><div contenteditable="true" spellcheck="false"></div><div class="protyle-attr" contenteditable="false"></div></div>`,i={action:"insert",id:y.newID,data:c,parentID:y.parentID};return y.position==="above"?i.nextID=y.blockID:i.previousID=y.blockID,{doOperations:[i],undoOperations:[{action:"delete",id:y.newID}]}}function pn(y){let c={action:"insert",id:y.blockID,data:y.dom,parentID:y.parentID};return y.previousID?c.previousID=y.previousID:y.nextID&&(c.nextID=y.nextID),{doOperations:[{action:"delete",id:y.blockID}],undoOperations:[c]}}function Fn(y){let c=y.window,i=y.document,oe=y.localStorage,ue=y.navigator||(typeof globalThis<"u"?globalThis.navigator:void 0),ie=y.Date||globalThis.Date,G=y.fetch,ve=y.CustomEvent,Te=y.setTimeout,nt=y.clearTimeout,je=y.requestAnimationFrame,rt=y.cancelAnimationFrame,Vn=y.PROTOCOL_VERSION??210,ze=y.safeNodeContains||((n,e)=>{if(!n||!e||typeof n!="object"||typeof e!="object")return!1;let t=n;if(typeof t.contains!="function")return!1;try{if(typeof Node=="function"){let r=n instanceof Node,o=e instanceof Node;if(r&&!o||!o&&typeof e.nodeType!="number")return!1}else if(typeof e.nodeType!="number")return!1;return!!t.contains(e)}catch{return!1}}),W=y.escapeHtml,Ue=y.lvSurfaceStack,jn=y.getSharedLaunchpadRegistry,We=y.isMobileFrontend,d=y.showMessage,U=y.lvKernelPost,Un=y.mountLvAiThinkingCard,Ge=y.queryActiveProtyle,Rt=y.lvConfirm,Wn=y.lvPrompt,At=n=>{if(!(!n||!n.hasAttribute?.("data-node-id")))return n.getAttribute("data-node-id")||void 0},Tt=(n,e)=>n?.parentElement?.closest?.("[data-node-id]")?.getAttribute("data-node-id")||String(e?.block?.id||e?.block?.rootID||""),Ct=(n,e)=>{let t=Kn(c,n);return!t||typeof t.transaction!="function"?(d(`当前块不在可撤销编辑器中，已取消${e}`,2600,"info","块助手"),null):t},Gn=y.openQuickWorkspaceConfig,xe=y.readBlockAssistantEnabled,Jn=y.setBlockAssistantEnabledInternal,Kt="lv_block_assistant_custom_actions_v1",Lt="lv_block_assistant_store_v1",Ft="lv_block_action_store_v1",Ne=y.DEFAULT_DOUBLE_CLICK_ACTION_ID||"morph-block-type",Se=y.DOUBLE_CLICK_ACTION_DISABLED||"none",ot=["morph-block-type","focus-block","copy-block-ref","toggle-block-fold","duplicate-block"],at=["morph-block-type","focus-block","copy-embed-ref","toggle-block-fold","duplicate-block","native-move-up","native-move-down","insert-block-above","insert-block-below","cut-block","delete-block","copy-block-content","copy-block-ref","copy-plain-text","copy-block-id","edit-card-qa","make-cloze","make-occlusion","make-superblock-card","add-to-deck","to-exam-question","exam-ai-generate","to-glean-library","ghostreader-explain","capture-quote-common","contacts-interaction","bind-checkin-item","add-memo","copy-code-for-snippet","community-mindmap","plugin-pangu-spacing","plugin-convert-punctuation","plugin-database-attr","plugin-wordcount","plugin-toc-locate","plugin-mermaid-zoom"],fn=new Set(["plugin-code-run","plugin-calendar-event","plugin-kanban-card","plugin-card-toolbox-qa","plugin-dailynote-append","plugin-image-tools","custom-actions-script","plugin-table-format"]),Dt=n=>{let e=String(n??"").trim();return e==="speedswitch-workbench"?"copy-code-for-snippet":e==="add-checkin-item"?"bind-checkin-item":e==="toggle-fold-block"?"toggle-block-fold":e==="native-clone-block"?"duplicate-block":e},Ke=n=>{let e=String(n??"").trim();if(!e)return Ne;if(e===Se||e==="off"||e==="disabled")return Se;let t=Dt(e);return!t||fn.has(t)||t==="delete-block"||t==="cut-block"?Ne:t},_t=n=>{let e=[];for(let t of n){let r=Dt(t);!r||fn.has(r)||e.includes(r)||e.push(r)}return e},qe=null,it=n=>({...n,enabledActionIds:[...n.enabledActionIds],pinnedActionIds:[...n.pinnedActionIds]}),Je=()=>{if(qe!==null)return it(qe);let n=()=>({version:1,enabledActionIds:[...at],pinnedActionIds:[...ot],doubleClickActionId:Ne});try{if(typeof oe>"u")return n();let t=oe.getItem(Lt)||oe.getItem(Ft);if(!t){let o=n();return qe=it(o),o}let r=JSON.parse(t);if(r&&Array.isArray(r.enabledActionIds)&&Array.isArray(r.pinnedActionIds)){let o={...r,enabledActionIds:_t(r.enabledActionIds),pinnedActionIds:_t(r.pinnedActionIds),doubleClickActionId:Ke(r.doubleClickActionId)};return qe=it(o),o}}catch{}let e=n();return typeof oe<"u"&&(qe=it(e)),e},St=n=>{try{let e=Je(),t={...n,version:typeof n.version=="number"?n.version:1,enabledActionIds:_t(Array.isArray(n.enabledActionIds)?n.enabledActionIds:e.enabledActionIds),pinnedActionIds:_t(Array.isArray(n.pinnedActionIds)?n.pinnedActionIds:e.pinnedActionIds),doubleClickActionId:n.doubleClickActionId!==void 0?Ke(n.doubleClickActionId):e.doubleClickActionId||Ne,updatedAt:ie.now()};qe=it(t),typeof oe<"u"&&(oe.setItem(Lt,JSON.stringify(t)),typeof c<"u"&&c.dispatchEvent(new ve("lv-block-action-store-updated",{detail:t})))}catch{}},Qn=()=>{let n={version:1,enabledActionIds:[...at],pinnedActionIds:[...ot],doubleClickActionId:Ne};return St(n),n},bn=n=>{try{let e=JSON.parse(n.getItem(Kt)||"null");if(Array.isArray(e)&&e.length>0)return!0}catch{}for(let e of[Lt,Ft])try{let t=JSON.parse(n.getItem(e)||"null");if(!t||typeof t!="object")continue;if(typeof t.updatedAt=="number"&&t.updatedAt>0||Array.isArray(t.pinnedActionIds)&&JSON.stringify(t.pinnedActionIds)!==JSON.stringify(ot)||Array.isArray(t.enabledActionIds)&&JSON.stringify(t.enabledActionIds)!==JSON.stringify(at)||typeof t.doubleClickActionId=="string"&&t.doubleClickActionId&&t.doubleClickActionId!==Ne)return!0}catch{}try{let e=JSON.parse(n.getItem("lv_cards_block_action_usage")||"null");if(e&&typeof e=="object"&&!Array.isArray(e)&&Object.keys(e).length>0)return!0}catch{}return!1},st=()=>{try{if(typeof oe>"u")return[];let n=oe.getItem(Kt);if(!n)return[];let e=JSON.parse(n);return Array.isArray(e)?e.filter(t=>t&&(t.actionType==="prefix-suffix"||t.actionType==="attr")):[]}catch{return[]}},Vt=n=>{try{typeof oe<"u"&&oe.setItem(Kt,JSON.stringify(n))}catch{}},lt=n=>{(!n||n===Lt||n===Ft)&&(qe=null),y.invalidateBlockAssistantConfigCache?.(n)},Ee=y.sharedBlockActions,Bt=y.blockAssistantOwners,Yn=y.ensureNoticeKitAiHubMounted,se=y.getCleanBlockText,Fe=y.isInsidePluginReviewOrPreviewSubtree,Re=y.isExcludedBlockAssistElement,Xn=y.isInsideEditorZeroTouchSubtree||(()=>!1),gn=y.cleanupLegacyBlockAssistantDomResidues||(()=>{}),ct=y.promoteListItemPrimaryAnchor||(n=>n||null),Mt=y.getLvEcosystemToggles||(()=>({})),mn=y.isIsolatedSettingsOrChildWindow||(()=>!1),dt=y.blockAssistantOpenFns||new Map,Zn=y.blockAssistantBadgeProviders||new Map,yn=y.getBlockAssistantLeader||(()=>null),hn=y.isReadOnlySafeBlockAction,H=y.queryBlockElementById,ae=(n,e)=>{try{let t=typeof c<"u"?c:null;if(t?.siyuan?.isReadOnly===!0||t?.isReadOnly===!0||t?.siyuan?.config?.readonly===!0||t?.siyuan?.isPublish===!0)return!0;let r=e||(n?H(n):null),o=r?.closest?.(".protyle")||Ge();if(o&&(o.disabled===!0||o?.model?.editor?.protyle?.disabled===!0||o.getAttribute?.("data-readonly")==="true"||o.classList?.contains?.("protyle--readonly"))||r?.closest?.(".protyle-preview"))return!0;let a=_=>{if(!_)return!1;for(let A of["custom-sy-readonly","custom-siyuan-readonly"]){let S=_.getAttribute?.(A);if(S==="true"||S==="1")return!0}return!1},l=r?.closest?.(".protyle-wysiwyg")||o?.querySelector?.(".protyle-wysiwyg"),s=o?.querySelector?.(".protyle-title");for(let _ of[r,l,o,s])if(a(_))return!0;if(We())return t?.siyuan?.mobile?.editor?.protyle?.disabled===!0;let f=typeof i<"u"?i.activeElement:null,u=!!(r?.getAttribute?.("contenteditable")==="true"||r?.isContentEditable===!0||r?.querySelector?.('[contenteditable="true"]')),p=!!(f&&ze(l,f)&&(f.getAttribute?.("contenteditable")==="true"||f.isContentEditable===!0));if(l?.getAttribute?.("contenteditable")==="false"&&!u&&!p||r?.getAttribute?.("contenteditable")==="false"&&!u&&!p)return!0}catch{}return!1},er=["custom-riff-decks","custom-riff-title","custom-lv-question","custom-lv-answer","custom-card-answer","custom-riff-answer"],vn=n=>{if(!n||typeof n.hasAttribute!="function"||n.getAttribute?.("data-flashcard-source")==="false")return!1;if(n.getAttribute?.("data-flashcard-source")==="true")return!0;for(let e of er)if(n.hasAttribute(e)){let t=n.getAttribute?.(e);if(t!=null&&String(t).trim()!=="")return!0}return!1},ut=(n,e)=>{let t=ct(e||H(n)),r=t?.getAttribute?.("data-node-id")||n,o=t?.getAttribute?.("data-type")||"",a=t?.getAttribute?.("data-subtype")||"",l=o==="NodeHeading"?"heading":o==="NodeCodeBlock"?"code":o==="NodeMathBlock"?"math":o==="NodeTable"?"table":o==="NodeAttributeView"?"av":o==="NodeList"||o==="NodeListItem"?a==="t"?"task":a==="o"?"ordered-list":"list":o==="NodeBlockquote"?"quote":o==="NodeSuperBlock"?"superblock":o==="NodeDocument"?"document":"paragraph",s=se(t),f=!!t?.querySelector?.("img"),u=!!t?.querySelector?.("svg"),p=!!(/^(mermaid|echarts|graphviz|plantuml)$/i.test(a)||t?.querySelector?.('[data-subtype="mermaid"], .language-mermaid')),_=vn(t),A=!!(t?.getAttribute?.("fold")==="1"||t?.getAttribute?.("data-fold")==="1"||t?.classList?.contains?.("protyle-wysiwyg--fold")),I=(t?.closest?.(".protyle")||Ge())?.querySelector?.(".protyle-wysiwyg")?.getAttribute?.("data-doc-id")||void 0;return{blockId:r,docId:I,blockKind:l,rawType:o,subtype:a,cleanText:s,hasText:s.length>0,hasImage:f,hasSvg:u,hasMermaid:p,isDocument:o==="NodeDocument",isCard:_,isAv:l==="av",isFolded:A,isReadOnly:ae(r,t)}},pt=(n,e)=>mr(n,e),jt=(n,e)=>yr(n,e),Ut=n=>hr(n),Wt=(n,e)=>vr(n,e),le=y.getBlockAssistantHub,ft=y.removeDetachedBodyPortalById,bt=y.removeDetachedBodyPortalsBySelector,gt=()=>dt.has("siyuan-lv-cards")||!!(typeof i<"u"&&i.getElementById?.("lv-cards-floating-pill")),It="lv-shared-block-capsule",xn=60,tr=110,nr=280,rr=650,or='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><path d="M17.5 14v7M14 17.5h7" fill="none"/></svg>',mt=()=>{if(We()||(typeof c<"u"&&c.innerWidth||1200)<=768)return!0;try{return typeof c<"u"&&typeof c.matchMedia=="function"&&!!c.matchMedia("(pointer: coarse)")?.matches}catch{return!1}},pe=null,yt=null,Qe="",He=null,D=null,ht=!1,vt=null,xt=null,Ye=null,Ce=null,Be=!1,Gt=0,$t=NaN,kn=NaN,Ht=0,Pt=null,Xe=0,kt=()=>{vt!==null&&(nt(vt),vt=null)},Me=()=>{if(xt!==null&&(nt(xt),xt=null),Ye!==null){try{typeof rt=="function"?rt(Ye):nt(Ye)}catch{}Ye=null}Be=!1,Ce=null},ke=(n=!1)=>{if(kt(),pe){try{Xn(pe)||pe.remove()}catch{}n&&(pe=null,yt=null,Qe="")}n&&typeof i<"u"&&ft(It),He=null,D=null},Ot=()=>{if(Me(),ke(!0),$t=NaN,kn=NaN,Ht=0,Pt){try{Pt()}catch{}Pt=null}ht=!1},ar=n=>{if(!n||n.isConnected===!1||typeof n.closest=="function"&&n.closest(".fn__none"))return!1;if(typeof i<"u"&&i.body){let e=n,t=0;for(;e&&t<64;){if(e.isConnected===!1||e.classList?.contains?.("fn__none"))return!1;if(e===i.body)return!0;e=e.parentElement,t++}if(e!==i.body)return!1}return!0},De=n=>{if(!n)return null;let e=typeof n.width=="number"?n.width:typeof n.right=="number"&&typeof n.left=="number"?n.right-n.left:0,t=typeof n.height=="number"?n.height:typeof n.bottom=="number"&&typeof n.top=="number"?n.bottom-n.top:0,r=typeof n.top=="number"?n.top:0,o=typeof n.bottom=="number"?n.bottom:r+t,a=typeof n.left=="number"?n.left:0,l=typeof n.right=="number"?n.right:a+e;return{width:e,height:t,top:r,bottom:o,left:a,right:l}},wn=n=>{let e=De(n);if(!e)return!1;let t=typeof c<"u"&&c.innerHeight||900;return e.width>0&&e.height>0&&e.bottom>24&&e.top<t-24},Pe=(n,e)=>{if(!n||typeof n.getAttribute!="function"||!ar(n)||!n.getAttribute("data-node-id")||n.getAttribute("data-type")==="NodeDocument"||n.id===It||n.classList?.contains?.("lv-shared-ba-capsule")||Re(n)||Fe(n)||n.classList?.contains?.("protyle-title")||n.querySelector?.(":scope > .protyle-title__input"))return!1;if(e?.checkRect&&typeof n.getBoundingClientRect=="function")try{if(!wn(n.getBoundingClientRect()))return!1}catch{return!1}return!0},En=()=>Ke(Je().doubleClickActionId),ir=()=>{if(pe)return pe;typeof i<"u"&&ft(It);let n=i.createElement("div");n.id=It,n.className="lv-shared-ba-capsule",n.setAttribute("data-lv-shared-capsule","true");let e=i.createElement("button");e.type="button",e.className="lv-shared-ba-capsule__trigger",e.setAttribute("data-role","capsule-trigger"),e.setAttribute("aria-label","小驴块助手"),e.innerHTML=or;let t=()=>{if(!xe()||gt())return;let r=He,o=D;if(!r||!o||!Pe(o,{checkRect:!0})){ke(!1);return}le().openMenu(r,yt||o)};return e.addEventListener("mousedown",r=>{r.preventDefault(),r.stopPropagation()}),e.addEventListener("click",r=>{if(r.stopPropagation(),kt(),typeof i<"u"&&i.querySelector?.(".lv-bam")){bt(".lv-bam, .lv-bam-mobile-mask"),Xe=0;return}if(Xe>0&&ie.now()-Xe<400){Xe=0;return}if(En()===Se){t();return}r.detail&&r.detail>=2||(vt=Te(()=>{vt=null,t()},180))}),e.addEventListener("dblclick",r=>{r.preventDefault(),r.stopPropagation(),kt(),Xe=0,bt(".lv-bam");let o=He,a=D;if(!o||!a||!Pe(a,{checkRect:!0})){ke(!1);return}let l=ut(o,a);Hn(o,l)}),n.appendChild(e),pe=n,yt=e,Qe="",n},Jt=()=>{if(typeof i>"u"||typeof i.querySelectorAll!="function")return!1;try{if(typeof i.querySelector=="function"&&i.querySelector(".b3-dialog--open"))return!0;let n=i.querySelectorAll("dialog[open]");for(let e=0;e<n.length;e++){let t=n[e];if(!(!t||t.hidden===!0||t.style?.display==="none"||t.classList?.contains?.("fn__none")))return!0}}catch{}return!1},sr=n=>{let e=n;if(!e||e.nodeType!==1)return!1;try{let t=e.classList;return t?.contains?.("b3-dialog")||t?.contains?.("b3-dialog--open")||t?.contains?.("b3-menu")||e.id==="commonMenu"?!0:!!e.querySelector?.(".b3-dialog, .b3-menu, #commonMenu")}catch{return!1}},Qt=n=>{let e=yn();if(typeof i>"u"||!i.body||!xe()||Mt().blockAssistantAltBOnly===!0||mn()||gt()||mt()||Jt()||Bt.size===0&&!e||!Pe(n)){ke(!1);return}let t=n.getAttribute("data-node-id")||"";if(!t){ke(!1);return}let r=ae(t,n)?"true":"false";if(He===t&&D===n&&pe?.isConnected&&pe.parentElement===i.body&&pe.getAttribute?.("data-readonly")===r)return;let o=null;try{if(typeof n.getBoundingClientRect=="function"&&(o=De(n.getBoundingClientRect()),!wn(o))){ke(!1);return}}catch{ke(!1);return}let a=typeof c<"u"&&c.innerWidth||1200,l=typeof c<"u"&&c.innerHeight||900;if(o){let w=n.closest?.(".protyle-content")||n.closest?.(".protyle")||n.closest?.(".protyle-wysiwyg"),B=a;if(w&&typeof w.getBoundingClientRect=="function")try{let M=De(w.getBoundingClientRect());M&&M.width>o.width+16&&(B=Math.min(a,M.right))}catch{}if(B-(o.right+8)<56){ke(!1);return}}zt(),kt();let s=ut(t,n),f=null;for(let w of Zn.values())try{let B=w(t,n);if(B&&(B.isCard||B.dotColor||B.tooltipHint)){f=B,B.isCard&&(s.isCard=!0);break}}catch{}let u=En(),p=u!==Se?Ee.get(u):null,_=p&&p.installed!==!1?`双击：${p.label}`:"双击已关闭",A=ir();He=t,D=n,A.setAttribute("data-block-id",t),A.setAttribute("data-readonly",s.isReadOnly?"true":"false"),A.setAttribute("data-is-card",s.isCard?"true":"false");let S=`${s.isReadOnly?"1":"0"}|${s.isCard?"1":"0"}|${f?.tooltipHint||""}|${_}`;Qe!==S&&(Qe=S,yt&&yt.setAttribute("title",`${s.isReadOnly?"只读":""}块助手 · ${f?.tooltipHint||(s.isCard?"已制卡":"点击展开菜单")} · ${_}`)),(!A.isConnected||A.parentElement!==i.body)&&i.body.appendChild(A);let I=w=>{let B=Math.max(26,Number(A.offsetWidth)||26),M=Math.max(26,Number(A.offsetHeight)||26),J=Math.max(8,a-B-8),P=Math.max(8,l-M-8),E=(z,R,V)=>Math.max(R,Math.min(V,z)),C=w?w.right+8:240;if(w&&D)try{let z=null;if(typeof D.querySelector=="function")try{z=D.querySelector(":scope > .protyle-attr > .protyle-attr--refcount")}catch{}if(!z&&D.children)for(let R=0;R<D.children.length;R++){let V=D.children[R];if(V?.classList?.contains?.("protyle-attr")){z=V.querySelector?.(".protyle-attr--refcount");break}}if(z&&typeof z.getBoundingClientRect=="function"){let R=De(z.getBoundingClientRect());if(R&&R.width>0&&R.right>w.right){let V=Math.max(w.right+8,R.right+6);V<=J&&(C=V)}}}catch{}let x=E(C,8,J),L=E(w?w.top:72,8,P);A.style.transform=`translate3d(${Math.round(x)}px, ${Math.round(L)}px, 0)`};if(I(o),!A.__lvHoverPosBound){A.__lvHoverPosBound=!0;let w=()=>{if(!(!D||typeof D.getBoundingClientRect!="function"))try{I(De(D.getBoundingClientRect()))}catch{}};A.addEventListener("mouseenter",w),A.addEventListener("focusin",w)}},Yt=n=>{if(typeof c>"u"||!n)return;let e=c;if(e.__LV_BA_NATIVE_ACTIVE__?.host===n)return;try{n.addIcons?.('<symbol id="iconLvBa" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M17.5 14v7M14 17.5h7" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>')}catch{}let t=s=>{if(!xe())return;let f=s?.protyle||s,u=null,p=S=>{let I=S&&(S.nodeType===1?S:S.parentElement),w=ct(I?.closest?.(".protyle-wysiwyg [data-node-id]"));w&&!Re(w)&&w.getAttribute("data-type")!=="NodeDocument"&&(u=w)};if(p(f?.toolbar?.range?.startContainer),!u&&typeof i<"u")try{p(i.getSelection?.()?.anchorNode)}catch{}let _=f?.wysiwyg?.element||Ge()?.querySelector?.(".protyle-wysiwyg");!u&&_?.querySelector&&(u=_.querySelector(".protyle-wysiwyg--select[data-node-id], [data-node-id]:focus-within")||_.querySelector('[data-node-id]:not([data-type="NodeDocument"])')),u=ct(u);let A=u?.getAttribute?.("data-node-id")||"";if(!A||!u){d("请先轻触或选中正文块",1800,"info","块助手");return}le().openMenu(A,u)},r=typeof n.updateProtyleToolbar=="function"?n.updateProtyleToolbar:null;n.updateProtyleToolbar=function(s){let f=r?r.call(this,s):s,u=Array.isArray(f)?f:Array.isArray(s)?s:[];return xe()&&We()&&!dt.has("siyuan-lv-cards")&&!u.some(p=>p?.name==="lv-block-assistant")?[...u,{name:"lv-block-assistant",icon:"iconLvBa",tip:"小驴块助手",tipPosition:"n",click:p=>t(p)}]:u};let o=s=>{let f=s?.detail;if(!xe()||dt.has("siyuan-lv-cards")||!f?.blockElements?.length)return;let u=f.blockElements[0],p=u?.getAttribute?.("data-node-id");if(!p||!u)return;let _={icon:"iconLvBa",label:"小驴块助手",click:()=>le().openMenu(p,u)};typeof f.menu?.addItem=="function"?f.menu.addItem(_):Array.isArray(f.menu)&&f.menu.push(_)};try{n.eventBus?.on?.("click-blockicon",o)}catch{}let a=!1,l=()=>{let s=xe()&&We()&&!dt.has("siyuan-lv-cards");if(s&&!a&&typeof n.addBreadcrumbButton=="function")try{n.addBreadcrumbButton({id:"lv-block-assistant",icon:"iconLvBa",title:"小驴块助手",callback:(f,u)=>t(u)}),a=!0}catch{}else if(!s&&a){try{n.removeBreadcrumbButton?.("lv-block-assistant")}catch{}a=!1}};l(),typeof c?.addEventListener=="function"&&c.addEventListener("lv-block-assistant-toggle",l),e.__LV_BA_NATIVE_ACTIVE__={host:n,cleanup:()=>{if(typeof c?.removeEventListener=="function"&&c.removeEventListener("lv-block-assistant-toggle",l),a){try{n.removeBreadcrumbButton?.("lv-block-assistant")}catch{}a=!1}try{n.eventBus?.off?.("click-blockicon",o)}catch{}if(r)n.updateProtyleToolbar=r;else try{delete n.updateProtyleToolbar}catch{}}}},lr=n=>{if(typeof c>"u"||!n||typeof n!="object")return;let e=c;Array.isArray(e.__LV_BA_NATIVE_HOSTS__)||(e.__LV_BA_NATIVE_HOSTS__=[]),e.__LV_BA_NATIVE_HOSTS__.includes(n)||e.__LV_BA_NATIVE_HOSTS__.push(n),!e.__LV_BA_NATIVE_ACTIVE__&&(n.eventBus||n.addBreadcrumbButton||n.updateProtyleToolbar||n.app)&&Yt(n)},cr=n=>{if(typeof c>"u"||!n)return;let e=c,t=Array.isArray(e.__LV_BA_NATIVE_HOSTS__)?e.__LV_BA_NATIVE_HOSTS__:[];if(e.__LV_BA_NATIVE_ACTIVE__?.host===n){try{e.__LV_BA_NATIVE_ACTIVE__.cleanup()}catch{}e.__LV_BA_NATIVE_ACTIVE__=null;for(let r of t)if(r&&r!==n&&(r.eventBus||r.addBreadcrumbButton||r.updateProtyleToolbar||r.app)){Yt(r);break}}},dr=()=>{if(typeof c>"u")return;let n=c;if(!(n.__LV_BA_NATIVE_ACTIVE__||!Array.isArray(n.__LV_BA_NATIVE_HOSTS__))){for(let e of n.__LV_BA_NATIVE_HOSTS__)if(e&&(e.eventBus||e.addBreadcrumbButton||e.updateProtyleToolbar||e.app)){Yt(e);break}}},An=()=>{!ht&&typeof i<"u"&&i.body&&gn({keepStoreDialog:!0});let n=yn();if(typeof i>"u"||!xe()||mn()||gt()||Bt.size===0&&!n){Ot();return}if(dr(),ht||typeof i.addEventListener!="function")return;gn({keepStoreDialog:!0});let e=()=>Gt>0&&ie.now()-Gt<rr,t="#lv-shared-block-capsule, .lv-bam, #lv-block-action-store-mask, #lv-block-type-picker-root",r=E=>{if(!E||typeof E.closest!="function")return null;if(E.closest(t))return D&&Pe(D)?D:null;if(E.closest(".protyle-attr, .protyle-icons, [data-flashcard-badge]")||Re(E)||Fe(E))return null;let C=ct(E.closest(".protyle-wysiwyg [data-node-id]"));return Pe(C)?C:null},o=()=>!!(pe?.isConnected&&pe.parentElement===i.body),a=()=>{Me(),(o()||D||He)&&ke(!1)},l=null;(()=>{if(!(typeof MutationObserver!="function"||!i.body))try{l=new MutationObserver(E=>{for(let C of E){let x=C.addedNodes;for(let L=0;L<x.length;L++)if(sr(x[L])){a();return}}}),l.observe(i.body,{childList:!0})}catch{l=null}})();let f=()=>{Gt=ie.now(),a()},u=(E,C=xn)=>{if(Mt().blockAssistantAltBOnly===!0||mt()||Jt()){a();return}if(e())return;if(E){if(E===D&&o()){Be&&Ce!==E&&Me();return}}else if(!D&&!o()){Be&&Ce!==null&&Me();return}if(Be&&Ce===E)return;Me(),Be=!0,Ce=E,xt=(typeof c<"u"&&typeof c.setTimeout=="function"?c.setTimeout:Te)(()=>{if(xt=null,!Be||e()||mt()){Be=!1,Ce=null,a();return}if(Ce&&!Pe(Ce)){Be=!1,Ce=null,ke(!1);return}let L=()=>{if(Ye=null,!Be||e()||mt()){Be=!1,Ce=null,a();return}let z=Ce;Be=!1,Ce=null,!z||!Pe(z)?ke(!1):(z!==D||!o())&&Qt(z)};typeof je=="function"?Ye=je(L):L()},C)},p=E=>{E.target?.closest?.(t)||Me()},_=(E,C)=>{if(!o()||!D||!pe||C===D||!Pe(D))return!1;let x=E.clientX,L=E.clientY;if(typeof x!="number"||typeof L!="number"||!Number.isFinite(x)||!Number.isFinite(L)||typeof D.getBoundingClientRect!="function")return!1;try{let z=De(D.getBoundingClientRect());if(!z)return!1;let R=typeof pe.getBoundingClientRect=="function"?De(pe.getBoundingClientRect()):null,K=!!(R&&R.width>0&&R.width<=60&&R.height>0&&R.height<=60)?R:{left:z.right+8,top:z.top,right:z.right+34,bottom:z.top+26,width:26,height:26},ce=Math.min(z.top,K.top),Z=Math.max(z.bottom,K.bottom),T=Math.max(z.right,K.right);if(C&&ze(C,D)&&L>=ce-12&&L<=Z+12&&x>=z.left)return!0;let v=x<K.left?K.left-x:x>K.right?x-K.right:0,N=L<K.top?K.top-L:L>K.bottom?L-K.bottom:0;if(v<=24&&N<=24)return!0;if(L>=ce-14&&L<=Z+14&&x>=z.left&&x<=T+16){if(!C)return!0;let ne=ie.now();if(Number.isFinite($t)&&Ht>0&&ne-Ht<=1500&&x>=$t-2&&x<=K.right+16)return!0}return!1}catch{return!1}},A=E=>{if(mt()||Jt()){a();return}if(e())return;let C=E;if(C.pointerType&&C.pointerType!=="mouse")return;let x=C.clientX,L=C.clientY,z=typeof x=="number"&&typeof L=="number"&&Number.isFinite(x)&&Number.isFinite(L),R=()=>{z&&($t=x,kn=L,Ht=ie.now())},V=C.target;if(V?.closest?.(t)){Me(),R();return}let K=r(V);if(o()&&D&&K!==D&&_(C,K)){Me(),R();return}R();let ce=!!(K&&o()&&D&&K!==D);u(K,K?ce?tr:xn:nr)},S=E=>{let C=E,x=C.key||"";if(x==="Escape"){f();return}let L=x==="Shift"||x==="Control"||x==="Alt"||x==="Meta"||x==="CapsLock",z=x==="Backspace"||x==="Delete"||x==="Enter"||x==="ArrowUp"||x==="ArrowDown"||x==="ArrowLeft"||x==="ArrowRight",R=(C.ctrlKey||C.metaKey)&&!L&&/^(x|v|z|y|backspace|delete|enter)$/i.test(x);(z||R||!L&&!C.ctrlKey&&!C.metaKey&&!C.altKey)&&f()},I=()=>{f()},w=E=>{E.target?.closest?.(".lv-bam, #lv-block-action-store-mask, #lv-block-type-picker-root")||a()},B=()=>{a()},M=()=>{Qe="";let E=D;E?.isConnected&&(He=null,Qt(E))},J=E=>{if(lt(E?.key),!xe()){Ot();return}M()},P=[["keydown",S],["beforeinput",I],["input",I],["compositionstart",I],["cut",I],["paste",I],["scroll",w],["touchmove",w],["wheel",w]];i.addEventListener("pointerdown",p,{capture:!0,passive:!0}),i.addEventListener("pointermove",A,{passive:!0});for(let[E,C]of P)i.addEventListener(E,C,{capture:!0,passive:!0});typeof c<"u"&&typeof c.addEventListener=="function"&&(c.addEventListener("scroll",w,{passive:!0}),c.addEventListener("resize",B,{passive:!0}),c.visualViewport?.addEventListener?.("resize",B,{passive:!0}),c.addEventListener("lv-block-action-store-updated",M),c.addEventListener("lv-block-action-config-changed",M),c.addEventListener("storage",J)),Pt=()=>{try{l?.disconnect()}catch{}l=null,i.removeEventListener("pointerdown",p,!0),i.removeEventListener("pointermove",A);for(let[E,C]of P)i.removeEventListener(E,C,!0);typeof c<"u"&&typeof c.removeEventListener=="function"&&(c.removeEventListener("scroll",w),c.removeEventListener("resize",B),c.visualViewport?.removeEventListener?.("resize",B),c.removeEventListener("lv-block-action-store-updated",M),c.removeEventListener("lv-block-action-config-changed",M),c.removeEventListener("storage",J))},ht=!0},ur=n=>{if(!xe()||gt()){ke(!1);return}let e=n?H(n):D;e&&Pe(e)&&(Qe="",He=null,Qt(e))},pr=()=>({wired:ht,mounted:!!(pe?.isConnected&&pe.parentElement===i.body&&D),activeBlockId:He,cardsLeaderActive:gt()}),fr=n=>{if(!n||n.defaultPrevented||typeof i>"u"||!xe())return;let e=le();if(!e.leaderPlugin&&Bt.size===0||dt.has("siyuan-lv-cards")||i.getElementById("lv-cards-floating-pill"))return;try{let f=c?.siyuan?.config?.keymap?.editor?.general?.backlinks;if(f&&(typeof f.custom=="string"?f.custom:f.default)==="⌥B")return}catch{}let t=n.target;if(t&&(Re(t)||Fe(t)))return;let r=null,o=Ge();if(o&&typeof o.querySelector=="function"){let s=typeof o.querySelectorAll=="function"?Array.from(o.querySelectorAll(".protyle-wysiwyg [data-node-id]:focus-within")):[];r=(s.length>0?s[s.length-1]:null)||o.querySelector(".protyle-wysiwyg [data-node-id]:focus-within")||o.querySelector(".protyle-wysiwyg--select[data-node-id]")}if(!r&&typeof c?.getSelection=="function")try{let s=c.getSelection()?.anchorNode,u=(s&&(s.nodeType===1?s:s.parentElement))?.closest?.(".protyle-wysiwyg [data-node-id]");u&&!Re(u)&&(r=u)}catch{}if(!r&&t&&typeof t.closest=="function"){let s=t.closest(".protyle-wysiwyg [data-node-id]");s&&!Re(s)&&(r=s)}r=ct(r),r&&Re(r)&&(r=null);let a=r?.getAttribute?.("data-node-id")||"";if(!a||!r)return;try{n.preventDefault?.()}catch{}let l=i.querySelector(`#lv-shared-block-capsule[data-block-id="${a}"] .lv-shared-ba-capsule__trigger`);e.openMenu(a,l&&l.isConnected!==!1?l:r)},Ze=null,br=()=>{if(Ze){let n=Ze;Ze=null;try{n()}catch{}}ft("lv-block-focus-highlight-overlay")},gr=n=>{if(br(),!n||typeof i>"u"||!i.body||typeof n.getBoundingClientRect!="function")return;let e=n.getBoundingClientRect();if(!e||e.width<=0||e.height<=0)return;let t=i.createElement("div");t.id="lv-block-focus-highlight-overlay",t.style.cssText=`position:fixed;left:${Math.round(e.left)}px;top:${Math.round(e.top)}px;width:${Math.round(e.width)}px;height:${Math.round(e.height)}px;border:2px solid var(--b3-theme-primary,#3575f0);border-radius:6px;pointer-events:none;z-index:var(--lv-z-float,960);`,i.body.appendChild(t);let r=null,o=()=>{r!==null&&(nt(r),r=null),Ze===o&&(Ze=null);try{i.removeEventListener("scroll",o,!0)}catch{}try{c?.removeEventListener?.("scroll",o),c?.removeEventListener?.("resize",o)}catch{}try{t.remove()}catch{}};Ze=o,r=Te(o,1200);try{i.addEventListener("scroll",o,{capture:!0,passive:!0}),c?.addEventListener?.("scroll",o,{passive:!0}),c?.addEventListener?.("resize",o,{passive:!0})}catch{}},Ie=async n=>{try{if(typeof ue<"u"&&ue?.clipboard?.writeText)return await ue.clipboard.writeText(n),!0}catch{}try{if(typeof i<"u"){let e=i.createElement("textarea");e.value=n,e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none",i.body.appendChild(e),e.select();let t=i.execCommand("copy");return e.remove(),t}}catch{}return!1},Xt=y.sanitizeLvUserError||((n,e="操作未完成，请稍后重试")=>String(n?.msg||n?.message||e)),zt=()=>{y.ensureStyles?.(),y.injectChunkStyles?.("lv-kit-ba-store",Qr)};zt();async function mr(n,e){try{let o=(await U("/api/block/getBlockKramdown",{id:n}))?.data?.kramdown;if(typeof o=="string"&&o.trim())return o.replace(/\{:[^}]*\}\s*$/g,"").trim()}catch{}if(e)return se(e);let t=H(n);return se(t)}function yr(n,e){if(!n||typeof n!="string")return"";let t=[],r=l=>(t.push(l),`@@LV_TOKEN_${t.length-1}@@`),o=n.replace(/(`[^`]+`|\$[^\$]+\$)/g,r);o=o.replace(/(!?\[[^\]]*\]\([^)]+\))/g,r),o=o.replace(/(\(\([0-9a-z\-]+(?:\s+["'][^"']*["'])?\)\))/g,r);let a=e(o);for(let l=t.length-1;l>=0;l--)a=a.replace(`@@LV_TOKEN_${l}@@`,t[l]??"");return a}let et=[{id:"paragraph",name:"普通正文",glyph:"¶",shortcut:"0",category:"basic",description:"常规段落文本，清除标题与列表符号",formatMarkdown:n=>n},{id:"task",name:"待办任务",glyph:"☑",shortcut:"T",category:"basic",description:"带复选框的任务清单项 (* [ ])",formatMarkdown:n=>`* [ ] ${n}`},{id:"list",name:"无序列表",glyph:"•",shortcut:"U",category:"basic",description:"圆点项目符号无序列表 (*)",formatMarkdown:n=>`* ${n}`},{id:"ordered-list",name:"有序列表",glyph:"1.",shortcut:"O",category:"basic",description:"递增数字顺序列表 (1.)",formatMarkdown:n=>`1. ${n}`},{id:"h1",name:"一级标题",glyph:"H1",shortcut:"1",category:"heading",description:"最高级别大纲章节标题 (#)",formatMarkdown:n=>`# ${n}`},{id:"h2",name:"二级标题",glyph:"H2",shortcut:"2",category:"heading",description:"核心分区次级标题 (##)",formatMarkdown:n=>`## ${n}`},{id:"h3",name:"三级标题",glyph:"H3",shortcut:"3",category:"heading",description:"小节与知识点标题 (###)",formatMarkdown:n=>`### ${n}`},{id:"h4",name:"四级标题",glyph:"H4",shortcut:"4",category:"heading",description:"细分小标题 (####)",formatMarkdown:n=>`#### ${n}`},{id:"h5",name:"五级标题",glyph:"H5",shortcut:"5",category:"heading",description:"五级辅助段标 (#####)",formatMarkdown:n=>`##### ${n}`},{id:"h6",name:"六级标题",glyph:"H6",shortcut:"6",category:"heading",description:"六级末级段标 (######)",formatMarkdown:n=>`###### ${n}`},{id:"quote",name:"引述高亮",glyph:"❝",shortcut:"Q",category:"container",description:"带侧边线的引文/重点批注块 (>)",formatMarkdown:n=>n.split(/\r?\n/).map(e=>e.trim()?`> ${e}`:">").join(`
`)},{id:"callout",name:"提示块",glyph:"💡",shortcut:"N",category:"container",description:"带高亮背景与图标的提示容器 (> [!NOTE])",formatMarkdown:n=>`> [!NOTE]
> ${n}`},{id:"code",name:"代码块",glyph:"</>",shortcut:"C",category:"container",description:"等宽代码高亮容器 (```)",formatMarkdown:n=>"```\n"+n+"\n```"},{id:"math",name:"数学公式",glyph:"∑",shortcut:"M",category:"container",description:"LaTeX 块级居中数学公式 ($$)",formatMarkdown:n=>`$$
`+n+`
$$`},{id:"superblock",name:"超级块",glyph:"⊞",shortcut:"S",category:"container",description:"将块包装为超级块布局容器 ({{{ ... }}})",formatMarkdown:n=>`{{{
${n}
}}}`}];function hr(n){if(!n||typeof n!="string")return"";let e=n.replace(/\{:[^}]*\}\s*$/g,"").trim(),t=e.match(/^\{\{\{(?:row|col)?\s*\r?\n([\s\S]*?)\r?\n\}\}\}$/);if(t)return Ut((t[1]??"").trim());let r=e.match(/^```[^\r\n]*\r?\n([\s\S]*?)\r?\n?```$/);if(r)return(r[1]??"").trim();let o=e.match(/^\$\$[\s\r\n]*([\s\S]*?)[\s\r\n]*\$\$$/);return o?(o[1]??"").trim():(/^>\s*/m.test(e)&&(e=e.replace(/^>\s*\[![^\]]+\]\s*\r?\n?/i,""),e=e.split(/\r?\n/).map(a=>a.replace(/^>\s?/,"")).join(`
`).trim()),e=e.replace(/^([-*+]\s*\[[ xX]\]\s*)/,""),e=e.replace(/^([-*+]\s+)/,""),e=e.replace(/^(\d+\.\s+)/,""),e=e.replace(/^(#{1,6}\s+)/,""),e.trim())}function vr(n,e){if(n){let t=n.getAttribute("data-type"),r=n.getAttribute("data-subtype");if(t==="NodeSuperBlock")return"superblock";if(t==="NodeHeading")return r&&/^h[1-6]$/i.test(r)?r.toLowerCase():"h1";if(t==="NodeCallout")return"callout";if(t==="NodeBlockquote")return"quote";if(t==="NodeCodeBlock")return"code";if(t==="NodeMathBlock")return"math";let o=n.closest('[data-type="NodeListItem"]');if(o){let a=o.getAttribute("data-subtype");if(o.classList.contains("protyle-action--task")||!!o.querySelector(".protyle-action--task")||a==="t"||n.classList.contains("protyle-action--task"))return"task";if(a==="o")return"ordered-list";if(a==="u")return"list"}}if(e){let t=e.replace(/\{:[^}]*\}\s*$/g,"").trim();if(/^\{\{\{(?:row|col)?\s*\r?\n/.test(t))return"superblock";if(/^```/.test(t))return"code";if(/^\$\$/.test(t))return"math";if(/^>\s*\[!/i.test(t))return"callout";if(/^>\s*/.test(t))return"quote";if(/^#{1,6}\s+/.test(t)){let r=t.match(/^(#{1,6})/);return`h${r&&r[1]?r[1].length:1}`}if(/^[-*+]\s*\[[ xX]\]/.test(t))return"task";if(/^\d+\.\s+/.test(t))return"ordered-list";if(/^[-*+]\s+/.test(t))return"list"}return"paragraph"}async function Zt(n,e,t){let r=et.find(a=>a.id===e);if(!r)return!1;let o=t?.showMessageFn||((a,l,s)=>{try{c.siyuan?.showMessage?.(a,l,s)}catch{}});try{let a=H(n);if(ae(n,a))return o("当前文档处于只读状态，已拦截块类型转换",2e3,"info"),!1;let l=a?.closest?.('[data-type="NodeListItem"]'),s=a?.closest?.('[data-type="NodeList"]'),f=["task","list","ordered-list"].includes(e),u=n,p=!1;if(l){let x=s?Array.from(s.querySelectorAll(':scope > [data-type="NodeListItem"]')):[];f?u=l.getAttribute("data-node-id")||n:x.length<=1&&s?u=s.getAttribute("data-node-id")||n:(u=l.getAttribute("data-node-id")||n,p=!0)}let _="";if(t?.readMarkdownFn?_=await t.readMarkdownFn(u):_=await pt(u,a),Wt(a,_)===e)return o(`当前块已经是【${r.name}】`,1800,"info"),!0;let S=Ut(_);!S&&a&&(S=se(a));let I=r.formatMarkdown(S),w={},B=async x=>{if(!x)return{};if(t?.getBlockAttrsFn)try{return await t.getBlockAttrsFn(x)||{}}catch{return{}}try{let L=await U("/api/attr/getBlockAttrs",{id:x});if(L&&L.code===0&&L.data)return{...L.data}}catch{}return{}},M=l?.getAttribute?.("data-node-id")||"",J=new Set;u&&u!==n&&u!==M&&(J.add(u),Object.assign(w,await B(u))),M&&!J.has(M)&&(J.add(M),Object.assign(w,await B(M))),n&&!J.has(n)&&(J.add(n),Object.assign(w,await B(n)));let P=x=>{if(!(!x||!x.attributes))for(let L of Array.from(x.attributes))(L.name.startsWith("custom-")||["bookmark","name","alias","memo","style"].includes(L.name))&&!w[L.name]&&L.value&&(w[L.name]=L.value)};if(P(l),a!==l&&P(a),l&&a===l&&l.children)for(let x=0;x<l.children.length;x++){let L=l.children[x];if(L?.getAttribute?.("data-type")==="NodeParagraph"){P(L);break}}let E={};for(let[x,L]of Object.entries(w))x!=="id"&&x!=="updated"&&L!=null&&L!==""&&(E[x]=String(L));let C=u;if(p&&s){let x=s.getAttribute("data-node-id")||"",z=(await U("/api/block/insertBlock",{previousID:x,dataType:"markdown",data:I}))?.data?.[0]?.doOperations?.[0]?.id;if(z)C=z,await U("/api/block/deleteBlock",{id:u});else throw new Error("抽离列表项插入新块失败")}else t?.updateBlockFn?await t.updateBlockFn("markdown",I,u):await U("/api/block/updateBlock",{id:u,dataType:"markdown",data:I}),C=u;if(Object.keys(E).length>0)if(t?.setBlockAttrsFn)try{await t.setBlockAttrsFn(C,E)}catch{}else try{await U("/api/attr/setBlockAttrs",{id:C,attrs:E})}catch{}return o(`已将块转换为【${r.name}】`,1800,"info"),!0}catch(a){return o(`转换块类型失败: ${Xt(a,"未知原因")}`,2200,"error"),!1}}let tt=null;function Tn(n,e,t,r){if(typeof i>"u")return()=>{};if(tt){try{tt()}catch{}tt=null}let o=i.getElementById("lv-block-type-picker-root");if(o)try{typeof o.__lvClose=="function"?o.__lvClose():o.remove()}catch{}let a=H(n)||(e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:null),l=e&&typeof e.getBoundingClientRect=="function"?e:a,s=Wt(a),f=typeof c<"u"&&(c.innerWidth<=640||We()),u=i.createElement("div");u.id="lv-block-type-picker-root",u.style.cssText=`
        position: fixed;
        inset: 0;
        z-index: var(--lv-z-pop,1000);
        pointer-events: none;
    `;let p=i.createElement("div");p.className="lv-block-type-picker b3-menu",p.setAttribute("role","dialog"),p.setAttribute("aria-label","转换块类型"),p.style.cssText=`
        position: fixed;
        z-index: calc(var(--lv-z-pop,1000) + 1);
        pointer-events: auto;
        width: ${f?"min(92vw, 360px)":"340px"};
        max-height: min(85vh, 520px);
        max-height: min(85dvh, 520px);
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
    `,u.appendChild(p);let _=i.createElement("div");_.style.cssText=`
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px 8px;
        border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
        background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 4%, var(--b3-theme-surface, #fff));
    `;let A=i.createElement("div");A.style.cssText="display: flex; align-items: center; gap: 6px; font-weight: 600; font-size: 13px;",A.innerHTML='<span style="font-size: 14px;">🔄</span><span>转换块类型</span>';let S=i.createElement("button");S.type="button",S.style.cssText=`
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
    `,S.innerHTML="✕",S.addEventListener("click",()=>C()),_.appendChild(A),_.appendChild(S),p.appendChild(_);let I=i.createElement("div");I.style.cssText="padding: 8px 12px 6px;";let w=i.createElement("input");w.type="text",w.placeholder=f?"过滤块类型…":"过滤类型或按快捷键 (0~6, T, U, Q, C...)",w.style.cssText=`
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
    `,w.addEventListener("focus",()=>{w.style.borderColor="var(--b3-theme-primary, #6366f1)"}),w.addEventListener("blur",()=>{w.style.borderColor="var(--b3-theme-surface-lighter, rgba(0,0,0,0.15))"}),I.appendChild(w),p.appendChild(I);let B=i.createElement("div");B.style.cssText=`
        flex: 1;
        overflow-y: auto;
        padding: 4px 8px 8px;
        display: flex;
        flex-direction: column;
        gap: 2px;
    `,p.appendChild(B);let M=T=>{let v=T.target;ze(p,v)||C()},J=null,P=null,E=!1,C=()=>{if(!E){if(E=!0,tt===C&&(tt=null),P!==null){try{nt(P)}catch{}P=null}if(J!==null){try{rt(J)}catch{}J=null}try{u.remove()}catch{}c.removeEventListener("keydown",Z,!0),c.removeEventListener("scroll",L,!0),c.removeEventListener("resize",L,!0),c.visualViewport?.removeEventListener?.("resize",L),i.removeEventListener("pointerdown",M,!0)}};u.__lvClose=C,tt=C;let x=()=>{if(f){let we=c.visualViewport,Le=c.innerHeight||800,Y=we?Math.max(0,Math.round(Le-(we.height+(we.offsetTop||0)))):0;p.style.top="auto",p.style.bottom=`calc(max(16px, env(safe-area-inset-bottom, 16px)) + ${Y}px)`,p.style.maxHeight=we?`${Math.max(200,Math.round(we.height*.72))}px`:"72dvh",p.style.left="50%",p.style.transform="translateX(-50%)";return}if(!l){p.style.top="50%",p.style.left="50%",p.style.transform="translate(-50%, -50%)";return}let T=l.getBoundingClientRect(),v=c.innerWidth||1200,N=c.innerHeight||800,ne=Math.max(240,Math.min(360,Number(p.offsetWidth)||340)),Q=Math.max(180,Math.min(Math.round(N*.85),Number(p.offsetHeight)||360)),re=T.bottom+6;re+Q>N-12&&(T.top-Q-6>=12?re=T.top-Q-6:re=Math.max(12,N-Q-12));let ee=T.left+ne>v-12?T.right-ne:T.left,ge=Math.max(12,Math.min(v-ne-12,ee));p.style.transform="",p.style.top=`${Math.round(re)}px`,p.style.left=`${Math.round(ge)}px`},L=T=>{if(!(T&&T.type==="scroll"&&T.target&&ze(p,T.target))){if(T?.type==="resize"){if(f){x();return}C();return}if(!l||l.isConnected===!1||typeof je!="function"){C();return}J===null&&(J=je(()=>{if(J=null,!!p.isConnected){try{let v=l.getBoundingClientRect(),N=c.innerHeight||800;if(!v||v.width<=0||v.height<=0||v.bottom<0||v.top>N){C();return}}catch{C();return}x()}}))}};i.addEventListener("pointerdown",M,!0);let z=async T=>{C(),t?await t(T):await Zt(n,T,r)},R=[...et],V=0,K=()=>{B.innerHTML="";let T=w.value.trim().toLowerCase();if(T?R=et.filter(N=>N.name.toLowerCase().includes(T)||N.description.toLowerCase().includes(T)||N.shortcut.toLowerCase()===T||N.id.toLowerCase().includes(T)):R=[...et],R.length===0){let N=i.createElement("div");N.style.cssText="text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 12px; padding: 24px 0;",N.textContent="未找到匹配的块类型",B.appendChild(N);return}let v="";R.forEach((N,ne)=>{if(!T&&N.category!==v){v=N.category;let Y=i.createElement("div");Y.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #64748b);
                    padding: 6px 6px 2px;
                    letter-spacing: 0.5px;
                `,Y.textContent=N.category==="basic"?"基础正文与列表":N.category==="heading"?"大纲层级标题":"结构容器与公式",B.appendChild(Y)}let Q=i.createElement("button");Q.type="button",Q.className="lv-morph-item",Q.setAttribute("data-morph-type",N.id);let re=N.id===s,q=ne===V;Q.style.cssText=`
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
            `,Q.addEventListener("mouseenter",()=>{V=ne,ce()}),Q.addEventListener("click",Y=>{Y.preventDefault(),Y.stopPropagation(),z(N.id)});let ee=i.createElement("span");ee.style.cssText=`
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
            `,ee.textContent=N.glyph,Q.appendChild(ee);let ge=i.createElement("div");ge.style.cssText="display: flex; flex-direction: column; flex: 1; min-width: 0; gap: 1px;";let we=i.createElement("span");we.style.cssText="font-size: 12px; font-weight: 600; line-height: 1.2;",we.textContent=N.name;let Le=i.createElement("span");if(Le.style.cssText="font-size: 11px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;",Le.textContent=N.description,ge.appendChild(we),ge.appendChild(Le),Q.appendChild(ge),re){let Y=i.createElement("span");Y.style.cssText=`
                    font-size: 10px;
                    padding: 1px 5px;
                    border-radius: 4px;
                    background: color-mix(in srgb, #10b981 16%, transparent);
                    color: #059669;
                    font-weight: 600;
                `,Y.textContent="当前",Q.appendChild(Y)}else if(!f&&N.shortcut){let Y=i.createElement("span");Y.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #94a3b8);
                    border: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.12));
                    border-radius: 4px;
                    padding: 0 4px;
                    line-height: 1.4;
                    background: var(--b3-theme-background, #f1f5f9);
                `,Y.textContent=N.shortcut,Q.appendChild(Y)}B.appendChild(Q)})},ce=()=>{B.querySelectorAll(".lv-morph-item").forEach((v,N)=>{let ne=N===V;v.style.borderColor=ne?"var(--b3-theme-primary, #6366f1)":"transparent",v.style.background=ne?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 8%, var(--b3-theme-surface))":"transparent",ne&&v.scrollIntoView({block:"nearest"})})};w.addEventListener("input",()=>{V=0,K()});let Z=T=>{if(!(T.isComposing||T.keyCode===229)){if(T.key==="Escape"){T.preventDefault(),T.stopPropagation(),C();return}if(!T.ctrlKey&&!T.altKey&&!T.metaKey&&i.activeElement!==w){let v=T.key.toUpperCase(),N=et.find(ne=>ne.shortcut===v);if(N){T.preventDefault(),T.stopPropagation(),z(N.id);return}}if(T.key==="ArrowDown"){T.preventDefault(),R.length>0&&(V=(V+1)%R.length,ce());return}if(T.key==="ArrowUp"){T.preventDefault(),R.length>0&&(V=(V-1+R.length)%R.length,ce());return}if(T.key==="Enter"){T.preventDefault();let v=R[V];v&&z(v.id);return}}};return c.addEventListener("keydown",Z,!0),c.addEventListener("scroll",L,!0),c.addEventListener("resize",L,!0),c.visualViewport?.addEventListener?.("resize",L,{passive:!0}),i.body.appendChild(u),K(),x(),P=Te(()=>{if(P=null,!E)try{w.focus()}catch{}},30),C}let Cn=["custom-task-horizon-attr-host-owner","custom-task-horizon-attr-host-updated-at","custom-task-horizon-lifecycle","custom-task-complete-at","custom-completion-time","custom-lv-occasion-id","custom-lv-event-id","custom-lv-checkin","custom-checkin-id"].join("|"),xr=new RegExp(`\\s+(?:data-node-id|${Cn})=(?:"[^"]*"|'[^']*')`,"gi"),kr=new RegExp(`\\b(?:id|${Cn})=(?:"[^"]*"|'[^']*')`,"gi"),wr=n=>n.replace(/<[^>]+>/g,e=>e.replace(xr,"")),Ln=(n,e=!1)=>{let t=n.replace(/\{:[^}]*\}\s*$/g,"").trim(),r=e?kr:/\bid="[^"]*"/g;return t=t.replace(/\{:([^}]*)\}/g,(o,a)=>{let l=String(a||"").replace(r,"").replace(/\s{2,}/g," ").trim();return l?`{: ${l}}`:""}).trim(),t},en=async(n,e,t=!1,r=!1)=>{try{let l=(await U("/api/block/getBlockKramdown",{id:n}))?.data?.kramdown;if(typeof l=="string"&&l.trim()){let s=l.replace(/\{:[^}]*\}\s*$/g,"").trim();if(t&&(s=Ln(l,r)),s)return s}}catch{}if(e&&typeof e.cleanText=="string"&&e.cleanText.trim())return e.cleanText.trim();let o=H(n);return se(o)},_n=()=>{[{id:"focus-block",group:"native",label:"聚焦当前块（沉浸专注）",subtitle:"作为临时根文档展开，沉浸编辑当前分支",glyph:"🔍",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","paragraph","quote","code"],execute:async e=>{try{let t=c;t.siyuan?.ws?.send&&t.siyuan.ws.send("openFileById",{id:e,mode:0});let r=H(e);r&&(typeof r.scrollIntoView=="function"&&r.scrollIntoView({behavior:"smooth",block:"center"}),gr(r)),d("已聚焦定位当前块",1800,"info","块助手")}catch{d("聚焦失败",2e3,"error","块助手")}}},{id:"copy-embed-ref",group:"native",label:"复制为嵌入块",subtitle:"生成 {{blockID}} 动态嵌入块语法",glyph:"📦",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["paragraph","heading","table"],execute:async(e,t,r)=>{let o=r&&r.length>1?r:[e],a=o.map(s=>`{{${s}}}`).join(`
`);await Ie(a)?d(o.length>1?`已批量复制 ${o.length} 个嵌入块语法`:"已复制嵌入块语法 {{id}}",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"toggle-fold-block",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题与列表块可用，严禁向引述/段落写入脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","list"],excludedBlockKinds:["quote","paragraph","code","table","math"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&(e?.blockKind==="heading"||e?.blockKind==="list"||e?.blockKind==="task"||e?.blockKind==="ordered-list"),execute:async e=>{try{let t=H(e);if(ae(e,t)){d("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let o=t?.getAttribute("data-fold")==="1"||t?.getAttribute("fold")==="1"?"0":"1";await U("/api/attr/setBlockAttrs",{id:e,attrs:{fold:o}}),d(o==="1"?"已收起当前分支":"已展开当前分支",1800,"info","块助手")}catch(t){d(`折叠切换失败: ${t?.message||"未知原因"}`,2e3,"error","块助手")}}},{id:"morph-block-type",group:"native",label:"转换块类型",subtitle:"一键在段落/标题 H1–H6/无序·有序·待办列表/引述/代码块/超级块间切换",glyph:"🔄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["paragraph","task","heading","list","quote","math","superblock"],excludedBlockKinds:["table","code"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&e?.blockKind!=="table"&&e?.blockKind!=="code",execute:async e=>{let t=H(e);if(ae(e,t)){d("当前文档处于只读状态，已拦截块类型转换",1800,"info","块助手");return}let r=typeof i<"u"?i.querySelector(`#lv-shared-block-capsule[data-block-id="${e}"] .lv-shared-ba-capsule__trigger`):null,o=r&&r.isConnected!==!1?r:t;Tn(e,o,async a=>{await Zt(e,a)})}},{id:"native-move-up",group:"organization",label:"上移一块（同级排序）",subtitle:"将当前块向上移动一行，重新编排顺序",glyph:"⬆️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let t=H(e);if(ae(e,t)){d("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let r=t?.previousElementSibling,o=r?.getAttribute("data-node-id");if(t&&r&&o){let a=r.previousElementSibling?.getAttribute("data-node-id")||"",l=t.parentElement?.closest("[data-node-id]"),s=t.closest(".protyle")?.querySelector(".protyle-title"),f=t.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",u=l?.getAttribute("data-node-id")||s?.getAttribute("data-node-id")||f,p=await U("/api/block/moveBlock",{id:e,previousID:a,parentID:u});if(p?.code!==0){d(`上移失败: ${p?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已上移当前块",1500,"info","块助手")}else d("已处于同级最上方",1500,"info","块助手")}catch(t){d(`上移失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-move-down",group:"organization",label:"下移一块（同级排序）",subtitle:"将当前块向下移动一行，重新编排顺序",glyph:"⬇️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let t=H(e);if(ae(e,t)){d("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let r=t?.nextElementSibling,o=r?.getAttribute("data-node-id");if(t&&r&&o){let a=t.parentElement?.closest("[data-node-id]"),l=t.closest(".protyle")?.querySelector(".protyle-title"),s=t.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",f=a?.getAttribute("data-node-id")||l?.getAttribute("data-node-id")||s,u=await U("/api/block/moveBlock",{id:e,previousID:o,parentID:f});if(u?.code!==0){d(`下移失败: ${u?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已下移当前块",1500,"info","块助手")}else d("已处于同级最下方",1500,"info","块助手")}catch(t){d(`下移失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-clone-block",group:"organization",label:"原地克隆副本",subtitle:"紧随当前块下方通过 dom 路径复制插入相同副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{if(ae(e)){d("当前文档处于只读状态，已拦截克隆写入",1800,"info","块助手");return}let t="";try{let a=(await U("/api/block/getBlockDOM",{id:e}))?.data?.dom;typeof a=="string"&&a.trim()&&(t=wr(a))}catch{}if(t&&(await U("/api/block/insertBlock",{dataType:"dom",data:t,previousID:e})).code===0){d("已原地克隆副本 (dom)",1800,"info","块助手");return}let r="";try{let a=(await U("/api/block/getBlockKramdown",{id:e}))?.data?.kramdown;typeof a=="string"&&a.trim()&&(r=Ln(a,!0))}catch{}if(!r){let o=H(e);r=se(o)}if(r){let o=await U("/api/block/insertBlock",{dataType:"markdown",data:r,previousID:e});if(o?.code!==0){d(`克隆失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已原地克隆副本",1800,"info","块助手")}else d("未能提取块内容进行克隆",2e3,"error","块助手")}catch(t){d(`克隆失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"copy-block-ref",group:"clipboard",label:"复制块引用",subtitle:"生成 ((id '锚文本')) 语法，多选时输出多行引用",glyph:"🔗",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["heading","paragraph","table"],execute:async(e,t,r)=>{let o=r&&r.length>1?r:[e],a=[];for(let s of o){let f=H(s),u=(se(f).split(`
`)[0]||"").trim().slice(0,24).replace(/'/g,"’").replace(/\)\)/g,") )");a.push(u?`((${s} '${u}'))`:`((${s}))`)}await Ie(a.join(`
`))?d(o.length>1?`已批量复制 ${o.length} 个块引用`:"已复制块引用",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-plain-text",group:"clipboard",label:"复制纯文本",subtitle:"剥离 Markdown 语法标记，提取干净文本至剪贴板",glyph:"📋",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["code","paragraph"],execute:async(e,t,r)=>{let o=r&&r.length>1?r:[e],a=[];for(let s of o){let f=H(s),u=se(f);u&&a.push(u)}if(a.length===0){d("当前块无纯文本内容可复制（图片块请使用块引用或遮挡制卡）",2200,"info","块助手");return}await Ie(a.join(`

`))?d(o.length>1?`已批量复制 ${a.length} 个块的纯文本`:"已复制纯文本",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-block-id",group:"clipboard",label:"复制纯块 ID",subtitle:"提取思源标准 22 位唯一块标识符至剪贴板",glyph:"🆔",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,execute:async(e,t,r)=>{let o=r&&r.length>1?r:[e];await Ie(o.join(`
`))?d(o.length>1?`已复制 ${o.length} 个块 ID`:`已复制块 ID: ${e}`,1800,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-block-content",group:"clipboard",label:"复制 Markdown",subtitle:"获取干净 Markdown（剥离尾行 IAL）写入剪贴板，只读文档安全可用",glyph:"📄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!0,installed:!0,isAvailable:e=>!e?.isDocument,execute:async(e,t)=>{try{let r=await en(e,t);if(!r){d("当前块无内容可复制",1800,"info","块助手");return}await Ie(r)?d("已复制 Markdown",1800,"info","块助手"):d("复制失败",2e3,"error","块助手")}catch(r){d(`复制 Markdown 失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"cut-block",group:"organization",label:"剪切块",subtitle:"先安全复制干净 Markdown 至剪贴板，确认成功后才移除当前块",glyph:"✂️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,t)=>{try{let r=H(e);if(ae(e,r)){d("当前文档处于只读状态，已拦截剪切操作",1800,"info","块助手");return}let o=await en(e,t,!0);if(!o){d("未能提取块内容，已保留原块",2e3,"info","块助手");return}if(!await Ie(o)){d("剪切失败：剪贴板写入未成功，已保留原块",2200,"error","块助手");return}let l=Ct(r,"剪切");if(!l)return;let s=await U("/api/block/getBlockDOM",{id:e}),f=String(s?.data?.dom||"").trim();if(!f){d("未能获取块内容，已保留原块",2200,"error","块助手");return}let u=Tt(r,l);if(!u){d("无法定位父块，已取消剪切",2200,"error","块助手");return}Me(),ke(!1),bt(".lv-bam");let p=pn({blockID:e,dom:f,parentID:u,previousID:At(r?.previousElementSibling||null),nextID:At(r?.nextElementSibling||null)});l.transaction(p.doOperations,p.undoOperations),d("已剪切当前块（Ctrl+Z 可撤销）",2200,"info","块助手")}catch(r){d(`剪切失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"duplicate-block",group:"organization",label:"制作副本",subtitle:"剥离旧块 ID 属性并在下方插入干净 Markdown 副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,t)=>{try{let r=H(e);if(ae(e,r)){d("当前文档处于只读状态，已拦截制作副本",1800,"info","块助手");return}let o=await en(e,t,!0,!0);if(!o){d("未能提取块内容进行复制",2e3,"error","块助手");return}let a=await U("/api/block/insertBlock",{dataType:"markdown",data:o,previousID:e});if(a?.code!==0){d(`制作副本失败: ${a?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已制作块副本",1800,"info","块助手")}catch(r){d(`制作副本失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-above",group:"native",label:"上方插入块",subtitle:"在当前块正上方插入一个空白段落块",glyph:"⤴️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let t=H(e);if(ae(e,t)){d("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let r=Ct(t,"上方插入块");if(!r)return;let o=Tt(t,r),a=String(c?.Lute?.NewNodeID?.()||"").trim();if(!o||!a){d("无法生成插入位置，已取消上方插入",2200,"error","块助手");return}let l=un({newID:a,blockID:e,parentID:o,position:"above"});r.transaction(l.doOperations,l.undoOperations),d("已在上方插入新块（Ctrl+Z 可撤销）",2e3,"info","块助手")}catch(t){d(`上方插入失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-below",group:"native",label:"下方插入块",subtitle:"在当前块正下方插入一个空白段落块",glyph:"⤵️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let t=H(e);if(ae(e,t)){d("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let r=Ct(t,"下方插入块");if(!r)return;let o=Tt(t,r),a=String(c?.Lute?.NewNodeID?.()||"").trim();if(!o||!a){d("无法生成插入位置，已取消下方插入",2200,"error","块助手");return}let l=un({newID:a,blockID:e,parentID:o,position:"below"});r.transaction(l.doOperations,l.undoOperations),d("已在下方插入新块（Ctrl+Z 可撤销）",2e3,"info","块助手")}catch(t){d(`下方插入失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"toggle-block-fold",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题、列表与超级块可用，排除引述/段落避免写脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,preferredBlockKinds:["heading","list","task","ordered-list","superblock"],excludedBlockKinds:["quote","paragraph","code","table","math"],getDynamicLabel:e=>e?.isFolded?"展开子分支":"折叠子分支",isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&["heading","list","task","ordered-list","superblock"].includes(e?.blockKind||"paragraph"),execute:async e=>{try{let t=H(e);if(ae(e,t)){d("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let r=t?.getAttribute("fold")==="1"||t?.getAttribute("data-fold")==="1";try{let o=await U("/api/attr/getBlockAttrs",{id:e});o?.data&&typeof o.data.fold=="string"&&(r=o.data.fold==="1")}catch{}if(r){let o=await U("/api/block/unfoldBlock",{id:e});if(o?.code!==0){d(`展开失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已展开当前块",1600,"info","块助手")}else{let o=await U("/api/block/foldBlock",{id:e});if(o?.code!==0){d(`折叠失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已折叠当前块",1600,"info","块助手")}}catch(t){d(`折叠切换失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"delete-block",group:"native",label:"删除块",subtitle:"安全隐藏悬浮胶囊并调用内核接口删除当前块（只读文档拦截）",glyph:"🗑️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let t=H(e);if(ae(e,t)){d("当前文档处于只读状态，已拦截删除块",1800,"info","块助手");return}let r=Ct(t,"删除块");if(!r)return;let o=await U("/api/block/getBlockDOM",{id:e}),a=String(o?.data?.dom||"").trim();if(!a){d("未能获取块内容，已取消删除",2200,"error","块助手");return}let l=Tt(t,r);if(!l){d("无法定位父块，已取消删除",2200,"error","块助手");return}Me(),ke(!1),bt(".lv-bam");let s=pn({blockID:e,dom:a,parentID:l,previousID:At(t?.previousElementSibling||null),nextID:At(t?.nextElementSibling||null)});r.transaction(s.doOperations,s.undoOperations),d("已删除当前块（Ctrl+Z 可撤销）",2200,"info","块助手")}catch(t){d(`删除块失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"edit-card-qa",group:"study",label:"闪卡制卡 / 属性问答",subtitle:"过 card-entry-gate 校验；属性问答专归闪卡 Alt+Q",glyph:"✏️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",featured:!0,badgeText:"闪卡 · Alt+Q",singleOnly:!0,preferredBlockKinds:["paragraph","quote"],execute:async e=>{let t=c,r=t.xiaolvCards||t.lvCards||t.siyuanCards;if(r&&typeof r.validateCardEntry=="function"){let a=await r.validateCardEntry({blockId:e,type:"edit-card-qa"});if(a&&a.ok===!1){d(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(r&&typeof r.openCardQuestionDialog=="function"){r.openCardQuestionDialog(e);return}le().openMenu(e,H(e)||i.body)}},{id:"make-cloze",group:"study",label:"挖空制卡",subtitle:"单块或多块框选制作挖空闪卡（支持划词挖空、已有 ==高亮== 直入与多块挖空）",glyph:"🎯",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table",execute:async(e,t,r)=>{if(t?.isReadOnly||ae(e)){d("当前文档处于只读状态，已拦截制卡操作",1800,"info","块助手");return}let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards;if(a&&typeof a.makeClozeCard=="function"){await a.makeClozeCard(e,void 0,void 0,r);return}le().openMenu(e,H(e)||i.body)}},{id:"make-occlusion",group:"study",label:"制作遮挡卡",subtitle:"仅含图片块显出，过 card-entry-gate",glyph:"🖼️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",singleOnly:!0,isAvailable:e=>!!e?.hasImage,execute:async e=>{let t=c,r=t.xiaolvCards||t.lvCards||t.siyuanCards;if(r&&typeof r.validateCardEntry=="function"){let a=await r.validateCardEntry({blockId:e,type:"make-occlusion"});if(a&&a.ok===!1){d(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(r&&typeof r.openOcclusionFlow=="function"){r.openOcclusionFlow(e);return}le().openMenu(e,H(e)||i.body)}},{id:"make-superblock-card",group:"study",label:"超级块制卡",subtitle:"选中多块一键合并为超级块闪卡并加入卡组（支持已有超级块直入）",glyph:"🧱",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,t,r)=>{if(t?.isReadOnly||ae(e)){d("当前文档处于只读状态，已拦截制卡操作",1800,"info","块助手");return}let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards;if(a&&typeof a.makeSuperblockCard=="function"){await a.makeSuperblockCard(e,r);return}le().openMenu(e,H(e)||i.body)}},{id:"add-to-deck",group:"study",label:"加入卡组",subtitle:"收录入指定卡组并开启间隔重复复习",glyph:"📚",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!!(e?.isCard||e?.hasCloze||e?.hasQaPattern),execute:async(e,t,r)=>{let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards,l=r&&r.length>1?r:[e];if(a&&typeof a.validateCardEntry=="function"){let f=await a.validateCardEntry({blockId:e,type:"add-to-deck"});if(f&&f.ok===!1){d(f.reason||"已由 card-entry-gate 拦截废卡入组",2200,"info","块助手");return}}if(a&&typeof a.openDeckPicker=="function"){a.openDeckPicker(l);return}le().openMenu(e,H(e)||i.body)}},{id:"remove-from-deck",group:"study",label:"移出卡组",subtitle:"将当前闪卡从复习卡组中移除（保留正文块）",glyph:"📤",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&!!e?.isCard,execute:async(e,t,r)=>{let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards,l=r&&r.length>1?r:[e];if(a&&typeof a.removeCardsFromDeck=="function"){await a.removeCardsFromDeck(l);try{y.lvBlockAssistant?.refreshCapsule?.(e)}catch{}d(l.length>1?`已将 ${l.length} 张卡片移出卡组`:"已将当前闪卡移出卡组",2e3,"info","块助手");return}le().openMenu(e,H(e)||i.body)}},{id:"to-exam-question",group:"study",label:"转为小驴试题",subtitle:"提取至小驴考试制卡与出题工坊",glyph:"📝",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",supportsBatch:!0,preferredBlockKinds:["table","paragraph","code"],execute:async(e,t,r)=>{let o=c,a=o.siyuanExam||o.xiaolvExam||o.lvExam,l=r&&r.length>1?r:[e];if(a&&typeof a.extractToQuiz=="function"){let f=0;for(let u of l){let p=H(u),_=se(p);if(!_)continue;await a.extractToQuiz({text:_,sourceBlockId:u,type:"cloze"})!==!1&&f++}if(f>0){d(l.length>1?`已批量将 ${f} 个块提取至小驴考试制题`:"已提取至小驴考试制题工坊",2200,"info","块助手");return}}le().openMenu(e,H(e)||i.body)}},{id:"exam-ai-generate",group:"study",label:"AI 智能拟题",subtitle:"苏格拉底导学 AI 深度提炼知识点生成测试",glyph:"🧠",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",singleOnly:!0,execute:async e=>{let t=c,r=t.siyuanExam||t.xiaolvExam||t.lvExam;if(r&&typeof r.extractToQuiz=="function"){let a=H(e),l=se(a);if(l&&await r.extractToQuiz({text:l,sourceBlockId:e,type:"qa"})!==!1){d("已交给小驴考试 AI 智能拟题",2200,"info","块助手");return}}le().openMenu(e,H(e)||i.body)}},{id:"to-glean-library",group:"reading",label:"加入拾遗读库",subtitle:"作为精选文献素材存入小驴拾遗剪藏知识库",glyph:"📖",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,preferredBlockKinds:["quote","paragraph"],execute:async e=>{let t=c,r=t.siyuanGlean||t.xiaolvGlean||t.lvGlean,o=H(e),a=se(o);if(r&&typeof r.ingestClip=="function"&&a)try{let s=(a.split(`
`)[0]||"").trim().slice(0,40)||"精选笔记剪藏",f=await r.ingestClip({blockId:e,title:s,summary:a.slice(0,160)});if(f&&f.ok!==!1){d("已成功加入小驴拾遗读库",2200,"info","块助手");return}}catch{}le().openMenu(e,o||i.body)}},{id:"ghostreader-explain",group:"reading",label:"AI 伴读解读",subtitle:"消费 Wave 1B lv-ai-hub.runBlockSkill 深度拆解当前段落",glyph:"✨",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,readOnlySafe:!0,execute:async(e,t)=>{let r=c,o=H(e),a=!o&&typeof i<"u"&&typeof i.querySelectorAll=="function"&&Array.from(i.querySelectorAll(`[data-node-id="${e}"]`)).find(M=>!Re(M)&&!Fe(M))||null,l=t?.cleanText&&t.cleanText.trim()||se(o||a),s=!1,f=null,u=()=>{if(f){try{f.destroy()}catch{}f=null}},p=M=>{if(typeof i>"u"||!i.body)return null;u();try{Ue?.pop?.("lv-block-ai-result-card")}catch{}ft("lv-block-ai-result-card");let J=typeof c<"u"&&(c.innerWidth||1200)<=640,P=i.createElement("div");P.id="lv-block-ai-result-card",P.className="lv-block-ai-result-card",P.setAttribute("role","dialog"),P.style.cssText=`position:fixed;${J?"left:12px;right:12px;width:auto;bottom:max(76px,calc(16px + env(safe-area-inset-bottom,0px)));":"right:24px;bottom:72px;width:min(92vw,420px);"}z-index:var(--lv-z-pop,1000);max-height:70vh;max-height:70dvh;display:flex;flex-direction:column;background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#0f172a);border:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.16));border-radius:14px;box-shadow:0 20px 50px rgba(15,23,42,0.28);overflow:hidden;font-family:var(--b3-font-family,sans-serif);`,P.innerHTML=`
	                          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-bottom:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));background:color-mix(in srgb,var(--b3-theme-primary,#2563eb) 8%,var(--b3-theme-surface));">
	                            <div style="display:flex;align-items:center;gap:6px;min-width:0;">
	                              <span style="font-size:14px;">✨</span>
	                              <strong style="font-size:13.5px;white-space:nowrap;">${W(M.title)}</strong>
	                              <span class="lv-bai-status" style="font-size:10.5px;padding:1px 7px;border-radius:999px;background:${M.isFallbackOrEmpty?"rgba(245,158,11,0.14)":"rgba(16,185,129,0.14)"};color:${M.isFallbackOrEmpty?"var(--lv-ba-warn-text,#b45309)":"var(--lv-ba-ok-text,#047857)"};font-weight:600;white-space:nowrap;">${W(M.statusText)}</span>
	                            </div>
	                            <button type="button" class="lv-bai-close-btn" aria-label="关闭" style="border:none;background:transparent;cursor:pointer;font-size:15px;color:var(--b3-theme-on-surface-light,#64748b);width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;">✕</button>
	                          </div>
	                          <div class="lv-bai-body" style="padding:12px 14px;overflow-y:auto;font-size:12.5px;line-height:1.65;white-space:pre-wrap;word-break:break-word;">${W(M.bodyText)}</div>
	                          <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:10px 14px;border-top:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));">
	                            ${M.onCancel?'<button type="button" class="lv-bai-cancel-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⏹ 取消生成</button>':""}
	                            ${M.isFallbackOrEmpty?'<button type="button" class="lv-bai-settings-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⚙ 配置 AI 模型</button>':""}
	                            ${M.bodyText&&!M.onCancel?'<button type="button" class="lv-bai-copy-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">📋 复制内容</button>':""}
	                            <button type="button" class="lv-bai-done-btn b3-button" style="padding:4px 12px;font-size:11.5px;border-radius:7px;cursor:pointer;background:var(--b3-theme-primary,#2563eb);color:#fff;border:none;">关闭</button>
	                          </div>
	                        `;let E=null,C=()=>{s=!0;try{E?.()}catch{}E=null;try{Ue?.pop?.("lv-block-ai-result-card")}catch{}u();try{M.onCancel?.()}catch{}try{P.remove()}catch{}};return typeof Ue?.push=="function"&&(E=Ue.push({id:"lv-block-ai-result-card",type:"dialog",layer:"modal",dismiss:()=>(C(),!0)})),P.querySelector(".lv-bai-close-btn")?.addEventListener("click",C),P.querySelector(".lv-bai-done-btn")?.addEventListener("click",C),P.querySelector(".lv-bai-cancel-btn")?.addEventListener("click",()=>{try{M.onCancel?.()}catch{}}),P.querySelector(".lv-bai-copy-btn")?.addEventListener("click",()=>{Ie(M.bodyText).then(x=>{x&&d("已复制 AI 伴读内容",1600,"info","块助手")})}),P.querySelector(".lv-bai-settings-btn")?.addEventListener("click",()=>{C(),Gn("ai")}),i.body.appendChild(P),{card:P,bodyEl:P.querySelector(".lv-bai-body"),statusEl:P.querySelector(".lv-bai-status")}};if(!l){p({title:"AI 伴读解读",statusText:"无正文内容",bodyText:"当前选中的块暂未提取到可解读的正文文本（如纯图片或空块），请在包含文字的段落或标题块中使用「AI 伴读解读」。",isFallbackOrEmpty:!0});return}let _=r.__LV_AI_HUB__||(typeof globalThis<"u"?globalThis.__LV_AI_HUB__:null)||Yn();if(!_||typeof _.runBlockSkill!="function"){p({title:"AI 伴读解读",statusText:"未配置中枢",bodyText:"尚未检测到可用的在线 AI 模型配置。请前往「小驴罗盘 → ⚙ 设置 → 🤖 AI 调度中枢」配置思源智能体、自填密钥或本地 Ollama。",isFallbackOrEmpty:!0});return}let A=typeof AbortController<"u"?new AbortController:null,S=!1,I="",w=()=>{S=!0,u();try{A?.abort(new DOMException("User cancelled","AbortError"))}catch{A?.abort()}s||p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0})},B=p({title:"AI 伴读解读",statusText:"伴读分析中",bodyText:"",isFallbackOrEmpty:!1,onCancel:w});B?.bodyEl&&(f=Un(B.bodyEl,{scenario:"socratic",compact:!0,title:"✨ 正在通过全生态 AI 调度中枢拆解当前段落",cancelLabel:!1,signal:A?A.signal:void 0,onCancel:w}));try{let M=await _.runBlockSkill({blockId:e,blockType:o?.getAttribute("data-type")||"NodeParagraph",skillId:"ghostreader-explain",focusBlockContent:l,sourcePlugin:"siyuan-glean",signal:A?A.signal:void 0,onChunk:E=>{!E||s||S||A?.signal?.aborted||(u(),I+=E,B?.statusEl&&(B.statusEl.textContent="流式生成中"),B?.bodyEl&&(B.bodyEl.textContent=I))}});if(u(),s||S||A?.signal?.aborted||M?.outcome?.cancelReason||M?.meta?.errorReason==="aborted"){!s&&!S&&p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}let P=((Array.isArray(M?.blocks)?M.blocks.find(E=>E&&typeof E.text=="string"&&E.text.trim()):null)?.text||I||M?.headline||"").trim();if(M?.state==="done"&&P){let E=M?.meta?.model||M?.meta?.provider||"AI 已完成";p({title:"AI 伴读解读",statusText:String(E),bodyText:P,isFallbackOrEmpty:!1})}else{let E=`当前未配置可用在线 AI 模型（或处于离线状态），以下为未落盘的本地启发式参考提要：

`+(P||"暂未生成解读内容，请在「AI 调度中枢」完成模型配置后重试。");p({title:"AI 伴读解读",statusText:"未配置/离线",bodyText:E,isFallbackOrEmpty:!0})}}catch(M){if(u(),s)return;if(S||A?.signal?.aborted){p({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}p({title:"AI 伴读解读",statusText:"调用失败",bodyText:`AI 伴读未能完成（${Xt(M,"请检查模型配置或网络连接")}）。可点击下方「⚙ 配置 AI 模型」检查渠道设置。`,isFallbackOrEmpty:!0})}}},{id:"capture-quote-common",group:"reading",label:"存为金句资产",subtitle:"调用 common.captureQuote 沉淀为常用模块台账",glyph:"💡",sourceType:"ecosystem",sourcePlugin:"小驴常用",sourcePluginId:"xiaolv-common",requiresPlugin:"xiaolv-common",preferredBlockKinds:["quote","paragraph"],execute:async e=>{let t=c,r=t.xiaolvCommon||t.lvCommon,o=H(e),a=se(o);if(r&&typeof r.captureQuote=="function"&&a)try{await r.captureQuote({quote:a,sourceBlockId:e}),d("已通过 captureQuote 将金句存入小驴常用语资产库",2200,"info","块助手");return}catch{}le().openMenu(e,o||i.body)}},{id:"contacts-interaction",group:"reading",label:"记一笔人脉互动",subtitle:"搜索联系人并经用户显式确认后记入互动记录",glyph:"👤",sourceType:"ecosystem",sourcePlugin:"小驴人脉",sourcePluginId:"siyuan-contacts",requiresPlugin:"siyuan-contacts",execute:async e=>{let t=c,r=t.siyuanContacts||t.xiaolvContacts||t.lvContacts,o=H(e),a=se(o);if(r&&typeof r.searchPeople=="function"&&a)try{let s=a.slice(0,24).replace(/[\r\n\t]/g," ").trim(),f=await r.searchPeople(s);if(f&&f.length>0&&typeof r.recordInteraction=="function"){let u=f[0];if(!await Rt("确认记入人脉互动",`是否为「${u.name}」记入一条关联互动记录？（严禁未经确认静默写入）`)){d("已取消写入人脉互动",1600,"info","块助手");return}let _=I=>String(I).padStart(2,"0"),A=new ie,S=`${A.getFullYear()}-${_(A.getMonth()+1)}-${_(A.getDate())}`;await r.recordInteraction([u.docId],{ref:`((${e}))`,note:a.slice(0,120),date:S}),d(`小驴人脉：已为「${u.name}」记入一笔互动记录`,2400,"info","块助手");return}}catch{}le().openMenu(e,o||i.body)}},{id:"bind-checkin-item",group:"time",label:"设为打卡项",subtitle:"双向绑定笔记锚点，纳入每日打卡习惯追踪",glyph:"⏱️",sourceType:"ecosystem",sourcePlugin:"小驴打卡",sourcePluginId:"siyuan-checkin",requiresPlugin:"siyuan-checkin",supportsBatch:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let t=c,r=t.siyuanCheckin||t.xiaolvCheckin||t.lvCheckin,o=H(e),a=se(o);if(r&&typeof r.createItemFromBlock=="function"&&a)try{let s=(a.split(`
`)[0]||"").trim().slice(0,40)||"笔记打卡",f=!!(o?.closest('[data-type="NodeListItem"][data-subtype="t"]')||o?.classList.contains("protyle-action--task"));await r.createItemFromBlock({blockId:e,name:s,icon:"⏱️",priority:f?"pinned":"normal"}),d(`已成功绑定打卡项「${s}」`,2200,"info","块助手");return}catch{}le().openMenu(e,o||i.body)}},{id:"add-memo",group:"time",label:"记为日常备忘",subtitle:"沉淀为小驴管家日程（单写，首行 <= 60 字）",glyph:"⏰",sourceType:"ecosystem",sourcePlugin:"小驴管家",sourcePluginId:"siyuan-home",requiresPlugin:"siyuan-home",singleOnly:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let t=c,r=t.siyuanHome||t.xiaolvHome||t.lvHome,o=H(e),a=se(o);if(r&&typeof r.addMemo=="function"&&a)try{let s=(a.split(`
`)[0]||"").trim().slice(0,60),f=_=>String(_).padStart(2,"0"),u=new ie,p=`${u.getFullYear()}-${f(u.getMonth()+1)}-${f(u.getDate())}`;await r.addMemo(s,p),d("已记入小驴管家今日备忘",2200,"info","块助手");return}catch{}le().openMenu(e,o||i.body)}},{id:"copy-code-for-snippet",group:"native",label:"复制代码供雷切",subtitle:"仅对代码块显隐，本地复制代码片段（不触碰 /api/snippet/*）",glyph:"⚡",sourceType:"ecosystem",sourcePlugin:"小驴雷切",sourcePluginId:"siyuan-speed-switch",requiresPlugin:"siyuan-speed-switch",preferredBlockKinds:["code"],isAvailable:e=>e?.blockKind==="code",execute:async e=>{let t=H(e),r=se(t);if(!r){d("当前代码块内容为空",1800,"info","块助手");return}await Ie(r)&&d("已本地复制代码块正文，可在雷切中按需粘贴",2400,"info","块助手")}},{id:"community-mindmap",group:"community",label:"切换思维导图模式",subtitle:"为当前列表/大纲块注入导图属性，以脑图模式展开",glyph:"🧠",sourceType:"community",sourcePlugin:"思维导图",sourcePluginId:"sy-mindmap",requiresPlugin:"mindmap",singleOnly:!0,preferredBlockKinds:["list","heading"],isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="list"||e?.blockKind==="heading"),execute:async e=>{try{if(ae(e)){d("当前文档处于只读状态，已拦截导图切换",1800,"info","块助手");return}let o=(await U("/api/attr/getBlockAttrs",{id:e}))?.data?.["custom-sy-list-mindmap"]==="true"?"false":"true";await U("/api/attr/setBlockAttrs",{id:e,attrs:{"custom-sy-list-mindmap":o}}),d(o==="true"?"已开启当前块思维导图视图":"已恢复常规大纲排版",1800,"info","块助手")}catch(t){d(`导图切换失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-pangu-spacing",group:"organization",label:"中英文加空格（盘古排版）",subtitle:"规范段落排版，中西文混排自动补齐空格",glyph:"␣",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,t,r)=>{if(ae(e)){d("当前文档处于只读状态，已拦截排版改写",1800,"info","块助手");return}let o=r&&r.length>1?r:[e],a=0;try{for(let l of o){let s=H(l),f=s?.getAttribute("data-type");if(f==="NodeCodeBlock"||f==="NodeMathBlock"||f==="NodeHTMLBlock"||f==="NodeTable")continue;let u=await pt(l,s);if(!u)continue;let p=jt(u,_=>_.replace(/([\u4e00-\u9fa5])([a-zA-Z0-9])/g,"$1 $2").replace(/([a-zA-Z0-9])([\u4e00-\u9fa5])/g,"$1 $2"));p!==u&&(await U("/api/block/updateBlock",{id:l,dataType:"markdown",data:p}),a++)}o.length>1?d(`批量排版完成：已优化 ${a}/${o.length} 个块的中英文空格`,2200,"info","块助手"):a>0?d("排版优化：已补充中英文空格",1800,"info","块助手"):d("当前文本排版已非常规范，无需加空格",1500,"info","块助手")}catch(l){d(`排版失败: ${l?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-convert-punctuation",group:"organization",label:"标点符号全半角纠错",subtitle:"将中文语境中的半角逗号句号自动修正为全角",glyph:"，",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,t,r)=>{if(ae(e)){d("当前文档处于只读状态，已拦截标点改写",1800,"info","块助手");return}let o=r&&r.length>1?r:[e],a=0;try{for(let l of o){let s=H(l),f=s?.getAttribute("data-type");if(f==="NodeCodeBlock"||f==="NodeMathBlock"||f==="NodeHTMLBlock"||f==="NodeTable")continue;let u=await pt(l,s);if(!u)continue;let p=jt(u,_=>_.replace(/([\u4e00-\u9fa5]),/g,"$1，").replace(/([\u4e00-\u9fa5])\./g,"$1。").replace(/([\u4e00-\u9fa5]);/g,"$1；").replace(/([\u4e00-\u9fa5]):/g,"$1："));p!==u&&(await U("/api/block/updateBlock",{id:l,dataType:"markdown",data:p}),a++)}o.length>1?d(`批量纠错完成：已规范化 ${a}/${o.length} 个块的标点符号`,2200,"info","块助手"):a>0?d("已完成标点符号全角规范化",1800,"info","块助手"):d("当前段落标点符号已符合中文规范",1500,"info","块助手")}catch(l){d(`标点纠错失败: ${l?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-database-attr",group:"organization",label:"编辑结构化属性",subtitle:"查看并快速调整当前块的原生自定义属性与标签",glyph:"🏷️",sourceType:"community",sourcePlugin:"属性增强",sourcePluginId:"siyuan-database",requiresPlugin:"database",isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="av"||!!(e?.isAv||e?.hasAv)),execute:async e=>{try{let t=H(e),r=await U("/api/attr/getBlockAttrs",{id:e}),o=Object.keys(r?.data||{}),a=t?.querySelector?.(".protyle-attr");a&&a.click(),d(`当前块包含 ${o.length} 项属性（已聚焦属性栏）`,2200,"info","块助手")}catch{d("查询属性失败",2e3,"error","块助手")}}},{id:"plugin-wordcount",group:"organization",label:"统计当前块与子块字数",subtitle:"计算当前块及所属下级的所有中英文字数与字符数",glyph:"🔢",sourceType:"community",sourcePlugin:"字数统计",sourcePluginId:"siyuan-wordcount",requiresPlugin:"wordcount",supportsBatch:!0,execute:(e,t,r)=>{let o=r&&r.length>1?r:[e],a=0,l=0;for(let s of o){let f=H(s),u=se(f);a+=u.replace(/\s+/g,"").length,l+=(u.match(/[\u4e00-\u9fa5]|[a-zA-Z0-9]+/g)||[]).length}o.length>1?d(`多选字数统计（${o.length} 块）：共 ${a} 字符 · 约 ${l} 词`,2800,"info","块助手"):d(`字数统计：共 ${a} 字符 · 约 ${l} 词`,2400,"info","块助手")}},{id:"plugin-toc-locate",group:"native",label:"在大纲树中高亮定位",subtitle:"在大纲面板中迅速平滑滚动并高亮当前标题项",glyph:"📑",sourceType:"community",sourcePlugin:"浮动大纲",sourcePluginId:"siyuan-plugin-toc",requiresPlugin:"toc",preferredBlockKinds:["heading"],isAvailable:e=>e?.blockKind==="heading",execute:async e=>{let t=typeof e=="string"?e.trim():String(e??"").trim(),r=l=>typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(l):String(l).replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n\f\0]/g,""),a=(l=>{if(!l||typeof i>"u"||typeof i.querySelectorAll!="function")return null;let s=r(l),f=[`.sy__outline [data-node-id="${s}"]`,`.sy__outline [data-id="${s}"]`,`.protyle-outline [data-node-id="${s}"]`,`.protyle-outline [data-id="${s}"]`,`.b3-list--outline [data-node-id="${s}"]`,`.b3-list--outline [data-id="${s}"]`,`[data-node-id="${s}"].protyle-outline__item`].join(", "),u=[];try{u=Array.from(i.querySelectorAll(f))}catch{return null}return u.find(p=>{if(!p)return!1;let _=p.getAttribute?.("data-node-id"),A=p.getAttribute?.("data-id");if(_!==l&&A!==l||p.closest?.('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"], [contenteditable=""]')||Fe(p))return!1;let S=p.closest?.(".sy__outline, .protyle-outline, .b3-list--outline")||null,I=!!p.classList?.contains?.("protyle-outline__item");if(!S&&!I||S&&S.closest?.("[data-node-id]"))return!1;let w=p.parentElement?.closest?.("[data-node-id]")||null;if(w){if(!S)return!1;let B=I||!!p.classList?.contains?.("b3-list-item"),M=!!(w.classList?.contains?.("protyle-outline__item")||w.classList?.contains?.("b3-list-item"));if(!B||!M||!ze(S,w))return!1}return!0})||null})(t);a?(typeof a.scrollIntoView=="function"&&a.scrollIntoView({behavior:"smooth",block:"center"}),a.classList.add("b3-list-item--focus"),Te(()=>a.classList.remove("b3-list-item--focus"),1500),d("已在大纲树中高亮定位",1600,"info","块助手")):d(`已锁定大纲节点 ((${e}))`,1800,"info","块助手")}},{id:"plugin-mermaid-zoom",group:"organization",label:"查看与导出图表",subtitle:"以高清矢量模式浏览并导出当前 Mermaid / 图表代码块",glyph:"📊",sourceType:"community",sourcePlugin:"图表增强",sourcePluginId:"siyuan-mermaid",requiresPlugin:"mermaid",isAvailable:e=>{if(e?.blockKind==="math")return!1;if(e?.hasMermaid)return!0;let t=e?.blockId||e?.id;if(t&&typeof i<"u"){let r=H(String(t));if(r){let o=r.getAttribute("data-type");if(o==="NodeMathBlock")return!1;let a=(r.getAttribute("data-subtype")||"").toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)$/i.test(a))return!0;if(o==="NodeCodeBlock"){let l=(r.querySelector(".protyle-action__language")?.textContent||r.textContent||"").trim().toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)\b/.test(l))return!0}if(r.querySelector('[data-subtype="mermaid"], [data-subtype="echarts"], [data-subtype="graphviz"], [data-subtype="plantuml"], .language-mermaid, .language-echarts, .language-graphviz, .language-plantuml'))return!0}}return!!(e?.hasSvg&&e?.blockKind==="code")},execute:async e=>{let r=H(e)?.querySelector("svg");if(r){let o=new XMLSerializer().serializeToString(r),a=new Blob([o],{type:"image/svg+xml;charset=utf-8"}),l=URL.createObjectURL(a);c.open(l,"_blank"),Te(()=>URL.revokeObjectURL(l),1e4),d("已在新窗口放大查看 Mermaid 矢量图",2e3,"info","块助手")}else d("当前块未渲染出图表",1800,"info","块助手")}}].forEach(e=>{y.customRegisteredActionIds?.has?.(e.id)||Ee.set(e.id,e)})};_n();let tn=n=>{if(n.actionType==="script")throw new Error("Wave 1C 已清退自定义 JS 脚本动作，仅支持声明式前后缀与属性写");let e={id:n.id,group:n.group||"community",label:n.label,subtitle:n.subtitle||"用户自定义块动作",glyph:n.glyph||"⚡",sourceType:"custom",sourcePlugin:"自定义动作",installed:!0,isAvailable:t=>!t?.isReadOnly,execute:async t=>{try{if(ae(t)){d("当前文档处于只读状态，已拦截自定义写入",1800,"info","块助手");return}if(n.actionType==="prefix-suffix"){let r=H(t),o=await pt(t,r),a=o.match(/^(\#{1,6}\s+|\>\s+|[-*+]\s*\[[ xX]\]\s+|[-*+]\s+)/),l=a?a[1]:"",s=l?o.slice(l.length):o,f=`${l}${n.prefix||""}${s}${n.suffix||""}`;await U("/api/block/updateBlock",{id:t,dataType:"markdown",data:f}),d("已执行自定义前后缀排版",1800,"info","块助手")}else if(n.actionType==="attr"&&n.attrKey){let r=n.attrKey.trim(),o=/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(r)?r:`custom-${r.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`;await U("/api/attr/setBlockAttrs",{id:t,attrs:{[o]:n.attrValue||"1"}}),d(`已写入自定义块属性 ${o}`,1800,"info","块助手")}}catch(r){d(`执行自定义动作失败: ${r?.message||"未知"}`,2200,"error","块助手")}}};return Ee.set(e.id,e),e};st().forEach(e=>tn(e));let Sn=5e3,Nt=0,nn="",Bn="",Mn=0,Er=new Set(["plugin-pangu-spacing","plugin-convert-punctuation","plugin-wordcount","plugin-toc-locate","plugin-mermaid-zoom","plugin-database-attr"]),Ar=()=>{let n=typeof c<"u"?c:null,e=n?.siyuan?.ws?.app?.plugins,t=new Set;if(Array.isArray(e))for(let l of e){if(l?.isUnloaded||l?.unloaded||l?.disposing)continue;let s=String(l?.name||l?.id||"").trim();s&&t.add(s)}for(let l of Bt){let s=String(l||"").trim();s&&t.add(s)}if(n){try{let l=jn();for(let s of l.keys()){let f=String(s||"").trim().toLowerCase();f&&f!=="siyuan-exoskeleton"&&f!=="exoskeleton"&&f!=="siyuan-quickgate"&&f!=="quickgate"&&t.add(String(s).trim())}}catch{}(n.xiaolvCards||n.lvCards||n.siyuanCards)&&t.add("siyuan-lv-cards"),(n.siyuanExam||n.xiaolvExam||n.lvExam)&&t.add("siyuan-exam"),(n.siyuanGlean||n.xiaolvGlean||n.lvGlean)&&t.add("siyuan-glean"),(n.xiaolvCommon||n.lvCommon)&&t.add("xiaolv-common"),(n.siyuanContacts||n.xiaolvContacts||n.lvContacts)&&t.add("siyuan-contacts"),(n.siyuanCheckin||n.xiaolvCheckin||n.lvCheckin)&&t.add("siyuan-checkin"),(n.siyuanHome||n.xiaolvHome||n.lvHome)&&t.add("siyuan-home"),(n.siyuanSpeedSwitch||n.xiaolvSpeedSwitch||n.lvSpeedSwitch)&&t.add("siyuan-speed-switch")}let r=Array.isArray(e)||t.size>0,o=Array.isArray(e)?e.map(l=>String(l?.name||l?.id||"")).join("|"):"",a=Array.from(t).sort().join(",");return{w:n,plugins:e,installedPluginIds:t,hasKnownPluginEnv:r,appFingerprint:o,ownersFingerprint:a}},wt=(n=!1)=>{try{let{plugins:e,installedPluginIds:t,hasKnownPluginEnv:r,appFingerprint:o,ownersFingerprint:a}=Ar(),l=ie.now();if(!n&&Nt>0&&l-Nt<Sn&&o===nn&&a===Bn)return Array.from(Ee.values());for(let s of Ee.values())if(s.sourceType==="native"||s.sourceType==="custom"||Er.has(s.id))s.installed=!0;else if(s.sourceType==="ecosystem"){let f=s.requiresPlugin||s.sourcePluginId;s.installed=r&&f?t.has(f):!0}else if(s.sourceType==="community"){let f=s.requiresPlugin||s.sourcePluginId||"";if(f&&Array.isArray(e)){let u=new RegExp(f.replace(/siyuan-plugin-|sy-/g,""),"i");s.installed=Array.from(t).some(p=>u.test(p))}else s.installed=!0}if(Array.isArray(e))for(let s of e){let f=String(s.name||s.id||""),u=String(s.displayName||s.name||f);if(!/^(siyuan-(lv-cards|exam|glean|checkin|home|contacts|speed-switch)|xiaolv-common)$/.test(f)&&Array.isArray(s.commands))for(let p of s.commands){if(!p||!p.langKey)continue;let _=String(p.langKey).toLowerCase(),A=String(p.langText||"").toLowerCase();if(/setting|config|reload|about|version|theme|window|dock|toggle|help|update|market|sidebar|workspace|tab|layout|fullscreen|export-all|sync|backup/i.test(_)||/设置|配置|关于|主题|重载|窗口|侧栏|全屏|帮助|更新|集市|备份|同步/i.test(A)||!(/块|段落|选择|选区|文字|列表|表格|代码|公式|引用|行|block|select|format|trans|pangu|table|code|math|attr|cloze|card|quiz|qa/i.test(`${_} ${A}`)||/doAction|do-action/i.test(_)))continue;let I=`plugin-cmd:${f}:${p.langKey}`,w=async B=>{try{typeof p.callback=="function"?p.callback(B):d(`已触发插件【${u}】命令: ${p.langText||p.langKey}`,2e3,"info","块助手")}catch(M){d(`执行插件命令失败: ${M?.message||"未知"}`,2e3,"error","块助手")}};if(Ee.has(I)){let B=Ee.get(I);B&&(B.installed=!0,B.label=p.langText||p.langKey,B.execute=w)}else{let B={id:I,group:"community",label:p.langText||p.langKey,subtitle:`[${u}] 快捷命令`,glyph:"🔌",sourcePlugin:u,sourcePluginId:f,sourceType:"plugin-discovery",installed:!0,enabledByDefault:!1,isPinnedByDefault:!1,execute:w};Ee.set(I,B)}}}Nt=l,nn=o,Bn=a,Mn++}catch{}return Array.from(Ee.values())};wt();let Tr=n=>{if(typeof i>"u")return;zt(),ft("lv-block-action-store-mask"),wt(!0);let e=Je(),t=new Set(e.enabledActionIds),r=[...e.pinnedActionIds],o=Ke(e.doubleClickActionId),a="ready",l="all",s="",f="",u=Array.from(Ee.values()),p=typeof c<"u"&&c.innerWidth<=640,_=[{id:"ready",label:"全部已就绪",glyph:"🌟",desc:"所有可立即调用的块级能力"},{id:"pinned",label:"优先常驻",glyph:"⭐",desc:"装配进块菜单顶栏的 1~5 项极速直达动作"},{id:"layout",label:"结构与排版",glyph:"🏛️",desc:"聚焦专注、折叠展开、类型转换、同级排序、克隆与排版",matchGroups:["native","organization"]},{id:"reference",label:"引用与复用",glyph:"🔗",desc:"块引用、嵌入块、纯文本与块 ID 快速复用",matchGroups:["clipboard"]},{id:"study",label:"记忆与备考",glyph:"🧠",desc:"小驴闪卡与考试专属能力：问答卡、填空制卡与题库",matchGroups:["study","flashcard"]},{id:"reading",label:"读库与剪藏",glyph:"📖",desc:"小驴拾遗专属能力：加入读库、伴读解读与文献引用",matchGroups:["reading","knowledge"]},{id:"lifestyle",label:"打卡与日常",glyph:"⏱️",desc:"小驴打卡与管家专属能力：习惯绑定、便签待办与日记",matchGroups:["time"]},{id:"community",label:"扩展与工具",glyph:"🔌",desc:"思维导图、Mermaid、看板与用户自定义动作",matchGroups:["community","plugin","custom"]},{id:"uninstalled",label:"集市推荐",glyph:"🛒",desc:"思源官方集市第三方优质插件推荐扩展"}],A=(m,h)=>{if(h==="ready")return m.installed!==!1;if(h==="uninstalled")return m.installed===!1;if(h==="pinned")return r.includes(m.id);let g=_.find(k=>k.id===h);return!g?.matchGroups||m.sourceType==="custom"&&h==="community"?!0:g.matchGroups.includes(m.group||"")},S=m=>{if(m.sourceType==="custom")return{color:"#ec4899",bg:"rgba(236, 72, 153, 0.12)",border:"rgba(236, 72, 153, 0.3)"};switch(m.group){case"native":case"organization":return{color:"#3b82f6",bg:"rgba(59, 130, 246, 0.12)",border:"rgba(59, 130, 246, 0.25)"};case"clipboard":return{color:"#06b6d4",bg:"rgba(6, 182, 212, 0.12)",border:"rgba(6, 182, 212, 0.25)"};case"study":case"flashcard":return{color:"#8b5cf6",bg:"rgba(139, 92, 246, 0.12)",border:"rgba(139, 92, 246, 0.25)"};case"reading":case"knowledge":return{color:"#10b981",bg:"rgba(16, 185, 129, 0.12)",border:"rgba(16, 185, 129, 0.25)"};case"time":return{color:"#f97316",bg:"rgba(249, 115, 22, 0.12)",border:"rgba(249, 115, 22, 0.25)"};default:return{color:"#6366f1",bg:"rgba(99, 102, 241, 0.12)",border:"rgba(99, 102, 241, 0.25)"}}},I=i.createElement("div");I.id="lv-block-action-store-mask",I.style.cssText=`
            position: fixed;
            inset: 0;
            z-index: var(--lv-z-modal, 1300);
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
            max-height: min(${p?"94dvh":"90dvh"}, 880px);
            display: flex;
            flex-direction: column;
            overflow-y: ${p?"auto":"hidden"};
            overflow-x: hidden;
            color: var(--b3-theme-on-surface, #1e293b);
            font-family: var(--b3-font-family, sans-serif);
        `;let B=i.createElement("div");B.className="lv-store-header",B.style.cssText=`
            padding: 16px 24px 14px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
            background: linear-gradient(135deg, color-mix(in srgb, var(--b3-theme-primary, #6366f1) 9%, var(--b3-theme-surface)) 0%, var(--b3-theme-surface) 100%);
        `;let M=xe();B.innerHTML=`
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
        `;let J=B.querySelector(".lv-store-master-checkbox"),P=B.querySelector(".lv-store-master-state"),E=m=>{J&&(J.checked=m),P&&(P.textContent=m?"(已启用)":"(已停用)")};J?.addEventListener("change",()=>{let m=!!J.checked;Jn(m,{keepStoreDialog:!0}),E(m),d(m?"已启用全生态块助手":"已停用全生态块助手（Alt+B 与右缘胶囊已关闭）",2e3,"info","块助手")});let C=m=>{if(!I.isConnected){typeof c<"u"&&c.removeEventListener("lv-block-assistant-toggle",C);return}let h=m?.detail?.enabled;E(typeof h=="boolean"?h:xe())};typeof c<"u"&&c.addEventListener("lv-block-assistant-toggle",C);let x=i.createElement("div");x.className="lv-store-dblclick-bar",x.style.cssText=`
            padding: 9px 24px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 4%, var(--b3-theme-surface));
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
        `,x.innerHTML=`
            <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span style="font-size:14px;">⚡</span>
                <span style="font-size:12.5px;font-weight:600;color:var(--b3-theme-on-surface);">双击胶囊/快捷入口触发动作</span>
                <span style="font-size:11px;color:var(--b3-theme-on-surface-light,#64748b);">单击展开菜单，双击直达此高频动作（仅含当前可用动作）</span>
            </div>
            <label style="display:inline-flex;align-items:center;gap:5px;font-size:11.5px;color:var(--b3-theme-on-surface-light,#6c6c6c);cursor:pointer;user-select:none;" title="隐藏正文悬浮入口，仅按 Alt+B 或点击块标展开菜单">
                <input type="checkbox" class="lv-store-altb-only-checkbox" ${y.getLvEcosystemToggles?.()?.blockAssistantAltBOnly?"checked":""} />
                <span>仅快捷键 Alt+B 唤醒</span>
            </label>
            <select class="lv-store-dblclick-select" style="padding:5px 10px;border-radius:7px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.34));background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#1e293b);font-size:12px;cursor:pointer;min-width:210px;max-width:280px;"></select>
        `;let L=x.querySelector(".lv-store-altb-only-checkbox");L?.addEventListener("change",()=>{let m=!!L.checked;y.setLvEcosystemToggles?.({blockAssistantAltBOnly:m}),d(m?"已开启：仅快捷键 Alt+B 唤醒（隐藏悬浮入口）":"已恢复静止点选悬浮入口",1800,"info","块助手")});let z=x.querySelector(".lv-store-dblclick-select"),R=()=>{if(!z)return;let m=u.filter(g=>g.installed!==!1&&t.has(g.id)&&!g.destructive&&g.id!=="delete-block");if(o!==Se&&!m.some(g=>g.id===o)){let g=m.find(k=>k.id===Ne)||m[0];o=g?g.id:Se}let h=[`<option value="${Se}" ${o===Se?"selected":""}>🚫 关闭双击（仅单击展开菜单）</option>`,...m.map(g=>`<option value="${W(g.id)}" ${g.id===o?"selected":""}>${W(g.glyph||"⚡")} ${W(g.label)}</option>`)];z.innerHTML=h.join(""),z.value=o};z?.addEventListener("change",()=>{o=Ke(z.value);let m=Je();St({...m,doubleClickActionId:o}),d(o===Se?"已关闭块助手双击触发":"已更新块助手双击触发动作",1800,"info","块助手")});let V=i.createElement("div");V.className="lv-store-pinned-dock",V.style.cssText=`
            padding: 12px 24px 14px;
            background: color-mix(in srgb, #f59e0b 5%, var(--b3-theme-surface));
            border-bottom: 1px solid color-mix(in srgb, #f59e0b 22%, transparent);
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;let K=()=>{V.innerHTML=`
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
            `;let m=V.querySelector(".lv-store-dock-slots");if(m){for(let h=0;h<5;h++){let g=r[h],k=g?Ee.get(g):null,$=i.createElement("div");$.className="lv-dock-bento-slot",k?($.style.cssText=`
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
                            <span style="font-size: 10px; font-weight: 700; color: #b45309; background: rgba(245, 158, 11, 0.22); border-radius: 4px; padding: 1px 5px; flex-shrink: 0;">#${h+1}</span>
                            <div style="display: flex; align-items: center; gap: 2px;">
                                <button type="button" class="lv-dock-move-left" data-id="${k.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;opacity:${h===0?"0.25":"0.85"};border-radius:3px;" ${h===0?"disabled":""} title="前移一位">←</button>
                                <button type="button" class="lv-dock-move-right" data-id="${k.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;opacity:${h===r.length-1?"0.25":"0.85"};border-radius:3px;" ${h===r.length-1?"disabled":""} title="后移一位">→</button>
                                <button type="button" class="lv-dock-remove" data-id="${k.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;color:#ef4444;opacity:0.85;border-radius:3px;" title="从常驻槽移除">✕</button>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 6px; margin-top: 5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                            <span style="font-size: 14px; flex-shrink: 0;">${W(k.glyph||"⚡")}</span>
                            <span style="font-weight: 600; font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${W(k.label)}">${W(k.label)}</span>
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
                        <span style="font-size: 10px; opacity: 0.65; font-weight: 600;">#${h+1} 空闲槽位</span>
                        <span style="font-size: 10.5px; opacity: 0.85; margin-top: 2px;">+ 点击卡片 ⭐ 填入</span>
                    `),m.appendChild($)}V.querySelectorAll(".lv-dock-move-left").forEach(h=>{h.addEventListener("click",()=>{let g=h.getAttribute("data-id");if(!g)return;let k=r.indexOf(g);if(k>0&&r[k]!==void 0&&r[k-1]!==void 0){let $=r[k];r[k]=r[k-1],r[k-1]=$,K(),ee(),q()}})}),V.querySelectorAll(".lv-dock-move-right").forEach(h=>{h.addEventListener("click",()=>{let g=h.getAttribute("data-id");if(!g)return;let k=r.indexOf(g);if(k<r.length-1&&k!==-1&&r[k]!==void 0&&r[k+1]!==void 0){let $=r[k];r[k]=r[k+1],r[k+1]=$,K(),ee(),q()}})}),V.querySelectorAll(".lv-dock-remove").forEach(h=>{h.addEventListener("click",()=>{let g=h.getAttribute("data-id");if(!g)return;let k=r.indexOf(g);k!==-1&&(r.splice(k,1),K(),ee(),q())})}),V.querySelector(".lv-dock-clear-all")?.addEventListener("click",async()=>{r.length!==0&&await Rt("清空优先栏",`确定清空当前已置顶的 ${r.length} 项常驻优先动作吗？`)&&(r=[],K(),ee(),q())})}},ce=i.createElement("div");ce.className="lv-store-filter-bar",ce.style.cssText=`
            padding: 12px 24px 10px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            flex-direction: column;
            gap: 10px;
            background: var(--b3-theme-surface);
        `;let Z=i.createElement("div");Z.className="lv-store-search-row",Z.style.cssText="display: flex; align-items: center; flex-wrap: wrap; gap: 10px;",Z.innerHTML=`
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
        `;let T=i.createElement("div");T.style.cssText=`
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
        `;let v=i.createElement("div");v.className="lv-store-custom-drawer",v.style.cssText=`
            display: none;
            padding: 12px 16px;
            background: color-mix(in srgb, var(--b3-theme-surface) 92%, var(--b3-theme-primary) 8%);
            border: 1px solid color-mix(in srgb, var(--b3-theme-primary, #6366f1) 28%, transparent);
            border-radius: 10px;
            flex-direction: column;
            gap: 9px;
            font-size: 12px;
        `,v.innerHTML=`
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
        `;let ne=i.createElement("div");ne.className="lv-store-tabs",ne.style.cssText=`
            display: flex;
            align-items: center;
            gap: 6px;
            overflow-x: auto;
            padding: 2px 2px 4px;
            scrollbar-width: none;
        `,N.appendChild(ne);let Q=i.createElement("div");Q.className="lv-store-content",Q.style.cssText=`
            flex: ${p?"1 0 auto":"1"};
            min-height: ${p?"240px":"0"};
            overflow-y: ${p?"visible":"auto"};
            padding: 16px 24px;
            display: grid;
            grid-template-columns: ${p?"1fr":"repeat(auto-fill, minmax(270px, 1fr))"};
            gap: 12px;
            align-content: start;
        `;let re=i.createElement("div");re.className="lv-store-footer",re.style.cssText=`
            padding: 12px 24px;
            border-top: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
            background: color-mix(in srgb, var(--b3-theme-surface) 95%, var(--b3-theme-primary) 5%);
        `,re.innerHTML=`
            <div style="display: flex; align-items: center; gap: 8px;">
                <button class="lv-store-scan-btn" style="padding: 6px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); cursor: pointer; font-size: 12px; color: var(--b3-theme-on-surface); transition: all 0.15s ease;">🔍 重新扫描插件</button>
                <button class="lv-store-reset-btn" style="padding: 6px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); cursor: pointer; font-size: 12px; color: var(--b3-theme-on-surface); transition: all 0.15s ease;">♻️ 恢复推荐预设</button>
            </div>
            <div class="lv-store-summary-text" style="font-size: 12px; color: var(--b3-theme-on-surface-light, #64748b);">
                已启用 ${t.size} 项 · 常驻 ${r.length}/5 项
            </div>
            <button class="lv-store-save-btn" style="padding: 7px 20px; border-radius: 8px; border: none; background: var(--b3-theme-primary, #6366f1); color: var(--b3-theme-on-primary, #ffffff); cursor: pointer; font-weight: 600; font-size: 13px; box-shadow: 0 2px 8px rgba(99, 102, 241, 0.35); transition: all 0.15s ease;">完成并生效</button>
        `;let q=()=>{if(Q.innerHTML="",a==="uninstalled"){let g=i.createElement("div");g.style.cssText=`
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
                `,g.innerHTML="<span>💡</span><span>以下为思源官方集市第三方优质插件专属能力（当前尚未安装）。在思源集市安装对应插件后，动作将自动点亮并移入上方【已就绪】供您随时调用。</span>",Q.appendChild(g)}let m=s.trim().toLowerCase(),h=u.filter(g=>{let k=g.installed!==!1;if(a==="uninstalled"){if(k)return!1}else if(!k)return!1;if(!A(g,a))return!1;let $=t.has(g.id),fe=r.includes(g.id);return!(l==="enabled"&&!$||l==="disabled"&&$||l==="pinned"&&!fe||m&&!`${g.label} ${g.subtitle||""} ${g.sourcePlugin||""} ${g.id} ${(g.tags||[]).join(" ")}`.toLowerCase().includes(m))});if(h.length===0){let g=i.createElement("div");g.style.cssText="grid-column: 1 / -1; padding: 48px 16px; text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 13px; display: flex; flex-direction: column; align-items: center; gap: 10px;";let k=a==="uninstalled"?"太棒了！已安装全部推荐插件能力":m?`未找到与「${W(s)}」匹配的块动作`:a==="pinned"?"暂无优先常驻动作 · 点击卡片上的【⭐ 设为优先】放入顶端槽位":l!=="all"?"当前筛选状态下暂无符合条件的动作":"当前分类暂无可启用的动作";if(g.innerHTML=`<div>${k}</div>`,m){let $=i.createElement("button");$.type="button",$.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",$.textContent="清空搜索词",$.addEventListener("click",()=>{s="",me.value="",b.style.display="none",q()}),g.appendChild($)}else if(a==="pinned"){let $=i.createElement("button");$.type="button",$.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",$.textContent="前往【全部已就绪】挑选",$.addEventListener("click",()=>{a="ready",ge(),q()}),g.appendChild($)}Q.appendChild(g);return}h.forEach(g=>{let k=t.has(g.id),$=r.includes(g.id),fe=g.installed!==!1,Ae=$?r.indexOf(g.id)+1:0,de=S(g),be=i.createElement("div");be.className="lv-action-store-card",be.style.cssText=`
                    position: relative;
                    background: ${$?"color-mix(in srgb, #f59e0b 6%, var(--b3-theme-surface))":k?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 3%, var(--b3-theme-surface))":"var(--b3-theme-surface)"};
                    border: 1.5px solid ${$?"rgba(245, 158, 11, 0.55)":k?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 35%, transparent)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.2))"};
                    border-radius: 12px;
                    padding: 13px 15px;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    box-shadow: ${$?"0 6px 18px -4px rgba(245, 158, 11, 0.16)":k?"0 4px 12px -2px rgba(99, 102, 241, 0.06)":"0 1px 3px rgba(0, 0, 0, 0.03)"};
                    opacity: ${fe?k?"1":"0.72":"0.85"};
                    cursor: ${fe?"pointer":"default"};
                    transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
                `;let qt=W(g.sourcePlugin||"小驴生态"),on=W(g.id),an=W(g.label),$r=W(g.subtitle||"精选块级动作"),Hr=W(g.glyph||"⚡"),sn=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 10%, transparent); color: var(--b3-theme-primary, #6366f1); font-weight: 500;">${qt}</span>`;g.sourceType==="native"?sn='<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(14, 165, 233, 0.12); color: var(--lv-ba-info-text, #0284c7); font-weight: 500;">思源原生</span>':(g.sourceType==="community"||g.sourceType==="plugin-discovery")&&(sn=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(245, 158, 11, 0.14); color: var(--lv-ba-warn-text, #b45309); font-weight: 500;">${W(g.sourcePlugin||"第三方插件")}</span>`);let Pr=fe?'<span style="font-size: 10.5px; color: var(--lv-ba-ok-text, #10b981); display: flex; align-items: center; gap: 3px; font-weight: 500;">● 已就绪</span>':'<span style="font-size: 10.5px; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.14); padding: 1px 6px; border-radius: 4px; display: flex; align-items: center; gap: 3px; font-weight: 500;">○ 待安装插件</span>',Or=$?`<span style="font-size: 10px; font-weight: 700; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.22); border-radius: 4px; padding: 1px 6px;">#${Ae} 优先常驻</span>`:"",zr=$?"#f59e0b":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.28))",Nr=$?"rgba(245, 158, 11, 0.16)":"transparent",qr=$?"var(--lv-ba-warn-text, #d97706)":"var(--b3-theme-on-surface-light, #64748b)",Rr=$?"已设为优先常驻项，点击取消常驻":r.length>=5?"常驻槽位已满 (5/5)，点击将自动替换第 5 槽位":"设为优先常驻项（排在顶端快捷栏，最多 5 项）",Kr=fe?`<label class="lv-store-enable-label" style="display: flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer; user-select: none; font-weight: 500;">
                            <input type="checkbox" class="lv-store-enable-chk" data-action-id="${on}" ${k?"checked":""} style="cursor: pointer; width: 15px; height: 15px;" />
                            <span>${k?"已启用":"已停用"}</span>
                        </label>
                        <button type="button" class="lv-store-pin-btn" data-action-id="${on}" style="
                            border: 1px solid ${zr};
                            background: ${Nr};
                            color: ${qr};
                            padding: 3px 9px;
                            border-radius: 7px;
                            cursor: pointer;
                            font-size: 11.5px;
                            display: flex;
                            align-items: center;
                            gap: 4px;
                            font-weight: ${$?"600":"500"};
                            transition: all 0.15s ease;
                        " title="${W(Rr)}">
                            <span>⭐</span>
                            <span>${$?"已优先":"设为优先"}</span>
                        </button>`:`<div style="display: flex; align-items: center; justify-content: space-between; width: 100%; gap: 6px;">
                            <span style="font-size: 11px; color: var(--lv-ba-warn-text, #b45309); display: inline-flex; align-items: center; gap: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                <span>📦</span>
                                <span>需安装【${W(g.sourcePlugin||"对应插件")}】</span>
                            </span>
                            <button type="button" class="lv-store-goto-market-btn" data-plugin-name="${W(g.sourcePlugin||"")}" data-plugin-id="${W(g.sourcePluginId||"")}" style="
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
                        </div>`,Fr=g.sourceType==="custom"?`<button type="button" class="lv-store-custom-del-btn" data-action-id="${on}" data-action-label="${an}" style="border: none; background: transparent; cursor: pointer; color: #ef4444; font-size: 13px; padding: 2px 5px; opacity: 0.65; border-radius: 4px; transition: all 0.15s ease;" title="彻底删除此自定义动作">🗑️</button>`:"";be.innerHTML=`
                    <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;">
                        <div style="display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1;">
                            <div style="width: 38px; height: 38px; border-radius: 10px; background: ${de.bg}; color: ${de.color}; border: 1px solid ${de.border}; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; box-shadow: 0 1px 3px rgba(0,0,0,0.04);">
                                ${Hr}
                            </div>
                            <div style="min-width: 0; flex: 1;">
                                <div style="font-size: 13.5px; font-weight: 600; line-height: 1.35; color: var(--b3-theme-on-surface); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${an}">${an}</div>
                                <div style="display: flex; align-items: center; gap: 6px; margin-top: 4px; flex-wrap: wrap;">
                                    ${sn}
                                    ${Pr}
                                    ${Or}
                                </div>
                            </div>
                        </div>
                        ${Fr}
                    </div>
                    <div style="font-size: 11.5px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.45; min-height: 32px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;" title="${W(g.subtitle||"")}">
                        ${$r}
                    </div>
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 9px; border-top: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));">
                        ${Kr}
                    </div>
                `,be.addEventListener("click",_e=>{let he=_e.target;if(!(he?.closest("button")||he?.closest("input")||he?.closest(".lv-store-enable-label"))&&fe){if(k){t.delete(g.id);let Oe=r.indexOf(g.id);Oe!==-1&&r.splice(Oe,1)}else t.add(g.id);ee(),q()}});let zn=be.querySelector(".lv-store-enable-chk");zn?.addEventListener("change",()=>{if(zn.checked)t.add(g.id);else{t.delete(g.id);let _e=r.indexOf(g.id);_e!==-1&&r.splice(_e,1)}ee(),q()}),be.querySelector(".lv-store-pin-btn")?.addEventListener("click",_e=>{_e.stopPropagation();let he=r.indexOf(g.id);if(he!==-1)r.splice(he,1);else if(r.length>=5){let Oe=r[4],qn=u.find(cn=>cn.id===Oe)?.label||Oe||"原第 5 项";r[4]=g.id,t.add(g.id),d(`常驻槽位已满，已将【${g.label}】设为第 5 项（已替换原第 5 项【${qn}】）`,2200,"info","块助手")}else r.push(g.id),t.add(g.id);ee(),q()});let Nn=be.querySelector(".lv-store-goto-market-btn");Nn?.addEventListener("click",async _e=>{_e.preventDefault(),_e.stopPropagation();let he=Nn.getAttribute("data-plugin-name")||"第三方插件";await Ie(he)?d(`已复制【${he}】至剪贴板，请在「设置 → 集市 → 插件」中粘贴搜索安装`,3e3,"info","块助手"):d(`请在集市中搜索安装【${he}】`,2500,"info","块助手")});let ln=be.querySelector(".lv-store-custom-del-btn");ln?.addEventListener("click",async _e=>{_e.preventDefault(),_e.stopPropagation();let he=ln.getAttribute("data-action-id"),Oe=ln.getAttribute("data-action-label")||"自定义动作";if(he&&await Rt("删除自定义动作",`确定要彻底删除自定义动作【${Oe}】吗？`)){let cn=st().filter(Dr=>Dr.id!==he);Vt(cn),Ee.delete(he),t.delete(he);let Rn=r.indexOf(he);Rn!==-1&&r.splice(Rn,1),ee(),q(),d(`已彻底删除自定义动作【${Oe}】`,2e3,"info","块助手")}}),Q.appendChild(be)})},ee=()=>{let m=re.querySelector(".lv-store-summary-text");if(m){let h=r.length>=5?'<span style="font-size: 10px; padding: 1px 6px; border-radius: 4px; background: rgba(245, 158, 11, 0.15); color: #d97706; font-weight: 600; margin-left: 4px;">满额 5/5</span>':"";m.innerHTML=`已启用 ${t.size} 项 · 常驻优先 ${r.length}/5 槽${h}`}K(),R(),ge()},ge=()=>{ne.innerHTML="",_.forEach(m=>{let h=0;m.id==="ready"?h=u.filter($=>$.installed!==!1).length:m.id==="uninstalled"?h=u.filter($=>$.installed===!1).length:m.id==="pinned"?h=r.filter($=>u.find(fe=>fe.id===$)?.installed!==!1).length:h=u.filter($=>$.installed!==!1&&A($,m.id)).length;let g=i.createElement("button");g.type="button";let k=a===m.id;g.style.cssText=`
                    padding: 5px 12px;
                    border-radius: 9999px;
                    border: 1px solid ${k?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.22))"};
                    background: ${k?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 14%, var(--b3-theme-surface))":"var(--b3-theme-surface)"};
                    color: ${k?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-on-surface)"};
                    cursor: pointer;
                    font-size: 12px;
                    display: inline-flex;
                    align-items: center;
                    gap: 5px;
                    white-space: nowrap;
                    font-weight: ${k?"600":"500"};
                    transition: all 0.15s ease-out;
                    flex-shrink: 0;
                    box-shadow: ${k?"0 2px 6px rgba(99, 102, 241, 0.12)":"none"};
                `,g.innerHTML=`<span>${W(m.glyph)}</span><span>${W(m.label)}</span><span style="font-size: 10.5px; opacity: 0.72; padding: 1px 5px; border-radius: 999px; background: rgba(0,0,0,0.06);">${h}</span>`,g.addEventListener("click",()=>{a=m.id,ge(),q()}),ne.appendChild(g)})};w.appendChild(B),w.appendChild(x),w.appendChild(V),ce.appendChild(Z),ce.appendChild(T),ce.appendChild(v),ce.appendChild(N),w.appendChild(ce),w.appendChild(Q),w.appendChild(re),I.appendChild(w);let we=()=>{if(typeof c<"u"&&c.visualViewport){let m=c.visualViewport.height;w.style.maxHeight=`${Math.min(m-20,860)}px`}};typeof c<"u"&&c.visualViewport&&c.visualViewport.addEventListener("resize",we);let Le=null,Y=()=>{try{Le?.()}catch{}Le=null,typeof c<"u"&&(c.visualViewport&&c.visualViewport.removeEventListener("resize",we),c.removeEventListener("lv-block-assistant-toggle",C)),typeof i<"u"&&i.removeEventListener("keydown",Ve,!0);try{I.remove()}catch{}};Le=Ue.push({id:"lv-block-action-store-mask",type:"dialog",dismiss:()=>s?(s="",me.value="",b.style.display="none",q(),"keep"):(Y(),!0)});let Ve=m=>{if(m.altKey&&(m.key==="ArrowLeft"||m.key==="ArrowRight")){m.preventDefault(),m.stopPropagation();let h=_.map(k=>k.id),g=h.indexOf(a);if(g!==-1){let k=m.key==="ArrowRight"?(g+1)%h.length:(g-1+h.length)%h.length;a=h[k]||"ready",ge(),q()}}};typeof i<"u"&&i.addEventListener("keydown",Ve,!0),B.querySelector(".lv-store-close-btn")?.addEventListener("click",Y);let $e=!1;I.addEventListener("pointerdown",m=>{$e=m.target!==I}),I.addEventListener("pointercancel",()=>{$e=!1}),I.addEventListener("pointerup",()=>{Te(()=>{$e=!1},0)}),I.addEventListener("click",m=>{let h=$e;$e=!1,!h&&m.target===I&&Y()});let me=Z.querySelector(".lv-store-search-input"),b=Z.querySelector(".lv-store-search-clear"),j=!1;me.addEventListener("compositionstart",()=>{j=!0}),me.addEventListener("compositionend",()=>{j=!1,s=me.value,b.style.display=s?"inline-flex":"none",q()}),me.addEventListener("input",()=>{j||(s=me.value,b.style.display=s?"inline-flex":"none",q())}),b?.addEventListener("click",()=>{s="",me.value="",b.style.display="none",me.focus(),q()}),Z.querySelectorAll(".lv-store-status-btn").forEach(m=>{m.addEventListener("click",()=>{let h=m.getAttribute("data-status");h&&(l=h,Z.querySelectorAll(".lv-store-status-btn").forEach(g=>{let k=g.getAttribute("data-status")===h;g.style.border=k?"1px solid var(--b3-theme-primary, #6366f1)":"1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",g.style.background=k?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 12%, transparent)":"var(--b3-theme-surface)",g.style.color=k?"var(--b3-theme-primary, #6366f1)":"inherit",g.style.fontWeight=k?"600":"normal"}),q())})});let ye={"all-star":{label:"黄金全能",enabled:[...at],pinned:[...ot]},exam:{label:"考研备考",enabled:["edit-card-qa","make-cloze","make-occlusion","make-superblock-card","add-to-deck","to-exam-question","exam-ai-generate","bind-checkin-item","copy-block-ref"],pinned:["edit-card-qa","make-cloze","to-exam-question"]},writing:{label:"写作研读",enabled:["focus-block","copy-embed-ref","toggle-block-fold","morph-block-type","copy-block-ref","copy-plain-text","to-glean-library","capture-quote-common","plugin-pangu-spacing","plugin-convert-punctuation"],pinned:["focus-block","capture-quote-common","copy-plain-text"]},org:{label:"结构排版",enabled:["copy-embed-ref","toggle-block-fold","native-move-up","native-move-down","duplicate-block","community-mindmap"],pinned:["copy-embed-ref","native-move-up","native-move-down"]},minimal:{label:"极简原生",enabled:["focus-block","copy-block-ref","copy-plain-text"],pinned:["focus-block","copy-plain-text"]}},O=m=>{T.querySelectorAll(".lv-store-preset-btn").forEach(h=>{let k=h.getAttribute("data-preset")===m;h.style.borderColor=k?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",h.style.background=k?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 14%, transparent)":"var(--b3-theme-surface)",h.style.color=k?"var(--b3-theme-primary, #6366f1)":"inherit",h.style.fontWeight=k?"600":"normal"})};T.querySelectorAll(".lv-store-preset-btn").forEach(m=>{m.addEventListener("click",()=>{let h=m.getAttribute("data-preset"),g=h?ye[h]:null;g&&(t=new Set(g.enabled),r=[...g.pinned],f=h||"",O(f),ee(),q(),d(`已应用【${g.label}】场景预设`,1800,"info","块助手"))})}),T.querySelector(".lv-store-select-all-btn")?.addEventListener("click",()=>{let m=u.filter(h=>h.installed!==!1&&A(h,a));m.forEach(h=>t.add(h.id)),ee(),q(),d(`已启用当前分类下的【${m.length}】项动作`,1600,"info","块助手")}),T.querySelector(".lv-store-unselect-all-btn")?.addEventListener("click",()=>{let m=u.filter(h=>h.installed!==!1&&A(h,a));m.forEach(h=>{t.delete(h.id);let g=r.indexOf(h.id);g!==-1&&r.splice(g,1)}),ee(),q(),d(`已停用当前分类下的【${m.length}】项动作`,1600,"info","块助手")}),T.querySelector(".lv-store-export-btn")?.addEventListener("click",async()=>{let m={version:1,enabledActionIds:Array.from(t),pinnedActionIds:r,customActions:st(),exportedAt:new ie().toISOString()};await Ie(JSON.stringify(m,null,2))?d("已复制块助手装配配置至剪贴板",2e3,"info","块助手"):d("复制失败，请检查剪贴板权限",2e3,"error","块助手")}),T.querySelector(".lv-store-import-btn")?.addEventListener("click",async()=>{let m=await Wn("导入块助手装配配置","请粘贴导出的块助手装配配置 (JSON)：");if(m)try{let h=JSON.parse(m.trim());if(h&&typeof h=="object"&&(Array.isArray(h.enabledActionIds)||Array.isArray(h.pinnedActionIds))){let g=Array.isArray(h.enabledActionIds)?h.enabledActionIds:Array.from(t),k=Array.isArray(h.pinnedActionIds)?h.pinnedActionIds:r;if(t=new Set(g),r=[...k].slice(0,5),Array.isArray(h.customActions)&&h.customActions.length>0){let $=st(),fe=new Set($.map(de=>de.id)),Ae=0;for(let de of h.customActions)if(!(!de||!de.id||!de.label)){if(de.actionType==="script"){Ae++;continue}(de.actionType==="prefix-suffix"||de.actionType==="attr")&&!fe.has(de.id)&&($.push(de),tn(de))}Vt($),Ae>0&&d(`已自动过滤 ${Ae} 个高危 JS 脚本动作（Wave 1C 已清退）`,2400,"info","块助手")}ee(),q(),d("已成功导入块助手装配配置",2e3,"info","块助手")}else d("配置格式不符合规范",2e3,"error","块助手")}catch{d("JSON 解析失败，请检查输入",2e3,"error","块助手")}});let te=T.querySelector(".lv-store-custom-toggle-btn"),F=v.querySelector(".lv-custom-type"),X=v.querySelector(".lv-custom-param-box");te?.addEventListener("click",()=>{let m=v.style.display==="none";v.style.display=m?"flex":"none"}),v.querySelector(".lv-custom-close-btn")?.addEventListener("click",()=>{v.style.display="none"}),F?.addEventListener("change",()=>{let m=F.value;m==="prefix-suffix"?X.innerHTML=`
                    <input type="text" class="lv-custom-prefix" placeholder="前缀 (如: * [ ] )" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-suffix" placeholder="后缀" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `:m==="attr"&&(X.innerHTML=`
                    <input type="text" class="lv-custom-attr-key" placeholder="属性名 (如: custom-tag)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-attr-val" placeholder="属性值 (如: 重要)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `)}),v.querySelector(".lv-custom-test-btn")?.addEventListener("click",async()=>{let m=F.value,h=v.querySelector(".lv-custom-prefix")?.value||"",g=v.querySelector(".lv-custom-suffix")?.value||"",k=v.querySelector(".lv-custom-attr-key")?.value||"",$=v.querySelector(".lv-custom-attr-val")?.value||"",fe=Ge(),Ae=fe?.querySelector(".protyle-wysiwyg [data-node-id]:focus-within")||fe?.querySelector(".protyle-wysiwyg--select[data-node-id]")||fe?.querySelector(".protyle-wysiwyg > [data-node-id]")||i.querySelector(".protyle-wysiwyg [data-node-id]:focus-within, .protyle-wysiwyg--select[data-node-id], .protyle-wysiwyg > [data-node-id]");if(!(Ae?.getAttribute("data-node-id")||"")){d("未在当前编辑器中找到活动块供试运行",2e3,"info","块助手");return}try{if(m==="prefix-suffix"){let be=se(Ae);d(`[试运行模拟] 结果: "${h}${be.slice(0,24)}${g}" (预演成功)`,2600,"info","块助手")}else if(m==="attr"){if(!k){d("请输入要写入的属性名",2e3,"info","块助手");return}d(`[试运行模拟] 将在块上写入属性 ${k}="${$||"1"}"`,2600,"info","块助手")}}catch(be){d(`试运行报错: ${Xt(be,"试运行未通过")}`,2600,"error","块助手")}}),v.querySelector(".lv-custom-save-btn")?.addEventListener("click",()=>{let m=v.querySelector(".lv-custom-name")?.value?.trim(),h=v.querySelector(".lv-custom-glyph")?.value?.trim()||"⚡",g=v.querySelector(".lv-custom-subtitle")?.value?.trim()||"自定义块动作",k=v.querySelector(".lv-custom-group")?.value||"organization",fe=F.value==="attr"?"attr":"prefix-suffix";if(!m){d("请输入自定义动作名称",2e3,"info","块助手");return}let Ae=(v.querySelector(".lv-custom-attr-key")?.value||"").trim(),de=Ae?/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(Ae)?Ae:`custom-${Ae.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`:"",be={id:`custom-act-${ie.now()}`,label:m,glyph:h,subtitle:g,group:k,actionType:fe,prefix:v.querySelector(".lv-custom-prefix")?.value,suffix:v.querySelector(".lv-custom-suffix")?.value,attrKey:de,attrValue:v.querySelector(".lv-custom-attr-val")?.value,createdAt:ie.now()},qt=st();qt.push(be),Vt(qt),tn(be),t.add(be.id),v.style.display="none",ee(),q(),d(`已成功创建自定义动作【${m}】并加入资产库`,2200,"info","块助手")}),re.querySelector(".lv-store-scan-btn")?.addEventListener("click",()=>{wt(!0),d(`已重新探测运行环境，当前可用动作总数: ${Ee.size}`,2e3,"info","块助手"),ge(),q()}),re.querySelector(".lv-store-reset-btn")?.addEventListener("click",()=>{t=new Set(at),r=[...ot],o=Ne,f="all-star",O("all-star");try{typeof oe<"u"&&oe.removeItem("lv_cards_block_action_usage")}catch{}ee(),q(),d("已恢复推荐默认预设，并重置动作使用频次学习",2e3,"info","块助手")}),re.querySelector(".lv-store-save-btn")?.addEventListener("click",()=>{let m={version:1,enabledActionIds:Array.from(t),pinnedActionIds:r,doubleClickActionId:o};St(m),n?.onConfigChange?.(m);try{typeof c<"u"&&c.dispatchEvent(new ve("lv-block-action-config-changed",{detail:m}))}catch{}Y(),d(`块助手资产库配置已保存（已启用 ${t.size} 项，常驻 ${r.length} 项）`,2200,"info","块助手")}),i.body.appendChild(I),K(),R(),ge(),q()},In="lv_ba_action_usage_v1",Cr=10,$n=()=>{try{let n=oe?.getItem(In),e=n?JSON.parse(n):null;return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}catch{return{}}},Lr=n=>{try{let e=$n();e[n]=(Number(e[n])||0)+1,oe?.setItem(In,JSON.stringify(e))}catch{}},_r=(n,e)=>{if(!i||typeof i.querySelectorAll!="function")return[n];try{let r=e?.closest?.(".protyle")||Ge()||i,a=Array.from(r.querySelectorAll(".protyle-wysiwyg--select[data-node-id]")).map(l=>l.getAttribute("data-node-id")||"").filter(Boolean);if(a.length>1)return a.includes(n)?a:[n,...a]}catch{}return[n]},Sr=(n,e,t)=>{if(!xe()||typeof i>"u"||!i.body||e&&Fe(e))return;let r=e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:H(n)||e;if(r&&Fe(r))return;zt(),bt(".lv-bam, .lv-bam-mobile-mask");let o=le(),a=ut(n,r),l=a.blockId||n,s=_r(l,r),f=s.length>1,u=o.getPinnedActions(!1,a).filter(b=>b.installed!==!1),p=new Set(u.map(b=>b.id)),_=o.getEnabledActions(!1,a).filter(b=>b.installed!==!1&&!p.has(b.id)),A=[...u,..._],S=A.some(b=>b.id==="toggle-block-fold"),I=A.some(b=>b.id==="duplicate-block"),w=A.filter(b=>!(S&&b.id==="toggle-fold-block"||I&&b.id==="native-clone-block"||f&&b.singleOnly)),B=$n(),M=b=>[...b].sort((j,ye)=>(Number(B[ye.id])||0)-(Number(B[j.id])||0)),J=new Set(w.filter(b=>p.has(b.id)&&!b.destructive).map(b=>b.id)),P=w.filter(b=>J.has(b.id)),E=w.filter(b=>b.destructive===!0),C=w.filter(b=>!J.has(b.id)&&!b.destructive),x=M(C.filter(b=>b.sourceType==="native"||b.group==="native"||b.group==="organization"||b.group==="clipboard")),L=M(C.filter(b=>!(b.sourceType==="native"||b.group==="native"||b.group==="organization"||b.group==="clipboard"))),z=typeof c<"u"&&c.innerWidth||1200,R=typeof c<"u"&&c.innerHeight||800,V=!1;try{V=typeof c<"u"&&typeof c.matchMedia=="function"?!!c.matchMedia("(pointer: coarse)")?.matches:!1}catch{}let K=z<=640||V||We(),ce=P.length+x.length+L.length+E.length,Z=!K&&ce>Cr,T=null,v=i.createElement("div");v.className=K?"lv-bam lv-bam--mobile-sheet":Z?"lv-bam lv-bam--dense":"lv-bam",v.setAttribute("role","menu"),v.setAttribute("data-block-id",n),v.setAttribute("data-readonly",a.isReadOnly?"true":"false"),v.setAttribute("data-density",Z?"command":"focus"),f&&v.setAttribute("data-batch-count",String(s.length));let N=i.createElement("div");N.className="lv-bam__header";let ne=f?`批量操作 (${s.length} 块)`:a.isCard?"块助手 · 已制卡":"块助手";N.innerHTML=`<span>${W(ne)}</span>${a.isReadOnly?'<span class="lv-bam__readonly-tag">只读</span>':""}`,v.appendChild(N);let Q=null,re=null,q=()=>{if(re!==null&&typeof rt=="function"){try{rt(re)}catch{}re=null}try{Q?.()}catch{}Q=null;try{v.remove()}catch{}try{T?.remove()}catch{}typeof i<"u"&&(i.removeEventListener("keydown",we,!0),i.removeEventListener("mousedown",Le,!0),i.removeEventListener("scroll",Y,!0)),typeof c<"u"&&typeof c.removeEventListener=="function"&&(c.removeEventListener("scroll",Y,!0),c.removeEventListener("resize",Y))},ee=()=>{if(K){v.style.left="0px",v.style.right="0px",v.style.bottom="0px",v.style.top="auto";return}let b=typeof c<"u"&&c.innerWidth||1200,j=typeof c<"u"&&c.innerHeight||800,ye=Math.max(240,Math.min(Z?500:340,Number(v.offsetWidth)||(Z?460:280))),O=Math.max(180,Math.min(Math.round(j*.68),Number(v.offsetHeight)||320)),te=80,F=80;try{let X=e&&typeof e.getBoundingClientRect=="function"?e:r;if(X&&typeof X.getBoundingClientRect=="function"){let m=X.getBoundingClientRect(),k=!!(X?.closest?.("#lv-shared-block-capsule")||X?.id==="lv-shared-block-capsule")||m.left+ye>b-12?m.right-ye:m.left;F=Math.max(12,Math.min(b-ye-12,k)),m.bottom+6+O<=j-12?te=Math.max(12,m.bottom+6):m.top-O-6>=12?te=m.top-O-6:te=Math.max(12,Math.min(j-O-12,m.bottom+6))}}catch{}v.style.top=`${Math.round(te)}px`,v.style.left=`${Math.round(F)}px`},ge=b=>{if(q(),a.isReadOnly&&!hn(b)){d("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手");return}Lr(b.id),Promise.resolve(b.execute(l,a,f?s:void 0)).catch(()=>{})},we=b=>{if(b.isComposing||b.keyCode===229)return;if(b.key==="Escape"){b.preventDefault(),q();return}if(!b.ctrlKey&&!b.altKey&&!b.metaKey&&/^[1-9]$/.test(b.key)){let O=Number(b.key)-1,te=Array.from(v.querySelectorAll(".lv-bam__quick-btn")),F=te.length>0?te:Array.from(v.querySelectorAll(".lv-bam-item"));if(F[O]){b.preventDefault(),b.stopPropagation(),F[O].click();return}}let j=b.key==="ArrowDown"||b.key==="ArrowUp",ye=Z&&(b.key==="ArrowRight"||b.key==="ArrowLeft");if(j||ye){b.preventDefault();let O=Array.from(v.querySelectorAll(".lv-bam-item"));if(O.length===0)return;let te=i.activeElement,F=O.indexOf(te),X=0;b.key==="ArrowRight"?X=Math.min(O.length-1,F<0?0:F+1):b.key==="ArrowLeft"?X=Math.max(0,F<=0?0:F-1):b.key==="ArrowDown"?X=F<0?0:(F+1)%O.length:X=F<=0?O.length-1:(F-1+O.length)%O.length,O[X]?.focus?.({preventScroll:!0});return}if(b.key==="Enter"){let O=i.activeElement;O&&ze(v,O)&&O.classList?.contains?.("lv-bam-item")&&(b.preventDefault(),O.click())}},Le=b=>{b.target&&!ze(v,b.target)&&(b.target?.closest?.('#lv-shared-block-capsule [data-role="capsule-trigger"]')&&t?.onClosedByTrigger?.(),q())},Y=b=>{if(b&&b.type==="scroll"&&b.target&&ze(v,b.target))return;if(b?.type==="resize"&&K){ee();return}let j=e&&typeof e.getBoundingClientRect=="function"?e:r;if(!(b?.type!=="resize"&&j&&j.isConnected!==!1&&typeof j.getBoundingClientRect=="function"&&typeof je=="function")){q();return}re===null&&(re=je(()=>{if(re=null,!!v.isConnected){try{let O=j.getBoundingClientRect(),te=typeof c<"u"&&c.innerHeight||800;if(!O||O.width<=0||O.height<=0||O.bottom<0||O.top>te){q();return}}catch{q();return}ee()}}))};if(Q=Ue.push({id:"lv-builtin-bam-menu",type:"menu",dismiss:()=>(q(),!0)}),K){T=i.createElement("div"),T.className="lv-bam-mobile-mask",T.setAttribute("aria-hidden","true");let b=j=>{j.preventDefault(),j.stopPropagation(),q()};T.addEventListener("mousedown",b),T.addEventListener("touchend",b),T.addEventListener("click",b)}let Ve=(b,j,ye,O=!1)=>{let te=i.createElement("div");te.className=O?"lv-bam-group-header lv-bam-group-header--danger":"lv-bam-group-header",te.setAttribute("data-group",j),te.textContent=Z?`${b} (${ye})`:b,v.appendChild(te)},$e=(b,j,ye=!1)=>{let O=Z&&!ye,te=O?i.createElement("div"):v;O&&(te.className="lv-bam__grid");for(let F of b){let X=i.createElement("button");X.type="button",X.className=F.destructive?"lv-bam-item lv-bam-item--danger":"lv-bam-item",X.setAttribute("role","menuitem"),X.setAttribute("data-action-id",F.id),F.destructive&&X.setAttribute("data-danger","true"),j&&X.setAttribute("data-pinned","true");let m=typeof F.getDynamicLabel=="function"?F.getDynamicLabel(a):F.label;O&&F.subtitle&&(X.title=F.subtitle);let h=j?'<span class="lv-bam-badge lv-bam-badge--pinned">⭐ 优先</span>':F.badgeText?`<span class="lv-bam-badge" style="font-size:10px;color:var(--b3-theme-on-surface-light,#6c6c6c);flex-shrink:0;">${W(F.badgeText)}</span>`:"",g=!O&&F.subtitle?`<span class="lv-bam__item-sub">${W(F.subtitle)}</span>`:"";X.innerHTML=`<span>${W(F.glyph||"⚡")}</span><span class="lv-bam__item-main"><span class="lv-bam__item-title">${W(m)}</span>${g}</span>${h}`,X.addEventListener("click",k=>{k.stopPropagation(),ge(F)}),te.appendChild(X)}O&&v.appendChild(te)};if(P.length>0){let b=i.createElement("div");b.className="lv-bam__quick-bar",P.slice(0,9).forEach((j,ye)=>{let O=i.createElement("button");O.type="button",O.className="lv-bam__quick-btn",O.setAttribute("data-action-id",j.id);let te=typeof j.getDynamicLabel=="function"?j.getDynamicLabel(a):j.label;O.innerHTML=`${K?"":`<span class="lv-bam__kbd-num">${ye+1}</span>`}<span>${W(j.glyph||"⚡")}</span><span>${W(te)}</span>`,O.addEventListener("click",F=>{F.stopPropagation(),ge(j)}),b.appendChild(O)}),v.appendChild(b),Ve("⭐ 优先常驻","pinned",P.length),$e(P,!0)}if(x.length>0){if(P.length>0){let b=i.createElement("div");b.className="lv-bam-divider",b.setAttribute("role","separator"),v.appendChild(b)}Ve("原生块操作","native",x.length),$e(x,!1)}if(L.length>0){if(P.length>0||x.length>0){let b=i.createElement("div");b.className="lv-bam-divider",b.setAttribute("role","separator"),v.appendChild(b)}Ve("生态增强","ecosystem",L.length),$e(L,!1)}if(E.length>0){let b=i.createElement("div");b.className="lv-bam-divider lv-bam-divider--danger",b.setAttribute("role","separator"),v.appendChild(b),Ve("⚠️ 危险操作","danger",E.length,!0),$e(E,!1,!0)}let me=i.createElement("button");if(me.type="button",me.className="lv-bam-store-btn",me.style.cssText="margin-top:4px;padding:6px 8px;border:none;border-top:1px solid var(--b3-border-color,rgba(128,128,128,0.16));background:transparent;color:var(--b3-theme-on-surface-light,#6c6c6c);cursor:pointer;text-align:left;font-size:11px;width:100%;box-sizing:border-box;display:flex;align-items:center;gap:6px;flex-shrink:0;",me.textContent="📦 资产库 · 定制动作与双击快捷操作…",me.addEventListener("click",b=>{b.stopPropagation(),q(),o.openStoreDialog()}),v.appendChild(me),!K){let b=i.createElement("div");b.className="lv-bam__footer",b.innerHTML=`<span>↑↓${Z?"←→":""} 选择 · 1~9 直达 · Enter 确认 · Esc 关闭</span>`,v.appendChild(b)}typeof i<"u"&&typeof i.addEventListener=="function"&&(i.addEventListener("keydown",we,!0),i.addEventListener("mousedown",Le,!0),i.addEventListener("scroll",Y,!0)),typeof c<"u"&&typeof c.addEventListener=="function"&&(c.addEventListener("scroll",Y,!0),c.addEventListener("resize",Y)),T&&i.body.appendChild(T),i.body.appendChild(v),ee()},Hn=async(n,e)=>{let t=Ke(Je().doubleClickActionId);if(!xe())return{ok:!1,status:"master_switch_disabled",actionId:t};if(!t||t===Se)return{ok:!1,status:"double_click_disabled",actionId:Se};let r=e&&typeof e.blockId=="string"?e:ut(n,e||void 0);wt();let o=Ee.get(t);return!o||o.installed===!1?{ok:!1,status:"action_unavailable_or_uninstalled",actionId:t}:o.destructive||o.id==="delete-block"||o.id==="cut-block"?{ok:!1,status:"destructive_blocked",actionId:t}:r.isReadOnly&&!hn(o)?(d("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手"),{ok:!1,status:"readonly_blocked",actionId:t}):y.isActionAllowedForSnapshot(o,r)?(await o.execute(r.blockId||n,r),{ok:!0,status:"executed",actionId:t}):(d(`当前块不支持「${o.label}」`,1800,"info","块助手"),{ok:!1,status:"context_filtered_unavailable",actionId:t})},Et="/data/storage/petal/lv-kit-prefs.json",rn=()=>(typeof y.getBaSharedState=="function"?y.getBaSharedState():null)||{},Br=async()=>{try{let n=null;if(typeof G=="function")try{let e=await G("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:Et})});if(e&&(e.status===200||e.status===void 0&&e.ok!==!1)){let t=null;if(typeof e.text=="function"){let r=await e.text();if(r)try{t=JSON.parse(r)}catch{}}else if(typeof e.json=="function")try{t=await e.json()}catch{}if(t&&typeof t=="object"&&!Array.isArray(t))if(typeof t.code=="number")if(t.code===0&&t.data){let r=typeof t.data=="string"?JSON.parse(t.data):t.data;r&&typeof r=="object"&&(n=r)}else t.version===1&&(n=t);else n=t}}catch{}if(!n&&typeof U=="function")try{let e=await U("/api/file/getFile",{path:Et});if(e&&e.code===0&&e.data){let t=typeof e.data=="string"?JSON.parse(e.data):e.data;t&&typeof t=="object"&&!Array.isArray(t)&&(n=t)}}catch{}return!n||typeof n!="object"||Array.isArray(n)||n.version!==1&&typeof n.blockAssistantEnabled!="boolean"&&!n.ecosystemToggles?null:n}catch{return null}},Mr=async n=>{try{let e=JSON.stringify(n,null,2);if(typeof FormData<"u"&&typeof Blob<"u"&&typeof G=="function"){let t=new FormData;t.append("path",Et),t.append("isDir","false"),t.append("modTime",String(Math.floor(ie.now()/1e3))),t.append("file",new Blob([e],{type:"application/json"}),"lv-kit-prefs.json");let r=await G("/api/file/putFile",{method:"POST",body:t});if(r&&r.ok!==!1){if(typeof r.json=="function")try{let o=await r.json();if(o&&typeof o.code=="number"&&o.code!==0)return!1}catch{}return!0}}if(typeof U=="function")return(await U("/api/file/putFile",{path:Et,file:e,isDir:!1}))?.code===0}catch{}return!1},Pn=async()=>{let n=rn();if(n.prefsWriteInFlight){n.prefsWriteNeedsResync=!0;return}n.prefsWriteInFlight=!0;try{do{n.prefsWriteNeedsResync=!1;let e=xe(),t={...Mt(),blockAssistant:e};await Mr({version:1,blockAssistantEnabled:e,ecosystemToggles:t,updatedAt:ie.now()})}while(n.prefsWriteNeedsResync)}catch{}finally{n.prefsWriteInFlight=!1}},Ir=n=>{if(typeof c>"u")return;let e=rn();e.prefsWriteTimer!==null&&e.prefsWriteTimer!==void 0||(e.prefsWriteTimer=Te(()=>{e.prefsWriteTimer=null,Pn()},0))},On=async()=>{if(typeof c>"u")return;let n=rn();if(n.prefsSynced)return;if(n.prefsSyncPromise)return await n.prefsSyncPromise;let e=(async()=>{let t=Number(n.writeEpoch||0),r=Number(n.baWriteEpoch||0);if(t>0&&r>0){n.prefsSynced=!0;return}let o=await Br();n.prefsSynced=!0;let a=Number(n.writeEpoch||0),l=Number(n.baWriteEpoch||0),s=oe||y.getSafeLocalStorage?.()||null;if(!o){if(a===0&&l===0&&s){let A=s.getItem("lv_block_assistant_enabled_v1");(A==="true"||!n.noExplicitLs&&A!==null||s.getItem("lv_ecosystem_toggles_v1")!==null||bn(s))&&await Pn()}return}let f=a===t&&a===0,u=l===r&&l===0,p=typeof o.blockAssistantEnabled=="boolean"?o.blockAssistantEnabled:typeof o.ecosystemToggles?.blockAssistant=="boolean"?o.ecosystemToggles.blockAssistant:null,_=!1;if(f&&o.ecosystemToggles&&typeof o.ecosystemToggles=="object"&&!Array.isArray(o.ecosystemToggles)&&!!!s?.getItem("lv_ecosystem_toggles_v1")){let S=Mt(),I={...S,...o.ecosystemToggles,aiSharedKeyAllowedPlugins:{...S.aiSharedKeyAllowedPlugins||{},...o.ecosystemToggles.aiSharedKeyAllowedPlugins&&typeof o.ecosystemToggles.aiSharedKeyAllowedPlugins=="object"?o.ecosystemToggles.aiSharedKeyAllowedPlugins:{}}};u&&typeof p=="boolean"&&(I.blockAssistant=p);try{s?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(I))}catch{}lt("lv_ecosystem_toggles_v1");try{y.applyEcosystemToggleSideEffects?.(I)}catch{}try{c.dispatchEvent?.(new ve("lv-ecosystem-toggles-changed",{detail:I}))}catch{}_=!0}if(u&&p===!1){try{s?.setItem("lv_block_assistant_enabled_v1","false")}catch{}n.cachedEnabled=!1,n.noExplicitLs=!1;try{let A=s?.getItem("lv_ecosystem_toggles_v1");if(A){let S=JSON.parse(A);S&&typeof S=="object"&&S.blockAssistant!==!1&&(S.blockAssistant=!1,s?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(S)))}}catch{}lt("lv_ecosystem_toggles_v1"),n.cachedEnabled=!1;try{le().dispose()}catch{}Ot();try{c.dispatchEvent?.(new ve("lv-block-assistant-toggle",{detail:{enabled:!1}}))}catch{}}else if(u&&p===!0){try{s?.setItem("lv_block_assistant_enabled_v1","true")}catch{}n.cachedEnabled=!0,n.noExplicitLs=!1;try{let A=s?.getItem("lv_ecosystem_toggles_v1");if(A){let S=JSON.parse(A);S&&typeof S=="object"&&S.blockAssistant!==!0&&(S.blockAssistant=!0,s?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(S)))}}catch{}lt("lv_ecosystem_toggles_v1"),n.cachedEnabled=!0,An();try{c.dispatchEvent?.(new ve("lv-block-assistant-toggle",{detail:{enabled:!0}}))}catch{}}else _&&lt("lv_ecosystem_toggles_v1")})();n.prefsSyncPromise=e;try{await e}finally{n.prefsSyncPromise===e&&(n.prefsSyncPromise=null)}};if(typeof c<"u")try{On()}catch{}return{version:Vn,LV_KIT_PREFS_FILE_PATH:Et,syncPrefsFromDisk:On,savePrefsToDisk:Ir,BLOCK_MORPH_TARGETS:et,extractCoreMarkdown:Ut,detectCurrentBlockType:Wt,isBlockOrProtyleReadOnly:ae,isFlashcardBlockElement:vn,buildBlockSnapshot:ut,safeTransformBlockMarkdown:jt,getPureBlockMarkdown:pt,morphBlockTypeTo:Zt,openBlockTypeMorphPicker:Tn,initCuratedActions:_n,scanPlugins:wt,openStoreDialog:Tr,openUniqueBamMenu:Sr,executeDoubleClickActionInternal:Hn,readStoreConfigFromStorage:Je,writeStoreConfigToStorage:St,resetStoreConfigToDefault:Qn,hasLegacyBlockAssistantCustomization:bn,normalizeBlockActionId:Dt,normalizeDoubleClickActionId:Ke,invalidateStoreConfigCache:()=>{qe=null},syncSharedCapsuleState:An,teardownSharedCapsuleController:Ot,unmountSharedCapsule:ke,cancelPendingCapsuleSchedule:Me,refreshCapsuleInternal:ur,getSharedCapsuleStatus:pr,handleAltBKeyDown:fr,registerBaNativeSlotsHost:lr,unregisterBaNativeSlotsHost:cr,notifyMenuClosedByTrigger:()=>{kt(),Xe=ie.now()},getScanCacheStatus:()=>({lastScanTime:Nt,scanCount:Mn,fingerprint:nn,ttlMs:Sn})}}var Dn={protocol:210,init:Fn};try{if(typeof window<"u"){let y=window;y.__LV_KIT_CHUNKS__||(y.__LV_KIT_CHUNKS__={}),y.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=Dn}}catch{}var Yr=Dn;return Jr(Xr);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
