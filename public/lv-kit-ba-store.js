/* lv-kit-ba-store v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var pn=Object.defineProperty;var Ur=Object.getOwnPropertyDescriptor;var Wr=Object.getOwnPropertyNames;var Gr=Object.prototype.hasOwnProperty;var Jr=(y,c)=>{for(var i in c)pn(y,i,{get:c[i],enumerable:!0})},Qr=(y,c,i,re)=>{if(c&&typeof c=="object"||typeof c=="function")for(let be of Wr(c))!Gr.call(y,be)&&be!==i&&pn(y,be,{get:()=>c[be],enumerable:!(re=Ur(c,be))||re.enumerable});return y};var Yr=y=>Qr(pn({},"__esModule",{value:!0}),y);var eo={};Jr(eo,{buildDeleteBlockTransaction:()=>bn,buildInsertBlockTransaction:()=>fn,createBaStoreChunk:()=>Vn,default:()=>Zr,getProtyleForBlockElement:()=>Dn});var Xr=`:is(#lv-block-action-store-mask,#lv-block-ai-result-card,.lv-bam){--lv-ba-warn-text:#b45309;--lv-ba-ok-text:#047857;--lv-ba-info-text:#0284c7}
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
`;function Dn(y,c){if(!c)return null;let i=[],re=Q=>{Q&&typeof Q=="object"&&!i.includes(Q)&&i.push(Q)},be=Q=>{Q?.transaction?re(Q):Q?.protyle?.transaction&&re(Q.protyle)};be(y?.siyuan?.mobile?.editor),be(y?.siyuan?.mobile?.popEditor);for(let Q of y?.siyuan?.blockPanels||[]){be(Q?.editor);for(let ve of Q?.editors||[])be(ve);for(let ve of Object.values(Q?.refDefEditors||{}))be(ve)}for(let Q of y?.siyuan?.dialogs||[])for(let ve of Object.values(Q?.editors||{}))be(ve);let le=Q=>{let ve=Q?.children;if(Array.isArray(ve))for(let Ce of ve)be(Ce?.model?.editor),Ce?.children&&le(Ce)};le(y?.siyuan?.layout?.layout),le(y?.siyuan?.layout?.centerLayout);for(let Q of i)try{if((Q?.protyle?.wysiwyg?.element||Q?.wysiwyg?.element)?.contains?.(c)||Q?.protyle?.element?.contains?.(c)||Q?.element?.contains?.(c))return Q}catch{}return null}function fn(y){let c=`<div data-node-id="${y.newID}" data-type="NodeParagraph" class="p"><div contenteditable="true" spellcheck="false"></div><div class="protyle-attr" contenteditable="false"></div></div>`,i={action:"insert",id:y.newID,data:c,parentID:y.parentID};return y.position==="above"?i.nextID=y.blockID:i.previousID=y.blockID,{doOperations:[i],undoOperations:[{action:"delete",id:y.newID}]}}function bn(y){let c={action:"insert",id:y.blockID,data:y.dom,parentID:y.parentID};return y.previousID?c.previousID=y.previousID:y.nextID&&(c.nextID=y.nextID),{doOperations:[{action:"delete",id:y.blockID}],undoOperations:[c]}}function Vn(y){let c=y.window,i=y.document,re=y.localStorage,be=y.navigator||(typeof globalThis<"u"?globalThis.navigator:void 0),le=y.Date||globalThis.Date,Q=y.fetch,ve=y.CustomEvent,Ce=y.setTimeout,rt=y.clearTimeout,Ue=y.requestAnimationFrame,ot=y.cancelAnimationFrame,Un=y.PROTOCOL_VERSION??210,Ne=y.safeNodeContains||((t,e)=>{if(!t||!e||typeof t!="object"||typeof e!="object")return!1;let n=t;if(typeof n.contains!="function")return!1;try{if(typeof Node=="function"){let r=t instanceof Node,o=e instanceof Node;if(r&&!o||!o&&typeof e.nodeType!="number")return!1}else if(typeof e.nodeType!="number")return!1;return!!n.contains(e)}catch{return!1}}),G=y.escapeHtml,We=y.lvSurfaceStack,Wn=y.getSharedLaunchpadRegistry,Ge=y.isMobileFrontend,d=y.showMessage,W=y.lvKernelPost,Gn=y.mountLvAiThinkingCard,Je=y.queryActiveProtyle,Ft=y.lvConfirm,Jn=y.lvPrompt,Ct=t=>{if(!(!t||!t.hasAttribute?.("data-node-id")))return t.getAttribute("data-node-id")||void 0},Lt=(t,e)=>t?.parentElement?.closest?.("[data-node-id]")?.getAttribute("data-node-id")||String(e?.block?.id||e?.block?.rootID||""),_t=(t,e)=>{let n=Dn(c,t);return!n||typeof n.transaction!="function"?(d(`当前块不在可撤销编辑器中，已取消${e}`,2600,"info","块助手"),null):n},Qn=y.openQuickWorkspaceConfig,xe=y.readBlockAssistantEnabled,Yn=y.setBlockAssistantEnabledInternal,Dt="lv_block_assistant_custom_actions_v1",St="lv_block_assistant_store_v1",Vt="lv_block_action_store_v1",qe=y.DEFAULT_DOUBLE_CLICK_ACTION_ID||"morph-block-type",Se=y.DOUBLE_CLICK_ACTION_DISABLED||"none",at=["morph-block-type","focus-block","copy-block-ref","toggle-block-fold","duplicate-block"],it=["morph-block-type","focus-block","copy-embed-ref","toggle-block-fold","duplicate-block","native-move-up","native-move-down","insert-block-above","insert-block-below","cut-block","delete-block","copy-block-content","copy-block-ref","copy-plain-text","copy-block-id","edit-card-qa","make-cloze","make-occlusion","make-superblock-card","add-to-deck","to-exam-question","exam-ai-generate","to-glean-library","ghostreader-explain","capture-quote-common","contacts-interaction","bind-checkin-item","add-memo","copy-code-for-snippet","community-mindmap","plugin-pangu-spacing","plugin-convert-punctuation","plugin-database-attr","plugin-wordcount","plugin-toc-locate","plugin-mermaid-zoom"],gn=new Set(["plugin-code-run","plugin-calendar-event","plugin-kanban-card","plugin-card-toolbox-qa","plugin-dailynote-append","plugin-image-tools","custom-actions-script","plugin-table-format"]),jt=t=>{let e=String(t??"").trim();return e==="speedswitch-workbench"?"copy-code-for-snippet":e==="add-checkin-item"?"bind-checkin-item":e==="toggle-fold-block"?"toggle-block-fold":e==="native-clone-block"?"duplicate-block":e},De=t=>{let e=String(t??"").trim();if(!e)return qe;if(e===Se||e==="off"||e==="disabled")return Se;let n=jt(e);return!n||gn.has(n)||n==="delete-block"||n==="cut-block"?qe:n},Bt=t=>{let e=[];for(let n of t){let r=jt(n);!r||gn.has(r)||e.includes(r)||e.push(r)}return e},Re=null,st=t=>({...t,enabledActionIds:[...t.enabledActionIds],pinnedActionIds:[...t.pinnedActionIds]}),Qe=()=>{if(Re!==null)return st(Re);let t=()=>({version:1,enabledActionIds:[...it],pinnedActionIds:[...at],doubleClickActionId:qe});try{if(typeof re>"u")return t();let n=re.getItem(St)||re.getItem(Vt);if(!n){let o=t();return Re=st(o),o}let r=JSON.parse(n);if(r&&Array.isArray(r.enabledActionIds)&&Array.isArray(r.pinnedActionIds)){let o={...r,enabledActionIds:Bt(r.enabledActionIds),pinnedActionIds:Bt(r.pinnedActionIds),doubleClickActionId:De(r.doubleClickActionId)};return Re=st(o),o}}catch{}let e=t();return typeof re<"u"&&(Re=st(e)),e},Mt=t=>{try{let e=Qe(),n={...t,version:typeof t.version=="number"?t.version:1,enabledActionIds:Bt(Array.isArray(t.enabledActionIds)?t.enabledActionIds:e.enabledActionIds),pinnedActionIds:Bt(Array.isArray(t.pinnedActionIds)?t.pinnedActionIds:e.pinnedActionIds),doubleClickActionId:t.doubleClickActionId!==void 0?De(t.doubleClickActionId):e.doubleClickActionId||qe,updatedAt:le.now()};Re=st(n),typeof re<"u"&&(re.setItem(St,JSON.stringify(n)),typeof c<"u"&&c.dispatchEvent(new ve("lv-block-action-store-updated",{detail:n})))}catch{}},Xn=()=>{let t={version:1,enabledActionIds:[...it],pinnedActionIds:[...at],doubleClickActionId:qe};return Mt(t),t},mn=t=>{try{let e=JSON.parse(t.getItem(Dt)||"null");if(Array.isArray(e)&&e.length>0)return!0}catch{}for(let e of[St,Vt])try{let n=JSON.parse(t.getItem(e)||"null");if(!n||typeof n!="object")continue;if(typeof n.updatedAt=="number"&&n.updatedAt>0||Array.isArray(n.pinnedActionIds)&&JSON.stringify(n.pinnedActionIds)!==JSON.stringify(at)||Array.isArray(n.enabledActionIds)&&JSON.stringify(n.enabledActionIds)!==JSON.stringify(it)||typeof n.doubleClickActionId=="string"&&n.doubleClickActionId&&n.doubleClickActionId!==qe)return!0}catch{}try{let e=JSON.parse(t.getItem("lv_cards_block_action_usage")||"null");if(e&&typeof e=="object"&&!Array.isArray(e)&&Object.keys(e).length>0)return!0}catch{}return!1},lt=()=>{try{if(typeof re>"u")return[];let t=re.getItem(Dt);if(!t)return[];let e=JSON.parse(t);return Array.isArray(e)?e.filter(n=>n&&(n.actionType==="prefix-suffix"||n.actionType==="attr")):[]}catch{return[]}},Ut=t=>{try{typeof re<"u"&&re.setItem(Dt,JSON.stringify(t))}catch{}},ct=t=>{(!t||t===St||t===Vt)&&(Re=null),y.invalidateBlockAssistantConfigCache?.(t)},Ae=y.sharedBlockActions,It=y.blockAssistantOwners,Zn=y.ensureNoticeKitAiHubMounted,ce=y.getCleanBlockText,Ve=y.isInsidePluginReviewOrPreviewSubtree,Ke=y.isExcludedBlockAssistElement,er=y.isInsideEditorZeroTouchSubtree||(()=>!1),yn=y.cleanupLegacyBlockAssistantDomResidues||(()=>{}),dt=y.promoteListItemPrimaryAnchor||(t=>t||null),$t=y.getLvEcosystemToggles||(()=>({})),hn=y.isIsolatedSettingsOrChildWindow||(()=>!1),ut=y.blockAssistantOpenFns||new Map,tr=y.blockAssistantBadgeProviders||new Map,vn=y.getBlockAssistantLeader||(()=>null),xn=y.isReadOnlySafeBlockAction,H=y.queryBlockElementById,oe=(t,e)=>{try{let n=typeof c<"u"?c:null;if(n?.siyuan?.isReadOnly===!0||n?.isReadOnly===!0||n?.siyuan?.config?.readonly===!0||n?.siyuan?.isPublish===!0)return!0;let r=e||(t?H(t):null),o=r?.closest?.(".protyle")||Je();if(o&&(o.disabled===!0||o?.model?.editor?.protyle?.disabled===!0||o.getAttribute?.("data-readonly")==="true"||o.classList?.contains?.("protyle--readonly"))||r?.closest?.(".protyle-preview"))return!0;let a=A=>{if(!A)return!1;for(let v of["custom-sy-readonly","custom-siyuan-readonly"]){let M=A.getAttribute?.(v);if(M==="true"||M==="1")return!0}return!1},s=r?.closest?.(".protyle-wysiwyg")||o?.querySelector?.(".protyle-wysiwyg"),l=o?.querySelector?.(".protyle-title");for(let A of[r,s,o,l])if(a(A))return!0;if(Ge())return n?.siyuan?.mobile?.editor?.protyle?.disabled===!0;let p=typeof i<"u"?i.activeElement:null,u=!!(r?.getAttribute?.("contenteditable")==="true"||r?.isContentEditable===!0||r?.querySelector?.('[contenteditable="true"]')),g=!!(p&&Ne(s,p)&&(p.getAttribute?.("contenteditable")==="true"||p.isContentEditable===!0));if(s?.getAttribute?.("contenteditable")==="false"&&!u&&!g||r?.getAttribute?.("contenteditable")==="false"&&!u&&!g)return!0}catch{}return!1},nr=["custom-riff-decks","custom-riff-title","custom-lv-question","custom-lv-answer","custom-card-answer","custom-riff-answer"],kn=t=>{if(!t||typeof t.hasAttribute!="function"||t.getAttribute?.("data-flashcard-source")==="false")return!1;if(t.getAttribute?.("data-flashcard-source")==="true")return!0;for(let e of nr)if(t.hasAttribute(e)){let n=t.getAttribute?.(e);if(n!=null&&String(n).trim()!=="")return!0}return!1},pt=(t,e)=>{let n=dt(e||H(t)),r=n?.getAttribute?.("data-node-id")||t,o=n?.getAttribute?.("data-type")||"",a=n?.getAttribute?.("data-subtype")||"",s=o==="NodeHeading"?"heading":o==="NodeCodeBlock"?"code":o==="NodeMathBlock"?"math":o==="NodeTable"?"table":o==="NodeAttributeView"?"av":o==="NodeList"||o==="NodeListItem"?a==="t"?"task":a==="o"?"ordered-list":"list":o==="NodeBlockquote"?"quote":o==="NodeSuperBlock"?"superblock":o==="NodeDocument"?"document":"paragraph",l=ce(n),p=!!n?.querySelector?.("img"),u=!!n?.querySelector?.("svg"),g=!!(/^(mermaid|echarts|graphviz|plantuml)$/i.test(a)||n?.querySelector?.('[data-subtype="mermaid"], .language-mermaid')),A=kn(n),v=!!(n?.getAttribute?.("fold")==="1"||n?.getAttribute?.("data-fold")==="1"||n?.classList?.contains?.("protyle-wysiwyg--fold")),P=(n?.closest?.(".protyle")||Je())?.querySelector?.(".protyle-wysiwyg")?.getAttribute?.("data-doc-id")||void 0;return{blockId:r,docId:P,blockKind:s,rawType:o,subtype:a,cleanText:l,hasText:l.length>0,hasImage:p,hasSvg:u,hasMermaid:g,isDocument:o==="NodeDocument",isCard:A,isAv:s==="av",isFolded:v,isReadOnly:oe(r,n)}},ft=(t,e)=>hr(t,e),Wt=(t,e)=>vr(t,e),Gt=t=>xr(t),Jt=(t,e)=>kr(t,e),de=y.getBlockAssistantHub,bt=y.removeDetachedBodyPortalById,gt=y.removeDetachedBodyPortalsBySelector,mt=()=>ut.has("siyuan-lv-cards")||!!(typeof i<"u"&&i.getElementById?.("lv-cards-floating-pill")),Ht="lv-shared-block-capsule",wn=60,rr=110,or=280,ar=650,ir='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><path d="M17.5 14v7M14 17.5h7" fill="none"/></svg>',yt=()=>{if(Ge()||(typeof c<"u"&&c.innerWidth||1200)<=768)return!0;try{return typeof c<"u"&&typeof c.matchMedia=="function"&&!!c.matchMedia("(pointer: coarse)")?.matches}catch{return!1}},ge=null,ht=null,Ye="",$e=null,D=null,vt=!1,xt=null,kt=null,Xe=null,Le=null,Be=!1,Qt=0,Pt=NaN,En=NaN,Ot=0,zt=null,Ze=0,wt=()=>{xt!==null&&(rt(xt),xt=null)},Me=()=>{if(kt!==null&&(rt(kt),kt=null),Xe!==null){try{typeof ot=="function"?ot(Xe):rt(Xe)}catch{}Xe=null}Be=!1,Le=null},ke=(t=!1)=>{if(wt(),ge){try{er(ge)||ge.remove()}catch{}t&&(ge=null,ht=null,Ye="")}t&&typeof i<"u"&&bt(Ht),$e=null,D=null},Nt=()=>{if(Me(),ke(!0),Pt=NaN,En=NaN,Ot=0,zt){try{zt()}catch{}zt=null}vt=!1},sr=t=>{if(!t||t.isConnected===!1||typeof t.closest=="function"&&t.closest(".fn__none"))return!1;if(typeof i<"u"&&i.body){let e=t,n=0;for(;e&&n<64;){if(e.isConnected===!1||e.classList?.contains?.("fn__none"))return!1;if(e===i.body)return!0;e=e.parentElement,n++}if(e!==i.body)return!1}return!0},je=t=>{if(!t)return null;let e=typeof t.width=="number"?t.width:typeof t.right=="number"&&typeof t.left=="number"?t.right-t.left:0,n=typeof t.height=="number"?t.height:typeof t.bottom=="number"&&typeof t.top=="number"?t.bottom-t.top:0,r=typeof t.top=="number"?t.top:0,o=typeof t.bottom=="number"?t.bottom:r+n,a=typeof t.left=="number"?t.left:0,s=typeof t.right=="number"?t.right:a+e;return{width:e,height:n,top:r,bottom:o,left:a,right:s}},An=t=>{let e=je(t);if(!e)return!1;let n=typeof c<"u"&&c.innerHeight||900;return e.width>0&&e.height>0&&e.bottom>24&&e.top<n-24},He=(t,e)=>{if(!t||typeof t.getAttribute!="function"||!sr(t)||!t.getAttribute("data-node-id")||t.getAttribute("data-type")==="NodeDocument"||t.id===Ht||t.classList?.contains?.("lv-shared-ba-capsule")||Ke(t)||Ve(t)||t.classList?.contains?.("protyle-title")||t.querySelector?.(":scope > .protyle-title__input"))return!1;if(e?.checkRect&&typeof t.getBoundingClientRect=="function")try{if(!An(t.getBoundingClientRect()))return!1}catch{return!1}return!0},Tn=()=>De(Qe().doubleClickActionId),lr=()=>{if(ge)return ge;typeof i<"u"&&bt(Ht);let t=i.createElement("div");t.id=Ht,t.className="lv-shared-ba-capsule",t.setAttribute("data-lv-shared-capsule","true");let e=i.createElement("button");e.type="button",e.className="lv-shared-ba-capsule__trigger",e.setAttribute("data-role","capsule-trigger"),e.setAttribute("aria-label","小驴块助手"),e.innerHTML=ir;let n=()=>{if(!xe()||mt())return;let r=$e,o=D;if(!r||!o||!He(o,{checkRect:!0})){ke(!1);return}de().openMenu(r,ht||o)};return e.addEventListener("mousedown",r=>{r.preventDefault(),r.stopPropagation()}),e.addEventListener("click",r=>{if(r.stopPropagation(),wt(),typeof i<"u"&&i.querySelector?.(".lv-bam")){gt(".lv-bam, .lv-bam-mobile-mask"),Ze=0;return}if(Ze>0&&le.now()-Ze<400){Ze=0;return}if(Tn()===Se){n();return}r.detail&&r.detail>=2||(xt=Ce(()=>{xt=null,n()},180))}),e.addEventListener("dblclick",r=>{r.preventDefault(),r.stopPropagation(),wt(),Ze=0,gt(".lv-bam");let o=$e,a=D;if(!o||!a||!He(a,{checkRect:!0})){ke(!1);return}let s=pt(o,a);On(o,s)}),t.appendChild(e),ge=t,ht=e,Ye="",t},Yt=()=>{if(typeof i>"u"||typeof i.querySelectorAll!="function")return!1;try{if(typeof i.querySelector=="function"&&i.querySelector(".b3-dialog--open"))return!0;let t=i.querySelectorAll("dialog[open]");for(let e=0;e<t.length;e++){let n=t[e];if(!(!n||n.hidden===!0||n.style?.display==="none"||n.classList?.contains?.("fn__none")))return!0}}catch{}return!1},cr=t=>{let e=t;if(!e||e.nodeType!==1)return!1;try{let n=e.classList;return n?.contains?.("b3-dialog")||n?.contains?.("b3-dialog--open")||n?.contains?.("b3-menu")||e.id==="commonMenu"?!0:!!e.querySelector?.(".b3-dialog, .b3-menu, #commonMenu")}catch{return!1}},Xt=t=>{let e=vn();if(typeof i>"u"||!i.body||!xe()||$t().blockAssistantAltBOnly===!0||hn()||mt()||yt()||Yt()||It.size===0&&!e||!He(t)){ke(!1);return}let n=t.getAttribute("data-node-id")||"";if(!n){ke(!1);return}let r=oe(n,t)?"true":"false";if($e===n&&D===t&&ge?.isConnected&&ge.parentElement===i.body&&ge.getAttribute?.("data-readonly")===r)return;let o=null;try{if(typeof t.getBoundingClientRect=="function"&&(o=je(t.getBoundingClientRect()),!An(o))){ke(!1);return}}catch{ke(!1);return}let a=typeof c<"u"&&c.innerWidth||1200,s=typeof c<"u"&&c.innerHeight||900;if(o){let T=t.closest?.(".protyle-content")||t.closest?.(".protyle")||t.closest?.(".protyle-wysiwyg"),L=a;if(T&&typeof T.getBoundingClientRect=="function")try{let C=je(T.getBoundingClientRect());C&&C.width>o.width+16&&(L=Math.min(a,C.right))}catch{}if(L-(o.right+8)<56){ke(!1);return}}qt(),wt();let l=pt(n,t),p=null;for(let T of tr.values())try{let L=T(n,t);if(L&&(L.isCard||L.dotColor||L.tooltipHint)){p=L,L.isCard&&(l.isCard=!0);break}}catch{}let u=Tn(),g=u!==Se?Ae.get(u):null,A=g&&g.installed!==!1?`双击：${g.label}`:"双击已关闭",v=lr();$e=n,D=t,v.setAttribute("data-block-id",n),v.setAttribute("data-readonly",l.isReadOnly?"true":"false"),v.setAttribute("data-is-card",l.isCard?"true":"false");let M=`${l.isReadOnly?"1":"0"}|${l.isCard?"1":"0"}|${p?.tooltipHint||""}|${A}`;Ye!==M&&(Ye=M,ht&&ht.setAttribute("title",`${l.isReadOnly?"只读":""}块助手 · ${p?.tooltipHint||(l.isCard?"已制卡":"点击展开菜单")} · ${A}`)),(!v.isConnected||v.parentElement!==i.body)&&i.body.appendChild(v);let P=T=>{let L=Math.max(26,Number(v.offsetWidth)||26),C=Math.max(26,Number(v.offsetHeight)||26),U=Math.max(8,a-L-8),z=Math.max(8,s-C-8),k=(N,R,J)=>Math.max(R,Math.min(J,N)),_=T?T.right+8:240;if(T&&D)try{let N=null;if(typeof D.querySelector=="function")try{N=D.querySelector(":scope > .protyle-attr > .protyle-attr--refcount")}catch{}if(!N&&D.children)for(let R=0;R<D.children.length;R++){let J=D.children[R];if(J?.classList?.contains?.("protyle-attr")){N=J.querySelector?.(".protyle-attr--refcount");break}}if(N&&typeof N.getBoundingClientRect=="function"){let R=je(N.getBoundingClientRect());if(R&&R.width>0&&R.right>T.right){let J=Math.max(T.right+8,R.right+6);J<=U&&(_=J)}}}catch{}let w=k(_,8,U),B=k(T?T.top:72,8,z);v.style.transform=`translate3d(${Math.round(w)}px, ${Math.round(B)}px, 0)`};if(P(o),!v.__lvHoverPosBound){v.__lvHoverPosBound=!0;let T=()=>{if(!(!D||typeof D.getBoundingClientRect!="function"))try{P(je(D.getBoundingClientRect()))}catch{}};v.addEventListener("mouseenter",T),v.addEventListener("focusin",T)}},Zt=t=>{if(typeof c>"u"||!t)return;let e=c;if(e.__LV_BA_NATIVE_ACTIVE__?.host===t)return;try{t.addIcons?.('<symbol id="iconLvBa" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M17.5 14v7M14 17.5h7" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>')}catch{}let n=l=>{if(!xe())return;let p=l?.protyle||l,u=null,g=M=>{let P=M&&(M.nodeType===1?M:M.parentElement),T=dt(P?.closest?.(".protyle-wysiwyg [data-node-id]"));T&&!Ke(T)&&T.getAttribute("data-type")!=="NodeDocument"&&(u=T)};if(g(p?.toolbar?.range?.startContainer),!u&&typeof i<"u")try{g(i.getSelection?.()?.anchorNode)}catch{}let A=p?.wysiwyg?.element||Je()?.querySelector?.(".protyle-wysiwyg");!u&&A?.querySelector&&(u=A.querySelector(".protyle-wysiwyg--select[data-node-id], [data-node-id]:focus-within")||A.querySelector('[data-node-id]:not([data-type="NodeDocument"])')),u=dt(u);let v=u?.getAttribute?.("data-node-id")||"";if(!v||!u){d("请先轻触或选中正文块",1800,"info","块助手");return}de().openMenu(v,u)},r=typeof t.updateProtyleToolbar=="function"?t.updateProtyleToolbar:null;t.updateProtyleToolbar=function(l){let p=r?r.call(this,l):l,u=Array.isArray(p)?p:Array.isArray(l)?l:[];return xe()&&Ge()&&!ut.has("siyuan-lv-cards")&&!u.some(g=>g?.name==="lv-block-assistant")?[...u,{name:"lv-block-assistant",icon:"iconLvBa",tip:"小驴块助手",tipPosition:"n",click:g=>n(g)}]:u};let o=l=>{let p=l?.detail;if(!xe()||ut.has("siyuan-lv-cards")||!p?.blockElements?.length)return;let u=p.blockElements[0],g=u?.getAttribute?.("data-node-id");if(!g||!u)return;let A={icon:"iconLvBa",label:"小驴块助手",click:()=>de().openMenu(g,u)};typeof p.menu?.addItem=="function"?p.menu.addItem(A):Array.isArray(p.menu)&&p.menu.push(A)};try{t.eventBus?.on?.("click-blockicon",o)}catch{}let a=!1,s=()=>{let l=xe()&&Ge()&&!ut.has("siyuan-lv-cards");if(l&&!a&&typeof t.addBreadcrumbButton=="function")try{t.addBreadcrumbButton({id:"lv-block-assistant",icon:"iconLvBa",title:"小驴块助手",callback:(p,u)=>n(u)}),a=!0}catch{}else if(!l&&a){try{t.removeBreadcrumbButton?.("lv-block-assistant")}catch{}a=!1}};s(),typeof c?.addEventListener=="function"&&c.addEventListener("lv-block-assistant-toggle",s),e.__LV_BA_NATIVE_ACTIVE__={host:t,cleanup:()=>{if(typeof c?.removeEventListener=="function"&&c.removeEventListener("lv-block-assistant-toggle",s),a){try{t.removeBreadcrumbButton?.("lv-block-assistant")}catch{}a=!1}try{t.eventBus?.off?.("click-blockicon",o)}catch{}if(r)t.updateProtyleToolbar=r;else try{delete t.updateProtyleToolbar}catch{}}}},dr=t=>{if(typeof c>"u"||!t||typeof t!="object")return;let e=c;Array.isArray(e.__LV_BA_NATIVE_HOSTS__)||(e.__LV_BA_NATIVE_HOSTS__=[]),e.__LV_BA_NATIVE_HOSTS__.includes(t)||e.__LV_BA_NATIVE_HOSTS__.push(t),!e.__LV_BA_NATIVE_ACTIVE__&&(t.eventBus||t.addBreadcrumbButton||t.updateProtyleToolbar||t.app)&&Zt(t)},ur=t=>{if(typeof c>"u"||!t)return;let e=c,n=Array.isArray(e.__LV_BA_NATIVE_HOSTS__)?e.__LV_BA_NATIVE_HOSTS__:[];if(e.__LV_BA_NATIVE_ACTIVE__?.host===t){try{e.__LV_BA_NATIVE_ACTIVE__.cleanup()}catch{}e.__LV_BA_NATIVE_ACTIVE__=null;for(let r of n)if(r&&r!==t&&(r.eventBus||r.addBreadcrumbButton||r.updateProtyleToolbar||r.app)){Zt(r);break}}},pr=()=>{if(typeof c>"u")return;let t=c;if(!(t.__LV_BA_NATIVE_ACTIVE__||!Array.isArray(t.__LV_BA_NATIVE_HOSTS__))){for(let e of t.__LV_BA_NATIVE_HOSTS__)if(e&&(e.eventBus||e.addBreadcrumbButton||e.updateProtyleToolbar||e.app)){Zt(e);break}}},Cn=()=>{!vt&&typeof i<"u"&&i.body&&yn({keepStoreDialog:!0});let t=vn();if(typeof i>"u"||!xe()||hn()||mt()||It.size===0&&!t){Nt();return}if(pr(),vt||typeof i.addEventListener!="function")return;yn({keepStoreDialog:!0});let e=()=>Qt>0&&le.now()-Qt<ar,n="#lv-shared-block-capsule, .lv-bam, #lv-block-action-store-mask, #lv-block-type-picker-root",r=k=>{if(!k||typeof k.closest!="function")return null;if(k.closest(n))return D&&He(D)?D:null;if(k.closest(".protyle-attr, .protyle-icons, [data-flashcard-badge]")||Ke(k)||Ve(k))return null;let _=dt(k.closest(".protyle-wysiwyg [data-node-id]"));return He(_)?_:null},o=()=>!!(ge?.isConnected&&ge.parentElement===i.body),a=()=>{Me(),(o()||D||$e)&&ke(!1)},s=null;(()=>{if(!(typeof MutationObserver!="function"||!i.body))try{s=new MutationObserver(k=>{for(let _ of k){let w=_.addedNodes;for(let B=0;B<w.length;B++)if(cr(w[B])){a();return}}}),s.observe(i.body,{childList:!0})}catch{s=null}})();let p=()=>{Qt=le.now(),a()},u=(k,_=wn)=>{if($t().blockAssistantAltBOnly===!0||yt()||Yt()){a();return}if(e())return;if(k){if(k===D&&o()){Be&&Le!==k&&Me();return}}else if(!D&&!o()){Be&&Le!==null&&Me();return}if(Be&&Le===k)return;Me(),Be=!0,Le=k,kt=(typeof c<"u"&&typeof c.setTimeout=="function"?c.setTimeout:Ce)(()=>{if(kt=null,!Be||e()||yt()){Be=!1,Le=null,a();return}if(Le&&!He(Le)){Be=!1,Le=null,ke(!1);return}let B=()=>{if(Xe=null,!Be||e()||yt()){Be=!1,Le=null,a();return}let N=Le;Be=!1,Le=null,!N||!He(N)?ke(!1):(N!==D||!o())&&Xt(N)};typeof Ue=="function"?Xe=Ue(B):B()},_)},g=k=>{k.target?.closest?.(n)||Me()},A=(k,_)=>{if(!o()||!D||!ge||_===D||!He(D))return!1;let w=k.clientX,B=k.clientY;if(typeof w!="number"||typeof B!="number"||!Number.isFinite(w)||!Number.isFinite(B)||typeof D.getBoundingClientRect!="function")return!1;try{let N=je(D.getBoundingClientRect());if(!N)return!1;let R=typeof ge.getBoundingClientRect=="function"?je(ge.getBoundingClientRect()):null,j=!!(R&&R.width>0&&R.width<=60&&R.height>0&&R.height<=60)?R:{left:N.right+8,top:N.top,right:N.right+34,bottom:N.top+26,width:26,height:26},se=Math.min(N.top,j.top),ne=Math.max(N.bottom,j.bottom),S=Math.max(N.right,j.right);if(_&&Ne(_,D)&&B>=se-12&&B<=ne+12&&w>=N.left)return!0;let E=w<j.left?j.left-w:w>j.right?w-j.right:0,$=B<j.top?j.top-B:B>j.bottom?B-j.bottom:0;if(E<=24&&$<=24)return!0;if(B>=se-14&&B<=ne+14&&w>=N.left&&w<=S+16){if(!_)return!0;let q=le.now();if(Number.isFinite(Pt)&&Ot>0&&q-Ot<=1500&&w>=Pt-2&&w<=j.right+16)return!0}return!1}catch{return!1}},v=k=>{if(yt()||Yt()){a();return}if(e())return;let _=k;if(_.pointerType&&_.pointerType!=="mouse")return;let w=_.clientX,B=_.clientY,N=typeof w=="number"&&typeof B=="number"&&Number.isFinite(w)&&Number.isFinite(B),R=()=>{N&&(Pt=w,En=B,Ot=le.now())},J=_.target;if(J?.closest?.(n)){Me(),R();return}let j=r(J);if(o()&&D&&j!==D&&A(_,j)){Me(),R();return}R();let se=!!(j&&o()&&D&&j!==D);u(j,j?se?rr:wn:or)},M=k=>{let _=k,w=_.key||"";if(w==="Escape"){p();return}let B=w==="Shift"||w==="Control"||w==="Alt"||w==="Meta"||w==="CapsLock",N=w==="Backspace"||w==="Delete"||w==="Enter"||w==="ArrowUp"||w==="ArrowDown"||w==="ArrowLeft"||w==="ArrowRight",R=(_.ctrlKey||_.metaKey)&&!B&&/^(x|v|z|y|backspace|delete|enter)$/i.test(w);(N||R||!B&&!_.ctrlKey&&!_.metaKey&&!_.altKey)&&p()},P=()=>{p()},T=k=>{k.target?.closest?.(".lv-bam, #lv-block-action-store-mask, #lv-block-type-picker-root")||a()},L=()=>{a()},C=()=>{Ye="";let k=D;k?.isConnected&&($e=null,Xt(k))},U=k=>{if(ct(k?.key),!xe()){Nt();return}C()},z=[["keydown",M],["beforeinput",P],["input",P],["compositionstart",P],["cut",P],["paste",P],["scroll",T],["touchmove",T],["wheel",T]];i.addEventListener("pointerdown",g,{capture:!0,passive:!0}),i.addEventListener("pointermove",v,{passive:!0});for(let[k,_]of z)i.addEventListener(k,_,{capture:!0,passive:!0});typeof c<"u"&&typeof c.addEventListener=="function"&&(c.addEventListener("scroll",T,{passive:!0}),c.addEventListener("resize",L,{passive:!0}),c.visualViewport?.addEventListener?.("resize",L,{passive:!0}),c.addEventListener("lv-block-action-store-updated",C),c.addEventListener("lv-block-action-config-changed",C),c.addEventListener("storage",U)),zt=()=>{try{s?.disconnect()}catch{}s=null,i.removeEventListener("pointerdown",g,!0),i.removeEventListener("pointermove",v);for(let[k,_]of z)i.removeEventListener(k,_,!0);typeof c<"u"&&typeof c.removeEventListener=="function"&&(c.removeEventListener("scroll",T),c.removeEventListener("resize",L),c.visualViewport?.removeEventListener?.("resize",L),c.removeEventListener("lv-block-action-store-updated",C),c.removeEventListener("lv-block-action-config-changed",C),c.removeEventListener("storage",U))},vt=!0},fr=t=>{if(!xe()||mt()){ke(!1);return}let e=t?H(t):D;e&&He(e)&&(Ye="",$e=null,Xt(e))},br=()=>({wired:vt,mounted:!!(ge?.isConnected&&ge.parentElement===i.body&&D),activeBlockId:$e,cardsLeaderActive:mt()}),gr=t=>{if(!t||t.defaultPrevented||typeof i>"u"||!xe())return;let e=de();if(!e.leaderPlugin&&It.size===0||ut.has("siyuan-lv-cards")||i.getElementById("lv-cards-floating-pill"))return;try{let p=c?.siyuan?.config?.keymap?.editor?.general?.backlinks;if(p&&(typeof p.custom=="string"?p.custom:p.default)==="⌥B")return}catch{}let n=t.target;if(n&&(Ke(n)||Ve(n)))return;let r=null,o=Je();if(o&&typeof o.querySelector=="function"){let l=typeof o.querySelectorAll=="function"?Array.from(o.querySelectorAll(".protyle-wysiwyg [data-node-id]:focus-within")):[];r=(l.length>0?l[l.length-1]:null)||o.querySelector(".protyle-wysiwyg [data-node-id]:focus-within")||o.querySelector(".protyle-wysiwyg--select[data-node-id]")}if(!r&&typeof c?.getSelection=="function")try{let l=c.getSelection()?.anchorNode,u=(l&&(l.nodeType===1?l:l.parentElement))?.closest?.(".protyle-wysiwyg [data-node-id]");u&&!Ke(u)&&(r=u)}catch{}if(!r&&n&&typeof n.closest=="function"){let l=n.closest(".protyle-wysiwyg [data-node-id]");l&&!Ke(l)&&(r=l)}r=dt(r),r&&Ke(r)&&(r=null);let a=r?.getAttribute?.("data-node-id")||"";if(!a||!r)return;try{t.preventDefault?.()}catch{}let s=i.querySelector(`#lv-shared-block-capsule[data-block-id="${a}"] .lv-shared-ba-capsule__trigger`);e.openMenu(a,s&&s.isConnected!==!1?s:r)},et=null,mr=()=>{if(et){let t=et;et=null;try{t()}catch{}}bt("lv-block-focus-highlight-overlay")},yr=t=>{if(mr(),!t||typeof i>"u"||!i.body||typeof t.getBoundingClientRect!="function")return;let e=t.getBoundingClientRect();if(!e||e.width<=0||e.height<=0)return;let n=i.createElement("div");n.id="lv-block-focus-highlight-overlay",n.style.cssText=`position:fixed;left:${Math.round(e.left)}px;top:${Math.round(e.top)}px;width:${Math.round(e.width)}px;height:${Math.round(e.height)}px;border:2px solid var(--b3-theme-primary,#3575f0);border-radius:6px;pointer-events:none;z-index:var(--lv-z-float,960);`,i.body.appendChild(n);let r=null,o=()=>{r!==null&&(rt(r),r=null),et===o&&(et=null);try{i.removeEventListener("scroll",o,!0)}catch{}try{c?.removeEventListener?.("scroll",o),c?.removeEventListener?.("resize",o)}catch{}try{n.remove()}catch{}};et=o,r=Ce(o,1200);try{i.addEventListener("scroll",o,{capture:!0,passive:!0}),c?.addEventListener?.("scroll",o,{passive:!0}),c?.addEventListener?.("resize",o,{passive:!0})}catch{}},Ie=async t=>{try{if(typeof be<"u"&&be?.clipboard?.writeText)return await be.clipboard.writeText(t),!0}catch{}try{if(typeof i<"u"){let e=i.createElement("textarea");e.value=t,e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none",i.body.appendChild(e),e.select();let n=i.execCommand("copy");return e.remove(),n}}catch{}return!1},en=y.sanitizeLvUserError||((t,e="操作未完成，请稍后重试")=>String(t?.msg||t?.message||e)),qt=()=>{y.ensureStyles?.(),y.injectChunkStyles?.("lv-kit-ba-store",Xr)};qt();async function hr(t,e){try{let o=(await W("/api/block/getBlockKramdown",{id:t}))?.data?.kramdown;if(typeof o=="string"&&o.trim())return o.replace(/\{:[^}]*\}\s*$/g,"").trim()}catch{}if(e)return ce(e);let n=H(t);return ce(n)}function vr(t,e){if(!t||typeof t!="string")return"";let n=[],r=s=>(n.push(s),`@@LV_TOKEN_${n.length-1}@@`),o=t.replace(/(`[^`]+`|\$[^\$]+\$)/g,r);o=o.replace(/(!?\[[^\]]*\]\([^)]+\))/g,r),o=o.replace(/(\(\([0-9a-z\-]+(?:\s+["'][^"']*["'])?\)\))/g,r);let a=e(o);for(let s=n.length-1;s>=0;s--)a=a.replace(`@@LV_TOKEN_${s}@@`,n[s]??"");return a}let tt=[{id:"paragraph",name:"普通正文",glyph:"¶",shortcut:"0",category:"basic",description:"常规段落文本，清除标题与列表符号",formatMarkdown:t=>t},{id:"task",name:"待办任务",glyph:"☑",shortcut:"T",category:"basic",description:"带复选框的任务清单项 (* [ ])",formatMarkdown:t=>`* [ ] ${t}`},{id:"list",name:"无序列表",glyph:"•",shortcut:"U",category:"basic",description:"圆点项目符号无序列表 (*)",formatMarkdown:t=>`* ${t}`},{id:"ordered-list",name:"有序列表",glyph:"1.",shortcut:"O",category:"basic",description:"递增数字顺序列表 (1.)",formatMarkdown:t=>`1. ${t}`},{id:"h1",name:"一级标题",glyph:"H1",shortcut:"1",category:"heading",description:"最高级别大纲章节标题 (#)",formatMarkdown:t=>`# ${t}`},{id:"h2",name:"二级标题",glyph:"H2",shortcut:"2",category:"heading",description:"核心分区次级标题 (##)",formatMarkdown:t=>`## ${t}`},{id:"h3",name:"三级标题",glyph:"H3",shortcut:"3",category:"heading",description:"小节与知识点标题 (###)",formatMarkdown:t=>`### ${t}`},{id:"h4",name:"四级标题",glyph:"H4",shortcut:"4",category:"heading",description:"细分小标题 (####)",formatMarkdown:t=>`#### ${t}`},{id:"h5",name:"五级标题",glyph:"H5",shortcut:"5",category:"heading",description:"五级辅助段标 (#####)",formatMarkdown:t=>`##### ${t}`},{id:"h6",name:"六级标题",glyph:"H6",shortcut:"6",category:"heading",description:"六级末级段标 (######)",formatMarkdown:t=>`###### ${t}`},{id:"quote",name:"引述高亮",glyph:"❝",shortcut:"Q",category:"container",description:"带侧边线的引文/重点批注块 (>)",formatMarkdown:t=>t.split(/\r?\n/).map(e=>e.trim()?`> ${e}`:">").join(`
`)},{id:"callout",name:"提示块",glyph:"💡",shortcut:"N",category:"container",description:"带高亮背景与图标的提示容器 (> [!NOTE])",formatMarkdown:t=>`> [!NOTE]
> ${t}`},{id:"code",name:"代码块",glyph:"</>",shortcut:"C",category:"container",description:"等宽代码高亮容器 (```)",formatMarkdown:t=>"```\n"+t+"\n```"},{id:"math",name:"数学公式",glyph:"∑",shortcut:"M",category:"container",description:"LaTeX 块级居中数学公式 ($$)",formatMarkdown:t=>`$$
`+t+`
$$`},{id:"superblock",name:"超级块",glyph:"⊞",shortcut:"S",category:"container",description:"将块包装为超级块布局容器 ({{{ ... }}})",formatMarkdown:t=>`{{{
${t}
}}}`}];function xr(t){if(!t||typeof t!="string")return"";let e=t.replace(/\{:[^}]*\}\s*$/g,"").trim(),n=e.match(/^\{\{\{(?:row|col)?\s*\r?\n([\s\S]*?)\r?\n\}\}\}$/);if(n)return Gt((n[1]??"").trim());let r=e.match(/^```[^\r\n]*\r?\n([\s\S]*?)\r?\n?```$/);if(r)return(r[1]??"").trim();let o=e.match(/^\$\$[\s\r\n]*([\s\S]*?)[\s\r\n]*\$\$$/);return o?(o[1]??"").trim():(/^>\s*/m.test(e)&&(e=e.replace(/^>\s*\[![^\]]+\]\s*\r?\n?/i,""),e=e.split(/\r?\n/).map(a=>a.replace(/^>\s?/,"")).join(`
`).trim()),e=e.replace(/^([-*+]\s*\[[ xX]\]\s*)/,""),e=e.replace(/^([-*+]\s+)/,""),e=e.replace(/^(\d+\.\s+)/,""),e=e.replace(/^(#{1,6}\s+)/,""),e.trim())}function kr(t,e){if(t){let n=t.getAttribute("data-type"),r=t.getAttribute("data-subtype");if(n==="NodeSuperBlock")return"superblock";if(n==="NodeHeading")return r&&/^h[1-6]$/i.test(r)?r.toLowerCase():"h1";if(n==="NodeCallout")return"callout";if(n==="NodeBlockquote")return"quote";if(n==="NodeCodeBlock")return"code";if(n==="NodeMathBlock")return"math";let o=t.closest('[data-type="NodeListItem"]');if(o){let a=o.getAttribute("data-subtype");if(o.classList.contains("protyle-action--task")||!!o.querySelector(".protyle-action--task")||a==="t"||t.classList.contains("protyle-action--task"))return"task";if(a==="o")return"ordered-list";if(a==="u")return"list"}}if(e){let n=e.replace(/\{:[^}]*\}\s*$/g,"").trim();if(/^\{\{\{(?:row|col)?\s*\r?\n/.test(n))return"superblock";if(/^```/.test(n))return"code";if(/^\$\$/.test(n))return"math";if(/^>\s*\[!/i.test(n))return"callout";if(/^>\s*/.test(n))return"quote";if(/^#{1,6}\s+/.test(n)){let r=n.match(/^(#{1,6})/);return`h${r&&r[1]?r[1].length:1}`}if(/^[-*+]\s*\[[ xX]\]/.test(n))return"task";if(/^\d+\.\s+/.test(n))return"ordered-list";if(/^[-*+]\s+/.test(n))return"list"}return"paragraph"}async function tn(t,e,n){let r=tt.find(a=>a.id===e);if(!r)return!1;let o=n?.showMessageFn||((a,s,l)=>{try{c.siyuan?.showMessage?.(a,s,l)}catch{}});try{let a=H(t);if(oe(t,a))return o("当前文档处于只读状态，已拦截块类型转换",2e3,"info"),!1;let s=a?.closest?.('[data-type="NodeListItem"]'),l=a?.closest?.('[data-type="NodeList"]'),p=["task","list","ordered-list"].includes(e),u=t,g=!1;if(s){let w=l?Array.from(l.querySelectorAll(':scope > [data-type="NodeListItem"]')):[];p?u=s.getAttribute("data-node-id")||t:w.length<=1&&l?u=l.getAttribute("data-node-id")||t:(u=s.getAttribute("data-node-id")||t,g=!0)}let A="";if(n?.readMarkdownFn?A=await n.readMarkdownFn(u):A=await ft(u,a),Jt(a,A)===e)return o(`当前块已经是【${r.name}】`,1800,"info"),!0;let M=Gt(A);!M&&a&&(M=ce(a));let P=r.formatMarkdown(M),T={},L=async w=>{if(!w)return{};if(n?.getBlockAttrsFn)try{return await n.getBlockAttrsFn(w)||{}}catch{return{}}try{let B=await W("/api/attr/getBlockAttrs",{id:w});if(B&&B.code===0&&B.data)return{...B.data}}catch{}return{}},C=s?.getAttribute?.("data-node-id")||"",U=new Set;u&&u!==t&&u!==C&&(U.add(u),Object.assign(T,await L(u))),C&&!U.has(C)&&(U.add(C),Object.assign(T,await L(C))),t&&!U.has(t)&&(U.add(t),Object.assign(T,await L(t)));let z=w=>{if(!(!w||!w.attributes))for(let B of Array.from(w.attributes))(B.name.startsWith("custom-")||["bookmark","name","alias","memo","style"].includes(B.name))&&!T[B.name]&&B.value&&(T[B.name]=B.value)};if(z(s),a!==s&&z(a),s&&a===s&&s.children)for(let w=0;w<s.children.length;w++){let B=s.children[w];if(B?.getAttribute?.("data-type")==="NodeParagraph"){z(B);break}}let k={};for(let[w,B]of Object.entries(T))w!=="id"&&w!=="updated"&&B!=null&&B!==""&&(k[w]=String(B));let _=u;if(g&&l){let w=l.getAttribute("data-node-id")||"",N=(await W("/api/block/insertBlock",{previousID:w,dataType:"markdown",data:P}))?.data?.[0]?.doOperations?.[0]?.id;if(N)_=N,await W("/api/block/deleteBlock",{id:u});else throw new Error("抽离列表项插入新块失败")}else n?.updateBlockFn?await n.updateBlockFn("markdown",P,u):await W("/api/block/updateBlock",{id:u,dataType:"markdown",data:P}),_=u;if(Object.keys(k).length>0)if(n?.setBlockAttrsFn)try{await n.setBlockAttrsFn(_,k)}catch{}else try{await W("/api/attr/setBlockAttrs",{id:_,attrs:k})}catch{}return o(`已将块转换为【${r.name}】`,1800,"info"),!0}catch(a){return o(`转换块类型失败: ${en(a,"未知原因")}`,2200,"error"),!1}}let nt=null;function Ln(t,e,n,r){if(typeof i>"u")return()=>{};if(nt){try{nt()}catch{}nt=null}let o=i.getElementById("lv-block-type-picker-root");if(o)try{typeof o.__lvClose=="function"?o.__lvClose():o.remove()}catch{}let a=H(t)||(e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:null),s=e&&typeof e.getBoundingClientRect=="function"?e:a,l=Jt(a),p=typeof c<"u"&&(c.innerWidth<=640||Ge()),u=i.createElement("div");u.id="lv-block-type-picker-root",u.style.cssText=`
        position: fixed;
        inset: 0;
        z-index: var(--lv-z-pop,1000);
        pointer-events: none;
    `;let g=i.createElement("div");g.className="lv-block-type-picker b3-menu",g.setAttribute("role","dialog"),g.setAttribute("aria-label","转换块类型"),g.style.cssText=`
        position: fixed;
        z-index: calc(var(--lv-z-pop,1000) + 1);
        pointer-events: auto;
        width: ${p?"min(92vw, 360px)":"340px"};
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
    `,u.appendChild(g);let A=i.createElement("div");A.style.cssText=`
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px 8px;
        border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
        background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 4%, var(--b3-theme-surface, #fff));
    `;let v=i.createElement("div");v.style.cssText="display: flex; align-items: center; gap: 6px; font-weight: 600; font-size: 13px;",v.innerHTML='<span style="font-size: 14px;">🔄</span><span>转换块类型</span>';let M=i.createElement("button");M.type="button",M.style.cssText=`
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
    `,M.innerHTML="✕",M.addEventListener("click",()=>_()),A.appendChild(v),A.appendChild(M),g.appendChild(A);let P=i.createElement("div");P.style.cssText="padding: 8px 12px 6px;";let T=i.createElement("input");T.type="text",T.placeholder=p?"过滤块类型…":"过滤类型或按快捷键 (0~6, T, U, Q, C...)",T.style.cssText=`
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
    `,T.addEventListener("focus",()=>{T.style.borderColor="var(--b3-theme-primary, #6366f1)"}),T.addEventListener("blur",()=>{T.style.borderColor="var(--b3-theme-surface-lighter, rgba(0,0,0,0.15))"}),P.appendChild(T),g.appendChild(P);let L=i.createElement("div");L.style.cssText=`
        flex: 1;
        overflow-y: auto;
        padding: 4px 8px 8px;
        display: flex;
        flex-direction: column;
        gap: 2px;
    `,g.appendChild(L);let C=S=>{let E=S.target;Ne(g,E)||_()},U=null,z=null,k=!1,_=()=>{if(!k){if(k=!0,nt===_&&(nt=null),z!==null){try{rt(z)}catch{}z=null}if(U!==null){try{ot(U)}catch{}U=null}try{u.remove()}catch{}c.removeEventListener("keydown",ne,!0),c.removeEventListener("scroll",B,!0),c.removeEventListener("resize",B,!0),c.visualViewport?.removeEventListener?.("resize",B),i.removeEventListener("pointerdown",C,!0)}};u.__lvClose=_,nt=_;let w=()=>{if(p){let Y=c.visualViewport,we=c.innerHeight||800,X=Y?Math.max(0,Math.round(we-(Y.height+(Y.offsetTop||0)))):0;g.style.top="auto",g.style.bottom=`calc(max(16px, env(safe-area-inset-bottom, 16px)) + ${X}px)`,g.style.maxHeight=Y?`${Math.max(200,Math.round(Y.height*.72))}px`:"72dvh",g.style.left="50%",g.style.transform="translateX(-50%)";return}if(!s){g.style.top="50%",g.style.left="50%",g.style.transform="translate(-50%, -50%)";return}let S=s.getBoundingClientRect(),E=c.innerWidth||1200,$=c.innerHeight||800,q=Math.max(240,Math.min(360,Number(g.offsetWidth)||340)),Z=Math.max(180,Math.min(Math.round($*.85),Number(g.offsetHeight)||360)),ue=S.bottom+6;ue+Z>$-12&&(S.top-Z-6>=12?ue=S.top-Z-6:ue=Math.max(12,$-Z-12));let pe=S.left+q>E-12?S.right-q:S.left,F=Math.max(12,Math.min(E-q-12,pe));g.style.transform="",g.style.top=`${Math.round(ue)}px`,g.style.left=`${Math.round(F)}px`},B=S=>{if(!(S&&S.type==="scroll"&&S.target&&Ne(g,S.target))){if(S?.type==="resize"){if(p){w();return}_();return}if(!s||s.isConnected===!1||typeof Ue!="function"){_();return}U===null&&(U=Ue(()=>{if(U=null,!!g.isConnected){try{let E=s.getBoundingClientRect(),$=c.innerHeight||800;if(!E||E.width<=0||E.height<=0||E.bottom<0||E.top>$){_();return}}catch{_();return}w()}}))}};i.addEventListener("pointerdown",C,!0);let N=async S=>{_(),n?await n(S):await tn(t,S,r)},R=[...tt],J=0,j=()=>{L.innerHTML="";let S=T.value.trim().toLowerCase();if(S?R=tt.filter($=>$.name.toLowerCase().includes(S)||$.description.toLowerCase().includes(S)||$.shortcut.toLowerCase()===S||$.id.toLowerCase().includes(S)):R=[...tt],R.length===0){let $=i.createElement("div");$.style.cssText="text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 12px; padding: 24px 0;",$.textContent="未找到匹配的块类型",L.appendChild($);return}let E="";R.forEach(($,q)=>{if(!S&&$.category!==E){E=$.category;let X=i.createElement("div");X.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #64748b);
                    padding: 6px 6px 2px;
                    letter-spacing: 0.5px;
                `,X.textContent=$.category==="basic"?"基础正文与列表":$.category==="heading"?"大纲层级标题":"结构容器与公式",L.appendChild(X)}let Z=i.createElement("button");Z.type="button",Z.className="lv-morph-item",Z.setAttribute("data-morph-type",$.id);let ue=$.id===l,ae=q===J;Z.style.cssText=`
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 6px 10px;
                border-radius: 6px;
                border: 1px solid ${ae?"var(--b3-theme-primary, #6366f1)":"transparent"};
                background: ${ae?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 8%, var(--b3-theme-surface))":"transparent"};
                color: var(--b3-theme-on-surface, #1e293b);
                cursor: pointer;
                text-align: left;
                width: 100%;
                box-sizing: border-box;
                transition: all 0.12s ease;
            `,Z.addEventListener("mouseenter",()=>{J=q,se()}),Z.addEventListener("click",X=>{X.preventDefault(),X.stopPropagation(),N($.id)});let pe=i.createElement("span");pe.style.cssText=`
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
            `,pe.textContent=$.glyph,Z.appendChild(pe);let F=i.createElement("div");F.style.cssText="display: flex; flex-direction: column; flex: 1; min-width: 0; gap: 1px;";let Y=i.createElement("span");Y.style.cssText="font-size: 12px; font-weight: 600; line-height: 1.2;",Y.textContent=$.name;let we=i.createElement("span");if(we.style.cssText="font-size: 11px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;",we.textContent=$.description,F.appendChild(Y),F.appendChild(we),Z.appendChild(F),ue){let X=i.createElement("span");X.style.cssText=`
                    font-size: 10px;
                    padding: 1px 5px;
                    border-radius: 4px;
                    background: color-mix(in srgb, #10b981 16%, transparent);
                    color: #059669;
                    font-weight: 600;
                `,X.textContent="当前",Z.appendChild(X)}else if(!p&&$.shortcut){let X=i.createElement("span");X.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #94a3b8);
                    border: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.12));
                    border-radius: 4px;
                    padding: 0 4px;
                    line-height: 1.4;
                    background: var(--b3-theme-background, #f1f5f9);
                `,X.textContent=$.shortcut,Z.appendChild(X)}L.appendChild(Z)})},se=()=>{L.querySelectorAll(".lv-morph-item").forEach((E,$)=>{let q=$===J;E.style.borderColor=q?"var(--b3-theme-primary, #6366f1)":"transparent",E.style.background=q?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 8%, var(--b3-theme-surface))":"transparent",q&&E.scrollIntoView({block:"nearest"})})};T.addEventListener("input",()=>{J=0,j()});let ne=S=>{if(!(S.isComposing||S.keyCode===229)){if(S.key==="Escape"){S.preventDefault(),S.stopPropagation(),_();return}if(!S.ctrlKey&&!S.altKey&&!S.metaKey&&i.activeElement!==T){let E=S.key.toUpperCase(),$=tt.find(q=>q.shortcut===E);if($){S.preventDefault(),S.stopPropagation(),N($.id);return}}if(S.key==="ArrowDown"){S.preventDefault(),R.length>0&&(J=(J+1)%R.length,se());return}if(S.key==="ArrowUp"){S.preventDefault(),R.length>0&&(J=(J-1+R.length)%R.length,se());return}if(S.key==="Enter"){S.preventDefault();let E=R[J];E&&N(E.id);return}}};return c.addEventListener("keydown",ne,!0),c.addEventListener("scroll",B,!0),c.addEventListener("resize",B,!0),c.visualViewport?.addEventListener?.("resize",B,{passive:!0}),i.body.appendChild(u),j(),w(),z=Ce(()=>{if(z=null,!k)try{T.focus()}catch{}},30),_}let _n=["custom-task-horizon-attr-host-owner","custom-task-horizon-attr-host-updated-at","custom-task-horizon-lifecycle","custom-task-complete-at","custom-completion-time","custom-lv-occasion-id","custom-lv-event-id","custom-lv-checkin","custom-checkin-id"].join("|"),wr=new RegExp(`\\s+(?:data-node-id|${_n})=(?:"[^"]*"|'[^']*')`,"gi"),Er=new RegExp(`\\b(?:id|${_n})=(?:"[^"]*"|'[^']*')`,"gi"),Ar=t=>t.replace(/<[^>]+>/g,e=>e.replace(wr,"")),Sn=(t,e=!1)=>{let n=t.replace(/\{:[^}]*\}\s*$/g,"").trim(),r=e?Er:/\bid="[^"]*"/g;return n=n.replace(/\{:([^}]*)\}/g,(o,a)=>{let s=String(a||"").replace(r,"").replace(/\s{2,}/g," ").trim();return s?`{: ${s}}`:""}).trim(),n},nn=async(t,e,n=!1,r=!1)=>{try{let s=(await W("/api/block/getBlockKramdown",{id:t}))?.data?.kramdown;if(typeof s=="string"&&s.trim()){let l=s.replace(/\{:[^}]*\}\s*$/g,"").trim();if(n&&(l=Sn(s,r)),l)return l}}catch{}if(e&&typeof e.cleanText=="string"&&e.cleanText.trim())return e.cleanText.trim();let o=H(t);return ce(o)},Bn=()=>{[{id:"focus-block",group:"native",label:"聚焦当前块（沉浸专注）",subtitle:"作为临时根文档展开，沉浸编辑当前分支",glyph:"🔍",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","paragraph","quote","code"],execute:async e=>{try{let n=c;n.siyuan?.ws?.send&&n.siyuan.ws.send("openFileById",{id:e,mode:0});let r=H(e);r&&(typeof r.scrollIntoView=="function"&&r.scrollIntoView({behavior:"smooth",block:"center"}),yr(r)),d("已聚焦定位当前块",1800,"info","块助手")}catch{d("聚焦失败",2e3,"error","块助手")}}},{id:"copy-embed-ref",group:"native",label:"复制为嵌入块",subtitle:"生成 {{blockID}} 动态嵌入块语法",glyph:"📦",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["paragraph","heading","table"],execute:async(e,n,r)=>{let o=r&&r.length>1?r:[e],a=o.map(l=>`{{${l}}}`).join(`
`);await Ie(a)?d(o.length>1?`已批量复制 ${o.length} 个嵌入块语法`:"已复制嵌入块语法 {{id}}",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"toggle-fold-block",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题与列表块可用，严禁向引述/段落写入脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","list"],excludedBlockKinds:["quote","paragraph","code","table","math"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&(e?.blockKind==="heading"||e?.blockKind==="list"||e?.blockKind==="task"||e?.blockKind==="ordered-list"),execute:async e=>{try{let n=H(e);if(oe(e,n)){d("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let o=n?.getAttribute("data-fold")==="1"||n?.getAttribute("fold")==="1"?"0":"1";await W("/api/attr/setBlockAttrs",{id:e,attrs:{fold:o}}),d(o==="1"?"已收起当前分支":"已展开当前分支",1800,"info","块助手")}catch(n){d(`折叠切换失败: ${n?.message||"未知原因"}`,2e3,"error","块助手")}}},{id:"morph-block-type",group:"native",label:"转换块类型",subtitle:"一键在段落/标题 H1–H6/无序·有序·待办列表/引述/代码块/超级块间切换",glyph:"🔄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["paragraph","task","heading","list","quote","math","superblock"],excludedBlockKinds:["table","code"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&e?.blockKind!=="table"&&e?.blockKind!=="code",execute:async e=>{let n=H(e);if(oe(e,n)){d("当前文档处于只读状态，已拦截块类型转换",1800,"info","块助手");return}let r=typeof i<"u"?i.querySelector(`#lv-shared-block-capsule[data-block-id="${e}"] .lv-shared-ba-capsule__trigger`):null,o=r&&r.isConnected!==!1?r:n;Ln(e,o,async a=>{await tn(e,a)})}},{id:"native-move-up",group:"organization",label:"上移一块（同级排序）",subtitle:"将当前块向上移动一行，重新编排顺序",glyph:"⬆️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let n=H(e);if(oe(e,n)){d("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let r=n?.previousElementSibling,o=r?.getAttribute("data-node-id");if(n&&r&&o){let a=r.previousElementSibling?.getAttribute("data-node-id")||"",s=n.parentElement?.closest("[data-node-id]"),l=n.closest(".protyle")?.querySelector(".protyle-title"),p=n.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",u=s?.getAttribute("data-node-id")||l?.getAttribute("data-node-id")||p,g=await W("/api/block/moveBlock",{id:e,previousID:a,parentID:u});if(g?.code!==0){d(`上移失败: ${g?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已上移当前块",1500,"info","块助手")}else d("已处于同级最上方",1500,"info","块助手")}catch(n){d(`上移失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-move-down",group:"organization",label:"下移一块（同级排序）",subtitle:"将当前块向下移动一行，重新编排顺序",glyph:"⬇️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let n=H(e);if(oe(e,n)){d("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let r=n?.nextElementSibling,o=r?.getAttribute("data-node-id");if(n&&r&&o){let a=n.parentElement?.closest("[data-node-id]"),s=n.closest(".protyle")?.querySelector(".protyle-title"),l=n.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",p=a?.getAttribute("data-node-id")||s?.getAttribute("data-node-id")||l,u=await W("/api/block/moveBlock",{id:e,previousID:o,parentID:p});if(u?.code!==0){d(`下移失败: ${u?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已下移当前块",1500,"info","块助手")}else d("已处于同级最下方",1500,"info","块助手")}catch(n){d(`下移失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-clone-block",group:"organization",label:"原地克隆副本",subtitle:"紧随当前块下方通过 dom 路径复制插入相同副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{if(oe(e)){d("当前文档处于只读状态，已拦截克隆写入",1800,"info","块助手");return}let n="";try{let a=(await W("/api/block/getBlockDOM",{id:e}))?.data?.dom;typeof a=="string"&&a.trim()&&(n=Ar(a))}catch{}if(n&&(await W("/api/block/insertBlock",{dataType:"dom",data:n,previousID:e})).code===0){d("已原地克隆副本 (dom)",1800,"info","块助手");return}let r="";try{let a=(await W("/api/block/getBlockKramdown",{id:e}))?.data?.kramdown;typeof a=="string"&&a.trim()&&(r=Sn(a,!0))}catch{}if(!r){let o=H(e);r=ce(o)}if(r){let o=await W("/api/block/insertBlock",{dataType:"markdown",data:r,previousID:e});if(o?.code!==0){d(`克隆失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已原地克隆副本",1800,"info","块助手")}else d("未能提取块内容进行克隆",2e3,"error","块助手")}catch(n){d(`克隆失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"copy-block-ref",group:"clipboard",label:"复制块引用",subtitle:"生成 ((id '锚文本')) 语法，多选时输出多行引用",glyph:"🔗",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["heading","paragraph","table"],execute:async(e,n,r)=>{let o=r&&r.length>1?r:[e],a=[];for(let l of o){let p=H(l),u=(ce(p).split(`
`)[0]||"").trim().slice(0,24).replace(/'/g,"’").replace(/\)\)/g,") )");a.push(u?`((${l} '${u}'))`:`((${l}))`)}await Ie(a.join(`
`))?d(o.length>1?`已批量复制 ${o.length} 个块引用`:"已复制块引用",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-plain-text",group:"clipboard",label:"复制纯文本",subtitle:"剥离 Markdown 语法标记，提取干净文本至剪贴板",glyph:"📋",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["code","paragraph"],execute:async(e,n,r)=>{let o=r&&r.length>1?r:[e],a=[];for(let l of o){let p=H(l),u=ce(p);u&&a.push(u)}if(a.length===0){d("当前块无纯文本内容可复制（图片块请使用块引用或遮挡制卡）",2200,"info","块助手");return}await Ie(a.join(`

`))?d(o.length>1?`已批量复制 ${a.length} 个块的纯文本`:"已复制纯文本",2e3,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-block-id",group:"clipboard",label:"复制纯块 ID",subtitle:"提取思源标准 22 位唯一块标识符至剪贴板",glyph:"🆔",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,execute:async(e,n,r)=>{let o=r&&r.length>1?r:[e];await Ie(o.join(`
`))?d(o.length>1?`已复制 ${o.length} 个块 ID`:`已复制块 ID: ${e}`,1800,"info","块助手"):d("复制失败",2e3,"error","块助手")}},{id:"copy-block-content",group:"clipboard",label:"复制 Markdown",subtitle:"获取干净 Markdown（剥离尾行 IAL）写入剪贴板，只读文档安全可用",glyph:"📄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!0,installed:!0,isAvailable:e=>!e?.isDocument,execute:async(e,n)=>{try{let r=await nn(e,n);if(!r){d("当前块无内容可复制",1800,"info","块助手");return}await Ie(r)?d("已复制 Markdown",1800,"info","块助手"):d("复制失败",2e3,"error","块助手")}catch(r){d(`复制 Markdown 失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"cut-block",group:"organization",label:"剪切块",subtitle:"先安全复制干净 Markdown 至剪贴板，确认成功后才移除当前块",glyph:"✂️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,n)=>{try{let r=H(e);if(oe(e,r)){d("当前文档处于只读状态，已拦截剪切操作",1800,"info","块助手");return}let o=await nn(e,n,!0);if(!o){d("未能提取块内容，已保留原块",2e3,"info","块助手");return}if(!await Ie(o)){d("剪切失败：剪贴板写入未成功，已保留原块",2200,"error","块助手");return}let s=_t(r,"剪切");if(!s)return;let l=await W("/api/block/getBlockDOM",{id:e}),p=String(l?.data?.dom||"").trim();if(!p){d("未能获取块内容，已保留原块",2200,"error","块助手");return}let u=Lt(r,s);if(!u){d("无法定位父块，已取消剪切",2200,"error","块助手");return}Me(),ke(!1),gt(".lv-bam");let g=bn({blockID:e,dom:p,parentID:u,previousID:Ct(r?.previousElementSibling||null),nextID:Ct(r?.nextElementSibling||null)});s.transaction(g.doOperations,g.undoOperations),d("已剪切当前块（Ctrl+Z 可撤销）",2200,"info","块助手")}catch(r){d(`剪切失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"duplicate-block",group:"organization",label:"制作副本",subtitle:"剥离旧块 ID 属性并在下方插入干净 Markdown 副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,n)=>{try{let r=H(e);if(oe(e,r)){d("当前文档处于只读状态，已拦截制作副本",1800,"info","块助手");return}let o=await nn(e,n,!0,!0);if(!o){d("未能提取块内容进行复制",2e3,"error","块助手");return}let a=await W("/api/block/insertBlock",{dataType:"markdown",data:o,previousID:e});if(a?.code!==0){d(`制作副本失败: ${a?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已制作块副本",1800,"info","块助手")}catch(r){d(`制作副本失败: ${r?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-above",group:"native",label:"上方插入块",subtitle:"在当前块正上方插入一个空白段落块",glyph:"⤴️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let n=H(e);if(oe(e,n)){d("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let r=_t(n,"上方插入块");if(!r)return;let o=Lt(n,r),a=String(c?.Lute?.NewNodeID?.()||"").trim();if(!o||!a){d("无法生成插入位置，已取消上方插入",2200,"error","块助手");return}let s=fn({newID:a,blockID:e,parentID:o,position:"above"});r.transaction(s.doOperations,s.undoOperations),d("已在上方插入新块（Ctrl+Z 可撤销）",2e3,"info","块助手")}catch(n){d(`上方插入失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-below",group:"native",label:"下方插入块",subtitle:"在当前块正下方插入一个空白段落块",glyph:"⤵️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let n=H(e);if(oe(e,n)){d("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let r=_t(n,"下方插入块");if(!r)return;let o=Lt(n,r),a=String(c?.Lute?.NewNodeID?.()||"").trim();if(!o||!a){d("无法生成插入位置，已取消下方插入",2200,"error","块助手");return}let s=fn({newID:a,blockID:e,parentID:o,position:"below"});r.transaction(s.doOperations,s.undoOperations),d("已在下方插入新块（Ctrl+Z 可撤销）",2e3,"info","块助手")}catch(n){d(`下方插入失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"toggle-block-fold",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题、列表与超级块可用，排除引述/段落避免写脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,preferredBlockKinds:["heading","list","task","ordered-list","superblock"],excludedBlockKinds:["quote","paragraph","code","table","math"],getDynamicLabel:e=>e?.isFolded?"展开子分支":"折叠子分支",isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&["heading","list","task","ordered-list","superblock"].includes(e?.blockKind||"paragraph"),execute:async e=>{try{let n=H(e);if(oe(e,n)){d("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let r=n?.getAttribute("fold")==="1"||n?.getAttribute("data-fold")==="1";try{let o=await W("/api/attr/getBlockAttrs",{id:e});o?.data&&typeof o.data.fold=="string"&&(r=o.data.fold==="1")}catch{}if(r){let o=await W("/api/block/unfoldBlock",{id:e});if(o?.code!==0){d(`展开失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已展开当前块",1600,"info","块助手")}else{let o=await W("/api/block/foldBlock",{id:e});if(o?.code!==0){d(`折叠失败: ${o?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}d("已折叠当前块",1600,"info","块助手")}}catch(n){d(`折叠切换失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"delete-block",group:"native",label:"删除块",subtitle:"安全隐藏悬浮胶囊并调用内核接口删除当前块（只读文档拦截）",glyph:"🗑️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let n=H(e);if(oe(e,n)){d("当前文档处于只读状态，已拦截删除块",1800,"info","块助手");return}let r=_t(n,"删除块");if(!r)return;let o=await W("/api/block/getBlockDOM",{id:e}),a=String(o?.data?.dom||"").trim();if(!a){d("未能获取块内容，已取消删除",2200,"error","块助手");return}let s=Lt(n,r);if(!s){d("无法定位父块，已取消删除",2200,"error","块助手");return}Me(),ke(!1),gt(".lv-bam");let l=bn({blockID:e,dom:a,parentID:s,previousID:Ct(n?.previousElementSibling||null),nextID:Ct(n?.nextElementSibling||null)});r.transaction(l.doOperations,l.undoOperations),d("已删除当前块（Ctrl+Z 可撤销）",2200,"info","块助手")}catch(n){d(`删除块失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"edit-card-qa",group:"study",label:"闪卡制卡 / 属性问答",subtitle:"过 card-entry-gate 校验；属性问答专归闪卡 Alt+Q",glyph:"✏️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",featured:!0,badgeText:"闪卡 · Alt+Q",singleOnly:!0,preferredBlockKinds:["paragraph","quote"],execute:async e=>{let n=c,r=n.xiaolvCards||n.lvCards||n.siyuanCards;if(r&&typeof r.validateCardEntry=="function"){let a=await r.validateCardEntry({blockId:e,type:"edit-card-qa"});if(a&&a.ok===!1){d(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(r&&typeof r.openCardQuestionDialog=="function"){r.openCardQuestionDialog(e);return}de().openMenu(e,H(e)||i.body)}},{id:"make-cloze",group:"study",label:"挖空制卡",subtitle:"单块或多块框选制作挖空闪卡（支持划词挖空、已有 ==高亮== 直入与多块挖空）",glyph:"🎯",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table",execute:async(e,n,r)=>{if(n?.isReadOnly||oe(e)){d("当前文档处于只读状态，已拦截制卡操作",1800,"info","块助手");return}let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards;if(a&&typeof a.makeClozeCard=="function"){await a.makeClozeCard(e,void 0,void 0,r);return}de().openMenu(e,H(e)||i.body)}},{id:"make-occlusion",group:"study",label:"制作遮挡卡",subtitle:"仅含图片块显出，过 card-entry-gate",glyph:"🖼️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",singleOnly:!0,isAvailable:e=>!!e?.hasImage,execute:async e=>{let n=c,r=n.xiaolvCards||n.lvCards||n.siyuanCards;if(r&&typeof r.validateCardEntry=="function"){let a=await r.validateCardEntry({blockId:e,type:"make-occlusion"});if(a&&a.ok===!1){d(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(r&&typeof r.openOcclusionFlow=="function"){r.openOcclusionFlow(e);return}de().openMenu(e,H(e)||i.body)}},{id:"make-superblock-card",group:"study",label:"超级块制卡",subtitle:"选中多块一键合并为超级块闪卡并加入卡组（支持已有超级块直入）",glyph:"🧱",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,n,r)=>{if(n?.isReadOnly||oe(e)){d("当前文档处于只读状态，已拦截制卡操作",1800,"info","块助手");return}let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards;if(a&&typeof a.makeSuperblockCard=="function"){await a.makeSuperblockCard(e,r);return}de().openMenu(e,H(e)||i.body)}},{id:"add-to-deck",group:"study",label:"加入卡组",subtitle:"收录入指定卡组并开启间隔重复复习",glyph:"📚",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!!(e?.isCard||e?.hasCloze||e?.hasQaPattern),execute:async(e,n,r)=>{let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards,s=r&&r.length>1?r:[e];if(a&&typeof a.validateCardEntry=="function"){let p=await a.validateCardEntry({blockId:e,type:"add-to-deck"});if(p&&p.ok===!1){d(p.reason||"已由 card-entry-gate 拦截废卡入组",2200,"info","块助手");return}}if(a&&typeof a.openDeckPicker=="function"){a.openDeckPicker(s);return}de().openMenu(e,H(e)||i.body)}},{id:"remove-from-deck",group:"study",label:"移出卡组",subtitle:"将当前闪卡从复习卡组中移除（保留正文块）",glyph:"📤",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&!!e?.isCard,execute:async(e,n,r)=>{let o=c,a=o.xiaolvCards||o.lvCards||o.siyuanCards,s=r&&r.length>1?r:[e];if(a&&typeof a.removeCardsFromDeck=="function"){await a.removeCardsFromDeck(s);try{y.lvBlockAssistant?.refreshCapsule?.(e)}catch{}d(s.length>1?`已将 ${s.length} 张卡片移出卡组`:"已将当前闪卡移出卡组",2e3,"info","块助手");return}de().openMenu(e,H(e)||i.body)}},{id:"to-exam-question",group:"study",label:"转为小驴试题",subtitle:"提取至小驴考试制卡与出题工坊",glyph:"📝",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",supportsBatch:!0,preferredBlockKinds:["table","paragraph","code"],execute:async(e,n,r)=>{let o=c,a=o.siyuanExam||o.xiaolvExam||o.lvExam,s=r&&r.length>1?r:[e];if(a&&typeof a.extractToQuiz=="function"){let p=0;for(let u of s){let g=H(u),A=ce(g);if(!A)continue;await a.extractToQuiz({text:A,sourceBlockId:u,type:"cloze"})!==!1&&p++}if(p>0){d(s.length>1?`已批量将 ${p} 个块提取至小驴考试制题`:"已提取至小驴考试制题工坊",2200,"info","块助手");return}}de().openMenu(e,H(e)||i.body)}},{id:"exam-ai-generate",group:"study",label:"AI 智能拟题",subtitle:"苏格拉底导学 AI 深度提炼知识点生成测试",glyph:"🧠",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",singleOnly:!0,execute:async e=>{let n=c,r=n.siyuanExam||n.xiaolvExam||n.lvExam;if(r&&typeof r.extractToQuiz=="function"){let a=H(e),s=ce(a);if(s&&await r.extractToQuiz({text:s,sourceBlockId:e,type:"qa"})!==!1){d("已交给小驴考试 AI 智能拟题",2200,"info","块助手");return}}de().openMenu(e,H(e)||i.body)}},{id:"to-glean-library",group:"reading",label:"加入拾遗读库",subtitle:"作为精选文献素材存入小驴拾遗剪藏知识库",glyph:"📖",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,preferredBlockKinds:["quote","paragraph"],execute:async e=>{let n=c,r=n.siyuanGlean||n.xiaolvGlean||n.lvGlean,o=H(e),a=ce(o);if(r&&typeof r.ingestClip=="function"&&a)try{let l=(a.split(`
`)[0]||"").trim().slice(0,40)||"精选笔记剪藏",p=await r.ingestClip({blockId:e,title:l,summary:a.slice(0,160)});if(p&&p.ok!==!1){d("已成功加入小驴拾遗读库",2200,"info","块助手");return}}catch{}de().openMenu(e,o||i.body)}},{id:"ghostreader-explain",group:"reading",label:"AI 伴读解读",subtitle:"消费 Wave 1B lv-ai-hub.runBlockSkill 深度拆解当前段落",glyph:"✨",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,readOnlySafe:!0,execute:async(e,n)=>{let r=c,o=H(e),a=!o&&typeof i<"u"&&typeof i.querySelectorAll=="function"&&Array.from(i.querySelectorAll(`[data-node-id="${e}"]`)).find(C=>!Ke(C)&&!Ve(C))||null,s=n?.cleanText&&n.cleanText.trim()||ce(o||a),l=!1,p=null,u=()=>{if(p){try{p.destroy()}catch{}p=null}},g=C=>{if(typeof i>"u"||!i.body)return null;u();try{We?.pop?.("lv-block-ai-result-card")}catch{}bt("lv-block-ai-result-card");let U=typeof c<"u"&&(c.innerWidth||1200)<=640,z=i.createElement("div");z.id="lv-block-ai-result-card",z.className="lv-block-ai-result-card",z.setAttribute("role","dialog"),z.style.cssText=`position:fixed;${U?"left:12px;right:12px;width:auto;bottom:max(76px,calc(16px + env(safe-area-inset-bottom,0px)));":"right:24px;bottom:72px;width:min(92vw,420px);"}z-index:var(--lv-z-pop,1000);max-height:70vh;max-height:70dvh;display:flex;flex-direction:column;background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#0f172a);border:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.16));border-radius:14px;box-shadow:0 20px 50px rgba(15,23,42,0.28);overflow:hidden;font-family:var(--b3-font-family,sans-serif);`,z.innerHTML=`
	                          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-bottom:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));background:color-mix(in srgb,var(--b3-theme-primary,#2563eb) 8%,var(--b3-theme-surface));">
	                            <div style="display:flex;align-items:center;gap:6px;min-width:0;">
	                              <span style="font-size:14px;">✨</span>
	                              <strong style="font-size:13.5px;white-space:nowrap;">${G(C.title)}</strong>
	                              <span class="lv-bai-status" style="font-size:10.5px;padding:1px 7px;border-radius:999px;background:${C.isFallbackOrEmpty?"rgba(245,158,11,0.14)":"rgba(16,185,129,0.14)"};color:${C.isFallbackOrEmpty?"var(--lv-ba-warn-text,#b45309)":"var(--lv-ba-ok-text,#047857)"};font-weight:600;white-space:nowrap;">${G(C.statusText)}</span>
	                            </div>
	                            <button type="button" class="lv-bai-close-btn" aria-label="关闭" style="border:none;background:transparent;cursor:pointer;font-size:15px;color:var(--b3-theme-on-surface-light,#64748b);width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;">✕</button>
	                          </div>
	                          <div class="lv-bai-body" style="padding:12px 14px;overflow-y:auto;font-size:12.5px;line-height:1.65;white-space:pre-wrap;word-break:break-word;">${G(C.bodyText)}</div>
	                          <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:10px 14px;border-top:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));">
	                            ${C.onCancel?'<button type="button" class="lv-bai-cancel-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⏹ 取消生成</button>':""}
	                            ${C.isFallbackOrEmpty?'<button type="button" class="lv-bai-settings-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⚙ 配置 AI 模型</button>':""}
	                            ${C.bodyText&&!C.onCancel?'<button type="button" class="lv-bai-copy-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">📋 复制内容</button>':""}
	                            <button type="button" class="lv-bai-done-btn b3-button" style="padding:4px 12px;font-size:11.5px;border-radius:7px;cursor:pointer;background:var(--b3-theme-primary,#2563eb);color:#fff;border:none;">关闭</button>
	                          </div>
	                        `;let k=null,_=()=>{l=!0;try{k?.()}catch{}k=null;try{We?.pop?.("lv-block-ai-result-card")}catch{}u();try{C.onCancel?.()}catch{}try{z.remove()}catch{}};return typeof We?.push=="function"&&(k=We.push({id:"lv-block-ai-result-card",type:"dialog",layer:"modal",dismiss:()=>(_(),!0)})),z.querySelector(".lv-bai-close-btn")?.addEventListener("click",_),z.querySelector(".lv-bai-done-btn")?.addEventListener("click",_),z.querySelector(".lv-bai-cancel-btn")?.addEventListener("click",()=>{try{C.onCancel?.()}catch{}}),z.querySelector(".lv-bai-copy-btn")?.addEventListener("click",()=>{Ie(C.bodyText).then(w=>{w&&d("已复制 AI 伴读内容",1600,"info","块助手")})}),z.querySelector(".lv-bai-settings-btn")?.addEventListener("click",()=>{_(),Qn("ai")}),i.body.appendChild(z),{card:z,bodyEl:z.querySelector(".lv-bai-body"),statusEl:z.querySelector(".lv-bai-status")}};if(!s){g({title:"AI 伴读解读",statusText:"无正文内容",bodyText:"当前选中的块暂未提取到可解读的正文文本（如纯图片或空块），请在包含文字的段落或标题块中使用「AI 伴读解读」。",isFallbackOrEmpty:!0});return}let A=r.__LV_AI_HUB__||(typeof globalThis<"u"?globalThis.__LV_AI_HUB__:null)||Zn();if(!A||typeof A.runBlockSkill!="function"){g({title:"AI 伴读解读",statusText:"未配置中枢",bodyText:"尚未检测到可用的在线 AI 模型配置。请前往「小驴罗盘 → ⚙ 设置 → 🤖 AI 调度中枢」配置思源智能体、自填密钥或本地 Ollama。",isFallbackOrEmpty:!0});return}let v=typeof AbortController<"u"?new AbortController:null,M=!1,P="",T=()=>{M=!0,u();try{v?.abort(new DOMException("User cancelled","AbortError"))}catch{v?.abort()}l||g({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0})},L=g({title:"AI 伴读解读",statusText:"伴读分析中",bodyText:"",isFallbackOrEmpty:!1,onCancel:T});L?.bodyEl&&(p=Gn(L.bodyEl,{scenario:"socratic",compact:!0,title:"✨ 正在通过全生态 AI 调度中枢拆解当前段落",cancelLabel:!1,signal:v?v.signal:void 0,onCancel:T}));try{let C=await A.runBlockSkill({blockId:e,blockType:o?.getAttribute("data-type")||"NodeParagraph",skillId:"ghostreader-explain",focusBlockContent:s,sourcePlugin:"siyuan-glean",signal:v?v.signal:void 0,onChunk:k=>{!k||l||M||v?.signal?.aborted||(u(),P+=k,L?.statusEl&&(L.statusEl.textContent="流式生成中"),L?.bodyEl&&(L.bodyEl.textContent=P))}});if(u(),l||M||v?.signal?.aborted||C?.outcome?.cancelReason||C?.meta?.errorReason==="aborted"){!l&&!M&&g({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}let z=((Array.isArray(C?.blocks)?C.blocks.find(k=>k&&typeof k.text=="string"&&k.text.trim()):null)?.text||P||C?.headline||"").trim();if(C?.state==="done"&&z){let k=C?.meta?.model||C?.meta?.provider||"AI 已完成";g({title:"AI 伴读解读",statusText:String(k),bodyText:z,isFallbackOrEmpty:!1})}else{let k=`当前未配置可用在线 AI 模型（或处于离线状态），以下为未落盘的本地启发式参考提要：

`+(z||"暂未生成解读内容，请在「AI 调度中枢」完成模型配置后重试。");g({title:"AI 伴读解读",statusText:"未配置/离线",bodyText:k,isFallbackOrEmpty:!0})}}catch(C){if(u(),l)return;if(M||v?.signal?.aborted){g({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}g({title:"AI 伴读解读",statusText:"调用失败",bodyText:`AI 伴读未能完成（${en(C,"请检查模型配置或网络连接")}）。可点击下方「⚙ 配置 AI 模型」检查渠道设置。`,isFallbackOrEmpty:!0})}}},{id:"capture-quote-common",group:"reading",label:"存为金句资产",subtitle:"调用 common.captureQuote 沉淀为常用模块台账",glyph:"💡",sourceType:"ecosystem",sourcePlugin:"小驴常用",sourcePluginId:"xiaolv-common",requiresPlugin:"xiaolv-common",preferredBlockKinds:["quote","paragraph"],execute:async e=>{let n=c,r=n.xiaolvCommon||n.lvCommon,o=H(e),a=ce(o);if(r&&typeof r.captureQuote=="function"&&a)try{await r.captureQuote({quote:a,sourceBlockId:e}),d("已通过 captureQuote 将金句存入小驴常用语资产库",2200,"info","块助手");return}catch{}de().openMenu(e,o||i.body)}},{id:"contacts-interaction",group:"reading",label:"记一笔人脉互动",subtitle:"搜索联系人并经用户显式确认后记入互动记录",glyph:"👤",sourceType:"ecosystem",sourcePlugin:"小驴人脉",sourcePluginId:"siyuan-contacts",requiresPlugin:"siyuan-contacts",execute:async e=>{let n=c,r=n.siyuanContacts||n.xiaolvContacts||n.lvContacts,o=H(e),a=ce(o);if(r&&typeof r.searchPeople=="function"&&a)try{let l=a.slice(0,24).replace(/[\r\n\t]/g," ").trim(),p=await r.searchPeople(l);if(p&&p.length>0&&typeof r.recordInteraction=="function"){let u=p[0];if(!await Ft("确认记入人脉互动",`是否为「${u.name}」记入一条关联互动记录？（严禁未经确认静默写入）`)){d("已取消写入人脉互动",1600,"info","块助手");return}let A=P=>String(P).padStart(2,"0"),v=new le,M=`${v.getFullYear()}-${A(v.getMonth()+1)}-${A(v.getDate())}`;await r.recordInteraction([u.docId],{ref:`((${e}))`,note:a.slice(0,120),date:M}),d(`小驴人脉：已为「${u.name}」记入一笔互动记录`,2400,"info","块助手");return}}catch{}de().openMenu(e,o||i.body)}},{id:"bind-checkin-item",group:"time",label:"设为打卡项",subtitle:"双向绑定笔记锚点，纳入每日打卡习惯追踪",glyph:"⏱️",sourceType:"ecosystem",sourcePlugin:"小驴打卡",sourcePluginId:"siyuan-checkin",requiresPlugin:"siyuan-checkin",supportsBatch:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let n=c,r=n.siyuanCheckin||n.xiaolvCheckin||n.lvCheckin,o=H(e),a=ce(o);if(r&&typeof r.createItemFromBlock=="function"&&a)try{let l=(a.split(`
`)[0]||"").trim().slice(0,40)||"笔记打卡",p=!!(o?.closest('[data-type="NodeListItem"][data-subtype="t"]')||o?.classList.contains("protyle-action--task"));await r.createItemFromBlock({blockId:e,name:l,icon:"⏱️",priority:p?"pinned":"normal"}),d(`已成功绑定打卡项「${l}」`,2200,"info","块助手");return}catch{}de().openMenu(e,o||i.body)}},{id:"add-memo",group:"time",label:"记为日常备忘",subtitle:"沉淀为小驴管家日程（单写，首行 <= 60 字）",glyph:"⏰",sourceType:"ecosystem",sourcePlugin:"小驴管家",sourcePluginId:"siyuan-home",requiresPlugin:"siyuan-home",singleOnly:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let n=c,r=n.siyuanHome||n.xiaolvHome||n.lvHome,o=H(e),a=ce(o);if(r&&typeof r.addMemo=="function"&&a)try{let l=(a.split(`
`)[0]||"").trim().slice(0,60),p=A=>String(A).padStart(2,"0"),u=new le,g=`${u.getFullYear()}-${p(u.getMonth()+1)}-${p(u.getDate())}`;await r.addMemo(l,g),d("已记入小驴管家今日备忘",2200,"info","块助手");return}catch{}de().openMenu(e,o||i.body)}},{id:"copy-code-for-snippet",group:"native",label:"复制代码供雷切",subtitle:"仅对代码块显隐，本地复制代码片段（不触碰 /api/snippet/*）",glyph:"⚡",sourceType:"ecosystem",sourcePlugin:"小驴雷切",sourcePluginId:"siyuan-speed-switch",requiresPlugin:"siyuan-speed-switch",preferredBlockKinds:["code"],isAvailable:e=>e?.blockKind==="code",execute:async e=>{let n=H(e),r=ce(n);if(!r){d("当前代码块内容为空",1800,"info","块助手");return}await Ie(r)&&d("已本地复制代码块正文，可在雷切中按需粘贴",2400,"info","块助手")}},{id:"community-mindmap",group:"community",label:"切换思维导图模式",subtitle:"为当前列表/大纲块注入导图属性，以脑图模式展开",glyph:"🧠",sourceType:"community",sourcePlugin:"思维导图",sourcePluginId:"sy-mindmap",requiresPlugin:"mindmap",singleOnly:!0,preferredBlockKinds:["list","heading"],isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="list"||e?.blockKind==="heading"),execute:async e=>{try{if(oe(e)){d("当前文档处于只读状态，已拦截导图切换",1800,"info","块助手");return}let o=(await W("/api/attr/getBlockAttrs",{id:e}))?.data?.["custom-sy-list-mindmap"]==="true"?"false":"true";await W("/api/attr/setBlockAttrs",{id:e,attrs:{"custom-sy-list-mindmap":o}}),d(o==="true"?"已开启当前块思维导图视图":"已恢复常规大纲排版",1800,"info","块助手")}catch(n){d(`导图切换失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-pangu-spacing",group:"organization",label:"中英文加空格（盘古排版）",subtitle:"规范段落排版，中西文混排自动补齐空格",glyph:"␣",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,n,r)=>{if(oe(e)){d("当前文档处于只读状态，已拦截排版改写",1800,"info","块助手");return}let o=r&&r.length>1?r:[e],a=0;try{for(let s of o){let l=H(s),p=l?.getAttribute("data-type");if(p==="NodeCodeBlock"||p==="NodeMathBlock"||p==="NodeHTMLBlock"||p==="NodeTable")continue;let u=await ft(s,l);if(!u)continue;let g=Wt(u,A=>A.replace(/([\u4e00-\u9fa5])([a-zA-Z0-9])/g,"$1 $2").replace(/([a-zA-Z0-9])([\u4e00-\u9fa5])/g,"$1 $2"));g!==u&&(await W("/api/block/updateBlock",{id:s,dataType:"markdown",data:g}),a++)}o.length>1?d(`批量排版完成：已优化 ${a}/${o.length} 个块的中英文空格`,2200,"info","块助手"):a>0?d("排版优化：已补充中英文空格",1800,"info","块助手"):d("当前文本排版已非常规范，无需加空格",1500,"info","块助手")}catch(s){d(`排版失败: ${s?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-convert-punctuation",group:"organization",label:"标点符号全半角纠错",subtitle:"将中文语境中的半角逗号句号自动修正为全角",glyph:"，",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,n,r)=>{if(oe(e)){d("当前文档处于只读状态，已拦截标点改写",1800,"info","块助手");return}let o=r&&r.length>1?r:[e],a=0;try{for(let s of o){let l=H(s),p=l?.getAttribute("data-type");if(p==="NodeCodeBlock"||p==="NodeMathBlock"||p==="NodeHTMLBlock"||p==="NodeTable")continue;let u=await ft(s,l);if(!u)continue;let g=Wt(u,A=>A.replace(/([\u4e00-\u9fa5]),/g,"$1，").replace(/([\u4e00-\u9fa5])\./g,"$1。").replace(/([\u4e00-\u9fa5]);/g,"$1；").replace(/([\u4e00-\u9fa5]):/g,"$1："));g!==u&&(await W("/api/block/updateBlock",{id:s,dataType:"markdown",data:g}),a++)}o.length>1?d(`批量纠错完成：已规范化 ${a}/${o.length} 个块的标点符号`,2200,"info","块助手"):a>0?d("已完成标点符号全角规范化",1800,"info","块助手"):d("当前段落标点符号已符合中文规范",1500,"info","块助手")}catch(s){d(`标点纠错失败: ${s?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-database-attr",group:"organization",label:"编辑结构化属性",subtitle:"查看并快速调整当前块的原生自定义属性与标签",glyph:"🏷️",sourceType:"community",sourcePlugin:"属性增强",sourcePluginId:"siyuan-database",requiresPlugin:"database",isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="av"||!!(e?.isAv||e?.hasAv)),execute:async e=>{try{let n=H(e),r=await W("/api/attr/getBlockAttrs",{id:e}),o=Object.keys(r?.data||{}),a=n?.querySelector?.(".protyle-attr");a&&a.click(),d(`当前块包含 ${o.length} 项属性（已聚焦属性栏）`,2200,"info","块助手")}catch{d("查询属性失败",2e3,"error","块助手")}}},{id:"plugin-wordcount",group:"organization",label:"统计当前块与子块字数",subtitle:"计算当前块及所属下级的所有中英文字数与字符数",glyph:"🔢",sourceType:"community",sourcePlugin:"字数统计",sourcePluginId:"siyuan-wordcount",requiresPlugin:"wordcount",supportsBatch:!0,execute:(e,n,r)=>{let o=r&&r.length>1?r:[e],a=0,s=0;for(let l of o){let p=H(l),u=ce(p);a+=u.replace(/\s+/g,"").length,s+=(u.match(/[\u4e00-\u9fa5]|[a-zA-Z0-9]+/g)||[]).length}o.length>1?d(`多选字数统计（${o.length} 块）：共 ${a} 字符 · 约 ${s} 词`,2800,"info","块助手"):d(`字数统计：共 ${a} 字符 · 约 ${s} 词`,2400,"info","块助手")}},{id:"plugin-toc-locate",group:"native",label:"在大纲树中高亮定位",subtitle:"在大纲面板中迅速平滑滚动并高亮当前标题项",glyph:"📑",sourceType:"community",sourcePlugin:"浮动大纲",sourcePluginId:"siyuan-plugin-toc",requiresPlugin:"toc",preferredBlockKinds:["heading"],isAvailable:e=>e?.blockKind==="heading",execute:async e=>{let n=typeof e=="string"?e.trim():String(e??"").trim(),r=s=>typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(s):String(s).replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n\f\0]/g,""),a=(s=>{if(!s||typeof i>"u"||typeof i.querySelectorAll!="function")return null;let l=r(s),p=[`.sy__outline [data-node-id="${l}"]`,`.sy__outline [data-id="${l}"]`,`.protyle-outline [data-node-id="${l}"]`,`.protyle-outline [data-id="${l}"]`,`.b3-list--outline [data-node-id="${l}"]`,`.b3-list--outline [data-id="${l}"]`,`[data-node-id="${l}"].protyle-outline__item`].join(", "),u=[];try{u=Array.from(i.querySelectorAll(p))}catch{return null}return u.find(g=>{if(!g)return!1;let A=g.getAttribute?.("data-node-id"),v=g.getAttribute?.("data-id");if(A!==s&&v!==s||g.closest?.('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"], [contenteditable=""]')||Ve(g))return!1;let M=g.closest?.(".sy__outline, .protyle-outline, .b3-list--outline")||null,P=!!g.classList?.contains?.("protyle-outline__item");if(!M&&!P||M&&M.closest?.("[data-node-id]"))return!1;let T=g.parentElement?.closest?.("[data-node-id]")||null;if(T){if(!M)return!1;let L=P||!!g.classList?.contains?.("b3-list-item"),C=!!(T.classList?.contains?.("protyle-outline__item")||T.classList?.contains?.("b3-list-item"));if(!L||!C||!Ne(M,T))return!1}return!0})||null})(n);a?(typeof a.scrollIntoView=="function"&&a.scrollIntoView({behavior:"smooth",block:"center"}),a.classList.add("b3-list-item--focus"),Ce(()=>a.classList.remove("b3-list-item--focus"),1500),d("已在大纲树中高亮定位",1600,"info","块助手")):d(`已锁定大纲节点 ((${e}))`,1800,"info","块助手")}},{id:"plugin-mermaid-zoom",group:"organization",label:"查看与导出图表",subtitle:"以高清矢量模式浏览并导出当前 Mermaid / 图表代码块",glyph:"📊",sourceType:"community",sourcePlugin:"图表增强",sourcePluginId:"siyuan-mermaid",requiresPlugin:"mermaid",isAvailable:e=>{if(e?.blockKind==="math")return!1;if(e?.hasMermaid)return!0;let n=e?.blockId||e?.id;if(n&&typeof i<"u"){let r=H(String(n));if(r){let o=r.getAttribute("data-type");if(o==="NodeMathBlock")return!1;let a=(r.getAttribute("data-subtype")||"").toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)$/i.test(a))return!0;if(o==="NodeCodeBlock"){let s=(r.querySelector(".protyle-action__language")?.textContent||r.textContent||"").trim().toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)\b/.test(s))return!0}if(r.querySelector('[data-subtype="mermaid"], [data-subtype="echarts"], [data-subtype="graphviz"], [data-subtype="plantuml"], .language-mermaid, .language-echarts, .language-graphviz, .language-plantuml'))return!0}}return!!(e?.hasSvg&&e?.blockKind==="code")},execute:async e=>{let r=H(e)?.querySelector("svg");if(r){let o=new XMLSerializer().serializeToString(r),a=new Blob([o],{type:"image/svg+xml;charset=utf-8"}),s=URL.createObjectURL(a);c.open(s,"_blank"),Ce(()=>URL.revokeObjectURL(s),1e4),d("已在新窗口放大查看 Mermaid 矢量图",2e3,"info","块助手")}else d("当前块未渲染出图表",1800,"info","块助手")}}].forEach(e=>{y.customRegisteredActionIds?.has?.(e.id)||Ae.set(e.id,e)})};Bn();let rn=t=>{if(t.actionType==="script")throw new Error("Wave 1C 已清退自定义 JS 脚本动作，仅支持声明式前后缀与属性写");let e={id:t.id,group:t.group||"community",label:t.label,subtitle:t.subtitle||"用户自定义块动作",glyph:t.glyph||"⚡",sourceType:"custom",sourcePlugin:"自定义动作",installed:!0,isAvailable:n=>!n?.isReadOnly,execute:async n=>{try{if(oe(n)){d("当前文档处于只读状态，已拦截自定义写入",1800,"info","块助手");return}if(t.actionType==="prefix-suffix"){let r=H(n),o=await ft(n,r),a=o.match(/^(\#{1,6}\s+|\>\s+|[-*+]\s*\[[ xX]\]\s+|[-*+]\s+)/),s=a?a[1]:"",l=s?o.slice(s.length):o,p=`${s}${t.prefix||""}${l}${t.suffix||""}`;await W("/api/block/updateBlock",{id:n,dataType:"markdown",data:p}),d("已执行自定义前后缀排版",1800,"info","块助手")}else if(t.actionType==="attr"&&t.attrKey){let r=t.attrKey.trim(),o=/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(r)?r:`custom-${r.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`;await W("/api/attr/setBlockAttrs",{id:n,attrs:{[o]:t.attrValue||"1"}}),d(`已写入自定义块属性 ${o}`,1800,"info","块助手")}}catch(r){d(`执行自定义动作失败: ${r?.message||"未知"}`,2200,"error","块助手")}}};return Ae.set(e.id,e),e};lt().forEach(e=>rn(e));let Mn=5e3,Rt=0,on="",In="",$n=0,Tr=new Set(["plugin-pangu-spacing","plugin-convert-punctuation","plugin-wordcount","plugin-toc-locate","plugin-mermaid-zoom","plugin-database-attr"]),Cr=()=>{let t=typeof c<"u"?c:null,e=t?.siyuan?.ws?.app?.plugins,n=new Set;if(Array.isArray(e))for(let s of e){if(s?.isUnloaded||s?.unloaded||s?.disposing)continue;let l=String(s?.name||s?.id||"").trim();l&&n.add(l)}for(let s of It){let l=String(s||"").trim();l&&n.add(l)}if(t){try{let s=Wn();for(let l of s.keys()){let p=String(l||"").trim().toLowerCase();p&&p!=="siyuan-exoskeleton"&&p!=="exoskeleton"&&p!=="siyuan-quickgate"&&p!=="quickgate"&&n.add(String(l).trim())}}catch{}(t.xiaolvCards||t.lvCards||t.siyuanCards)&&n.add("siyuan-lv-cards"),(t.siyuanExam||t.xiaolvExam||t.lvExam)&&n.add("siyuan-exam"),(t.siyuanGlean||t.xiaolvGlean||t.lvGlean)&&n.add("siyuan-glean"),(t.xiaolvCommon||t.lvCommon)&&n.add("xiaolv-common"),(t.siyuanContacts||t.xiaolvContacts||t.lvContacts)&&n.add("siyuan-contacts"),(t.siyuanCheckin||t.xiaolvCheckin||t.lvCheckin)&&n.add("siyuan-checkin"),(t.siyuanHome||t.xiaolvHome||t.lvHome)&&n.add("siyuan-home"),(t.siyuanSpeedSwitch||t.xiaolvSpeedSwitch||t.lvSpeedSwitch)&&n.add("siyuan-speed-switch")}let r=Array.isArray(e)||n.size>0,o=Array.isArray(e)?e.map(s=>String(s?.name||s?.id||"")).join("|"):"",a=Array.from(n).sort().join(",");return{w:t,plugins:e,installedPluginIds:n,hasKnownPluginEnv:r,appFingerprint:o,ownersFingerprint:a}},Et=(t=!1)=>{try{let{plugins:e,installedPluginIds:n,hasKnownPluginEnv:r,appFingerprint:o,ownersFingerprint:a}=Cr(),s=le.now();if(!t&&Rt>0&&s-Rt<Mn&&o===on&&a===In)return Array.from(Ae.values());for(let l of Ae.values())if(l.sourceType==="native"||l.sourceType==="custom"||Tr.has(l.id))l.installed=!0;else if(l.sourceType==="ecosystem"){let p=l.requiresPlugin||l.sourcePluginId;l.installed=r&&p?n.has(p):!0}else if(l.sourceType==="community"){let p=l.requiresPlugin||l.sourcePluginId||"";if(p&&Array.isArray(e)){let u=new RegExp(p.replace(/siyuan-plugin-|sy-/g,""),"i");l.installed=Array.from(n).some(g=>u.test(g))}else l.installed=!0}if(Array.isArray(e))for(let l of e){let p=String(l.name||l.id||""),u=String(l.displayName||l.name||p);if(!/^(siyuan-(lv-cards|exam|glean|checkin|home|contacts|speed-switch)|xiaolv-common)$/.test(p)&&Array.isArray(l.commands))for(let g of l.commands){if(!g||!g.langKey)continue;let A=String(g.langKey).toLowerCase(),v=String(g.langText||"").toLowerCase();if(/setting|config|reload|about|version|theme|window|dock|toggle|help|update|market|sidebar|workspace|tab|layout|fullscreen|export-all|sync|backup/i.test(A)||/设置|配置|关于|主题|重载|窗口|侧栏|全屏|帮助|更新|集市|备份|同步/i.test(v)||!(/块|段落|选择|选区|文字|列表|表格|代码|公式|引用|行|block|select|format|trans|pangu|table|code|math|attr|cloze|card|quiz|qa/i.test(`${A} ${v}`)||/doAction|do-action/i.test(A)))continue;let P=`plugin-cmd:${p}:${g.langKey}`,T=async L=>{try{typeof g.callback=="function"?g.callback(L):d(`已触发插件【${u}】命令: ${g.langText||g.langKey}`,2e3,"info","块助手")}catch(C){d(`执行插件命令失败: ${C?.message||"未知"}`,2e3,"error","块助手")}};if(Ae.has(P)){let L=Ae.get(P);L&&(L.installed=!0,L.label=g.langText||g.langKey,L.execute=T)}else{let L={id:P,group:"community",label:g.langText||g.langKey,subtitle:`[${u}] 快捷命令`,glyph:"🔌",sourcePlugin:u,sourcePluginId:p,sourceType:"plugin-discovery",installed:!0,enabledByDefault:!1,isPinnedByDefault:!1,execute:T};Ae.set(P,L)}}}Rt=s,on=o,In=a,$n++}catch{}return Array.from(Ae.values())};Et();let Lr=t=>{if(typeof i>"u")return;let e=i.activeElement,n=e&&e!==i.body&&e!==i.documentElement?e:null;qt(),bt("lv-block-action-store-mask"),Et(!0);let r=Qe(),o=new Set(r.enabledActionIds),a=[...r.pinnedActionIds],s=De(r.doubleClickActionId),l="ready",p="all",u="",g="",A=Array.from(Ae.values()),v=typeof c<"u"&&c.innerWidth<=640,M=[{id:"ready",label:"全部已就绪",glyph:"🌟",desc:"所有可立即调用的块级能力"},{id:"pinned",label:"优先常驻",glyph:"⭐",desc:"装配进块菜单顶栏的 1~5 项极速直达动作"},{id:"layout",label:"结构与排版",glyph:"🏛️",desc:"聚焦专注、折叠展开、类型转换、同级排序、克隆与排版",matchGroups:["native","organization"]},{id:"reference",label:"引用与复用",glyph:"🔗",desc:"块引用、嵌入块、纯文本与块 ID 快速复用",matchGroups:["clipboard"]},{id:"study",label:"记忆与备考",glyph:"🧠",desc:"小驴闪卡与考试专属能力：问答卡、填空制卡与题库",matchGroups:["study","flashcard"]},{id:"reading",label:"读库与剪藏",glyph:"📖",desc:"小驴拾遗专属能力：加入读库、伴读解读与文献引用",matchGroups:["reading","knowledge"]},{id:"lifestyle",label:"打卡与日常",glyph:"⏱️",desc:"小驴打卡与管家专属能力：习惯绑定、便签待办与日记",matchGroups:["time"]},{id:"community",label:"扩展与工具",glyph:"🔌",desc:"思维导图、Mermaid、看板与用户自定义动作",matchGroups:["community","plugin","custom"]},{id:"uninstalled",label:"集市推荐",glyph:"🛒",desc:"思源官方集市第三方优质插件推荐扩展"}],P=(m,h)=>{if(h==="ready")return m.installed!==!1;if(h==="uninstalled")return m.installed===!1;if(h==="pinned")return a.includes(m.id);let b=M.find(x=>x.id===h);return!b?.matchGroups||m.sourceType==="custom"&&h==="community"?!0:b.matchGroups.includes(m.group||"")},T=m=>{if(m.sourceType==="custom")return{color:"#ec4899",bg:"rgba(236, 72, 153, 0.12)",border:"rgba(236, 72, 153, 0.3)"};switch(m.group){case"native":case"organization":return{color:"#3b82f6",bg:"rgba(59, 130, 246, 0.12)",border:"rgba(59, 130, 246, 0.25)"};case"clipboard":return{color:"#06b6d4",bg:"rgba(6, 182, 212, 0.12)",border:"rgba(6, 182, 212, 0.25)"};case"study":case"flashcard":return{color:"#8b5cf6",bg:"rgba(139, 92, 246, 0.12)",border:"rgba(139, 92, 246, 0.25)"};case"reading":case"knowledge":return{color:"#10b981",bg:"rgba(16, 185, 129, 0.12)",border:"rgba(16, 185, 129, 0.25)"};case"time":return{color:"#f97316",bg:"rgba(249, 115, 22, 0.12)",border:"rgba(249, 115, 22, 0.25)"};default:return{color:"#6366f1",bg:"rgba(99, 102, 241, 0.12)",border:"rgba(99, 102, 241, 0.25)"}}},L=i.createElement("div");L.id="lv-block-action-store-mask",L.style.cssText=`
            position: fixed;
            inset: 0;
            z-index: var(--lv-z-modal, 1300);
            background: rgba(24, 24, 27, 0.34);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: ${v?"6px":"16px"};
            box-sizing: border-box;
            animation: lvNoticeFadeIn 0.16s ease-out both;
        `;let C=i.createElement("div");C.className="lv-action-store-modal",C.style.cssText=`
            position: relative;
            background: var(--b3-theme-surface, #ffffff);
            border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.24));
            border-radius: ${v?"14px":"18px"};
            box-shadow: 0 32px 80px -16px rgba(15, 23, 42, 0.42), 0 0 0 1px rgba(255, 255, 255, 0.1) inset;
            width: min(${v?"98vw":"94vw"}, 980px);
            max-height: min(${v?"94vh":"90vh"}, 880px);
            max-height: min(${v?"94dvh":"90dvh"}, 880px);
            display: flex;
            flex-direction: column;
            overflow-y: ${v?"auto":"hidden"};
            overflow-x: hidden;
            color: var(--b3-theme-on-surface, #1e293b);
            font-family: var(--b3-font-family, sans-serif);
        `;let U=i.createElement("div");U.className="lv-store-header",U.style.cssText=`
            padding: 16px 24px 14px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
            background: linear-gradient(135deg, color-mix(in srgb, var(--b3-theme-primary, #6366f1) 9%, var(--b3-theme-surface)) 0%, var(--b3-theme-surface) 100%);
        `;let z=xe();U.innerHTML=`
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
                    <input type="checkbox" class="lv-store-master-checkbox" ${z?"checked":""} />
                    <span>启用块助手</span>
                    <span class="lv-store-master-state" style="font-size:11px;opacity:0.75;">(${z?"已启用":"已停用"})</span>
                </label>
                <button class="lv-store-close-btn" style="border: none; background: transparent; cursor: pointer; font-size: 18px; line-height: 1; color: var(--b3-theme-on-surface-light, #94a3b8); width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: all 0.15s ease;" title="关闭 (Esc)">✕</button>
            </div>
        `;let k=U.querySelector(".lv-store-master-checkbox"),_=U.querySelector(".lv-store-master-state"),w=m=>{k&&(k.checked=m),_&&(_.textContent=m?"(已启用)":"(已停用)")};k?.addEventListener("change",()=>{let m=!!k.checked;Yn(m,{keepStoreDialog:!0}),w(m),d(m?"已启用全生态块助手":"已停用全生态块助手（Alt+B 与右缘胶囊已关闭）",2e3,"info","块助手")});let B=m=>{if(!L.isConnected){typeof c<"u"&&c.removeEventListener("lv-block-assistant-toggle",B);return}let h=m?.detail?.enabled;w(typeof h=="boolean"?h:xe())};typeof c<"u"&&c.addEventListener("lv-block-assistant-toggle",B);let N=i.createElement("div");N.className="lv-store-dblclick-bar",N.style.cssText=`
            padding: 9px 24px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 4%, var(--b3-theme-surface));
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
        `,N.innerHTML=`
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
        `;let R=N.querySelector(".lv-store-altb-only-checkbox");R?.addEventListener("change",()=>{let m=!!R.checked;y.setLvEcosystemToggles?.({blockAssistantAltBOnly:m}),d(m?"已开启：仅快捷键 Alt+B 唤醒（隐藏悬浮入口）":"已恢复静止点选悬浮入口",1800,"info","块助手")});let J=N.querySelector(".lv-store-dblclick-select"),j=()=>{if(!J)return;let m=A.filter(b=>b.installed!==!1&&o.has(b.id)&&!b.destructive&&b.id!=="delete-block");if(s!==Se&&!m.some(b=>b.id===s)){let b=m.find(x=>x.id===qe)||m[0];s=b?b.id:Se}let h=[`<option value="${Se}" ${s===Se?"selected":""}>🚫 关闭双击（仅单击展开菜单）</option>`,...m.map(b=>`<option value="${G(b.id)}" ${b.id===s?"selected":""}>${G(b.glyph||"⚡")} ${G(b.label)}</option>`)];J.innerHTML=h.join(""),J.value=s};J?.addEventListener("change",()=>{s=De(J.value);let m=Qe();Mt({...m,doubleClickActionId:s}),d(s===Se?"已关闭块助手双击触发":"已更新块助手双击触发动作",1800,"info","块助手")});let se=i.createElement("div");se.className="lv-store-pinned-dock",se.style.cssText=`
            padding: 12px 24px 14px;
            background: color-mix(in srgb, #f59e0b 5%, var(--b3-theme-surface));
            border-bottom: 1px solid color-mix(in srgb, #f59e0b 22%, transparent);
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;let ne=()=>{se.innerHTML=`
                <div style="font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px;">
                    <span style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap; min-width: 0;">
                        <span style="color: #f59e0b; font-size: 14px;">⭐</span>
                        <span>块助手优先常驻功能 (${a.length}/5 槽位)</span>
                        <span style="font-size: 11px; font-weight: normal; opacity: 0.72;">· 在块菜单顶端优先展示，支持点击 ← → 调序</span>
                    </span>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        ${a.length>0?'<button type="button" class="lv-dock-clear-all" style="border:none;background:transparent;cursor:pointer;font-size:11.5px;color:var(--b3-theme-on-surface-light,#64748b);padding:2px 8px;border-radius:4px;transition:all .12s;" title="清空全部常驻槽位">清空全部</button>':""}
                    </div>
                </div>
                <div class="lv-store-dock-slots" style="display: grid; grid-template-columns: repeat(${v?2:5}, minmax(0, 1fr)); gap: 8px;"></div>
            `;let m=se.querySelector(".lv-store-dock-slots");if(m){for(let h=0;h<5;h++){let b=a[h],x=b?Ae.get(b):null,I=i.createElement("div");I.className="lv-dock-bento-slot",x?(I.style.cssText=`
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
                            <span style="font-size: 10px; font-weight: 700; color: #b45309; background: rgba(245, 158, 11, 0.22); border-radius: 4px; padding: 1px 5px; flex-shrink: 0;">#${h+1}</span>
                            <div style="display: flex; align-items: center; gap: 2px;">
                                <button type="button" class="lv-dock-move-left" data-id="${x.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;opacity:${h===0?"0.25":"0.85"};border-radius:3px;" ${h===0?"disabled":""} title="前移一位">←</button>
                                <button type="button" class="lv-dock-move-right" data-id="${x.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;opacity:${h===a.length-1?"0.25":"0.85"};border-radius:3px;" ${h===a.length-1?"disabled":""} title="后移一位">→</button>
                                <button type="button" class="lv-dock-remove" data-id="${x.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;color:#ef4444;opacity:0.85;border-radius:3px;" title="从常驻槽移除">✕</button>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 6px; margin-top: 5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                            <span style="font-size: 14px; flex-shrink: 0;">${G(x.glyph||"⚡")}</span>
                            <span style="font-weight: 600; font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${G(x.label)}">${G(x.label)}</span>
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
                        <span style="font-size: 10px; opacity: 0.65; font-weight: 600;">#${h+1} 空闲槽位</span>
                        <span style="font-size: 10.5px; opacity: 0.85; margin-top: 2px;">+ 点击卡片 ⭐ 填入</span>
                    `),m.appendChild(I)}se.querySelectorAll(".lv-dock-move-left").forEach(h=>{h.addEventListener("click",()=>{let b=h.getAttribute("data-id");if(!b)return;let x=a.indexOf(b);if(x>0&&a[x]!==void 0&&a[x-1]!==void 0){let I=a[x];a[x]=a[x-1],a[x-1]=I,ne(),Y(),F()}})}),se.querySelectorAll(".lv-dock-move-right").forEach(h=>{h.addEventListener("click",()=>{let b=h.getAttribute("data-id");if(!b)return;let x=a.indexOf(b);if(x<a.length-1&&x!==-1&&a[x]!==void 0&&a[x+1]!==void 0){let I=a[x];a[x]=a[x+1],a[x+1]=I,ne(),Y(),F()}})}),se.querySelectorAll(".lv-dock-remove").forEach(h=>{h.addEventListener("click",()=>{let b=h.getAttribute("data-id");if(!b)return;let x=a.indexOf(b);x!==-1&&(a.splice(x,1),ne(),Y(),F())})}),se.querySelector(".lv-dock-clear-all")?.addEventListener("click",async()=>{a.length!==0&&await Ft("清空优先栏",`确定清空当前已置顶的 ${a.length} 项常驻优先动作吗？`)&&(a=[],ne(),Y(),F())})}},S=i.createElement("div");S.className="lv-store-filter-bar",S.style.cssText=`
            padding: 12px 24px 10px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            flex-direction: column;
            gap: 10px;
            background: var(--b3-theme-surface);
        `;let E=i.createElement("div");E.className="lv-store-search-row",E.style.cssText="display: flex; align-items: center; flex-wrap: wrap; gap: 10px;",E.innerHTML=`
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
        `;let $=i.createElement("div");$.style.cssText=`
            display: flex;
            align-items: center;
            gap: 6px;
            flex-wrap: wrap;
            font-size: 11.5px;
        `,$.innerHTML=`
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
        `;let q=i.createElement("div");q.className="lv-store-custom-drawer",q.style.cssText=`
            display: none;
            padding: 12px 16px;
            background: color-mix(in srgb, var(--b3-theme-surface) 92%, var(--b3-theme-primary) 8%);
            border: 1px solid color-mix(in srgb, var(--b3-theme-primary, #6366f1) 28%, transparent);
            border-radius: 10px;
            flex-direction: column;
            gap: 9px;
            font-size: 12px;
        `,q.innerHTML=`
            <div style="font-weight: 600; display: flex; align-items: center; justify-content: space-between;">
                <span>🛠️ 新建自定义块级动作</span>
                <button type="button" class="lv-custom-close-btn" style="border:none;background:transparent;cursor:pointer;font-size:14px;opacity:0.6;">✕</button>
            </div>
            <div class="lv-store-custom-row-main" style="display: grid; grid-template-columns: ${v?"1fr":"1fr 60px 140px"}; gap: 8px;">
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
            <div class="lv-store-custom-row-type" style="display: grid; grid-template-columns: ${v?"1fr":"120px 1fr"}; gap: 8px;">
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
        `;let Z=i.createElement("div");Z.style.cssText=`
            position: relative;
            width: 100%;
            overflow: hidden;
            mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
            -webkit-mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
        `;let ue=i.createElement("div");ue.className="lv-store-tabs",ue.style.cssText=`
            display: flex;
            align-items: center;
            gap: 6px;
            overflow-x: auto;
            padding: 2px 2px 4px;
            scrollbar-width: none;
        `,Z.appendChild(ue);let ae=i.createElement("div");ae.className="lv-store-content",ae.style.cssText=`
            flex: ${v?"1 0 auto":"1"};
            min-height: ${v?"240px":"0"};
            overflow-y: ${v?"visible":"auto"};
            padding: 16px 24px;
            display: grid;
            grid-template-columns: ${v?"1fr":"repeat(auto-fill, minmax(270px, 1fr))"};
            gap: 12px;
            align-content: start;
        `;let pe=i.createElement("div");pe.className="lv-store-footer",pe.style.cssText=`
            padding: 12px 24px;
            border-top: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
            background: color-mix(in srgb, var(--b3-theme-surface) 95%, var(--b3-theme-primary) 5%);
        `,pe.innerHTML=`
            <div style="display: flex; align-items: center; gap: 8px;">
                <button class="lv-store-scan-btn" style="padding: 6px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); cursor: pointer; font-size: 12px; color: var(--b3-theme-on-surface); transition: all 0.15s ease;">🔍 重新扫描插件</button>
                <button class="lv-store-reset-btn" style="padding: 6px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); cursor: pointer; font-size: 12px; color: var(--b3-theme-on-surface); transition: all 0.15s ease;">♻️ 恢复推荐预设</button>
            </div>
            <div class="lv-store-summary-text" style="font-size: 12px; color: var(--b3-theme-on-surface-light, #64748b);">
                已启用 ${o.size} 项 · 常驻 ${a.length}/5 项
            </div>
            <button class="lv-store-save-btn" style="padding: 7px 20px; border-radius: 8px; border: none; background: var(--b3-theme-primary, #6366f1); color: var(--b3-theme-on-primary, #ffffff); cursor: pointer; font-weight: 600; font-size: 13px; box-shadow: 0 2px 8px rgba(99, 102, 241, 0.35); transition: all 0.15s ease;">完成并生效</button>
        `;let F=()=>{if(ae.innerHTML="",l==="uninstalled"){let b=i.createElement("div");b.style.cssText=`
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
                `,b.innerHTML="<span>💡</span><span>以下为思源官方集市第三方优质插件专属能力（当前尚未安装）。在思源集市安装对应插件后，动作将自动点亮并移入上方【已就绪】供您随时调用。</span>",ae.appendChild(b)}let m=u.trim().toLowerCase(),h=A.filter(b=>{let x=b.installed!==!1;if(l==="uninstalled"){if(x)return!1}else if(!x)return!1;if(!P(b,l))return!1;let I=o.has(b.id),me=a.includes(b.id);return!(p==="enabled"&&!I||p==="disabled"&&I||p==="pinned"&&!me||m&&!`${b.label} ${b.subtitle||""} ${b.sourcePlugin||""} ${b.id} ${(b.tags||[]).join(" ")}`.toLowerCase().includes(m))});if(h.length===0){let b=i.createElement("div");b.style.cssText="grid-column: 1 / -1; padding: 48px 16px; text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 13px; display: flex; flex-direction: column; align-items: center; gap: 10px;";let x=l==="uninstalled"?"太棒了！已安装全部推荐插件能力":m?`未找到与「${G(u)}」匹配的块动作`:l==="pinned"?"暂无优先常驻动作 · 点击卡片上的【⭐ 设为优先】放入顶端槽位":p!=="all"?"当前筛选状态下暂无符合条件的动作":"当前分类暂无可启用的动作";if(b.innerHTML=`<div>${x}</div>`,m){let I=i.createElement("button");I.type="button",I.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",I.textContent="清空搜索词",I.addEventListener("click",()=>{u="",K.value="",ie.style.display="none",F()}),b.appendChild(I)}else if(l==="pinned"){let I=i.createElement("button");I.type="button",I.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",I.textContent="前往【全部已就绪】挑选",I.addEventListener("click",()=>{l="ready",we(),F()}),b.appendChild(I)}ae.appendChild(b);return}h.forEach(b=>{let x=o.has(b.id),I=a.includes(b.id),me=b.installed!==!1,Te=I?a.indexOf(b.id)+1:0,fe=T(b),ye=i.createElement("div");ye.className="lv-action-store-card",ye.style.cssText=`
                    position: relative;
                    background: ${I?"color-mix(in srgb, #f59e0b 6%, var(--b3-theme-surface))":x?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 3%, var(--b3-theme-surface))":"var(--b3-theme-surface)"};
                    border: 1.5px solid ${I?"rgba(245, 158, 11, 0.55)":x?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 35%, transparent)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.2))"};
                    border-radius: 12px;
                    padding: 13px 15px;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    box-shadow: ${I?"0 6px 18px -4px rgba(245, 158, 11, 0.16)":x?"0 4px 12px -2px rgba(99, 102, 241, 0.06)":"0 1px 3px rgba(0, 0, 0, 0.03)"};
                    opacity: ${me?x?"1":"0.72":"0.85"};
                    cursor: ${me?"pointer":"default"};
                    transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
                `;let Kt=G(b.sourcePlugin||"小驴生态"),sn=G(b.id),ln=G(b.label),Pr=G(b.subtitle||"精选块级动作"),Or=G(b.glyph||"⚡"),cn=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 10%, transparent); color: var(--b3-theme-primary, #6366f1); font-weight: 500;">${Kt}</span>`;b.sourceType==="native"?cn='<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(14, 165, 233, 0.12); color: var(--lv-ba-info-text, #0284c7); font-weight: 500;">思源原生</span>':(b.sourceType==="community"||b.sourceType==="plugin-discovery")&&(cn=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(245, 158, 11, 0.14); color: var(--lv-ba-warn-text, #b45309); font-weight: 500;">${G(b.sourcePlugin||"第三方插件")}</span>`);let zr=me?'<span style="font-size: 10.5px; color: var(--lv-ba-ok-text, #10b981); display: flex; align-items: center; gap: 3px; font-weight: 500;">● 已就绪</span>':'<span style="font-size: 10.5px; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.14); padding: 1px 6px; border-radius: 4px; display: flex; align-items: center; gap: 3px; font-weight: 500;">○ 待安装插件</span>',Nr=I?`<span style="font-size: 10px; font-weight: 700; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.22); border-radius: 4px; padding: 1px 6px;">#${Te} 优先常驻</span>`:"",qr=I?"#f59e0b":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.28))",Rr=I?"rgba(245, 158, 11, 0.16)":"transparent",Kr=I?"var(--lv-ba-warn-text, #d97706)":"var(--b3-theme-on-surface-light, #64748b)",Fr=I?"已设为优先常驻项，点击取消常驻":a.length>=5?"常驻槽位已满 (5/5)，点击将自动替换第 5 槽位":"设为优先常驻项（排在顶端快捷栏，最多 5 项）",Dr=me?`<label class="lv-store-enable-label" style="display: flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer; user-select: none; font-weight: 500;">
                            <input type="checkbox" class="lv-store-enable-chk" data-action-id="${sn}" ${x?"checked":""} style="cursor: pointer; width: 15px; height: 15px;" />
                            <span>${x?"已启用":"已停用"}</span>
                        </label>
                        <button type="button" class="lv-store-pin-btn" data-action-id="${sn}" style="
                            border: 1px solid ${qr};
                            background: ${Rr};
                            color: ${Kr};
                            padding: 3px 9px;
                            border-radius: 7px;
                            cursor: pointer;
                            font-size: 11.5px;
                            display: flex;
                            align-items: center;
                            gap: 4px;
                            font-weight: ${I?"600":"500"};
                            transition: all 0.15s ease;
                        " title="${G(Fr)}">
                            <span>⭐</span>
                            <span>${I?"已优先":"设为优先"}</span>
                        </button>`:`<div style="display: flex; align-items: center; justify-content: space-between; width: 100%; gap: 6px;">
                            <span style="font-size: 11px; color: var(--lv-ba-warn-text, #b45309); display: inline-flex; align-items: center; gap: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                <span>📦</span>
                                <span>需安装【${G(b.sourcePlugin||"对应插件")}】</span>
                            </span>
                            <button type="button" class="lv-store-goto-market-btn" data-plugin-name="${G(b.sourcePlugin||"")}" data-plugin-id="${G(b.sourcePluginId||"")}" style="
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
                        </div>`,Vr=b.sourceType==="custom"?`<button type="button" class="lv-store-custom-del-btn" data-action-id="${sn}" data-action-label="${ln}" style="border: none; background: transparent; cursor: pointer; color: #ef4444; font-size: 13px; padding: 2px 5px; opacity: 0.65; border-radius: 4px; transition: all 0.15s ease;" title="彻底删除此自定义动作">🗑️</button>`:"";ye.innerHTML=`
                    <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;">
                        <div style="display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1;">
                            <div style="width: 38px; height: 38px; border-radius: 10px; background: ${fe.bg}; color: ${fe.color}; border: 1px solid ${fe.border}; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; box-shadow: 0 1px 3px rgba(0,0,0,0.04);">
                                ${Or}
                            </div>
                            <div style="min-width: 0; flex: 1;">
                                <div style="font-size: 13.5px; font-weight: 600; line-height: 1.35; color: var(--b3-theme-on-surface); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${ln}">${ln}</div>
                                <div style="display: flex; align-items: center; gap: 6px; margin-top: 4px; flex-wrap: wrap;">
                                    ${cn}
                                    ${zr}
                                    ${Nr}
                                </div>
                            </div>
                        </div>
                        ${Vr}
                    </div>
                    <div style="font-size: 11.5px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.45; min-height: 32px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;" title="${G(b.subtitle||"")}">
                        ${Pr}
                    </div>
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 9px; border-top: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));">
                        ${Dr}
                    </div>
                `,ye.addEventListener("click",_e=>{let he=_e.target;if(!(he?.closest("button")||he?.closest("input")||he?.closest(".lv-store-enable-label"))&&me){if(x){o.delete(b.id);let ze=a.indexOf(b.id);ze!==-1&&a.splice(ze,1)}else o.add(b.id);Y(),F()}});let qn=ye.querySelector(".lv-store-enable-chk");qn?.addEventListener("change",()=>{if(qn.checked)o.add(b.id);else{o.delete(b.id);let _e=a.indexOf(b.id);_e!==-1&&a.splice(_e,1)}Y(),F()}),ye.querySelector(".lv-store-pin-btn")?.addEventListener("click",_e=>{_e.stopPropagation();let he=a.indexOf(b.id);if(he!==-1)a.splice(he,1);else if(a.length>=5){let ze=a[4],Kn=A.find(un=>un.id===ze)?.label||ze||"原第 5 项";a[4]=b.id,o.add(b.id),d(`常驻槽位已满，已将【${b.label}】设为第 5 项（已替换原第 5 项【${Kn}】）`,2200,"info","块助手")}else a.push(b.id),o.add(b.id);Y(),F()});let Rn=ye.querySelector(".lv-store-goto-market-btn");Rn?.addEventListener("click",async _e=>{_e.preventDefault(),_e.stopPropagation();let he=Rn.getAttribute("data-plugin-name")||"第三方插件";await Ie(he)?d(`已复制【${he}】至剪贴板，请在「设置 → 集市 → 插件」中粘贴搜索安装`,3e3,"info","块助手"):d(`请在集市中搜索安装【${he}】`,2500,"info","块助手")});let dn=ye.querySelector(".lv-store-custom-del-btn");dn?.addEventListener("click",async _e=>{_e.preventDefault(),_e.stopPropagation();let he=dn.getAttribute("data-action-id"),ze=dn.getAttribute("data-action-label")||"自定义动作";if(he&&await Ft("删除自定义动作",`确定要彻底删除自定义动作【${ze}】吗？`)){let un=lt().filter(jr=>jr.id!==he);Ut(un),Ae.delete(he),o.delete(he);let Fn=a.indexOf(he);Fn!==-1&&a.splice(Fn,1),Y(),F(),d(`已彻底删除自定义动作【${ze}】`,2e3,"info","块助手")}}),ae.appendChild(ye)})},Y=()=>{let m=pe.querySelector(".lv-store-summary-text");if(m){let h=a.length>=5?'<span style="font-size: 10px; padding: 1px 6px; border-radius: 4px; background: rgba(245, 158, 11, 0.15); color: #d97706; font-weight: 600; margin-left: 4px;">满额 5/5</span>':"";m.innerHTML=`已启用 ${o.size} 项 · 常驻优先 ${a.length}/5 槽${h}`}ne(),j(),we()},we=()=>{ue.innerHTML="",M.forEach(m=>{let h=0;m.id==="ready"?h=A.filter(I=>I.installed!==!1).length:m.id==="uninstalled"?h=A.filter(I=>I.installed===!1).length:m.id==="pinned"?h=a.filter(I=>A.find(me=>me.id===I)?.installed!==!1).length:h=A.filter(I=>I.installed!==!1&&P(I,m.id)).length;let b=i.createElement("button");b.type="button";let x=l===m.id;b.style.cssText=`
                    padding: 5px 12px;
                    border-radius: 9999px;
                    border: 1px solid ${x?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.22))"};
                    background: ${x?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 14%, var(--b3-theme-surface))":"var(--b3-theme-surface)"};
                    color: ${x?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-on-surface)"};
                    cursor: pointer;
                    font-size: 12px;
                    display: inline-flex;
                    align-items: center;
                    gap: 5px;
                    white-space: nowrap;
                    font-weight: ${x?"600":"500"};
                    transition: all 0.15s ease-out;
                    flex-shrink: 0;
                    box-shadow: ${x?"0 2px 6px rgba(99, 102, 241, 0.12)":"none"};
                `,b.innerHTML=`<span>${G(m.glyph)}</span><span>${G(m.label)}</span><span style="font-size: 10.5px; opacity: 0.72; padding: 1px 5px; border-radius: 999px; background: rgba(0,0,0,0.06);">${h}</span>`,b.addEventListener("click",()=>{l=m.id,we(),F()}),ue.appendChild(b)})};C.appendChild(U),C.appendChild(N),C.appendChild(se),S.appendChild(E),S.appendChild($),S.appendChild(q),S.appendChild(Z),C.appendChild(S),C.appendChild(ae),C.appendChild(pe),L.appendChild(C);let X=()=>{if(typeof c<"u"&&c.visualViewport){let m=c.visualViewport.height;C.style.maxHeight=`${Math.min(m-20,860)}px`}};typeof c<"u"&&c.visualViewport&&c.visualViewport.addEventListener("resize",X);let Fe=null,Pe=()=>{try{Fe?.()}catch{}Fe=null,typeof c<"u"&&(c.visualViewport&&c.visualViewport.removeEventListener("resize",X),c.removeEventListener("lv-block-assistant-toggle",B)),typeof i<"u"&&i.removeEventListener("keydown",Oe,!0);let m=L.isConnected!==!1;try{L.remove()}catch{}if(m)try{let b=[n,i.querySelector(".lv-cfg-open-ba-store-btn"),i.getElementById("lvLaunchpadDesktopEntry"),i.getElementById("lvLaunchpadMobileEntry"),i.getElementById("lv-launchpad-mobile-ball")].find(x=>!!(x&&x.isConnected!==!1&&typeof x.focus=="function"));b&&b.focus({preventScroll:!0})}catch{}};Fe=We.push({id:"lv-block-action-store-mask",type:"dialog",dismiss:()=>u?(u="",K.value="",ie.style.display="none",F(),"keep"):(Pe(),!0)});let Oe=m=>{if(m.altKey&&(m.key==="ArrowLeft"||m.key==="ArrowRight")){m.preventDefault(),m.stopPropagation();let h=M.map(x=>x.id),b=h.indexOf(l);if(b!==-1){let x=m.key==="ArrowRight"?(b+1)%h.length:(b-1+h.length)%h.length;l=h[x]||"ready",we(),F()}}};typeof i<"u"&&i.addEventListener("keydown",Oe,!0),U.querySelector(".lv-store-close-btn")?.addEventListener("click",Pe);let f=!1;L.addEventListener("pointerdown",m=>{f=m.target!==L}),L.addEventListener("pointercancel",()=>{f=!1}),L.addEventListener("pointerup",()=>{Ce(()=>{f=!1},0)}),L.addEventListener("click",m=>{let h=f;f=!1,!h&&m.target===L&&Pe()});let K=E.querySelector(".lv-store-search-input"),ie=E.querySelector(".lv-store-search-clear"),O=!1;K.addEventListener("compositionstart",()=>{O=!0}),K.addEventListener("compositionend",()=>{O=!1,u=K.value,ie.style.display=u?"inline-flex":"none",F()}),K.addEventListener("input",()=>{O||(u=K.value,ie.style.display=u?"inline-flex":"none",F())}),ie?.addEventListener("click",()=>{u="",K.value="",ie.style.display="none",K.focus(),F()}),E.querySelectorAll(".lv-store-status-btn").forEach(m=>{m.addEventListener("click",()=>{let h=m.getAttribute("data-status");h&&(p=h,E.querySelectorAll(".lv-store-status-btn").forEach(b=>{let x=b.getAttribute("data-status")===h;b.style.border=x?"1px solid var(--b3-theme-primary, #6366f1)":"1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",b.style.background=x?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 12%, transparent)":"var(--b3-theme-surface)",b.style.color=x?"var(--b3-theme-primary, #6366f1)":"inherit",b.style.fontWeight=x?"600":"normal"}),F())})});let ee={"all-star":{label:"黄金全能",enabled:[...it],pinned:[...at]},exam:{label:"考研备考",enabled:["edit-card-qa","make-cloze","make-occlusion","make-superblock-card","add-to-deck","to-exam-question","exam-ai-generate","bind-checkin-item","copy-block-ref"],pinned:["edit-card-qa","make-cloze","to-exam-question"]},writing:{label:"写作研读",enabled:["focus-block","copy-embed-ref","toggle-block-fold","morph-block-type","copy-block-ref","copy-plain-text","to-glean-library","capture-quote-common","plugin-pangu-spacing","plugin-convert-punctuation"],pinned:["focus-block","capture-quote-common","copy-plain-text"]},org:{label:"结构排版",enabled:["copy-embed-ref","toggle-block-fold","native-move-up","native-move-down","duplicate-block","community-mindmap"],pinned:["copy-embed-ref","native-move-up","native-move-down"]},minimal:{label:"极简原生",enabled:["focus-block","copy-block-ref","copy-plain-text"],pinned:["focus-block","copy-plain-text"]}},V=m=>{$.querySelectorAll(".lv-store-preset-btn").forEach(h=>{let x=h.getAttribute("data-preset")===m;h.style.borderColor=x?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",h.style.background=x?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 14%, transparent)":"var(--b3-theme-surface)",h.style.color=x?"var(--b3-theme-primary, #6366f1)":"inherit",h.style.fontWeight=x?"600":"normal"})};$.querySelectorAll(".lv-store-preset-btn").forEach(m=>{m.addEventListener("click",()=>{let h=m.getAttribute("data-preset"),b=h?ee[h]:null;b&&(o=new Set(b.enabled),a=[...b.pinned],g=h||"",V(g),Y(),F(),d(`已应用【${b.label}】场景预设`,1800,"info","块助手"))})}),$.querySelector(".lv-store-select-all-btn")?.addEventListener("click",()=>{let m=A.filter(h=>h.installed!==!1&&P(h,l));m.forEach(h=>o.add(h.id)),Y(),F(),d(`已启用当前分类下的【${m.length}】项动作`,1600,"info","块助手")}),$.querySelector(".lv-store-unselect-all-btn")?.addEventListener("click",()=>{let m=A.filter(h=>h.installed!==!1&&P(h,l));m.forEach(h=>{o.delete(h.id);let b=a.indexOf(h.id);b!==-1&&a.splice(b,1)}),Y(),F(),d(`已停用当前分类下的【${m.length}】项动作`,1600,"info","块助手")}),$.querySelector(".lv-store-export-btn")?.addEventListener("click",async()=>{let m={version:1,enabledActionIds:Array.from(o),pinnedActionIds:a,customActions:lt(),exportedAt:new le().toISOString()};await Ie(JSON.stringify(m,null,2))?d("已复制块助手装配配置至剪贴板",2e3,"info","块助手"):d("复制失败，请检查剪贴板权限",2e3,"error","块助手")}),$.querySelector(".lv-store-import-btn")?.addEventListener("click",async()=>{let m=await Jn("导入块助手装配配置","请粘贴导出的块助手装配配置 (JSON)：");if(m)try{let h=JSON.parse(m.trim());if(h&&typeof h=="object"&&(Array.isArray(h.enabledActionIds)||Array.isArray(h.pinnedActionIds))){let b=Array.isArray(h.enabledActionIds)?h.enabledActionIds:Array.from(o),x=Array.isArray(h.pinnedActionIds)?h.pinnedActionIds:a;if(o=new Set(b),a=[...x].slice(0,5),Array.isArray(h.customActions)&&h.customActions.length>0){let I=lt(),me=new Set(I.map(fe=>fe.id)),Te=0;for(let fe of h.customActions)if(!(!fe||!fe.id||!fe.label)){if(fe.actionType==="script"){Te++;continue}(fe.actionType==="prefix-suffix"||fe.actionType==="attr")&&!me.has(fe.id)&&(I.push(fe),rn(fe))}Ut(I),Te>0&&d(`已自动过滤 ${Te} 个高危 JS 脚本动作（Wave 1C 已清退）`,2400,"info","块助手")}Y(),F(),d("已成功导入块助手装配配置",2e3,"info","块助手")}else d("配置格式不符合规范",2e3,"error","块助手")}catch{d("JSON 解析失败，请检查输入",2e3,"error","块助手")}});let te=$.querySelector(".lv-store-custom-toggle-btn"),Ee=q.querySelector(".lv-custom-type"),Tt=q.querySelector(".lv-custom-param-box");te?.addEventListener("click",()=>{let m=q.style.display==="none";q.style.display=m?"flex":"none"}),q.querySelector(".lv-custom-close-btn")?.addEventListener("click",()=>{q.style.display="none"}),Ee?.addEventListener("change",()=>{let m=Ee.value;m==="prefix-suffix"?Tt.innerHTML=`
                    <input type="text" class="lv-custom-prefix" placeholder="前缀 (如: * [ ] )" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-suffix" placeholder="后缀" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `:m==="attr"&&(Tt.innerHTML=`
                    <input type="text" class="lv-custom-attr-key" placeholder="属性名 (如: custom-tag)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-attr-val" placeholder="属性值 (如: 重要)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `)}),q.querySelector(".lv-custom-test-btn")?.addEventListener("click",async()=>{let m=Ee.value,h=q.querySelector(".lv-custom-prefix")?.value||"",b=q.querySelector(".lv-custom-suffix")?.value||"",x=q.querySelector(".lv-custom-attr-key")?.value||"",I=q.querySelector(".lv-custom-attr-val")?.value||"",me=Je(),Te=me?.querySelector(".protyle-wysiwyg [data-node-id]:focus-within")||me?.querySelector(".protyle-wysiwyg--select[data-node-id]")||me?.querySelector(".protyle-wysiwyg > [data-node-id]")||i.querySelector(".protyle-wysiwyg [data-node-id]:focus-within, .protyle-wysiwyg--select[data-node-id], .protyle-wysiwyg > [data-node-id]");if(!(Te?.getAttribute("data-node-id")||"")){d("未在当前编辑器中找到活动块供试运行",2e3,"info","块助手");return}try{if(m==="prefix-suffix"){let ye=ce(Te);d(`[试运行模拟] 结果: "${h}${ye.slice(0,24)}${b}" (预演成功)`,2600,"info","块助手")}else if(m==="attr"){if(!x){d("请输入要写入的属性名",2e3,"info","块助手");return}d(`[试运行模拟] 将在块上写入属性 ${x}="${I||"1"}"`,2600,"info","块助手")}}catch(ye){d(`试运行报错: ${en(ye,"试运行未通过")}`,2600,"error","块助手")}}),q.querySelector(".lv-custom-save-btn")?.addEventListener("click",()=>{let m=q.querySelector(".lv-custom-name")?.value?.trim(),h=q.querySelector(".lv-custom-glyph")?.value?.trim()||"⚡",b=q.querySelector(".lv-custom-subtitle")?.value?.trim()||"自定义块动作",x=q.querySelector(".lv-custom-group")?.value||"organization",me=Ee.value==="attr"?"attr":"prefix-suffix";if(!m){d("请输入自定义动作名称",2e3,"info","块助手");return}let Te=(q.querySelector(".lv-custom-attr-key")?.value||"").trim(),fe=Te?/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(Te)?Te:`custom-${Te.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`:"",ye={id:`custom-act-${le.now()}`,label:m,glyph:h,subtitle:b,group:x,actionType:me,prefix:q.querySelector(".lv-custom-prefix")?.value,suffix:q.querySelector(".lv-custom-suffix")?.value,attrKey:fe,attrValue:q.querySelector(".lv-custom-attr-val")?.value,createdAt:le.now()},Kt=lt();Kt.push(ye),Ut(Kt),rn(ye),o.add(ye.id),q.style.display="none",Y(),F(),d(`已成功创建自定义动作【${m}】并加入资产库`,2200,"info","块助手")}),pe.querySelector(".lv-store-scan-btn")?.addEventListener("click",()=>{Et(!0),d(`已重新探测运行环境，当前可用动作总数: ${Ae.size}`,2e3,"info","块助手"),we(),F()}),pe.querySelector(".lv-store-reset-btn")?.addEventListener("click",()=>{o=new Set(it),a=[...at],s=qe,g="all-star",V("all-star");try{typeof re<"u"&&re.removeItem("lv_cards_block_action_usage")}catch{}Y(),F(),d("已恢复推荐默认预设，并重置动作使用频次学习",2e3,"info","块助手")}),pe.querySelector(".lv-store-save-btn")?.addEventListener("click",()=>{let m={version:1,enabledActionIds:Array.from(o),pinnedActionIds:a,doubleClickActionId:s};Mt(m),t?.onConfigChange?.(m);try{typeof c<"u"&&c.dispatchEvent(new ve("lv-block-action-config-changed",{detail:m}))}catch{}Pe(),d(`块助手资产库配置已保存（已启用 ${o.size} 项，常驻 ${a.length} 项）`,2200,"info","块助手")}),i.body.appendChild(L),ne(),j(),we(),F()},Hn="lv_ba_action_usage_v1",_r=10,Pn=()=>{try{let t=re?.getItem(Hn),e=t?JSON.parse(t):null;return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}catch{return{}}},Sr=t=>{try{let e=Pn();e[t]=(Number(e[t])||0)+1,re?.setItem(Hn,JSON.stringify(e))}catch{}},Br=(t,e)=>{if(!i||typeof i.querySelectorAll!="function")return[t];try{let r=e?.closest?.(".protyle")||Je()||i,a=Array.from(r.querySelectorAll(".protyle-wysiwyg--select[data-node-id]")).map(s=>s.getAttribute("data-node-id")||"").filter(Boolean);if(a.length>1)return a.includes(t)?a:[t,...a]}catch{}return[t]},Mr=(t,e,n)=>{if(!xe()||typeof i>"u"||!i.body||e&&Ve(e))return;let r=e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:H(t)||e;if(r&&Ve(r))return;qt(),gt(".lv-bam, .lv-bam-mobile-mask");let o=de(),a=pt(t,r),s=a.blockId||t,l=Br(s,r),p=l.length>1,u=o.getPinnedActions(!1,a).filter(f=>f.installed!==!1),g=new Set(u.map(f=>f.id)),A=o.getEnabledActions(!1,a).filter(f=>f.installed!==!1&&!g.has(f.id)),v=[...u,...A],M=v.some(f=>f.id==="toggle-block-fold"),P=v.some(f=>f.id==="duplicate-block"),T=v.filter(f=>!(M&&f.id==="toggle-fold-block"||P&&f.id==="native-clone-block"||p&&f.singleOnly)),L=Pn(),C=f=>[...f].sort((K,ie)=>(Number(L[ie.id])||0)-(Number(L[K.id])||0)),U=new Set(T.filter(f=>g.has(f.id)&&!f.destructive).map(f=>f.id)),z=T.filter(f=>U.has(f.id)),k=T.filter(f=>f.destructive===!0),_=T.filter(f=>!U.has(f.id)&&!f.destructive),w=C(_.filter(f=>f.sourceType==="native"||f.group==="native"||f.group==="organization"||f.group==="clipboard")),B=C(_.filter(f=>!(f.sourceType==="native"||f.group==="native"||f.group==="organization"||f.group==="clipboard"))),N=typeof c<"u"&&c.innerWidth||1200,R=typeof c<"u"&&c.innerHeight||800,J=!1;try{J=typeof c<"u"&&typeof c.matchMedia=="function"?!!c.matchMedia("(pointer: coarse)")?.matches:!1}catch{}let j=N<=640||J||Ge(),se=z.length+w.length+B.length+k.length,ne=!j&&se>_r,S=null,E=i.createElement("div");E.className=j?"lv-bam lv-bam--mobile-sheet":ne?"lv-bam lv-bam--dense":"lv-bam",E.setAttribute("role","menu"),E.setAttribute("data-block-id",t),E.setAttribute("data-readonly",a.isReadOnly?"true":"false"),E.setAttribute("data-density",ne?"command":"focus"),p&&E.setAttribute("data-batch-count",String(l.length));let $=i.createElement("div");$.className="lv-bam__header";let q=p?`批量操作 (${l.length} 块)`:a.isCard?"块助手 · 已制卡":"块助手";$.innerHTML=`<span>${G(q)}</span>${a.isReadOnly?'<span class="lv-bam__readonly-tag">只读</span>':""}`,E.appendChild($);let Z=null,ue=null,ae=()=>{if(ue!==null&&typeof ot=="function"){try{ot(ue)}catch{}ue=null}try{Z?.()}catch{}Z=null;try{E.remove()}catch{}try{S?.remove()}catch{}typeof i<"u"&&(i.removeEventListener("keydown",Y,!0),i.removeEventListener("mousedown",we,!0),i.removeEventListener("scroll",X,!0)),typeof c<"u"&&typeof c.removeEventListener=="function"&&(c.removeEventListener("scroll",X,!0),c.removeEventListener("resize",X))},pe=()=>{if(j){E.style.left="0px",E.style.right="0px",E.style.bottom="0px",E.style.top="auto";return}let f=typeof c<"u"&&c.innerWidth||1200,K=typeof c<"u"&&c.innerHeight||800,ie=Math.max(240,Math.min(ne?500:340,Number(E.offsetWidth)||(ne?460:280))),O=Math.max(180,Math.min(Math.round(K*.68),Number(E.offsetHeight)||320)),ee=80,V=80;try{let te=e&&typeof e.getBoundingClientRect=="function"?e:r;if(te&&typeof te.getBoundingClientRect=="function"){let Ee=te.getBoundingClientRect(),h=!!(te?.closest?.("#lv-shared-block-capsule")||te?.id==="lv-shared-block-capsule")||Ee.left+ie>f-12?Ee.right-ie:Ee.left;V=Math.max(12,Math.min(f-ie-12,h)),Ee.bottom+6+O<=K-12?ee=Math.max(12,Ee.bottom+6):Ee.top-O-6>=12?ee=Ee.top-O-6:ee=Math.max(12,Math.min(K-O-12,Ee.bottom+6))}}catch{}E.style.top=`${Math.round(ee)}px`,E.style.left=`${Math.round(V)}px`},F=f=>{if(ae(),a.isReadOnly&&!xn(f)){d("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手");return}Sr(f.id),Promise.resolve(f.execute(s,a,p?l:void 0)).catch(()=>{})},Y=f=>{if(f.isComposing||f.keyCode===229)return;if(f.key==="Escape"){f.preventDefault(),ae();return}if(!f.ctrlKey&&!f.altKey&&!f.metaKey&&/^[1-9]$/.test(f.key)){let O=Number(f.key)-1,ee=Array.from(E.querySelectorAll(".lv-bam__quick-btn")),V=ee.length>0?ee:Array.from(E.querySelectorAll(".lv-bam-item"));if(V[O]){f.preventDefault(),f.stopPropagation(),V[O].click();return}}let K=f.key==="ArrowDown"||f.key==="ArrowUp",ie=ne&&(f.key==="ArrowRight"||f.key==="ArrowLeft");if(K||ie){f.preventDefault();let O=Array.from(E.querySelectorAll(".lv-bam-item"));if(O.length===0)return;let ee=i.activeElement,V=O.indexOf(ee),te=0;f.key==="ArrowRight"?te=Math.min(O.length-1,V<0?0:V+1):f.key==="ArrowLeft"?te=Math.max(0,V<=0?0:V-1):f.key==="ArrowDown"?te=V<0?0:(V+1)%O.length:te=V<=0?O.length-1:(V-1+O.length)%O.length,O[te]?.focus?.({preventScroll:!0});return}if(f.key==="Enter"){let O=i.activeElement;O&&Ne(E,O)&&O.classList?.contains?.("lv-bam-item")&&(f.preventDefault(),O.click())}},we=f=>{f.target&&!Ne(E,f.target)&&(f.target?.closest?.('#lv-shared-block-capsule [data-role="capsule-trigger"]')&&n?.onClosedByTrigger?.(),ae())},X=f=>{if(f&&f.type==="scroll"&&f.target&&Ne(E,f.target))return;if(f?.type==="resize"&&j){pe();return}let K=e&&typeof e.getBoundingClientRect=="function"?e:r;if(!(f?.type!=="resize"&&K&&K.isConnected!==!1&&typeof K.getBoundingClientRect=="function"&&typeof Ue=="function")){ae();return}ue===null&&(ue=Ue(()=>{if(ue=null,!!E.isConnected){try{let O=K.getBoundingClientRect(),ee=typeof c<"u"&&c.innerHeight||800;if(!O||O.width<=0||O.height<=0||O.bottom<0||O.top>ee){ae();return}}catch{ae();return}pe()}}))};if(Z=We.push({id:"lv-builtin-bam-menu",type:"menu",dismiss:()=>(ae(),!0)}),j){S=i.createElement("div"),S.className="lv-bam-mobile-mask",S.setAttribute("aria-hidden","true");let f=K=>{K.preventDefault(),K.stopPropagation(),ae()};S.addEventListener("mousedown",f),S.addEventListener("touchend",f),S.addEventListener("click",f)}let Fe=(f,K,ie,O=!1)=>{let ee=i.createElement("div");ee.className=O?"lv-bam-group-header lv-bam-group-header--danger":"lv-bam-group-header",ee.setAttribute("data-group",K),ee.textContent=ne?`${f} (${ie})`:f,E.appendChild(ee)},Pe=(f,K,ie=!1)=>{let O=ne&&!ie,ee=O?i.createElement("div"):E;O&&(ee.className="lv-bam__grid");for(let V of f){let te=i.createElement("button");te.type="button",te.className=V.destructive?"lv-bam-item lv-bam-item--danger":"lv-bam-item",te.setAttribute("role","menuitem"),te.setAttribute("data-action-id",V.id),V.destructive&&te.setAttribute("data-danger","true"),K&&te.setAttribute("data-pinned","true");let Ee=typeof V.getDynamicLabel=="function"?V.getDynamicLabel(a):V.label;O&&V.subtitle&&(te.title=V.subtitle);let Tt=K?'<span class="lv-bam-badge lv-bam-badge--pinned">⭐ 优先</span>':V.badgeText?`<span class="lv-bam-badge" style="font-size:10px;color:var(--b3-theme-on-surface-light,#6c6c6c);flex-shrink:0;">${G(V.badgeText)}</span>`:"",m=!O&&V.subtitle?`<span class="lv-bam__item-sub">${G(V.subtitle)}</span>`:"";te.innerHTML=`<span>${G(V.glyph||"⚡")}</span><span class="lv-bam__item-main"><span class="lv-bam__item-title">${G(Ee)}</span>${m}</span>${Tt}`,te.addEventListener("click",h=>{h.stopPropagation(),F(V)}),ee.appendChild(te)}O&&E.appendChild(ee)};if(z.length>0){let f=i.createElement("div");f.className="lv-bam__quick-bar",z.slice(0,9).forEach((K,ie)=>{let O=i.createElement("button");O.type="button",O.className="lv-bam__quick-btn",O.setAttribute("data-action-id",K.id);let ee=typeof K.getDynamicLabel=="function"?K.getDynamicLabel(a):K.label;O.innerHTML=`${j?"":`<span class="lv-bam__kbd-num">${ie+1}</span>`}<span>${G(K.glyph||"⚡")}</span><span>${G(ee)}</span>`,O.addEventListener("click",V=>{V.stopPropagation(),F(K)}),f.appendChild(O)}),E.appendChild(f),Fe("⭐ 优先常驻","pinned",z.length),Pe(z,!0)}if(w.length>0){if(z.length>0){let f=i.createElement("div");f.className="lv-bam-divider",f.setAttribute("role","separator"),E.appendChild(f)}Fe("原生块操作","native",w.length),Pe(w,!1)}if(B.length>0){if(z.length>0||w.length>0){let f=i.createElement("div");f.className="lv-bam-divider",f.setAttribute("role","separator"),E.appendChild(f)}Fe("生态增强","ecosystem",B.length),Pe(B,!1)}if(k.length>0){let f=i.createElement("div");f.className="lv-bam-divider lv-bam-divider--danger",f.setAttribute("role","separator"),E.appendChild(f),Fe("⚠️ 危险操作","danger",k.length,!0),Pe(k,!1,!0)}let Oe=i.createElement("button");if(Oe.type="button",Oe.className="lv-bam-store-btn",Oe.style.cssText="margin-top:4px;padding:6px 8px;border:none;border-top:1px solid var(--b3-border-color,rgba(128,128,128,0.16));background:transparent;color:var(--b3-theme-on-surface-light,#6c6c6c);cursor:pointer;text-align:left;font-size:11px;width:100%;box-sizing:border-box;display:flex;align-items:center;gap:6px;flex-shrink:0;",Oe.textContent="📦 资产库 · 定制动作与双击快捷操作…",Oe.addEventListener("click",f=>{f.stopPropagation(),ae(),o.openStoreDialog()}),E.appendChild(Oe),!j){let f=i.createElement("div");f.className="lv-bam__footer",f.innerHTML=`<span>↑↓${ne?"←→":""} 选择 · 1~9 直达 · Enter 确认 · Esc 关闭</span>`,E.appendChild(f)}typeof i<"u"&&typeof i.addEventListener=="function"&&(i.addEventListener("keydown",Y,!0),i.addEventListener("mousedown",we,!0),i.addEventListener("scroll",X,!0)),typeof c<"u"&&typeof c.addEventListener=="function"&&(c.addEventListener("scroll",X,!0),c.addEventListener("resize",X)),S&&i.body.appendChild(S),i.body.appendChild(E),pe()},On=async(t,e)=>{let n=De(Qe().doubleClickActionId);if(!xe())return{ok:!1,status:"master_switch_disabled",actionId:n};if(!n||n===Se)return{ok:!1,status:"double_click_disabled",actionId:Se};let r=e&&typeof e.blockId=="string"?e:pt(t,e||void 0);Et();let o=Ae.get(n);return!o||o.installed===!1?{ok:!1,status:"action_unavailable_or_uninstalled",actionId:n}:o.destructive||o.id==="delete-block"||o.id==="cut-block"?{ok:!1,status:"destructive_blocked",actionId:n}:r.isReadOnly&&!xn(o)?(d("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手"),{ok:!1,status:"readonly_blocked",actionId:n}):y.isActionAllowedForSnapshot(o,r)?(await o.execute(r.blockId||t,r),{ok:!0,status:"executed",actionId:n}):(d(`当前块不支持「${o.label}」`,1800,"info","块助手"),{ok:!1,status:"context_filtered_unavailable",actionId:n})},At="/data/storage/petal/lv-kit-prefs.json",an=()=>(typeof y.getBaSharedState=="function"?y.getBaSharedState():null)||{},Ir=async()=>{try{let t=null;if(typeof Q=="function")try{let e=await Q("/api/file/getFile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:At})});if(e&&(e.status===200||e.status===void 0&&e.ok!==!1)){let n=null;if(typeof e.text=="function"){let r=await e.text();if(r)try{n=JSON.parse(r)}catch{}}else if(typeof e.json=="function")try{n=await e.json()}catch{}if(n&&typeof n=="object"&&!Array.isArray(n))if(typeof n.code=="number")if(n.code===0&&n.data){let r=typeof n.data=="string"?JSON.parse(n.data):n.data;r&&typeof r=="object"&&(t=r)}else n.version===1&&(t=n);else t=n}}catch{}if(!t&&typeof W=="function")try{let e=await W("/api/file/getFile",{path:At});if(e&&e.code===0&&e.data){let n=typeof e.data=="string"?JSON.parse(e.data):e.data;n&&typeof n=="object"&&!Array.isArray(n)&&(t=n)}}catch{}return!t||typeof t!="object"||Array.isArray(t)||t.version!==1&&typeof t.blockAssistantEnabled!="boolean"&&!t.ecosystemToggles?null:t}catch{return null}},$r=async t=>{try{let e=JSON.stringify(t,null,2);if(typeof FormData<"u"&&typeof Blob<"u"&&typeof Q=="function"){let n=new FormData;n.append("path",At),n.append("isDir","false"),n.append("modTime",String(Math.floor(le.now()/1e3))),n.append("file",new Blob([e],{type:"application/json"}),"lv-kit-prefs.json");let r=await Q("/api/file/putFile",{method:"POST",body:n});if(r&&r.ok!==!1){if(typeof r.json=="function")try{let o=await r.json();if(o&&typeof o.code=="number"&&o.code!==0)return!1}catch{}return!0}}if(typeof W=="function")return(await W("/api/file/putFile",{path:At,file:e,isDir:!1}))?.code===0}catch{}return!1},zn=async()=>{let t=an();if(t.prefsWriteInFlight){t.prefsWriteNeedsResync=!0;return}t.prefsWriteInFlight=!0;try{do{t.prefsWriteNeedsResync=!1;let e=xe(),n={...$t(),blockAssistant:e};await $r({version:1,blockAssistantEnabled:e,ecosystemToggles:n,updatedAt:le.now()})}while(t.prefsWriteNeedsResync)}catch{}finally{t.prefsWriteInFlight=!1}},Hr=t=>{if(typeof c>"u")return;let e=an();e.prefsWriteTimer!==null&&e.prefsWriteTimer!==void 0||(e.prefsWriteTimer=Ce(()=>{e.prefsWriteTimer=null,zn()},0))},Nn=async()=>{if(typeof c>"u")return;let t=an();if(t.prefsSynced)return;if(t.prefsSyncPromise)return await t.prefsSyncPromise;let e=(async()=>{let n=Number(t.writeEpoch||0),r=Number(t.baWriteEpoch||0);if(n>0&&r>0){t.prefsSynced=!0;return}let o=await Ir();t.prefsSynced=!0;let a=Number(t.writeEpoch||0),s=Number(t.baWriteEpoch||0),l=re||y.getSafeLocalStorage?.()||null;if(!o){if(a===0&&s===0&&l){let v=l.getItem("lv_block_assistant_enabled_v1");(v==="true"||!t.noExplicitLs&&v!==null||l.getItem("lv_ecosystem_toggles_v1")!==null||mn(l))&&await zn()}return}let p=a===n&&a===0,u=s===r&&s===0,g=typeof o.blockAssistantEnabled=="boolean"?o.blockAssistantEnabled:typeof o.ecosystemToggles?.blockAssistant=="boolean"?o.ecosystemToggles.blockAssistant:null,A=!1;if(p&&o.ecosystemToggles&&typeof o.ecosystemToggles=="object"&&!Array.isArray(o.ecosystemToggles)&&!!!l?.getItem("lv_ecosystem_toggles_v1")){let M=$t(),P={...M,...o.ecosystemToggles,aiSharedKeyAllowedPlugins:{...M.aiSharedKeyAllowedPlugins||{},...o.ecosystemToggles.aiSharedKeyAllowedPlugins&&typeof o.ecosystemToggles.aiSharedKeyAllowedPlugins=="object"?o.ecosystemToggles.aiSharedKeyAllowedPlugins:{}}};u&&typeof g=="boolean"&&(P.blockAssistant=g);try{l?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(P))}catch{}ct("lv_ecosystem_toggles_v1");try{y.applyEcosystemToggleSideEffects?.(P)}catch{}try{c.dispatchEvent?.(new ve("lv-ecosystem-toggles-changed",{detail:P}))}catch{}A=!0}if(u&&g===!1){try{l?.setItem("lv_block_assistant_enabled_v1","false")}catch{}t.cachedEnabled=!1,t.noExplicitLs=!1;try{let v=l?.getItem("lv_ecosystem_toggles_v1");if(v){let M=JSON.parse(v);M&&typeof M=="object"&&M.blockAssistant!==!1&&(M.blockAssistant=!1,l?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(M)))}}catch{}ct("lv_ecosystem_toggles_v1"),t.cachedEnabled=!1;try{de().dispose()}catch{}Nt();try{c.dispatchEvent?.(new ve("lv-block-assistant-toggle",{detail:{enabled:!1}}))}catch{}}else if(u&&g===!0){try{l?.setItem("lv_block_assistant_enabled_v1","true")}catch{}t.cachedEnabled=!0,t.noExplicitLs=!1;try{let v=l?.getItem("lv_ecosystem_toggles_v1");if(v){let M=JSON.parse(v);M&&typeof M=="object"&&M.blockAssistant!==!0&&(M.blockAssistant=!0,l?.setItem("lv_ecosystem_toggles_v1",JSON.stringify(M)))}}catch{}ct("lv_ecosystem_toggles_v1"),t.cachedEnabled=!0,Cn();try{c.dispatchEvent?.(new ve("lv-block-assistant-toggle",{detail:{enabled:!0}}))}catch{}}else A&&ct("lv_ecosystem_toggles_v1")})();t.prefsSyncPromise=e;try{await e}finally{t.prefsSyncPromise===e&&(t.prefsSyncPromise=null)}};if(typeof c<"u")try{Nn()}catch{}return{version:Un,LV_KIT_PREFS_FILE_PATH:At,syncPrefsFromDisk:Nn,savePrefsToDisk:Hr,BLOCK_MORPH_TARGETS:tt,extractCoreMarkdown:Gt,detectCurrentBlockType:Jt,isBlockOrProtyleReadOnly:oe,isFlashcardBlockElement:kn,buildBlockSnapshot:pt,safeTransformBlockMarkdown:Wt,getPureBlockMarkdown:ft,morphBlockTypeTo:tn,openBlockTypeMorphPicker:Ln,initCuratedActions:Bn,scanPlugins:Et,openStoreDialog:Lr,openUniqueBamMenu:Mr,executeDoubleClickActionInternal:On,readStoreConfigFromStorage:Qe,writeStoreConfigToStorage:Mt,resetStoreConfigToDefault:Xn,hasLegacyBlockAssistantCustomization:mn,normalizeBlockActionId:jt,normalizeDoubleClickActionId:De,invalidateStoreConfigCache:()=>{Re=null},syncSharedCapsuleState:Cn,teardownSharedCapsuleController:Nt,unmountSharedCapsule:ke,cancelPendingCapsuleSchedule:Me,refreshCapsuleInternal:fr,getSharedCapsuleStatus:br,handleAltBKeyDown:gr,registerBaNativeSlotsHost:dr,unregisterBaNativeSlotsHost:ur,notifyMenuClosedByTrigger:()=>{wt(),Ze=le.now()},getScanCacheStatus:()=>({lastScanTime:Rt,scanCount:$n,fingerprint:on,ttlMs:Mn})}}var jn={protocol:210,init:Vn};try{if(typeof window<"u"){let y=window;y.__LV_KIT_CHUNKS__||(y.__LV_KIT_CHUNKS__={}),y.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=jn}}catch{}var Zr=jn;return Yr(eo);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
