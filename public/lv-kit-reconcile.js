/* lv-kit-reconcile v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var ce=Object.defineProperty;var _e=Object.getOwnPropertyDescriptor;var Oe=Object.getOwnPropertyNames;var je=Object.prototype.hasOwnProperty;var Ge=(b,A)=>{for(var L in A)ce(b,L,{get:A[L],enumerable:!0})},We=(b,A,L,x)=>{if(A&&typeof A=="object"||typeof A=="function")for(let rt of Oe(A))!je.call(b,rt)&&rt!==L&&ce(b,rt,{get:()=>A[rt],enumerable:!(x=_e(A,rt))||x.enumerable});return b};var Fe=b=>We(ce({},"__esModule",{value:!0}),b);var Ue={};Ge(Ue,{RECONCILE_REPORT_CARD_CSS:()=>qt,RECONCILE_REPORT_STYLE_ID:()=>Ft,createReconcileChunk:()=>De,createReconcileReportModel:()=>Kt,default:()=>Ye,ensureReconcileReportStyles:()=>Ut,renderReconcileReportCard:()=>de,summarizeReconcileReport:()=>Yt});var Ft="lv-reconcile-report-styles",qt=`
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
`;function Kt(b){let A=Array.isArray(b.conflicts)?b.conflicts.filter(x=>!!(x&&typeof x=="object")).map(x=>({id:String(x.id??""),title:String(x.title??""),reason:String(x.reason??""),...x.detail!==void 0?{detail:String(x.detail)}:{}})):[],L=Array.isArray(b.diffs)?b.diffs.filter(x=>!!(x&&typeof x=="object")).map(x=>({id:String(x.id??""),title:String(x.title??""),action:x.action||"update",...x.beforeSummary!==void 0?{beforeSummary:String(x.beforeSummary)}:{},...x.afterSummary!==void 0?{afterSummary:String(x.afterSummary)}:{},...x.reason!==void 0?{reason:String(x.reason)}:{}})):void 0;return{scope:String(b.scope||"default"),mode:b.mode||"dry-run",title:b.title?String(b.title):void 0,beforeCount:Math.max(0,Number(b.beforeCount)||0),afterCount:Math.max(0,Number(b.afterCount)||0),migratedCount:Math.max(0,Number(b.migratedCount)||0),skippedCount:Math.max(0,Number(b.skippedCount)||0),conflicts:A,backupPath:String(b.backupPath||""),backupSha256:String(b.backupSha256||""),rollbackReady:!!b.rollbackReady,generatedAt:b.generatedAt?String(b.generatedAt):void 0,...L?{diffs:L}:{}}}function Yt(b){let A=String(b.backupSha256||"").trim(),L=Array.isArray(b.conflicts)?b.conflicts.length:0;return{delta:(Number(b.afterCount)||0)-(Number(b.beforeCount)||0),conflictCount:L,hasConflicts:L>0,integrityVerified:!!(A&&/^[a-f0-9]{16,}$/i.test(A)),shortSha256:A?A.length>16?`${A.slice(0,12)}…${A.slice(-4)}`:A:"无校验码"}}function Ut(b){let A=b||(typeof document<"u"?document:null);if(!(!A||typeof A.getElementById!="function"||typeof A.createElement!="function"))try{if(A.getElementById(Ft))return;let L=A.createElement("style");L.id=Ft,L.textContent=qt,(A.head||A.documentElement||A.body)?.appendChild?.(L)}catch{}}function W(b,A,L,x){let rt=b.createElement(A);return L&&(rt.className=L),x!==void 0&&(rt.textContent=x),rt}function de(b,A){let L=A?.doc||(typeof document<"u"?document:null);if(!L||typeof L.createElement!="function")throw new Error("[renderReconcileReportCard] Document is unavailable");Ut(L);let x=Kt(b),rt=Yt(x),st=L.createElement("section");st.className="lv-reconcile-report-card",st.setAttribute("data-lv-ui","1"),st.setAttribute("data-lv-reconcile-scope",x.scope),st.setAttribute("data-lv-reconcile-mode",x.mode||"dry-run"),A?.theme&&A.theme!=="auto"&&st.setAttribute("data-lv-theme",A.theme);let $t=W(L,"div","lv-rr-header"),Rt=W(L,"div","lv-rr-title-wrap"),v=W(L,"h3","lv-rr-title",x.title||`对账单摘要 · ${x.scope}`),Dt=W(L,"div","lv-rr-meta");Dt.appendChild(W(L,"span","lv-rr-pill",`作用域: ${x.scope}`)),x.generatedAt&&Dt.appendChild(W(L,"span","",`时间: ${x.generatedAt}`)),Rt.appendChild(v),Rt.appendChild(Dt);let j=x.mode==="commit"?"✅ 已提交落盘":x.mode==="rollback"?"↩️ 已回滚恢复":"🔍 Dry-Run 差异预演",zt=x.mode==="commit"?"lv-rr-pill lv-rr-pill--ok":x.mode==="rollback"?"lv-rr-pill lv-rr-pill--warn":"lv-rr-pill",Jt=W(L,"span",zt,j);$t.appendChild(Rt),$t.appendChild(Jt),st.appendChild($t);let Pt=W(L,"div","lv-rr-metrics"),_t=rt.delta>0?`+${rt.delta}`:String(rt.delta),Vt=[{label:"迁移前数量",value:String(x.beforeCount)},{label:`迁移后数量 (${_t})`,value:String(x.afterCount)},{label:"已迁移",value:String(x.migratedCount)},{label:"已跳过",value:String(x.skippedCount)}];for(let q of Vt){let $=W(L,"div","lv-rr-metric");$.appendChild(W(L,"span","lv-rr-metric-label",q.label)),$.appendChild(W(L,"span","lv-rr-metric-value",q.value)),Pt.appendChild($)}st.appendChild(Pt);let kt=W(L,"div","lv-rr-backup"),At=W(L,"div","lv-rr-backup-row");At.appendChild(W(L,"strong","","备份与可回滚校验")),At.appendChild(W(L,"span",x.rollbackReady?"lv-rr-pill lv-rr-pill--ok":"lv-rr-pill lv-rr-pill--warn",x.rollbackReady?"🛡️ 回滚就绪 (30天保留)":"⚠️ 未就绪")),kt.appendChild(At),kt.appendChild(W(L,"div","lv-rr-code",`路径: ${x.backupPath||"(未生成备份文件)"}`));let Ot=W(L,"div","lv-rr-code",`SHA-256: ${x.backupSha256?rt.shortSha256:"(无)"}`);x.backupSha256&&Ot.setAttribute("title",x.backupSha256),kt.appendChild(Ot),st.appendChild(kt);let Tt=W(L,"div","lv-rr-section"),Mt=W(L,"div","lv-rr-section-title",rt.hasConflicts?`⚠️ 待确认冲突 (${rt.conflictCount} 项)`:"✓ 冲突检查：零冲突");if(Tt.appendChild(Mt),rt.hasConflicts){let q=W(L,"div","lv-rr-list"),$=Math.max(1,Number(A?.maxConflictsPreview??20)),Lt=x.conflicts.slice(0,$);for(let at of Lt){let pt=W(L,"div",A?.onConflictClick?"lv-rr-item lv-rr-item--clickable":"lv-rr-item");pt.setAttribute("data-conflict-id",at.id);let gt=W(L,"div","lv-rr-item-head");gt.appendChild(W(L,"span","lv-rr-item-title",at.title||at.id)),gt.appendChild(W(L,"span","lv-rr-pill lv-rr-pill--danger",at.id)),pt.appendChild(gt),pt.appendChild(W(L,"div","lv-rr-item-reason",`原因: ${at.reason}`)),at.detail&&pt.appendChild(W(L,"div","lv-rr-item-reason",at.detail)),A?.onConflictClick&&pt.addEventListener("click",()=>A.onConflictClick?.(at)),q.appendChild(pt)}x.conflicts.length>$&&q.appendChild(W(L,"div","lv-rr-item-reason",`…另有 ${x.conflicts.length-$} 项冲突未展开`)),Tt.appendChild(q)}if(st.appendChild(Tt),x.diffs&&x.diffs.length>0){let q=W(L,"div","lv-rr-section");q.appendChild(W(L,"div","lv-rr-section-title",`差异明细预览 (${x.diffs.length} 项)`));let $=W(L,"div","lv-rr-list"),Lt=Math.max(1,Number(A?.maxDiffsPreview??20));for(let at of x.diffs.slice(0,Lt)){let pt=W(L,"div","lv-rr-item"),gt=W(L,"div","lv-rr-item-head");gt.appendChild(W(L,"span","lv-rr-item-title",at.title||at.id)),gt.appendChild(W(L,"span","lv-rr-pill",at.action)),pt.appendChild(gt),(at.beforeSummary||at.afterSummary)&&pt.appendChild(W(L,"div","lv-rr-item-reason",`${at.beforeSummary||"—"} → ${at.afterSummary||"—"}`)),at.reason&&pt.appendChild(W(L,"div","lv-rr-item-reason",at.reason)),$.appendChild(pt)}q.appendChild($),st.appendChild(q)}if(A?.onCommit||A?.onRollback){let q=W(L,"div","lv-rr-actions");if(A.onRollback){let $=W(L,"button","lv-rr-btn lv-rr-btn--rollback",A.rollbackLabel||"一键回滚");$.type="button",$.disabled=!x.rollbackReady,$.addEventListener("click",()=>A.onRollback?.(x)),q.appendChild($)}if(A.onCommit){let $=W(L,"button","lv-rr-btn lv-rr-btn--primary lv-rr-btn--commit",A.commitLabel||"确认执行");$.type="button",$.addEventListener("click",()=>A.onCommit?.(x)),q.appendChild($)}st.appendChild(q)}return st}var Ke=`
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
`;function De(b){let A=b.window,L=b.document,x=b.Date||globalThis.Date,rt=b.fetch,st=b.CustomEvent,$t=b.navigator,Rt=b.PROTOCOL_VERSION??210,v=b.escapeHtml,Dt=b.withDocLock,j=b.lvNotify,zt=b.getReconciliationWhitelist,Jt=b.saveReconciliationWhitelist,Pt=b.addReconciliationWhitelist,_t=b.removeReconciliationWhitelist,Vt=b.isReconciliationWhitelisted,kt=b.formatSyTimestamp,At=b.formatBlockType,Ot=b.isBenignHomonymTitle,Tt=()=>b.getLvAiJudge(),Mt=new Proxy({},{get(n,e){let a=Tt(),o=a?.[e];return typeof o=="function"?o.bind(a):o}}),q=b.hapticFeedback,$=b.lvKernelPost,Lt=b.createSafeAbortController,at=(...n)=>b.mountLvAiThinkingCard(...n),pt=b.listOpenNotebooks,gt=b.resolveDailyNotebookId,pe=b.openDocumentById,Re=b.openBlockById,Ae=b.findOrCreateTodayDailyNoteDocId,ue=b.showDocTreeNativeMenu,Te=b.sanitizeFileNameSegment,Bt=b.lvConfirm,ge=b.lvPrompt,it=b.sanitizeLvUserError||((n,e="未知原因")=>String(n?.msg||n?.message||e)),Me=b.getCurrentOpenDocInfo||(()=>null),Qt=(n=new x)=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Q=b.escapeSql||(n=>String(n||"").replace(/'/g,"''")),vt=n=>{let e=String(n||"").trim().replace(/\/+/g,"/").replace(/\/+$/,"");return e?e.startsWith("/")?e:`/${e}`:""},Be=(n,e)=>{let a=e.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!a)return null;let o=a[1],r=a[2],i=a[3],l=f=>{let y="",u=0;for(;u<f.length;){if(f.startsWith("2006",u)){y+=o,u+=4;continue}if(f.startsWith("06",u)){y+=o.slice(-2),u+=2;continue}if(f.startsWith("01",u)){y+=r,u+=2;continue}if(f.startsWith("02",u)){y+=i,u+=2;continue}if(f.startsWith("1",u)&&!/\d/.test(f[u+1]||"")){y+=String(Number(r)),u+=1;continue}if(f.startsWith("2",u)&&!/\d/.test(f[u+1]||"")){y+=String(Number(i)),u+=1;continue}let R=f[u];if(/[A-Za-z]/.test(R))return null;y+=R,u+=1}return y},c=!1,p=n.replace(/\{\{\s*now\s*\|\s*date\s*"([^"]+)"\s*\}\}/g,(f,y)=>{let u=l(String(y));return u===null?(c=!0,""):u});return c||p.includes("{{")||p.includes("}}")?null:vt(p)||null},ut=n=>{if(typeof n=="number")return Number.isSafeInteger(n)&&n>=0?n:null;if(typeof n=="string"&&/^\d+$/.test(n.trim())){let e=Number(n.trim());return Number.isSafeInteger(e)&&e>=0?e:null}return null},It=n=>{if(!/^\d{8}$/.test(n))return!1;let e=Number(n.slice(0,4)),a=Number(n.slice(4,6)),o=Number(n.slice(6,8));if(a<1||a>12||o<1||o>31)return!1;let r=new x(e,a-1,o);return r.getFullYear()===e&&r.getMonth()===a-1&&r.getDate()===o},Zt=n=>{let e=String(n||"").match(/(?:^|\s|:)custom-dailynote-(\d{8})(?:=|\s|\}|$)/);return!e||!e[1]||!It(e[1])?null:e[1]},fe=(n,e)=>It(e)?new RegExp(`(?:^|\\s|:)custom-dailynote-${e}(?:=|\\s|\\}|$)`).test(String(n||"")):!1,be=new Set(["p","h","i","b","c"]),Ie=n=>{let e=String(n||"").trim();if(!e)return"";let a=e.indexOf("{{"),o=a>=0?e.slice(0,a):e;return vt(o)},Xt=async n=>{let e=new Map;for(let a of Array.from(new Set(n.filter(Boolean))))try{let o=await $("/api/notebook/getNotebookConf",{notebook:a});if(o?.code===0){let r=o.data&&typeof o.data=="object"?o.data:null,i=r?.conf?.dailyNoteSavePath??r?.dailyNoteSavePath;if(typeof i=="string"){let l=Ie(i);l&&e.set(a,l)}}}catch{}return e},ve=(n,e)=>{let a=vt(n);return a?e&&a.toLowerCase().startsWith(`${e.toLowerCase()}/`)?!0:/(?:^|\/)(?:daily\s*note|日记|日记本|journal|diary)\//i.test(a):!1},ye=async(n,e)=>{if(!n||!/^\d{4}-\d{2}-\d{2}$/.test(e))return null;let a=await $("/api/notebook/getNotebookConf",{notebook:n});if(!a||a.code!==0)throw new Error(`读取笔记本配置失败(code=${String(a?.code??"unknown")})`);let o=a.data&&typeof a.data=="object"?a.data:null,r=o?.conf?.dailyNoteSavePath??o?.dailyNoteSavePath;if(typeof r!="string"||!r.trim())return null;let i=r.trim(),l=null;if(e===Qt()){let p=await $("/api/template/renderSprig",{template:i});if(p&&p.code===0&&typeof p.data=="string"){let g=p.data.trim();if(g.startsWith("/")&&!g.includes("{{")&&!g.includes("}}")){let f=vt(g);if(f)return f}}else p&&typeof p.code=="number"&&p.code!==0&&(l=p.code)}let c=Be(i,e);if(c)return c;if(l!==null)throw new Error(`渲染日记路径模板失败(code=${l})`);return null};try{b.ensureStyles?.(),b.injectChunkStyles?.("lv-kit-reconcile",Ke),b.injectChunkStyles?.("lv-kit-reconcile-report",qt)}catch{}let He=n=>{let e=b.getCompassChunkSync?.();if(e&&typeof e.mountQuickModal=="function")return e.mountQuickModal(n);throw new Error("[lv-kit-reconcile] lv-kit-compass mountQuickModal unavailable")};function te(n,e){if(n===e)return 1;let a=n.length,o=e.length;if(a===0||o===0)return 0;let r=new Set;for(let l=0;l<a-1;l++)r.add(n.slice(l,l+2));let i=0;for(let l=0;l<o-1;l++)r.has(e.slice(l,l+2))&&i++;return 2*i/(Math.max(1,a-1)+Math.max(1,o-1))}function me(n,e){let a=n.match(/[\u4e00-\u9fa5]|[\w]+|[^\s\w\u4e00-\u9fa5]|\s+/g)||[n],o=e.match(/[\u4e00-\u9fa5]|[\w]+|[^\s\w\u4e00-\u9fa5]|\s+/g)||[e],r=160,i=a.slice(0,r),l=o.slice(0,r),c=Array.from({length:i.length+1},()=>new Array(l.length+1).fill(0));for(let s=1;s<=i.length;s++){let k=c[s],H=c[s-1],S=i[s-1]||"";for(let m=1;m<=l.length;m++){let E=l[m-1]||"";S===E?k[m]=(H[m-1]||0)+1:k[m]=Math.max(H[m]||0,k[m-1]||0)}}let p=i.length,g=l.length,f=[],y=[];for(;p>0||g>0;){let s=i[p-1]||"",k=l[g-1]||"",H=c[p],S=c[p-1];p>0&&g>0&&s===k?(f.push(v(s)),y.push(v(k)),p--,g--):g>0&&(p===0||(H?.[g-1]??0)>=(S?.[g]??0))?(y.push(`<ins style="background:rgba(16,185,129,0.22);color:#059669;text-decoration:none;border-radius:2px;padding:0 2px;font-weight:600;">${v(k)}</ins>`),g--):p>0&&(g===0||(H?.[g-1]??0)<(S?.[g]??0))&&(f.push(`<del style="background:rgba(239,68,68,0.2);color:#ef4444;text-decoration:none;border-radius:2px;padding:0 2px;font-weight:600;">${v(s)}</del>`),p--)}let u=f.reverse().join("").replace(/<\/del><del[^>]*>/g,""),R=y.reverse().join("").replace(/<\/ins><ins[^>]*>/g,"");return{htmlA:u,htmlB:R}}function ee(n,e){let a=n.length,o=e.length,r=n.map(m=>m.content.replace(/\s+/g," ").trim()),i=e.map(m=>m.content.replace(/\s+/g," ").trim()),l=Array.from({length:a+1},()=>new Array(o+1).fill(0));for(let m=1;m<=a;m++){let E=l[m],I=l[m-1],Z=r[m-1]||"";for(let M=1;M<=o;M++){let N=i[M-1]||"";Z===N||te(Z,N)>=.4?E[M]=(I[M-1]||0)+1:E[M]=Math.max(I[M]||0,E[M-1]||0)}}let c=a,p=o,g=[],f=0,y=0,u=0,R=0,s=0;for(;c>0||p>0;){let m=n[c-1],E=e[p-1],I=r[c-1]||"",Z=i[p-1]||"",M=l[c],N=l[c-1];if(c>0&&p>0&&m&&E&&I===Z)g.push({type:"identical",blockA:m,blockB:E}),f++,c--,p--;else if(c>0&&p>0&&m&&E&&te(I,Z)>=.4){let P=me(m.content,E.content);g.push({type:"diff",blockA:{id:m.id,content:m.content,type:m.type,diffHtml:P.htmlA},blockB:{id:E.id,content:E.content,type:E.type,diffHtml:P.htmlB}}),c--,p--}else p>0&&(c===0||(M?.[p-1]??0)>=(N?.[p]??0))?(E&&(g.push({type:"unique_b",blockB:E}),u++,s+=E.content.length),p--):c>0&&(p===0||(M?.[p-1]??0)<(N?.[p]??0))&&(m&&(g.push({type:"unique_a",blockA:m}),y++,R+=m.content.length),c--)}let k=g.reverse(),H=a+o,S=H>0?Math.min(100,Math.round(f*2/H*100)):100;return{totalBlocksA:a,totalBlocksB:o,identicalCount:f,uniqueCountA:y,uniqueCountB:u,uniqueWordsA:R,uniqueWordsB:s,similarityPercent:S,rows:k}}async function Ne(n,e,a=!1){if(e?.aborted)return"";if(!a)try{let o=typeof A<"u"?A.__LV_AI_HUB__:null;if(o&&typeof o.runTask=="function"){let r=await o.runTask({requestId:`nk-${x.now()}`,generationNonce:1,sourcePlugin:"lv-notice-kit",capability:"L3",taskType:"summary",promptId:"notice-advisor",promptVersion:1,context:{focusBlockContent:n},piiPolicy:"standard",allowFreePool:!1,signal:e||new AbortController().signal}),i=Array.isArray(r?.blocks)?r.blocks.find(l=>l.type==="markdown"):null;if(i?.text)return String(i.text).trim()}}catch{}if(e?.aborted||typeof rt!="function")return"";try{let o=await rt("/api/ai/editor/chat",{method:"POST",headers:{"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify({taskID:`lv-nk-${x.now()}`,ids:[],history:[],input:n,action:"chat"}),signal:e});if(e?.aborted)return"";if(o.status===404||o.status===405){let l=await $("/api/ai/chat",{prompt:n});return l.code===0&&typeof l.data=="string"?l.data.trim():l.code===0&&l.data?.content?String(l.data.content).trim():""}if(!o.ok)return"";if((o.headers?.get?.("Content-Type")||"").includes("text/event-stream")&&o.body&&typeof o.body.getReader=="function"){let l=o.body.getReader(),c=new TextDecoder("utf-8"),p="",g="",f="";for(;;){let{done:y,value:u}=await l.read();if(y)break;p+=c.decode(u,{stream:!0});let R=p.split(/\r?\n/);p=R.pop()||"";for(let s of R){let k=s.trim();if(k.startsWith("event:"))g=k.slice(6).trim();else if(k.startsWith("data:"))try{let H=JSON.parse(k.slice(5).trim());(!g||g==="content")&&H?.token&&(f+=String(H.token))}catch{}}}return f.trim()}let i=typeof o.text=="function"?await o.text():"";if(!i)return"";try{let l=JSON.parse(i);if(l?.code===0&&typeof l.data=="string")return l.data.trim();if(l?.code===0&&l.data?.content)return String(l.data.content).trim()}catch{}return i.trim()}catch{return""}}let K={async scanConflictDocs(){try{let e=await $("/api/query/sql",{stmt:"SELECT id, root_id, box, hpath, content, updated, length FROM blocks WHERE type='d' AND (content LIKE '%(冲突%' OR content LIKE '%_conflict_%' OR content LIKE '%conflict%') ORDER BY updated DESC LIMIT 50"});if(e.code===0&&Array.isArray(e.data)){let a=[];for(let o of e.data){let r=String(o.id||o.root_id),i=String(o.box||""),l=String(o.hpath||""),c=String(o.content||""),p=String(o.updated||""),g=Number(o.length)||0,f=c.replace(/\s*[\(_（](?:冲突|conflict)[^\)）]*[\)）]/gi,"").replace(/_conflict_\w+/gi,"").replace(/_conflict/gi,"").trim(),y,u,R,s,k;if(f&&f!==c)try{let S=`SELECT id, box, hpath, content, updated, length FROM blocks WHERE type='d' AND content='${f.replace(/'/g,"''")}' AND id != '${r.replace(/'/g,"''")}' LIMIT 1`,m=await $("/api/query/sql",{stmt:S});if(m.code===0&&Array.isArray(m.data)&&m.data[0]?.id){let E=m.data[0];y=String(E.id),u=String(E.content||f),R=String(E.hpath||""),s=Number(E.length)||0,k=String(E.updated||"")}}catch{}let H=0;try{let S=`SELECT count(1) as cnt FROM blocks WHERE parent_id='${r.replace(/'/g,"''")}' AND type='d' LIMIT 1`,m=await $("/api/query/sql",{stmt:S});m.code===0&&Array.isArray(m.data)&&m.data[0]?.cnt&&(H=Number(m.data[0].cnt)||0)}catch{}a.push({id:r,box:i,hpath:l,title:c,updated:p,length:g,childCount:H,baseDocId:y,baseDocTitle:u,baseDocHPath:R,baseDocLength:s,baseDocUpdated:k})}return a}}catch{}return[]},async scanDuplicateDocTitles(n=40){try{let a=`
                SELECT content as title, count(1) as cnt, group_concat(id, '|||') as ids, group_concat(box, '|||') as boxes, group_concat(hpath, '|||') as paths, group_concat(updated, '|||') as updateds, group_concat(length, '|||') as lengths
                FROM blocks
                WHERE type='d' AND content != ''
                GROUP BY content
                HAVING count(1) > 1
                ORDER BY cnt DESC, max(updated) DESC
                LIMIT ${Math.min(200,Math.max(1,Math.trunc(Number(n)||40)))}
            `,o=await $("/api/query/sql",{stmt:a});if(o.code===0&&Array.isArray(o.data)){let r=[];for(let l of o.data){let c=String(l.ids||"").split("|||").filter(Boolean);r.push(...c)}let i=new Map;if(r.length>0)try{let c=`SELECT parent_id, count(1) as cnt FROM blocks WHERE parent_id IN (${r.slice(0,300).map(g=>`'${g.replace(/'/g,"''")}'`).join(",")}) AND type='d' GROUP BY parent_id`,p=await $("/api/query/sql",{stmt:c});if(p.code===0&&Array.isArray(p.data))for(let g of p.data)g&&g.parent_id&&i.set(String(g.parent_id),Number(g.cnt)||0)}catch{}return o.data.map(l=>{let c=String(l.title),p=String(l.ids||"").split("|||"),g=String(l.boxes||"").split("|||"),f=String(l.paths||"").split("|||"),y=String(l.updateds||"").split("|||"),u=String(l.lengths||"").split("|||").map(P=>Number(P)||0),R=p.map((P,F)=>({id:P,box:g[F]||"",hpath:f[F]||"",updated:y[F]||"",length:u[F]||0,childCount:i.get(P)||0}));R.sort((P,F)=>(F.childCount||0)-(P.childCount||0)||F.length-P.length||F.updated.localeCompare(P.updated));let s=R[0]?.id||"",k=new Map;for(let P of R){let F=String(P.hpath||"").trim().toLowerCase();if(!F)continue;let et=`${P.box||""}::${F}`;k.set(et,(k.get(et)||0)+1)}let H=Array.from(k.values()).some(P=>P>1),S=!H&&Ot(c),m=Vt(c),E=R.some(P=>P.length===0&&(P.childCount||0)===0),I=!1,Z,M=H,N=new Set(R.map(P=>P.hpath.split("/").slice(0,-1).join("/")));if(!H&&N.size>1){let P=Math.min(...R.map(et=>et.length));(Math.max(...R.map(et=>et.length))-P>80||P===0)&&(I=!0,Z="位于不同分类路径且内容体量不同，属于独立文档")}else!S&&R.length>1&&(M=!0);return{title:c,count:Number(l.cnt),docs:R,recommendedKeepId:s,isBenign:S,hasSameHPathCollision:H,isContentDivergent:I,divergenceReason:Z,isIgnored:m,hasEmptyShell:E,isSuspectedFork:M}})}}catch{}return[]},async getDocPreviewSnippet(n,e=140){if(!n)return"";try{let a=`SELECT content FROM blocks WHERE root_id = '${n.replace(/'/g,"''")}' AND (type='p' OR type='h' OR type='i') AND content != '' ORDER BY sort ASC LIMIT 2`,o=await $("/api/query/sql",{stmt:a});if(o.code===0&&Array.isArray(o.data)&&o.data.length>0){let r=o.data.map(i=>String(i.content||"").replace(/[\r\n\t\s]+/g," ").trim()).filter(Boolean).join(" ");return r.length>e?r.slice(0,e)+"…":r}}catch{}return""},async getDocContentBlocks(n,e=200){if(!n)return[];try{let a=`SELECT id, content, type FROM blocks WHERE root_id = '${n.replace(/'/g,"''")}' AND type IN ('p', 'h', 'b', 'i', 'c', 't', 'm', 'q') AND content != '' ORDER BY sort ASC LIMIT ${e}`,o=await $("/api/query/sql",{stmt:a});if(o.code===0&&Array.isArray(o.data))return o.data.map(r=>({id:String(r.id),content:String(r.content||"").replace(/[\r\n\t]+/g," ").trim(),type:String(r.type||"p")})).filter(r=>r.content.length>0)}catch{}return[]},computeBlockDiff(n,e){return ee(n,e)},async scanDocDuplicateBlocks(n,e=6){if(!n)return[];try{let a=Math.min(1e4,Math.max(1,Math.trunc(Number(e)||6))),o=`
                SELECT content, type, count(1) as cnt, group_concat(id, '|||') as ids
                FROM blocks
                WHERE root_id = '${n.replace(/'/g,"''")}' AND type IN ('p', 'h', 'b', 'i', 'c') AND length(content) >= ${a}
                GROUP BY content
                HAVING count(1) > 1
                ORDER BY cnt DESC
                LIMIT 40
            `,r=await $("/api/query/sql",{stmt:o});if(r.code===0&&Array.isArray(r.data))return r.data.map(i=>({content:String(i.content),type:String(i.type||"p"),count:Number(i.cnt),blockIds:String(i.ids||"").split("|||").filter(Boolean)}))}catch{}return[]},async deduplicateDocBlocks(n,e=6,a){let o=0,r=0;try{if(Array.isArray(a)&&a.length>1){let l=a.slice(1);for(let c of l)(await $("/api/block/deleteBlock",{id:c})).code===0&&o++;return{removedCount:o,cleanGroups:1}}let i=await this.scanDocDuplicateBlocks(n,e);for(let l of i)if(l.blockIds.length>1){r++;let c=l.blockIds.slice(1);for(let p of c)(await $("/api/block/deleteBlock",{id:p})).code===0&&o++}}catch{}return{removedCount:o,cleanGroups:r}},async safeRemoveDocToRecycle(n,e){if(!n)return!1;try{let a=await $("/api/block/getBlockInfo",{id:n});if(a?.code!==0||!a?.data)return!1;let o=a.data.box||e,r=a.data.path||`/${n}.sy`;return!o||!r?!1:(await $("/api/filetree/removeDoc",{notebook:o,path:r}))?.code===0?!0:(await $("/api/filetree/removeDocByID",{id:n,notebook:o}))?.code===0}catch{return!1}},async deduplicateDailyLifeLogs(n,e=!1){let a=0,o=0,r=[],i=(n||(()=>{let I=new x;return`${I.getFullYear()}${String(I.getMonth()+1).padStart(2,"0")}${String(I.getDate()).padStart(2,"0")}`})()).replace(/\D/g,"").slice(0,8);if(!It(i))throw new Error("无效的日记去重日期");let l=await gt();if(!l)throw new Error("无法确定主日记本，已中止日记流水去重");let c=`${i.slice(0,4)}-${i.slice(4,6)}-${i.slice(6,8)}`,p=await ye(l,c),g=Q(l),f=p?`(ial LIKE '%custom-dailynote-${i}%' OR hpath='${Q(p)}')`:`ial LIKE '%custom-dailynote-${i}%'`,y=await $("/api/query/sql",{stmt:`SELECT id, box, hpath, ial FROM blocks WHERE type='d' AND box='${g}' AND ${f} LIMIT 20`});if(!y||y.code!==0||!Array.isArray(y.data))throw new Error(`核实目标日记文档失败(code=${String(y?.code??"unknown")})`);let u=await $("/api/query/sql",{stmt:`SELECT block_id FROM attributes WHERE name = 'custom-dailynote-${i}' LIMIT 20`});if(!u||u.code!==0||!Array.isArray(u.data))throw new Error(`核实目标日记属性键失败(code=${String(u?.code??"unknown")})`);let R=new Set(u.data.map(I=>String(I?.block_id||"").trim()).filter(Boolean)),s=new Map;for(let I of y.data){if(!I||typeof I!="object")continue;let Z=String(I.id||"").trim(),M=String(I.box||"").trim();if(!Z||M!==l)continue;let N=typeof I.ial=="string"?I.ial:I.ial&&typeof I.ial=="object"?JSON.stringify(I.ial):String(I.ial||""),P=vt(String(I.hpath||""));(fe(N,i)||R.has(Z)||p!==null&&P===p)&&s.set(Z,I)}let k=Array.from(s.keys());if(k.length===0)return{removedCount:0,duplicateGroups:0,details:[]};if(k.length>1)throw new Error(`检测到 ${k.length} 篇重复命中的目标日记文档，存在歧义，已中止流水去重`);let H=k[0],S=`
            SELECT DISTINCT b.id, b.root_id, b.content, b.created
            FROM attributes a
            JOIN blocks b ON a.block_id = b.id
            WHERE b.root_id = '${Q(H)}'
              AND b.box = '${g}'
              AND (a.name = 'custom-lifelog-type' OR a.name = 'custom-lv-lifelog')
              AND (b.created LIKE '${i}%' OR a.value LIKE '%${i}%' OR b.ial LIKE '%${c}%' OR b.ial LIKE '%${i}%')
            ORDER BY b.created ASC
            LIMIT 2000
        `,m=await $("/api/query/sql",{stmt:S});if(!m||m.code!==0||!Array.isArray(m.data))throw new Error(`查询日记重复流水失败(code=${String(m?.code??"unknown")})`);let E=new Map;for(let I of m.data){if(!I||typeof I!="object"||String(I.root_id||"")!==H)continue;let Z=String(I.id||"").trim(),M=String(I.content||"").replace(/[\r\n\t\s]+/g," ").trim();if(!Z||!M)continue;let N=`${H}:::${M}`,P=E.get(N)||[];P.push({id:Z,content:M}),E.set(N,P)}for(let[I,Z]of E.entries())if(Z.length>1){o++;let M=Z[0]?.content.slice(0,24)||"记事";if(r.push(`「${M}…」重复 ${Z.length} 次`),!e){let N=Z.slice(1);for(let P of N){let F=await $("/api/block/deleteBlock",{id:P.id});F&&F.code===0&&a++}}}return{removedCount:a,duplicateGroups:o,details:r}},async findDuplicateClips(){try{let e=await $("/api/query/sql",{stmt:`
                SELECT a.value as url, count(1) as cnt, group_concat(b.id, '|||') as doc_ids, group_concat(b.content, '|||') as titles, group_concat(b.box, '|||') as boxes, group_concat(b.hpath, '|||') as paths, group_concat(b.updated, '|||') as updateds
                FROM attributes a
                JOIN blocks b ON a.block_id = b.id
                WHERE a.name = 'custom-clip-url' AND a.value != ''
                GROUP BY a.value
                HAVING count(1) > 1
                LIMIT 50
            `});if(e.code===0&&Array.isArray(e.data))return e.data.map(a=>{let o=String(a.doc_ids||"").split("|||"),r=String(a.titles||"").split("|||"),i=String(a.boxes||"").split("|||"),l=String(a.paths||"").split("|||"),c=String(a.updateds||"").split("|||"),p=o.map((g,f)=>({id:g,title:r[f]||"未命名文档",box:i[f]||"",hpath:l[f]||"",updated:c[f]||""}));return{url:String(a.url),count:Number(a.cnt),docIds:o.filter(Boolean),docs:p}})}catch{}return[]},async scanOrphanDailyNotes(){let n=[],e=await gt();if(!e)throw new Error("无法确定主日记本，已中止孤立日记扫描");let a=await pt(),o=new Map(a.map(u=>[u.id,u.name])),r=Q(e),i=await Xt([e,...a.map(u=>u.id)]),l=new Set(["%/daily note/%","%/日记/%","%/日记本/%","%/journal/%","%/diary/%"]);for(let u of i.values())u&&u!=="/"&&l.add(`${u}/%`);let p=`
            SELECT id, box, hpath, ial, updated, length
            FROM blocks
            WHERE type='d'
              AND (ial LIKE '%custom-dailynote-%' OR ${Array.from(l).map(u=>`hpath LIKE '${Q(u)}'`).join(" OR ")})
              AND box != '${r}'
            ORDER BY updated DESC
            LIMIT 100
        `,g=await $("/api/query/sql",{stmt:p});if(!g||g.code!==0||!Array.isArray(g.data))throw new Error(`查询孤立日记失败(code=${String(g?.code??"unknown")})`);let f=new Map,y=async(u,R)=>{let s=`${u}::${R}`;if(f.has(s))return f.get(s)??null;let k=await ye(u,R);return f.set(s,k),k};for(let u of g.data){if(!u||typeof u!="object")continue;let R=String(u.box||"").trim(),s=String(u.id||"").trim();if(!s||!R||R===e)continue;let k=typeof u.ial=="string"?u.ial:u.ial&&typeof u.ial=="object"?JSON.stringify(u.ial):String(u.ial||""),H=String(u.hpath||""),S="",m=Zt(k);if(m)S=`${m.slice(0,4)}-${m.slice(4,6)}-${m.slice(6,8)}`;else{let B=await $("/api/query/sql",{stmt:`SELECT name FROM attributes WHERE block_id='${Q(s)}' AND name LIKE 'custom-dailynote-%' LIMIT 10`});if(!B||B.code!==0||!Array.isArray(B.data))throw new Error(`核验孤立日记属性失败(code=${String(B?.code??"unknown")})`);for(let U of B.data){let X=String(U?.name||"").trim().match(/^custom-dailynote-(\d{8})$/);if(X&&X[1]&&It(X[1])){S=`${X[1].slice(0,4)}-${X[1].slice(4,6)}-${X[1].slice(6,8)}`;break}}if(!S){let U=H.match(/(\d{4}[-/]\d{2}[-/]\d{2})/);if(U&&U[1]){let G=U[1].replace(/\//g,"-"),X=G.replace(/-/g,"");if(It(X)){let O=await y(R,G);O!==null&&vt(H)===O&&(S=G)}}}}if(!S)continue;let E=S.replace(/-/g,""),I,Z,M=await y(e,S),N=M?`(ial LIKE '%custom-dailynote-${E}%' OR hpath='${Q(M)}')`:`ial LIKE '%custom-dailynote-${E}%'`,P=await $("/api/query/sql",{stmt:`SELECT id, box, length, ial, hpath FROM blocks WHERE type='d' AND box='${r}' AND ${N} LIMIT 20`});if(!P||P.code!==0||!Array.isArray(P.data))throw new Error(`查询主日记失败(code=${String(P?.code??"unknown")})`);let F=await $("/api/query/sql",{stmt:`SELECT block_id FROM attributes WHERE name = 'custom-dailynote-${E}' LIMIT 20`});if(!F||F.code!==0||!Array.isArray(F.data))throw new Error(`核验主日记属性失败(code=${String(F?.code??"unknown")})`);let et=new Set(F.data.map(B=>String(B?.block_id||"").trim()).filter(Boolean)),xt=P.data.filter(B=>{if(!B||typeof B!="object"||!B.id||B.box!==void 0&&String(B.box||"")!==e)return!1;let U=String(B.id).trim(),G=typeof B.ial=="string"?B.ial:B.ial&&typeof B.ial=="object"?JSON.stringify(B.ial):String(B.ial||""),X=vt(String(B.hpath||""));return fe(G,E)||et.has(U)||M!==null&&X===M});if(xt.length>1)throw new Error(`主日记本存在 ${xt.length} 篇重复命中的 ${S} 日记，存在歧义`);let Ht=xt[0];Ht?.id&&(I=String(Ht.id),Z=ut(Ht.length)??0);let ht=await this.getDocPreviewSnippet(s,120),ct=ut(u.length);if(ct===null)throw new Error(`孤立日记长度字段非法: ${s}`);let ot=await $("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${Q(s)}' AND type IN ('p','h','i','b','c') AND length(content) > 0 LIMIT 1`});if(!ot||ot.code!==0||!Array.isArray(ot.data)||ot.data.length===0)throw new Error(`统计孤立日记块数失败(code=${String(ot?.code??"unknown")})`);let yt=ut(ot.data[0]?.cnt);if(yt===null)throw new Error("统计孤立日记内容块数返回非法计数");let wt=await $("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${Q(s)}' AND id != '${Q(s)}' AND type != 'd'`});if(!wt||wt.code!==0||!Array.isArray(wt.data)||wt.data.length===0)throw new Error(`统计孤立日记全部子块数失败(code=${String(wt?.code??"unknown")})`);let t=ut(wt.data[0]?.cnt);if(t===null)throw new Error("统计孤立日记全部子块数返回非法计数");let D=ct===0&&yt===0&&t===0;n.push({id:s,box:R,boxName:o.get(R)||"未知笔记本",hpath:H,date:S,length:ct,updated:String(u.updated||""),mainDocId:I,mainDocBox:e,mainDocLength:Z,snippet:ht||"(空日记文档，无实质流水)",isEmpty:D,pendingBlocksCount:yt,totalChildBlocksCount:t})}return n},async mergeOrphanDailyNote(n){if(!n)return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立文档 ID 为空"};try{let a=(await this.scanOrphanDailyNotes()).find(s=>s.id===n);if(!a)return{ok:!1,mergedCount:0,recycled:!1,msg:"未找到已核验的孤立日记记录（普通文档或非日记已跳过）"};if(a.isEmpty===!0&&ut(a.length)===0&&ut(a.pendingBlocksCount)===0&&ut(a.totalChildBlocksCount)===0)return await this.safeRemoveDocToRecycle(n,a.box)?(await this.cleanEmptyParentDocTree(n,a.hpath,a.box),{ok:!0,mergedCount:0,recycled:!0,msg:"已安全清理空日记占位文档"}):{ok:!1,mergedCount:0,recycled:!1,msg:"清理空文档失败"};let r=a.mainDocId,i=a.mainDocBox||await gt();if(!r&&i){let s=Qt();if(a.date===s){let k=await Ae(i,{strictNotebook:!0,expectedNotebookId:i,expectedYmd:s});k&&(r=k)}else return{ok:!1,mergedCount:0,recycled:!1,msg:`未找到 ${a.date} 对应的主日记文档，为避免跨日错并，暂停合并以保数据绝对安全`}}if(!r)return{ok:!1,mergedCount:0,recycled:!1,msg:"无法定位或创建主日记文档，暂停合并以保数据绝对安全"};let l=await $("/api/query/sql",{stmt:`SELECT id, type, content FROM blocks WHERE root_id='${Q(n)}' AND id != '${Q(n)}' AND type IN ('p','h','i','b','c') AND length(content) > 0 ORDER BY sort ASC LIMIT 2001`});if(!l||l.code!==0||!Array.isArray(l.data))return{ok:!1,mergedCount:0,recycled:!1,msg:`读取孤立日记内容失败，已中止合并（未删除孤立文档）: ${it(l,"SQL 查询失败")}`};if(l.data.length>2e3)return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立日记子块超过 2000 安全上限，已中止合并（未删除孤立文档）"};let c=[];for(let s of l.data){if(!s||typeof s!="object"||typeof s.id!="string"||!s.id.trim()||typeof s.content!="string")return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立日记块结构异常，已中止合并（未删除孤立文档）"};if(s.type!==void 0&&!be.has(String(s.type)))return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立日记含非可迁移块类型，已中止合并（未删除孤立文档）"};c.push({id:s.id,type:String(s.type||"p"),content:s.content})}let p=ut(a.totalChildBlocksCount);if(p===null||c.length!==p)return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立日记包含表格/超级块/嵌入或空内容子块，无法证明完整迁移，已保留原文档"};if(c.length===0)return{ok:!1,mergedCount:0,recycled:!1,msg:"孤立日记长度非零且未核验到可合并子块，已保守保留原文档（未回收）"};let g=await $("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE root_id='${Q(r)}' AND id != '${Q(r)}' AND type IN ('p','h','i','b','c') LIMIT 2001`});if(!g||g.code!==0||!Array.isArray(g.data))return{ok:!1,mergedCount:0,recycled:!1,msg:`读取主日记内容失败，已中止合并（未删除孤立文档）: ${it(g,"SQL 查询失败")}`};if(g.data.length>2e3)return{ok:!1,mergedCount:0,recycled:!1,msg:"主日记块数超过 2000 安全上限，已中止合并（未删除孤立文档）"};let f=new Set;for(let s of g.data){if(!s||typeof s!="object"||typeof s.content!="string")return{ok:!1,mergedCount:0,recycled:!1,msg:"主日记块结构异常，已中止合并（未删除孤立文档）"};let k=s.content.replace(/[\r\n\t\s]+/g," ").trim();k&&f.add(k)}let y=[];for(let s of c){let k=s.content.replace(/[\r\n\t\s]+/g," ").trim();k&&(f.has(k)||y.push(s.content))}let u=0;if(y.length>0){let s=y.join(`

`),k=await Dt(r,async()=>await $("/api/block/appendBlock",{parentID:r,data:s,dataType:"markdown"}));if(!k||k.code!==0)return{ok:!1,mergedCount:0,recycled:!1,msg:`追加到主日记失败: ${it(k,"未知错误")}`};u=y.length}return await this.safeRemoveDocToRecycle(n,a.box)?(await this.cleanEmptyParentDocTree(n,a.hpath,a.box),{ok:!0,mergedCount:u,recycled:!0,msg:`✓ 成功合并 ${u} 条流水至主日记，并已清理孤立文档`}):{ok:!1,mergedCount:u,recycled:!1,msg:`内容已合并至主日记（${u}条），但移入回收站失败（未清理，请手动核查）`}}catch(e){return{ok:!1,mergedCount:0,recycled:!1,msg:`合并异常: ${it(e,"未知错误")}`}}},async cleanEmptyParentDocTree(n,e,a){let o=vt(e),i=(await Xt([a])).get(a)||"";if(ve(o,i))try{let l=o.split("/").filter(Boolean);for(;l.length>1;){l.pop();let c="/"+l.join("/");if(c==="/"||c===""||i&&c===i)break;let p=`SELECT id FROM blocks WHERE box='${a.replace(/'/g,"''")}' AND hpath LIKE '${c.replace(/'/g,"''")}/%' AND id != '${n.replace(/'/g,"''")}' LIMIT 1`,g=await $("/api/query/sql",{stmt:p});if(g.code===0&&Array.isArray(g.data)&&g.data.length===0){let f=await $("/api/query/sql",{stmt:`SELECT id FROM blocks WHERE type='d' AND box='${a.replace(/'/g,"''")}' AND hpath='${c.replace(/'/g,"''")}' LIMIT 1`});f.code===0&&Array.isArray(f.data)&&f.data[0]?.id&&await this.safeRemoveDocToRecycle(String(f.data[0].id),a)}else break}}catch{}},generateAuditReportMarkdown(n){let e=new x,a=`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")} ${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}:${String(e.getSeconds()).padStart(2,"0")}`,o=n.dupDocGroups.reduce((i,l)=>i+l.docs.length,0),r=["# 🐴 小驴生态 · 全思源查重与对账治理审计单",`> 审计时间：${a} · 治理中枢：小驴对账中枢 (lvDeduplicator v2.0)`,"","## 📊 一、 全库对账综述",`- **全库同名文档组**：${n.dupDocGroups.length} 组（共涉及 ${o} 篇文档）`,`- **同步冲突分叉文档**：${n.conflictDocs.length} 篇`,`- **今日日记重复流水**：${n.dupLifeLogState.duplicateGroups} 组`,`- **网页剪藏重复收录**：${n.dupClips.length} 组`,...n.currentDoc?.id?[`- **当前聚焦长文档**：《${n.currentDoc.title}》（发现 ${n.docDupBlocks?.length||0} 组重复内容块）`]:[],"","## 📑 二、 全库同名文档明细"];return n.dupDocGroups.length===0?r.push("✓ 全库文档标题唯一，无任何同名分叉。"):(r.push("| 序号 | 文档标题 | 推荐真身 (Path) | 真身属性 | 候选副本列表 |"),r.push("| :---: | :--- | :--- | :--- | :--- |"),n.dupDocGroups.forEach((i,l)=>{let c=i.docs.find(y=>y.id===i.recommendedKeepId)||i.docs[0],p=i.docs.filter(y=>y.id!==c?.id),g=`${c?`${c.length}字`:"-"}${c?.childCount?` · 含${c.childCount}子文档`:""}`,f=p.map(y=>`${y.hpath||"/"+y.id} (${y.length}字${y.childCount?`·含${y.childCount}子文档`:""})`).join("<br>");r.push(`| ${l+1} | 《${i.title}》 | \`${c?.hpath||"/"+c?.id}\` | ${g} | ${f||"无"} |`)})),r.push(""),r.push("## ⚡ 三、 同步冲突与分叉明细"),n.conflictDocs.length===0?r.push("✓ 未检测到带 (冲突) 或 _conflict_ 后缀的同步分叉文档。"):(r.push("| 序号 | 冲突文档标题 | 所在路径 | 字数 | 更新时间 |"),r.push("| :---: | :--- | :--- | :--- | :--- |"),n.conflictDocs.forEach((i,l)=>{r.push(`| ${l+1} | ${i.title} | \`${i.hpath}\` | ${i.length||0} 字 | ${kt(i.updated)} |`)})),n.dupClips.length>0&&(r.push(""),r.push("## 🌐 四、 重复网页剪藏明细"),r.push("| 序号 | 目标 URL | 重复收录篇数 | 文档列表 |"),r.push("| :---: | :--- | :---: | :--- |"),n.dupClips.forEach((i,l)=>{let c=(i.docs||[]).map(p=>`《${p.title}》(\`${p.hpath}\`)`).join("<br>");r.push(`| ${l+1} | [${i.url}](${i.url}) | ${i.count} | ${c} |`)})),r.push(""),r.push("---"),r.push("*小驴生态 · 100% 本地原生存储与隐私承诺 · 数据主权完整归您所有*"),r.join(`
`)},async cleanAllEmptyShells(n){let e=0,a=0;try{for(let o of n){let i=o.docs.filter(c=>c.length>0||(c.childCount||0)>0)[0]?.id||o.recommendedKeepId,l=o.docs.filter(c=>c.id!==i&&c.length===0&&(c.childCount||0)===0);if(l.length>0){a++;for(let c of l)await this.safeRemoveDocToRecycle(c.id,c.box)&&e++}}}catch{}return{cleanedCount:e,affectedGroups:a}},async renameDoc(n,e,a){let o=Te(e,"",120);if(!n||!o)return{ok:!1,error:"标题或文档 ID 为空"};try{let r=a,i="",l=`SELECT path, box FROM blocks WHERE id='${n.replace(/'/g,"''")}' LIMIT 1`,c=await $("/api/query/sql",{stmt:l});if(c.code===0&&Array.isArray(c.data)&&c.data[0]&&(r=r||c.data[0].box,i=String(c.data[0].path||"")),r||(r=(await $("/api/block/getBlockInfo",{id:n}))?.data?.box),!r)return{ok:!1,error:"无法解析笔记本 ID"};i||(i=`/${n}.sy`),i.endsWith(".sy")||(i+=".sy");let p=await $("/api/filetree/renameDoc",{notebook:r,path:i,title:o});return{ok:p.code===0,error:p.code===0?"":it(p,"未知错误")}}catch(r){return{ok:!1,error:it(r,"未知错误")}}},async mergeDocBlocks(n,e,a){if(!n||!e)return{ok:!1,mergedCount:0,recycled:!1,msg:"目标或来源文档 ID 为空"};if(n===e)return{ok:!1,mergedCount:0,recycled:!1,msg:"同一文档无需合并"};try{let o=await $("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${Q(e)}' AND id != '${Q(e)}' AND type != 'd'`});if(!o||o.code!==0||!Array.isArray(o.data)||o.data.length===0)return{ok:!1,mergedCount:0,recycled:!1,msg:`核验来源文档总块数失败，已中止合并（未删除来源文档）: ${it(o,"SQL 查询失败")}`};let r=ut(o.data[0]?.cnt);if(r===null)return{ok:!1,mergedCount:0,recycled:!1,msg:"来源文档总块数返回非法计数，已中止合并（未删除来源文档）"};if(r>2e3)return{ok:!1,mergedCount:0,recycled:!1,msg:"来源文档块数超过 2000 安全上限，已中止合并（未删除来源文档）"};let i=await $("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${Q(e)}' AND id != '${Q(e)}' AND type != 'd' AND type NOT IN ('p','h','i','b','c')`});if(!i||i.code!==0||!Array.isArray(i.data)||i.data.length===0)return{ok:!1,mergedCount:0,recycled:!1,msg:`核验来源文档块类型失败，已中止合并（未删除来源文档）: ${it(i,"SQL 查询失败")}`};let l=ut(i.data[0]?.cnt);if(l===null)return{ok:!1,mergedCount:0,recycled:!1,msg:"来源文档未迁移块计数返回非法值，已中止合并（未删除来源文档）"};let c=await $("/api/query/sql",{stmt:`SELECT id, type, content, markdown FROM blocks WHERE root_id='${Q(e)}' AND id != '${Q(e)}' AND type IN ('p','h','i','b','c') AND length(content) > 0 ORDER BY sort ASC LIMIT 2001`});if(!c||c.code!==0||!Array.isArray(c.data))return{ok:!1,mergedCount:0,recycled:!1,msg:`读取来源文档失败，已中止合并（未删除来源文档）: ${it(c,"SQL 查询失败")}`};if(c.data.length>2e3)return{ok:!1,mergedCount:0,recycled:!1,msg:"来源文档内容块超过 2000 安全上限，已中止合并（未删除来源文档）"};let p=[];for(let s of c.data){if(!s||typeof s!="object"||typeof s.id!="string"||!s.id.trim()||typeof s.type!="string"||!be.has(s.type)||typeof s.content!="string"||s.markdown!==void 0&&s.markdown!==null&&typeof s.markdown!="string")return{ok:!1,mergedCount:0,recycled:!1,msg:"来源文档块字段非法，已中止合并（未删除来源文档）"};p.push({id:s.id,type:s.type,content:s.content,markdown:typeof s.markdown=="string"?s.markdown:void 0})}let g=await $("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE root_id='${Q(n)}' AND id != '${Q(n)}' AND type IN ('p','h','i','b','c') LIMIT 2001`});if(!g||g.code!==0||!Array.isArray(g.data))return{ok:!1,mergedCount:0,recycled:!1,msg:`读取目标文档失败，已中止合并（未删除来源文档）: ${it(g,"SQL 查询失败")}`};if(g.data.length>2e3)return{ok:!1,mergedCount:0,recycled:!1,msg:"目标文档块数超过 2000 安全上限，已中止合并（未删除来源文档）"};let f=new Set;for(let s of g.data){if(!s||typeof s!="object"||typeof s.content!="string")return{ok:!1,mergedCount:0,recycled:!1,msg:"目标文档块字段非法，已中止合并（未删除来源文档）"};let k=s.content.replace(/[\r\n\t\s]+/g," ").trim();k&&f.add(k)}let y=[];for(let s of p){let k=s.content.replace(/[\r\n\t\s]+/g," ").trim();if(!k||f.has(k))continue;let H="";typeof s.markdown=="string"&&s.markdown.trim()&&(H=s.markdown.replace(/\{:[^}]*\}\s*$/g,"").trim()),H||(H=s.content),y.push(H)}let u=l===0&&r===p.length,R=0;if(y.length>0){let s=y.join(`

`),k=await Dt(n,async()=>await $("/api/block/appendBlock",{parentID:n,data:s,dataType:"markdown"}));if(!k||k.code!==0)return{ok:!1,mergedCount:0,recycled:!1,msg:`追加内容失败: ${it(k,"未知错误")}`};R=y.length}return a?.recycleSource!==!1?u?await this.safeRemoveDocToRecycle(e,a?.sourceBox)?{ok:!0,mergedCount:R,recycled:!0,msg:R>0?`✓ 成功将 ${R} 处增量段落合并至真身，副本已安全归档`:"✓ 副本内容已完全包含在真身中，无新增段落，已直接归档副本"}:{ok:!1,mergedCount:R,recycled:!1,msg:R>0?`已将 ${R} 处增量段落合并至真身，但移入回收站失败（来源文档未归档，请手动核查）`:"移入回收站失败，来源文档未归档（来源文档仍保留）"}:{ok:R>0,mergedCount:R,recycled:!1,msg:R>0?`已合并 ${R} 处文本段落，但来源文档含表格/超级块/嵌入/空块等未证明完整迁移内容，已保守保留来源文档（未回收）`:"来源文档包含未纳入合并的非文本块或空内容块，未能证明完整迁移，已保守保留来源文档（未回收）"}:{ok:!0,mergedCount:R,recycled:!1,msg:R>0?`✓ 成功将 ${R} 处增量段落合并至真身（来源文档保留）`:"✓ 副本内容已完全包含在真身中（来源文档保留）"}}catch(o){return{ok:!1,mergedCount:0,recycled:!1,msg:`合并异常: ${it(o,"未知错误")}`}}},async batchMergeOrphanDailyNotes(){let n=await this.scanOrphanDailyNotes(),e=0,a=0;for(let o of n){let r=await this.mergeOrphanDailyNote(o.id);r.ok&&(r.mergedCount>0&&(e+=r.mergedCount),a++)}return{mergedTotal:e,cleanedTotal:a,count:n.length}},async aiSummarizeVaultHealth(n,e){if(e?.signal?.aborted)throw new Error("AI request aborted");let a=n.dupDocGroups.length,o=n.dupDocGroups.filter(s=>s.hasEmptyShell).length,r=n.dupDocGroups.filter(s=>s.isBenign).length,i=n.dupDocGroups.filter(s=>s.isSuspectedFork&&!s.isBenign).length,l=n.conflictDocs.length,c=n.orphanDailyNotes.length,p=l*12+o*4+i*5+c*6,g=Math.max(30,Math.min(100,100-p)),f="good";g>=95?f="excellent":g>=80?f="good":g>=60?f="warning":f="danger";let y=[];l>0&&y.push(`优先治理 ${l} 篇同步冲突分叉，防止跨设备编辑丢失增量`),o>0&&y.push(`一键清理 ${o} 组误建的 0 字空壳，快速净化知识库树`),i>0&&y.push(`对 ${i} 组同目录疑似版本分叉执行【双栏对比与增量合并】`),r>0&&y.push(`已自动智能保护 ${r} 组月份/结构同名，避免误删`),c>0&&y.push(`建议一键将 ${c} 篇插件专属本误建日记无损迁移回主日记`),y.length===0&&y.push("全库文档健康度极佳，无冗余分叉与空壳！");let u="";try{let s=`你是一位知识库架构与数据健康诊断专家。根据以下思源笔记全库对账指标：
- 全库同名文档组：${a} 组（其中合法时间结构 ${r} 组，含 0 字空壳 ${o} 组，疑似分叉 ${i} 组）
- 同步冲突文档：${l} 篇
- 跨笔记本孤立日记：${c} 篇
- 健康评分：${g} 分
请用简练、专业、鼓励性的两句话（不超过80字）向用户给出宏观评价与处置重心：`,k=A.LvAiRouter||A.__LV_AI_ROUTER__;if(k&&typeof k.chat=="function"){let H=await k.chat({messages:[{role:"user",content:s}],taskType:"summary",signal:e?.signal});if(e?.signal?.aborted)throw new Error("AI request aborted");H.ok&&H.content&&(u=H.content.trim())}!u&&!e?.signal?.aborted&&(u=await Ne(s,e?.signal))}catch(s){if(e?.signal?.aborted)throw s}if(e?.signal?.aborted)throw new Error("AI request aborted");u||(u=g>=90?"全库数据架构基本健康，仅有少量零星空壳或历史分叉，处置后即可达到极简纯净状态。":"检测到多端同步分叉或部分误建空壳，建议优先一键清理 0 字空壳，并对冲突文档执行增量合并。");let R=`
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
                <div style="font-size:24px;font-weight:800;color:${g>=85?"#10b981":g>=70?"#f59e0b":"#ef4444"};">
                    ${g}<span style="font-size:12px;font-weight:600;opacity:.8;">/100分</span>
                </div>
                <div style="flex:1;font-size:11.5px;color:var(--lv-lp-text);line-height:1.5;">
                    <strong>AI 参谋综述：</strong>${v(u)}
                </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;font-size:10.5px;">
                ${y.map(s=>`<span style="padding:2px 8px;border-radius:5px;background:rgba(37,99,235,0.08);color:var(--lv-lp-accent,#2563eb);border:1px solid var(--lv-lp-border);">💡 ${v(s)}</span>`).join("")}
            </div>
        `;return{score:g,level:f,summaryHtml:R,recommendations:y}},async saveAuditReportToHub(n){try{let e=new x,a=`${e.getFullYear()}${String(e.getMonth()+1).padStart(2,"0")}${String(e.getDate()).padStart(2,"0")}`,o=`${String(e.getHours()).padStart(2,"0")}${String(e.getMinutes()).padStart(2,"0")}${String(e.getSeconds()).padStart(2,"0")}`,r=`对账审计报告-${a}-${o}`,l=((await $("/api/notebook/lsNotebooks",{}))?.data?.notebooks||[]).find(p=>!p.closed&&/^(🐴\s*)?小驴(生态|空间|笔记本)/.test(p.name));if(!l?.id)return{ok:!1};let c=await $("/api/filetree/createDocWithMd",{notebook:l.id,path:`/99-生态杂项/${r}`,markdown:n});if(c.code===0&&c.data)return{ok:!0,path:`/99-生态杂项/${r}`,docId:String(c.data)}}catch{}return{ok:!1}},async verifyDocStrictlyEmpty(n){let e=a=>({ok:!1,verifiedEmpty:!1,id:n,box:"",hpath:"",title:"",ial:"",updated:"",length:-1,pendingBlocksCount:-1,totalChildBlocksCount:-1,childDocsCount:-1,reason:a});if(!n)return e("empty_doc_id");try{let a=await $("/api/query/sql",{stmt:`SELECT id, box, hpath, content, ial, length, updated FROM blocks WHERE id='${Q(n)}' AND type='d' LIMIT 1`});if(!a||a.code!==0||!Array.isArray(a.data)||!a.data[0])return e("doc_not_found");let o=a.data[0],r=String(o.box||"").trim(),i=vt(String(o.hpath||""));if(!r||!i||i==="/")return e("ambiguous_root_metadata");let l=String(o.content||"").trim(),c=typeof o.ial=="string"?o.ial:JSON.stringify(o.ial||""),p=String(o.updated||""),g=ut(o.length);if(g===null)return e("invalid_length");let f=await $("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${Q(n)}' AND type IN ('p','h','i','b','c') AND length(content) > 0 LIMIT 1`}),y=f?.code===0&&Array.isArray(f.data)?ut(f.data[0]?.cnt):null;if(y===null)return e("invalid_pending_count");let u=await $("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${Q(n)}' AND id != '${Q(n)}' AND type != 'd'`}),R=u?.code===0&&Array.isArray(u.data)?ut(u.data[0]?.cnt):null;if(R===null)return e("invalid_child_block_count");let s=await $("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE type='d' AND box='${Q(r)}' AND hpath LIKE '${Q(i)}/%' AND id != '${Q(n)}'`}),k=s?.code===0&&Array.isArray(s.data)?ut(s.data[0]?.cnt):null;if(k===null)return e("invalid_child_doc_count");let H=g===0&&y===0&&R===0&&k===0;return{ok:!0,verifiedEmpty:H,id:n,box:r,hpath:i,title:l,ial:c,updated:p,length:g,pendingBlocksCount:y,totalChildBlocksCount:R,childDocsCount:k,reason:H?void 0:"non_empty_content_or_children"}}catch(a){return e(it(a,"verify_failed"))}},async previewSafeEmptyCleanup(){let n=new x().toISOString(),e=a=>({ok:!a,dryRun:!0,scannedAt:n,candidates:[],emptyDailyCount:0,emptyUntitledCount:0,duplicateLifeLogGroups:0,duplicateLifeLogDetails:[],...a?{error:a}:{}});try{let a=await pt().catch(()=>[]),o=new Map(a.map(S=>[S.id,S.name])),r=await gt().catch(()=>""),i=Qt(),l=await Xt(a.map(S=>S.id)),c=new Set(["%/daily note/%","%/日记/%","%/日记本/%","%/journal/%","%/diary/%"]);for(let S of l.values())S&&S!=="/"&&c.add(`${S}/%`);let p=Array.from(c).map(S=>`hpath LIKE '${Q(S)}'`).join(" OR "),g=await $("/api/query/sql",{stmt:`SELECT id, box, hpath, content, ial, length, updated FROM blocks WHERE type='d' AND length=0 AND (ial LIKE '%custom-dailynote-%' OR ${p}) ORDER BY updated DESC LIMIT 120`});if(!g||g.code!==0||!Array.isArray(g.data))return e(`查询空日记候选失败(code=${String(g?.code??"unknown")})`);let f=await $("/api/query/sql",{stmt:"SELECT id, box, hpath, content, ial, length, updated FROM blocks WHERE type='d' AND length=0 AND content IN ('未命名文档', '未命名', 'Untitled') ORDER BY updated DESC LIMIT 120"});if(!f||f.code!==0||!Array.isArray(f.data))return e(`查询空未命名文档失败(code=${String(f?.code??"unknown")})`);let y=new Set,u=[],R=[],s=g.data;for(let S of s){let m=String(S?.id||"").trim(),E=String(S?.box||"").trim(),I=vt(String(S?.hpath||"")),Z=typeof S?.ial=="string"?S.ial:JSON.stringify(S?.ial||""),M=Zt(Z),N=M?`${M.slice(0,4)}-${M.slice(4,6)}-${M.slice(6,8)}`:"";E&&r&&E===r&&N===i&&R.push(m)}for(let S of s){let m=String(S?.id||"").trim();if(!m||y.has(m))continue;let E=String(S?.box||"").trim(),I=vt(String(S?.hpath||"")),Z=typeof S?.ial=="string"?S.ial:JSON.stringify(S?.ial||""),M=Zt(Z),N=M?`${M.slice(0,4)}-${M.slice(4,6)}-${M.slice(6,8)}`:I.match(/(\d{4}-\d{2}-\d{2})/)?.[1]||"",P=l.get(E)||"";if(!(!!M||!!N&&ve(I,P))||E&&r&&E===r&&N===i&&R.length<=1)continue;let et=await this.verifyDocStrictlyEmpty(m);!et.ok||!et.verifiedEmpty||(y.add(m),u.push({id:m,box:et.box,boxName:o.get(et.box)||"未知笔记本",hpath:et.hpath,title:et.title||N||"空日记",kind:"empty_daily",date:N||void 0,updated:et.updated,verifiedEmpty:!0,length:et.length,pendingBlocksCount:et.pendingBlocksCount,totalChildBlocksCount:et.totalChildBlocksCount,childDocsCount:et.childDocsCount}))}for(let S of f.data){let m=String(S?.id||"").trim();if(!m||y.has(m))continue;let E=await this.verifyDocStrictlyEmpty(m);!E.ok||!E.verifiedEmpty||(y.add(m),u.push({id:m,box:E.box,boxName:o.get(E.box)||"未知笔记本",hpath:E.hpath,title:E.title||"未命名文档",kind:"empty_untitled",updated:E.updated,verifiedEmpty:!0,length:E.length,pendingBlocksCount:E.pendingBlocksCount,totalChildBlocksCount:E.totalChildBlocksCount,childDocsCount:E.childDocsCount}))}let k=0,H=[];try{let S=await this.deduplicateDailyLifeLogs(void 0,!0);k=S.duplicateGroups||0,H=S.details||[]}catch{}return{ok:!0,dryRun:!0,scannedAt:n,candidates:u,emptyDailyCount:u.filter(S=>S.kind==="empty_daily").length,emptyUntitledCount:u.filter(S=>S.kind==="empty_untitled").length,duplicateLifeLogGroups:k,duplicateLifeLogDetails:H}}catch(a){return e(it(a,"预览扫描失败"))}},async executeSafeEmptyCleanup(n,e){let a=Array.from(new Set((Array.isArray(n)?n:[]).map(i=>String(i||"").trim()).filter(Boolean)));if(e?.confirmed!==!0)return{ok:!1,requiresConfirmation:!0,recycledIds:[],skippedIds:a,recycledCount:0,msg:"安全拦截：请先通过预览弹窗进行二次确认后再执行清理"};let o=[],r=[];for(let i of a){let l=await this.verifyDocStrictlyEmpty(i);if(!l.ok||!l.verifiedEmpty){r.push(i);continue}await this.safeRemoveDocToRecycle(i,l.box||void 0)?(o.push(i),l.hpath&&l.box&&await this.cleanEmptyParentDocTree(i,l.hpath,l.box)):r.push(i)}return{ok:!0,recycledIds:o,skippedIds:r,recycledCount:o.length,msg:o.length>0?`✓ 已将 ${o.length} 篇严格核验为空的文档移入废纸篓${r.length>0?`（${r.length} 篇已非空或跳过）`:""}`:"未清理任何文档（候选已非空或已被处理）"}}};function xe(){let n="doc-titles",e=[],a=[],o=[],r={removedCount:0,duplicateGroups:0,details:[]},i=[],l=[],c=null,p=[],g="",f=6,y="all",u=!0,R=!1,s=!1,k=!1,H=null,S=null,m=null,E=new Map,I=()=>{try{S?.abort()}catch{}S=null;try{m?.destroy()}catch{}m=null,k=!1},Z=()=>{for(let t of E.values()){try{t.ctrl?.abort()}catch{}try{t.handle?.destroy()}catch{}}E.clear()},M=Me();He({icon:"🧹",title:"全思源文档查重与对账治理",badgeHtml:'<span class="lv-qw-badge">全库级自愈中枢 v3.0</span>',onBeforeClose:()=>{I(),Z()},bodyHtml:`
            <div class="lv-conflict-top-bar" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                <div class="lv-reconcile-stats" style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">
                    <span class="lv-reconcile-stat-chip lv-stat-titles" title="全库检测到的同名文档组数">📑 同名文档: <b class="lv-stat-titles-val">...</b></span>
                    <span class="lv-reconcile-stat-chip lv-stat-empty" style="color:#ef4444;" title="内容为 0 字且无子文档的误建空壳">⚪ 0字空壳: <b class="lv-stat-empty-val">...</b></span>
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
        `,primaryLabel:"一键清理全库 0 字空壳",secondaryLabel:"重新检测",onSave:async(t,D,B)=>{if(B){ot();return}let U=t?.textContent||"一键安全治理";t&&(t.textContent="治理执行中…");try{if(n==="doc-titles"){let G=e.reduce((h,J)=>h+J.docs.filter(Y=>Y.id!==J.recommendedKeepId&&Y.length===0&&(Y.childCount||0)===0).length,0);if(G===0){j.capsule({source:"查重对账",message:"全库暂无可安全清理的 0 字空壳同名副本",duration:2500,level:"info",archive:!1}),t&&(t.textContent=U);return}if(!await Bt("🧹 0字空壳安全清理",`系统检测到全库共有 ${G} 篇 0 字且无子文档的误建空壳副本！

这些空壳通常因误触新建或大纲占位产生，清理后将移入废纸篓（可随时撤销还原），并完整保留已有正文的真身。

确认立即清理？`)){t&&(t.textContent=U);return}let O=await K.cleanAllEmptyShells(e);if(D(),typeof A<"u")try{A.dispatchEvent(new st("lv-dedup:reconciled",{detail:{mode:"doc-titles",count:O.cleanedCount,at:new x().toISOString()}}))}catch{}j.capsule({source:"文档查重",message:O.cleanedCount>0?`🧹 清理完成：已将 ${O.cleanedCount} 篇 0 字空壳副本移入废纸篓`:"全库文档名称唯一，无需清理",duration:3500,level:"success",archive:!1})}else if(n==="doc-blocks"){if(!M?.id){j.capsule({source:"段落排重",message:"未检测到活跃打开的文档",duration:2500,level:"warn",archive:!1});return}let G=await K.deduplicateDocBlocks(M.id,f);if(D(),typeof A<"u")try{A.dispatchEvent(new st("lv-dedup:reconciled",{detail:{mode:"doc-blocks",count:G.removedCount,at:new x().toISOString()}}))}catch{}j.capsule({source:"段落排重",message:G.removedCount>0?`🧹 清理完成：已从《${M.title}》剔除 ${G.removedCount} 处重复块！`:"当前文档内容唯一，无重复块",duration:3500,level:"success",archive:!1})}else if(n==="sync-conflict"){let G=0;for(let J of o)await K.safeRemoveDocToRecycle(J.id,J.box)&&G++;let X=await K.deduplicateDailyLifeLogs(void 0,!1),O=0;for(let J of i)if(J.docIds.length>1){let Y=J.docIds.slice(1);for(let dt of Y){let z=J.docs?.find(_=>_.id===dt);await K.safeRemoveDocToRecycle(dt,z?.box)&&O++}}D();let h=G+X.removedCount+O;if(typeof A<"u")try{A.dispatchEvent(new st("lv-dedup:reconciled",{detail:{mode:"sync-conflict",count:h,at:new x().toISOString()}}))}catch{}j.capsule({source:"对账治理",message:h>0?`🧹 治理完成：已清理 ${G} 篇冲突分叉、${X.removedCount} 条重复流水、${O} 篇冗余剪藏！`:"全库同步与记事状态极佳，无冗余数据！",duration:3800,level:"success",archive:!1})}else D()}catch{t&&(t.textContent=U),j.capsule({source:"查重对账",message:"去重执行异常，请稍后重试",duration:2500,level:"error",archive:!1})}}});let N=typeof L<"u"?L.getElementById("lv-quick-workspace-mask"):null,P=N?.querySelector(".lv-qw-card");P&&(P.style.width="min(1060px, 96vw)",P.style.maxWidth="1060px");let F=N?.querySelector(".lv-conflict-tab-view"),et=N?.querySelector(".lv-qw-btn-primary"),xt=N?.querySelector(".lv-ai-health-container"),Ht=()=>{let t=N?.querySelector(".lv-dup-badge-titles"),D=N?.querySelector(".lv-dup-badge-blocks"),B=N?.querySelector(".lv-dup-badge-conflicts"),U=N?.querySelector(".lv-dup-badge-whitelist"),G=zt(),X=e.filter(z=>!z.isBenign&&!z.isIgnored).length;t&&(t.textContent=String(X)),D&&(D.textContent=String(p.length)),B&&(B.textContent=String(o.length+r.duplicateGroups+i.length+l.length)),U&&(U.textContent=String(G.size));let O=e.reduce((z,_)=>z+_.docs.filter(ft=>ft.id!==_.recommendedKeepId&&ft.length===0&&(ft.childCount||0)===0).length,0),h=N?.querySelector(".lv-stat-titles-val"),J=N?.querySelector(".lv-stat-empty-val"),Y=N?.querySelector(".lv-stat-conflicts-val"),dt=N?.querySelector(".lv-stat-orphans-val");if(h&&(h.textContent=`${e.length}组`),J&&(J.textContent=`${O}篇`),Y&&(Y.textContent=`${o.length}篇`),dt&&(dt.textContent=`${l.length}篇`),et)if(n==="doc-titles")et.textContent=O>0?`🧹 一键清理全库 0 字空壳 (${O}篇)`:"全库同名状态受控";else if(n==="sync-conflict"){let z=o.length>0||r.duplicateGroups>0||i.length>0;et.textContent=z?"一键安全治理清洗":"同步状态极佳"}else n==="doc-blocks"?et.textContent=p.length>0?`清理当前文档 ${p.length} 组重复`:"文档内容健康":et.textContent="完成"},ht=()=>{if(xt){if(!s){xt.style.display="none";return}if(xt.style.display="block",k){(!m||m.element?.parentElement!==xt)&&(m?.destroy(),m=at(xt,{scenario:"doc-judge",compact:!0,title:"🤖 AI 全库文档架构健康度诊断中",cancelLabel:"⏹ 取消诊断",signal:S?.signal,onCancel:()=>{I(),s=!1,ht()}}));return}m?.destroy(),m=null,H&&(xt.innerHTML=`
                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px;">
                    <div style="display:flex;align-items:center;gap:6px;">
                        <span style="font-weight:700;color:#7c3aed;">🤖 全库对账健康度 AI 诊断简报</span>
                        <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(124,58,237,0.1);color:#7c3aed;font-weight:600;">双引擎参谋</span>
                    </div>
                    <button type="button" class="lv-qw-tag-chip lv-close-health-btn" style="padding:1px 6px;font-size:10px;">收起</button>
                </div>
                ${H.summaryHtml}
            `)}},ct=()=>{if(F)if(Z(),Ht(),ht(),N?.querySelectorAll(".lv-conflict-tab").forEach(t=>{t.classList.toggle("active",t.getAttribute("data-tab")===n)}),n==="doc-titles"){if(e.length===0){F.innerHTML='<div style="text-align:center;padding:36px 16px;color:#10b981;font-weight:600;">🎉 全库检测通过：全库所有文档标题唯一，无任何同名重复分叉！</div>';return}let t=g.trim().toLowerCase(),D=e;t&&(D=D.filter(h=>h.title.toLowerCase().includes(t)||h.docs.some(J=>J.hpath.toLowerCase().includes(t)))),R||(D=D.filter(h=>!h.isIgnored)),u&&(D=D.filter(h=>!h.isBenign)),y==="empty"?D=D.filter(h=>h.hasEmptyShell):y==="fork"&&(D=D.filter(h=>h.isSuspectedFork));let B=e.filter(h=>h.isBenign).length,U=e.filter(h=>h.hasEmptyShell).length,G=e.filter(h=>h.isSuspectedFork&&!h.isBenign).length,X=e.filter(h=>h.isIgnored).length;a=D,F.innerHTML=`
                <div style="display:flex;gap:6px;margin-bottom:6px;align-items:center;flex-wrap:wrap;">
                    <input type="search" class="lv-dup-search-input" placeholder="🔍 快速过滤同名文档（输入标题或路径关键字）…" value="${v(g)}" style="flex:1;min-width:200px;box-sizing:border-box;padding:6px 10px;border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));background:var(--lv-lp-card-bg,#fff);font-size:11.5px;color:var(--lv-lp-text,#0f172a);outline:none;">
                    <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
                        <button type="button" class="lv-reconcile-filter-chip ${y==="all"?"active":""}" data-cat="all">全部 (${e.length})</button>
                        <button type="button" class="lv-reconcile-filter-chip ${y==="empty"?"active":""}" data-cat="empty" style="${U>0?"color:#ef4444;":""}">⚪ 仅看含空壳 (${U})</button>
                        <button type="button" class="lv-reconcile-filter-chip ${y==="fork"?"active":""}" data-cat="fork" style="${G>0?"color:#d97706;":""}">⚠️ 仅看疑似分叉 (${G})</button>
                        <button type="button" class="lv-qw-tag-chip lv-toggle-benign-filter-btn" style="padding:4px 9px;font-size:11px;white-space:nowrap;${u?"background:rgba(16,185,129,0.14);color:var(--lv-lp-success,#059669);border-color:rgba(16,185,129,0.3);font-weight:700;":""}" title="点击切换是否隐藏月份（如11月）、年份（如2024）等合法同名结构">🟢 ${u?`已排除 ${B} 组时间/结构同名`:"显示全部 (含月份/年份)"}</button>
                        ${X>0?`<button type="button" class="lv-qw-tag-chip lv-toggle-ignored-filter-btn" style="padding:4px 9px;font-size:11px;${R?"background:var(--lv-lp-accent-soft,rgba(37,99,235,0.12));color:var(--lv-lp-accent,#2563eb);font-weight:700;":""}">🛡️ ${R?"已显示白名单":`查看已忽略 (${X})`}</button>`:""}
                    </div>
                </div>
                <div class="lv-restore-warn" style="font-size:11px;margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                    <div>
                        全库共发现 <strong>${e.length}</strong> 组同名文档${B>0&&u?`（已智能保护并隐去 <strong>${B}</strong> 组月份/年份/章节结构名）`:""}。系统支持充分内容比对与增量合并，独立主题请勿误删。
                    </div>
                    <div style="font-size:10.5px;opacity:.8;">
                        💡 提示：点击【⚖️ 双栏对比】或【🤖 AI 研判】可一键采纳合并/改名建议
                    </div>
                </div>
                ${D.length===0?`
                    <div style="text-align:center;padding:28px;color:var(--lv-lp-text-sub,#64748b);">当前筛选视图下无匹配的疑似重复同名文档</div>
                `:D.map((h,J)=>{let Y=`g_${J}_`+v(h.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_").slice(0,32),dt=h.docs.filter(z=>z.id!==h.recommendedKeepId&&z.length===0&&(z.childCount||0)===0);return`
                        <div style="padding:9px 12px;border-radius:9px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.1));display:flex;flex-direction:column;gap:7px;">
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                                <div style="display:flex;align-items:center;gap:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:200px;">
                                    <span style="font-weight:700;font-size:12.5px;color:var(--lv-lp-text);">《${v(h.title)}》</span>
                                    <span style="font-size:10px;opacity:.75;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft);color:var(--lv-lp-accent);">${h.count} 篇同名</span>
                                    ${h.isBenign?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.14);color:var(--lv-lp-success,#059669);font-weight:600;">🟢 时间/结构目录（合法同名）</span>':""}
                                    ${h.hasSameHPathCollision?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(239,68,68,0.14);color:#ef4444;font-weight:700;">⚠️ 同路径目录碰撞</span>':""}
                                    ${h.isContentDivergent?`<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(245,158,11,0.14);color:var(--lv-lp-warn,#d97706);font-weight:600;" title="${v(h.divergenceReason||"")}">💡 路径/内容独立 (建议保留两者)</span>`:""}
                                    ${h.hasEmptyShell?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(239,68,68,0.12);color:#ef4444;font-weight:600;">⚪ 含 0 字空壳</span>':""}
                                    ${h.isSuspectedFork?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(217,119,6,0.14);color:var(--lv-lp-warn,#d97706);font-weight:600;">⚠️ 疑似版本分叉</span>':""}
                                    ${h.isIgnored?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(148,163,184,0.16);color:var(--lv-lp-text-sub,#64748b);font-weight:600;">🛡️ 已加白名单</span>':""}
                                </div>
                                <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;flex-wrap:wrap;">
                                    <button type="button" class="lv-qw-tag-chip lv-group-diff-btn" data-group-index="${J}" data-drawer-id="${Y}" data-group-title="${v(h.title)}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);">⚖️ 双栏对比</button>
                                    <button type="button" class="lv-qw-tag-chip lv-group-ai-judge-btn" data-group-index="${J}" data-drawer-id="${Y}" data-group-title="${v(h.title)}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-ai,#7c3aed);background:rgba(124,58,237,0.1);border:1px solid rgba(124,58,237,0.28);font-weight:700;" title="调动 AI 深入分析语义关系并给出可一键采纳的处置方案">🤖 AI 研判</button>
                                    ${h.isIgnored?`
                                        <button type="button" class="lv-qw-tag-chip lv-toggle-whitelist-group-btn" data-group-index="${J}" data-group-title="${v(h.title)}" data-action="remove" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">↩️ 移出白名单</button>
                                    `:`
                                        <button type="button" class="lv-qw-tag-chip lv-toggle-whitelist-group-btn" data-group-index="${J}" data-group-title="${v(h.title)}" data-action="add" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);" title="将本组加入白名单，后续体检不再提示同名">🛡️ 保持现状(忽略)</button>
                                    `}
                                    ${dt.length>0?`
                                        <button type="button" class="lv-qw-tag-chip lv-clean-group-empty-btn" data-group-index="${J}" data-group-title="${v(h.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);font-weight:700;">⚪ 清理本组空壳</button>
                                    `:""}
                                    ${!h.isBenign||h.hasSameHPathCollision?`<button type="button" class="lv-qw-tag-chip lv-group-recycle-btn" data-group-index="${J}" data-group-title="${v(h.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);">🧹 清理本组副本</button>`:""}
                                </div>
                            </div>
                            <div class="lv-diff-drawer-${Y}" style="display:none;padding:10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px dashed var(--lv-lp-accent);font-size:11px;"></div>
                            <div class="lv-ai-drawer-${Y}" style="display:none;padding:10px 12px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid rgba(124,58,237,0.3);font-size:11px;box-shadow:0 2px 10px rgba(124,58,237,0.06);"></div>
                            <div style="display:flex;flex-direction:column;gap:5px;">
                                ${h.docs.map(z=>{let _=z.id===h.recommendedKeepId,ft=z.length===0&&(z.childCount||0)===0;return`
                                        <div class="lv-doc-entry-row" data-doc-id="${z.id}" data-doc-box="${z.box}" style="display:flex;flex-direction:column;padding:6px 9px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid ${_&&!h.isBenign?"#10b981":"var(--lv-lp-border)"};font-size:11px;">
                                            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                                                <div style="flex:1 1 180px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                                                    ${h.isBenign?'<span style="color:var(--lv-lp-success,#059669);font-weight:600;margin-right:4px;">[📁 目录节点]</span>':_?'<span style="color:#10b981;font-weight:700;margin-right:4px;">[🌟 推荐真身]</span>':'<span style="color:var(--lv-lp-text-sub,#94a3b8);margin-right:4px;">[副本]</span>'}
                                                    <span style="opacity:.85;font-weight:600;" title="${v(z.hpath)}">${v(z.hpath||"/"+z.id)}</span>
                                                    <span style="opacity:.55;margin-left:6px;font-size:10.5px;">(${z.length} 字 · ${kt(z.updated)})</span>
                                                    ${ft?'<span style="font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(239,68,68,0.12);color:#ef4444;font-weight:700;margin-left:4px;" title="此文档内容为 0 字且无子文档，属于误建空壳">⚪ 0字空壳</span>':""}
                                                    ${(z.childCount||0)>0?`<span style="font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(245,158,11,0.14);color:var(--lv-lp-warn,#d97706);font-weight:600;margin-left:4px;" title="此文档下含有 ${z.childCount} 篇子文档，移入回收站将同时级联移动！">📁 含 ${z.childCount} 篇子文档</span>`:""}
                                                </div>
                                                <div style="display:flex;gap:4px;flex-wrap:wrap;max-width:100%;">
                                                    ${!_&&(!h.isBenign||h.hasSameHPathCollision)?`<button type="button" class="lv-qw-tag-chip lv-set-keep-btn" data-group-index="${J}" data-group-title="${v(h.title)}" data-doc-id="${z.id}" style="padding:2px 6px;font-size:10px;color:var(--lv-lp-accent);">设为真身</button>`:""}
                                                    <button type="button" class="lv-qw-tag-chip lv-rename-doc-btn" data-doc-id="${z.id}" data-doc-box="${z.box}" data-doc-title="${v(h.title)}" style="padding:2px 6px;font-size:10px;color:var(--lv-lp-text-sub,#64748b);" title="重命名此文档标题以消除同名混淆">✏️ 改名</button>
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-snippet-btn" data-doc-id="${z.id}" style="padding:2px 7px;font-size:10.5px;">👁 摘要</button>
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${z.id}" style="padding:2px 7px;font-size:10.5px;">打开</button>
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${z.id}" data-doc-box="${z.box}" style="padding:2px 6px;font-size:11px;" title="思源原生菜单 (右键/重命名/移动/历史/导出)">⋯</button>
                                                    ${!h.isBenign||h.hasSameHPathCollision?`<button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${z.id}" data-doc-box="${z.box}" data-child-count="${z.childCount||0}" data-doc-title="${v(h.title)}" style="padding:2px 7px;font-size:10.5px;color:#ef4444;">移入回收站</button>`:""}
                                                </div>
                                            </div>
                                            <div class="lv-snippet-drawer-${z.id}" style="display:none;margin-top:5px;padding:5px 8px;border-radius:4px;background:var(--lv-lp-panel-bg,rgba(148,163,184,0.08));font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);border-left:2px solid var(--lv-lp-accent);word-break:break-all;"></div>
                                        </div>
                                    `}).join("")}
                            </div>
                        </div>
                    `}).join("")}
            `;let O=F.querySelector(".lv-dup-search-input");if(O){let h=!1,J=()=>{g=O.value,ct();let Y=F.querySelector(".lv-dup-search-input");Y&&(Y.focus(),Y.setSelectionRange(Y.value.length,Y.value.length))};O.addEventListener("compositionstart",()=>{h=!0}),O.addEventListener("compositionend",()=>{h=!1,J()}),O.addEventListener("input",()=>{h||J()})}}else if(n==="sync-conflict")F.innerHTML=`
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
                            ${o.map(t=>{let D=Mt.judgeConflictPair(t);return`
                                <div class="lv-doc-entry-row" data-doc-id="${t.id}" data-doc-box="${t.box}" style="display:flex;flex-direction:column;gap:4px;padding:6px 9px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid rgba(239,68,68,0.25);font-size:11px;">
                                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                                        <div style="flex:1 1 180px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                                            <span style="color:#ef4444;font-weight:700;">[⚡ 冲突版]</span>
                                            <span style="opacity:.85;font-weight:600;" title="${v(t.title)}">${v(t.title)}</span>
                                            <span style="opacity:.5;margin-left:6px;font-size:10.5px;">(${t.length||0} 字 · ${kt(t.updated)})</span>
                                        </div>
                                        <div style="display:flex;gap:4px;flex-wrap:wrap;max-width:100%;">
                                            ${t.baseDocId?`
                                                <button type="button" class="lv-qw-tag-chip lv-conflict-merge-btn" data-conflict-id="${t.id}" data-base-id="${t.baseDocId}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">🔄 增量合并进原件</button>
                                            `:""}
                                            <button type="button" class="lv-qw-tag-chip lv-conflict-rename-btn" data-doc-id="${t.id}" data-doc-box="${t.box}" data-suggested-title="${v(D.suggestedTitle)}" style="padding:2px 7px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">✏️ 规范改名</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${t.id}" style="padding:2px 7px;font-size:10.5px;">打开对比</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${t.id}" data-doc-box="${t.box}" style="padding:2px 6px;font-size:11px;" title="思源原生菜单">⋯</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${t.id}" data-doc-box="${t.box}" style="padding:2px 7px;font-size:10.5px;color:#ef4444;">移入回收站</button>
                                        </div>
                                    </div>
                                    ${t.baseDocId?`
                                        <div style="font-size:10.5px;padding:3px 6px;border-radius:4px;background:rgba(16,185,129,0.08);color:var(--lv-lp-success,#059669);display:flex;align-items:center;gap:6px;">
                                            <span>✓ 已匹配原件真身：《${v(t.baseDocTitle||"")}》(${t.baseDocLength||0}字 · \`${v(t.baseDocHPath||"")}\`)</span>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${t.baseDocId}" style="padding:1px 5px;font-size:9.5px;">打开原件</button>
                                        </div>
                                    `:`
                                        <div style="font-size:10px;color:var(--lv-lp-text-sub);">ℹ️ 全库未检索到同名原件文档（可能已被移动或改名），建议人工查阅</div>
                                    `}
                                    <div style="font-size:10px;padding:3px 6px;border-radius:4px;background:rgba(124,58,237,0.08);color:var(--lv-lp-ai,#7c3aed);">
                                        🤖 <strong>AI 参谋建议：</strong>${v(D.recommendation)}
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
                            ${l.map(t=>{let D=Mt.judgeOrphanDailyNote(t);return`
                                <div style="display:flex;flex-direction:column;gap:4px;padding:6px 8px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid rgba(245,158,11,0.25);font-size:11px;">
                                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                                        <div style="display:flex;align-items:center;gap:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 160px;min-width:0;">
                                            <span style="font-weight:700;color:var(--lv-lp-warn,#d97706);">📅 ${v(t.date)}</span>
                                            <span style="font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(148,163,184,0.16);color:var(--lv-lp-text-sub,#64748b);">${v(t.boxName)}</span>
                                            ${t.isEmpty?'<span style="font-size:10px;color:var(--lv-lp-text-sub,#94a3b8);">(0字空占位)</span>':`<span style="font-size:10px;color:var(--lv-lp-success,#059669);font-weight:600;">(含 ${t.pendingBlocksCount||1} 笔流水 · ${t.length}字)</span>`}
                                        </div>
                                        <div style="display:flex;gap:4px;flex-wrap:wrap;max-width:100%;">
                                            <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${t.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                            <button type="button" class="lv-qw-tag-chip lv-merge-orphan-daily-btn" data-orphan-id="${t.id}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">${t.isEmpty?"🧹 清理空占位":"🔄 一键合并进主日记"}</button>
                                        </div>
                                    </div>
                                    <div style="font-size:10.5px;color:var(--lv-lp-text-sub);background:var(--lv-lp-panel-bg,rgba(148,163,184,0.06));padding:4px 6px;border-radius:4px;word-break:break-all;">
                                        ${v(t.snippet)}
                                    </div>
                                    <div style="font-size:10px;padding:3px 6px;border-radius:4px;background:rgba(124,58,237,0.08);color:var(--lv-lp-ai,#7c3aed);">
                                        🤖 <strong>AI 参谋建议：</strong>${v(D.recommendation)}
                                    </div>
                                    <div style="font-size:10px;color:${t.mainDocId?"#10b981":"#64748b"};display:flex;align-items:center;gap:4px;">
                                        ${t.mainDocId?`✓ 对应主日记已就绪 (${t.mainDocLength||0}字)`:"ℹ️ 主日记尚未生成（合并时将自动初始化主日记）"}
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
                            <span style="font-weight:600;color:${r.duplicateGroups>0?"#f59e0b":"#10b981"};">${r.duplicateGroups>0?`⚠️ 发现 ${r.duplicateGroups} 组重复`:"✓ 无重复"}</span>
                            ${r.duplicateGroups>0?'<button type="button" class="lv-qw-tag-chip lv-clean-lifelog-btn" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);">🧹 清洗重复流水</button>':""}
                        </div>
                    </div>
                    <div style="font-size:11px;color:var(--lv-lp-text-sub);word-break:break-word;">${r.duplicateGroups>0?`重复流水：${v(r.details.join("；"))}`:"今日日记各端记事顺序唯一，无时间戳或内容重复块。"}</div>
                </div>
                <div style="padding:10px 12px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                        <strong>4. 读库重复网页剪藏 (Duplicate Clips)</strong>
                        <span style="font-weight:600;color:${i.length>0?"#f59e0b":"#10b981"};">${i.length>0?`⚠️ 发现 ${i.length} 组重复`:"✓ 无重复"}</span>
                    </div>
                    ${i.length===0?`
                        <div style="font-size:11px;color:#10b981;">✓ 读库文章 URL 指纹唯一，无多端重复剪藏收录。</div>
                    `:`
                        <div style="display:flex;flex-direction:column;gap:4px;max-height:160px;overflow-y:auto;">
                            ${i.map(t=>`
                                <div style="display:flex;flex-direction:column;gap:4px;padding:6px 8px;border-radius:5px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border);font-size:11px;">
                                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                                        <span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 180px;min-width:0;" title="${v(t.url)}">🌐 ${v(t.url)}</span>
                                        <button type="button" class="lv-qw-tag-chip lv-recycle-clip-group-btn" data-clip-url="${v(t.url)}" style="padding:2px 7px;font-size:10px;color:#ef4444;">清理冗余剪藏</button>
                                    </div>
                                    <div style="display:flex;flex-direction:column;gap:2px;">
                                        ${(t.docs||[]).map((D,B)=>`
                                            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;padding:2px 6px;border-radius:4px;background:rgba(15,23,42,0.02);font-size:10.5px;">
                                                <span style="opacity:.85;min-width:0;word-break:break-word;">${B===0?"[🌟 推荐保留] ":"[副本] "}《${v(D.title)}》</span>
                                                <div style="display:flex;gap:4px;flex-wrap:wrap;">
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${D.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                                    ${B>0?`<button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${D.id}" data-doc-box="${D.box}" style="padding:1px 5px;font-size:10px;color:#ef4444;">移入回收站</button>`:""}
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
                            <span style="font-weight:600;color:${(c?.candidates?.length||0)>0?"#f59e0b":"#10b981"};">${(c?.candidates?.length||0)>0?`⚠️ 预览 ${c.candidates.length} 篇空占位`:"✓ 无空占位文档"}</span>
                            ${(c?.candidates?.length||0)>0?`<button type="button" class="lv-qw-tag-chip lv-safe-empty-cleanup-btn" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.28);font-weight:700;">🧹 二次确认清理 (${c.candidates.length})</button>`:""}
                        </div>
                    </div>
                    ${!c||c.candidates.length===0?`
                        <div style="font-size:11px;color:#10b981;">✓ 全库无严格核验为空的孤立空日记或未命名空文档。</div>
                    `:`
                        <div style="display:flex;flex-direction:column;gap:4px;max-height:160px;overflow-y:auto;">
                            ${c.candidates.map(t=>`
                                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;padding:4px 8px;border-radius:5px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border);font-size:11px;gap:6px;">
                                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 180px;min-width:0;" title="${v(t.hpath)}">${t.kind==="empty_daily"?"📅 [空日记]":"📄 [未命名]"} 《${v(t.title)}》 · <small style="opacity:.75;">${v(t.boxName)}</small></span>
                                    <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
                                        <span style="font-size:10px;color:#10b981;">0字·0块·0子文档</span>
                                        <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${t.id}" style="padding:1px 5px;font-size:10px;">查看</button>
                                    </div>
                                </div>
                            `).join("")}
                        </div>
                    `}
                </div>
            `;else if(n==="doc-blocks"){if(!M?.id){F.innerHTML=`
                    <div style="text-align:center;padding:36px 16px;color:var(--lv-lp-text-sub,#64748b);">
                        💡 请先在思源笔记中打开需要排重的长文档，然后再次点击查重对账。<br>
                        <span style="font-size:11px;opacity:.75;margin-top:6px;display:inline-block;">支持扫描长文内重复粘贴的段落、列表、代码块并一键保留首块。</span>
                    </div>
                `;return}if(p.length===0){F.innerHTML=`
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;">
                        <span style="color:var(--lv-lp-text-sub);">排重敏感度：</span>
                        <div style="display:flex;gap:4px;">
                            <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${f===6?"active":""}" data-len="6" style="padding:2px 7px;font-size:10.5px;${f===6?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥6字 (默认)</button>
                            <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${f===15?"active":""}" data-len="15" style="padding:2px 7px;font-size:10.5px;${f===15?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥15字 (长句)</button>
                            <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${f===30?"active":""}" data-len="30" style="padding:2px 7px;font-size:10.5px;${f===30?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥30字 (段落)</button>
                        </div>
                    </div>
                    <div style="padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);margin-bottom:8px;">
                        当前聚焦文档：<strong>《${v(M.title)}》</strong>
                    </div>
                    <div style="text-align:center;padding:28px 16px;color:#10b981;font-weight:600;">
                        🎉 文档内容健康度极佳！未检测到任何重复粘贴的段落或列表块（阈值 ≥${f}字）。
                    </div>
                `;return}F.innerHTML=`
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;">
                    <span style="color:var(--lv-lp-text-sub);">排重敏感度：</span>
                    <div style="display:flex;gap:4px;">
                        <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${f===6?"active":""}" data-len="6" style="padding:2px 7px;font-size:10.5px;${f===6?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥6字 (默认)</button>
                        <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${f===15?"active":""}" data-len="15" style="padding:2px 7px;font-size:10.5px;${f===15?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥15字 (长句)</button>
                        <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${f===30?"active":""}" data-len="30" style="padding:2px 7px;font-size:10.5px;${f===30?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥30字 (段落)</button>
                    </div>
                </div>
                <div style="padding:8px 12px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11.5px;">
                    目标文档：<strong>《${v(M.title)}》</strong> · 发现 <strong>${p.length}</strong> 组重复块（预计可精简 <strong>${p.reduce((t,D)=>t+(D.blockIds.length-1),0)}</strong> 处冗余，约 <strong>${p.reduce((t,D)=>t+(D.blockIds.length-1)*D.content.length,0)}</strong> 字）：
                </div>
                ${p.map(t=>`
                    <div style="padding:8px 10px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;display:flex;flex-direction:column;gap:5px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                            <span style="color:var(--lv-lp-accent);font-weight:600;">${At(t.type)} · 重复出现 ${t.count} 次</span>
                            <div style="display:flex;gap:4px;flex-wrap:wrap;">
                                <button type="button" class="lv-qw-tag-chip lv-block-single-dedup-btn" data-block-ids="${t.blockIds.join(",")}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent);">🧹 单组排重</button>
                                <button type="button" class="lv-qw-tag-chip lv-block-locate-btn" data-block-id="${t.blockIds[0]}" data-root-id="${M.id}" style="padding:2px 7px;font-size:10.5px;">定位高亮</button>
                            </div>
                        </div>
                        <div style="background:var(--lv-lp-card-bg);padding:6px 8px;border-radius:5px;border:1px solid var(--lv-lp-border);word-break:break-all;color:var(--lv-lp-text);font-family:monospace;font-size:10.5px;">
                            ${v(t.content.slice(0,160))}${t.content.length>160?"…":""}
                        </div>
                    </div>
                `).join("")}
            `}else{let t=Array.from(zt());F.innerHTML=`
                <div class="lv-restore-warn" style="font-size:11px;margin-bottom:8px;">
                    🛡️ 白名单中的同名文档组在全库体检中将保持现状并自动隐去，避免反复打扰。您可随时按需将其移出白名单恢复日常审计。
                </div>
                ${t.length===0?`
                    <div style="text-align:center;padding:36px 16px;color:var(--lv-lp-text-sub,#64748b);">
                        暂无白名单记录。在「全库同名文档」列表中点击【🛡️ 保持现状(忽略)】可将合法同名项加入此处。
                    </div>
                `:`
                    <div style="display:flex;flex-direction:column;gap:6px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;padding:4px 0;">
                            <span style="font-size:11.5px;font-weight:600;">当前已忽略同名文档 (${t.length} 个标题)：</span>
                            <button type="button" class="lv-qw-tag-chip lv-clear-whitelist-btn" style="padding:2px 8px;font-size:10.5px;color:#ef4444;">清空白名单</button>
                        </div>
                        ${t.map(D=>`
                            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;">
                                <div style="display:flex;align-items:center;gap:6px;flex:1 1 160px;min-width:0;flex-wrap:wrap;">
                                    <span style="color:#059669;font-weight:700;">🛡️ 《${v(D)}》</span>
                                    <span style="font-size:10px;color:var(--lv-lp-text-sub);">已设为免打扰</span>
                                </div>
                                <button type="button" class="lv-qw-tag-chip lv-whitelist-remove-item-btn" data-title="${v(D)}" style="padding:2px 7px;font-size:10px;color:#64748b;">移出白名单</button>
                            </div>
                        `).join("")}
                    </div>
                `}
            `}},ot=async()=>{if(F){F.innerHTML='<div style="text-align:center;padding:32px;color:var(--lv-lp-accent);">🔍 正在全景分析思源全库文档与段落…</div>',e=await K.scanDuplicateDocTitles(),o=await K.scanConflictDocs();try{r=await K.deduplicateDailyLifeLogs(void 0,!0)}catch{r={removedCount:0,duplicateGroups:0,details:[]}}i=await K.findDuplicateClips();try{l=await K.scanOrphanDailyNotes()}catch{l=[]}try{c=await K.previewSafeEmptyCleanup()}catch{c=null}M?.id&&(p=await K.scanDocDuplicateBlocks(M.id,f)),ct()}},yt=t=>{if(!t)return;let D=t.getAttribute("data-group-index");if(D!==null){let U=Number(D);if(!isNaN(U)&&U>=0&&U<a.length)return a[U]}let B=t.getAttribute("data-group-title");if(B)return a.find(U=>U.title===B)||e.find(U=>U.title===B)},wt=async(t,D,B,U)=>{let G=D.docs.find(_=>_.id===D.recommendedKeepId)||D.docs[0];if(!G){t.style.display="none";return}let X=D.docs.filter(_=>_.id!==G.id),O=(U?X.find(_=>_.id===U):null)||X[0]||D.docs[1]||G;t.innerHTML=`
            <div style="text-align:center;padding:16px;color:var(--lv-lp-accent,#2563eb);display:flex;align-items:center;justify-content:center;gap:6px;">
                <span>⏳</span>
                <span>正在块级拉取两篇文档正文并进行 LCS 差异对账比对…</span>
            </div>
        `;let[h,J]=await Promise.all([K.getDocContentBlocks(G.id,200),K.getDocContentBlocks(O.id,200)]),Y=ee(h,J),dt=a.indexOf(D),z=X.length>1?`
            <div style="display:flex;align-items:center;gap:4px;">
                <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">对比副本:</span>
                <select class="lv-diff-cand-select" data-group-index="${dt}" data-drawer-id="${B}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.15));padding:2px 6px;border-radius:4px;font-size:11px;color:var(--lv-lp-text,#0f172a);cursor:pointer;max-width:200px;">
                    ${X.map(_=>`<option value="${_.id}" ${_.id===O.id?"selected":""}>${v(_.hpath||_.id)} (${_.length}字)</option>`).join("")}
                </select>
            </div>
        `:"";t.innerHTML=`
            <div style="display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;padding-bottom:6px;border-bottom:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-weight:700;font-size:12px;color:var(--lv-lp-text);">⚖️ 《${v(D.title)}》 差异对账 (LCS 块级比对)</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(37,99,235,0.08);color:var(--lv-lp-accent,#2563eb);font-weight:600;">相似度: ${Y.similarityPercent}%</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.1);color:#059669;font-weight:600;">🟢 真身独有 ${Y.uniqueCountA} 块 (${Y.uniqueWordsA}字)</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(245,158,11,0.1);color:#d97706;font-weight:600;">🟠 副本独有 ${Y.uniqueCountB} 块 (${Y.uniqueWordsB}字)</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(15,23,42,0.05);color:var(--lv-lp-text-sub,#64748b);">⚪ 相同 ${Y.identicalCount} 块</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;">
                        ${z}
                        <button type="button" class="lv-qw-tag-chip lv-close-diff-drawer-btn" data-drawer-id="${B}" style="padding:1px 7px;font-size:10.5px;">收起</button>
                    </div>
                </div>

                <div class="lv-diff-grid">
                    <div style="padding:6px 8px;border-radius:6px;background:rgba(16,185,129,0.04);border:1px solid rgba(16,185,129,0.25);">
                        <div style="display:flex;align-items:center;justify-content:space-between;">
                            <strong style="color:#059669;font-size:11.5px;">🌟 推荐真身 (${G.length} 字 · ${h.length} 块)</strong>
                            <div style="display:flex;gap:4px;">
                                <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${G.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${G.id}" data-doc-box="${G.box}" style="padding:1px 5px;font-size:10px;" title="原生菜单">⋯</button>
                            </div>
                        </div>
                        <div style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px;" title="${v(G.hpath)}">${v(G.hpath||"/"+G.id)}</div>
                    </div>
                    <div style="padding:6px 8px;border-radius:6px;background:rgba(245,158,11,0.04);border:1px solid rgba(245,158,11,0.25);">
                        <div style="display:flex;align-items:center;justify-content:space-between;">
                            <strong style="color:#d97706;font-size:11.5px;">📑 候选副本 (${O.length} 字 · ${J.length} 块)</strong>
                            <div style="display:flex;gap:4px;">
                                <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${O.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${O.id}" data-doc-box="${O.box}" style="padding:1px 5px;font-size:10px;" title="原生菜单">⋯</button>
                            </div>
                        </div>
                        <div style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px;" title="${v(O.hpath)}">${v(O.hpath||"/"+O.id)}</div>
                    </div>
                </div>

                <div class="lv-diff-rows-container" style="max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;padding:6px;background:rgba(15,23,42,0.02);border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11px;">
                    ${Y.rows.length===0?`
                        <div style="text-align:center;padding:16px;color:var(--lv-lp-text-sub,#64748b);">两篇文档当前均暂无正文段落（或均为 0 字空壳）</div>
                    `:Y.rows.map(_=>_.type==="identical"?`
                                <div class="lv-diff-grid" style="padding:3px 6px;border-radius:4px;background:rgba(15,23,42,0.02);opacity:0.65;font-size:10.5px;">
                                    <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${v(_.blockA.content)}"><span style="color:#64748b;">[相同]</span> ${v(_.blockA.content)}</div>
                                    <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${v(_.blockB.content)}"><span style="color:#64748b;">[相同]</span> ${v(_.blockB.content)}</div>
                                </div>
                            `:_.type==="diff"?`
                                <div class="lv-diff-grid" style="padding:4px 6px;border-radius:4px;background:rgba(15,23,42,0.03);">
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(239,68,68,0.06);border-left:2px solid #ef4444;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#ef4444;font-weight:700;margin-bottom:2px;">真身原段 (${_.blockA.type})</div>
                                        ${_.blockA.diffHtml||v(_.blockA.content)}
                                    </div>
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(16,185,129,0.06);border-left:2px solid #10b981;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#059669;font-weight:700;margin-bottom:2px;">副本修改 (${_.blockB.type})</div>
                                        ${_.blockB.diffHtml||v(_.blockB.content)}
                                    </div>
                                </div>
                            `:_.type==="unique_a"?`
                                <div class="lv-diff-grid" style="padding:4px 6px;border-radius:4px;background:rgba(15,23,42,0.03);">
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(16,185,129,0.06);border-left:2px solid #10b981;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#059669;font-weight:700;margin-bottom:2px;">+ 仅真身含有 (${_.blockA.type})</div>
                                        ${v(_.blockA.content)}
                                    </div>
                                    <div style="padding:6px;color:var(--lv-lp-text-sub,#64748b);font-style:italic;opacity:0.4;display:flex;align-items:center;">(副本缺失此段)</div>
                                </div>
                            `:`
                                <div class="lv-diff-grid" style="padding:4px 6px;border-radius:4px;background:rgba(15,23,42,0.03);">
                                    <div style="padding:6px;color:var(--lv-lp-text-sub,#64748b);font-style:italic;opacity:0.4;display:flex;align-items:center;">(真身缺失此段)</div>
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(245,158,11,0.06);border-left:2px solid #d97706;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#d97706;font-weight:700;margin-bottom:2px;">+ 仅副本含有 (${_.blockB.type})</div>
                                        ${v(_.blockB.content)}
                                    </div>
                                </div>
                            `).join("")}
                </div>

                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:4px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));flex-wrap:wrap;gap:6px;">
                    <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">💡 快捷处置建议：若副本含独有内容，推荐【增量合并】；若属于冗余分叉，可直接【移入回收站】</span>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;">
                        <button type="button" class="lv-qw-tag-chip lv-merge-pair-btn" data-keep-id="${G.id}" data-candidate-id="${O.id}" data-candidate-box="${O.box}" style="padding:3px 10px;font-size:11px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">🔄 增量合并进真身</button>
                        <button type="button" class="lv-qw-tag-chip lv-set-keep-btn" data-group-index="${dt}" data-group-title="${v(D.title)}" data-doc-id="${O.id}" style="padding:3px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);">🔄 设为真身</button>
                        <button type="button" class="lv-qw-tag-chip lv-rename-doc-btn" data-doc-id="${O.id}" data-doc-box="${O.box}" data-doc-title="${v(D.title)}" style="padding:3px 8px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">✏️ 改名</button>
                        <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${O.id}" data-doc-box="${O.box}" data-child-count="${O.childCount||0}" data-doc-title="${v(D.title)}" style="padding:3px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.2);">🧹 移入回收站</button>
                    </div>
                </div>
            </div>
        `};N?.addEventListener("click",async t=>{let D=t.target?.closest(".lv-conflict-tab");if(D){t.stopPropagation(),q(6),n=D.getAttribute("data-tab")||"doc-titles",ct();return}let B=t.target?.closest(".lv-reconcile-filter-chip");if(B){t.stopPropagation(),q(4),y=B.getAttribute("data-cat")||"all",ct();return}if(t.target?.closest(".lv-ai-health-btn")){if(t.stopPropagation(),q(6),s=!s,!s&&k){I(),ht();return}if(s&&!H){I();let d=Lt();S=d,k=!0,ht(),K.aiSummarizeVaultHealth({dupDocGroups:e,conflictDocs:o,orphanDailyNotes:l,dupClips:i},{signal:d.signal}).then(w=>{d.signal.aborted||S!==d||!N?.isConnected||(S=null,m?.destroy(),m=null,H=w,k=!1,ht())}).catch(()=>{d.signal.aborted||S!==d||(I(),s=!1,ht())})}else ht();return}if(t.target?.closest(".lv-close-health-btn")){t.stopPropagation(),I(),s=!1,ht();return}let X=t.target?.closest(".lv-min-len-btn");if(X){t.stopPropagation(),q(6),f=Number(X.getAttribute("data-len"))||6,M?.id&&F&&(F.innerHTML=`<div style="text-align:center;padding:32px;color:var(--lv-lp-accent);">🔍 正在按敏感度 ≥${f}字 检索重复块…</div>`,K.scanDocDuplicateBlocks(M.id,f).then(d=>{p=d,ct()}));return}let O=t.target?.closest(".lv-doc-jump-btn");if(O){t.stopPropagation();let d=O.getAttribute("data-doc-id");d&&pe(d);return}let h=t.target?.closest(".lv-doc-recycle-btn");if(h){t.stopPropagation();let d=h.getAttribute("data-doc-id"),w=h.getAttribute("data-doc-box"),C=Number(h.getAttribute("data-child-count")||0);if(C>0&&typeof A<"u"){let T=h.getAttribute("data-doc-title")||"该文档";if(!await Bt("⚠️ 安全拦截告警",`文档《${T}》下含有 ${C} 篇子文档！
移入废纸篓将同时级联移动这 ${C} 篇子文档。

请确认是否仍要移入回收站？`))return}d&&(q(8),K.safeRemoveDocToRecycle(d,w||void 0).then(T=>{T&&(j.capsule({source:"查重对账",message:"✓ 冗余副本已移入废纸篓（可随时撤销还原）",duration:2500,level:"info",archive:!1}),ot())}));return}let J=t.target?.closest(".lv-set-keep-btn");if(J){t.stopPropagation(),q(4);let d=yt(J),w=J.getAttribute("data-doc-id");d&&w&&(d.recommendedKeepId=w,ct());return}let Y=t.target?.closest(".lv-rename-doc-btn");if(Y){t.stopPropagation(),q(4);let d=Y.getAttribute("data-doc-id"),w=Y.getAttribute("data-doc-box"),C=Y.getAttribute("data-doc-title")||"";if(d&&typeof A<"u"){let T=await ge("✏️ 文档区分改名",`请输入《${C}》的新标题（消除同名混淆）：`,`${C} (区分)`);if(T&&T.trim()&&T.trim()!==C){Y.disabled=!0,Y.textContent="改名中…";let V=await K.renameDoc(d,T.trim(),w||void 0);V.ok?(j.capsule({source:"对账改名",message:`✓ 已成功改名为《${T.trim()}》`,duration:2500,level:"success",archive:!1}),ot()):(Y.disabled=!1,Y.textContent="✏️ 改名",j.capsule({source:"对账改名",message:`改名失败: ${it(V.error,"未知错误")}`,duration:2500,level:"error",archive:!1}))}}return}let dt=t.target?.closest(".lv-toggle-whitelist-group-btn");if(dt){t.stopPropagation(),q(6);let d=yt(dt),w=d?.title||dt.getAttribute("data-group-title"),C=dt.getAttribute("data-action");w&&(C==="add"?(Pt(w),j.capsule({source:"对账白名单",message:`✓ 已将《${w}》加入白名单`,duration:2200,level:"info",archive:!1})):(_t(w),j.capsule({source:"对账白名单",message:`✓ 已将《${w}》移出白名单`,duration:2200,level:"info",archive:!1})),d&&(d.isIgnored=C==="add"),ct());return}let z=t.target?.closest(".lv-clean-group-empty-btn");if(z){t.stopPropagation(),q(8);let d=yt(z);if(d){let w=d.docs.filter(C=>C.id!==d.recommendedKeepId&&C.length===0&&(C.childCount||0)===0);if(w.length>0){z.disabled=!0,z.textContent="清理中…";let C=0,T=0;for(let tt of w)await K.safeRemoveDocToRecycle(tt.id,tt.box)?C++:T++;let V=T>0?`（${T} 篇已失效跳过）`:"";j.capsule({source:"查重对账",message:C>0?`✓ 已清理 ${C} 篇 0 字空壳副本${V}`:"本组空壳已不存在或已清理",duration:2500,level:C>0?"success":"info",archive:!1}),ot()}}return}let _=t.target?.closest(".lv-group-diff-btn");if(_){t.stopPropagation(),q(6);let d=yt(_);if(d){let C=_.getAttribute("data-drawer-id")||v(d.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_"),T=N?.querySelector(`.lv-diff-drawer-${C}`);if(T){if(T.style.display!=="none"){T.style.display="none";return}T.style.display="block",wt(T,d,C)}}return}let ft=t.target?.closest(".lv-merge-pair-btn");if(ft){t.stopPropagation(),q(8);let d=ft.getAttribute("data-keep-id"),w=ft.getAttribute("data-candidate-id"),C=ft.getAttribute("data-candidate-box");if(d&&w){ft.disabled=!0,ft.textContent="合并中…";let T=await K.mergeDocBlocks(d,w,{recycleSource:!0,sourceBox:C||void 0});j.capsule({source:"对账合并",message:T.msg,duration:3500,level:T.ok?T.recycled===!1?"warn":"success":"error",archive:!1}),ot()}return}let ne=t.target?.closest(".lv-group-ai-judge-btn");if(ne){t.stopPropagation(),q(6);let d=yt(ne);if(d){let C=ne.getAttribute("data-drawer-id")||v(d.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_"),T=N?.querySelector(`.lv-ai-drawer-${C}`);if(T)if(T.style.display==="none"){let V=E.get(C);if(V){try{V.ctrl?.abort()}catch{}try{V.handle?.destroy()}catch{}E.delete(C)}let tt=d.docs[0],nt=d.docs[1]||tt;if(!tt||!nt){T.style.display="none";return}let bt=Lt();T.style.display="block";let Wt=at(T,{scenario:"doc-judge",compact:!0,title:`🤖 AI 双文档语义研判 · 《${d.title}》`,cancelLabel:"⏹ 取消研判",signal:bt.signal,onCancel:()=>{try{bt.abort(new DOMException("User cancelled","AbortError"))}catch{bt.abort()}E.delete(C),Wt.destroy(),T.style.display="none"}});E.set(C,{ctrl:bt,handle:Wt}),Promise.all([K.getDocPreviewSnippet(tt.id,500),K.getDocPreviewSnippet(nt.id,500)]).then(async([Ee,Se])=>{if(bt.signal.aborted||E.get(C)?.ctrl!==bt||!T.isConnected)return;let ze={id:tt.id,title:d.title,box:tt.box,hpath:tt.hpath,updated:tt.updated,length:tt.length,snippet:Ee},Pe={id:nt.id,title:d.title,box:nt.box,hpath:nt.hpath,updated:nt.updated,length:nt.length,snippet:Se},lt=await Mt.judgeDocPair(ze,Pe,{signal:bt.signal});bt.signal.aborted||E.get(C)?.ctrl!==bt||!T.isConnected||(Wt.destroy(),E.delete(C),T.innerHTML=`
                                <div style="display:flex;flex-direction:column;gap:8px;">
                                    <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(124,58,237,0.15);padding-bottom:6px;">
                                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                            <span style="font-weight:700;color:#7c3aed;">🤖 AI 对账智能参谋研判</span>
                                            <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(124,58,237,0.1);color:#7c3aed;font-weight:600;">${lt.channel==="siyuan"||lt.channel==="siyuan-ai"?"🟢 思源内核智能体":lt.channel==="user_custom"?"🔵 自定义 Key":lt.channel==="ollama"?"🟣 本地 Ollama":lt.channel==="public_free"?"🌐 免费公用通道 (已脱敏)":"⚡ 启发式离线引擎"}${lt.latencyMs?` · ${lt.latencyMs}ms`:""}</span>
                                            ${lt.fallbackTrace?`<span style="font-size:9.5px;padding:1px 5px;border-radius:3px;background:rgba(245,158,11,0.15);color:#d97706;" title="降级链路: ${v(lt.fallbackTrace)}">⚠️ 自动降级</span>`:""}
                                            <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(15,23,42,0.06);color:var(--lv-lp-text-sub);">相似度: 约 ${lt.similarityPercent}%</span>
                                        </div>
                                        <button type="button" class="lv-qw-tag-chip lv-close-ai-drawer-btn" data-drawer-id="${C}" style="padding:1px 6px;font-size:10px;">收起</button>
                                    </div>
                                    <div class="lv-diff-grid">
                                        <div style="padding:6px 8px;border-radius:6px;background:rgba(15,23,42,0.02);border:1px solid var(--lv-lp-border);font-size:10.5px;">
                                            <strong style="color:var(--lv-lp-text);">📄 文档 A (${tt.length}字)</strong>
                                            <div style="color:var(--lv-lp-text-sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${v(tt.hpath)}">${v(tt.hpath||"/"+tt.id)}</div>
                                            <div style="margin-top:4px;color:var(--lv-lp-text);font-family:monospace;background:var(--lv-lp-card-bg);padding:4px 6px;border-radius:4px;border:1px solid var(--lv-lp-border);max-height:60px;overflow-y:auto;">${v(Ee||"(无正文)")}</div>
                                        </div>
                                        <div style="padding:6px 8px;border-radius:6px;background:rgba(15,23,42,0.02);border:1px solid var(--lv-lp-border);font-size:10.5px;">
                                            <strong style="color:var(--lv-lp-text);">📄 文档 B (${nt.length}字)</strong>
                                            <div style="color:var(--lv-lp-text-sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${v(nt.hpath)}">${v(nt.hpath||"/"+nt.id)}</div>
                                            <div style="margin-top:4px;color:var(--lv-lp-text);font-family:monospace;background:var(--lv-lp-card-bg);padding:4px 6px;border-radius:4px;border:1px solid var(--lv-lp-border);max-height:60px;overflow-y:auto;">${v(Se||"(无正文)")}</div>
                                        </div>
                                    </div>
                                    <div style="padding:8px 10px;border-radius:6px;background:rgba(124,58,237,0.04);border-left:3px solid #7c3aed;font-size:11px;line-height:1.55;color:var(--lv-lp-text);white-space:pre-wrap;">${v(lt.rawMarkdown)}</div>
                                    <div style="display:flex;align-items:center;justify-content:space-between;padding-top:4px;border-top:1px dashed var(--lv-lp-border);flex-wrap:wrap;gap:6px;">
                                        <span style="font-size:10px;color:var(--lv-lp-text-sub);">🔒 决策权 100% 由您掌控：支持一键采纳 AI 方案或手动处置：</span>
                                        <div style="display:flex;gap:4px;flex-wrap:wrap;">
                                            ${lt.suggestedAction==="merge-incremental"?`
                                                <button type="button" class="lv-qw-tag-chip lv-merge-pair-btn" data-keep-id="${tt.id}" data-candidate-id="${nt.id}" data-candidate-box="${nt.box}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">⚡ 采纳 AI：智能合并增量</button>
                                            `:lt.suggestedAction==="keep-second"?`
                                                <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${tt.id}" data-doc-box="${tt.box}" data-child-count="${tt.childCount||0}" data-doc-title="${v(d.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);font-weight:700;">⚡ 采纳 AI：清理空壳 A</button>
                                            `:lt.suggestedAction==="keep-first"?`
                                                <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${nt.id}" data-doc-box="${nt.box}" data-child-count="${nt.childCount||0}" data-doc-title="${v(d.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);font-weight:700;">⚡ 采纳 AI：清理空壳 B</button>
                                            `:lt.suggestedRenameTitle?`
                                                <button type="button" class="lv-qw-tag-chip lv-adopt-rename-btn" data-doc-id="${nt.id}" data-doc-box="${nt.box}" data-new-title="${v(lt.suggestedRenameTitle)}" style="padding:2px 8px;font-size:10.5px;color:#059669;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);font-weight:700;">⚡ 采纳 AI：改名《${v(lt.suggestedRenameTitle)}》</button>
                                            `:""}
                                            <button type="button" class="lv-qw-tag-chip lv-toggle-whitelist-group-btn" data-group-title="${v(d.title)}" data-action="add" style="padding:2px 8px;font-size:10.5px;color:#059669;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);font-weight:700;">🟢 保留两者(加白名单)</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${nt.id}" data-doc-box="${nt.box}" data-child-count="${nt.childCount||0}" data-doc-title="${v(d.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.2);">仅保留 A (回收 B)</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${tt.id}" data-doc-box="${tt.box}" data-child-count="${tt.childCount||0}" data-doc-title="${v(d.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.2);">仅保留 B (回收 A)</button>
                                        </div>
                                    </div>
                                </div>
                            `)}).catch(()=>{bt.signal.aborted||E.get(C)?.ctrl!==bt||(Wt.destroy(),E.delete(C),T.style.display="none")})}else{let V=E.get(C);if(V){try{V.ctrl?.abort()}catch{}try{V.handle?.destroy()}catch{}E.delete(C)}T.style.display="none"}}return}let Ct=t.target?.closest(".lv-adopt-rename-btn");if(Ct){t.stopPropagation(),q(6);let d=Ct.getAttribute("data-doc-id"),w=Ct.getAttribute("data-doc-box"),C=Ct.getAttribute("data-new-title");if(d&&C){Ct.disabled=!0,Ct.textContent="改名中…";let T=await K.renameDoc(d,C,w||void 0);T.ok?(j.capsule({source:"对账改名",message:`✓ 已成功改名为《${C}》`,duration:2500,level:"success",archive:!1}),ot()):(Ct.disabled=!1,j.capsule({source:"对账改名",message:`改名失败: ${it(T.error,"未知错误")}`,duration:2500,level:"error",archive:!1}))}return}let he=t.target?.closest(".lv-close-ai-drawer-btn");if(he){t.stopPropagation();let d=he.getAttribute("data-drawer-id");if(d){let w=E.get(d);if(w){try{w.ctrl?.abort()}catch{}try{w.handle?.destroy()}catch{}E.delete(d)}let C=N?.querySelector(`.lv-ai-drawer-${d}`);C&&(C.style.display="none")}return}let we=t.target?.closest(".lv-close-diff-drawer-btn");if(we){t.stopPropagation();let d=we.getAttribute("data-drawer-id");if(d){let w=N?.querySelector(`.lv-diff-drawer-${d}`);w&&(w.style.display="none")}return}let Et=t.target?.closest(".lv-group-recycle-btn");if(Et){t.stopPropagation();let d=yt(Et);if(!d){j.capsule({source:"查重对账",message:"未定位到目标文档组，请刷新后重试",duration:2500,level:"warn",archive:!1});return}let w=d.docs.filter(V=>V.id!==d.recommendedKeepId);if(w.length===0){j.capsule({source:"查重对账",message:"本组仅保留推荐真身，暂无可清理副本",duration:2500,level:"info",archive:!1});return}let C=w.reduce((V,tt)=>V+(tt.childCount||0),0);if(C>0&&typeof A<"u"&&!await Bt("⚠️ 安全拦截告警",`待清理的副本中含有目录父文档（共含 ${C} 篇子文档）！
继续清理将一并级联移入废纸篓。

请确认是否继续清理？`))return;q(8),Et.disabled=!0;let T=Et.textContent;Et.textContent="清理中…";try{let V=0,tt=0;for(let nt of w)await K.safeRemoveDocToRecycle(nt.id,nt.box)?V++:tt++;if(V>0){let nt=tt>0?`（${tt} 篇已失效跳过）`:"";j.capsule({source:"查重对账",message:`✓ 已将《${d.title}》的 ${V} 篇副本移入废纸篓${nt}`,duration:3e3,level:"success",archive:!1})}else j.capsule({source:"查重对账",message:`本组 ${w.length} 篇副本已不存在或已被其他端清理，无需重复操作`,duration:3e3,level:"info",archive:!1});ot()}catch{Et.disabled=!1,Et.textContent=T,j.capsule({source:"查重对账",message:"清理副本过程中发生异常，请重试",duration:3e3,level:"error",archive:!1})}return}let ke=t.target?.closest(".lv-doc-snippet-btn");if(ke){t.stopPropagation();let d=ke.getAttribute("data-doc-id");if(d){let w=N?.querySelector(`.lv-snippet-drawer-${d}`);w&&(w.style.display==="none"?(w.style.display="block",w.textContent="摘要检索中…",K.getDocPreviewSnippet(d).then(C=>{w.textContent=C?`📄 正文速览：${C}`:"（此文档暂无段落正文或为空文档）"})):w.style.display="none")}return}let mt=t.target?.closest(".lv-block-single-dedup-btn");if(mt){if(t.stopPropagation(),mt.disabled)return;let d=(mt.getAttribute("data-block-ids")||"").split(",").filter(Boolean);if(M?.id&&d.length>1){q(8);let w=mt.textContent||"单文档排重";mt.disabled=!0,mt.setAttribute("aria-busy","true"),mt.textContent="排重中…",K.deduplicateDocBlocks(M.id,f,d).then(C=>{j.capsule({source:"段落排重",message:`✓ 已从当前文档剔除 ${C.removedCount} 处冗余块（保留首块）`,duration:2500,level:"success",archive:!1}),ot()}).catch(C=>{j.capsule({source:"段落排重",message:`排重失败：${it(C,"未知原因")}`,duration:2600,level:"error",archive:!1})}).finally(()=>{mt.isConnected&&(mt.disabled=!1,mt.removeAttribute("aria-busy"),mt.textContent=w)})}return}let Nt=t.target?.closest(".lv-conflict-merge-btn");if(Nt){t.stopPropagation(),q(8);let d=Nt.getAttribute("data-conflict-id"),w=Nt.getAttribute("data-base-id");if(d&&w){Nt.disabled=!0,Nt.textContent="合并中…";let C=await K.mergeDocBlocks(w,d,{recycleSource:!0});j.capsule({source:"冲突合并",message:C.msg,duration:3500,level:C.ok?C.recycled===!1?"warn":"success":"error",archive:!1}),ot()}return}let St=t.target?.closest(".lv-conflict-rename-btn");if(St){t.stopPropagation(),q(4);let d=St.getAttribute("data-doc-id"),w=St.getAttribute("data-doc-box"),C=St.getAttribute("data-suggested-title")||"分叉文档";if(d&&typeof A<"u"){let T=await ge("✏️ 冲突文档规范改名","请为该冲突文档输入规范名称：",C);if(T&&T.trim()){St.disabled=!0,St.textContent="改名中…";let V=await K.renameDoc(d,T.trim(),w||void 0);V.ok?(j.capsule({source:"冲突改名",message:`✓ 已规范改名为《${T.trim()}》`,duration:2500,level:"success",archive:!1}),ot()):(St.disabled=!1,j.capsule({source:"冲突改名",message:`改名失败: ${it(V.error,"未知错误")}`,duration:2500,level:"error",archive:!1}))}}return}let $e=t.target?.closest(".lv-recycle-all-conflicts-btn");if($e){t.stopPropagation(),q(8),$e.textContent="清理中…",Promise.all(o.map(d=>K.safeRemoveDocToRecycle(d.id,d.box))).then(d=>{let w=d.filter(Boolean).length;j.capsule({source:"冲突治理",message:`✓ 已将 ${w} 篇同步分叉文档移入废纸篓`,duration:2500,level:"success",archive:!1}),ot()});return}let oe=t.target?.closest(".lv-clean-lifelog-btn");if(oe){t.stopPropagation(),q(8),oe.textContent="清洗中…",K.deduplicateDailyLifeLogs(void 0,!1).then(d=>{j.capsule({source:"日记对账",message:`✓ 已剔除 ${d.removedCount} 条多端重复追加的流水`,duration:2500,level:"success",archive:!1}),ot()}).catch(d=>{oe.textContent="🧹 一键清洗重复流水",j.capsule({source:"日记对账",message:`清洗失败（已中止）：${it(d,"查询失败")}`,duration:3e3,level:"error",archive:!1})});return}if(t.target?.closest(".lv-toggle-ignored-filter-btn")){t.stopPropagation(),q(4),R=!R,ct();return}let ae=t.target?.closest(".lv-export-audit-btn");if(ae){t.stopPropagation(),q(8),ae.textContent="生成中…";let d=K.generateAuditReportMarkdown({dupDocGroups:e,conflictDocs:o,dupLifeLogState:r,dupClips:i,currentDoc:M?{id:M.id,title:M.title}:void 0,docDupBlocks:p});try{typeof $t<"u"&&$t.clipboard&&$t.clipboard.writeText(d)}catch{}K.saveAuditReportToHub(d).then(w=>{ae.textContent="📄 导出对账单",w.ok?j.card({title:"📄 对账审计单已生成并安全归档",message:`全库对账报告已复制至剪贴板，并安全归档至「🐴 小驴生态${w.path}」！`,actions:[{label:"打开对账文档",primary:!0,onClick:()=>{w.docId&&pe(w.docId)}}],level:"success",duration:6500}):j.capsule({source:"对账审计",message:"✓ 全库对账报告已复制至剪贴板（Markdown）",duration:3200,level:"success"})});return}let re=t.target?.closest(".lv-block-locate-btn");if(re){t.stopPropagation(),q(6);let d=re.getAttribute("data-block-id"),w=re.getAttribute("data-root-id");d&&(Re(d,w||void 0),j.capsule({source:"定位高亮",message:"已在编辑器高亮聚焦首块位置",duration:2e3,level:"info",archive:!1}));return}if(t.target?.closest(".lv-toggle-benign-filter-btn")){t.stopPropagation(),q(6),u=!u,ct();return}let jt=t.target?.closest(".lv-merge-orphan-daily-btn");if(jt){t.stopPropagation();let d=jt.getAttribute("data-orphan-id");d&&(q(8),jt.disabled=!0,jt.textContent="处理中…",K.mergeOrphanDailyNote(d).then(w=>{j.capsule({source:"日记对账",message:w.msg,duration:3500,level:w.ok?"success":"error",archive:!1}),ot()}));return}let ie=t.target?.closest(".lv-batch-merge-orphans-btn");if(ie){t.stopPropagation(),q(8),ie.disabled=!0,ie.textContent="批量归并中…";let d=await K.batchMergeOrphanDailyNotes();j.capsule({source:"日记对账",message:`✓ 批量治理完成：已归并 ${d.mergedTotal} 条流水，清理 ${d.cleanedTotal} 篇孤立文档`,duration:3800,level:"success",archive:!1}),ot();return}let Ce=t.target?.closest(".lv-whitelist-remove-item-btn");if(Ce){t.stopPropagation(),q(6);let d=Ce.getAttribute("data-title");d&&(_t(d),j.capsule({source:"白名单",message:`✓ 已将《${d}》移出白名单`,duration:2e3,level:"info",archive:!1}),ct());return}if(t.target?.closest(".lv-clear-whitelist-btn")){t.stopPropagation(),q(8),typeof A<"u"&&await Bt("🛡️ 清空白名单确认",`确认清空所有已忽略的白名单标题吗？

清空后全库同名检测将重新提示这些文档。`)&&(Jt(new Set),j.capsule({source:"白名单",message:"✓ 白名单已清空",duration:2e3,level:"info",archive:!1}),ct());return}let Gt=t.target?.closest(".lv-doc-more-btn");if(Gt){t.stopPropagation(),q(4);let d=Gt.getAttribute("data-doc-id"),w=Gt.getAttribute("data-doc-box");if(d&&w){let C=Gt.getBoundingClientRect();ue({notebookId:w,docId:d,position:{x:C.left,y:C.bottom+4}})}return}let le=t.target?.closest(".lv-recycle-clip-group-btn");if(le){t.stopPropagation();let d=le.getAttribute("data-clip-url"),w=i.find(C=>C.url===d);if(w&&w.docIds.length>1){q(8),le.textContent="清理中…";let C=w.docIds.slice(1);Promise.all(C.map(T=>{let V=w.docs?.find(tt=>tt.id===T);return K.safeRemoveDocToRecycle(T,V?.box)})).then(T=>{let V=T.filter(Boolean).length;j.capsule({source:"剪藏去重",message:`✓ 已清理 ${V} 篇重复网页剪藏`,duration:2500,level:"success",archive:!1}),ot()})}return}let se=t.target?.closest(".lv-safe-empty-cleanup-btn");if(se&&c&&c.candidates.length>0){t.stopPropagation(),q(8);let d=c.candidates,w=d.slice(0,8).map(T=>`• ${T.kind==="empty_daily"?"空日记":"未命名"}《${T.title}》(${T.boxName})`).join(`
`);if(await Bt("🧹 12-01 空日记 / 未命名安全清理二次确认",`Dry-Run 已严格核验以下 ${d.length} 篇文档均为 0 字、0 子块、0 子文档：

${w}${d.length>8?`
…等共 ${d.length} 篇`:""}

清理时将再次实时复验并移入废纸篓（可随时撤销恢复），绝不误删非空文档。确认清理？`)){se.disabled=!0,se.textContent="安全清理中…";let T=await K.executeSafeEmptyCleanup(d.map(V=>V.id),{confirmed:!0});j.capsule({source:"安全清理向导",message:T.msg,duration:3500,level:T.recycledCount>0?"success":"info",archive:!1}),ot()}return}}),N?.addEventListener("contextmenu",t=>{let D=t.target?.closest(".lv-doc-entry-row");if(D){let B=D.getAttribute("data-doc-id"),U=D.getAttribute("data-doc-box");B&&U&&(t.preventDefault(),t.stopPropagation(),ue({notebookId:U,docId:B,position:{x:t.clientX,y:t.clientY}}))}}),N?.addEventListener("change",async t=>{let D=t.target?.closest(".lv-diff-cand-select");if(D){t.stopPropagation();let B=yt(D),G=D.getAttribute("data-drawer-id")||(B?v(B.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_"):""),X=N?.querySelector(`.lv-diff-drawer-${G}`);B&&X&&wt(X,B,G,D.value);return}}),ot()}function qe(){let n=b.getCompassChunkSync?.();if(n&&typeof n.mountQuickModal=="function"){xe();return}typeof b.loadCompassChunk=="function"&&b.loadCompassChunk().then(()=>{xe()}).catch(()=>{})}return{version:Rt,computeStringSimilarity:te,computeInlineTokenDiff:me,computeBlockLevelLcsDiff:ee,lvDeduplicator:K,openConflictResolverDialog:qe,RECONCILE_REPORT_CARD_CSS:qt,createReconcileReportModel:Kt,summarizeReconcileReport:Yt,ensureReconcileReportStyles:n=>Ut(n||L),renderReconcileReportCard:(n,e)=>de(n,{...e,doc:e?.doc||L})}}var Le={protocol:210,init:De};try{if(typeof window<"u"){let b=window;b.__LV_KIT_CHUNKS__||(b.__LV_KIT_CHUNKS__={}),b.__LV_KIT_CHUNKS__["lv-kit-reconcile"]=Le}}catch{}var Ye=Le;return Fe(Ue);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-reconcile"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
