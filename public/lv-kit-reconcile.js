/* lv-kit-reconcile v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var fe=Object.defineProperty;var Fe=Object.getOwnPropertyDescriptor;var Ke=Object.getOwnPropertyNames;var Ye=Object.prototype.hasOwnProperty;var Je=(y,R)=>{for(var L in R)fe(y,L,{get:R[L],enumerable:!0})},Ue=(y,R,L,$)=>{if(R&&typeof R=="object"||typeof R=="function")for(let it of Ke(R))!Ye.call(y,it)&&it!==L&&fe(y,it,{get:()=>R[it],enumerable:!($=Fe(R,it))||$.enumerable});return y};var Ve=y=>Ue(fe({},"__esModule",{value:!0}),y);var Xe={};Je(Xe,{RECONCILE_REPORT_CARD_CSS:()=>jt,RECONCILE_REPORT_STYLE_ID:()=>Vt,createReconcileChunk:()=>Te,createReconcileReportModel:()=>Qt,default:()=>Ze,ensureReconcileReportStyles:()=>Xt,renderReconcileReportCard:()=>be,summarizeReconcileReport:()=>Zt});var Vt="lv-reconcile-report-styles",jt=`
.lv-reconcile-report-card{
  --lv-rr-bg:var(--lvx-surface,var(--b3-theme-surface,#ffffff));
  --lv-rr-panel:var(--lvx-surface-sunken,var(--b3-theme-background,#f8fafc));
  --lv-rr-text:var(--lvx-text,var(--b3-theme-on-surface,#1f2937));
  --lv-rr-muted:var(--lvx-text-muted,var(--b3-theme-on-surface-light,#64748b));
  --lv-rr-border:var(--lvx-border,var(--b3-border-color,rgba(15,23,42,0.12)));
  --lv-rr-accent:var(--lvx-brand,var(--b3-theme-primary,#2563eb));
  --lv-rr-accent-soft:var(--lvx-brand-tint,rgba(37,99,235,0.1));
  --lv-rr-ok:#059669;
  --lv-rr-ok-bg:rgba(16,185,129,0.1);
  --lv-rr-warn:#d97706;
  --lv-rr-warn-bg:rgba(245,158,11,0.12);
  --lv-rr-danger:#dc2626;
  --lv-rr-danger-bg:rgba(239,68,68,0.1);
  box-sizing:border-box;
  width:100%;
  max-width:100%;
  padding:14px 16px;
  border-radius:12px;
  border:1px solid var(--lv-rr-border);
  background:var(--lv-rr-bg);
  color:var(--lv-rr-text);
  display:flex;
  flex-direction:column;
  gap:12px;
  font-size:13px;
  line-height:1.45;
  overflow-wrap:anywhere;
}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,html.dark,[data-lv-theme="dark"]) .lv-reconcile-report-card,
.lv-reconcile-report-card[data-lv-theme="dark"]{
  --lv-rr-bg:var(--lvx-surface,#1f2029);
  --lv-rr-panel:var(--lvx-surface-sunken,#14151c);
  --lv-rr-text:var(--lvx-text,#ececf3);
  --lv-rr-muted:var(--lvx-text-muted,#9ca3af);
  --lv-rr-border:var(--lvx-border,rgba(236,236,243,0.16));
  --lv-rr-accent:var(--lvx-brand,#a8aaf4);
  --lv-rr-accent-soft:var(--lvx-brand-tint,rgba(168,170,244,0.16));
  --lv-rr-ok:#34d399;
  --lv-rr-ok-bg:rgba(52,211,153,0.14);
  --lv-rr-warn:#fbbf24;
  --lv-rr-warn-bg:rgba(251,191,36,0.14);
  --lv-rr-danger:#f87171;
  --lv-rr-danger-bg:rgba(248,113,113,0.16);
}
.lv-rr-header{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;flex-wrap:wrap}
.lv-rr-title-wrap{display:flex;flex-direction:column;gap:4px;min-width:0;flex:1 1 200px}
.lv-rr-title{font-size:14px;font-weight:700;color:var(--lv-rr-text);margin:0}
.lv-rr-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;color:var(--lv-rr-muted)}
.lv-rr-pill{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:600;background:var(--lv-rr-accent-soft);color:var(--lv-rr-accent);white-space:nowrap}
.lv-rr-pill--ok{background:var(--lv-rr-ok-bg);color:var(--lv-rr-ok)}
.lv-rr-pill--warn{background:var(--lv-rr-warn-bg);color:var(--lv-rr-warn)}
.lv-rr-pill--danger{background:var(--lv-rr-danger-bg);color:var(--lv-rr-danger)}
.lv-rr-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.lv-rr-metric{box-sizing:border-box;padding:9px 10px;border-radius:8px;background:var(--lv-rr-panel);border:1px solid var(--lv-rr-border);display:flex;flex-direction:column;gap:2px;min-width:0}
.lv-rr-metric-label{font-size:11px;color:var(--lv-rr-muted)}
.lv-rr-metric-value{font-size:16px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--lv-rr-text)}
.lv-rr-backup{box-sizing:border-box;padding:9px 11px;border-radius:8px;background:var(--lv-rr-panel);border:1px solid var(--lv-rr-border);display:flex;flex-direction:column;gap:4px;font-size:11.5px}
.lv-rr-backup-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.lv-rr-code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;color:var(--lv-rr-text);word-break:break-word;overflow-wrap:anywhere}
.lv-rr-section{display:flex;flex-direction:column;gap:6px}
.lv-rr-section-title{font-size:12px;font-weight:700;color:var(--lv-rr-text)}
.lv-rr-list{display:flex;flex-direction:column;gap:6px}
.lv-rr-item{box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid var(--lv-rr-border);background:var(--lv-rr-panel);display:flex;flex-direction:column;gap:3px;font-size:12px}
.lv-rr-item--clickable{cursor:pointer}
.lv-rr-item-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
.lv-rr-item-title{font-weight:600;color:var(--lv-rr-text);word-break:break-word}
.lv-rr-item-reason{font-size:11.5px;color:var(--lv-rr-muted);word-break:break-word}
.lv-rr-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;padding-top:2px}
.lv-rr-btn{box-sizing:border-box;min-height:34px;padding:6px 12px;border-radius:8px;border:1px solid var(--lv-rr-border);background:var(--lv-rr-bg);color:var(--lv-rr-text);font:inherit;font-size:12.5px;font-weight:600;cursor:pointer}
.lv-rr-btn--primary{background:var(--lv-rr-accent);border-color:var(--lv-rr-accent);color:#ffffff}
.lv-rr-btn:disabled{opacity:0.45;cursor:not-allowed}
@media (max-width:540px){
  .lv-reconcile-report-card{padding:12px}
  .lv-rr-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}
  .lv-rr-actions{flex-direction:column;align-items:stretch}
  .lv-rr-btn{width:100%;min-height:44px}
}
@media (pointer:coarse){
  .lv-rr-btn{min-height:44px}
}
`;function Qt(y){let R=Array.isArray(y.conflicts)?y.conflicts.filter($=>!!($&&typeof $=="object")).map($=>({id:String($.id??""),title:String($.title??""),reason:String($.reason??""),...$.detail!==void 0?{detail:String($.detail)}:{}})):[],L=Array.isArray(y.diffs)?y.diffs.filter($=>!!($&&typeof $=="object")).map($=>({id:String($.id??""),title:String($.title??""),action:$.action||"update",...$.beforeSummary!==void 0?{beforeSummary:String($.beforeSummary)}:{},...$.afterSummary!==void 0?{afterSummary:String($.afterSummary)}:{},...$.reason!==void 0?{reason:String($.reason)}:{}})):void 0;return{scope:String(y.scope||"default"),mode:y.mode||"dry-run",title:y.title?String(y.title):void 0,beforeCount:Math.max(0,Number(y.beforeCount)||0),afterCount:Math.max(0,Number(y.afterCount)||0),migratedCount:Math.max(0,Number(y.migratedCount)||0),skippedCount:Math.max(0,Number(y.skippedCount)||0),conflicts:R,backupPath:String(y.backupPath||""),backupSha256:String(y.backupSha256||""),rollbackReady:!!y.rollbackReady,generatedAt:y.generatedAt?String(y.generatedAt):void 0,...L?{diffs:L}:{}}}function Zt(y){let R=String(y.backupSha256||"").trim(),L=Array.isArray(y.conflicts)?y.conflicts.length:0;return{delta:(Number(y.afterCount)||0)-(Number(y.beforeCount)||0),conflictCount:L,hasConflicts:L>0,integrityVerified:!!(R&&/^[a-f0-9]{16,}$/i.test(R)),shortSha256:R?R.length>16?`${R.slice(0,12)}…${R.slice(-4)}`:R:"无校验码"}}function Xt(y){let R=y||(typeof document<"u"?document:null);if(!(!R||typeof R.getElementById!="function"||typeof R.createElement!="function"))try{if(R.getElementById(Vt))return;let L=R.createElement("style");L.id=Vt,L.textContent=jt,(R.head||R.documentElement||R.body)?.appendChild?.(L)}catch{}}function W(y,R,L,$){let it=y.createElement(R);return L&&(it.className=L),$!==void 0&&(it.textContent=$),it}function be(y,R){let L=R?.doc||(typeof document<"u"?document:null);if(!L||typeof L.createElement!="function")throw new Error("[renderReconcileReportCard] Document is unavailable");Xt(L);let $=Qt(y),it=Zt($),dt=L.createElement("section");dt.className="lv-reconcile-report-card",dt.setAttribute("data-lv-ui","1"),dt.setAttribute("data-lv-reconcile-scope",$.scope),dt.setAttribute("data-lv-reconcile-mode",$.mode||"dry-run"),R?.theme&&R.theme!=="auto"&&dt.setAttribute("data-lv-theme",R.theme);let At=W(L,"div","lv-rr-header"),Ht=W(L,"div","lv-rr-title-wrap"),m=W(L,"h3","lv-rr-title",$.title||`对账单摘要 · ${$.scope}`),Bt=W(L,"div","lv-rr-meta");Bt.appendChild(W(L,"span","lv-rr-pill",`作用域: ${$.scope}`)),$.generatedAt&&Bt.appendChild(W(L,"span","",`时间: ${$.generatedAt}`)),Ht.appendChild(m),Ht.appendChild(Bt);let _=$.mode==="commit"?"✅ 已提交落盘":$.mode==="rollback"?"↩️ 已回滚恢复":"🔍 Dry-Run 差异预演",Gt=$.mode==="commit"?"lv-rr-pill lv-rr-pill--ok":$.mode==="rollback"?"lv-rr-pill lv-rr-pill--warn":"lv-rr-pill",te=W(L,"span",Gt,_);At.appendChild(Ht),At.appendChild(te),dt.appendChild(At);let Wt=W(L,"div","lv-rr-metrics"),Ft=it.delta>0?`+${it.delta}`:String(it.delta),ee=[{label:"迁移前数量",value:String($.beforeCount)},{label:`迁移后数量 (${Ft})`,value:String($.afterCount)},{label:"已迁移",value:String($.migratedCount)},{label:"已跳过",value:String($.skippedCount)}];for(let z of ee){let S=W(L,"div","lv-rr-metric");S.appendChild(W(L,"span","lv-rr-metric-label",z.label)),S.appendChild(W(L,"span","lv-rr-metric-value",z.value)),Wt.appendChild(S)}dt.appendChild(Wt);let St=W(L,"div","lv-rr-backup"),Nt=W(L,"div","lv-rr-backup-row");Nt.appendChild(W(L,"strong","","备份与可回滚校验")),Nt.appendChild(W(L,"span",$.rollbackReady?"lv-rr-pill lv-rr-pill--ok":"lv-rr-pill lv-rr-pill--warn",$.rollbackReady?"🛡️ 回滚就绪 (30天保留)":"⚠️ 未就绪")),St.appendChild(Nt),St.appendChild(W(L,"div","lv-rr-code",`路径: ${$.backupPath||"(未生成备份文件)"}`));let Kt=W(L,"div","lv-rr-code",`SHA-256: ${$.backupSha256?it.shortSha256:"(无)"}`);$.backupSha256&&Kt.setAttribute("title",$.backupSha256),St.appendChild(Kt),dt.appendChild(St);let qt=W(L,"div","lv-rr-section"),zt=W(L,"div","lv-rr-section-title",it.hasConflicts?`⚠️ 待确认冲突 (${it.conflictCount} 项)`:"✓ 冲突检查：零冲突");if(qt.appendChild(zt),it.hasConflicts){let z=W(L,"div","lv-rr-list"),S=Math.max(1,Number(R?.maxConflictsPreview??20)),It=$.conflicts.slice(0,S);for(let at of It){let gt=W(L,"div",R?.onConflictClick?"lv-rr-item lv-rr-item--clickable":"lv-rr-item");gt.setAttribute("data-conflict-id",at.id);let yt=W(L,"div","lv-rr-item-head");yt.appendChild(W(L,"span","lv-rr-item-title",at.title||at.id)),yt.appendChild(W(L,"span","lv-rr-pill lv-rr-pill--danger",at.id)),gt.appendChild(yt),gt.appendChild(W(L,"div","lv-rr-item-reason",`原因: ${at.reason}`)),at.detail&&gt.appendChild(W(L,"div","lv-rr-item-reason",at.detail)),R?.onConflictClick&&gt.addEventListener("click",()=>R.onConflictClick?.(at)),z.appendChild(gt)}$.conflicts.length>S&&z.appendChild(W(L,"div","lv-rr-item-reason",`…另有 ${$.conflicts.length-S} 项冲突未展开`)),qt.appendChild(z)}if(dt.appendChild(qt),$.diffs&&$.diffs.length>0){let z=W(L,"div","lv-rr-section");z.appendChild(W(L,"div","lv-rr-section-title",`差异明细预览 (${$.diffs.length} 项)`));let S=W(L,"div","lv-rr-list"),It=Math.max(1,Number(R?.maxDiffsPreview??20));for(let at of $.diffs.slice(0,It)){let gt=W(L,"div","lv-rr-item"),yt=W(L,"div","lv-rr-item-head");yt.appendChild(W(L,"span","lv-rr-item-title",at.title||at.id)),yt.appendChild(W(L,"span","lv-rr-pill",at.action)),gt.appendChild(yt),(at.beforeSummary||at.afterSummary)&&gt.appendChild(W(L,"div","lv-rr-item-reason",`${at.beforeSummary||"—"} → ${at.afterSummary||"—"}`)),at.reason&&gt.appendChild(W(L,"div","lv-rr-item-reason",at.reason)),S.appendChild(gt)}z.appendChild(S),dt.appendChild(z)}if(R?.onCommit||R?.onRollback){let z=W(L,"div","lv-rr-actions");if(R.onRollback){let S=W(L,"button","lv-rr-btn lv-rr-btn--rollback",R.rollbackLabel||"一键回滚");S.type="button",S.disabled=!$.rollbackReady,S.addEventListener("click",()=>R.onRollback?.($)),z.appendChild(S)}if(R.onCommit){let S=W(L,"button","lv-rr-btn lv-rr-btn--primary lv-rr-btn--commit",R.commitLabel||"确认执行");S.type="button",S.addEventListener("click",()=>R.onCommit?.($)),z.appendChild(S)}dt.appendChild(z)}return dt}var Qe=`
.lv-conflict-tab {
    border: 1px solid var(--lv-lp-border, rgba(15, 23, 42, 0.1));
    background: var(--lv-lp-panel-bg, #f8fafc);
    color: var(--lv-lp-text-sub, #64748b);
    padding: 4px 10px;
    border-radius: 7px;
    font-size: 11.5px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
}
.lv-conflict-tab.active {
    background: var(--lv-lp-accent-soft, rgba(37, 99, 235, 0.1));
    color: var(--lv-lp-accent, #2563eb);
    border-color: var(--lv-lp-accent, #2563eb);
}
.lv-reconcile-stat-chip {
    font-size: 11px;
    padding: 2px 7px;
    border-radius: 6px;
    background: var(--lv-lp-panel-bg, #f8fafc);
    border: 1px solid var(--lv-lp-border, rgba(15, 23, 42, 0.08));
}
.lv-reconcile-filter-chip {
    border: 1px solid var(--lv-lp-border, rgba(15, 23, 42, 0.12));
    background: var(--lv-lp-card-bg, #ffffff);
    color: var(--lv-lp-text-sub, #64748b);
    padding: 4px 9px;
    border-radius: 6px;
    font-size: 11px;
    cursor: pointer;
}
.lv-reconcile-filter-chip.active {
    background: var(--lv-lp-accent-soft, rgba(37, 99, 235, 0.1));
    color: var(--lv-lp-accent, #2563eb);
    border-color: var(--lv-lp-accent, #2563eb);
    font-weight: 700;
}
.lv-diff-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
}
.lv-diff-grid > * {
    min-width: 0;
}
@media (max-width: 680px) {
    .lv-diff-grid { grid-template-columns: 1fr !important; }
}
.lv-dup-group-card {
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
}
.lv-dup-group-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
    min-width: 0;
    max-width: 100%;
}
.lv-dup-group-title {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: 1 1 240px;
    min-width: 0;
    max-width: 100%;
    overflow: hidden;
}
.lv-dup-group-title > span {
    flex-shrink: 0;
}
.lv-dup-group-title > span:first-child {
    flex-shrink: 1;
}
.lv-dup-group-actions {
    display: flex;
    gap: 4px;
    align-items: center;
    flex-wrap: wrap;
    flex-shrink: 1;
    min-width: 0;
    max-width: 100%;
}
@media (max-width: 480px) {
    .lv-dup-group-head {
        align-items: flex-start;
    }
    .lv-dup-group-title {
        flex: 1 1 100%;
        flex-wrap: wrap;
        overflow: visible;
    }
    .lv-dup-group-title > span {
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    .lv-dup-group-actions {
        width: 100%;
        justify-content: flex-start;
    }
    .lv-dup-group-actions .lv-qw-tag-chip {
        max-width: 100%;
    }
}
`;function Te(y){let R=y.window,L=y.document,$=y.Date||globalThis.Date,it=y.fetch,dt=y.CustomEvent,At=y.navigator,Ht=y.PROTOCOL_VERSION??210,m=y.escapeHtml,Bt=y.withDocLock,_=y.lvNotify,Gt=y.getReconciliationWhitelist,te=y.saveReconciliationWhitelist,Wt=y.addReconciliationWhitelist,Ft=y.removeReconciliationWhitelist,ee=y.isReconciliationWhitelisted,St=y.formatSyTimestamp,Nt=y.formatBlockType,Kt=y.isBenignHomonymTitle,qt=()=>y.getLvAiJudge(),zt=new Proxy({},{get(e,t){let i=qt(),r=i?.[t];return typeof r=="function"?r.bind(i):r}}),z=y.hapticFeedback,S=y.lvKernelPost,It=y.createSafeAbortController,at=(...e)=>y.mountLvAiThinkingCard(...e),gt=y.listOpenNotebooks,yt=y.resolveDailyNotebookId,ve=y.openDocumentById,Be=y.openBlockById,Ie=y.findOrCreateTodayDailyNoteDocId,ye=y.showDocTreeNativeMenu,He=y.sanitizeFileNameSegment,Et=y.lvConfirm,me=y.lvPrompt,rt=y.sanitizeLvUserError||((e,t="未知原因")=>String(e?.msg||e?.message||t)),Ne=y.getCurrentOpenDocInfo||(()=>null),ne=(e=new $)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,Y=y.escapeSql||(e=>String(e||"").replace(/'/g,"''")),qe=e=>{let t=String(e||"").trim();if(!t||t==="/")return"/";let i=t.lastIndexOf("/");return i<=0?"/":t.slice(0,i)},oe=async e=>{let t=String(e.box||"").trim(),i=String(e.id||"").trim(),r=String(e.path||"").trim(),a=String(e.hpath||"").trim();if(!t)return 0;let o=async(s,p)=>{if(!p)return 0;try{let f=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE type='d' AND box='${Y(t)}' AND substr(${s},1,${p.length})='${Y(p)}' AND id != '${Y(i)}' LIMIT 1`});if(f&&f.code===0&&Array.isArray(f.data)&&f.data[0]){let d=Number(f.data[0].cnt);return Number.isFinite(d)&&d>0?d:0}}catch{}return 0},l="";if(r){let s=r.endsWith(".sy")?r.slice(0,-3):r.replace(/\/+$/,"");s&&(l=`${s}/`)}if(l){let s=await o("path",l);if(s>0)return s}if(a&&a!=="/"){let s=a.endsWith("/")?a:`${a}/`;return await o("hpath",s)}return 0},ae=async e=>{let t=new Map,i=e.map(a=>String(a||"").trim()).filter(Boolean).slice(0,300);if(i.length===0)return t;let r=i.map(a=>`'${Y(a)}'`).join(",");try{let a=await S("/api/query/sql",{stmt:`SELECT root_id, count(1) as total, sum(case when length(content) > 0 then 1 else 0 end) as blocks, sum(length(content)) as chars, sum(case when type IN ('p','h') and length(content) = 0 then 1 else 0 end) as emptytext FROM blocks WHERE root_id IN (${r}) AND id != root_id AND type != 'd' GROUP BY root_id`});if(a&&a.code===0&&Array.isArray(a.data))for(let o of a.data){let l=String(o?.root_id||"").trim();if(!l)continue;let s=Number(o?.total),p=Number(o?.blocks),f=Number(o?.chars),d=Number(o?.emptytext),x=Number.isFinite(s)&&s>0?s:0,u=Number.isFinite(d)&&d>0?d:0;t.set(l,{blocks:Number.isFinite(p)&&p>0?p:0,chars:Number.isFinite(f)&&f>0?f:0,meaningful:Math.max(0,x-u)})}}catch{}return t},xe=(e,t)=>{let i=!!e?.hasBody,r=!!t?.hasBody;if(i!==r)return i?-1:1;if((t?.childCount||0)!==(e?.childCount||0))return(t?.childCount||0)-(e?.childCount||0);if((t?.bodyChars||0)!==(e?.bodyChars||0))return(t?.bodyChars||0)-(e?.bodyChars||0);if((t?.bodyBlocks||0)!==(e?.bodyBlocks||0))return(t?.bodyBlocks||0)-(e?.bodyBlocks||0);let a=String(e?.created||""),o=String(t?.created||"");return a&&o&&a!==o?a.localeCompare(o):String(e?.id||"").localeCompare(String(t?.id||""))},Dt=e=>!e?.hasBody&&(e?.childCount||0)===0,mt=e=>{let t=String(e||"").trim().replace(/\/+/g,"/").replace(/\/+$/,"");return t?t.startsWith("/")?t:`/${t}`:""},ze=(e,t)=>{let i=t.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!i)return null;let r=i[1],a=i[2],o=i[3],l=d=>{let x="",u=0;for(;u<d.length;){if(d.startsWith("2006",u)){x+=r,u+=4;continue}if(d.startsWith("06",u)){x+=r.slice(-2),u+=2;continue}if(d.startsWith("01",u)){x+=a,u+=2;continue}if(d.startsWith("02",u)){x+=o,u+=2;continue}if(d.startsWith("1",u)&&!/\d/.test(d[u+1]||"")){x+=String(Number(a)),u+=1;continue}if(d.startsWith("2",u)&&!/\d/.test(d[u+1]||"")){x+=String(Number(o)),u+=1;continue}let A=d[u];if(/[A-Za-z]/.test(A))return null;x+=A,u+=1}return x},s=!1,p=e.replace(/\{\{\s*now\s*\|\s*date\s*"([^"]+)"\s*\}\}/g,(d,x)=>{let u=l(String(x));return u===null?(s=!0,""):u});return s||p.includes("{{")||p.includes("}}")?null:mt(p)||null},ft=e=>{if(typeof e=="number")return Number.isSafeInteger(e)&&e>=0?e:null;if(typeof e=="string"&&/^\d+$/.test(e.trim())){let t=Number(e.trim());return Number.isSafeInteger(t)&&t>=0?t:null}return null},Pt=e=>{if(!/^\d{8}$/.test(e))return!1;let t=Number(e.slice(0,4)),i=Number(e.slice(4,6)),r=Number(e.slice(6,8));if(i<1||i>12||r<1||r>31)return!1;let a=new $(t,i-1,r);return a.getFullYear()===t&&a.getMonth()===i-1&&a.getDate()===r},re=e=>{let t=String(e||"").match(/(?:^|\s|:)custom-dailynote-(\d{8})(?:=|\s|\}|$)/);return!t||!t[1]||!Pt(t[1])?null:t[1]},he=(e,t)=>Pt(t)?new RegExp(`(?:^|\\s|:)custom-dailynote-${t}(?:=|\\s|\\}|$)`).test(String(e||"")):!1,we=new Set(["p","h","i","b","c"]),Pe=e=>{let t=String(e||"").trim();if(!t)return"";let i=t.indexOf("{{"),r=i>=0?t.slice(0,i):t;return mt(r)},ie=async e=>{let t=new Map;for(let i of Array.from(new Set(e.filter(Boolean))))try{let r=await S("/api/notebook/getNotebookConf",{notebook:i});if(r?.code===0){let a=r.data&&typeof r.data=="object"?r.data:null,o=a?.conf?.dailyNoteSavePath??a?.dailyNoteSavePath;if(typeof o=="string"){let l=Pe(o);l&&t.set(i,l)}}}catch{}return t},ke=(e,t)=>{let i=mt(e);return i?t&&i.toLowerCase().startsWith(`${t.toLowerCase()}/`)?!0:/(?:^|\/)(?:daily\s*note|日记|日记本|journal|diary)\//i.test(i):!1},$e=async(e,t)=>{if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(t))return null;let i=await S("/api/notebook/getNotebookConf",{notebook:e});if(!i||i.code!==0)throw new Error(`读取笔记本配置失败(code=${String(i?.code??"unknown")})`);let r=i.data&&typeof i.data=="object"?i.data:null,a=r?.conf?.dailyNoteSavePath??r?.dailyNoteSavePath;if(typeof a!="string"||!a.trim())return null;let o=a.trim(),l=null;if(t===ne()){let p=await S("/api/template/renderSprig",{template:o});if(p&&p.code===0&&typeof p.data=="string"){let f=p.data.trim();if(f.startsWith("/")&&!f.includes("{{")&&!f.includes("}}")){let d=mt(f);if(d)return d}}else p&&typeof p.code=="number"&&p.code!==0&&(l=p.code)}let s=ze(o,t);if(s)return s;if(l!==null)throw new Error(`渲染日记路径模板失败(code=${l})`);return null};try{y.ensureStyles?.(),y.injectChunkStyles?.("lv-kit-reconcile",Qe),y.injectChunkStyles?.("lv-kit-reconcile-report",jt)}catch{}let _e=e=>{let t=y.getCompassChunkSync?.();if(t&&typeof t.mountQuickModal=="function")return t.mountQuickModal(e);throw new Error("[lv-kit-reconcile] lv-kit-compass mountQuickModal unavailable")};function le(e,t){if(e===t)return 1;let i=e.length,r=t.length;if(i===0||r===0)return 0;let a=new Set;for(let l=0;l<i-1;l++)a.add(e.slice(l,l+2));let o=0;for(let l=0;l<r-1;l++)a.has(t.slice(l,l+2))&&o++;return 2*o/(Math.max(1,i-1)+Math.max(1,r-1))}function Ce(e,t){let i=e.match(/[\u4e00-\u9fa5]|[\w]+|[^\s\w\u4e00-\u9fa5]|\s+/g)||[e],r=t.match(/[\u4e00-\u9fa5]|[\w]+|[^\s\w\u4e00-\u9fa5]|\s+/g)||[t],a=160,o=i.slice(0,a),l=r.slice(0,a),s=Array.from({length:o.length+1},()=>new Array(l.length+1).fill(0));for(let c=1;c<=o.length;c++){let h=s[c],N=s[c-1],E=o[c-1]||"";for(let v=1;v<=l.length;v++){let b=l[v-1]||"";E===b?h[v]=(N[v-1]||0)+1:h[v]=Math.max(N[v]||0,h[v-1]||0)}}let p=o.length,f=l.length,d=[],x=[];for(;p>0||f>0;){let c=o[p-1]||"",h=l[f-1]||"",N=s[p],E=s[p-1];p>0&&f>0&&c===h?(d.push(m(c)),x.push(m(h)),p--,f--):f>0&&(p===0||(N?.[f-1]??0)>=(E?.[f]??0))?(x.push(`<ins style="background:rgba(16,185,129,0.22);color:#059669;text-decoration:none;border-radius:2px;padding:0 2px;font-weight:600;">${m(h)}</ins>`),f--):p>0&&(f===0||(N?.[f-1]??0)<(E?.[f]??0))&&(d.push(`<del style="background:rgba(239,68,68,0.2);color:#ef4444;text-decoration:none;border-radius:2px;padding:0 2px;font-weight:600;">${m(c)}</del>`),p--)}let u=d.reverse().join("").replace(/<\/del><del[^>]*>/g,""),A=x.reverse().join("").replace(/<\/ins><ins[^>]*>/g,"");return{htmlA:u,htmlB:A}}function se(e,t){let i=e.length,r=t.length,a=e.map(v=>v.content.replace(/\s+/g," ").trim()),o=t.map(v=>v.content.replace(/\s+/g," ").trim()),l=Array.from({length:i+1},()=>new Array(r+1).fill(0));for(let v=1;v<=i;v++){let b=l[v],M=l[v-1],O=a[v-1]||"";for(let T=1;T<=r;T++){let q=o[T-1]||"";O===q||le(O,q)>=.4?b[T]=(M[T-1]||0)+1:b[T]=Math.max(M[T]||0,b[T-1]||0)}}let s=i,p=r,f=[],d=0,x=0,u=0,A=0,c=0;for(;s>0||p>0;){let v=e[s-1],b=t[p-1],M=a[s-1]||"",O=o[p-1]||"",T=l[s],q=l[s-1];if(s>0&&p>0&&v&&b&&M===O)f.push({type:"identical",blockA:v,blockB:b}),d++,s--,p--;else if(s>0&&p>0&&v&&b&&le(M,O)>=.4){let nt=Ce(v.content,b.content);f.push({type:"diff",blockA:{id:v.id,content:v.content,type:v.type,diffHtml:nt.htmlA},blockB:{id:b.id,content:b.content,type:b.type,diffHtml:nt.htmlB}}),s--,p--}else p>0&&(s===0||(T?.[p-1]??0)>=(q?.[p]??0))?(b&&(f.push({type:"unique_b",blockB:b}),u++,c+=b.content.length),p--):s>0&&(p===0||(T?.[p-1]??0)<(q?.[p]??0))&&(v&&(f.push({type:"unique_a",blockA:v}),x++,A+=v.content.length),s--)}let h=f.reverse(),N=i+r,E=N>0?Math.min(100,Math.round(d*2/N*100)):100;return{totalBlocksA:i,totalBlocksB:r,identicalCount:d,uniqueCountA:x,uniqueCountB:u,uniqueWordsA:A,uniqueWordsB:c,similarityPercent:E,rows:h}}async function Oe(e,t,i=!1){if(t?.aborted)return"";if(!i)try{let r=typeof R<"u"?R.__LV_AI_HUB__:null;if(r&&typeof r.runTask=="function"){let a=await r.runTask({requestId:`nk-${$.now()}`,generationNonce:1,sourcePlugin:"lv-notice-kit",capability:"L3",taskType:"summary",promptId:"notice-advisor",promptVersion:1,context:{focusBlockContent:e},piiPolicy:"standard",allowFreePool:!1,signal:t||new AbortController().signal}),o=Array.isArray(a?.blocks)?a.blocks.find(l=>l.type==="markdown"):null;if(o?.text)return String(o.text).trim()}}catch{}if(t?.aborted||typeof it!="function")return"";try{let r=await it("/api/ai/editor/chat",{method:"POST",headers:{"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify({taskID:`lv-nk-${$.now()}`,ids:[],history:[],input:e,action:"chat"}),signal:t});if(t?.aborted)return"";if(r.status===404||r.status===405){let l=await S("/api/ai/chat",{prompt:e});return l.code===0&&typeof l.data=="string"?l.data.trim():l.code===0&&l.data?.content?String(l.data.content).trim():""}if(!r.ok)return"";if((r.headers?.get?.("Content-Type")||"").includes("text/event-stream")&&r.body&&typeof r.body.getReader=="function"){let l=r.body.getReader(),s=new TextDecoder("utf-8"),p="",f="",d="";for(;;){let{done:x,value:u}=await l.read();if(x)break;p+=s.decode(u,{stream:!0});let A=p.split(/\r?\n/);p=A.pop()||"";for(let c of A){let h=c.trim();if(h.startsWith("event:"))f=h.slice(6).trim();else if(h.startsWith("data:"))try{let N=JSON.parse(h.slice(5).trim());(!f||f==="content")&&N?.token&&(d+=String(N.token))}catch{}}}return d.trim()}let o=typeof r.text=="function"?await r.text():"";if(!o)return"";try{let l=JSON.parse(o);if(l?.code===0&&typeof l.data=="string")return l.data.trim();if(l?.code===0&&l.data?.content)return String(l.data.content).trim()}catch{}return o.trim()}catch{return""}}let F={async scanConflictDocs(){try{let t=await S("/api/query/sql",{stmt:"SELECT id, root_id, box, hpath, path, content, updated, length FROM blocks WHERE type='d' AND (content LIKE '%(冲突%' OR content LIKE '%_conflict_%' OR content LIKE '%conflict%') ORDER BY updated DESC LIMIT 50"});if(t.code===0&&Array.isArray(t.data)){let i=[];for(let o of t.data){let l=String(o.id||o.root_id),s=String(o.box||""),p=String(o.hpath||""),f=String(o.path||""),d=String(o.content||""),x=String(o.updated||""),u=Number(o.length)||0,A=d.replace(/\s*[\(_（](?:冲突|conflict)[^\)）]*[\)）]/gi,"").replace(/_conflict_\w+/gi,"").replace(/_conflict/gi,"").trim(),c,h,N,E,v;if(A&&A!==d)try{let M=`SELECT id, box, hpath, content, updated, length FROM blocks WHERE type='d' AND content='${A.replace(/'/g,"''")}' AND id != '${l.replace(/'/g,"''")}' LIMIT 1`,O=await S("/api/query/sql",{stmt:M});if(O.code===0&&Array.isArray(O.data)&&O.data[0]?.id){let T=O.data[0];c=String(T.id),h=String(T.content||A),N=String(T.hpath||""),E=Number(T.length)||0,v=String(T.updated||"")}}catch{}let b=await oe({id:l,box:s,hpath:p,path:f});i.push({id:l,box:s,hpath:p,path:f,title:d,updated:x,length:u,childCount:b,baseDocId:c,baseDocTitle:h,baseDocHPath:N,baseDocLength:E,baseDocUpdated:v})}let r=[];for(let o of i)r.push(o.id),o.baseDocId&&r.push(o.baseDocId);let a=await ae(r);for(let o of i){let l=a.get(o.id);o.bodyBlocks=l?.blocks||0,o.bodyChars=l?.chars||0,o.hasBody=(l?.meaningful||0)>0,o.length=o.bodyChars,o.baseDocId&&(o.baseDocLength=a.get(o.baseDocId)?.chars||0)}return i}}catch{}return[]},async scanDuplicateDocTitles(e=40){try{let i=`
                SELECT content as title, count(1) as cnt, group_concat(id, '|||') as ids, group_concat(box, '|||') as boxes, group_concat(hpath, '|||') as paths, group_concat(path, '|||') as docpaths, group_concat(updated, '|||') as updateds, group_concat(created, '|||') as createds, group_concat(length, '|||') as lengths
                FROM blocks
                WHERE type='d' AND content != ''
                GROUP BY content
                HAVING count(1) > 1
                ORDER BY cnt DESC, max(updated) DESC
                LIMIT ${Math.min(200,Math.max(1,Math.trunc(Number(e)||40)))}
            `,r=await S("/api/query/sql",{stmt:i});if(r.code===0&&Array.isArray(r.data)){let a=[];for(let s of r.data){let p=String(s.ids||"").split("|||").filter(Boolean);a.push(...p)}let o=await ae(a),l=[];for(let s of r.data){let p=String(s.title),f=String(s.ids||"").split("|||"),d=String(s.boxes||"").split("|||"),x=String(s.paths||"").split("|||"),u=String(s.docpaths||"").split("|||"),A=String(s.updateds||"").split("|||"),c=String(s.createds||"").split("|||"),h=String(s.lengths||"").split("|||").map(v=>Number(v)||0),N=f.map((v,b)=>{let M=o.get(v)||{blocks:0,chars:0,meaningful:0};return{id:v,box:d[b]||"",hpath:x[b]||"",path:u[b]||"",updated:A[b]||"",created:c[b]||"",length:h[b]||0,bodyBlocks:M.blocks,bodyChars:M.chars,hasBody:M.meaningful>0,childCount:0}});await Promise.all(N.map(async v=>{v.childCount=await oe(v)}));let E=new Map;for(let v of N){let b=qe(v.hpath),M=`${v.box||""}::${b}`,O=E.get(M)||{parentPath:b,docs:[]};O.docs.push(v),E.set(M,O)}for(let{parentPath:v,docs:b}of E.values()){if(b.length<2)continue;b.sort(xe);let M=b[0]?.id||"",O=new Map;for(let st of b){let Lt=String(st.hpath||"").trim().toLowerCase();if(!Lt)continue;let vt=`${st.box||""}::${Lt}`;O.set(vt,(O.get(vt)||0)+1)}let T=Array.from(O.values()).some(st=>st>1),q=!T&&Kt(p),nt=ee(p),tt=b.some(st=>Dt(st)),ot=T||!q&&b.length>1;l.push({title:p,parentPath:v,count:b.length,docs:b,recommendedKeepId:M,isBenign:q,hasSameHPathCollision:T,isContentDivergent:!1,divergenceReason:void 0,isIgnored:nt,hasEmptyShell:tt,isSuspectedFork:ot})}}try{let s=await S("/api/query/sql",{stmt:"SELECT a.block_id as id, a.name as name, a.value as value, b.box as box, b.hpath as hpath, b.path as docpath, b.content as title, b.updated as updated, b.created as created, b.length as length FROM attributes a LEFT JOIN blocks b ON b.id = a.block_id WHERE a.name LIKE 'custom-dailynote%' LIMIT 2000"});if(s&&s.code===0&&Array.isArray(s.data)){let p=new Set;for(let d of l)for(let x of d.docs)p.add(String(x.id));let f=new Map;for(let d of s.data){let x=String(d?.id||"").trim(),u=String(d?.box||"").trim();if(!x||!u)continue;let A=String(d?.name||""),c=String(d?.value||""),h=A.match(/custom-dailynote[-_]?(\d{8})/i),N=c.match(/(\d{4})-?(\d{2})-?(\d{2})/),E=h?.[1]||(N?`${N[1]}${N[2]}${N[3]}`:"");if(!/^\d{8}$/.test(E))continue;let v=`${u}::${E}`,b=f.get(v)||{date8:E,box:u,docs:[],seen:new Set};b.seen.has(x)||(b.seen.add(x),b.docs.push({id:x,box:u,hpath:String(d?.hpath||""),path:String(d?.docpath||""),updated:String(d?.updated||""),created:String(d?.created||""),length:Number(d?.length)||0,title:String(d?.title||"")}),f.set(v,b))}for(let d of f.values()){if(d.docs.length<2||d.docs.every(c=>p.has(c.id)))continue;let x=await ae(d.docs.map(c=>c.id));for(let c of d.docs){let h=x.get(c.id)||{blocks:0,chars:0,meaningful:0};c.bodyBlocks=h.blocks,c.bodyChars=h.chars,c.hasBody=h.meaningful>0,c.childCount=await oe(c)}d.docs.sort(xe);let u=(()=>{let c=new Map;for(let h of d.docs)c.set(String(h.hpath||"").toLowerCase(),(c.get(String(h.hpath||"").toLowerCase())||0)+1);return Array.from(c.values()).some(h=>h>1)})(),A=`${d.date8.slice(0,4)}-${d.date8.slice(4,6)}-${d.date8.slice(6,8)}`;l.push({title:`${A} 同日重复`,parentPath:"按 custom-dailynote 日期",dateKey:d.date8,sameDayGroup:!0,count:d.docs.length,docs:d.docs,recommendedKeepId:d.docs[0]?.id||"",isBenign:!1,hasSameHPathCollision:u,isContentDivergent:!1,divergenceReason:void 0,isIgnored:!1,hasEmptyShell:d.docs.some(c=>Dt(c)),isSuspectedFork:!0})}}}catch{}return l.sort((s,p)=>p.count-s.count||String(p.docs[0]?.updated||"").localeCompare(String(s.docs[0]?.updated||""))),l}}catch{}return[]},async listChildDocs(e){let t=String(e?.box||"").trim(),i=String(e?.id||"").trim(),r=String(e?.path||"").trim(),a=String(e?.hpath||"").trim();if(!t)return[];let o="hpath",l="";if(r){let s=r.endsWith(".sy")?r.slice(0,-3):r.replace(/\/+$/,"");s&&(o="path",l=`${s}/`)}if(!l&&a&&a!=="/"&&(o="hpath",l=a.endsWith("/")?a:`${a}/`),!l)return[];try{let s=await S("/api/query/sql",{stmt:`SELECT id, content FROM blocks WHERE type='d' AND box='${Y(t)}' AND substr(${o},1,${l.length})='${Y(l)}' AND id != '${Y(i)}' ORDER BY hpath ASC LIMIT 100`});if(s&&s.code===0&&Array.isArray(s.data))return s.data.map(p=>({id:String(p?.id||""),title:String(p?.content||"")})).filter(p=>p.id)}catch{}return[]},async getDocPreviewSnippet(e,t=140){if(!e)return"";try{let i=`SELECT content FROM blocks WHERE root_id = '${e.replace(/'/g,"''")}' AND (type='p' OR type='h' OR type='i') AND content != '' ORDER BY sort ASC LIMIT 2`,r=await S("/api/query/sql",{stmt:i});if(r.code===0&&Array.isArray(r.data)&&r.data.length>0){let a=r.data.map(o=>String(o.content||"").replace(/[\r\n\t\s]+/g," ").trim()).filter(Boolean).join(" ");return a.length>t?a.slice(0,t)+"…":a}}catch{}return""},async getDocContentBlocks(e,t=200){if(!e)return[];try{let i=`SELECT id, content, type FROM blocks WHERE root_id = '${e.replace(/'/g,"''")}' AND type IN ('p', 'h', 'b', 'i', 'c', 't', 'm', 'q') AND content != '' ORDER BY sort ASC LIMIT ${t}`,r=await S("/api/query/sql",{stmt:i});if(r.code===0&&Array.isArray(r.data))return r.data.map(a=>({id:String(a.id),content:String(a.content||"").replace(/[\r\n\t]+/g," ").trim(),type:String(a.type||"p")})).filter(a=>a.content.length>0)}catch{}return[]},computeBlockDiff(e,t){return se(e,t)},async scanDocDuplicateBlocks(e,t=6){if(!e)return[];try{let i=Math.min(1e4,Math.max(1,Math.trunc(Number(t)||6))),r=`
                SELECT content, type, count(1) as cnt, group_concat(id, '|||') as ids
                FROM blocks
                WHERE root_id = '${e.replace(/'/g,"''")}' AND type IN ('p', 'h', 'b', 'i', 'c') AND length(content) >= ${i}
                GROUP BY content
                HAVING count(1) > 1
                ORDER BY cnt DESC
                LIMIT 40
            `,a=await S("/api/query/sql",{stmt:r});if(a.code===0&&Array.isArray(a.data))return a.data.map(o=>({content:String(o.content),type:String(o.type||"p"),count:Number(o.cnt),blockIds:String(o.ids||"").split("|||").filter(Boolean)}))}catch{}return[]},async deduplicateDocBlocks(e,t=6,i){let r=0,a=0;try{if(Array.isArray(i)&&i.length>1){let l=i.slice(1);for(let s of l)(await S("/api/block/deleteBlock",{id:s})).code===0&&r++;return{removedCount:r,cleanGroups:1}}let o=await this.scanDocDuplicateBlocks(e,t);for(let l of o)if(l.blockIds.length>1){a++;let s=l.blockIds.slice(1);for(let p of s)(await S("/api/block/deleteBlock",{id:p})).code===0&&r++}}catch{}return{removedCount:r,cleanGroups:a}},async safeRemoveDocToRecycle(e,t){if(!e)return!1;try{let i=await S("/api/block/getBlockInfo",{id:e});if(i?.code!==0||!i?.data)return!1;let r=i.data.box||t,a=i.data.path||`/${e}.sy`;return!r||!a?!1:(await S("/api/filetree/removeDoc",{notebook:r,path:a}))?.code===0?!0:(await S("/api/filetree/removeDocByID",{id:e,notebook:r}))?.code===0}catch{return!1}},async deduplicateDailyLifeLogs(e,t=!1){let i=0,r=0,a=[],o=(e||(()=>{let M=new $;return`${M.getFullYear()}${String(M.getMonth()+1).padStart(2,"0")}${String(M.getDate()).padStart(2,"0")}`})()).replace(/\D/g,"").slice(0,8);if(!Pt(o))throw new Error("无效的日记去重日期");let l=await yt();if(!l)throw new Error("无法确定主日记本，已中止日记流水去重");let s=`${o.slice(0,4)}-${o.slice(4,6)}-${o.slice(6,8)}`,p=await $e(l,s),f=Y(l),d=p?`(ial LIKE '%custom-dailynote-${o}%' OR hpath='${Y(p)}')`:`ial LIKE '%custom-dailynote-${o}%'`,x=await S("/api/query/sql",{stmt:`SELECT id, box, hpath, ial FROM blocks WHERE type='d' AND box='${f}' AND ${d} LIMIT 20`});if(!x||x.code!==0||!Array.isArray(x.data))throw new Error(`核实目标日记文档失败(code=${String(x?.code??"unknown")})`);let u=await S("/api/query/sql",{stmt:`SELECT block_id FROM attributes WHERE name = 'custom-dailynote-${o}' LIMIT 20`});if(!u||u.code!==0||!Array.isArray(u.data))throw new Error(`核实目标日记属性键失败(code=${String(u?.code??"unknown")})`);let A=new Set(u.data.map(M=>String(M?.block_id||"").trim()).filter(Boolean)),c=new Map;for(let M of x.data){if(!M||typeof M!="object")continue;let O=String(M.id||"").trim(),T=String(M.box||"").trim();if(!O||T!==l)continue;let q=typeof M.ial=="string"?M.ial:M.ial&&typeof M.ial=="object"?JSON.stringify(M.ial):String(M.ial||""),nt=mt(String(M.hpath||""));(he(q,o)||A.has(O)||p!==null&&nt===p)&&c.set(O,M)}let h=Array.from(c.keys());if(h.length===0)return{removedCount:0,duplicateGroups:0,details:[]};if(h.length>1)throw new Error(`检测到 ${h.length} 篇重复命中的目标日记文档，存在歧义，已中止流水去重`);let N=h[0],E=`
            SELECT DISTINCT b.id, b.root_id, b.content, b.created
            FROM attributes a
            JOIN blocks b ON a.block_id = b.id
            WHERE b.root_id = '${Y(N)}'
              AND b.box = '${f}'
              AND (a.name = 'custom-lifelog-type' OR a.name = 'custom-lv-lifelog')
              AND (b.created LIKE '${o}%' OR a.value LIKE '%${o}%' OR b.ial LIKE '%${s}%' OR b.ial LIKE '%${o}%')
            ORDER BY b.created ASC
            LIMIT 2000
        `,v=await S("/api/query/sql",{stmt:E});if(!v||v.code!==0||!Array.isArray(v.data))throw new Error(`查询日记重复流水失败(code=${String(v?.code??"unknown")})`);let b=new Map;for(let M of v.data){if(!M||typeof M!="object"||String(M.root_id||"")!==N)continue;let O=String(M.id||"").trim(),T=String(M.content||"").replace(/[\r\n\t\s]+/g," ").trim();if(!O||!T)continue;let q=`${N}:::${T}`,nt=b.get(q)||[];nt.push({id:O,content:T}),b.set(q,nt)}for(let[M,O]of b.entries())if(O.length>1){r++;let T=O[0]?.content.slice(0,24)||"记事";if(a.push(`「${T}…」重复 ${O.length} 次`),!t){let q=O.slice(1);for(let nt of q){let tt=await S("/api/block/deleteBlock",{id:nt.id});tt&&tt.code===0&&i++}}}return{removedCount:i,duplicateGroups:r,details:a}},async findDuplicateClips(){try{let t=await S("/api/query/sql",{stmt:`
                SELECT a.value as url, count(1) as cnt, group_concat(b.id, '|||') as doc_ids, group_concat(b.content, '|||') as titles, group_concat(b.box, '|||') as boxes, group_concat(b.hpath, '|||') as paths, group_concat(b.updated, '|||') as updateds
                FROM attributes a
                JOIN blocks b ON a.block_id = b.id
                WHERE a.name = 'custom-clip-url' AND a.value != ''
                GROUP BY a.value
                HAVING count(1) > 1
                LIMIT 50
            `});if(t.code===0&&Array.isArray(t.data))return t.data.map(i=>{let r=String(i.doc_ids||"").split("|||"),a=String(i.titles||"").split("|||"),o=String(i.boxes||"").split("|||"),l=String(i.paths||"").split("|||"),s=String(i.updateds||"").split("|||"),p=r.map((f,d)=>({id:f,title:a[d]||"未命名文档",box:o[d]||"",hpath:l[d]||"",updated:s[d]||""}));return{url:String(i.url),count:Number(i.cnt),docIds:r.filter(Boolean),docs:p}})}catch{}return[]},async scanOrphanDailyNotes(){let e=[],t=await yt();if(!t)throw new Error("无法确定主日记本，已中止孤立日记扫描");let i=await gt(),r=new Map(i.map(u=>[u.id,u.name])),a=Y(t),o=await ie([t,...i.map(u=>u.id)]),l=new Set(["%/daily note/%","%/日记/%","%/日记本/%","%/journal/%","%/diary/%"]);for(let u of o.values())u&&u!=="/"&&l.add(`${u}/%`);let p=`
            SELECT id, box, hpath, ial, updated, length
            FROM blocks
            WHERE type='d'
              AND (ial LIKE '%custom-dailynote-%' OR ${Array.from(l).map(u=>`hpath LIKE '${Y(u)}'`).join(" OR ")})
              AND box != '${a}'
            ORDER BY updated DESC
            LIMIT 100
        `,f=await S("/api/query/sql",{stmt:p});if(!f||f.code!==0||!Array.isArray(f.data))throw new Error(`查询孤立日记失败(code=${String(f?.code??"unknown")})`);let d=new Map,x=async(u,A)=>{let c=`${u}::${A}`;if(d.has(c))return d.get(c)??null;let h=await $e(u,A);return d.set(c,h),h};for(let u of f.data){if(!u||typeof u!="object")continue;let A=String(u.box||"").trim(),c=String(u.id||"").trim();if(!c||!A||A===t)continue;let h=typeof u.ial=="string"?u.ial:u.ial&&typeof u.ial=="object"?JSON.stringify(u.ial):String(u.ial||""),N=String(u.hpath||""),E="",v=re(h);if(v)E=`${v.slice(0,4)}-${v.slice(4,6)}-${v.slice(6,8)}`;else{let I=await S("/api/query/sql",{stmt:`SELECT name FROM attributes WHERE block_id='${Y(c)}' AND name LIKE 'custom-dailynote-%' LIMIT 10`});if(!I||I.code!==0||!Array.isArray(I.data))throw new Error(`核验孤立日记属性失败(code=${String(I?.code??"unknown")})`);for(let J of I.data){let Z=String(J?.name||"").trim().match(/^custom-dailynote-(\d{8})$/);if(Z&&Z[1]&&Pt(Z[1])){E=`${Z[1].slice(0,4)}-${Z[1].slice(4,6)}-${Z[1].slice(6,8)}`;break}}if(!E){let J=N.match(/(\d{4}[-/]\d{2}[-/]\d{2})/);if(J&&J[1]){let j=J[1].replace(/\//g,"-"),Z=j.replace(/-/g,"");if(Pt(Z)){let G=await x(A,j);G!==null&&mt(N)===G&&(E=j)}}}}if(!E)continue;let b=E.replace(/-/g,""),M,O,T=await x(t,E),q=T?`(ial LIKE '%custom-dailynote-${b}%' OR hpath='${Y(T)}')`:`ial LIKE '%custom-dailynote-${b}%'`,nt=await S("/api/query/sql",{stmt:`SELECT id, box, length, ial, hpath FROM blocks WHERE type='d' AND box='${a}' AND ${q} LIMIT 20`});if(!nt||nt.code!==0||!Array.isArray(nt.data))throw new Error(`查询主日记失败(code=${String(nt?.code??"unknown")})`);let tt=await S("/api/query/sql",{stmt:`SELECT block_id FROM attributes WHERE name = 'custom-dailynote-${b}' LIMIT 20`});if(!tt||tt.code!==0||!Array.isArray(tt.data))throw new Error(`核验主日记属性失败(code=${String(tt?.code??"unknown")})`);let ot=new Set(tt.data.map(I=>String(I?.block_id||"").trim()).filter(Boolean)),st=nt.data.filter(I=>{if(!I||typeof I!="object"||!I.id||I.box!==void 0&&String(I.box||"")!==t)return!1;let J=String(I.id).trim(),j=typeof I.ial=="string"?I.ial:I.ial&&typeof I.ial=="object"?JSON.stringify(I.ial):String(I.ial||""),Z=mt(String(I.hpath||""));return he(j,b)||ot.has(J)||T!==null&&Z===T});if(st.length>1)throw new Error(`主日记本存在 ${st.length} 篇重复命中的 ${E} 日记，存在歧义`);let Lt=st[0];Lt?.id&&(M=String(Lt.id),O=ft(Lt.length)??0);let vt=await this.getDocPreviewSnippet(c,120),pt=ft(u.length);if(pt===null)throw new Error(`孤立日记长度字段非法: ${c}`);let et=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${Y(c)}' AND type IN ('p','h','i','b','c') AND length(content) > 0 LIMIT 1`});if(!et||et.code!==0||!Array.isArray(et.data)||et.data.length===0)throw new Error(`统计孤立日记块数失败(code=${String(et?.code??"unknown")})`);let xt=ft(et.data[0]?.cnt);if(xt===null)throw new Error("统计孤立日记内容块数返回非法计数");let wt=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${Y(c)}' AND id != '${Y(c)}' AND type != 'd'`});if(!wt||wt.code!==0||!Array.isArray(wt.data)||wt.data.length===0)throw new Error(`统计孤立日记全部子块数失败(code=${String(wt?.code??"unknown")})`);let n=ft(wt.data[0]?.cnt);if(n===null)throw new Error("统计孤立日记全部子块数返回非法计数");let D=pt===0&&xt===0&&n===0;e.push({id:c,box:A,boxName:r.get(A)||"未知笔记本",hpath:N,date:E,length:pt,updated:String(u.updated||""),mainDocId:M,mainDocBox:t,mainDocLength:O,snippet:vt||"(空日记文档，无实质流水)",isEmpty:D,pendingBlocksCount:xt,totalChildBlocksCount:n})}return e},async mergeOrphanDailyNote(e){if(!e)return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立文档 ID 为空"};try{let i=(await this.scanOrphanDailyNotes()).find(c=>c.id===e);if(!i)return{ok:!1,mergedCount:0,recycled:!1,msg:"未找到已核验的孤立日记记录（普通文档或非日记已跳过）"};if(i.isEmpty===!0&&ft(i.length)===0&&ft(i.pendingBlocksCount)===0&&ft(i.totalChildBlocksCount)===0)return await this.safeRemoveDocToRecycle(e,i.box)?(await this.cleanEmptyParentDocTree(e,i.hpath,i.box),{ok:!0,mergedCount:0,recycled:!0,msg:"已安全清理空日记占位文档"}):{ok:!1,mergedCount:0,recycled:!1,msg:"清理空文档失败"};let a=i.mainDocId,o=i.mainDocBox||await yt();if(!a&&o){let c=ne();if(i.date===c){let h=await Ie(o,{strictNotebook:!0,expectedNotebookId:o,expectedYmd:c});h&&(a=h)}else return{ok:!1,mergedCount:0,recycled:!1,msg:`未找到 ${i.date} 对应的主日记文档，为避免跨日错并，暂停合并以保数据绝对安全`}}if(!a)return{ok:!1,mergedCount:0,recycled:!1,msg:"无法定位或创建主日记文档，暂停合并以保数据绝对安全"};let l=await S("/api/query/sql",{stmt:`SELECT id, type, content FROM blocks WHERE root_id='${Y(e)}' AND id != '${Y(e)}' AND type IN ('p','h','i','b','c') AND length(content) > 0 ORDER BY sort ASC LIMIT 2001`});if(!l||l.code!==0||!Array.isArray(l.data))return{ok:!1,mergedCount:0,recycled:!1,msg:`读取孤立日记内容失败，已中止合并（未删除孤立文档）: ${rt(l,"SQL 查询失败")}`};if(l.data.length>2e3)return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立日记子块超过 2000 安全上限，已中止合并（未删除孤立文档）"};let s=[];for(let c of l.data){if(!c||typeof c!="object"||typeof c.id!="string"||!c.id.trim()||typeof c.content!="string")return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立日记块结构异常，已中止合并（未删除孤立文档）"};if(c.type!==void 0&&!we.has(String(c.type)))return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立日记含非可迁移块类型，已中止合并（未删除孤立文档）"};s.push({id:c.id,type:String(c.type||"p"),content:c.content})}let p=ft(i.totalChildBlocksCount);if(p===null||s.length!==p)return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立日记包含表格/超级块/嵌入或空内容子块，无法证明完整迁移，已保留原文档"};if(s.length===0)return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立日记长度非零且未核验到可合并子块，已保守保留原文档（未回收）"};let f=await S("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE root_id='${Y(a)}' AND id != '${Y(a)}' AND type IN ('p','h','i','b','c') LIMIT 2001`});if(!f||f.code!==0||!Array.isArray(f.data))return{ok:!1,mergedCount:0,recycled:!1,msg:`读取主日记内容失败，已中止合并（未删除孤立文档）: ${rt(f,"SQL 查询失败")}`};if(f.data.length>2e3)return{ok:!1,mergedCount:0,recycled:!1,msg:"主日记块数超过 2000 安全上限，已中止合并（未删除孤立文档）"};let d=new Set;for(let c of f.data){if(!c||typeof c!="object"||typeof c.content!="string")return{ok:!1,mergedCount:0,recycled:!1,msg:"主日记块结构异常，已中止合并（未删除孤立文档）"};let h=c.content.replace(/[\r\n\t\s]+/g," ").trim();h&&d.add(h)}let x=[];for(let c of s){let h=c.content.replace(/[\r\n\t\s]+/g," ").trim();h&&(d.has(h)||x.push(c.content))}let u=0;if(x.length>0){let c=x.join(`

`),h=await Bt(a,async()=>await S("/api/block/appendBlock",{parentID:a,data:c,dataType:"markdown"}));if(!h||h.code!==0)return{ok:!1,mergedCount:0,recycled:!1,msg:`追加到主日记失败: ${rt(h,"未知错误")}`};u=x.length}return await this.safeRemoveDocToRecycle(e,i.box)?(await this.cleanEmptyParentDocTree(e,i.hpath,i.box),{ok:!0,mergedCount:u,recycled:!0,msg:`✓ 成功合并 ${u} 条流水至主日记，并已清理孤立文档`}):{ok:!1,mergedCount:u,recycled:!1,msg:`内容已合并至主日记（${u}条），但移入回收站失败（未清理，请手动核查）`}}catch(t){return{ok:!1,mergedCount:0,recycled:!1,msg:`合并异常: ${rt(t,"未知错误")}`}}},async cleanEmptyParentDocTree(e,t,i){let r=mt(t),o=(await ie([i])).get(i)||"";if(ke(r,o))try{let l=r.split("/").filter(Boolean);for(;l.length>1;){l.pop();let s="/"+l.join("/");if(s==="/"||s===""||o&&s===o)break;let p=`SELECT id FROM blocks WHERE box='${i.replace(/'/g,"''")}' AND hpath LIKE '${s.replace(/'/g,"''")}/%' AND id != '${e.replace(/'/g,"''")}' LIMIT 1`,f=await S("/api/query/sql",{stmt:p});if(f.code===0&&Array.isArray(f.data)&&f.data.length===0){let d=await S("/api/query/sql",{stmt:`SELECT id FROM blocks WHERE type='d' AND box='${i.replace(/'/g,"''")}' AND hpath='${s.replace(/'/g,"''")}' LIMIT 1`});d.code===0&&Array.isArray(d.data)&&d.data[0]?.id&&await this.safeRemoveDocToRecycle(String(d.data[0].id),i)}else break}}catch{}},generateAuditReportMarkdown(e){let t=new $,i=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}:${String(t.getSeconds()).padStart(2,"0")}`,r=e.dupDocGroups.reduce((o,l)=>o+l.docs.length,0),a=["# 🐴 小驴生态 · 全思源查重与对账治理审计单",`> 审计时间：${i} · 治理中枢：小驴对账中枢 (lvDeduplicator v2.0)`,"","## 📊 一、 全库对账综述",`- **全库同名文档组**：${e.dupDocGroups.length} 组（共涉及 ${r} 篇文档）`,`- **同步冲突分叉文档**：${e.conflictDocs.length} 篇`,`- **今日日记重复流水**：${e.dupLifeLogState.duplicateGroups} 组`,`- **网页剪藏重复收录**：${e.dupClips.length} 组`,...e.currentDoc?.id?[`- **当前聚焦长文档**：《${e.currentDoc.title}》（发现 ${e.docDupBlocks?.length||0} 组重复内容块）`]:[],"","## 📑 二、 全库同名文档明细"];return e.dupDocGroups.length===0?a.push("✓ 全库文档标题唯一，无任何同名分叉。"):(a.push("| 序号 | 文档标题 | 推荐真身 (Path) | 真身属性 | 候选副本列表 |"),a.push("| :---: | :--- | :--- | :--- | :--- |"),e.dupDocGroups.forEach((o,l)=>{let s=o.docs.find(u=>u.id===o.recommendedKeepId)||o.docs[0],p=o.docs.filter(u=>u.id!==s?.id),f=u=>u?.hasBody?`${u.bodyChars}字正文/${u.bodyBlocks}块`:"无正文",d=`${s?f(s):"-"}${s?.childCount?` · 含${s.childCount}子文档`:""}`,x=p.map(u=>`${u.hpath||"/"+u.id} (${f(u)}${u.childCount?`·含${u.childCount}子文档`:""})`).join("<br>");a.push(`| ${l+1} | 《${o.title}》 | \`${s?.hpath||"/"+s?.id}\` | ${d} | ${x||"无"} |`)})),a.push(""),a.push("## ⚡ 三、 同步冲突与分叉明细"),e.conflictDocs.length===0?a.push("✓ 未检测到带 (冲突) 或 _conflict_ 后缀的同步分叉文档。"):(a.push("| 序号 | 冲突文档标题 | 所在路径 | 字数 | 更新时间 |"),a.push("| :---: | :--- | :--- | :--- | :--- |"),e.conflictDocs.forEach((o,l)=>{a.push(`| ${l+1} | ${o.title} | \`${o.hpath}\` | ${o.length||0} 字 | ${St(o.updated)} |`)})),e.dupClips.length>0&&(a.push(""),a.push("## 🌐 四、 重复网页剪藏明细"),a.push("| 序号 | 目标 URL | 重复收录篇数 | 文档列表 |"),a.push("| :---: | :--- | :---: | :--- |"),e.dupClips.forEach((o,l)=>{let s=(o.docs||[]).map(p=>`《${p.title}》(\`${p.hpath}\`)`).join("<br>");a.push(`| ${l+1} | [${o.url}](${o.url}) | ${o.count} | ${s} |`)})),a.push(""),a.push("---"),a.push("*小驴生态 · 100% 本地原生存储与隐私承诺 · 数据主权完整归您所有*"),a.join(`
`)},async cleanAllEmptyShells(e){let t=0,i=0;try{for(let r of e){let o=r.docs.filter(s=>s.hasBody||(s.childCount||0)>0)[0]?.id||r.recommendedKeepId,l=r.docs.filter(s=>s.id!==o&&Dt(s));if(l.length>0){i++;for(let s of l)await this.safeRemoveDocToRecycle(s.id,s.box)&&t++}}}catch{}return{cleanedCount:t,affectedGroups:i}},async renameDoc(e,t,i){let r=He(t,"",120);if(!e||!r)return{ok:!1,error:"标题或文档 ID 为空"};try{let a=i,o="",l=`SELECT path, box FROM blocks WHERE id='${e.replace(/'/g,"''")}' LIMIT 1`,s=await S("/api/query/sql",{stmt:l});if(s.code===0&&Array.isArray(s.data)&&s.data[0]&&(a=a||s.data[0].box,o=String(s.data[0].path||"")),a||(a=(await S("/api/block/getBlockInfo",{id:e}))?.data?.box),!a)return{ok:!1,error:"无法解析笔记本 ID"};o||(o=`/${e}.sy`),o.endsWith(".sy")||(o+=".sy");let p=await S("/api/filetree/renameDoc",{notebook:a,path:o,title:r});return{ok:p.code===0,error:p.code===0?"":rt(p,"未知错误")}}catch(a){return{ok:!1,error:rt(a,"未知错误")}}},async mergeDocBlocks(e,t,i){if(!e||!t)return{ok:!1,mergedCount:0,recycled:!1,msg:"目标或来源文档 ID 为空"};if(e===t)return{ok:!1,mergedCount:0,recycled:!1,msg:"同一文档无需合并"};try{let r=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${Y(t)}' AND id != '${Y(t)}' AND type != 'd'`});if(!r||r.code!==0||!Array.isArray(r.data)||r.data.length===0)return{ok:!1,mergedCount:0,recycled:!1,msg:`核验来源文档总块数失败，已中止合并（未删除来源文档）: ${rt(r,"SQL 查询失败")}`};let a=ft(r.data[0]?.cnt);if(a===null)return{ok:!1,mergedCount:0,recycled:!1,msg:"来源文档总块数返回非法计数，已中止合并（未删除来源文档）"};if(a>2e3)return{ok:!1,mergedCount:0,recycled:!1,msg:"来源文档块数超过 2000 安全上限，已中止合并（未删除来源文档）"};let o=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${Y(t)}' AND id != '${Y(t)}' AND type != 'd' AND type NOT IN ('p','h','i','b','c')`});if(!o||o.code!==0||!Array.isArray(o.data)||o.data.length===0)return{ok:!1,mergedCount:0,recycled:!1,msg:`核验来源文档块类型失败，已中止合并（未删除来源文档）: ${rt(o,"SQL 查询失败")}`};let l=ft(o.data[0]?.cnt);if(l===null)return{ok:!1,mergedCount:0,recycled:!1,msg:"来源文档未迁移块计数返回非法值，已中止合并（未删除来源文档）"};let s=await S("/api/query/sql",{stmt:`SELECT id, type, content, markdown FROM blocks WHERE root_id='${Y(t)}' AND id != '${Y(t)}' AND type IN ('p','h','i','b','c') AND length(content) > 0 ORDER BY sort ASC LIMIT 2001`});if(!s||s.code!==0||!Array.isArray(s.data))return{ok:!1,mergedCount:0,recycled:!1,msg:`读取来源文档失败，已中止合并（未删除来源文档）: ${rt(s,"SQL 查询失败")}`};if(s.data.length>2e3)return{ok:!1,mergedCount:0,recycled:!1,msg:"来源文档内容块超过 2000 安全上限，已中止合并（未删除来源文档）"};let p=[];for(let c of s.data){if(!c||typeof c!="object"||typeof c.id!="string"||!c.id.trim()||typeof c.type!="string"||!we.has(c.type)||typeof c.content!="string"||c.markdown!==void 0&&c.markdown!==null&&typeof c.markdown!="string")return{ok:!1,mergedCount:0,recycled:!1,msg:"来源文档块字段非法，已中止合并（未删除来源文档）"};p.push({id:c.id,type:c.type,content:c.content,markdown:typeof c.markdown=="string"?c.markdown:void 0})}let f=await S("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE root_id='${Y(e)}' AND id != '${Y(e)}' AND type IN ('p','h','i','b','c') LIMIT 2001`});if(!f||f.code!==0||!Array.isArray(f.data))return{ok:!1,mergedCount:0,recycled:!1,msg:`读取目标文档失败，已中止合并（未删除来源文档）: ${rt(f,"SQL 查询失败")}`};if(f.data.length>2e3)return{ok:!1,mergedCount:0,recycled:!1,msg:"目标文档块数超过 2000 安全上限，已中止合并（未删除来源文档）"};let d=new Set;for(let c of f.data){if(!c||typeof c!="object"||typeof c.content!="string")return{ok:!1,mergedCount:0,recycled:!1,msg:"目标文档块字段非法，已中止合并（未删除来源文档）"};let h=c.content.replace(/[\r\n\t\s]+/g," ").trim();h&&d.add(h)}let x=[];for(let c of p){let h=c.content.replace(/[\r\n\t\s]+/g," ").trim();if(!h||d.has(h))continue;let N="";typeof c.markdown=="string"&&c.markdown.trim()&&(N=c.markdown.replace(/\{:[^}]*\}\s*$/g,"").trim()),N||(N=c.content),x.push(N)}let u=l===0&&a===p.length,A=0;if(x.length>0){let c=x.join(`

`),h=await Bt(e,async()=>await S("/api/block/appendBlock",{parentID:e,data:c,dataType:"markdown"}));if(!h||h.code!==0)return{ok:!1,mergedCount:0,recycled:!1,msg:`追加内容失败: ${rt(h,"未知错误")}`};A=x.length}return i?.recycleSource!==!1?u?await this.safeRemoveDocToRecycle(t,i?.sourceBox)?{ok:!0,mergedCount:A,recycled:!0,msg:A>0?`✓ 成功将 ${A} 处增量段落合并至真身，副本已安全归档`:"✓ 副本内容已完全包含在真身中，无新增段落，已直接归档副本"}:{ok:!1,mergedCount:A,recycled:!1,msg:A>0?`已将 ${A} 处增量段落合并至真身，但移入回收站失败（来源文档未归档，请手动核查）`:"移入回收站失败，来源文档未归档（来源文档仍保留）"}:{ok:A>0,mergedCount:A,recycled:!1,msg:A>0?`已合并 ${A} 处文本段落，但来源文档含表格/超级块/嵌入/空块等未证明完整迁移内容，已保守保留来源文档（未回收）`:"来源文档包含未纳入合并的非文本块或空内容块，未能证明完整迁移，已保守保留来源文档（未回收）"}:{ok:!0,mergedCount:A,recycled:!1,msg:A>0?`✓ 成功将 ${A} 处增量段落合并至真身（来源文档保留）`:"✓ 副本内容已完全包含在真身中（来源文档保留）"}}catch(r){return{ok:!1,mergedCount:0,recycled:!1,msg:`合并异常: ${rt(r,"未知错误")}`}}},async batchMergeOrphanDailyNotes(){let e=await this.scanOrphanDailyNotes(),t=0,i=0;for(let r of e){let a=await this.mergeOrphanDailyNote(r.id);a.ok&&(a.mergedCount>0&&(t+=a.mergedCount),i++)}return{mergedTotal:t,cleanedTotal:i,count:e.length}},async aiSummarizeVaultHealth(e,t){if(t?.signal?.aborted)throw new Error("AI request aborted");let i=e.dupDocGroups.length,r=e.dupDocGroups.filter(c=>c.hasEmptyShell).length,a=e.dupDocGroups.filter(c=>c.isBenign).length,o=e.dupDocGroups.filter(c=>c.isSuspectedFork&&!c.isBenign).length,l=e.conflictDocs.length,s=e.orphanDailyNotes.length,p=l*12+r*4+o*5+s*6,f=Math.max(30,Math.min(100,100-p)),d="good";f>=95?d="excellent":f>=80?d="good":f>=60?d="warning":d="danger";let x=[];l>0&&x.push(`优先治理 ${l} 篇同步冲突分叉，防止跨设备编辑丢失增量`),r>0&&x.push(`一键清理 ${r} 组误建的 0 字空壳，快速净化知识库树`),o>0&&x.push(`对 ${o} 组同目录疑似版本分叉执行【双栏对比与增量合并】`),a>0&&x.push(`已自动智能保护 ${a} 组月份/结构同名，避免误删`),s>0&&x.push(`建议一键将 ${s} 篇插件专属本误建日记无损迁移回主日记`),x.length===0&&x.push("全库文档健康度极佳，无冗余分叉与空壳！");let u="";try{let c=`你是一位知识库架构与数据健康诊断专家。根据以下思源笔记全库对账指标：
- 全库同名文档组：${i} 组（其中合法时间结构 ${a} 组，含 0 字空壳 ${r} 组，疑似分叉 ${o} 组）
- 同步冲突文档：${l} 篇
- 跨笔记本孤立日记：${s} 篇
- 健康评分：${f} 分
请用简练、专业、鼓励性的两句话（不超过80字）向用户给出宏观评价与处置重心：`,h=typeof R<"u"?R.getSharedAiRouter?.()||R.__LV_AI_ROUTER__:null;if(h&&typeof h.chat=="function"){let N=await h.chat({messages:[{role:"user",content:c}],taskType:"summary",signal:t?.signal});if(t?.signal?.aborted)throw new Error("AI request aborted");N.ok&&N.content&&(u=N.content.trim())}!u&&!t?.signal?.aborted&&(u=await Oe(c,t?.signal))}catch(c){if(t?.signal?.aborted)throw c}if(t?.signal?.aborted)throw new Error("AI request aborted");u||(u=f>=90?"全库数据架构基本健康，仅有少量零星空壳或历史分叉，处置后即可达到极简纯净状态。":"检测到多端同步分叉或部分误建空壳，建议优先一键清理 0 字空壳，并对冲突文档执行增量合并。");let A=`
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
                <div style="font-size:24px;font-weight:800;color:${f>=85?"#10b981":f>=70?"#f59e0b":"#ef4444"};">
                    ${f}<span style="font-size:12px;font-weight:600;opacity:.8;">/100分</span>
                </div>
                <div style="flex:1;font-size:11.5px;color:var(--lv-lp-text);line-height:1.5;">
                    <strong>AI 参谋综述：</strong>${m(u)}
                </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;font-size:10.5px;">
                ${x.map(c=>`<span style="padding:2px 8px;border-radius:5px;background:rgba(37,99,235,0.08);color:var(--lv-lp-accent,#2563eb);border:1px solid var(--lv-lp-border);">💡 ${m(c)}</span>`).join("")}
            </div>
        `;return{score:f,level:d,summaryHtml:A,recommendations:x}},async saveAuditReportToHub(e){try{let t=new $,i=`${t.getFullYear()}${String(t.getMonth()+1).padStart(2,"0")}${String(t.getDate()).padStart(2,"0")}`,r=`${String(t.getHours()).padStart(2,"0")}${String(t.getMinutes()).padStart(2,"0")}${String(t.getSeconds()).padStart(2,"0")}`,a=`对账审计报告-${i}-${r}`,l=((await S("/api/notebook/lsNotebooks",{}))?.data?.notebooks||[]).find(p=>!p.closed&&/^(🐴\s*)?小驴(生态|空间|笔记本)/.test(p.name));if(!l?.id)return{ok:!1};let s=await S("/api/filetree/createDocWithMd",{notebook:l.id,path:`/99-生态杂项/${a}`,markdown:e});if(s.code===0&&s.data)return{ok:!0,path:`/99-生态杂项/${a}`,docId:String(s.data)}}catch{}return{ok:!1}},async verifyDocStrictlyEmpty(e){let t=i=>({ok:!1,verifiedEmpty:!1,id:e,box:"",hpath:"",title:"",ial:"",updated:"",length:-1,pendingBlocksCount:-1,totalChildBlocksCount:-1,childDocsCount:-1,reason:i});if(!e)return t("empty_doc_id");try{let i=await S("/api/query/sql",{stmt:`SELECT id, box, hpath, content, ial, length, updated FROM blocks WHERE id='${Y(e)}' AND type='d' LIMIT 1`});if(!i||i.code!==0||!Array.isArray(i.data)||!i.data[0])return t("doc_not_found");let r=i.data[0],a=String(r.box||"").trim(),o=mt(String(r.hpath||""));if(!a||!o||o==="/")return t("ambiguous_root_metadata");let l=String(r.content||"").trim(),s=typeof r.ial=="string"?r.ial:JSON.stringify(r.ial||""),p=String(r.updated||""),f=ft(r.length);if(f===null)return t("invalid_length");let d=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${Y(e)}' AND type IN ('p','h','i','b','c') AND length(content) > 0 LIMIT 1`}),x=d?.code===0&&Array.isArray(d.data)?ft(d.data[0]?.cnt):null;if(x===null)return t("invalid_pending_count");let u=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${Y(e)}' AND id != '${Y(e)}' AND type != 'd'`}),A=u?.code===0&&Array.isArray(u.data)?ft(u.data[0]?.cnt):null;if(A===null)return t("invalid_child_block_count");let c=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE type='d' AND box='${Y(a)}' AND hpath LIKE '${Y(o)}/%' AND id != '${Y(e)}'`}),h=c?.code===0&&Array.isArray(c.data)?ft(c.data[0]?.cnt):null;if(h===null)return t("invalid_child_doc_count");let N=f===0&&x===0&&A===0&&h===0;return{ok:!0,verifiedEmpty:N,id:e,box:a,hpath:o,title:l,ial:s,updated:p,length:f,pendingBlocksCount:x,totalChildBlocksCount:A,childDocsCount:h,reason:N?void 0:"non_empty_content_or_children"}}catch(i){return t(rt(i,"verify_failed"))}},async previewSafeEmptyCleanup(){let e=new $().toISOString(),t=i=>({ok:!i,dryRun:!0,scannedAt:e,candidates:[],emptyDailyCount:0,emptyUntitledCount:0,duplicateLifeLogGroups:0,duplicateLifeLogDetails:[],...i?{error:i}:{}});try{let i=await gt().catch(()=>[]),r=new Map(i.map(E=>[E.id,E.name])),a=await yt().catch(()=>""),o=ne(),l=await ie(i.map(E=>E.id)),s=new Set(["%/daily note/%","%/日记/%","%/日记本/%","%/journal/%","%/diary/%"]);for(let E of l.values())E&&E!=="/"&&s.add(`${E}/%`);let p=Array.from(s).map(E=>`hpath LIKE '${Y(E)}'`).join(" OR "),f=await S("/api/query/sql",{stmt:`SELECT id, box, hpath, content, ial, length, updated FROM blocks WHERE type='d' AND length=0 AND (ial LIKE '%custom-dailynote-%' OR ${p}) ORDER BY updated DESC LIMIT 120`});if(!f||f.code!==0||!Array.isArray(f.data))return t(`查询空日记候选失败(code=${String(f?.code??"unknown")})`);let d=await S("/api/query/sql",{stmt:"SELECT id, box, hpath, content, ial, length, updated FROM blocks WHERE type='d' AND length=0 AND content IN ('未命名文档', '未命名', 'Untitled') ORDER BY updated DESC LIMIT 120"});if(!d||d.code!==0||!Array.isArray(d.data))return t(`查询空未命名文档失败(code=${String(d?.code??"unknown")})`);let x=new Set,u=[],A=[],c=f.data;for(let E of c){let v=String(E?.id||"").trim(),b=String(E?.box||"").trim(),M=mt(String(E?.hpath||"")),O=typeof E?.ial=="string"?E.ial:JSON.stringify(E?.ial||""),T=re(O),q=T?`${T.slice(0,4)}-${T.slice(4,6)}-${T.slice(6,8)}`:"";b&&a&&b===a&&q===o&&A.push(v)}for(let E of c){let v=String(E?.id||"").trim();if(!v||x.has(v))continue;let b=String(E?.box||"").trim(),M=mt(String(E?.hpath||"")),O=typeof E?.ial=="string"?E.ial:JSON.stringify(E?.ial||""),T=re(O),q=T?`${T.slice(0,4)}-${T.slice(4,6)}-${T.slice(6,8)}`:M.match(/(\d{4}-\d{2}-\d{2})/)?.[1]||"",nt=l.get(b)||"";if(!(!!T||!!q&&ke(M,nt))||b&&a&&b===a&&q===o&&A.length<=1)continue;let ot=await this.verifyDocStrictlyEmpty(v);!ot.ok||!ot.verifiedEmpty||(x.add(v),u.push({id:v,box:ot.box,boxName:r.get(ot.box)||"未知笔记本",hpath:ot.hpath,title:ot.title||q||"空日记",kind:"empty_daily",date:q||void 0,updated:ot.updated,verifiedEmpty:!0,length:ot.length,pendingBlocksCount:ot.pendingBlocksCount,totalChildBlocksCount:ot.totalChildBlocksCount,childDocsCount:ot.childDocsCount}))}for(let E of d.data){let v=String(E?.id||"").trim();if(!v||x.has(v))continue;let b=await this.verifyDocStrictlyEmpty(v);!b.ok||!b.verifiedEmpty||(x.add(v),u.push({id:v,box:b.box,boxName:r.get(b.box)||"未知笔记本",hpath:b.hpath,title:b.title||"未命名文档",kind:"empty_untitled",updated:b.updated,verifiedEmpty:!0,length:b.length,pendingBlocksCount:b.pendingBlocksCount,totalChildBlocksCount:b.totalChildBlocksCount,childDocsCount:b.childDocsCount}))}let h=0,N=[];try{let E=await this.deduplicateDailyLifeLogs(void 0,!0);h=E.duplicateGroups||0,N=E.details||[]}catch{}return{ok:!0,dryRun:!0,scannedAt:e,candidates:u,emptyDailyCount:u.filter(E=>E.kind==="empty_daily").length,emptyUntitledCount:u.filter(E=>E.kind==="empty_untitled").length,duplicateLifeLogGroups:h,duplicateLifeLogDetails:N}}catch(i){return t(rt(i,"预览扫描失败"))}},async executeSafeEmptyCleanup(e,t){let i=Array.from(new Set((Array.isArray(e)?e:[]).map(o=>String(o||"").trim()).filter(Boolean)));if(t?.confirmed!==!0)return{ok:!1,requiresConfirmation:!0,recycledIds:[],skippedIds:i,recycledCount:0,msg:"安全拦截：请先通过预览弹窗进行二次确认后再执行清理"};let r=[],a=[];for(let o of i){let l=await this.verifyDocStrictlyEmpty(o);if(!l.ok||!l.verifiedEmpty){a.push(o);continue}await this.safeRemoveDocToRecycle(o,l.box||void 0)?(r.push(o),l.hpath&&l.box&&await this.cleanEmptyParentDocTree(o,l.hpath,l.box)):a.push(o)}return{ok:!0,recycledIds:r,skippedIds:a,recycledCount:r.length,msg:r.length>0?`✓ 已将 ${r.length} 篇严格核验为空的文档移入废纸篓${a.length>0?`（${a.length} 篇已非空或跳过）`:""}`:"未清理任何文档（候选已非空或已被处理）"}}};function Se(){let e="doc-titles",t=[],i=[],r=[],a={removedCount:0,duplicateGroups:0,details:[]},o=[],l=[],s=null,p=[],f="",d=6,x="all",u=!0,A=!1,c=!1,h=!1,N=null,E=null,v=null,b=new Map,M=()=>{try{E?.abort()}catch{}E=null;try{v?.destroy()}catch{}v=null,h=!1},O=()=>{for(let n of b.values()){try{n.ctrl?.abort()}catch{}try{n.handle?.destroy()}catch{}}b.clear()},T=Ne();_e({icon:"🧹",title:"全思源文档查重与对账治理",badgeHtml:'<span class="lv-qw-badge">全库级自愈中枢 v3.0</span>',onBeforeClose:()=>{M(),O()},bodyHtml:`
            <div class="lv-conflict-top-bar" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                <div class="lv-reconcile-stats" style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">
                    <span class="lv-reconcile-stat-chip lv-stat-titles" title="全库检测到的同名文档组数">📑 同名文档: <b class="lv-stat-titles-val">...</b></span>
                    <span class="lv-reconcile-stat-chip lv-stat-empty" style="color:#ef4444;" title="无正文块且无子文档的误建空文档（0字空壳）">⚪ 空文档: <b class="lv-stat-empty-val">...</b></span>
                    <span class="lv-reconcile-stat-chip lv-stat-conflicts" style="color:#d97706;" title="多端同步冲突文档">⚡ 同步冲突: <b class="lv-stat-conflicts-val">...</b></span>
                    <span class="lv-reconcile-stat-chip lv-stat-orphans" style="color:#2563eb;" title="误建在插件专属本的孤立日记">📅 孤立日记: <b class="lv-stat-orphans-val">...</b></span>
                </div>
                <div style="display:flex;gap:6px;align-items:center;">
                    <button type="button" class="lv-qw-tag-chip lv-ai-health-btn" style="padding:3px 9px;font-size:11px;color:var(--lv-lp-ai,#7c3aed);background:rgba(124,58,237,0.1);border:1px solid rgba(124,58,237,0.28);font-weight:700;">🤖 AI 全景体检</button>
                    <button type="button" class="lv-qw-tag-chip lv-export-audit-btn" style="padding:3px 9px;font-size:11px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));">📄 导出对账单</button>
                </div>
            </div>
            <div class="lv-ai-health-container" style="display:none;margin-bottom:8px;padding:12px 14px;border-radius:10px;background:linear-gradient(135deg,rgba(124,58,237,0.05) 0%,rgba(37,99,235,0.05) 100%);border:1px solid rgba(124,58,237,0.2);"></div>
            <div class="lv-conflict-tabs" style="display:flex;gap:6px;margin-bottom:8px;border-bottom:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));padding-bottom:6px;align-items:center;overflow-x:auto;">
                <button type="button" class="lv-conflict-tab active" data-tab="doc-titles">📑 全库同名文档 <span class="lv-dup-tab-badge lv-dup-badge-titles" style="font-size:10px;padding:1px 5px;border-radius:10px;background:var(--lv-lp-panel-bg,rgba(148,163,184,0.16));color:var(--lv-lp-text-sub,#64748b);margin-left:2px;">...</span></button>
                <button type="button" class="lv-conflict-tab" data-tab="sync-conflict">⚡ 同步冲突与对账 <span class="lv-dup-tab-badge lv-dup-badge-conflicts" style="font-size:10px;padding:1px 5px;border-radius:10px;background:var(--lv-lp-panel-bg,rgba(148,163,184,0.16));color:var(--lv-lp-text-sub,#64748b);margin-left:2px;">...</span></button>
                <button type="button" class="lv-conflict-tab" data-tab="doc-blocks">📝 当前文档排重 <span class="lv-dup-tab-badge lv-dup-badge-blocks" style="font-size:10px;padding:1px 5px;border-radius:10px;background:var(--lv-lp-panel-bg,rgba(148,163,184,0.16));color:var(--lv-lp-text-sub,#64748b);margin-left:2px;">...</span></button>
                <button type="button" class="lv-conflict-tab" data-tab="whitelist">🛡️ 忽略白名单 <span class="lv-dup-tab-badge lv-dup-badge-whitelist" style="font-size:10px;padding:1px 5px;border-radius:10px;background:var(--lv-lp-panel-bg,rgba(148,163,184,0.16));color:var(--lv-lp-text-sub,#64748b);margin-left:2px;">0</span></button>
            </div>
            <div class="lv-conflict-tab-view" style="min-height:220px;display:flex;flex-direction:column;gap:8px;font-size:12px;">
                <div style="text-align:center;padding:28px;color:var(--lv-lp-text-sub,#64748b);">⏳ 正在深度检索思源全库…</div>
            </div>
            <div class="lv-conflict-result" style="display:none;margin-top:8px;padding:8px 12px;border-radius:8px;font-size:11.5px;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);color:var(--lv-lp-text,#0f172a);"></div>
        `,primaryLabel:"一键清理全库空文档",secondaryLabel:"重新检测",onSave:async(n,D,I)=>{if(I){et();return}let J=n?.textContent||"一键安全治理";n&&(n.textContent="治理执行中…");try{if(e==="doc-titles"){let j=t.reduce((w,X)=>w+X.docs.filter(K=>K.id!==X.recommendedKeepId&&Dt(K)).length,0);if(j===0){_.capsule({source:"查重对账",message:"全库暂无可安全清理的空文档同名副本",duration:2500,level:"info",archive:!1}),n&&(n.textContent=J);return}if(!await Et("🧹 空文档安全清理",`系统检测到全库共有 ${j} 篇无正文且无子文档的误建空文档副本！

这些空壳通常因误触新建或大纲占位产生，清理后将移入废纸篓（可随时撤销还原），并完整保留已有正文的真身。

确认立即清理？`)){n&&(n.textContent=J);return}let G=await F.cleanAllEmptyShells(t);if(D(),typeof R<"u")try{R.dispatchEvent(new dt("lv-dedup:reconciled",{detail:{mode:"doc-titles",count:G.cleanedCount,at:new $().toISOString()}}))}catch{}_.capsule({source:"文档查重",message:G.cleanedCount>0?`🧹 清理完成：已将 ${G.cleanedCount} 篇空文档副本移入废纸篓`:"全库文档名称唯一，无需清理",duration:3500,level:"success",archive:!1})}else if(e==="doc-blocks"){if(!T?.id){_.capsule({source:"段落排重",message:"未检测到活跃打开的文档",duration:2500,level:"warn",archive:!1});return}let j=await F.deduplicateDocBlocks(T.id,d);if(D(),typeof R<"u")try{R.dispatchEvent(new dt("lv-dedup:reconciled",{detail:{mode:"doc-blocks",count:j.removedCount,at:new $().toISOString()}}))}catch{}_.capsule({source:"段落排重",message:j.removedCount>0?`🧹 清理完成：已从《${T.title}》剔除 ${j.removedCount} 处重复块！`:"当前文档内容唯一，无重复块",duration:3500,level:"success",archive:!1})}else if(e==="sync-conflict"){let j=o.reduce((H,P)=>H+Math.max(0,(P.docIds?.length||0)-1),0),Z=a?.duplicateGroups||0;if(r.length===0&&j===0&&Z===0){_.capsule({source:"对账治理",message:"全库同步与记事状态极佳，无冗余数据！",duration:2600,level:"info",archive:!1}),n&&(n.textContent=J);return}if(!await Et("⚡ 一键清理同步冲突与冗余",`即将清理：
• ${r.length} 篇同步冲突分叉文档
• ${j} 篇重复网页剪藏
• ${Z} 组重复日记流水

文档将移入废纸篓（可随时还原）。确认执行？`)){n&&(n.textContent=J);return}let w=0;for(let H of r)await F.safeRemoveDocToRecycle(H.id,H.box)&&w++;let X=await F.deduplicateDailyLifeLogs(void 0,!1),K=0;for(let H of o)if(H.docIds.length>1){let P=H.docIds.slice(1);for(let bt of P){let _t=H.docs?.find(kt=>kt.id===bt);await F.safeRemoveDocToRecycle(bt,_t?.box)&&K++}}D();let ut=w+X.removedCount+K;if(typeof R<"u")try{R.dispatchEvent(new dt("lv-dedup:reconciled",{detail:{mode:"sync-conflict",count:ut,at:new $().toISOString()}}))}catch{}_.capsule({source:"对账治理",message:ut>0?`🧹 治理完成：已清理 ${w} 篇冲突分叉、${X.removedCount} 条重复流水、${K} 篇冗余剪藏！`:"全库同步与记事状态极佳，无冗余数据！",duration:3800,level:"success",archive:!1})}else D()}catch{n&&(n.textContent=J),_.capsule({source:"查重对账",message:"去重执行异常，请稍后重试",duration:2500,level:"error",archive:!1})}finally{n&&n.isConnected&&(n.textContent=J)}}});let q=typeof L<"u"?L.getElementById("lv-quick-workspace-mask"):null,nt=q?.querySelector(".lv-qw-card");nt&&(nt.style.width="min(1060px, 96vw)",nt.style.maxWidth="1060px");let tt=q?.querySelector(".lv-conflict-tab-view"),ot=q?.querySelector(".lv-qw-btn-primary"),st=q?.querySelector(".lv-ai-health-container"),Lt=()=>{let n=q?.querySelector(".lv-dup-badge-titles"),D=q?.querySelector(".lv-dup-badge-blocks"),I=q?.querySelector(".lv-dup-badge-conflicts"),J=q?.querySelector(".lv-dup-badge-whitelist"),j=Gt(),Z=t.filter(H=>!H.isBenign&&!H.isIgnored).length;n&&(n.textContent=String(Z)),D&&(D.textContent=String(p.length)),I&&(I.textContent=String(r.length+a.duplicateGroups+o.length+l.length)),J&&(J.textContent=String(j.size));let G=t.reduce((H,P)=>H+P.docs.filter(bt=>bt.id!==P.recommendedKeepId&&Dt(bt)).length,0),w=q?.querySelector(".lv-stat-titles-val"),X=q?.querySelector(".lv-stat-empty-val"),K=q?.querySelector(".lv-stat-conflicts-val"),ut=q?.querySelector(".lv-stat-orphans-val");if(w&&(w.textContent=`${t.length}组`),X&&(X.textContent=`${G}篇`),K&&(K.textContent=`${r.length}篇`),ut&&(ut.textContent=`${l.length}篇`),ot)if(e==="doc-titles")ot.textContent=G>0?`🧹 一键清理全库空文档 (${G}篇)`:"全库同名状态受控";else if(e==="sync-conflict"){let H=r.length>0||a.duplicateGroups>0||o.length>0;ot.textContent=H?"一键安全治理清洗":"同步状态极佳"}else e==="doc-blocks"?ot.textContent=p.length>0?`清理当前文档 ${p.length} 组重复`:"文档内容健康":ot.textContent="完成"},vt=()=>{if(st){if(!c){st.style.display="none";return}if(st.style.display="block",h){(!v||v.element?.parentElement!==st)&&(v?.destroy(),v=at(st,{scenario:"doc-judge",compact:!0,title:"🤖 AI 全库文档架构健康度诊断中",cancelLabel:"⏹ 取消诊断",signal:E?.signal,onCancel:()=>{M(),c=!1,vt()}}));return}v?.destroy(),v=null,N&&(st.innerHTML=`
                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px;">
                    <div style="display:flex;align-items:center;gap:6px;">
                        <span style="font-weight:700;color:#7c3aed;">🤖 全库对账健康度 AI 诊断简报</span>
                        <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(124,58,237,0.1);color:#7c3aed;font-weight:600;">双引擎参谋</span>
                    </div>
                    <button type="button" class="lv-qw-tag-chip lv-close-health-btn" style="padding:1px 6px;font-size:10px;">收起</button>
                </div>
                ${N.summaryHtml}
            `)}},pt=()=>{if(tt)if(O(),Lt(),vt(),q?.querySelectorAll(".lv-conflict-tab").forEach(n=>{n.classList.toggle("active",n.getAttribute("data-tab")===e)}),e==="doc-titles"){if(t.length===0){tt.innerHTML='<div style="text-align:center;padding:36px 16px;color:#10b981;font-weight:600;">🎉 全库检测通过：全库所有文档标题唯一，无任何同名重复分叉！</div>';return}let n=f.trim().toLowerCase(),D=t;n&&(D=D.filter(w=>w.title.toLowerCase().includes(n)||w.docs.some(X=>X.hpath.toLowerCase().includes(n)))),A||(D=D.filter(w=>!w.isIgnored)),u&&(D=D.filter(w=>!w.isBenign)),x==="empty"?D=D.filter(w=>w.hasEmptyShell):x==="fork"&&(D=D.filter(w=>w.isSuspectedFork));let I=t.filter(w=>w.isBenign).length,J=t.filter(w=>w.hasEmptyShell).length,j=t.filter(w=>w.isSuspectedFork&&!w.isBenign).length,Z=t.filter(w=>w.isIgnored).length;i=D,tt.innerHTML=`
                <div style="display:flex;gap:6px;margin-bottom:6px;align-items:center;flex-wrap:wrap;">
                    <input type="search" class="lv-dup-search-input" placeholder="🔍 快速过滤同名文档（输入标题或路径关键字）…" value="${m(f)}" style="flex:1;min-width:200px;box-sizing:border-box;padding:6px 10px;border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));background:var(--lv-lp-card-bg,#fff);font-size:11.5px;color:var(--lv-lp-text,#0f172a);outline:none;">
                    <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
                        <button type="button" class="lv-reconcile-filter-chip ${x==="all"?"active":""}" data-cat="all">全部 (${t.length})</button>
                        <button type="button" class="lv-reconcile-filter-chip ${x==="empty"?"active":""}" data-cat="empty" style="${J>0?"color:#ef4444;":""}">⚪ 仅看含空壳 (${J})</button>
                        <button type="button" class="lv-reconcile-filter-chip ${x==="fork"?"active":""}" data-cat="fork" style="${j>0?"color:#d97706;":""}">⚠️ 仅看疑似分叉 (${j})</button>
                        <button type="button" class="lv-qw-tag-chip lv-toggle-benign-filter-btn" style="padding:4px 9px;font-size:11px;white-space:nowrap;${u?"background:rgba(16,185,129,0.14);color:var(--lv-lp-success,#059669);border-color:rgba(16,185,129,0.3);font-weight:700;":""}" title="点击切换是否隐藏月份（如11月）、年份（如2024）等合法同名结构">🟢 ${u?`已排除 ${I} 组时间/结构同名`:"显示全部 (含月份/年份)"}</button>
                        ${Z>0?`<button type="button" class="lv-qw-tag-chip lv-toggle-ignored-filter-btn" style="padding:4px 9px;font-size:11px;${A?"background:var(--lv-lp-accent-soft,rgba(37,99,235,0.12));color:var(--lv-lp-accent,#2563eb);font-weight:700;":""}">🛡️ ${A?"已显示白名单":`查看已忽略 (${Z})`}</button>`:""}
                    </div>
                </div>
                <div class="lv-restore-warn" style="font-size:11px;margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                    <div>
                        全库共发现 <strong>${t.length}</strong> 组同名文档${I>0&&u?`（已智能保护并隐去 <strong>${I}</strong> 组月份/年份/章节结构名）`:""}。系统支持充分内容比对与增量合并，独立主题请勿误删。
                    </div>
                    <div style="font-size:10.5px;opacity:.8;">
                        💡 提示：点击【⚖️ 双栏对比】或【🤖 AI 研判】可一键采纳合并/改名建议
                    </div>
                </div>
                ${D.length===0?`
                    <div style="text-align:center;padding:28px;color:var(--lv-lp-text-sub,#64748b);">当前筛选视图下无匹配的疑似重复同名文档</div>
                `:D.map((w,X)=>{let K=`g_${X}_`+m(w.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_").slice(0,32),ut=w.docs.filter(H=>H.id!==w.recommendedKeepId&&Dt(H));return`
                        <div class="lv-dup-group-card" style="padding:9px 12px;border-radius:9px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.1));display:flex;flex-direction:column;gap:7px;">
                            <div class="lv-dup-group-head">
                                <div class="lv-dup-group-title">
                                    <span style="font-weight:700;font-size:12.5px;color:var(--lv-lp-text);overflow:hidden;text-overflow:ellipsis;min-width:0;">《${m(w.title)}》</span>
                                    <span style="font-size:10px;opacity:.75;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft);color:var(--lv-lp-accent);">${w.count} 篇同名</span>
                                    <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:var(--lv-lp-panel-bg,rgba(148,163,184,0.12));color:var(--lv-lp-text-sub,#64748b);" title="同父路径分组：不同年份/月份不会混组">📂 ${m(w.parentPath||"/")}</span>
                                    ${w.sameDayGroup?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(37,99,235,0.12);color:var(--lv-lp-accent,#2563eb);font-weight:700;">📅 同日重复日记</span>':""}
                                    ${w.isBenign?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.14);color:var(--lv-lp-success,#059669);font-weight:600;">🟢 时间/结构目录（合法同名）</span>':""}
                                    ${w.hasSameHPathCollision?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(239,68,68,0.14);color:#ef4444;font-weight:700;">⚠️ 同路径目录碰撞</span>':""}
                                    ${w.isContentDivergent?`<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(245,158,11,0.14);color:var(--lv-lp-warn,#d97706);font-weight:600;" title="${m(w.divergenceReason||"")}">💡 路径/内容独立 (建议保留两者)</span>`:""}
                                    ${w.hasEmptyShell?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(239,68,68,0.12);color:#ef4444;font-weight:600;">⚪ 含空文档</span>':""}
                                    ${w.isSuspectedFork?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(217,119,6,0.14);color:var(--lv-lp-warn,#d97706);font-weight:600;">⚠️ 疑似版本分叉</span>':""}
                                    ${w.isIgnored?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(148,163,184,0.16);color:var(--lv-lp-text-sub,#64748b);font-weight:600;">🛡️ 已加白名单</span>':""}
                                </div>
                                <div class="lv-dup-group-actions">
                                    <button type="button" class="lv-qw-tag-chip lv-group-diff-btn" data-group-index="${X}" data-drawer-id="${K}" data-group-title="${m(w.title)}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);">⚖️ 双栏对比</button>
                                    <button type="button" class="lv-qw-tag-chip lv-group-ai-judge-btn" data-group-index="${X}" data-drawer-id="${K}" data-group-title="${m(w.title)}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-ai,#7c3aed);background:rgba(124,58,237,0.1);border:1px solid rgba(124,58,237,0.28);font-weight:700;" title="调动 AI 深入分析语义关系并给出可一键采纳的处置方案">🤖 AI 研判</button>
                                    ${w.isIgnored?`
                                        <button type="button" class="lv-qw-tag-chip lv-toggle-whitelist-group-btn" data-group-index="${X}" data-group-title="${m(w.title)}" data-action="remove" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">↩️ 移出白名单</button>
                                    `:`
                                        <button type="button" class="lv-qw-tag-chip lv-toggle-whitelist-group-btn" data-group-index="${X}" data-group-title="${m(w.title)}" data-action="add" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);" title="将本组加入白名单，后续体检不再提示同名">🛡️ 保持现状(忽略)</button>
                                    `}
                                    ${ut.length>0?`
                                        <button type="button" class="lv-qw-tag-chip lv-clean-group-empty-btn" data-group-index="${X}" data-group-title="${m(w.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);font-weight:700;">⚪ 清理本组空壳</button>
                                    `:""}
                                    ${!w.isBenign||w.hasSameHPathCollision?`<button type="button" class="lv-qw-tag-chip lv-group-recycle-btn" data-group-index="${X}" data-group-title="${m(w.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);">🧹 清理本组副本</button>`:""}
                                </div>
                            </div>
                            <div class="lv-diff-drawer-${K}" style="display:none;padding:10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px dashed var(--lv-lp-accent);font-size:11px;"></div>
                            <div class="lv-ai-drawer-${K}" style="display:none;padding:10px 12px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid rgba(124,58,237,0.3);font-size:11px;box-shadow:0 2px 10px rgba(124,58,237,0.06);"></div>
                            <div style="display:flex;flex-direction:column;gap:5px;">
                                ${w.docs.map(H=>{let P=H.id===w.recommendedKeepId,bt=Dt(H);return`
                                        <div class="lv-doc-entry-row" data-doc-id="${H.id}" data-doc-box="${H.box}" style="display:flex;flex-direction:column;padding:6px 9px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid ${P&&!w.isBenign?"#10b981":"var(--lv-lp-border)"};font-size:11px;">
                                            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                                                <div style="flex:1 1 180px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                                                    ${w.isBenign?'<span style="color:var(--lv-lp-success,#059669);font-weight:600;margin-right:4px;">[📁 目录节点]</span>':P?'<span style="color:#10b981;font-weight:700;margin-right:4px;">[🌟 推荐真身]</span>':'<span style="color:var(--lv-lp-text-sub,#94a3b8);margin-right:4px;">[副本]</span>'}
                                                    <span style="opacity:.85;font-weight:600;" title="${m(H.hpath)}">${m(H.hpath||"/"+H.id)}</span>
                                                    <span style="opacity:.55;margin-left:6px;font-size:10.5px;">(${H.hasBody?`${H.bodyChars} 字正文 · ${H.bodyBlocks} 块`:"无正文"} · ${St(H.updated)})</span>
                                                    ${bt?'<span style="font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(239,68,68,0.12);color:#ef4444;font-weight:700;margin-left:4px;" title="此文档无正文块且无子文档，属于误建空壳">⚪ 空文档</span>':""}
                                                    ${(H.childCount||0)>0?`<span style="font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(245,158,11,0.14);color:var(--lv-lp-warn,#d97706);font-weight:600;margin-left:4px;" title="此文档下含有 ${H.childCount} 篇子文档，移入回收站将同时级联移动！">📁 含 ${H.childCount} 篇子文档</span>`:""}
                                                </div>
                                                <div style="display:flex;gap:4px;flex-wrap:wrap;max-width:100%;">
                                                    ${!P&&(!w.isBenign||w.hasSameHPathCollision)?`<button type="button" class="lv-qw-tag-chip lv-set-keep-btn" data-group-index="${X}" data-group-title="${m(w.title)}" data-doc-id="${H.id}" style="padding:2px 6px;font-size:10px;color:var(--lv-lp-accent);">设为真身</button>`:""}
                                                    <button type="button" class="lv-qw-tag-chip lv-rename-doc-btn" data-doc-id="${H.id}" data-doc-box="${H.box}" data-doc-title="${m(w.title)}" style="padding:2px 6px;font-size:10px;color:var(--lv-lp-text-sub,#64748b);" title="重命名此文档标题以消除同名混淆">✏️ 改名</button>
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-snippet-btn" data-doc-id="${H.id}" style="padding:2px 7px;font-size:10.5px;">👁 摘要</button>
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${H.id}" style="padding:2px 7px;font-size:10.5px;">打开</button>
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${H.id}" data-doc-box="${H.box}" style="padding:2px 6px;font-size:11px;" title="思源原生菜单 (右键/重命名/移动/历史/导出)">⋯</button>
                                                    ${!w.isBenign||w.hasSameHPathCollision?`<button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${H.id}" data-doc-box="${H.box}" data-child-count="${H.childCount||0}" data-doc-title="${m(w.title)}" style="padding:2px 7px;font-size:10.5px;color:#ef4444;">移入回收站</button>`:""}
                                                </div>
                                            </div>
                                            <div class="lv-snippet-drawer-${H.id}" style="display:none;margin-top:5px;padding:5px 8px;border-radius:4px;background:var(--lv-lp-panel-bg,rgba(148,163,184,0.08));font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);border-left:2px solid var(--lv-lp-accent);word-break:break-all;"></div>
                                        </div>
                                    `}).join("")}
                            </div>
                        </div>
                    `}).join("")}
            `;let G=tt.querySelector(".lv-dup-search-input");if(G){let w=!1,X=()=>{f=G.value,pt();let K=tt.querySelector(".lv-dup-search-input");K&&(K.focus(),K.setSelectionRange(K.value.length,K.value.length))};G.addEventListener("compositionstart",()=>{w=!0}),G.addEventListener("compositionend",()=>{w=!1,X()}),G.addEventListener("input",()=>{w||X()})}}else if(e==="sync-conflict")tt.innerHTML=`
                <div class="lv-restore-warn" style="font-size:11px;margin-bottom:6px;">
                    💡 多端并发记事时，两端生成的 Block ID 独立，思源三向合并会自动保留双方内容，偶发重复追加。小驴对账中枢可在毫秒级定位分叉，支持增量合并与智能规范改名。
                </div>
                <div style="padding:10px 12px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                        <strong>1. 同步冲突分叉文档 (Conflict Docs)</strong>
                        <div style="display:flex;align-items:center;gap:6px;">
                            <span style="font-weight:600;color:${r.length>0?"#ef4444":"#10b981"};">${r.length>0?`⚠️ 发现 ${r.length} 篇`:"✓ 无冲突"}</span>
                            ${r.length>0?'<button type="button" class="lv-qw-tag-chip lv-recycle-all-conflicts-btn" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);">🧹 清理所有冲突分叉</button>':""}
                        </div>
                    </div>
                    ${r.length===0?`
                        <div style="font-size:11px;color:#10b981;">✓ 全库未检测到因同步分叉生成的带 (冲突) 后缀文档。</div>
                    `:`
                        <div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                            ${r.map(n=>{let D=zt.judgeConflictPair(n);return`
                                <div class="lv-doc-entry-row" data-doc-id="${n.id}" data-doc-box="${n.box}" style="display:flex;flex-direction:column;gap:4px;padding:6px 9px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid rgba(239,68,68,0.25);font-size:11px;">
                                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                                        <div style="flex:1 1 180px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                                            <span style="color:#ef4444;font-weight:700;">[⚡ 冲突版]</span>
                                            <span style="opacity:.85;font-weight:600;" title="${m(n.title)}">${m(n.title)}</span>
                                            <span style="opacity:.5;margin-left:6px;font-size:10.5px;">(${n.length||0} 字 · ${St(n.updated)})</span>
                                        </div>
                                        <div style="display:flex;gap:4px;flex-wrap:wrap;max-width:100%;">
                                            ${n.baseDocId?`
                                                <button type="button" class="lv-qw-tag-chip lv-conflict-merge-btn" data-conflict-id="${n.id}" data-base-id="${n.baseDocId}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">🔄 增量合并进原件</button>
                                            `:""}
                                            <button type="button" class="lv-qw-tag-chip lv-conflict-rename-btn" data-doc-id="${n.id}" data-doc-box="${n.box}" data-suggested-title="${m(D.suggestedTitle)}" style="padding:2px 7px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">✏️ 规范改名</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${n.id}" style="padding:2px 7px;font-size:10.5px;">打开对比</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${n.id}" data-doc-box="${n.box}" style="padding:2px 6px;font-size:11px;" title="思源原生菜单">⋯</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${n.id}" data-doc-box="${n.box}" style="padding:2px 7px;font-size:10.5px;color:#ef4444;">移入回收站</button>
                                        </div>
                                    </div>
                                    ${n.baseDocId?`
                                        <div style="font-size:10.5px;padding:3px 6px;border-radius:4px;background:rgba(16,185,129,0.08);color:var(--lv-lp-success,#059669);display:flex;align-items:center;gap:6px;">
                                            <span>✓ 已匹配原件真身：《${m(n.baseDocTitle||"")}》(${n.baseDocLength||0}字 · \`${m(n.baseDocHPath||"")}\`)</span>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${n.baseDocId}" style="padding:1px 5px;font-size:9.5px;">打开原件</button>
                                        </div>
                                    `:`
                                        <div style="font-size:10px;color:var(--lv-lp-text-sub);">ℹ️ 全库未检索到同名原件文档（可能已被移动或改名），建议人工查阅</div>
                                    `}
                                    <div style="font-size:10px;padding:3px 6px;border-radius:4px;background:rgba(124,58,237,0.08);color:var(--lv-lp-ai,#7c3aed);">
                                        🤖 <strong>AI 参谋建议：</strong>${m(D.recommendation)}
                                    </div>
                                </div>
                            `}).join("")}
                        </div>
                    `}
                </div>
                <div style="padding:10px 12px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                        <strong>2. 跨笔记本分立孤立日记 (Orphan Daily Notes)</strong>
                        <div style="display:flex;align-items:center;gap:6px;">
                            <span style="font-weight:600;color:${l.length>0?"#f59e0b":"#10b981"};">${l.length>0?`⚠️ 发现 ${l.length} 篇分立日记`:"✓ 无孤立日记"}</span>
                            ${l.length>1?'<button type="button" class="lv-qw-tag-chip lv-batch-merge-orphans-btn" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">🔄 一键归并所有孤立日记</button>':""}
                        </div>
                    </div>
                    ${l.length===0?`
                        <div style="font-size:11px;color:#10b981;">✓ 全生态日记路径规范，无误建在插件专属本的孤立日记。</div>
                    `:`
                        <div style="display:flex;flex-direction:column;gap:5px;max-height:200px;overflow-y:auto;">
                            ${l.map(n=>{let D=zt.judgeOrphanDailyNote(n);return`
                                <div style="display:flex;flex-direction:column;gap:4px;padding:6px 8px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid rgba(245,158,11,0.25);font-size:11px;">
                                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                                        <div style="display:flex;align-items:center;gap:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 160px;min-width:0;">
                                            <span style="font-weight:700;color:var(--lv-lp-warn,#d97706);">📅 ${m(n.date)}</span>
                                            <span style="font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(148,163,184,0.16);color:var(--lv-lp-text-sub,#64748b);">${m(n.boxName)}</span>
                                            ${n.isEmpty?'<span style="font-size:10px;color:var(--lv-lp-text-sub,#94a3b8);">(0字空占位)</span>':`<span style="font-size:10px;color:var(--lv-lp-success,#059669);font-weight:600;">(含 ${n.pendingBlocksCount||1} 笔流水 · ${n.length}字)</span>`}
                                        </div>
                                        <div style="display:flex;gap:4px;flex-wrap:wrap;max-width:100%;">
                                            <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${n.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                            <button type="button" class="lv-qw-tag-chip lv-merge-orphan-daily-btn" data-orphan-id="${n.id}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">${n.isEmpty?"🧹 清理空占位":"🔄 一键合并进主日记"}</button>
                                        </div>
                                    </div>
                                    <div style="font-size:10.5px;color:var(--lv-lp-text-sub);background:var(--lv-lp-panel-bg,rgba(148,163,184,0.06));padding:4px 6px;border-radius:4px;word-break:break-all;">
                                        ${m(n.snippet)}
                                    </div>
                                    <div style="font-size:10px;padding:3px 6px;border-radius:4px;background:rgba(124,58,237,0.08);color:var(--lv-lp-ai,#7c3aed);">
                                        🤖 <strong>AI 参谋建议：</strong>${m(D.recommendation)}
                                    </div>
                                    <div style="font-size:10px;color:${n.mainDocId?"#10b981":"#64748b"};display:flex;align-items:center;gap:4px;">
                                        ${n.mainDocId?`✓ 对应主日记已就绪 (${n.mainDocLength||0}字)`:"ℹ️ 主日记尚未生成（合并时将自动初始化主日记）"}
                                    </div>
                                </div>
                            `}).join("")}
                        </div>
                    `}
                </div>
                <div style="padding:10px 12px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                        <strong>3. 今日日记重复 LifeLog 流水</strong>
                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <span style="font-weight:600;color:${a.duplicateGroups>0?"#f59e0b":"#10b981"};">${a.duplicateGroups>0?`⚠️ 发现 ${a.duplicateGroups} 组重复`:"✓ 无重复"}</span>
                            ${a.duplicateGroups>0?'<button type="button" class="lv-qw-tag-chip lv-clean-lifelog-btn" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);">🧹 清洗重复流水</button>':""}
                        </div>
                    </div>
                    <div style="font-size:11px;color:var(--lv-lp-text-sub);word-break:break-word;">${a.duplicateGroups>0?`重复流水：${m(a.details.join("；"))}`:"今日日记各端记事顺序唯一，无时间戳或内容重复块。"}</div>
                </div>
                <div style="padding:10px 12px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                        <strong>4. 读库重复网页剪藏 (Duplicate Clips)</strong>
                        <span style="font-weight:600;color:${o.length>0?"#f59e0b":"#10b981"};">${o.length>0?`⚠️ 发现 ${o.length} 组重复`:"✓ 无重复"}</span>
                    </div>
                    ${o.length===0?`
                        <div style="font-size:11px;color:#10b981;">✓ 读库文章 URL 指纹唯一，无多端重复剪藏收录。</div>
                    `:`
                        <div style="display:flex;flex-direction:column;gap:4px;max-height:160px;overflow-y:auto;">
                            ${o.map(n=>`
                                <div style="display:flex;flex-direction:column;gap:4px;padding:6px 8px;border-radius:5px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border);font-size:11px;">
                                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                                        <span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 180px;min-width:0;" title="${m(n.url)}">🌐 ${m(n.url)}</span>
                                        <button type="button" class="lv-qw-tag-chip lv-recycle-clip-group-btn" data-clip-url="${m(n.url)}" style="padding:2px 7px;font-size:10px;color:#ef4444;">清理冗余剪藏</button>
                                    </div>
                                    <div style="display:flex;flex-direction:column;gap:2px;">
                                        ${(n.docs||[]).map((D,I)=>`
                                            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;padding:2px 6px;border-radius:4px;background:rgba(15,23,42,0.02);font-size:10.5px;">
                                                <span style="opacity:.85;min-width:0;word-break:break-word;">${I===0?"[🌟 推荐保留] ":"[副本] "}《${m(D.title)}》</span>
                                                <div style="display:flex;gap:4px;flex-wrap:wrap;">
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${D.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                                    ${I>0?`<button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${D.id}" data-doc-box="${D.box}" style="padding:1px 5px;font-size:10px;color:#ef4444;">移入回收站</button>`:""}
                                                </div>
                                            </div>
                                        `).join("")}
                                    </div>
                                </div>
                            `).join("")}
                        </div>
                    `}
                </div>
                <div style="padding:10px 12px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                        <strong>5. 12-01 空日记 / 未命名安全清理向导 (Dry-Run)</strong>
                        <div style="display:flex;align-items:center;gap:6px;">
                            <span style="font-weight:600;color:${(s?.candidates?.length||0)>0?"#f59e0b":"#10b981"};">${(s?.candidates?.length||0)>0?`⚠️ 预览 ${s.candidates.length} 篇空占位`:"✓ 无空占位文档"}</span>
                            ${(s?.candidates?.length||0)>0?`<button type="button" class="lv-qw-tag-chip lv-safe-empty-cleanup-btn" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.28);font-weight:700;">🧹 二次确认清理 (${s.candidates.length})</button>`:""}
                        </div>
                    </div>
                    ${!s||s.candidates.length===0?`
                        <div style="font-size:11px;color:#10b981;">✓ 全库无严格核验为空的孤立空日记或未命名空文档。</div>
                    `:`
                        <div style="display:flex;flex-direction:column;gap:4px;max-height:160px;overflow-y:auto;">
                            ${s.candidates.map(n=>`
                                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;padding:4px 8px;border-radius:5px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border);font-size:11px;gap:6px;">
                                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 180px;min-width:0;" title="${m(n.hpath)}">${n.kind==="empty_daily"?"📅 [空日记]":"📄 [未命名]"} 《${m(n.title)}》 · <small style="opacity:.75;">${m(n.boxName)}</small></span>
                                    <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
                                        <span style="font-size:10px;color:#10b981;">0字·0块·0子文档</span>
                                        <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${n.id}" style="padding:1px 5px;font-size:10px;">查看</button>
                                    </div>
                                </div>
                            `).join("")}
                        </div>
                    `}
                </div>
            `;else if(e==="doc-blocks"){if(!T?.id){tt.innerHTML=`
                    <div style="text-align:center;padding:36px 16px;color:var(--lv-lp-text-sub,#64748b);">
                        💡 请先在思源笔记中打开需要排重的长文档，然后再次点击查重对账。<br>
                        <span style="font-size:11px;opacity:.75;margin-top:6px;display:inline-block;">支持扫描长文内重复粘贴的段落、列表、代码块并一键保留首块。</span>
                    </div>
                `;return}if(p.length===0){tt.innerHTML=`
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;">
                        <span style="color:var(--lv-lp-text-sub);">排重敏感度：</span>
                        <div style="display:flex;gap:4px;">
                            <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${d===6?"active":""}" data-len="6" style="padding:2px 7px;font-size:10.5px;${d===6?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥6字 (默认)</button>
                            <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${d===15?"active":""}" data-len="15" style="padding:2px 7px;font-size:10.5px;${d===15?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥15字 (长句)</button>
                            <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${d===30?"active":""}" data-len="30" style="padding:2px 7px;font-size:10.5px;${d===30?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥30字 (段落)</button>
                        </div>
                    </div>
                    <div style="padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);margin-bottom:8px;">
                        当前聚焦文档：<strong>《${m(T.title)}》</strong>
                    </div>
                    <div style="text-align:center;padding:28px 16px;color:#10b981;font-weight:600;">
                        🎉 文档内容健康度极佳！未检测到任何重复粘贴的段落或列表块（阈值 ≥${d}字）。
                    </div>
                `;return}tt.innerHTML=`
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;">
                    <span style="color:var(--lv-lp-text-sub);">排重敏感度：</span>
                    <div style="display:flex;gap:4px;">
                        <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${d===6?"active":""}" data-len="6" style="padding:2px 7px;font-size:10.5px;${d===6?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥6字 (默认)</button>
                        <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${d===15?"active":""}" data-len="15" style="padding:2px 7px;font-size:10.5px;${d===15?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥15字 (长句)</button>
                        <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${d===30?"active":""}" data-len="30" style="padding:2px 7px;font-size:10.5px;${d===30?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥30字 (段落)</button>
                    </div>
                </div>
                <div style="padding:8px 12px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11.5px;">
                    目标文档：<strong>《${m(T.title)}》</strong> · 发现 <strong>${p.length}</strong> 组重复块（预计可精简 <strong>${p.reduce((n,D)=>n+(D.blockIds.length-1),0)}</strong> 处冗余，约 <strong>${p.reduce((n,D)=>n+(D.blockIds.length-1)*D.content.length,0)}</strong> 字）：
                </div>
                ${p.map(n=>`
                    <div style="padding:8px 10px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;display:flex;flex-direction:column;gap:5px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                            <span style="color:var(--lv-lp-accent);font-weight:600;">${Nt(n.type)} · 重复出现 ${n.count} 次</span>
                            <div style="display:flex;gap:4px;flex-wrap:wrap;">
                                <button type="button" class="lv-qw-tag-chip lv-block-single-dedup-btn" data-block-ids="${n.blockIds.join(",")}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent);">🧹 单组排重</button>
                                <button type="button" class="lv-qw-tag-chip lv-block-locate-btn" data-block-id="${n.blockIds[0]}" data-root-id="${T.id}" style="padding:2px 7px;font-size:10.5px;">定位高亮</button>
                            </div>
                        </div>
                        <div style="background:var(--lv-lp-card-bg);padding:6px 8px;border-radius:5px;border:1px solid var(--lv-lp-border);word-break:break-all;color:var(--lv-lp-text);font-family:monospace;font-size:10.5px;">
                            ${m(n.content.slice(0,160))}${n.content.length>160?"…":""}
                        </div>
                    </div>
                `).join("")}
            `}else{let n=Array.from(Gt());tt.innerHTML=`
                <div class="lv-restore-warn" style="font-size:11px;margin-bottom:8px;">
                    🛡️ 白名单中的同名文档组在全库体检中将保持现状并自动隐去，避免反复打扰。您可随时按需将其移出白名单恢复日常审计。
                </div>
                ${n.length===0?`
                    <div style="text-align:center;padding:36px 16px;color:var(--lv-lp-text-sub,#64748b);">
                        暂无白名单记录。在「全库同名文档」列表中点击【🛡️ 保持现状(忽略)】可将合法同名项加入此处。
                    </div>
                `:`
                    <div style="display:flex;flex-direction:column;gap:6px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;padding:4px 0;">
                            <span style="font-size:11.5px;font-weight:600;">当前已忽略同名文档 (${n.length} 个标题)：</span>
                            <button type="button" class="lv-qw-tag-chip lv-clear-whitelist-btn" style="padding:2px 8px;font-size:10.5px;color:#ef4444;">清空白名单</button>
                        </div>
                        ${n.map(D=>`
                            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;">
                                <div style="display:flex;align-items:center;gap:6px;flex:1 1 160px;min-width:0;flex-wrap:wrap;">
                                    <span style="color:#059669;font-weight:700;">🛡️ 《${m(D)}》</span>
                                    <span style="font-size:10px;color:var(--lv-lp-text-sub);">已设为免打扰</span>
                                </div>
                                <button type="button" class="lv-qw-tag-chip lv-whitelist-remove-item-btn" data-title="${m(D)}" style="padding:2px 7px;font-size:10px;color:#64748b;">移出白名单</button>
                            </div>
                        `).join("")}
                    </div>
                `}
            `}},et=async()=>{if(tt){tt.innerHTML='<div style="text-align:center;padding:32px;color:var(--lv-lp-accent);">🔍 正在全景分析思源全库文档与段落…</div>',t=await F.scanDuplicateDocTitles(),r=await F.scanConflictDocs();try{a=await F.deduplicateDailyLifeLogs(void 0,!0)}catch{a={removedCount:0,duplicateGroups:0,details:[]}}o=await F.findDuplicateClips();try{l=await F.scanOrphanDailyNotes()}catch{l=[]}try{s=await F.previewSafeEmptyCleanup()}catch{s=null}T?.id&&(p=await F.scanDocDuplicateBlocks(T.id,d)),pt()}},xt=n=>{if(!n)return;let D=n.getAttribute("data-group-index");if(D!==null){let J=Number(D);if(!isNaN(J)&&J>=0&&J<i.length)return i[J]}let I=n.getAttribute("data-group-title");if(I)return i.find(J=>J.title===I)||t.find(J=>J.title===I)},wt=async(n,D,I,J)=>{let j=D.docs.find(P=>P.id===D.recommendedKeepId)||D.docs[0];if(!j){n.style.display="none";return}let Z=D.docs.filter(P=>P.id!==j.id),G=(J?Z.find(P=>P.id===J):null)||Z[0]||D.docs[1]||j;n.innerHTML=`
            <div style="text-align:center;padding:16px;color:var(--lv-lp-accent,#2563eb);display:flex;align-items:center;justify-content:center;gap:6px;">
                <span>⏳</span>
                <span>正在块级拉取两篇文档正文并进行 LCS 差异对账比对…</span>
            </div>
        `;let[w,X]=await Promise.all([F.getDocContentBlocks(j.id,200),F.getDocContentBlocks(G.id,200)]),K=se(w,X),ut=i.indexOf(D),H=Z.length>1?`
            <div style="display:flex;align-items:center;gap:4px;">
                <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">对比副本:</span>
                <select class="lv-diff-cand-select" data-group-index="${ut}" data-drawer-id="${I}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.15));padding:2px 6px;border-radius:4px;font-size:11px;color:var(--lv-lp-text,#0f172a);cursor:pointer;max-width:200px;">
                    ${Z.map(P=>`<option value="${P.id}" ${P.id===G.id?"selected":""}>${m(P.hpath||P.id)} (${P.hasBody?`${P.bodyChars}字正文`:"无正文"})</option>`).join("")}
                </select>
            </div>
        `:"";n.innerHTML=`
            <div style="display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;padding-bottom:6px;border-bottom:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-weight:700;font-size:12px;color:var(--lv-lp-text);">⚖️ 《${m(D.title)}》 差异对账 (LCS 块级比对)</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(37,99,235,0.08);color:var(--lv-lp-accent,#2563eb);font-weight:600;">相似度: ${K.similarityPercent}%</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.1);color:#059669;font-weight:600;">🟢 真身独有 ${K.uniqueCountA} 块 (${K.uniqueWordsA}字)</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(245,158,11,0.1);color:#d97706;font-weight:600;">🟠 副本独有 ${K.uniqueCountB} 块 (${K.uniqueWordsB}字)</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(15,23,42,0.05);color:var(--lv-lp-text-sub,#64748b);">⚪ 相同 ${K.identicalCount} 块</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;">
                        ${H}
                        <button type="button" class="lv-qw-tag-chip lv-close-diff-drawer-btn" data-drawer-id="${I}" style="padding:1px 7px;font-size:10.5px;">收起</button>
                    </div>
                </div>

                <div class="lv-diff-grid">
                    <div style="padding:6px 8px;border-radius:6px;background:rgba(16,185,129,0.04);border:1px solid rgba(16,185,129,0.25);">
                        <div style="display:flex;align-items:center;justify-content:space-between;">
                            <strong style="color:#059669;font-size:11.5px;">🌟 推荐真身 (${j.hasBody?`${j.bodyChars} 字正文`:"无正文"} · ${w.length} 块)</strong>
                            <div style="display:flex;gap:4px;">
                                <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${j.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${j.id}" data-doc-box="${j.box}" style="padding:1px 5px;font-size:10px;" title="原生菜单">⋯</button>
                            </div>
                        </div>
                        <div style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px;" title="${m(j.hpath)}">${m(j.hpath||"/"+j.id)}</div>
                    </div>
                    <div style="padding:6px 8px;border-radius:6px;background:rgba(245,158,11,0.04);border:1px solid rgba(245,158,11,0.25);">
                        <div style="display:flex;align-items:center;justify-content:space-between;">
                            <strong style="color:#d97706;font-size:11.5px;">📑 候选副本 (${G.hasBody?`${G.bodyChars} 字正文`:"无正文"} · ${X.length} 块)</strong>
                            <div style="display:flex;gap:4px;">
                                <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${G.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${G.id}" data-doc-box="${G.box}" style="padding:1px 5px;font-size:10px;" title="原生菜单">⋯</button>
                            </div>
                        </div>
                        <div style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px;" title="${m(G.hpath)}">${m(G.hpath||"/"+G.id)}</div>
                    </div>
                </div>

                <div class="lv-diff-rows-container" style="max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;padding:6px;background:rgba(15,23,42,0.02);border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11px;">
                    ${K.rows.length===0?`
                        <div style="text-align:center;padding:16px;color:var(--lv-lp-text-sub,#64748b);">两篇文档当前均暂无正文段落（或均为 0 字空壳）</div>
                    `:K.rows.map(P=>P.type==="identical"?`
                                <div class="lv-diff-grid" style="padding:3px 6px;border-radius:4px;background:rgba(15,23,42,0.02);opacity:0.65;font-size:10.5px;">
                                    <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${m(P.blockA.content)}"><span style="color:#64748b;">[相同]</span> ${m(P.blockA.content)}</div>
                                    <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${m(P.blockB.content)}"><span style="color:#64748b;">[相同]</span> ${m(P.blockB.content)}</div>
                                </div>
                            `:P.type==="diff"?`
                                <div class="lv-diff-grid" style="padding:4px 6px;border-radius:4px;background:rgba(15,23,42,0.03);">
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(239,68,68,0.06);border-left:2px solid #ef4444;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#ef4444;font-weight:700;margin-bottom:2px;">真身原段 (${P.blockA.type})</div>
                                        ${P.blockA.diffHtml||m(P.blockA.content)}
                                    </div>
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(16,185,129,0.06);border-left:2px solid #10b981;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#059669;font-weight:700;margin-bottom:2px;">副本修改 (${P.blockB.type})</div>
                                        ${P.blockB.diffHtml||m(P.blockB.content)}
                                    </div>
                                </div>
                            `:P.type==="unique_a"?`
                                <div class="lv-diff-grid" style="padding:4px 6px;border-radius:4px;background:rgba(15,23,42,0.03);">
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(16,185,129,0.06);border-left:2px solid #10b981;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#059669;font-weight:700;margin-bottom:2px;">+ 仅真身含有 (${P.blockA.type})</div>
                                        ${m(P.blockA.content)}
                                    </div>
                                    <div style="padding:6px;color:var(--lv-lp-text-sub,#64748b);font-style:italic;opacity:0.4;display:flex;align-items:center;">(副本缺失此段)</div>
                                </div>
                            `:`
                                <div class="lv-diff-grid" style="padding:4px 6px;border-radius:4px;background:rgba(15,23,42,0.03);">
                                    <div style="padding:6px;color:var(--lv-lp-text-sub,#64748b);font-style:italic;opacity:0.4;display:flex;align-items:center;">(真身缺失此段)</div>
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(245,158,11,0.06);border-left:2px solid #d97706;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#d97706;font-weight:700;margin-bottom:2px;">+ 仅副本含有 (${P.blockB.type})</div>
                                        ${m(P.blockB.content)}
                                    </div>
                                </div>
                            `).join("")}
                </div>

                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:4px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));flex-wrap:wrap;gap:6px;">
                    <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">💡 快捷处置建议：若副本含独有内容，推荐【增量合并】；若属于冗余分叉，可直接【移入回收站】</span>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;">
                        <button type="button" class="lv-qw-tag-chip lv-merge-pair-btn" data-keep-id="${j.id}" data-candidate-id="${G.id}" data-candidate-box="${G.box}" style="padding:3px 10px;font-size:11px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">🔄 增量合并进真身</button>
                        <button type="button" class="lv-qw-tag-chip lv-set-keep-btn" data-group-index="${ut}" data-group-title="${m(D.title)}" data-doc-id="${G.id}" style="padding:3px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);">🔄 设为真身</button>
                        <button type="button" class="lv-qw-tag-chip lv-rename-doc-btn" data-doc-id="${G.id}" data-doc-box="${G.box}" data-doc-title="${m(D.title)}" style="padding:3px 8px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">✏️ 改名</button>
                        <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${G.id}" data-doc-box="${G.box}" data-child-count="${G.childCount||0}" data-doc-title="${m(D.title)}" style="padding:3px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.2);">🧹 移入回收站</button>
                    </div>
                </div>
            </div>
        `};q?.addEventListener("click",async n=>{let D=n.target?.closest(".lv-conflict-tab");if(D){n.stopPropagation(),z(6),e=D.getAttribute("data-tab")||"doc-titles",pt();return}let I=n.target?.closest(".lv-reconcile-filter-chip");if(I){n.stopPropagation(),z(4),x=I.getAttribute("data-cat")||"all",pt();return}if(n.target?.closest(".lv-ai-health-btn")){if(n.stopPropagation(),z(6),c=!c,!c&&h){M(),vt();return}if(c&&!N){M();let g=It();E=g,h=!0,vt(),F.aiSummarizeVaultHealth({dupDocGroups:t,conflictDocs:r,orphanDailyNotes:l,dupClips:o},{signal:g.signal}).then(k=>{g.signal.aborted||E!==g||!q?.isConnected||(E=null,v?.destroy(),v=null,N=k,h=!1,vt())}).catch(()=>{g.signal.aborted||E!==g||(M(),c=!1,vt())})}else vt();return}if(n.target?.closest(".lv-close-health-btn")){n.stopPropagation(),M(),c=!1,vt();return}let Z=n.target?.closest(".lv-min-len-btn");if(Z){n.stopPropagation(),z(6),d=Number(Z.getAttribute("data-len"))||6,T?.id&&tt&&(tt.innerHTML=`<div style="text-align:center;padding:32px;color:var(--lv-lp-accent);">🔍 正在按敏感度 ≥${d}字 检索重复块…</div>`,F.scanDocDuplicateBlocks(T.id,d).then(g=>{p=g,pt()}));return}let G=n.target?.closest(".lv-doc-jump-btn");if(G){n.stopPropagation();let g=G.getAttribute("data-doc-id");g&&ve(g);return}let w=n.target?.closest(".lv-doc-recycle-btn");if(w){n.stopPropagation();let g=w.getAttribute("data-doc-id"),k=w.getAttribute("data-doc-box"),C=Number(w.getAttribute("data-child-count")||0);if(C>0&&typeof R<"u"){let B=w.getAttribute("data-doc-title")||"该文档";if(!await Et("⚠️ 安全拦截告警",`文档《${B}》下含有 ${C} 篇子文档！
移入废纸篓将同时级联移动这 ${C} 篇子文档。

请确认是否仍要移入回收站？`))return}g&&(z(8),F.safeRemoveDocToRecycle(g,k||void 0).then(B=>{B&&(_.capsule({source:"查重对账",message:"✓ 冗余副本已移入废纸篓（可随时撤销还原）",duration:2500,level:"info",archive:!1}),et())}));return}let X=n.target?.closest(".lv-set-keep-btn");if(X){n.stopPropagation(),z(4);let g=xt(X),k=X.getAttribute("data-doc-id");g&&k&&(g.recommendedKeepId=k,pt());return}let K=n.target?.closest(".lv-rename-doc-btn");if(K){n.stopPropagation(),z(4);let g=K.getAttribute("data-doc-id"),k=K.getAttribute("data-doc-box"),C=K.getAttribute("data-doc-title")||"";if(g&&typeof R<"u"){let B=await me("✏️ 文档区分改名",`请输入《${C}》的新标题（消除同名混淆）：`,`${C} (区分)`);if(B&&B.trim()&&B.trim()!==C){K.disabled=!0,K.textContent="改名中…";let U=await F.renameDoc(g,B.trim(),k||void 0);U.ok?(_.capsule({source:"对账改名",message:`✓ 已成功改名为《${B.trim()}》`,duration:2500,level:"success",archive:!1}),et()):(K.disabled=!1,K.textContent="✏️ 改名",_.capsule({source:"对账改名",message:`改名失败: ${rt(U.error,"未知错误")}`,duration:2500,level:"error",archive:!1}))}}return}let ut=n.target?.closest(".lv-toggle-whitelist-group-btn");if(ut){n.stopPropagation(),z(6);let g=xt(ut),k=g?.title||ut.getAttribute("data-group-title"),C=ut.getAttribute("data-action");k&&(C==="add"?(Wt(k),_.capsule({source:"对账白名单",message:`✓ 已将《${k}》加入白名单`,duration:2200,level:"info",archive:!1})):(Ft(k),_.capsule({source:"对账白名单",message:`✓ 已将《${k}》移出白名单`,duration:2200,level:"info",archive:!1})),g&&(g.isIgnored=C==="add"),pt());return}let H=n.target?.closest(".lv-clean-group-empty-btn");if(H){n.stopPropagation(),z(8);let g=xt(H);if(g){let k=g.docs.filter(C=>C.id!==g.recommendedKeepId&&Dt(C));if(k.length>0){H.disabled=!0,H.textContent="清理中…";let C=0,B=0;for(let Q of k)await F.safeRemoveDocToRecycle(Q.id,Q.box)?C++:B++;let U=B>0?`（${B} 篇已失效跳过）`:"";_.capsule({source:"查重对账",message:C>0?`✓ 已清理 ${C} 篇空文档副本${U}`:"本组空文档已不存在或已清理",duration:2500,level:C>0?"success":"info",archive:!1}),et()}}return}let P=n.target?.closest(".lv-group-diff-btn");if(P){n.stopPropagation(),z(6);let g=xt(P);if(g){let C=P.getAttribute("data-drawer-id")||m(g.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_"),B=q?.querySelector(`.lv-diff-drawer-${C}`);if(B){if(B.style.display!=="none"){B.style.display="none";return}B.style.display="block",wt(B,g,C)}}return}let bt=n.target?.closest(".lv-merge-pair-btn");if(bt){n.stopPropagation(),z(8);let g=bt.getAttribute("data-keep-id"),k=bt.getAttribute("data-candidate-id"),C=bt.getAttribute("data-candidate-box");if(g&&k){bt.disabled=!0,bt.textContent="合并中…";let B=await F.mergeDocBlocks(g,k,{recycleSource:!0,sourceBox:C||void 0});_.capsule({source:"对账合并",message:B.msg,duration:3500,level:B.ok?B.recycled===!1?"warn":"success":"error",archive:!1}),et()}return}let _t=n.target?.closest(".lv-group-ai-judge-btn");if(_t){n.stopPropagation(),z(6);let g=xt(_t);if(g){let C=_t.getAttribute("data-drawer-id")||m(g.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_"),B=q?.querySelector(`.lv-ai-drawer-${C}`);if(B)if(B.style.display==="none"){let U=b.get(C);if(U){try{U.ctrl?.abort()}catch{}try{U.handle?.destroy()}catch{}b.delete(C)}let Q=g.docs[0],V=g.docs[1]||Q;if(!Q||!V){B.style.display="none";return}let lt=It();B.style.display="block";let Ct=at(B,{scenario:"doc-judge",compact:!0,title:`🤖 AI 双文档语义研判 · 《${g.title}》`,cancelLabel:"⏹ 取消研判",signal:lt.signal,onCancel:()=>{try{lt.abort(new DOMException("User cancelled","AbortError"))}catch{lt.abort()}b.delete(C),Ct.destroy(),B.style.display="none"}});b.set(C,{ctrl:lt,handle:Ct}),Promise.all([F.getDocPreviewSnippet(Q.id,500),F.getDocPreviewSnippet(V.id,500)]).then(async([Ut,Ae])=>{if(lt.signal.aborted||b.get(C)?.ctrl!==lt||!B.isConnected)return;let Ge={id:Q.id,title:g.title,box:Q.box,hpath:Q.hpath,updated:Q.updated,length:Q.length,snippet:Ut},We={id:V.id,title:g.title,box:V.box,hpath:V.hpath,updated:V.updated,length:V.length,snippet:Ae},ct=await zt.judgeDocPair(Ge,We,{signal:lt.signal});lt.signal.aborted||b.get(C)?.ctrl!==lt||!B.isConnected||(Ct.destroy(),b.delete(C),B.innerHTML=`
                                <div style="display:flex;flex-direction:column;gap:8px;">
                                    <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(124,58,237,0.15);padding-bottom:6px;">
                                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                            <span style="font-weight:700;color:#7c3aed;">🤖 AI 对账智能参谋研判</span>
                                            <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(124,58,237,0.1);color:#7c3aed;font-weight:600;">${ct.channel==="siyuan"||ct.channel==="siyuan-ai"?"🟢 思源内核智能体":ct.channel==="user_custom"?"🔵 自定义 Key":ct.channel==="ollama"?"🟣 本地 Ollama":ct.channel==="public_free"?"🌐 免费公用通道 (已脱敏)":"⚡ 启发式离线引擎"}${ct.latencyMs?` · ${ct.latencyMs}ms`:""}</span>
                                            ${ct.fallbackTrace?`<span style="font-size:9.5px;padding:1px 5px;border-radius:3px;background:rgba(245,158,11,0.15);color:#d97706;" title="降级链路: ${m(ct.fallbackTrace)}">⚠️ 自动降级</span>`:""}
                                            <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(15,23,42,0.06);color:var(--lv-lp-text-sub);">相似度: 约 ${ct.similarityPercent}%</span>
                                        </div>
                                        <button type="button" class="lv-qw-tag-chip lv-close-ai-drawer-btn" data-drawer-id="${C}" style="padding:1px 6px;font-size:10px;">收起</button>
                                    </div>
                                    <div class="lv-diff-grid">
                                        <div style="padding:6px 8px;border-radius:6px;background:rgba(15,23,42,0.02);border:1px solid var(--lv-lp-border);font-size:10.5px;">
                                            <strong style="color:var(--lv-lp-text);">📄 文档 A (${Q.length}字)</strong>
                                            <div style="color:var(--lv-lp-text-sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${m(Q.hpath)}">${m(Q.hpath||"/"+Q.id)}</div>
                                            <div style="margin-top:4px;color:var(--lv-lp-text);font-family:monospace;background:var(--lv-lp-card-bg);padding:4px 6px;border-radius:4px;border:1px solid var(--lv-lp-border);max-height:60px;overflow-y:auto;">${m(Ut||"(无正文)")}</div>
                                        </div>
                                        <div style="padding:6px 8px;border-radius:6px;background:rgba(15,23,42,0.02);border:1px solid var(--lv-lp-border);font-size:10.5px;">
                                            <strong style="color:var(--lv-lp-text);">📄 文档 B (${V.length}字)</strong>
                                            <div style="color:var(--lv-lp-text-sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${m(V.hpath)}">${m(V.hpath||"/"+V.id)}</div>
                                            <div style="margin-top:4px;color:var(--lv-lp-text);font-family:monospace;background:var(--lv-lp-card-bg);padding:4px 6px;border-radius:4px;border:1px solid var(--lv-lp-border);max-height:60px;overflow-y:auto;">${m(Ae||"(无正文)")}</div>
                                        </div>
                                    </div>
                                    <div style="padding:8px 10px;border-radius:6px;background:rgba(124,58,237,0.04);border-left:3px solid #7c3aed;font-size:11px;line-height:1.55;color:var(--lv-lp-text);white-space:pre-wrap;">${m(ct.rawMarkdown)}</div>
                                    <div style="display:flex;align-items:center;justify-content:space-between;padding-top:4px;border-top:1px dashed var(--lv-lp-border);flex-wrap:wrap;gap:6px;">
                                        <span style="font-size:10px;color:var(--lv-lp-text-sub);">🔒 决策权 100% 由您掌控：支持一键采纳 AI 方案或手动处置：</span>
                                        <div style="display:flex;gap:4px;flex-wrap:wrap;">
                                            ${ct.suggestedAction==="merge-incremental"?`
                                                <button type="button" class="lv-qw-tag-chip lv-merge-pair-btn" data-keep-id="${Q.id}" data-candidate-id="${V.id}" data-candidate-box="${V.box}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">⚡ 采纳 AI：智能合并增量</button>
                                            `:ct.suggestedAction==="keep-second"?`
                                                <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${Q.id}" data-doc-box="${Q.box}" data-child-count="${Q.childCount||0}" data-doc-title="${m(g.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);font-weight:700;">⚡ 采纳 AI：清理空壳 A</button>
                                            `:ct.suggestedAction==="keep-first"?`
                                                <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${V.id}" data-doc-box="${V.box}" data-child-count="${V.childCount||0}" data-doc-title="${m(g.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);font-weight:700;">⚡ 采纳 AI：清理空壳 B</button>
                                            `:ct.suggestedRenameTitle?`
                                                <button type="button" class="lv-qw-tag-chip lv-adopt-rename-btn" data-doc-id="${V.id}" data-doc-box="${V.box}" data-new-title="${m(ct.suggestedRenameTitle)}" style="padding:2px 8px;font-size:10.5px;color:#059669;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);font-weight:700;">⚡ 采纳 AI：改名《${m(ct.suggestedRenameTitle)}》</button>
                                            `:""}
                                            <button type="button" class="lv-qw-tag-chip lv-toggle-whitelist-group-btn" data-group-title="${m(g.title)}" data-action="add" style="padding:2px 8px;font-size:10.5px;color:#059669;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);font-weight:700;">🟢 保留两者(加白名单)</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${V.id}" data-doc-box="${V.box}" data-child-count="${V.childCount||0}" data-doc-title="${m(g.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.2);">仅保留 A (回收 B)</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${Q.id}" data-doc-box="${Q.box}" data-child-count="${Q.childCount||0}" data-doc-title="${m(g.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.2);">仅保留 B (回收 A)</button>
                                        </div>
                                    </div>
                                </div>
                            `)}).catch(()=>{lt.signal.aborted||b.get(C)?.ctrl!==lt||(Ct.destroy(),b.delete(C),B.style.display="none")})}else{let U=b.get(C);if(U){try{U.ctrl?.abort()}catch{}try{U.handle?.destroy()}catch{}b.delete(C)}B.style.display="none"}}return}let kt=n.target?.closest(".lv-adopt-rename-btn");if(kt){n.stopPropagation(),z(6);let g=kt.getAttribute("data-doc-id"),k=kt.getAttribute("data-doc-box"),C=kt.getAttribute("data-new-title");if(g&&C){kt.disabled=!0,kt.textContent="改名中…";let B=await F.renameDoc(g,C,k||void 0);B.ok?(_.capsule({source:"对账改名",message:`✓ 已成功改名为《${C}》`,duration:2500,level:"success",archive:!1}),et()):(kt.disabled=!1,_.capsule({source:"对账改名",message:`改名失败: ${rt(B.error,"未知错误")}`,duration:2500,level:"error",archive:!1}))}return}let Ee=n.target?.closest(".lv-close-ai-drawer-btn");if(Ee){n.stopPropagation();let g=Ee.getAttribute("data-drawer-id");if(g){let k=b.get(g);if(k){try{k.ctrl?.abort()}catch{}try{k.handle?.destroy()}catch{}b.delete(g)}let C=q?.querySelector(`.lv-ai-drawer-${g}`);C&&(C.style.display="none")}return}let De=n.target?.closest(".lv-close-diff-drawer-btn");if(De){n.stopPropagation();let g=De.getAttribute("data-drawer-id");if(g){let k=q?.querySelector(`.lv-diff-drawer-${g}`);k&&(k.style.display="none")}return}let Tt=n.target?.closest(".lv-group-recycle-btn");if(Tt){n.stopPropagation();let g=xt(Tt);if(!g){_.capsule({source:"查重对账",message:"未定位到目标文档组，请刷新后重试",duration:2500,level:"warn",archive:!1});return}let k=g.docs.filter(U=>U.id!==g.recommendedKeepId);if(k.length===0){_.capsule({source:"查重对账",message:"本组仅保留推荐真身，暂无可清理副本",duration:2500,level:"info",archive:!1});return}let C=k.reduce((U,Q)=>U+(Q.childCount||0),0);if(C>0&&typeof R<"u"){let U=[];for(let V of k){if((V.childCount||0)<=0)continue;let lt=await F.listChildDocs(V);U.push(`📄 ${V.hpath||V.id}（含 ${V.childCount} 篇子文档）`);for(let Ct of lt.slice(0,8))U.push(`  • ${Ct.title||Ct.id}`);lt.length>8&&U.push(`  …另 ${lt.length-8} 篇`)}if(!await Et("⚠️ 安全拦截告警",`待清理的副本中含有子文档（共 ${C} 篇），继续清理将一并级联移入废纸篓：

${U.join(`
`)}

请确认是否继续清理？`))return}z(8),Tt.disabled=!0;let B=Tt.textContent;Tt.textContent="清理中…";try{let U=0,Q=0;for(let V of k)await F.safeRemoveDocToRecycle(V.id,V.box)?U++:Q++;if(U>0){let V=Q>0?`（${Q} 篇已失效跳过）`:"";_.capsule({source:"查重对账",message:`✓ 已将《${g.title}》的 ${U} 篇副本移入废纸篓${V}`,duration:3e3,level:"success",archive:!1})}else _.capsule({source:"查重对账",message:`本组 ${k.length} 篇副本已不存在或已被其他端清理，无需重复操作`,duration:3e3,level:"info",archive:!1});et()}catch{Tt.disabled=!1,Tt.textContent=B,_.capsule({source:"查重对账",message:"清理副本过程中发生异常，请重试",duration:3e3,level:"error",archive:!1})}return}let Le=n.target?.closest(".lv-doc-snippet-btn");if(Le){n.stopPropagation();let g=Le.getAttribute("data-doc-id");if(g){let k=q?.querySelector(`.lv-snippet-drawer-${g}`);k&&(k.style.display==="none"?(k.style.display="block",k.textContent="摘要检索中…",F.getDocPreviewSnippet(g).then(C=>{k.textContent=C?`📄 正文速览：${C}`:"（此文档暂无段落正文或为空文档）"})):k.style.display="none")}return}let ht=n.target?.closest(".lv-block-single-dedup-btn");if(ht){if(n.stopPropagation(),ht.disabled)return;let g=(ht.getAttribute("data-block-ids")||"").split(",").filter(Boolean);if(T?.id&&g.length>1){z(8);let k=ht.textContent||"单文档排重";ht.disabled=!0,ht.setAttribute("aria-busy","true"),ht.textContent="排重中…",F.deduplicateDocBlocks(T.id,d,g).then(C=>{_.capsule({source:"段落排重",message:`✓ 已从当前文档剔除 ${C.removedCount} 处冗余块（保留首块）`,duration:2500,level:"success",archive:!1}),et()}).catch(C=>{_.capsule({source:"段落排重",message:`排重失败：${rt(C,"未知原因")}`,duration:2600,level:"error",archive:!1})}).finally(()=>{ht.isConnected&&(ht.disabled=!1,ht.removeAttribute("aria-busy"),ht.textContent=k)})}return}let Ot=n.target?.closest(".lv-conflict-merge-btn");if(Ot){n.stopPropagation(),z(8);let g=Ot.getAttribute("data-conflict-id"),k=Ot.getAttribute("data-base-id");if(g&&k){Ot.disabled=!0,Ot.textContent="合并中…";let C=await F.mergeDocBlocks(k,g,{recycleSource:!0});_.capsule({source:"冲突合并",message:C.msg,duration:3500,level:C.ok?C.recycled===!1?"warn":"success":"error",archive:!1}),et()}return}let Mt=n.target?.closest(".lv-conflict-rename-btn");if(Mt){n.stopPropagation(),z(4);let g=Mt.getAttribute("data-doc-id"),k=Mt.getAttribute("data-doc-box"),C=Mt.getAttribute("data-suggested-title")||"分叉文档";if(g&&typeof R<"u"){let B=await me("✏️ 冲突文档规范改名","请为该冲突文档输入规范名称：",C);if(B&&B.trim()){Mt.disabled=!0,Mt.textContent="改名中…";let U=await F.renameDoc(g,B.trim(),k||void 0);U.ok?(_.capsule({source:"冲突改名",message:`✓ 已规范改名为《${B.trim()}》`,duration:2500,level:"success",archive:!1}),et()):(Mt.disabled=!1,_.capsule({source:"冲突改名",message:`改名失败: ${rt(U.error,"未知错误")}`,duration:2500,level:"error",archive:!1}))}}return}let Rt=n.target?.closest(".lv-recycle-all-conflicts-btn");if(Rt){if(n.stopPropagation(),Rt.disabled||r.length===0||(z(8),!await Et("🧹 一键清理同步冲突副本",`确认将全部 ${r.length} 篇同步冲突分叉文档移入废纸篓？（可随时从废纸篓还原）`)))return;let k=Rt.textContent||"🧹 一键清理全部冲突";Rt.disabled=!0,Rt.textContent="清理中…";try{let B=(await Promise.all(r.map(U=>F.safeRemoveDocToRecycle(U.id,U.box)))).filter(Boolean).length;_.capsule({source:"冲突治理",message:`✓ 已将 ${B} 篇同步分叉文档移入废纸篓`,duration:2500,level:"success",archive:!1}),et()}catch(C){_.capsule({source:"冲突治理",message:`清理失败：${rt(C,"请稍后重试")}`,duration:2800,level:"error",archive:!1})}finally{Rt.isConnected&&(Rt.disabled=!1,Rt.textContent=k)}return}let ce=n.target?.closest(".lv-clean-lifelog-btn");if(ce){n.stopPropagation(),z(8),ce.textContent="清洗中…",F.deduplicateDailyLifeLogs(void 0,!1).then(g=>{_.capsule({source:"日记对账",message:`✓ 已剔除 ${g.removedCount} 条多端重复追加的流水`,duration:2500,level:"success",archive:!1}),et()}).catch(g=>{ce.textContent="🧹 一键清洗重复流水",_.capsule({source:"日记对账",message:`清洗失败（已中止）：${rt(g,"查询失败")}`,duration:3e3,level:"error",archive:!1})});return}if(n.target?.closest(".lv-toggle-ignored-filter-btn")){n.stopPropagation(),z(4),A=!A,pt();return}let de=n.target?.closest(".lv-export-audit-btn");if(de){n.stopPropagation(),z(8),de.textContent="生成中…";let g=F.generateAuditReportMarkdown({dupDocGroups:t,conflictDocs:r,dupLifeLogState:a,dupClips:o,currentDoc:T?{id:T.id,title:T.title}:void 0,docDupBlocks:p});try{typeof At<"u"&&At.clipboard&&At.clipboard.writeText(g)}catch{}F.saveAuditReportToHub(g).then(k=>{de.textContent="📄 导出对账单",k.ok?_.card({title:"📄 对账审计单已生成并安全归档",message:`全库对账报告已复制至剪贴板，并安全归档至「🐴 小驴生态${k.path}」！`,actions:[{label:"打开对账文档",primary:!0,onClick:()=>{k.docId&&ve(k.docId)}}],level:"success",duration:6500}):_.capsule({source:"对账审计",message:"✓ 全库对账报告已复制至剪贴板（Markdown）",duration:3200,level:"success"})});return}let pe=n.target?.closest(".lv-block-locate-btn");if(pe){n.stopPropagation(),z(6);let g=pe.getAttribute("data-block-id"),k=pe.getAttribute("data-root-id");g&&(Be(g,k||void 0),_.capsule({source:"定位高亮",message:"已在编辑器高亮聚焦首块位置",duration:2e3,level:"info",archive:!1}));return}if(n.target?.closest(".lv-toggle-benign-filter-btn")){n.stopPropagation(),z(6),u=!u,pt();return}let Yt=n.target?.closest(".lv-merge-orphan-daily-btn");if(Yt){n.stopPropagation();let g=Yt.getAttribute("data-orphan-id");g&&(z(8),Yt.disabled=!0,Yt.textContent="处理中…",F.mergeOrphanDailyNote(g).then(k=>{_.capsule({source:"日记对账",message:k.msg,duration:3500,level:k.ok?"success":"error",archive:!1}),et()}));return}let ue=n.target?.closest(".lv-batch-merge-orphans-btn");if(ue){n.stopPropagation(),z(8),ue.disabled=!0,ue.textContent="批量归并中…";let g=await F.batchMergeOrphanDailyNotes();_.capsule({source:"日记对账",message:`✓ 批量治理完成：已归并 ${g.mergedTotal} 条流水，清理 ${g.cleanedTotal} 篇孤立文档`,duration:3800,level:"success",archive:!1}),et();return}let Re=n.target?.closest(".lv-whitelist-remove-item-btn");if(Re){n.stopPropagation(),z(6);let g=Re.getAttribute("data-title");g&&(Ft(g),_.capsule({source:"白名单",message:`✓ 已将《${g}》移出白名单`,duration:2e3,level:"info",archive:!1}),pt());return}if(n.target?.closest(".lv-clear-whitelist-btn")){n.stopPropagation(),z(8),typeof R<"u"&&await Et("🛡️ 清空白名单确认",`确认清空所有已忽略的白名单标题吗？

清空后全库同名检测将重新提示这些文档。`)&&(te(new Set),_.capsule({source:"白名单",message:"✓ 白名单已清空",duration:2e3,level:"info",archive:!1}),pt());return}let Jt=n.target?.closest(".lv-doc-more-btn");if(Jt){n.stopPropagation(),z(4);let g=Jt.getAttribute("data-doc-id"),k=Jt.getAttribute("data-doc-box");if(g&&k){let C=Jt.getBoundingClientRect();ye({notebookId:k,docId:g,position:{x:C.left,y:C.bottom+4}})}return}let $t=n.target?.closest(".lv-recycle-clip-group-btn");if($t){if(n.stopPropagation(),$t.disabled)return;let g=$t.getAttribute("data-clip-url"),k=o.find(C=>C.url===g);if(k&&k.docIds.length>1){z(8);let C=k.docIds.slice(1);if(!await Et("🧹 清理重复网页剪藏",`确认将「${k.title||k.url}」的 ${C.length} 篇冗余剪藏移入废纸篓？（保留最早主文档，可随时还原）`))return;let U=$t.textContent||"🧹 清理冗余";$t.disabled=!0,$t.textContent="清理中…";try{let V=(await Promise.all(C.map(lt=>{let Ct=k.docs?.find(Ut=>Ut.id===lt);return F.safeRemoveDocToRecycle(lt,Ct?.box)}))).filter(Boolean).length;_.capsule({source:"剪藏去重",message:`✓ 已清理 ${V} 篇重复网页剪藏`,duration:2500,level:"success",archive:!1}),et()}catch(Q){_.capsule({source:"剪藏去重",message:`清理失败：${rt(Q,"请稍后重试")}`,duration:2800,level:"error",archive:!1})}finally{$t.isConnected&&($t.disabled=!1,$t.textContent=U)}}return}let ge=n.target?.closest(".lv-safe-empty-cleanup-btn");if(ge&&s&&s.candidates.length>0){n.stopPropagation(),z(8);let g=s.candidates,k=g.slice(0,8).map(B=>`• ${B.kind==="empty_daily"?"空日记":"未命名"}《${B.title}》(${B.boxName})`).join(`
`);if(await Et("🧹 12-01 空日记 / 未命名安全清理二次确认",`Dry-Run 已严格核验以下 ${g.length} 篇文档均为 0 字、0 子块、0 子文档：

${k}${g.length>8?`
…等共 ${g.length} 篇`:""}

清理时将再次实时复验并移入废纸篓（可随时撤销恢复），绝不误删非空文档。确认清理？`)){ge.disabled=!0,ge.textContent="安全清理中…";let B=await F.executeSafeEmptyCleanup(g.map(U=>U.id),{confirmed:!0});_.capsule({source:"安全清理向导",message:B.msg,duration:3500,level:B.recycledCount>0?"success":"info",archive:!1}),et()}return}}),q?.addEventListener("contextmenu",n=>{let D=n.target?.closest(".lv-doc-entry-row");if(D){let I=D.getAttribute("data-doc-id"),J=D.getAttribute("data-doc-box");I&&J&&(n.preventDefault(),n.stopPropagation(),ye({notebookId:J,docId:I,position:{x:n.clientX,y:n.clientY}}))}}),q?.addEventListener("change",async n=>{let D=n.target?.closest(".lv-diff-cand-select");if(D){n.stopPropagation();let I=xt(D),j=D.getAttribute("data-drawer-id")||(I?m(I.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_"):""),Z=q?.querySelector(`.lv-diff-drawer-${j}`);I&&Z&&wt(Z,I,j,D.value);return}}),et()}function je(){let e=y.getCompassChunkSync?.();if(e&&typeof e.mountQuickModal=="function"){Se();return}typeof y.loadCompassChunk=="function"&&y.loadCompassChunk().then(()=>{Se()}).catch(()=>{})}return{version:Ht,computeStringSimilarity:le,computeInlineTokenDiff:Ce,computeBlockLevelLcsDiff:se,lvDeduplicator:F,openConflictResolverDialog:je,RECONCILE_REPORT_CARD_CSS:jt,createReconcileReportModel:Qt,summarizeReconcileReport:Zt,ensureReconcileReportStyles:e=>Xt(e||L),renderReconcileReportCard:(e,t)=>be(e,{...t,doc:t?.doc||L})}}var Me={protocol:210,init:Te};try{if(typeof window<"u"){let y=window;y.__LV_KIT_CHUNKS__||(y.__LV_KIT_CHUNKS__={}),y.__LV_KIT_CHUNKS__["lv-kit-reconcile"]=Me}}catch{}var Ze=Me;return Ve(Xe);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-reconcile"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
