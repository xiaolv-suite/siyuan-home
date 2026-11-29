/* lv-kit-ba-store v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var nt=Object.defineProperty;var ln=Object.getOwnPropertyDescriptor;var cn=Object.getOwnPropertyNames;var dn=Object.prototype.hasOwnProperty;var un=(x,m)=>{for(var l in m)nt(x,l,{get:m[l],enumerable:!0})},pn=(x,m,l,ke)=>{if(m&&typeof m=="object"||typeof m=="function")for(let fe of cn(m))!dn.call(x,fe)&&fe!==l&&nt(x,fe,{get:()=>m[fe],enumerable:!(ke=ln(m,fe))||ke.enumerable});return x};var fn=x=>pn(nt({},"__esModule",{value:!0}),x);var mn={};un(mn,{createBaStoreChunk:()=>Et,default:()=>bn});var gn=`:is(#lv-block-action-store-mask,#lv-block-ai-result-card,.lv-bam){--lv-ba-warn-text:#b45309;--lv-ba-ok-text:#047857;--lv-ba-info-text:#0284c7}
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
`;function Et(x){let m=x.window,l=x.document,ke=x.localStorage,fe=x.Date||globalThis.Date,yn=x.fetch,At=x.CustomEvent,Be=x.setTimeout,Ct=x.clearTimeout,He=x.requestAnimationFrame,Ie=x.cancelAnimationFrame,Lt=x.PROTOCOL_VERSION??210,Te=x.safeNodeContains||((o,e)=>{if(!o||!e||typeof o!="object"||typeof e!="object")return!1;let n=o;if(typeof n.contains!="function")return!1;try{if(typeof Node=="function"){let t=o instanceof Node,r=e instanceof Node;if(t&&!r||!r&&typeof e.nodeType!="number")return!1}else if(typeof e.nodeType!="number")return!1;return!!n.contains(e)}catch{return!1}}),N=x.escapeHtml,Ae=x.lvSurfaceStack,$t=x.getSharedLaunchpadRegistry,Bt=x.isMobileFrontend,i=x.showMessage,O=x.lvKernelPost,St=x.mountLvAiThinkingCard,rt=x.queryActiveProtyle,at=x.lvConfirm,Mt=x.lvPrompt,zt=x.openQuickWorkspaceConfig,_e=x.readBlockAssistantEnabled,Ht=x.setBlockAssistantEnabledInternal,Se=x.readCustomActionsFromStorage,Ne=x.writeCustomActionsToStorage,ot=x.DEFAULT_DOUBLE_CLICK_ACTION_ID,we=x.DOUBLE_CLICK_ACTION_DISABLED,it=x.DEFAULT_PINNED_ACTION_IDS,st=x.DEFAULT_ENABLED_ACTION_IDS,Ke=x.normalizeDoubleClickActionId,Re=x.readStoreConfigFromStorage,lt=x.writeStoreConfigToStorage,ce=x.sharedBlockActions,_t=x.blockAssistantOwners,Pt=x.ensureNoticeKitAiHubMounted,Q=x.getCleanBlockText,Pe=x.isInsidePluginReviewOrPreviewSubtree,qt=x.isExcludedBlockAssistElement,ct=x.cancelPendingCapsuleSchedule||(()=>{}),dt=x.unmountSharedCapsule||(()=>{}),ut=x.isReadOnlySafeBlockAction,pt=x.buildBlockSnapshot,L=x.queryBlockElementById,Me=(o,e)=>Nt(o,e),Fe=(o,e)=>Kt(o,e),je=o=>Rt(o),Ue=(o,e)=>Ft(o,e),de=x.getBlockAssistantHub,Ve=x.removeDetachedBodyPortalById,We=x.removeDetachedBodyPortalsBySelector,Ce=null,Ot=()=>{if(Ce){let o=Ce;Ce=null;try{o()}catch{}}Ve("lv-block-focus-highlight-overlay")},It=o=>{if(Ot(),!o||typeof l>"u"||!l.body||typeof o.getBoundingClientRect!="function")return;let e=o.getBoundingClientRect();if(!e||e.width<=0||e.height<=0)return;let n=l.createElement("div");n.id="lv-block-focus-highlight-overlay",n.style.cssText=`position:fixed;left:${Math.round(e.left)}px;top:${Math.round(e.top)}px;width:${Math.round(e.width)}px;height:${Math.round(e.height)}px;border:2px solid var(--b3-theme-primary,#3575f0);border-radius:6px;pointer-events:none;z-index:99980;`,l.body.appendChild(n);let t=null,r=()=>{t!==null&&(Ct(t),t=null),Ce===r&&(Ce=null);try{l.removeEventListener("scroll",r,!0)}catch{}try{m?.removeEventListener?.("scroll",r),m?.removeEventListener?.("resize",r)}catch{}try{n.remove()}catch{}};Ce=r,t=Be(r,1200);try{l.addEventListener("scroll",r,{capture:!0,passive:!0}),m?.addEventListener?.("scroll",r,{passive:!0}),m?.addEventListener?.("resize",r,{passive:!0})}catch{}},ye=x.lvSafeCopyToClipboard,Z=x.isBlockOrProtyleReadOnly,De=()=>{x.ensureStyles?.(),x.injectChunkStyles?.("lv-kit-ba-store",gn)};De();async function Nt(o,e){try{let r=(await O("/api/block/getBlockKramdown",{id:o}))?.data?.kramdown;if(typeof r=="string"&&r.trim())return r.replace(/\{:[^}]*\}\s*$/g,"").trim()}catch{}if(e)return Q(e);let n=L(o);return Q(n)}function Kt(o,e){if(!o||typeof o!="string")return"";let n=[],t=s=>(n.push(s),`@@LV_TOKEN_${n.length-1}@@`),r=o.replace(/(`[^`]+`|\$[^\$]+\$)/g,t);r=r.replace(/(!?\[[^\]]*\]\([^)]+\))/g,t),r=r.replace(/(\(\([0-9a-z\-]+(?:\s+["'][^"']*["'])?\)\))/g,t);let a=e(r);for(let s=n.length-1;s>=0;s--)a=a.replace(`@@LV_TOKEN_${s}@@`,n[s]??"");return a}let Le=[{id:"paragraph",name:"普通正文",glyph:"¶",shortcut:"0",category:"basic",description:"常规段落文本，清除标题与列表符号",formatMarkdown:o=>o},{id:"task",name:"待办任务",glyph:"☑",shortcut:"T",category:"basic",description:"带复选框的任务清单项 (* [ ])",formatMarkdown:o=>`* [ ] ${o}`},{id:"list",name:"无序列表",glyph:"•",shortcut:"U",category:"basic",description:"圆点项目符号无序列表 (*)",formatMarkdown:o=>`* ${o}`},{id:"ordered-list",name:"有序列表",glyph:"1.",shortcut:"O",category:"basic",description:"递增数字顺序列表 (1.)",formatMarkdown:o=>`1. ${o}`},{id:"h1",name:"一级标题",glyph:"H1",shortcut:"1",category:"heading",description:"最高级别大纲章节标题 (#)",formatMarkdown:o=>`# ${o}`},{id:"h2",name:"二级标题",glyph:"H2",shortcut:"2",category:"heading",description:"核心分区次级标题 (##)",formatMarkdown:o=>`## ${o}`},{id:"h3",name:"三级标题",glyph:"H3",shortcut:"3",category:"heading",description:"小节与知识点标题 (###)",formatMarkdown:o=>`### ${o}`},{id:"h4",name:"四级标题",glyph:"H4",shortcut:"4",category:"heading",description:"细分小标题 (####)",formatMarkdown:o=>`#### ${o}`},{id:"h5",name:"五级标题",glyph:"H5",shortcut:"5",category:"heading",description:"五级辅助段标 (#####)",formatMarkdown:o=>`##### ${o}`},{id:"h6",name:"六级标题",glyph:"H6",shortcut:"6",category:"heading",description:"六级末级段标 (######)",formatMarkdown:o=>`###### ${o}`},{id:"quote",name:"引述高亮",glyph:"❝",shortcut:"Q",category:"container",description:"带侧边线的引文/重点批注块 (>)",formatMarkdown:o=>o.split(/\r?\n/).map(e=>e.trim()?`> ${e}`:">").join(`
`)},{id:"callout",name:"提示块",glyph:"💡",shortcut:"N",category:"container",description:"带高亮背景与图标的提示容器 (> [!NOTE])",formatMarkdown:o=>`> [!NOTE]
> ${o}`},{id:"code",name:"代码块",glyph:"</>",shortcut:"C",category:"container",description:"等宽代码高亮容器 (```)",formatMarkdown:o=>"```\n"+o+"\n```"},{id:"math",name:"数学公式",glyph:"∑",shortcut:"M",category:"container",description:"LaTeX 块级居中数学公式 ($$)",formatMarkdown:o=>`$$
`+o+`
$$`},{id:"superblock",name:"超级块",glyph:"⊞",shortcut:"S",category:"container",description:"将块包装为超级块布局容器 ({{{ ... }}})",formatMarkdown:o=>`{{{
${o}
}}}`}];function Rt(o){if(!o||typeof o!="string")return"";let e=o.replace(/\{:[^}]*\}\s*$/g,"").trim(),n=e.match(/^\{\{\{(?:row|col)?\s*\r?\n([\s\S]*?)\r?\n\}\}\}$/);if(n)return je((n[1]??"").trim());let t=e.match(/^```[^\r\n]*\r?\n([\s\S]*?)\r?\n?```$/);if(t)return(t[1]??"").trim();let r=e.match(/^\$\$[\s\r\n]*([\s\S]*?)[\s\r\n]*\$\$$/);return r?(r[1]??"").trim():(/^>\s*/m.test(e)&&(e=e.replace(/^>\s*\[![^\]]+\]\s*\r?\n?/i,""),e=e.split(/\r?\n/).map(a=>a.replace(/^>\s?/,"")).join(`
`).trim()),e=e.replace(/^([-*+]\s*\[[ xX]\]\s*)/,""),e=e.replace(/^([-*+]\s+)/,""),e=e.replace(/^(\d+\.\s+)/,""),e=e.replace(/^(#{1,6}\s+)/,""),e.trim())}function Ft(o,e){if(o){let n=o.getAttribute("data-type"),t=o.getAttribute("data-subtype");if(n==="NodeSuperBlock")return"superblock";if(n==="NodeHeading")return t&&/^h[1-6]$/i.test(t)?t.toLowerCase():"h1";if(n==="NodeCallout")return"callout";if(n==="NodeBlockquote")return"quote";if(n==="NodeCodeBlock")return"code";if(n==="NodeMathBlock")return"math";let r=o.closest('[data-type="NodeListItem"]');if(r){let a=r.getAttribute("data-subtype");if(r.classList.contains("protyle-action--task")||!!r.querySelector(".protyle-action--task")||a==="t"||o.classList.contains("protyle-action--task"))return"task";if(a==="o")return"ordered-list";if(a==="u")return"list"}}if(e){let n=e.replace(/\{:[^}]*\}\s*$/g,"").trim();if(/^\{\{\{(?:row|col)?\s*\r?\n/.test(n))return"superblock";if(/^```/.test(n))return"code";if(/^\$\$/.test(n))return"math";if(/^>\s*\[!/i.test(n))return"callout";if(/^>\s*/.test(n))return"quote";if(/^#{1,6}\s+/.test(n)){let t=n.match(/^(#{1,6})/);return`h${t&&t[1]?t[1].length:1}`}if(/^[-*+]\s*\[[ xX]\]/.test(n))return"task";if(/^\d+\.\s+/.test(n))return"ordered-list";if(/^[-*+]\s+/.test(n))return"list"}return"paragraph"}async function Ge(o,e,n){let t=Le.find(a=>a.id===e);if(!t)return!1;let r=n?.showMessageFn||((a,s,u)=>{try{m.siyuan?.showMessage?.(a,s,u)}catch{}});try{let a=L(o);if(Z(o,a))return r("当前文档处于只读状态，已拦截块类型转换",2e3,"info"),!1;let s=a?.closest?.('[data-type="NodeListItem"]'),u=a?.closest?.('[data-type="NodeList"]'),y=["task","list","ordered-list"].includes(e),b=o,f=!1;if(s){let E=u?Array.from(u.querySelectorAll(':scope > [data-type="NodeListItem"]')):[];y?b=s.getAttribute("data-node-id")||o:E.length<=1&&u?b=u.getAttribute("data-node-id")||o:(b=s.getAttribute("data-node-id")||o,f=!0)}let B="";if(n?.readMarkdownFn?B=await n.readMarkdownFn(b):B=await Me(b,a),Ue(a,B)===e)return r(`当前块已经是【${t.name}】`,1800,"info"),!0;let K=je(B);!K&&a&&(K=Q(a));let H=t.formatMarkdown(K),T={};if(n?.getBlockAttrsFn)try{T=await n.getBlockAttrsFn(o)||{}}catch{}else try{let E=await O("/api/attr/getBlockAttrs",{id:o});E&&E.code===0&&E.data&&(T={...E.data})}catch{}if(b!==o)if(n?.getBlockAttrsFn)try{let E=await n.getBlockAttrsFn(b);E&&(T={...E,...T})}catch{}else try{let E=await O("/api/attr/getBlockAttrs",{id:b});E&&E.code===0&&E.data&&(T={...E.data,...T})}catch{}if(a)for(let E of Array.from(a.attributes))(E.name.startsWith("custom-")||["bookmark","name","alias","memo","style"].includes(E.name))&&!T[E.name]&&E.value&&(T[E.name]=E.value);let S={};for(let[E,M]of Object.entries(T))E!=="id"&&E!=="updated"&&M!=null&&M!==""&&(S[E]=String(M));let C=b;if(f&&u){let E=u.getAttribute("data-node-id")||"",R=(await O("/api/block/insertBlock",{previousID:E,dataType:"markdown",data:H}))?.data?.[0]?.doOperations?.[0]?.id;if(R)C=R,await O("/api/block/deleteBlock",{id:b});else throw new Error("抽离列表项插入新块失败")}else n?.updateBlockFn?await n.updateBlockFn("markdown",H,b):await O("/api/block/updateBlock",{id:b,dataType:"markdown",data:H}),C=b;if(Object.keys(S).length>0)if(n?.setBlockAttrsFn)try{await n.setBlockAttrsFn(C,S)}catch{}else try{await O("/api/attr/setBlockAttrs",{id:C,attrs:S})}catch{}return r(`已将块转换为【${t.name}】`,1800,"info"),!0}catch(a){return r(`转换块类型失败: ${a?.message||"未知原因"}`,2200,"error"),!1}}function ft(o,e,n,t){if(typeof l>"u")return()=>{};let r=l.getElementById("lv-block-type-picker-root");if(r)try{r.remove()}catch{}let a=L(o)||(e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:null),s=e&&typeof e.getBoundingClientRect=="function"?e:a,u=Ue(a),y=typeof m<"u"&&m.innerWidth<=640,b=l.createElement("div");b.id="lv-block-type-picker-root",b.style.cssText=`
        position: fixed;
        inset: 0;
        z-index: 99998;
        pointer-events: none;
    `;let f=l.createElement("div");f.className="lv-block-type-picker b3-menu",f.setAttribute("role","dialog"),f.setAttribute("aria-label","转换块类型"),f.style.cssText=`
        position: fixed;
        z-index: 99999;
        pointer-events: auto;
        width: ${y?"min(92vw, 360px)":"340px"};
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
    `,b.appendChild(f);let B=l.createElement("div");B.style.cssText=`
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px 8px;
        border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
        background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 4%, var(--b3-theme-surface, #fff));
    `;let I=l.createElement("div");I.style.cssText="display: flex; align-items: center; gap: 6px; font-weight: 600; font-size: 13px;",I.innerHTML='<span style="font-size: 14px;">🔄</span><span>转换块类型</span>';let K=l.createElement("button");K.type="button",K.style.cssText=`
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
    `,K.innerHTML="✕",K.addEventListener("click",()=>M()),B.appendChild(I),B.appendChild(K),f.appendChild(B);let H=l.createElement("div");H.style.cssText="padding: 8px 12px 6px;";let T=l.createElement("input");T.type="text",T.placeholder="过滤类型或按快捷键 (0~6, T, U, Q, C...)",T.style.cssText=`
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
    `,T.addEventListener("focus",()=>{T.style.borderColor="var(--b3-theme-primary, #6366f1)"}),T.addEventListener("blur",()=>{T.style.borderColor="var(--b3-theme-surface-lighter, rgba(0,0,0,0.15))"}),H.appendChild(T),f.appendChild(H);let S=l.createElement("div");S.style.cssText=`
        flex: 1;
        overflow-y: auto;
        padding: 4px 8px 8px;
        display: flex;
        flex-direction: column;
        gap: 2px;
    `,f.appendChild(S);let C=k=>{let z=k.target;Te(f,z)||M()},E=null,M=()=>{if(E!==null){try{Ie(E)}catch{}E=null}try{b.remove()}catch{}m.removeEventListener("keydown",me,!0),m.removeEventListener("scroll",G,!0),m.removeEventListener("resize",G,!0),l.removeEventListener("pointerdown",C,!0)},R=()=>{if(y){f.style.bottom="16px",f.style.left="50%",f.style.transform="translateX(-50%)";return}if(!s){f.style.top="50%",f.style.left="50%",f.style.transform="translate(-50%, -50%)";return}let k=s.getBoundingClientRect(),z=m.innerWidth||1200,h=m.innerHeight||800,$=Math.max(240,Math.min(360,Number(f.offsetWidth)||340)),V=Math.max(180,Math.min(Math.round(h*.85),Number(f.offsetHeight)||360)),ae=k.bottom+6;ae+V>h-12&&(k.top-V-6>=12?ae=k.top-V-6:ae=Math.max(12,h-V-12));let F=k.left+$>z-12?k.right-$:k.left,P=Math.max(12,Math.min(z-$-12,F));f.style.transform="",f.style.top=`${Math.round(ae)}px`,f.style.left=`${Math.round(P)}px`},G=k=>{if(!(k&&k.type==="scroll"&&k.target&&Te(f,k.target))){if(k?.type==="resize"||!s||s.isConnected===!1||typeof He!="function"){M();return}E===null&&(E=He(()=>{if(E=null,!!f.isConnected){try{let z=s.getBoundingClientRect(),h=m.innerHeight||800;if(!z||z.width<=0||z.height<=0||z.bottom<0||z.top>h){M();return}}catch{M();return}R()}}))}};l.addEventListener("pointerdown",C,!0);let ee=async k=>{M(),n?await n(k):await Ge(o,k,t)},se=[...Le],ne=0,xe=()=>{S.innerHTML="";let k=T.value.trim().toLowerCase();if(k?se=Le.filter(h=>h.name.toLowerCase().includes(k)||h.description.toLowerCase().includes(k)||h.shortcut.toLowerCase()===k||h.id.toLowerCase().includes(k)):se=[...Le],se.length===0){let h=l.createElement("div");h.style.cssText="text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 12px; padding: 24px 0;",h.textContent="未找到匹配的块类型",S.appendChild(h);return}let z="";se.forEach((h,$)=>{if(!k&&h.category!==z){z=h.category;let D=l.createElement("div");D.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #64748b);
                    padding: 6px 6px 2px;
                    letter-spacing: 0.5px;
                `,D.textContent=h.category==="basic"?"基础正文与列表":h.category==="heading"?"大纲层级标题":"结构容器与公式",S.appendChild(D)}let V=l.createElement("button");V.type="button",V.className="lv-morph-item",V.setAttribute("data-morph-type",h.id);let ae=h.id===u,J=$===ne;V.style.cssText=`
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 6px 10px;
                border-radius: 6px;
                border: 1px solid ${J?"var(--b3-theme-primary, #6366f1)":"transparent"};
                background: ${J?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 8%, var(--b3-theme-surface))":"transparent"};
                color: var(--b3-theme-on-surface, #1e293b);
                cursor: pointer;
                text-align: left;
                width: 100%;
                box-sizing: border-box;
                transition: all 0.12s ease;
            `,V.addEventListener("mouseenter",()=>{ne=$,re()}),V.addEventListener("click",D=>{D.preventDefault(),D.stopPropagation(),ee(h.id)});let F=l.createElement("span");F.style.cssText=`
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
            `,F.textContent=h.glyph,V.appendChild(F);let P=l.createElement("div");P.style.cssText="display: flex; flex-direction: column; flex: 1; min-width: 0; gap: 1px;";let W=l.createElement("span");W.style.cssText="font-size: 12px; font-weight: 600; line-height: 1.2;",W.textContent=h.name;let ue=l.createElement("span");if(ue.style.cssText="font-size: 11px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;",ue.textContent=h.description,P.appendChild(W),P.appendChild(ue),V.appendChild(P),ae){let D=l.createElement("span");D.style.cssText=`
                    font-size: 10px;
                    padding: 1px 5px;
                    border-radius: 4px;
                    background: color-mix(in srgb, #10b981 16%, transparent);
                    color: #059669;
                    font-weight: 600;
                `,D.textContent="当前",V.appendChild(D)}else if(h.shortcut){let D=l.createElement("span");D.style.cssText=`
                    font-size: 10.5px;
                    font-weight: 600;
                    color: var(--b3-theme-on-surface-light, #94a3b8);
                    border: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.12));
                    border-radius: 4px;
                    padding: 0 4px;
                    line-height: 1.4;
                    background: var(--b3-theme-background, #f1f5f9);
                `,D.textContent=h.shortcut,V.appendChild(D)}S.appendChild(V)})},re=()=>{S.querySelectorAll(".lv-morph-item").forEach((z,h)=>{let $=h===ne;z.style.borderColor=$?"var(--b3-theme-primary, #6366f1)":"transparent",z.style.background=$?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 8%, var(--b3-theme-surface))":"transparent",$&&z.scrollIntoView({block:"nearest"})})};T.addEventListener("input",()=>{ne=0,xe()});let me=k=>{if(!(k.isComposing||k.keyCode===229)){if(k.key==="Escape"){k.preventDefault(),k.stopPropagation(),M();return}if(!k.ctrlKey&&!k.altKey&&!k.metaKey&&(!T.value.trim()||l.activeElement!==T)){let z=k.key.toUpperCase(),h=Le.find($=>$.shortcut===z);if(h){k.preventDefault(),k.stopPropagation(),ee(h.id);return}}if(k.key==="ArrowDown"){k.preventDefault(),se.length>0&&(ne=(ne+1)%se.length,re());return}if(k.key==="ArrowUp"){k.preventDefault(),se.length>0&&(ne=(ne-1+se.length)%se.length,re());return}if(k.key==="Enter"){k.preventDefault();let z=se[ne];z&&ee(z.id);return}}};return m.addEventListener("keydown",me,!0),m.addEventListener("scroll",G,!0),m.addEventListener("resize",G,!0),l.body.appendChild(b),xe(),R(),Be(()=>{try{T.focus()}catch{}},30),M}let Qe=async(o,e,n=!1)=>{try{let a=(await O("/api/block/getBlockKramdown",{id:o}))?.data?.kramdown;if(typeof a=="string"&&a.trim()){let s=a.replace(/\{:[^}]*\}\s*$/g,"").trim();if(n&&(s=s.replace(/\{:([^}]*)\}/g,(u,y)=>{let b=String(y||"").replace(/\bid="[^"]*"/g,"").trim();return b?`{: ${b}}`:""}).trim()),s)return s}}catch{}if(e&&typeof e.cleanText=="string"&&e.cleanText.trim())return e.cleanText.trim();let t=L(o);return Q(t)},gt=()=>{[{id:"focus-block",group:"native",label:"聚焦当前块（沉浸专注）",subtitle:"作为临时根文档展开，沉浸编辑当前分支",glyph:"🔍",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","paragraph","quote","code"],execute:async e=>{try{let n=m;n.siyuan?.ws?.send&&n.siyuan.ws.send("openFileById",{id:e,mode:0});let t=L(e);t&&(typeof t.scrollIntoView=="function"&&t.scrollIntoView({behavior:"smooth",block:"center"}),It(t)),i("已聚焦定位当前块",1800,"info","块助手")}catch{i("聚焦失败",2e3,"error","块助手")}}},{id:"copy-embed-ref",group:"native",label:"复制为嵌入块",subtitle:"生成 {{blockID}} 动态嵌入块语法",glyph:"📦",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["paragraph","heading","table"],execute:async(e,n,t)=>{let r=t&&t.length>1?t:[e],a=r.map(u=>`{{${u}}}`).join(`
`);await ye(a)?i(r.length>1?`已批量复制 ${r.length} 个嵌入块语法`:"已复制嵌入块语法 {{id}}",2e3,"info","块助手"):i("复制失败",2e3,"error","块助手")}},{id:"toggle-fold-block",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题与列表块可用，严禁向引述/段落写入脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["heading","list"],excludedBlockKinds:["quote","paragraph","code","table","math"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&(e?.blockKind==="heading"||e?.blockKind==="list"||e?.blockKind==="task"||e?.blockKind==="ordered-list"),execute:async e=>{try{let n=L(e);if(Z(e,n)){i("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let r=n?.getAttribute("data-fold")==="1"||n?.getAttribute("fold")==="1"?"0":"1";await O("/api/attr/setBlockAttrs",{id:e,attrs:{fold:r}}),i(r==="1"?"已收起当前分支":"已展开当前分支",1800,"info","块助手")}catch(n){i(`折叠切换失败: ${n?.message||"未知原因"}`,2e3,"error","块助手")}}},{id:"morph-block-type",group:"native",label:"转换块类型",subtitle:"一键在段落/标题 H1–H6/无序·有序·待办列表/引述/代码块/超级块间切换",glyph:"🔄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,preferredBlockKinds:["paragraph","task","heading","list","quote","math","superblock"],excludedBlockKinds:["table","code"],isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&e?.blockKind!=="table"&&e?.blockKind!=="code",execute:async e=>{let n=L(e);if(Z(e,n)){i("当前文档处于只读状态，已拦截块类型转换",1800,"info","块助手");return}let t=typeof l<"u"?l.querySelector(`#lv-shared-block-capsule[data-block-id="${e}"] .lv-shared-ba-capsule__trigger`):null,r=t&&t.isConnected!==!1?t:n;ft(e,r,async a=>{await Ge(e,a)})}},{id:"native-move-up",group:"organization",label:"上移一块（同级排序）",subtitle:"将当前块向上移动一行，重新编排顺序",glyph:"⬆️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let n=L(e);if(Z(e,n)){i("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let t=n?.previousElementSibling,r=t?.getAttribute("data-node-id");if(n&&t&&r){let a=t.previousElementSibling?.getAttribute("data-node-id")||"",s=n.parentElement?.closest("[data-node-id]"),u=n.closest(".protyle")?.querySelector(".protyle-title"),y=n.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",b=s?.getAttribute("data-node-id")||u?.getAttribute("data-node-id")||y,f=await O("/api/block/moveBlock",{id:e,previousID:a,parentID:b});if(f?.code!==0){i(`上移失败: ${f?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}i("已上移当前块",1500,"info","块助手")}else i("已处于同级最上方",1500,"info","块助手")}catch(n){i(`上移失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-move-down",group:"organization",label:"下移一块（同级排序）",subtitle:"将当前块向下移动一行，重新编排顺序",glyph:"⬇️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{let n=L(e);if(Z(e,n)){i("当前文档处于只读状态，已拦截块移动",1800,"info","块助手");return}let t=n?.nextElementSibling,r=t?.getAttribute("data-node-id");if(n&&t&&r){let a=n.parentElement?.closest("[data-node-id]"),s=n.closest(".protyle")?.querySelector(".protyle-title"),u=n.closest(".protyle-wysiwyg")?.getAttribute("data-doc-id")||"",y=a?.getAttribute("data-node-id")||s?.getAttribute("data-node-id")||u,b=await O("/api/block/moveBlock",{id:e,previousID:r,parentID:y});if(b?.code!==0){i(`下移失败: ${b?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}i("已下移当前块",1500,"info","块助手")}else i("已处于同级最下方",1500,"info","块助手")}catch(n){i(`下移失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"native-clone-block",group:"organization",label:"原地克隆副本",subtitle:"紧随当前块下方通过 dom 路径复制插入相同副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,installed:!0,isAvailable:e=>!e?.isReadOnly,execute:async e=>{try{if(Z(e)){i("当前文档处于只读状态，已拦截克隆写入",1800,"info","块助手");return}let n="";try{let a=(await O("/api/block/getBlockDOM",{id:e}))?.data?.dom;typeof a=="string"&&a.trim()&&(n=a.replace(/\s+data-node-id=(?:"[^"]*"|'[^']*')/gi,""))}catch{}if(n&&(await O("/api/block/insertBlock",{dataType:"dom",data:n,previousID:e})).code===0){i("已原地克隆副本 (dom)",1800,"info","块助手");return}let t="";try{let a=(await O("/api/block/getBlockKramdown",{id:e}))?.data?.kramdown;typeof a=="string"&&a.trim()&&(t=a.replace(/\{:[^}]*\}\s*$/g,"").trim())}catch{}if(!t){let r=L(e);t=Q(r)}if(t){let r=await O("/api/block/insertBlock",{dataType:"markdown",data:t,previousID:e});if(r?.code!==0){i(`克隆失败: ${r?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}i("已原地克隆副本",1800,"info","块助手")}else i("未能提取块内容进行克隆",2e3,"error","块助手")}catch(n){i(`克隆失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"copy-block-ref",group:"clipboard",label:"复制块引用",subtitle:"生成 ((id '锚文本')) 语法，多选时输出多行引用",glyph:"🔗",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["heading","paragraph","table"],execute:async(e,n,t)=>{let r=t&&t.length>1?t:[e],a=[];for(let u of r){let y=L(u),b=(Q(y).split(`
`)[0]||"").trim().slice(0,24).replace(/'/g,"’").replace(/\)\)/g,") )");a.push(b?`((${u} '${b}'))`:`((${u}))`)}await ye(a.join(`
`))?i(r.length>1?`已批量复制 ${r.length} 个块引用`:"已复制块引用",2e3,"info","块助手"):i("复制失败",2e3,"error","块助手")}},{id:"copy-plain-text",group:"clipboard",label:"复制纯文本",subtitle:"剥离 Markdown 语法标记，提取干净文本至剪贴板",glyph:"📋",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,preferredBlockKinds:["code","paragraph"],execute:async(e,n,t)=>{let r=t&&t.length>1?t:[e],a=[];for(let u of r){let y=L(u),b=Q(y);b&&a.push(b)}if(a.length===0){i("当前块无纯文本内容可复制（图片块请使用块引用或遮挡制卡）",2200,"info","块助手");return}await ye(a.join(`

`))?i(r.length>1?`已批量复制 ${a.length} 个块的纯文本`:"已复制纯文本",2e3,"info","块助手"):i("复制失败",2e3,"error","块助手")}},{id:"copy-block-id",group:"clipboard",label:"复制纯块 ID",subtitle:"提取思源标准 22 位唯一块标识符至剪贴板",glyph:"🆔",sourceType:"native",sourcePlugin:"思源原生",supportsBatch:!0,installed:!0,execute:async(e,n,t)=>{let r=t&&t.length>1?t:[e];await ye(r.join(`
`))?i(r.length>1?`已复制 ${r.length} 个块 ID`:`已复制块 ID: ${e}`,1800,"info","块助手"):i("复制失败",2e3,"error","块助手")}},{id:"copy-block-content",group:"clipboard",label:"复制 Markdown",subtitle:"获取干净 Markdown（剥离尾行 IAL）写入剪贴板，只读文档安全可用",glyph:"📄",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!0,installed:!0,isAvailable:e=>!e?.isDocument,execute:async(e,n)=>{try{let t=await Qe(e,n);if(!t){i("当前块无内容可复制",1800,"info","块助手");return}await ye(t)?i("已复制 Markdown",1800,"info","块助手"):i("复制失败",2e3,"error","块助手")}catch(t){i(`复制 Markdown 失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"cut-block",group:"organization",label:"剪切块",subtitle:"先安全复制干净 Markdown 至剪贴板，确认成功后才移除当前块",glyph:"✂️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,n)=>{try{let t=L(e);if(Z(e,t)){i("当前文档处于只读状态，已拦截剪切操作",1800,"info","块助手");return}let r=await Qe(e,n,!0);if(!r){i("未能提取块内容，已保留原块",2e3,"info","块助手");return}if(!await ye(r)){i("剪切失败：剪贴板写入未成功，已保留原块",2200,"error","块助手");return}ct(),dt(!1),We(".lv-bam");let s=await O("/api/block/deleteBlock",{id:e});if(s?.code!==0){i(`剪切失败: ${s?.msg||"内核拒绝删除"}`,2e3,"error","块助手");return}i("已剪切当前块",1800,"info","块助手")}catch(t){i(`剪切失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"duplicate-block",group:"organization",label:"制作副本",subtitle:"剥离旧块 ID 属性并在下方插入干净 Markdown 副本",glyph:"📑",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async(e,n)=>{try{let t=L(e);if(Z(e,t)){i("当前文档处于只读状态，已拦截制作副本",1800,"info","块助手");return}let r=await Qe(e,n,!0);if(!r){i("未能提取块内容进行复制",2e3,"error","块助手");return}let a=await O("/api/block/insertBlock",{dataType:"markdown",data:r,previousID:e});if(a?.code!==0){i(`制作副本失败: ${a?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}i("已制作块副本",1800,"info","块助手")}catch(t){i(`制作副本失败: ${t?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-above",group:"native",label:"上方插入块",subtitle:"在当前块正上方插入一个空白段落块",glyph:"⤴️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let n=L(e);if(Z(e,n)){i("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let t=await O("/api/block/insertBlock",{dataType:"markdown",data:"",nextID:e});if(t?.code!==0){i(`上方插入失败: ${t?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}i("已在上方插入新块",1600,"info","块助手")}catch(n){i(`上方插入失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"insert-block-below",group:"native",label:"下方插入块",subtitle:"在当前块正下方插入一个空白段落块",glyph:"⤵️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let n=L(e);if(Z(e,n)){i("当前文档处于只读状态，已拦截插入块",1800,"info","块助手");return}let t=await O("/api/block/insertBlock",{dataType:"markdown",data:"",previousID:e});if(t?.code!==0){i(`下方插入失败: ${t?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}i("已在下方插入新块",1600,"info","块助手")}catch(n){i(`下方插入失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"toggle-block-fold",group:"native",label:"折叠 / 展开子分支",subtitle:"仅对标题、列表与超级块可用，排除引述/段落避免写脏 fold 属性",glyph:"📂",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,installed:!0,preferredBlockKinds:["heading","list","task","ordered-list","superblock"],excludedBlockKinds:["quote","paragraph","code","table","math"],getDynamicLabel:e=>e?.isFolded?"展开子分支":"折叠子分支",isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&["heading","list","task","ordered-list","superblock"].includes(e?.blockKind||"paragraph"),execute:async e=>{try{let n=L(e);if(Z(e,n)){i("当前文档处于只读状态，已拦截折叠修改",1800,"info","块助手");return}let t=n?.getAttribute("fold")==="1"||n?.getAttribute("data-fold")==="1";try{let r=await O("/api/attr/getBlockAttrs",{id:e});r?.data&&typeof r.data.fold=="string"&&(t=r.data.fold==="1")}catch{}if(t){let r=await O("/api/block/unfoldBlock",{id:e});if(r?.code!==0){i(`展开失败: ${r?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}i("已展开当前块",1600,"info","块助手")}else{let r=await O("/api/block/foldBlock",{id:e});if(r?.code!==0){i(`折叠失败: ${r?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}i("已折叠当前块",1600,"info","块助手")}}catch(n){i(`折叠切换失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"delete-block",group:"native",label:"删除块",subtitle:"安全隐藏悬浮胶囊并调用内核接口删除当前块（只读文档拦截）",glyph:"🗑️",sourceType:"native",sourcePlugin:"思源原生",singleOnly:!0,readOnlySafe:!1,destructive:!0,installed:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly,execute:async e=>{try{let n=L(e);if(Z(e,n)){i("当前文档处于只读状态，已拦截删除块",1800,"info","块助手");return}ct(),dt(!1),We(".lv-bam");let t=await O("/api/block/deleteBlock",{id:e});if(t?.code!==0){i(`删除块失败: ${t?.msg||"内核拒绝删除"}`,2e3,"error","块助手");return}i("已删除当前块",1600,"info","块助手")}catch(n){i(`删除块失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"edit-card-qa",group:"study",label:"闪卡制卡 / 属性问答",subtitle:"过 card-entry-gate 校验；属性问答专归闪卡 Alt+Q",glyph:"✏️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",featured:!0,badgeText:"闪卡 · Alt+Q",singleOnly:!0,preferredBlockKinds:["paragraph","quote"],execute:async e=>{let n=m,t=n.xiaolvCards||n.lvCards||n.siyuanCards;if(t&&typeof t.validateCardEntry=="function"){let a=await t.validateCardEntry({blockId:e,type:"edit-card-qa"});if(a&&a.ok===!1){i(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(t&&typeof t.openCardQuestionDialog=="function"){t.openCardQuestionDialog(e);return}de().openMenu(e,L(e)||l.body)}},{id:"make-cloze",group:"study",label:"挖空制卡",subtitle:"仅存在选区文本时显出，过 card-entry-gate",glyph:"🎯",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",singleOnly:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isDocument&&!!e?.hasSelection&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table",execute:async e=>{let n=m,t=n.xiaolvCards||n.lvCards||n.siyuanCards;if(t&&typeof t.validateCardEntry=="function"){let a=await t.validateCardEntry({blockId:e,type:"make-cloze"});if(a&&a.ok===!1){i(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(t&&typeof t.makeClozeCard=="function"){t.makeClozeCard(e);return}de().openMenu(e,L(e)||l.body)}},{id:"make-occlusion",group:"study",label:"制作遮挡卡",subtitle:"仅含图片块显出，过 card-entry-gate",glyph:"🖼️",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",singleOnly:!0,isAvailable:e=>!!e?.hasImage,execute:async e=>{let n=m,t=n.xiaolvCards||n.lvCards||n.siyuanCards;if(t&&typeof t.validateCardEntry=="function"){let a=await t.validateCardEntry({blockId:e,type:"make-occlusion"});if(a&&a.ok===!1){i(a.reason||"已由 card-entry-gate 拦截无效制卡",2200,"info","块助手");return}}if(t&&typeof t.openOcclusionFlow=="function"){t.openOcclusionFlow(e);return}de().openMenu(e,L(e)||l.body)}},{id:"add-to-deck",group:"study",label:"加入卡组",subtitle:"收录入指定卡组并开启间隔重复复习",glyph:"📚",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!!(e?.isCard||e?.hasCloze||e?.hasQaPattern),execute:async(e,n,t)=>{let r=m,a=r.xiaolvCards||r.lvCards||r.siyuanCards,s=t&&t.length>1?t:[e];if(a&&typeof a.validateCardEntry=="function"){let y=await a.validateCardEntry({blockId:e,type:"add-to-deck"});if(y&&y.ok===!1){i(y.reason||"已由 card-entry-gate 拦截废卡入组",2200,"info","块助手");return}}if(a&&typeof a.openDeckPicker=="function"){a.openDeckPicker(s);return}de().openMenu(e,L(e)||l.body)}},{id:"remove-from-deck",group:"study",label:"移出卡组",subtitle:"将当前闪卡从复习卡组中移除（保留正文块）",glyph:"📤",sourceType:"ecosystem",sourcePlugin:"小驴闪卡",sourcePluginId:"siyuan-lv-cards",requiresPlugin:"siyuan-lv-cards",supportsBatch:!0,isAvailable:e=>!e?.isDocument&&!e?.isReadOnly&&!!e?.isCard,execute:async(e,n,t)=>{let r=m,a=r.xiaolvCards||r.lvCards||r.siyuanCards,s=t&&t.length>1?t:[e];if(a&&typeof a.removeCardsFromDeck=="function"){await a.removeCardsFromDeck(s);try{x.lvBlockAssistant?.refreshCapsule?.(e)}catch{}i(s.length>1?`已将 ${s.length} 张卡片移出卡组`:"已将当前闪卡移出卡组",2e3,"info","块助手");return}de().openMenu(e,L(e)||l.body)}},{id:"to-exam-question",group:"study",label:"转为小驴试题",subtitle:"提取至小驴考试制卡与出题工坊",glyph:"📝",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",supportsBatch:!0,preferredBlockKinds:["table","paragraph","code"],execute:async(e,n,t)=>{let r=m,a=r.siyuanExam||r.xiaolvExam||r.lvExam,s=t&&t.length>1?t:[e];if(a&&typeof a.extractToQuiz=="function"){let y=0;for(let b of s){let f=L(b),B=Q(f);if(!B)continue;await a.extractToQuiz({text:B,sourceBlockId:b,type:"cloze"})!==!1&&y++}if(y>0){i(s.length>1?`已批量将 ${y} 个块提取至小驴考试制题`:"已提取至小驴考试制题工坊",2200,"info","块助手");return}}de().openMenu(e,L(e)||l.body)}},{id:"exam-ai-generate",group:"study",label:"AI 智能拟题",subtitle:"苏格拉底导学 AI 深度提炼知识点生成测试",glyph:"🧠",sourceType:"ecosystem",sourcePlugin:"小驴考试",sourcePluginId:"siyuan-exam",requiresPlugin:"siyuan-exam",singleOnly:!0,execute:async e=>{let n=m,t=n.siyuanExam||n.xiaolvExam||n.lvExam;if(t&&typeof t.extractToQuiz=="function"){let a=L(e),s=Q(a);if(s&&await t.extractToQuiz({text:s,sourceBlockId:e,type:"qa"})!==!1){i("已交给小驴考试 AI 智能拟题",2200,"info","块助手");return}}de().openMenu(e,L(e)||l.body)}},{id:"to-glean-library",group:"reading",label:"加入拾遗读库",subtitle:"作为精选文献素材存入小驴拾遗剪藏知识库",glyph:"📖",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,preferredBlockKinds:["quote","paragraph"],execute:async e=>{let n=m,t=n.siyuanGlean||n.xiaolvGlean||n.lvGlean,r=L(e),a=Q(r);if(t&&typeof t.ingestClip=="function"&&a)try{let u=(a.split(`
`)[0]||"").trim().slice(0,40)||"精选笔记剪藏",y=await t.ingestClip({blockId:e,title:u,summary:a.slice(0,160)});if(y&&y.ok!==!1){i("已成功加入小驴拾遗读库",2200,"info","块助手");return}}catch{}de().openMenu(e,r||l.body)}},{id:"ghostreader-explain",group:"reading",label:"AI 伴读解读",subtitle:"消费 Wave 1B lv-ai-hub.runBlockSkill 深度拆解当前段落",glyph:"✨",sourceType:"ecosystem",sourcePlugin:"小驴拾遗",sourcePluginId:"siyuan-glean",requiresPlugin:"siyuan-glean",singleOnly:!0,readOnlySafe:!0,execute:async(e,n)=>{let t=m,r=L(e),a=!r&&typeof l<"u"&&typeof l.querySelectorAll=="function"&&Array.from(l.querySelectorAll(`[data-node-id="${e}"]`)).find(C=>!qt(C)&&!Pe(C))||null,s=n?.cleanText&&n.cleanText.trim()||Q(r||a),u=!1,y=null,b=()=>{if(y){try{y.destroy()}catch{}y=null}},f=C=>{if(typeof l>"u"||!l.body)return null;b();try{Ae?.pop?.("lv-block-ai-result-card")}catch{}Ve("lv-block-ai-result-card");let E=typeof m<"u"&&(m.innerWidth||1200)<=640,M=l.createElement("div");M.id="lv-block-ai-result-card",M.className="lv-block-ai-result-card",M.setAttribute("role","dialog"),M.style.cssText=`position:fixed;${E?"left:12px;right:12px;width:auto;bottom:max(76px,calc(16px + env(safe-area-inset-bottom,0px)));":"right:24px;bottom:72px;width:min(92vw,420px);"}z-index:99998;max-height:70vh;display:flex;flex-direction:column;background:var(--b3-theme-surface,#fff);color:var(--b3-theme-on-surface,#0f172a);border:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.16));border-radius:14px;box-shadow:0 20px 50px rgba(15,23,42,0.28);overflow:hidden;font-family:var(--b3-font-family,sans-serif);`,M.innerHTML=`
	                          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-bottom:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));background:color-mix(in srgb,var(--b3-theme-primary,#2563eb) 8%,var(--b3-theme-surface));">
	                            <div style="display:flex;align-items:center;gap:6px;min-width:0;">
	                              <span style="font-size:14px;">✨</span>
	                              <strong style="font-size:13.5px;white-space:nowrap;">${N(C.title)}</strong>
	                              <span class="lv-bai-status" style="font-size:10.5px;padding:1px 7px;border-radius:999px;background:${C.isFallbackOrEmpty?"rgba(245,158,11,0.14)":"rgba(16,185,129,0.14)"};color:${C.isFallbackOrEmpty?"var(--lv-ba-warn-text,#b45309)":"var(--lv-ba-ok-text,#047857)"};font-weight:600;white-space:nowrap;">${N(C.statusText)}</span>
	                            </div>
	                            <button type="button" class="lv-bai-close-btn" aria-label="关闭" style="border:none;background:transparent;cursor:pointer;font-size:15px;color:var(--b3-theme-on-surface-light,#64748b);width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;">✕</button>
	                          </div>
	                          <div class="lv-bai-body" style="padding:12px 14px;overflow-y:auto;font-size:12.5px;line-height:1.65;white-space:pre-wrap;word-break:break-word;">${N(C.bodyText)}</div>
	                          <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:10px 14px;border-top:1px solid var(--b3-theme-surface-lighter,rgba(15,23,42,0.08));">
	                            ${C.onCancel?'<button type="button" class="lv-bai-cancel-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⏹ 取消生成</button>':""}
	                            ${C.isFallbackOrEmpty?'<button type="button" class="lv-bai-settings-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">⚙ 配置 AI 模型</button>':""}
	                            ${C.bodyText&&!C.onCancel?'<button type="button" class="lv-bai-copy-btn b3-button b3-button--outline" style="padding:4px 10px;font-size:11.5px;border-radius:7px;cursor:pointer;">📋 复制内容</button>':""}
	                            <button type="button" class="lv-bai-done-btn b3-button" style="padding:4px 12px;font-size:11.5px;border-radius:7px;cursor:pointer;background:var(--b3-theme-primary,#2563eb);color:#fff;border:none;">关闭</button>
	                          </div>
	                        `;let R=null,G=()=>{u=!0;try{R?.()}catch{}R=null;try{Ae?.pop?.("lv-block-ai-result-card")}catch{}b();try{C.onCancel?.()}catch{}try{M.remove()}catch{}};return typeof Ae?.push=="function"&&(R=Ae.push({id:"lv-block-ai-result-card",type:"dialog",layer:"modal",dismiss:()=>(G(),!0)})),M.querySelector(".lv-bai-close-btn")?.addEventListener("click",G),M.querySelector(".lv-bai-done-btn")?.addEventListener("click",G),M.querySelector(".lv-bai-cancel-btn")?.addEventListener("click",()=>{try{C.onCancel?.()}catch{}}),M.querySelector(".lv-bai-copy-btn")?.addEventListener("click",()=>{ye(C.bodyText).then(ee=>{ee&&i("已复制 AI 伴读内容",1600,"info","块助手")})}),M.querySelector(".lv-bai-settings-btn")?.addEventListener("click",()=>{G(),zt("ai")}),l.body.appendChild(M),{card:M,bodyEl:M.querySelector(".lv-bai-body"),statusEl:M.querySelector(".lv-bai-status")}};if(!s){f({title:"AI 伴读解读",statusText:"无正文内容",bodyText:"当前选中的块暂未提取到可解读的正文文本（如纯图片或空块），请在包含文字的段落或标题块中使用「AI 伴读解读」。",isFallbackOrEmpty:!0});return}let B=t.__LV_AI_HUB__||(typeof globalThis<"u"?globalThis.__LV_AI_HUB__:null)||Pt();if(!B||typeof B.runBlockSkill!="function"){f({title:"AI 伴读解读",statusText:"未配置中枢",bodyText:"尚未检测到可用的在线 AI 模型配置。请前往「小驴罗盘 → ⚙ 设置 → 🤖 AI 调度中枢」配置思源智能体、自填密钥或本地 Ollama。",isFallbackOrEmpty:!0});return}let I=typeof AbortController<"u"?new AbortController:null,K=!1,H="",T=()=>{K=!0,b();try{I?.abort(new DOMException("User cancelled","AbortError"))}catch{I?.abort()}u||f({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0})},S=f({title:"AI 伴读解读",statusText:"伴读分析中",bodyText:"",isFallbackOrEmpty:!1,onCancel:T});S?.bodyEl&&(y=St(S.bodyEl,{scenario:"socratic",compact:!0,title:"✨ 正在通过全生态 AI 调度中枢拆解当前段落",cancelLabel:!1,signal:I?I.signal:void 0,onCancel:T}));try{let C=await B.runBlockSkill({blockId:e,blockType:r?.getAttribute("data-type")||"NodeParagraph",skillId:"ghostreader-explain",focusBlockContent:s,sourcePlugin:"siyuan-glean",signal:I?I.signal:void 0,onChunk:R=>{!R||u||K||I?.signal?.aborted||(b(),H+=R,S?.statusEl&&(S.statusEl.textContent="流式生成中"),S?.bodyEl&&(S.bodyEl.textContent=H))}});if(b(),u||K||I?.signal?.aborted||C?.outcome?.cancelReason||C?.meta?.errorReason==="aborted"){!u&&!K&&f({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}let M=((Array.isArray(C?.blocks)?C.blocks.find(R=>R&&typeof R.text=="string"&&R.text.trim()):null)?.text||H||C?.headline||"").trim();if(C?.state==="done"&&M){let R=C?.meta?.model||C?.meta?.provider||"AI 已完成";f({title:"AI 伴读解读",statusText:String(R),bodyText:M,isFallbackOrEmpty:!1})}else{let R=`当前未配置可用在线 AI 模型（或处于离线状态），以下为未落盘的本地启发式参考提要：

`+(M||"暂未生成解读内容，请在「AI 调度中枢」完成模型配置后重试。");f({title:"AI 伴读解读",statusText:"未配置/离线",bodyText:R,isFallbackOrEmpty:!0})}}catch(C){if(b(),u)return;if(K||I?.signal?.aborted){f({title:"AI 伴读解读",statusText:"已取消",bodyText:"已取消本次 AI 伴读生成，未发起任何文档修改。",isFallbackOrEmpty:!0});return}f({title:"AI 伴读解读",statusText:"调用失败",bodyText:`AI 伴读未能完成（${C?.message||"请检查模型配置或网络连接"}）。可点击下方「⚙ 配置 AI 模型」检查渠道设置。`,isFallbackOrEmpty:!0})}}},{id:"capture-quote-common",group:"reading",label:"存为金句资产",subtitle:"调用 common.captureQuote 沉淀为常用模块台账",glyph:"💡",sourceType:"ecosystem",sourcePlugin:"小驴常用",sourcePluginId:"xiaolv-common",requiresPlugin:"xiaolv-common",preferredBlockKinds:["quote","paragraph"],execute:async e=>{let n=m,t=n.xiaolvCommon||n.lvCommon,r=L(e),a=Q(r);if(t&&typeof t.captureQuote=="function"&&a)try{await t.captureQuote({quote:a,sourceBlockId:e}),i("已通过 captureQuote 将金句存入小驴常用语资产库",2200,"info","块助手");return}catch{}de().openMenu(e,r||l.body)}},{id:"contacts-interaction",group:"reading",label:"记一笔人脉互动",subtitle:"搜索联系人并经用户显式确认后记入互动记录",glyph:"👤",sourceType:"ecosystem",sourcePlugin:"小驴人脉",sourcePluginId:"siyuan-contacts",requiresPlugin:"siyuan-contacts",execute:async e=>{let n=m,t=n.siyuanContacts||n.xiaolvContacts||n.lvContacts,r=L(e),a=Q(r);if(t&&typeof t.searchPeople=="function"&&a)try{let u=a.slice(0,24).replace(/[\r\n\t]/g," ").trim(),y=await t.searchPeople(u);if(y&&y.length>0&&typeof t.recordInteraction=="function"){let b=y[0];if(!await at("确认记入人脉互动",`是否为「${b.name}」记入一条关联互动记录？（严禁未经确认静默写入）`)){i("已取消写入人脉互动",1600,"info","块助手");return}let B=H=>String(H).padStart(2,"0"),I=new fe,K=`${I.getFullYear()}-${B(I.getMonth()+1)}-${B(I.getDate())}`;await t.recordInteraction([b.docId],{ref:`((${e}))`,note:a.slice(0,120),date:K}),i(`小驴人脉：已为「${b.name}」记入一笔互动记录`,2400,"info","块助手");return}}catch{}de().openMenu(e,r||l.body)}},{id:"bind-checkin-item",group:"time",label:"设为打卡项",subtitle:"双向绑定笔记锚点，纳入每日打卡习惯追踪",glyph:"⏱️",sourceType:"ecosystem",sourcePlugin:"小驴打卡",sourcePluginId:"siyuan-checkin",requiresPlugin:"siyuan-checkin",supportsBatch:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let n=m,t=n.siyuanCheckin||n.xiaolvCheckin||n.lvCheckin,r=L(e),a=Q(r);if(t&&typeof t.createItemFromBlock=="function"&&a)try{let u=(a.split(`
`)[0]||"").trim().slice(0,40)||"笔记打卡",y=!!(r?.closest('[data-type="NodeListItem"][data-subtype="t"]')||r?.classList.contains("protyle-action--task"));await t.createItemFromBlock({blockId:e,name:u,icon:"⏱️",priority:y?"pinned":"normal"}),i(`已成功绑定打卡项「${u}」`,2200,"info","块助手");return}catch{}de().openMenu(e,r||l.body)}},{id:"add-memo",group:"time",label:"记为日常备忘",subtitle:"沉淀为小驴管家日程（单写，首行 <= 60 字）",glyph:"⏰",sourceType:"ecosystem",sourcePlugin:"小驴管家",sourcePluginId:"siyuan-home",requiresPlugin:"siyuan-home",singleOnly:!0,preferredBlockKinds:["task","paragraph"],execute:async e=>{let n=m,t=n.siyuanHome||n.xiaolvHome||n.lvHome,r=L(e),a=Q(r);if(t&&typeof t.addMemo=="function"&&a)try{let u=(a.split(`
`)[0]||"").trim().slice(0,60),y=B=>String(B).padStart(2,"0"),b=new fe,f=`${b.getFullYear()}-${y(b.getMonth()+1)}-${y(b.getDate())}`;await t.addMemo(u,f),i("已记入小驴管家今日备忘",2200,"info","块助手");return}catch{}de().openMenu(e,r||l.body)}},{id:"copy-code-for-snippet",group:"native",label:"复制代码供雷切",subtitle:"仅对代码块显隐，本地复制代码片段（不触碰 /api/snippet/*）",glyph:"⚡",sourceType:"ecosystem",sourcePlugin:"小驴雷切",sourcePluginId:"siyuan-speed-switch",requiresPlugin:"siyuan-speed-switch",preferredBlockKinds:["code"],isAvailable:e=>e?.blockKind==="code",execute:async e=>{let n=L(e),t=Q(n);if(!t){i("当前代码块内容为空",1800,"info","块助手");return}await ye(t)&&i("已本地复制代码块正文，可在雷切中按需粘贴",2400,"info","块助手")}},{id:"community-mindmap",group:"community",label:"切换思维导图模式",subtitle:"为当前列表/大纲块注入导图属性，以脑图模式展开",glyph:"🧠",sourceType:"community",sourcePlugin:"思维导图",sourcePluginId:"sy-mindmap",requiresPlugin:"mindmap",singleOnly:!0,preferredBlockKinds:["list","heading"],isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="list"||e?.blockKind==="heading"),execute:async e=>{try{if(Z(e)){i("当前文档处于只读状态，已拦截导图切换",1800,"info","块助手");return}let r=(await O("/api/attr/getBlockAttrs",{id:e}))?.data?.["custom-sy-list-mindmap"]==="true"?"false":"true";await O("/api/attr/setBlockAttrs",{id:e,attrs:{"custom-sy-list-mindmap":r}}),i(r==="true"?"已开启当前块思维导图视图":"已恢复常规大纲排版",1800,"info","块助手")}catch(n){i(`导图切换失败: ${n?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-pangu-spacing",group:"organization",label:"中英文加空格（盘古排版）",subtitle:"规范段落排版，中西文混排自动补齐空格",glyph:"␣",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,n,t)=>{if(Z(e)){i("当前文档处于只读状态，已拦截排版改写",1800,"info","块助手");return}let r=t&&t.length>1?t:[e],a=0;try{for(let s of r){let u=L(s),y=u?.getAttribute("data-type");if(y==="NodeCodeBlock"||y==="NodeMathBlock"||y==="NodeHTMLBlock"||y==="NodeTable")continue;let b=await Me(s,u);if(!b)continue;let f=Fe(b,B=>B.replace(/([\u4e00-\u9fa5])([a-zA-Z0-9])/g,"$1 $2").replace(/([a-zA-Z0-9])([\u4e00-\u9fa5])/g,"$1 $2"));f!==b&&(await O("/api/block/updateBlock",{id:s,dataType:"markdown",data:f}),a++)}r.length>1?i(`批量排版完成：已优化 ${a}/${r.length} 个块的中英文空格`,2200,"info","块助手"):a>0?i("排版优化：已补充中英文空格",1800,"info","块助手"):i("当前文本排版已非常规范，无需加空格",1500,"info","块助手")}catch(s){i(`排版失败: ${s?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-convert-punctuation",group:"organization",label:"标点符号全半角纠错",subtitle:"将中文语境中的半角逗号句号自动修正为全角",glyph:"，",sourceType:"community",sourcePlugin:"增强编辑",sourcePluginId:"siyuan-plugin-enhanced-editing",requiresPlugin:"enhanced-editing",supportsBatch:!0,excludedBlockKinds:["code","math","table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind!=="code"&&e?.blockKind!=="math"&&e?.blockKind!=="table"&&!e?.hasImage,execute:async(e,n,t)=>{if(Z(e)){i("当前文档处于只读状态，已拦截标点改写",1800,"info","块助手");return}let r=t&&t.length>1?t:[e],a=0;try{for(let s of r){let u=L(s),y=u?.getAttribute("data-type");if(y==="NodeCodeBlock"||y==="NodeMathBlock"||y==="NodeHTMLBlock"||y==="NodeTable")continue;let b=await Me(s,u);if(!b)continue;let f=Fe(b,B=>B.replace(/([\u4e00-\u9fa5]),/g,"$1，").replace(/([\u4e00-\u9fa5])\./g,"$1。").replace(/([\u4e00-\u9fa5]);/g,"$1；").replace(/([\u4e00-\u9fa5]):/g,"$1："));f!==b&&(await O("/api/block/updateBlock",{id:s,dataType:"markdown",data:f}),a++)}r.length>1?i(`批量纠错完成：已规范化 ${a}/${r.length} 个块的标点符号`,2200,"info","块助手"):a>0?i("已完成标点符号全角规范化",1800,"info","块助手"):i("当前段落标点符号已符合中文规范",1500,"info","块助手")}catch(s){i(`标点纠错失败: ${s?.message||"未知"}`,2e3,"error","块助手")}}},{id:"plugin-database-attr",group:"organization",label:"编辑结构化属性",subtitle:"查看并快速调整当前块的原生自定义属性与标签",glyph:"🏷️",sourceType:"community",sourcePlugin:"属性增强",sourcePluginId:"siyuan-database",requiresPlugin:"database",isAvailable:e=>!e?.isReadOnly&&(e?.blockKind==="av"||!!(e?.isAv||e?.hasAv)),execute:async e=>{try{let n=L(e),t=await O("/api/attr/getBlockAttrs",{id:e}),r=Object.keys(t?.data||{}),a=n?.querySelector?.(".protyle-attr");a&&a.click(),i(`当前块包含 ${r.length} 项属性（已聚焦属性栏）`,2200,"info","块助手")}catch{i("查询属性失败",2e3,"error","块助手")}}},{id:"plugin-wordcount",group:"organization",label:"统计当前块与子块字数",subtitle:"计算当前块及所属下级的所有中英文字数与字符数",glyph:"🔢",sourceType:"community",sourcePlugin:"字数统计",sourcePluginId:"siyuan-wordcount",requiresPlugin:"wordcount",supportsBatch:!0,execute:(e,n,t)=>{let r=t&&t.length>1?t:[e],a=0,s=0;for(let u of r){let y=L(u),b=Q(y);a+=b.replace(/\s+/g,"").length,s+=(b.match(/[\u4e00-\u9fa5]|[a-zA-Z0-9]+/g)||[]).length}r.length>1?i(`多选字数统计（${r.length} 块）：共 ${a} 字符 · 约 ${s} 词`,2800,"info","块助手"):i(`字数统计：共 ${a} 字符 · 约 ${s} 词`,2400,"info","块助手")}},{id:"plugin-table-format",group:"organization",label:"格式化表格排版",subtitle:"自动规范 Markdown 表格各列对齐与管道符间距",glyph:"▦",sourceType:"community",sourcePlugin:"表格排版",sourcePluginId:"siyuan-plugin-markdown-table",requiresPlugin:"table",preferredBlockKinds:["table"],isAvailable:e=>!e?.isReadOnly&&e?.blockKind==="table",execute:async e=>{try{let n=L(e);if(Z(e,n)){i("当前文档处于只读状态，已拦截表格修改",1800,"info","块助手");return}let t=n?.querySelector("table");if(!t){i("当前块不是表格",1800,"info","块助手");return}let r=Array.from(t.rows);if(r.length===0)return;let a=[];r.forEach(y=>{Array.from(y.cells).forEach((b,f)=>{a[f]=Math.max(a[f]||0,(b.textContent||"").trim().length)})});let s=[];r.forEach(y=>{Array.from(y.cells).forEach((b,f)=>{let B=Math.max(64,(a[f]||4)*14);s.length<=f&&s.push(B)})});let u=await O("/api/attr/setBlockAttrs",{id:e,attrs:{"custom-table-col-widths":s.join(",")}});if(u?.code!==0){i(`表格优化失败: ${u?.msg||"内核拒绝写入"}`,2e3,"error","块助手");return}i("已规范化表格列宽并持久化排版",1800,"info","块助手")}catch{i("表格优化处理失败",2e3,"error","块助手")}}},{id:"plugin-toc-locate",group:"native",label:"在大纲树中高亮定位",subtitle:"在大纲面板中迅速平滑滚动并高亮当前标题项",glyph:"📑",sourceType:"community",sourcePlugin:"浮动大纲",sourcePluginId:"siyuan-plugin-toc",requiresPlugin:"toc",preferredBlockKinds:["heading"],isAvailable:e=>e?.blockKind==="heading",execute:async e=>{let n=typeof e=="string"?e.trim():String(e??"").trim(),t=s=>typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(s):String(s).replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n\f\0]/g,""),a=(s=>{if(!s||typeof l>"u"||typeof l.querySelectorAll!="function")return null;let u=t(s),y=[`.sy__outline [data-node-id="${u}"]`,`.sy__outline [data-id="${u}"]`,`.protyle-outline [data-node-id="${u}"]`,`.protyle-outline [data-id="${u}"]`,`.b3-list--outline [data-node-id="${u}"]`,`.b3-list--outline [data-id="${u}"]`,`[data-node-id="${u}"].protyle-outline__item`].join(", "),b=[];try{b=Array.from(l.querySelectorAll(y))}catch{return null}return b.find(f=>{if(!f)return!1;let B=f.getAttribute?.("data-node-id"),I=f.getAttribute?.("data-id");if(B!==s&&I!==s||f.closest?.('.protyle-wysiwyg, .protyle-attr, [contenteditable="true"], [contenteditable=""]')||Pe(f))return!1;let K=f.closest?.(".sy__outline, .protyle-outline, .b3-list--outline")||null,H=!!f.classList?.contains?.("protyle-outline__item");if(!K&&!H||K&&K.closest?.("[data-node-id]"))return!1;let T=f.parentElement?.closest?.("[data-node-id]")||null;if(T){if(!K)return!1;let S=H||!!f.classList?.contains?.("b3-list-item"),C=!!(T.classList?.contains?.("protyle-outline__item")||T.classList?.contains?.("b3-list-item"));if(!S||!C||!Te(K,T))return!1}return!0})||null})(n);a?(typeof a.scrollIntoView=="function"&&a.scrollIntoView({behavior:"smooth",block:"center"}),a.classList.add("b3-list-item--focus"),Be(()=>a.classList.remove("b3-list-item--focus"),1500),i("已在大纲树中高亮定位",1600,"info","块助手")):i(`已锁定大纲节点 ((${e}))`,1800,"info","块助手")}},{id:"plugin-mermaid-zoom",group:"organization",label:"查看与导出图表",subtitle:"以高清矢量模式浏览并导出当前 Mermaid / 图表代码块",glyph:"📊",sourceType:"community",sourcePlugin:"图表增强",sourcePluginId:"siyuan-mermaid",requiresPlugin:"mermaid",isAvailable:e=>{if(e?.blockKind==="math")return!1;if(e?.hasMermaid)return!0;let n=e?.blockId||e?.id;if(n&&typeof l<"u"){let t=L(String(n));if(t){let r=t.getAttribute("data-type");if(r==="NodeMathBlock")return!1;let a=(t.getAttribute("data-subtype")||"").toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)$/i.test(a))return!0;if(r==="NodeCodeBlock"){let s=(t.querySelector(".protyle-action__language")?.textContent||t.textContent||"").trim().toLowerCase();if(/^(mermaid|echarts|graphviz|plantuml)\b/.test(s))return!0}if(t.querySelector('[data-subtype="mermaid"], [data-subtype="echarts"], [data-subtype="graphviz"], [data-subtype="plantuml"], .language-mermaid, .language-echarts, .language-graphviz, .language-plantuml'))return!0}}return!!(e?.hasSvg&&e?.blockKind==="code")},execute:async e=>{let t=L(e)?.querySelector("svg");if(t){let r=new XMLSerializer().serializeToString(t),a=new Blob([r],{type:"image/svg+xml;charset=utf-8"}),s=URL.createObjectURL(a);m.open(s,"_blank"),Be(()=>URL.revokeObjectURL(s),1e4),i("已在新窗口放大查看 Mermaid 矢量图",2e3,"info","块助手")}else i("当前块未渲染出图表",1800,"info","块助手")}}].forEach(e=>{x.customRegisteredActionIds?.has?.(e.id)||ce.set(e.id,e)})};gt();let Je=o=>{if(o.actionType==="script")throw new Error("Wave 1C 已清退自定义 JS 脚本动作，仅支持声明式前后缀与属性写");let e={id:o.id,group:o.group||"community",label:o.label,subtitle:o.subtitle||"用户自定义块动作",glyph:o.glyph||"⚡",sourceType:"custom",sourcePlugin:"自定义动作",installed:!0,isAvailable:n=>!n?.isReadOnly,execute:async n=>{try{if(Z(n)){i("当前文档处于只读状态，已拦截自定义写入",1800,"info","块助手");return}if(o.actionType==="prefix-suffix"){let t=L(n),r=await Me(n,t),a=r.match(/^(\#{1,6}\s+|\>\s+|[-*+]\s*\[[ xX]\]\s+|[-*+]\s+)/),s=a?a[1]:"",u=s?r.slice(s.length):r,y=`${s}${o.prefix||""}${u}${o.suffix||""}`;await O("/api/block/updateBlock",{id:n,dataType:"markdown",data:y}),i("已执行自定义前后缀排版",1800,"info","块助手")}else if(o.actionType==="attr"&&o.attrKey){let t=o.attrKey.trim(),r=/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(t)?t:`custom-${t.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`;await O("/api/attr/setBlockAttrs",{id:n,attrs:{[r]:o.attrValue||"1"}}),i(`已写入自定义块属性 ${r}`,1800,"info","块助手")}}catch(t){i(`执行自定义动作失败: ${t?.message||"未知"}`,2200,"error","块助手")}}};return ce.set(e.id,e),e};Se().forEach(e=>Je(e));let bt=5e3,qe=0,Xe="",mt="",yt=0,jt=new Set(["plugin-pangu-spacing","plugin-convert-punctuation","plugin-wordcount","plugin-table-format","plugin-toc-locate","plugin-mermaid-zoom","plugin-database-attr"]),Ut=()=>{let o=typeof m<"u"?m:null,e=o?.siyuan?.ws?.app?.plugins,n=new Set;if(Array.isArray(e))for(let s of e){if(s?.isUnloaded||s?.unloaded||s?.disposing)continue;let u=String(s?.name||s?.id||"").trim();u&&n.add(u)}for(let s of _t){let u=String(s||"").trim();u&&n.add(u)}if(o){try{let s=$t();for(let u of s.keys()){let y=String(u||"").trim().toLowerCase();y&&y!=="siyuan-exoskeleton"&&y!=="exoskeleton"&&y!=="siyuan-quickgate"&&y!=="quickgate"&&n.add(String(u).trim())}}catch{}(o.xiaolvCards||o.lvCards||o.siyuanCards)&&n.add("siyuan-lv-cards"),(o.siyuanExam||o.xiaolvExam||o.lvExam)&&n.add("siyuan-exam"),(o.siyuanGlean||o.xiaolvGlean||o.lvGlean)&&n.add("siyuan-glean"),(o.xiaolvCommon||o.lvCommon)&&n.add("xiaolv-common"),(o.siyuanContacts||o.xiaolvContacts||o.lvContacts)&&n.add("siyuan-contacts"),(o.siyuanCheckin||o.xiaolvCheckin||o.lvCheckin)&&n.add("siyuan-checkin"),(o.siyuanHome||o.xiaolvHome||o.lvHome)&&n.add("siyuan-home"),(o.siyuanSpeedSwitch||o.xiaolvSpeedSwitch||o.lvSpeedSwitch)&&n.add("siyuan-speed-switch")}let t=Array.isArray(e)||n.size>0,r=Array.isArray(e)?e.map(s=>String(s?.name||s?.id||"")).join("|"):"",a=Array.from(n).sort().join(",");return{w:o,plugins:e,installedPluginIds:n,hasKnownPluginEnv:t,appFingerprint:r,ownersFingerprint:a}},ze=(o=!1)=>{try{let{plugins:e,installedPluginIds:n,hasKnownPluginEnv:t,appFingerprint:r,ownersFingerprint:a}=Ut(),s=fe.now();if(!o&&qe>0&&s-qe<bt&&r===Xe&&a===mt)return Array.from(ce.values());for(let u of ce.values())if(u.sourceType==="native"||u.sourceType==="custom"||jt.has(u.id))u.installed=!0;else if(u.sourceType==="ecosystem"){let y=u.requiresPlugin||u.sourcePluginId;u.installed=t&&y?n.has(y):!0}else if(u.sourceType==="community"){let y=u.requiresPlugin||u.sourcePluginId||"";if(y&&Array.isArray(e)){let b=new RegExp(y.replace(/siyuan-plugin-|sy-/g,""),"i");u.installed=Array.from(n).some(f=>b.test(f))}else u.installed=!0}if(Array.isArray(e))for(let u of e){let y=String(u.name||u.id||""),b=String(u.displayName||u.name||y);if(!/^(siyuan-(lv-cards|exam|glean|checkin|home|contacts|speed-switch)|xiaolv-common)$/.test(y)&&Array.isArray(u.commands))for(let f of u.commands){if(!f||!f.langKey)continue;let B=String(f.langKey).toLowerCase(),I=String(f.langText||"").toLowerCase();if(/setting|config|reload|about|version|theme|window|dock|toggle|help|update|market|sidebar|workspace|tab|layout|fullscreen|export-all|sync|backup/i.test(B)||/设置|配置|关于|主题|重载|窗口|侧栏|全屏|帮助|更新|集市|备份|同步/i.test(I)||!(/块|段落|选择|选区|文字|列表|表格|代码|公式|引用|行|block|select|format|trans|pangu|table|code|math|attr|cloze|card|quiz|qa/i.test(`${B} ${I}`)||/doAction|do-action/i.test(B)))continue;let H=`plugin-cmd:${y}:${f.langKey}`,T=async S=>{try{typeof f.callback=="function"?f.callback(S):i(`已触发插件【${b}】命令: ${f.langText||f.langKey}`,2e3,"info","块助手")}catch(C){i(`执行插件命令失败: ${C?.message||"未知"}`,2e3,"error","块助手")}};if(ce.has(H)){let S=ce.get(H);S&&(S.installed=!0,S.label=f.langText||f.langKey,S.execute=T)}else{let S={id:H,group:"community",label:f.langText||f.langKey,subtitle:`[${b}] 快捷命令`,glyph:"🔌",sourcePlugin:b,sourcePluginId:y,sourceType:"plugin-discovery",installed:!0,enabledByDefault:!1,isPinnedByDefault:!1,execute:T};ce.set(H,S)}}}qe=s,Xe=r,mt=a,yt++}catch{}return Array.from(ce.values())};ze();let Vt=o=>{if(typeof l>"u")return;De(),Ve("lv-block-action-store-mask"),ze(!0);let e=Re(),n=new Set(e.enabledActionIds),t=[...e.pinnedActionIds],r=Ke(e.doubleClickActionId),a="ready",s="all",u="",y="",b=Array.from(ce.values()),f=typeof m<"u"&&m.innerWidth<=640,B=[{id:"ready",label:"全部已就绪",glyph:"🌟",desc:"所有可立即调用的块级能力"},{id:"pinned",label:"优先常驻",glyph:"⭐",desc:"装配进块菜单顶栏的 1~5 项极速直达动作"},{id:"layout",label:"结构与排版",glyph:"🏛️",desc:"聚焦专注、折叠展开、类型转换、同级排序、克隆与排版",matchGroups:["native","organization"]},{id:"reference",label:"引用与复用",glyph:"🔗",desc:"块引用、嵌入块、纯文本与块 ID 快速复用",matchGroups:["clipboard"]},{id:"study",label:"记忆与备考",glyph:"🧠",desc:"小驴闪卡与考试专属能力：问答卡、填空制卡与题库",matchGroups:["study","flashcard"]},{id:"reading",label:"读库与剪藏",glyph:"📖",desc:"小驴拾遗专属能力：加入读库、伴读解读与文献引用",matchGroups:["reading","knowledge"]},{id:"lifestyle",label:"打卡与日常",glyph:"⏱️",desc:"小驴打卡与管家专属能力：习惯绑定、便签待办与日记",matchGroups:["time"]},{id:"community",label:"扩展与工具",glyph:"🔌",desc:"思维导图、Mermaid、看板与用户自定义动作",matchGroups:["community","plugin","custom"]},{id:"uninstalled",label:"集市推荐",glyph:"🛒",desc:"思源官方集市第三方优质插件推荐扩展"}],I=(p,g)=>{if(g==="ready")return p.installed!==!1;if(g==="uninstalled")return p.installed===!1;if(g==="pinned")return t.includes(p.id);let c=B.find(v=>v.id===g);return!c?.matchGroups||p.sourceType==="custom"&&g==="community"?!0:c.matchGroups.includes(p.group||"")},K=p=>{if(p.sourceType==="custom")return{color:"#ec4899",bg:"rgba(236, 72, 153, 0.12)",border:"rgba(236, 72, 153, 0.3)"};switch(p.group){case"native":case"organization":return{color:"#3b82f6",bg:"rgba(59, 130, 246, 0.12)",border:"rgba(59, 130, 246, 0.25)"};case"clipboard":return{color:"#06b6d4",bg:"rgba(6, 182, 212, 0.12)",border:"rgba(6, 182, 212, 0.25)"};case"study":case"flashcard":return{color:"#8b5cf6",bg:"rgba(139, 92, 246, 0.12)",border:"rgba(139, 92, 246, 0.25)"};case"reading":case"knowledge":return{color:"#10b981",bg:"rgba(16, 185, 129, 0.12)",border:"rgba(16, 185, 129, 0.25)"};case"time":return{color:"#f97316",bg:"rgba(249, 115, 22, 0.12)",border:"rgba(249, 115, 22, 0.25)"};default:return{color:"#6366f1",bg:"rgba(99, 102, 241, 0.12)",border:"rgba(99, 102, 241, 0.25)"}}},H=l.createElement("div");H.id="lv-block-action-store-mask",H.style.cssText=`
            position: fixed;
            inset: 0;
            z-index: 99999;
            background: rgba(24, 24, 27, 0.34);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: ${f?"6px":"16px"};
            box-sizing: border-box;
            animation: lvNoticeFadeIn 0.16s ease-out both;
        `;let T=l.createElement("div");T.className="lv-action-store-modal",T.style.cssText=`
            position: relative;
            background: var(--b3-theme-surface, #ffffff);
            border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.24));
            border-radius: ${f?"14px":"18px"};
            box-shadow: 0 32px 80px -16px rgba(15, 23, 42, 0.42), 0 0 0 1px rgba(255, 255, 255, 0.1) inset;
            width: min(${f?"98vw":"94vw"}, 980px);
            max-height: min(${f?"94vh":"90vh"}, 880px);
            display: flex;
            flex-direction: column;
            overflow-y: ${f?"auto":"hidden"};
            overflow-x: hidden;
            color: var(--b3-theme-on-surface, #1e293b);
            font-family: var(--b3-font-family, sans-serif);
        `;let S=l.createElement("div");S.className="lv-store-header",S.style.cssText=`
            padding: 16px 24px 14px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
            background: linear-gradient(135deg, color-mix(in srgb, var(--b3-theme-primary, #6366f1) 9%, var(--b3-theme-surface)) 0%, var(--b3-theme-surface) 100%);
        `;let C=_e();S.innerHTML=`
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
                    <input type="checkbox" class="lv-store-master-checkbox" ${C?"checked":""} />
                    <span>启用块助手</span>
                    <span class="lv-store-master-state" style="font-size:11px;opacity:0.75;">(${C?"已启用":"已停用"})</span>
                </label>
                <button class="lv-store-close-btn" style="border: none; background: transparent; cursor: pointer; font-size: 18px; line-height: 1; color: var(--b3-theme-on-surface-light, #94a3b8); width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: all 0.15s ease;" title="关闭 (Esc)">✕</button>
            </div>
        `;let E=S.querySelector(".lv-store-master-checkbox"),M=S.querySelector(".lv-store-master-state"),R=p=>{E&&(E.checked=p),M&&(M.textContent=p?"(已启用)":"(已停用)")};E?.addEventListener("change",()=>{let p=!!E.checked;Ht(p,{keepStoreDialog:!0}),R(p),i(p?"已启用全生态块助手":"已停用全生态块助手（Alt+B 与右缘胶囊已关闭）",2e3,"info","块助手")});let G=p=>{if(!H.isConnected){typeof m<"u"&&m.removeEventListener("lv-block-assistant-toggle",G);return}let g=p?.detail?.enabled;R(typeof g=="boolean"?g:_e())};typeof m<"u"&&m.addEventListener("lv-block-assistant-toggle",G);let ee=l.createElement("div");ee.className="lv-store-dblclick-bar",ee.style.cssText=`
            padding: 9px 24px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 4%, var(--b3-theme-surface));
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
        `,ee.innerHTML=`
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
        `;let se=ee.querySelector(".lv-store-altb-only-checkbox");se?.addEventListener("change",()=>{let p=!!se.checked;x.setLvEcosystemToggles?.({blockAssistantAltBOnly:p}),i(p?"已开启：仅快捷键 Alt+B 唤醒（隐藏悬浮入口）":"已恢复静止点选悬浮入口",1800,"info","块助手")});let ne=ee.querySelector(".lv-store-dblclick-select"),xe=()=>{if(!ne)return;let p=b.filter(c=>c.installed!==!1&&n.has(c.id)&&!c.destructive&&c.id!=="delete-block");if(r!==we&&!p.some(c=>c.id===r)){let c=p.find(v=>v.id===ot)||p[0];r=c?c.id:we}let g=[`<option value="${we}" ${r===we?"selected":""}>🚫 关闭双击（仅单击展开菜单）</option>`,...p.map(c=>`<option value="${N(c.id)}" ${c.id===r?"selected":""}>${N(c.glyph||"⚡")} ${N(c.label)}</option>`)];ne.innerHTML=g.join(""),ne.value=r};ne?.addEventListener("change",()=>{r=Ke(ne.value);let p=Re();lt({...p,doubleClickActionId:r}),i(r===we?"已关闭块助手双击触发":"已更新块助手双击触发动作",1800,"info","块助手")});let re=l.createElement("div");re.className="lv-store-pinned-dock",re.style.cssText=`
            padding: 12px 24px 14px;
            background: color-mix(in srgb, #f59e0b 5%, var(--b3-theme-surface));
            border-bottom: 1px solid color-mix(in srgb, #f59e0b 22%, transparent);
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;let me=()=>{re.innerHTML=`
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
                <div class="lv-store-dock-slots" style="display: grid; grid-template-columns: repeat(${f?2:5}, minmax(0, 1fr)); gap: 8px;"></div>
            `;let p=re.querySelector(".lv-store-dock-slots");if(p){for(let g=0;g<5;g++){let c=t[g],v=c?ce.get(c):null,w=l.createElement("div");w.className="lv-dock-bento-slot",v?(w.style.cssText=`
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
                    `,w.innerHTML=`
                        <div style="display: flex; align-items: center; justify-content: space-between; gap: 4px;">
                            <span style="font-size: 10px; font-weight: 700; color: #b45309; background: rgba(245, 158, 11, 0.22); border-radius: 4px; padding: 1px 5px; flex-shrink: 0;">#${g+1}</span>
                            <div style="display: flex; align-items: center; gap: 2px;">
                                <button type="button" class="lv-dock-move-left" data-id="${v.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;opacity:${g===0?"0.25":"0.85"};border-radius:3px;" ${g===0?"disabled":""} title="前移一位">←</button>
                                <button type="button" class="lv-dock-move-right" data-id="${v.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;opacity:${g===t.length-1?"0.25":"0.85"};border-radius:3px;" ${g===t.length-1?"disabled":""} title="后移一位">→</button>
                                <button type="button" class="lv-dock-remove" data-id="${v.id}" style="border:none;background:transparent;cursor:pointer;padding:1px 3px;font-size:11px;color:#ef4444;opacity:0.85;border-radius:3px;" title="从常驻槽移除">✕</button>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 6px; margin-top: 5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                            <span style="font-size: 14px; flex-shrink: 0;">${N(v.glyph||"⚡")}</span>
                            <span style="font-weight: 600; font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${N(v.label)}">${N(v.label)}</span>
                        </div>
                    `):(w.style.cssText=`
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
                    `,w.innerHTML=`
                        <span style="font-size: 10px; opacity: 0.65; font-weight: 600;">#${g+1} 空闲槽位</span>
                        <span style="font-size: 10.5px; opacity: 0.85; margin-top: 2px;">+ 点击卡片 ⭐ 填入</span>
                    `),p.appendChild(w)}re.querySelectorAll(".lv-dock-move-left").forEach(g=>{g.addEventListener("click",()=>{let c=g.getAttribute("data-id");if(!c)return;let v=t.indexOf(c);if(v>0&&t[v]!==void 0&&t[v-1]!==void 0){let w=t[v];t[v]=t[v-1],t[v-1]=w,me(),W(),P()}})}),re.querySelectorAll(".lv-dock-move-right").forEach(g=>{g.addEventListener("click",()=>{let c=g.getAttribute("data-id");if(!c)return;let v=t.indexOf(c);if(v<t.length-1&&v!==-1&&t[v]!==void 0&&t[v+1]!==void 0){let w=t[v];t[v]=t[v+1],t[v+1]=w,me(),W(),P()}})}),re.querySelectorAll(".lv-dock-remove").forEach(g=>{g.addEventListener("click",()=>{let c=g.getAttribute("data-id");if(!c)return;let v=t.indexOf(c);v!==-1&&(t.splice(v,1),me(),W(),P())})}),re.querySelector(".lv-dock-clear-all")?.addEventListener("click",async()=>{t=[],me(),W(),P()})}},k=l.createElement("div");k.className="lv-store-filter-bar",k.style.cssText=`
            padding: 12px 24px 10px;
            border-bottom: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            flex-direction: column;
            gap: 10px;
            background: var(--b3-theme-surface);
        `;let z=l.createElement("div");z.className="lv-store-search-row",z.style.cssText="display: flex; align-items: center; flex-wrap: wrap; gap: 10px;",z.innerHTML=`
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
        `;let h=l.createElement("div");h.style.cssText=`
            display: flex;
            align-items: center;
            gap: 6px;
            flex-wrap: wrap;
            font-size: 11.5px;
        `,h.innerHTML=`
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
        `;let $=l.createElement("div");$.className="lv-store-custom-drawer",$.style.cssText=`
            display: none;
            padding: 12px 16px;
            background: color-mix(in srgb, var(--b3-theme-surface) 92%, var(--b3-theme-primary) 8%);
            border: 1px solid color-mix(in srgb, var(--b3-theme-primary, #6366f1) 28%, transparent);
            border-radius: 10px;
            flex-direction: column;
            gap: 9px;
            font-size: 12px;
        `,$.innerHTML=`
            <div style="font-weight: 600; display: flex; align-items: center; justify-content: space-between;">
                <span>🛠️ 新建自定义块级动作</span>
                <button type="button" class="lv-custom-close-btn" style="border:none;background:transparent;cursor:pointer;font-size:14px;opacity:0.6;">✕</button>
            </div>
            <div class="lv-store-custom-row-main" style="display: grid; grid-template-columns: ${f?"1fr":"1fr 60px 140px"}; gap: 8px;">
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
            <div class="lv-store-custom-row-type" style="display: grid; grid-template-columns: ${f?"1fr":"120px 1fr"}; gap: 8px;">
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
        `;let V=l.createElement("div");V.style.cssText=`
            position: relative;
            width: 100%;
            overflow: hidden;
            mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
            -webkit-mask-image: linear-gradient(to right, black calc(100% - 24px), transparent 100%);
        `;let ae=l.createElement("div");ae.className="lv-store-tabs",ae.style.cssText=`
            display: flex;
            align-items: center;
            gap: 6px;
            overflow-x: auto;
            padding: 2px 2px 4px;
            scrollbar-width: none;
        `,V.appendChild(ae);let J=l.createElement("div");J.className="lv-store-content",J.style.cssText=`
            flex: ${f?"1 0 auto":"1"};
            min-height: ${f?"240px":"0"};
            overflow-y: ${f?"visible":"auto"};
            padding: 16px 24px;
            display: grid;
            grid-template-columns: ${f?"1fr":"repeat(auto-fill, minmax(270px, 1fr))"};
            gap: 12px;
            align-content: start;
        `;let F=l.createElement("div");F.className="lv-store-footer",F.style.cssText=`
            padding: 12px 24px;
            border-top: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
            background: color-mix(in srgb, var(--b3-theme-surface) 95%, var(--b3-theme-primary) 5%);
        `,F.innerHTML=`
            <div style="display: flex; align-items: center; gap: 8px;">
                <button class="lv-store-scan-btn" style="padding: 6px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); cursor: pointer; font-size: 12px; color: var(--b3-theme-on-surface); transition: all 0.15s ease;">🔍 重新扫描插件</button>
                <button class="lv-store-reset-btn" style="padding: 6px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25)); background: var(--b3-theme-surface); cursor: pointer; font-size: 12px; color: var(--b3-theme-on-surface); transition: all 0.15s ease;">♻️ 恢复推荐预设</button>
            </div>
            <div class="lv-store-summary-text" style="font-size: 12px; color: var(--b3-theme-on-surface-light, #64748b);">
                已启用 ${n.size} 项 · 常驻 ${t.length}/5 项
            </div>
            <button class="lv-store-save-btn" style="padding: 7px 20px; border-radius: 8px; border: none; background: var(--b3-theme-primary, #6366f1); color: var(--b3-theme-on-primary, #ffffff); cursor: pointer; font-weight: 600; font-size: 13px; box-shadow: 0 2px 8px rgba(99, 102, 241, 0.35); transition: all 0.15s ease;">完成并生效</button>
        `;let P=()=>{if(J.innerHTML="",a==="uninstalled"){let c=l.createElement("div");c.style.cssText=`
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
                `,c.innerHTML="<span>💡</span><span>以下为思源官方集市第三方优质插件专属能力（当前尚未安装）。在思源集市安装对应插件后，动作将自动点亮并移入上方【已就绪】供您随时调用。</span>",J.appendChild(c)}let p=u.trim().toLowerCase(),g=b.filter(c=>{let v=c.installed!==!1;if(a==="uninstalled"){if(v)return!1}else if(!v)return!1;if(!I(c,a))return!1;let w=n.has(c.id),te=t.includes(c.id);return!(s==="enabled"&&!w||s==="disabled"&&w||s==="pinned"&&!te||p&&!`${c.label} ${c.subtitle||""} ${c.sourcePlugin||""} ${c.id} ${(c.tags||[]).join(" ")}`.toLowerCase().includes(p))});if(g.length===0){let c=l.createElement("div");c.style.cssText="grid-column: 1 / -1; padding: 48px 16px; text-align: center; color: var(--b3-theme-on-surface-light, #94a3b8); font-size: 13px; display: flex; flex-direction: column; align-items: center; gap: 10px;";let v=a==="uninstalled"?"太棒了！已安装全部推荐插件能力":p?`未找到与「${N(u)}」匹配的块动作`:a==="pinned"?"暂无优先常驻动作 · 点击卡片上的【⭐ 设为优先】放入顶端槽位":s!=="all"?"当前筛选状态下暂无符合条件的动作":"当前分类暂无可启用的动作";if(c.innerHTML=`<div>${v}</div>`,p){let w=l.createElement("button");w.type="button",w.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",w.textContent="清空搜索词",w.addEventListener("click",()=>{u="",pe.value="",d.style.display="none",P()}),c.appendChild(w)}else if(a==="pinned"){let w=l.createElement("button");w.type="button",w.style.cssText="padding: 4px 12px; border-radius: 6px; border: 1px solid var(--b3-theme-primary, #6366f1); background: transparent; color: var(--b3-theme-primary, #6366f1); cursor: pointer; font-size: 12px; font-weight: 500;",w.textContent="前往【全部已就绪】挑选",w.addEventListener("click",()=>{a="ready",ue(),P()}),c.appendChild(w)}J.appendChild(c);return}g.forEach(c=>{let v=n.has(c.id),w=t.includes(c.id),te=c.installed!==!1,le=w?t.indexOf(c.id)+1:0,X=K(c),Y=l.createElement("div");Y.className="lv-action-store-card",Y.style.cssText=`
                    position: relative;
                    background: ${w?"color-mix(in srgb, #f59e0b 6%, var(--b3-theme-surface))":v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 3%, var(--b3-theme-surface))":"var(--b3-theme-surface)"};
                    border: 1.5px solid ${w?"rgba(245, 158, 11, 0.55)":v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 35%, transparent)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.2))"};
                    border-radius: 12px;
                    padding: 13px 15px;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    box-shadow: ${w?"0 6px 18px -4px rgba(245, 158, 11, 0.16)":v?"0 4px 12px -2px rgba(99, 102, 241, 0.06)":"0 1px 3px rgba(0, 0, 0, 0.03)"};
                    opacity: ${te?v?"1":"0.72":"0.85"};
                    cursor: ${te?"pointer":"default"};
                    transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
                `;let Oe=N(c.sourcePlugin||"小驴生态"),Ye=N(c.id),Ze=N(c.label),Qt=N(c.subtitle||"精选块级动作"),Jt=N(c.glyph||"⚡"),et=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: color-mix(in srgb, var(--b3-theme-primary, #6366f1) 10%, transparent); color: var(--b3-theme-primary, #6366f1); font-weight: 500;">${Oe}</span>`;c.sourceType==="native"?et='<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(14, 165, 233, 0.12); color: var(--lv-ba-info-text, #0284c7); font-weight: 500;">思源原生</span>':(c.sourceType==="community"||c.sourceType==="plugin-discovery")&&(et=`<span style="font-size: 10.5px; padding: 2px 7px; border-radius: 5px; background: rgba(245, 158, 11, 0.14); color: var(--lv-ba-warn-text, #b45309); font-weight: 500;">${N(c.sourcePlugin||"第三方插件")}</span>`);let Xt=te?'<span style="font-size: 10.5px; color: var(--lv-ba-ok-text, #10b981); display: flex; align-items: center; gap: 3px; font-weight: 500;">● 已就绪</span>':'<span style="font-size: 10.5px; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.14); padding: 1px 6px; border-radius: 4px; display: flex; align-items: center; gap: 3px; font-weight: 500;">○ 待安装插件</span>',Yt=w?`<span style="font-size: 10px; font-weight: 700; color: var(--lv-ba-warn-text, #b45309); background: rgba(245, 158, 11, 0.22); border-radius: 4px; padding: 1px 6px;">#${le} 优先常驻</span>`:"",Zt=w?"#f59e0b":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.28))",en=w?"rgba(245, 158, 11, 0.16)":"transparent",tn=w?"var(--lv-ba-warn-text, #d97706)":"var(--b3-theme-on-surface-light, #64748b)",nn=w?"已设为优先常驻项，点击取消常驻":t.length>=5?"常驻槽位已满 (5/5)，点击将自动替换第 5 槽位":"设为优先常驻项（排在顶端快捷栏，最多 5 项）",rn=te?`<label class="lv-store-enable-label" style="display: flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer; user-select: none; font-weight: 500;">
                            <input type="checkbox" class="lv-store-enable-chk" data-action-id="${Ye}" ${v?"checked":""} style="cursor: pointer; width: 15px; height: 15px;" />
                            <span>${v?"已启用":"已停用"}</span>
                        </label>
                        <button type="button" class="lv-store-pin-btn" data-action-id="${Ye}" style="
                            border: 1px solid ${Zt};
                            background: ${en};
                            color: ${tn};
                            padding: 3px 9px;
                            border-radius: 7px;
                            cursor: pointer;
                            font-size: 11.5px;
                            display: flex;
                            align-items: center;
                            gap: 4px;
                            font-weight: ${w?"600":"500"};
                            transition: all 0.15s ease;
                        " title="${N(nn)}">
                            <span>⭐</span>
                            <span>${w?"已优先":"设为优先"}</span>
                        </button>`:`<div style="display: flex; align-items: center; justify-content: space-between; width: 100%; gap: 6px;">
                            <span style="font-size: 11px; color: var(--lv-ba-warn-text, #b45309); display: inline-flex; align-items: center; gap: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                <span>📦</span>
                                <span>需安装【${N(c.sourcePlugin||"对应插件")}】</span>
                            </span>
                            <button type="button" class="lv-store-goto-market-btn" data-plugin-name="${N(c.sourcePlugin||"")}" data-plugin-id="${N(c.sourcePluginId||"")}" style="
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
                        </div>`,an=c.sourceType==="custom"?`<button type="button" class="lv-store-custom-del-btn" data-action-id="${Ye}" data-action-label="${Ze}" style="border: none; background: transparent; cursor: pointer; color: #ef4444; font-size: 13px; padding: 2px 5px; opacity: 0.65; border-radius: 4px; transition: all 0.15s ease;" title="彻底删除此自定义动作">🗑️</button>`:"";Y.innerHTML=`
                    <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;">
                        <div style="display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1;">
                            <div style="width: 38px; height: 38px; border-radius: 10px; background: ${X.bg}; color: ${X.color}; border: 1px solid ${X.border}; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; box-shadow: 0 1px 3px rgba(0,0,0,0.04);">
                                ${Jt}
                            </div>
                            <div style="min-width: 0; flex: 1;">
                                <div style="font-size: 13.5px; font-weight: 600; line-height: 1.35; color: var(--b3-theme-on-surface); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${Ze}">${Ze}</div>
                                <div style="display: flex; align-items: center; gap: 6px; margin-top: 4px; flex-wrap: wrap;">
                                    ${et}
                                    ${Xt}
                                    ${Yt}
                                </div>
                            </div>
                        </div>
                        ${an}
                    </div>
                    <div style="font-size: 11.5px; color: var(--b3-theme-on-surface-light, #64748b); line-height: 1.45; min-height: 32px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;" title="${N(c.subtitle||"")}">
                        ${Qt}
                    </div>
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 9px; border-top: 1px solid var(--b3-theme-surface-lighter, rgba(0,0,0,0.06));">
                        ${rn}
                    </div>
                `,Y.addEventListener("click",be=>{let ie=be.target;if(!(ie?.closest("button")||ie?.closest("input")||ie?.closest(".lv-store-enable-label"))&&te){if(v){n.delete(c.id);let $e=t.indexOf(c.id);$e!==-1&&t.splice($e,1)}else n.add(c.id);W(),P()}});let xt=Y.querySelector(".lv-store-enable-chk");xt?.addEventListener("change",()=>{if(xt.checked)n.add(c.id);else{n.delete(c.id);let be=t.indexOf(c.id);be!==-1&&t.splice(be,1)}W(),P()}),Y.querySelector(".lv-store-pin-btn")?.addEventListener("click",be=>{be.stopPropagation();let ie=t.indexOf(c.id);ie!==-1?t.splice(ie,1):t.length>=5?(t[4]=c.id,n.add(c.id),i(`常驻槽位已满，已将【${c.label}】替换至第 5 项`,1800,"info","块助手")):(t.push(c.id),n.add(c.id)),W(),P()});let kt=Y.querySelector(".lv-store-goto-market-btn");kt?.addEventListener("click",async be=>{be.preventDefault(),be.stopPropagation();let ie=kt.getAttribute("data-plugin-name")||"第三方插件";await ye(ie)?i(`已复制【${ie}】至剪贴板，请在「设置 → 集市 → 插件」中粘贴搜索安装`,3e3,"info","块助手"):i(`请在集市中搜索安装【${ie}】`,2500,"info","块助手")});let tt=Y.querySelector(".lv-store-custom-del-btn");tt?.addEventListener("click",async be=>{be.preventDefault(),be.stopPropagation();let ie=tt.getAttribute("data-action-id"),$e=tt.getAttribute("data-action-label")||"自定义动作";if(ie&&await at("删除自定义动作",`确定要彻底删除自定义动作【${$e}】吗？`)){let on=Se().filter(sn=>sn.id!==ie);Ne(on),ce.delete(ie),n.delete(ie);let wt=t.indexOf(ie);wt!==-1&&t.splice(wt,1),W(),P(),i(`已彻底删除自定义动作【${$e}】`,2e3,"info","块助手")}}),J.appendChild(Y)})},W=()=>{let p=F.querySelector(".lv-store-summary-text");if(p){let g=t.length>=5?'<span style="font-size: 10px; padding: 1px 6px; border-radius: 4px; background: rgba(245, 158, 11, 0.15); color: #d97706; font-weight: 600; margin-left: 4px;">满额 5/5</span>':"";p.innerHTML=`已启用 ${n.size} 项 · 常驻优先 ${t.length}/5 槽${g}`}me(),xe(),ue()},ue=()=>{ae.innerHTML="",B.forEach(p=>{let g=0;p.id==="ready"?g=b.filter(w=>w.installed!==!1).length:p.id==="uninstalled"?g=b.filter(w=>w.installed===!1).length:p.id==="pinned"?g=t.filter(w=>b.find(te=>te.id===w)?.installed!==!1).length:g=b.filter(w=>w.installed!==!1&&I(w,p.id)).length;let c=l.createElement("button");c.type="button";let v=a===p.id;c.style.cssText=`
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
                `,c.innerHTML=`<span>${N(p.glyph)}</span><span>${N(p.label)}</span><span style="font-size: 10.5px; opacity: 0.72; padding: 1px 5px; border-radius: 999px; background: rgba(0,0,0,0.06);">${g}</span>`,c.addEventListener("click",()=>{a=p.id,ue(),P()}),ae.appendChild(c)})};T.appendChild(S),T.appendChild(ee),T.appendChild(re),k.appendChild(z),k.appendChild(h),k.appendChild($),k.appendChild(V),T.appendChild(k),T.appendChild(J),T.appendChild(F),H.appendChild(T);let D=()=>{if(typeof m<"u"&&m.visualViewport){let p=m.visualViewport.height;T.style.maxHeight=`${Math.min(p-20,860)}px`}};typeof m<"u"&&m.visualViewport&&m.visualViewport.addEventListener("resize",D);let he=null,ve=()=>{try{he?.()}catch{}he=null,typeof m<"u"&&(m.visualViewport&&m.visualViewport.removeEventListener("resize",D),m.removeEventListener("lv-block-assistant-toggle",G)),typeof l<"u"&&l.removeEventListener("keydown",Ee,!0);try{H.remove()}catch{}};he=Ae.push({id:"lv-block-action-store-mask",type:"dialog",dismiss:()=>u?(u="",pe.value="",d.style.display="none",P(),"keep"):(ve(),!0)});let Ee=p=>{if(p.altKey&&(p.key==="ArrowLeft"||p.key==="ArrowRight")){p.preventDefault(),p.stopPropagation();let g=B.map(v=>v.id),c=g.indexOf(a);if(c!==-1){let v=p.key==="ArrowRight"?(c+1)%g.length:(c-1+g.length)%g.length;a=g[v]||"ready",ue(),P()}}};typeof l<"u"&&l.addEventListener("keydown",Ee,!0),S.querySelector(".lv-store-close-btn")?.addEventListener("click",ve);let ge=!1;H.addEventListener("pointerdown",p=>{ge=p.target!==H}),H.addEventListener("pointercancel",()=>{ge=!1}),H.addEventListener("pointerup",()=>{Be(()=>{ge=!1},0)}),H.addEventListener("click",p=>{let g=ge;ge=!1,!g&&p.target===H&&ve()});let pe=z.querySelector(".lv-store-search-input"),d=z.querySelector(".lv-store-search-clear"),q=!1;pe.addEventListener("compositionstart",()=>{q=!0}),pe.addEventListener("compositionend",()=>{q=!1,u=pe.value,d.style.display=u?"inline-flex":"none",P()}),pe.addEventListener("input",()=>{q||(u=pe.value,d.style.display=u?"inline-flex":"none",P())}),d?.addEventListener("click",()=>{u="",pe.value="",d.style.display="none",pe.focus(),P()}),z.querySelectorAll(".lv-store-status-btn").forEach(p=>{p.addEventListener("click",()=>{let g=p.getAttribute("data-status");g&&(s=g,z.querySelectorAll(".lv-store-status-btn").forEach(c=>{let v=c.getAttribute("data-status")===g;c.style.border=v?"1px solid var(--b3-theme-primary, #6366f1)":"1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",c.style.background=v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 12%, transparent)":"var(--b3-theme-surface)",c.style.color=v?"var(--b3-theme-primary, #6366f1)":"inherit",c.style.fontWeight=v?"600":"normal"}),P())})});let oe={"all-star":{label:"黄金全能",enabled:[...st],pinned:[...it]},exam:{label:"考研备考",enabled:["edit-card-qa","make-cloze","make-occlusion","add-to-deck","to-exam-question","exam-ai-generate","bind-checkin-item","copy-block-ref"],pinned:["edit-card-qa","make-cloze","to-exam-question"]},writing:{label:"写作研读",enabled:["focus-block","copy-embed-ref","toggle-block-fold","morph-block-type","copy-block-ref","copy-plain-text","to-glean-library","capture-quote-common","plugin-pangu-spacing","plugin-convert-punctuation"],pinned:["focus-block","capture-quote-common","copy-plain-text"]},org:{label:"结构排版",enabled:["copy-embed-ref","toggle-block-fold","native-move-up","native-move-down","duplicate-block","community-mindmap","plugin-table-format"],pinned:["copy-embed-ref","native-move-up","native-move-down"]},minimal:{label:"极简原生",enabled:["focus-block","copy-block-ref","copy-plain-text"],pinned:["focus-block","copy-plain-text"]}},A=p=>{h.querySelectorAll(".lv-store-preset-btn").forEach(g=>{let v=g.getAttribute("data-preset")===p;g.style.borderColor=v?"var(--b3-theme-primary, #6366f1)":"var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25))",g.style.background=v?"color-mix(in srgb, var(--b3-theme-primary, #6366f1) 14%, transparent)":"var(--b3-theme-surface)",g.style.color=v?"var(--b3-theme-primary, #6366f1)":"inherit",g.style.fontWeight=v?"600":"normal"})};h.querySelectorAll(".lv-store-preset-btn").forEach(p=>{p.addEventListener("click",()=>{let g=p.getAttribute("data-preset"),c=g?oe[g]:null;c&&(n=new Set(c.enabled),t=[...c.pinned],y=g||"",A(y),W(),P(),i(`已应用【${c.label}】场景预设`,1800,"info","块助手"))})}),h.querySelector(".lv-store-select-all-btn")?.addEventListener("click",()=>{let p=b.filter(g=>g.installed!==!1&&I(g,a));p.forEach(g=>n.add(g.id)),W(),P(),i(`已启用当前分类下的【${p.length}】项动作`,1600,"info","块助手")}),h.querySelector(".lv-store-unselect-all-btn")?.addEventListener("click",()=>{let p=b.filter(g=>g.installed!==!1&&I(g,a));p.forEach(g=>{n.delete(g.id);let c=t.indexOf(g.id);c!==-1&&t.splice(c,1)}),W(),P(),i(`已停用当前分类下的【${p.length}】项动作`,1600,"info","块助手")}),h.querySelector(".lv-store-export-btn")?.addEventListener("click",async()=>{let p={version:1,enabledActionIds:Array.from(n),pinnedActionIds:t,customActions:Se(),exportedAt:new fe().toISOString()};await ye(JSON.stringify(p,null,2))?i("已复制块助手装配配置至剪贴板",2e3,"info","块助手"):i("复制失败，请检查剪贴板权限",2e3,"error","块助手")}),h.querySelector(".lv-store-import-btn")?.addEventListener("click",async()=>{let p=await Mt("导入块助手装配配置","请粘贴导出的块助手装配配置 (JSON)：");if(p)try{let g=JSON.parse(p.trim());if(g&&typeof g=="object"&&(Array.isArray(g.enabledActionIds)||Array.isArray(g.pinnedActionIds))){let c=Array.isArray(g.enabledActionIds)?g.enabledActionIds:Array.from(n),v=Array.isArray(g.pinnedActionIds)?g.pinnedActionIds:t;if(n=new Set(c),t=[...v].slice(0,5),Array.isArray(g.customActions)&&g.customActions.length>0){let w=Se(),te=new Set(w.map(X=>X.id)),le=0;for(let X of g.customActions)if(!(!X||!X.id||!X.label)){if(X.actionType==="script"){le++;continue}(X.actionType==="prefix-suffix"||X.actionType==="attr")&&!te.has(X.id)&&(w.push(X),Je(X))}Ne(w),le>0&&i(`已自动过滤 ${le} 个高危 JS 脚本动作（Wave 1C 已清退）`,2400,"info","块助手")}W(),P(),i("已成功导入块助手装配配置",2e3,"info","块助手")}else i("配置格式不符合规范",2e3,"error","块助手")}catch{i("JSON 解析失败，请检查输入",2e3,"error","块助手")}});let j=h.querySelector(".lv-store-custom-toggle-btn"),_=$.querySelector(".lv-custom-type"),U=$.querySelector(".lv-custom-param-box");j?.addEventListener("click",()=>{let p=$.style.display==="none";$.style.display=p?"flex":"none"}),$.querySelector(".lv-custom-close-btn")?.addEventListener("click",()=>{$.style.display="none"}),_?.addEventListener("change",()=>{let p=_.value;p==="prefix-suffix"?U.innerHTML=`
                    <input type="text" class="lv-custom-prefix" placeholder="前缀 (如: * [ ] )" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-suffix" placeholder="后缀" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `:p==="attr"&&(U.innerHTML=`
                    <input type="text" class="lv-custom-attr-key" placeholder="属性名 (如: custom-tag)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                    <input type="text" class="lv-custom-attr-val" placeholder="属性值 (如: 重要)" style="flex:1;padding:6px 9px;border-radius:6px;border:1px solid var(--b3-theme-surface-lighter, rgba(148, 163, 184, 0.25));background:var(--b3-theme-surface);color:inherit;font-size:12px;" />
                `)}),$.querySelector(".lv-custom-test-btn")?.addEventListener("click",async()=>{let p=_.value,g=$.querySelector(".lv-custom-prefix")?.value||"",c=$.querySelector(".lv-custom-suffix")?.value||"",v=$.querySelector(".lv-custom-attr-key")?.value||"",w=$.querySelector(".lv-custom-attr-val")?.value||"",te=rt(),le=te?.querySelector(".protyle-wysiwyg [data-node-id]:focus-within")||te?.querySelector(".protyle-wysiwyg--select[data-node-id]")||te?.querySelector(".protyle-wysiwyg > [data-node-id]")||l.querySelector(".protyle-wysiwyg [data-node-id]:focus-within, .protyle-wysiwyg--select[data-node-id], .protyle-wysiwyg > [data-node-id]");if(!(le?.getAttribute("data-node-id")||"")){i("未在当前编辑器中找到活动块供试运行",2e3,"info","块助手");return}try{if(p==="prefix-suffix"){let Y=Q(le);i(`[试运行模拟] 结果: "${g}${Y.slice(0,24)}${c}" (预演成功)`,2600,"info","块助手")}else if(p==="attr"){if(!v){i("请输入要写入的属性名",2e3,"info","块助手");return}i(`[试运行模拟] 将在块上写入属性 ${v}="${w||"1"}"`,2600,"info","块助手")}}catch(Y){i(`试运行报错: ${Y?.message||String(Y)}`,2600,"error","块助手")}}),$.querySelector(".lv-custom-save-btn")?.addEventListener("click",()=>{let p=$.querySelector(".lv-custom-name")?.value?.trim(),g=$.querySelector(".lv-custom-glyph")?.value?.trim()||"⚡",c=$.querySelector(".lv-custom-subtitle")?.value?.trim()||"自定义块动作",v=$.querySelector(".lv-custom-group")?.value||"organization",te=_.value==="attr"?"attr":"prefix-suffix";if(!p){i("请输入自定义动作名称",2e3,"info","块助手");return}let le=($.querySelector(".lv-custom-attr-key")?.value||"").trim(),X=le?/^(custom-[a-z][a-z0-9-]*|memo$|bookmark$|name$|alias$|style$)/.test(le)?le:`custom-${le.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}`:"",Y={id:`custom-act-${fe.now()}`,label:p,glyph:g,subtitle:c,group:v,actionType:te,prefix:$.querySelector(".lv-custom-prefix")?.value,suffix:$.querySelector(".lv-custom-suffix")?.value,attrKey:X,attrValue:$.querySelector(".lv-custom-attr-val")?.value,createdAt:fe.now()},Oe=Se();Oe.push(Y),Ne(Oe),Je(Y),n.add(Y.id),$.style.display="none",W(),P(),i(`已成功创建自定义动作【${p}】并加入资产库`,2200,"info","块助手")}),F.querySelector(".lv-store-scan-btn")?.addEventListener("click",()=>{ze(!0),i(`已重新探测运行环境，当前可用动作总数: ${ce.size}`,2e3,"info","块助手"),ue(),P()}),F.querySelector(".lv-store-reset-btn")?.addEventListener("click",()=>{n=new Set(st),t=[...it],r=ot,y="all-star",A("all-star");try{typeof ke<"u"&&ke.removeItem("lv_cards_block_action_usage")}catch{}W(),P(),i("已恢复推荐默认预设，并重置动作使用频次学习",2e3,"info","块助手")}),F.querySelector(".lv-store-save-btn")?.addEventListener("click",()=>{let p={version:1,enabledActionIds:Array.from(n),pinnedActionIds:t,doubleClickActionId:r};lt(p),o?.onConfigChange?.(p);try{typeof m<"u"&&m.dispatchEvent(new At("lv-block-action-config-changed",{detail:p}))}catch{}ve(),i(`块助手资产库配置已保存（已启用 ${n.size} 项，常驻 ${t.length} 项）`,2200,"info","块助手")}),l.body.appendChild(H),me(),xe(),ue(),P()},ht="lv_ba_action_usage_v1",Wt=10,vt=()=>{try{let o=ke?.getItem(ht),e=o?JSON.parse(o):null;return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}catch{return{}}},Dt=o=>{try{let e=vt();e[o]=(Number(e[o])||0)+1,ke?.setItem(ht,JSON.stringify(e))}catch{}},Gt=(o,e)=>{if(!l||typeof l.querySelectorAll!="function")return[o];try{let t=e?.closest?.(".protyle")||rt()||l,a=Array.from(t.querySelectorAll(".protyle-wysiwyg--select[data-node-id]")).map(s=>s.getAttribute("data-node-id")||"").filter(Boolean);if(a.length>1)return a.includes(o)?a:[o,...a]}catch{}return[o]};return{version:Lt,BLOCK_MORPH_TARGETS:Le,extractCoreMarkdown:je,detectCurrentBlockType:Ue,safeTransformBlockMarkdown:Fe,getPureBlockMarkdown:Me,morphBlockTypeTo:Ge,openBlockTypeMorphPicker:ft,initCuratedActions:gt,scanPlugins:ze,openStoreDialog:Vt,openUniqueBamMenu:(o,e,n)=>{if(!_e()||typeof l>"u"||!l.body||e&&Pe(e))return;let t=e&&typeof e.getAttribute=="function"&&e.getAttribute("data-node-id")?e:L(o)||e;if(t&&Pe(t))return;De(),We(".lv-bam, .lv-bam-mobile-mask");let r=de(),a=pt(o,t),s=Gt(o,t),u=s.length>1,y=r.getPinnedActions(!1,a).filter(d=>d.installed!==!1),b=new Set(y.map(d=>d.id)),f=r.getEnabledActions(!1,a).filter(d=>d.installed!==!1&&!b.has(d.id)),B=[...y,...f],I=B.some(d=>d.id==="toggle-block-fold"),K=B.some(d=>d.id==="duplicate-block"),H=B.filter(d=>!(I&&d.id==="toggle-fold-block"||K&&d.id==="native-clone-block"||u&&d.singleOnly)),T=vt(),S=d=>[...d].sort((q,oe)=>(Number(T[oe.id])||0)-(Number(T[q.id])||0)),C=new Set(H.filter(d=>b.has(d.id)&&!d.destructive).map(d=>d.id)),E=H.filter(d=>C.has(d.id)),M=H.filter(d=>d.destructive===!0),R=H.filter(d=>!C.has(d.id)&&!d.destructive),G=S(R.filter(d=>d.sourceType==="native"||d.group==="native"||d.group==="organization"||d.group==="clipboard")),ee=S(R.filter(d=>!(d.sourceType==="native"||d.group==="native"||d.group==="organization"||d.group==="clipboard"))),se=typeof m<"u"&&m.innerWidth||1200,ne=typeof m<"u"&&m.innerHeight||800,xe=!1;try{xe=typeof m<"u"&&typeof m.matchMedia=="function"?!!m.matchMedia("(pointer: coarse)")?.matches:!1}catch{}let re=se<=640||xe||Bt(),me=E.length+G.length+ee.length+M.length,k=!re&&me>Wt,z=null,h=l.createElement("div");h.className=k?"lv-bam lv-bam--dense":"lv-bam",h.setAttribute("role","menu"),h.setAttribute("data-block-id",o),h.setAttribute("data-readonly",a.isReadOnly?"true":"false"),h.setAttribute("data-density",k?"command":"focus"),u&&h.setAttribute("data-batch-count",String(s.length));let $=l.createElement("div");$.className="lv-bam__header";let V=u?`批量操作 (${s.length} 块)`:a.isCard?"块助手 · 已制卡":"块助手";$.innerHTML=`<span>${N(V)}</span>${a.isReadOnly?'<span class="lv-bam__readonly-tag">只读</span>':""}`,h.appendChild($);let ae=null,J=null,F=()=>{if(J!==null&&typeof Ie=="function"){try{Ie(J)}catch{}J=null}try{ae?.()}catch{}ae=null;try{h.remove()}catch{}try{z?.remove()}catch{}typeof l<"u"&&(l.removeEventListener("keydown",ue,!0),l.removeEventListener("mousedown",D,!0),l.removeEventListener("scroll",he,!0)),typeof m<"u"&&typeof m.removeEventListener=="function"&&(m.removeEventListener("scroll",he,!0),m.removeEventListener("resize",he))},P=()=>{let d=typeof m<"u"&&m.innerWidth||1200,q=typeof m<"u"&&m.innerHeight||800,oe=Math.max(240,Math.min(k?500:340,Number(h.offsetWidth)||(k?460:280))),A=Math.max(180,Math.min(Math.round(q*.68),Number(h.offsetHeight)||320)),j=80,_=80;try{let U=e&&typeof e.getBoundingClientRect=="function"?e:t;if(U&&typeof U.getBoundingClientRect=="function"){let p=U.getBoundingClientRect(),c=p.left+oe>d-12?p.right-oe:p.left;_=Math.max(12,Math.min(d-oe-12,c)),p.bottom+6+A<=q-12?j=Math.max(12,p.bottom+6):p.top-A-6>=12?j=p.top-A-6:j=Math.max(12,Math.min(q-A-12,p.bottom+6))}}catch{}h.style.top=`${Math.round(j)}px`,h.style.left=`${Math.round(_)}px`},W=d=>{if(F(),a.isReadOnly&&!ut(d)){i("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手");return}Dt(d.id),Promise.resolve(d.execute(o,a,u?s:void 0)).catch(()=>{})},ue=d=>{if(d.isComposing||d.keyCode===229)return;if(d.key==="Escape"){d.preventDefault(),F();return}if(!d.ctrlKey&&!d.altKey&&!d.metaKey&&/^[1-9]$/.test(d.key)){let A=Number(d.key)-1,j=Array.from(h.querySelectorAll(".lv-bam__quick-btn")),_=j.length>0?j:Array.from(h.querySelectorAll(".lv-bam-item"));if(_[A]){d.preventDefault(),d.stopPropagation(),_[A].click();return}}let q=d.key==="ArrowDown"||d.key==="ArrowUp",oe=k&&(d.key==="ArrowRight"||d.key==="ArrowLeft");if(q||oe){d.preventDefault();let A=Array.from(h.querySelectorAll(".lv-bam-item"));if(A.length===0)return;let j=l.activeElement,_=A.indexOf(j),U=0;d.key==="ArrowRight"?U=Math.min(A.length-1,_<0?0:_+1):d.key==="ArrowLeft"?U=Math.max(0,_<=0?0:_-1):d.key==="ArrowDown"?U=_<0?0:(_+1)%A.length:U=_<=0?A.length-1:(_-1+A.length)%A.length,A[U]?.focus?.({preventScroll:!0});return}if(d.key==="Enter"){let A=l.activeElement;A&&Te(h,A)&&A.classList?.contains?.("lv-bam-item")&&(d.preventDefault(),A.click())}},D=d=>{d.target&&!Te(h,d.target)&&(d.target?.closest?.('#lv-shared-block-capsule [data-role="capsule-trigger"]')&&n?.onClosedByTrigger?.(),F())},he=d=>{if(d&&d.type==="scroll"&&d.target&&Te(h,d.target))return;let q=e&&typeof e.getBoundingClientRect=="function"?e:t;if(!(d?.type!=="resize"&&q&&q.isConnected!==!1&&typeof q.getBoundingClientRect=="function"&&typeof He=="function")){F();return}J===null&&(J=He(()=>{if(J=null,!!h.isConnected){try{let A=q.getBoundingClientRect(),j=typeof m<"u"&&m.innerHeight||800;if(!A||A.width<=0||A.height<=0||A.bottom<0||A.top>j){F();return}}catch{F();return}P()}}))};if(ae=Ae.push({id:"lv-builtin-bam-menu",type:"menu",dismiss:()=>(F(),!0)}),re){z=l.createElement("div"),z.className="lv-bam-mobile-mask",z.setAttribute("aria-hidden","true");let d=q=>{q.preventDefault(),q.stopPropagation(),F()};z.addEventListener("mousedown",d),z.addEventListener("touchend",d),z.addEventListener("click",d)}let ve=(d,q,oe,A=!1)=>{let j=l.createElement("div");j.className=A?"lv-bam-group-header lv-bam-group-header--danger":"lv-bam-group-header",j.setAttribute("data-group",q),j.textContent=k?`${d} (${oe})`:d,h.appendChild(j)},Ee=(d,q,oe=!1)=>{let A=k&&!oe,j=A?l.createElement("div"):h;A&&(j.className="lv-bam__grid");for(let _ of d){let U=l.createElement("button");U.type="button",U.className=_.destructive?"lv-bam-item lv-bam-item--danger":"lv-bam-item",U.setAttribute("role","menuitem"),U.setAttribute("data-action-id",_.id),_.destructive&&U.setAttribute("data-danger","true"),q&&U.setAttribute("data-pinned","true");let p=typeof _.getDynamicLabel=="function"?_.getDynamicLabel(a):_.label;A&&_.subtitle&&(U.title=_.subtitle);let g=q?'<span class="lv-bam-badge lv-bam-badge--pinned">⭐ 优先</span>':_.badgeText?`<span class="lv-bam-badge" style="font-size:10px;color:var(--b3-theme-on-surface-light,#6c6c6c);flex-shrink:0;">${N(_.badgeText)}</span>`:"",c=!A&&_.subtitle?`<span class="lv-bam__item-sub">${N(_.subtitle)}</span>`:"";U.innerHTML=`<span>${N(_.glyph||"⚡")}</span><span class="lv-bam__item-main"><span class="lv-bam__item-title">${N(p)}</span>${c}</span>${g}`,U.addEventListener("click",v=>{v.stopPropagation(),W(_)}),j.appendChild(U)}A&&h.appendChild(j)};if(E.length>0){let d=l.createElement("div");d.className="lv-bam__quick-bar",E.slice(0,9).forEach((q,oe)=>{let A=l.createElement("button");A.type="button",A.className="lv-bam__quick-btn",A.setAttribute("data-action-id",q.id);let j=typeof q.getDynamicLabel=="function"?q.getDynamicLabel(a):q.label;A.innerHTML=`<span class="lv-bam__kbd-num">${oe+1}</span><span>${N(q.glyph||"⚡")}</span><span>${N(j)}</span>`,A.addEventListener("click",_=>{_.stopPropagation(),W(q)}),d.appendChild(A)}),h.appendChild(d),ve("⭐ 优先常驻","pinned",E.length),Ee(E,!0)}if(G.length>0){if(E.length>0){let d=l.createElement("div");d.className="lv-bam-divider",d.setAttribute("role","separator"),h.appendChild(d)}ve("原生块操作","native",G.length),Ee(G,!1)}if(ee.length>0){if(E.length>0||G.length>0){let d=l.createElement("div");d.className="lv-bam-divider",d.setAttribute("role","separator"),h.appendChild(d)}ve("生态增强","ecosystem",ee.length),Ee(ee,!1)}if(M.length>0){let d=l.createElement("div");d.className="lv-bam-divider lv-bam-divider--danger",d.setAttribute("role","separator"),h.appendChild(d),ve("⚠️ 危险操作","danger",M.length,!0),Ee(M,!1,!0)}let ge=l.createElement("button");ge.type="button",ge.className="lv-bam-store-btn",ge.style.cssText="margin-top:4px;padding:6px 8px;border:none;border-top:1px solid var(--b3-border-color,rgba(128,128,128,0.16));background:transparent;color:var(--b3-theme-on-surface-light,#6c6c6c);cursor:pointer;text-align:left;font-size:11px;width:100%;box-sizing:border-box;display:flex;align-items:center;gap:6px;flex-shrink:0;",ge.textContent="📦 资产库 · 定制动作与双击快捷操作…",ge.addEventListener("click",d=>{d.stopPropagation(),F(),r.openStoreDialog()}),h.appendChild(ge);let pe=l.createElement("div");pe.className="lv-bam__footer",pe.innerHTML=`<span>↑↓${k?"←→":""} 选择 · 1~9 直达 · Enter 确认 · Esc 关闭</span>`,h.appendChild(pe),typeof l<"u"&&typeof l.addEventListener=="function"&&(l.addEventListener("keydown",ue,!0),l.addEventListener("mousedown",D,!0),l.addEventListener("scroll",he,!0)),typeof m<"u"&&typeof m.addEventListener=="function"&&(m.addEventListener("scroll",he,!0),m.addEventListener("resize",he)),z&&l.body.appendChild(z),l.body.appendChild(h),P()},executeDoubleClickActionInternal:async(o,e)=>{let n=Ke(Re().doubleClickActionId);if(!_e())return{ok:!1,status:"master_switch_disabled",actionId:n};if(!n||n===we)return{ok:!1,status:"double_click_disabled",actionId:we};let t=e&&typeof e.blockId=="string"?e:pt(o,e||void 0);ze();let r=ce.get(n);return!r||r.installed===!1?{ok:!1,status:"action_unavailable_or_uninstalled",actionId:n}:r.destructive||r.id==="delete-block"||r.id==="cut-block"?{ok:!1,status:"destructive_blocked",actionId:n}:t.isReadOnly&&!ut(r)?(i("当前文档处于只读状态，已拦截写入操作",1800,"info","块助手"),{ok:!1,status:"readonly_blocked",actionId:n}):x.isActionAllowedForSnapshot(r,t)?(await r.execute(o,t),{ok:!0,status:"executed",actionId:n}):(i(`当前块不支持「${r.label}」`,1800,"info","块助手"),{ok:!1,status:"context_filtered_unavailable",actionId:n})},getScanCacheStatus:()=>({lastScanTime:qe,scanCount:yt,fingerprint:Xe,ttlMs:bt})}}var Tt={protocol:210,init:Et};try{if(typeof window<"u"){let x=window;x.__LV_KIT_CHUNKS__||(x.__LV_KIT_CHUNKS__={}),x.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=Tt}}catch{}var bn=Tt;return fn(mn);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-ba-store"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
