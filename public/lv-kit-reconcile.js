/* lv-kit-reconcile v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var fe=Object.defineProperty;var Ke=Object.getOwnPropertyDescriptor;var Ye=Object.getOwnPropertyNames;var Je=Object.prototype.hasOwnProperty;var Ue=(y,A)=>{for(var L in A)fe(y,L,{get:A[L],enumerable:!0})},Ve=(y,A,L,$)=>{if(A&&typeof A=="object"||typeof A=="function")for(let it of Ye(A))!Je.call(y,it)&&it!==L&&fe(y,it,{get:()=>A[it],enumerable:!($=Ke(A,it))||$.enumerable});return y};var Qe=y=>Ve(fe({},"__esModule",{value:!0}),y);var tn={};Ue(tn,{RECONCILE_REPORT_CARD_CSS:()=>jt,RECONCILE_REPORT_STYLE_ID:()=>Vt,createReconcileChunk:()=>Me,createReconcileReportModel:()=>Qt,default:()=>Xe,ensureReconcileReportStyles:()=>Xt,renderReconcileReportCard:()=>be,summarizeReconcileReport:()=>Zt});var Vt="lv-reconcile-report-styles",jt=`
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
`;function Qt(y){let A=Array.isArray(y.conflicts)?y.conflicts.filter($=>!!($&&typeof $=="object")).map($=>({id:String($.id??""),title:String($.title??""),reason:String($.reason??""),...$.detail!==void 0?{detail:String($.detail)}:{}})):[],L=Array.isArray(y.diffs)?y.diffs.filter($=>!!($&&typeof $=="object")).map($=>({id:String($.id??""),title:String($.title??""),action:$.action||"update",...$.beforeSummary!==void 0?{beforeSummary:String($.beforeSummary)}:{},...$.afterSummary!==void 0?{afterSummary:String($.afterSummary)}:{},...$.reason!==void 0?{reason:String($.reason)}:{}})):void 0;return{scope:String(y.scope||"default"),mode:y.mode||"dry-run",title:y.title?String(y.title):void 0,beforeCount:Math.max(0,Number(y.beforeCount)||0),afterCount:Math.max(0,Number(y.afterCount)||0),migratedCount:Math.max(0,Number(y.migratedCount)||0),skippedCount:Math.max(0,Number(y.skippedCount)||0),conflicts:A,backupPath:String(y.backupPath||""),backupSha256:String(y.backupSha256||""),rollbackReady:!!y.rollbackReady,generatedAt:y.generatedAt?String(y.generatedAt):void 0,...L?{diffs:L}:{}}}function Zt(y){let A=String(y.backupSha256||"").trim(),L=Array.isArray(y.conflicts)?y.conflicts.length:0;return{delta:(Number(y.afterCount)||0)-(Number(y.beforeCount)||0),conflictCount:L,hasConflicts:L>0,integrityVerified:!!(A&&/^[a-f0-9]{16,}$/i.test(A)),shortSha256:A?A.length>16?`${A.slice(0,12)}…${A.slice(-4)}`:A:"无校验码"}}function Xt(y){let A=y||(typeof document<"u"?document:null);if(!(!A||typeof A.getElementById!="function"||typeof A.createElement!="function"))try{if(A.getElementById(Vt))return;let L=A.createElement("style");L.id=Vt,L.textContent=jt,(A.head||A.documentElement||A.body)?.appendChild?.(L)}catch{}}function K(y,A,L,$){let it=y.createElement(A);return L&&(it.className=L),$!==void 0&&(it.textContent=$),it}function be(y,A){let L=A?.doc||(typeof document<"u"?document:null);if(!L||typeof L.createElement!="function")throw new Error("[renderReconcileReportCard] Document is unavailable");Xt(L);let $=Qt(y),it=Zt($),dt=L.createElement("section");dt.className="lv-reconcile-report-card",dt.setAttribute("data-lv-ui","1"),dt.setAttribute("data-lv-reconcile-scope",$.scope),dt.setAttribute("data-lv-reconcile-mode",$.mode||"dry-run"),A?.theme&&A.theme!=="auto"&&dt.setAttribute("data-lv-theme",A.theme);let Rt=K(L,"div","lv-rr-header"),Ht=K(L,"div","lv-rr-title-wrap"),h=K(L,"h3","lv-rr-title",$.title||`对账单摘要 · ${$.scope}`),Bt=K(L,"div","lv-rr-meta");Bt.appendChild(K(L,"span","lv-rr-pill",`作用域: ${$.scope}`)),$.generatedAt&&Bt.appendChild(K(L,"span","",`时间: ${$.generatedAt}`)),Ht.appendChild(h),Ht.appendChild(Bt);let _=$.mode==="commit"?"✅ 已提交落盘":$.mode==="rollback"?"↩️ 已回滚恢复":"🔍 Dry-Run 差异预演",Gt=$.mode==="commit"?"lv-rr-pill lv-rr-pill--ok":$.mode==="rollback"?"lv-rr-pill lv-rr-pill--warn":"lv-rr-pill",te=K(L,"span",Gt,_);Rt.appendChild(Ht),Rt.appendChild(te),dt.appendChild(Rt);let Wt=K(L,"div","lv-rr-metrics"),Ft=it.delta>0?`+${it.delta}`:String(it.delta),ee=[{label:"迁移前数量",value:String($.beforeCount)},{label:`迁移后数量 (${Ft})`,value:String($.afterCount)},{label:"已迁移",value:String($.migratedCount)},{label:"已跳过",value:String($.skippedCount)}];for(let z of ee){let S=K(L,"div","lv-rr-metric");S.appendChild(K(L,"span","lv-rr-metric-label",z.label)),S.appendChild(K(L,"span","lv-rr-metric-value",z.value)),Wt.appendChild(S)}dt.appendChild(Wt);let St=K(L,"div","lv-rr-backup"),Nt=K(L,"div","lv-rr-backup-row");Nt.appendChild(K(L,"strong","","备份与可回滚校验")),Nt.appendChild(K(L,"span",$.rollbackReady?"lv-rr-pill lv-rr-pill--ok":"lv-rr-pill lv-rr-pill--warn",$.rollbackReady?"🛡️ 回滚就绪 (30天保留)":"⚠️ 未就绪")),St.appendChild(Nt),St.appendChild(K(L,"div","lv-rr-code",`路径: ${$.backupPath||"(未生成备份文件)"}`));let Kt=K(L,"div","lv-rr-code",`SHA-256: ${$.backupSha256?it.shortSha256:"(无)"}`);$.backupSha256&&Kt.setAttribute("title",$.backupSha256),St.appendChild(Kt),dt.appendChild(St);let qt=K(L,"div","lv-rr-section"),zt=K(L,"div","lv-rr-section-title",it.hasConflicts?`⚠️ 待确认冲突 (${it.conflictCount} 项)`:"✓ 冲突检查：零冲突");if(qt.appendChild(zt),it.hasConflicts){let z=K(L,"div","lv-rr-list"),S=Math.max(1,Number(A?.maxConflictsPreview??20)),It=$.conflicts.slice(0,S);for(let rt of It){let gt=K(L,"div",A?.onConflictClick?"lv-rr-item lv-rr-item--clickable":"lv-rr-item");gt.setAttribute("data-conflict-id",rt.id);let yt=K(L,"div","lv-rr-item-head");yt.appendChild(K(L,"span","lv-rr-item-title",rt.title||rt.id)),yt.appendChild(K(L,"span","lv-rr-pill lv-rr-pill--danger",rt.id)),gt.appendChild(yt),gt.appendChild(K(L,"div","lv-rr-item-reason",`原因: ${rt.reason}`)),rt.detail&&gt.appendChild(K(L,"div","lv-rr-item-reason",rt.detail)),A?.onConflictClick&&gt.addEventListener("click",()=>A.onConflictClick?.(rt)),z.appendChild(gt)}$.conflicts.length>S&&z.appendChild(K(L,"div","lv-rr-item-reason",`…另有 ${$.conflicts.length-S} 项冲突未展开`)),qt.appendChild(z)}if(dt.appendChild(qt),$.diffs&&$.diffs.length>0){let z=K(L,"div","lv-rr-section");z.appendChild(K(L,"div","lv-rr-section-title",`差异明细预览 (${$.diffs.length} 项)`));let S=K(L,"div","lv-rr-list"),It=Math.max(1,Number(A?.maxDiffsPreview??20));for(let rt of $.diffs.slice(0,It)){let gt=K(L,"div","lv-rr-item"),yt=K(L,"div","lv-rr-item-head");yt.appendChild(K(L,"span","lv-rr-item-title",rt.title||rt.id)),yt.appendChild(K(L,"span","lv-rr-pill",rt.action)),gt.appendChild(yt),(rt.beforeSummary||rt.afterSummary)&&gt.appendChild(K(L,"div","lv-rr-item-reason",`${rt.beforeSummary||"—"} → ${rt.afterSummary||"—"}`)),rt.reason&&gt.appendChild(K(L,"div","lv-rr-item-reason",rt.reason)),S.appendChild(gt)}z.appendChild(S),dt.appendChild(z)}if(A?.onCommit||A?.onRollback){let z=K(L,"div","lv-rr-actions");if(A.onRollback){let S=K(L,"button","lv-rr-btn lv-rr-btn--rollback",A.rollbackLabel||"一键回滚");S.type="button",S.disabled=!$.rollbackReady,S.addEventListener("click",()=>A.onRollback?.($)),z.appendChild(S)}if(A.onCommit){let S=K(L,"button","lv-rr-btn lv-rr-btn--primary lv-rr-btn--commit",A.commitLabel||"确认执行");S.type="button",S.addEventListener("click",()=>A.onCommit?.($)),z.appendChild(S)}dt.appendChild(z)}return dt}var Ze=`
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
`;function Me(y){let A=y.window,L=y.document,$=y.Date||globalThis.Date,it=y.fetch,dt=y.CustomEvent,Rt=y.navigator,Ht=y.PROTOCOL_VERSION??210,h=y.escapeHtml,Bt=y.withDocLock,_=y.lvNotify,Gt=y.getReconciliationWhitelist,te=y.saveReconciliationWhitelist,Wt=y.addReconciliationWhitelist,Ft=y.removeReconciliationWhitelist,ee=y.isReconciliationWhitelisted,St=y.formatSyTimestamp,Nt=y.formatBlockType,Kt=y.isBenignHomonymTitle,qt=()=>y.getLvAiJudge(),zt=new Proxy({},{get(e,t){let r=qt(),o=r?.[t];return typeof o=="function"?o.bind(r):o}}),z=y.hapticFeedback,S=y.lvKernelPost,It=y.createSafeAbortController,rt=(...e)=>y.mountLvAiThinkingCard(...e),gt=y.listOpenNotebooks,yt=y.resolveDailyNotebookId,ve=y.openDocumentById,Ie=y.openBlockById,He=y.findOrCreateTodayDailyNoteDocId,ye=y.showDocTreeNativeMenu,Ne=y.sanitizeFileNameSegment,Et=y.lvConfirm,me=y.lvPrompt,ot=y.sanitizeLvUserError||((e,t="未知原因")=>String(e?.msg||e?.message||t)),qe=y.getCurrentOpenDocInfo||(()=>null),ne=(e=new $)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,J=y.escapeSql||(e=>String(e||"").replace(/'/g,"''")),ze=e=>{let t=String(e||"").trim();if(!t||t==="/")return"/";let r=t.lastIndexOf("/");return r<=0?"/":t.slice(0,r)},oe=async e=>{let t=String(e.box||"").trim(),r=String(e.id||"").trim(),o=String(e.path||"").trim(),i=String(e.hpath||"").trim();if(!t)return 0;let a=async(l,p)=>{if(!p)return 0;try{let g=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE type='d' AND box='${J(t)}' AND substr(${l},1,${p.length})='${J(p)}' AND id != '${J(r)}' LIMIT 1`});if(g&&g.code===0&&Array.isArray(g.data)&&g.data[0]){let d=Number(g.data[0].cnt);return Number.isFinite(d)&&d>0?d:0}}catch{}return 0},s="";if(o){let l=o.endsWith(".sy")?o.slice(0,-3):o.replace(/\/+$/,"");l&&(s=`${l}/`)}if(s){let l=await a("path",s);if(l>0)return l}if(i&&i!=="/"){let l=i.endsWith("/")?i:`${i}/`;return await a("hpath",l)}return 0},he=250,ae=async e=>{let t=new Map,r=Array.from(new Set(e.map(o=>String(o||"").trim()).filter(Boolean)));if(r.length===0)return t;for(let o=0;o<r.length;o+=he){let a=r.slice(o,o+he).map(l=>`'${J(l)}'`).join(","),s;try{s=await S("/api/query/sql",{stmt:`SELECT root_id, count(1) as total, sum(case when length(content) > 0 then 1 else 0 end) as blocks, sum(length(content)) as chars, sum(case when type IN ('p','h') and length(content) = 0 then 1 else 0 end) as emptytext FROM blocks WHERE root_id IN (${a}) AND id != root_id AND type != 'd' GROUP BY root_id`})}catch(l){throw new Error(`queryDocBodyStats_failed: ${ot(l,"sql_exception")}`)}if(!s||s.code!==0||!Array.isArray(s.data))throw new Error(`queryDocBodyStats_failed: code=${String(s?.code??"unknown")}`);for(let l of s.data){let p=String(l?.root_id||"").trim();if(!p)continue;let g=Number(l?.total),d=Number(l?.blocks),m=Number(l?.chars),u=Number(l?.emptytext),R=Number.isFinite(g)&&g>0?g:0,c=Number.isFinite(u)&&u>0?u:0;t.set(p,{blocks:Number.isFinite(d)&&d>0?d:0,chars:Number.isFinite(m)&&m>0?m:0,meaningful:Math.max(0,R-c)})}}return t},xe=(e,t)=>{let r=!!e?.hasBody,o=!!t?.hasBody;if(r!==o)return r?-1:1;if((t?.childCount||0)!==(e?.childCount||0))return(t?.childCount||0)-(e?.childCount||0);if((t?.bodyChars||0)!==(e?.bodyChars||0))return(t?.bodyChars||0)-(e?.bodyChars||0);if((t?.bodyBlocks||0)!==(e?.bodyBlocks||0))return(t?.bodyBlocks||0)-(e?.bodyBlocks||0);let i=String(e?.created||""),a=String(t?.created||"");return i&&a&&i!==a?i.localeCompare(a):String(e?.id||"").localeCompare(String(t?.id||""))},Dt=e=>!e?.hasBody&&(e?.childCount||0)===0,mt=e=>{let t=String(e||"").trim().replace(/\/+/g,"/").replace(/\/+$/,"");return t?t.startsWith("/")?t:`/${t}`:""},Pe=(e,t)=>{let r=t.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!r)return null;let o=r[1],i=r[2],a=r[3],s=d=>{let m="",u=0;for(;u<d.length;){if(d.startsWith("2006",u)){m+=o,u+=4;continue}if(d.startsWith("06",u)){m+=o.slice(-2),u+=2;continue}if(d.startsWith("01",u)){m+=i,u+=2;continue}if(d.startsWith("02",u)){m+=a,u+=2;continue}if(d.startsWith("1",u)&&!/\d/.test(d[u+1]||"")){m+=String(Number(i)),u+=1;continue}if(d.startsWith("2",u)&&!/\d/.test(d[u+1]||"")){m+=String(Number(a)),u+=1;continue}let R=d[u];if(/[A-Za-z]/.test(R))return null;m+=R,u+=1}return m},l=!1,p=e.replace(/\{\{\s*now\s*\|\s*date\s*"([^"]+)"\s*\}\}/g,(d,m)=>{let u=s(String(m));return u===null?(l=!0,""):u});return l||p.includes("{{")||p.includes("}}")?null:mt(p)||null},ft=e=>{if(typeof e=="number")return Number.isSafeInteger(e)&&e>=0?e:null;if(typeof e=="string"&&/^\d+$/.test(e.trim())){let t=Number(e.trim());return Number.isSafeInteger(t)&&t>=0?t:null}return null},Pt=e=>{if(!/^\d{8}$/.test(e))return!1;let t=Number(e.slice(0,4)),r=Number(e.slice(4,6)),o=Number(e.slice(6,8));if(r<1||r>12||o<1||o>31)return!1;let i=new $(t,r-1,o);return i.getFullYear()===t&&i.getMonth()===r-1&&i.getDate()===o},re=e=>{let t=String(e||"").match(/(?:^|\s|:)custom-dailynote-(\d{8})(?:=|\s|\}|$)/);return!t||!t[1]||!Pt(t[1])?null:t[1]},we=(e,t)=>Pt(t)?new RegExp(`(?:^|\\s|:)custom-dailynote-${t}(?:=|\\s|\\}|$)`).test(String(e||"")):!1,ke=new Set(["p","h","i","b","c"]),_e=e=>{let t=String(e||"").trim();if(!t)return"";let r=t.indexOf("{{"),o=r>=0?t.slice(0,r):t;return mt(o)},ie=async e=>{let t=new Map;for(let r of Array.from(new Set(e.filter(Boolean))))try{let o=await S("/api/notebook/getNotebookConf",{notebook:r});if(o?.code===0){let i=o.data&&typeof o.data=="object"?o.data:null,a=i?.conf?.dailyNoteSavePath??i?.dailyNoteSavePath;if(typeof a=="string"){let s=_e(a);s&&t.set(r,s)}}}catch{}return t},$e=(e,t)=>{let r=mt(e);return r?t&&r.toLowerCase().startsWith(`${t.toLowerCase()}/`)?!0:/(?:^|\/)(?:daily\s*note|日记|日记本|journal|diary)\//i.test(r):!1},Ce=async(e,t)=>{if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(t))return null;let r=await S("/api/notebook/getNotebookConf",{notebook:e});if(!r||r.code!==0)throw new Error(`读取笔记本配置失败(code=${String(r?.code??"unknown")})`);let o=r.data&&typeof r.data=="object"?r.data:null,i=o?.conf?.dailyNoteSavePath??o?.dailyNoteSavePath;if(typeof i!="string"||!i.trim())return null;let a=i.trim(),s=null;if(t===ne()){let p=await S("/api/template/renderSprig",{template:a});if(p&&p.code===0&&typeof p.data=="string"){let g=p.data.trim();if(g.startsWith("/")&&!g.includes("{{")&&!g.includes("}}")){let d=mt(g);if(d)return d}}else p&&typeof p.code=="number"&&p.code!==0&&(s=p.code)}let l=Pe(a,t);if(l)return l;if(s!==null)throw new Error(`渲染日记路径模板失败(code=${s})`);return null};try{y.ensureStyles?.(),y.injectChunkStyles?.("lv-kit-reconcile",Ze),y.injectChunkStyles?.("lv-kit-reconcile-report",jt)}catch{}let Oe=e=>{let t=y.getCompassChunkSync?.();if(t&&typeof t.mountQuickModal=="function")return t.mountQuickModal(e);throw new Error("[lv-kit-reconcile] lv-kit-compass mountQuickModal unavailable")};function le(e,t){if(e===t)return 1;let r=e.length,o=t.length;if(r===0||o===0)return 0;let i=new Set;for(let s=0;s<r-1;s++)i.add(e.slice(s,s+2));let a=0;for(let s=0;s<o-1;s++)i.has(t.slice(s,s+2))&&a++;return 2*a/(Math.max(1,r-1)+Math.max(1,o-1))}function Se(e,t){let r=e.match(/[\u4e00-\u9fa5]|[\w]+|[^\s\w\u4e00-\u9fa5]|\s+/g)||[e],o=t.match(/[\u4e00-\u9fa5]|[\w]+|[^\s\w\u4e00-\u9fa5]|\s+/g)||[t],i=160,a=r.slice(0,i),s=o.slice(0,i),l=Array.from({length:a.length+1},()=>new Array(s.length+1).fill(0));for(let c=1;c<=a.length;c++){let x=l[c],N=l[c-1],E=a[c-1]||"";for(let v=1;v<=s.length;v++){let b=s[v-1]||"";E===b?x[v]=(N[v-1]||0)+1:x[v]=Math.max(N[v]||0,x[v-1]||0)}}let p=a.length,g=s.length,d=[],m=[];for(;p>0||g>0;){let c=a[p-1]||"",x=s[g-1]||"",N=l[p],E=l[p-1];p>0&&g>0&&c===x?(d.push(h(c)),m.push(h(x)),p--,g--):g>0&&(p===0||(N?.[g-1]??0)>=(E?.[g]??0))?(m.push(`<ins style="background:rgba(16,185,129,0.22);color:#059669;text-decoration:none;border-radius:2px;padding:0 2px;font-weight:600;">${h(x)}</ins>`),g--):p>0&&(g===0||(N?.[g-1]??0)<(E?.[g]??0))&&(d.push(`<del style="background:rgba(239,68,68,0.2);color:#ef4444;text-decoration:none;border-radius:2px;padding:0 2px;font-weight:600;">${h(c)}</del>`),p--)}let u=d.reverse().join("").replace(/<\/del><del[^>]*>/g,""),R=m.reverse().join("").replace(/<\/ins><ins[^>]*>/g,"");return{htmlA:u,htmlB:R}}function se(e,t){let r=e.length,o=t.length,i=e.map(v=>v.content.replace(/\s+/g," ").trim()),a=t.map(v=>v.content.replace(/\s+/g," ").trim()),s=Array.from({length:r+1},()=>new Array(o+1).fill(0));for(let v=1;v<=r;v++){let b=s[v],B=s[v-1],G=i[v-1]||"";for(let T=1;T<=o;T++){let q=a[T-1]||"";G===q||le(G,q)>=.4?b[T]=(B[T-1]||0)+1:b[T]=Math.max(B[T]||0,b[T-1]||0)}}let l=r,p=o,g=[],d=0,m=0,u=0,R=0,c=0;for(;l>0||p>0;){let v=e[l-1],b=t[p-1],B=i[l-1]||"",G=a[p-1]||"",T=s[l],q=s[l-1];if(l>0&&p>0&&v&&b&&B===G)g.push({type:"identical",blockA:v,blockB:b}),d++,l--,p--;else if(l>0&&p>0&&v&&b&&le(B,G)>=.4){let nt=Se(v.content,b.content);g.push({type:"diff",blockA:{id:v.id,content:v.content,type:v.type,diffHtml:nt.htmlA},blockB:{id:b.id,content:b.content,type:b.type,diffHtml:nt.htmlB}}),l--,p--}else p>0&&(l===0||(T?.[p-1]??0)>=(q?.[p]??0))?(b&&(g.push({type:"unique_b",blockB:b}),u++,c+=b.content.length),p--):l>0&&(p===0||(T?.[p-1]??0)<(q?.[p]??0))&&(v&&(g.push({type:"unique_a",blockA:v}),m++,R+=v.content.length),l--)}let x=g.reverse(),N=r+o,E=N>0?Math.min(100,Math.round(d*2/N*100)):100;return{totalBlocksA:r,totalBlocksB:o,identicalCount:d,uniqueCountA:m,uniqueCountB:u,uniqueWordsA:R,uniqueWordsB:c,similarityPercent:E,rows:x}}async function je(e,t,r=!1){if(t?.aborted)return"";if(!r)try{let o=typeof A<"u"?A.__LV_AI_HUB__:null;if(o&&typeof o.runTask=="function"){let i=await o.runTask({requestId:`nk-${$.now()}`,generationNonce:1,sourcePlugin:"lv-notice-kit",capability:"L3",taskType:"summary",promptId:"notice-advisor",promptVersion:1,context:{focusBlockContent:e},piiPolicy:"standard",allowFreePool:!1,signal:t||new AbortController().signal}),a=Array.isArray(i?.blocks)?i.blocks.find(s=>s.type==="markdown"):null;if(a?.text)return String(a.text).trim()}}catch{}if(t?.aborted||typeof it!="function")return"";try{let o=await it("/api/ai/editor/chat",{method:"POST",headers:{"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify({taskID:`lv-nk-${$.now()}`,ids:[],history:[],input:e,action:"chat"}),signal:t});if(t?.aborted)return"";if(o.status===404||o.status===405){let s=await S("/api/ai/chat",{prompt:e});return s.code===0&&typeof s.data=="string"?s.data.trim():s.code===0&&s.data?.content?String(s.data.content).trim():""}if(!o.ok)return"";if((o.headers?.get?.("Content-Type")||"").includes("text/event-stream")&&o.body&&typeof o.body.getReader=="function"){let s=o.body.getReader(),l=new TextDecoder("utf-8"),p="",g="",d="";for(;;){let{done:m,value:u}=await s.read();if(m)break;p+=l.decode(u,{stream:!0});let R=p.split(/\r?\n/);p=R.pop()||"";for(let c of R){let x=c.trim();if(x.startsWith("event:"))g=x.slice(6).trim();else if(x.startsWith("data:"))try{let N=JSON.parse(x.slice(5).trim());(!g||g==="content")&&N?.token&&(d+=String(N.token))}catch{}}}return d.trim()}let a=typeof o.text=="function"?await o.text():"";if(!a)return"";try{let s=JSON.parse(a);if(s?.code===0&&typeof s.data=="string")return s.data.trim();if(s?.code===0&&s.data?.content)return String(s.data.content).trim()}catch{}return a.trim()}catch{return""}}let j={async scanConflictDocs(){try{let t=await S("/api/query/sql",{stmt:"SELECT id, root_id, box, hpath, path, content, updated, length FROM blocks WHERE type='d' AND (content LIKE '%(冲突%' OR content LIKE '%_conflict_%' OR content LIKE '%conflict%') ORDER BY updated DESC LIMIT 50"});if(t.code===0&&Array.isArray(t.data)){let r=[];for(let a of t.data){let s=String(a.id||a.root_id),l=String(a.box||""),p=String(a.hpath||""),g=String(a.path||""),d=String(a.content||""),m=String(a.updated||""),u=Number(a.length)||0,R=d.replace(/\s*[\(_（](?:冲突|conflict)[^\)）]*[\)）]/gi,"").replace(/_conflict_\w+/gi,"").replace(/_conflict/gi,"").trim(),c,x,N,E,v;if(R&&R!==d)try{let B=`SELECT id, box, hpath, content, updated, length FROM blocks WHERE type='d' AND content='${R.replace(/'/g,"''")}' AND id != '${s.replace(/'/g,"''")}' LIMIT 1`,G=await S("/api/query/sql",{stmt:B});if(G.code===0&&Array.isArray(G.data)&&G.data[0]?.id){let T=G.data[0];c=String(T.id),x=String(T.content||R),N=String(T.hpath||""),E=Number(T.length)||0,v=String(T.updated||"")}}catch{}let b=await oe({id:s,box:l,hpath:p,path:g});r.push({id:s,box:l,hpath:p,path:g,title:d,updated:m,length:u,childCount:b,baseDocId:c,baseDocTitle:x,baseDocHPath:N,baseDocLength:E,baseDocUpdated:v})}let o=[];for(let a of r)o.push(a.id),a.baseDocId&&o.push(a.baseDocId);let i=await ae(o);for(let a of r){let s=i.get(a.id);a.bodyBlocks=s?.blocks||0,a.bodyChars=s?.chars||0,a.hasBody=(s?.meaningful||0)>0,a.length=a.bodyChars,a.baseDocId&&(a.baseDocLength=i.get(a.baseDocId)?.chars||0)}return r}}catch{}return[]},async scanDuplicateDocTitles(e=40){try{let r=`
                SELECT content as title, count(1) as cnt, group_concat(id, '|||') as ids, group_concat(box, '|||') as boxes, group_concat(hpath, '|||') as paths, group_concat(path, '|||') as docpaths, group_concat(updated, '|||') as updateds, group_concat(created, '|||') as createds, group_concat(length, '|||') as lengths
                FROM blocks
                WHERE type='d' AND content != ''
                GROUP BY content
                HAVING count(1) > 1
                ORDER BY cnt DESC, max(updated) DESC
                LIMIT ${Math.min(200,Math.max(1,Math.trunc(Number(e)||40)))}
            `,o=await S("/api/query/sql",{stmt:r});if(o.code===0&&Array.isArray(o.data)){let i=[];for(let l of o.data){let p=String(l.ids||"").split("|||").filter(Boolean);i.push(...p)}let a=await ae(i),s=[];for(let l of o.data){let p=String(l.title),g=String(l.ids||"").split("|||"),d=String(l.boxes||"").split("|||"),m=String(l.paths||"").split("|||"),u=String(l.docpaths||"").split("|||"),R=String(l.updateds||"").split("|||"),c=String(l.createds||"").split("|||"),x=String(l.lengths||"").split("|||").map(v=>Number(v)||0),N=g.map((v,b)=>{let B=a.get(v)||{blocks:0,chars:0,meaningful:0};return{id:v,box:d[b]||"",hpath:m[b]||"",path:u[b]||"",updated:R[b]||"",created:c[b]||"",length:x[b]||0,bodyBlocks:B.blocks,bodyChars:B.chars,hasBody:B.meaningful>0,childCount:0}});await Promise.all(N.map(async v=>{v.childCount=await oe(v)}));let E=new Map;for(let v of N){let b=ze(v.hpath),B=`${v.box||""}::${b}`,G=E.get(B)||{parentPath:b,docs:[]};G.docs.push(v),E.set(B,G)}for(let{parentPath:v,docs:b}of E.values()){if(b.length<2)continue;b.sort(xe);let B=b[0]?.id||"",G=new Map;for(let st of b){let Lt=String(st.hpath||"").trim().toLowerCase();if(!Lt)continue;let vt=`${st.box||""}::${Lt}`;G.set(vt,(G.get(vt)||0)+1)}let T=Array.from(G.values()).some(st=>st>1),q=!T&&Kt(p),nt=ee(p),tt=b.some(st=>Dt(st)),at=T||!q&&b.length>1;s.push({title:p,parentPath:v,count:b.length,docs:b,recommendedKeepId:B,isBenign:q,hasSameHPathCollision:T,isContentDivergent:!1,divergenceReason:void 0,isIgnored:nt,hasEmptyShell:tt,isSuspectedFork:at})}}try{let l=await S("/api/query/sql",{stmt:"SELECT a.block_id as id, a.name as name, a.value as value, b.box as box, b.hpath as hpath, b.path as docpath, b.content as title, b.updated as updated, b.created as created, b.length as length FROM attributes a LEFT JOIN blocks b ON b.id = a.block_id WHERE a.name LIKE 'custom-dailynote%' LIMIT 2000"});if(l&&l.code===0&&Array.isArray(l.data)){let p=new Set;for(let d of s)for(let m of d.docs)p.add(String(m.id));let g=new Map;for(let d of l.data){let m=String(d?.id||"").trim(),u=String(d?.box||"").trim();if(!m||!u)continue;let R=String(d?.name||""),c=String(d?.value||""),x=R.match(/custom-dailynote[-_]?(\d{8})/i),N=c.match(/(\d{4})-?(\d{2})-?(\d{2})/),E=x?.[1]||(N?`${N[1]}${N[2]}${N[3]}`:"");if(!/^\d{8}$/.test(E))continue;let v=`${u}::${E}`,b=g.get(v)||{date8:E,box:u,docs:[],seen:new Set};b.seen.has(m)||(b.seen.add(m),b.docs.push({id:m,box:u,hpath:String(d?.hpath||""),path:String(d?.docpath||""),updated:String(d?.updated||""),created:String(d?.created||""),length:Number(d?.length)||0,title:String(d?.title||"")}),g.set(v,b))}for(let d of g.values()){if(d.docs.length<2||d.docs.every(c=>p.has(c.id)))continue;let m=await ae(d.docs.map(c=>c.id));for(let c of d.docs){let x=m.get(c.id)||{blocks:0,chars:0,meaningful:0};c.bodyBlocks=x.blocks,c.bodyChars=x.chars,c.hasBody=x.meaningful>0,c.childCount=await oe(c)}d.docs.sort(xe);let u=(()=>{let c=new Map;for(let x of d.docs)c.set(String(x.hpath||"").toLowerCase(),(c.get(String(x.hpath||"").toLowerCase())||0)+1);return Array.from(c.values()).some(x=>x>1)})(),R=`${d.date8.slice(0,4)}-${d.date8.slice(4,6)}-${d.date8.slice(6,8)}`;s.push({title:`${R} 同日重复`,parentPath:"按 custom-dailynote 日期",dateKey:d.date8,sameDayGroup:!0,count:d.docs.length,docs:d.docs,recommendedKeepId:d.docs[0]?.id||"",isBenign:!1,hasSameHPathCollision:u,isContentDivergent:!1,divergenceReason:void 0,isIgnored:!1,hasEmptyShell:d.docs.some(c=>Dt(c)),isSuspectedFork:!0})}}}catch{}return s.sort((l,p)=>p.count-l.count||String(p.docs[0]?.updated||"").localeCompare(String(l.docs[0]?.updated||""))),s}}catch{}return[]},async listChildDocs(e){let t=String(e?.box||"").trim(),r=String(e?.id||"").trim(),o=String(e?.path||"").trim(),i=String(e?.hpath||"").trim();if(!t)return[];let a="hpath",s="";if(o){let l=o.endsWith(".sy")?o.slice(0,-3):o.replace(/\/+$/,"");l&&(a="path",s=`${l}/`)}if(!s&&i&&i!=="/"&&(a="hpath",s=i.endsWith("/")?i:`${i}/`),!s)return[];try{let l=await S("/api/query/sql",{stmt:`SELECT id, content FROM blocks WHERE type='d' AND box='${J(t)}' AND substr(${a},1,${s.length})='${J(s)}' AND id != '${J(r)}' ORDER BY hpath ASC LIMIT 100`});if(l&&l.code===0&&Array.isArray(l.data))return l.data.map(p=>({id:String(p?.id||""),title:String(p?.content||"")})).filter(p=>p.id)}catch{}return[]},async getDocPreviewSnippet(e,t=140){if(!e)return"";try{let r=`SELECT content FROM blocks WHERE root_id = '${e.replace(/'/g,"''")}' AND (type='p' OR type='h' OR type='i') AND content != '' ORDER BY sort ASC LIMIT 2`,o=await S("/api/query/sql",{stmt:r});if(o.code===0&&Array.isArray(o.data)&&o.data.length>0){let i=o.data.map(a=>String(a.content||"").replace(/[\r\n\t\s]+/g," ").trim()).filter(Boolean).join(" ");return i.length>t?i.slice(0,t)+"…":i}}catch{}return""},async getDocContentBlocks(e,t=200){if(!e)return[];try{let r=`SELECT id, content, type FROM blocks WHERE root_id = '${e.replace(/'/g,"''")}' AND type IN ('p', 'h', 'b', 'i', 'c', 't', 'm', 'q') AND content != '' ORDER BY sort ASC LIMIT ${t}`,o=await S("/api/query/sql",{stmt:r});if(o.code===0&&Array.isArray(o.data))return o.data.map(i=>({id:String(i.id),content:String(i.content||"").replace(/[\r\n\t]+/g," ").trim(),type:String(i.type||"p")})).filter(i=>i.content.length>0)}catch{}return[]},computeBlockDiff(e,t){return se(e,t)},async scanDocDuplicateBlocks(e,t=6){if(!e)return[];try{let r=Math.min(1e4,Math.max(1,Math.trunc(Number(t)||6))),o=`
                SELECT content, type, count(1) as cnt, group_concat(id, '|||') as ids
                FROM blocks
                WHERE root_id = '${e.replace(/'/g,"''")}' AND type IN ('p', 'h', 'b', 'i', 'c') AND length(content) >= ${r}
                GROUP BY content
                HAVING count(1) > 1
                ORDER BY cnt DESC
                LIMIT 40
            `,i=await S("/api/query/sql",{stmt:o});if(i.code===0&&Array.isArray(i.data))return i.data.map(a=>({content:String(a.content),type:String(a.type||"p"),count:Number(a.cnt),blockIds:String(a.ids||"").split("|||").filter(Boolean)}))}catch{}return[]},async deduplicateDocBlocks(e,t=6,r){let o=0,i=0;try{if(Array.isArray(r)&&r.length>1){let s=r.slice(1);for(let l of s)(await S("/api/block/deleteBlock",{id:l})).code===0&&o++;return{removedCount:o,cleanGroups:1}}let a=await this.scanDocDuplicateBlocks(e,t);for(let s of a)if(s.blockIds.length>1){i++;let l=s.blockIds.slice(1);for(let p of l)(await S("/api/block/deleteBlock",{id:p})).code===0&&o++}}catch{}return{removedCount:o,cleanGroups:i}},async safeRemoveDocToRecycle(e,t){if(!e)return!1;try{let r=await S("/api/block/getBlockInfo",{id:e});if(r?.code!==0||!r?.data)return!1;let o=r.data.box||t,i=r.data.path||`/${e}.sy`;return!o||!i?!1:(await S("/api/filetree/removeDoc",{notebook:o,path:i}))?.code===0?!0:(await S("/api/filetree/removeDocByID",{id:e,notebook:o}))?.code===0}catch{return!1}},async deduplicateDailyLifeLogs(e,t=!1){let r=0,o=0,i=[],a=(e||(()=>{let B=new $;return`${B.getFullYear()}${String(B.getMonth()+1).padStart(2,"0")}${String(B.getDate()).padStart(2,"0")}`})()).replace(/\D/g,"").slice(0,8);if(!Pt(a))throw new Error("无效的日记去重日期");let s=await yt();if(!s)throw new Error("无法确定主日记本，已中止日记流水去重");let l=`${a.slice(0,4)}-${a.slice(4,6)}-${a.slice(6,8)}`,p=await Ce(s,l),g=J(s),d=p?`(ial LIKE '%custom-dailynote-${a}%' OR hpath='${J(p)}')`:`ial LIKE '%custom-dailynote-${a}%'`,m=await S("/api/query/sql",{stmt:`SELECT id, box, hpath, ial FROM blocks WHERE type='d' AND box='${g}' AND ${d} LIMIT 20`});if(!m||m.code!==0||!Array.isArray(m.data))throw new Error(`核实目标日记文档失败(code=${String(m?.code??"unknown")})`);let u=await S("/api/query/sql",{stmt:`SELECT block_id FROM attributes WHERE name = 'custom-dailynote-${a}' LIMIT 20`});if(!u||u.code!==0||!Array.isArray(u.data))throw new Error(`核实目标日记属性键失败(code=${String(u?.code??"unknown")})`);let R=new Set(u.data.map(B=>String(B?.block_id||"").trim()).filter(Boolean)),c=new Map;for(let B of m.data){if(!B||typeof B!="object")continue;let G=String(B.id||"").trim(),T=String(B.box||"").trim();if(!G||T!==s)continue;let q=typeof B.ial=="string"?B.ial:B.ial&&typeof B.ial=="object"?JSON.stringify(B.ial):String(B.ial||""),nt=mt(String(B.hpath||""));(we(q,a)||R.has(G)||p!==null&&nt===p)&&c.set(G,B)}let x=Array.from(c.keys());if(x.length===0)return{removedCount:0,duplicateGroups:0,details:[]};if(x.length>1)throw new Error(`检测到 ${x.length} 篇重复命中的目标日记文档，存在歧义，已中止流水去重`);let N=x[0],E=`
            SELECT DISTINCT b.id, b.root_id, b.content, b.created
            FROM attributes a
            JOIN blocks b ON a.block_id = b.id
            WHERE b.root_id = '${J(N)}'
              AND b.box = '${g}'
              AND (a.name = 'custom-lifelog-type' OR a.name = 'custom-lv-lifelog')
              AND (b.created LIKE '${a}%' OR a.value LIKE '%${a}%' OR b.ial LIKE '%${l}%' OR b.ial LIKE '%${a}%')
            ORDER BY b.created ASC
            LIMIT 2000
        `,v=await S("/api/query/sql",{stmt:E});if(!v||v.code!==0||!Array.isArray(v.data))throw new Error(`查询日记重复流水失败(code=${String(v?.code??"unknown")})`);let b=new Map;for(let B of v.data){if(!B||typeof B!="object"||String(B.root_id||"")!==N)continue;let G=String(B.id||"").trim(),T=String(B.content||"").replace(/[\r\n\t\s]+/g," ").trim();if(!G||!T)continue;let q=`${N}:::${T}`,nt=b.get(q)||[];nt.push({id:G,content:T}),b.set(q,nt)}for(let[B,G]of b.entries())if(G.length>1){o++;let T=G[0]?.content.slice(0,24)||"记事";if(i.push(`「${T}…」重复 ${G.length} 次`),!t){let q=G.slice(1);for(let nt of q){let tt=await S("/api/block/deleteBlock",{id:nt.id});tt&&tt.code===0&&r++}}}return{removedCount:r,duplicateGroups:o,details:i}},async findDuplicateClips(){try{let t=await S("/api/query/sql",{stmt:`
                SELECT a.value as url, count(1) as cnt, group_concat(b.id, '|||') as doc_ids, group_concat(b.content, '|||') as titles, group_concat(b.box, '|||') as boxes, group_concat(b.hpath, '|||') as paths, group_concat(b.updated, '|||') as updateds
                FROM attributes a
                JOIN blocks b ON a.block_id = b.id
                WHERE a.name = 'custom-clip-url' AND a.value != ''
                GROUP BY a.value
                HAVING count(1) > 1
                LIMIT 50
            `});if(t.code===0&&Array.isArray(t.data))return t.data.map(r=>{let o=String(r.doc_ids||"").split("|||"),i=String(r.titles||"").split("|||"),a=String(r.boxes||"").split("|||"),s=String(r.paths||"").split("|||"),l=String(r.updateds||"").split("|||"),p=o.map((g,d)=>({id:g,title:i[d]||"未命名文档",box:a[d]||"",hpath:s[d]||"",updated:l[d]||""}));return{url:String(r.url),count:Number(r.cnt),docIds:o.filter(Boolean),docs:p}})}catch{}return[]},async scanOrphanDailyNotes(){let e=[],t=await yt();if(!t)throw new Error("无法确定主日记本，已中止孤立日记扫描");let r=await gt(),o=new Map(r.map(u=>[u.id,u.name])),i=J(t),a=await ie([t,...r.map(u=>u.id)]),s=new Set(["%/daily note/%","%/日记/%","%/日记本/%","%/journal/%","%/diary/%"]);for(let u of a.values())u&&u!=="/"&&s.add(`${u}/%`);let p=`
            SELECT id, box, hpath, ial, updated, length
            FROM blocks
            WHERE type='d'
              AND (ial LIKE '%custom-dailynote-%' OR ${Array.from(s).map(u=>`hpath LIKE '${J(u)}'`).join(" OR ")})
              AND box != '${i}'
            ORDER BY updated DESC
            LIMIT 100
        `,g=await S("/api/query/sql",{stmt:p});if(!g||g.code!==0||!Array.isArray(g.data))throw new Error(`查询孤立日记失败(code=${String(g?.code??"unknown")})`);let d=new Map,m=async(u,R)=>{let c=`${u}::${R}`;if(d.has(c))return d.get(c)??null;let x=await Ce(u,R);return d.set(c,x),x};for(let u of g.data){if(!u||typeof u!="object")continue;let R=String(u.box||"").trim(),c=String(u.id||"").trim();if(!c||!R||R===t)continue;let x=typeof u.ial=="string"?u.ial:u.ial&&typeof u.ial=="object"?JSON.stringify(u.ial):String(u.ial||""),N=String(u.hpath||""),E="",v=re(x);if(v)E=`${v.slice(0,4)}-${v.slice(4,6)}-${v.slice(6,8)}`;else{let I=await S("/api/query/sql",{stmt:`SELECT name FROM attributes WHERE block_id='${J(c)}' AND name LIKE 'custom-dailynote-%' LIMIT 10`});if(!I||I.code!==0||!Array.isArray(I.data))throw new Error(`核验孤立日记属性失败(code=${String(I?.code??"unknown")})`);for(let U of I.data){let Z=String(U?.name||"").trim().match(/^custom-dailynote-(\d{8})$/);if(Z&&Z[1]&&Pt(Z[1])){E=`${Z[1].slice(0,4)}-${Z[1].slice(4,6)}-${Z[1].slice(6,8)}`;break}}if(!E){let U=N.match(/(\d{4}[-/]\d{2}[-/]\d{2})/);if(U&&U[1]){let W=U[1].replace(/\//g,"-"),Z=W.replace(/-/g,"");if(Pt(Z)){let F=await m(R,W);F!==null&&mt(N)===F&&(E=W)}}}}if(!E)continue;let b=E.replace(/-/g,""),B,G,T=await m(t,E),q=T?`(ial LIKE '%custom-dailynote-${b}%' OR hpath='${J(T)}')`:`ial LIKE '%custom-dailynote-${b}%'`,nt=await S("/api/query/sql",{stmt:`SELECT id, box, length, ial, hpath FROM blocks WHERE type='d' AND box='${i}' AND ${q} LIMIT 20`});if(!nt||nt.code!==0||!Array.isArray(nt.data))throw new Error(`查询主日记失败(code=${String(nt?.code??"unknown")})`);let tt=await S("/api/query/sql",{stmt:`SELECT block_id FROM attributes WHERE name = 'custom-dailynote-${b}' LIMIT 20`});if(!tt||tt.code!==0||!Array.isArray(tt.data))throw new Error(`核验主日记属性失败(code=${String(tt?.code??"unknown")})`);let at=new Set(tt.data.map(I=>String(I?.block_id||"").trim()).filter(Boolean)),st=nt.data.filter(I=>{if(!I||typeof I!="object"||!I.id||I.box!==void 0&&String(I.box||"")!==t)return!1;let U=String(I.id).trim(),W=typeof I.ial=="string"?I.ial:I.ial&&typeof I.ial=="object"?JSON.stringify(I.ial):String(I.ial||""),Z=mt(String(I.hpath||""));return we(W,b)||at.has(U)||T!==null&&Z===T});if(st.length>1)throw new Error(`主日记本存在 ${st.length} 篇重复命中的 ${E} 日记，存在歧义`);let Lt=st[0];Lt?.id&&(B=String(Lt.id),G=ft(Lt.length)??0);let vt=await this.getDocPreviewSnippet(c,120),pt=ft(u.length);if(pt===null)throw new Error(`孤立日记长度字段非法: ${c}`);let et=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${J(c)}' AND type IN ('p','h','i','b','c') AND length(content) > 0 LIMIT 1`});if(!et||et.code!==0||!Array.isArray(et.data)||et.data.length===0)throw new Error(`统计孤立日记块数失败(code=${String(et?.code??"unknown")})`);let ht=ft(et.data[0]?.cnt);if(ht===null)throw new Error("统计孤立日记内容块数返回非法计数");let wt=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${J(c)}' AND id != '${J(c)}' AND type != 'd'`});if(!wt||wt.code!==0||!Array.isArray(wt.data)||wt.data.length===0)throw new Error(`统计孤立日记全部子块数失败(code=${String(wt?.code??"unknown")})`);let n=ft(wt.data[0]?.cnt);if(n===null)throw new Error("统计孤立日记全部子块数返回非法计数");let D=pt===0&&ht===0&&n===0;e.push({id:c,box:R,boxName:o.get(R)||"未知笔记本",hpath:N,date:E,length:pt,updated:String(u.updated||""),mainDocId:B,mainDocBox:t,mainDocLength:G,snippet:vt||"(空日记文档，无实质流水)",isEmpty:D,pendingBlocksCount:ht,totalChildBlocksCount:n})}return e},async mergeOrphanDailyNote(e){if(!e)return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立文档 ID 为空"};try{let r=(await this.scanOrphanDailyNotes()).find(c=>c.id===e);if(!r)return{ok:!1,mergedCount:0,recycled:!1,msg:"未找到已核验的孤立日记记录（普通文档或非日记已跳过）"};if(r.isEmpty===!0&&ft(r.length)===0&&ft(r.pendingBlocksCount)===0&&ft(r.totalChildBlocksCount)===0)return await this.safeRemoveDocToRecycle(e,r.box)?(await this.cleanEmptyParentDocTree(e,r.hpath,r.box),{ok:!0,mergedCount:0,recycled:!0,msg:"已安全清理空日记占位文档"}):{ok:!1,mergedCount:0,recycled:!1,msg:"清理空文档失败"};let i=r.mainDocId,a=r.mainDocBox||await yt();if(!i&&a){let c=ne();if(r.date===c){let x=await He(a,{strictNotebook:!0,expectedNotebookId:a,expectedYmd:c});x&&(i=x)}else return{ok:!1,mergedCount:0,recycled:!1,msg:`未找到 ${r.date} 对应的主日记文档，为避免跨日错并，暂停合并以保数据绝对安全`}}if(!i)return{ok:!1,mergedCount:0,recycled:!1,msg:"无法定位或创建主日记文档，暂停合并以保数据绝对安全"};let s=await S("/api/query/sql",{stmt:`SELECT id, type, content FROM blocks WHERE root_id='${J(e)}' AND id != '${J(e)}' AND type IN ('p','h','i','b','c') AND length(content) > 0 ORDER BY sort ASC LIMIT 2001`});if(!s||s.code!==0||!Array.isArray(s.data))return{ok:!1,mergedCount:0,recycled:!1,msg:`读取孤立日记内容失败，已中止合并（未删除孤立文档）: ${ot(s,"SQL 查询失败")}`};if(s.data.length>2e3)return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立日记子块超过 2000 安全上限，已中止合并（未删除孤立文档）"};let l=[];for(let c of s.data){if(!c||typeof c!="object"||typeof c.id!="string"||!c.id.trim()||typeof c.content!="string")return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立日记块结构异常，已中止合并（未删除孤立文档）"};if(c.type!==void 0&&!ke.has(String(c.type)))return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立日记含非可迁移块类型，已中止合并（未删除孤立文档）"};l.push({id:c.id,type:String(c.type||"p"),content:c.content})}let p=ft(r.totalChildBlocksCount);if(p===null||l.length!==p)return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立日记包含表格/超级块/嵌入或空内容子块，无法证明完整迁移，已保留原文档"};if(l.length===0)return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立日记长度非零且未核验到可合并子块，已保守保留原文档（未回收）"};let g=await S("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE root_id='${J(i)}' AND id != '${J(i)}' AND type IN ('p','h','i','b','c') LIMIT 2001`});if(!g||g.code!==0||!Array.isArray(g.data))return{ok:!1,mergedCount:0,recycled:!1,msg:`读取主日记内容失败，已中止合并（未删除孤立文档）: ${ot(g,"SQL 查询失败")}`};if(g.data.length>2e3)return{ok:!1,mergedCount:0,recycled:!1,msg:"主日记块数超过 2000 安全上限，已中止合并（未删除孤立文档）"};let d=new Set;for(let c of g.data){if(!c||typeof c!="object"||typeof c.content!="string")return{ok:!1,mergedCount:0,recycled:!1,msg:"主日记块结构异常，已中止合并（未删除孤立文档）"};let x=c.content.replace(/[\r\n\t\s]+/g," ").trim();x&&d.add(x)}let m=[];for(let c of l){let x=c.content.replace(/[\r\n\t\s]+/g," ").trim();x&&(d.has(x)||m.push(c.content))}let u=0;if(m.length>0){let c=m.join(`

`),x=await Bt(i,async()=>await S("/api/block/appendBlock",{parentID:i,data:c,dataType:"markdown"}));if(!x||x.code!==0)return{ok:!1,mergedCount:0,recycled:!1,msg:`追加到主日记失败: ${ot(x,"未知错误")}`};u=m.length}return await this.safeRemoveDocToRecycle(e,r.box)?(await this.cleanEmptyParentDocTree(e,r.hpath,r.box),{ok:!0,mergedCount:u,recycled:!0,msg:`✓ 成功合并 ${u} 条流水至主日记，并已清理孤立文档`}):{ok:!1,mergedCount:u,recycled:!1,msg:`内容已合并至主日记（${u}条），但移入回收站失败（未清理，请手动核查）`}}catch(t){return{ok:!1,mergedCount:0,recycled:!1,msg:`合并异常: ${ot(t,"未知错误")}`}}},async cleanEmptyParentDocTree(e,t,r){let o=mt(t),a=(await ie([r])).get(r)||"";if($e(o,a))try{let s=o.split("/").filter(Boolean);for(;s.length>1;){s.pop();let l="/"+s.join("/");if(l==="/"||l===""||a&&l===a)break;let p=`SELECT id FROM blocks WHERE box='${r.replace(/'/g,"''")}' AND hpath LIKE '${l.replace(/'/g,"''")}/%' AND id != '${e.replace(/'/g,"''")}' LIMIT 1`,g=await S("/api/query/sql",{stmt:p});if(g.code===0&&Array.isArray(g.data)&&g.data.length===0){let d=await S("/api/query/sql",{stmt:`SELECT id FROM blocks WHERE type='d' AND box='${r.replace(/'/g,"''")}' AND hpath='${l.replace(/'/g,"''")}' LIMIT 1`});d.code===0&&Array.isArray(d.data)&&d.data[0]?.id&&await this.safeRemoveDocToRecycle(String(d.data[0].id),r)}else break}}catch{}},generateAuditReportMarkdown(e){let t=new $,r=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}:${String(t.getSeconds()).padStart(2,"0")}`,o=e.dupDocGroups.reduce((a,s)=>a+s.docs.length,0),i=["# 🐴 小驴生态 · 全思源查重与对账治理审计单",`> 审计时间：${r} · 治理中枢：小驴对账中枢 (lvDeduplicator v2.0)`,"","## 📊 一、 全库对账综述",`- **全库同名文档组**：${e.dupDocGroups.length} 组（共涉及 ${o} 篇文档）`,`- **同步冲突分叉文档**：${e.conflictDocs.length} 篇`,`- **今日日记重复流水**：${e.dupLifeLogState.duplicateGroups} 组`,`- **网页剪藏重复收录**：${e.dupClips.length} 组`,...e.currentDoc?.id?[`- **当前聚焦长文档**：《${e.currentDoc.title}》（发现 ${e.docDupBlocks?.length||0} 组重复内容块）`]:[],"","## 📑 二、 全库同名文档明细"];return e.dupDocGroups.length===0?i.push("✓ 全库文档标题唯一，无任何同名分叉。"):(i.push("| 序号 | 文档标题 | 推荐真身 (Path) | 真身属性 | 候选副本列表 |"),i.push("| :---: | :--- | :--- | :--- | :--- |"),e.dupDocGroups.forEach((a,s)=>{let l=a.docs.find(u=>u.id===a.recommendedKeepId)||a.docs[0],p=a.docs.filter(u=>u.id!==l?.id),g=u=>u?.hasBody?`${u.bodyChars}字正文/${u.bodyBlocks}块`:"无正文",d=`${l?g(l):"-"}${l?.childCount?` · 含${l.childCount}子文档`:""}`,m=p.map(u=>`${u.hpath||"/"+u.id} (${g(u)}${u.childCount?`·含${u.childCount}子文档`:""})`).join("<br>");i.push(`| ${s+1} | 《${a.title}》 | \`${l?.hpath||"/"+l?.id}\` | ${d} | ${m||"无"} |`)})),i.push(""),i.push("## ⚡ 三、 同步冲突与分叉明细"),e.conflictDocs.length===0?i.push("✓ 未检测到带 (冲突) 或 _conflict_ 后缀的同步分叉文档。"):(i.push("| 序号 | 冲突文档标题 | 所在路径 | 字数 | 更新时间 |"),i.push("| :---: | :--- | :--- | :--- | :--- |"),e.conflictDocs.forEach((a,s)=>{i.push(`| ${s+1} | ${a.title} | \`${a.hpath}\` | ${a.length||0} 字 | ${St(a.updated)} |`)})),e.dupClips.length>0&&(i.push(""),i.push("## 🌐 四、 重复网页剪藏明细"),i.push("| 序号 | 目标 URL | 重复收录篇数 | 文档列表 |"),i.push("| :---: | :--- | :---: | :--- |"),e.dupClips.forEach((a,s)=>{let l=(a.docs||[]).map(p=>`《${p.title}》(\`${p.hpath}\`)`).join("<br>");i.push(`| ${s+1} | [${a.url}](${a.url}) | ${a.count} | ${l} |`)})),i.push(""),i.push("---"),i.push("*小驴生态 · 100% 本地原生存储与隐私承诺 · 数据主权完整归您所有*"),i.join(`
`)},async cleanAllEmptyShells(e){let t=0,r=0;try{for(let o of e){let a=o.docs.filter(l=>l.hasBody||(l.childCount||0)>0)[0]?.id||o.recommendedKeepId,s=o.docs.filter(l=>l.id!==a&&Dt(l));if(s.length>0){let l=0;for(let p of s){let g;try{g=await this.verifyDocStrictlyEmpty(p.id)}catch{continue}!g||g.ok!==!0||g.verifiedEmpty!==!0||await this.safeRemoveDocToRecycle(p.id,g.box||p.box)&&(t++,l++)}l>0&&r++}}}catch{}return{cleanedCount:t,affectedGroups:r}},async renameDoc(e,t,r){let o=Ne(t,"",120);if(!e||!o)return{ok:!1,error:"标题或文档 ID 为空"};try{let i=r,a="",s=`SELECT path, box FROM blocks WHERE id='${e.replace(/'/g,"''")}' LIMIT 1`,l=await S("/api/query/sql",{stmt:s});if(l.code===0&&Array.isArray(l.data)&&l.data[0]&&(i=i||l.data[0].box,a=String(l.data[0].path||"")),i||(i=(await S("/api/block/getBlockInfo",{id:e}))?.data?.box),!i)return{ok:!1,error:"无法解析笔记本 ID"};a||(a=`/${e}.sy`),a.endsWith(".sy")||(a+=".sy");let p=await S("/api/filetree/renameDoc",{notebook:i,path:a,title:o});return{ok:p.code===0,error:p.code===0?"":ot(p,"未知错误")}}catch(i){return{ok:!1,error:ot(i,"未知错误")}}},async mergeDocBlocks(e,t,r){if(!e||!t)return{ok:!1,mergedCount:0,recycled:!1,msg:"目标或来源文档 ID 为空"};if(e===t)return{ok:!1,mergedCount:0,recycled:!1,msg:"同一文档无需合并"};try{let o=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${J(t)}' AND id != '${J(t)}' AND type != 'd'`});if(!o||o.code!==0||!Array.isArray(o.data)||o.data.length===0)return{ok:!1,mergedCount:0,recycled:!1,msg:`核验来源文档总块数失败，已中止合并（未删除来源文档）: ${ot(o,"SQL 查询失败")}`};let i=ft(o.data[0]?.cnt);if(i===null)return{ok:!1,mergedCount:0,recycled:!1,msg:"来源文档总块数返回非法计数，已中止合并（未删除来源文档）"};if(i>2e3)return{ok:!1,mergedCount:0,recycled:!1,msg:"来源文档块数超过 2000 安全上限，已中止合并（未删除来源文档）"};let a=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${J(t)}' AND id != '${J(t)}' AND type != 'd' AND type NOT IN ('p','h','i','b','c')`});if(!a||a.code!==0||!Array.isArray(a.data)||a.data.length===0)return{ok:!1,mergedCount:0,recycled:!1,msg:`核验来源文档块类型失败，已中止合并（未删除来源文档）: ${ot(a,"SQL 查询失败")}`};let s=ft(a.data[0]?.cnt);if(s===null)return{ok:!1,mergedCount:0,recycled:!1,msg:"来源文档未迁移块计数返回非法值，已中止合并（未删除来源文档）"};let l=await S("/api/query/sql",{stmt:`SELECT id, type, content, markdown FROM blocks WHERE root_id='${J(t)}' AND id != '${J(t)}' AND type IN ('p','h','i','b','c') AND length(content) > 0 ORDER BY sort ASC LIMIT 2001`});if(!l||l.code!==0||!Array.isArray(l.data))return{ok:!1,mergedCount:0,recycled:!1,msg:`读取来源文档失败，已中止合并（未删除来源文档）: ${ot(l,"SQL 查询失败")}`};if(l.data.length>2e3)return{ok:!1,mergedCount:0,recycled:!1,msg:"来源文档内容块超过 2000 安全上限，已中止合并（未删除来源文档）"};let p=[];for(let c of l.data){if(!c||typeof c!="object"||typeof c.id!="string"||!c.id.trim()||typeof c.type!="string"||!ke.has(c.type)||typeof c.content!="string"||c.markdown!==void 0&&c.markdown!==null&&typeof c.markdown!="string")return{ok:!1,mergedCount:0,recycled:!1,msg:"来源文档块字段非法，已中止合并（未删除来源文档）"};p.push({id:c.id,type:c.type,content:c.content,markdown:typeof c.markdown=="string"?c.markdown:void 0})}let g=await S("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE root_id='${J(e)}' AND id != '${J(e)}' AND type IN ('p','h','i','b','c') LIMIT 2001`});if(!g||g.code!==0||!Array.isArray(g.data))return{ok:!1,mergedCount:0,recycled:!1,msg:`读取目标文档失败，已中止合并（未删除来源文档）: ${ot(g,"SQL 查询失败")}`};if(g.data.length>2e3)return{ok:!1,mergedCount:0,recycled:!1,msg:"目标文档块数超过 2000 安全上限，已中止合并（未删除来源文档）"};let d=new Set;for(let c of g.data){if(!c||typeof c!="object"||typeof c.content!="string")return{ok:!1,mergedCount:0,recycled:!1,msg:"目标文档块字段非法，已中止合并（未删除来源文档）"};let x=c.content.replace(/[\r\n\t\s]+/g," ").trim();x&&d.add(x)}let m=[];for(let c of p){let x=c.content.replace(/[\r\n\t\s]+/g," ").trim();if(!x||d.has(x))continue;let N="";typeof c.markdown=="string"&&c.markdown.trim()&&(N=c.markdown.replace(/\{:[^}]*\}\s*$/g,"").trim()),N||(N=c.content),m.push(N)}let u=s===0&&i===p.length,R=0;if(m.length>0){let c=m.join(`

`),x=await Bt(e,async()=>await S("/api/block/appendBlock",{parentID:e,data:c,dataType:"markdown"}));if(!x||x.code!==0)return{ok:!1,mergedCount:0,recycled:!1,msg:`追加内容失败: ${ot(x,"未知错误")}`};R=m.length}return r?.recycleSource!==!1?u?await this.safeRemoveDocToRecycle(t,r?.sourceBox)?{ok:!0,mergedCount:R,recycled:!0,msg:R>0?`✓ 成功将 ${R} 处增量段落合并至真身，副本已安全归档`:"✓ 副本内容已完全包含在真身中，无新增段落，已直接归档副本"}:{ok:!1,mergedCount:R,recycled:!1,msg:R>0?`已将 ${R} 处增量段落合并至真身，但移入回收站失败（来源文档未归档，请手动核查）`:"移入回收站失败，来源文档未归档（来源文档仍保留）"}:{ok:R>0,mergedCount:R,recycled:!1,msg:R>0?`已合并 ${R} 处文本段落，但来源文档含表格/超级块/嵌入/空块等未证明完整迁移内容，已保守保留来源文档（未回收）`:"来源文档包含未纳入合并的非文本块或空内容块，未能证明完整迁移，已保守保留来源文档（未回收）"}:{ok:!0,mergedCount:R,recycled:!1,msg:R>0?`✓ 成功将 ${R} 处增量段落合并至真身（来源文档保留）`:"✓ 副本内容已完全包含在真身中（来源文档保留）"}}catch(o){return{ok:!1,mergedCount:0,recycled:!1,msg:`合并异常: ${ot(o,"未知错误")}`}}},async batchMergeOrphanDailyNotes(){let e=await this.scanOrphanDailyNotes(),t=0,r=0;for(let o of e){let i=await this.mergeOrphanDailyNote(o.id);i.ok&&(i.mergedCount>0&&(t+=i.mergedCount),r++)}return{mergedTotal:t,cleanedTotal:r,count:e.length}},async aiSummarizeVaultHealth(e,t){if(t?.signal?.aborted)throw new Error("AI request aborted");let r=e.dupDocGroups.length,o=e.dupDocGroups.filter(c=>c.hasEmptyShell).length,i=e.dupDocGroups.filter(c=>c.isBenign).length,a=e.dupDocGroups.filter(c=>c.isSuspectedFork&&!c.isBenign).length,s=e.conflictDocs.length,l=e.orphanDailyNotes.length,p=s*12+o*4+a*5+l*6,g=Math.max(30,Math.min(100,100-p)),d="good";g>=95?d="excellent":g>=80?d="good":g>=60?d="warning":d="danger";let m=[];s>0&&m.push(`优先治理 ${s} 篇同步冲突分叉，防止跨设备编辑丢失增量`),o>0&&m.push(`一键清理 ${o} 组误建的 0 字空壳，快速净化知识库树`),a>0&&m.push(`对 ${a} 组同目录疑似版本分叉执行【双栏对比与增量合并】`),i>0&&m.push(`已自动智能保护 ${i} 组月份/结构同名，避免误删`),l>0&&m.push(`建议一键将 ${l} 篇插件专属本误建日记无损迁移回主日记`),m.length===0&&m.push("全库文档健康度极佳，无冗余分叉与空壳！");let u="";try{let c=`你是一位知识库架构与数据健康诊断专家。根据以下思源笔记全库对账指标：
- 全库同名文档组：${r} 组（其中合法时间结构 ${i} 组，含 0 字空壳 ${o} 组，疑似分叉 ${a} 组）
- 同步冲突文档：${s} 篇
- 跨笔记本孤立日记：${l} 篇
- 健康评分：${g} 分
请用简练、专业、鼓励性的两句话（不超过80字）向用户给出宏观评价与处置重心：`,x=typeof A<"u"?A.getSharedAiRouter?.()||A.__LV_AI_ROUTER__:null;if(x&&typeof x.chat=="function"){let N=await x.chat({messages:[{role:"user",content:c}],taskType:"summary",signal:t?.signal});if(t?.signal?.aborted)throw new Error("AI request aborted");N.ok&&N.content&&(u=N.content.trim())}!u&&!t?.signal?.aborted&&(u=await je(c,t?.signal))}catch(c){if(t?.signal?.aborted)throw c}if(t?.signal?.aborted)throw new Error("AI request aborted");u||(u=g>=90?"全库数据架构基本健康，仅有少量零星空壳或历史分叉，处置后即可达到极简纯净状态。":"检测到多端同步分叉或部分误建空壳，建议优先一键清理 0 字空壳，并对冲突文档执行增量合并。");let R=`
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
                <div style="font-size:24px;font-weight:800;color:${g>=85?"#10b981":g>=70?"#f59e0b":"#ef4444"};">
                    ${g}<span style="font-size:12px;font-weight:600;opacity:.8;">/100分</span>
                </div>
                <div style="flex:1;font-size:11.5px;color:var(--lv-lp-text);line-height:1.5;">
                    <strong>AI 参谋综述：</strong>${h(u)}
                </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;font-size:10.5px;">
                ${m.map(c=>`<span style="padding:2px 8px;border-radius:5px;background:rgba(37,99,235,0.08);color:var(--lv-lp-accent,#2563eb);border:1px solid var(--lv-lp-border);">💡 ${h(c)}</span>`).join("")}
            </div>
        `;return{score:g,level:d,summaryHtml:R,recommendations:m}},async saveAuditReportToHub(e){try{let t=new $,r=`${t.getFullYear()}${String(t.getMonth()+1).padStart(2,"0")}${String(t.getDate()).padStart(2,"0")}`,o=`${String(t.getHours()).padStart(2,"0")}${String(t.getMinutes()).padStart(2,"0")}${String(t.getSeconds()).padStart(2,"0")}`,i=`对账审计报告-${r}-${o}`,s=((await S("/api/notebook/lsNotebooks",{}))?.data?.notebooks||[]).find(p=>!p.closed&&/^(🐴\s*)?小驴(生态|空间|笔记本)/.test(p.name));if(!s?.id)return{ok:!1};let l=await S("/api/filetree/createDocWithMd",{notebook:s.id,path:`/99-生态杂项/${i}`,markdown:e});if(l.code===0&&l.data)return{ok:!0,path:`/99-生态杂项/${i}`,docId:String(l.data)}}catch{}return{ok:!1}},async verifyDocStrictlyEmpty(e){let t=r=>({ok:!1,verifiedEmpty:!1,id:e,box:"",hpath:"",title:"",ial:"",updated:"",length:-1,pendingBlocksCount:-1,totalChildBlocksCount:-1,childDocsCount:-1,reason:r});if(!e)return t("empty_doc_id");try{let r=await S("/api/query/sql",{stmt:`SELECT id, box, hpath, content, ial, length, updated FROM blocks WHERE id='${J(e)}' AND type='d' LIMIT 1`});if(!r||r.code!==0||!Array.isArray(r.data)||!r.data[0])return t("doc_not_found");let o=r.data[0],i=String(o.box||"").trim(),a=mt(String(o.hpath||""));if(!i||!a||a==="/")return t("ambiguous_root_metadata");let s=String(o.content||"").trim(),l=typeof o.ial=="string"?o.ial:JSON.stringify(o.ial||""),p=String(o.updated||""),g=ft(o.length);if(g===null)return t("invalid_length");let d=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${J(e)}' AND type IN ('p','h','i','b','c') AND length(content) > 0 LIMIT 1`}),m=d?.code===0&&Array.isArray(d.data)?ft(d.data[0]?.cnt):null;if(m===null)return t("invalid_pending_count");let u=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${J(e)}' AND id != '${J(e)}' AND type != 'd'`}),R=u?.code===0&&Array.isArray(u.data)?ft(u.data[0]?.cnt):null;if(R===null)return t("invalid_child_block_count");let c=await S("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE type='d' AND box='${J(i)}' AND hpath LIKE '${J(a)}/%' AND id != '${J(e)}'`}),x=c?.code===0&&Array.isArray(c.data)?ft(c.data[0]?.cnt):null;if(x===null)return t("invalid_child_doc_count");let N=g===0&&m===0&&R===0&&x===0;return{ok:!0,verifiedEmpty:N,id:e,box:i,hpath:a,title:s,ial:l,updated:p,length:g,pendingBlocksCount:m,totalChildBlocksCount:R,childDocsCount:x,reason:N?void 0:"non_empty_content_or_children"}}catch(r){return t(ot(r,"verify_failed"))}},async previewSafeEmptyCleanup(){let e=new $().toISOString(),t=r=>({ok:!r,dryRun:!0,scannedAt:e,candidates:[],emptyDailyCount:0,emptyUntitledCount:0,duplicateLifeLogGroups:0,duplicateLifeLogDetails:[],...r?{error:r}:{}});try{let r=await gt().catch(()=>[]),o=new Map(r.map(E=>[E.id,E.name])),i=await yt().catch(()=>""),a=ne(),s=await ie(r.map(E=>E.id)),l=new Set(["%/daily note/%","%/日记/%","%/日记本/%","%/journal/%","%/diary/%"]);for(let E of s.values())E&&E!=="/"&&l.add(`${E}/%`);let p=Array.from(l).map(E=>`hpath LIKE '${J(E)}'`).join(" OR "),g=await S("/api/query/sql",{stmt:`SELECT id, box, hpath, content, ial, length, updated FROM blocks WHERE type='d' AND length=0 AND (ial LIKE '%custom-dailynote-%' OR ${p}) ORDER BY updated DESC LIMIT 120`});if(!g||g.code!==0||!Array.isArray(g.data))return t(`查询空日记候选失败(code=${String(g?.code??"unknown")})`);let d=await S("/api/query/sql",{stmt:"SELECT id, box, hpath, content, ial, length, updated FROM blocks WHERE type='d' AND length=0 AND content IN ('未命名文档', '未命名', 'Untitled') ORDER BY updated DESC LIMIT 120"});if(!d||d.code!==0||!Array.isArray(d.data))return t(`查询空未命名文档失败(code=${String(d?.code??"unknown")})`);let m=new Set,u=[],R=[],c=g.data;for(let E of c){let v=String(E?.id||"").trim(),b=String(E?.box||"").trim(),B=mt(String(E?.hpath||"")),G=typeof E?.ial=="string"?E.ial:JSON.stringify(E?.ial||""),T=re(G),q=T?`${T.slice(0,4)}-${T.slice(4,6)}-${T.slice(6,8)}`:"";b&&i&&b===i&&q===a&&R.push(v)}for(let E of c){let v=String(E?.id||"").trim();if(!v||m.has(v))continue;let b=String(E?.box||"").trim(),B=mt(String(E?.hpath||"")),G=typeof E?.ial=="string"?E.ial:JSON.stringify(E?.ial||""),T=re(G),q=T?`${T.slice(0,4)}-${T.slice(4,6)}-${T.slice(6,8)}`:B.match(/(\d{4}-\d{2}-\d{2})/)?.[1]||"",nt=s.get(b)||"";if(!(!!T||!!q&&$e(B,nt))||b&&i&&b===i&&q===a&&R.length<=1)continue;let at=await this.verifyDocStrictlyEmpty(v);!at.ok||!at.verifiedEmpty||(m.add(v),u.push({id:v,box:at.box,boxName:o.get(at.box)||"未知笔记本",hpath:at.hpath,title:at.title||q||"空日记",kind:"empty_daily",date:q||void 0,updated:at.updated,verifiedEmpty:!0,length:at.length,pendingBlocksCount:at.pendingBlocksCount,totalChildBlocksCount:at.totalChildBlocksCount,childDocsCount:at.childDocsCount}))}for(let E of d.data){let v=String(E?.id||"").trim();if(!v||m.has(v))continue;let b=await this.verifyDocStrictlyEmpty(v);!b.ok||!b.verifiedEmpty||(m.add(v),u.push({id:v,box:b.box,boxName:o.get(b.box)||"未知笔记本",hpath:b.hpath,title:b.title||"未命名文档",kind:"empty_untitled",updated:b.updated,verifiedEmpty:!0,length:b.length,pendingBlocksCount:b.pendingBlocksCount,totalChildBlocksCount:b.totalChildBlocksCount,childDocsCount:b.childDocsCount}))}let x=0,N=[];try{let E=await this.deduplicateDailyLifeLogs(void 0,!0);x=E.duplicateGroups||0,N=E.details||[]}catch{}return{ok:!0,dryRun:!0,scannedAt:e,candidates:u,emptyDailyCount:u.filter(E=>E.kind==="empty_daily").length,emptyUntitledCount:u.filter(E=>E.kind==="empty_untitled").length,duplicateLifeLogGroups:x,duplicateLifeLogDetails:N}}catch(r){return t(ot(r,"预览扫描失败"))}},async executeSafeEmptyCleanup(e,t){let r=Array.from(new Set((Array.isArray(e)?e:[]).map(a=>String(a||"").trim()).filter(Boolean)));if(t?.confirmed!==!0)return{ok:!1,requiresConfirmation:!0,recycledIds:[],skippedIds:r,recycledCount:0,msg:"安全拦截：请先通过预览弹窗进行二次确认后再执行清理"};let o=[],i=[];for(let a of r){let s=await this.verifyDocStrictlyEmpty(a);if(!s.ok||!s.verifiedEmpty){i.push(a);continue}await this.safeRemoveDocToRecycle(a,s.box||void 0)?(o.push(a),s.hpath&&s.box&&await this.cleanEmptyParentDocTree(a,s.hpath,s.box)):i.push(a)}return{ok:!0,recycledIds:o,skippedIds:i,recycledCount:o.length,msg:o.length>0?`✓ 已将 ${o.length} 篇严格核验为空的文档移入废纸篓${i.length>0?`（${i.length} 篇已非空或跳过）`:""}`:"未清理任何文档（候选已非空或已被处理）"}}};function Ee(){let e="doc-titles",t=[],r=[],o=[],i={removedCount:0,duplicateGroups:0,details:[]},a=[],s=[],l=null,p=[],g="",d=6,m="all",u=!0,R=!1,c=!1,x=!1,N=null,E=null,v=null,b=new Map,B=()=>{try{E?.abort()}catch{}E=null;try{v?.destroy()}catch{}v=null,x=!1},G=()=>{for(let n of b.values()){try{n.ctrl?.abort()}catch{}try{n.handle?.destroy()}catch{}}b.clear()},T=qe();Oe({icon:"🧹",title:"全思源文档查重与对账治理",badgeHtml:'<span class="lv-qw-badge">全库级自愈中枢 v3.0</span>',onBeforeClose:()=>{B(),G()},bodyHtml:`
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
        `,primaryLabel:"一键清理全库空文档",secondaryLabel:"重新检测",onSave:async(n,D,I)=>{if(I){et();return}let U=n?.textContent||"一键安全治理";n&&(n.textContent="治理执行中…");try{if(e==="doc-titles"){let W=t.reduce((w,X)=>w+X.docs.filter(Y=>Y.id!==X.recommendedKeepId&&Dt(Y)).length,0);if(W===0){_.capsule({source:"查重对账",message:"全库暂无可安全清理的空文档同名副本",duration:2500,level:"info",archive:!1}),n&&(n.textContent=U);return}if(!await Et("🧹 空文档安全清理",`系统检测到全库共有 ${W} 篇无正文且无子文档的误建空文档副本！

这些空壳通常因误触新建或大纲占位产生，清理后将移入废纸篓（可随时撤销还原），并完整保留已有正文的真身。

确认立即清理？`)){n&&(n.textContent=U);return}let F=await j.cleanAllEmptyShells(t);if(D(),typeof A<"u")try{A.dispatchEvent(new dt("lv-dedup:reconciled",{detail:{mode:"doc-titles",count:F.cleanedCount,at:new $().toISOString()}}))}catch{}_.capsule({source:"文档查重",message:F.cleanedCount>0?`🧹 清理完成：已将 ${F.cleanedCount} 篇空文档副本移入废纸篓`:"全库文档名称唯一，无需清理",duration:3500,level:"success",archive:!1})}else if(e==="doc-blocks"){if(!T?.id){_.capsule({source:"段落排重",message:"未检测到活跃打开的文档",duration:2500,level:"warn",archive:!1});return}let W=await j.deduplicateDocBlocks(T.id,d);if(D(),typeof A<"u")try{A.dispatchEvent(new dt("lv-dedup:reconciled",{detail:{mode:"doc-blocks",count:W.removedCount,at:new $().toISOString()}}))}catch{}_.capsule({source:"段落排重",message:W.removedCount>0?`🧹 清理完成：已从《${T.title}》剔除 ${W.removedCount} 处重复块！`:"当前文档内容唯一，无重复块",duration:3500,level:"success",archive:!1})}else if(e==="sync-conflict"){let W=a.reduce((H,P)=>H+Math.max(0,(P.docIds?.length||0)-1),0),Z=i?.duplicateGroups||0;if(o.length===0&&W===0&&Z===0){_.capsule({source:"对账治理",message:"全库同步与记事状态极佳，无冗余数据！",duration:2600,level:"info",archive:!1}),n&&(n.textContent=U);return}if(!await Et("⚡ 一键清理同步冲突与冗余",`即将清理：
• ${o.length} 篇同步冲突分叉文档
• ${W} 篇重复网页剪藏
• ${Z} 组重复日记流水

文档将移入废纸篓（可随时还原）。确认执行？`)){n&&(n.textContent=U);return}let w=0;for(let H of o)await j.safeRemoveDocToRecycle(H.id,H.box)&&w++;let X=await j.deduplicateDailyLifeLogs(void 0,!1),Y=0;for(let H of a)if(H.docIds.length>1){let P=H.docIds.slice(1);for(let bt of P){let _t=H.docs?.find(kt=>kt.id===bt);await j.safeRemoveDocToRecycle(bt,_t?.box)&&Y++}}D();let ut=w+X.removedCount+Y;if(typeof A<"u")try{A.dispatchEvent(new dt("lv-dedup:reconciled",{detail:{mode:"sync-conflict",count:ut,at:new $().toISOString()}}))}catch{}_.capsule({source:"对账治理",message:ut>0?`🧹 治理完成：已清理 ${w} 篇冲突分叉、${X.removedCount} 条重复流水、${Y} 篇冗余剪藏！`:"全库同步与记事状态极佳，无冗余数据！",duration:3800,level:"success",archive:!1})}else D()}catch{n&&(n.textContent=U),_.capsule({source:"查重对账",message:"去重执行异常，请稍后重试",duration:2500,level:"error",archive:!1})}finally{n&&n.isConnected&&(n.textContent=U)}}});let q=typeof L<"u"?L.getElementById("lv-quick-workspace-mask"):null,nt=q?.querySelector(".lv-qw-card");nt&&(nt.style.width="min(1060px, 96vw)",nt.style.maxWidth="1060px");let tt=q?.querySelector(".lv-conflict-tab-view"),at=q?.querySelector(".lv-qw-btn-primary"),st=q?.querySelector(".lv-ai-health-container"),Lt=()=>{let n=q?.querySelector(".lv-dup-badge-titles"),D=q?.querySelector(".lv-dup-badge-blocks"),I=q?.querySelector(".lv-dup-badge-conflicts"),U=q?.querySelector(".lv-dup-badge-whitelist"),W=Gt(),Z=t.filter(H=>!H.isBenign&&!H.isIgnored).length;n&&(n.textContent=String(Z)),D&&(D.textContent=String(p.length)),I&&(I.textContent=String(o.length+i.duplicateGroups+a.length+s.length)),U&&(U.textContent=String(W.size));let F=t.reduce((H,P)=>H+P.docs.filter(bt=>bt.id!==P.recommendedKeepId&&Dt(bt)).length,0),w=q?.querySelector(".lv-stat-titles-val"),X=q?.querySelector(".lv-stat-empty-val"),Y=q?.querySelector(".lv-stat-conflicts-val"),ut=q?.querySelector(".lv-stat-orphans-val");if(w&&(w.textContent=`${t.length}组`),X&&(X.textContent=`${F}篇`),Y&&(Y.textContent=`${o.length}篇`),ut&&(ut.textContent=`${s.length}篇`),at)if(e==="doc-titles")at.textContent=F>0?`🧹 一键清理全库空文档 (${F}篇)`:"全库同名状态受控";else if(e==="sync-conflict"){let H=o.length>0||i.duplicateGroups>0||a.length>0;at.textContent=H?"一键安全治理清洗":"同步状态极佳"}else e==="doc-blocks"?at.textContent=p.length>0?`清理当前文档 ${p.length} 组重复`:"文档内容健康":at.textContent="完成"},vt=()=>{if(st){if(!c){st.style.display="none";return}if(st.style.display="block",x){(!v||v.element?.parentElement!==st)&&(v?.destroy(),v=rt(st,{scenario:"doc-judge",compact:!0,title:"🤖 AI 全库文档架构健康度诊断中",cancelLabel:"⏹ 取消诊断",signal:E?.signal,onCancel:()=>{B(),c=!1,vt()}}));return}v?.destroy(),v=null,N&&(st.innerHTML=`
                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px;">
                    <div style="display:flex;align-items:center;gap:6px;">
                        <span style="font-weight:700;color:#7c3aed;">🤖 全库对账健康度 AI 诊断简报</span>
                        <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(124,58,237,0.1);color:#7c3aed;font-weight:600;">双引擎参谋</span>
                    </div>
                    <button type="button" class="lv-qw-tag-chip lv-close-health-btn" style="padding:1px 6px;font-size:10px;">收起</button>
                </div>
                ${N.summaryHtml}
            `)}},pt=()=>{if(tt)if(G(),Lt(),vt(),q?.querySelectorAll(".lv-conflict-tab").forEach(n=>{n.classList.toggle("active",n.getAttribute("data-tab")===e)}),e==="doc-titles"){if(t.length===0){tt.innerHTML='<div style="text-align:center;padding:36px 16px;color:#10b981;font-weight:600;">🎉 全库检测通过：全库所有文档标题唯一，无任何同名重复分叉！</div>';return}let n=g.trim().toLowerCase(),D=t;n&&(D=D.filter(w=>w.title.toLowerCase().includes(n)||w.docs.some(X=>X.hpath.toLowerCase().includes(n)))),R||(D=D.filter(w=>!w.isIgnored)),u&&(D=D.filter(w=>!w.isBenign)),m==="empty"?D=D.filter(w=>w.hasEmptyShell):m==="fork"&&(D=D.filter(w=>w.isSuspectedFork));let I=t.filter(w=>w.isBenign).length,U=t.filter(w=>w.hasEmptyShell).length,W=t.filter(w=>w.isSuspectedFork&&!w.isBenign).length,Z=t.filter(w=>w.isIgnored).length;r=D,tt.innerHTML=`
                <div style="display:flex;gap:6px;margin-bottom:6px;align-items:center;flex-wrap:wrap;">
                    <input type="search" class="lv-dup-search-input" placeholder="🔍 快速过滤同名文档（输入标题或路径关键字）…" value="${h(g)}" style="flex:1;min-width:200px;box-sizing:border-box;padding:6px 10px;border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));background:var(--lv-lp-card-bg,#fff);font-size:11.5px;color:var(--lv-lp-text,#0f172a);outline:none;">
                    <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
                        <button type="button" class="lv-reconcile-filter-chip ${m==="all"?"active":""}" data-cat="all">全部 (${t.length})</button>
                        <button type="button" class="lv-reconcile-filter-chip ${m==="empty"?"active":""}" data-cat="empty" style="${U>0?"color:#ef4444;":""}">⚪ 仅看含空壳 (${U})</button>
                        <button type="button" class="lv-reconcile-filter-chip ${m==="fork"?"active":""}" data-cat="fork" style="${W>0?"color:#d97706;":""}">⚠️ 仅看疑似分叉 (${W})</button>
                        <button type="button" class="lv-qw-tag-chip lv-toggle-benign-filter-btn" style="padding:4px 9px;font-size:11px;white-space:nowrap;${u?"background:rgba(16,185,129,0.14);color:var(--lv-lp-success,#059669);border-color:rgba(16,185,129,0.3);font-weight:700;":""}" title="点击切换是否隐藏月份（如11月）、年份（如2024）等合法同名结构">🟢 ${u?`已排除 ${I} 组时间/结构同名`:"显示全部 (含月份/年份)"}</button>
                        ${Z>0?`<button type="button" class="lv-qw-tag-chip lv-toggle-ignored-filter-btn" style="padding:4px 9px;font-size:11px;${R?"background:var(--lv-lp-accent-soft,rgba(37,99,235,0.12));color:var(--lv-lp-accent,#2563eb);font-weight:700;":""}">🛡️ ${R?"已显示白名单":`查看已忽略 (${Z})`}</button>`:""}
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
                `:D.map((w,X)=>{let Y=`g_${X}_`+h(w.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_").slice(0,32),ut=w.docs.filter(H=>H.id!==w.recommendedKeepId&&Dt(H));return`
                        <div class="lv-dup-group-card" style="padding:9px 12px;border-radius:9px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.1));display:flex;flex-direction:column;gap:7px;">
                            <div class="lv-dup-group-head">
                                <div class="lv-dup-group-title">
                                    <span style="font-weight:700;font-size:12.5px;color:var(--lv-lp-text);overflow:hidden;text-overflow:ellipsis;min-width:0;">《${h(w.title)}》</span>
                                    <span style="font-size:10px;opacity:.75;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft);color:var(--lv-lp-accent);">${w.count} 篇同名</span>
                                    <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:var(--lv-lp-panel-bg,rgba(148,163,184,0.12));color:var(--lv-lp-text-sub,#64748b);" title="同父路径分组：不同年份/月份不会混组">📂 ${h(w.parentPath||"/")}</span>
                                    ${w.sameDayGroup?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(37,99,235,0.12);color:var(--lv-lp-accent,#2563eb);font-weight:700;">📅 同日重复日记</span>':""}
                                    ${w.isBenign?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.14);color:var(--lv-lp-success,#059669);font-weight:600;">🟢 时间/结构目录（合法同名）</span>':""}
                                    ${w.hasSameHPathCollision?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(239,68,68,0.14);color:#ef4444;font-weight:700;">⚠️ 同路径目录碰撞</span>':""}
                                    ${w.isContentDivergent?`<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(245,158,11,0.14);color:var(--lv-lp-warn,#d97706);font-weight:600;" title="${h(w.divergenceReason||"")}">💡 路径/内容独立 (建议保留两者)</span>`:""}
                                    ${w.hasEmptyShell?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(239,68,68,0.12);color:#ef4444;font-weight:600;">⚪ 含空文档</span>':""}
                                    ${w.isSuspectedFork?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(217,119,6,0.14);color:var(--lv-lp-warn,#d97706);font-weight:600;">⚠️ 疑似版本分叉</span>':""}
                                    ${w.isIgnored?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(148,163,184,0.16);color:var(--lv-lp-text-sub,#64748b);font-weight:600;">🛡️ 已加白名单</span>':""}
                                </div>
                                <div class="lv-dup-group-actions">
                                    <button type="button" class="lv-qw-tag-chip lv-group-diff-btn" data-group-index="${X}" data-drawer-id="${Y}" data-group-title="${h(w.title)}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);">⚖️ 双栏对比</button>
                                    <button type="button" class="lv-qw-tag-chip lv-group-ai-judge-btn" data-group-index="${X}" data-drawer-id="${Y}" data-group-title="${h(w.title)}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-ai,#7c3aed);background:rgba(124,58,237,0.1);border:1px solid rgba(124,58,237,0.28);font-weight:700;" title="调动 AI 深入分析语义关系并给出可一键采纳的处置方案">🤖 AI 研判</button>
                                    ${w.isIgnored?`
                                        <button type="button" class="lv-qw-tag-chip lv-toggle-whitelist-group-btn" data-group-index="${X}" data-group-title="${h(w.title)}" data-action="remove" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">↩️ 移出白名单</button>
                                    `:`
                                        <button type="button" class="lv-qw-tag-chip lv-toggle-whitelist-group-btn" data-group-index="${X}" data-group-title="${h(w.title)}" data-action="add" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);" title="将本组加入白名单，后续体检不再提示同名">🛡️ 保持现状(忽略)</button>
                                    `}
                                    ${ut.length>0?`
                                        <button type="button" class="lv-qw-tag-chip lv-clean-group-empty-btn" data-group-index="${X}" data-group-title="${h(w.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);font-weight:700;">⚪ 清理本组空壳</button>
                                    `:""}
                                    ${!w.isBenign||w.hasSameHPathCollision?`<button type="button" class="lv-qw-tag-chip lv-group-recycle-btn" data-group-index="${X}" data-group-title="${h(w.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);">🧹 清理本组副本</button>`:""}
                                </div>
                            </div>
                            <div class="lv-diff-drawer-${Y}" style="display:none;padding:10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px dashed var(--lv-lp-accent);font-size:11px;"></div>
                            <div class="lv-ai-drawer-${Y}" style="display:none;padding:10px 12px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid rgba(124,58,237,0.3);font-size:11px;box-shadow:0 2px 10px rgba(124,58,237,0.06);"></div>
                            <div style="display:flex;flex-direction:column;gap:5px;">
                                ${w.docs.map(H=>{let P=H.id===w.recommendedKeepId,bt=Dt(H);return`
                                        <div class="lv-doc-entry-row" data-doc-id="${H.id}" data-doc-box="${H.box}" style="display:flex;flex-direction:column;padding:6px 9px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid ${P&&!w.isBenign?"#10b981":"var(--lv-lp-border)"};font-size:11px;">
                                            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                                                <div style="flex:1 1 180px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                                                    ${w.isBenign?'<span style="color:var(--lv-lp-success,#059669);font-weight:600;margin-right:4px;">[📁 目录节点]</span>':P?'<span style="color:#10b981;font-weight:700;margin-right:4px;">[🌟 推荐真身]</span>':'<span style="color:var(--lv-lp-text-sub,#94a3b8);margin-right:4px;">[副本]</span>'}
                                                    <span style="opacity:.85;font-weight:600;" title="${h(H.hpath)}">${h(H.hpath||"/"+H.id)}</span>
                                                    <span style="opacity:.55;margin-left:6px;font-size:10.5px;">(${H.hasBody?`${H.bodyChars} 字正文 · ${H.bodyBlocks} 块`:"无正文"} · ${St(H.updated)})</span>
                                                    ${bt?'<span style="font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(239,68,68,0.12);color:#ef4444;font-weight:700;margin-left:4px;" title="此文档无正文块且无子文档，属于误建空壳">⚪ 空文档</span>':""}
                                                    ${(H.childCount||0)>0?`<span style="font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(245,158,11,0.14);color:var(--lv-lp-warn,#d97706);font-weight:600;margin-left:4px;" title="此文档下含有 ${H.childCount} 篇子文档，移入回收站将同时级联移动！">📁 含 ${H.childCount} 篇子文档</span>`:""}
                                                </div>
                                                <div style="display:flex;gap:4px;flex-wrap:wrap;max-width:100%;">
                                                    ${!P&&(!w.isBenign||w.hasSameHPathCollision)?`<button type="button" class="lv-qw-tag-chip lv-set-keep-btn" data-group-index="${X}" data-group-title="${h(w.title)}" data-doc-id="${H.id}" style="padding:2px 6px;font-size:10px;color:var(--lv-lp-accent);">设为真身</button>`:""}
                                                    <button type="button" class="lv-qw-tag-chip lv-rename-doc-btn" data-doc-id="${H.id}" data-doc-box="${H.box}" data-doc-title="${h(w.title)}" style="padding:2px 6px;font-size:10px;color:var(--lv-lp-text-sub,#64748b);" title="重命名此文档标题以消除同名混淆">✏️ 改名</button>
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-snippet-btn" data-doc-id="${H.id}" style="padding:2px 7px;font-size:10.5px;">👁 摘要</button>
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${H.id}" style="padding:2px 7px;font-size:10.5px;">打开</button>
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${H.id}" data-doc-box="${H.box}" style="padding:2px 6px;font-size:11px;" title="思源原生菜单 (右键/重命名/移动/历史/导出)">⋯</button>
                                                    ${!w.isBenign||w.hasSameHPathCollision?`<button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${H.id}" data-doc-box="${H.box}" data-child-count="${H.childCount||0}" data-doc-title="${h(w.title)}" style="padding:2px 7px;font-size:10.5px;color:#ef4444;">移入回收站</button>`:""}
                                                </div>
                                            </div>
                                            <div class="lv-snippet-drawer-${H.id}" style="display:none;margin-top:5px;padding:5px 8px;border-radius:4px;background:var(--lv-lp-panel-bg,rgba(148,163,184,0.08));font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);border-left:2px solid var(--lv-lp-accent);word-break:break-all;"></div>
                                        </div>
                                    `}).join("")}
                            </div>
                        </div>
                    `}).join("")}
            `;let F=tt.querySelector(".lv-dup-search-input");if(F){let w=!1,X=()=>{g=F.value,pt();let Y=tt.querySelector(".lv-dup-search-input");Y&&(Y.focus(),Y.setSelectionRange(Y.value.length,Y.value.length))};F.addEventListener("compositionstart",()=>{w=!0}),F.addEventListener("compositionend",()=>{w=!1,X()}),F.addEventListener("input",()=>{w||X()})}}else if(e==="sync-conflict")tt.innerHTML=`
                <div class="lv-restore-warn" style="font-size:11px;margin-bottom:6px;">
                    💡 多端并发记事时，两端生成的 Block ID 独立，思源三向合并会自动保留双方内容，偶发重复追加。小驴对账中枢可在毫秒级定位分叉，支持增量合并与智能规范改名。
                </div>
                <div style="padding:10px 12px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                        <strong>1. 同步冲突分叉文档 (Conflict Docs)</strong>
                        <div style="display:flex;align-items:center;gap:6px;">
                            <span style="font-weight:600;color:${o.length>0?"#ef4444":"#10b981"};">${o.length>0?`⚠️ 发现 ${o.length} 篇`:"✓ 无冲突"}</span>
                            ${o.length>0?'<button type="button" class="lv-qw-tag-chip lv-recycle-all-conflicts-btn" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);">🧹 清理所有冲突分叉</button>':""}
                        </div>
                    </div>
                    ${o.length===0?`
                        <div style="font-size:11px;color:#10b981;">✓ 全库未检测到因同步分叉生成的带 (冲突) 后缀文档。</div>
                    `:`
                        <div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                            ${o.map(n=>{let D=zt.judgeConflictPair(n);return`
                                <div class="lv-doc-entry-row" data-doc-id="${n.id}" data-doc-box="${n.box}" style="display:flex;flex-direction:column;gap:4px;padding:6px 9px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid rgba(239,68,68,0.25);font-size:11px;">
                                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                                        <div style="flex:1 1 180px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                                            <span style="color:#ef4444;font-weight:700;">[⚡ 冲突版]</span>
                                            <span style="opacity:.85;font-weight:600;" title="${h(n.title)}">${h(n.title)}</span>
                                            <span style="opacity:.5;margin-left:6px;font-size:10.5px;">(${n.length||0} 字 · ${St(n.updated)})</span>
                                        </div>
                                        <div style="display:flex;gap:4px;flex-wrap:wrap;max-width:100%;">
                                            ${n.baseDocId?`
                                                <button type="button" class="lv-qw-tag-chip lv-conflict-merge-btn" data-conflict-id="${n.id}" data-base-id="${n.baseDocId}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">🔄 增量合并进原件</button>
                                            `:""}
                                            <button type="button" class="lv-qw-tag-chip lv-conflict-rename-btn" data-doc-id="${n.id}" data-doc-box="${n.box}" data-suggested-title="${h(D.suggestedTitle)}" style="padding:2px 7px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">✏️ 规范改名</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${n.id}" style="padding:2px 7px;font-size:10.5px;">打开对比</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${n.id}" data-doc-box="${n.box}" style="padding:2px 6px;font-size:11px;" title="思源原生菜单">⋯</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${n.id}" data-doc-box="${n.box}" style="padding:2px 7px;font-size:10.5px;color:#ef4444;">移入回收站</button>
                                        </div>
                                    </div>
                                    ${n.baseDocId?`
                                        <div style="font-size:10.5px;padding:3px 6px;border-radius:4px;background:rgba(16,185,129,0.08);color:var(--lv-lp-success,#059669);display:flex;align-items:center;gap:6px;">
                                            <span>✓ 已匹配原件真身：《${h(n.baseDocTitle||"")}》(${n.baseDocLength||0}字 · \`${h(n.baseDocHPath||"")}\`)</span>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${n.baseDocId}" style="padding:1px 5px;font-size:9.5px;">打开原件</button>
                                        </div>
                                    `:`
                                        <div style="font-size:10px;color:var(--lv-lp-text-sub);">ℹ️ 全库未检索到同名原件文档（可能已被移动或改名），建议人工查阅</div>
                                    `}
                                    <div style="font-size:10px;padding:3px 6px;border-radius:4px;background:rgba(124,58,237,0.08);color:var(--lv-lp-ai,#7c3aed);">
                                        🤖 <strong>AI 参谋建议：</strong>${h(D.recommendation)}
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
                            <span style="font-weight:600;color:${s.length>0?"#f59e0b":"#10b981"};">${s.length>0?`⚠️ 发现 ${s.length} 篇分立日记`:"✓ 无孤立日记"}</span>
                            ${s.length>1?'<button type="button" class="lv-qw-tag-chip lv-batch-merge-orphans-btn" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">🔄 一键归并所有孤立日记</button>':""}
                        </div>
                    </div>
                    ${s.length===0?`
                        <div style="font-size:11px;color:#10b981;">✓ 全生态日记路径规范，无误建在插件专属本的孤立日记。</div>
                    `:`
                        <div style="display:flex;flex-direction:column;gap:5px;max-height:200px;overflow-y:auto;">
                            ${s.map(n=>{let D=zt.judgeOrphanDailyNote(n);return`
                                <div style="display:flex;flex-direction:column;gap:4px;padding:6px 8px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid rgba(245,158,11,0.25);font-size:11px;">
                                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                                        <div style="display:flex;align-items:center;gap:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 160px;min-width:0;">
                                            <span style="font-weight:700;color:var(--lv-lp-warn,#d97706);">📅 ${h(n.date)}</span>
                                            <span style="font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(148,163,184,0.16);color:var(--lv-lp-text-sub,#64748b);">${h(n.boxName)}</span>
                                            ${n.isEmpty?'<span style="font-size:10px;color:var(--lv-lp-text-sub,#94a3b8);">(0字空占位)</span>':`<span style="font-size:10px;color:var(--lv-lp-success,#059669);font-weight:600;">(含 ${n.pendingBlocksCount||1} 笔流水 · ${n.length}字)</span>`}
                                        </div>
                                        <div style="display:flex;gap:4px;flex-wrap:wrap;max-width:100%;">
                                            <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${n.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                            <button type="button" class="lv-qw-tag-chip lv-merge-orphan-daily-btn" data-orphan-id="${n.id}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">${n.isEmpty?"🧹 清理空占位":"🔄 一键合并进主日记"}</button>
                                        </div>
                                    </div>
                                    <div style="font-size:10.5px;color:var(--lv-lp-text-sub);background:var(--lv-lp-panel-bg,rgba(148,163,184,0.06));padding:4px 6px;border-radius:4px;word-break:break-all;">
                                        ${h(n.snippet)}
                                    </div>
                                    <div style="font-size:10px;padding:3px 6px;border-radius:4px;background:rgba(124,58,237,0.08);color:var(--lv-lp-ai,#7c3aed);">
                                        🤖 <strong>AI 参谋建议：</strong>${h(D.recommendation)}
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
                            <span style="font-weight:600;color:${i.duplicateGroups>0?"#f59e0b":"#10b981"};">${i.duplicateGroups>0?`⚠️ 发现 ${i.duplicateGroups} 组重复`:"✓ 无重复"}</span>
                            ${i.duplicateGroups>0?'<button type="button" class="lv-qw-tag-chip lv-clean-lifelog-btn" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);">🧹 清洗重复流水</button>':""}
                        </div>
                    </div>
                    <div style="font-size:11px;color:var(--lv-lp-text-sub);word-break:break-word;">${i.duplicateGroups>0?`重复流水：${h(i.details.join("；"))}`:"今日日记各端记事顺序唯一，无时间戳或内容重复块。"}</div>
                </div>
                <div style="padding:10px 12px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                        <strong>4. 读库重复网页剪藏 (Duplicate Clips)</strong>
                        <span style="font-weight:600;color:${a.length>0?"#f59e0b":"#10b981"};">${a.length>0?`⚠️ 发现 ${a.length} 组重复`:"✓ 无重复"}</span>
                    </div>
                    ${a.length===0?`
                        <div style="font-size:11px;color:#10b981;">✓ 读库文章 URL 指纹唯一，无多端重复剪藏收录。</div>
                    `:`
                        <div style="display:flex;flex-direction:column;gap:4px;max-height:160px;overflow-y:auto;">
                            ${a.map(n=>`
                                <div style="display:flex;flex-direction:column;gap:4px;padding:6px 8px;border-radius:5px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border);font-size:11px;">
                                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                                        <span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 180px;min-width:0;" title="${h(n.url)}">🌐 ${h(n.url)}</span>
                                        <button type="button" class="lv-qw-tag-chip lv-recycle-clip-group-btn" data-clip-url="${h(n.url)}" style="padding:2px 7px;font-size:10px;color:#ef4444;">清理冗余剪藏</button>
                                    </div>
                                    <div style="display:flex;flex-direction:column;gap:2px;">
                                        ${(n.docs||[]).map((D,I)=>`
                                            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;padding:2px 6px;border-radius:4px;background:rgba(15,23,42,0.02);font-size:10.5px;">
                                                <span style="opacity:.85;min-width:0;word-break:break-word;">${I===0?"[🌟 推荐保留] ":"[副本] "}《${h(D.title)}》</span>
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
                            <span style="font-weight:600;color:${(l?.candidates?.length||0)>0?"#f59e0b":"#10b981"};">${(l?.candidates?.length||0)>0?`⚠️ 预览 ${l.candidates.length} 篇空占位`:"✓ 无空占位文档"}</span>
                            ${(l?.candidates?.length||0)>0?`<button type="button" class="lv-qw-tag-chip lv-safe-empty-cleanup-btn" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.28);font-weight:700;">🧹 二次确认清理 (${l.candidates.length})</button>`:""}
                        </div>
                    </div>
                    ${!l||l.candidates.length===0?`
                        <div style="font-size:11px;color:#10b981;">✓ 全库无严格核验为空的孤立空日记或未命名空文档。</div>
                    `:`
                        <div style="display:flex;flex-direction:column;gap:4px;max-height:160px;overflow-y:auto;">
                            ${l.candidates.map(n=>`
                                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;padding:4px 8px;border-radius:5px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border);font-size:11px;gap:6px;">
                                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 180px;min-width:0;" title="${h(n.hpath)}">${n.kind==="empty_daily"?"📅 [空日记]":"📄 [未命名]"} 《${h(n.title)}》 · <small style="opacity:.75;">${h(n.boxName)}</small></span>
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
                        当前聚焦文档：<strong>《${h(T.title)}》</strong>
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
                    目标文档：<strong>《${h(T.title)}》</strong> · 发现 <strong>${p.length}</strong> 组重复块（预计可精简 <strong>${p.reduce((n,D)=>n+(D.blockIds.length-1),0)}</strong> 处冗余，约 <strong>${p.reduce((n,D)=>n+(D.blockIds.length-1)*D.content.length,0)}</strong> 字）：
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
                            ${h(n.content.slice(0,160))}${n.content.length>160?"…":""}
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
                                    <span style="color:#059669;font-weight:700;">🛡️ 《${h(D)}》</span>
                                    <span style="font-size:10px;color:var(--lv-lp-text-sub);">已设为免打扰</span>
                                </div>
                                <button type="button" class="lv-qw-tag-chip lv-whitelist-remove-item-btn" data-title="${h(D)}" style="padding:2px 7px;font-size:10px;color:#64748b;">移出白名单</button>
                            </div>
                        `).join("")}
                    </div>
                `}
            `}},et=async()=>{if(tt){tt.innerHTML='<div style="text-align:center;padding:32px;color:var(--lv-lp-accent);">🔍 正在全景分析思源全库文档与段落…</div>',t=await j.scanDuplicateDocTitles(),o=await j.scanConflictDocs();try{i=await j.deduplicateDailyLifeLogs(void 0,!0)}catch{i={removedCount:0,duplicateGroups:0,details:[]}}a=await j.findDuplicateClips();try{s=await j.scanOrphanDailyNotes()}catch{s=[]}try{l=await j.previewSafeEmptyCleanup()}catch{l=null}T?.id&&(p=await j.scanDocDuplicateBlocks(T.id,d)),pt()}},ht=n=>{if(!n)return;let D=n.getAttribute("data-group-index");if(D!==null){let U=Number(D);if(!isNaN(U)&&U>=0&&U<r.length)return r[U]}let I=n.getAttribute("data-group-title");if(I)return r.find(U=>U.title===I)||t.find(U=>U.title===I)},wt=async(n,D,I,U)=>{let W=D.docs.find(P=>P.id===D.recommendedKeepId)||D.docs[0];if(!W){n.style.display="none";return}let Z=D.docs.filter(P=>P.id!==W.id),F=(U?Z.find(P=>P.id===U):null)||Z[0]||D.docs[1]||W;n.innerHTML=`
            <div style="text-align:center;padding:16px;color:var(--lv-lp-accent,#2563eb);display:flex;align-items:center;justify-content:center;gap:6px;">
                <span>⏳</span>
                <span>正在块级拉取两篇文档正文并进行 LCS 差异对账比对…</span>
            </div>
        `;let[w,X]=await Promise.all([j.getDocContentBlocks(W.id,200),j.getDocContentBlocks(F.id,200)]),Y=se(w,X),ut=r.indexOf(D),H=Z.length>1?`
            <div style="display:flex;align-items:center;gap:4px;">
                <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">对比副本:</span>
                <select class="lv-diff-cand-select" data-group-index="${ut}" data-drawer-id="${I}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.15));padding:2px 6px;border-radius:4px;font-size:11px;color:var(--lv-lp-text,#0f172a);cursor:pointer;max-width:200px;">
                    ${Z.map(P=>`<option value="${P.id}" ${P.id===F.id?"selected":""}>${h(P.hpath||P.id)} (${P.hasBody?`${P.bodyChars}字正文`:"无正文"})</option>`).join("")}
                </select>
            </div>
        `:"";n.innerHTML=`
            <div style="display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;padding-bottom:6px;border-bottom:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-weight:700;font-size:12px;color:var(--lv-lp-text);">⚖️ 《${h(D.title)}》 差异对账 (LCS 块级比对)</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(37,99,235,0.08);color:var(--lv-lp-accent,#2563eb);font-weight:600;">相似度: ${Y.similarityPercent}%</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.1);color:#059669;font-weight:600;">🟢 真身独有 ${Y.uniqueCountA} 块 (${Y.uniqueWordsA}字)</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(245,158,11,0.1);color:#d97706;font-weight:600;">🟠 副本独有 ${Y.uniqueCountB} 块 (${Y.uniqueWordsB}字)</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(15,23,42,0.05);color:var(--lv-lp-text-sub,#64748b);">⚪ 相同 ${Y.identicalCount} 块</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;">
                        ${H}
                        <button type="button" class="lv-qw-tag-chip lv-close-diff-drawer-btn" data-drawer-id="${I}" style="padding:1px 7px;font-size:10.5px;">收起</button>
                    </div>
                </div>

                <div class="lv-diff-grid">
                    <div style="padding:6px 8px;border-radius:6px;background:rgba(16,185,129,0.04);border:1px solid rgba(16,185,129,0.25);">
                        <div style="display:flex;align-items:center;justify-content:space-between;">
                            <strong style="color:#059669;font-size:11.5px;">🌟 推荐真身 (${W.hasBody?`${W.bodyChars} 字正文`:"无正文"} · ${w.length} 块)</strong>
                            <div style="display:flex;gap:4px;">
                                <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${W.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${W.id}" data-doc-box="${W.box}" style="padding:1px 5px;font-size:10px;" title="原生菜单">⋯</button>
                            </div>
                        </div>
                        <div style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px;" title="${h(W.hpath)}">${h(W.hpath||"/"+W.id)}</div>
                    </div>
                    <div style="padding:6px 8px;border-radius:6px;background:rgba(245,158,11,0.04);border:1px solid rgba(245,158,11,0.25);">
                        <div style="display:flex;align-items:center;justify-content:space-between;">
                            <strong style="color:#d97706;font-size:11.5px;">📑 候选副本 (${F.hasBody?`${F.bodyChars} 字正文`:"无正文"} · ${X.length} 块)</strong>
                            <div style="display:flex;gap:4px;">
                                <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${F.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${F.id}" data-doc-box="${F.box}" style="padding:1px 5px;font-size:10px;" title="原生菜单">⋯</button>
                            </div>
                        </div>
                        <div style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px;" title="${h(F.hpath)}">${h(F.hpath||"/"+F.id)}</div>
                    </div>
                </div>

                <div class="lv-diff-rows-container" style="max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;padding:6px;background:rgba(15,23,42,0.02);border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11px;">
                    ${Y.rows.length===0?`
                        <div style="text-align:center;padding:16px;color:var(--lv-lp-text-sub,#64748b);">两篇文档当前均暂无正文段落（或均为 0 字空壳）</div>
                    `:Y.rows.map(P=>P.type==="identical"?`
                                <div class="lv-diff-grid" style="padding:3px 6px;border-radius:4px;background:rgba(15,23,42,0.02);opacity:0.65;font-size:10.5px;">
                                    <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${h(P.blockA.content)}"><span style="color:#64748b;">[相同]</span> ${h(P.blockA.content)}</div>
                                    <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${h(P.blockB.content)}"><span style="color:#64748b;">[相同]</span> ${h(P.blockB.content)}</div>
                                </div>
                            `:P.type==="diff"?`
                                <div class="lv-diff-grid" style="padding:4px 6px;border-radius:4px;background:rgba(15,23,42,0.03);">
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(239,68,68,0.06);border-left:2px solid #ef4444;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#ef4444;font-weight:700;margin-bottom:2px;">真身原段 (${P.blockA.type})</div>
                                        ${P.blockA.diffHtml||h(P.blockA.content)}
                                    </div>
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(16,185,129,0.06);border-left:2px solid #10b981;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#059669;font-weight:700;margin-bottom:2px;">副本修改 (${P.blockB.type})</div>
                                        ${P.blockB.diffHtml||h(P.blockB.content)}
                                    </div>
                                </div>
                            `:P.type==="unique_a"?`
                                <div class="lv-diff-grid" style="padding:4px 6px;border-radius:4px;background:rgba(15,23,42,0.03);">
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(16,185,129,0.06);border-left:2px solid #10b981;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#059669;font-weight:700;margin-bottom:2px;">+ 仅真身含有 (${P.blockA.type})</div>
                                        ${h(P.blockA.content)}
                                    </div>
                                    <div style="padding:6px;color:var(--lv-lp-text-sub,#64748b);font-style:italic;opacity:0.4;display:flex;align-items:center;">(副本缺失此段)</div>
                                </div>
                            `:`
                                <div class="lv-diff-grid" style="padding:4px 6px;border-radius:4px;background:rgba(15,23,42,0.03);">
                                    <div style="padding:6px;color:var(--lv-lp-text-sub,#64748b);font-style:italic;opacity:0.4;display:flex;align-items:center;">(真身缺失此段)</div>
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(245,158,11,0.06);border-left:2px solid #d97706;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#d97706;font-weight:700;margin-bottom:2px;">+ 仅副本含有 (${P.blockB.type})</div>
                                        ${h(P.blockB.content)}
                                    </div>
                                </div>
                            `).join("")}
                </div>

                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:4px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));flex-wrap:wrap;gap:6px;">
                    <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">💡 快捷处置建议：若副本含独有内容，推荐【增量合并】；若属于冗余分叉，可直接【移入回收站】</span>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;">
                        <button type="button" class="lv-qw-tag-chip lv-merge-pair-btn" data-keep-id="${W.id}" data-candidate-id="${F.id}" data-candidate-box="${F.box}" style="padding:3px 10px;font-size:11px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">🔄 增量合并进真身</button>
                        <button type="button" class="lv-qw-tag-chip lv-set-keep-btn" data-group-index="${ut}" data-group-title="${h(D.title)}" data-doc-id="${F.id}" style="padding:3px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);">🔄 设为真身</button>
                        <button type="button" class="lv-qw-tag-chip lv-rename-doc-btn" data-doc-id="${F.id}" data-doc-box="${F.box}" data-doc-title="${h(D.title)}" style="padding:3px 8px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">✏️ 改名</button>
                        <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${F.id}" data-doc-box="${F.box}" data-child-count="${F.childCount||0}" data-doc-title="${h(D.title)}" style="padding:3px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.2);">🧹 移入回收站</button>
                    </div>
                </div>
            </div>
        `};q?.addEventListener("click",async n=>{let D=n.target?.closest(".lv-conflict-tab");if(D){n.stopPropagation(),z(6),e=D.getAttribute("data-tab")||"doc-titles",pt();return}let I=n.target?.closest(".lv-reconcile-filter-chip");if(I){n.stopPropagation(),z(4),m=I.getAttribute("data-cat")||"all",pt();return}if(n.target?.closest(".lv-ai-health-btn")){if(n.stopPropagation(),z(6),c=!c,!c&&x){B(),vt();return}if(c&&!N){B();let f=It();E=f,x=!0,vt(),j.aiSummarizeVaultHealth({dupDocGroups:t,conflictDocs:o,orphanDailyNotes:s,dupClips:a},{signal:f.signal}).then(k=>{f.signal.aborted||E!==f||!q?.isConnected||(E=null,v?.destroy(),v=null,N=k,x=!1,vt())}).catch(()=>{f.signal.aborted||E!==f||(B(),c=!1,vt())})}else vt();return}if(n.target?.closest(".lv-close-health-btn")){n.stopPropagation(),B(),c=!1,vt();return}let Z=n.target?.closest(".lv-min-len-btn");if(Z){n.stopPropagation(),z(6),d=Number(Z.getAttribute("data-len"))||6,T?.id&&tt&&(tt.innerHTML=`<div style="text-align:center;padding:32px;color:var(--lv-lp-accent);">🔍 正在按敏感度 ≥${d}字 检索重复块…</div>`,j.scanDocDuplicateBlocks(T.id,d).then(f=>{p=f,pt()}));return}let F=n.target?.closest(".lv-doc-jump-btn");if(F){n.stopPropagation();let f=F.getAttribute("data-doc-id");f&&ve(f);return}let w=n.target?.closest(".lv-doc-recycle-btn");if(w){n.stopPropagation();let f=w.getAttribute("data-doc-id"),k=w.getAttribute("data-doc-box"),C=Number(w.getAttribute("data-child-count")||0);if(C>0&&typeof A<"u"){let M=w.getAttribute("data-doc-title")||"该文档";if(!await Et("⚠️ 安全拦截告警",`文档《${M}》下含有 ${C} 篇子文档！
移入废纸篓将同时级联移动这 ${C} 篇子文档。

请确认是否仍要移入回收站？`))return}f&&(z(8),j.safeRemoveDocToRecycle(f,k||void 0).then(M=>{M&&(_.capsule({source:"查重对账",message:"✓ 冗余副本已移入废纸篓（可随时撤销还原）",duration:2500,level:"info",archive:!1}),et())}));return}let X=n.target?.closest(".lv-set-keep-btn");if(X){n.stopPropagation(),z(4);let f=ht(X),k=X.getAttribute("data-doc-id");f&&k&&(f.recommendedKeepId=k,pt());return}let Y=n.target?.closest(".lv-rename-doc-btn");if(Y){n.stopPropagation(),z(4);let f=Y.getAttribute("data-doc-id"),k=Y.getAttribute("data-doc-box"),C=Y.getAttribute("data-doc-title")||"";if(f&&typeof A<"u"){let M=await me("✏️ 文档区分改名",`请输入《${C}》的新标题（消除同名混淆）：`,`${C} (区分)`);if(M&&M.trim()&&M.trim()!==C){Y.disabled=!0,Y.textContent="改名中…";let V=await j.renameDoc(f,M.trim(),k||void 0);V.ok?(_.capsule({source:"对账改名",message:`✓ 已成功改名为《${M.trim()}》`,duration:2500,level:"success",archive:!1}),et()):(Y.disabled=!1,Y.textContent="✏️ 改名",_.capsule({source:"对账改名",message:`改名失败: ${ot(V.error,"未知错误")}`,duration:2500,level:"error",archive:!1}))}}return}let ut=n.target?.closest(".lv-toggle-whitelist-group-btn");if(ut){n.stopPropagation(),z(6);let f=ht(ut),k=f?.title||ut.getAttribute("data-group-title"),C=ut.getAttribute("data-action");k&&(C==="add"?(Wt(k),_.capsule({source:"对账白名单",message:`✓ 已将《${k}》加入白名单`,duration:2200,level:"info",archive:!1})):(Ft(k),_.capsule({source:"对账白名单",message:`✓ 已将《${k}》移出白名单`,duration:2200,level:"info",archive:!1})),f&&(f.isIgnored=C==="add"),pt());return}let H=n.target?.closest(".lv-clean-group-empty-btn");if(H){n.stopPropagation(),z(8);let f=ht(H);if(f){let k=f.docs.filter(C=>C.id!==f.recommendedKeepId&&Dt(C));if(k.length>0){H.disabled=!0,H.textContent="清理中…";let C=0,M=0;for(let Q of k){let O;try{O=await j.verifyDocStrictlyEmpty(Q.id)}catch{M++;continue}if(!O||O.ok!==!0||O.verifiedEmpty!==!0){M++;continue}await j.safeRemoveDocToRecycle(Q.id,O.box||Q.box)?C++:M++}let V=M>0?`（${M} 篇已失效跳过）`:"";_.capsule({source:"查重对账",message:C>0?`✓ 已清理 ${C} 篇空文档副本${V}`:"本组空文档已不存在或已清理",duration:2500,level:C>0?"success":"info",archive:!1}),et()}}return}let P=n.target?.closest(".lv-group-diff-btn");if(P){n.stopPropagation(),z(6);let f=ht(P);if(f){let C=P.getAttribute("data-drawer-id")||h(f.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_"),M=q?.querySelector(`.lv-diff-drawer-${C}`);if(M){if(M.style.display!=="none"){M.style.display="none";return}M.style.display="block",wt(M,f,C)}}return}let bt=n.target?.closest(".lv-merge-pair-btn");if(bt){n.stopPropagation(),z(8);let f=bt.getAttribute("data-keep-id"),k=bt.getAttribute("data-candidate-id"),C=bt.getAttribute("data-candidate-box");if(f&&k){bt.disabled=!0,bt.textContent="合并中…";let M=await j.mergeDocBlocks(f,k,{recycleSource:!0,sourceBox:C||void 0});_.capsule({source:"对账合并",message:M.msg,duration:3500,level:M.ok?M.recycled===!1?"warn":"success":"error",archive:!1}),et()}return}let _t=n.target?.closest(".lv-group-ai-judge-btn");if(_t){n.stopPropagation(),z(6);let f=ht(_t);if(f){let C=_t.getAttribute("data-drawer-id")||h(f.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_"),M=q?.querySelector(`.lv-ai-drawer-${C}`);if(M)if(M.style.display==="none"){let V=b.get(C);if(V){try{V.ctrl?.abort()}catch{}try{V.handle?.destroy()}catch{}b.delete(C)}let Q=f.docs[0],O=f.docs[1]||Q;if(!Q||!O){M.style.display="none";return}let lt=It();M.style.display="block";let Ct=rt(M,{scenario:"doc-judge",compact:!0,title:`🤖 AI 双文档语义研判 · 《${f.title}》`,cancelLabel:"⏹ 取消研判",signal:lt.signal,onCancel:()=>{try{lt.abort(new DOMException("User cancelled","AbortError"))}catch{lt.abort()}b.delete(C),Ct.destroy(),M.style.display="none"}});b.set(C,{ctrl:lt,handle:Ct}),Promise.all([j.getDocPreviewSnippet(Q.id,500),j.getDocPreviewSnippet(O.id,500)]).then(async([Ut,Te])=>{if(lt.signal.aborted||b.get(C)?.ctrl!==lt||!M.isConnected)return;let We={id:Q.id,title:f.title,box:Q.box,hpath:Q.hpath,updated:Q.updated,length:Q.length,snippet:Ut},Fe={id:O.id,title:f.title,box:O.box,hpath:O.hpath,updated:O.updated,length:O.length,snippet:Te},ct=await zt.judgeDocPair(We,Fe,{signal:lt.signal});lt.signal.aborted||b.get(C)?.ctrl!==lt||!M.isConnected||(Ct.destroy(),b.delete(C),M.innerHTML=`
                                <div style="display:flex;flex-direction:column;gap:8px;">
                                    <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(124,58,237,0.15);padding-bottom:6px;">
                                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                            <span style="font-weight:700;color:#7c3aed;">🤖 AI 对账智能参谋研判</span>
                                            <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(124,58,237,0.1);color:#7c3aed;font-weight:600;">${ct.channel==="siyuan"||ct.channel==="siyuan-ai"?"🟢 思源内核智能体":ct.channel==="user_custom"?"🔵 自定义 Key":ct.channel==="ollama"?"🟣 本地 Ollama":ct.channel==="public_free"?"🌐 免费公用通道 (已脱敏)":"⚡ 启发式离线引擎"}${ct.latencyMs?` · ${ct.latencyMs}ms`:""}</span>
                                            ${ct.fallbackTrace?`<span style="font-size:9.5px;padding:1px 5px;border-radius:3px;background:rgba(245,158,11,0.15);color:#d97706;" title="降级链路: ${h(ct.fallbackTrace)}">⚠️ 自动降级</span>`:""}
                                            <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(15,23,42,0.06);color:var(--lv-lp-text-sub);">相似度: 约 ${ct.similarityPercent}%</span>
                                        </div>
                                        <button type="button" class="lv-qw-tag-chip lv-close-ai-drawer-btn" data-drawer-id="${C}" style="padding:1px 6px;font-size:10px;">收起</button>
                                    </div>
                                    <div class="lv-diff-grid">
                                        <div style="padding:6px 8px;border-radius:6px;background:rgba(15,23,42,0.02);border:1px solid var(--lv-lp-border);font-size:10.5px;">
                                            <strong style="color:var(--lv-lp-text);">📄 文档 A (${Q.length}字)</strong>
                                            <div style="color:var(--lv-lp-text-sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${h(Q.hpath)}">${h(Q.hpath||"/"+Q.id)}</div>
                                            <div style="margin-top:4px;color:var(--lv-lp-text);font-family:monospace;background:var(--lv-lp-card-bg);padding:4px 6px;border-radius:4px;border:1px solid var(--lv-lp-border);max-height:60px;overflow-y:auto;">${h(Ut||"(无正文)")}</div>
                                        </div>
                                        <div style="padding:6px 8px;border-radius:6px;background:rgba(15,23,42,0.02);border:1px solid var(--lv-lp-border);font-size:10.5px;">
                                            <strong style="color:var(--lv-lp-text);">📄 文档 B (${O.length}字)</strong>
                                            <div style="color:var(--lv-lp-text-sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${h(O.hpath)}">${h(O.hpath||"/"+O.id)}</div>
                                            <div style="margin-top:4px;color:var(--lv-lp-text);font-family:monospace;background:var(--lv-lp-card-bg);padding:4px 6px;border-radius:4px;border:1px solid var(--lv-lp-border);max-height:60px;overflow-y:auto;">${h(Te||"(无正文)")}</div>
                                        </div>
                                    </div>
                                    <div style="padding:8px 10px;border-radius:6px;background:rgba(124,58,237,0.04);border-left:3px solid #7c3aed;font-size:11px;line-height:1.55;color:var(--lv-lp-text);white-space:pre-wrap;">${h(ct.rawMarkdown)}</div>
                                    <div style="display:flex;align-items:center;justify-content:space-between;padding-top:4px;border-top:1px dashed var(--lv-lp-border);flex-wrap:wrap;gap:6px;">
                                        <span style="font-size:10px;color:var(--lv-lp-text-sub);">🔒 决策权 100% 由您掌控：支持一键采纳 AI 方案或手动处置：</span>
                                        <div style="display:flex;gap:4px;flex-wrap:wrap;">
                                            ${ct.suggestedAction==="merge-incremental"?`
                                                <button type="button" class="lv-qw-tag-chip lv-merge-pair-btn" data-keep-id="${Q.id}" data-candidate-id="${O.id}" data-candidate-box="${O.box}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">⚡ 采纳 AI：智能合并增量</button>
                                            `:ct.suggestedAction==="keep-second"?`
                                                <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${Q.id}" data-doc-box="${Q.box}" data-child-count="${Q.childCount||0}" data-doc-title="${h(f.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);font-weight:700;">⚡ 采纳 AI：清理空壳 A</button>
                                            `:ct.suggestedAction==="keep-first"?`
                                                <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${O.id}" data-doc-box="${O.box}" data-child-count="${O.childCount||0}" data-doc-title="${h(f.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);font-weight:700;">⚡ 采纳 AI：清理空壳 B</button>
                                            `:ct.suggestedRenameTitle?`
                                                <button type="button" class="lv-qw-tag-chip lv-adopt-rename-btn" data-doc-id="${O.id}" data-doc-box="${O.box}" data-new-title="${h(ct.suggestedRenameTitle)}" style="padding:2px 8px;font-size:10.5px;color:#059669;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);font-weight:700;">⚡ 采纳 AI：改名《${h(ct.suggestedRenameTitle)}》</button>
                                            `:""}
                                            <button type="button" class="lv-qw-tag-chip lv-toggle-whitelist-group-btn" data-group-title="${h(f.title)}" data-action="add" style="padding:2px 8px;font-size:10.5px;color:#059669;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);font-weight:700;">🟢 保留两者(加白名单)</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${O.id}" data-doc-box="${O.box}" data-child-count="${O.childCount||0}" data-doc-title="${h(f.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.2);">仅保留 A (回收 B)</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${Q.id}" data-doc-box="${Q.box}" data-child-count="${Q.childCount||0}" data-doc-title="${h(f.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.2);">仅保留 B (回收 A)</button>
                                        </div>
                                    </div>
                                </div>
                            `)}).catch(()=>{lt.signal.aborted||b.get(C)?.ctrl!==lt||(Ct.destroy(),b.delete(C),M.style.display="none")})}else{let V=b.get(C);if(V){try{V.ctrl?.abort()}catch{}try{V.handle?.destroy()}catch{}b.delete(C)}M.style.display="none"}}return}let kt=n.target?.closest(".lv-adopt-rename-btn");if(kt){n.stopPropagation(),z(6);let f=kt.getAttribute("data-doc-id"),k=kt.getAttribute("data-doc-box"),C=kt.getAttribute("data-new-title");if(f&&C){kt.disabled=!0,kt.textContent="改名中…";let M=await j.renameDoc(f,C,k||void 0);M.ok?(_.capsule({source:"对账改名",message:`✓ 已成功改名为《${C}》`,duration:2500,level:"success",archive:!1}),et()):(kt.disabled=!1,_.capsule({source:"对账改名",message:`改名失败: ${ot(M.error,"未知错误")}`,duration:2500,level:"error",archive:!1}))}return}let De=n.target?.closest(".lv-close-ai-drawer-btn");if(De){n.stopPropagation();let f=De.getAttribute("data-drawer-id");if(f){let k=b.get(f);if(k){try{k.ctrl?.abort()}catch{}try{k.handle?.destroy()}catch{}b.delete(f)}let C=q?.querySelector(`.lv-ai-drawer-${f}`);C&&(C.style.display="none")}return}let Le=n.target?.closest(".lv-close-diff-drawer-btn");if(Le){n.stopPropagation();let f=Le.getAttribute("data-drawer-id");if(f){let k=q?.querySelector(`.lv-diff-drawer-${f}`);k&&(k.style.display="none")}return}let Tt=n.target?.closest(".lv-group-recycle-btn");if(Tt){n.stopPropagation();let f=ht(Tt);if(!f){_.capsule({source:"查重对账",message:"未定位到目标文档组，请刷新后重试",duration:2500,level:"warn",archive:!1});return}let k=f.docs.filter(V=>V.id!==f.recommendedKeepId);if(k.length===0){_.capsule({source:"查重对账",message:"本组仅保留推荐真身，暂无可清理副本",duration:2500,level:"info",archive:!1});return}let C=k.reduce((V,Q)=>V+(Q.childCount||0),0);if(C>0&&typeof A<"u"){let V=[];for(let O of k){if((O.childCount||0)<=0)continue;let lt=await j.listChildDocs(O);V.push(`📄 ${O.hpath||O.id}（含 ${O.childCount} 篇子文档）`);for(let Ct of lt.slice(0,8))V.push(`  • ${Ct.title||Ct.id}`);lt.length>8&&V.push(`  …另 ${lt.length-8} 篇`)}if(!await Et("⚠️ 安全拦截告警",`待清理的副本中含有子文档（共 ${C} 篇），继续清理将一并级联移入废纸篓：

${V.join(`
`)}

请确认是否继续清理？`))return}z(8),Tt.disabled=!0;let M=Tt.textContent;Tt.textContent="清理中…";try{let V=0,Q=0;for(let O of k)await j.safeRemoveDocToRecycle(O.id,O.box)?V++:Q++;if(V>0){let O=Q>0?`（${Q} 篇已失效跳过）`:"";_.capsule({source:"查重对账",message:`✓ 已将《${f.title}》的 ${V} 篇副本移入废纸篓${O}`,duration:3e3,level:"success",archive:!1})}else _.capsule({source:"查重对账",message:`本组 ${k.length} 篇副本已不存在或已被其他端清理，无需重复操作`,duration:3e3,level:"info",archive:!1});et()}catch{Tt.disabled=!1,Tt.textContent=M,_.capsule({source:"查重对账",message:"清理副本过程中发生异常，请重试",duration:3e3,level:"error",archive:!1})}return}let Ae=n.target?.closest(".lv-doc-snippet-btn");if(Ae){n.stopPropagation();let f=Ae.getAttribute("data-doc-id");if(f){let k=q?.querySelector(`.lv-snippet-drawer-${f}`);k&&(k.style.display==="none"?(k.style.display="block",k.textContent="摘要检索中…",j.getDocPreviewSnippet(f).then(C=>{k.textContent=C?`📄 正文速览：${C}`:"（此文档暂无段落正文或为空文档）"})):k.style.display="none")}return}let xt=n.target?.closest(".lv-block-single-dedup-btn");if(xt){if(n.stopPropagation(),xt.disabled)return;let f=(xt.getAttribute("data-block-ids")||"").split(",").filter(Boolean);if(T?.id&&f.length>1){z(8);let k=xt.textContent||"单文档排重";xt.disabled=!0,xt.setAttribute("aria-busy","true"),xt.textContent="排重中…",j.deduplicateDocBlocks(T.id,d,f).then(C=>{_.capsule({source:"段落排重",message:`✓ 已从当前文档剔除 ${C.removedCount} 处冗余块（保留首块）`,duration:2500,level:"success",archive:!1}),et()}).catch(C=>{_.capsule({source:"段落排重",message:`排重失败：${ot(C,"未知原因")}`,duration:2600,level:"error",archive:!1})}).finally(()=>{xt.isConnected&&(xt.disabled=!1,xt.removeAttribute("aria-busy"),xt.textContent=k)})}return}let Ot=n.target?.closest(".lv-conflict-merge-btn");if(Ot){n.stopPropagation(),z(8);let f=Ot.getAttribute("data-conflict-id"),k=Ot.getAttribute("data-base-id");if(f&&k){Ot.disabled=!0,Ot.textContent="合并中…";let C=await j.mergeDocBlocks(k,f,{recycleSource:!0});_.capsule({source:"冲突合并",message:C.msg,duration:3500,level:C.ok?C.recycled===!1?"warn":"success":"error",archive:!1}),et()}return}let Mt=n.target?.closest(".lv-conflict-rename-btn");if(Mt){n.stopPropagation(),z(4);let f=Mt.getAttribute("data-doc-id"),k=Mt.getAttribute("data-doc-box"),C=Mt.getAttribute("data-suggested-title")||"分叉文档";if(f&&typeof A<"u"){let M=await me("✏️ 冲突文档规范改名","请为该冲突文档输入规范名称：",C);if(M&&M.trim()){Mt.disabled=!0,Mt.textContent="改名中…";let V=await j.renameDoc(f,M.trim(),k||void 0);V.ok?(_.capsule({source:"冲突改名",message:`✓ 已规范改名为《${M.trim()}》`,duration:2500,level:"success",archive:!1}),et()):(Mt.disabled=!1,_.capsule({source:"冲突改名",message:`改名失败: ${ot(V.error,"未知错误")}`,duration:2500,level:"error",archive:!1}))}}return}let At=n.target?.closest(".lv-recycle-all-conflicts-btn");if(At){if(n.stopPropagation(),At.disabled||o.length===0||(z(8),!await Et("🧹 一键清理同步冲突副本",`确认将全部 ${o.length} 篇同步冲突分叉文档移入废纸篓？（可随时从废纸篓还原）`)))return;let k=At.textContent||"🧹 一键清理全部冲突";At.disabled=!0,At.textContent="清理中…";try{let M=(await Promise.all(o.map(V=>j.safeRemoveDocToRecycle(V.id,V.box)))).filter(Boolean).length;_.capsule({source:"冲突治理",message:`✓ 已将 ${M} 篇同步分叉文档移入废纸篓`,duration:2500,level:"success",archive:!1}),et()}catch(C){_.capsule({source:"冲突治理",message:`清理失败：${ot(C,"请稍后重试")}`,duration:2800,level:"error",archive:!1})}finally{At.isConnected&&(At.disabled=!1,At.textContent=k)}return}let ce=n.target?.closest(".lv-clean-lifelog-btn");if(ce){n.stopPropagation(),z(8),ce.textContent="清洗中…",j.deduplicateDailyLifeLogs(void 0,!1).then(f=>{_.capsule({source:"日记对账",message:`✓ 已剔除 ${f.removedCount} 条多端重复追加的流水`,duration:2500,level:"success",archive:!1}),et()}).catch(f=>{ce.textContent="🧹 一键清洗重复流水",_.capsule({source:"日记对账",message:`清洗失败（已中止）：${ot(f,"查询失败")}`,duration:3e3,level:"error",archive:!1})});return}if(n.target?.closest(".lv-toggle-ignored-filter-btn")){n.stopPropagation(),z(4),R=!R,pt();return}let de=n.target?.closest(".lv-export-audit-btn");if(de){n.stopPropagation(),z(8),de.textContent="生成中…";let f=j.generateAuditReportMarkdown({dupDocGroups:t,conflictDocs:o,dupLifeLogState:i,dupClips:a,currentDoc:T?{id:T.id,title:T.title}:void 0,docDupBlocks:p});try{typeof Rt<"u"&&Rt.clipboard&&Rt.clipboard.writeText(f)}catch{}j.saveAuditReportToHub(f).then(k=>{de.textContent="📄 导出对账单",k.ok?_.card({title:"📄 对账审计单已生成并安全归档",message:`全库对账报告已复制至剪贴板，并安全归档至「🐴 小驴生态${k.path}」！`,actions:[{label:"打开对账文档",primary:!0,onClick:()=>{k.docId&&ve(k.docId)}}],level:"success",duration:6500}):_.capsule({source:"对账审计",message:"✓ 全库对账报告已复制至剪贴板（Markdown）",duration:3200,level:"success"})});return}let pe=n.target?.closest(".lv-block-locate-btn");if(pe){n.stopPropagation(),z(6);let f=pe.getAttribute("data-block-id"),k=pe.getAttribute("data-root-id");f&&(Ie(f,k||void 0),_.capsule({source:"定位高亮",message:"已在编辑器高亮聚焦首块位置",duration:2e3,level:"info",archive:!1}));return}if(n.target?.closest(".lv-toggle-benign-filter-btn")){n.stopPropagation(),z(6),u=!u,pt();return}let Yt=n.target?.closest(".lv-merge-orphan-daily-btn");if(Yt){n.stopPropagation();let f=Yt.getAttribute("data-orphan-id");f&&(z(8),Yt.disabled=!0,Yt.textContent="处理中…",j.mergeOrphanDailyNote(f).then(k=>{_.capsule({source:"日记对账",message:k.msg,duration:3500,level:k.ok?"success":"error",archive:!1}),et()}));return}let ue=n.target?.closest(".lv-batch-merge-orphans-btn");if(ue){n.stopPropagation(),z(8),ue.disabled=!0,ue.textContent="批量归并中…";let f=await j.batchMergeOrphanDailyNotes();_.capsule({source:"日记对账",message:`✓ 批量治理完成：已归并 ${f.mergedTotal} 条流水，清理 ${f.cleanedTotal} 篇孤立文档`,duration:3800,level:"success",archive:!1}),et();return}let Re=n.target?.closest(".lv-whitelist-remove-item-btn");if(Re){n.stopPropagation(),z(6);let f=Re.getAttribute("data-title");f&&(Ft(f),_.capsule({source:"白名单",message:`✓ 已将《${f}》移出白名单`,duration:2e3,level:"info",archive:!1}),pt());return}if(n.target?.closest(".lv-clear-whitelist-btn")){n.stopPropagation(),z(8),typeof A<"u"&&await Et("🛡️ 清空白名单确认",`确认清空所有已忽略的白名单标题吗？

清空后全库同名检测将重新提示这些文档。`)&&(te(new Set),_.capsule({source:"白名单",message:"✓ 白名单已清空",duration:2e3,level:"info",archive:!1}),pt());return}let Jt=n.target?.closest(".lv-doc-more-btn");if(Jt){n.stopPropagation(),z(4);let f=Jt.getAttribute("data-doc-id"),k=Jt.getAttribute("data-doc-box");if(f&&k){let C=Jt.getBoundingClientRect();ye({notebookId:k,docId:f,position:{x:C.left,y:C.bottom+4}})}return}let $t=n.target?.closest(".lv-recycle-clip-group-btn");if($t){if(n.stopPropagation(),$t.disabled)return;let f=$t.getAttribute("data-clip-url"),k=a.find(C=>C.url===f);if(k&&k.docIds.length>1){z(8);let C=k.docIds.slice(1);if(!await Et("🧹 清理重复网页剪藏",`确认将「${k.title||k.url}」的 ${C.length} 篇冗余剪藏移入废纸篓？（保留最早主文档，可随时还原）`))return;let V=$t.textContent||"🧹 清理冗余";$t.disabled=!0,$t.textContent="清理中…";try{let O=(await Promise.all(C.map(lt=>{let Ct=k.docs?.find(Ut=>Ut.id===lt);return j.safeRemoveDocToRecycle(lt,Ct?.box)}))).filter(Boolean).length;_.capsule({source:"剪藏去重",message:`✓ 已清理 ${O} 篇重复网页剪藏`,duration:2500,level:"success",archive:!1}),et()}catch(Q){_.capsule({source:"剪藏去重",message:`清理失败：${ot(Q,"请稍后重试")}`,duration:2800,level:"error",archive:!1})}finally{$t.isConnected&&($t.disabled=!1,$t.textContent=V)}}return}let ge=n.target?.closest(".lv-safe-empty-cleanup-btn");if(ge&&l&&l.candidates.length>0){n.stopPropagation(),z(8);let f=l.candidates,k=f.slice(0,8).map(M=>`• ${M.kind==="empty_daily"?"空日记":"未命名"}《${M.title}》(${M.boxName})`).join(`
`);if(await Et("🧹 12-01 空日记 / 未命名安全清理二次确认",`Dry-Run 已严格核验以下 ${f.length} 篇文档均为 0 字、0 子块、0 子文档：

${k}${f.length>8?`
…等共 ${f.length} 篇`:""}

清理时将再次实时复验并移入废纸篓（可随时撤销恢复），绝不误删非空文档。确认清理？`)){ge.disabled=!0,ge.textContent="安全清理中…";let M=await j.executeSafeEmptyCleanup(f.map(V=>V.id),{confirmed:!0});_.capsule({source:"安全清理向导",message:M.msg,duration:3500,level:M.recycledCount>0?"success":"info",archive:!1}),et()}return}}),q?.addEventListener("contextmenu",n=>{let D=n.target?.closest(".lv-doc-entry-row");if(D){let I=D.getAttribute("data-doc-id"),U=D.getAttribute("data-doc-box");I&&U&&(n.preventDefault(),n.stopPropagation(),ye({notebookId:U,docId:I,position:{x:n.clientX,y:n.clientY}}))}}),q?.addEventListener("change",async n=>{let D=n.target?.closest(".lv-diff-cand-select");if(D){n.stopPropagation();let I=ht(D),W=D.getAttribute("data-drawer-id")||(I?h(I.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_"):""),Z=q?.querySelector(`.lv-diff-drawer-${W}`);I&&Z&&wt(Z,I,W,D.value);return}}),et()}function Ge(){let e=y.getCompassChunkSync?.();if(e&&typeof e.mountQuickModal=="function"){Ee();return}typeof y.loadCompassChunk=="function"&&y.loadCompassChunk().then(()=>{Ee()}).catch(()=>{})}return{version:Ht,computeStringSimilarity:le,computeInlineTokenDiff:Se,computeBlockLevelLcsDiff:se,lvDeduplicator:j,openConflictResolverDialog:Ge,RECONCILE_REPORT_CARD_CSS:jt,createReconcileReportModel:Qt,summarizeReconcileReport:Zt,ensureReconcileReportStyles:e=>Xt(e||L),renderReconcileReportCard:(e,t)=>be(e,{...t,doc:t?.doc||L})}}var Be={protocol:210,init:Me};try{if(typeof window<"u"){let y=window;y.__LV_KIT_CHUNKS__||(y.__LV_KIT_CHUNKS__={}),y.__LV_KIT_CHUNKS__["lv-kit-reconcile"]=Be}}catch{}var Xe=Be;return Qe(tn);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-reconcile"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
