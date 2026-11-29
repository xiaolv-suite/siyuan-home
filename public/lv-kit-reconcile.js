/* lv-kit-reconcile v210 */
var __LV_KIT_CHUNK_EXPORT__=(()=>{var St=Object.defineProperty;var ye=Object.getOwnPropertyDescriptor;var me=Object.getOwnPropertyNames;var he=Object.prototype.hasOwnProperty;var we=(w,F)=>{for(var rt in F)St(w,rt,{get:F[rt],enumerable:!0})},$e=(w,F,rt,tt)=>{if(F&&typeof F=="object"||typeof F=="function")for(let it of me(F))!he.call(w,it)&&it!==rt&&St(w,it,{get:()=>F[it],enumerable:!(tt=ye(F,it))||tt.enumerable});return w};var ke=w=>$e(St({},"__esModule",{value:!0}),w);var Ce={};we(Ce,{createReconcileChunk:()=>Qt,default:()=>Le});var De=`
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
@media (max-width: 680px) {
    .lv-diff-grid { grid-template-columns: 1fr !important; }
}
`;function Qt(w){let F=w.window,rt=w.document,tt=w.Date||globalThis.Date,it=w.fetch,mt=w.CustomEvent,ht=w.navigator,Xt=w.PROTOCOL_VERSION??210,p=w.escapeHtml,Bt=w.withDocLock,B=w.lvNotify,Mt=w.getReconciliationWhitelist,te=w.saveReconciliationWhitelist,ee=w.addReconciliationWhitelist,It=w.removeReconciliationWhitelist,ne=w.isReconciliationWhitelisted,wt=w.formatSyTimestamp,oe=w.formatBlockType,ae=w.isBenignHomonymTitle,ie=()=>w.getLvAiJudge(),$t=new Proxy({},{get(n,a){let d=ie(),e=d?.[a];return typeof e=="function"?e.bind(d):e}}),O=w.hapticFeedback,R=w.lvKernelPost,Rt=w.createSafeAbortController,Ht=(...n)=>w.mountLvAiThinkingCard(...n),le=w.listOpenNotebooks,qt=w.resolveDailyNotebookId,zt=w.openDocumentById,re=w.openBlockById,se=w.findOrCreateTodayDailyNoteDocId,Nt=w.showDocTreeNativeMenu,ce=w.sanitizeFileNameSegment,ft=w.lvConfirm,Pt=w.lvPrompt,de=w.getCurrentOpenDocInfo||(()=>null),pe=(n=new tt)=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;try{w.ensureStyles?.(),w.injectChunkStyles?.("lv-kit-reconcile",De)}catch{}let ue=n=>{let a=w.getCompassChunkSync?.();if(a&&typeof a.mountQuickModal=="function")return a.mountQuickModal(n);throw new Error("[lv-kit-reconcile] lv-kit-compass mountQuickModal unavailable")};function kt(n,a){if(n===a)return 1;let d=n.length,e=a.length;if(d===0||e===0)return 0;let i=new Set;for(let l=0;l<d-1;l++)i.add(n.slice(l,l+2));let s=0;for(let l=0;l<e-1;l++)i.has(a.slice(l,l+2))&&s++;return 2*s/(Math.max(1,d-1)+Math.max(1,e-1))}function Ot(n,a){let d=n.match(/[\u4e00-\u9fa5]|[\w]+|[^\s\w\u4e00-\u9fa5]|\s+/g)||[n],e=a.match(/[\u4e00-\u9fa5]|[\w]+|[^\s\w\u4e00-\u9fa5]|\s+/g)||[a],i=160,s=d.slice(0,i),l=e.slice(0,i),o=Array.from({length:s.length+1},()=>new Array(l.length+1).fill(0));for(let C=1;C<=s.length;C++){let H=o[C],N=o[C-1],G=s[C-1]||"";for(let x=1;x<=l.length;x++){let I=l[x-1]||"";G===I?H[x]=(N[x-1]||0)+1:H[x]=Math.max(N[x]||0,H[x-1]||0)}}let u=s.length,c=l.length,y=[],m=[];for(;u>0||c>0;){let C=s[u-1]||"",H=l[c-1]||"",N=o[u],G=o[u-1];u>0&&c>0&&C===H?(y.push(p(C)),m.push(p(H)),u--,c--):c>0&&(u===0||(N?.[c-1]??0)>=(G?.[c]??0))?(m.push(`<ins style="background:rgba(16,185,129,0.22);color:#059669;text-decoration:none;border-radius:2px;padding:0 2px;font-weight:600;">${p(H)}</ins>`),c--):u>0&&(c===0||(N?.[c-1]??0)<(G?.[c]??0))&&(y.push(`<del style="background:rgba(239,68,68,0.2);color:#ef4444;text-decoration:none;border-radius:2px;padding:0 2px;font-weight:600;">${p(C)}</del>`),u--)}let k=y.reverse().join("").replace(/<\/del><del[^>]*>/g,""),$=m.reverse().join("").replace(/<\/ins><ins[^>]*>/g,"");return{htmlA:k,htmlB:$}}function Dt(n,a){let d=n.length,e=a.length,i=n.map(x=>x.content.replace(/\s+/g," ").trim()),s=a.map(x=>x.content.replace(/\s+/g," ").trim()),l=Array.from({length:d+1},()=>new Array(e+1).fill(0));for(let x=1;x<=d;x++){let I=l[x],X=l[x-1],E=i[x-1]||"";for(let h=1;h<=e;h++){let V=s[h-1]||"";E===V||kt(E,V)>=.4?I[h]=(X[h-1]||0)+1:I[h]=Math.max(X[h]||0,I[h-1]||0)}}let o=d,u=e,c=[],y=0,m=0,k=0,$=0,C=0;for(;o>0||u>0;){let x=n[o-1],I=a[u-1],X=i[o-1]||"",E=s[u-1]||"",h=l[o],V=l[o-1];if(o>0&&u>0&&x&&I&&X===E)c.push({type:"identical",blockA:x,blockB:I}),y++,o--,u--;else if(o>0&&u>0&&x&&I&&kt(X,E)>=.4){let Y=Ot(x.content,I.content);c.push({type:"diff",blockA:{id:x.id,content:x.content,type:x.type,diffHtml:Y.htmlA},blockB:{id:I.id,content:I.content,type:I.type,diffHtml:Y.htmlB}}),o--,u--}else u>0&&(o===0||(h?.[u-1]??0)>=(V?.[u]??0))?(I&&(c.push({type:"unique_b",blockB:I}),k++,C+=I.content.length),u--):o>0&&(u===0||(h?.[u-1]??0)<(V?.[u]??0))&&(x&&(c.push({type:"unique_a",blockA:x}),m++,$+=x.content.length),o--)}let H=c.reverse(),N=d+e,G=N>0?Math.min(100,Math.round(y*2/N*100)):100;return{totalBlocksA:d,totalBlocksB:e,identicalCount:y,uniqueCountA:m,uniqueCountB:k,uniqueWordsA:$,uniqueWordsB:C,similarityPercent:G,rows:H}}async function ge(n,a,d=!1){if(a?.aborted)return"";if(!d)try{let e=typeof F<"u"?F.__LV_AI_HUB__:null;if(e&&typeof e.runTask=="function"){let i=await e.runTask({requestId:`nk-${tt.now()}`,generationNonce:1,sourcePlugin:"lv-notice-kit",capability:"L3",taskType:"summary",promptId:"notice-advisor",promptVersion:1,context:{focusBlockContent:n},piiPolicy:"standard",allowFreePool:!1,signal:a||new AbortController().signal}),s=Array.isArray(i?.blocks)?i.blocks.find(l=>l.type==="markdown"):null;if(s?.text)return String(s.text).trim()}}catch{}if(a?.aborted||typeof it!="function")return"";try{let e=await it("/api/ai/editor/chat",{method:"POST",headers:{"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify({taskID:`lv-nk-${tt.now()}`,ids:[],history:[],input:n,action:"chat"}),signal:a});if(a?.aborted)return"";if(e.status===404||e.status===405){let l=await R("/api/ai/chat",{prompt:n});return l.code===0&&typeof l.data=="string"?l.data.trim():l.code===0&&l.data?.content?String(l.data.content).trim():""}if(!e.ok)return"";if((e.headers?.get?.("Content-Type")||"").includes("text/event-stream")&&e.body&&typeof e.body.getReader=="function"){let l=e.body.getReader(),o=new TextDecoder("utf-8"),u="",c="",y="";for(;;){let{done:m,value:k}=await l.read();if(m)break;u+=o.decode(k,{stream:!0});let $=u.split(/\r?\n/);u=$.pop()||"";for(let C of $){let H=C.trim();if(H.startsWith("event:"))c=H.slice(6).trim();else if(H.startsWith("data:"))try{let N=JSON.parse(H.slice(5).trim());(!c||c==="content")&&N?.token&&(y+=String(N.token))}catch{}}}return y.trim()}let s=typeof e.text=="function"?await e.text():"";if(!s)return"";try{let l=JSON.parse(s);if(l?.code===0&&typeof l.data=="string")return l.data.trim();if(l?.code===0&&l.data?.content)return String(l.data.content).trim()}catch{}return s.trim()}catch{return""}}let M={async scanConflictDocs(){try{let a=await R("/api/query/sql",{stmt:"SELECT id, root_id, box, hpath, content, updated, length FROM blocks WHERE type='d' AND (content LIKE '%(冲突%' OR content LIKE '%_conflict_%' OR content LIKE '%conflict%') ORDER BY updated DESC LIMIT 50"});if(a.code===0&&Array.isArray(a.data)){let d=[];for(let e of a.data){let i=String(e.id||e.root_id),s=String(e.box||""),l=String(e.hpath||""),o=String(e.content||""),u=String(e.updated||""),c=Number(e.length)||0,y=o.replace(/\s*[\(_（](?:冲突|conflict)[^\)）]*[\)）]/gi,"").replace(/_conflict_\w+/gi,"").replace(/_conflict/gi,"").trim(),m,k,$,C,H;if(y&&y!==o)try{let G=`SELECT id, box, hpath, content, updated, length FROM blocks WHERE type='d' AND content='${y.replace(/'/g,"''")}' AND id != '${i.replace(/'/g,"''")}' LIMIT 1`,x=await R("/api/query/sql",{stmt:G});if(x.code===0&&Array.isArray(x.data)&&x.data[0]?.id){let I=x.data[0];m=String(I.id),k=String(I.content||y),$=String(I.hpath||""),C=Number(I.length)||0,H=String(I.updated||"")}}catch{}let N=0;try{let G=`SELECT count(1) as cnt FROM blocks WHERE parent_id='${i.replace(/'/g,"''")}' AND type='d' LIMIT 1`,x=await R("/api/query/sql",{stmt:G});x.code===0&&Array.isArray(x.data)&&x.data[0]?.cnt&&(N=Number(x.data[0].cnt)||0)}catch{}d.push({id:i,box:s,hpath:l,title:o,updated:u,length:c,childCount:N,baseDocId:m,baseDocTitle:k,baseDocHPath:$,baseDocLength:C,baseDocUpdated:H})}return d}}catch{}return[]},async scanDuplicateDocTitles(n=40){try{let d=`
                SELECT content as title, count(1) as cnt, group_concat(id, '|||') as ids, group_concat(box, '|||') as boxes, group_concat(hpath, '|||') as paths, group_concat(updated, '|||') as updateds, group_concat(length, '|||') as lengths
                FROM blocks
                WHERE type='d' AND content != ''
                GROUP BY content
                HAVING count(1) > 1
                ORDER BY cnt DESC, max(updated) DESC
                LIMIT ${Math.min(200,Math.max(1,Math.trunc(Number(n)||40)))}
            `,e=await R("/api/query/sql",{stmt:d});if(e.code===0&&Array.isArray(e.data)){let i=[];for(let l of e.data){let o=String(l.ids||"").split("|||").filter(Boolean);i.push(...o)}let s=new Map;if(i.length>0)try{let o=`SELECT parent_id, count(1) as cnt FROM blocks WHERE parent_id IN (${i.slice(0,300).map(c=>`'${c.replace(/'/g,"''")}'`).join(",")}) AND type='d' GROUP BY parent_id`,u=await R("/api/query/sql",{stmt:o});if(u.code===0&&Array.isArray(u.data))for(let c of u.data)c&&c.parent_id&&s.set(String(c.parent_id),Number(c.cnt)||0)}catch{}return e.data.map(l=>{let o=String(l.title),u=String(l.ids||"").split("|||"),c=String(l.boxes||"").split("|||"),y=String(l.paths||"").split("|||"),m=String(l.updateds||"").split("|||"),k=String(l.lengths||"").split("|||").map(h=>Number(h)||0),$=u.map((h,V)=>({id:h,box:c[V]||"",hpath:y[V]||"",updated:m[V]||"",length:k[V]||0,childCount:s.get(h)||0}));$.sort((h,V)=>(V.childCount||0)-(h.childCount||0)||V.length-h.length||V.updated.localeCompare(h.updated));let C=$[0]?.id||"",H=ae(o),N=ne(o),G=$.some(h=>h.length===0&&(h.childCount||0)===0),x=!1,I,X=!1;if(new Set($.map(h=>h.hpath.split("/").slice(0,-1).join("/"))).size>1){let h=Math.min(...$.map(Y=>Y.length));(Math.max(...$.map(Y=>Y.length))-h>80||h===0)&&(x=!0,I="位于不同分类路径且内容体量不同，属于独立文档")}else!H&&$.length>1&&(X=!0);return{title:o,count:Number(l.cnt),docs:$,recommendedKeepId:C,isBenign:H,isContentDivergent:x,divergenceReason:I,isIgnored:N,hasEmptyShell:G,isSuspectedFork:X}})}}catch{}return[]},async getDocPreviewSnippet(n,a=140){if(!n)return"";try{let d=`SELECT content FROM blocks WHERE root_id = '${n.replace(/'/g,"''")}' AND (type='p' OR type='h' OR type='i') AND content != '' ORDER BY sort ASC LIMIT 2`,e=await R("/api/query/sql",{stmt:d});if(e.code===0&&Array.isArray(e.data)&&e.data.length>0){let i=e.data.map(s=>String(s.content||"").replace(/[\r\n\t\s]+/g," ").trim()).filter(Boolean).join(" ");return i.length>a?i.slice(0,a)+"…":i}}catch{}return""},async getDocContentBlocks(n,a=200){if(!n)return[];try{let d=`SELECT id, content, type FROM blocks WHERE root_id = '${n.replace(/'/g,"''")}' AND type IN ('p', 'h', 'b', 'i', 'c', 't', 'm', 'q') AND content != '' ORDER BY sort ASC LIMIT ${a}`,e=await R("/api/query/sql",{stmt:d});if(e.code===0&&Array.isArray(e.data))return e.data.map(i=>({id:String(i.id),content:String(i.content||"").replace(/[\r\n\t]+/g," ").trim(),type:String(i.type||"p")})).filter(i=>i.content.length>0)}catch{}return[]},computeBlockDiff(n,a){return Dt(n,a)},async scanDocDuplicateBlocks(n,a=6){if(!n)return[];try{let d=Math.min(1e4,Math.max(1,Math.trunc(Number(a)||6))),e=`
                SELECT content, type, count(1) as cnt, group_concat(id, '|||') as ids
                FROM blocks
                WHERE root_id = '${n.replace(/'/g,"''")}' AND type IN ('p', 'h', 'b', 'i', 'c') AND length(content) >= ${d}
                GROUP BY content
                HAVING count(1) > 1
                ORDER BY cnt DESC
                LIMIT 40
            `,i=await R("/api/query/sql",{stmt:e});if(i.code===0&&Array.isArray(i.data))return i.data.map(s=>({content:String(s.content),type:String(s.type||"p"),count:Number(s.cnt),blockIds:String(s.ids||"").split("|||").filter(Boolean)}))}catch{}return[]},async deduplicateDocBlocks(n,a=6,d){let e=0,i=0;try{if(Array.isArray(d)&&d.length>1){let l=d.slice(1);for(let o of l)(await R("/api/block/deleteBlock",{id:o})).code===0&&e++;return{removedCount:e,cleanGroups:1}}let s=await this.scanDocDuplicateBlocks(n,a);for(let l of s)if(l.blockIds.length>1){i++;let o=l.blockIds.slice(1);for(let u of o)(await R("/api/block/deleteBlock",{id:u})).code===0&&e++}}catch{}return{removedCount:e,cleanGroups:i}},async safeRemoveDocToRecycle(n,a){if(!n)return!1;try{let d=await R("/api/block/getBlockInfo",{id:n});if(d?.code!==0||!d?.data)return!1;let e=d.data.box||a,i=d.data.path||`/${n}.sy`;return!e||!i?!1:(await R("/api/filetree/removeDoc",{notebook:e,path:i}))?.code===0?!0:(await R("/api/filetree/removeDocByID",{id:n,notebook:e}))?.code===0}catch{return!1}},async deduplicateDailyLifeLogs(n,a=!1){let d=0,e=0,i=[];try{let s=(n||(()=>{let c=new tt;return`${c.getFullYear()}${String(c.getMonth()+1).padStart(2,"0")}${String(c.getDate()).padStart(2,"0")}`})()).replace(/\D/g,"").slice(0,8);if(!s)return{removedCount:0,duplicateGroups:0,details:[]};let l=`${s.slice(0,4)}-${s.slice(4,6)}-${s.slice(6,8)}`,o=`
                SELECT DISTINCT b.id, b.root_id, b.content, b.created
                FROM attributes a
                JOIN blocks b ON a.block_id = b.id
                WHERE (a.name = 'custom-lifelog-type' OR a.name = 'custom-lv-lifelog')
                  AND (b.created LIKE '${s}%' OR a.value LIKE '%${s}%' OR b.ial LIKE '%${l}%' OR b.ial LIKE '%${s}%')
                ORDER BY b.created ASC
                LIMIT 2000
            `,u=await R("/api/query/sql",{stmt:o});if(u.code===0&&Array.isArray(u.data)){let c=new Map;for(let y of u.data){let m=(y.content||"").replace(/[\r\n\t\s]+/g," ").trim();if(!m)continue;let k=`${y.root_id}:::${m}`,$=c.get(k)||[];$.push({id:String(y.id),content:m}),c.set(k,$)}for(let[y,m]of c.entries())if(m.length>1){e++;let k=m[0]?.content.slice(0,24)||"记事";if(i.push(`「${k}…」重复 ${m.length} 次`),!a){let $=m.slice(1);for(let C of $)(await R("/api/block/deleteBlock",{id:C.id})).code===0&&d++}}}}catch{}return{removedCount:d,duplicateGroups:e,details:i}},async findDuplicateClips(){try{let a=await R("/api/query/sql",{stmt:`
                SELECT a.value as url, count(1) as cnt, group_concat(b.id, '|||') as doc_ids, group_concat(b.content, '|||') as titles, group_concat(b.box, '|||') as boxes, group_concat(b.hpath, '|||') as paths, group_concat(b.updated, '|||') as updateds
                FROM attributes a
                JOIN blocks b ON a.block_id = b.id
                WHERE a.name = 'custom-clip-url' AND a.value != ''
                GROUP BY a.value
                HAVING count(1) > 1
                LIMIT 50
            `});if(a.code===0&&Array.isArray(a.data))return a.data.map(d=>{let e=String(d.doc_ids||"").split("|||"),i=String(d.titles||"").split("|||"),s=String(d.boxes||"").split("|||"),l=String(d.paths||"").split("|||"),o=String(d.updateds||"").split("|||"),u=e.map((c,y)=>({id:c,title:i[y]||"未命名文档",box:s[y]||"",hpath:l[y]||"",updated:o[y]||""}));return{url:String(d.url),count:Number(d.cnt),docIds:e.filter(Boolean),docs:u}})}catch{}return[]},async scanOrphanDailyNotes(){let n=[];try{let a=await qt(),d=await le(),e=new Map(d.map(o=>[o.id,o.name])),s=`
	                SELECT id, box, hpath, ial, updated, length
	                FROM blocks
	                WHERE type='d' 
	                  AND (ial LIKE '%custom-dailynote-%' OR hpath LIKE '%/daily note/%')
	                  ${a?`AND box != '${a.replace(/'/g,"''")}'`:""}
	                ORDER BY updated DESC
	                LIMIT 100
	            `,l=await R("/api/query/sql",{stmt:s});if(l.code===0&&Array.isArray(l.data))for(let o of l.data){let u=String(o.box||"");if(u&&a&&u===a)continue;let c=typeof o.ial=="string"?o.ial:o.ial&&typeof o.ial=="object"?JSON.stringify(o.ial):String(o.ial||""),y=String(o.hpath||""),m=String(o.id||""),k="",$=c.match(/custom-dailynote-(\d{8})/);if($&&$[1]){let E=$[1];k=`${E.slice(0,4)}-${E.slice(4,6)}-${E.slice(6,8)}`}else{let E=y.match(/(\d{4}[-/]\d{2}[-/]\d{2})/);E&&E[1]&&(k=E[1].replace(/\//g,"-"))}if(!k)continue;let C=k.replace(/-/g,""),H,N;if(a)try{let E=await R("/api/query/sql",{stmt:`SELECT id, length FROM blocks WHERE type='d' AND box='${a.replace(/'/g,"''")}' AND (ial LIKE '%custom-dailynote-${C}%' OR hpath LIKE '%${k}%') LIMIT 1`});E.code===0&&Array.isArray(E.data)&&E.data[0]?.id&&(H=String(E.data[0].id),N=Number(E.data[0].length)||0)}catch{}let G=await this.getDocPreviewSnippet(m,120),x=Number(o.length)||0,I=x===0||!G.trim(),X=0;try{let E=await R("/api/query/sql",{stmt:`SELECT count(1) as cnt FROM blocks WHERE root_id='${m.replace(/'/g,"''")}' AND type IN ('p','h','i','b','c') AND length(content) > 0 LIMIT 1`});E.code===0&&Array.isArray(E.data)&&E.data[0]?.cnt&&(X=Number(E.data[0].cnt)||0)}catch{}n.push({id:m,box:u,boxName:e.get(u)||"未知笔记本",hpath:y,date:k,length:x,updated:String(o.updated||""),mainDocId:H,mainDocBox:a,mainDocLength:N,snippet:G||"(空日记文档，无实质流水)",isEmpty:I,pendingBlocksCount:X})}}catch{}return n},async mergeOrphanDailyNote(n){if(!n)return{ok:!1,mergedCount:0,msg:"孤立文档 ID 为空"};try{let d=(await this.scanOrphanDailyNotes()).find(k=>k.id===n);if(!d)return{ok:!1,mergedCount:0,msg:"未找到该孤立日记记录"};if(d.isEmpty||(d.pendingBlocksCount||0)===0)return await this.safeRemoveDocToRecycle(n,d.box)?(await this.cleanEmptyParentDocTree(n,d.hpath,d.box),{ok:!0,mergedCount:0,msg:"已安全清理空日记占位文档"}):{ok:!1,mergedCount:0,msg:"清理空文档失败"};let e=d.mainDocId,i=d.mainDocBox||await qt();if(!e&&i){let k=pe();if(d.date===k){let $=await se(i,{strictNotebook:!0,expectedNotebookId:i,expectedYmd:k});$&&(e=$)}else return{ok:!1,mergedCount:0,msg:`未找到 ${d.date} 对应的主日记文档，为避免跨日错并，暂停合并以保数据绝对安全`}}if(!e)return{ok:!1,mergedCount:0,msg:"无法定位或创建主日记文档，暂停合并以保数据绝对安全"};let s=await R("/api/query/sql",{stmt:`SELECT id, type, content FROM blocks WHERE root_id='${n.replace(/'/g,"''")}' AND type IN ('p','h','i','b','c') AND length(content) > 0 ORDER BY sort ASC LIMIT 2000`}),l=s.code===0&&Array.isArray(s.data)?s.data:[],o=await R("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE root_id='${e.replace(/'/g,"''")}' AND type IN ('p','h','i','b','c') LIMIT 2000`}),u=new Set;if(o.code===0&&Array.isArray(o.data))for(let k of o.data){let $=(k.content||"").replace(/[\r\n\t\s]+/g," ").trim();$&&u.add($)}let c=[];for(let k of l){let $=(k.content||"").replace(/[\r\n\t\s]+/g," ").trim();$&&(u.has($)||c.push(String(k.content)))}let y=0;if(c.length>0){let k=c.join(`

`),$=await Bt(e,async()=>await R("/api/block/appendBlock",{parentID:e,data:k,dataType:"markdown"}));if($.code!==0)return{ok:!1,mergedCount:0,msg:`追加到主日记失败: ${$.msg||"未知错误"}`};y=c.length}return await this.safeRemoveDocToRecycle(n,d.box)?(await this.cleanEmptyParentDocTree(n,d.hpath,d.box),{ok:!0,mergedCount:y,msg:`✓ 成功合并 ${y} 条流水至主日记，并已清理孤立文档`}):{ok:!0,mergedCount:y,msg:`内容已成功合并至主日记（${y}条），但移入回收站失败，请手动删除该孤立文档`}}catch(a){return{ok:!1,mergedCount:0,msg:`合并异常: ${a?.message||String(a)}`}}},async cleanEmptyParentDocTree(n,a,d){if(a.includes("/daily note/"))try{let e=a.split("/").filter(Boolean);for(;e.length>1;){e.pop();let i="/"+e.join("/");if(i==="/"||i==="")break;let s=`SELECT id FROM blocks WHERE box='${d.replace(/'/g,"''")}' AND hpath LIKE '${i.replace(/'/g,"''")}/%' AND id != '${n.replace(/'/g,"''")}' LIMIT 1`,l=await R("/api/query/sql",{stmt:s});if(l.code===0&&Array.isArray(l.data)&&l.data.length===0){let o=await R("/api/query/sql",{stmt:`SELECT id FROM blocks WHERE type='d' AND box='${d.replace(/'/g,"''")}' AND hpath='${i.replace(/'/g,"''")}' LIMIT 1`});o.code===0&&Array.isArray(o.data)&&o.data[0]?.id&&await this.safeRemoveDocToRecycle(String(o.data[0].id),d)}else break}}catch{}},generateAuditReportMarkdown(n){let a=new tt,d=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}-${String(a.getDate()).padStart(2,"0")} ${String(a.getHours()).padStart(2,"0")}:${String(a.getMinutes()).padStart(2,"0")}:${String(a.getSeconds()).padStart(2,"0")}`,e=n.dupDocGroups.reduce((s,l)=>s+l.docs.length,0),i=["# 🐴 小驴生态 · 全思源查重与对账治理审计单",`> 审计时间：${d} · 治理中枢：小驴对账中枢 (lvDeduplicator v2.0)`,"","## 📊 一、 全库对账综述",`- **全库同名文档组**：${n.dupDocGroups.length} 组（共涉及 ${e} 篇文档）`,`- **同步冲突分叉文档**：${n.conflictDocs.length} 篇`,`- **今日日记重复流水**：${n.dupLifeLogState.duplicateGroups} 组`,`- **网页剪藏重复收录**：${n.dupClips.length} 组`,...n.currentDoc?.id?[`- **当前聚焦长文档**：《${n.currentDoc.title}》（发现 ${n.docDupBlocks?.length||0} 组重复内容块）`]:[],"","## 📑 二、 全库同名文档明细"];return n.dupDocGroups.length===0?i.push("✓ 全库文档标题唯一，无任何同名分叉。"):(i.push("| 序号 | 文档标题 | 推荐真身 (Path) | 真身属性 | 候选副本列表 |"),i.push("| :---: | :--- | :--- | :--- | :--- |"),n.dupDocGroups.forEach((s,l)=>{let o=s.docs.find(m=>m.id===s.recommendedKeepId)||s.docs[0],u=s.docs.filter(m=>m.id!==o?.id),c=`${o?`${o.length}字`:"-"}${o?.childCount?` · 含${o.childCount}子文档`:""}`,y=u.map(m=>`${m.hpath||"/"+m.id} (${m.length}字${m.childCount?`·含${m.childCount}子文档`:""})`).join("<br>");i.push(`| ${l+1} | 《${s.title}》 | \`${o?.hpath||"/"+o?.id}\` | ${c} | ${y||"无"} |`)})),i.push(""),i.push("## ⚡ 三、 同步冲突与分叉明细"),n.conflictDocs.length===0?i.push("✓ 未检测到带 (冲突) 或 _conflict_ 后缀的同步分叉文档。"):(i.push("| 序号 | 冲突文档标题 | 所在路径 | 字数 | 更新时间 |"),i.push("| :---: | :--- | :--- | :--- | :--- |"),n.conflictDocs.forEach((s,l)=>{i.push(`| ${l+1} | ${s.title} | \`${s.hpath}\` | ${s.length||0} 字 | ${wt(s.updated)} |`)})),n.dupClips.length>0&&(i.push(""),i.push("## 🌐 四、 重复网页剪藏明细"),i.push("| 序号 | 目标 URL | 重复收录篇数 | 文档列表 |"),i.push("| :---: | :--- | :---: | :--- |"),n.dupClips.forEach((s,l)=>{let o=(s.docs||[]).map(u=>`《${u.title}》(\`${u.hpath}\`)`).join("<br>");i.push(`| ${l+1} | [${s.url}](${s.url}) | ${s.count} | ${o} |`)})),i.push(""),i.push("---"),i.push("*小驴生态 · 100% 本地原生存储与隐私承诺 · 数据主权完整归您所有*"),i.join(`
`)},async cleanAllEmptyShells(n){let a=0,d=0;try{for(let e of n){let s=e.docs.filter(o=>o.length>0||(o.childCount||0)>0)[0]?.id||e.recommendedKeepId,l=e.docs.filter(o=>o.id!==s&&o.length===0&&(o.childCount||0)===0);if(l.length>0){d++;for(let o of l)await this.safeRemoveDocToRecycle(o.id,o.box)&&a++}}}catch{}return{cleanedCount:a,affectedGroups:d}},async renameDoc(n,a,d){let e=ce(a,"",120);if(!n||!e)return{ok:!1,error:"标题或文档 ID 为空"};try{let i=d,s="",l=`SELECT path, box FROM blocks WHERE id='${n.replace(/'/g,"''")}' LIMIT 1`,o=await R("/api/query/sql",{stmt:l});if(o.code===0&&Array.isArray(o.data)&&o.data[0]&&(i=i||o.data[0].box,s=String(o.data[0].path||"")),i||(i=(await R("/api/block/getBlockInfo",{id:n}))?.data?.box),!i)return{ok:!1,error:"无法解析笔记本 ID"};s||(s=`/${n}.sy`),s.endsWith(".sy")||(s+=".sy");let u=await R("/api/filetree/renameDoc",{notebook:i,path:s,title:e});return{ok:u.code===0,error:u.msg}}catch(i){return{ok:!1,error:i?.message||String(i)}}},async mergeDocBlocks(n,a,d){if(!n||!a)return{ok:!1,mergedCount:0,msg:"目标或来源文档 ID 为空"};if(n===a)return{ok:!1,mergedCount:0,msg:"同一文档无需合并"};try{let e=await R("/api/query/sql",{stmt:`SELECT id, type, content, markdown FROM blocks WHERE root_id='${a.replace(/'/g,"''")}' AND type IN ('p','h','i','b','c') AND length(content) > 0 ORDER BY sort ASC LIMIT 2000`}),i=e.code===0&&Array.isArray(e.data)?e.data:[],s=await R("/api/query/sql",{stmt:`SELECT content FROM blocks WHERE root_id='${n.replace(/'/g,"''")}' AND type IN ('p','h','i','b','c') LIMIT 2000`}),l=new Set;if(s.code===0&&Array.isArray(s.data))for(let c of s.data){let y=(c.content||"").replace(/[\r\n\t\s]+/g," ").trim();y&&l.add(y)}let o=[];for(let c of i){let y=(c.content||"").replace(/[\r\n\t\s]+/g," ").trim();if(!y||l.has(y))continue;let m="";typeof c.markdown=="string"&&c.markdown.trim()&&(m=c.markdown.replace(/\{:[^}]*\}\s*$/g,"").trim()),m||(m=String(c.content)),o.push(m)}let u=0;if(o.length>0){let c=o.join(`

`),y=await Bt(n,async()=>await R("/api/block/appendBlock",{parentID:n,data:c,dataType:"markdown"}));if(y.code!==0)return{ok:!1,mergedCount:0,msg:`追加内容失败: ${y.msg||"未知错误"}`};u=o.length}return d?.recycleSource!==!1&&await this.safeRemoveDocToRecycle(a,d?.sourceBox),{ok:!0,mergedCount:u,msg:u>0?`✓ 成功将 ${u} 处增量段落合并至真身，副本已安全归档`:"✓ 副本内容已完全包含在真身中，无新增段落，已直接归档副本"}}catch(e){return{ok:!1,mergedCount:0,msg:`合并异常: ${e?.message||String(e)}`}}},async batchMergeOrphanDailyNotes(){let n=await this.scanOrphanDailyNotes(),a=0,d=0;for(let e of n){let i=await this.mergeOrphanDailyNote(e.id);i.ok&&(i.mergedCount>0&&(a+=i.mergedCount),d++)}return{mergedTotal:a,cleanedTotal:d,count:n.length}},async aiSummarizeVaultHealth(n,a){if(a?.signal?.aborted)throw new Error("AI request aborted");let d=n.dupDocGroups.length,e=n.dupDocGroups.filter(C=>C.hasEmptyShell).length,i=n.dupDocGroups.filter(C=>C.isBenign).length,s=n.dupDocGroups.filter(C=>C.isSuspectedFork&&!C.isBenign).length,l=n.conflictDocs.length,o=n.orphanDailyNotes.length,u=l*12+e*4+s*5+o*6,c=Math.max(30,Math.min(100,100-u)),y="good";c>=95?y="excellent":c>=80?y="good":c>=60?y="warning":y="danger";let m=[];l>0&&m.push(`优先治理 ${l} 篇同步冲突分叉，防止跨设备编辑丢失增量`),e>0&&m.push(`一键清理 ${e} 组误建的 0 字空壳，快速净化知识库树`),s>0&&m.push(`对 ${s} 组同目录疑似版本分叉执行【双栏对比与增量合并】`),i>0&&m.push(`已自动智能保护 ${i} 组月份/结构同名，避免误删`),o>0&&m.push(`建议一键将 ${o} 篇插件专属本误建日记无损迁移回主日记`),m.length===0&&m.push("全库文档健康度极佳，无冗余分叉与空壳！");let k="";try{let C=`你是一位知识库架构与数据健康诊断专家。根据以下思源笔记全库对账指标：
- 全库同名文档组：${d} 组（其中合法时间结构 ${i} 组，含 0 字空壳 ${e} 组，疑似分叉 ${s} 组）
- 同步冲突文档：${l} 篇
- 跨笔记本孤立日记：${o} 篇
- 健康评分：${c} 分
请用简练、专业、鼓励性的两句话（不超过80字）向用户给出宏观评价与处置重心：`,H=F.LvAiRouter||F.__LV_AI_ROUTER__;if(H&&typeof H.chat=="function"){let N=await H.chat({messages:[{role:"user",content:C}],taskType:"summary",signal:a?.signal});if(a?.signal?.aborted)throw new Error("AI request aborted");N.ok&&N.content&&(k=N.content.trim())}!k&&!a?.signal?.aborted&&(k=await ge(C,a?.signal))}catch(C){if(a?.signal?.aborted)throw C}if(a?.signal?.aborted)throw new Error("AI request aborted");k||(k=c>=90?"全库数据架构基本健康，仅有少量零星空壳或历史分叉，处置后即可达到极简纯净状态。":"检测到多端同步分叉或部分误建空壳，建议优先一键清理 0 字空壳，并对冲突文档执行增量合并。");let $=`
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
                <div style="font-size:24px;font-weight:800;color:${c>=85?"#10b981":c>=70?"#f59e0b":"#ef4444"};">
                    ${c}<span style="font-size:12px;font-weight:600;opacity:.8;">/100分</span>
                </div>
                <div style="flex:1;font-size:11.5px;color:var(--lv-lp-text);line-height:1.5;">
                    <strong>AI 参谋综述：</strong>${p(k)}
                </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;font-size:10.5px;">
                ${m.map(C=>`<span style="padding:2px 8px;border-radius:5px;background:rgba(37,99,235,0.08);color:var(--lv-lp-accent,#2563eb);border:1px solid var(--lv-lp-border);">💡 ${p(C)}</span>`).join("")}
            </div>
        `;return{score:c,level:y,summaryHtml:$,recommendations:m}},async saveAuditReportToHub(n){try{let a=new tt,d=`${a.getFullYear()}${String(a.getMonth()+1).padStart(2,"0")}${String(a.getDate()).padStart(2,"0")}`,e=`${String(a.getHours()).padStart(2,"0")}${String(a.getMinutes()).padStart(2,"0")}${String(a.getSeconds()).padStart(2,"0")}`,i=`对账审计报告-${d}-${e}`,l=((await R("/api/notebook/lsNotebooks",{}))?.data?.notebooks||[]).find(u=>!u.closed&&/^(🐴\s*)?小驴(生态|空间|笔记本)/.test(u.name));if(!l?.id)return{ok:!1};let o=await R("/api/filetree/createDocWithMd",{notebook:l.id,path:`/99-生态杂项/${i}`,markdown:n});if(o.code===0&&o.data)return{ok:!0,path:`/99-生态杂项/${i}`,docId:String(o.data)}}catch{}return{ok:!1}}};function _t(){let n="doc-titles",a=[],d=[],e=[],i={removedCount:0,duplicateGroups:0,details:[]},s=[],l=[],o=[],u="",c=6,y="all",m=!0,k=!1,$=!1,C=!1,H=null,N=null,G=null,x=new Map,I=()=>{try{N?.abort()}catch{}N=null;try{G?.destroy()}catch{}G=null,C=!1},X=()=>{for(let t of x.values()){try{t.ctrl?.abort()}catch{}try{t.handle?.destroy()}catch{}}x.clear()},E=de();ue({icon:"🧹",title:"全思源文档查重与对账治理",badgeHtml:'<span class="lv-qw-badge">全库级自愈中枢 v3.0</span>',onBeforeClose:()=>{I(),X()},bodyHtml:`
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
        `,primaryLabel:"一键清理全库 0 字空壳",secondaryLabel:"重新检测",onSave:async(t,v,_)=>{if(_){Q();return}let W=t?.textContent||"一键安全治理";t&&(t.textContent="治理执行中…");try{if(n==="doc-titles"){let z=a.reduce((b,q)=>b+q.docs.filter(S=>S.id!==q.recommendedKeepId&&S.length===0&&(S.childCount||0)===0).length,0);if(z===0){B.capsule({source:"查重对账",message:"全库暂无可安全清理的 0 字空壳同名副本",duration:2500,level:"info",archive:!1}),t&&(t.textContent=W);return}if(!await ft("🧹 0字空壳安全清理",`系统检测到全库共有 ${z} 篇 0 字且无子文档的误建空壳副本！

这些空壳通常因误触新建或大纲占位产生，清理后将移入废纸篓（可随时撤销还原），并完整保留已有正文的真身。

确认立即清理？`)){t&&(t.textContent=W);return}let A=await M.cleanAllEmptyShells(a);if(v(),typeof F<"u")try{F.dispatchEvent(new mt("lv-dedup:reconciled",{detail:{mode:"doc-titles",count:A.cleanedCount,at:new tt().toISOString()}}))}catch{}B.capsule({source:"文档查重",message:A.cleanedCount>0?`🧹 清理完成：已将 ${A.cleanedCount} 篇 0 字空壳副本移入废纸篓`:"全库文档名称唯一，无需清理",duration:3500,level:"success",archive:!1})}else if(n==="doc-blocks"){if(!E?.id){B.capsule({source:"段落排重",message:"未检测到活跃打开的文档",duration:2500,level:"warn",archive:!1});return}let z=await M.deduplicateDocBlocks(E.id,c);if(v(),typeof F<"u")try{F.dispatchEvent(new mt("lv-dedup:reconciled",{detail:{mode:"doc-blocks",count:z.removedCount,at:new tt().toISOString()}}))}catch{}B.capsule({source:"段落排重",message:z.removedCount>0?`🧹 清理完成：已从《${E.title}》剔除 ${z.removedCount} 处重复块！`:"当前文档内容唯一，无重复块",duration:3500,level:"success",archive:!1})}else if(n==="sync-conflict"){let z=0;for(let q of e)await M.safeRemoveDocToRecycle(q.id,q.box)&&z++;let J=await M.deduplicateDailyLifeLogs(void 0,!1),A=0;for(let q of s)if(q.docIds.length>1){let S=q.docIds.slice(1);for(let Z of S){let L=q.docs?.find(T=>T.id===Z);await M.safeRemoveDocToRecycle(Z,L?.box)&&A++}}v();let b=z+J.removedCount+A;if(typeof F<"u")try{F.dispatchEvent(new mt("lv-dedup:reconciled",{detail:{mode:"sync-conflict",count:b,at:new tt().toISOString()}}))}catch{}B.capsule({source:"对账治理",message:b>0?`🧹 治理完成：已清理 ${z} 篇冲突分叉、${J.removedCount} 条重复流水、${A} 篇冗余剪藏！`:"全库同步与记事状态极佳，无冗余数据！",duration:3800,level:"success",archive:!1})}else v()}catch{t&&(t.textContent=W),B.capsule({source:"查重对账",message:"去重执行异常，请稍后重试",duration:2500,level:"error",archive:!1})}}});let h=typeof rt<"u"?rt.getElementById("lv-quick-workspace-mask"):null,V=h?.querySelector(".lv-qw-card");V&&(V.style.width="min(1060px, 96vw)",V.style.maxWidth="1060px");let Y=h?.querySelector(".lv-conflict-tab-view"),gt=h?.querySelector(".lv-qw-btn-primary"),ut=h?.querySelector(".lv-ai-health-container"),fe=()=>{let t=h?.querySelector(".lv-dup-badge-titles"),v=h?.querySelector(".lv-dup-badge-blocks"),_=h?.querySelector(".lv-dup-badge-conflicts"),W=h?.querySelector(".lv-dup-badge-whitelist"),z=Mt(),J=a.filter(L=>!L.isBenign&&!L.isIgnored).length;t&&(t.textContent=String(J)),v&&(v.textContent=String(o.length)),_&&(_.textContent=String(e.length+i.duplicateGroups+s.length+l.length)),W&&(W.textContent=String(z.size));let A=a.reduce((L,T)=>L+T.docs.filter(et=>et.id!==T.recommendedKeepId&&et.length===0&&(et.childCount||0)===0).length,0),b=h?.querySelector(".lv-stat-titles-val"),q=h?.querySelector(".lv-stat-empty-val"),S=h?.querySelector(".lv-stat-conflicts-val"),Z=h?.querySelector(".lv-stat-orphans-val");if(b&&(b.textContent=`${a.length}组`),q&&(q.textContent=`${A}篇`),S&&(S.textContent=`${e.length}篇`),Z&&(Z.textContent=`${l.length}篇`),gt)if(n==="doc-titles")gt.textContent=A>0?`🧹 一键清理全库 0 字空壳 (${A}篇)`:"全库同名状态受控";else if(n==="sync-conflict"){let L=e.length>0||i.duplicateGroups>0||s.length>0;gt.textContent=L?"一键安全治理清洗":"同步状态极佳"}else n==="doc-blocks"?gt.textContent=o.length>0?`清理当前文档 ${o.length} 组重复`:"文档内容健康":gt.textContent="完成"},lt=()=>{if(ut){if(!$){ut.style.display="none";return}if(ut.style.display="block",C){(!G||G.element?.parentElement!==ut)&&(G?.destroy(),G=Ht(ut,{scenario:"doc-judge",compact:!0,title:"🤖 AI 全库文档架构健康度诊断中",cancelLabel:"⏹ 取消诊断",signal:N?.signal,onCancel:()=>{I(),$=!1,lt()}}));return}G?.destroy(),G=null,H&&(ut.innerHTML=`
                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px;">
                    <div style="display:flex;align-items:center;gap:6px;">
                        <span style="font-weight:700;color:#7c3aed;">🤖 全库对账健康度 AI 诊断简报</span>
                        <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(124,58,237,0.1);color:#7c3aed;font-weight:600;">双引擎参谋</span>
                    </div>
                    <button type="button" class="lv-qw-tag-chip lv-close-health-btn" style="padding:1px 6px;font-size:10px;">收起</button>
                </div>
                ${H.summaryHtml}
            `)}},ot=()=>{if(Y)if(X(),fe(),lt(),h?.querySelectorAll(".lv-conflict-tab").forEach(t=>{t.classList.toggle("active",t.getAttribute("data-tab")===n)}),n==="doc-titles"){if(a.length===0){Y.innerHTML='<div style="text-align:center;padding:36px 16px;color:#10b981;font-weight:600;">🎉 全库检测通过：全库所有文档标题唯一，无任何同名重复分叉！</div>';return}let t=u.trim().toLowerCase(),v=a;t&&(v=v.filter(b=>b.title.toLowerCase().includes(t)||b.docs.some(q=>q.hpath.toLowerCase().includes(t)))),k||(v=v.filter(b=>!b.isIgnored)),m&&(v=v.filter(b=>!b.isBenign)),y==="empty"?v=v.filter(b=>b.hasEmptyShell):y==="fork"&&(v=v.filter(b=>b.isSuspectedFork));let _=a.filter(b=>b.isBenign).length,W=a.filter(b=>b.hasEmptyShell).length,z=a.filter(b=>b.isSuspectedFork&&!b.isBenign).length,J=a.filter(b=>b.isIgnored).length;d=v,Y.innerHTML=`
                <div style="display:flex;gap:6px;margin-bottom:6px;align-items:center;flex-wrap:wrap;">
                    <input type="search" class="lv-dup-search-input" placeholder="🔍 快速过滤同名文档（输入标题或路径关键字）…" value="${p(u)}" style="flex:1;min-width:200px;box-sizing:border-box;padding:6px 10px;border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.12));background:var(--lv-lp-card-bg,#fff);font-size:11.5px;color:var(--lv-lp-text,#0f172a);outline:none;">
                    <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
                        <button type="button" class="lv-reconcile-filter-chip ${y==="all"?"active":""}" data-cat="all">全部 (${a.length})</button>
                        <button type="button" class="lv-reconcile-filter-chip ${y==="empty"?"active":""}" data-cat="empty" style="${W>0?"color:#ef4444;":""}">⚪ 仅看含空壳 (${W})</button>
                        <button type="button" class="lv-reconcile-filter-chip ${y==="fork"?"active":""}" data-cat="fork" style="${z>0?"color:#d97706;":""}">⚠️ 仅看疑似分叉 (${z})</button>
                        <button type="button" class="lv-qw-tag-chip lv-toggle-benign-filter-btn" style="padding:4px 9px;font-size:11px;white-space:nowrap;${m?"background:rgba(16,185,129,0.14);color:var(--lv-lp-success,#059669);border-color:rgba(16,185,129,0.3);font-weight:700;":""}" title="点击切换是否隐藏月份（如11月）、年份（如2024）等合法同名结构">🟢 ${m?`已排除 ${_} 组时间/结构同名`:"显示全部 (含月份/年份)"}</button>
                        ${J>0?`<button type="button" class="lv-qw-tag-chip lv-toggle-ignored-filter-btn" style="padding:4px 9px;font-size:11px;${k?"background:var(--lv-lp-accent-soft,rgba(37,99,235,0.12));color:var(--lv-lp-accent,#2563eb);font-weight:700;":""}">🛡️ ${k?"已显示白名单":`查看已忽略 (${J})`}</button>`:""}
                    </div>
                </div>
                <div class="lv-restore-warn" style="font-size:11px;margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                    <div>
                        全库共发现 <strong>${a.length}</strong> 组同名文档${_>0&&m?`（已智能保护并隐去 <strong>${_}</strong> 组月份/年份/章节结构名）`:""}。系统支持充分内容比对与增量合并，独立主题请勿误删。
                    </div>
                    <div style="font-size:10.5px;opacity:.8;">
                        💡 提示：点击【⚖️ 双栏对比】或【🤖 AI 研判】可一键采纳合并/改名建议
                    </div>
                </div>
                ${v.length===0?`
                    <div style="text-align:center;padding:28px;color:var(--lv-lp-text-sub,#64748b);">当前筛选视图下无匹配的疑似重复同名文档</div>
                `:v.map((b,q)=>{let S=`g_${q}_`+p(b.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_").slice(0,32),Z=b.docs.filter(L=>L.id!==b.recommendedKeepId&&L.length===0&&(L.childCount||0)===0);return`
                        <div style="padding:9px 12px;border-radius:9px;background:var(--lv-lp-panel-bg,#f8fafc);border:1px solid var(--lv-lp-border,rgba(15,23,42,0.1));display:flex;flex-direction:column;gap:7px;">
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                                <div style="display:flex;align-items:center;gap:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:200px;">
                                    <span style="font-weight:700;font-size:12.5px;color:var(--lv-lp-text);">《${p(b.title)}》</span>
                                    <span style="font-size:10px;opacity:.75;padding:1px 6px;border-radius:4px;background:var(--lv-lp-accent-soft);color:var(--lv-lp-accent);">${b.count} 篇同名</span>
                                    ${b.isBenign?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.14);color:var(--lv-lp-success,#059669);font-weight:600;">🟢 时间/结构目录（合法同名）</span>':""}
                                    ${b.isContentDivergent?`<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(245,158,11,0.14);color:var(--lv-lp-warn,#d97706);font-weight:600;" title="${p(b.divergenceReason||"")}">💡 路径/内容独立 (建议保留两者)</span>`:""}
                                    ${b.hasEmptyShell?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(239,68,68,0.12);color:#ef4444;font-weight:600;">⚪ 含 0 字空壳</span>':""}
                                    ${b.isSuspectedFork?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(217,119,6,0.14);color:var(--lv-lp-warn,#d97706);font-weight:600;">⚠️ 疑似版本分叉</span>':""}
                                    ${b.isIgnored?'<span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(148,163,184,0.16);color:var(--lv-lp-text-sub,#64748b);font-weight:600;">🛡️ 已加白名单</span>':""}
                                </div>
                                <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;flex-wrap:wrap;">
                                    <button type="button" class="lv-qw-tag-chip lv-group-diff-btn" data-group-index="${q}" data-drawer-id="${S}" data-group-title="${p(b.title)}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);">⚖️ 双栏对比</button>
                                    <button type="button" class="lv-qw-tag-chip lv-group-ai-judge-btn" data-group-index="${q}" data-drawer-id="${S}" data-group-title="${p(b.title)}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-ai,#7c3aed);background:rgba(124,58,237,0.1);border:1px solid rgba(124,58,237,0.28);font-weight:700;" title="调动 AI 深入分析语义关系并给出可一键采纳的处置方案">🤖 AI 研判</button>
                                    ${b.isIgnored?`
                                        <button type="button" class="lv-qw-tag-chip lv-toggle-whitelist-group-btn" data-group-index="${q}" data-group-title="${p(b.title)}" data-action="remove" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">↩️ 移出白名单</button>
                                    `:`
                                        <button type="button" class="lv-qw-tag-chip lv-toggle-whitelist-group-btn" data-group-index="${q}" data-group-title="${p(b.title)}" data-action="add" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);" title="将本组加入白名单，后续体检不再提示同名">🛡️ 保持现状(忽略)</button>
                                    `}
                                    ${Z.length>0?`
                                        <button type="button" class="lv-qw-tag-chip lv-clean-group-empty-btn" data-group-index="${q}" data-group-title="${p(b.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);font-weight:700;">⚪ 清理本组空壳</button>
                                    `:""}
                                    ${b.isBenign?"":`<button type="button" class="lv-qw-tag-chip lv-group-recycle-btn" data-group-index="${q}" data-group-title="${p(b.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);">🧹 清理本组副本</button>`}
                                </div>
                            </div>
                            <div class="lv-diff-drawer-${S}" style="display:none;padding:10px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px dashed var(--lv-lp-accent);font-size:11px;"></div>
                            <div class="lv-ai-drawer-${S}" style="display:none;padding:10px 12px;border-radius:8px;background:var(--lv-lp-card-bg,#fff);border:1px solid rgba(124,58,237,0.3);font-size:11px;box-shadow:0 2px 10px rgba(124,58,237,0.06);"></div>
                            <div style="display:flex;flex-direction:column;gap:5px;">
                                ${b.docs.map(L=>{let T=L.id===b.recommendedKeepId,et=L.length===0&&(L.childCount||0)===0;return`
                                        <div class="lv-doc-entry-row" data-doc-id="${L.id}" data-doc-box="${L.box}" style="display:flex;flex-direction:column;padding:6px 9px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid ${T&&!b.isBenign?"#10b981":"var(--lv-lp-border)"};font-size:11px;">
                                            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                                                <div style="flex:1;min-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                                                    ${b.isBenign?'<span style="color:var(--lv-lp-success,#059669);font-weight:600;margin-right:4px;">[📁 目录节点]</span>':T?'<span style="color:#10b981;font-weight:700;margin-right:4px;">[🌟 推荐真身]</span>':'<span style="color:var(--lv-lp-text-sub,#94a3b8);margin-right:4px;">[副本]</span>'}
                                                    <span style="opacity:.85;font-weight:600;" title="${p(L.hpath)}">${p(L.hpath||"/"+L.id)}</span>
                                                    <span style="opacity:.55;margin-left:6px;font-size:10.5px;">(${L.length} 字 · ${wt(L.updated)})</span>
                                                    ${et?'<span style="font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(239,68,68,0.12);color:#ef4444;font-weight:700;margin-left:4px;" title="此文档内容为 0 字且无子文档，属于误建空壳">⚪ 0字空壳</span>':""}
                                                    ${(L.childCount||0)>0?`<span style="font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(245,158,11,0.14);color:var(--lv-lp-warn,#d97706);font-weight:600;margin-left:4px;" title="此文档下含有 ${L.childCount} 篇子文档，移入回收站将同时级联移动！">📁 含 ${L.childCount} 篇子文档</span>`:""}
                                                </div>
                                                <div style="display:flex;gap:4px;flex-shrink:0;">
                                                    ${!T&&!b.isBenign?`<button type="button" class="lv-qw-tag-chip lv-set-keep-btn" data-group-index="${q}" data-group-title="${p(b.title)}" data-doc-id="${L.id}" style="padding:2px 6px;font-size:10px;color:var(--lv-lp-accent);">设为真身</button>`:""}
                                                    <button type="button" class="lv-qw-tag-chip lv-rename-doc-btn" data-doc-id="${L.id}" data-doc-box="${L.box}" data-doc-title="${p(b.title)}" style="padding:2px 6px;font-size:10px;color:var(--lv-lp-text-sub,#64748b);" title="重命名此文档标题以消除同名混淆">✏️ 改名</button>
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-snippet-btn" data-doc-id="${L.id}" style="padding:2px 7px;font-size:10.5px;">👁 摘要</button>
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${L.id}" style="padding:2px 7px;font-size:10.5px;">打开</button>
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${L.id}" data-doc-box="${L.box}" style="padding:2px 6px;font-size:11px;" title="思源原生菜单 (右键/重命名/移动/历史/导出)">⋯</button>
                                                    ${b.isBenign?"":`<button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${L.id}" data-doc-box="${L.box}" data-child-count="${L.childCount||0}" data-doc-title="${p(b.title)}" style="padding:2px 7px;font-size:10.5px;color:#ef4444;">移入回收站</button>`}
                                                </div>
                                            </div>
                                            <div class="lv-snippet-drawer-${L.id}" style="display:none;margin-top:5px;padding:5px 8px;border-radius:4px;background:var(--lv-lp-panel-bg,rgba(148,163,184,0.08));font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);border-left:2px solid var(--lv-lp-accent);word-break:break-all;"></div>
                                        </div>
                                    `}).join("")}
                            </div>
                        </div>
                    `}).join("")}
            `;let A=Y.querySelector(".lv-dup-search-input");if(A){let b=!1,q=()=>{u=A.value,ot();let S=Y.querySelector(".lv-dup-search-input");S&&(S.focus(),S.setSelectionRange(S.value.length,S.value.length))};A.addEventListener("compositionstart",()=>{b=!0}),A.addEventListener("compositionend",()=>{b=!1,q()}),A.addEventListener("input",()=>{b||q()})}}else if(n==="sync-conflict")Y.innerHTML=`
                <div class="lv-restore-warn" style="font-size:11px;margin-bottom:6px;">
                    💡 多端并发记事时，两端生成的 Block ID 独立，思源三向合并会自动保留双方内容，偶发重复追加。小驴对账中枢可在毫秒级定位分叉，支持增量合并与智能规范改名。
                </div>
                <div style="padding:10px 12px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                        <strong>1. 同步冲突分叉文档 (Conflict Docs)</strong>
                        <div style="display:flex;align-items:center;gap:6px;">
                            <span style="font-weight:600;color:${e.length>0?"#ef4444":"#10b981"};">${e.length>0?`⚠️ 发现 ${e.length} 篇`:"✓ 无冲突"}</span>
                            ${e.length>0?'<button type="button" class="lv-qw-tag-chip lv-recycle-all-conflicts-btn" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);">🧹 清理所有冲突分叉</button>':""}
                        </div>
                    </div>
                    ${e.length===0?`
                        <div style="font-size:11px;color:#10b981;">✓ 全库未检测到因同步分叉生成的带 (冲突) 后缀文档。</div>
                    `:`
                        <div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                            ${e.map(t=>{let v=$t.judgeConflictPair(t);return`
                                <div class="lv-doc-entry-row" data-doc-id="${t.id}" data-doc-box="${t.box}" style="display:flex;flex-direction:column;gap:4px;padding:6px 9px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid rgba(239,68,68,0.25);font-size:11px;">
                                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                                        <div style="flex:1;min-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                                            <span style="color:#ef4444;font-weight:700;">[⚡ 冲突版]</span>
                                            <span style="opacity:.85;font-weight:600;" title="${p(t.title)}">${p(t.title)}</span>
                                            <span style="opacity:.5;margin-left:6px;font-size:10.5px;">(${t.length||0} 字 · ${wt(t.updated)})</span>
                                        </div>
                                        <div style="display:flex;gap:4px;flex-shrink:0;">
                                            ${t.baseDocId?`
                                                <button type="button" class="lv-qw-tag-chip lv-conflict-merge-btn" data-conflict-id="${t.id}" data-base-id="${t.baseDocId}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">🔄 增量合并进原件</button>
                                            `:""}
                                            <button type="button" class="lv-qw-tag-chip lv-conflict-rename-btn" data-doc-id="${t.id}" data-doc-box="${t.box}" data-suggested-title="${p(v.suggestedTitle)}" style="padding:2px 7px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">✏️ 规范改名</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${t.id}" style="padding:2px 7px;font-size:10.5px;">打开对比</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${t.id}" data-doc-box="${t.box}" style="padding:2px 6px;font-size:11px;" title="思源原生菜单">⋯</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${t.id}" data-doc-box="${t.box}" style="padding:2px 7px;font-size:10.5px;color:#ef4444;">移入回收站</button>
                                        </div>
                                    </div>
                                    ${t.baseDocId?`
                                        <div style="font-size:10.5px;padding:3px 6px;border-radius:4px;background:rgba(16,185,129,0.08);color:var(--lv-lp-success,#059669);display:flex;align-items:center;gap:6px;">
                                            <span>✓ 已匹配原件真身：《${p(t.baseDocTitle||"")}》(${t.baseDocLength||0}字 · \`${p(t.baseDocHPath||"")}\`)</span>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${t.baseDocId}" style="padding:1px 5px;font-size:9.5px;">打开原件</button>
                                        </div>
                                    `:`
                                        <div style="font-size:10px;color:var(--lv-lp-text-sub);">ℹ️ 全库未检索到同名原件文档（可能已被移动或改名），建议人工查阅</div>
                                    `}
                                    <div style="font-size:10px;padding:3px 6px;border-radius:4px;background:rgba(124,58,237,0.08);color:var(--lv-lp-ai,#7c3aed);">
                                        🤖 <strong>AI 参谋建议：</strong>${p(v.recommendation)}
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
                            ${l.map(t=>{let v=$t.judgeOrphanDailyNote(t);return`
                                <div style="display:flex;flex-direction:column;gap:4px;padding:6px 8px;border-radius:6px;background:var(--lv-lp-card-bg,#fff);border:1px solid rgba(245,158,11,0.25);font-size:11px;">
                                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                                        <div style="display:flex;align-items:center;gap:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:70%;">
                                            <span style="font-weight:700;color:var(--lv-lp-warn,#d97706);">📅 ${p(t.date)}</span>
                                            <span style="font-size:10px;padding:1px 5px;border-radius:4px;background:rgba(148,163,184,0.16);color:var(--lv-lp-text-sub,#64748b);">${p(t.boxName)}</span>
                                            ${t.isEmpty?'<span style="font-size:10px;color:var(--lv-lp-text-sub,#94a3b8);">(0字空占位)</span>':`<span style="font-size:10px;color:var(--lv-lp-success,#059669);font-weight:600;">(含 ${t.pendingBlocksCount||1} 笔流水 · ${t.length}字)</span>`}
                                        </div>
                                        <div style="display:flex;gap:4px;flex-shrink:0;">
                                            <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${t.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                            <button type="button" class="lv-qw-tag-chip lv-merge-orphan-daily-btn" data-orphan-id="${t.id}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">${t.isEmpty?"🧹 清理空占位":"🔄 一键合并进主日记"}</button>
                                        </div>
                                    </div>
                                    <div style="font-size:10.5px;color:var(--lv-lp-text-sub);background:var(--lv-lp-panel-bg,rgba(148,163,184,0.06));padding:4px 6px;border-radius:4px;word-break:break-all;">
                                        ${p(t.snippet)}
                                    </div>
                                    <div style="font-size:10px;padding:3px 6px;border-radius:4px;background:rgba(124,58,237,0.08);color:var(--lv-lp-ai,#7c3aed);">
                                        🤖 <strong>AI 参谋建议：</strong>${p(v.recommendation)}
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
                    <div style="display:flex;align-items:center;justify-content:space-between;">
                        <strong>3. 今日日记重复 LifeLog 流水</strong>
                        <div style="display:flex;align-items:center;gap:6px;">
                            <span style="font-weight:600;color:${i.duplicateGroups>0?"#f59e0b":"#10b981"};">${i.duplicateGroups>0?`⚠️ 发现 ${i.duplicateGroups} 组重复`:"✓ 无重复"}</span>
                            ${i.duplicateGroups>0?'<button type="button" class="lv-qw-tag-chip lv-clean-lifelog-btn" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border:1px solid var(--lv-lp-border);">🧹 清洗重复流水</button>':""}
                        </div>
                    </div>
                    <div style="font-size:11px;color:var(--lv-lp-text-sub);">${i.duplicateGroups>0?`重复流水：${i.details.join("；")}`:"今日日记各端记事顺序唯一，无时间戳或内容重复块。"}</div>
                </div>
                <div style="padding:10px 12px;border-radius:9px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;">
                        <strong>4. 读库重复网页剪藏 (Duplicate Clips)</strong>
                        <span style="font-weight:600;color:${s.length>0?"#f59e0b":"#10b981"};">${s.length>0?`⚠️ 发现 ${s.length} 组重复`:"✓ 无重复"}</span>
                    </div>
                    ${s.length===0?`
                        <div style="font-size:11px;color:#10b981;">✓ 读库文章 URL 指纹唯一，无多端重复剪藏收录。</div>
                    `:`
                        <div style="display:flex;flex-direction:column;gap:4px;max-height:160px;overflow-y:auto;">
                            ${s.map(t=>`
                                <div style="display:flex;flex-direction:column;gap:4px;padding:6px 8px;border-radius:5px;background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border);font-size:11px;">
                                    <div style="display:flex;justify-content:space-between;align-items:center;">
                                        <span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:70%;" title="${p(t.url)}">🌐 ${p(t.url)}</span>
                                        <button type="button" class="lv-qw-tag-chip lv-recycle-clip-group-btn" data-clip-url="${p(t.url)}" style="padding:2px 7px;font-size:10px;color:#ef4444;">清理冗余剪藏</button>
                                    </div>
                                    <div style="display:flex;flex-direction:column;gap:2px;">
                                        ${(t.docs||[]).map((v,_)=>`
                                            <div style="display:flex;justify-content:space-between;align-items:center;padding:2px 6px;border-radius:4px;background:rgba(15,23,42,0.02);font-size:10.5px;">
                                                <span style="opacity:.85;">${_===0?"[🌟 推荐保留] ":"[副本] "}《${p(v.title)}》</span>
                                                <div style="display:flex;gap:4px;">
                                                    <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${v.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                                    ${_>0?`<button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${v.id}" data-doc-box="${v.box}" style="padding:1px 5px;font-size:10px;color:#ef4444;">移入回收站</button>`:""}
                                                </div>
                                            </div>
                                        `).join("")}
                                    </div>
                                </div>
                            `).join("")}
                        </div>
                    `}
                </div>
            `;else if(n==="doc-blocks"){if(!E?.id){Y.innerHTML=`
                    <div style="text-align:center;padding:36px 16px;color:var(--lv-lp-text-sub,#64748b);">
                        💡 请先在思源笔记中打开需要排重的长文档，然后再次点击查重对账。<br>
                        <span style="font-size:11px;opacity:.75;margin-top:6px;display:inline-block;">支持扫描长文内重复粘贴的段落、列表、代码块并一键保留首块。</span>
                    </div>
                `;return}if(o.length===0){Y.innerHTML=`
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;">
                        <span style="color:var(--lv-lp-text-sub);">排重敏感度：</span>
                        <div style="display:flex;gap:4px;">
                            <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${c===6?"active":""}" data-len="6" style="padding:2px 7px;font-size:10.5px;${c===6?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥6字 (默认)</button>
                            <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${c===15?"active":""}" data-len="15" style="padding:2px 7px;font-size:10.5px;${c===15?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥15字 (长句)</button>
                            <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${c===30?"active":""}" data-len="30" style="padding:2px 7px;font-size:10.5px;${c===30?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥30字 (段落)</button>
                        </div>
                    </div>
                    <div style="padding:10px 12px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);margin-bottom:8px;">
                        当前聚焦文档：<strong>《${p(E.title)}》</strong>
                    </div>
                    <div style="text-align:center;padding:28px 16px;color:#10b981;font-weight:600;">
                        🎉 文档内容健康度极佳！未检测到任何重复粘贴的段落或列表块（阈值 ≥${c}字）。
                    </div>
                `;return}Y.innerHTML=`
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;">
                    <span style="color:var(--lv-lp-text-sub);">排重敏感度：</span>
                    <div style="display:flex;gap:4px;">
                        <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${c===6?"active":""}" data-len="6" style="padding:2px 7px;font-size:10.5px;${c===6?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥6字 (默认)</button>
                        <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${c===15?"active":""}" data-len="15" style="padding:2px 7px;font-size:10.5px;${c===15?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥15字 (长句)</button>
                        <button type="button" class="lv-qw-tag-chip lv-min-len-btn ${c===30?"active":""}" data-len="30" style="padding:2px 7px;font-size:10.5px;${c===30?"font-weight:700;color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft);border-color:var(--lv-lp-accent);":""}">≥30字 (段落)</button>
                    </div>
                </div>
                <div style="padding:8px 12px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11.5px;">
                    目标文档：<strong>《${p(E.title)}》</strong> · 发现 <strong>${o.length}</strong> 组重复块（预计可精简 <strong>${o.reduce((t,v)=>t+(v.blockIds.length-1),0)}</strong> 处冗余，约 <strong>${o.reduce((t,v)=>t+(v.blockIds.length-1)*v.content.length,0)}</strong> 字）：
                </div>
                ${o.map(t=>`
                    <div style="padding:8px 10px;border-radius:8px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;display:flex;flex-direction:column;gap:5px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                            <span style="color:var(--lv-lp-accent);font-weight:600;">${oe(t.type)} · 重复出现 ${t.count} 次</span>
                            <div style="display:flex;gap:4px;">
                                <button type="button" class="lv-qw-tag-chip lv-block-single-dedup-btn" data-block-ids="${t.blockIds.join(",")}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent);">🧹 单组排重</button>
                                <button type="button" class="lv-qw-tag-chip lv-block-locate-btn" data-block-id="${t.blockIds[0]}" data-root-id="${E.id}" style="padding:2px 7px;font-size:10.5px;">定位高亮</button>
                            </div>
                        </div>
                        <div style="background:var(--lv-lp-card-bg);padding:6px 8px;border-radius:5px;border:1px solid var(--lv-lp-border);word-break:break-all;color:var(--lv-lp-text);font-family:monospace;font-size:10.5px;">
                            ${p(t.content.slice(0,160))}${t.content.length>160?"…":""}
                        </div>
                    </div>
                `).join("")}
            `}else{let t=Array.from(Mt());Y.innerHTML=`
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
                        ${t.map(v=>`
                            <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:6px;background:var(--lv-lp-panel-bg);border:1px solid var(--lv-lp-border);font-size:11px;">
                                <div style="display:flex;align-items:center;gap:6px;">
                                    <span style="color:#059669;font-weight:700;">🛡️ 《${p(v)}》</span>
                                    <span style="font-size:10px;color:var(--lv-lp-text-sub);">已设为免打扰</span>
                                </div>
                                <button type="button" class="lv-qw-tag-chip lv-whitelist-remove-item-btn" data-title="${p(v)}" style="padding:2px 7px;font-size:10px;color:#64748b;">移出白名单</button>
                            </div>
                        `).join("")}
                    </div>
                `}
            `}},Q=async()=>{Y&&(Y.innerHTML='<div style="text-align:center;padding:32px;color:var(--lv-lp-accent);">🔍 正在全景分析思源全库文档与段落…</div>',a=await M.scanDuplicateDocTitles(),e=await M.scanConflictDocs(),i=await M.deduplicateDailyLifeLogs(void 0,!0),s=await M.findDuplicateClips(),l=await M.scanOrphanDailyNotes(),E?.id&&(o=await M.scanDocDuplicateBlocks(E.id,c)),ot())},st=t=>{if(!t)return;let v=t.getAttribute("data-group-index");if(v!==null){let W=Number(v);if(!isNaN(W)&&W>=0&&W<d.length)return d[W]}let _=t.getAttribute("data-group-title");if(_)return d.find(W=>W.title===_)||a.find(W=>W.title===_)},jt=async(t,v,_,W)=>{let z=v.docs.find(T=>T.id===v.recommendedKeepId)||v.docs[0];if(!z){t.style.display="none";return}let J=v.docs.filter(T=>T.id!==z.id),A=(W?J.find(T=>T.id===W):null)||J[0]||v.docs[1]||z;t.innerHTML=`
            <div style="text-align:center;padding:16px;color:var(--lv-lp-accent,#2563eb);display:flex;align-items:center;justify-content:center;gap:6px;">
                <span>⏳</span>
                <span>正在块级拉取两篇文档正文并进行 LCS 差异对账比对…</span>
            </div>
        `;let[b,q]=await Promise.all([M.getDocContentBlocks(z.id,200),M.getDocContentBlocks(A.id,200)]),S=Dt(b,q),Z=d.indexOf(v),L=J.length>1?`
            <div style="display:flex;align-items:center;gap:4px;">
                <span style="font-size:11px;color:var(--lv-lp-text-sub,#64748b);">对比副本:</span>
                <select class="lv-diff-cand-select" data-group-index="${Z}" data-drawer-id="${_}" style="background:var(--lv-lp-card-bg,#fff);border:1px solid var(--lv-lp-border-strong,rgba(15,23,42,0.15));padding:2px 6px;border-radius:4px;font-size:11px;color:var(--lv-lp-text,#0f172a);cursor:pointer;max-width:200px;">
                    ${J.map(T=>`<option value="${T.id}" ${T.id===A.id?"selected":""}>${p(T.hpath||T.id)} (${T.length}字)</option>`).join("")}
                </select>
            </div>
        `:"";t.innerHTML=`
            <div style="display:flex;flex-direction:column;gap:8px;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;padding-bottom:6px;border-bottom:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-weight:700;font-size:12px;color:var(--lv-lp-text);">⚖️ 《${p(v.title)}》 差异对账 (LCS 块级比对)</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(37,99,235,0.08);color:var(--lv-lp-accent,#2563eb);font-weight:600;">相似度: ${S.similarityPercent}%</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(16,185,129,0.1);color:#059669;font-weight:600;">🟢 真身独有 ${S.uniqueCountA} 块 (${S.uniqueWordsA}字)</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(245,158,11,0.1);color:#d97706;font-weight:600;">🟠 副本独有 ${S.uniqueCountB} 块 (${S.uniqueWordsB}字)</span>
                        <span style="font-size:10.5px;padding:1px 6px;border-radius:4px;background:rgba(15,23,42,0.05);color:var(--lv-lp-text-sub,#64748b);">⚪ 相同 ${S.identicalCount} 块</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;">
                        ${L}
                        <button type="button" class="lv-qw-tag-chip lv-close-diff-drawer-btn" data-drawer-id="${_}" style="padding:1px 7px;font-size:10.5px;">收起</button>
                    </div>
                </div>

                <div class="lv-diff-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                    <div style="padding:6px 8px;border-radius:6px;background:rgba(16,185,129,0.04);border:1px solid rgba(16,185,129,0.25);">
                        <div style="display:flex;align-items:center;justify-content:space-between;">
                            <strong style="color:#059669;font-size:11.5px;">🌟 推荐真身 (${z.length} 字 · ${b.length} 块)</strong>
                            <div style="display:flex;gap:4px;">
                                <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${z.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${z.id}" data-doc-box="${z.box}" style="padding:1px 5px;font-size:10px;" title="原生菜单">⋯</button>
                            </div>
                        </div>
                        <div style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px;" title="${p(z.hpath)}">${p(z.hpath||"/"+z.id)}</div>
                    </div>
                    <div style="padding:6px 8px;border-radius:6px;background:rgba(245,158,11,0.04);border:1px solid rgba(245,158,11,0.25);">
                        <div style="display:flex;align-items:center;justify-content:space-between;">
                            <strong style="color:#d97706;font-size:11.5px;">📑 候选副本 (${A.length} 字 · ${q.length} 块)</strong>
                            <div style="display:flex;gap:4px;">
                                <button type="button" class="lv-qw-tag-chip lv-doc-jump-btn" data-doc-id="${A.id}" style="padding:1px 5px;font-size:10px;">打开</button>
                                <button type="button" class="lv-qw-tag-chip lv-doc-more-btn" data-doc-id="${A.id}" data-doc-box="${A.box}" style="padding:1px 5px;font-size:10px;" title="原生菜单">⋯</button>
                            </div>
                        </div>
                        <div style="font-size:10px;color:var(--lv-lp-text-sub,#64748b);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:2px;" title="${p(A.hpath)}">${p(A.hpath||"/"+A.id)}</div>
                    </div>
                </div>

                <div class="lv-diff-rows-container" style="max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;padding:6px;background:rgba(15,23,42,0.02);border-radius:6px;border:1px solid var(--lv-lp-border,rgba(15,23,42,0.08));font-size:11px;">
                    ${S.rows.length===0?`
                        <div style="text-align:center;padding:16px;color:var(--lv-lp-text-sub,#64748b);">两篇文档当前均暂无正文段落（或均为 0 字空壳）</div>
                    `:S.rows.map(T=>T.type==="identical"?`
                                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:3px 6px;border-radius:4px;background:rgba(15,23,42,0.02);opacity:0.65;font-size:10.5px;">
                                    <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${p(T.blockA.content)}"><span style="color:#64748b;">[相同]</span> ${p(T.blockA.content)}</div>
                                    <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${p(T.blockB.content)}"><span style="color:#64748b;">[相同]</span> ${p(T.blockB.content)}</div>
                                </div>
                            `:T.type==="diff"?`
                                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:4px 6px;border-radius:4px;background:rgba(15,23,42,0.03);">
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(239,68,68,0.06);border-left:2px solid #ef4444;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#ef4444;font-weight:700;margin-bottom:2px;">真身原段 (${T.blockA.type})</div>
                                        ${T.blockA.diffHtml||p(T.blockA.content)}
                                    </div>
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(16,185,129,0.06);border-left:2px solid #10b981;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#059669;font-weight:700;margin-bottom:2px;">副本修改 (${T.blockB.type})</div>
                                        ${T.blockB.diffHtml||p(T.blockB.content)}
                                    </div>
                                </div>
                            `:T.type==="unique_a"?`
                                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:4px 6px;border-radius:4px;background:rgba(15,23,42,0.03);">
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(16,185,129,0.06);border-left:2px solid #10b981;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#059669;font-weight:700;margin-bottom:2px;">+ 仅真身含有 (${T.blockA.type})</div>
                                        ${p(T.blockA.content)}
                                    </div>
                                    <div style="padding:6px;color:var(--lv-lp-text-sub,#64748b);font-style:italic;opacity:0.4;display:flex;align-items:center;">(副本缺失此段)</div>
                                </div>
                            `:`
                                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:4px 6px;border-radius:4px;background:rgba(15,23,42,0.03);">
                                    <div style="padding:6px;color:var(--lv-lp-text-sub,#64748b);font-style:italic;opacity:0.4;display:flex;align-items:center;">(真身缺失此段)</div>
                                    <div style="padding:4px 6px;border-radius:4px;background:rgba(245,158,11,0.06);border-left:2px solid #d97706;line-height:1.45;word-break:break-all;">
                                        <div style="font-size:9.5px;color:#d97706;font-weight:700;margin-bottom:2px;">+ 仅副本含有 (${T.blockB.type})</div>
                                        ${p(T.blockB.content)}
                                    </div>
                                </div>
                            `).join("")}
                </div>

                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:4px;border-top:1px dashed var(--lv-lp-border,rgba(15,23,42,0.08));flex-wrap:wrap;gap:6px;">
                    <span style="font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">💡 快捷处置建议：若副本含独有内容，推荐【增量合并】；若属于冗余分叉，可直接【移入回收站】</span>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;">
                        <button type="button" class="lv-qw-tag-chip lv-merge-pair-btn" data-keep-id="${z.id}" data-candidate-id="${A.id}" data-candidate-box="${A.box}" style="padding:3px 10px;font-size:11px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">🔄 增量合并进真身</button>
                        <button type="button" class="lv-qw-tag-chip lv-set-keep-btn" data-group-index="${Z}" data-group-title="${p(v.title)}" data-doc-id="${A.id}" style="padding:3px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);">🔄 设为真身</button>
                        <button type="button" class="lv-qw-tag-chip lv-rename-doc-btn" data-doc-id="${A.id}" data-doc-box="${A.box}" data-doc-title="${p(v.title)}" style="padding:3px 8px;font-size:10.5px;color:var(--lv-lp-text-sub,#64748b);">✏️ 改名</button>
                        <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${A.id}" data-doc-box="${A.box}" data-child-count="${A.childCount||0}" data-doc-title="${p(v.title)}" style="padding:3px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.2);">🧹 移入回收站</button>
                    </div>
                </div>
            </div>
        `};h?.addEventListener("click",async t=>{let v=t.target?.closest(".lv-conflict-tab");if(v){t.stopPropagation(),O(6),n=v.getAttribute("data-tab")||"doc-titles",ot();return}let _=t.target?.closest(".lv-reconcile-filter-chip");if(_){t.stopPropagation(),O(4),y=_.getAttribute("data-cat")||"all",ot();return}if(t.target?.closest(".lv-ai-health-btn")){if(t.stopPropagation(),O(6),$=!$,!$&&C){I(),lt();return}if($&&!H){I();let r=Rt();N=r,C=!0,lt(),M.aiSummarizeVaultHealth({dupDocGroups:a,conflictDocs:e,orphanDailyNotes:l,dupClips:s},{signal:r.signal}).then(g=>{r.signal.aborted||N!==r||!h?.isConnected||(N=null,G?.destroy(),G=null,H=g,C=!1,lt())}).catch(()=>{r.signal.aborted||N!==r||(I(),$=!1,lt())})}else lt();return}if(t.target?.closest(".lv-close-health-btn")){t.stopPropagation(),I(),$=!1,lt();return}let J=t.target?.closest(".lv-min-len-btn");if(J){t.stopPropagation(),O(6),c=Number(J.getAttribute("data-len"))||6,E?.id&&Y&&(Y.innerHTML=`<div style="text-align:center;padding:32px;color:var(--lv-lp-accent);">🔍 正在按敏感度 ≥${c}字 检索重复块…</div>`,M.scanDocDuplicateBlocks(E.id,c).then(r=>{o=r,ot()}));return}let A=t.target?.closest(".lv-doc-jump-btn");if(A){t.stopPropagation();let r=A.getAttribute("data-doc-id");r&&zt(r);return}let b=t.target?.closest(".lv-doc-recycle-btn");if(b){t.stopPropagation();let r=b.getAttribute("data-doc-id"),g=b.getAttribute("data-doc-box"),f=Number(b.getAttribute("data-child-count")||0);if(f>0&&typeof F<"u"){let D=b.getAttribute("data-doc-title")||"该文档";if(!await ft("⚠️ 安全拦截告警",`文档《${D}》下含有 ${f} 篇子文档！
移入废纸篓将同时级联移动这 ${f} 篇子文档。

请确认是否仍要移入回收站？`))return}r&&(O(8),M.safeRemoveDocToRecycle(r,g||void 0).then(D=>{D&&(B.capsule({source:"查重对账",message:"✓ 冗余副本已移入废纸篓（可随时撤销还原）",duration:2500,level:"info",archive:!1}),Q())}));return}let q=t.target?.closest(".lv-set-keep-btn");if(q){t.stopPropagation(),O(4);let r=st(q),g=q.getAttribute("data-doc-id");r&&g&&(r.recommendedKeepId=g,ot());return}let S=t.target?.closest(".lv-rename-doc-btn");if(S){t.stopPropagation(),O(4);let r=S.getAttribute("data-doc-id"),g=S.getAttribute("data-doc-box"),f=S.getAttribute("data-doc-title")||"";if(r&&typeof F<"u"){let D=await Pt("✏️ 文档区分改名",`请输入《${f}》的新标题（消除同名混淆）：`,`${f} (区分)`);if(D&&D.trim()&&D.trim()!==f){S.disabled=!0,S.textContent="改名中…";let j=await M.renameDoc(r,D.trim(),g||void 0);j.ok?(B.capsule({source:"对账改名",message:`✓ 已成功改名为《${D.trim()}》`,duration:2500,level:"success",archive:!1}),Q()):(S.disabled=!1,S.textContent="✏️ 改名",B.capsule({source:"对账改名",message:`改名失败: ${j.error||"未知错误"}`,duration:2500,level:"error",archive:!1}))}}return}let Z=t.target?.closest(".lv-toggle-whitelist-group-btn");if(Z){t.stopPropagation(),O(6);let r=st(Z),g=r?.title||Z.getAttribute("data-group-title"),f=Z.getAttribute("data-action");g&&(f==="add"?(ee(g),B.capsule({source:"对账白名单",message:`✓ 已将《${g}》加入白名单`,duration:2200,level:"info",archive:!1})):(It(g),B.capsule({source:"对账白名单",message:`✓ 已将《${g}》移出白名单`,duration:2200,level:"info",archive:!1})),r&&(r.isIgnored=f==="add"),ot());return}let L=t.target?.closest(".lv-clean-group-empty-btn");if(L){t.stopPropagation(),O(8);let r=st(L);if(r){let g=r.docs.filter(f=>f.id!==r.recommendedKeepId&&f.length===0&&(f.childCount||0)===0);if(g.length>0){L.disabled=!0,L.textContent="清理中…";let f=0,D=0;for(let P of g)await M.safeRemoveDocToRecycle(P.id,P.box)?f++:D++;let j=D>0?`（${D} 篇已失效跳过）`:"";B.capsule({source:"查重对账",message:f>0?`✓ 已清理 ${f} 篇 0 字空壳副本${j}`:"本组空壳已不存在或已清理",duration:2500,level:f>0?"success":"info",archive:!1}),Q()}}return}let T=t.target?.closest(".lv-group-diff-btn");if(T){t.stopPropagation(),O(6);let r=st(T);if(r){let f=T.getAttribute("data-drawer-id")||p(r.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_"),D=h?.querySelector(`.lv-diff-drawer-${f}`);if(D){if(D.style.display!=="none"){D.style.display="none";return}D.style.display="block",jt(D,r,f)}}return}let et=t.target?.closest(".lv-merge-pair-btn");if(et){t.stopPropagation(),O(8);let r=et.getAttribute("data-keep-id"),g=et.getAttribute("data-candidate-id"),f=et.getAttribute("data-candidate-box");if(r&&g){et.disabled=!0,et.textContent="合并中…";let D=await M.mergeDocBlocks(r,g,{recycleSource:!0,sourceBox:f||void 0});B.capsule({source:"对账合并",message:D.msg,duration:3500,level:D.ok?"success":"error",archive:!1}),Q()}return}let Lt=t.target?.closest(".lv-group-ai-judge-btn");if(Lt){t.stopPropagation(),O(6);let r=st(Lt);if(r){let f=Lt.getAttribute("data-drawer-id")||p(r.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_"),D=h?.querySelector(`.lv-ai-drawer-${f}`);if(D)if(D.style.display==="none"){let j=x.get(f);if(j){try{j.ctrl?.abort()}catch{}try{j.handle?.destroy()}catch{}x.delete(f)}let P=r.docs[0],K=r.docs[1]||P;if(!P||!K){D.style.display="none";return}let nt=Rt();D.style.display="block";let yt=Ht(D,{scenario:"doc-judge",compact:!0,title:`🤖 AI 双文档语义研判 · 《${r.title}》`,cancelLabel:"⏹ 取消研判",signal:nt.signal,onCancel:()=>{try{nt.abort(new DOMException("User cancelled","AbortError"))}catch{nt.abort()}x.delete(f),yt.destroy(),D.style.display="none"}});x.set(f,{ctrl:nt,handle:yt}),Promise.all([M.getDocPreviewSnippet(P.id,500),M.getDocPreviewSnippet(K.id,500)]).then(async([Jt,Ut])=>{if(nt.signal.aborted||x.get(f)?.ctrl!==nt||!D.isConnected)return;let ve={id:P.id,title:r.title,box:P.box,hpath:P.hpath,updated:P.updated,length:P.length,snippet:Jt},xe={id:K.id,title:r.title,box:K.box,hpath:K.hpath,updated:K.updated,length:K.length,snippet:Ut},U=await $t.judgeDocPair(ve,xe,{signal:nt.signal});nt.signal.aborted||x.get(f)?.ctrl!==nt||!D.isConnected||(yt.destroy(),x.delete(f),D.innerHTML=`
                                <div style="display:flex;flex-direction:column;gap:8px;">
                                    <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(124,58,237,0.15);padding-bottom:6px;">
                                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                            <span style="font-weight:700;color:#7c3aed;">🤖 AI 对账智能参谋研判</span>
                                            <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(124,58,237,0.1);color:#7c3aed;font-weight:600;">${U.channel==="siyuan"||U.channel==="siyuan-ai"?"🟢 思源内核智能体":U.channel==="user_custom"?"🔵 自定义 Key":U.channel==="ollama"?"🟣 本地 Ollama":U.channel==="public_free"?"🌐 免费公用通道 (已脱敏)":"⚡ 启发式离线引擎"}${U.latencyMs?` · ${U.latencyMs}ms`:""}</span>
                                            ${U.fallbackTrace?`<span style="font-size:9.5px;padding:1px 5px;border-radius:3px;background:rgba(245,158,11,0.15);color:#d97706;" title="降级链路: ${p(U.fallbackTrace)}">⚠️ 自动降级</span>`:""}
                                            <span style="font-size:10px;padding:1px 6px;border-radius:4px;background:rgba(15,23,42,0.06);color:var(--lv-lp-text-sub);">相似度: 约 ${U.similarityPercent}%</span>
                                        </div>
                                        <button type="button" class="lv-qw-tag-chip lv-close-ai-drawer-btn" data-drawer-id="${f}" style="padding:1px 6px;font-size:10px;">收起</button>
                                    </div>
                                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                                        <div style="padding:6px 8px;border-radius:6px;background:rgba(15,23,42,0.02);border:1px solid var(--lv-lp-border);font-size:10.5px;">
                                            <strong style="color:var(--lv-lp-text);">📄 文档 A (${P.length}字)</strong>
                                            <div style="color:var(--lv-lp-text-sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${p(P.hpath)}">${p(P.hpath||"/"+P.id)}</div>
                                            <div style="margin-top:4px;color:var(--lv-lp-text);font-family:monospace;background:var(--lv-lp-card-bg);padding:4px 6px;border-radius:4px;border:1px solid var(--lv-lp-border);max-height:60px;overflow-y:auto;">${p(Jt||"(无正文)")}</div>
                                        </div>
                                        <div style="padding:6px 8px;border-radius:6px;background:rgba(15,23,42,0.02);border:1px solid var(--lv-lp-border);font-size:10.5px;">
                                            <strong style="color:var(--lv-lp-text);">📄 文档 B (${K.length}字)</strong>
                                            <div style="color:var(--lv-lp-text-sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${p(K.hpath)}">${p(K.hpath||"/"+K.id)}</div>
                                            <div style="margin-top:4px;color:var(--lv-lp-text);font-family:monospace;background:var(--lv-lp-card-bg);padding:4px 6px;border-radius:4px;border:1px solid var(--lv-lp-border);max-height:60px;overflow-y:auto;">${p(Ut||"(无正文)")}</div>
                                        </div>
                                    </div>
                                    <div style="padding:8px 10px;border-radius:6px;background:rgba(124,58,237,0.04);border-left:3px solid #7c3aed;font-size:11px;line-height:1.55;color:var(--lv-lp-text);white-space:pre-wrap;">${p(U.rawMarkdown)}</div>
                                    <div style="display:flex;align-items:center;justify-content:space-between;padding-top:4px;border-top:1px dashed var(--lv-lp-border);flex-wrap:wrap;gap:6px;">
                                        <span style="font-size:10px;color:var(--lv-lp-text-sub);">🔒 决策权 100% 由您掌控：支持一键采纳 AI 方案或手动处置：</span>
                                        <div style="display:flex;gap:4px;flex-wrap:wrap;">
                                            ${U.suggestedAction==="merge-incremental"?`
                                                <button type="button" class="lv-qw-tag-chip lv-merge-pair-btn" data-keep-id="${P.id}" data-candidate-id="${K.id}" data-candidate-box="${K.box}" style="padding:2px 8px;font-size:10.5px;color:var(--lv-lp-accent,#2563eb);background:var(--lv-lp-accent-soft,rgba(37,99,235,0.08));border:1px solid rgba(37,99,235,0.28);font-weight:700;">⚡ 采纳 AI：智能合并增量</button>
                                            `:U.suggestedAction==="keep-second"?`
                                                <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${P.id}" data-doc-box="${P.box}" data-child-count="${P.childCount||0}" data-doc-title="${p(r.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);font-weight:700;">⚡ 采纳 AI：清理空壳 A</button>
                                            `:U.suggestedAction==="keep-first"?`
                                                <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${K.id}" data-doc-box="${K.box}" data-child-count="${K.childCount||0}" data-doc-title="${p(r.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);font-weight:700;">⚡ 采纳 AI：清理空壳 B</button>
                                            `:U.suggestedRenameTitle?`
                                                <button type="button" class="lv-qw-tag-chip lv-adopt-rename-btn" data-doc-id="${K.id}" data-doc-box="${K.box}" data-new-title="${p(U.suggestedRenameTitle)}" style="padding:2px 8px;font-size:10.5px;color:#059669;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);font-weight:700;">⚡ 采纳 AI：改名《${p(U.suggestedRenameTitle)}》</button>
                                            `:""}
                                            <button type="button" class="lv-qw-tag-chip lv-toggle-whitelist-group-btn" data-group-title="${p(r.title)}" data-action="add" style="padding:2px 8px;font-size:10.5px;color:#059669;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);font-weight:700;">🟢 保留两者(加白名单)</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${K.id}" data-doc-box="${K.box}" data-child-count="${K.childCount||0}" data-doc-title="${p(r.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.2);">仅保留 A (回收 B)</button>
                                            <button type="button" class="lv-qw-tag-chip lv-doc-recycle-btn" data-doc-id="${P.id}" data-doc-box="${P.box}" data-child-count="${P.childCount||0}" data-doc-title="${p(r.title)}" style="padding:2px 8px;font-size:10.5px;color:#ef4444;background:rgba(239,68,68,0.06);border:1px solid rgba(239,68,68,0.2);">仅保留 B (回收 A)</button>
                                        </div>
                                    </div>
                                </div>
                            `)}).catch(()=>{nt.signal.aborted||x.get(f)?.ctrl!==nt||(yt.destroy(),x.delete(f),D.style.display="none")})}else{let j=x.get(f);if(j){try{j.ctrl?.abort()}catch{}try{j.handle?.destroy()}catch{}x.delete(f)}D.style.display="none"}}return}let ct=t.target?.closest(".lv-adopt-rename-btn");if(ct){t.stopPropagation(),O(6);let r=ct.getAttribute("data-doc-id"),g=ct.getAttribute("data-doc-box"),f=ct.getAttribute("data-new-title");if(r&&f){ct.disabled=!0,ct.textContent="改名中…";let D=await M.renameDoc(r,f,g||void 0);D.ok?(B.capsule({source:"对账改名",message:`✓ 已成功改名为《${f}》`,duration:2500,level:"success",archive:!1}),Q()):(ct.disabled=!1,B.capsule({source:"对账改名",message:`改名失败: ${D.error||"未知错误"}`,duration:2500,level:"error",archive:!1}))}return}let Gt=t.target?.closest(".lv-close-ai-drawer-btn");if(Gt){t.stopPropagation();let r=Gt.getAttribute("data-drawer-id");if(r){let g=x.get(r);if(g){try{g.ctrl?.abort()}catch{}try{g.handle?.destroy()}catch{}x.delete(r)}let f=h?.querySelector(`.lv-ai-drawer-${r}`);f&&(f.style.display="none")}return}let Wt=t.target?.closest(".lv-close-diff-drawer-btn");if(Wt){t.stopPropagation();let r=Wt.getAttribute("data-drawer-id");if(r){let g=h?.querySelector(`.lv-diff-drawer-${r}`);g&&(g.style.display="none")}return}let dt=t.target?.closest(".lv-group-recycle-btn");if(dt){t.stopPropagation();let r=st(dt);if(!r){B.capsule({source:"查重对账",message:"未定位到目标文档组，请刷新后重试",duration:2500,level:"warn",archive:!1});return}let g=r.docs.filter(j=>j.id!==r.recommendedKeepId);if(g.length===0){B.capsule({source:"查重对账",message:"本组仅保留推荐真身，暂无可清理副本",duration:2500,level:"info",archive:!1});return}let f=g.reduce((j,P)=>j+(P.childCount||0),0);if(f>0&&typeof F<"u"&&!await ft("⚠️ 安全拦截告警",`待清理的副本中含有目录父文档（共含 ${f} 篇子文档）！
继续清理将一并级联移入废纸篓。

请确认是否继续清理？`))return;O(8),dt.disabled=!0;let D=dt.textContent;dt.textContent="清理中…";try{let j=0,P=0;for(let K of g)await M.safeRemoveDocToRecycle(K.id,K.box)?j++:P++;if(j>0){let K=P>0?`（${P} 篇已失效跳过）`:"";B.capsule({source:"查重对账",message:`✓ 已将《${r.title}》的 ${j} 篇副本移入废纸篓${K}`,duration:3e3,level:"success",archive:!1})}else B.capsule({source:"查重对账",message:`本组 ${g.length} 篇副本已不存在或已被其他端清理，无需重复操作`,duration:3e3,level:"info",archive:!1});Q()}catch{dt.disabled=!1,dt.textContent=D,B.capsule({source:"查重对账",message:"清理副本过程中发生异常，请重试",duration:3e3,level:"error",archive:!1})}return}let Kt=t.target?.closest(".lv-doc-snippet-btn");if(Kt){t.stopPropagation();let r=Kt.getAttribute("data-doc-id");if(r){let g=h?.querySelector(`.lv-snippet-drawer-${r}`);g&&(g.style.display==="none"?(g.style.display="block",g.textContent="摘要检索中…",M.getDocPreviewSnippet(r).then(f=>{g.textContent=f?`📄 正文速览：${f}`:"（此文档暂无段落正文或为空文档）"})):g.style.display="none")}return}let at=t.target?.closest(".lv-block-single-dedup-btn");if(at){if(t.stopPropagation(),at.disabled)return;let r=(at.getAttribute("data-block-ids")||"").split(",").filter(Boolean);if(E?.id&&r.length>1){O(8);let g=at.textContent||"单文档排重";at.disabled=!0,at.setAttribute("aria-busy","true"),at.textContent="排重中…",M.deduplicateDocBlocks(E.id,c,r).then(f=>{B.capsule({source:"段落排重",message:`✓ 已从当前文档剔除 ${f.removedCount} 处冗余块（保留首块）`,duration:2500,level:"success",archive:!1}),Q()}).catch(f=>{B.capsule({source:"段落排重",message:`排重失败：${f?.message||"未知原因"}`,duration:2600,level:"error",archive:!1})}).finally(()=>{at.isConnected&&(at.disabled=!1,at.removeAttribute("aria-busy"),at.textContent=g)})}return}let bt=t.target?.closest(".lv-conflict-merge-btn");if(bt){t.stopPropagation(),O(8);let r=bt.getAttribute("data-conflict-id"),g=bt.getAttribute("data-base-id");if(r&&g){bt.disabled=!0,bt.textContent="合并中…";let f=await M.mergeDocBlocks(g,r,{recycleSource:!0});B.capsule({source:"冲突合并",message:f.msg,duration:3500,level:f.ok?"success":"error",archive:!1}),Q()}return}let pt=t.target?.closest(".lv-conflict-rename-btn");if(pt){t.stopPropagation(),O(4);let r=pt.getAttribute("data-doc-id"),g=pt.getAttribute("data-doc-box"),f=pt.getAttribute("data-suggested-title")||"分叉文档";if(r&&typeof F<"u"){let D=await Pt("✏️ 冲突文档规范改名","请为该冲突文档输入规范名称：",f);if(D&&D.trim()){pt.disabled=!0,pt.textContent="改名中…";let j=await M.renameDoc(r,D.trim(),g||void 0);j.ok?(B.capsule({source:"冲突改名",message:`✓ 已规范改名为《${D.trim()}》`,duration:2500,level:"success",archive:!1}),Q()):(pt.disabled=!1,B.capsule({source:"冲突改名",message:`改名失败: ${j.error||"未知错误"}`,duration:2500,level:"error",archive:!1}))}}return}let Ft=t.target?.closest(".lv-recycle-all-conflicts-btn");if(Ft){t.stopPropagation(),O(8),Ft.textContent="清理中…",Promise.all(e.map(r=>M.safeRemoveDocToRecycle(r.id,r.box))).then(r=>{let g=r.filter(Boolean).length;B.capsule({source:"冲突治理",message:`✓ 已将 ${g} 篇同步分叉文档移入废纸篓`,duration:2500,level:"success",archive:!1}),Q()});return}let Yt=t.target?.closest(".lv-clean-lifelog-btn");if(Yt){t.stopPropagation(),O(8),Yt.textContent="清洗中…",M.deduplicateDailyLifeLogs(void 0,!1).then(r=>{B.capsule({source:"日记对账",message:`✓ 已剔除 ${r.removedCount} 条多端重复追加的流水`,duration:2500,level:"success",archive:!1}),Q()});return}if(t.target?.closest(".lv-toggle-ignored-filter-btn")){t.stopPropagation(),O(4),k=!k,ot();return}let Ct=t.target?.closest(".lv-export-audit-btn");if(Ct){t.stopPropagation(),O(8),Ct.textContent="生成中…";let r=M.generateAuditReportMarkdown({dupDocGroups:a,conflictDocs:e,dupLifeLogState:i,dupClips:s,currentDoc:E?{id:E.id,title:E.title}:void 0,docDupBlocks:o});try{typeof ht<"u"&&ht.clipboard&&ht.clipboard.writeText(r)}catch{}M.saveAuditReportToHub(r).then(g=>{Ct.textContent="📄 导出对账单",g.ok?B.card({title:"📄 对账审计单已生成并安全归档",message:`全库对账报告已复制至剪贴板，并安全归档至「🐴 小驴生态${g.path}」！`,actions:[{label:"打开对账文档",primary:!0,onClick:()=>{g.docId&&zt(g.docId)}}],level:"success",duration:6500}):B.capsule({source:"对账审计",message:"✓ 全库对账报告已复制至剪贴板（Markdown）",duration:3200,level:"success"})});return}let Et=t.target?.closest(".lv-block-locate-btn");if(Et){t.stopPropagation(),O(6);let r=Et.getAttribute("data-block-id"),g=Et.getAttribute("data-root-id");r&&(re(r,g||void 0),B.capsule({source:"定位高亮",message:"已在编辑器高亮聚焦首块位置",duration:2e3,level:"info",archive:!1}));return}if(t.target?.closest(".lv-toggle-benign-filter-btn")){t.stopPropagation(),O(6),m=!m,ot();return}let vt=t.target?.closest(".lv-merge-orphan-daily-btn");if(vt){t.stopPropagation();let r=vt.getAttribute("data-orphan-id");r&&(O(8),vt.disabled=!0,vt.textContent="处理中…",M.mergeOrphanDailyNote(r).then(g=>{B.capsule({source:"日记对账",message:g.msg,duration:3500,level:g.ok?"success":"error",archive:!1}),Q()}));return}let Tt=t.target?.closest(".lv-batch-merge-orphans-btn");if(Tt){t.stopPropagation(),O(8),Tt.disabled=!0,Tt.textContent="批量归并中…";let r=await M.batchMergeOrphanDailyNotes();B.capsule({source:"日记对账",message:`✓ 批量治理完成：已归并 ${r.mergedTotal} 条流水，清理 ${r.cleanedTotal} 篇孤立文档`,duration:3800,level:"success",archive:!1}),Q();return}let Vt=t.target?.closest(".lv-whitelist-remove-item-btn");if(Vt){t.stopPropagation(),O(6);let r=Vt.getAttribute("data-title");r&&(It(r),B.capsule({source:"白名单",message:`✓ 已将《${r}》移出白名单`,duration:2e3,level:"info",archive:!1}),ot());return}if(t.target?.closest(".lv-clear-whitelist-btn")){t.stopPropagation(),O(8),typeof F<"u"&&await ft("🛡️ 清空白名单确认",`确认清空所有已忽略的白名单标题吗？

清空后全库同名检测将重新提示这些文档。`)&&(te(new Set),B.capsule({source:"白名单",message:"✓ 白名单已清空",duration:2e3,level:"info",archive:!1}),ot());return}let xt=t.target?.closest(".lv-doc-more-btn");if(xt){t.stopPropagation(),O(4);let r=xt.getAttribute("data-doc-id"),g=xt.getAttribute("data-doc-box");if(r&&g){let f=xt.getBoundingClientRect();Nt({notebookId:g,docId:r,position:{x:f.left,y:f.bottom+4}})}return}let At=t.target?.closest(".lv-recycle-clip-group-btn");if(At){t.stopPropagation();let r=At.getAttribute("data-clip-url"),g=s.find(f=>f.url===r);if(g&&g.docIds.length>1){O(8),At.textContent="清理中…";let f=g.docIds.slice(1);Promise.all(f.map(D=>{let j=g.docs?.find(P=>P.id===D);return M.safeRemoveDocToRecycle(D,j?.box)})).then(D=>{let j=D.filter(Boolean).length;B.capsule({source:"剪藏去重",message:`✓ 已清理 ${j} 篇重复网页剪藏`,duration:2500,level:"success",archive:!1}),Q()})}return}}),h?.addEventListener("contextmenu",t=>{let v=t.target?.closest(".lv-doc-entry-row");if(v){let _=v.getAttribute("data-doc-id"),W=v.getAttribute("data-doc-box");_&&W&&(t.preventDefault(),t.stopPropagation(),Nt({notebookId:W,docId:_,position:{x:t.clientX,y:t.clientY}}))}}),h?.addEventListener("change",async t=>{let v=t.target?.closest(".lv-diff-cand-select");if(v){t.stopPropagation();let _=st(v),z=v.getAttribute("data-drawer-id")||(_?p(_.title).replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g,"_"):""),J=h?.querySelector(`.lv-diff-drawer-${z}`);_&&J&&jt(J,_,z,v.value);return}}),Q()}function be(){let n=w.getCompassChunkSync?.();if(n&&typeof n.mountQuickModal=="function"){_t();return}typeof w.loadCompassChunk=="function"&&w.loadCompassChunk().then(()=>{_t()}).catch(()=>{})}return{version:Xt,computeStringSimilarity:kt,computeInlineTokenDiff:Ot,computeBlockLevelLcsDiff:Dt,lvDeduplicator:M,openConflictResolverDialog:be}}var Zt={protocol:210,init:Qt};try{if(typeof window<"u"){let w=window;w.__LV_KIT_CHUNKS__||(w.__LV_KIT_CHUNKS__={}),w.__LV_KIT_CHUNKS__["lv-kit-reconcile"]=Zt}}catch{}var Le=Zt;return ke(Ce);})();
;(function(e){var d=e&&e.default?e.default:e;if(!d)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_KIT_CHUNKS__=g.__LV_KIT_CHUNKS__||{};g.__LV_KIT_CHUNKS__["lv-kit-reconcile"]=d;}if(typeof module==="object"&&module&&typeof module.exports==="object"){module.exports=d;}})(typeof __LV_KIT_CHUNK_EXPORT__!=="undefined"?__LV_KIT_CHUNK_EXPORT__:undefined);
